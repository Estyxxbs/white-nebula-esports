import subprocess

import pytest

from brawl_ticket_watcher import notifications


def test_toast_command_contains_title_and_message():
    command = notifications.toast_command("Titre", "Message")
    assert command[:4] == ["powershell.exe", "-NoProfile", "-NonInteractive", "-Command"]
    assert command[-2:] == ["Titre", "Message"]


def test_show_windows_toast_rejects_non_windows(monkeypatch):
    monkeypatch.setattr(notifications.os, "name", "posix")
    with pytest.raises(RuntimeError, match="require Windows"):
        notifications.show_windows_toast("Titre", "Message")


def test_show_windows_toast_runs_powershell_on_windows(monkeypatch):
    calls = []

    def fake_run(command, **kwargs):
        calls.append((command, kwargs))
        return subprocess.CompletedProcess(command, 0, "", "")

    monkeypatch.setattr(notifications.os, "name", "nt")
    monkeypatch.setattr(notifications.subprocess, "run", fake_run)
    notifications.show_windows_toast("Titre", "Message")
    assert len(calls) == 1
    assert calls[0][1]["timeout"] == 30


def test_show_windows_toast_raises_on_powershell_failure(monkeypatch):
    def fake_run(command, **kwargs):
        return subprocess.CompletedProcess(command, 1, "", "erreur")

    monkeypatch.setattr(notifications.os, "name", "nt")
    monkeypatch.setattr(notifications.subprocess, "run", fake_run)
    with pytest.raises(RuntimeError, match="erreur"):
        notifications.show_windows_toast("Titre", "Message")
