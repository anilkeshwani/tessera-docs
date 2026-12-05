---
title: "Create a database"
description: "Create a database file or insert an embedded database block."
order: 2
---

Databases: Create new database creates `Untitled database.base` beside the active file and opens it. With no active file, it uses the configured folder for new notes.

![A database view embedded inside a note.](../media/database-embedded-in-note.png)

1. Create supplier notes with `status` and `bags` properties.
2. Run Databases: Create new database.
3. Rename the file to `Supplier register.base`.
4. Add a folder filter for `Suppliers`.
5. Use Properties to show `file.name`, `status` and `bags`.

## Create a database in a note

Open a note in an editing mode and run Databases: Insert database into note. Tessera inserts a `base` code block at the cursor. The inserted block filters on `file.hasTag("tag")`; replace that filter with your own condition, as in this supplier example.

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

The New button creates a note and opens it in side peek. Tessera fills in values implied by the view's filters, such as a folder or tag. If the note still does not match the view's filters, the side peek shows a notice and the note does not appear in the view.

Press the arrow next to New for "New page in a new tab", which opens the created note in its own tab instead of the side peek.

## Choose a template for new notes

A view applies its own template to the notes created in it, including table rows added with the "New page" row and notes created from board lanes and cards. Without a view template, a new note follows the folder rules in Settings > Templates.

1. Open `Supplier register.base` and choose Properties.
2. Under New notes, open the Template picker and choose `Templates/Supplier.md`.
3. Choose New to create a supplier note. It starts with the template's text and properties, plus the folder and tags that the view's filters imply.

The picker lists Markdown files in the template folder. Choose "Use default rules" to return the view to the folder rules. A view template wins over a folder rule; [[editing/templates|Templates]] describes the rules and their precedence.

Tessera stores the choice as `template` under the view's `tessera` key. A template path that no longer exists produces an informational notice and the note starts without template content. The filter values are still written.

## Related

- [[databases/filters-sorts-and-groups|Filters sorts and groups]]
- [[databases/editing-cells|Editing cells]]
- [[databases/database-format|Database format]]
