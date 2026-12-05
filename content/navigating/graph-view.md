---
title: "Graph view"
description: "Explore global and local note connections and control the graph filters."
order: 11
---

Graph view draws notes as nodes and links as connections. A local graph focuses on one note and its neighbors.

![The global graph of the vault with notes colored by folder.](../media/graph-global.png)

1. Link `Recipes/House blend.md` to `Suppliers/Harbor coffee.md`.
2. Run Graph view: Open graph view.
3. Hover over a node to highlight its neighbors and select a node to open its note.
4. Run Graph view: Show graph settings to adjust the active graph.

## Filter the graph

The default graph shows existing notes and hides orphans, tags and attachments. The Filters section of Graph settings has a Search files box that takes search syntax, plus Tags, Attachments, Existing files only and Orphans switches (Orphans appears for the global graph only). The Groups section pairs queries such as `path:Recipes` with colors, and each group can be moved up or down.

The Link types section appears when the vault has typed links. It lists each type with its count and a visibility switch, and hiding a type removes its links from the drawing only.

## Adjust display and forces

Arrows, Text fade threshold, Node size and Link thickness change the drawing. Center force, Repel force, Link force and Link distance change the layout. Pin dragged nodes is on by default, so moving a node keeps it at its dropped position. Under Actions, Animate restarts the layout, Unpin all releases pinned positions and Restore defaults resets the options.

The graph tab has Graph settings and Fit graph buttons in its corner. The app stores settled layouts in the browser database (IndexedDB) of the app, so a reopened graph starts from its last layout.

## Open a local graph

With the recipe active, run Graph view: Open local graph. Its tab fixes that note as its center. The Local graph sidebar pane follows the active note. Depth ranges from 1 to 5; Incoming links, Outgoing links and Neighbor links control which connections participate.

![The local graph centered on one note and its neighbors.](../media/graph-local.png)

## Related

- [[editing/typed-links|Typed links]]
- [[navigating/search|Search]]
- [[navigating/backlinks|Backlinks]]
- [[navigating/canvas|Canvas]]
