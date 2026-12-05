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

## Search visible rows

Search in the database toolbar narrows the view's existing rows. This search does not change the saved database configuration. Use vault Search when you need to search note bodies.

## Related

- [[databases/formulas|Formulas]]
- [[databases/views-and-layouts|Views and layouts]]
- [[navigating/search|Search]]
