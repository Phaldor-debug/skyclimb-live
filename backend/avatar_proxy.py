from __future__ import annotations

from collections import OrderedDict
import hashlib
import html
import ipaddress
from typing import Optional
from urllib.parse import urlparse

import httpx


ALLOWED_HOST_SUFFIXES = (
    ".tiktokcdn.com",
    ".tiktokcdn-us.com",
    ".tiktokcdn-eu.com",
    ".tiktokcdn-in.com",
    ".tiktokcdn-ap.com",
    ".tiktokv.com",
    ".muscdn.com",
    ".ibytedtos.com",
    ".byteimg.com",
    ".byteoversea.com",
    ".ttwstatic.com",
)

FALLBACK_PALETTE = [
    ("#ff3b7f", "#ff8e53"),
    ("#00e5ff", "#3b82f6"),
    ("#a855f7", "#ec4899"),
    ("#10b981", "#06b6d4"),
    ("#f59e0b", "#ef4444"),
    ("#6366f1", "#22d3ee"),
]

MAX_CACHE_ENTRIES = 200
MAX_IMAGE_BYTES = 512 * 1024
ALLOWED_IMAGE_MIME = {
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/gif",
    "image/avif",
}


def is_allowed_avatar_url(raw_url: str) -> bool:
    """Strict SSRF guard allowing only HTTPS URLs on official TikTok CDN hosts."""
    if not raw_url or len(raw_url) > 2048:
        return False
    if any(ch in raw_url for ch in ("\t", "\n", "\r", "\\", "@")):
        return False
    try:
        parsed = urlparse(raw_url.strip())
    except ValueError:
        return False

    if parsed.scheme.lower() != "https" or parsed.username or parsed.password:
        return False

    hostname = (parsed.hostname or "").lower().rstrip(".")
    if not hostname or hostname == "localhost":
        return False

    # Reject raw IP addresses (v4 or v6)
    try:
        ipaddress.ip_address(hostname)
        return False
    except ValueError:
        pass

    return any(
        hostname == suffix.lstrip(".") or hostname.endswith(suffix)
        for suffix in ALLOWED_HOST_SUFFIXES
    )


def render_fallback_svg(seed: str) -> bytes:
    """Generate a crisp deterministic SVG avatar for mock/fallback users."""
    clean_seed = (seed or "skyclimb").strip()
    digest = hashlib.sha256(clean_seed.encode("utf-8")).digest()
    c1, c2 = FALLBACK_PALETTE[digest[0] % len(FALLBACK_PALETTE)]

    initial = "?"
    for ch in clean_seed:
        if ch.isalnum():
            initial = ch.upper()
            break

    grad_id = f"g{digest[:4].hex()}"
    safe_initial = html.escape(initial)
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">'
        f"<defs><linearGradient id=\"{grad_id}\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">"
        f'<stop offset="0%" stop-color="{c1}"/>'
        f'<stop offset="100%" stop-color="{c2}"/>'
        f"</linearGradient></defs>"
        f'<circle cx="64" cy="64" r="64" fill="url(#{grad_id})"/>'
        f'<circle cx="64" cy="64" r="58" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="3"/>'
        f'<text x="64" y="80" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" '
        f'font-size="56" font-weight="800" fill="#ffffff">{safe_initial}</text>'
        f"</svg>"
    )
    return svg.encode("utf-8")


class AvatarProxy:
    """Fetches and LRU-caches TikTok CDN profile photos with CORS-safe headers."""

    def __init__(self, max_entries: int = MAX_CACHE_ENTRIES) -> None:
        self.max_entries = max_entries
        self._cache: OrderedDict[str, tuple[bytes, str]] = OrderedDict()
        self._client: Optional[httpx.AsyncClient] = None

    async def startup(self) -> None:
        if self._client is None:
            self._client = httpx.AsyncClient(
                timeout=3.0,
                follow_redirects=False,
                headers={"User-Agent": "Mozilla/5.0 SkyClimbOverlay/1.0"},
            )

    async def shutdown(self) -> None:
        if self._client is not None:
            await self._client.aclose()
            self._client = None

    def _cache_get(self, url: str) -> Optional[tuple[bytes, str]]:
        item = self._cache.get(url)
        if item is not None:
            self._cache.move_to_end(url)
        return item

    def _cache_put(self, url: str, data: bytes, content_type: str) -> None:
        self._cache[url] = (data, content_type)
        self._cache.move_to_end(url)
        while len(self._cache) > self.max_entries:
            self._cache.popitem(last=False)

    async def fetch_avatar(self, url: str, seed: str = "user") -> tuple[bytes, str, bool]:
        """Returns (body, content_type, is_valid_url).

        Raises ValueError when URL fails SSRF validation.
        Falls back to deterministic SVG when upstream fetch fails or returns non-image.
        """
        if not is_allowed_avatar_url(url):
            raise ValueError("Avatar URL is not an allowed TikTok CDN HTTPS URL")

        cached = self._cache_get(url)
        if cached is not None:
            return cached[0], cached[1], True

        if self._client is None:
            await self.startup()

        assert self._client is not None
        try:
            async with self._client.stream("GET", url) as resp:
                ctype = (resp.headers.get("content-type") or "").split(";")[0].strip().lower()
                if resp.status_code == 200 and ctype in ALLOWED_IMAGE_MIME:
                    chunks: list[bytes] = []
                    total = 0
                    async for chunk in resp.aiter_bytes(chunk_size=16384):
                        total += len(chunk)
                        if total > MAX_IMAGE_BYTES:
                            total = 0
                            chunks.clear()
                            break
                        chunks.append(chunk)
                    if total > 0:
                        data = b"".join(chunks)
                        self._cache_put(url, data, ctype)
                        return data, ctype, True
        except (httpx.HTTPError, httpx.InvalidURL):
            pass

        return render_fallback_svg(seed), "image/svg+xml", False
