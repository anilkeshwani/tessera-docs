---
title: "Create a database"
description: "Create a database file or insert an embedded database block."
order: 2
---

Databases: Create new database creates a `.base` file beside the active file. With no active file, it uses the configured folder for new notes.

1. Create supplier notes with `status` and `bags` properties.
2. Run Databases: Create new database.
3. Rename the file to `Supplier register.base`.
4. Add a folder filter for `Suppliers`.
5. Use Properties to show `file.name`, `status` and `bags`.

## Create a database in a note

Open a note in an editing mode and run Databases: Insert database into note. Tessera inserts a `base` code block. The inserted example filters on a sample tag; replace that filter with your intended condition.

````markdown
```base
filters: 'file.inFolder("Suppliers")'
views:
  - type: table
    name: Suppliers
    order:
      - file.name
      - status
      - bags
```
````

## Add a note from a view

The New button creates a note. Tessera uses values implied by the view's filters, such as a folder or tag. If the note still fails the view's conditions, it opens in side peek with a notice. Review the filter when a created note does not appear.

## Related

- [[0.1/databases/filters-sorts-and-groups|Filters sorts and groups]]
- [[0.1/databases/editing-cells|Editing cells]]
- [[0.1/databases/database-format|Database format]]
