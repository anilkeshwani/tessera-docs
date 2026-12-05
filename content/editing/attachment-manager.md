---
title: "Attachment manager"
description: "Find unused and missing attachments, keep files you want and move or delete the rest with a recheck and undo."
order: 20
---

The attachment manager lists files that no note uses and embeds that point at a missing file. You can keep files, move them to a folder or delete them. Before anything moves, Tessera checks the references again.

## Open the manager

1. Run Attachments: find unused attachments from the command palette. The manager opens in a tab titled Attachments.
2. Select the Unused attachments tab. Tessera scans the vault and a progress row shows while it checks references.
3. Select Refresh to scan again after you change notes.

Cancel stops a scan and discards its partial result.

## Read the unused list

The list shows non-Markdown files with no detected reference. Each row shows a thumbnail for images, the path, the size and the modification date and the header shows the total size you could reclaim.

- Filter the list by path text, by file type (All types, a type or No extension) and by folder (All folders, Vault root or a folder).
- Sort by Path, Largest first or Recently modified.
- When the list is empty, Tessera says whether the vault has no unused attachments or filters hide the list. Clear filters shows the full list.

## What counts as a reference

A file counts as used when any of these refer to it:

- A wikilink, a Markdown link or an embed, including reference definitions and URL-encoded paths.
- Any frontmatter value, including nested properties, that resolves to an attachment.
- A file node in a JSON Canvas.
- A string in a `.base`, `.database`, `.db`, `.json`, `.yaml` or `.yml` file or in a `base` code block and database formulas that compute an image or link path.
- A local `url(...)` or `@import` in CSS under `.tessera/`, including disabled snippets and themes.

References inside inline code and fenced code blocks count too, so a file named in an example stays listed as used. External URLs do not refer to local files.

Hidden folders, the templates folder, excluded paths and the keep list never appear in the unused list. Unreadable sources or invalid canvas or database data prevent Tessera from listing files as unused. Invalid note frontmatter produces a notice; Tessera also checks the raw frontmatter for references.

## Check possible references

The Possibly referenced by a broken link group contains files whose names match an unresolved link. These files start unchecked and Select all leaves them out. Review the referencing notes before selecting a file; deleting one requires an additional warning in the confirmation.

## Keep files

Settings, Files and links, Keep attachments holds paths that the scan ignores, one per line. An entry can be an exact path, a folder prefix or a glob pattern: `*` matches within a name, `?` matches one character and `**` crosses folders. Select rows and choose Keep to add their paths.

## Move or delete files

1. Select rows with their checkboxes. In the list, <kbd>Shift</kbd> with an arrow key selects a range, <kbd>Cmd+Space</kbd> toggles a row and <kbd>Cmd+A</kbd> selects the filtered list. Select all does the same.
2. Choose Move to folder to move the files with link-aware moves or Delete.
3. Confirm the Delete prompt, which shows the number of files and their total size.

Before it removes each file, Tessera scans references again and checks the file's size and modification time, open editor buffers and style sheets. A file with a new reference or a changed state is skipped and appears in the result.

Deleting uses the file explorer's delete path. With the system trash configured, the system trash holds the file. Otherwise the file moves to `.trash/` in the vault, even when the global setting says to delete permanently. Cleanup never deletes a file for good. Undo delete restores files from `.trash/` while the manager is open and refuses to overwrite a path that is taken again.

<kbd>Enter</kbd> or <kbd>Space</kbd> on a row opens the file in its viewer.

## Find missing attachments

The Missing attachments tab lists embeds whose file does not exist. Select a row to open its note with the embed selected. Embeds inside code blocks and ordinary unresolved links do not appear.

## Related

- [[editing/attachments|Attachments and images]]
- [[reference/file-recovery|File recovery]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/ATTACHMENTS.md)
