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
| `task-todo:` | Text of tasks whose checkbox is empty (`[ ]`) |
| `task-done:` | Text of tasks with any other status character, such as `x`, `-` or `/` |
| `match-case:`, `ignore-case:` | Override case matching for the enclosed term |
| `match-accents:`, `ignore-accents:` | Override accent matching for the enclosed term |
| `linktype:` | Notes with an outgoing link of a given type |
| `backlinktype:` | Notes that other notes link to with a given type |

Operators accept groups, for example `task:(clean OR weigh)`. The two link type operators take a type instead of a term, so they do not take a group.

## Find notes by link type

A typed link names a relationship, such as `supplier:: [[Harbor coffee]]` (see [[editing/typed-links|Typed links]]). `linktype:` finds notes that contain a typed link, and `backlinktype:` finds notes that are the target of one. A target is matched by note name, so two notes with the same name in different folders both match.

| Query | Meaning |
| --- | --- |
| `linktype:supplier` | Notes with an outgoing `supplier` link |
| `linktype:"pairs with"` | A type with spaces goes in quotes |
| `linktype:*` | Notes with a typed link of any type |
| `linktype:supplier:[[Harbor coffee]]` | Outgoing `supplier` links to that note; a quoted name or a bare name also works |
| `backlinktype:supplier` | Notes that another note links to with the type `supplier` |
| `backlinktype:supplier:[[Harbor coffee]]` | Only the note `Harbor coffee`, and only when a typed `supplier` link points at it. To list the notes that link there, use `linktype:supplier:[[Harbor coffee]]`. |
| `-linktype:*` | Notes with no typed link |

Types ignore case and accents. A link type test reads link data only, so it combines with text terms, for example `linktype:supplier roast`.

## Control results

Words ignore case and accents by default. Match case and Match accents change the pane's behavior. Regular expressions keep their source characters; enter them between slashes without a trailing flags suffix.

Search evaluates a regular expression on one line at a time, so a pattern that needs a match across a line break finds nothing. A line longer than 2,048 UTF-16 code units or a file that takes more than 100 ms of regular expression work, is left out of the results. The pane then shows "Regular expression search left out N notes because a line was too long or the search took too long" with a Show skipped notes list that names each path and gives the reason, Line too long or Time limit.

Relevance is the default sort. File names and aliases receive more weight than body text, with headings, tags and properties also contributing. Name, modified-time and created-time sorts are available in both directions. Excluded files stay out of Search. With Settings, Files and links, Show note titles from set to a title source, result rows show each note's display title (see [[navigating/display-titles|Display titles]]).

## Search PDFs and diagrams

Vault search matches the text of diagrams (page names, shape labels and tooltips) as well as notes and canvases; see [[editing/diagrams|Diagrams]]. It matches the text of PDFs only after you turn on Include PDFs in vault search in Settings, PDF reader, which is off by default; see [[editing/pdf-reader|PDF reader]].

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
- [[editing/typed-links|Typed links]]
- [[navigating/tags|Tags]]
- [[navigating/bookmarks|Bookmarks]]
- [[navigating/quick-switcher|Quick switcher]]
