---
title: "Calendar layout"
description: "Show notes on a month grid, a week or day timeline or an agenda, and reschedule them by dragging."
order: 9
---

The Calendar layout places each note on the days given by a date property. Switch between a month grid, week and day timelines and an agenda, and drag an entry to change its date. The date lives in the note's frontmatter, so a drag rewrites that note.

For Northlight, a `Roasting schedule.base` database can place each batch note on its `roast date`.

1. Open `Roasting schedule.base`.
2. Click the plus after the view tabs and choose Calendar. To change an existing view instead, open the active tab's menu and choose Calendar as its layout.
3. Click the Calendar options button at the right of the calendar header and pick a date property.
4. Click Month, Week, Day or Agenda to change the mode.

## Choose which property places an entry

Open Calendar options to set these.

| Option | Effect |
| --- | --- |
| Date property | The property that gives an entry its day, or its start. Date and Date and time properties, file creation and modification times and formulas that return a date are available. |
| End date | An optional property that makes the entry a span from the date to the end |
| Color by | The property that colors entries. The default is the note's folder, so entries take their folder's color. Calendar color gives every entry the same color. |
| Week starts on | App setting, Monday, Sunday, Saturday or System locale. "App setting" follows the sidebar calendar settings. |
| Show weekends | Clear it to hide Saturday and Sunday |
| Show week numbers | Adds week numbers |
| Entry properties | The properties shown on each entry beside its title |

Without a chosen date property, the calendar uses the first Date or Date and time note property it finds. When no property exists, a view with nothing to show offers "Choose a date property", and Calendar options offers "New date property", which asks for a name and adds the property.

A note with no value in the date property is listed under "No date", a collapsed tray below the calendar. Click "No date" to open it. Dropping one of its entries on a day gives it that date.

The calculations you set for the view show in a footer and cover the entries in the visible period.

## Read the calendar

Month shows one cell per day. An entry that spans several days is a bar across those days, and it continues on the next row when the span crosses a week. When a day has more entries than fit, "+N more" opens a list of that day's entries.

Week and Day show a time grid. Entries with only a date sit above the grid, and timed entries sit at their time, side by side in columns when they overlap. A line marks the current time. The grid opens at 8 a.m.

Agenda lists the month's entries by day.

Use the arrows beside the header to move one period and Today to return to the current day. Click the period title to choose a month and year. The view remembers its mode and period. Quick filter in the toolbar narrows entries by title and by up to two properties without changing the saved view.

| Key | Action |
| --- | --- |
| <kbd>Arrow keys</kbd> | Move the focused day by one day or one week |
| <kbd>Page Up</kbd>, <kbd>Page Down</kbd> | Go to the previous or next period |
| <kbd>T</kbd> | Go to today |
| <kbd>M</kbd>, <kbd>W</kbd>, <kbd>D</kbd>, <kbd>A</kbd> | Switch to Month, Week, Day or Agenda |
| <kbd>Enter</kbd> | Open the focused entry, or the first entry on the focused day |
| <kbd>N</kbd> | Create a note on the focused day |

These keys work while the calendar grid has focus. Entries open the same way as in every layout: a click opens the side peek, and <kbd>Cmd</kbd>-click opens a new tab ([[databases/views-and-layouts|Views and layouts]]).

## Create an entry

Double-click a day in the month grid, or a day in the week, day or agenda view, to create a note with that date. On the Week and Day time grids, double-click an empty spot to set the time too, snapped to 15 minutes. <kbd>N</kbd> creates a note on the focused day. The note uses the database's template and the view's filter values ([[databases/create-a-database|Create a database]]).

If the date property is a file time or a formula, a notice says it is read-only and asks you to choose a note property.

## Reschedule by dragging

Drag an entry onto another day to move it. In a multi-day span, both ends shift by the same amount. On the Week and Day time grids, a vertical drag changes the time and snaps to 15 minutes. A ghost label shows the target date and time while you drag.

To resize a span, drag either edge of its bar. On the Week and Day time grids, drag the bottom edge of a timed entry. Resizing a date-only value keeps it date-only, and a timestamp keeps its format.

Some drops change nothing: one that would put the end before the start, and one at a time that does not exist because of a clock change. Dropping a timed entry at a time that does not exist because of a clock change shows "This time does not exist on that day in your time zone." Dropping a span so that its end falls before its start shows "The end date must follow the start date." A drag that cannot start shows a notice when you press on the entry: "Only Markdown notes can be rescheduled." (also shown in a read-only database), "Calendar edits require a single date per property.", "The end date is read-only." or "<property> is read-only." for a file time or formula. Dragging needs a Markdown note, a writable database and a note property that holds a single date. File times, formulas and lists of dates are read-only.

## Undo a drag

<kbd>Cmd+Z</kbd> undoes a drag as one step, restoring both ends of a span, and <kbd>Cmd+Shift+Z</kbd> redoes it. [[databases/editing-cells|Edit database cells]] describes the undo history.

## Related

- [[databases/views-and-layouts|Views and layouts]]
- [[databases/editing-cells|Edit database cells]]
- [[databases/database-format|Database format]]
- [[databases/filters-sorts-and-groups|Filters and sorting]]
