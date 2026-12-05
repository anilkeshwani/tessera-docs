---
title: "Collapse and format properties"
description: "Collapse the properties block to a summary line, choose how dates display and edit dates with the date picker."
order: 11
---

The properties block above a note can show in full, as a one-line summary or not at all. Date properties display in a format you choose and a date picker edits them. None of these choices rewrites the note.

## Choose how the block shows

Settings, Editor, Properties in documents controls the block in Reading view and Live preview.

| Choice | Result |
| --- | --- |
| Visible (expanded) | Shows the block open |
| Collapsed by default | Shows one line with the property count, the tags and up to three short values |
| Hidden | Hides the block |
| Source | Shows the YAML as text |

The collapsed line shows whole values that fit the available width and a `+N` label for the values that do not.

## Expand and collapse one note

1. Open `Suppliers/Harbor coffee.md` with Collapsed by default on.
2. Click the Toggle properties button on the block to expand it or run Toggle properties from the command palette.
3. Click the button again to collapse it.

The default key for Toggle properties is <kbd>Cmd+K</kbd> then <kbd>I</kbd>. In Live preview, <kbd>Up</kbd> from the first line of the body enters the properties and expands them. <kbd>Escape</kbd> returns focus to the document.

Each note remembers its choice. Tessera stores it in `.tessera/settings.json` under the `properties-document-state` entry, which keeps the 300 most recently toggled notes and writes nothing to the note. An explicit choice for a note wins over the setting until its entry drops out of that list.

## Choose a date format

Settings, Editor contains three date settings.

| Setting | Effect |
| --- | --- |
| Date format | Pattern for date properties |
| Date and time format | Pattern for date and time properties |
| Show relative dates | Shows today, yesterday, tomorrow and day counts within seven calendar days; hover to see the full date |

The presets are System default, 2026-12-04, 4 Dec 2026, Dec 4, 2026, 04/12/2026 and 12/04/2026. The date and time presets add hours and minutes. Month names in explicit presets are English whatever the system language is.

Choose Custom to type your own pattern. A date pattern needs `YYYY`, a month token (`M`, `MM`, `MMM` or `MMMM`) and a day token (`D` or `DD`). A date and time pattern also needs hours and minutes, for example `HH:mm` for 24-hour time or `h:mm A` for 12-hour time. Put literal text in brackets, as in `D MMM YYYY [at] HH:mm`. The settings page shows an example for a valid pattern. An invalid pattern leaves the saved format unchanged.

The formats apply to document properties, the collapsed line, the File properties pane and the table, board, gallery and list views of databases.

## Edit a date

1. Click a date value or focus it and press <kbd>Enter</kbd>. A calendar opens.
2. Type a date in the text field in the configured pattern or in ISO form or choose a day in the calendar.
3. Choose Today to pick the current date, Clear to empty the property or Apply to save a typed date or time.

In the calendar, <kbd>Down</kbd> from the text field enters the grid. Arrow keys move by day or week, <kbd>Home</kbd> and <kbd>End</kbd> move within the week, <kbd>Page Up</kbd> and <kbd>Page Down</kbd> move by month and <kbd>Shift+Page Up</kbd> and <kbd>Shift+Page Down</kbd> move by year. <kbd>Enter</kbd> selects the day. <kbd>Escape</kbd> closes the picker and returns focus to the field.

An invalid date stays in the picker with an error message. Date and time properties add a time field. Tessera saves an edited date as `YYYY-MM-DD` and an edited date and time as `YYYY-MM-DDTHH:mm`, whatever the display format is.

## Read long values

A long value fades at the edge of its field. Hover over the row or focus the field to see the full value in a tooltip. Click the field to edit it.

## Related

- [[editing/properties|Properties]]
- [[databases/editing-cells|Editing cells]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/PROPERTIES_DISPLAY.md)
