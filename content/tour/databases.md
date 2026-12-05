---
title: Databases
description: Update Harbor coffee through Northlight's supplier database and view recipes on a status board.
order: 5
---

Northlight's supplier database reads properties from supplier notes. Editing a table cell writes the value back to the note.

<video controls muted playsinline preload="metadata" poster="media/databases-poster.jpg" width="1280" height="800" style="width:100%;height:auto"><source src="media/databases.webm" type="video/webm"><source src="media/databases.mp4" type="video/mp4"></video>

1. Press <kbd>Cmd</kbd>+<kbd>P</kbd> and open **Supplier register**. The table lists the vault's suppliers and their purchasing properties.
2. Find **Harbor coffee**. Double-click its **bags** cell, replace `42` with `44` and press <kbd>Enter</kbd>.
3. Open **Harbor coffee** through the switcher. Press <kbd>Cmd</kbd>+<kbd>K</kbd>, then <kbd>M</kbd> to inspect its source. The frontmatter contains `bags: 44`.
4. Open **Recipe library** through the switcher and select **By status**. The board groups Northlight's recipes by their status property.

The `.base` files store the saved views. The supplier and recipe Markdown files hold the values shown in those views.

Continue with [[tour/history-and-sync|History and sync]].

See [[databases/index|Databases]] for the manual.

[Table editing source](https://github.com/anilkeshwani/tessera/blob/main/src/features/bases/TableLayout.tsx).
