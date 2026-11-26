from __future__ import annotations

import json
import os
from pathlib import Path
import threading
import time
from typing import Any, Optional


class SessionStore:
    """Atomic session crash-recovery store (recovers state within max_age_seconds)."""

    def __init__(self, path: Path, max_age_seconds: float = 3600.0) -> None:
        self.path = Path(path)
        self.max_age_seconds = max_age_seconds
        self._lock = threading.Lock()

    def load_if_fresh(self) -> Optional[dict[str, Any]]:
        with self._lock:
            if not self.path.exists():
                return None
            try:
                raw = json.loads(self.path.read_text(encoding="utf-8"))
                if not isinstance(raw, dict):
                    return None
                saved_at = float(raw.get("saved_at") or 0.0)
                if saved_at <= 0 or (time.time() - saved_at) > self.max_age_seconds:
                    return None
                return raw
            except (OSError, json.JSONDecodeError, ValueError, TypeError):
                return None

    def save(self, data: dict[str, Any]) -> None:
        payload_dict = dict(data)
        payload_dict["saved_at"] = time.time()
        payload = json.dumps(payload_dict, ensure_ascii=False, indent=2)
        with self._lock:
            self.path.parent.mkdir(parents=True, exist_ok=True)
            tmp_path = self.path.with_name(f"{self.path.name}.tmp")
            with open(tmp_path, "w", encoding="utf-8") as fh:
                fh.write(payload)
                fh.flush()
                os.fsync(fh.fileno())
            os.replace(tmp_path, self.path)
