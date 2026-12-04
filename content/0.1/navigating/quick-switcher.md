---
title: "Quick switcher"
description: "Find or create a note by its file name or alias."
order: 2
---

The quick switcher finds files by name or alias and can create a missing note. The Tessera keymap opens it with <kbd>Cmd+P</kbd>.

1. Run Open quick switcher.
2. Type `House` to find `Recipes/House blend.md`.
3. Use the arrow keys to choose a result and press <kbd>Enter</kbd>.

## Open or create

| Keys on macOS | Result |
| --- | --- |
| <kbd>Enter</kbd> | Open the selected result; create a selected missing target |
| <kbd>Cmd+Enter</kbd> | Open in a new tab |
| <kbd>Cmd+Option+Enter</kbd> | Open a result in a split to the right |
| <kbd>Shift+Enter</kbd> | Create the exact entered name |
| <kbd>Escape</kbd> | Dismiss |

A query with a folder path can create a note there. Empty input lists recent files. Names and aliases match without regard to case or accents, with fuzzy matching. Excluded files rank lower.

## Revisit a note at random

Random note: Open random note opens a Markdown note selected from the vault. Use this command to revisit an entry in Northlight's reading list without choosing its name.

## Related

- [[0.1/navigating/command-palette|Command palette]]
- [[0.1/editing/links|Links]]
- [[0.1/navigating/search|Search]]
