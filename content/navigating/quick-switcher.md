---
title: "Quick switcher"
description: "Find or create a note by its file name, title or alias and reach headings, tags and settings from the same window."
order: 6
tags: [navigating]
---

The quick switcher finds files by name, title or alias and can create a missing note. The Tessera keymap opens it with <kbd>Cmd+P</kbd>.

![The quick switcher listing notes that match a typed query.](../media/quick-switcher.png)

1. Run Open quick switcher.
2. Type `House` to find `Recipes/House blend.md`.
3. Use the arrow keys to choose a result and press <kbd>Enter</kbd>.

The switcher is the Notes scope of the window that the [[navigating/command-palette|command palette]] also uses. Pressing <kbd>Cmd+P</kbd> inside the palette moves it to Notes and pressing <kbd>Cmd+Shift+P</kbd> inside the switcher moves it to Commands.

## Open or create

| Keys on macOS | Result |
| --- | --- |
| <kbd>Enter</kbd> | Open the selected result; create a selected missing target |
| <kbd>Cmd+Enter</kbd> | Open in a new tab |
| <kbd>Cmd+Option+Enter</kbd> | Open a result in a split to the right |
| <kbd>Shift+Enter</kbd> | Create the exact entered name |
| <kbd>Escape</kbd> | Dismiss |

A query with a folder path creates the note there: entering `Recipes/Cold brew` and pressing <kbd>Shift+Enter</kbd> creates `Cold brew.md` in `Recipes` and opens it. When no existing note matches the query exactly, the list ends with a Create row, shown as Create "name". A name that a note already links to but that has no file yet appears with the label Not created yet; choosing it creates the note.

## How results are found

Empty input lists recent files first, then the other Markdown files by modification time. As you type, the switcher matches fuzzily without regard to case or accents, so `resume` finds `Résumé`. It prefers matches at the start of a name or word and contiguous matches, ranks file names above paths, then aliases and keeps tied results in a fixed order so rows do not move while you type. A query that contains a slash also matches paths. Non-Markdown files appear with an extension badge and rank lower and files under Excluded files (Settings, Files and links) rank lowest.

A row shows the note's folder beneath its name. A match through an alias shows the alias as the row title with the note's name and folder beneath it. With [[navigating/display-titles|display titles]] on, the switcher matches both the title and the file name and shows the full path under a title that differs from the file name.

The footer counts the notes (for example `2 of 18 notes`), lists the active keys and shows the time the last keystroke took to filter.

## Switch to another scope

A prefix typed as the first character moves the window to another scope: `>` for Commands, `/` for Notes, `#` for Headings, `@` for Tags and `,` for Settings. <kbd>Tab</kbd> cycles forward through the scopes and <kbd>Shift+Tab</kbd> cycles back. A click on the scope chip or a scope tab also switches. <kbd>Backspace</kbd> on an empty query returns to the scope the window opened in. Inside Notes, a `/` stays part of a folder path. The scopes are described in [[navigating/command-palette|Command palette]].

## Revisit a note at random

Random note: Open random note opens a Markdown note selected from the vault. Use this command to revisit an entry in Northlight's reading list without choosing its name.

## Related

- [[navigating/command-palette|Command palette]]
- [[navigating/display-titles|Display titles]]
- [[editing/links|Links]]
- [[navigating/search|Search]]
