---
title: "Folder notes"
description: "Attach a Markdown note to a folder, open it from the explorer, link to folders and keep the note with its folder."
order: 2
tags: [navigating, folders]
---

A folder note is a Markdown file inside its folder that belongs to that folder. With the default naming, `Suppliers/Suppliers.md` is the folder note of `Suppliers`. The vault root has no folder note.

## Create a folder note

1. Right-click the `Suppliers` folder in the file explorer.
2. Choose Create folder note.

Tessera creates `Suppliers/Suppliers.md` through the same path as any new note and opens it. If the file already exists the entry opens it instead. Once a folder has a note, its context menu offers Open folder note, Detach folder note and Delete folder note.

## Open a folder note

A folder with a note shows an underlined name in the explorer. Click the name to open the note or <kbd>Cmd</kbd>-click for a new tab (<kbd>Ctrl</kbd>-click on Windows and Linux). The chevron beside the name expands or collapses the folder. With the folder focused, <kbd>Enter</kbd> opens the note, <kbd>Right</kbd> expands and <kbd>Left</kbd> collapses. A folder without a note toggles on a click, as before. A folder icon in the note's header marks it as a folder note. A screen reader announces the row as the folder name followed by "folder note".

## Settings

The settings sit in Settings, Files and links, File explorer.

| Setting | Default | What it does |
| --- | --- | --- |
| Folder notes | On | Recognizes a note as the folder note of its folder. Turning it off makes these files ordinary notes again. |
| Folder note name | Folder name.md | Choose Folder name.md or index.md. Changing it changes which files count as folder notes and renames nothing. |
| Hide the folder note in the file list | On | Shows the note from the folder name only, so the file has no row of its own. The file stays in the vault. |

Tessera stores them as `files.folderNotes`, `files.folderNoteName` and `files.hideFolderNote` in `.tessera/settings.json`. A folder note needs no frontmatter.

## Detach and delete

Detach folder note renames the file to a free name such as `Suppliers note.md`, keeps its content and updates links that point to the note. Links to the folder `Suppliers/` keep pointing to the folder. Delete folder note removes the file and follows the trash setting.

## Rename and move

Renaming `Suppliers` to `Vendors` renames `Suppliers.md` to `Vendors.md` as well. An `index.md` note keeps its name. Moving a folder carries its files, its nested folders and the note. Before the move Tessera checks for a note with the target name and, if renaming the note fails, restores the folder's original path. Links update according to Update links when files move.

Renaming a folder note in the editor or the explorer offers to rename its folder:

1. Select `Suppliers/Suppliers.md` and press <kbd>F2</kbd>.
2. Enter `Vendors`.
3. In the Rename folder too? dialog, choose Rename folder to rename `Suppliers` to `Vendors` and keep the note attached. Choose Cancel to rename only the note.

Detach folder note skips this question.

## Link to a folder

A link that ends in a slash targets the folder, as in `[[Suppliers/]]`. Without the slash, ordinary note resolution applies, so `[[Suppliers]]` opens a note named Suppliers before it considers a folder.

- A folder path is relative to the vault root. A path that starts with `./` or `../` is relative to the note that contains the link and a leading `/` anchors the path at the vault root.
- Following a folder link opens the attached note. A folder without a note is revealed and expanded in the file explorer.
- Link autocomplete lists matching folders after the notes, marks them with a folder icon and inserts the trailing slash.
- A folder name alone can find a nested folder. When several folders match, Tessera prefers the one closest to the source note, then the shallowest path, then alphabetical order. A matching note still wins unless the link ends in a slash.
- A link to a folder that does not exist shows the notice "Folder not found".

Hovering a folder link previews the attached note or lists the folder's contents. An embed of a folder, `![[Suppliers/]]`, renders the attached note or lists up to 12 direct children followed by a count of the rest and shows "This folder is empty." for an empty folder. Folder links appear among the attached note's backlinks. The folder note is an ordinary Markdown node in the [[navigating/graph-view|graph]].

## Related

- [[navigating/file-explorer|File explorer]]
- [[navigating/backlinks|Backlinks]]
- [[editing/links|Links]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/FOLDER_NOTES.md)
