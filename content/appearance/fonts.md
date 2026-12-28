---
title: "Fonts and text"
description: "Choose bundled or installed fonts for the interface, notes and code and adjust note text size and line height."
order: 3
tags: [appearance, fonts]
---

Settings, Appearance controls separate fonts for the interface, note text and code. Each role starts at System default, so the theme or the system supplies its font. Under Mosaic, the default theme, that means Figtree for the interface and notes and JetBrains Mono for code. Vanilla uses the system fonts.

1. Open Settings, Appearance.
2. Under Fonts, choose Source Serif 4 for Text font.
3. Choose Fira Code for Monospace font.
4. Under Text, adjust Font size and Line height. Close Settings to check `Reading/Roasting handbook.md`.

Each font row shows a sample line set in the chosen font and a reset button appears once a role has a choice. The Interface font covers menus, sidebars and settings. The Text font covers note text in reading and editing views and the Monospace font covers code blocks, inline code and source mode.

## Choose a font

Each select lists System default, the bundled fonts for that role and Custom.

| Font | Roles | License |
| --- | --- | --- |
| Inter | Interface and Text | SIL Open Font License 1.1 |
| Source Serif 4 | Text | SIL Open Font License 1.1 |
| Fira Code | Monospace | SIL Open Font License 1.1 |
| JetBrains Mono | Monospace | SIL Open Font License 1.1 |
| Newsreader | Text and Interface | SIL Open Font License 1.1 |
| Instrument Sans | Interface and Text | SIL Open Font License 1.1 |
| Commit Mono | Monospace | SIL Open Font License 1.1 |
| Figtree | Interface and Text | SIL Open Font License 1.1 |
| Bricolage Grotesque | Interface and Text | SIL Open Font License 1.1 |

Bundled fonts ship inside the app and load on first use. A family's stylesheet loads when a setting or the active theme asks for it and the browser fetches a font file only when text in that family is rendered. No font service is contacted. A skin can request bundled fonts in its manifest (see [[appearance/skins|Skins]]) and an explicit font choice here overrides the theme's font for that role.

Custom shows a field that accepts a CSS font-family list, such as `"Iowan Old Style", Georgia, serif`, for fonts installed on your system. Instrument Sans, Bricolage Grotesque and Commit Mono have no italic style.

## Control code appearance

Font ligatures is on by default. It joins symbol pairs such as `=>` and `!=` in fonts that have programming ligatures, Fira Code and JetBrains Mono among the bundled ones. Turn it off to keep the pairs separate. Commit Mono has no programming ligatures, so the setting does not change it.

## Adjust note text

Under Text, Font size is a slider from 12 to 24 pixels. It defaults to 13 pixels on desktop, the size of sidebar text, and to 16 pixels on phones and tablets. Line height is a slider from 1.2 to 2 and defaults to 1.6. Readable line length limits the width of note text. Show inline title displays the file name as an editable heading at the top of a note.

## Related

- [[appearance/themes|Themes and colors]]
- [[appearance/skins|Skins]]
- [[appearance/css-snippets|CSS snippets]]
- [[reference/settings|Settings]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/THIRD_PARTY_THEMES_AND_FONTS.md)
