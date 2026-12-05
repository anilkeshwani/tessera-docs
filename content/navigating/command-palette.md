---
title: "Command palette"
description: "Run commands by name and jump to notes, headings, tags and settings, from one window with five scopes."
order: 7
tags: [navigating]
---

The command palette runs commands available in the active workspace. The Tessera keymap opens it with <kbd>Cmd+Shift+P</kbd> or <kbd>F1</kbd>.

![The command palette filtered to matching commands.](../media/command-palette.png)

1. Open `Recipes/House blend.md`.
2. Run Open command palette.
3. Type `reading`.
4. Select Toggle reading view and press <kbd>Enter</kbd>.

The palette and the [[navigating/quick-switcher|quick switcher]] are one window that opens in different scopes. Keys typed while the window is still loading are kept and applied once it appears.

## Scopes

| Scope | Prefix | Lists | Enter |
| --- | --- | --- | --- |
| Commands | `>` | Every available command | Runs the command |
| Notes | `/` | Files, with a Create row | Opens the note; see [[navigating/quick-switcher|Quick switcher]] |
| Headings | `#` | Headings of the active note, each with an `H1` to `H6` badge | Moves the cursor to the heading |
| Tags | `@` | Tags of the vault, most used first, with the note count | Searches the vault for `tag:` followed by the tag |
| Settings | `,` | Settings tabs and individual settings | Opens the tab and scrolls to the setting |

A prefix typed as the first character switches the scope and the window removes it from the input. <kbd>Tab</kbd> moves to the next scope and <kbd>Shift+Tab</kbd> to the previous one, wrapping around. A click on a scope tab or on the chip beside the input does the same. <kbd>Backspace</kbd> on an empty input goes back to the scope the window opened in. <kbd>Cmd+P</kbd> and <kbd>Cmd+Shift+P</kbd> inside the window move it to Notes and Commands.

Headings needs an open note; otherwise the list reads "Open a note to jump to its headings". Settings finds a row by its name or by words of its tab name, so `editor tab` finds the Tab size row and it flashes the row it jumps to.

## Find an action

The Commands scope uses fuzzy matching and shows each command's primary shortcut beside it. A pin icon marks pinned commands. With an empty input a Recently used section lists up to five commands you ran last, followed by a Commands section with pinned commands first and the rest in alphabetical order. Queries of up to three characters keep the Recently used section; longer queries rank every match together, with recent and pinned commands scored higher.

<kbd>Up</kbd> and <kbd>Down</kbd> (or <kbd>Ctrl+P</kbd> and <kbd>Ctrl+N</kbd>) move the selection, <kbd>PageUp</kbd> and <kbd>PageDown</kbd> move by ten rows, <kbd>Enter</kbd> runs the selection and <kbd>Escape</kbd> closes the window.

The footer counts the matches, for example `3 of 212 commands`, lists the keys that apply in the scope and shows the time the last keystroke took to filter.

Commands can depend on the active view, a selection or an enabled feature. If a command is missing, select the relevant note or enable its feature under Settings, Feature toggles and reopen the vault.

## Pin a command

Open Keyboard shortcuts, find the command and choose Pin to command palette in the row's context menu. Unpin from command palette removes that preference. The complete command reference includes commands hidden from the palette as well as commands with no assigned shortcut.

## Related

- [[reference/commands|Commands]]
- [[reference/keyboard-shortcuts|Keyboard shortcuts]]
- [[navigating/quick-switcher|Quick switcher]]
- [[navigating/ribbon|Ribbon]]
