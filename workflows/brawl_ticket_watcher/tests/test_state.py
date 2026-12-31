import json

import pytest

from brawl_ticket_watcher.detector import default_state
from brawl_ticket_watcher.state import read_state, write_state


def test_read_state_missing_returns_default(tmp_path):
    assert read_state(tmp_path / "missing.json") == default_state()


def test_write_state_round_trip(tmp_path):
    path = tmp_path / "nested" / "state.json"
    state = default_state()
    state["notification"] = {"url": "https://example.com", "sent": True}
    write_state(state, path)
    assert read_state(path) == state
    assert not list(path.parent.glob("*.tmp"))


def test_read_state_rejects_non_object(tmp_path):
    path = tmp_path / "state.json"
    path.write_text(json.dumps([]), encoding="utf-8")
    with pytest.raises(ValueError, match="JSON object"):
        read_state(path)
