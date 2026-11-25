from __future__ import annotations

import pytest

from backend.avatar_proxy import AvatarProxy, is_allowed_avatar_url, render_fallback_svg


@pytest.mark.parametrize(
    "bad_url",
    [
        "",
        "http://p16-sign.tiktokcdn-us.com/avatar.jpg",
        "https://127.0.0.1/avatar.jpg",
        "https://localhost/avatar.jpg",
        "https://169.254.169.254/latest/meta-data",
        "https://10.0.0.5/secret.png",
        "https://evil.com/tiktokcdn.com/avatar.jpg",
        "https://tiktokcdn.com.evil.org/a.png",
        "file:///etc/passwd",
    ],
)
def test_ssrf_blocks_disallowed_urls(bad_url: str) -> None:
    assert is_allowed_avatar_url(bad_url) is False


@pytest.mark.parametrize(
    "good_url",
    [
        "https://p16-sign.tiktokcdn-us.com/tos-useast5-avt-0068/abc~c5_100x100.jpeg",
        "https://p16-sign-va.tiktokcdn.com/img/avatar.webp",
        "https://p77-sign-eu.tiktokcdn-eu.com/avatar.png",
        "https://sf16-va.ibytedtos.com/obj/avatar.png",
    ],
)
def test_ssrf_allows_official_tiktok_cdn_urls(good_url: str) -> None:
    assert is_allowed_avatar_url(good_url) is True


def test_fallback_svg_renders_clean_svg() -> None:
    svg = render_fallback_svg("ayse_kralice").decode("utf-8")
    assert svg.startswith("<svg ")
    assert ">A</text>" in svg


def test_avatar_proxy_lru_eviction() -> None:
    proxy = AvatarProxy(max_entries=2)
    proxy._cache_put("https://p16-sign.tiktokcdn-us.com/1.png", b"1", "image/png")
    proxy._cache_put("https://p16-sign.tiktokcdn-us.com/2.png", b"2", "image/png")
    # Touch key 1 so key 2 becomes LRU
    assert proxy._cache_get("https://p16-sign.tiktokcdn-us.com/1.png") == (b"1", "image/png")
    proxy._cache_put("https://p16-sign.tiktokcdn-us.com/3.png", b"3", "image/png")
    assert proxy._cache_get("https://p16-sign.tiktokcdn-us.com/2.png") is None
    assert proxy._cache_get("https://p16-sign.tiktokcdn-us.com/1.png") is not None
    assert proxy._cache_get("https://p16-sign.tiktokcdn-us.com/3.png") is not None
