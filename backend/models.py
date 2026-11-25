from __future__ import annotations

from enum import Enum
from typing import Optional
import time
import uuid

from pydantic import BaseModel, Field, model_validator


class EventType(str, Enum):
    GIFT = "gift"
    LIKE = "like"
    COMMENT = "comment"
    FOLLOW = "follow"
    SYSTEM = "system"
    CONTROL = "control"


class GiftEffectType(str, Enum):
    SABOTAGE_SMALL = "sabotage_small"
    SABOTAGE_BIG = "sabotage_big"
    RESCUE_JETPACK = "rescue_jetpack"
    RESCUE_ELEVATOR = "rescue_elevator"
    EARTHQUAKE_BOSS = "earthquake_boss"


class AdapterMode(str, Enum):
    MOCK = "mock"
    TIKTOK = "tiktok"
    TIKFINITY = "tikfinity"


class NormalizedEvent(BaseModel):
    """Canonical event payload emitted by all adapters and sent to the overlay/control WS."""

    event_id: str = Field(default_factory=lambda: uuid.uuid4().hex[:12])
    type: EventType
    user_id: str = "anon"
    username: str = "izleyici"
    nickname: str = "İzleyici"
    avatar_url: str = ""
    gift_name: str = ""
    gift_id: int = 0
    coins: int = 0
    count: int = 1
    effect: Optional[GiftEffectType] = None
    power: float = 1.0
    comment_text: str = ""
    timestamp: float = Field(default_factory=time.time)


class GiftRule(BaseModel):
    """Maps a TikTok gift name (case-insensitive) to a game effect."""

    gift_name: str
    display_label: str
    icon: str = "🎁"
    coins: int = Field(default=1, ge=1)
    effect: GiftEffectType
    power: float = Field(default=1.0, ge=0.2, le=10.0)


def default_gift_rules() -> list[GiftRule]:
    return [
        GiftRule(
            gift_name="Rose",
            display_label="Gül (Kar Topu)",
            icon="🌹",
            coins=1,
            effect=GiftEffectType.SABOTAGE_SMALL,
            power=1.0,
        ),
        GiftRule(
            gift_name="GG",
            display_label="GG (Taş)",
            icon="✌️",
            coins=1,
            effect=GiftEffectType.SABOTAGE_SMALL,
            power=1.0,
        ),
        GiftRule(
            gift_name="Finger Heart",
            display_label="Parmak Kalp (Buz)",
            icon="🫰",
            coins=5,
            effect=GiftEffectType.SABOTAGE_BIG,
            power=1.5,
        ),
        GiftRule(
            gift_name="Doughnut",
            display_label="Donut (Roket + Kalkan)",
            icon="🍩",
            coins=30,
            effect=GiftEffectType.RESCUE_JETPACK,
            power=1.2,
        ),
        GiftRule(
            gift_name="Donut",
            display_label="Donut (Roket + Kalkan)",
            icon="🍩",
            coins=30,
            effect=GiftEffectType.RESCUE_JETPACK,
            power=1.2,
        ),
        GiftRule(
            gift_name="Heart Me",
            display_label="Kalp (Roket + Kalkan)",
            icon="💖",
            coins=1,
            effect=GiftEffectType.RESCUE_JETPACK,
            power=1.0,
        ),
        GiftRule(
            gift_name="Perfume",
            display_label="Parfüm (Süper Asansör)",
            icon="💎",
            coins=20,
            effect=GiftEffectType.RESCUE_ELEVATOR,
            power=1.0,
        ),
        GiftRule(
            gift_name="Hand Hearts",
            display_label="El Kalpleri (Süper Asansör)",
            icon="🫶",
            coins=100,
            effect=GiftEffectType.RESCUE_ELEVATOR,
            power=1.5,
        ),
        GiftRule(
            gift_name="Galaxy",
            display_label="Galaksi (Deprem Boss)",
            icon="🌌",
            coins=1000,
            effect=GiftEffectType.EARTHQUAKE_BOSS,
            power=2.0,
        ),
        GiftRule(
            gift_name="Lion",
            display_label="Aslan (Mega Deprem)",
            icon="🦁",
            coins=29999,
            effect=GiftEffectType.EARTHQUAKE_BOSS,
            power=3.0,
        ),
        GiftRule(
            gift_name="TikTok Universe",
            display_label="Evren (Mega Deprem)",
            icon="🪐",
            coins=44999,
            effect=GiftEffectType.EARTHQUAKE_BOSS,
            power=3.5,
        ),
    ]


class GameConfig(BaseModel):
    tower_height_meters: int = Field(default=100, ge=50, le=500)
    checkpoint_interval: int = Field(default=25, ge=10, le=100)
    uninterrupted_climb_seconds: float = Field(default=220.0, ge=30.0, le=600.0)
    base_rose_drop_min: float = Field(default=2.0, ge=0.5, le=25.0)
    base_rose_drop_max: float = Field(default=15.0, ge=2.0, le=50.0)
    max_boulders_on_screen: int = Field(default=25, ge=5, le=60)
    max_comment_blocks: int = Field(default=6, ge=1, le=20)
    comment_cooldown_sec: float = Field(default=10.0, ge=1.0, le=60.0)
    sound_volume: float = Field(default=0.8, ge=0.0, le=1.0)
    muted: bool = False
    show_safe_zone: bool = False
    language: str = "tr"
    gift_rules: list[GiftRule] = Field(default_factory=default_gift_rules)

    @model_validator(mode="after")
    def validate_drop_range(self) -> "GameConfig":
        if self.base_rose_drop_min > self.base_rose_drop_max:
            raise ValueError("base_rose_drop_min cannot exceed base_rose_drop_max")
        return self


class AdapterConfig(BaseModel):
    mode: AdapterMode = AdapterMode.MOCK
    tiktok_username: str = ""
    euler_api_key: str = ""
    tikfinity_url: str = "ws://localhost:21213"


class AdapterStatus(BaseModel):
    mode: AdapterMode = AdapterMode.MOCK
    connected: bool = True
    state: str = "ready"
    detail: str = "Mock Simülatör hazır"
    demo_enabled: bool = False
    target: str = ""
    last_event_at: Optional[float] = None


class LeaderboardEntry(BaseModel):
    user_id: str
    username: str
    nickname: str
    avatar_url: str
    total_coins: int = 0
    action_count: int = 0


class SessionSnapshot(BaseModel):
    tower_level: int = 1
    current_meters: float = 0.0
    highest_meters: float = 0.0
    checkpoint_meters: float = 0.0
    wins_count: int = 0
    total_events: int = 0
    total_gifts: int = 0
    total_coins: int = 0
    total_likes: int = 0
    saboteurs: list[LeaderboardEntry] = Field(default_factory=list)
    saviors: list[LeaderboardEntry] = Field(default_factory=list)
    recent_events: list[NormalizedEvent] = Field(default_factory=list)
    adapter_status: AdapterStatus = Field(default_factory=AdapterStatus)


class MockEventRequest(BaseModel):
    type: EventType
    username: str = "test_izleyici"
    nickname: str = "Test İzleyici"
    gift_name: str = "Rose"
    coins: Optional[int] = None
    count: int = Field(default=1, ge=1, le=200)
    comment_text: str = "Hadi tırman!"


class ProgressSyncPayload(BaseModel):
    meters: float = Field(ge=0.0, le=1000.0)
    checkpoint: float = Field(ge=0.0, le=1000.0)
    tower_level: int = Field(ge=1)
    win_triggered: bool = False
