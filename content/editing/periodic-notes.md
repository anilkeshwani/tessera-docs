---
title: "Periodic notes"
description: "Keep one note per day, week, month, quarter and year and open them from commands or the Calendar pane."
order: 18
---

Periodic notes are notes tied to a calendar period: a day, a week, a month, a quarter or a year. Each period has its own folder, file name format and template. The Calendar pane in the right sidebar opens and creates them and commands do the same from the keyboard. Daily notes are the day case ([[editing/daily-notes|Daily and unique notes]]).

## Turn on a period

1. Open Settings, Periodic notes.
2. Under Weekly notes, check that Use weekly notes is on.
3. Set Folder to `Journal/Weekly`.
4. Keep File name format as `gggg-[W]ww`. The line below the field shows the path for the current week, for example `Journal/Weekly/2026-W49.md`.
5. Set Template to `Templates/Weekly review`.
6. Run Weekly notes: Open this week's note.

Every period has a switch, Folder, File name format and Template. The line under a switch counts the notes that match the current settings.

| Period | Default format | Example name |
| --- | --- | --- |
| Daily | `YYYY-MM-DD` | `2026-12-04` |
| Weekly | `gggg-[W]ww` | `2026-W49` |
| Monthly | `YYYY-MM` | `2026-12` |
| Quarterly | `YYYY-[Q]Q` | `2026-Q4` |
| Yearly | `YYYY` | `2026` |

Changing a folder or a format never renames or moves existing notes. It changes only where Tessera looks for notes and where it creates new ones. After a change, move old notes yourself so the calendar keeps finding them. The count under the switch drops when a format change leaves notes behind.

## Write a file name format

Formats use these tokens. Text in `[brackets]` stays as written and `/` makes folders.

| Token | Meaning |
| --- | --- |
| `YYYY`, `YY` | Calendar year |
| `Q` | Quarter |
| `M`, `MM`, `MMM`, `MMMM` | Month number or name |
| `D`, `DD`, `Do` | Day of the month |
| `d`, `dd`, `ddd`, `dddd` | Day of the week |
| `W`, `WW`, `GGGG` | ISO 8601 week number and week-year (weeks start on Monday) |
| `w`, `ww`, `wo`, `gggg` | Week number and week-year counted from the Week starts on setting |

Month and day names in file names are English, so a change of system language never hides notes.

`YYYY` is the calendar year and it differs from the week-year around January 1. The day 2027-01-01 falls in ISO week 53 of 2026. Pair a week number with `gggg` or `GGGG`, as in `gggg-[W]ww`.

Tessera checks the format on each keystroke and saves it only when every period maps to a unique name that reads back as the same period and holds no character a file name cannot contain. Otherwise the line under the field starts with Not saved and gives the reason, for example Use gggg for the year with ww. Daily formats saved earlier that contain time tokens such as `HH` keep working.

## Choose the first day of the week

Settings, Periodic notes, Week starts on offers Monday (ISO 8601), Sunday, Saturday and Follow locale. The choice sets the first column of the calendar, its week numbers, the `w` tokens and weekly note names.

- Monday weeks follow ISO 8601: week 1 is the week with the first Thursday of the year.
- Sunday and Saturday weeks count the week that holds January 1 as week 1.
- Follow locale takes the first day from the language of the app or of the system when the app sets none. Monday weeks are numbered as ISO weeks and other first days count from January 1.

Show week numbers adds a column of week numbers to the calendar. Ask before creating a note makes a click on an empty day ask first.

## Open notes with commands

| Command | Effect |
| --- | --- |
| Weekly notes: Open this week's note | Opens or creates the note of the current week |
| Weekly notes: Open previous weekly note | Opens the nearest existing earlier weekly note |
| Weekly notes: Open next weekly note | Opens the nearest existing later weekly note |

Monthly, Quarterly and Yearly notes have the same three commands, for example Monthly notes: Open this month's note. The command ids start with `daily-notes:`, for example `daily-notes:open-this-week`. A command for a period that is switched off shows a notice that says where to turn it on.

## Fill new notes from a template

A new periodic note gets the text of its template with these variables filled in.

| Variable | Result |
| --- | --- |
| `{{title}}` | The note's name |
| `{{date}}` and `{{date:FORMAT}}` | The first day of the period, in the Templates date format or in the given format |
| `{{start:FORMAT}}` and `{{end:FORMAT}}` | The first and last day of the period |
| `{{monday:FORMAT}}` to `{{sunday:FORMAT}}` | A day of the period's week |
| `{{previous}}` and `{{next}}` | The vault paths, without `.md`, of the neighboring period notes |
| `{{time}}` and `{{time:FORMAT}}` | The time of creation |

Use `{{previous}}` and `{{next}}` for links between periods, as in `[[{{previous}}]]`. The full path keeps the link unambiguous when another note has the same name. A weekly template can link its days with `[[{{monday:YYYY-MM-DD}}]]`.

## Use the Calendar pane

The Calendar pane in the right sidebar shows a month with week numbers. Today has a filled marker, the day of the note open in the editor has a ring and days outside the month are muted. A dot marks a day with a daily note and grows at 100 and 500 words. Week numbers, the month title and the year and quarter chips carry a dot when their note exists.

- Click a day to open its daily note. Clicking a muted day also moves the grid to that month.
- A missing note is created at once and an Undo button appears under the grid for ten seconds. Undo deletes the note only while it is unchanged. With Ask before creating a note on, Tessera asks first.
- Click a week number to open the weekly note. Click the month title, the year chip or the quarter chip to open those notes.
- <kbd>Cmd+click</kbd> opens a note in a new tab.
- The arrows beside the title change the month, the chevron after the title opens a month and year picker and Today returns to the current month.
- Below the grid, the selected day shows its daily note with a word count, its open tasks and up to eight notes created or last edited that day. Show all lists up to 60.

The grid is one tab stop. Arrow keys move by day and week and <kbd>Left</kbd> and <kbd>Right</kbd> also pass through the week numbers. <kbd>Page Up</kbd> and <kbd>Page Down</kbd> change the month and with <kbd>Shift</kbd> the year. <kbd>Home</kbd> and <kbd>End</kbd> go to the ends of the week and <kbd>Enter</kbd> opens the note.

## Know the limits

- The calendar takes a note's creation day from the file system. Where files have no creation time, as in the web build, a note shows only on its last edit day.
- Tessera knows only the last edit day of a note. Earlier edits leave no trace.

## Related

- [[editing/daily-notes|Daily and unique notes]]
- [[editing/templates|Templates]]
- [[editing/default-templates|Default templates]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/PERIODIC_NOTES.md)
