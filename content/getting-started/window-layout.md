---
title: "Window layout"
description: "Find the ribbon, sidebars, tabs and status bar in the macOS window."
order: 3
---

The workspace puts open notes in tabs between two sidebars. Select a tab to make its note active; commands that refer to the current note act on that tab.

![The Tessera window with the file explorer on the left, a recipe note in the middle and linked panes on the right.](../media/window-overview.png)

| Part | Purpose |
| --- | --- |
| Ribbon | Column at the far left that switches the left sidebar between its views and opens the Manage menu |
| Left sidebar | Holds Files, Search, Bookmarks, Tags and Source control (when enabled) |
| Right sidebar | Holds panes such as Backlinks, Outgoing links, Calendar, Outline, File properties, All properties and Footnotes |
| Tab group | Holds tabs and the active view; splits create additional groups |
| Tab title bar | Header with the title and navigation above a tab's content |
| Status bar | Shows word count, indexing progress, feature status and the editing mode of the active note along the bottom |

## Use the ribbon

The ribbon has four parts, from top to bottom.

| Part | Behavior |
| --- | --- |
| View buttons | One button for each left sidebar view; the button of the view on show is highlighted |
| Graph view | Opens the graph |
| Manage | Opens a menu with Settings, Keyboard shortcuts, Themes, Command palette, Manage workspace layouts and Switch vault |

Click a view button to show that view in the left sidebar. Click the button of the view already on show to collapse the sidebar. Source control shows the number of changed files on its button. A tooltip names each button and its shortcut. Press <kbd>Up</kbd>, <kbd>Down</kbd>, <kbd>Home</kbd> or <kbd>End</kbd> to move between ribbon buttons once one has focus.

Plugins can add further buttons below Graph view. Drag a button to reorder it and right-click the ribbon to show or hide buttons; see [[navigating/ribbon|Ribbon]]. Built-in actions such as Create new note and Open quick switcher are commands in the palette, not ribbon buttons.

## Find a pane

1. Open `Recipes/House blend.md` in Northlight.
2. Open the command palette with <kbd>Cmd+Shift+P</kbd> in the Tessera keymap.
3. Run Outline: show outline to reveal the Outline pane.

Run Toggle left sidebar or Toggle right sidebar to change sidebar visibility. Toggle ribbon shows or hides the ribbon. Settings, General controls Show ribbon, Show tab title bar and Show status bar. Toggle zen mode hides the surrounding interface and both sidebars; running the command again restores the sidebars that were open.

## Related

- [[navigating/tabs|Tabs]]
- [[navigating/splits-and-panes|Splits and panes]]
