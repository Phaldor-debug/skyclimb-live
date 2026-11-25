from __future__ import annotations

from pathlib import Path
from fastapi.testclient import TestClient

from backend.main import create_app


def test_rest_endpoints_and_ws_snapshot(tmp_path: Path) -> None:
    app = create_app(config_path=tmp_path / "config.json")
    with TestClient(app) as client:
        # Health
        r = client.get("/health")
        assert r.status_code == 200
        assert r.json()["status"] == "ok"

        # Pages serve HTML
        assert client.get("/").status_code == 200
        assert client.get("/control").status_code == 200

        # Favicon works cleanly (0 console errors)
        fav = client.get("/favicon.ico")
        assert fav.status_code == 200
        assert "image/svg+xml" in fav.headers["content-type"]

        # SSRF blocked on avatar proxy, fallback works
        bad = client.get("/api/avatar", params={"url": "https://127.0.0.1/x.png"})
        assert bad.status_code == 400
        fb = client.get("/api/avatar/fallback/ayse.svg")
        assert fb.status_code == 200
        assert fb.headers["access-control-allow-origin"] == "*"
        assert "image/svg+xml" in fb.headers["content-type"]
        assert b'width="128" height="128"' in fb.content

        # WebSocket overlay receives snapshot + config on connect, survives malformed payloads
        with client.websocket_connect("/ws/overlay") as ws_overlay:
            msg1 = ws_overlay.receive_json()
            msg2 = ws_overlay.receive_json()
            assert msg1["msg_type"] == "state_snapshot"
            assert msg2["msg_type"] == "config_update"

            # Malformed non-JSON text must NOT drop the socket
            ws_overlay.send_text("not-valid-json")

            # Trigger mock Rose via REST
            post_ev = client.post(
                "/api/mock/event",
                json={
                    "type": "gift",
                    "username": "ayse_test",
                    "nickname": "Ayşe",
                    "gift_name": "Rose",
                    "count": 3,
                },
            )
            assert post_ev.status_code == 200

            ev_msg = ws_overlay.receive_json()
            assert ev_msg["msg_type"] == "event"
            assert ev_msg["data"]["count"] == 3
            assert ev_msg["data"]["effect"] == "sabotage_small"

            # Galaxy without explicit coins uses rule table (1000 coins)
            galaxy_ev = client.post(
                "/api/mock/event",
                json={
                    "type": "gift",
                    "username": "whale_tr",
                    "nickname": "Balina",
                    "gift_name": "Galaxy",
                },
            )
            assert galaxy_ev.status_code == 200
            ev_msg2 = ws_overlay.receive_json()
            assert ev_msg2["data"]["coins"] == 1000
            assert ev_msg2["data"]["effect"] == "earthquake_boss"

            # Duplicate win_triggered for same tower_level must only count once
            ws_overlay.send_json(
                {
                    "msg_type": "progress_sync",
                    "data": {"meters": 100.0, "checkpoint": 75.0, "tower_level": 1, "win_triggered": True},
                }
            )
            ws_overlay.send_json(
                {
                    "msg_type": "progress_sync",
                    "data": {"meters": 100.0, "checkpoint": 75.0, "tower_level": 1, "win_triggered": True},
                }
            )

        snap = client.get("/api/state").json()
        assert snap["total_gifts"] == 4
        assert snap["total_coins"] == 1003
        assert snap["current_meters"] == 100.0
        assert snap["wins_count"] == 1

        # PUT /api/config persists valid config
        cfg = client.get("/api/config").json()
        cfg["uninterrupted_climb_seconds"] = 190
        put_resp = client.put("/api/config", json=cfg)
        assert put_resp.status_code == 200
        assert put_resp.json()["uninterrupted_climb_seconds"] == 190

        # Toggle Safe Zone & Reset Round / Session
        tz = client.post("/api/game/action", json={"action": "toggle_safe_zone"})
        assert tz.status_code == 200
        assert tz.json()["config"]["show_safe_zone"] is True
        assert client.post("/api/game/action", json={"action": "reset_round"}).status_code == 200
        assert client.post("/api/game/action", json={"action": "reset_session"}).status_code == 200
        assert client.get("/api/state").json()["total_coins"] == 0

        # Reject empty TikTok username cleanly without breaking mock adapter
        bad_adapter = client.post("/api/adapter", json={"mode": "tiktok", "tiktok_username": ""})
        assert bad_adapter.status_code == 400
