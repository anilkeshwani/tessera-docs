---
title: "Find and replace"
description: "Replace text in every note a search finds, check each match in a preview and undo the last replace."
order: 12
tags: [search, replace]
---

The search pane replaces text in every note that a query finds. A preview lists each match struck through beside its replacement and nothing changes until you replace a match, a note or everything listed.

1. Press <kbd>Cmd+Option+Shift+F</kbd> or click the replace button at the right of the search box.
2. Type `Harbour` in the search box.
3. Type `Harbor` in the Replace field.
4. Read the preview. Dismiss any match that should stay as it is.
5. Click Replace all and confirm.

## Open the replace panel

The replace button at the right of the search box (tooltip "Replace in all notes") shows or hides the Replace field. The command Search: replace in all notes opens it too, with <kbd>Cmd+Option+Shift+F</kbd> on macOS and <kbd>Ctrl+Alt+Shift+F</kbd> on other systems. If the editor has a selection, the command puts it in the search box; a selection that contains spaces becomes a quoted phrase.

<kbd>Cmd+Shift+H</kbd> toggles highlight in Tessera, so replace uses the longer key.

## Choose what to replace

The query decides the matches, so the preview lists exactly what a replace changes. The query needs one target: a word, a `"quoted phrase"` or a `/regular expression/`. Quote several words to replace them as one phrase.

Operators that choose notes work as they do in [[navigating/search|Search]]: `path:`, `file:`, `tag:`, `[property]`, `[property:value]` and negated terms such as `-draft`.

| Query | Result |
| --- | --- |
| `path:Suppliers Harbour` | Replaces `Harbour` in notes under `Suppliers` |
| `tag:review "light roast"` | Replaces the phrase in notes tagged `review` |
| `/batch (\d+)/` | Matches `batch` followed by digits; the replacement can use `$1` |
| `roast OR sample` | Shows why it cannot replace, because the query has two targets |
| `line:(roast sample)` | Shows why it cannot replace, because a target sits inside `line:` |

Queries with two targets, `OR` or a target inside `line:`, `block:`, `section:` or `task:` show the reason in place of a preview.

Words match as search matches them: they ignore case and accents unless Match case or Match accents is on or `match-case:` or `match-accents:` wraps the target. Quoted phrases keep their accents. A match must cover whole characters of the note, so `ss` matches `ß`, but `s` alone does not match half of it.

A regular expression runs on the note text with the `m` flag, plus the `i` flag unless Match case is on. Its replacement takes `$1` to `$99`, `$<name>`, `$&` for the whole match, `` $` `` and `$'` for the text before and after it and `$$` for a dollar sign, as JavaScript's `String.replace` does. A word or phrase inserts the replacement as typed.

## Replace field options

Three toggles sit at the right of the Replace field.

| Button | Name | Effect |
| --- | --- | --- |
| AB | Preserve case | The replacement follows the match: `BEANS` becomes `ROAST`, `Beans` becomes `Roast` and `beans` becomes `roast`. An all-capitals match needs two or more letters; otherwise only the first letter follows. |
| Code icon | Skip code | Leaves fenced code blocks (at any indent, including unclosed fences) and inline code alone. On by default. |
| Link icon | Skip link targets | Leaves wikilink and embed targets, Markdown link destinations, reference definitions, autolinks and bare URLs alone. Link text and aliases count as ordinary text. On by default. |

The preview reports how many matches each skip option left out, with a link to include them. Rows for included link targets carry a link icon and the confirmation says how many links will point somewhere else.

Replace never changes property names in the frontmatter or its `---` lines. Property values are replaced like other text. Indented code blocks without a fence do not count as code.

## Read the preview

Each note row shows its match count. Each match row shows the source line with the match struck through and the replacement beside it. Open notes are read from their editor, so unsaved edits appear in the preview.

- Use the button at the end of a row to replace one match or one note.
- Dismiss a match or a note to leave it out of this replace and use Restore all to bring dismissed matches back.
- If a note changes after you dismissed one of its matches, the note is held back with the label Changed until you click Include.
- Select a match to open its note with the matched text selected.

Click Replace all to replace every listed match. A confirmation such as "Replace 132 matches in 18 notes?" describes what each match becomes. The button stays disabled while the pane is still reading notes.

| Where | Key | Action |
| --- | --- | --- |
| Result list | <kbd>Up</kbd> and <kbd>Down</kbd> | Move between rows |
| Result list | <kbd>Enter</kbd> | Open the match |
| Result list | <kbd>Shift+Enter</kbd> | Replace the selected match or note |
| Result list | <kbd>Delete</kbd> | Dismiss the selected match or note |
| Result list | <kbd>Esc</kbd> | Return to the Replace field |
| Replace field | <kbd>Enter</kbd> or <kbd>Down</kbd> | Move into the result list |
| Replace field | <kbd>Cmd+Enter</kbd> | Replace all |

The context menu key or <kbd>Shift+F10</kbd> opens a row's menu.

## How replace protects your notes

Replace reads every note again right before it writes. If a chosen match is no longer a match at its new place, with the same text and options, replace skips the whole note and lists it as changed since the preview. Matches that appeared after the preview stay untouched.

- Open notes change through their editor, so the buffer and the file stay in step and <kbd>Cmd+Z</kbd> in that editor undoes the replace.
- Closed notes are written through the vault. A note that fails to write is listed and left as it was.
- Replace all runs in batches of eight notes with a progress bar. Cancel stops later batches and every note is either fully replaced or untouched.
- Each chosen note gets an outcome: replaced, changed since the preview, renamed or deleted, failed to write, skipped as too slow, unchanged because its matches already read as the replacement or not reached because of Cancel.
- A note that uses `\r\n` line endings keeps them.

> [!warning] A save during the write itself can still be overwritten
> The vault offers no compare-and-swap, so a change saved to disk during the single file system round trip of a write can be overwritten.

## Undo a replace

A banner above the preview reports each replace and shows Undo replace. The command Search: undo last replace does the same from the command palette and it appears only while there is a replace to undo.

Undo restores every note of the last replace with the line endings it had. It stays available until the next replace (a single match or note counts as one) or until you close the app. A note that you edited, renamed or deleted after the replace is not restored and the message names it.

## Regular expressions and time

Replace scans regular expressions in a worker with a budget of one second per note, both for the preview and for the check right before writing. A note that runs over is left out and named in the Left out line or in the banner. Cancel stops a scan at once. If the worker fails to start twice, the pane reports that regular expression replace is unavailable until you reopen the replace panel; words and phrases keep working.

Search also limits regular expressions to 2,048 UTF-16 code units per line and 100 ms of regular expression work per file. A note over a limit is left out of the preview and the pane lists it under Show skipped notes.

## Related

- [[navigating/search|Search]]
- [[navigating/tags|Tags]]
- [[reference/keyboard-shortcuts|Keyboard shortcuts]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/FIND_AND_REPLACE.md)
