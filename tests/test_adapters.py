from __future__ import annotations

import asyncio

import pytest

from backend.adapters.mock_adapter import MockAdapter
from backend.adapters.tikfinity_adapter import parse_tikfinity_payload
from backend.adapters.tiktok_adapter import TikTokLiveAdapter
from backend.models import EventType, MockEventRequest, NormalizedEvent
from backend.streak_tracker import StreakTracker


def test_tikfinity_gift_streak_delta_parsing() -> None:
    tracker = StreakTracker()
    events: list[NormalizedEvent] = []
    for step in range(1, 6):
        raw = {
            "event": "gift",
            "data": {
                "userId": "u99",
                "uniqueId": "mert_pro",
                "nickname": "Mert",
                "profilePictureUrl": "https://p16-sign.tiktokcdn-us.com/mert.png",
                "giftId": 5655,
                "giftName": "Rose",
                "diamondCount": 1,
                "repeatCount": step,
                "giftType": 1,
                "repeatEnd": step == 5,
                "groupId": "grp1",
                "msgId": f"msg_{step}",
            },
        }
        ev = parse_tikfinity_payload(raw, tracker)
        if ev is not None:
            events.append(ev)

    assert sum(e.count for e in events) == 5
    assert events[0].avatar_url.startswith("/api/avatar?url=")


def test_tikfinity_like_chat_follow_parsing() -> None:
    tracker = StreakTracker()
    like_ev = parse_tikfinity_payload(
        {"event": "like", "data": {"userId": "1", "uniqueId": "ali", "likeCount": 12}},
        tracker,
    )
    chat_ev = parse_tikfinity_payload(
        {"event": "chat", "data": {"userId": "1", "uniqueId": "ali", "comment": "Selam!"}},
        tracker,
    )
    follow_ev = parse_tikfinity_payload(
        {"event": "follow", "data": {"userId": "1", "uniqueId": "ali"}},
        tracker,
    )
    assert like_ev is not None and like_ev.type == EventType.LIKE and like_ev.count == 12
    assert chat_ev is not None and chat_ev.type == EventType.COMMENT and chat_ev.comment_text == "Selam!"
    assert follow_ev is not None and follow_ev.type == EventType.FOLLOW


def test_mock_adapter_stress_test_emits_100_roses() -> None:
    async def _run() -> None:
        collected: list[NormalizedEvent] = []

        async def on_event(ev: NormalizedEvent) -> None:
            collected.append(ev)

        async def on_status(_st) -> None:
            return None

        adapter = MockAdapter(on_event=on_event, on_status=on_status)
        await adapter.start()
        await adapter.trigger_stress_test(total_roses=100)
        if adapter._stress_task is not None:
            await adapter._stress_task
        await adapter.stop()

        assert sum(e.count for e in collected) == 100
        assert all(e.gift_name == "Rose" for e in collected)
        await adapter.start()
        manual = await adapter.trigger_manual(
            MockEventRequest(type=EventType.COMMENT, comment_text="Test")
        )
        assert manual.type == EventType.COMMENT
        await adapter.stop()

    asyncio.run(_run())


def test_tikfinity_handles_non_numeric_fields_gracefully() -> None:
    tracker = StreakTracker()
    ev = parse_tikfinity_payload(
        {
            "event": "gift",
            "data": {
                "userId": "u1",
                "uniqueId": "ali",
                "giftId": "bad",
                "giftName": "Rose",
                "diamondCount": "N/A",
                "repeatCount": "x",
                "giftType": None,
                "repeatEnd": True,
            },
        },
        tracker,
    )
    assert ev is not None
    assert ev.coins == 1
    assert ev.count == 1


def test_tikfinity_string_false_repeat_end_is_false() -> None:
    tracker = StreakTracker()
    d1 = parse_tikfinity_payload(
        {
            "event": "gift",
            "data": {
                "userId": "u77",
                "uniqueId": "veli",
                "giftId": 5655,
                "giftName": "Rose",
                "diamondCount": 1,
                "repeatCount": 2,
                "giftType": 1,
                "repeatEnd": "false",
                "groupId": "grp77",
            },
        },
        tracker,
    )
    d2 = parse_tikfinity_payload(
        {
            "event": "gift",
            "data": {
                "userId": "u77",
                "uniqueId": "veli",
                "giftId": 5655,
                "giftName": "Rose",
                "diamondCount": 1,
                "repeatCount": 3,
                "giftType": 1,
                "repeatEnd": "true",
                "groupId": "grp77",
            },
        },
        tracker,
    )
    assert d1 is not None and d1.count == 2
    assert d2 is not None and d2.count == 1


def test_tiktok_adapter_stop_cancels_cleanly() -> None:
    async def _run() -> None:
        async def on_event(_ev) -> None:
            return None

        async def on_status(_st) -> None:
            return None

        adapter = TikTokLiveAdapter(
            username="@test_user",
            euler_api_key="",
            on_event=on_event,
            on_status=on_status,
        )
        await adapter.start()
        await asyncio.sleep(0.05)
        await adapter.stop()
        assert adapter._task is None
        assert adapter._connected is False

    asyncio.run(_run())
