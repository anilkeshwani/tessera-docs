---
title: "Filters and sorting"
description: "Narrow database rows, order results and group them by a property."
order: 6
---

Filters decide which files enter a database view. Sorts order those rows and grouping gathers rows with a common property value.

1. Open `Supplier register.base` and choose Filter.
2. Pick `status` in the "Filter by" list. A pill for the new rule opens its editor. Choose an equality operator and enter `Reviewing`.
3. Choose Sort and add `bags` in descending order.
4. Choose Group and select `status` when you want separate groups.

## Edit conditions

Filter pills appear below the view tabs. A dashed outline marks a filter shared by all views. Other filters belong to the selected view. The "Advanced filter" item in the "Filter by" list and the "Edit as expression" button in the rule editor, switch to a raw expression such as `bags > 4 && status != "Paused"`.

```yaml
filters:
  and:
    - 'file.inFolder("Suppliers")'
    - 'file.ext == "md"'
views:
  - type: table
    name: Reviewing
    filters: 'status == "Reviewing"'
    sort:
      - property: bags
        direction: DESC
```

Top-level filters and view filters both apply. An invalid expression marks the filter pill with an error; inspect the expression before trusting the rows shown.

Nested properties work in filters, sorts and groups. Pick a nested path such as `contact.role` from the property list, where nested paths appear indented under their top-level property.

## Order and group

Sort rules apply in order. Drag rules in Sort to change priority. Group uses one property and an ascending or descending direction. Click a group header to collapse it; the collapsed state is saved with the view.

## Move rows between groups

In a grouped Table, List or Gallery, drag the grip on a row or card onto another group's header or contents to change its group. The grip is a small handle on each row or card. With a mouse it shows when you point at the row or card or move focus into it, and on a touch screen it is always visible. Collapsed group headers accept drops. Press <kbd>Escape</kbd> to cancel a drag.

The drop writes the new value to the note's group property, and the view's sort decides where the note appears in its new group. Dropping on the group it came from changes nothing. Dropping on the None group clears a single-value property.

In a Table, select rows with their checkboxes and drag the grip on a selected row to move the whole selection.

To move without dragging, focus a row or card, press <kbd>Shift+F10</kbd> or the context menu key and choose "Move to group", then pick the destination. Click the grip for the same menu. A group made from a formula, a file property or a list such as tags cannot change, and neither can a read-only database. While you drag, the label that follows the pointer shows the reason, and dropping shows it as a notice. The reasons read "This database is read-only", "A formula group cannot be changed", "A file property cannot be changed by moving between groups", "A group based on a list of values cannot be changed" and "Only notes with an editable group property can move between groups". In the Move to group menu the reason appears as a disabled item. <kbd>Cmd+Z</kbd> undoes the move as one step ([[databases/editing-cells|Edit database cells]]).

## Search visible rows

Search in the database toolbar narrows the view's existing rows. This search does not change the saved database configuration. Use vault Search when you need to search note bodies.

## Related

- [[databases/formulas|Formulas]]
- [[databases/views-and-layouts|Views and layouts]]
- [[navigating/search|Search]]
