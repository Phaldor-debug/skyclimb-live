from __future__ import annotations

from collections import deque
from typing import Optional

from backend.config_store import ConfigStore
from backend.models import (
    AdapterStatus,
    EventType,
    GiftEffectType,
    LeaderboardEntry,
    NormalizedEvent,
    ProgressSyncPayload,
    SessionSnapshot,
)


def classify_gift_fallback(coins: int) -> tuple[GiftEffectType, float]:
    """Fallback effect tier when a gift name isn't explicitly listed in gift_rules."""
    if coins >= 100:
        return GiftEffectType.EARTHQUAKE_BOSS, min(3.5, 1.8 + coins / 5000.0)
    if coins >= 30:
        return GiftEffectType.SABOTAGE_BIG, 1.5
    if coins >= 5:
        return GiftEffectType.RESCUE_JETPACK, 1.15
    return GiftEffectType.SABOTAGE_SMALL, 1.0


class StateManager:
    """Holds live session metrics, leaderboards, and bounded event history."""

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

        self._saboteurs: dict[str, LeaderboardEntry] = {}
        self._saviors: dict[str, LeaderboardEntry] = {}
        self._recent_events: deque[NormalizedEvent] = deque(maxlen=max_recent)
        self._adapter_status: AdapterStatus = AdapterStatus()
        self._last_won_level: int = 0

    def set_adapter_status(self, status: AdapterStatus) -> None:
        self._adapter_status = status

    def get_adapter_status(self) -> AdapterStatus:
        return self._adapter_status.model_copy()

    def enrich_gift_event(self, event: NormalizedEvent) -> NormalizedEvent:
        """Resolves effect, power, and coin value using ConfigStore rules."""
        if event.type != EventType.GIFT:
            return event

        cfg = self.config_store.get()
        name_lower = event.gift_name.strip().lower()
        matched_rule = next(
            (r for r in cfg.gift_rules if r.gift_name.strip().lower() == name_lower),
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
        enriched = self.enrich_gift_event(event)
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

        return enriched

    def sync_progress(self, payload: ProgressSyncPayload) -> None:
        self.current_meters = payload.meters
        self.checkpoint_meters = payload.checkpoint
        if payload.tower_level >= self.tower_level:
            self.tower_level = payload.tower_level
        if payload.meters > self.highest_meters:
            self.highest_meters = payload.meters
        if payload.win_triggered and payload.tower_level > self._last_won_level:
            self._last_won_level = payload.tower_level
            self.wins_count += 1

    def reset_round(self) -> None:
        self.current_meters = 0.0
        self.checkpoint_meters = 0.0

    def reset_session(self) -> None:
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
            saboteurs=self._top_entries(self._saboteurs, limit=5),
            saviors=self._top_entries(self._saviors, limit=5),
            recent_events=list(self._recent_events)[:recent_limit],
            adapter_status=self.get_adapter_status(),
        )
