---
title: "Keyboard shortcuts"
description: "Choose a keymap preset, edit shortcuts and use two-step chords."
order: 1
---

Tessera provides the Tessera (VS Code style) and Obsidian keymap presets. The Tessera preset is the default. Guides in this manual use its macOS shortcuts unless stated otherwise.

| Preset | Complete binding table |
| --- | --- |
| Tessera (VS Code style) | [[reference/tessera-keymap|Tessera keymap]] |
| Obsidian | [[reference/obsidian-keymap|Obsidian keymap]] |

## Change a shortcut

1. Run Open keyboard shortcuts. In the default keymap, press <kbd>Cmd+K</kbd> then <kbd>Cmd+S</kbd>.
2. Find a command such as Open quick switcher.
3. Double-click the row or choose Change keybinding.
4. Record the key sequence and press <kbd>Enter</kbd> to save.
5. Review any conflict before choosing Keep both or Replace.

The editor supports additional bindings and conditional `when` expressions. Custom, Conflicts and Unbound filters narrow the table. Record-keys mode searches bindings by the keys you press.

## Use a chord

A chord has two steps. For <kbd>Cmd+K</kbd> then <kbd>D</kbd>, press and release the first combination, then press D. The status bar shows a pending chord. <kbd>Escape</kbd> cancels it, and so does waiting five seconds without pressing the second step.

## Edit rules as text

Open keyboard shortcuts (JSON) edits `.tessera/keybindings.json`. The file accepts comments and trailing commas.

```json
[
  { "key": "mod+shift+p", "command": "command-palette:open" },
  { "key": "mod+k mod+k", "command": "editor:insert-link", "when": "editorTextFocus" }
]
```

`mod` means Cmd on macOS and Ctrl elsewhere. Platform fields `mac`, `win` and `linux` can override `key`. A command beginning with `-` removes an earlier binding. An empty command disables its key. Later matching rules take priority.

Reset keybinding removes a command's user rules. Reset all asks for confirmation and saves `.tessera/keybindings.backup.json` before clearing the custom rules. Show keyboard shortcuts cheat sheet provides a printable view.

## Import bindings

Import hotkeys from Obsidian reads `.obsidian/hotkeys.json`, maps recognized command IDs and appends Tessera rules. The source file stays untouched. Unmapped IDs are reported. Native macOS menus show resolved single-step bindings; a chord cannot appear as a native accelerator.

## Related

- [[reference/commands|Commands]]
- [[reference/settings|Settings]]
