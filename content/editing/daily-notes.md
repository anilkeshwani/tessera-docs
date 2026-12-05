---
title: "Daily and unique notes"
description: "Open or create a note for any day from commands or the calendar and create timestamp-named unique notes."
order: 17
---

A daily note is the note for one date. Commands open today's note, yesterday's and tomorrow's and the Calendar pane in the right sidebar opens any day. Weekly, monthly, quarterly and yearly notes work the same way ([[editing/periodic-notes|Periodic notes]]).

## Set up daily notes

1. Open Settings, Periodic notes. The settings tab sits under the feature settings.
2. Under Daily notes, check that Use daily notes is on.
3. Set Folder to `Daily` and Template to `Templates/Tasting`.
4. Keep File name format as `YYYY-MM-DD`.
5. Run Daily notes: Open today's daily note.

Tessera creates `Daily/2026-12-04.md` from the template if it does not exist, then opens it. Slashes in the format create nested folders. For example, `YYYY/MM/YYYY-MM-DD` places notes under year and month folders. In a template, `{{date}}` is the note's date and `{{time}}` is the time of creation.

| Command | Effect |
| --- | --- |
| Daily notes: Open today's daily note | Opens or creates today's note |
| Daily notes: Open yesterday's daily note | Opens or creates yesterday's note |
| Daily notes: Open tomorrow's daily note | Opens or creates tomorrow's note |
| Daily notes: Open previous daily note | Opens the nearest existing note before the active one or before today |
| Daily notes: Open next daily note | Opens the nearest existing note after the active one or after today |

Open daily note on startup is off by default. With Use daily notes off, the commands and Open daily note on startup create nothing and show a notice that says where to turn the setting on.

## Open a day from the calendar

Click a day in the Calendar pane to open its daily note. The pane creates a missing note and shows an Undo button below the grid for ten seconds. See [[editing/periodic-notes|Periodic notes]] for the pane.

## Create a unique note

Unique note creator makes a note named with a timestamp. Enable it under Settings, Feature toggles and reopen the vault. Run Unique note creator: Create new unique note.

The default Timestamp format is `YYYYMMDDHHmm`. A collision adds `-2`, `-3` and so on. Settings also provides Location and Template file. A unique note without a template of its own uses the default template rules ([[editing/default-templates|Default templates]]).

## Related

- [[editing/periodic-notes|Periodic notes]]
- [[editing/templates|Templates]]
- [[reference/settings|Settings]]
