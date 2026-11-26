from __future__ import annotations

from pathlib import Path
import pytest
from pydantic import ValidationError

from backend.config_store import ConfigStore
from backend.models import GameConfig


def test_config_store_atomic_roundtrip(tmp_path: Path) -> None:
    cfg_path = tmp_path / "config.json"
    store = ConfigStore(cfg_path)
    assert cfg_path.exists()
    assert store.get().tower_height_meters == 450

    updated = store.get().model_copy(update={"uninterrupted_climb_seconds": 180.0, "muted": True})
    store.update(updated)

    reloaded = ConfigStore(cfg_path)
    assert reloaded.get().uninterrupted_climb_seconds == 180.0
    assert reloaded.get().muted is True
    assert not (tmp_path / "config.json.tmp").exists()


def test_config_store_rejects_invalid_values(tmp_path: Path) -> None:
    store = ConfigStore(tmp_path / "config.json")
    with pytest.raises(ValidationError):
        store.update({"tower_height_meters": 5, "sound_volume": 4.0})
    with pytest.raises(ValidationError):
        store.update({"base_rose_drop_min": 20.0, "base_rose_drop_max": 5.0})


def test_config_store_backs_up_corrupted_json(tmp_path: Path) -> None:
    cfg_path = tmp_path / "config.json"
    cfg_path.write_text("{corrupted_json", encoding="utf-8")
    store = ConfigStore(cfg_path)
    assert store.get().tower_height_meters == 450
    bak_path = tmp_path / "config.json.bak"
    assert bak_path.exists()
    assert bak_path.read_text(encoding="utf-8") == "{corrupted_json"
