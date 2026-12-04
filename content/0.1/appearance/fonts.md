---
title: "Fonts and text"
description: "Choose bundled or installed fonts and adjust note text."
order: 2
---

Settings, Appearance controls separate fonts for the interface, note text and code. Each role starts at System default so the theme or system can supply its font.

1. Open Settings, Appearance.
2. Choose Source Serif 4 for Text font.
3. Choose Fira Code for Monospace font.
4. Open `Reading/Roasting handbook.md` and adjust Font size and Line height.

## Choose a font

| Font | Roles | License |
| --- | --- | --- |
| Inter | Interface and text | SIL Open Font License 1.1 |
| Source Serif 4 | Text | SIL Open Font License 1.1 |
| Fira Code | Monospace | SIL Open Font License 1.1 |
| JetBrains Mono | Monospace | SIL Open Font License 1.1 |

Bundled fonts load from the app when used. They do not contact a font service. Custom accepts a CSS font-family list for fonts available to your system.

## Control code appearance

Font ligatures is on by default. Turn it off to keep programming symbol pairs separate in fonts that support ligatures.

## Adjust reading width

Readable line length limits note text width. Font size defaults to 16 pixels and Line height defaults to 1.6. Show inline title displays an editable file-name heading at the top of the note. An explicit font choice overrides the theme's font for that role.

## Related

- [[0.1/appearance/themes|Themes]]
- [[0.1/appearance/css-snippets|CSS snippets]]
- [[0.1/reference/settings|Settings]]
