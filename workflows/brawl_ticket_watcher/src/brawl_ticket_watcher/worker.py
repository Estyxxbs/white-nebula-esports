import asyncio

import mistralai.workflows as workflows

from .workflow import BrawlTicketWatcher


async def main() -> None:
    await workflows.run_worker([BrawlTicketWatcher])


if __name__ == "__main__":
    asyncio.run(main())
