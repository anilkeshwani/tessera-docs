---
title: "Canvas"
description: "Arrange text, note, media and web cards on a JSON Canvas board."
order: 20
---

Canvas arranges cards and connections on a board stored in a `.canvas` file. Cards can hold text, vault files, web links or groups. Links inside cards count as links of the canvas, so a canvas shows up in backlinks and the graph.

1. Run Create new canvas (<kbd>Cmd+K C</kbd>). Tessera creates `Untitled.canvas` in the folder it uses for new notes (Settings, Files and links, Default location for new notes) and opens it.
2. Rename it `Tasting map.canvas`.
3. Right-click the empty board (or use the toolbar) and choose Add note from vault.
4. Choose `Recipes/House blend.md` to place the card.
5. Choose Add card for a text card with the tasting agenda.

## Arrange cards

Drag cards to move them and use their resize handles to change size. The board menu and the toolbar offer Add media from vault (images, audio, video and PDFs), Add web page (`http` and `https` addresses only) and Add group. Selected cards can be duplicated, grouped, aligned or distributed through their menus, and Color sets a preset or custom color.

Snap to grid and cards, also the grid button in the toolbar, controls snapping and is on by default. Zoom to fit shows the board's content; Zoom to selection focuses the selected cards. Their keys inside the canvas are <kbd>Shift+1</kbd> and <kbd>Shift+2</kbd>. The command Zoom canvas to fit also runs from the command palette.

## Canvas keys

Canvas keys act while the board has focus and a card's text does not. Each one is a command, so the shortcut editor lists them under Canvas and you can rebind them (<kbd>Cmd+K Cmd+S</kbd>).

| Command | Default key |
| --- | --- |
| Undo canvas change | <kbd>Cmd+Z</kbd> |
| Redo canvas change | <kbd>Cmd+Shift+Z</kbd> or <kbd>Cmd+Y</kbd> |
| Select all canvas cards | <kbd>Cmd+A</kbd> |
| Duplicate canvas selection | <kbd>Cmd+D</kbd> |
| Group canvas selection | <kbd>Cmd+G</kbd> |
| Delete canvas selection | <kbd>Delete</kbd> or <kbd>Backspace</kbd> |
| Clear canvas selection | <kbd>Escape</kbd> |
| Zoom canvas to fit | <kbd>Shift+1</kbd> |
| Zoom canvas to selection | <kbd>Shift+2</kbd> |
| Zoom canvas in | <kbd>=</kbd> or <kbd>Shift+=</kbd> |
| Zoom canvas out | <kbd>-</kbd> |

## Links in cards

Wikilinks, Markdown links and embeds in a text card count as links of the canvas, and a file card counts as an embed of its file. Web page cards and groups have no vault links.

- The backlinks pane of a note lists each canvas that links to or embeds it. A canvas row shows the link text, and selecting it opens the canvas.
- Unresolved links in cards appear wherever unresolved links are listed.
- The graph draws a canvas as a node with edges to the notes its cards link to. The Canvases switch in the graph settings hides canvases.

When you rename or move a note and Settings, Files and links, Update links when files move is on, Tessera rewrites the canvases that link to it. File cards get the new path, and text cards get new link text in the same way notes do, keeping aliases, subpaths and link style. A canvas that does not parse as JSON is left alone.

A canvas larger than 4 MiB, or one that does not parse, is indexed with no links. Tessera reads at most 20,000 cards from a canvas. Selecting a canvas backlink opens the board without selecting the card, and the backlinks pane does not show the card's text. Links in a canvas that you move to another folder are not rewritten.

## Connect cards

Drag a connector from a card to another card to make an edge. The edge menu offers Add label or Edit label, Color, Direction and Reverse. Direction can be No arrows, One way or Both ways.

## Turn text into a note

Select a text card and choose Convert to file (or run Convert card to file). Tessera creates a note from the card's text, named after its first non-blank line without its leading `#` marks (up to 60 characters, or `Untitled` when the line is empty) and turns the card into a file card that points to the new note. Text left inside a card does not become a separate Markdown note.

Canvas embeds show a board preview with plain text from text cards, file names, web addresses and group labels. A file card names its target; open that target when you need the full note.

## Related

- [[navigating/backlinks|Backlinks]]
- [[navigating/graph-view|Graph view]]
- [[editing/embeds|Embeds]]
- [[editing/attachments|Attachments]]
- [[reference/vault-compatibility|Vault compatibility]]
