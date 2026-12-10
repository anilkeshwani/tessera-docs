---
title: "Graph view"
description: "Explore global and local note connections, switch between web and mosaic layouts and control the graph filters."
order: 17
---

Graph view draws notes as nodes and links as connections. A local graph focuses on one note and its neighbors.

![The global graph of the vault with notes colored by folder.](../media/graph-global.png)

![The local graph centered on one note and its neighbors.](../media/graph-local.png)

1. Link `Recipes/House blend.md` to `Suppliers/Harbor coffee.md`.
2. Run Graph view: Open graph view.
3. Hover over a node to highlight its neighbors and select a node to open its note.
4. Run Graph view: Show graph settings to adjust the active graph.
5. Use the Presets section of the settings pane to save the result (see [[navigating/graph-presets|Graph presets]]).

## Filter the graph

The default graph shows existing notes and hides orphans. Graph settings provides a search query plus Tags, Attachments, Existing files only and Orphans controls. Groups pair search queries with colors and can be reordered. The Canvases switch shows or hides canvases, which the graph draws as nodes linked to the notes their cards cite.

Link types lists typed relationships with counts and visibility switches. Hiding a link type changes the drawing while keeping the layout positions.

## Adjust display and forces

Arrows, Text fade threshold, Node size and Link thickness change the drawing. Center force, Repel force, Link force and Link distance change the layout. Pin dragged nodes is on by default, so moving a node keeps it at its dropped position. Unpin all releases those positions. Restore defaults applies the built-in Notes only preset to the active graph, which resets every option.

The graph has a presets menu (the ellipsis button), a settings button and a zoom-to-fit button. Saved positions belong to the vault's local graph cache. A graph tab also keeps its settings, camera and pinned nodes in the workspace, so a restored tab looks as you left it.

With Settings, Files and links, Show note titles from set to a title source, node labels and the local graph tab title use display titles (see [[navigating/display-titles|Display titles]]).

## Switch between web and mosaic

The global graph shows a Web and Mosaic toggle (labeled "Graph layout") over the canvas. Web draws notes as a force-directed web of links. Mosaic settles the nodes into square tiles, one rectangular patch per top-level folder, with a caption under each patch naming the folder. The local graph has no toggle.

The toggle is available in every skin and theme. Settings, Appearance, Layout has a Graph mosaic row with the values Default, On and Off. Off hides the toggle and returns a graph in mosaic view to the web. The mosaic view is not part of a preset or a saved tab: every global graph opens in the web view and a change to the graph's nodes returns it there. While the mosaic shows, the layout simulation pauses and dragging a tile does nothing.

Node colors in the mosaic follow your color groups and the active or hovered node as the web view does. With the Folder colors layout option on, tiles take the folder colors. The skin options that shape nodes, Graph nodes and Graph range rings, are described in [[appearance/built-in-skins|Built-in skins]].

## Open a local graph

With the recipe active, run Graph view: Open local graph. Its tab fixes that note as its center. The Local graph sidebar pane follows the active note. Depth ranges from 1 to 5; Incoming links, Outgoing links and Neighbor links control which connections participate.

## Related

- [[navigating/graph-presets|Graph presets]]
- [[editing/typed-links|Typed links]]
- [[navigating/search|Search]]
- [[navigating/backlinks|Backlinks]]
- [[navigating/canvas|Canvas]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/SKINS.md)
