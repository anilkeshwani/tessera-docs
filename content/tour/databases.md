---
title: Databases
description: Build a recipe table from Northlight note properties in Tessera 0.1.0.
order: 5
---

A database gives Northlight a saved view over its notes. Each row represents a note, and editable cells write to that note's properties. The database file stores the view configuration.

<video controls muted playsinline preload="metadata" width="1280" height="800" style="width:100%;height:auto"><source src="media/databases.webm" type="video/webm"><source src="media/databases.mp4" type="video/mp4"></video>

1. Open `recipes/Brew recipe.md`. Press <kbd>Cmd</kbd>+<kbd>K</kbd>, then <kbd>M</kbd> to switch from live preview to source mode. Add the following frontmatter at the very start of the note, above its heading:

   ```yaml
   ---
   status: Testing
   dose: 18
   ---
   ```

2. Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> and run **Databases: Create new database**. Rename the resulting file to `Recipe tracker.base` using its explorer context menu.
3. Open **Filter** in the database toolbar. Use the raw expression control labeled **&lt;&gt;** and enter `file.inFolder("recipes")`. The view shows notes in Northlight's recipe folder.
4. Open **Properties** and show `status` and `dose` alongside the file name. In the table, double-click the recipe's dose cell, enter `19` and press <kbd>Enter</kbd> to save the edit.
5. Open the recipe again in source mode. Its `dose` value is `19` because the cell edit changed the Markdown file's frontmatter. The database did not create a separate copy of the recipe data.

The view toolbar also offers **Sort** and **Group**. A database can hold table, board, gallery or list views, so the same notes can have several saved presentations. A board groups cards by a property and writes that property's value when you move a card between editable lanes.

Continue with [[tour/history-and-sync|History and sync]].

See [[databases/index|Databases]] in the 0.1.0 manual.

[Release source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/DATABASES.md)
