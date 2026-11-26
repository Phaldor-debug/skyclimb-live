from __future__ import annotations

import asyncio
import contextlib
import json
import time
from typing import Any, Optional

import websockets

from backend.adapters.base import BaseAdapter, EventCallback, StatusCallback, build_proxy_avatar_url
from backend.models import AdapterMode, AdapterStatus, EventType, NormalizedEvent
from backend.streak_tracker import StreakTracker


def _safe_int(val: Any, default: int = 0) -> int:
    try:
        return int(val)
    except (ValueError, TypeError):
        return default


def _safe_bool(val: Any, default: bool = True) -> bool:
    if val is None:
        return default
    if isinstance(val, bool):
        return val
    if isinstance(val, (int, float)):
        return val != 0
    if isinstance(val, str):
        lowered = val.strip().lower()
        if lowered in ("false", "0", "no", "off", ""):
            return False
        if lowered in ("true", "1", "yes", "on"):
            return True
    return default


def parse_tikfinity_payload(raw: dict[str, Any], tracker: StreakTracker) -> Optional[NormalizedEvent]:
    """Parses a TikFinity WebSocket JSON message into a NormalizedEvent."""
    ev_type = str(raw.get("event") or "").strip().lower()
    data = raw.get("data")
    if not isinstance(data, dict):
        return None

    user_id = str(data.get("userId") or data.get("uniqueId") or "anon")
    username = str(data.get("uniqueId") or data.get("nickname") or user_id)
    nickname = str(data.get("nickname") or username)
    raw_avatar = str(data.get("profilePictureUrl") or "")
    avatar_url = build_proxy_avatar_url(raw_avatar, username)
    msg_id = str(data.get("msgId") or "") or None

    if ev_type == "gift":
        gift_id = _safe_int(data.get("giftId"), 0)
        gift_name = str(data.get("giftName") or "Gift")
        diamond_count = _safe_int(data.get("diamondCount"), 1)
        repeat_count = _safe_int(data.get("repeatCount"), 1)
        gift_type = _safe_int(data.get("giftType"), 0)
        streakable = gift_type == 1 or _safe_bool(data.get("streakable"), False)
        repeat_end = _safe_bool(data.get("repeatEnd"), True)
        group_id = str(data.get("groupId") or "") or None

        delta = tracker.compute_delta(
            user_id=user_id,
            gift_id=gift_id,
            repeat_count=repeat_count,
            streakable=streakable,
            repeat_end=repeat_end,
            group_id=group_id,
            msg_id=msg_id,
        )
        if delta <= 0:
            return None

        return NormalizedEvent(
            type=EventType.GIFT,
            user_id=user_id,
            username=username,
            nickname=nickname,
            avatar_url=avatar_url,
            gift_name=gift_name,
            gift_id=gift_id,
            coins=max(1, diamond_count),
            count=delta,
        )

    if ev_type == "like":
        like_count = _safe_int(data.get("likeCount"), 1)
        return NormalizedEvent(
            type=EventType.LIKE,
            user_id=user_id,
            username=username,
            nickname=nickname,
            avatar_url=avatar_url,
            count=max(1, min(like_count, 30)),
        )

    if ev_type == "chat":
        comment = str(data.get("comment") or "").strip()
        if not comment:
            return None
        return NormalizedEvent(
            type=EventType.COMMENT,
            user_id=user_id,
            username=username,
            nickname=nickname,
            avatar_url=avatar_url,
            comment_text=comment[:140],
        )

    if ev_type == "follow":
        return NormalizedEvent(
            type=EventType.FOLLOW,
            user_id=user_id,
            username=username,
            nickname=nickname,
            avatar_url=avatar_url,
        )

    if ev_type == "share":
        return NormalizedEvent(
            type=EventType.SHARE,
            user_id=user_id,
            username=username,
            nickname=nickname,
            avatar_url=avatar_url,
        )

    if ev_type == "member":
        return NormalizedEvent(
            type=EventType.JOIN,
            user_id=user_id,
            username=username,
            nickname=nickname,
            avatar_url=avatar_url,
        )

    return None


class TikFinityAdapter(BaseAdapter):
    """Connects to TikFinity Desktop App's local WebSocket (ws://localhost:21213)."""

    def __init__(
        self,
        url: str,
        on_event: EventCallback,
        on_status: StatusCallback,
    ) -> None:
        super().__init__(on_event, on_status)
        self.url = url.strip() or "ws://localhost:21213"
        self.tracker = StreakTracker()
        self._running = False
        self._connected = False
        self._state = "connecting"
        self._detail = f"TikFinity bağlanıyor ({self.url})..."
        self._last_event_at: Optional[float] = None
        self._task: Optional[asyncio.Task[None]] = None

    async def start(self) -> None:
        self._running = True
        self._task = asyncio.create_task(self._run_loop(), name="tikfinity-ws-loop")
        await self.on_status(self.status())

    async def stop(self) -> None:
        self._running = False
        self._connected = False
        if self._task is not None and not self._task.done():
            self._task.cancel()
            with contextlib.suppress(asyncio.CancelledError):
                await self._task
        self._task = None

    def status(self) -> AdapterStatus:
        return AdapterStatus(
            mode=AdapterMode.TIKFINITY,
            connected=self._connected,
            state=self._state,
            detail=self._detail,
            target=self.url,
            last_event_at=self._last_event_at,
        )

    async def _run_loop(self) -> None:
        backoff = 1.0
        while self._running:
            try:
                self._state = "connecting"
                self._detail = f"TikFinity bağlanıyor: {self.url}"
                await self.on_status(self.status())

                async with websockets.connect(
                    self.url,
                    ping_interval=20,
                    ping_timeout=20,
                    close_timeout=5,
                ) as ws:
                    self._connected = True
                    self._state = "connected"
                    self._detail = "TikFinity bağlı — canlı olaylar bekleniyor"
                    backoff = 1.0
                    await self.on_status(self.status())

                    async for raw_msg in ws:
                        if not self._running:
                            break
                        try:
                            payload = json.loads(raw_msg)
                        except json.JSONDecodeError:
                            continue
                        if not isinstance(payload, dict):
                            continue
                        event = parse_tikfinity_payload(payload, self.tracker)
                        if event is not None:
                            self._last_event_at = time.time()
                            await self.on_event(event)
            except asyncio.CancelledError:
                raise
            except Exception as exc:
                self._connected = False
                self._state = "reconnecting"
                self._detail = (
                    f"TikFinity bağlantısı yok ({type(exc).__name__}). "
                    f"TikFinity uygulamasının açık olduğundan emin olun; {int(backoff)}sn sonra tekrar denenecek."
                )
                await self.on_status(self.status())
                await asyncio.sleep(backoff)
                backoff = min(30.0, backoff * 2)
