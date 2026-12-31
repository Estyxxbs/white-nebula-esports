from brawl_ticket_watcher.detector import (
    default_state,
    find_announcement,
    normalize_text,
    process_snapshots,
)


def snapshot(text: str, url: str = "https://event.supercell.com/brawlstars/en/") -> dict:
    return {"url": url, "title": "Brawl Stars Championship", "text": text}


def test_normalize_text_removes_accents_and_whitespace():
    assert normalize_text("  La   billetterie\nest ouverte  ") == "la billetterie est ouverte"


def test_generic_ticket_wording_does_not_trigger():
    text = "Teams can earn your ticket to the World Finals. The 2027 World Finals are planned in Paris."
    assert find_announcement(snapshot(text)) is None


def test_english_ticketing_announcement_triggers():
    text = "Tickets on sale now for the Brawl Stars World Finals 2027 in Paris."
    announcement = find_announcement(snapshot(text))
    assert announcement is not None
    assert announcement["url"] == "https://event.supercell.com/brawlstars/en/"


def test_french_ticketing_announcement_triggers():
    text = "La billetterie est ouverte pour les Finales mondiales Brawl Stars 2027 à Paris."
    assert find_announcement(snapshot(text)) is not None


def test_buy_tickets_triggers():
    text = "Buy tickets for the 2027 World Finals in Paris."
    assert find_announcement(snapshot(text)) is not None


def test_ticketmaster_triggers():
    text = "Ticketmaster will handle Brawl Stars World Finals 2027 tickets in Paris."
    assert find_announcement(snapshot(text)) is not None


def test_ticketing_without_2027_context_does_not_trigger():
    assert find_announcement(snapshot("Tickets on sale now for the Brawl Cup.")) is None


def test_2027_without_world_finals_context_does_not_trigger():
    text = "Tickets on sale now for the 2027 Brawl Cup."
    assert find_announcement(snapshot(text)) is None


def test_process_snapshots_returns_announcement_and_updates_state():
    state = default_state()
    new_state, announcement = process_snapshots(
        state, [snapshot("Tickets on sale now for the 2027 World Finals in Paris.")]
    )
    assert announcement is not None
    assert new_state["notification"] is None
    assert len(new_state["sources"]) == 1


def test_existing_notification_suppresses_duplicates():
    state = default_state()
    state["notification"] = {"url": "https://example.com", "sent": True}
    new_state, announcement = process_snapshots(
        state, [snapshot("Tickets on sale now for the 2027 World Finals in Paris.")]
    )
    assert announcement is None
    assert new_state["notification"]["sent"] is True
