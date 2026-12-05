---
title: The graph
description: Follow Northlight's links in Web and Mosaic layouts, filter the graph and explore one note's neighborhood.
order: 4
---

The graph connects Northlight's recipes, suppliers and working notes. Web spreads the notes across a force-directed graph. Mosaic arranges them in patches by folder.

The video uses the unreleased 0.2.0 documentation build with the Mosaic skin.

<video controls muted playsinline preload="metadata" poster="media/the-graph-poster.jpg" width="1280" height="800" style="width:100%;height:auto"><source src="media/the-graph.webm" type="video/webm"><source src="media/the-graph.mp4" type="video/mp4"></video>

1. Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> and run **Graph view: Open graph view**. The graph opens in **Web**.
2. Drag the background to pan and scroll to zoom. Hover over **Harbor coffee** to highlight its neighbors.
3. Drag the supplier's node to move and pin it. Hold <kbd>Cmd</kbd> while clicking **House blend** to open its note in another tab.
4. Return to **Graph view**. In **Graph settings**, expand **Groups**, choose **New group** and enter `path:Recipes` in **Group query**. The group's color applies to matching notes.
5. Enter `path:Recipes` in **Search files** under **Filters**. Clear the field to restore the other folders.
6. In **Link types**, turn **Show supplier links** off and on. Colored edges identify typed links; Northlight also has `pairs with` links.
7. Open **House blend** with <kbd>Cmd</kbd>+<kbd>P</kbd>, then run **Graph view: Open local graph**. The local graph centers on the recipe and its linked notes.
8. Return to the global graph and choose **Mosaic**. Hover over a tile to highlight its connections. Hold <kbd>Cmd</kbd> while clicking the **Harbor coffee** tile to open the supplier, then return to the Mosaic graph.

Continue with [[tour/databases|Databases]].

See [[navigating/graph-view|Graph view]] for the manual.

[Graph settings source](https://github.com/anilkeshwani/tessera/blob/main/src/features/graph/GraphSettingsPane.tsx) and [graph layout source](https://github.com/anilkeshwani/tessera/blob/main/src/features/graph/GraphView.tsx).
