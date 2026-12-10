---
title: "Built-in skins"
description: "What Mosaic, Vanilla, Editorial and Instrument change: fonts, layout options, accent presets and start screens."
order: 2
tags: [appearance, themes, skins]
---

Tessera ships three skins, Mosaic, Editorial and Instrument, next to the plain theme Vanilla. Mosaic is the default theme for new vaults. A vault with saved settings keeps the theme it had. Each skin is a theme with a manifest that turns on layout options, so everything it changes can also be switched per option in Settings, Appearance, Layout. See [[appearance/skins|Skins]] for how options and overrides work. The four appear in the Tessera group of the theme picker, with Vanilla after Mosaic, and define both light and dark schemes.

| | Mosaic (default) | Vanilla | Editorial | Instrument |
| --- | --- | --- | --- | --- |
| Look | Rounded tiles on grout | Standard Tessera look | One sheet of warm paper | Flat panels, hairlines, amber signal |
| Note text | Figtree | System font | Newsreader | Instrument Sans |
| Code | JetBrains Mono | System monospace font | JetBrains Mono | Commit Mono |
| Layout options on | Folder colors, Graph nodes (Square), Diff hunks (Cards), Start screen (Mosaic) | None (Graph mosaic is on in every theme) | Margin notes, Search results (Concordance), Recede while typing, Command palette (Index), Start screen (Title page), Graph nodes (Ring) | Focus tile, Status bar (Readout), Key legends, Rulers, Graph nodes (Square), Graph range rings, Start screen (Console) |
| Accent row name | Accent glaze | Accent color | Ink | Signal color |

## Vanilla

Vanilla is the original Tessera look: system fonts, softly rounded panels and a violet accent. It sets no layout options except the Web and Mosaic toggle in the global graph, which every theme has. The accent row offers the eight stock colors. A stored empty `appearance.themeName` selects Vanilla, and importing Obsidian settings selects Vanilla when Obsidian saved its plain theme.

## Editorial

Editorial sets notes in Newsreader on warm paper with ultramarine links and a margin for annotations. Its manifest asks for Newsreader and JetBrains Mono.

- Margin notes put footnotes and properties beside the text when the pane is wide enough.
- Search results use the concordance layout, which aligns every match in one column.
- Recede while typing fades the interface around the page while you type.
- The command palette uses the index layout, with dotted leaders between commands and shortcuts.
- Graph notes draw as hollow rings.
- The start screen is the title page, set like a book.
- Panes have no gap and square corners and the sidebar shows the vault name above the note count. The navigation text uses the note font.
- The accent row is called "Ink" and offers Plum, Oxblood, Viridian, Graphite and Ochre, with each name written under its swatch.

## Instrument

Instrument pairs graphite and aluminum surfaces with an amber signal color, square panes and a dark readout band. Instrument Sans carries the interface and notes and Commit Mono carries code and measurements.

- Focus tile marks keyboard focus with a filled square.
- The status bar becomes a readout band with cursor figures, counts, save age and key-to-paint latency.
- Key legends show shortcut keycaps while the Command key is held.
- Rulers add a character scale above the note and a heading ruler at its right edge.
- Graph notes draw as squares and the local graph draws range rings around the current note.
- The start screen is the console: a gridded brand panel with a readout row beside a column of vaults and actions.
- The accent row is called "Signal color" and offers Rose, Vermilion, Green, Sky and Violet. The signal color drives the focus tile and the readout.

## Mosaic

Mosaic is the default theme. It pairs porcelain tiles and celadon chrome with cobalt accents. Figtree carries the interface and notes, Bricolage Grotesque sets headings and JetBrains Mono sets code. Panes are rounded tiles with an 8 px gap.

- Folder colors give each top-level folder one of nine colors that follows its notes into the explorer, tabs, lists, Git changes and the graph. The Layout section lists each folder with a select to assign it a color; see [[appearance/skins|Skins]].
- Graph notes draw as squares. The global graph's Mosaic view settles the nodes into one patch of tiles per top-level folder, as in every theme; see [[navigating/graph-view|Graph view]].
- Diff cards group each diff hunk under its nearest Markdown heading and separate cards with the number of unchanged lines skipped.
- The recent-commit strip colors each square by the folder the commit touched most; see [[git-and-sync/recent-commits|Recent commits strip]].
- The start screen is the mosaic: a thumbnail of each vault drawn in the folder colors.
- The accent row is called "Accent glaze" and offers Slate, Verdigris, Celadon, Ochre, Oxblood, Aubergine and Rose.

## Change a skin

Settings, Appearance, Fonts overrides a skin's fonts, the Layout rows override its options and the accent row overrides its accent. To change a skin's colors, copy its folder into the vault under a folder name and manifest name of your own and edit it, as [[appearance/custom-themes|Custom themes]] describes. The copyable folders are in `docs/skins/` in the [Tessera repository](https://github.com/anilkeshwani/tessera/tree/main/docs/skins).

## Related

- [[appearance/skins|Skins]]
- [[appearance/themes|Themes and colors]]
- [[appearance/fonts|Fonts and text]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/SKINS.md)
