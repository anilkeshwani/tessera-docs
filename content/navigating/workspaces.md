---
title: "Workspaces"
description: "Save and restore a named arrangement of tabs and panes."
order: 13
---

Workspaces saves an arrangement of tabs and panes under a name. Enable Workspaces under Settings, Feature toggles and reopen the vault before using its commands.

1. Open a recipe and its supplier in separate groups.
2. Reveal Backlinks or another pane you use while tasting.
3. Run Workspaces: Save workspace layout.
4. Enter `Northlight tasting desk` and choose Save.

## Restore an arrangement

Run Workspaces: Load workspace layout and select the saved name. The saved arrangement replaces the visible workspace layout. Note files remain in their vault folders.

## Manage saved layouts

Run Workspaces: Manage workspace layouts to load, rename or delete a saved arrangement. Save current layout in that dialog stores the arrangement you have open. Saving with an existing name asks before replacing it. Deleting asks for confirmation.

Tessera stores saved layouts in `.tessera/workspaces.json` and the live layout in `.tessera/workspace.json`. Built-in Sync skips every `.tessera/workspace*.json` file, so each device keeps its own saved layouts.

## Related

- [[navigating/splits-and-panes|Splits and panes]]
- [[navigating/tabs|Tabs]]
- [[git-and-sync/sync|Sync]]
