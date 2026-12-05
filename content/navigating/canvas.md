---
title: "Canvas"
description: "Arrange text, note, media and web cards on a JSON Canvas board."
order: 12
---

Canvas arranges cards and connections on a board stored in a `.canvas` file. Cards can hold text, vault files, web links or groups.

1. Run Create new canvas. Tessera creates `Untitled.canvas` next to the active note and opens it.
2. Rename it `Tasting map.canvas`.
3. Right-click the empty board (or use the toolbar) and choose Add note from vault.
4. Choose `Recipes/House blend.md` and place the card.
5. Add a text card with Add card for the tasting agenda.

## Arrange cards

Drag cards to move them and use their resize handles to change size. The board menu offers Add media from vault, Add web page and Add group. Selected cards can be duplicated, grouped, aligned or distributed through their menus.

Snap to grid and cards controls snapping. Zoom to fit shows the board's content; Zoom to selection focuses the selected cards. Their keys inside the canvas are <kbd>Shift+1</kbd> and <kbd>Shift+2</kbd>. The command Zoom canvas to fit also runs from the command palette.

## Connect cards

Drag a connector from a card to another card to make an edge. The edge menu offers Add label or Edit label, Color, Direction and Reverse. Direction can be No arrows, One way or Both ways.

## Turn text into a note

Select a text card and choose Convert to file (or run Convert card to file). Tessera creates a note from the card's text, named after its first non-blank line (up to 60 characters, or `Untitled`), and turns the card into a file card that points to the new note. Text left inside a card does not become a separate Markdown note.

Canvas embeds show a board preview with plain text from text cards, file names, web addresses and group labels. A file card names its target; open that target when you need the full note.

## Related

- [[editing/embeds|Embeds]]
- [[editing/attachments|Attachments]]
- [[reference/vault-compatibility|Vault compatibility]]
