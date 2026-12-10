---
title: "Skins"
description: "A skin is a theme with a Tessera manifest block that turns on layout options, bundled fonts and color modes."
order: 5
tags: [appearance, themes, skins]
---

A skin is a theme folder whose `manifest.json` carries a Tessera-only `tessera` block. The block can turn on layout options, ask for bundled fonts, declare which color schemes the stylesheet defines and name accent presets. The stylesheet itself sets colors, fonts and sizes through CSS variables, as any [[appearance/custom-themes|custom theme]] does. Tessera ships three skins: Mosaic (the default theme), Editorial and Instrument, described on [[appearance/built-in-skins|Built-in skins]].

## The tessera block

The manifest of a vault skin sits next to `theme.css` in `.tessera/themes/<Name>/`:

```json
{
  "name": "Northlight",
  "version": "1.0.0",
  "author": "Northlight Roastery",
  "tessera": {
    "layout": { "margin": "notes", "recede": "on" },
    "fonts": ["Newsreader", "JetBrains Mono"],
    "modes": ["light", "dark"],
    "accentLabel": "Ink",
    "accents": [
      { "name": "Plum", "color": "#7a3b8c" },
      { "name": "Ochre", "color": "#c27b00" }
    ]
  }
}
```

| Key | Meaning |
| --- | --- |
| `layout` | Layout options to turn on. See the Layout options table for allowed values. |
| `fonts` | Bundled font families the stylesheet uses, so Tessera loads them with the theme. Allowed names: Inter, Source Serif 4, Fira Code, JetBrains Mono, Newsreader, Instrument Sans, Commit Mono, Figtree and Bricolage Grotesque. |
| `modes` | The color schemes the stylesheet defines, `light` and `dark`. A theme with one mode forces that scheme. Leave the key out for both. |
| `accentLabel` | What Settings, Appearance calls the accent row, up to 24 characters. |
| `accents` | Named accent colors for the accent row. At most 12 entries, each with a `name` (up to 24 characters) and a `#rrggbb` `color`. Entries with a bad color or a duplicate name or color are dropped. |

Tessera ignores the `tessera` block for themes from `.obsidian/themes`, so those themes cannot set layout, fonts, modes or accents. Layout values come from closed lists, so an unknown key or value is dropped. Fonts outside the bundled list are dropped. A manifest larger than 64 KiB is ignored.

## Layout options

Every option has a fixed list of values. The first value is the default for an omitted option and gives the look without the option. Every option works with every theme, including Vanilla and Obsidian themes. The table gives each row's name in Settings, Appearance, Layout.

| Setting | Manifest key | Values | What the non-default value does |
| --- | --- | --- | --- |
| Margin notes | `margin` | `off`, `notes` | Sets footnotes and properties in a column beside the text when the pane is wide enough. |
| Search results | `searchResults` | `snippets`, `concordance` | Aligns the matched term of every search hit in one column. |
| Recede while typing | `recede` | `off`, `on` | Fades everything but the page while you type. |
| Command palette | `palette` | `list`, `index` | Sets the palette like a book index, with dotted leaders to each shortcut. |
| Focus tile | `focusTile` | `off`, `on` | Marks the element with keyboard focus with a small square and the selection of unfocused panes with a hollow one. |
| Status bar | `statusBar` | `standard`, `readout` | Turns the status bar into a band of live figures: cursor, counts, save age and key-to-paint latency. |
| Key legends | `keyLegends` | `off`, `on` | Shows each control's shortcut as a keycap while the Command key is held. |
| Rulers | `rulers` | `off`, `on` | Adds a character scale above the note and a heading ruler at its right edge. |
| Folder colors | `folderColor` | `off`, `on` | Gives each top-level folder a color that follows its notes into the explorer, tabs, lists, Git changes and the graph. |
| Graph nodes | `graphNodes` | `circle`, `square`, `ring` | Draws notes in the graph as filled circles, squares or hollow rings, sized by link count. |
| Graph mosaic | `graphMosaic` | `on`, `off` | `on` shows a Web and Mosaic toggle in the global graph. `off` hides the toggle. |
| Graph range rings | `graphRings` | `off`, `on` | Draws range rings around the current note in the local graph. |
| Diff hunks | `diffHunks` | `plain`, `cards` | Groups diff hunks into cards titled by the nearest Markdown heading, with the count of skipped unchanged lines between cards. |
| Start screen | `startScreen` | `standard`, `title-page`, `mosaic`, `console` | Chooses the screen shown when no vault is open. |

Graph mosaic is the one option that starts on, so every theme has the Web and Mosaic toggle. The toggle and the mosaic view are described in [[navigating/graph-view|Graph view]].

The ribbon keeps the same size and controls in every skin. Turn off Show ribbon in Settings, General to hide it.

## Override a layout option

Settings, Appearance, Layout has one row per option. Each select starts at "Theme setting" followed by the active theme's value, for example "Theme setting (notes)". Any other choice is your override and wins over every theme. A reset button appears beside an overridden row and returns it to the theme setting, so a later change of theme carries through. "Reset layout to theme settings" at the bottom of the section clears every override.

Overrides are stored in `.tessera/settings.json` under `appearance.layout` and also apply to Obsidian themes.

The command palette toggles the options that have two values:

| Command | Option |
| --- | --- |
| Appearance: toggle margin notes | Margin notes |
| Appearance: toggle concordance search results | Search results |
| Appearance: toggle recede while typing | Recede while typing |
| Appearance: toggle index command palette | Command palette |
| Appearance: toggle focus tile | Focus tile |
| Appearance: toggle status bar readout | Status bar |
| Appearance: toggle key legends | Key legends |
| Appearance: toggle rulers | Rulers |
| Appearance: toggle folder colors | Folder colors |
| Appearance: reset layout to theme settings | Clears all overrides |

A toggle stores an override only when the result differs from the theme's own value.

## Folder colors

When Folder colors is on, a "Colors by folder" row appears at the bottom of the Layout section in any theme. It lists each top-level folder with a dot, a select of nine named colors (Cobalt, Celadon, Verdigris, Ochre, Oxblood, Aubergine, Slate, Rose and Sienna) and a reset button. Without a choice, folders take colors in alphabetical order, each the first color not yet used. Choosing a color pins the folder to it and the reset button returns the folder to an automatic color.

## Start screen

The start screen is the screen shown when no vault is open. It follows the Start screen option: `standard` is the default screen, `title-page` sets it like a book, `mosaic` draws a thumbnail of each vault and `console` splits it into a gridded brand half with a readout row and a column of vaults and actions.

Before any vault opens, Tessera has no vault theme to read. It uses the layout from the last session and the colors and bundled fonts of the last active built-in theme, and starts in Mosaic on first launch. Tessera stores only the built-in theme's ID. Mosaic's styles are available at first paint and other built-in themes load their stylesheet from the app bundle. Vault themes and themes from `.obsidian/themes` use Vanilla colors and fonts on the start screen. Once a vault opens, that vault's theme replaces the start screen's.

## Recent commits strip

Every theme and skin shows a strip of recent commits at the bottom of the left sidebar's source control view in the desktop app. Skins restyle it and Folder colors colors each square by folder. See [[git-and-sync/recent-commits|Recent commits strip]].

## Vault title in the sidebar

While any layout option has a non-default value, the sidebar mounts the vault name and note count. The stylesheet shows it through the `--vault-title-display` token, for example `flex` or `block`. See [[appearance/custom-themes|Custom themes]] for tokens.

## Related

- [[appearance/built-in-skins|Built-in skins]]
- [[appearance/custom-themes|Custom themes]]
- [[appearance/themes|Themes and colors]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/SKINS.md)
