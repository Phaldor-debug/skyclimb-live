from __future__ import annotations

import asyncio
import contextlib
import random
from typing import Optional

from backend.adapters.base import BaseAdapter, EventCallback, StatusCallback, build_proxy_avatar_url
from backend.models import AdapterMode, AdapterStatus, EventType, MockEventRequest, NormalizedEvent


MOCK_USERS = [
    ("ayse_kralice", "Ayşe 😈"),
    ("mert_pro", "Mert 🔥"),
    ("zeynep99", "Zeynep ✨"),
    ("efekan_tr", "Efekan ⚡"),
    ("selin_xx", "Selin 🌸"),
    ("kaan_gg", "Kaan 🎮"),
    ("buse_live", "Buse 💫"),
    ("yusuf_king", "Yusuf 👑"),
    ("luna_sky", "Luna 🌙"),
    ("alex_turbo", "Alex 🚀"),
    ("kerem_bey", "Kerem 🦁"),
    ("defne_star", "Defne 🌟"),
    ("emre_speed", "Emre 🏎️"),
    ("nazli_cute", "Nazlı 🦋"),
    ("burak_boss", "Burak 💪"),
    ("eda_queen", "Eda 💎"),
    ("arda_10", "Arda ⚽"),
    ("melis_pop", "Melis 🎀"),
    ("tarik_gg", "Tarık 🎯"),
    ("su_melek", "Su 💧"),
    ("omer_ninja", "Ömer 🥷"),
    ("irem_sun", "İrem ☀️"),
    ("furkan_vip", "Furkan 🦅"),
    ("ece_neon", "Ece ⚡"),
    ("can_rocket", "Can 🚀"),
    ("berna_gold", "Berna 🏆"),
    ("sinan_tr", "Sinan 🛡️"),
    ("dila_frost", "Dila ❄️"),
]

MOCK_COMMENTS = [
    "!katıl ben de parkurdayım!",
    "İlk 3 benim olacak 🔥",
    "Roket gelsin 🚀",
    "Jetonla uçuyorum 🪙",
    "Kim birinci şu an?",
    "!tut düşmeyelim!",
    "Engeller fena çarpıyor 😂",
    "Zirvede görüşürüz 🏆",
]


class MockAdapter(BaseAdapter):
    """Interactive simulator + automated demo loop + 100-Rose stress test generator."""

    def __init__(self, on_event: EventCallback, on_status: StatusCallback) -> None:
        super().__init__(on_event, on_status)
        self._running = False
        self._demo_enabled = False
        self._demo_task: Optional[asyncio.Task[None]] = None
        self._stress_task: Optional[asyncio.Task[None]] = None

    async def start(self) -> None:
        self._running = True
        await self.on_status(self.status())

    async def stop(self) -> None:
        self._running = False
        self._demo_enabled = False
        for task in (self._demo_task, self._stress_task):
            if task is not None and not task.done():
                task.cancel()
                with contextlib.suppress(asyncio.CancelledError):
                    await task
        self._demo_task = None
        self._stress_task = None

    def status(self) -> AdapterStatus:
        detail = (
            "Mock Simülatör (Otomatik Demo AÇIK)"
            if self._demo_enabled
            else "Mock Simülatör hazır"
        )
        return AdapterStatus(
            mode=AdapterMode.MOCK,
            connected=self._running,
            state="demo" if self._demo_enabled else "ready",
            detail=detail,
            demo_enabled=self._demo_enabled,
            target="local-simulator",
        )

    async def set_demo(self, enabled: bool) -> AdapterStatus:
        self._demo_enabled = enabled
        if enabled and (self._demo_task is None or self._demo_task.done()):
            self._demo_task = asyncio.create_task(self._demo_loop(), name="mock-demo-loop")
        elif not enabled and self._demo_task is not None and not self._demo_task.done():
            self._demo_task.cancel()
            with contextlib.suppress(asyncio.CancelledError):
                await self._demo_task
            self._demo_task = None
        st = self.status()
        await self.on_status(st)
        return st

    async def trigger_manual(self, req: MockEventRequest) -> NormalizedEvent:
        uname = req.username.strip() or "test_izleyici"
        nick = req.nickname.strip() or uname
        event = NormalizedEvent(
            type=req.type,
            user_id=f"mock_{uname.lower()}",
            username=uname,
            nickname=nick,
            avatar_url=build_proxy_avatar_url("", uname),
            gift_name=req.gift_name if req.type == EventType.GIFT else "",
            coins=req.coins if req.coins is not None else 0,
            count=req.count,
            comment_text=req.comment_text if req.type == EventType.COMMENT else "",
        )
        await self.on_event(event)
        return event

    async def trigger_stress_test(self, total_roses: int = 100) -> None:
        if self._stress_task is not None and not self._stress_task.done():
            self._stress_task.cancel()
            with contextlib.suppress(asyncio.CancelledError):
                await self._stress_task
        self._stress_task = asyncio.create_task(
            self._run_stress_burst(total_roses),
            name="mock-stress-burst",
        )

    async def _run_stress_burst(self, total_roses: int) -> None:
        remaining = max(1, total_roses)
        while remaining > 0 and self._running:
            chunk = min(remaining, random.randint(4, 12))
            remaining -= chunk
            uname, nick = random.choice(MOCK_USERS)
            event = NormalizedEvent(
                type=EventType.GIFT,
                user_id=f"mock_{uname}",
                username=uname,
                nickname=nick,
                avatar_url=build_proxy_avatar_url("", uname),
                gift_name="Rose",
                gift_id=5655,
                coins=1,
                count=chunk,
            )
            await self.on_event(event)
            await asyncio.sleep(0.08)

    async def _demo_loop(self) -> None:
        try:
            while self._running and self._demo_enabled:
                uname, nick = random.choice(MOCK_USERS)
                roll = random.random()
                if roll < 0.28:
                    ev = NormalizedEvent(
                        type=EventType.LIKE,
                        user_id=f"mock_{uname}",
                        username=uname,
                        nickname=nick,
                        avatar_url=build_proxy_avatar_url("", uname),
                        count=random.randint(4, 15),
                    )
                elif roll < 0.56:
                    ev = NormalizedEvent(
                        type=EventType.COMMENT,
                        user_id=f"mock_{uname}",
                        username=uname,
                        nickname=nick,
                        avatar_url=build_proxy_avatar_url("", uname),
                        comment_text=random.choice(MOCK_COMMENTS),
                    )
                elif roll < 0.78:
                    ev = NormalizedEvent(
                        type=EventType.GIFT,
                        user_id=f"mock_{uname}",
                        username=uname,
                        nickname=nick,
                        avatar_url=build_proxy_avatar_url("", uname),
                        gift_name="Rose",
                        gift_id=5655,
                        coins=1,
                        count=random.choice([1, 2, 3, 5]),
                    )
                elif roll < 0.89:
                    ev = NormalizedEvent(
                        type=EventType.GIFT,
                        user_id=f"mock_{uname}",
                        username=uname,
                        nickname=nick,
                        avatar_url=build_proxy_avatar_url("", uname),
                        gift_name="Finger Heart",
                        coins=5,
                        count=random.choice([1, 2]),
                    )
                elif roll < 0.96:
                    ev = NormalizedEvent(
                        type=EventType.GIFT,
                        user_id=f"mock_{uname}",
                        username=uname,
                        nickname=nick,
                        avatar_url=build_proxy_avatar_url("", uname),
                        gift_name="Doughnut",
                        gift_id=5879,
                        coins=30,
                        count=1,
                    )
                else:
                    ev = NormalizedEvent(
                        type=EventType.GIFT,
                        user_id=f"mock_{uname}",
                        username=uname,
                        nickname=nick,
                        avatar_url=build_proxy_avatar_url("", uname),
                        gift_name="Hand Hearts",
                        coins=100,
                        count=1,
                    )
                await self.on_event(ev)
                await asyncio.sleep(random.uniform(0.9, 1.85))
        except asyncio.CancelledError:
            raise
