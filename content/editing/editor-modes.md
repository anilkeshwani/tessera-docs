---
title: "Editor modes"
description: "Choose Live preview, Source mode, Visual or Reading view for a note."
order: 1
---

Tessera offers three editing modes and a reading view. Every mode works on the same Markdown file and switching modes never rewrites it.

![A recipe note in live preview showing properties, a heading and a table.](../media/live-preview-rich-note.png)

| Mode | Use |
| --- | --- |
| Live preview | Edit text with rendered formatting; syntax appears around the cursor |
| Source mode | Edit the Markdown text directly |
| Visual | Edit with formatting marks hidden, a selection toolbar and popovers for links and blocks |
| Reading view | Read rendered Markdown without a text cursor |

## Change modes

1. Open `Recipes/House blend.md`.
2. Click the mode button in the note header or the status bar. It is labeled with the current mode, for example Live preview.
3. Choose Visual, Live preview, Source or Reading from its menu.

Commands change the mode from the keyboard.

| Command | Effect | Default key (Tessera keymap) |
| --- | --- | --- |
| Toggle live preview and source mode | Switches between Live preview and Source mode | <kbd>Cmd+K</kbd> then <kbd>M</kbd> |
| Toggle reading view | Switches to Reading view and back to the default mode | <kbd>Cmd+Shift+V</kbd> |
| Open reading view to the side | Opens a rendered copy beside the editor | <kbd>Cmd+K</kbd> then <kbd>V</kbd> |
| Editor: use visual editing | Switches the note to Visual | none |

In Visual mode the <kbd>Cmd+K</kbd> chords do not run while the text cursor is in the note, because <kbd>Cmd+K</kbd> alone edits a link there. Use the mode button or the command palette to leave Visual mode. See [[editing/visual-editing|Visual editing]].

## Set the default mode

Settings, Editor, Default editing mode chooses how notes open: Live preview, Source mode, Reading view or Visual. The default is Live preview. A mode chosen from the note header applies to that tab.

## Find text

Run Search current file with <kbd>Cmd+F</kbd>. Find works in reading view too. Search and replace in current file requires an editing mode and uses <kbd>Cmd+Option+F</kbd> in the Tessera keymap. Case, regular-expression and whole-word controls belong to in-file search. To replace text in many notes, see [[navigating/find-and-replace|Find and replace across notes]].

## Related

- [[editing/visual-editing|Visual editing]]
- [[editing/markdown|Markdown]]
- [[editing/links|Links]]
