---
title: "Databases"
description: "Use saved views over note properties without moving data out of Markdown files."
order: 1
---

A database shows saved views over files and their properties. Tessera stores its configuration in a `.base` file or a fenced `base` block inside a note. The rows' data stays in note frontmatter.

For Northlight, a supplier database can show the status and bag count from each note in `Suppliers`. Editing a bag-count cell changes that supplier note.

| Part | Stored in |
| --- | --- |
| Supplier status and bag count | Each supplier note's frontmatter |
| Filter, sort, formula and view configuration | The `.base` file or `base` block |
| Property type assignments | `.tessera/types.json` |

## Choose a layout

Table shows rows and columns, Board groups cards into lanes, Calendar places notes on dates, Gallery shows cards with optional images and List shows compact lines. A database can contain several named views with different layouts. [[databases/calendar-layout|Calendar layout]] covers the Calendar.

A database configuration does not copy the underlying note data into a separate store.

## Open a row

A click on a row, card or list item opens that note in a side peek beside the view. The peek shows the note's properties, which you edit in place and its rendered text. [[databases/side-peek|Side peek]] covers the peek and the other ways to open a note from a database.

## Create notes from a view

The New button creates a note that matches the view's filters. A view can also name a template for the notes it creates. [[databases/create-a-database|Create a database]] shows where to set it.

## Related

- [[databases/create-a-database|Create a database]]
- [[databases/views-and-layouts|Views and layouts]]
- [[databases/calendar-layout|Calendar layout]]
- [[databases/side-peek|Side peek]]
- [[editing/properties|Properties]]
