---
title: "Attachments and images"
description: "Choose where pasted and dropped files are saved, name them with a pattern, embed media and let attachments follow their note."
order: 19
---

Tessera saves pasted and dropped files in the vault, then inserts an embed into the note. The attachment remains a separate file.

1. Open `Recipes/House blend.md` in an editing mode.
2. Paste or drop a fictional roast photo into the editor.
3. Open Settings, Files and links, Attachments to choose where later files go.

## Choose where files go

Settings, Files and links, Attachment location controls where pasted images, dropped files and audio recordings are saved.

| Choice | Destination |
| --- | --- |
| Vault root | The root of the vault; the default |
| A fixed folder | The folder named in Attachment folder, relative to the vault root |
| Same folder as the note | The folder of the note or canvas |
| A subfolder beside the note | A folder inside the note's folder, `attachments` by default |
| A per-note folder | A folder pattern relative to the vault root, `attachments/{{notename}}` by default |

`{{notename}}` in Attachment folder stands for the note's file name without its extension. A note `Recipes/House blend.md` with the pattern `attachments/{{notename}}` saves files in `attachments/House blend/`. Dropping a file onto a folder in the file explorer saves it in that folder.

## Name pasted and dropped files

Attachment name pattern names pasted images. The default is `{{notename}} {{date:YYYYMMDD-HHmmss}}`, which gives a name such as `House blend 20261204-143015.png`.

| Variable | Result |
| --- | --- |
| `{{notename}}` | File name of the note, without its extension |
| `{{original}}` | Original file name, without its extension |
| `{{n}}` | A counter that starts at 1 |
| `{{date:FORMAT}}` | The local date and time in the given Day.js format |

The extension stays as it was. Tessera removes characters that file names cannot hold. When a file with the same name exists, even one that differs only in case, Tessera adds a counter.

Dropped files keep their names. Turn on Rename dropped files to apply the pattern to them. Audio recordings keep the recorder's name, in the folder the location setting selects.

## Keep attachments with their note

Attachments follow their note is off by default. With it on, renaming or moving a note moves its attachments too, when the attachment location is A per-note folder or the folder pattern contains `{{notename}}`.

- Files in the note's attachment folder that no other note, canvas, database or style sheet refers to move with the note.
- A file that another source refers to stays where it is.
- Tessera checks for name collisions before it moves anything. When more than five files move, including the note, a preview lists each source and destination.
- Links to the moved files are rewritten even when Update links when files move is off.
- Changing only the capitalization of a note's name keeps the existing attachment folder.

When the move finishes, a dialog titled Note and attachments moved offers Undo move for the whole job. Undo preserves later edits outside rewritten references. It stops if file paths changed or an edit overlaps a reference that the move rewrote. Closing the dialog ends the undo option.

## Embed an existing file

Use `![[Attachments/Roast.jpg]]` for an image or `![[Attachments/Roast.jpg|320]]` to set a width. A size such as `320x200` sets both dimensions. Audio and video embeds provide playback controls where the platform supports their codecs.

Use `![[Attachments/Grinder.pdf#page=2&height=500]]` to show a PDF page at a chosen height. A PDF opens in Tessera's own reader, which also annotates it. See [[editing/pdf-reader|PDF reader]] for page, area and annotation embeds.

## Keep copies and remote loads distinct

Deleting an embed from a note leaves its attachment file in the vault. To find and remove files that no note uses, see [[editing/attachment-manager|Attachment manager]]. Remote images can make network requests when a note renders. Use vault files when the image needs to stay available offline.

## Related

- [[editing/attachment-manager|Attachment manager]]
- [[editing/embeds|Embeds]]
- [[editing/pdf-reader|PDF reader]]
- [[reference/privacy-and-network|Privacy and network]]
- [[git-and-sync/sync|Sync]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/ATTACHMENTS.md)
