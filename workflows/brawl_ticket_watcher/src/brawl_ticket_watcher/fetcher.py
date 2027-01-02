from typing import Any

from playwright.async_api import TimeoutError as PlaywrightTimeoutError
from playwright.async_api import async_playwright


async def fetch_snapshots(urls: list[str]) -> dict[str, Any]:
    snapshots = []
    errors = []
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        try:
            for url in urls:
                page = await browser.new_page()
                try:
                    await page.goto(url, wait_until="domcontentloaded", timeout=45000)
                    try:
                        await page.wait_for_load_state("networkidle", timeout=15000)
                    except PlaywrightTimeoutError:
                        pass
                    data = await page.evaluate(
                        """() => ({
                            title: document.title,
                            text: document.body ? document.body.innerText : ""
                        })"""
                    )
                    snapshots.append(
                        {
                            "url": url,
                            "title": data.get("title") or url,
                            "text": data.get("text") or "",
                        }
                    )
                except Exception as exc:
                    errors.append({"url": url, "error": str(exc)})
                finally:
                    await page.close()
        finally:
            await browser.close()
    if not snapshots:
        details = "; ".join(f"{error['url']}: {error['error']}" for error in errors)
        raise RuntimeError(f"No official source could be fetched: {details}")
    return {"snapshots": snapshots, "errors": errors}
