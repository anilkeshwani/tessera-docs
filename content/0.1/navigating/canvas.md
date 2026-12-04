---
title: "Canvas"
description: "Arrange text, note, media and web cards on a JSON Canvas board."
order: 12
---

Canvas arranges cards and connections on a board stored in a `.canvas` file. Cards can hold text, vault files, web links or groups.

1. Run Create new canvas.
2. Rename it `Tasting map.canvas`.
3. Open the board's context menu and choose Add note from vault.
4. Choose `Recipes/House blend.md` and place the card.
5. Add a text card with Add card for the tasting agenda.

## Arrange cards

Drag cards to move them and use their resize handles to change size. The board menu offers Add media from vault, Add web page and Add group. Selected cards can be duplicated, grouped, aligned or distributed through their menus.

Snap to grid and cards controls snapping. Zoom to fit shows the board's content; Zoom to selection focuses the selected cards. Their local keys are <kbd>Shift+1</kbd> and <kbd>Shift+2</kbd>.

## Connect cards

Drag a connector from a card to another card to make an edge. The edge menu offers Add label or Edit label, Color, Direction and Reverse. Direction can be No arrows, One way or Both ways.

## Turn text into a note

Select a text card and choose Convert to file. The text moves into a note that can be linked elsewhere. Text left only inside a card does not become a separate Markdown note.

Canvas embeds show a board preview with plain text from text cards, file names and group labels. A file card names its target; open that target when you need the full note.

## Related

- [[0.1/editing/embeds|Embeds]]
- [[0.1/editing/attachments|Attachments]]
- [[0.1/reference/vault-compatibility|Vault compatibility]]
