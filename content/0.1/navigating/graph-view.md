---
title: "Graph view"
description: "Explore global and local note connections and control the graph filters."
order: 11
---

Graph view draws notes as nodes and links as connections. A local graph focuses on one note and its neighbors.

1. Link `Recipes/House blend.md` to `Suppliers/Harbor coffee.md`.
2. Run Graph view: Open graph view.
3. Hover over a node to highlight its neighbors and select a node to open its note.
4. Run Graph view: Show graph settings to adjust the active graph.

## Filter the graph

The default graph shows existing notes and hides orphans. Graph settings provides a search query plus Tags, Attachments, Existing files only and Orphans controls. Groups pair search queries with colors and can be reordered.

Link types lists typed relationships with counts and visibility switches. Hiding a link type changes the drawing while keeping the layout positions.

## Adjust display and forces

Arrows, Text fade threshold, Node size and Link thickness change the drawing. Center force, Repel force, Link force and Link distance change the layout. Pin dragged nodes is on by default, so moving a node keeps it at its dropped position. Unpin all releases those positions; Restore defaults resets options.

The graph has settings and zoom-to-fit buttons. Saved positions belong to the vault's local graph cache.

## Open a local graph

With the recipe active, run Graph view: Open local graph. Its tab fixes that note as its center. The Local graph sidebar pane follows the active note. Depth ranges from 1 to 5; Incoming links, Outgoing links and Neighbor links control which connections participate.

## Related

- [[0.1/editing/typed-links|Typed links]]
- [[0.1/navigating/search|Search]]
- [[0.1/navigating/backlinks|Backlinks]]
- [[0.1/navigating/canvas|Canvas]]
