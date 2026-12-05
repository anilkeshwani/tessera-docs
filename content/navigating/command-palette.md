---
title: "Command palette"
description: "Find commands by name and run the commands available right now."
order: 3
---

The command palette runs any command that is available in the current context. The Tessera keymap opens it with <kbd>Cmd+Shift+P</kbd> or <kbd>F1</kbd>.

![The command palette filtered to matching commands.](../media/command-palette.png)

1. Open `Recipes/House blend.md`.
2. Run Open command palette.
3. Type `reading`.
4. Select Toggle reading view and press <kbd>Enter</kbd>.

## Find an action

The palette uses fuzzy matching and shows the command's primary shortcut beside it. Empty input puts pinned and recent commands ahead of other commands. Press <kbd>Escape</kbd> to close it.

Commands can depend on the active view, a selection or an enabled feature. If a command is missing, select the relevant note or enable its feature under Settings, Feature toggles and reopen the vault.

## Pin a command

Open Keyboard shortcuts, find the command and use Pin to command palette in the row's context menu. The same menu item reads Unpin from command palette for a pinned command and removes the pin. The complete command reference includes commands hidden from the palette as well as commands with no assigned shortcut.

## Related

- [[reference/commands|Commands]]
- [[reference/keyboard-shortcuts|Keyboard shortcuts]]
- [[navigating/quick-switcher|Quick switcher]]
