---
title: "Edit database cells"
description: "Edit note properties, select ranges and make bulk changes from a database."
order: 4
---

Editing a database cell changes the corresponding note's frontmatter. Formula columns and most file metadata remain read-only.

1. Open the Table view in `Supplier register.base`.
2. Click a supplier's `bags` cell.
3. Double-click, press <kbd>Enter</kbd> or start typing to begin editing. Typing does not start an edit in checkbox and date cells.
4. Enter a number and press <kbd>Enter</kbd> to save and move down.

## Choose an editor

| Type | Editor or behavior |
| --- | --- |
| Text, Number | In-place text field; number input accepts forms such as `1,250` |
| Checkbox | Click or press Space |
| Date, Date and time | Date picker with text, Today and Clear controls. Cells show dates in the format chosen under Settings > Editor, "Date format" and "Date and time format"; the note keeps the ISO value |
| Select | Searchable option picker with colors |
| Multi-select, Tags | Option picker for several values |
| URL | Text field; opens HTTP or HTTPS links |
| Formula | Read-only result; edit the formula definition |
| File metadata | Read-only, except the file name can rename the file |

Number formats are Number, Number with commas, Two decimals, Percent and Currency. Select and URL are per-view display choices for stored text. Property type changes otherwise use the vault-wide property type assignments.

## Navigate and copy

| Keys on macOS | Action |
| --- | --- |
| <kbd>Arrow keys</kbd> | Move the focused cell |
| <kbd>Cmd+Arrow</kbd> | Jump to a row or column boundary |
| <kbd>Shift+Arrow</kbd> | Extend a range |
| <kbd>Tab</kbd>, <kbd>Shift+Tab</kbd> | Move right or left |
| <kbd>Escape</kbd> | Cancel an edit, then clear the selection, then close the side peek |
| <kbd>Delete</kbd>, <kbd>Backspace</kbd> | Clear the focused cell or range |
| <kbd>Cmd+C</kbd>, <kbd>Cmd+V</kbd> | Copy or paste tab-separated cells |
| <kbd>Shift+Space</kbd>, <kbd>Shift+Enter</kbd> | Open the row in the side peek |
| <kbd>Cmd+Enter</kbd> | Open the row in a new tab |
| <kbd>Cmd+Option+Enter</kbd> | Open the row to the right |
| <kbd>Shift+F10</kbd>, context menu key | Show the row's open menu |

## Edit several notes

Select rows with their checkboxes. The bottom bar edits one property on the selected notes or deletes those notes. Deleting several notes asks for confirmation first. Check the selected row count before applying a bulk change.

Click a page name or the Peek button that appears when the pointer is over a row, to open the note in the side peek. <kbd>Cmd</kbd>-click opens a separate tab. See [[databases/side-peek|Side peek]] for the peek, where the same property editors work.

## Undo property edits

Press <kbd>Cmd+Z</kbd> while focus is in the database or its side peek to undo a saved property edit. Press <kbd>Cmd+Shift+Z</kbd> to redo it. The menu beside New offers Undo cell edit and Redo cell edit. On Windows and Linux, use <kbd>Ctrl</kbd> in place of <kbd>Cmd</kbd>.

A paste, range clear, bulk property edit, group move or calendar drag is one undo step. [[databases/filters-sorts-and-groups|Filters and sorting]] covers group moves and [[databases/calendar-layout|Calendar layout]] covers calendar drags. A focused text field uses its own text undo. History belongs to the open database view session. Undo preserves frontmatter spacing, comments and line endings and refuses to overwrite a note that changed afterward or disappeared. File renames and moves are outside property history.

## Related

- [[editing/properties|Properties]]
- [[databases/side-peek|Side peek]]
- [[databases/views-and-layouts|Views and layouts]]
- [[reference/file-recovery|File recovery]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/DATABASES.md)
