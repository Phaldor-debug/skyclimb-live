from __future__ import annotations

from backend.streak_tracker import StreakTracker


def test_streak_ten_roses_sums_to_exactly_ten() -> None:
    tracker = StreakTracker(ttl_seconds=30.0)
    total = 0
    for step in range(1, 11):
        delta = tracker.compute_delta(
            user_id="u1",
            gift_id=5655,
            repeat_count=step,
            streakable=True,
            repeat_end=(step == 10),
            group_id="g1",
            msg_id=f"m{step}",
            now=100.0 + step * 0.1,
        )
        total += delta
    assert total == 10


def test_streak_duplicate_packet_ignored() -> None:
    tracker = StreakTracker()
    d1 = tracker.compute_delta(
        user_id="u1",
        gift_id=5655,
        repeat_count=3,
        streakable=True,
        repeat_end=False,
        group_id="g1",
        msg_id="dup_1",
        now=10.0,
    )
    d2 = tracker.compute_delta(
        user_id="u1",
        gift_id=5655,
        repeat_count=3,
        streakable=True,
        repeat_end=False,
        group_id="g1",
        msg_id="dup_1",
        now=10.2,
    )
    assert d1 == 3
    assert d2 == 0


def test_streak_resets_after_ttl_when_repeat_end_missed() -> None:
    tracker = StreakTracker(ttl_seconds=5.0)
    d1 = tracker.compute_delta(
        user_id="u1",
        gift_id=5655,
        repeat_count=8,
        streakable=True,
        repeat_end=False,
        group_id="g1",
        now=100.0,
    )
    # 6 seconds later (> 5.0 TTL), same key restarts at repeat_count=2
    d2 = tracker.compute_delta(
        user_id="u1",
        gift_id=5655,
        repeat_count=2,
        streakable=True,
        repeat_end=True,
        group_id="g1",
        now=106.0,
    )
    assert d1 == 8
    assert d2 == 2


def test_non_streakable_gift_always_returns_count() -> None:
    tracker = StreakTracker()
    assert (
        tracker.compute_delta(
            user_id="u2",
            gift_id=7168,
            repeat_count=1,
            streakable=False,
            repeat_end=True,
            now=10.0,
        )
        == 1
    )
