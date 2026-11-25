from __future__ import annotations

from collections import OrderedDict
import time
from typing import Optional


class StreakTracker:
    """Computes accurate gift count deltas for TikTok streakable combos.

    Prevents the classic 1+2+...+N = N*(N+1)/2 over-spawning bug when TikTok
    streams repeated packets during a tap combo, cleans up stale streaks after
    ttl_seconds (when repeat_end is missed), and deduplicates message IDs.
    """

    def __init__(self, ttl_seconds: float = 30.0, max_msg_ids: int = 1000) -> None:
        self.ttl_seconds = ttl_seconds
        self.max_msg_ids = max_msg_ids
        self._streaks: dict[tuple[str, int, str], tuple[int, float]] = {}
        self._seen_msgs: OrderedDict[str, float] = OrderedDict()

    def _purge_stale(self, now: float) -> None:
        cutoff = now - self.ttl_seconds
        stale_keys = [k for k, (_, ts) in self._streaks.items() if ts < cutoff]
        for key in stale_keys:
            self._streaks.pop(key, None)

    def is_duplicate_message(self, msg_id: Optional[str]) -> bool:
        if not msg_id:
            return False
        if msg_id in self._seen_msgs:
            return True
        self._seen_msgs[msg_id] = time.monotonic()
        while len(self._seen_msgs) > self.max_msg_ids:
            self._seen_msgs.popitem(last=False)
        return False

    def compute_delta(
        self,
        *,
        user_id: str,
        gift_id: int,
        repeat_count: int,
        streakable: bool,
        repeat_end: bool,
        group_id: Optional[str] = None,
        msg_id: Optional[str] = None,
        now: Optional[float] = None,
    ) -> int:
        if self.is_duplicate_message(msg_id):
            return 0

        current_ts = time.monotonic() if now is None else now
        self._purge_stale(current_ts)

        count = max(1, int(repeat_count))
        if not streakable:
            return count

        key = (str(user_id), int(gift_id), str(group_id or ""))
        last_count, _ = self._streaks.get(key, (0, current_ts))

        # If a new combo starts on the same key with a smaller repeat_count after a missed repeat_end
        if count < last_count:
            last_count = 0

        delta = max(0, count - last_count)
        if repeat_end:
            self._streaks.pop(key, None)
        else:
            self._streaks[key] = (count, current_ts)

        return delta
