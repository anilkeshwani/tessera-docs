---
title: "Task dates, repeats and reminders"
description: "Add due dates, priorities, repeat rules and reminders to checkbox tasks, list tasks with a query block and get notified while Tessera is open."
order: 27
---

Every Markdown checkbox in the vault is a task. Dates, a priority, a repeat rule and a reminder are written as fields on the task's own line, so the note stays plain text that other Markdown tools also read. The Tasks pane ([[navigating/tasks-pane|Tasks pane]]), `tasks` code blocks, the chips in Live preview and the reminders all read the same tasks. The Tasks feature is on by default and has its own switch under Settings, Feature toggles.

```markdown
- [ ] Order green coffee for the winter blend 📅 2026-12-18 ⏫
- [ ] Clean the grinders 🔁 every week on Monday 📅 2026-12-21
- [ ] Call the courier ⏰ 09:00 📅 2026-12-17
```

## Task fields

A field is an emoji followed by a value, or an inline field in square brackets or parentheses. Tessera reads all of these on any line, so `[due:: 2026-12-24]` and `(due:: 2026-12-24)` both count. It writes the square-bracket form.

| Field | Emoji form | Inline form |
| --- | --- | --- |
| Due | `📅 2026-12-24` (also `📆` and `🗓`) | `[due:: 2026-12-24]` |
| Scheduled | `⏳ 2026-12-24` (also `⌛`) | `[scheduled:: 2026-12-24]` |
| Starts | `🛫 2026-12-24` | `[start:: 2026-12-24]` |
| Created | `➕ 2026-12-24` | `[created:: 2026-12-24]` |
| Done | `✅ 2026-12-24` | `[completion:: 2026-12-24]` |
| Cancelled | `❌ 2026-12-24` | `[cancelled:: 2026-12-24]` |
| Priority | `🔺` highest, `⏫` high, `🔼` medium, `🔽` low, `⏬` lowest | `[priority:: high]` |
| Repeats | `🔁 every week on Monday` | `[repeat:: every week on Monday]` |
| Task id | `🆔 kiosk-spot` | `[id:: kiosk-spot]` |
| Waits for | `⛔ kiosk-spot` | `[dependsOn:: kiosk-spot]` |
| Reminder | `⏰ 09:00` or `⏰ 2026-12-24 09:00` | `[reminder:: 09:00]` |

A reminder with only a time fires at that time on the task's due date, or on its scheduled date when the task has no due date. A reminder with only a date fires at the default time (see Settings below). Tessera also reads the `(@2026-12-24 09:00)` form that some reminder plugins write, but it never writes that form. When you edit such a reminder in the date picker, it becomes a reminder field.

A task that carries an id is blocked while another open task names that id after Waits for. The Tasks pane marks it Blocked, and the query filters `is blocked` and `is not blocked` find it.

### Which form a line uses

Settings, Tasks, Field style chooses the form Tessera writes when it adds a field: Emoji or Inline fields. A line that already has fields in one form keeps that form when Tessera adds another field, whatever the setting says, so an edit never mixes the two forms on one line. When Tessera adds a field it changes only that field and leaves the rest of the line as you wrote it.

### What Tessera ignores

Field-like text inside inline code, wikilinks, Markdown links and images, bare URLs, HTML comments, inline math and tags is not a field, so `[[📅 2026-01-10 standup]]` stays a link. A block id such as `^abc123` stays at the end of the line. Fields inside fenced code blocks do not make a task. Tessera reads only the first 4,000 characters of a line.

## Enter dates

On a task line, type `@` and then a phrase. A list under the cursor offers the date as a due, scheduled or start date. A phrase with a time also offers a reminder. Half-typed words complete, so `@tom` offers tomorrow.

| Key | Action |
| --- | --- |
| <kbd>Up</kbd> and <kbd>Down</kbd> | Move through the list |
| <kbd>Enter</kbd> or <kbd>Tab</kbd> | Write the selected field |
| <kbd>Escape</kbd> | Close the list |

The `@` must follow a space or start the text, and the list opens only while you type. Settings, Tasks, Date suggestions holds the trigger characters (up to three). Leave it empty to turn the suggestions off.

The suggestions and the date picker understand these phrases:

- Days: `today`, `tomorrow`, `tmr`, `friday`, `this friday` (today counts) and `next friday` (in next calendar week).
- Spans: `in 3 days`, `in 2 weeks`, `in 1 month`, `3d`, `2w`, `next week`, `next month`, `next year`, `weekend` and `end of month`.
- Dates: `dec 24`, `24 dec`, `dec 24 2027` and `2026-12-24`. A date without a year is the next one to come, and `feb 29` waits for a leap year.
- Times: `at 9`, `9am`, `14:30`, `noon`, `morning` (9:00), `evening` (18:00) and `tonight` (20:00).
- Repeats: anything that starts with `every`, `daily`, `weekly`, `monthly` or `yearly`.
- Priorities: `high`, `low` and `urgent`, typed as at least two letters.

### Date picker

The date picker has a phrase field, quick buttons (Today, Tomorrow, Weekend, Next week), a month grid, a Remind time, a Repeat menu and a Clear button. Type a phrase and press <kbd>Enter</kbd>, or click a button or a day. The Repeat menu offers Never, Daily, Weekdays, Weekly, Every 2 weeks, Monthly and Yearly. It shows a custom rule as written. The picker writes only what you changed.

Run Tasks: set due date on current line to open the picker for the task under the cursor. Choosing Pick a date in the `@` list opens it as well.

### Chips in Live preview

In Live preview and Visual mode each field of a task shows as a small chip until the cursor enters the line, which shows the source as usual. A chip shows a date as Today, Tomorrow or a short date. An overdue due date and today's due date have their own color. A repeat rule shows as a short label such as Weekly, and a rule Tessera cannot read is marked as invalid. A chip is a single unit, so the arrow keys step over it. Clicking a date, repeat or reminder chip opens the date picker. Clicking a priority chip opens a priority menu. Settings, Tasks, Show chips in live preview turns chips off. Reading view shows fields as plain text.

### Commands

Most of these commands act on the task under the cursor. Tessera sets no default keys for them; assign your own in Settings, Keyboard shortcuts.

| Command | Effect |
| --- | --- |
| Tasks: set due date on current line | Opens the date picker for the due date |
| Tasks: set scheduled date on current line | Opens the date picker for the scheduled date |
| Tasks: set status of current task | Opens the status menu |
| Tasks: cycle priority of current task | Steps through none, low, medium, high and highest |
| Tasks: toggle done | Completes or reopens the task |
| Tasks: insert task list block | Inserts a starter `tasks` block |
| Tasks: open pane | Opens the Tasks pane |
| Tasks: show missed reminders | Opens the list of missed reminders |

## Complete a task

Completing a task that has at least one field writes the done date on its line. Settings, Tasks, Add the done date controls this, and it also writes a cancelled date when you cancel a task. A plain checklist item with no field stays undated unless Date plain checklist items too is on. Reopening a task removes its done and cancelled dates.

The done date is written wherever you complete the task: the Tasks pane, a `tasks` block, a notification, a checkbox in Live preview or Reading view and a rendered callout.

## Repeating tasks

A repeat rule makes a task come back. Completing a repeating task stamps the done date on its line and writes the next occurrence as a new line (Settings, Tasks, Next task goes: Above the completed task, the default, or Below the completed task). The new line is open and has its due, scheduled and start dates moved by the same number of days. A reminder that carries its own date moves with them. It has a fresh created date if the old line had one, and it does not copy a block id. In the editor, one undo removes both changes.

```markdown
- [ ] Clean the grinders 🔁 every week on Monday 📅 2026-12-21
```

Completing that line on 2026-12-21 produces:

```markdown
- [ ] Clean the grinders 🔁 every week on Monday 📅 2026-12-28
- [x] Clean the grinders 🔁 every week on Monday 📅 2026-12-21 ✅ 2026-12-21
```

### Rules

| Rule | Meaning |
| --- | --- |
| `every day`, `every 3 days`, `daily` | A fixed step in days |
| `every week`, `every 2 weeks on Monday, Thursday` | Weeks, optionally on given weekdays |
| `every weekday`, `every weekend` | Monday to Friday, or Saturday and Sunday |
| `every month`, `every month on the 15th`, `every month on the last day` | Months, clamped to short months |
| `every month on the 2nd Tuesday`, `every month on the last Friday` | The nth weekday of the month (1st to 5th, or last) |
| `every year`, `every December 24`, `every year in March` | Years |
| `... when done` | Counts from the completion date instead of the old date |
| `... until 2027-06-30` | Gives no occurrence after that date |

`weekly`, `monthly` and `yearly` work as one-word forms. An interval above 1,000 and any rule Tessera cannot read produce no next line. The completion still happens and a notice names the rule.

A fixed rule counts from the due date, else the scheduled date, else the start date. A task with none of these gets a due date counted from today. A month or year step that has to shorten, such as January 31 plus one month, lands on the last day of the shorter month, and the next line's rule names the original day so a later month returns to it (`every month on the 31st`).

### Late tasks

A fixed rule follows its schedule, so a weekly task completed three weeks late gets the next date in that schedule, which can still be in the past. Settings, Tasks, Skip past dates gives the next task the first date after today instead. A rule that ends in `when done` always counts from today.

## Statuses

The character between the brackets is the status. Tessera names these and treats any other single character as an open task with a custom status.

| Character | Name | Counts as |
| --- | --- | --- |
| space | To do | Open |
| `/` | In progress | Open |
| `x` | Done | Closed |
| `-` | Cancelled | Closed |
| `>` | Deferred | Open |
| `!` | Important | Open |
| `?` | Question | Open |

Closed tasks leave the open views of the Tasks pane and never block other tasks. A capital `X` counts as done. Live preview, Visual mode and Reading view draw every status as a checkbox. The statuses `-`, `!`, `?` and `/` have their own checkbox colors, and a theme can style each status through the checkbox's `data-task` attribute.

Right-click a checkbox in Live preview or in the Tasks pane, or run Tasks: set status of current task, to open the status menu. The menu draws real checkboxes, so a theme's status icons show in it.

Clicking a checkbox in Live preview or Visual mode turns an open task (a space) into done and gives any other status back as open. In the Tasks pane, in a `tasks` block and with Tasks: toggle done, every open status (including `/`, `>`, `!` and `?`) completes to `x`, and a done or cancelled task reopens.

## The `tasks` block

A fenced code block with the language `tasks` lists matching tasks in place, in Reading view and Live preview. Run Tasks: insert task list block for a starter. Each line is one instruction. Every filter line must match, and `OR` between clauses on one line matches either. A line Tessera does not understand is listed under the block's title as not understood and is left out of the query.

````markdown
```tasks
not done
due before in 8 days
path includes Roastery
group by due
sort by priority
limit 20
```
````

A block hides done and cancelled tasks unless one of its filters mentions done, cancelled or status. Rows work as they do in the Tasks pane: tick a task, click the date to open the picker, right-click for the status menu or click the row to open the note.

### Filters

| Kind | Filters |
| --- | --- |
| Status | `not done`, `done`, `cancelled`, `in progress`, `overdue`, `status is Deferred`, `status is not Done` |
| Shape | `is recurring`, `is not recurring`, `is blocked`, `is not blocked`, `is subtask`, `has reminder`, `no reminder`, `no date` |
| Fields | `has due date` or `no due date`, and the same for scheduled, start, created and done |
| Dates | `due before tomorrow`, `scheduled on 2026-12-24`, `starts on or after this week`, `done in next 7 days`, `due in this month` |
| Text | `path includes`, `file is`, `folder starts with`, `text does not include`, `description includes`; `includes`, `does not include`, `is`, `is not` and `starts with` work with path, file, folder, text and description |
| Tags | `tags include #roasting`, `tags do not include #roasting` or a bare `#roasting` |
| Priority | `priority is high`, `priority is above low`, `priority is below medium`, `priority is not none` |
| Scope | `in this note`, `in this folder` |

A date filter takes `before`, `after`, `on`, `on or before`, `on or after` or `in`, followed by any phrase from the date suggestions or by `this week`, `next week`, `this month`, `next month` or `next N days`. `no date` matches a task with no due, scheduled or start date. `in this folder` includes subfolders.

### Layout

| Line | Effect |
| --- | --- |
| `group by due`, `scheduled`, `file`, `folder`, `tag`, `priority`, `status` or `none` | Groups the results |
| `sort by due`, `scheduled`, `start`, `priority`, `file`, `text`, `status`, `created` or `done` | Sorts the results; add `reverse` to flip it |
| `limit 20` | Shows at most that many tasks |

A block without `limit` shows its first 100 matches and a Show more button for the next 100. With a limit, a line under the list says how many more exist. Lines for display options from other task tools (`hide ...`, `short mode` and similar) are accepted and ignored, so a block you bring from elsewhere still renders. Lines starting with `//` are comments.

## Reminders

A reminder fires while Tessera is open. Reminders never fire when the app is closed, because Tessera sends nothing over the network and runs no background service. The setting row says this directly.

- In the desktop app, a reminder is a system notification with the task text as its title and its due day and note name as its body. On macOS it has Done and Snooze 10 min buttons.
- In a browser, a reminder is a browser notification. Click it to open the note.
- If the system cannot show notifications or you blocked them, the reminder appears as a notice inside Tessera.
- Clicking a notification opens the note at the task.

Done on a notification completes the task only while it is still open and its reminder still falls at the notified time. For a task completed meanwhile, or a repeating task already moved to its next date, Done just clears the reminder. Notification buttons appear only in the macOS desktop app.

Tessera asks for notification permission the first time you set a reminder, from the date picker, the `@` list or the Remind about every due task setting, and never at startup.

### Missed reminders

Tessera checks reminders at least every 30 seconds and again when the window regains focus or becomes visible. After the computer sleeps or the app has been closed, a reminder that came due within the last 10 minutes still fires. An older one goes to a missed list instead. When a single check finds more than five reminders to show, it shows five and sends the rest to the missed list under one summary notification.

A small entry with a bell and a count, such as "2 missed", appears in the status bar while the list has items. Click it, or run Tasks: show missed reminders, to open the list. Each item can be opened, marked done, snoozed for an hour (1 h) or dismissed, and Clear all empties the list. A snooze ends when the task is completed, deleted or loses its reminder. The first time Tessera runs in a vault it only records the time, so opening an existing vault does not file every past reminder.

Tessera stores what it has shown per vault on the device. Two windows on the same vault do not show the same reminder twice.

## Settings

Settings, Tasks holds these rows.

| Row | Default | Effect |
| --- | --- | --- |
| Field style | Emoji | The form Tessera writes: Emoji or Inline fields |
| Add the done date | On | Writes the done or cancelled date when a task with fields closes |
| Date plain checklist items too | Off | Also dates checklist items that have no fields |
| Date suggestions | `@` | Characters that open the date list; empty turns it off |
| Show chips in live preview | On | Draws fields as chips until the cursor enters the line |
| Next task goes | Above the completed task | Places the next occurrence above or below |
| Skip past dates | Off | Gives a late repeating task a date after today |
| Reminders | On | Turns notifications on or off |
| Default time | 09:00 | The time for reminders that name a day without a time |
| Remind about every due task | Off | Also reminds at the default time on each open task's due day |
| Test notification | | Sends a sample reminder (Send button) |

The Reminders row also says whether notifications are available on this device and how they appear.

## Limits

- A database lists one row per note, so tasks are not a database source. Use a `tasks` block for lists of tasks inside notes.
- A task in a table cell toggles through the table editor and gets no done date and no next occurrence.
- A task toggled inside an embedded note changes its status only.
- A reminder on a task in a note that is not indexed yet fires if the index catches up within 10 minutes. After that it is skipped.
- A repeat interval above 1,000 is not accepted.

## Related

- [[navigating/tasks-pane|Tasks pane]]
- [[editing/tasks-and-lists|Tasks and lists]]
- [[navigating/search|Search]]
- [[editing/periodic-notes|Periodic notes]]
