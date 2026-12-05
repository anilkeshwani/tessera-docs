---
title: Databases
description: Sort and group Northlight's notes, edit properties in a side peek and explore table, board, gallery and list views.
order: 5
---

Databases display properties from Northlight's Markdown notes. Table, board, gallery and list views give the same notes different arrangements. A side peek opens a row's page beside the view.

The video uses the unreleased 0.2.0 documentation build with the Mosaic skin.

<video controls muted playsinline preload="metadata" poster="media/databases-poster.jpg" width="1280" height="800" style="width:100%;height:auto"><source src="media/databases.webm" type="video/webm"><source src="media/databases.mp4" type="video/mp4"></video>

1. Press <kbd>Cmd</kbd>+<kbd>P</kbd> and open **Recipe library**. The table's footer shows **Sum** for **Batch (kg)** and **Average** for **rating**.
2. Open **Sort** and change the rating direction to **Ascending**. Open **Filter**, choose **status** and enter `Approved`.
3. Remove the status filter. Open **Group** and select **status** under **Group by**. Each group shows its own calculations.
4. Open **Supplier register**. Double-click **Harbor coffee**'s **bags** cell, replace `42` with `44` and press <kbd>Enter</kbd>. Tessera saves the property in the supplier's Markdown file.
5. Click the row's **Peek** button. The supplier's properties and note open to the right. The database's toolbar contracts as the view narrows.
6. Click **bags** in the peek, enter `46` and press <kbd>Enter</kbd>. Close the peek and choose **Undo cell edit** twice from **More database actions** to restore `42`.
7. Select **Gallery** to browse supplier cards. Return to **Recipe library** and select **By status**. Drag a recipe from **Draft** to **Approved** to change its status.
8. Choose **Add a view**, then **List**. Choose **New** to create a note and open it in the side peek.
9. Close the peek and open **Northlight**. Its **Embedded database** section shows the supplier register's **Reviewing** view inside the note.

The `.base` files store view settings. Each Markdown note holds its own property values.

Continue with [[tour/history-and-sync|History and sync]].

See [[databases/index|Databases]] for the manual.

[Database guide source](https://github.com/anilkeshwani/tessera/blob/main/docs/DATABASES.md) and [side peek source](https://github.com/anilkeshwani/tessera/blob/main/src/features/bases/Peek.tsx).
