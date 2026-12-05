---
title: "Edit database cells"
description: "Edit note properties, select ranges and make bulk changes from a database."
order: 6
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
| Date, Date and time | Date picker with text, Today and Clear controls |
| Select | Searchable option picker with colors |
| Multi-select, Tags | Option picker for several values |
| URL | Text field; opens HTTP or HTTPS links |
| Formula | Read-only result; edit the formula definition |
| File metadata | Read-only, except the file name can rename the file |

Select and URL are per-view display choices for stored text. Property type changes otherwise use the vault-wide property type assignments.

## Navigate and copy

| Keys on macOS | Action |
| --- | --- |
| <kbd>Arrow keys</kbd> | Move the focused cell |
| <kbd>Cmd+Arrow</kbd> | Jump to a row or column boundary |
| <kbd>Shift+Arrow</kbd> | Extend a range |
| <kbd>Tab</kbd>, <kbd>Shift+Tab</kbd> | Move right or left |
| <kbd>Escape</kbd> | Cancel an edit, then clear selection |
| <kbd>Delete</kbd>, <kbd>Backspace</kbd> | Clear the focused cell or range |
| <kbd>Cmd+C</kbd>, <kbd>Cmd+V</kbd> | Copy or paste tab-separated cells |
| <kbd>Shift+Space</kbd>, <kbd>Shift+Enter</kbd>, <kbd>Cmd+Enter</kbd> | Open the row in side peek |

## Edit several notes

Select rows with their checkboxes. The bottom bar edits one property on the selected notes or deletes those notes. Deleting several notes asks for confirmation first. Check the selected row count before applying a bulk change.

Click a page name to open it in side peek. <kbd>Cmd</kbd>-click opens a separate tab.

## Related

- [[editing/properties|Properties]]
- [[databases/views-and-layouts|Views and layouts]]
- [[reference/file-recovery|File recovery]]
