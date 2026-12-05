---
title: The graph
description: Explore the link between Northlight recipe and supplier notes in Tessera 0.1.0.
order: 4
---

The graph draws notes as nodes and links as connections between them. Northlight's recipe and supplier form a small connected pair, which makes a useful starting point before a vault grows.

<video controls muted playsinline preload="metadata" width="1280" height="800" style="width:100%;height:auto"><source src="media/the-graph.webm" type="video/webm"><source src="media/the-graph.mp4" type="video/mp4"></video>

1. Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> and run **Graph view: Open graph view**. The graph opens in a tab. The **Graph settings** pane opens automatically the first time you open a graph.
2. Find the recipe and supplier nodes. Hover over either one to highlight its neighbors. The `[[Cedar supplier]]` link you added creates a connection between the notes.
3. Drag a node to a different position. Tessera pins dragged nodes and remembers their positions across sessions. Use **Unpin all** in the settings pane when you want the layout to move them again.
4. Click the recipe node to open its note. Open the command palette and run **Graph view: Open local graph**. This graph focuses on the active note; its depth control changes how far the neighborhood extends.
5. Return to **Graph settings** to explore filters and groups. Filters choose which notes appear, while groups distinguish sets of notes by color.

The default graph shows existing notes and hides notes without connections. Northlight's reading list can therefore be absent even though the file exists. Add a link from a connected note if you want to bring it into this small network.

Continue with [[tour/databases|Databases]].

See [[navigating/index|Navigating]] in the 0.1.0 manual.

[Release source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/src/features/graph/index.tsx)
