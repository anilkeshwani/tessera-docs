---
title: "File explorer"
description: "Create, move, rename and order files in the vault."
order: 1
---

File explorer shows the vault's folders and files. Run Show file explorer to reveal it in the left sidebar.

## Organize a recipe

1. Run Create new folder and name it `Recipes`.
2. Select `House blend.md` and drag it into Recipes, or run Move current file to another folder.
3. Select a file and press <kbd>F2</kbd> to rename it.
4. Run Reveal current file in navigation to locate the active note.

Use <kbd>Shift</kbd>-click for a range and <kbd>Option</kbd>-click to toggle an individual selection on macOS. <kbd>Cmd</kbd>-click opens a file in a new tab, and <kbd>Cmd+Option</kbd>-click opens it to the right. Arrow keys move through rows; <kbd>Enter</kbd> opens a file and <kbd>Cmd+Enter</kbd> opens it in a new tab. Delete keys act on selected explorer rows, which can differ from the active note.

## Choose an order

The sort menu offers Manual order, File name (A to Z or Z to A), Modified time and Created time, each in both directions. The default is File name (A to Z). Folders always sort by name and stay ahead of files.

In Manual, drag rows to reorder them within a folder or into another folder. <kbd>Option+Up</kbd> and <kbd>Option+Down</kbd> move selected rows. Reset manual order in a folder's menu clears that folder's custom order. Tessera saves manual order in `.tessera/explorer-order.json`.

Settings, Files and links controls New items in manual order and Sticky folders. Sticky folders keeps open ancestors visible while scrolling.

## Delete a file

Choose Delete in a row's context menu, or press <kbd>Delete</kbd> (or <kbd>Cmd+Backspace</kbd>) on selected rows. The Deleted files setting chooses between the system trash, a `.trash` folder in the vault and permanent deletion; the default is the system trash. Confirm before deleting is on by default.

## Related

- [[getting-started/first-note|First note]]
- [[navigating/tabs|Tabs]]
- [[reference/settings|Settings]]
