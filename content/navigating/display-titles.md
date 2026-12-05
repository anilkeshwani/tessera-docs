---
title: "Display titles"
description: "Show a note's title property or first heading in place of its file name across the explorer, tabs, switcher, links and panes."
order: 3
tags: [navigating, properties]
---

Display titles show a human-readable title for each note wherever Tessera labels it. They are off by default, so every note shows its file name until you choose a source.

## Turn on display titles

1. Open Settings, Files and links.
2. Under Note titles, set Show note titles from to the source you want.
3. Open the explorer or the quick switcher to see the titles.

| Choice | Title comes from |
| --- | --- |
| File name | The file name. This is the default. |
| title property | The frontmatter property named in Title property name. |
| First heading (H1) | The first level-1 heading of the note. |
| Property then heading | The property or the first heading when the property is missing or empty. |

A property title must be a nonempty string; a list or a mapping counts as missing. A heading title drops inline Markdown formatting and keeps the text of code and links. A note with no usable title shows its file name. Aliases never supply titles.

Title property name defaults to `title`. Two more settings in the same group control links:

| Setting | Default | What it does |
| --- | --- | --- |
| Show titles for links | On | With titles on, reading view and live preview show the target's title on a wikilink that has no alias. A heading or block suffix stays. The text in the file does not change. |
| Insert title as link text | Off | Link autocomplete saves the title as an explicit link alias. |

A link with its own alias keeps that wording.

## Where titles appear

Titles replace file names in explorer note rows, tabs, note headers, the quick switcher and the palette's Notes scope, link autocomplete, backlinks, outgoing links, graph labels and hover previews. The explorer tooltip still shows the file name. Name sorting in the explorer uses the titles and breaks ties with the file name; folders keep their order.

The quick switcher and link autocomplete match both the title and the file name. A row whose title differs from its file name shows the path as secondary text. Two notes with the same title stay separate notes, because the file path identifies a note.

## Rename or edit a title

<kbd>F2</kbd> and Rename always rename the file. The input starts with the file name, not the title.

To change the title, right-click the note (in the file explorer or on its tab) and choose Edit title, enter the new text and choose Save. The entry appears for notes whose title comes from a property or a heading. A property edit changes only that property and leaves other properties and comments alone. A heading edit replaces the text of the first heading and leaves the rest of the note. An open note keeps its unsaved edits.

## Related

- [[navigating/quick-switcher|Quick switcher]]
- [[navigating/file-explorer|File explorer]]
- [[editing/properties|Properties]]
- [[reference/settings|Settings]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/DISPLAY_TITLES.md)
