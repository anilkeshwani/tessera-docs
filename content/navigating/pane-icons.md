---
title: "Pane icons"
description: "The icon each sidebar pane uses in the ribbon, sidebar tabs, overflow menus and commands."
order: 5
tags: [navigating, interface]
---

Every pane has one icon and Tessera shows it wherever the pane appears: as a button in the [[navigating/ribbon|ribbon]], as a tab in a sidebar head, in a sidebar's overflow menu, in the drawers of the mobile layout and beside the pane's command in the command palette. The same icon marks the pane's entries in file menus and its empty states.

## Icons by pane

| Pane | Where it sits | Icon |
| --- | --- | --- |
| Files | Left sidebar | Two overlapping document sheets |
| Search | Left sidebar | Magnifying glass |
| Bookmarks | Left sidebar | Bookmark |
| Tags | Left sidebar | Tags |
| Source control | Left sidebar, desktop app | Git branch |
| Backlinks | Right sidebar | Chain link |
| Outgoing links | Right sidebar | Straight chain link |
| Outline | Right sidebar | Four heading lines that get shorter as they indent |
| File properties | Right sidebar | A folded sheet with two key and value rows |
| All properties | Right sidebar | Three key and value rows without the sheet |
| Footnotes | Right sidebar | Quotation lines |
| Calendar | Right sidebar | Calendar |
| Tasks | Right sidebar | A checklist with two check marks |
| Local graph | Graph tab | Four nodes joined by lines to a filled center node |
| Graph view | Ribbon and graph tab | Hollow nodes joined by lines |

The filled center node tells a local graph apart from the global graph, whose nodes are all hollow. Branch icons belong to source control and Sync uses a pair of circular arrows.

## How the icons look

The Files, Outline, File properties, All properties and Local graph icons are drawn for Tessera on a 24 px grid with a 2 px stroke, round caps and round joins. They take the color of the surrounding control, so a skin's ribbon and sidebar colors apply to them. Screen readers skip the icon; the button or tab around it carries the name.

## Related

- [[navigating/ribbon|Ribbon]]
- [[navigating/splits-and-panes|Splits and panes]]
- [[appearance/skins|Skins]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/PANE_ICONS.md)
