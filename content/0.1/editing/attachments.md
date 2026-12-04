---
title: "Attachments and images"
description: "Save pasted or dropped files and embed images, audio, video or PDFs."
order: 15
---

Tessera saves pasted and dropped files in the vault, then inserts an embed into the note. The attachment remains a separate file.

1. Open `Recipes/House blend.md` in an editing mode.
2. Paste or drop a fictional roast photo into the editor.
3. Open Settings, Files and links to choose Default location for attachments for later additions.

| Location | Behavior |
| --- | --- |
| Vault folder | Save at the vault root, the default |
| In the folder specified below | Save under Attachment folder |
| Same folder as current file | Save beside the note |
| In a subfolder of the current folder | Save under Attachment folder relative to the note's folder |

## Embed an existing file

Use `![[Attachments/Roast.jpg]]` for an image or `![[Attachments/Roast.jpg|320]]` to set a width. A size such as `320x200` sets both dimensions. Audio and video embeds provide playback controls where the platform supports their codecs.

Use `![[Attachments/Grinder.pdf#page=2&height=500]]` to show a PDF page at a chosen height. Tessera provides viewing, without PDF annotation.

## Keep copies and remote loads distinct

Deleting an embed from a note leaves its attachment file in the vault. Remote images can make network requests when a note renders. Use vault files when the image needs to stay available offline.

## Related

- [[0.1/editing/embeds|Embeds]]
- [[0.1/reference/privacy-and-network|Privacy and network]]
- [[0.1/git-and-sync/sync|Sync]]
