from __future__ import annotations

import json
from pathlib import Path
import time

from backend.config_store import ConfigStore
from backend.models import EventType, NormalizedEvent, ProgressSyncPayload, WallScar
from backend.session_store import SessionStore
from backend.state_manager import StateManager


def test_session_store_crash_recovery_and_expiry(tmp_path: Path) -> None:
    cfg_store = ConfigStore(tmp_path / "config.json")
    sess_path = tmp_path / "session_state.json"
    sess_store = SessionStore(sess_path, max_age_seconds=3600.0)

    sm1 = StateManager(cfg_store, session_store=sess_store)
    sm1.record_event(
        NormalizedEvent(
            type=EventType.GIFT,
            user_id="u_ayse",
            username="ayse",
            nickname="Ayşe",
            gift_name="Rose",
            coins=1,
            count=5,
        )
    )
    sm1.sync_progress(
        ProgressSyncPayload(
            meters=82.5,
            checkpoint=75.0,
            tower_level=2,
            reset_epoch=sm1.reset_epoch,
            new_scar=WallScar(
                meters=88.0,
                side=-1,
                user_id="u_ayse",
                nickname="Ayşe",
                lost_meters=12.0,
            ),
        )
    )
    sm1.apply_moderation("shadow_mute", "u_troll", "troll")
    sm1.persist_session(force=True)

    # Simulate crash & restart
    sm2 = StateManager(cfg_store, session_store=SessionStore(sess_path, max_age_seconds=3600.0))
    snap = sm2.get_snapshot()
    assert snap.tower_level == 2
    assert snap.current_meters == 82.5
    assert snap.total_coins == 5
    assert len(snap.scars) == 1
    assert "u_troll" in snap.muted_users

    # Stale session (> max_age) is ignored
    raw = json.loads(sess_path.read_text(encoding="utf-8"))
    raw["saved_at"] = time.time() - 7200.0
    sess_path.write_text(json.dumps(raw), encoding="utf-8")
    sm3 = StateManager(cfg_store, session_store=SessionStore(sess_path, max_age_seconds=3600.0))
    assert sm3.get_snapshot().total_coins == 0
    assert sm3.get_snapshot().tower_level == 1
