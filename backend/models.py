from __future__ import annotations

from enum import Enum
from typing import Optional
import time
import uuid

from pydantic import BaseModel, Field, field_validator, model_validator


class EventType(str, Enum):
    GIFT = "gift"
    LIKE = "like"
    COMMENT = "comment"
    FOLLOW = "follow"
    SHARE = "share"
    JOIN = "join"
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
    chat_action: str = ""
    team_side: str = ""
    timestamp: float = Field(default_factory=time.time)


class GiftRule(BaseModel):
    """Maps a TikTok gift name/id to a game effect."""

    gift_name: str
    display_label: str
    icon: str = "🎁"
    coins: int = Field(default=1, ge=1)
    effect: GiftEffectType
    power: float = Field(default=1.0, ge=0.2, le=10.0)
    enabled: bool = True
    gift_id: Optional[int] = None


def default_gift_rules(profile: str = "tr_micro") -> list[GiftRule]:
    is_global = profile == "global_whale"
    return [
        GiftRule(
            gift_name="Rose",
            display_label="Gül (Kar Topu)",
            icon="🌹",
            coins=1,
            effect=GiftEffectType.SABOTAGE_SMALL,
            power=1.0,
            gift_id=5655,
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
            gift_name="Heart Me",
            display_label="Kalp (Buz Topu)",
            icon="❄️",
            coins=1,
            effect=GiftEffectType.SABOTAGE_SMALL,
            power=1.1,
        ),
        GiftRule(
            gift_name="Finger Heart",
            display_label="Parmak Kalp (Buz Kristali)",
            icon="🧊",
            coins=5,
            effect=GiftEffectType.SABOTAGE_BIG,
            power=1.45,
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
            gift_name="Doughnut",
            display_label="Donut (Roket + Kalkan)",
            icon="🍩",
            coins=30,
            effect=GiftEffectType.RESCUE_JETPACK,
            power=1.2,
            gift_id=5879,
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
            gift_name="Hand Hearts",
            display_label="El Kalpleri (Deprem / Asansör)",
            icon="🫶",
            coins=100,
            effect=GiftEffectType.RESCUE_ELEVATOR if is_global else GiftEffectType.EARTHQUAKE_BOSS,
            power=1.8 if is_global else 2.0,
        ),
        GiftRule(
            gift_name="Confetti",
            display_label="Konfeti (Deprem Boss)",
            icon="🎊",
            coins=100,
            effect=GiftEffectType.RESCUE_ELEVATOR if is_global else GiftEffectType.EARTHQUAKE_BOSS,
            power=2.0,
        ),
        GiftRule(
            gift_name="Galaxy",
            display_label="Galaksi (Mega Deprem Boss)",
            icon="🌌",
            coins=1000,
            effect=GiftEffectType.EARTHQUAKE_BOSS,
            power=2.4 if is_global else 2.8,
            gift_id=7168,
        ),
        GiftRule(
            gift_name="Lion",
            display_label="Aslan (Ultra Deprem)",
            icon="🦁",
            coins=29999,
            effect=GiftEffectType.EARTHQUAKE_BOSS,
            power=3.2,
        ),
        GiftRule(
            gift_name="TikTok Universe",
            display_label="Evren (Ultra Deprem)",
            icon="🪐",
            coins=44999,
            effect=GiftEffectType.EARTHQUAKE_BOSS,
            power=3.8,
        ),
    ]


class TeamConfig(BaseModel):
    enabled: bool = False
    preset: str = "sabotage_vs_rescue"
    left_code: str = Field(default="GS", max_length=12)
    left_label: str = Field(default="GS 🦁", max_length=24)
    left_color: str = "#fbbf24"
    right_code: str = Field(default="FB", max_length=12)
    right_label: str = Field(default="FB 🐤", max_length=24)
    right_color: str = "#38bdf8"


class GameConfig(BaseModel):
    tower_height_meters: int = Field(default=450, ge=50, le=1000)
    checkpoint_interval: int = Field(default=90, ge=10, le=200)
    uninterrupted_climb_seconds: float = Field(default=90.0, ge=30.0, le=600.0)
    crowd_size: int = Field(default=100, ge=20, le=200)
    entry_mode: str = "comment_or_coin"  # comment_or_coin | coins_only
    min_entry_coins: int = Field(default=1, ge=1, le=1000)
    commentator_enabled: bool = True
    commentator_tts_enabled: bool = True
    commentator_volume: float = Field(default=0.95, ge=0.0, le=1.0)
    base_rose_drop_min: float = Field(default=2.0, ge=0.5, le=25.0)
    base_rose_drop_max: float = Field(default=15.0, ge=2.0, le=50.0)
    max_boulders_on_screen: int = Field(default=25, ge=5, le=60)
    max_comment_blocks: int = Field(default=2, ge=1, le=12)
    comment_cooldown_sec: float = Field(default=8.0, ge=1.0, le=60.0)
    sound_volume: float = Field(default=0.85, ge=0.0, le=1.0)
    sfx_volume: float = Field(default=0.85, ge=0.0, le=1.0)
    music_volume: float = Field(default=0.35, ge=0.0, le=1.0)
    ambient_music: bool = False
    muted: bool = False
    show_safe_zone: bool = False
    fx_quality: str = "high"
    photosensitive_safe: bool = True
    auto_fps_guard: bool = True
    like_turbo_per_like: float = Field(default=1.4, ge=0.2, le=10.0)
    combo_window_sec: float = Field(default=2.5, ge=0.5, le=10.0)
    boss_pierces_shield: bool = True
    cta_text: str = Field(
        default="💬 YAZ=KATIL • 🪙 JETON=ROKET & ZAFER • 🏆 İLK 10 CANLI",
        max_length=120,
    )
    stream_title: str = Field(default="SABOTAJ KULESİ", max_length=80)
    streamer_name: str = Field(default="Yayıncı", max_length=32)
    blocked_words: list[str] = Field(default_factory=list, max_length=100)
    default_profanity_filter: bool = True
    pfp_safe_mode: bool = False
    hide_low_coin_pfp: bool = False
    ego_voice_blips: bool = True
    ego_chattiness: float = Field(default=1.0, ge=0.0, le=2.0)
    idle_hazards_enabled: bool = True
    free_chat_commands: bool = True
    allow_party_while_live: bool = False
    team_mode: TeamConfig = Field(default_factory=TeamConfig)
    chaos_preset: str = "normal"
    economy_profile: str = "tr_micro"
    theme_override: str = "auto"
    language: str = "tr"
    gift_rules: list[GiftRule] = Field(default_factory=default_gift_rules, max_length=80)

    @model_validator(mode="after")
    def validate_config_fields(self) -> "GameConfig":
        if self.base_rose_drop_min > self.base_rose_drop_max:
            raise ValueError("base_rose_drop_min cannot exceed base_rose_drop_max")
        if self.fx_quality not in ("high", "low"):
            self.fx_quality = "high"
        if self.entry_mode not in ("comment_or_coin", "coins_only"):
            self.entry_mode = "comment_or_coin"
        if self.theme_override not in ("auto", "foundry", "skyline", "storm", "orbital"):
            self.theme_override = "auto"
        if self.language not in ("tr", "en", "icon"):
            self.language = "tr"
        if self.economy_profile not in ("tr_micro", "global_whale"):
            self.economy_profile = "tr_micro"
        return self


class AdapterConfig(BaseModel):
    mode: AdapterMode = AdapterMode.MOCK
    tiktok_username: str = ""
    euler_api_key: str = ""
    tikfinity_url: str = "ws://localhost:21213"

    @field_validator("tikfinity_url")
    @classmethod
    def validate_tikfinity_ws_url(cls, val: str) -> str:
        from urllib.parse import urlparse

        clean = (val or "").strip()
        if not (clean.startswith("ws://") or clean.startswith("wss://")):
            raise ValueError("tikfinity_url must start with ws:// or wss://")
        parsed = urlparse(clean)
        host = (parsed.hostname or "").lower()
        if host not in ("localhost", "127.0.0.1", "::1"):
            raise ValueError("tikfinity_url must point to localhost or 127.0.0.1")
        return clean


class AdapterStatus(BaseModel):
    mode: AdapterMode = AdapterMode.MOCK
    connected: bool = True
    state: str = "ready"
    detail: str = "Mock Simülatör hazır"
    demo_enabled: bool = False
    target: str = ""
    last_event_at: Optional[float] = None


class WinnerEntry(BaseModel):
    user_id: str
    username: str
    nickname: str
    avatar_url: str = ""
    wins: int = 1
    total_coins: int = 0
    last_won_at: float = Field(default_factory=time.time)


class LeaderboardEntry(BaseModel):
    user_id: str
    username: str
    nickname: str
    avatar_url: str
    total_coins: int = 0
    action_count: int = 0


class LastFallInfo(BaseModel):
    meters: float = Field(ge=0.0, le=1000.0)
    by_nickname: str = ""
    user_id: str = ""
    lost_meters: float = Field(default=0.0, ge=0.0)


class WallScar(BaseModel):
    meters: float = Field(ge=0.0, le=1000.0)
    side: int = 1
    user_id: str = "anon"
    nickname: str = "İzleyici"
    lost_meters: float = Field(default=0.0, ge=0.0)
    avatar_url: str = ""
    timestamp: float = Field(default_factory=time.time)


class HighlightMoment(BaseModel):
    id: str = Field(default_factory=lambda: uuid.uuid4().hex[:10])
    kind: str
    title: str
    subtitle: str
    score: float = 1.0
    meters: float = 0.0
    actor: str = ""
    user_id: str = ""
    timestamp: float = Field(default_factory=time.time)


class OverlayTelemetry(BaseModel):
    fps: float = 0.0
    frame_ms: float = 0.0
    p95_ms: float = 0.0
    active_boulders: int = 0
    active_particles: int = 0
    audio_state: str = "unknown"
    climber_state: str = "WALK"
    meters: float = 0.0
    fever_charge: float = 0.0
    combo: int = 0
    updated_at: float = Field(default_factory=time.time)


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
    reset_epoch: int = 0
    world_seed: int = 20261126
    paused: bool = False
    pinned_rival: str = ""
    last_fall: Optional[LastFallInfo] = None
    scars: list[WallScar] = Field(default_factory=list)
    highlights: list[HighlightMoment] = Field(default_factory=list)
    banned_users: list[str] = Field(default_factory=list)
    muted_users: list[str] = Field(default_factory=list)
    team_scores: dict[str, int] = Field(default_factory=lambda: {"left": 0, "right": 0})
    session_started_at: float = Field(default_factory=time.time)
    primary_overlay_connected: bool = False
    overlay_count: int = 0
    telemetry: Optional[OverlayTelemetry] = None
    saboteurs: list[LeaderboardEntry] = Field(default_factory=list)
    saviors: list[LeaderboardEntry] = Field(default_factory=list)
    winners: list[WinnerEntry] = Field(default_factory=list)
    recent_events: list[NormalizedEvent] = Field(default_factory=list)
    adapter_status: AdapterStatus = Field(default_factory=AdapterStatus)
    lan_party_url: str = ""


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
    reset_epoch: int = 0
    world_seed: Optional[int] = None
    winner_user_id: str = ""
    winner_username: str = ""
    winner_nickname: str = ""
    winner_avatar_url: str = ""
    winner_coins: int = 0
    last_fall: Optional[LastFallInfo] = None
    new_scar: Optional[WallScar] = None
    new_highlight: Optional[HighlightMoment] = None
    new_scars: list[WallScar] = Field(default_factory=list)
    new_highlights: list[HighlightMoment] = Field(default_factory=list)


class GameActionRequest(BaseModel):
    action: str
    value: Optional[float] = None
    text: Optional[str] = None


class ModerationActionRequest(BaseModel):
    action: str  # ban | unban | shadow_mute | unmute | veto
    user_id: str = ""
    username: str = ""


class PartyActionRequest(BaseModel):
    action: str  # push | rescue | like | comment | join_team
    nickname: str = Field(default="Parti Oyuncusu", max_length=24)
    comment_text: str = Field(default="", max_length=100)
    team_side: str = ""  # left | right


class PreflightCheck(BaseModel):
    key: str
    label: str
    ok: bool
    detail: str


class PreflightReport(BaseModel):
    ready: bool
    checks: list[PreflightCheck]
