from __future__ import annotations

import asyncio
import contextlib
import time
from typing import Any, Optional

from backend.adapters.base import BaseAdapter, EventCallback, StatusCallback, build_proxy_avatar_url
from backend.models import AdapterMode, AdapterStatus, EventType, NormalizedEvent
from backend.streak_tracker import StreakTracker


def _extract_user_fields(user: Any) -> tuple[str, str, str, str]:
    if user is None:
        return "anon", "izleyici", "İzleyici", ""
    uid = str(getattr(user, "id", "") or getattr(user, "id_str", "") or "anon")
    username = str(
        getattr(user, "unique_id", None)
        or getattr(user, "display_id", None)
        or getattr(user, "nickname", None)
        or uid
    )
    nickname = str(getattr(user, "nickname", None) or username)
    raw_avatar = ""
    avatar_model = getattr(user, "avatar_thumb", None) or getattr(user, "avatar_medium", None)
    if avatar_model is not None:
        urls = [str(u) for u in (getattr(avatar_model, "url_list", None) or []) if u]
        for u in urls:
            lu = u.lower().split("?", 1)[0]
            if lu.endswith((".jpeg", ".jpg", ".png", ".webp")):
                raw_avatar = u
                break
        if not raw_avatar and urls:
            non_heic = [u for u in urls if ".heic" not in u.lower()]
            raw_avatar = non_heic[0] if non_heic else urls[0]
    return uid, username, nickname, build_proxy_avatar_url(raw_avatar, username)


class TikTokLiveAdapter(BaseAdapter):
    """Connects directly to a live TikTok broadcast via TikTokLive v7 + watchdog supervisor."""

    WATCHDOG_SECONDS = 600.0

    def __init__(
        self,
        username: str,
        euler_api_key: str,
        on_event: EventCallback,
        on_status: StatusCallback,
    ) -> None:
        super().__init__(on_event, on_status)
        self.username = username.strip().lstrip("@")
        self.euler_api_key = euler_api_key.strip()
        self.tracker = StreakTracker()

        self._running = False
        self._connected = False
        self._state = "connecting"
        self._detail = f"@{self.username} yayınına bağlanılıyor..."
        self._last_event_at: Optional[float] = None
        self._task: Optional[asyncio.Task[None]] = None
        self._client: Any = None

    async def start(self) -> None:
        self._running = True
        self._task = asyncio.create_task(self._supervisor_loop(), name="tiktok-live-supervisor")
        await self.on_status(self.status())

    async def stop(self) -> None:
        self._running = False
        self._connected = False
        if self._client is not None:
            with contextlib.suppress(Exception):
                await self._client.disconnect()
        if self._task is not None and not self._task.done():
            self._task.cancel()
            with contextlib.suppress(asyncio.CancelledError):
                await self._task
        self._task = None
        self._client = None

    def status(self) -> AdapterStatus:
        return AdapterStatus(
            mode=AdapterMode.TIKTOK,
            connected=self._connected,
            state=self._state,
            detail=self._detail,
            target=f"@{self.username}",
            last_event_at=self._last_event_at,
        )

    async def _supervisor_loop(self) -> None:
        try:
            from TikTokLive import TikTokLiveClient
            from TikTokLive.client.web.web_settings import WebDefaults
            from TikTokLive.events import (
                CommentEvent,
                ConnectEvent,
                DisconnectEvent,
                FollowEvent,
                GiftEvent,
                JoinEvent,
                LikeEvent,
                ShareEvent,
            )
            try:
                from TikTokLive.events import RoomUserSeqEvent
            except ImportError:
                RoomUserSeqEvent = None
        except Exception as exc:
            self._state = "error"
            self._detail = f"TikTokLive kütüphanesi yüklenemedi: {exc}"
            await self.on_status(self.status())
            return

        if self.euler_api_key:
            WebDefaults.tiktok_sign_api_key = self.euler_api_key
        else:
            WebDefaults.tiktok_sign_api_key = None

        backoff = 2.0
        while self._running:
            client = TikTokLiveClient(unique_id=f"@{self.username}")
            self._client = client
            last_activity = time.monotonic()

            async def on_connect(_ev: ConnectEvent) -> None:
                nonlocal last_activity, backoff
                last_activity = time.monotonic()
                backoff = 2.0
                self._connected = True
                self._state = "connected"
                self._detail = f"@{self.username} canlı yayınına bağlandı!"
                await self.on_status(self.status())

            async def on_disconnect(_ev: DisconnectEvent) -> None:
                self._connected = False
                self._state = "reconnecting"
                self._detail = f"@{self.username} bağlantısı koptu, yeniden bağlanılıyor..."
                await self.on_status(self.status())

            async def on_gift(ev: GiftEvent) -> None:
                nonlocal last_activity
                last_activity = time.monotonic()
                self._last_event_at = time.time()

                uid, uname, nick, avatar = _extract_user_fields(ev.user)
                gift_obj = ev.gift
                gift_id = int(getattr(ev, "gift_id", 0) or (getattr(gift_obj, "id", 0) if gift_obj else 0))
                gift_name = str(getattr(gift_obj, "name", None) or f"Gift_{gift_id}")
                coins = int(getattr(gift_obj, "diamond_count", 1) or 1)
                streakable = bool(getattr(gift_obj, "streakable", False))
                repeat_count = int(getattr(ev, "repeat_count", 1) or 1)
                repeat_end = bool(getattr(ev, "repeat_end", 1))
                group_id = str(getattr(ev, "group_id", "") or "") or None
                common = getattr(ev, "common", None)
                msg_id = str(getattr(common, "msg_id", "") or "") or None

                delta = self.tracker.compute_delta(
                    user_id=uid,
                    gift_id=gift_id,
                    repeat_count=repeat_count,
                    streakable=streakable,
                    repeat_end=repeat_end,
                    group_id=group_id,
                    msg_id=msg_id,
                )
                if delta <= 0:
                    return

                await self.on_event(
                    NormalizedEvent(
                        type=EventType.GIFT,
                        user_id=uid,
                        username=uname,
                        nickname=nick,
                        avatar_url=avatar,
                        gift_name=gift_name,
                        gift_id=gift_id,
                        coins=max(1, coins),
                        count=delta,
                    )
                )

            async def on_like(ev: LikeEvent) -> None:
                nonlocal last_activity
                last_activity = time.monotonic()
                self._last_event_at = time.time()
                uid, uname, nick, avatar = _extract_user_fields(ev.user)
                cnt = max(1, min(int(getattr(ev, "count", 1) or 1), 30))
                await self.on_event(
                    NormalizedEvent(
                        type=EventType.LIKE,
                        user_id=uid,
                        username=uname,
                        nickname=nick,
                        avatar_url=avatar,
                        count=cnt,
                    )
                )

            async def on_comment(ev: CommentEvent) -> None:
                nonlocal last_activity
                last_activity = time.monotonic()
                self._last_event_at = time.time()
                uid, uname, nick, avatar = _extract_user_fields(ev.user)
                text = str(getattr(ev, "comment", "") or getattr(ev, "content", "") or "").strip()
                if not text:
                    return
                await self.on_event(
                    NormalizedEvent(
                        type=EventType.COMMENT,
                        user_id=uid,
                        username=uname,
                        nickname=nick,
                        avatar_url=avatar,
                        comment_text=text[:140],
                    )
                )

            async def on_follow(ev: FollowEvent) -> None:
                nonlocal last_activity
                last_activity = time.monotonic()
                self._last_event_at = time.time()
                uid, uname, nick, avatar = _extract_user_fields(ev.user)
                await self.on_event(
                    NormalizedEvent(
                        type=EventType.FOLLOW,
                        user_id=uid,
                        username=uname,
                        nickname=nick,
                        avatar_url=avatar,
                    )
                )

            async def on_share(ev: ShareEvent) -> None:
                nonlocal last_activity
                last_activity = time.monotonic()
                self._last_event_at = time.time()
                uid, uname, nick, avatar = _extract_user_fields(ev.user)
                await self.on_event(
                    NormalizedEvent(
                        type=EventType.SHARE,
                        user_id=uid,
                        username=uname,
                        nickname=nick,
                        avatar_url=avatar,
                    )
                )

            async def on_join(ev: JoinEvent) -> None:
                nonlocal last_activity
                last_activity = time.monotonic()
                uid, uname, nick, avatar = _extract_user_fields(ev.user)
                await self.on_event(
                    NormalizedEvent(
                        type=EventType.JOIN,
                        user_id=uid,
                        username=uname,
                        nickname=nick,
                        avatar_url=avatar,
                    )
                )

            async def on_room_heartbeat(_ev: Any) -> None:
                nonlocal last_activity
                last_activity = time.monotonic()

            client.add_listener(ConnectEvent, on_connect)
            client.add_listener(DisconnectEvent, on_disconnect)
            client.add_listener(GiftEvent, on_gift)
            client.add_listener(LikeEvent, on_like)
            client.add_listener(CommentEvent, on_comment)
            client.add_listener(FollowEvent, on_follow)
            client.add_listener(ShareEvent, on_share)
            client.add_listener(JoinEvent, on_join)
            if RoomUserSeqEvent is not None:
                client.add_listener(RoomUserSeqEvent, on_room_heartbeat)

            connect_task: Optional[asyncio.Task[Any]] = None
            try:
                self._state = "connecting"
                self._detail = f"@{self.username} yayınına bağlanılıyor..."
                await self.on_status(self.status())

                connect_task = asyncio.create_task(client.connect(), name="tiktok-client-connect")
                while self._running and not connect_task.done():
                    await asyncio.sleep(5.0)
                    if self._connected and (time.monotonic() - last_activity) > self.WATCHDOG_SECONDS:
                        self._connected = False
                        self._state = "reconnecting"
                        self._detail = "10 dk sessizlik algılandı, bağlantı tazeleniyor..."
                        await self.on_status(self.status())
                        break

                if connect_task.done():
                    await connect_task
            except asyncio.CancelledError:
                raise
            except Exception as exc:
                self._connected = False
                err_name = type(exc).__name__
                err_msg = str(exc)
                if "offline" in err_msg.lower() or "UserOffline" in err_name:
                    self._state = "offline"
                    self._detail = f"@{self.username} şu an canlı yayında değil. {int(backoff)}sn sonra tekrar kontrol edilecek."
                elif "429" in err_msg or "rate" in err_msg.lower():
                    self._state = "error"
                    backoff = 60.0
                    self._detail = "EulerStream hız limiti (429). 60sn sonra tekrar denenecek (ücretsiz EulerStream anahtarı veya TikFinity önerilir)."
                else:
                    self._state = "reconnecting"
                    self._detail = f"Bağlantı hatası ({err_name}): {err_msg[:110]}"
                await self.on_status(self.status())
            finally:
                if connect_task is not None and not connect_task.done():
                    connect_task.cancel()
                    with contextlib.suppress(Exception, asyncio.CancelledError):
                        await connect_task
                with contextlib.suppress(Exception):
                    await client.disconnect()
                self._connected = False

            if self._running:
                await asyncio.sleep(backoff)
                backoff = min(30.0, backoff * 2)
