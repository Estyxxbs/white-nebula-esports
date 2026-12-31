import json
import os
from pathlib import Path
from typing import Any

from .detector import default_state


def state_path() -> Path:
    configured = os.environ.get("BRAWL_WATCHER_STATE_FILE")
    if configured:
        return Path(configured)
    return Path.home() / ".brawl-ticket-watcher" / "state.json"


def read_state(path: Path | None = None) -> dict[str, Any]:
    target = path or state_path()
    if not target.exists():
        return default_state()
    with target.open("r", encoding="utf-8") as handle:
        data = json.load(handle)
    if not isinstance(data, dict):
        raise ValueError("State file must contain a JSON object")
    return data


def write_state(state: dict[str, Any], path: Path | None = None) -> None:
    target = path or state_path()
    target.parent.mkdir(parents=True, exist_ok=True)
    temporary = target.with_name(f"{target.name}.{os.getpid()}.tmp")
    with temporary.open("w", encoding="utf-8") as handle:
        json.dump(state, handle, ensure_ascii=False, indent=2, sort_keys=True)
        handle.write("\n")
    temporary.replace(target)
