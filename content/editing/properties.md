---
title: "Properties"
description: "Edit YAML frontmatter and nested values through the properties editor."
order: 10
---

Properties store structured information at the start of a Markdown note. Databases, search and link suggestions read these values.

![The properties panel of a note with typed fields.](../media/properties-editing.png)

1. Open `Suppliers/Harbor coffee.md`.
2. Run Add file property to add a property through the editor or switch to Source mode and enter the example.
3. Run Properties view: show file properties to edit the active note in the sidebar.

```yaml
---
status: Reviewing
bags: 8
approved: false
tags:
  - suppliers
aliases:
  - Harbor
contact:
  role: Dispatch
---
```

## Choose a value type

Property types include Text, List, Number, Checkbox, Date, Date and time, Tags and Aliases. The Tags type is available only for `tags` and the Aliases type only for `aliases`. Property types are shared by name across the vault. Changing a type in a database affects the same property in notes.

Settings, Editor, Properties in documents chooses Visible (expanded), Collapsed by default, Hidden or Source. Source mode always lets you inspect the underlying text. Collapsing, date formats and the date picker are covered in [[editing/properties-display|Collapse and format properties]].

## Edit nested values

Mappings and lists of mappings appear as collapsible groups. The editor supports adding, renaming, removing and reordering values, plus converting a value to a group (Convert to group) and a group to text (Convert to text, which asks for confirmation and removes the group's contents). A path such as `contact.role` identifies a nested value.

Run Properties view: show all properties to inspect names and counts across the vault. Its menu can rename or delete a property across notes, with a preview and undo.

Property edits patch the changed part of frontmatter when possible. If a patch cannot be applied, Tessera writes the whole frontmatter block again.

![The file properties pane in the right sidebar.](../media/file-properties-pane.png)

## Related

- [[editing/properties-display|Collapse and format properties]]
- [[databases/editing-cells|Editing cells]]
- [[navigating/search|Search]]
- [[editing/typed-links|Typed links]]
