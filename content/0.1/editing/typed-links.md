---
title: "Typed links"
description: "Label relationships between notes with inline fields or link properties."
order: 12
---

A typed link gives a relationship a name. Tessera reads the type from a link-only inline field or a top-level property.

1. Open `Recipes/House blend.md`.
2. Enter `supplier:: [[Harbor coffee]]` on a line.
3. Open Outgoing links to see the `supplier` chip.

```markdown
supplier:: [[Harbor coffee]]
- pairs with:: [[Morning pastry]], [[Dark chocolate]]
Review [source:: [[Tasting handbook]]] before the meeting.
```

## Keep the value to links

A line field runs to the end of its line. A bracketed or parenthesized field ends at its closing delimiter. Put a space after `::`. A value containing prose, such as `supplier:: see [[Harbor coffee]]`, leaves the link untyped. Embeds cannot carry a type this way.

Code, comments and math are ignored when Tessera extracts inline fields. Types ignore case and may contain letters, digits, spaces, hyphens and `_` characters, up to 64 characters.

## Use a property

```yaml
---
supplier: "[[Harbor coffee]]"
related:
  - "[[Tasting handbook]]"
---
```

The property name types its links. Nested properties and values that mix prose with a link stay untyped.

Backlinks and Outgoing links offer type filters. Graph settings, Link types controls which typed links are drawn. Hiding a type leaves the graph layout in place.

## Related

- [[0.1/editing/links|Links]]
- [[0.1/navigating/backlinks|Backlinks]]
- [[0.1/navigating/graph-view|Graph view]]
