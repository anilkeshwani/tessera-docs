---
title: "Search the vault"
description: "Find notes with words, operators, property tests and regular expressions."
order: 6
---

Search finds vault notes by their text and metadata. Run Search: search in all files or press <kbd>Cmd+Shift+F</kbd> in the Tessera keymap.

![Search results grouped by note with the query highlighted.](../media/search-results.png)

1. Open Search.
2. Enter `path:Recipes roast` to combine a folder condition with a text term.
3. Select a matching line to open its note.
4. Use the results menu to Copy search results or Bookmark search.

## Combine terms

| Syntax | Meaning |
| --- | --- |
| `roast sample` | Both terms match |
| `roast OR sample` | Either side matches; `OR` is uppercase |
| `roast (sample OR batch)` | Parentheses group terms |
| `-draft`, `-(draft OR archived)` | Exclude a term or group |
| `"light roast"` | Match a phrase with exact accents |
| `/roast(s)?/` | JavaScript regular expression; folding does not apply |
| `[status]` | Property exists |
| `[status:Ready]` | Property value matches the value query |
| `[status:null]` | Property exists with a null value |
| `[bags:>=5]` | Numeric comparison; `<`, `>`, `<=` and `=` also work |

`OR` has lower precedence than adjacent terms. A property value can contain a grouped query, such as `[status:Ready OR Reviewing]`.

## Choose an operator

| Operator | Scope |
| --- | --- |
| `file:` | File name |
| `path:` | File path |
| `content:` | Note content |
| `tag:` | Tag, including nested children |
| `line:` | Terms on one line |
| `block:` | Terms in one parsed block |
| `section:` | Terms in one heading section |
| `task:` | Task text |
| `task-todo:` | Open task text |
| `task-done:` | Completed task text |
| `match-case:`, `ignore-case:` | Override case matching for the enclosed term |
| `match-accents:`, `ignore-accents:` | Override accent matching for the enclosed term |

Operators accept groups, for example `task:(clean OR weigh)`. Version 0.1.0 has no `linktype:` operator and no vault-wide replace action.

## Control results

Words ignore case and accents by default. Match case and Match accents change the pane's behavior. Regular expressions keep their source characters; enter them between slashes without a trailing flags suffix.

Relevance is the default sort. File names and aliases receive more weight than body text, with headings, tags and properties also contributing. Name, modified-time and created-time sorts are available in both directions. Excluded files stay out of Search. Text search reads Markdown notes and canvases; other file types match by name and path only.

## Embed a query

A fenced `query` block runs its search when the note renders and lists up to 50 matching files, with up to five matching lines for each:

````markdown
```query
path:Recipes tag:review
```
````

## Related

- [[editing/properties|Properties]]
- [[navigating/tags|Tags]]
- [[navigating/bookmarks|Bookmarks]]
- [[navigating/quick-switcher|Quick switcher]]
