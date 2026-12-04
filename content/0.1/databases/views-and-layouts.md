---
title: "Views and layouts"
description: "Use Table, Board, Gallery and List views in a database."
order: 3
---

Each database view has a layout, displayed properties and its own options. Views appear as tabs below the database title.

1. Open `Supplier register.base`.
2. Use the plus after the view tabs to add a view.
3. Choose Board and group it by `status`.
4. Return to the Table tab to inspect the same notes as rows.

## Manage views

Click the active view tab for its menu. Rename, change layout, duplicate or delete that view. Double-click renames a tab in place, and dragging tabs changes their order.

| Layout | File type value | Behavior |
| --- | --- | --- |
| Table | `table` | Rows and property columns with a calculation footer |
| Board | `kanban` | Lanes based on a group property |
| Gallery | `cards` | Cards with optional covers |
| List | `list` | One line per note with trailing properties |

## Move board cards

Dragging a card to another lane changes the grouped property. Grouping by `file.folder` moves the file. Formula, list and tag groups cannot change by dragging a card.

## Set gallery covers

Open Properties and choose Card cover. Without a cover property, a card can use the first vault image embedded in the note. Properties also controls card size and image fit. Remote covers depend on allowed HTTPS requests.

## Arrange table columns

Drag a header to reorder columns or its edge to resize. Double-click the edge to reset width. Header menus offer wrapping, sorting, filtering and hiding a column in that view.

## Related

- [[0.1/databases/editing-cells|Editing cells]]
- [[0.1/databases/filters-sorts-and-groups|Filters sorts and groups]]
- [[0.1/databases/database-format|Database format]]
