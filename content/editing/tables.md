---
title: "Tables"
description: "Create and edit Markdown tables in place with row and column handles, sorting, alignment, pasted data and saved column widths."
order: 5
---

A Markdown table stores rows and columns as text and Tessera shows it as an editable grid. Use a database when you want rows drawn from the properties of several notes ([[databases/databases|Databases]]).

## Insert a table

1. Open `Recipes/Tasting plan.md` in Live preview or Visual.
2. Run Insert table from the command palette.
3. Enter the number of Columns (1 to 100) and Rows (1 to 500). The picker starts at 3 by 3.
4. Choose Insert table, then click a cell and type.

You can also type the Markdown directly.

```markdown
| Batch | Cups | Status |
| :--- | ---: | :--- |
| Dawn | 4 | Ready |
| Harbor | 2 | Resting |
```

Pasting also creates tables. Paste tab-separated text (TSV), comma-separated text (CSV) or an HTML table into a note to convert it. CSV detection needs at least two rows, so a sentence with commas stays text. Pasting into a cell fills a range of cells and adds rows or columns when the data does not fit.

## Edit cells

Click a cell to edit its Markdown source. Cells render emphasis, inline code, links, wikilinks, tags, math, highlights, footnote references and images. Wikilink and tag suggestions work inside a cell. A pipe typed in a cell is saved as `\|`.

A cell can hold several `[ ]` or `[x]` task boxes. Clicking a box changes its state in the note. Reading view shows the same tables and saves checkbox changes to the note when it is open.

Press <kbd>Shift+Enter</kbd> to insert a line break (`<br>`) in a cell. After a break, typing `- ` or `1. ` starts a list item and <kbd>Enter</kbd> continues it. Other Markdown readers show these as text and HTML breaks and how they draw the list varies.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> and <kbd>Shift+Tab</kbd> | Move to the next or previous cell |
| <kbd>Enter</kbd> | Move to the cell below or continue a list in the cell |
| <kbd>Shift+Enter</kbd> | Insert a line break |
| Arrow key at the edge of the cell text | Move to the adjacent cell |
| <kbd>Shift</kbd> with an arrow key | Extend the cell selection |
| <kbd>Alt</kbd> with <kbd>Up</kbd> or <kbd>Down</kbd> | Move the row |
| <kbd>Alt</kbd> with <kbd>Left</kbd> or <kbd>Right</kbd> | Move the column |
| <kbd>Escape</kbd> or <kbd>Cmd+Enter</kbd> | Leave the table |
| <kbd>Shift+F10</kbd> | Open the table actions menu |

<kbd>Tab</kbd> in the last cell and <kbd>Enter</kbd> in the bottom row add a row. <kbd>Shift+Tab</kbd> in the first cell leaves the table. Undo and redo use the history of the note and each structure change is its own undo step.

## Change rows and columns

Hover over a table or move focus into it to show the row and column handles (a <kbd>⋮</kbd> mark in the first column and the header). Click a handle to open its menu. Drag a handle onto another row or column to move it. The table toolbar above the grid has Add row, Add column, Edit as Markdown and Table actions buttons.

| Menu item | Effect |
| --- | --- |
| Insert row above, Insert row below | Adds a row |
| Duplicate row, Delete row | Copies or removes the row |
| Move row up, Move row down | Reorders the row |
| Select row | Selects every cell in the row |
| Insert column left, Insert column right | Adds a column |
| Duplicate column, Delete column | Copies or removes the column |
| Move column left, Move column right | Reorders the column |
| Select column | Selects every cell in the column |
| Sort ascending, Sort descending | Reorders the rows by the column |
| Align left, Align center, Align right | Sets the column alignment in the delimiter row |
| Copy range as tab-separated text, Copy range as Markdown, Paste range | Copies or pastes the selected cells |
| Fit column to content, Reset widths, Keep first column visible | Adjusts widths and pins the first column |
| Edit as Markdown | Shows the table source |

Every item has a command in the palette that starts with `Table:`, for example Table: insert row above.

Sorting compares numbers by value and dates in ISO or month/day/year form by time. Other cells sort as text and empty cells stay last in both directions.

## Select and copy a range

Drag across cells or press <kbd>Shift</kbd> with an arrow key to select a range. Copy writes tab-separated text and Markdown to the clipboard. Paste into a cell to fill a range from that cell.

## Set column widths

Columns fit their contents when no width is saved. Short columns stay compact while columns with longer text share the available width. Widths stay fixed while you edit a cell and adjust again when you close it.

Drag a column edge anywhere along its height to change its width. Double-click the handle to fit the column to its content. A focused handle takes <kbd>Left</kbd> and <kbd>Right</kbd> and <kbd>Home</kbd> fits the column. Reset widths removes saved widths so every column fits its contents again. Keep first column visible pins the first column while you scroll sideways. Long cell text, URLs and code wrap. Wide tables scroll horizontally, with an edge fade where more content is hidden. Use a trackpad, <kbd>Shift</kbd> with the mouse wheel or arrow keys in a focused cell.

Tessera saves widths and the pinned-column choice in `.tessera/settings.json` under `data.tableViews`, matched by note path, table position and header text. Renaming or deleting a note moves or removes its entries. Notes keep no width information in their text.

## Edit the source

Choose Edit as Markdown to show the table as text in place. Choose the Render table button that appears with the source to show the grid again.

Two settings under Settings, Editor control tables and both are on by default.

| Setting | Effect |
| --- | --- |
| Render tables in live preview | Shows tables as grids; off shows them as Markdown text |
| Align table source | Pads columns in the Markdown after an edit |

The editor rewrites only the table you edited. It keeps delimiter styles, quote and list prefixes and the line endings of the note. A table you do not edit stays byte for byte as it was. Editing a table gives every row as many cells as the header has.

## Keep pipes in links

Escape a pipe in a wikilink alias inside a cell, for example `[[House blend\|House recipe]]`. A bare pipe divides cells. The cell editor adds the backslash when you type a pipe.

## Related

- [[editing/markdown|Markdown basics]]
- [[editing/visual-editing|Visual editing]]
- [[databases/databases|Databases]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/TABLES.md)
