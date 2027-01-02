import asyncio
from datetime import timedelta
from typing import Any

import mistralai.workflows as workflows
from pydantic import BaseModel

from .detector import process_snapshots
from .fetcher import fetch_snapshots
from .notifications import show_windows_toast
from .state import read_state, write_state

OFFICIAL_SOURCES = [
    "https://event.supercell.com/brawlstars/en/",
    "https://event.supercell.com/brawlstars/en/how-to-compete",
    "https://supercell.com/brawlstars/en/blog/esports/",
]


class WatcherInput(BaseModel):
    test_mode: bool = False


@workflows.activity(
    start_to_close_timeout=timedelta(minutes=5),
    retry_policy_max_attempts=2,
)
async def fetch_sources() -> dict[str, Any]:
    return await fetch_snapshots(OFFICIAL_SOURCES)


@workflows.activity(retry_policy_max_attempts=2)
async def load_state() -> dict[str, Any]:
    return await asyncio.to_thread(read_state)


@workflows.activity(retry_policy_max_attempts=2)
async def save_state(state: dict[str, Any]) -> None:
    await asyncio.to_thread(write_state, state)


@workflows.activity(retry_policy_max_attempts=1)
async def notify_windows(title: str, message: str) -> None:
    await asyncio.to_thread(show_windows_toast, title, message)


@workflows.workflow.define(name="brawl-ticket-watcher")
class BrawlTicketWatcher:
    @workflows.workflow.entrypoint
    async def run(self, params: WatcherInput) -> dict[str, Any]:
        state = await load_state()
        fetched = await fetch_sources()
        new_state, announcement = process_snapshots(state, fetched["snapshots"])
        result = {
            "status": "ok",
            "test_mode": params.test_mode,
            "sources_checked": len(fetched["snapshots"]),
            "errors": fetched["errors"],
            "announcement": announcement,
            "notification_sent": False,
        }
        if params.test_mode:
            return result
        if announcement is not None:
            title = "Billetterie Brawl Stars 2027"
            message = f"{announcement['title']}\n{announcement['url']}"
            await notify_windows(title, message)
            new_state["notification"] = {**announcement, "sent": True}
            result["notification_sent"] = True
        await save_state(new_state)
        return result
