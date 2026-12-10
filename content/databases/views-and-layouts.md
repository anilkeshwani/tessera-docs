---
title: "Views and layouts"
description: "Use Table, Board, Calendar, Gallery and List views in a database."
order: 3
---

Each database view has a layout, displayed properties and its own options. Views appear as tabs below the database title.

![A database in table view with typed columns and summaries.](../media/database-table-view.png)

1. Open `Supplier register.base`.
2. Click the plus after the view tabs and choose Board.
3. Choose Group in the toolbar and select `status`.
4. Return to the Table tab to inspect the same notes as rows.

## Manage views

Click the active view tab for its menu. Rename, change layout, duplicate or delete that view. Double-click renames a tab in place and dragging tabs changes their order.

When the tab is too narrow for every view, the strip keeps the active view visible and moves the others into the "More views" menu. The menu lists every view and checks the active one. The add button stays visible. Toolbar buttons (Filter, Sort, Group, Properties and Search) shrink to icons when space runs out.

In a narrow pane, the current view name opens a view menu. Filter, Sort, Group and Properties move into the menu beside New. Search opens in a popover and filters the visible rows without changing the database file.

In the view strip, <kbd>Left</kbd> and <kbd>Right</kbd> move between views, including views in the menu and <kbd>Home</kbd> and <kbd>End</kbd> select the first and last view.

| Layout | File type value | Behavior |
| --- | --- | --- |
| Table | `table` | Rows and property columns with a calculation footer |
| Board | `kanban` | Lanes based on a group property |
| Calendar | `calendar` | Notes on a month grid, week or day timeline or agenda, placed by a date property |
| Gallery | `cards` | Cards with optional covers |
| List | `list` | One line per note with trailing properties |

## Open a row from any layout

Every layout opens a note the same way.

| Action | Result |
| --- | --- |
| Click a row, card or list item | Opens the note in the side peek |
| <kbd>Cmd</kbd>-click | Opens the note in a new tab |
| <kbd>Cmd+Option</kbd>-click | Opens the note to the right |
| Right-click, <kbd>Shift+F10</kbd> or the context menu key | Shows "Open in side peek", "Open as page", "Open in new tab" and "Open to the right" |

On Windows and Linux, use <kbd>Ctrl</kbd> and <kbd>Ctrl+Alt</kbd>. [[databases/side-peek|Side peek]] describes the peek itself.

## Use the Calendar layout

Calendar places each note on the day in a date property. [[databases/calendar-layout|Calendar layout]] covers its modes, options and dragging to reschedule.

## Move board cards

Dragging a card to another lane changes the grouped property in that note. Grouping by `file.folder` moves the file. Cards grouped by a formula, a list, tags or a file property other than `file.folder` cannot move. Each lane shows 50 cards and loads more on request.

Cards show their date properties as dates. <kbd>Cmd</kbd>-click selects individual cards and <kbd>Shift</kbd>-click selects a range. Dragging a selected card moves the whole selection together. On a board, <kbd>Cmd</kbd>-click selects a card instead of opening a tab.

Click a lane title to collapse the lane to a strip that still accepts drops. The lane menu has Collapse lane or Expand lane, Hide lane, Move lane left, Move lane right, Rename lane, Work-in-progress limit and more. Board options has Show hidden lanes and sets the card order to Manual or View sort.

![A database grouped into board columns.](../media/database-board-view.png)

## Set gallery covers

Open Properties and choose Card cover. Without a cover property, a card can use the first vault image embedded in the note. Properties also controls card size and image fit. Remote covers depend on allowed HTTPS requests. A card without an image shows a short cover with a muted file icon and a gallery with no cover property and no embedded images omits covers.

![A database shown as a gallery of cards.](../media/database-gallery-view.png)

## Arrange table columns

Drag a header to reorder columns or its edge to resize. Double-click the edge to reset width. Header menus offer wrapping, sorting, filtering and hiding a column in that view.

## Related

- [[databases/calendar-layout|Calendar layout]]
- [[databases/editing-cells|Editing cells]]
- [[databases/filters-sorts-and-groups|Filters sorts and groups]]
- [[databases/database-format|Database format]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/DATABASES.md)
