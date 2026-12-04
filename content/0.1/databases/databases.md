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

Table shows rows and columns, Board groups cards into lanes, Gallery shows cards with optional images and List shows compact lines. A database can contain several named views with different layouts.

Version 0.1.0 provides these four layouts. Calendar and map layouts are outside the release. A database configuration does not copy the underlying note data into a separate store.

## Related

- [[0.1/databases/create-a-database|Create a database]]
- [[0.1/databases/views-and-layouts|Views and layouts]]
- [[0.1/editing/properties|Properties]]
