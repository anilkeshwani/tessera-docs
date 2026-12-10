---
title: "Backlinks and outgoing links"
description: "Follow incoming links, inspect outgoing links and connect unlinked mentions."
order: 13
---

Backlinks lists notes that point to the active note. Outgoing links lists targets linked from the active note. Backlinks also lists each [[navigating/canvas|canvas]] whose cards link to or embed the note, and each [[editing/diagrams|diagram]] with a shape that links to it.

![The backlinks pane listing 16 notes that link to House blend, with the matches highlighted.](../media/backlinks-pane.png)

1. Put `[[House blend]]` in `Meetings/Tasting review.md`.
2. Open `Recipes/House blend.md`.
3. Run Backlinks: show backlinks pane.
4. Open the meeting result to inspect the reference.

## Turn a mention into a link

In Backlinks, the Unlinked mentions section finds other notes that mention the active note's name or aliases in plain text. Select Link beside a mention or Link all for a note, to turn the text into a link; this edits the other note. Outgoing links has its own Unlinked mentions section for names of other notes that appear in the active note. Its Unresolved links section lists links whose notes do not exist yet and selecting one creates the note.

Backlinks offers a Filter backlinks box, Sort order, Collapse results and Show more context. Use its result menu to open a source in a new tab or to the right. Typed-link chips narrow the list by relationship type.

## Display titles and the side peek

With Settings, Files and links, Show note titles from set to a title source, both panes label notes with their display title and backlink context lines show the target's title for wikilinks without an alias (see [[navigating/display-titles|Display titles]]). While a note is open in a database side peek, Backlinks and Outgoing links describe that note and return to the database when the peek closes (see [[databases/side-peek|Side peek]]).

## Show links below a note

Turn on Settings, Editor, Backlinks in document to show backlinks at the bottom of Live Preview and Reading view. This setting is off by default. The status bar shows how many notes link to the active note (for example 3 linked notes) and selecting it opens the Backlinks pane.

![The outgoing links pane for a note.](../media/outgoing-links-pane.png)

## Related

- [[editing/links|Links]]
- [[editing/typed-links|Typed links]]
- [[navigating/graph-view|Graph view]]
