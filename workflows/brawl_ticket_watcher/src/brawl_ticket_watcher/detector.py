import hashlib
import re
import unicodedata
from copy import deepcopy
from typing import Any

EVENT_TERMS = (
    "world finals",
    "finales mondiales",
    "paris",
    "world championship",
    "championnat du monde",
)

TICKETING_PATTERNS = (
    re.compile(r"\btickets?\s+(?:are\s+|is\s+)?(?:now\s+)?(?:on sale|available|open)\b"),
    re.compile(r"\bticket sales?\s+(?:are\s+|is\s+)?(?:now\s+)?(?:open|started|begin|beginning)\b"),
    re.compile(r"\b(?:buy|purchase|get)\s+tickets?\b"),
    re.compile(r"\bbilletterie\s+(?:est\s+)?(?:ouverte|disponible|en vente)\b"),
    re.compile(r"\b(?:acheter|reserver|obtenir)\s+(?:des\s+)?billets?\b"),
    re.compile(r"\bbillets?\s+(?:en vente|disponibles)\b"),
    re.compile(r"\bticketmaster\b"),
)


def normalize_text(text: str) -> str:
    replaced = text.casefold().replace("’", "'")
    decomposed = unicodedata.normalize("NFKD", replaced)
    without_accents = "".join(char for char in decomposed if not unicodedata.combining(char))
    return re.sub(r"\s+", " ", without_accents).strip()


def has_event_context(text: str) -> bool:
    return "2027" in text and any(term in text for term in EVENT_TERMS)


def find_announcement(snapshot: dict[str, Any]) -> dict[str, str] | None:
    text = normalize_text(snapshot.get("text", ""))
    if not has_event_context(text):
        return None
    if not any(pattern.search(text) for pattern in TICKETING_PATTERNS):
        return None
    url = snapshot["url"]
    return {
        "source": url,
        "title": snapshot.get("title") or "Brawl Stars World Finals 2027",
        "url": url,
    }


def fingerprint(text: str) -> str:
    return hashlib.sha256(normalize_text(text).encode("utf-8")).hexdigest()


def default_state() -> dict[str, Any]:
    return {"version": 1, "sources": {}, "notification": None}


def process_snapshots(
    state: dict[str, Any], snapshots: list[dict[str, Any]]
) -> tuple[dict[str, Any], dict[str, str] | None]:
    new_state = deepcopy(state)
    new_state.setdefault("version", 1)
    new_state.setdefault("sources", {})
    new_state.setdefault("notification", None)
    announcement = None
    for snapshot in snapshots:
        url = snapshot["url"]
        text = snapshot.get("text", "")
        new_state["sources"][url] = {
            "fingerprint": fingerprint(text),
            "title": snapshot.get("title", ""),
        }
        if announcement is None and new_state["notification"] is None:
            announcement = find_announcement(snapshot)
    return new_state, announcement
