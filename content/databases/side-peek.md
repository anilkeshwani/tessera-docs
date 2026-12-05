---
title: "Side peek"
description: "Read and edit one note beside a database view or open it as a page, in a new tab or to the right."
order: 5
tags: [databases]
---

The side peek shows one note next to the database view: its title, its properties and its rendered text. Click a row in the Northlight supplier register and the supplier note appears beside the table, so you can check or change it without leaving the database.

1. Open `Supplier register.base` in the Table view.
2. Click a supplier's name or point at the row and click Peek. The note opens in the side peek and its row stays highlighted.
3. Click a property value in the peek, such as `status` and edit it with the same editor the table uses. The change writes to that note's frontmatter.
4. Click another row to show that note in the same peek.
5. Press <kbd>Esc</kbd> or choose the close button to close the peek.

## Where the peek appears

In a database tab, the peek sits inside the tab to the right of the view and the view narrows to make room. The peek takes 46% of the tab, kept between 360 and 640 px. When the tab is narrower than 720 px, the peek fills the whole tab, so a narrow window shows either the view or the note and never two cramped columns. The peek never covers the tab strip or the sidebars.

Opening the peek scrolls the selected row or card into view beside it.

An embedded database (`![[Supplier register.base]]` inside a note) opens its peek over the right part of the note that embeds it. Two embeds in one note share a single peek: opening a row in one closes the peek of the other.

The peek belongs to its tab. Switch to another tab and back and the peek is still open. Opening another file in that tab closes it.

## What the peek shows

The peek shows the note's title, its properties and its rendered text. When the note's first heading matches its title, a compact file path replaces the extra title above the properties and the heading stays in the body. A property with no value shows Empty.

Formula and most file properties are read-only. The file name is editable and renames the file.

A note that does not match the view's filters, such as a note you created from the view, still opens in the peek with the notice "This page does not match the filters of the current view." If the note was deleted or moved, the peek shows "This page no longer exists."

## Open a note from the database

| Action | Result |
| --- | --- |
| Click a page name, card or list item | Opens the note in the side peek |
| Click Peek on a table row | Opens the note in the side peek |
| <kbd>Shift+Space</kbd> or <kbd>Shift+Enter</kbd> on a table cell | Opens the row in the side peek |
| <kbd>Cmd</kbd>-click or <kbd>Cmd+Enter</kbd> | Opens the note in a new tab |
| <kbd>Cmd+Option</kbd>-click or <kbd>Cmd+Option+Enter</kbd> | Opens the note to the right |

On Windows and Linux, use <kbd>Ctrl</kbd> in place of <kbd>Cmd</kbd> and <kbd>Alt</kbd> in place of <kbd>Option</kbd>.

Right-click a row, card or list item or press <kbd>Shift+F10</kbd> or the context menu key on it, for a menu with four items:

- Open in side peek
- Open as page
- Open in new tab
- Open to the right

"Open as page" shows the note in the database's own tab and going back returns to the database.

The Peek button on a table row shows only while the pointer is over the row or keyboard focus is in it.

## The peek bar

The bar at the top of the peek holds "Open as page", "Open in new tab" and "Close side peek". "Open as page" closes the peek and shows the note in the database's tab. "Open in new tab" keeps the peek open and opens the note in a new tab.

<kbd>Esc</kbd> closes the peek when focus is in the peek or the view. Popovers, cell editors and the database search close first, innermost first, so one press never closes more than one layer. Focus then returns to the table cell, card or list row that opened the peek.

## Sidebars follow the peeked note

While the peek is open, the right sidebar panes (Backlinks, Outgoing links, Outline, Footnotes and file properties) describe the peeked note. They return to the database when the peek closes. Clicking an outline or footnote entry of the peeked note opens that note in a new tab, so the database stays where it is.

## Related

- [[databases/views-and-layouts|Views and layouts]]
- [[databases/editing-cells|Edit database cells]]
- [[navigating/backlinks|Backlinks]]
- [[navigating/outline|Outline]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/DATABASES.md)
