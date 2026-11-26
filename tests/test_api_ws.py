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


def test_rest_endpoints_v3_lease_epoch_moderation_party_preflight(tmp_path: Path) -> None:
    app = create_app(
        config_path=tmp_path / "config.json",
        session_path=tmp_path / "session_state.json",
    )
    with TestClient(app) as client:
        # Health + Favicon + Mobile Party page
        r = client.get("/health")
        assert r.status_code == 200
        assert r.json()["version"] == "6.0.0"

        play_page = client.get("/play")
        assert play_page.status_code == 200
        assert "SkyClimb" in play_page.text
        party_info = client.get("/api/party/info")
        assert party_info.status_code == 200
        assert "enabled" in party_info.json()

        overlay_3d = client.get("/")
        assert overlay_3d.status_code == 200
        assert "runner3d.bundle.js" in overlay_3d.text
        overlay_2d = client.get("/overlay/index2d.html")
        assert overlay_2d.status_code == 200
        bundle = client.get("/overlay/dist/runner3d.bundle.js")
        assert bundle.status_code == 200
        assert len(bundle.content) > 50000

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

        # Heart Me (1 coin) -> sabotage_small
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

        # Economy profile & Team presets
        econ = client.post("/api/economy/global_whale")
        assert econ.status_code == 200
        assert econ.json()["economy_profile"] == "global_whale"
        econ_tr = client.post("/api/economy/tr_micro")
        assert econ_tr.status_code == 200
        assert econ_tr.json()["economy_profile"] == "tr_micro"

        team = client.post("/api/teams/preset/gs_fb")
        assert team.status_code == 200
        assert team.json()["team_mode"]["enabled"] is True
        assert team.json()["team_mode"]["left_code"] == "GS"

        # Team mode tracks user across COMMENT -> LIKE -> GIFT cleanly!
        client.post(
            "/api/mock/event",
            json={"type": "comment", "username": "gs_fan", "nickname": "GSFan", "comment_text": "GS"},
        )
        client.post(
            "/api/mock/event",
            json={"type": "like", "username": "gs_fan", "nickname": "GSFan", "count": 10},
        )
        client.post(
            "/api/mock/event",
            json={"type": "gift", "username": "gs_fan", "nickname": "GSFan", "gift_name": "Doughnut"},
        )
        team_snap = client.get("/api/state").json()
        assert team_snap["team_scores"]["left"] >= 10 + 30 * 5
        assert team_snap["team_scores"]["right"] == 0

        # Mobile Party Action (/api/party/action)
        p_res = client.post(
            "/api/party/action",
            json={"action": "push", "nickname": "PartiAli"},
        )
        assert p_res.status_code == 200
        assert p_res.json()["ok"] is True

        # Moderation: shadow_mute, ban & veto (with sentinel "izleyici" guard & full redaction)
        client.post(
            "/api/mock/event",
            json={"type": "gift", "username": "troll_x", "nickname": "TrollX", "gift_name": "Rose"},
        )
        sm_res = client.post(
            "/api/moderation/action",
            json={"action": "shadow_mute", "user_id": "troll_x", "username": "troll_x"},
        )
        assert sm_res.status_code == 200
        muted_ev = client.post(
            "/api/mock/event",
            json={"type": "gift", "username": "troll_x", "nickname": "TrollX", "gift_name": "Rose"},
        )
        assert muted_ev.status_code == 200
        assert muted_ev.json()["nickname"] == "Gizli İzleyici"

        # Banning sentinel "izleyici" must not ban innocent fallback viewers
        client.post(
            "/api/moderation/action",
            json={"action": "ban", "user_id": "", "username": "izleyici"},
        )
        assert "izleyici" not in client.get("/api/state").json()["banned_users"]

        ban_res = client.post(
            "/api/moderation/action",
            json={"action": "ban", "user_id": "troll_x", "username": "troll_x"},
        )
        assert ban_res.status_code == 200
        assert "troll_x" in ban_res.json()["snapshot"]["banned_users"]

        # Preview WS must NOT overwrite progress even when primary_ws is None!
        with client.websocket_connect("/ws/overlay?role=preview") as ws_alone_prev:
            assert ws_alone_prev.receive_json()["msg_type"] == "config_update"
            assert ws_alone_prev.receive_json()["msg_type"] == "state_snapshot"
            assert ws_alone_prev.receive_json() == {"msg_type": "lease_update", "data": {"is_primary": False}}
            ws_alone_prev.send_json(
                {
                    "msg_type": "progress_sync",
                    "data": {"meters": 77.0, "checkpoint": 50.0, "tower_level": 1, "reset_epoch": 0},
                }
            )
        assert client.get("/api/state").json()["current_meters"] == 0.0

        # Primary Lease, Self-Healing Reset Epoch, Scars & Highlights
        with client.websocket_connect("/ws/overlay?role=primary") as ws1:
            assert ws1.receive_json()["msg_type"] == "config_update"
            assert ws1.receive_json()["msg_type"] == "state_snapshot"
            lease1 = ws1.receive_json()
            assert lease1 == {"msg_type": "lease_update", "data": {"is_primary": True}}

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

                ws2.send_json(
                    {
                        "msg_type": "progress_sync",
                        "data": {"meters": 88.0, "checkpoint": 75.0, "tower_level": 1, "reset_epoch": 0},
                    }
                )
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
                            "new_scar": {
                                "meters": 86.0,
                                "side": 1,
                                "user_id": "ayse",
                                "nickname": "Ayşe",
                                "lost_meters": 14.0,
                            },
                            "new_highlight": {
                                "kind": "victory",
                                "title": "100m Zirve!",
                                "subtitle": "Kule #1 geçildi",
                                "score": 9.5,
                                "meters": 100.0,
                                "actor": "EGO",
                            },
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

                # Reset round bumps reset_epoch; stale epoch=0 sync triggers self-healing state_snapshot!
                rr = client.post("/api/game/action", json={"action": "reset_round"})
                assert rr.status_code == 200
                assert rr.json()["reset_epoch"] >= 1
                reset_msg = ws1.receive_json()
                assert reset_msg["msg_type"] == "control_action"

                ws1.send_json(
                    {
                        "msg_type": "progress_sync",
                        "data": {"meters": 91.0, "checkpoint": 75.0, "tower_level": 1, "reset_epoch": 0},
                    }
                )
                heal = ws1.receive_json()
                assert heal["msg_type"] == "state_snapshot"

        snap = client.get("/api/state").json()
        assert snap["wins_count"] == 1
        assert snap["last_fall"] is None
        assert snap["current_meters"] == 0.0
        assert len(snap["scars"]) == 1
        assert len(client.get("/api/highlights").json()["highlights"]) == 1

        # Presets & Policy Preflight Linter
        assert client.get("/api/presets").status_code == 200
        kaos = client.post("/api/presets/kaos")
        assert kaos.status_code == 200
        assert kaos.json()["chaos_preset"] == "kaos"
        assert client.post("/api/presets/yok").status_code == 404

        pf = client.get("/api/preflight")
        assert pf.status_code == 200
        checks_map = {c["key"]: c for c in pf.json()["checks"]}
        assert checks_map["policy_lint"]["ok"] is True

        # Gambling word in CTA triggers preflight policy_lint warning
        bad_cfg = client.get("/api/config").json()
        bad_cfg["cta_text"] = "Büyük ÇEKİLİŞ için gül at!"
        client.put("/api/config", json=bad_cfg)
        pf_bad = client.get("/api/preflight").json()
        checks_bad = {c["key"]: c for c in pf_bad["checks"]}
        assert checks_bad["policy_lint"]["ok"] is False

        # Studio Actions
        for act in (
            "jump_to",
            "test_victory",
            "test_checkpoint",
            "test_fever",
            "test_boss",
            "pause",
            "resume",
            "set_rival",
            "clear_rival",
        ):
            resp = client.post("/api/game/action", json={"action": act, "value": 85, "text": "ayse"})
            assert resp.status_code == 200

        # Empty TikTok username validation & SSRF tikfinity_url rejection leave active adapter intact
        before_mode = client.get("/api/state").json()["adapter_status"]["mode"]
        bad_adapter = client.post("/api/adapter", json={"mode": "tiktok", "tiktok_username": ""})
        assert bad_adapter.status_code == 400
        ssrf_adapter = client.post(
            "/api/adapter",
            json={"mode": "tikfinity", "tikfinity_url": "ws://192.168.1.50:21213"},
        )
        assert ssrf_adapter.status_code == 422
        assert client.get("/api/state").json()["adapter_status"]["mode"] == before_mode

        # Veto clears scar, highlight, last_fall (by user_id), and PFP Safe-Mode scrubs avatars
        client.post(
            "/api/mock/event",
            json={"type": "gift", "username": "bad_pfp", "nickname": "BadPFP", "gift_name": "Rose"},
        )
        pfp_on = client.post("/api/game/action", json={"action": "toggle_pfp_safe"})
        assert pfp_on.status_code == 200
        assert pfp_on.json()["config"]["pfp_safe_mode"] is True
        scrubbed_sab = client.get("/api/state").json()["saboteurs"]
        assert all("/api/avatar/fallback/" in s["avatar_url"] for s in scrubbed_sab)

        veto_res = client.post(
            "/api/moderation/action",
            json={"action": "veto", "user_id": "ayse", "username": "ayse"},
        )
        assert veto_res.status_code == 200
        assert len(veto_res.json()["snapshot"]["scars"]) == 0

        # Overlay WS receives adapter_status changes and NEVER receives moderation_redact on unban
        with client.websocket_connect("/ws/overlay?role=primary") as ws_ov:
            assert ws_ov.receive_json()["msg_type"] == "config_update"
            assert ws_ov.receive_json()["msg_type"] == "state_snapshot"
            assert ws_ov.receive_json()["msg_type"] == "lease_update"

            unban_res = client.post(
                "/api/moderation/action",
                json={"action": "unban", "user_id": "ayse", "username": "ayse"},
            )
            assert unban_res.status_code == 200

            client.post("/api/mock/demo", json={"enabled": True})
            next_msg = ws_ov.receive_json()
            assert next_msg["msg_type"] == "adapter_status"
            assert next_msg["data"]["demo_enabled"] is True
            client.post("/api/mock/demo", json={"enabled": False})


def test_v6_winners_hall_of_fame_and_config_roundtrip(tmp_path: Path) -> None:
    cfg_path = tmp_path / "config.json"
    sess_path = tmp_path / "session_state.json"
    app = create_app(config_path=cfg_path, session_path=sess_path)
    with TestClient(app) as client:
        # V6 config fields persist cleanly
        cfg = client.get("/api/config").json()
        assert cfg["tower_height_meters"] == 450
        assert cfg["crowd_size"] == 100
        cfg["crowd_size"] = 150
        cfg["entry_mode"] = "coins_only"
        cfg["min_entry_coins"] = 5
        cfg["commentator_tts_enabled"] = False
        put_res = client.put("/api/config", json=cfg)
        assert put_res.status_code == 200
        assert put_res.json()["crowd_size"] == 150
        assert put_res.json()["entry_mode"] == "coins_only"

        # test_commentator studio action works cleanly
        act_res = client.post("/api/game/action", json={"action": "test_commentator"})
        assert act_res.status_code == 200

        # Primary overlay progress_sync with winner populates persistent winners list
        with client.websocket_connect("/ws/overlay?role=primary") as ws_ov:
            ws_ov.receive_json()
            ws_ov.receive_json()
            ws_ov.receive_json()
            ws_ov.send_json(
                {
                    "msg_type": "progress_sync",
                    "data": {
                        "meters": 450.0,
                        "checkpoint": 360.0,
                        "tower_level": 1,
                        "win_triggered": True,
                        "reset_epoch": 0,
                        "winner_user_id": "mock_mert_pro",
                        "winner_username": "mert_pro",
                        "winner_nickname": "Mert 🔥",
                        "winner_coins": 30,
                    },
                }
            )
            ws_ov.send_json(
                {
                    "msg_type": "progress_sync",
                    "data": {
                        "meters": 450.0,
                        "checkpoint": 360.0,
                        "tower_level": 2,
                        "win_triggered": True,
                        "reset_epoch": 0,
                        "winner_user_id": "mock_mert_pro",
                        "winner_username": "mert_pro",
                        "winner_nickname": "Mert 🔥",
                        "winner_coins": 60,
                    },
                }
            )
        snap = client.get("/api/state").json()
        assert snap["wins_count"] == 2
        assert len(snap["winners"]) == 1
        assert snap["winners"][0]["nickname"] == "Mert 🔥"
        assert snap["winners"][0]["wins"] == 2
        assert snap["winners"][0]["total_coins"] == 60

        # Moderation veto also clears winner from persistent winners & moderation_redact WS broadcast
        with client.websocket_connect("/ws/overlay?role=primary") as ws_ov:
            ws_ov.receive_json()
            ws_ov.receive_json()
            ws_ov.receive_json()
            client.post(
                "/api/moderation/action",
                json={"action": "veto", "user_id": "mock_mert_pro", "username": "mert_pro"},
            )
            redact_msg = ws_ov.receive_json()
            assert redact_msg["msg_type"] == "moderation_redact"
            assert redact_msg["data"]["winners"] == []
