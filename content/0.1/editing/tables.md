---
title: "Markdown tables"
description: "Create a Markdown table and edit rows, columns or alignment."
order: 4
---

A Markdown table stores rows and columns as text. Use a database when you want rows drawn from the properties of several notes.

1. Open `Recipes/Tasting plan.md`.
2. Run Insert table or enter the table below.
3. In Live Preview, click a cell to edit its contents.

```markdown
| Batch | Cups | Status |
| :--- | ---: | :--- |
| Dawn | 4 | Ready |
| Harbor | 2 | Resting |
```

## Edit the structure

Open the table's context menu for Insert row above, Insert row below, Move row up, Move row down and Delete row. Column actions insert, move or delete columns. Align sets cell alignment; Sort ascending and Sort descending reorder rows by the chosen column.

Choose Edit as Markdown to change the source. Escape returns from a cell edit, and Tab moves through cells.

## Keep link separators literal

Escape a pipe in a cell's wikilink alias, for example `[[House blend\|House recipe]]`. A bare pipe divides table cells.

## Related

- [[0.1/editing/markdown|Markdown]]
- [[0.1/databases/databases|Databases]]
