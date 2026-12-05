---
title: "Database format"
description: "Read and embed the YAML configuration saved in .base files."
order: 8
---

A `.base` file contains YAML configuration for views over the vault. The file format stays compatible with Bases files; Tessera calls the feature Databases.

## Embed a view

1. Create `Supplier register.base` with a view named Reviewing.
2. Open `Meetings/Tasting review.md`.
3. Insert `![[Supplier register.base#Reviewing]]`.

Without a view name, `![[Supplier register.base]]` uses the first view. A fenced `base` block stores a database directly inside Markdown.

## Read the configuration

| Key | Meaning |
| --- | --- |
| `filters` | Conditions shared by every view |
| `formulas` | Formula name to expression map |
| `properties` | Property configuration, including `displayName` |
| `summaries` | Custom summary expressions |
| `views` | List of named views |
| `views[].type` | `table`, `kanban`, `cards` or `list` |
| `views[].order` | Displayed property IDs in order |
| `views[].sort` | Ordered property and direction rules |
| `views[].groupBy` | Group property and direction |
| `views[].groupOrder` | Ordered group values, with null for empty values; groups missing from the list are hidden |
| `views[].limit` | Row limit |
| `views[].summaries` | Calculation per property |
| `columnSize`, `rowHeight`, `cardSize`, `image`, `imageFit`, `markers` | View display options |

Filters can be expressions or groups under `and`, `or` or `not`. A `not` group rejects a row when any child condition matches.

## Preserve app-specific options

Tessera patches the previous YAML when saving so comments, unknown keys and ordering can survive. Tessera-specific display data lives under each view's `tessera` key: `template`, `columnTypes`, `wrap`, `numberFormat`, `optionColors` and `collapsed`.

Nested property IDs use dot paths such as `note.contact.role`. Escape a literal dot or backslash in a key with a backslash. A literal top-level key wins when it has the same spelling as a nested path.

## Related

- [[databases/create-a-database|Create a database]]
- [[databases/formulas|Formulas]]
- [[reference/vault-compatibility|Vault compatibility]]
