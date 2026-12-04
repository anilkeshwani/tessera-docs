---
title: "Embed notes"
description: "Include a note, heading or block and edit its source through the embed."
order: 11
---

Prefix an internal link with `!` to show the target inside a note. Note embeds read their content from the source note.

1. Add a Recipe heading to `Recipes/House blend.md`.
2. In `Meetings/Tasting review.md`, enter `![[House blend#Recipe]]`.
3. In Live Preview, click the embedded content or choose its Edit button.
4. Edit the text and choose Done, press <kbd>Escape</kbd> or click outside the embed.

## Choose the range

| Embed | Content |
| --- | --- |
| `![[House blend]]` | Whole note |
| `![[House blend#Recipe]]` | Heading section |
| `![[House blend#^dose]]` | Block marked with `^dose` |

Add a block identifier to its source, for example `Use 16 grams. ^dose`. The identifier gives the embed a stable target within that note.

## Edit the source in place

Edit embed at cursor opens a nearby embed for editing. Open embedded note opens its source. In-place changes save to the source note and have their own undo history, separate from the containing note.

The section's heading line and a block's identifier stay read-only inside their embeds. Self-embeds and deeply nested embeds are read-only. The Editor setting Edit embedded notes in place is on by default.

A rendered embed whose source is closed may not refresh after a disk change. Reopen the containing note to refresh it. Images, PDFs and other file embeds remain read-only.

## Related

- [[0.1/editing/links|Links]]
- [[0.1/editing/attachments|Attachments]]
- [[0.1/databases/database-format|Database format]]
