---
title: "Quick switcher"
description: "Find or create a note by its file name or alias."
order: 2
---

The quick switcher finds files by name or alias and can create a missing note. The Tessera keymap opens it with <kbd>Cmd+P</kbd>.

![The quick switcher listing notes that match a typed query.](../media/quick-switcher.png)

1. Run Open quick switcher.
2. Type `House` to find `Recipes/House blend.md`.
3. Use the arrow keys to choose a result and press <kbd>Enter</kbd>.

## Open or create

| Keys on macOS | Result |
| --- | --- |
| <kbd>Enter</kbd> | Open the selected result; create the selected missing note |
| <kbd>Cmd+Enter</kbd> | Open in a new tab |
| <kbd>Cmd+Option+Enter</kbd> | Open a result in a split to the right |
| <kbd>Shift+Enter</kbd> | Create the exact entered name |
| <kbd>Cmd+Shift+Enter</kbd> | Create the exact entered name in a new tab |
| <kbd>Escape</kbd> | Dismiss |

A query with a folder path, such as `Recipes/Espresso`, creates the note in that folder. Empty input lists recent files first, then other notes by modified time. Names and aliases match with fuzzy matching, without regard to case or accents. A query with a slash also matches folder paths. Links to notes that do not exist yet appear as Not created yet, and selecting one creates the note. Files of other types appear with an extension badge and rank lower, as do files under Excluded files in settings.

## Revisit a note at random

The command Random note: Open random note opens a randomly chosen Markdown note, never the active one and never a note under Excluded files. Use it to revisit an entry in Northlight's reading list without choosing its name.

## Related

- [[navigating/command-palette|Command palette]]
- [[editing/links|Links]]
- [[navigating/search|Search]]
