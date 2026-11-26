from __future__ import annotations

from collections import OrderedDict, deque
import random
import time
from typing import Any, Optional

from backend.adapters.base import build_proxy_avatar_url
from backend.config_store import ConfigStore
from backend.models import (
    AdapterStatus,
    EventType,
    GiftEffectType,
    HighlightMoment,
    LastFallInfo,
    LeaderboardEntry,
    NormalizedEvent,
    OverlayTelemetry,
    ProgressSyncPayload,
    SessionSnapshot,
    TeamConfig,
    WallScar,
    WinnerEntry,
    default_gift_rules,
)
from backend.moderation import sanitize_display_text
from backend.session_store import SessionStore


CHAOS_PRESETS: dict[str, dict[str, Any]] = {
    "sakin": {
        "label": "Sakin Akış",
        "uninterrupted_climb_seconds": 110.0,
        "base_rose_drop_min": 1.5,
        "base_rose_drop_max": 9.0,
        "like_turbo_per_like": 1.8,
        "combo_window_sec": 2.0,
        "boss_pierces_shield": False,
    },
    "normal": {
        "label": "Dengeli (Önerilen)",
        "uninterrupted_climb_seconds": 90.0,
        "base_rose_drop_min": 2.0,
        "base_rose_drop_max": 15.0,
        "like_turbo_per_like": 1.4,
        "combo_window_sec": 2.5,
        "boss_pierces_shield": True,
    },
    "kaos": {
        "label": "Kaos Fırtınası",
        "uninterrupted_climb_seconds": 72.0,
        "base_rose_drop_min": 3.5,
        "base_rose_drop_max": 22.0,
        "like_turbo_per_like": 2.2,
        "combo_window_sec": 3.5,
        "boss_pierces_shield": True,
    },
    "turnuva": {
        "label": "Turnuva Modu",
        "uninterrupted_climb_seconds": 100.0,
        "base_rose_drop_min": 2.5,
        "base_rose_drop_max": 17.0,
        "like_turbo_per_like": 1.2,
        "combo_window_sec": 3.0,
        "boss_pierces_shield": True,
    },
    "son10dk": {
        "label": "Son 10 Dakika Hype",
        "uninterrupted_climb_seconds": 60.0,
        "base_rose_drop_min": 4.0,
        "base_rose_drop_max": 26.0,
        "like_turbo_per_like": 2.8,
        "combo_window_sec": 4.0,
        "boss_pierces_shield": True,
    },
}

TEAM_PRESETS: dict[str, TeamConfig] = {
    "sabotage_vs_rescue": TeamConfig(
        enabled=False,
        preset="sabotage_vs_rescue",
        left_code="SABOTAJ",
        left_label="😈 SABOTAJ",
        left_color="#ff3b7f",
        right_code="KURTAR",
        right_label="🚀 KURTARICI",
        right_color="#10b981",
    ),
    "gs_fb": TeamConfig(
        enabled=True,
        preset="gs_fb",
        left_code="GS",
        left_label="GS 🦁",
        left_color="#fbbf24",
        right_code="FB",
        right_label="FB 🐤",
        right_color="#38bdf8",
    ),
    "tr_global": TeamConfig(
        enabled=True,
        preset="tr_global",
        left_code="TR",
        left_label="TR 🇹🇷",
        left_color="#ef4444",
        right_code="GL",
        right_label="GLOBAL 🌍",
        right_color="#38bdf8",
    ),
    "kiz_erkek": TeamConfig(
        enabled=True,
        preset="kiz_erkek",
        left_code="KIZ",
        left_label="KIZLAR 💖",
        left_color="#ec4899",
        right_code="ERK",
        right_label="ERKEKLER ⚡",
        right_color="#00e5ff",
    ),
}


def classify_gift_fallback(coins: int) -> tuple[GiftEffectType, float]:
    """Monotone fallback tier when a gift isn't explicitly listed/enabled in gift_rules."""
    if coins >= 100:
        return GiftEffectType.EARTHQUAKE_BOSS, min(3.8, 2.0 + coins / 5000.0)
    if coins >= 20:
        return GiftEffectType.RESCUE_JETPACK, 1.2
    if coins >= 5:
        return GiftEffectType.SABOTAGE_BIG, 1.45
    return GiftEffectType.SABOTAGE_SMALL, 1.0


class StateManager:
    """Holds live session metrics, moderation lists, scars, highlights, and crash recovery."""

    def __init__(
        self,
        config_store: ConfigStore,
        session_store: Optional[SessionStore] = None,
        max_recent: int = 100,
    ) -> None:
        self.config_store = config_store
        self.session_store = session_store

        self.tower_level: int = 1
        self.current_meters: float = 0.0
        self.highest_meters: float = 0.0
        self.checkpoint_meters: float = 0.0
        self.wins_count: int = 0
        self.total_events: int = 0
        self.total_gifts: int = 0
        self.total_coins: int = 0
        self.total_likes: int = 0

        self.reset_epoch: int = 0
        self.world_seed: int = 20261126
        self.paused: bool = False
        self.pinned_rival: str = ""
        self.last_fall: Optional[LastFallInfo] = None
        self.primary_overlay_connected: bool = False
        self.overlay_count: int = 0
        self.telemetry: Optional[OverlayTelemetry] = None
        self.session_started_at: float = time.time()

        self._saboteurs: dict[str, LeaderboardEntry] = {}
        self._saviors: dict[str, LeaderboardEntry] = {}
        self._winners: dict[str, WinnerEntry] = {}
        self._recent_events: deque[NormalizedEvent] = deque(maxlen=max_recent)
        self._scars: dict[int, WallScar] = {}  # 5m band key -> WallScar
        self._highlights: deque[HighlightMoment] = deque(maxlen=25)

        self.banned_users: set[str] = set()
        self.muted_users: set[str] = set()  # Shadow-Mute
        self._team_members: OrderedDict[str, tuple[str, float]] = OrderedDict()  # user_id -> (side, ts)
        self.team_scores: dict[str, int] = {"left": 0, "right": 0}
        self._free_cmd_cooldowns: dict[str, float] = {}

        self._adapter_status: AdapterStatus = AdapterStatus()
        self._last_won_level: int = 0
        self._last_persist_ts: float = 0.0

        self._try_restore_session()

    def _try_restore_session(self) -> None:
        if self.session_store is None:
            return
        raw = self.session_store.load_if_fresh()
        if not raw:
            return
        try:
            self.tower_level = max(1, int(raw.get("tower_level") or 1))
            self.current_meters = max(0.0, float(raw.get("current_meters") or 0.0))
            self.highest_meters = max(0.0, float(raw.get("highest_meters") or 0.0))
            self.checkpoint_meters = max(0.0, float(raw.get("checkpoint_meters") or 0.0))
            self.wins_count = max(0, int(raw.get("wins_count") or 0))
            self.total_gifts = max(0, int(raw.get("total_gifts") or 0))
            self.total_coins = max(0, int(raw.get("total_coins") or 0))
            self.total_likes = max(0, int(raw.get("total_likes") or 0))
            self.reset_epoch = max(0, int(raw.get("reset_epoch") or 0))
            self.world_seed = int(raw.get("world_seed") or self.world_seed)
            self.pinned_rival = str(raw.get("pinned_rival") or "")
            self.session_started_at = float(raw.get("session_started_at") or self.session_started_at)
            self._last_won_level = max(0, int(raw.get("last_won_level") or 0))

            if isinstance(raw.get("last_fall"), dict):
                self.last_fall = LastFallInfo.model_validate(raw["last_fall"])
            for item in raw.get("saboteurs") or []:
                entry = LeaderboardEntry.model_validate(item)
                self._saboteurs[entry.user_id] = entry
            for item in raw.get("saviors") or []:
                entry = LeaderboardEntry.model_validate(item)
                self._saviors[entry.user_id] = entry
            for item in raw.get("winners") or []:
                w_entry = WinnerEntry.model_validate(item)
                w_key = (w_entry.user_id or w_entry.username or w_entry.nickname).strip().lower()
                if w_key:
                    self._winners[w_key] = w_entry
            for sc in raw.get("scars") or []:
                scar = WallScar.model_validate(sc)
                band = int(scar.meters // 5)
                self._scars[band] = scar
            for hl in raw.get("highlights") or []:
                self._highlights.append(HighlightMoment.model_validate(hl))
            self.banned_users = set(raw.get("banned_users") or [])
            self.muted_users = set(raw.get("muted_users") or [])
            if isinstance(raw.get("team_scores"), dict):
                self.team_scores = {
                    "left": int(raw["team_scores"].get("left") or 0),
                    "right": int(raw["team_scores"].get("right") or 0),
                }
        except Exception:
            pass

    def persist_session(self, force: bool = False) -> None:
        if self.session_store is None:
            return
        now = time.monotonic()
        if not force and (now - self._last_persist_ts) < 2.5:
            return
        self._last_persist_ts = now
        try:
            self.session_store.save(
                {
                    "tower_level": self.tower_level,
                    "current_meters": self.current_meters,
                    "highest_meters": self.highest_meters,
                    "checkpoint_meters": self.checkpoint_meters,
                    "wins_count": self.wins_count,
                    "total_gifts": self.total_gifts,
                    "total_coins": self.total_coins,
                    "total_likes": self.total_likes,
                    "reset_epoch": self.reset_epoch,
                    "world_seed": self.world_seed,
                    "last_won_level": self._last_won_level,
                    "pinned_rival": self.pinned_rival,
                    "session_started_at": self.session_started_at,
                    "last_fall": self.last_fall.model_dump(mode="json") if self.last_fall else None,
                    "saboteurs": [e.model_dump(mode="json") for e in self._saboteurs.values()],
                    "saviors": [e.model_dump(mode="json") for e in self._saviors.values()],
                    "winners": [w.model_dump(mode="json") for w in self._winners.values()],
                    "scars": [s.model_dump(mode="json") for s in self._scars.values()],
                    "highlights": [h.model_dump(mode="json") for h in self._highlights],
                    "banned_users": sorted(self.banned_users),
                    "muted_users": sorted(self.muted_users),
                    "team_scores": self.team_scores,
                }
            )
        except OSError:
            pass

    def set_adapter_status(self, status: AdapterStatus) -> None:
        self._adapter_status = status

    def get_adapter_status(self) -> AdapterStatus:
        return self._adapter_status.model_copy()

    def set_overlay_lease_info(self, has_primary: bool, total_count: int) -> None:
        self.primary_overlay_connected = has_primary
        self.overlay_count = total_count

    def update_telemetry(self, tel: OverlayTelemetry) -> None:
        self.telemetry = tel

    def enrich_gift_event(self, event: NormalizedEvent) -> NormalizedEvent:
        if event.type != EventType.GIFT:
            return event

        cfg = self.config_store.get()
        name_lower = event.gift_name.strip().lower()
        enabled_rules = [r for r in cfg.gift_rules if r.enabled]

        matched_rule = None
        if event.gift_id > 0:
            matched_rule = next(
                (r for r in enabled_rules if r.gift_id is not None and r.gift_id == event.gift_id),
                None,
            )
        if matched_rule is None:
            matched_rule = next(
                (r for r in enabled_rules if r.gift_name.strip().lower() == name_lower),
                None,
            )

        if matched_rule is not None:
            effect = matched_rule.effect
            power = matched_rule.power
            unit_coins = event.coins if event.coins > 0 else matched_rule.coins
        else:
            unit_coins = max(1, event.coins)
            effect, power = classify_gift_fallback(unit_coins)

        return event.model_copy(
            update={
                "coins": unit_coins,
                "effect": event.effect or effect,
                "power": power,
            }
        )

    def _is_user_in(self, target_set: set[str], user_id: str, username: str) -> bool:
        return (user_id and user_id.lower() in target_set) or (
            username and username.lower() in target_set
        )

    def _resolve_free_chat_action(self, event: NormalizedEvent, cfg) -> tuple[str, str]:
        now = time.monotonic()
        team_side = ""

        if cfg.team_mode.enabled:
            if event.type == EventType.COMMENT and cfg.free_chat_commands:
                upper = event.comment_text.strip().upper()
                left_code = cfg.team_mode.left_code.strip().upper()
                right_code = cfg.team_mode.right_code.strip().upper()
                if upper == left_code or upper.startswith(f"!{left_code}"):
                    prev = self._team_members.get(event.user_id)
                    if not prev or (now - prev[1]) > 600:
                        self._team_members[event.user_id] = ("left", now)
                        self._team_members.move_to_end(event.user_id)
                        while len(self._team_members) > 2000:
                            self._team_members.popitem(last=False)
                        return "join_left", "left"
                    return "", prev[0]
                if upper == right_code or upper.startswith(f"!{right_code}"):
                    prev = self._team_members.get(event.user_id)
                    if not prev or (now - prev[1]) > 600:
                        self._team_members[event.user_id] = ("right", now)
                        self._team_members.move_to_end(event.user_id)
                        while len(self._team_members) > 2000:
                            self._team_members.popitem(last=False)
                        return "join_right", "right"
                    return "", prev[0]
            team_side = self._team_members.get(event.user_id, ("", 0.0))[0]

        if event.type != EventType.COMMENT or not cfg.free_chat_commands:
            return "", team_side

        upper = event.comment_text.strip().upper()
        last_cmd = self._free_cmd_cooldowns.get(event.user_id, -999.0)
        if (now - last_cmd) < 12.0:
            return "", team_side

        if upper in ("!IT", "!DÜŞÜR", "!DUSUR", "!PUSH", "DÜŞÜR", "PUSH", "😈"):
            self._free_cmd_cooldowns[event.user_id] = now
            if len(self._free_cmd_cooldowns) > 1000:
                self._free_cmd_cooldowns.pop(next(iter(self._free_cmd_cooldowns)))
            return "community_push", team_side
        if upper in ("!TUT", "!KURTAR", "!ZIPLA", "!HOP", "!JUMP", "KURTAR", "🚀", "🛡️"):
            self._free_cmd_cooldowns[event.user_id] = now
            if len(self._free_cmd_cooldowns) > 1000:
                self._free_cmd_cooldowns.pop(next(iter(self._free_cmd_cooldowns)))
            return "community_hop", team_side

        return "", team_side

    def record_event(self, event: NormalizedEvent) -> Optional[NormalizedEvent]:
        """Sanitizes, moderates, enriches, and records an incoming event. Returns None if banned."""
        if self._is_user_in(self.banned_users, event.user_id, event.username):
            return None

        cfg = self.config_store.get()
        is_shadow_muted = self._is_user_in(self.muted_users, event.user_id, event.username)

        if is_shadow_muted:
            # Shadow-Mute: gifts still apply anonymously, never exposing troll nick/comment/PFP
            if event.type == EventType.COMMENT:
                return None
            sanitized = event.model_copy(
                update={
                    "username": "izleyici",
                    "nickname": "Gizli İzleyici",
                    "avatar_url": build_proxy_avatar_url("", "izleyici"),
                    "comment_text": "",
                }
            )
        else:
            masked_user = sanitize_display_text(
                event.username, cfg.blocked_words, default_filter=cfg.default_profanity_filter
            )
            masked_nick = sanitize_display_text(
                event.nickname or event.username,
                cfg.blocked_words,
                default_filter=cfg.default_profanity_filter,
            )
            masked_comment = sanitize_display_text(
                event.comment_text, cfg.blocked_words, default_filter=cfg.default_profanity_filter
            )
            avatar_url = event.avatar_url
            if cfg.pfp_safe_mode:
                avatar_url = build_proxy_avatar_url("", masked_user or "u")
            sanitized = event.model_copy(
                update={
                    "username": masked_user,
                    "nickname": masked_nick,
                    "comment_text": masked_comment,
                    "avatar_url": avatar_url,
                }
            )

        enriched = self.enrich_gift_event(sanitized)
        if cfg.hide_low_coin_pfp and enriched.type == EventType.GIFT and enriched.coins <= 1:
            enriched = enriched.model_copy(
                update={"avatar_url": build_proxy_avatar_url("", enriched.username or "u")}
            )

        chat_act, team_side = self._resolve_free_chat_action(enriched, cfg)
        if chat_act or team_side:
            enriched = enriched.model_copy(update={"chat_action": chat_act, "team_side": team_side})

        self.total_events += 1
        self._recent_events.appendleft(enriched)

        if enriched.type == EventType.LIKE:
            self.total_likes += max(1, enriched.count)
            if team_side in ("left", "right"):
                self.team_scores[team_side] += max(1, enriched.count)
        elif enriched.type == EventType.GIFT:
            gift_count = max(1, enriched.count)
            spent_coins = max(1, enriched.coins) * gift_count
            self.total_gifts += gift_count
            self.total_coins += spent_coins

            is_rescue = enriched.effect in (
                GiftEffectType.RESCUE_JETPACK,
                GiftEffectType.RESCUE_ELEVATOR,
            )
            if cfg.team_mode.enabled:
                if team_side in ("left", "right"):
                    self.team_scores[team_side] += spent_coins * 5
            else:
                self.team_scores["right" if is_rescue else "left"] += spent_coins * 5

            board = self._saviors if is_rescue else self._saboteurs
            existing = board.get(enriched.user_id)
            if existing is None:
                board[enriched.user_id] = LeaderboardEntry(
                    user_id=enriched.user_id,
                    username=enriched.username,
                    nickname=enriched.nickname or enriched.username,
                    avatar_url=enriched.avatar_url,
                    total_coins=spent_coins,
                    action_count=gift_count,
                )
            else:
                existing.total_coins += spent_coins
                existing.action_count += gift_count
                if enriched.avatar_url:
                    existing.avatar_url = enriched.avatar_url
                if enriched.nickname:
                    existing.nickname = enriched.nickname

            if len(board) > 500:
                lowest_key = min(board, key=lambda k: (board[k].total_coins, board[k].action_count))
                board.pop(lowest_key, None)

        self.persist_session(force=False)
        return enriched

    def apply_moderation(self, action: str, user_id: str, username: str) -> list[str]:
        sentinel = {"", "anon", "izleyici", "gizli izleyici", "***"}
        uid = (user_id or "").strip().lower()
        uname = (username or "").strip().lower()
        keys = {k for k in (uid, uname) if k not in sentinel}

        if action == "ban":
            self.banned_users.update(keys)
            self.redact_user(keys)
        elif action == "unban":
            self.banned_users.difference_update(keys)
        elif action == "shadow_mute":
            self.muted_users.update(keys)
            self.redact_user(keys)
        elif action == "unmute":
            self.muted_users.difference_update(keys)
        elif action == "veto":
            self.redact_user(keys)

        self.persist_session(force=True)
        return sorted(keys)

    def scrub_all_avatars(self) -> None:
        """Replaces all cached/stored user avatars with safe initials SVG URLs."""
        for board in (self._saboteurs, self._saviors):
            for entry in board.values():
                entry.avatar_url = build_proxy_avatar_url("", entry.username or "u")
        for winner in self._winners.values():
            winner.avatar_url = build_proxy_avatar_url("", winner.username or winner.nickname or "u")
        for band, sc in list(self._scars.items()):
            self._scars[band] = sc.model_copy(
                update={"avatar_url": build_proxy_avatar_url("", sc.nickname or "u")}
            )
        scrubbed_events = [
            ev.model_copy(update={"avatar_url": build_proxy_avatar_url("", ev.username or "u")})
            for ev in self._recent_events
        ]
        self._recent_events.clear()
        self._recent_events.extend(scrubbed_events)
        self.persist_session(force=True)

    def redact_user(self, keys: set[str]) -> None:
        """Removes user's name/scars/highlights/rival/entries retroactively (Veto)."""
        if not keys:
            return
        if self.pinned_rival.strip().lower() in keys:
            self.pinned_rival = ""
        if self.last_fall and (
            self.last_fall.user_id.strip().lower() in keys
            or self.last_fall.by_nickname.strip().lower() in keys
        ):
            self.last_fall = None

        for board in (self._saboteurs, self._saviors):
            to_del = [
                k
                for k, v in board.items()
                if k.lower() in keys or v.username.lower() in keys or v.nickname.lower() in keys
            ]
            for k in to_del:
                board.pop(k, None)

        win_del = [
            k
            for k, w in self._winners.items()
            if k.lower() in keys
            or w.user_id.lower() in keys
            or w.username.lower() in keys
            or w.nickname.lower() in keys
        ]
        for k in win_del:
            self._winners.pop(k, None)

        scar_del = [
            band
            for band, sc in self._scars.items()
            if sc.user_id.lower() in keys or sc.nickname.lower() in keys
        ]
        for band in scar_del:
            self._scars.pop(band, None)

        filtered_hl = [
            hl
            for hl in self._highlights
            if hl.user_id.lower() not in keys and hl.actor.strip().lower() not in keys
        ]
        self._highlights.clear()
        self._highlights.extend(filtered_hl)

        filtered_recent = [
            ev
            for ev in self._recent_events
            if ev.user_id.lower() not in keys and ev.username.lower() not in keys
        ]
        self._recent_events.clear()
        self._recent_events.extend(filtered_recent)

    def sync_progress(self, payload: ProgressSyncPayload) -> tuple[bool, bool]:
        """Returns (accepted, epoch_mismatch)."""
        if payload.reset_epoch != self.reset_epoch:
            return False, True
        if payload.tower_level < self.tower_level:
            return False, False

        level_advanced = payload.tower_level > self.tower_level
        self.current_meters = payload.meters
        self.checkpoint_meters = payload.checkpoint
        self.tower_level = payload.tower_level
        if payload.world_seed is not None and (level_advanced or payload.world_seed != self.world_seed):
            self.world_seed = payload.world_seed
        if payload.meters > self.highest_meters:
            self.highest_meters = payload.meters
        if level_advanced:
            self.last_fall = payload.last_fall
        elif payload.last_fall is not None:
            self.last_fall = payload.last_fall

        scars_to_add: list[WallScar] = []
        if payload.new_scar is not None:
            scars_to_add.append(payload.new_scar)
        if payload.new_scars:
            scars_to_add.extend(payload.new_scars)

        for scar in scars_to_add:
            band = int(scar.meters // 5)
            prev_scar = self._scars.get(band)
            if prev_scar is None or scar.lost_meters >= prev_scar.lost_meters:
                self._scars[band] = scar
                while len(self._scars) > 12:
                    oldest_band = min(self._scars, key=lambda b: self._scars[b].timestamp)
                    self._scars.pop(oldest_band, None)

        hls_to_add: list[HighlightMoment] = []
        if payload.new_highlight is not None:
            hls_to_add.append(payload.new_highlight)
        if payload.new_highlights:
            hls_to_add.extend(payload.new_highlights)

        for hl in hls_to_add:
            if not any(h.id == hl.id for h in self._highlights):
                self._highlights.appendleft(hl)

        if payload.win_triggered and payload.tower_level > self._last_won_level:
            self._last_won_level = payload.tower_level
            self.wins_count += 1
            w_uid = (payload.winner_user_id or "").strip()
            w_uname = (payload.winner_username or "").strip()
            w_nick = (payload.winner_nickname or w_uname).strip()
            w_key = (w_uid or w_uname or w_nick).lower()
            if w_key:
                prev_w = self._winners.get(w_key)
                if prev_w is None:
                    self._winners[w_key] = WinnerEntry(
                        user_id=w_uid or w_key,
                        username=w_uname or w_nick or w_key,
                        nickname=w_nick or w_uname or w_key,
                        avatar_url=payload.winner_avatar_url or "",
                        wins=1,
                        total_coins=max(0, int(payload.winner_coins or 0)),
                        last_won_at=time.time(),
                    )
                else:
                    prev_w.wins += 1
                    prev_w.total_coins = max(prev_w.total_coins, int(payload.winner_coins or 0))
                    if w_nick:
                        prev_w.nickname = w_nick
                    if payload.winner_avatar_url:
                        prev_w.avatar_url = payload.winner_avatar_url
                    prev_w.last_won_at = time.time()

        self.persist_session(force=False)
        return True, False

    def reset_round(self) -> None:
        self.reset_epoch += 1
        # Rotate world seed every round so towers never repeat identically!
        self.world_seed = random.randint(100000, 99999999)
        self._last_won_level = min(self._last_won_level, max(0, self.tower_level - 1))
        self.current_meters = 0.0
        self.checkpoint_meters = 0.0
        self.last_fall = None
        self.persist_session(force=True)

    def reset_session(self) -> None:
        self.reset_epoch += 1
        self.world_seed = random.randint(100000, 99999999)
        self.tower_level = 1
        self._last_won_level = 0
        self.current_meters = 0.0
        self.highest_meters = 0.0
        self.checkpoint_meters = 0.0
        self.wins_count = 0
        self.total_events = 0
        self.total_gifts = 0
        self.total_coins = 0
        self.total_likes = 0
        self.paused = False
        self.pinned_rival = ""
        self.last_fall = None
        self.session_started_at = time.time()
        self.team_scores = {"left": 0, "right": 0}
        self._saboteurs.clear()
        self._saviors.clear()
        self._winners.clear()
        self._recent_events.clear()
        self._scars.clear()
        self._highlights.clear()
        self._team_members.clear()
        self.persist_session(force=True)

    def _top_entries(self, board: dict[str, LeaderboardEntry], limit: int = 5) -> list[LeaderboardEntry]:
        ranked = sorted(board.values(), key=lambda e: (-e.total_coins, -e.action_count))
        return [entry.model_copy() for entry in ranked[:limit]]

    def get_snapshot(self, recent_limit: int = 30) -> SessionSnapshot:
        return SessionSnapshot(
            tower_level=self.tower_level,
            current_meters=round(self.current_meters, 1),
            highest_meters=round(self.highest_meters, 1),
            checkpoint_meters=round(self.checkpoint_meters, 1),
            wins_count=self.wins_count,
            total_events=self.total_events,
            total_gifts=self.total_gifts,
            total_coins=self.total_coins,
            total_likes=self.total_likes,
            reset_epoch=self.reset_epoch,
            world_seed=self.world_seed,
            paused=self.paused,
            pinned_rival=self.pinned_rival,
            last_fall=self.last_fall.model_copy() if self.last_fall else None,
            scars=sorted(self._scars.values(), key=lambda s: -s.meters),
            highlights=list(self._highlights),
            banned_users=sorted(self.banned_users),
            muted_users=sorted(self.muted_users),
            team_scores=dict(self.team_scores),
            session_started_at=self.session_started_at,
            primary_overlay_connected=self.primary_overlay_connected,
            overlay_count=self.overlay_count,
            telemetry=self.telemetry.model_copy() if self.telemetry else None,
            saboteurs=self._top_entries(self._saboteurs, limit=5),
            saviors=self._top_entries(self._saviors, limit=5),
            winners=[
                w.model_copy()
                for w in sorted(
                    self._winners.values(),
                    key=lambda e: (-e.wins, -e.total_coins, -e.last_won_at),
                )[:12]
            ],
            recent_events=list(self._recent_events)[:recent_limit],
            adapter_status=self.get_adapter_status(),
        )


def build_economy_rules(profile: str) -> list:
    return default_gift_rules(profile=profile)
