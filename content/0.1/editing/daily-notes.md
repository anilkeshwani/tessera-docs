---
title: "Daily and unique notes"
description: "Create daily notes with a calendar or timestamp-named notes."
order: 14
---

Daily notes creates or opens the note for a date. A calendar in the right sidebar lets you choose another day.

1. Open Settings, Daily notes.
2. Set New file location to `Daily` and Template file to `Templates/Tasting`.
3. Keep Date format as `YYYY-MM-DD`.
4. Run Daily notes: Open today's daily note.

## Move between days

The Calendar pane opens or creates the day you click. Daily notes commands open yesterday or tomorrow and navigate to the previous or next existing daily note. Open daily note on startup is off by default.

Slashes in the date format create nested folders. For example, `YYYY/MM/YYYY-MM-DD` places notes under year and month folders. In a daily-note template, `{{date}}` uses the note's date; `{{time}}` uses the insertion time.

## Create a unique note

Unique note creator makes a note named with a timestamp. Enable it under Settings, Feature toggles and reopen the vault. Run Unique note creator: Create new unique note.

The default Timestamp format is `YYYYMMDDHHmm`. A collision adds `-2`, `-3` and so on. Settings also provides Location and Template file.

Version 0.1.0 has daily notes and timestamp-named notes. Dedicated weekly, monthly and quarterly note workflows are outside this release.

## Related

- [[0.1/editing/templates|Templates]]
- [[0.1/reference/settings|Settings]]
- [[0.1/navigating/outline|Outline]]
