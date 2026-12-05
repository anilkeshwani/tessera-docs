---
title: The graph
description: Explore Northlight's linked notes in the global graph, then focus on the House blend neighborhood.
order: 4
---

The graph shows connections between Northlight's recipes, suppliers and working notes. A local graph focuses on the neighbors of one note.

<video controls muted playsinline preload="metadata" poster="media/the-graph-poster.jpg" width="1280" height="800" style="width:100%;height:auto"><source src="media/the-graph.webm" type="video/webm"><source src="media/the-graph.mp4" type="video/mp4"></video>

1. Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> and run **Graph view: Open graph view**.
2. Hover over **Harbor coffee** to highlight its connections. Drag its node to move it; the graph pins the dragged node.
3. Press <kbd>Cmd</kbd>+<kbd>P</kbd> and open **House blend**.
4. Open the command palette and run **Graph view: Open local graph**.
5. Adjust **Depth** in **Graph settings** to change how far the local graph follows the recipe's links.

Continue with [[tour/databases|Databases]].

See [[navigating/graph-view|Graph view]] for the manual.

[Graph source](https://github.com/anilkeshwani/tessera/blob/main/src/features/graph/index.tsx).
