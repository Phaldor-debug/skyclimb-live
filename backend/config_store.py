from __future__ import annotations

import json
import os
from pathlib import Path
import shutil
import threading
import time

from pydantic import ValidationError

from backend.models import GameConfig


class ConfigStore:
    """Thread-safe atomic JSON config persistence for live game settings."""

    def __init__(self, path: Path) -> None:
        self.path = Path(path)
        self._lock = threading.Lock()
        self._config = self._load_or_create()

    def _load_or_create(self) -> GameConfig:
        if self.path.exists():
            try:
                raw = json.loads(self.path.read_text(encoding="utf-8"))
                return GameConfig.model_validate(raw)
            except (OSError, json.JSONDecodeError, ValidationError):
                # Preserve corrupted hand-edited config before restoring defaults
                bak_path = self.path.with_name(f"{self.path.name}.bak")
                try:
                    shutil.copy2(self.path, bak_path)
                except OSError:
                    pass
        cfg = GameConfig()
        self._write_atomic(cfg)
        return cfg

    def _write_atomic(self, cfg: GameConfig) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        tmp_path = self.path.with_name(f"{self.path.name}.tmp")
        payload = json.dumps(cfg.model_dump(mode="json"), ensure_ascii=False, indent=2)
        with open(tmp_path, "w", encoding="utf-8") as fh:
            fh.write(payload)
            fh.flush()
            os.fsync(fh.fileno())
        for attempt in range(3):
            try:
                os.replace(tmp_path, self.path)
                return
            except PermissionError:
                if attempt == 2:
                    raise
                time.sleep(0.04)

    def get(self) -> GameConfig:
        with self._lock:
            return self._config.model_copy(deep=True)

    def update(self, new_config: GameConfig | dict) -> GameConfig:
        validated = (
            new_config
            if isinstance(new_config, GameConfig)
            else GameConfig.model_validate(new_config)
        )
        with self._lock:
            self._write_atomic(validated)
            self._config = validated
            return self._config.model_copy(deep=True)
