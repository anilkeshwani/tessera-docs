---
title: "Ribbon"
description: "Switch the left sidebar view, open the graph, reach settings and arrange the buttons on the strip at the window's left edge."
order: 4
tags: [navigating, interface]
---

The ribbon is the strip of icon buttons at the window's left edge. It switches the view shown in the left sidebar and gives access to the graph, plugin actions and a Manage menu. It is 48 px wide with 20 px icons in every theme and skin; skins recolor it but cannot move or resize it. You choose the order of its buttons and which ones show.

## Switch the left sidebar view

Each view button stands for one left sidebar view. The default order is Files, Search, Bookmarks, Tags and, in the desktop app, Source control, followed by views that plugins add.

1. Click Search to show the search view in the left sidebar.
2. Click Search again to collapse the sidebar.
3. Click Files to open the sidebar with the file explorer.

The button of the shown view carries a bar at its leading edge. The left sidebar head names the view it shows. Source control carries a badge with the number of changed files (shown as 99+ above 99). The recent-commits strip is covered under [[git-and-sync/recent-commits|Recent commits strip]].

## Buttons from top to bottom

| Button | What it does |
| --- | --- |
| View buttons | Show Files, Search, Bookmarks, Tags or Source control; click the shown view to collapse the sidebar. |
| Graph view | Opens the global graph in the workspace. <kbd>Cmd</kbd>-click opens it in a new tab. It appears while the Graph view feature is on. |
| Plugin actions | Buttons that plugins register, in their order. |
| Toggle left sidebar | Collapses or expands the left sidebar. It is hidden by default; when shown, it sits directly above Manage. |
| Manage | Opens the Manage menu at the foot of the strip. |

Hover a button for its tooltip. It names the view and adds the first shortcut of the command that shows it, for example Files with <kbd>Cmd+Shift+E</kbd>.

## Manage menu

| Item | Result |
| --- | --- |
| Settings | Opens Settings. |
| Keyboard shortcuts | Opens the shortcut editor. |
| Themes | Opens Settings, Appearance at the theme picker. |
| Command palette | Opens the [[navigating/command-palette|command palette]]. |
| Manage workspace layouts | Opens the layout manager; while Workspaces is off, it explains how to turn the feature on. |
| Switch vault | Opens the vault chooser. |

Each item shows its shortcut when it has one.

## Use the ribbon from the keyboard

The ribbon is one tab stop. Tab moves focus onto it, landing on the shown view's button. <kbd>Up</kbd> and <kbd>Down</kbd> move between buttons and wrap around and <kbd>Home</kbd> and <kbd>End</kbd> jump to the first and the last button. <kbd>Enter</kbd> or <kbd>Space</kbd> presses the focused button. The ribbon is announced as a vertical toolbar named Ribbon and the shown view's button is marked as pressed.

## Reorder and hide buttons

View buttons, Graph view and plugin actions form one list that you arrange. Manage stays at the foot of the strip.

- Drag a button to a new position. A line marks where it will land, and <kbd>Esc</kbd> cancels the drag. On a touch screen, press and hold the button before dragging.
- Focus a button and press <kbd>Option+Up</kbd> or <kbd>Option+Down</kbd> to move it one place.
- Right-click the ribbon to open its menu. Press <kbd>Shift+F10</kbd> to open the menu for the focused button.

| Menu item | Result |
| --- | --- |
| Hide, Move up, Move down | Act on the button you right-clicked. |
| One row per button | Shows or hides that button. A check mark means it shows. |
| Sidebar toggle | Shows or hides the Toggle left sidebar button above Manage. |
| Reset ribbon | Restores the default order, shows every button and hides the sidebar toggle. |
| Hide ribbon | Hides the whole strip. |

Hiding a view's button leaves the view open and reachable from the command palette. Order and visibility are saved in the vault. With the ribbon hidden, the left sidebar's pane tabs follow the same order.

## Hide the ribbon

Run Toggle ribbon from the command palette or the View menu, choose Hide ribbon in the ribbon's menu or turn off Show ribbon under Settings, General, Window. Toggle ribbon shows it again. With the ribbon hidden, the left sidebar head shows its row of pane tabs again instead of a view title, a collapse button appears in that head and a panel button at the top left of the editor area reopens a collapsed sidebar. The actions that are not ribbon buttons stay reachable elsewhere: New note, the quick switcher, the command palette, today's daily note, random note, record audio, sync and workspace layouts also live in the Files pane header, the tab bar, the native File, Go and View menus, a note's More options menu, the status bar and the palette.

## Related

- [[navigating/splits-and-panes|Splits and panes]]
- [[navigating/pane-icons|Pane icons]]
- [[navigating/graph-view|Graph view]]
- [[appearance/skins|Skins]]

[Ribbon controls source](https://github.com/anilkeshwani/tessera/blob/main/src/ui/shell/ribbonModel.ts)
