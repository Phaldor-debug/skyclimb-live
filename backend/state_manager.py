from __future__ import annotations

from collections import deque
import random
import re
from typing import Any, Optional

from backend.config_store import ConfigStore
from backend.models import (
    AdapterStatus,
    EventType,
    GiftEffectType,
    LastFallInfo,
    LeaderboardEntry,
    NormalizedEvent,
    OverlayTelemetry,
    ProgressSyncPayload,
    SessionSnapshot,
)


CHAOS_PRESETS: dict[str, dict[str, Any]] = {
    "sakin": {
        "label": "Sakin Akış",
        "uninterrupted_climb_seconds": 190.0,
        "base_rose_drop_min": 1.5,
        "base_rose_drop_max": 9.0,
        "like_turbo_per_like": 1.8,
        "combo_window_sec": 2.0,
        "boss_pierces_shield": False,
    },
    "normal": {
        "label": "Dengeli (Önerilen)",
        "uninterrupted_climb_seconds": 150.0,
        "base_rose_drop_min": 2.0,
        "base_rose_drop_max": 15.0,
        "like_turbo_per_like": 1.4,
        "combo_window_sec": 2.5,
        "boss_pierces_shield": True,
    },
    "kaos": {
        "label": "Kaos Fırtınası",
        "uninterrupted_climb_seconds": 115.0,
        "base_rose_drop_min": 3.5,
        "base_rose_drop_max": 22.0,
        "like_turbo_per_like": 2.2,
        "combo_window_sec": 3.5,
        "boss_pierces_shield": True,
    },
    "turnuva": {
        "label": "Turnuva Modu",
        "uninterrupted_climb_seconds": 175.0,
        "base_rose_drop_min": 2.5,
        "base_rose_drop_max": 17.0,
        "like_turbo_per_like": 1.2,
        "combo_window_sec": 3.0,
        "boss_pierces_shield": True,
    },
    "son10dk": {
        "label": "Son 10 Dakika Hype",
        "uninterrupted_climb_seconds": 95.0,
        "base_rose_drop_min": 4.0,
        "base_rose_drop_max": 26.0,
        "like_turbo_per_like": 2.8,
        "combo_window_sec": 4.0,
        "boss_pierces_shield": True,
    },
}


def classify_gift_fallback(coins: int) -> tuple[GiftEffectType, float]:
    """Monotone fallback tier when a gift isn't explicitly listed/enabled in gift_rules."""
    if coins >= 100:
        return GiftEffectType.EARTHQUAKE_BOSS, min(3.5, 2.0 + coins / 5000.0)
    if coins >= 20:
        return GiftEffectType.RESCUE_JETPACK, 1.2
    if coins >= 5:
        return GiftEffectType.SABOTAGE_BIG, 1.4
    return GiftEffectType.SABOTAGE_SMALL, 1.0


def mask_blocked_words(text: str, blocked_words: list[str]) -> str:
    if not text or not blocked_words:
        return text
    terms = [re.escape(w.strip()) for w in blocked_words if w and w.strip()]
    if not terms:
        return text
    pattern = re.compile("|".join(terms), flags=re.IGNORECASE)
    return pattern.sub("***", text)


class StateManager:
    """Holds live session metrics, leaderboards, lease status, and bounded event history."""

    def __init__(self, config_store: ConfigStore, max_recent: int = 100) -> None:
        self.config_store = config_store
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

        self._saboteurs: dict[str, LeaderboardEntry] = {}
        self._saviors: dict[str, LeaderboardEntry] = {}
        self._recent_events: deque[NormalizedEvent] = deque(maxlen=max_recent)
        self._adapter_status: AdapterStatus = AdapterStatus()
        self._last_won_level: int = 0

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
        """Resolves effect, power, and coin value using ConfigStore rules."""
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

    def record_event(self, event: NormalizedEvent) -> NormalizedEvent:
        cfg = self.config_store.get()
        masked_user = mask_blocked_words(event.username, cfg.blocked_words)
        masked_nick = mask_blocked_words(event.nickname or event.username, cfg.blocked_words)
        masked_comment = mask_blocked_words(event.comment_text, cfg.blocked_words)
        sanitized = event.model_copy(
            update={
                "username": masked_user,
                "nickname": masked_nick,
                "comment_text": masked_comment,
            }
        )

        enriched = self.enrich_gift_event(sanitized)
        self.total_events += 1
        self._recent_events.appendleft(enriched)

        if enriched.type == EventType.LIKE:
            self.total_likes += max(1, enriched.count)
        elif enriched.type == EventType.GIFT:
            gift_count = max(1, enriched.count)
            spent_coins = max(1, enriched.coins) * gift_count
            self.total_gifts += gift_count
            self.total_coins += spent_coins

            is_rescue = enriched.effect in (
                GiftEffectType.RESCUE_JETPACK,
                GiftEffectType.RESCUE_ELEVATOR,
            )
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

            # Keep long-running stream memory bounded to top 500 entries per board
            if len(board) > 500:
                lowest_key = min(board, key=lambda k: (board[k].total_coins, board[k].action_count))
                board.pop(lowest_key, None)

        return enriched

    def sync_progress(self, payload: ProgressSyncPayload) -> bool:
        if payload.reset_epoch != self.reset_epoch:
            return False
        if payload.tower_level < self.tower_level:
            return False

        level_advanced = payload.tower_level > self.tower_level
        self.current_meters = payload.meters
        self.checkpoint_meters = payload.checkpoint
        self.tower_level = payload.tower_level
        if payload.meters > self.highest_meters:
            self.highest_meters = payload.meters
        if level_advanced:
            self.last_fall = payload.last_fall
        elif payload.last_fall is not None:
            self.last_fall = payload.last_fall
        if payload.win_triggered and payload.tower_level > self._last_won_level:
            self._last_won_level = payload.tower_level
            self.wins_count += 1
        return True

    def reset_round(self) -> None:
        self.reset_epoch += 1
        self._last_won_level = min(self._last_won_level, max(0, self.tower_level - 1))
        self.current_meters = 0.0
        self.checkpoint_meters = 0.0
        self.last_fall = None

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
        self._saboteurs.clear()
        self._saviors.clear()
        self._recent_events.clear()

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
            primary_overlay_connected=self.primary_overlay_connected,
            overlay_count=self.overlay_count,
            telemetry=self.telemetry.model_copy() if self.telemetry else None,
            saboteurs=self._top_entries(self._saboteurs, limit=5),
            saviors=self._top_entries(self._saviors, limit=5),
            recent_events=list(self._recent_events)[:recent_limit],
            adapter_status=self.get_adapter_status(),
        )
