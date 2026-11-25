from __future__ import annotations

from contextlib import asynccontextmanager
import asyncio
import json
import os
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException, Query, Response, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, ValidationError

from backend.adapters.base import BaseAdapter, EventBus
from backend.adapters.mock_adapter import MockAdapter
from backend.adapters.tikfinity_adapter import TikFinityAdapter
from backend.adapters.tiktok_adapter import TikTokLiveAdapter
from backend.avatar_proxy import AvatarProxy, render_fallback_svg
from backend.config_store import ConfigStore
from backend.models import (
    AdapterConfig,
    AdapterMode,
    AdapterStatus,
    GameConfig,
    MockEventRequest,
    NormalizedEvent,
    ProgressSyncPayload,
)
from backend.state_manager import StateManager


BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
CONFIG_PATH = Path(os.environ.get("SKYCLIMB_CONFIG_PATH", str(BASE_DIR / "config.json")))


class StressRequest(BaseModel):
    count: int = 100


class DemoRequest(BaseModel):
    enabled: bool


class GameActionRequest(BaseModel):
    action: str


class AppRuntime:
    """Holds shared application singletons for clean testing and lifecycle management."""

    def __init__(self, config_path: Path = CONFIG_PATH) -> None:
        self.config_store = ConfigStore(config_path)
        self.state = StateManager(self.config_store)
        self.bus = EventBus()
        self.avatar_proxy = AvatarProxy()
        self.adapter: Optional[BaseAdapter] = None
        self._adapter_lock = asyncio.Lock()

    async def handle_event(self, event: NormalizedEvent) -> None:
        enriched = self.state.record_event(event)
        await self.bus.broadcast_all("event", enriched.model_dump(mode="json"))

    async def handle_status(self, status: AdapterStatus) -> None:
        self.state.set_adapter_status(status)
        await self.bus.broadcast_control("adapter_status", status.model_dump(mode="json"))

    async def switch_adapter(self, cfg: AdapterConfig) -> AdapterStatus:
        async with self._adapter_lock:
            return await self._switch_adapter_unlocked(cfg)

    async def ensure_mock_adapter(self) -> MockAdapter:
        async with self._adapter_lock:
            if not isinstance(self.adapter, MockAdapter):
                await self._switch_adapter_unlocked(AdapterConfig(mode=AdapterMode.MOCK))
            assert isinstance(self.adapter, MockAdapter)
            return self.adapter

    async def _switch_adapter_unlocked(self, cfg: AdapterConfig) -> AdapterStatus:
        if self.adapter is not None:
            await self.adapter.stop()

        if cfg.mode == AdapterMode.MOCK:
            self.adapter = MockAdapter(self.handle_event, self.handle_status)
        elif cfg.mode == AdapterMode.TIKFINITY:
            self.adapter = TikFinityAdapter(
                cfg.tikfinity_url, self.handle_event, self.handle_status
            )
        elif cfg.mode == AdapterMode.TIKTOK:
            if not cfg.tiktok_username.strip():
                self.adapter = MockAdapter(self.handle_event, self.handle_status)
                await self.adapter.start()
                raise HTTPException(
                    status_code=400,
                    detail="TikTokLive modu için kullanıcı adı boş olamaz.",
                )
            self.adapter = TikTokLiveAdapter(
                username=cfg.tiktok_username,
                euler_api_key=cfg.euler_api_key,
                on_event=self.handle_event,
                on_status=self.handle_status,
            )
        else:
            raise HTTPException(status_code=400, detail="Desteklenmeyen adaptör modu.")

        await self.adapter.start()
        return self.adapter.status()


def create_app(config_path: Path = CONFIG_PATH) -> FastAPI:
    runtime = AppRuntime(config_path=config_path)

    @asynccontextmanager
    async def lifespan(_app: FastAPI):
        await runtime.avatar_proxy.startup()
        runtime.adapter = MockAdapter(runtime.handle_event, runtime.handle_status)
        await runtime.adapter.start()
        yield
        if runtime.adapter is not None:
            await runtime.adapter.stop()
        await runtime.avatar_proxy.shutdown()

    app = FastAPI(title="SkyClimb Sabotaj Kulesi", version="1.0.0", lifespan=lifespan)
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
        return {"status": "ok", "version": "1.0.0"}

    @app.get("/api/state")
    async def get_state() -> dict:
        return runtime.state.get_snapshot().model_dump(mode="json")

    @app.get("/api/config")
    async def get_config() -> dict:
        return runtime.config_store.get().model_dump(mode="json")

    @app.put("/api/config")
    async def update_config(cfg: GameConfig) -> dict:
        saved = runtime.config_store.update(cfg)
        payload = saved.model_dump(mode="json")
        await runtime.bus.broadcast_all("config_update", payload)
        return payload

    @app.post("/api/adapter")
    async def set_adapter(cfg: AdapterConfig) -> dict:
        st = await runtime.switch_adapter(cfg)
        return st.model_dump(mode="json")

    @app.post("/api/mock/event")
    async def mock_event(req: MockEventRequest) -> dict:
        adapter = await runtime.ensure_mock_adapter()
        ev = await adapter.trigger_manual(req)
        return ev.model_dump(mode="json")

    @app.post("/api/mock/stress")
    async def mock_stress(req: StressRequest) -> dict:
        adapter = await runtime.ensure_mock_adapter()
        count = max(1, min(req.count, 300))
        await adapter.trigger_stress_test(count)
        return {"started": True, "count": count}

    @app.post("/api/mock/demo")
    async def mock_demo(req: DemoRequest) -> dict:
        adapter = await runtime.ensure_mock_adapter()
        st = await adapter.set_demo(req.enabled)
        return st.model_dump(mode="json")

    @app.post("/api/game/action")
    async def game_action(req: GameActionRequest) -> dict:
        if req.action == "reset_round":
            runtime.state.reset_round()
            await runtime.bus.broadcast_overlay("control_action", {"action": "reset_round"})
            return {"ok": True, "action": "reset_round"}
        if req.action == "reset_session":
            runtime.state.reset_session()
            await runtime.bus.broadcast_overlay("control_action", {"action": "reset_session"})
            return {"ok": True, "action": "reset_session"}
        if req.action == "toggle_safe_zone":
            cur = runtime.config_store.get()
            updated = runtime.config_store.update(
                cur.model_copy(update={"show_safe_zone": not cur.show_safe_zone})
            )
            payload = updated.model_dump(mode="json")
            await runtime.bus.broadcast_all("config_update", payload)
            return {"ok": True, "config": payload}
        raise HTTPException(status_code=400, detail="Bilinmeyen oyun aksiyonu.")

    @app.get("/api/avatar")
    async def get_avatar(
        url: str = Query(..., min_length=8),
        seed: str = Query("user", max_length=64),
    ) -> Response:
        try:
            body, ctype, _ = await runtime.avatar_proxy.fetch_avatar(url, seed=seed)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        return Response(
            content=body,
            media_type=ctype,
            headers={
                "Access-Control-Allow-Origin": "*",
                "Cache-Control": "public, max-age=3600",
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
    async def ws_overlay(websocket: WebSocket) -> None:
        await websocket.accept()
        await runtime.bus.register_overlay(websocket)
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
                if isinstance(msg, dict) and msg.get("msg_type") == "progress_sync":
                    try:
                        sync = ProgressSyncPayload.model_validate(msg.get("data") or {})
                        runtime.state.sync_progress(sync)
                    except ValidationError:
                        pass
        except WebSocketDisconnect:
            pass
        finally:
            await runtime.bus.unregister_overlay(websocket)

    @app.websocket("/ws/control")
    async def ws_control(websocket: WebSocket) -> None:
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
        except WebSocketDisconnect:
            pass
        finally:
            await runtime.bus.unregister_control(websocket)

    @app.get("/")
    async def serve_overlay_root() -> FileResponse:
        return FileResponse(FRONTEND_DIR / "overlay" / "index.html")

    @app.get("/control")
    async def serve_control_root() -> FileResponse:
        return FileResponse(FRONTEND_DIR / "control" / "index.html")

    app.mount("/overlay", StaticFiles(directory=FRONTEND_DIR / "overlay"), name="overlay")
    app.mount("/control-assets", StaticFiles(directory=FRONTEND_DIR / "control"), name="control")

    return app


app = create_app()
