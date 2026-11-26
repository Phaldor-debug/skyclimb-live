from __future__ import annotations

from pathlib import Path
from fastapi.testclient import TestClient

from backend.main import create_app
from backend.models import GiftEffectType
from backend.state_manager import classify_gift_fallback


def test_monotone_gift_fallback_tiers() -> None:
    assert classify_gift_fallback(1)[0] == GiftEffectType.SABOTAGE_SMALL
    assert classify_gift_fallback(10)[0] == GiftEffectType.SABOTAGE_BIG
    assert classify_gift_fallback(30)[0] == GiftEffectType.RESCUE_JETPACK
    assert classify_gift_fallback(100)[0] == GiftEffectType.EARTHQUAKE_BOSS


def test_rest_endpoints_v2_lease_epoch_presets_preflight(tmp_path: Path) -> None:
    app = create_app(config_path=tmp_path / "config.json")
    with TestClient(app) as client:
        # Health + Favicon
        r = client.get("/health")
        assert r.status_code == 200
        assert r.json()["version"] == "2.0.0"

        fav = client.get("/favicon.ico")
        assert fav.status_code == 200
        assert "image/svg+xml" in fav.headers["content-type"]

        # SSRF blocked on avatar proxy, fallback works
        bad = client.get("/api/avatar", params={"url": "https://127.0.0.1/x.png"})
        assert bad.status_code == 400
        fb = client.get("/api/avatar/fallback/ayse.svg")
        assert fb.status_code == 200
        assert fb.headers["access-control-allow-origin"] == "*"
        assert b'width="128" height="128"' in fb.content

        # Heart Me (1 coin) no longer grants 1-coin Jetpack invuln exploit
        hm = client.post(
            "/api/mock/event",
            json={"type": "gift", "username": "u1", "gift_name": "Heart Me"},
        )
        assert hm.status_code == 200
        assert hm.json()["effect"] == "sabotage_small"

        # Blocked words masking
        cfg = client.get("/api/config").json()
        cfg["blocked_words"] = ["yasakli"]
        assert client.put("/api/config", json=cfg).status_code == 200
        masked = client.post(
            "/api/mock/event",
            json={
                "type": "comment",
                "username": "u2",
                "nickname": "yasakli_user",
                "comment_text": "bu bir YASAKLI mesaj",
            },
        )
        assert masked.status_code == 200
        assert masked.json()["nickname"] == "***_user"
        assert "***" in masked.json()["comment_text"]

        # Primary Lease & Secondary Isolation & Preview Isolation
        with client.websocket_connect("/ws/overlay?role=primary") as ws1:
            assert ws1.receive_json()["msg_type"] == "config_update"
            assert ws1.receive_json()["msg_type"] == "state_snapshot"
            lease1 = ws1.receive_json()
            assert lease1 == {"msg_type": "lease_update", "data": {"is_primary": True}}

            # Ping / Pong works
            ws1.send_json({"msg_type": "ping", "ts": 1234})
            assert ws1.receive_json() == {"msg_type": "pong", "ts": 1234}

            with client.websocket_connect("/ws/overlay?role=preview") as ws_prev:
                assert ws_prev.receive_json()["msg_type"] == "config_update"
                assert ws_prev.receive_json()["msg_type"] == "state_snapshot"
                assert ws_prev.receive_json() == {"msg_type": "lease_update", "data": {"is_primary": False}}
                ws_prev.send_json(
                    {
                        "msg_type": "progress_sync",
                        "data": {"meters": 99.0, "checkpoint": 75.0, "tower_level": 1, "reset_epoch": 0},
                    }
                )

            with client.websocket_connect("/ws/overlay?role=primary") as ws2:
                assert ws2.receive_json()["msg_type"] == "config_update"
                assert ws2.receive_json()["msg_type"] == "state_snapshot"
                lease2 = ws2.receive_json()
                assert lease2 == {"msg_type": "lease_update", "data": {"is_primary": False}}

                # Secondary progress_sync must be ignored
                ws2.send_json(
                    {
                        "msg_type": "progress_sync",
                        "data": {"meters": 88.0, "checkpoint": 75.0, "tower_level": 1, "reset_epoch": 0},
                    }
                )
                # Primary progress_sync records last_fall, then clears it on tower_level advance
                ws1.send_json(
                    {
                        "msg_type": "progress_sync",
                        "data": {
                            "meters": 42.5,
                            "checkpoint": 25.0,
                            "tower_level": 1,
                            "reset_epoch": 0,
                            "win_triggered": True,
                            "last_fall": {"meters": 45.0, "by_nickname": "ayse", "lost_meters": 2.5},
                        },
                    }
                )
                ws1.send_json(
                    {
                        "msg_type": "progress_sync",
                        "data": {
                            "meters": 2.5,
                            "checkpoint": 0.0,
                            "tower_level": 2,
                            "reset_epoch": 0,
                            "win_triggered": False,
                            "last_fall": None,
                        },
                    }
                )

                # Reset round bumps reset_epoch; stale epoch=0 sync must be rejected!
                rr = client.post("/api/game/action", json={"action": "reset_round"})
                assert rr.status_code == 200
                new_epoch = rr.json()["reset_epoch"]
                assert new_epoch >= 1

                ws1.send_json(
                    {
                        "msg_type": "progress_sync",
                        "data": {"meters": 91.0, "checkpoint": 75.0, "tower_level": 1, "reset_epoch": 0},
                    }
                )

        snap = client.get("/api/state").json()
        assert snap["wins_count"] == 1
        assert snap["last_fall"] is None
        assert snap["current_meters"] == 0.0  # Stale sync did NOT overwrite reset_round!

        # Presets & Preflight
        assert client.get("/api/presets").status_code == 200
        kaos = client.post("/api/presets/kaos")
        assert kaos.status_code == 200
        assert kaos.json()["chaos_preset"] == "kaos"
        assert client.post("/api/presets/yok").status_code == 404

        pf = client.get("/api/preflight")
        assert pf.status_code == 200
        assert len(pf.json()["checks"]) >= 4

        # Studio Actions
        for act in ("jump_to", "test_victory", "test_checkpoint", "test_fever", "test_boss", "pause", "resume", "set_rival", "clear_rival"):
            resp = client.post("/api/game/action", json={"action": act, "value": 85, "text": "ayse"})
            assert resp.status_code == 200

        # Empty TikTok username validation leaves active adapter intact
        before_mode = client.get("/api/state").json()["adapter_status"]["mode"]
        bad_adapter = client.post("/api/adapter", json={"mode": "tiktok", "tiktok_username": ""})
        assert bad_adapter.status_code == 400
        assert client.get("/api/state").json()["adapter_status"]["mode"] == before_mode
