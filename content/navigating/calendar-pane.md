---
title: "Calendar pane"
description: "Open or create daily, weekly, monthly, quarterly and yearly notes from a month grid in the right sidebar."
order: 19
tags: [calendar, periodic-notes]
---

The Calendar pane shows a month grid in the right sidebar. Each day, week, month, quarter and year in it opens the matching periodic note and creates the note when it does not exist yet. The pane belongs to the Periodic notes feature, which is on by default; [[editing/periodic-notes|Periodic notes]] covers folders, file name formats and templates.

1. Open the right sidebar with the Toggle right sidebar command.
2. Select the Calendar tab (calendar icon) in the sidebar's tab strip.
3. Click a day to open its daily note.
4. Click an empty day to create its note. An Undo button under the grid stays for 10 seconds.

## Read the grid

The grid shows six rows of the month. Days outside the month appear muted.

| Marker | Meaning |
| --- | --- |
| Filled marker | Today |
| Ring | The day of the note open in the editor |
| Dot | A day with a daily note; the dot grows at 100 words and again at 500 words |
| Dot beside a week number, month title, year chip or quarter chip | That period's note exists |

A column of week numbers sits beside the grid when Show week numbers is on. Week numbers are off by default. Under the month title, the year and quarter chips (for example Q4) open the yearly and quarterly notes.

## Open and create notes

| Click | Opens |
| --- | --- |
| A day | The daily note. A click on a muted day of the previous or next month also moves the grid to that month. |
| A week number | The weekly note |
| The month title | The monthly note |
| The year chip | The yearly note |
| The quarter chip | The quarterly note |

Hold <kbd>Cmd</kbd> (or <kbd>Ctrl</kbd>) while clicking to open the note in a new tab. A period whose type is switched off in Settings, Periodic notes does not open.

When the note is missing, Tessera creates it from the period's template and shows "Created" with the note's name and an Undo button under the grid for 10 seconds. Undo deletes the note only if it is unchanged, counting edits the editor has not saved yet; otherwise the note stays and a message says so. With Ask before creating a note on, a dialog titled "Create daily note?" (or the matching period) asks first and has a Create button.

## Move between months

The arrows beside the month title change the month. The Choose month and year button opens a picker with Previous year and Next year buttons. Today selects the current day in the grid. Press Today again while that day is selected to open its daily note.

## Use the day panel

Under the grid, the selected day shows:

- its daily note with its word count or a Create daily note button when none exists;
- Open tasks in that note, up to six, with "N more in the note" for the rest; selecting a task opens the note with the task selected;
- Created or edited, the notes created or last edited that day, up to eight, with Show all for up to 60 and Show fewer to collapse the list.

## Use the keyboard

The grid is one tab stop.

| Key | Action |
| --- | --- |
| <kbd>Left</kbd> and <kbd>Right</kbd> | Move by day, passing through the week number cells |
| <kbd>Up</kbd> and <kbd>Down</kbd> | Move by week |
| <kbd>Page Up</kbd> and <kbd>Page Down</kbd> | Change the month; with <kbd>Shift</kbd>, change the year |
| <kbd>Home</kbd> and <kbd>End</kbd> | Go to the start or end of the week |
| <kbd>Enter</kbd> | Open the note for the focused cell |

Cells carry labels for screen readers that give the full date, "today", whether a note exists and whether it is open.

## Settings

Settings, Periodic notes holds these calendar options.

| Setting | Effect |
| --- | --- |
| Week starts on | Monday (ISO 8601), Sunday, Saturday or follow locale; sets the first column and the week numbers |
| Show week numbers | Shows a column of week numbers; click one to open that week's note |
| Ask before creating a note | Asks before a click on an empty day creates its note; when off, the note is created at once with an Undo button |

## Notes on behavior

The pane follows note creates, renames and deletes, settings changes and the change of day at midnight, also after the computer sleeps. In the Mosaic skin with folder colors on, the dots take the color of the daily notes folder. In a narrow sidebar the weekday names shrink to one letter.

In the web build, files have no creation time, so a note appears under Created or edited only on its last edit day. Tessera knows only a note's last edit day; earlier edits leave no trace.

## Related

- [[editing/periodic-notes|Periodic notes]]
- [[editing/daily-notes|Daily notes]]
- [[editing/tasks-and-lists|Tasks and lists]]
- [[navigating/splits-and-panes|Splits and panes]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/PERIODIC_NOTES.md)
