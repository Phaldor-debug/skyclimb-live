from __future__ import annotations

from contextlib import asynccontextmanager
import asyncio
import json
import os
from pathlib import Path
import socket
import time
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, Query, Request, Response, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, ValidationError

from backend.adapters.base import BaseAdapter, EventBus, build_proxy_avatar_url
from backend.adapters.mock_adapter import MockAdapter
from backend.adapters.tikfinity_adapter import TikFinityAdapter
from backend.adapters.tiktok_adapter import TikTokLiveAdapter
from backend.avatar_proxy import AvatarProxy, render_fallback_svg
from backend.config_store import ConfigStore
from backend.models import (
    AdapterConfig,
    AdapterMode,
    AdapterStatus,
    EventType,
    GameActionRequest,
    GameConfig,
    MockEventRequest,
    ModerationActionRequest,
    NormalizedEvent,
    OverlayTelemetry,
    PartyActionRequest,
    PreflightCheck,
    PreflightReport,
    ProgressSyncPayload,
)
from backend.moderation import lint_policy_text, sanitize_display_text
from backend.session_store import SessionStore
from backend.state_manager import CHAOS_PRESETS, TEAM_PRESETS, StateManager, build_economy_rules


BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
CONFIG_PATH = Path(os.environ.get("SKYCLIMB_CONFIG_PATH", str(BASE_DIR / "config.json")))
SESSION_PATH = Path(os.environ.get("SKYCLIMB_SESSION_PATH", str(BASE_DIR / "session_state.json")))


class StressRequest(BaseModel):
    count: int = 100


class DemoRequest(BaseModel):
    enabled: bool


LOCAL_CLIENT_HOSTS = {"127.0.0.1", "::1", "localhost", "testclient"}


def _is_local_client(host: Optional[str]) -> bool:
    if os.environ.get("SKYCLIMB_ALLOW_REMOTE_ADMIN") == "1":
        return True
    if not host:
        return False
    clean = host.strip().lower()
    if clean.startswith("::ffff:"):
        clean = clean[7:]
    return clean in LOCAL_CLIENT_HOSTS


async def require_local_admin(request: Request) -> None:
    host = request.client.host if request.client else None
    if not _is_local_client(host):
        raise HTTPException(
            status_code=403,
            detail="Stüdyo ve yönetim uçları yalnızca yerel bilgisayardan (localhost) erişilebilir.",
        )


def _detect_lan_ip() -> str:
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("8.8.8.8", 80))
            ip = s.getsockname()[0]
            if ip and not ip.startswith("127."):
                return ip
    except OSError:
        pass
    return "127.0.0.1"


class AppRuntime:
    """Holds shared application singletons for clean testing and lifecycle management."""

    def __init__(
        self,
        config_path: Path = CONFIG_PATH,
        session_path: Optional[Path] = None,
    ) -> None:
        self.config_store = ConfigStore(config_path)
        resolved_session = (
            session_path
            if session_path is not None
            else (SESSION_PATH if config_path == CONFIG_PATH else config_path.parent / "session_state.json")
        )
        self.session_store = SessionStore(resolved_session)
        self.state = StateManager(self.config_store, session_store=self.session_store)
        self.bus = EventBus()
        self.avatar_proxy = AvatarProxy()
        self.adapter: Optional[BaseAdapter] = None
        self._adapter_lock = asyncio.Lock()
        self._lease_lock = asyncio.Lock()
        self.primary_ws: Optional[WebSocket] = None
        self.overlay_roles: dict[WebSocket, str] = {}
        self._party_cooldowns: dict[str, float] = {}
        self.lan_ip: str = _detect_lan_ip()

    async def handle_event(self, event: NormalizedEvent) -> Optional[NormalizedEvent]:
        enriched = self.state.record_event(event)
        if enriched is None:
            return None
        await self.bus.broadcast_all("event", enriched.model_dump(mode="json"))
        return enriched

    async def handle_status(self, status: AdapterStatus) -> None:
        self.state.set_adapter_status(status)
        await self.bus.broadcast_all("adapter_status", status.model_dump(mode="json"))

    async def register_overlay_role(self, ws: WebSocket, requested_role: str) -> bool:
        async with self._lease_lock:
            role = "preview" if requested_role == "preview" else "primary"
            self.overlay_roles[ws] = role
            is_primary = False
            if role == "primary" and self.primary_ws is None:
                self.primary_ws = ws
                is_primary = True
            self.state.set_overlay_lease_info(
                self.primary_ws is not None, len(self.overlay_roles)
            )
        await self.bus.broadcast_control(
            "state_snapshot", self.state.get_snapshot().model_dump(mode="json")
        )
        return is_primary

    async def unregister_overlay_role(self, ws: WebSocket) -> Optional[WebSocket]:
        promoted: Optional[WebSocket] = None
        async with self._lease_lock:
            self.overlay_roles.pop(ws, None)
            if self.primary_ws is ws:
                self.primary_ws = None
                for candidate, role in self.overlay_roles.items():
                    if role != "preview":
                        self.primary_ws = candidate
                        promoted = candidate
                        break
            self.state.set_overlay_lease_info(
                self.primary_ws is not None, len(self.overlay_roles)
            )
        if promoted is not None:
            try:
                await promoted.send_json(
                    {"msg_type": "lease_update", "data": {"is_primary": True}}
                )
            except Exception:
                pass
        await self.bus.broadcast_control(
            "state_snapshot", self.state.get_snapshot().model_dump(mode="json")
        )
        return promoted

    async def switch_adapter(self, cfg: AdapterConfig) -> AdapterStatus:
        async with self._adapter_lock:
            return await self._switch_adapter_unlocked(cfg)

    async def ensure_mock_adapter(self) -> MockAdapter:
        async with self._adapter_lock:
            if not isinstance(self.adapter, MockAdapter):
                raise HTTPException(
                    status_code=409,
                    detail="Canlı yayın adaptörü aktif! Simülatör için önce Mock moduna geçin.",
                )
            return self.adapter

    async def _switch_adapter_unlocked(self, cfg: AdapterConfig) -> AdapterStatus:
        if cfg.mode == AdapterMode.TIKTOK and not cfg.tiktok_username.strip():
            raise HTTPException(
                status_code=400,
                detail="TikTokLive modu için kullanıcı adı boş olamaz.",
            )
        if cfg.mode not in (AdapterMode.MOCK, AdapterMode.TIKFINITY, AdapterMode.TIKTOK):
            raise HTTPException(status_code=400, detail="Desteklenmeyen adaptör modu.")

        if self.adapter is not None:
            await self.adapter.stop()

        if cfg.mode == AdapterMode.MOCK:
            self.adapter = MockAdapter(self.handle_event, self.handle_status)
        elif cfg.mode == AdapterMode.TIKFINITY:
            self.adapter = TikFinityAdapter(
                cfg.tikfinity_url, self.handle_event, self.handle_status
            )
        else:
            self.adapter = TikTokLiveAdapter(
                username=cfg.tiktok_username,
                euler_api_key=cfg.euler_api_key,
                on_event=self.handle_event,
                on_status=self.handle_status,
            )

        await self.adapter.start()
        return self.adapter.status()


def create_app(
    config_path: Path = CONFIG_PATH,
    session_path: Optional[Path] = None,
) -> FastAPI:
    runtime = AppRuntime(config_path=config_path, session_path=session_path)

    @asynccontextmanager
    async def lifespan(_app: FastAPI):
        await runtime.avatar_proxy.startup()
        runtime.adapter = MockAdapter(runtime.handle_event, runtime.handle_status)
        await runtime.adapter.start()
        yield
        runtime.state.persist_session(force=True)
        if runtime.adapter is not None:
            await runtime.adapter.stop()
        await runtime.avatar_proxy.shutdown()

    app = FastAPI(title="SkyClimb V6 3D — 100+ İzleyici Parkur Yarışı", version="6.0.0", lifespan=lifespan)
    app.state.runtime = runtime

    @app.get("/favicon.ico")
    async def favicon() -> Response:
        return Response(
            content=render_fallback_svg("SkyClimb"),
            media_type="image/svg+xml",
            headers={"Cache-Control": "public, max-age=86400"},
        )

    @app.get("/health")
    async def health() -> dict[str, str]:
        return {"status": "ok", "version": "6.0.0"}

    @app.get("/api/state", dependencies=[Depends(require_local_admin)])
    async def get_state(request: Request) -> dict:
        snap = runtime.state.get_snapshot()
        snap.lan_party_url = f"http://{runtime.lan_ip}:{request.url.port or 8000}/play"
        return snap.model_dump(mode="json")

    @app.get("/api/config", dependencies=[Depends(require_local_admin)])
    async def get_config() -> dict:
        return runtime.config_store.get().model_dump(mode="json")

    @app.get("/api/party/info")
    async def get_party_info() -> dict:
        return runtime.config_store.get().team_mode.model_dump(mode="json")

    @app.put("/api/config", dependencies=[Depends(require_local_admin)])
    async def update_config(cfg: GameConfig) -> dict:
        prev_safe = runtime.config_store.get().pfp_safe_mode
        saved = runtime.config_store.update(cfg)
        payload = saved.model_dump(mode="json")
        if saved.pfp_safe_mode and not prev_safe:
            runtime.state.scrub_all_avatars()
            snap = runtime.state.get_snapshot().model_dump(mode="json")
            await runtime.bus.broadcast_control("state_snapshot", snap)
            await runtime.bus.broadcast_overlay(
                "moderation_redact",
                {
                    "keys": [],
                    "action": "scrub_avatars",
                    "saboteurs": snap["saboteurs"],
                    "saviors": snap["saviors"],
                    "scars": snap["scars"],
                    "last_fall": snap["last_fall"],
                    "pinned_rival": snap["pinned_rival"],
                    "winners": snap["winners"],
                },
            )
        await runtime.bus.broadcast_all("config_update", payload)
        return payload

    @app.get("/api/presets")
    async def list_presets() -> dict:
        return {
            "presets": {
                key: {"label": val["label"], **{k: v for k, v in val.items() if k != "label"}}
                for key, val in CHAOS_PRESETS.items()
            },
            "team_presets": {k: v.model_dump(mode="json") for k, v in TEAM_PRESETS.items()},
        }

    @app.post("/api/presets/{name}", dependencies=[Depends(require_local_admin)])
    async def apply_preset(name: str) -> dict:
        preset = CHAOS_PRESETS.get(name)
        if preset is None:
            raise HTTPException(status_code=404, detail="Bilinmeyen kaos preseti.")
        cur = runtime.config_store.get()
        updates = {k: v for k, v in preset.items() if k != "label"}
        updates["chaos_preset"] = name
        updated = runtime.config_store.update(cur.model_copy(update=updates))
        payload = updated.model_dump(mode="json")
        await runtime.bus.broadcast_all("config_update", payload)
        return payload

    @app.post("/api/economy/{profile}", dependencies=[Depends(require_local_admin)])
    async def apply_economy_profile(profile: str) -> dict:
        if profile not in ("tr_micro", "global_whale"):
            raise HTTPException(status_code=404, detail="Bilinmeyen ekonomi profili.")
        cur = runtime.config_store.get()
        updated = runtime.config_store.update(
            cur.model_copy(
                update={
                    "economy_profile": profile,
                    "gift_rules": build_economy_rules(profile),
                }
            )
        )
        payload = updated.model_dump(mode="json")
        await runtime.bus.broadcast_all("config_update", payload)
        return payload

    @app.post("/api/teams/preset/{preset}", dependencies=[Depends(require_local_admin)])
    async def apply_team_preset(preset: str) -> dict:
        team_cfg = TEAM_PRESETS.get(preset)
        if team_cfg is None:
            raise HTTPException(status_code=404, detail="Bilinmeyen takım preseti.")
        cur = runtime.config_store.get()
        updated = runtime.config_store.update(cur.model_copy(update={"team_mode": team_cfg}))
        payload = updated.model_dump(mode="json")
        await runtime.bus.broadcast_all("config_update", payload)
        return payload

    @app.get("/api/highlights")
    async def get_highlights() -> dict:
        snap = runtime.state.get_snapshot()
        return {"highlights": [h.model_dump(mode="json") for h in snap.highlights]}

    @app.post("/api/moderation/action", dependencies=[Depends(require_local_admin)])
    async def moderation_action(req: ModerationActionRequest) -> dict:
        act = req.action.strip().lower()
        if act not in ("ban", "unban", "shadow_mute", "unmute", "veto"):
            raise HTTPException(status_code=400, detail="Geçersiz moderasyon aksiyonu.")
        keys = runtime.state.apply_moderation(act, req.user_id, req.username)
        snap = runtime.state.get_snapshot().model_dump(mode="json")
        await runtime.bus.broadcast_control("state_snapshot", snap)
        if act in ("ban", "shadow_mute", "veto"):
            await runtime.bus.broadcast_overlay(
                "moderation_redact",
                {
                    "keys": keys,
                    "action": act,
                    "saboteurs": snap["saboteurs"],
                    "saviors": snap["saviors"],
                    "scars": snap["scars"],
                    "last_fall": snap["last_fall"],
                    "pinned_rival": snap["pinned_rival"],
                    "winners": snap["winners"],
                },
            )
        return {"ok": True, "action": act, "snapshot": snap}

    @app.post("/api/party/action")
    async def party_action(req: PartyActionRequest, request: Request) -> dict:
        cfg = runtime.config_store.get()
        if not isinstance(runtime.adapter, MockAdapter) and not cfg.allow_party_while_live:
            raise HTTPException(
                status_code=409,
                detail="Canlı TikTok/TikFinity yayını aktifken Parti Modu kapalıdır.",
            )
        act = req.action.strip().lower()
        if act not in ("push", "rescue", "like", "comment", "join_team"):
            raise HTTPException(status_code=400, detail="Geçersiz parti aksiyonu.")

        nick = (req.nickname or "Parti Oyuncusu").strip()[:24] or "Parti Oyuncusu"
        uid = f"party_{nick.lower()}"
        client_ip = request.client.host if request.client else "unknown"
        now = time.monotonic()
        rate_key = f"{client_ip}:{act}"
        last_ts = runtime._party_cooldowns.get(rate_key, 0.0)
        if (now - last_ts) < 0.8:
            raise HTTPException(status_code=429, detail="Çok hızlı! 1 saniye bekleyin.")
        runtime._party_cooldowns[rate_key] = now
        if len(runtime._party_cooldowns) > 500:
            runtime._party_cooldowns.pop(next(iter(runtime._party_cooldowns)))

        avatar = build_proxy_avatar_url("", nick)
        if act == "like":
            ev = NormalizedEvent(type=EventType.LIKE, user_id=uid, username=nick, nickname=nick, avatar_url=avatar, count=8)
        elif act == "push":
            ev = NormalizedEvent(type=EventType.GIFT, user_id=uid, username=nick, nickname=nick, avatar_url=avatar, gift_name="Rose", coins=1, count=1)
        elif act == "rescue":
            ev = NormalizedEvent(type=EventType.GIFT, user_id=uid, username=nick, nickname=nick, avatar_url=avatar, gift_name="Doughnut", coins=30, count=1)
        elif act == "join_team":
            cfg = runtime.config_store.get()
            code = cfg.team_mode.left_code if req.team_side == "left" else cfg.team_mode.right_code
            ev = NormalizedEvent(type=EventType.COMMENT, user_id=uid, username=nick, nickname=nick, avatar_url=avatar, comment_text=code)
        else:
            txt = (req.comment_text or "").strip()[:100]
            if not txt:
                raise HTTPException(status_code=400, detail="Yorum boş olamaz.")
            ev = NormalizedEvent(type=EventType.COMMENT, user_id=uid, username=nick, nickname=nick, avatar_url=avatar, comment_text=txt)

        enriched = await runtime.handle_event(ev)
        if enriched is None:
            raise HTTPException(status_code=403, detail="Bu kullanıcı engellenmiş.")
        return {"ok": True, "event": enriched.model_dump(mode="json")}

    @app.get("/api/preflight")
    async def preflight() -> dict:
        cfg = runtime.config_store.get()
        snap = runtime.state.get_snapshot()
        tel = snap.telemetry
        bad_cta = lint_policy_text(f"{cfg.cta_text} {cfg.stream_title} {snap.pinned_rival}")

        checks = [
            PreflightCheck(
                key="server",
                label="SkyClimb V6 3D Sunucusu",
                ok=True,
                detail="FastAPI + WebGL2 + 100+ Yarışçı Motoru aktif",
            ),
            PreflightCheck(
                key="primary_overlay",
                label="OBS Ana Oyun Sahnesi",
                ok=snap.primary_overlay_connected,
                detail=(
                    "OBS veya Tam Ekran bağlı"
                    if snap.primary_overlay_connected
                    else "http://127.0.0.1:8000/ adresini OBS Browser Source'a ekleyin"
                ),
            ),
            PreflightCheck(
                key="fps",
                label="Akıcılık (≥ 50 FPS)",
                ok=bool(tel and tel.fps >= 50.0),
                detail=f"{tel.fps:.0f} FPS (p95: {tel.p95_ms:.1f}ms)" if tel else "Telemetri bekleniyor",
            ),
            PreflightCheck(
                key="safe_zone",
                label="TikTok Safe-Zone Rehberi Kapalı",
                ok=not cfg.show_safe_zone,
                detail="Kapalı (yayına hazır)" if not cfg.show_safe_zone else "Kırmızı rehber açık — yayından önce kapatın!",
            ),
            PreflightCheck(
                key="policy_lint",
                label="Politika & Kumar Kuralı Kontrolü",
                ok=len(bad_cta) == 0,
                detail="Temiz (riskli kelime yok)" if not bad_cta else f"Yasaklı kelime uyarısı: {', '.join(bad_cta)}",
            ),
            PreflightCheck(
                key="moderation",
                label="Küfür & Troll Koruması",
                ok=cfg.default_profanity_filter or cfg.pfp_safe_mode,
                detail=(
                    "Aktif (Otomatik küfür/link filtresi"
                    + (" + PFP Safe-Mode)" if cfg.pfp_safe_mode else ")")
                    if (cfg.default_profanity_filter or cfg.pfp_safe_mode)
                    else "Filtre kapalı"
                ),
            ),
            PreflightCheck(
                key="adapter",
                label="Canlı Veri Kaynağı",
                ok=snap.adapter_status.mode != AdapterMode.MOCK and snap.adapter_status.connected,
                detail=snap.adapter_status.detail,
            ),
        ]
        report = PreflightReport(
            ready=all(c.ok for c in checks[:5]),
            checks=checks,
        )
        return report.model_dump(mode="json")

    @app.post("/api/adapter", dependencies=[Depends(require_local_admin)])
    async def set_adapter(cfg: AdapterConfig) -> dict:
        st = await runtime.switch_adapter(cfg)
        return st.model_dump(mode="json")

    @app.post("/api/mock/event", dependencies=[Depends(require_local_admin)])
    async def mock_event(req: MockEventRequest) -> dict:
        adapter = await runtime.ensure_mock_adapter()
        ev = await adapter.trigger_manual(req)
        recent = runtime.state.get_snapshot(recent_limit=1).recent_events
        if recent and recent[0].event_id == ev.event_id:
            return recent[0].model_dump(mode="json")
        return runtime.state.enrich_gift_event(ev).model_dump(mode="json")

    @app.post("/api/mock/stress", dependencies=[Depends(require_local_admin)])
    async def mock_stress(req: StressRequest) -> dict:
        adapter = await runtime.ensure_mock_adapter()
        count = max(1, min(req.count, 300))
        await adapter.trigger_stress_test(count)
        return {"started": True, "count": count}

    @app.post("/api/mock/demo", dependencies=[Depends(require_local_admin)])
    async def mock_demo(req: DemoRequest) -> dict:
        adapter = await runtime.ensure_mock_adapter()
        st = await adapter.set_demo(req.enabled)
        return st.model_dump(mode="json")

    @app.post("/api/game/action", dependencies=[Depends(require_local_admin)])
    async def game_action(req: GameActionRequest) -> dict:
        action = req.action.strip()
        if action == "reset_round":
            runtime.state.reset_round()
            await runtime.bus.broadcast_overlay(
                "control_action",
                {
                    "action": "reset_round",
                    "reset_epoch": runtime.state.reset_epoch,
                    "world_seed": runtime.state.world_seed,
                },
            )
            await runtime.bus.broadcast_control(
                "state_snapshot", runtime.state.get_snapshot().model_dump(mode="json")
            )
            return {"ok": True, "action": action, "reset_epoch": runtime.state.reset_epoch}

        if action == "reset_session":
            runtime.state.reset_session()
            await runtime.bus.broadcast_overlay(
                "control_action",
                {
                    "action": "reset_session",
                    "reset_epoch": runtime.state.reset_epoch,
                    "world_seed": runtime.state.world_seed,
                },
            )
            await runtime.bus.broadcast_control(
                "state_snapshot", runtime.state.get_snapshot().model_dump(mode="json")
            )
            return {"ok": True, "action": action, "reset_epoch": runtime.state.reset_epoch}

        if action == "toggle_safe_zone":
            cur = runtime.config_store.get()
            updated = runtime.config_store.update(
                cur.model_copy(update={"show_safe_zone": not cur.show_safe_zone})
            )
            payload = updated.model_dump(mode="json")
            await runtime.bus.broadcast_all("config_update", payload)
            return {"ok": True, "config": payload}

        if action == "toggle_pfp_safe":
            cur = runtime.config_store.get()
            updated = runtime.config_store.update(
                cur.model_copy(update={"pfp_safe_mode": not cur.pfp_safe_mode})
            )
            payload = updated.model_dump(mode="json")
            if updated.pfp_safe_mode:
                runtime.state.scrub_all_avatars()
                snap = runtime.state.get_snapshot().model_dump(mode="json")
                await runtime.bus.broadcast_control("state_snapshot", snap)
                await runtime.bus.broadcast_overlay(
                    "moderation_redact",
                    {
                        "keys": [],
                        "action": "scrub_avatars",
                        "saboteurs": snap["saboteurs"],
                        "saviors": snap["saviors"],
                        "scars": snap["scars"],
                        "last_fall": snap["last_fall"],
                        "pinned_rival": snap["pinned_rival"],
                        "winners": snap["winners"],
                    },
                )
            await runtime.bus.broadcast_all("config_update", payload)
            return {"ok": True, "config": payload}

        if action in ("pause", "resume", "panic_freeze"):
            paused = action != "resume"
            runtime.state.paused = paused
            await runtime.bus.broadcast_overlay(
                "control_action", {"action": action, "paused": paused}
            )
            await runtime.bus.broadcast_control(
                "state_snapshot", runtime.state.get_snapshot().model_dump(mode="json")
            )
            return {"ok": True, "action": action, "paused": paused}

        if action == "set_rival":
            cfg = runtime.config_store.get()
            rival = sanitize_display_text(
                (req.text or "").strip()[:40],
                cfg.blocked_words,
                default_filter=cfg.default_profanity_filter,
            )
            runtime.state.pinned_rival = rival
            await runtime.bus.broadcast_all("control_action", {"action": "set_rival", "text": rival})
            return {"ok": True, "pinned_rival": rival}

        if action == "clear_rival":
            runtime.state.pinned_rival = ""
            await runtime.bus.broadcast_all("control_action", {"action": "clear_rival", "text": ""})
            return {"ok": True, "pinned_rival": ""}

        if action in (
            "jump_to",
            "test_victory",
            "test_checkpoint",
            "test_fever",
            "test_boss",
            "sound_test",
            "test_commentator",
        ):
            await runtime.bus.broadcast_overlay(
                "control_action",
                {"action": action, "value": req.value, "text": req.text},
            )
            return {"ok": True, "action": action}

        raise HTTPException(status_code=400, detail="Bilinmeyen oyun aksiyonu.")

    @app.get("/api/avatar")
    async def get_avatar(
        url: str = Query(..., min_length=8),
        seed: str = Query("user", max_length=64),
    ) -> Response:
        try:
            body, ctype, is_valid = await runtime.avatar_proxy.fetch_avatar(url, seed=seed)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        cache_header = "public, max-age=3600" if is_valid else "no-store"
        return Response(
            content=body,
            media_type=ctype,
            headers={
                "Access-Control-Allow-Origin": "*",
                "Cache-Control": cache_header,
            },
        )

    @app.get("/api/avatar/fallback/{seed}.svg")
    async def get_fallback_avatar(seed: str) -> Response:
        return Response(
            content=render_fallback_svg(seed),
            media_type="image/svg+xml",
            headers={
                "Access-Control-Allow-Origin": "*",
                "Cache-Control": "public, max-age=86400",
            },
        )

    @app.websocket("/ws/overlay")
    async def ws_overlay(websocket: WebSocket, role: str = "primary") -> None:
        host = websocket.client.host if websocket.client else None
        if not _is_local_client(host):
            await websocket.close(code=1008)
            return
        await websocket.accept()
        await runtime.bus.register_overlay(websocket)
        is_primary = await runtime.register_overlay_role(websocket, role)
        try:
            await websocket.send_json(
                {
                    "msg_type": "config_update",
                    "data": runtime.config_store.get().model_dump(mode="json"),
                }
            )
            await websocket.send_json(
                {
                    "msg_type": "state_snapshot",
                    "data": runtime.state.get_snapshot().model_dump(mode="json"),
                }
            )
            await websocket.send_json(
                {"msg_type": "lease_update", "data": {"is_primary": is_primary}}
            )
            while True:
                packet = await websocket.receive()
                if packet.get("type") == "websocket.disconnect":
                    break
                raw_text = packet.get("text")
                if not raw_text:
                    continue
                try:
                    msg = json.loads(raw_text)
                except (json.JSONDecodeError, TypeError, ValueError):
                    continue
                if not isinstance(msg, dict):
                    continue
                mtype = msg.get("msg_type")
                if mtype == "ping":
                    await websocket.send_json({"msg_type": "pong", "ts": msg.get("ts")})
                elif mtype == "progress_sync":
                    if runtime.primary_ws is websocket:
                        try:
                            prev_level = runtime.state.tower_level
                            prev_wins = runtime.state.wins_count
                            sync = ProgressSyncPayload.model_validate(msg.get("data") or {})
                            accepted, epoch_mismatch = runtime.state.sync_progress(sync)
                            if epoch_mismatch:
                                # Self-heal stale OBS overlay after server restart/reset
                                await websocket.send_json(
                                    {
                                        "msg_type": "state_snapshot",
                                        "data": runtime.state.get_snapshot().model_dump(mode="json"),
                                    }
                                )
                            elif accepted:
                                added_hls = []
                                if sync.new_highlight is not None:
                                    added_hls.append(sync.new_highlight)
                                if sync.new_highlights:
                                    added_hls.extend(sync.new_highlights)
                                for hl in added_hls:
                                    await runtime.bus.broadcast_control(
                                        "highlight_added", hl.model_dump(mode="json")
                                    )
                                if (
                                    runtime.state.tower_level != prev_level
                                    or runtime.state.wins_count != prev_wins
                                ):
                                    await runtime.bus.broadcast_control(
                                        "state_snapshot",
                                        runtime.state.get_snapshot().model_dump(mode="json"),
                                    )
                        except ValidationError:
                            pass
                elif mtype == "telemetry":
                    if runtime.primary_ws is websocket:
                        try:
                            tel = OverlayTelemetry.model_validate(msg.get("data") or {})
                            runtime.state.update_telemetry(tel)
                            await runtime.bus.broadcast_control(
                                "telemetry", tel.model_dump(mode="json")
                            )
                        except ValidationError:
                            pass
        except WebSocketDisconnect:
            pass
        finally:
            await runtime.unregister_overlay_role(websocket)
            await runtime.bus.unregister_overlay(websocket)

    @app.websocket("/ws/control")
    async def ws_control(websocket: WebSocket) -> None:
        host = websocket.client.host if websocket.client else None
        if not _is_local_client(host):
            await websocket.close(code=1008)
            return
        await websocket.accept()
        await runtime.bus.register_control(websocket)
        try:
            await websocket.send_json(
                {
                    "msg_type": "state_snapshot",
                    "data": runtime.state.get_snapshot().model_dump(mode="json"),
                }
            )
            await websocket.send_json(
                {
                    "msg_type": "config_update",
                    "data": runtime.config_store.get().model_dump(mode="json"),
                }
            )
            await websocket.send_json(
                {
                    "msg_type": "adapter_status",
                    "data": runtime.state.get_adapter_status().model_dump(mode="json"),
                }
            )
            while True:
                packet = await websocket.receive()
                if packet.get("type") == "websocket.disconnect":
                    break
                raw_text = packet.get("text")
                if raw_text:
                    try:
                        msg = json.loads(raw_text)
                        if isinstance(msg, dict) and msg.get("msg_type") == "ping":
                            await websocket.send_json({"msg_type": "pong", "ts": msg.get("ts")})
                    except (json.JSONDecodeError, TypeError, ValueError):
                        pass
        except WebSocketDisconnect:
            pass
        finally:
            await runtime.bus.unregister_control(websocket)

    @app.get("/")
    async def serve_overlay_root() -> FileResponse:
        return FileResponse(FRONTEND_DIR / "overlay" / "index.html")

    @app.get("/control", dependencies=[Depends(require_local_admin)])
    async def serve_control_root() -> FileResponse:
        return FileResponse(FRONTEND_DIR / "control" / "index.html")

    @app.get("/play")
    async def serve_party_root() -> FileResponse:
        return FileResponse(FRONTEND_DIR / "play" / "index.html")

    app.mount("/overlay", StaticFiles(directory=FRONTEND_DIR / "overlay"), name="overlay")
    app.mount("/control-assets", StaticFiles(directory=FRONTEND_DIR / "control"), name="control")

    return app


app = create_app()
