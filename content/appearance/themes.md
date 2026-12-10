---
title: "Themes and colors"
description: "Choose a theme from the card picker, set light or dark and pick an accent from named swatches."
order: 1
tags: [appearance, themes]
---

Themes change Tessera's colors and styling and the skins among them also change layout. Everything on this page lives in Settings, Appearance. The ribbon's Manage menu has a Themes item that opens Appearance at the theme picker.

![The appearance tab of the settings window.](../media/settings-appearance.png)

![The same window in the dark theme.](../media/window-overview-dark.png)

1. Open Settings, Appearance.
2. Under Color, choose a Base color scheme: Light, Dark or System.
3. Under Theme, hover a card with the mouse to preview that theme across the whole app.
4. Click the card to keep the theme. The kept card shows "In use".
5. Open a Northlight recipe and check its text, links and code colors.

## Check changes on the sample page

The top of Settings, Appearance shows a sample page titled "A note about reading". It has a paragraph, a link, a highlight, inline code, a footnote reference with a margin note, a "Primary" chip and a "Selected text" chip. The page reads the live theme, fonts, text size, line height and accent, so it changes as you adjust any of them or hover over a theme card. A theme can hide the sample page.

## Choose a theme

Each card in the Theme section is a miniature of the app drawn from the theme's own stylesheet. It shows the theme's window, sidebar and page colors, its text and accent colors, its heading font, its corner radius and the gap between panes. A theme that defines both color schemes shows both, split along a diagonal. The card for a skin also sketches the layout options that skin turns on: a margin column for margin notes, a bottom band for the readout status bar, colored dots for folder colors and a small square for the focus tile.

Cards are grouped by family. Each built-in card says "Light and dark", "Dark only" or "Light only" under its name, followed by the theme's description. Cards for vault themes show the author and version from the theme's manifest instead.

| Group | Themes | Schemes |
| --- | --- | --- |
| Tessera | Mosaic (the default), Vanilla, Warm paper, High contrast, Soft dusk, Border | Light and dark |
| Tessera | Editorial, Instrument (skins, like Mosaic) | Light and dark |
| Flexoki | Flexoki | Light and dark |
| GitHub | GitHub | Light and dark |
| GitHub | GitHub Dark Dimmed | Dark only |
| Catppuccin | Catppuccin (Latte in light, Mocha in dark) | Light and dark |
| Catppuccin | Catppuccin Frappé, Catppuccin Macchiato | Dark only |
| Bearded Arc | Bearded Arc, Bearded Arc Eolstorm, Bearded Arc Blueberry, Bearded Arc Eggplant, Bearded Arc Reversed | Dark only |
| Your themes | Folders and files from `.tessera/themes` in the vault | Per theme |
| From Obsidian config | Themes from `.obsidian/themes`, read-only | Per theme |

Mosaic is the default theme for new vaults and carries a "Default" badge. Vanilla is the plain Tessera look and follows Mosaic in the picker. A vault with saved settings keeps the theme it had. The three skins are described in [[appearance/built-in-skins|Built-in skins]]. Vault themes carry a "Vault theme" badge. The picker has a Reload themes button and the desktop app adds Open themes folder. The command palette has the same two actions as "Themes: reload themes" and "Themes: open themes folder". See [[appearance/custom-themes|Custom themes]] to write your own.

## Set light, dark or system

Base color scheme under Color has three buttons: Light, Dark and System. System follows the operating system. A theme that defines only one scheme forces it. While such a theme is selected or hovered, the buttons are disabled and the setting's description reads "The selected theme only has a dark variant, so it sets the scheme." (or "light").

## Set an accent

The accent row sets the color of links, selection, focus rings and primary buttons. It is called "Accent color" unless the active theme gives it another name. Mosaic calls it "Accent glaze", Editorial "Ink" and Instrument "Signal color".

The row holds these swatches, in order:

1. A theme-default swatch, labeled "From theme". It follows the selected theme's own accent and is selected when no accent is set.
2. A swatch for each named accent. With no theme presets, these are the eight stock colors: Violet, Blue, Teal, Green, Amber, Red, Pink and Slate. A theme that names its own presets replaces them; see [[appearance/built-in-skins|Built-in skins]].
3. A swatch labeled "Custom" that opens a color picker for any color.

Hover over a swatch to see its name. A reset button appears beside the row once an accent is set and the "From theme" swatch clears it. Tessera keeps text readable by limiting the lightness of a chosen accent and by choosing dark or white text on accent-colored buttons. The swatch shows the color Tessera applies, which can differ slightly from the one you picked.

## Related

- [[appearance/skins|Skins]]
- [[appearance/fonts|Fonts]]
- [[appearance/custom-themes|Custom themes]]
- [[appearance/css-snippets|CSS snippets]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/SETTINGS_SKINNING.md)
