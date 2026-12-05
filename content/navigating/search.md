---
title: "Search the vault"
description: "Find notes with words, operators, property tests and regular expressions."
order: 11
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

Operators accept groups, for example `task:(clean OR weigh)`. Search has no `linktype:` operator.

## Control results

Words ignore case and accents by default. Match case and Match accents change the pane's behavior. Regular expressions keep their source characters; enter them between slashes without a trailing flags suffix.

Search evaluates a regular expression on one line at a time, so a pattern that needs a match across a line break finds nothing. A line longer than 2,048 UTF-16 code units or a file that takes more than 100 ms of regular expression work, is left out of the results. The pane then shows "Regular expression search left out N notes because a line was too long or the search took too long" with a Show skipped notes list that names each path and gives the reason, Line too long or Time limit.

Relevance is the default sort. File names and aliases receive more weight than body text, with headings, tags and properties also contributing. Name, modified-time and created-time sorts are available in both directions. Excluded files stay out of Search. With Settings, Files and links, Show note titles from set to a title source, result rows show each note's display title (see [[navigating/display-titles|Display titles]]).

## Replace across notes

The replace button at the right of the search box opens a Replace field and a preview of every match with its replacement. [[navigating/find-and-replace|Find and replace]] describes the options, the safeguards and Undo replace.

## Embed a query

A fenced `query` block shows saved search results inside a note:

````markdown
```query
path:Recipes tag:review
```
````

## Related

- [[editing/properties|Properties]]
- [[navigating/find-and-replace|Find and replace]]
- [[navigating/tags|Tags]]
- [[navigating/bookmarks|Bookmarks]]
- [[navigating/quick-switcher|Quick switcher]]
