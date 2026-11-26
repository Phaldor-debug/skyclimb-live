from __future__ import annotations

from backend.moderation import lint_policy_text, normalize_for_filter, sanitize_display_text


def test_normalize_turkish_casefold_leetspeak_and_zero_width() -> None:
    assert "sik" in normalize_for_filter("S\u200b1k")
    assert "sik" in normalize_for_filter("S\u200b111k")
    assert normalize_for_filter("İSTANBUL") == "istanbul"
    assert normalize_for_filter("a.m.k") == "a m k"


def test_sanitize_blocks_profanity_evasions_and_scam_urls() -> None:
    assert "***" in sanitize_display_text("Selam t.me/bedavajeton gelin", [])
    assert "***" in sanitize_display_text("a.m.k ne biçim oyun", [], default_filter=True)
    assert "***" in sanitize_display_text("s\u200b1\u200bk_t1r", [], default_filter=True)
    spaced_out = sanitize_display_text("t.me/spam a m k", [], default_filter=True)
    assert spaced_out.startswith("***") and "m" not in spaced_out and "k" not in spaced_out
    assert sanitize_display_text("Harika yayın 👏🔥", [], default_filter=True) == "Harika yayın 👏🔥"

    # 3-char root words must NOT cause false positives inside clean Turkish/English words
    assert sanitize_display_text("epic picture", [], default_filter=True) == "epic picture"
    assert sanitize_display_text("bisiklet eksik", [], default_filter=True) == "bisiklet eksik"
    assert sanitize_display_text("go to top", [], default_filter=True) == "go to top"

    # Custom blocked word works even when default filter is disabled
    out = sanitize_display_text("yasakli_kelime burada", ["yasakli"], default_filter=False)
    assert "***" in out


def test_policy_gambling_linter_detects_prohibited_terms() -> None:
    assert lint_policy_text("Büyük ÇEKİLİŞ ve nakit ödül!") != []
    assert lint_policy_text("Join our giveaway raffle now") != []
    assert lint_policy_text("🌹 DÜŞÜR • 🍩 ROKET • 💎 ASANSÖR") == []
