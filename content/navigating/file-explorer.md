---
title: "File explorer"
description: "Create, move, rename and order files and folders in the vault, with manual order, sticky folders and folder notes."
order: 1
tags: [navigating]
---

File explorer shows the vault's folders and files in the left sidebar. Run Show file explorer or click Files in the [[navigating/ribbon|ribbon]] to reveal it.

## Organize a recipe

1. Run Create new folder and name it `Recipes`.
2. Select `House blend.md` and drag it into Recipes or run Move current file to another folder.
3. Select a file and press <kbd>F2</kbd> to rename it. The input starts with the file name, without the `.md` extension.
4. Run Reveal current file in navigation to locate the active note.

The toolbar above the tree has New note, New folder, Reveal current file, Change sort order and Collapse all (Expand all while every folder is closed). A folder row shows the number of items inside it. Right-click an empty area of the tree to create a note or folder at the vault root.

## Select and open rows

| Action | Result |
| --- | --- |
| Click | Select the row and open the file; a folder expands or collapses |
| <kbd>Shift</kbd>-click | Select a range |
| <kbd>Option</kbd>-click | Toggle one row in the selection |
| <kbd>Cmd</kbd>-click | Open the file in a new tab |
| <kbd>Cmd+Option</kbd>-click | Open the file in a split to the right |
| Middle-click | Open the file in a new tab in the background |
| <kbd>Enter</kbd> | Open the file; toggle a folder |
| <kbd>Cmd+Enter</kbd> | Open the file in a new tab |
| <kbd>Cmd+Option+Enter</kbd> | Open the file in a split to the right |
| <kbd>Cmd+A</kbd> | Select every visible row |
| <kbd>Up</kbd>, <kbd>Down</kbd>, <kbd>Home</kbd>, <kbd>End</kbd> | Move the focus |
| <kbd>Right</kbd>, <kbd>Left</kbd> | Expand a folder or step to its first child; collapse a folder or step to its parent |
| <kbd>F2</kbd> | Rename the focused row inline |
| <kbd>Delete</kbd> or <kbd>Cmd+Backspace</kbd> | Delete the selected rows |

Keys in the table are the macOS keys; Windows and Linux use <kbd>Ctrl</kbd> and <kbd>Alt</kbd>. Delete keys act on the selected explorer rows, which can differ from the active note. The same menu entries are available from the context menu: Open in new tab, Open to the right, New note, New folder, Rename, Duplicate, Move to..., Copy path, Reveal in Finder (Show in system explorer on Windows and Linux) and Delete. Selecting several rows replaces the single-file entries with Move N items to... and Delete N items.

Where a click on a file opens is set by Open files from the explorer in, described in [[navigating/tabs|Tabs]].

## Choose an order

The Change sort order menu offers Manual order, File name (A to Z), File name (Z to A), Modified time (new to old), Modified time (old to new), Created time (new to old) and Created time (old to new). The default is File name (A to Z). Time sorts apply to files; folders stay grouped ahead of files and sort by name. The same menu holds the Auto-reveal current file toggle, which is on by default.

With [[navigating/display-titles|display titles]] on, the name sorts compare note titles and fall back to the file name to break ties.

### Manual order

In Manual order, drag rows to reorder them within a folder or into another folder. A line marks where the drop lands; the middle of a folder row moves the dragged rows into that folder. <kbd>Option+Up</kbd> and <kbd>Option+Down</kbd> move the selected rows one step. Reset manual order, in a folder's context menu and in the menu of the empty tree area, clears that folder's custom order. Tessera saves manual order in `.tessera/explorer-order.json`.

Settings, Files and links, File explorer controls where new items appear while the sort is Manual order: New items in manual order offers At the bottom of the folder (the default) and At the top of the folder.

### Sticky folders

Sticky folders keeps the open folder and its parents pinned at the top of the explorer while you scroll inside them, up to 7 levels. The setting is on by default. Clicking a pinned folder collapses it.

## Folders with notes

A folder that has a folder note shows an underlined name and a click on the name opens the note. The folder context menu offers Create folder note, Open folder note, Detach folder note and Delete folder note. [[navigating/folder-notes|Folder notes]] describes them in full.

## Delete a file

Choose Delete in a row's context menu, press <kbd>Delete</kbd> on selected rows or run Delete current file for the active note. Deleted files follows your trash setting (Move to system trash by default, Move to .trash in the vault or Delete permanently). Confirm before deleting is on by default.

## Related

- [[navigating/folder-notes|Folder notes]]
- [[navigating/display-titles|Display titles]]
- [[getting-started/first-note|First note]]
- [[navigating/tabs|Tabs]]
- [[reference/settings|Settings]]
