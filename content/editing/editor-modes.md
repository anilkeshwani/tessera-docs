---
title: "Editor modes"
description: "Choose Live Preview, Source mode or Reading view for a note."
order: 1
---

Tessera offers two editing modes and a reading view. Each mode uses the same Markdown file.

![A recipe note in live preview showing properties, a heading and a table.](../media/live-preview-rich-note.png)

| Mode | Use |
| --- | --- |
| Live Preview | Edit text with rendered formatting; syntax appears around the cursor |
| Source mode | Edit the Markdown text directly |
| Reading view | Read rendered Markdown without a text cursor |

## Change modes

1. Open `Recipes/House blend.md`.
2. Run Toggle live preview and source mode to switch editing modes. The Tessera keymap uses <kbd>Cmd+K</kbd> then <kbd>M</kbd>.
3. Run Toggle reading view to read the note. Its default key is <kbd>Cmd+Shift+V</kbd>.
4. Run Open reading view to the side to keep a rendered copy beside the editor.

Settings, Editor, Default view for new tabs chooses Live Preview, Source mode or Reading view. The default is Live Preview.

## Find text

Run Search current file with <kbd>Cmd+F</kbd>. Find works in reading view too. Search and replace in current file requires an editing mode and uses <kbd>Cmd+Option+F</kbd> in the Tessera keymap. Case, regular-expression and whole-word controls belong to in-file search.

## Related

- [[editing/markdown|Markdown]]
- [[editing/links|Links]]
