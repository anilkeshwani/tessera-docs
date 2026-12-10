---
title: "Tasks pane"
description: "List every task in the vault by day, filter and group them, tick them off, change their dates and open their notes."
order: 21
---

The Tasks pane lists every checkbox task in the vault in the right sidebar. Use it to see what is due today, move work to another day and complete several tasks at once without opening each note. Dates, priorities and repeat rules come from the fields on each task line; [[editing/tasks|Task dates, repeats and reminders]] describes them.

1. Run Tasks: open pane, or select the Tasks tab (a checklist icon) in the right sidebar.
2. Select a view tab such as Today.
3. Click a task to open its note at that line.

The pane belongs to the Tasks feature, which is on by default.

## Choose a view

Five tabs sit above the list. Each shows a count of its tasks, except All.

| Tab | Shows |
| --- | --- |
| Today | Open tasks due or scheduled today or earlier, once their start date has come |
| Upcoming | Open tasks due or scheduled after today |
| Overdue | Open tasks due or scheduled before today |
| No date | Open tasks with no due or scheduled date, once their start date has come |
| All | Every task; done and cancelled tasks show only with Show done tasks in All |

A task with both dates uses its due date. Tessera remembers the last tab, grouping, sort order and the Show done choice between sessions. Upcoming lists each of the next six days under its own heading, even a day with no tasks, so you can drag a task onto it.

## Read a row

A row shows a checkbox tinted by priority, the task text and the date on the right: the due date, or the scheduled date when there is no due date. A late date is marked, and Today, Tomorrow and Yesterday appear by name. A second line shows the note name (unless the list is grouped by note), the repeat rule, the reminder time, the subtask count such as 1/2 and a Blocked mark. A task is blocked while another open task carries the id it waits for. A subtask sits indented under its parent when both are in the same list.

## Filter, group and sort

The Filter tasks box matches task text, note path and tags. The View options button opens a menu:

| Item | Choices |
| --- | --- |
| Group by | Date, Note, Folder, Tag, Priority, Status or None |
| Sort by | Date, then priority (the default), Priority, Note, Text or Created |
| Show done tasks in All | Includes done and cancelled tasks in the All tab |
| Add done date when checked | The same switch as Settings, Tasks, Add the done date |
| Task settings | Opens Settings, Tasks |

Each tab keeps its own grouping. Today, Upcoming and All group by date, and Overdue and No date start grouped by note. Grouped by date, the headings are Overdue, the next seven days by name, Later and No date. A task with several tags appears under each of them. Click a heading to fold its group.

## Tick, reschedule and edit a task

Click the checkbox to complete a task or reopen a done one. Completing a task writes its done date and, for a repeating task, the next occurrence, exactly as it does in the editor. Right-click the checkbox for the status menu. Click the date on the right, or its calendar icon when the task has none, to open the date picker. Click the text to open the note at the task.

Right-click a row for a menu with Open note, Due today, Due tomorrow, Due next week, Pick a date, Remove date, Status and Priority. Remove date is unavailable for a task with no due date. A task with only a scheduled date moves its scheduled date when you reschedule it, and a reminder that has its own date moves by the same number of days.

Drag a row onto a day heading, the Today tab or the No date tab to reschedule it. Dragging a selected row moves every selected task.

The pane saves each change to the note at once and updates the list before the write ends. A note that is open in an editor changes through the editor, so unsaved typing stays and one undo reverts the edit. If a task's line changed in the meantime, Tessera skips it and shows a notice to try again.

## Use the keyboard

Focus the list, then use these keys.

| Key | Action |
| --- | --- |
| <kbd>Up</kbd> and <kbd>Down</kbd>, or <kbd>k</kbd> and <kbd>j</kbd> | Move; add <kbd>Shift</kbd> to extend the selection |
| <kbd>Enter</kbd> | Open the note at the task |
| <kbd>Space</kbd> or <kbd>x</kbd> | Complete or reopen |
| <kbd>t</kbd>, <kbd>m</kbd>, <kbd>w</kbd> | Due today, tomorrow or next week |
| <kbd>d</kbd> | Open the date picker |
| <kbd>s</kbd> | Open the status menu |
| <kbd>1</kbd> to <kbd>4</kbd> | Priority high, medium, low or none |
| <kbd>Backspace</kbd> or <kbd>Delete</kbd> | Clear the date |
| <kbd>Cmd+A</kbd> | Select every task in the list |
| <kbd>Escape</kbd> | Clear the selection |

## Act on several tasks

Cmd-click or Shift-click rows to select them. A bar at the bottom shows how many are selected, with Done, Today, Tomorrow and Date buttons and a button that clears the selection. The keys above and the right-click menu apply to every selected task.

Done completes the open tasks in the selection and leaves done ones alone. Tessera writes each note once with all its changes.

## Related

- [[editing/tasks|Task dates, repeats and reminders]]
- [[editing/tasks-and-lists|Tasks and lists]]
- [[navigating/splits-and-panes|Splits and panes]]
- [[navigating/pane-icons|Pane icons]]
