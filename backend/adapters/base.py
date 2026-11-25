from __future__ import annotations

from abc import ABC, abstractmethod
import asyncio
import json
from typing import Any, Callable, Coroutine
from urllib.parse import quote

from fastapi import WebSocket

from backend.models import AdapterStatus, NormalizedEvent


def build_proxy_avatar_url(raw_url: str, seed: str) -> str:
    """Converts a raw TikTok CDN URL (or empty value) to a CORS-safe local proxy URL."""
    clean_seed = quote((seed or "user")[:40], safe="")
    if raw_url and raw_url.startswith("https://"):
        return f"/api/avatar?url={quote(raw_url, safe='')}&seed={clean_seed}"
    return f"/api/avatar/fallback/{clean_seed}.svg"


class EventBus:
    """Manages WebSocket broadcasts to overlay and control dashboards cleanly."""

    def __init__(self) -> None:
        self.overlay_clients: set[WebSocket] = set()
        self.control_clients: set[WebSocket] = set()
        self._lock = asyncio.Lock()

    async def register_overlay(self, ws: WebSocket) -> None:
        async with self._lock:
            self.overlay_clients.add(ws)

    async def unregister_overlay(self, ws: WebSocket) -> None:
        async with self._lock:
            self.overlay_clients.discard(ws)

    async def register_control(self, ws: WebSocket) -> None:
        async with self._lock:
            self.control_clients.add(ws)

    async def unregister_control(self, ws: WebSocket) -> None:
        async with self._lock:
            self.control_clients.discard(ws)

    async def _send_to_set(self, clients: set[WebSocket], text: str) -> None:
        async with self._lock:
            targets = list(clients)
        if not targets:
            return
        dead: list[WebSocket] = []
        results = await asyncio.gather(
            *(ws.send_text(text) for ws in targets),
            return_exceptions=True,
        )
        for ws, res in zip(targets, results):
            if isinstance(res, Exception):
                dead.append(ws)
        if dead:
            async with self._lock:
                for ws in dead:
                    clients.discard(ws)

    async def broadcast_overlay(self, msg_type: str, data: Any) -> None:
        text = json.dumps({"msg_type": msg_type, "data": data}, ensure_ascii=False)
        await self._send_to_set(self.overlay_clients, text)

    async def broadcast_control(self, msg_type: str, data: Any) -> None:
        text = json.dumps({"msg_type": msg_type, "data": data}, ensure_ascii=False)
        await self._send_to_set(self.control_clients, text)

    async def broadcast_all(self, msg_type: str, data: Any) -> None:
        text = json.dumps({"msg_type": msg_type, "data": data}, ensure_ascii=False)
        await asyncio.gather(
            self._send_to_set(self.overlay_clients, text),
            self._send_to_set(self.control_clients, text),
        )


EventCallback = Callable[[NormalizedEvent], Coroutine[Any, Any, None]]
StatusCallback = Callable[[AdapterStatus], Coroutine[Any, Any, None]]


class BaseAdapter(ABC):
    """Common interface for Mock, TikFinity, and TikTokLive event ingestion."""

    def __init__(self, on_event: EventCallback, on_status: StatusCallback) -> None:
        self.on_event = on_event
        self.on_status = on_status

    @abstractmethod
    async def start(self) -> None:
        ...

    @abstractmethod
    async def stop(self) -> None:
        ...

    @abstractmethod
    def status(self) -> AdapterStatus:
        ...
