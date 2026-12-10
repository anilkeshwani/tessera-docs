---
title: "Keyboard shortcuts"
description: "Choose a keymap preset, edit shortcuts, use two-step chords and limit a binding with a when context in Tessera 0.6.0."
order: 1
---

Tessera provides the Tessera (VS Code style) and Obsidian keymap presets. The Tessera preset is the default. Guides in this manual use its macOS shortcuts unless stated otherwise.

| Preset | Complete binding table |
| --- | --- |
| Tessera (VS Code style) | [[reference/tessera-keymap|Tessera keymap]] |
| Obsidian | [[reference/obsidian-keymap|Obsidian keymap]] |

## Choose a keymap preset

Run Select keymap preset or open Settings and choose a value for Keymap on the Keyboard shortcuts tab. The Tessera (VS Code style) preset uses VS Code keys with <kbd>Cmd+K</kbd> chords for notes commands. The Obsidian preset uses <kbd>Cmd+P</kbd> for the command palette, <kbd>Cmd+O</kbd> for the quick switcher and <kbd>Cmd+K</kbd> for Insert Markdown link and it has no <kbd>Cmd+K</kbd> chords.

On Windows and Linux, read Cmd as <kbd>Ctrl</kbd> and Option as <kbd>Alt</kbd>. A few defaults use different keys per platform, so the two keymap pages list macOS, Windows and Linux separately.

## Change a shortcut

1. Run Open keyboard shortcuts. In the default keymap, press <kbd>Cmd+K</kbd> then <kbd>Cmd+S</kbd>.
2. Find a command such as Open quick switcher.
3. Double-click the row or choose Change keybinding.
4. Record the key sequence and press <kbd>Enter</kbd> to save.
5. Review any conflict before choosing Keep both or Replace.

The editor lists one row per binding and one row for each unbound command. A command can have several bindings. Add another keybinding adds a second one and Change when expression edits the `when` condition of a row.

The search box ("Type to search in keybindings") matches command names and IDs. It also takes the filters `@command:`, `@when:`, `@category:`, `@source:` and `@keybinding:`. The Custom, Conflicts and Unbound filters narrow the table and the Category picker limits it to one group. Record keys mode (<kbd>Alt+K</kbd> or <kbd>Option+K</kbd> on macOS) searches bindings by the keys you press and <kbd>Esc</kbd> leaves it.

The row menu also offers Pin to command palette (Unpin from command palette for a pinned command).

## Use a chord

A chord has two steps. For <kbd>Cmd+K</kbd> then <kbd>D</kbd>, press and release the first combination, then press <kbd>D</kbd>. The status bar shows a pending chord. <kbd>Esc</kbd> cancels it, and it cancels itself after 5 seconds. A second key that matches no binding shows "The key combination ... is not a command" in the status bar. A binding accepts at most two steps and a third key press in the recorder starts the recording over.

## Limit a binding with a when context

A `when` condition makes a binding apply only in some situations. These contexts are available:

| Context | True when |
| --- | --- |
| `editorTextFocus` | The text of a Markdown editor has focus |
| `visualEditorTextFocus` | Text in a visual editing surface has focus; it can be true together with `editorTextFocus` |
| `searchPanelFocus` | The in-note find panel has focus |
| `editorFocus` | Focus is inside an editor: its text, its find panel or a part that is not an input |
| `inputFocus` | Another input, text area or editable element has focus |
| `explorerFocus` | The file explorer has focus |
| `graphFocus`, `canvasFocus`, `diagramFocus`, `basesFocus` | Focus is in a graph, a canvas, a diagram or a database view and not in a text field |
| `modalOpen` | A dialog is open |
| `leftSidebarVisible`, `rightSidebarVisible` | That sidebar is visible |
| `editorHasSelection` | The editor has a selection |
| `activeViewType` | Compared with `==` against the active tab's view type, for example `activeViewType == 'markdown'` |
| `zenMode` | Zen mode is on |
| `isMac`, `isWindows`, `isLinux` | The platform |

Join conditions with `&&` and `||`, negate with `!` and group with parentheses. The shortcut editor shows each binding's condition in its When column. The two keymap pages list the condition of every built-in binding.

Every default chord that starts with <kbd>Cmd+K</kbd> also carries `!visualEditorTextFocus`. In visual editing text, <kbd>Cmd+K</kbd> opens the link popover for Insert Markdown link, so the chords wait until focus leaves visual text. Elsewhere the same chords work as before and <kbd>Option+Cmd+K</kbd> inserts a link in any editor text.

## Edit rules as text

Open keyboard shortcuts (JSON) edits `.tessera/keybindings.json`. The file accepts comments and trailing commas.

```json
[
  { "key": "mod+shift+p", "command": "command-palette:open" },
  { "key": "mod+k mod+k", "command": "editor:insert-link", "when": "editorTextFocus" }
]
```

`mod` means Cmd on macOS and Ctrl elsewhere. Platform fields `mac`, `win` and `linux` can override `key`; Linux uses `win` when it has no `linux` value. A command beginning with `-` removes an earlier binding of that command. An empty command disables its key. Later matching rules take priority.

Reset keybinding removes a command's user rules. Reset all asks for confirmation and saves `.tessera/keybindings.backup.json` before clearing the custom rules.

## Import bindings

Import hotkeys from Obsidian reads `.obsidian/hotkeys.json`, maps recognized command IDs and appends the keys to `.tessera/keybindings.json`. The Obsidian file stays untouched and a notice lists what it skipped. The shortcut editor shows the Import Obsidian hotkeys button when the vault has that file. Native menus show the resolved single-step binding of a command; a chord cannot appear as a menu accelerator.

## Print a cheat sheet

Show keyboard shortcuts cheat sheet lists every bound command with its primary key, grouped by category. A switch shows the keys for macOS or for Windows and Linux and Print produces a card for either.

## Keys for Tessera features

These commands have default keys in the Tessera preset. The Obsidian preset removes the chords that start with <kbd>Cmd+K</kbd>. The replace-in-all-notes and Git F7 keys stay.

| Command | macOS | Windows and Linux |
| --- | --- | --- |
| Daily notes: Open today's daily note | <kbd>Cmd+K</kbd> then <kbd>D</kbd> | <kbd>Ctrl+K</kbd> then <kbd>D</kbd> |
| Create new canvas | <kbd>Cmd+K</kbd> then <kbd>C</kbd> | <kbd>Ctrl+K</kbd> then <kbd>C</kbd> |
| Create new diagram | <kbd>Cmd+K</kbd> then <kbd>N</kbd> | <kbd>Ctrl+K</kbd> then <kbd>N</kbd> |
| Read aloud: play or pause | <kbd>Cmd+K</kbd> then <kbd>A</kbd> | <kbd>Ctrl+K</kbd> then <kbd>A</kbd> |
| Sync: Sync now | <kbd>Cmd+K</kbd> then <kbd>S</kbd> | <kbd>Ctrl+K</kbd> then <kbd>S</kbd> |
| Toggle properties | <kbd>Cmd+K</kbd> then <kbd>I</kbd> | <kbd>Ctrl+K</kbd> then <kbd>I</kbd> |
| Search: replace in all notes | <kbd>Shift+Option+Cmd+F</kbd> | <kbd>Ctrl+Shift+Alt+F</kbd> |
| Git: Next change in diff | <kbd>F7</kbd> | <kbd>F7</kbd> |
| Git: Previous change in diff | <kbd>Shift+F7</kbd> | <kbd>Shift+F7</kbd> |
| Insert Markdown link in visual editing text | <kbd>Cmd+K</kbd> | <kbd>Ctrl+K</kbd> |

<kbd>Cmd+Shift+H</kbd> is Highlight, so replace across notes uses the longer combination. The F7 keys act on the active diff tab.

## Related

- [[reference/commands|Commands]]
- [[reference/settings|Settings]]
