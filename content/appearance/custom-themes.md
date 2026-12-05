---
title: "Custom themes"
description: "Write a theme or skin as a folder in the vault: stylesheet, manifest fields, tokens and Obsidian compatibility."
order: 6
tags: [appearance, themes, skins]
---

A vault theme is a local CSS file that changes Tessera's style variables, with an optional manifest. Tessera reads its own theme folder and can read themes from an Obsidian configuration folder.

## Install a theme

1. Create `.tessera/themes/Northlight/` in the vault.
2. Save the CSS below as `theme.css` in that folder.
3. Run Themes: reload themes.
4. Open Settings, Appearance. Under Theme, the Northlight card sits in the Your themes group. Click it to use it.

```css
.theme-light {
  --bg-primary: #fffaf2;
  --text-normal: #342b24;
}
.theme-dark {
  --bg-primary: #211c18;
  --text-normal: #f0e7dd;
}
```

`theme.css` is required in a theme folder. A single file such as `.tessera/themes/northlight.css` also works, with no manifest. The picker uses the manifest's nonempty `name`, falling back to the folder name. Themes: open themes folder opens the location on desktop. Tessera also rereads themes when the window regains focus.

## Write the stylesheet

Declare colors in `.theme-light { ... }` and `.theme-dark { ... }` and values that do not depend on the scheme (fonts, sizes, radii) in `:root { ... }`. A theme sets variables and does not need to select app class names, so it keeps working when the app's markup changes.

The variables are the tokens declared in `src/styles/tokens.css`. These are the ones a theme sets most often:

| Token | What it controls |
| --- | --- |
| `--bg-primary`, `--bg-secondary`, `--bg-tertiary` | Page, sidebar and raised surface backgrounds |
| `--text-normal`, `--text-muted`, `--text-faint` | Text colors |
| `--accent`, `--text-accent` | Accent fill and link color |
| `--border`, `--border-strong` | Hairlines and strong borders |
| `--code-bg` | Code block background |
| `--chrome-bg` | Window background behind the panes |
| `--grout`, `--tile-radius`, `--tile-border` | Gap between panes, pane corner radius and pane edge |
| `--font-text`, `--font-interface`, `--font-mono`, `--font-heading` | Fonts for notes, the interface, code and headings |
| `--radius-m` | Standard corner radius |
| `--line-width` | Width of note text |

Skins use further groups of tokens: tab and sidebar styling, the recolorable ribbon (`--ribbon-icon`, `--ribbon-icon-active`, `--ribbon-indicator`, `--ribbon-badge-bg`, `--ribbon-badge-text`), margin notes, the command palette, search concordance, diff cards, the graph (`--gr-*`), the commit strip, folder colors (`--glaze-1` to `--glaze-9`), start screens, the settings window (`--settings-*`, `--swatch-*`) and toggles. The full list with defaults is in [SKINS.md](https://github.com/anilkeshwani/tessera/blob/main/docs/SKINS.md) in the repository and the settings window tokens are in [SETTINGS_SKINNING.md](https://github.com/anilkeshwani/tessera/blob/main/docs/SETTINGS_SKINNING.md). The ribbon's size, button height and icon size are fixed, so no token changes them.

## Add a manifest

An optional `manifest.json` next to `theme.css` carries the theme's author and version, which the picker shows on the card and a `tessera` block. The `name` field sets the display name. The folder name remains the saved theme key.

```json
{
  "name": "Northlight",
  "version": "1.0.0",
  "author": "Northlight Roastery",
  "tessera": {
    "layout": { "margin": "notes" },
    "fonts": ["Figtree"],
    "modes": ["light", "dark"]
  }
}
```

The `tessera` block turns the theme into a skin. Its keys are `layout`, `fonts`, `modes`, `accentLabel` and `accents` and [[appearance/skins|Skins]] lists every layout option with its allowed values. Obsidian ignores the block. Tessera ignores it too for themes in `.obsidian/themes`.

## Understand the layers

Base styles supply tokens, one selected theme overrides them and enabled snippets add their rules afterward. A user's font and accent choices in Settings, Appearance take precedence for those values and layout overrides win over the theme's `layout`. Note `cssclasses` gives your rules a per-note target.

## Read third-party themes

Tessera reads `.obsidian/themes/<name>/theme.css` without writing to that folder and lists those themes in the From Obsidian config group. Its compatibility layer aliases the common Obsidian variable names (`--background-primary`, `--text-normal`, `--interactive-accent`, the `--color-base-*` ramp and others) to Tessera tokens. A stylesheet that declares one of those names drives the Tessera token behind it, so a theme that only sets variables works in Tessera. Selectors tied to another app's HTML structure may have no effect, so compatibility is partial.

## Stay within the safety limits

A vault theme comes from files anyone could have written, so Tessera limits what it can do.

- Themes cannot fetch remote stylesheets, fonts or images. Tessera removes `@import` and resource-loading declarations before applying CSS and shows a notice when it removes something.
- Layout values come from closed lists. Unknown keys and values are dropped.
- Fonts are limited to the bundled families. A theme cannot load a font from the network or from the vault.
- Tessera ignores a manifest larger than 64 KiB and refuses a stylesheet larger than 4 MiB.

## Identify bundled palettes

| Palette family | Recorded license |
| --- | --- |
| Flexoki, GitHub, Catppuccin | MIT |
| Bearded Arc variants | GPL-3.0 |

Tessera's theme files map palette values into its own CSS tokens. Bundled fonts and their licenses are listed on the [[appearance/fonts|fonts]] page.

## Related

- [[appearance/skins|Skins]]
- [[appearance/built-in-skins|Built-in skins]]
- [[appearance/css-snippets|CSS snippets]]
- [[appearance/fonts|Fonts]]
- [[reference/vault-compatibility|Vault compatibility]]
