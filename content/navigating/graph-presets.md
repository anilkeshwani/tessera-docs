---
title: "Graph presets"
description: "Save graph filters, colors and layout under a name, switch between presets, set defaults and share presets as JSON."
order: 18
tags: [graph]
---

A graph preset saves the options of a graph under a name: filters, ordered color groups, display settings, forces, hidden link types and, for a local graph, depth and link directions. A preset can also keep the camera and the pinned node positions.

1. Open the global graph and set its filters, for example the search `path:Recipes`.
2. Open the Graph settings pane and find the Presets section at its top.
3. Click Save as new, enter `Recipes only` and click Save.
4. Change the filters, then choose `Recipes only` in the preset picker to return to the saved state.

## Where the controls are

The Presets section is the first section of the Graph settings pane. It holds a picker, a Preset actions button (the ellipsis), a status line, an Include layout checkbox and the buttons Save as new and Update.

The graph itself has an ellipsis button named Graph presets in its top corner. It opens the same menu as Preset actions. Right-clicking the graph's settings button shows Show graph settings followed by the same entries.

The picker lists the saved presets for that kind of graph. Its label reads Unsaved settings when the graph matches no preset and adds "(modified)" after the name of a preset that the graph has drifted from. The status line says Saved preset, Built-in preset, Unsaved changes or Save these settings as a preset.

## Save and update a preset

Save as new asks for a name and creates a preset from the settings the graph has now. Update replaces the selected preset with the current settings and the button is enabled only when the selected preset is one you saved and the graph has changed from it.

Check Include layout before you save or update to capture the camera and the pinned node positions. Applying such a preset moves the pinned nodes toward their saved positions; other nodes keep their positions and settle through the graph's incremental layout. A preset without layout applies only the options.

## Preset actions

The Preset actions menu and the graph's Graph presets menu share these entries.

| Entry | Effect |
| --- | --- |
| Apply preset... | Opens a picker named "Apply graph preset"; the active preset is marked "(active)" |
| Save as new | Saves the current settings under a new name |
| Update | Replaces the selected preset with the current settings |
| Rename | Renames the selected preset |
| Duplicate | Copies the selected preset as "<name> copy" and applies the copy |
| Delete | Deletes the selected preset after confirmation; open graph tabs keep their settings |
| Set as default for new global graph tabs | Makes the selected preset the starting preset for global graphs (the entry reads "local" in a local graph) |
| Reset to defaults | Applies the built-in Notes only preset to the graph |
| Export preset... | Shows the saved preset as JSON |
| Import preset... | Adds a preset from pasted JSON |

Update, Rename and Delete are disabled for the built-in presets.

## Built-in presets

Three read-only presets are always listed.

| Preset | Shows |
| --- | --- |
| Everything | Tags, attachments, unresolved links and orphans |
| Notes only | Existing notes, without attachments or orphans |
| Tags and notes | Notes only plus tags |

Save as new or Duplicate makes an editable copy of any of them. The graph has no recency filter, so there is no Recent preset.

## Defaults and open tabs

Global and local graphs have separate defaults and separate preset lists. A new graph tab starts from the default preset for its kind, if you set one. Updating a default preset affects future tabs only. Open tabs keep their own settings until you apply a preset to them.

Each graph tab saves its preset and a complete snapshot of its options in the workspace, so unsaved changes survive even if the preset is edited or deleted later. A tab also saves its camera and pinned nodes regardless of Include layout, which controls only what a reusable preset captures. The Web and Mosaic toggle is not part of presets or saved tabs (see [[navigating/graph-view|Graph view]]).

Presets and default choices live in `.tessera/graph-presets.json` in the vault. Applying a preset does not rewrite that file. Saving, updating, renaming, duplicating, importing, deleting and changing a default do.

## Export and import

Export preset... opens a dialog titled "Export graph preset" with the saved preset as JSON. Click Copy to clipboard or select the text and copy it with the keyboard. The export uses the saved version, so update a modified preset first to export its current settings.

Import preset... opens "Import graph preset". Paste the JSON and click Import. Import adds a copy with its own ID to this vault. If the preset is for the other kind of graph, a notice says so and the graph keeps its settings. Import checks the version, scope and value types, drops unknown keys and bounds numeric values. Group colors must contain six hex digits. Invalid input stays in the dialog with an error message.

| Limit | Value |
| --- | --- |
| Presets per vault | 100 |
| Groups per preset | 64 |
| Hidden link types per preset | 256 |
| Pinned nodes per preset | 25,000 |
| Characters per query | 4,096 |
| Characters per imported JSON document | 4,000,000 |
| Characters in the vault's preset file | 8,000,000 |

## Commands

These commands act on the graph last selected in the Graph settings pane. The picker works with the keyboard.

| Command | Effect |
| --- | --- |
| Graph: apply preset... | Opens the preset picker |
| Graph: save current settings as preset | Asks for a name and saves |
| Graph: next preset | Applies the next preset in the list |
| Graph: previous preset | Applies the previous preset in the list |

## Related

- [[navigating/graph-view|Graph view]]
- [[navigating/search|Search]]
- [[editing/typed-links|Typed links]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/GRAPH_PRESETS.md)
