---
title: "Custom themes"
description: "Install local CSS themes and understand compatibility limits."
order: 4
---

A vault theme is a local CSS file that changes Tessera's style variables. Tessera reads its own theme folder and can read themes from an Obsidian configuration folder.

## Install a theme

1. Create `.tessera/themes/Northlight/` in the vault.
2. Save the CSS below as `theme.css` in that folder.
3. Run Themes: reload themes.
4. Open Settings, Themes and select the Northlight card, which appears under Your themes with a Vault theme badge.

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

An optional `manifest.json` supplies a display name, version and author. A single file such as `.tessera/themes/northlight.css` also works. Themes: open themes folder opens the location on desktop only. Tessera also re-reads theme files when the window regains focus.

## Understand the layers

Base styles supply tokens, a compatibility layer aliases Obsidian-style variable names to them, one selected theme overrides them and enabled snippets add their rules afterward. Font and accent choices made in Settings, Appearance take precedence for those values. Note `cssclasses` gives your rules a per-note target.

## Read third-party themes

Tessera reads `.obsidian/themes/<name>/theme.css` without writing to that folder. Its compatibility layer maps common color, spacing and font variables. Selectors tied to another app's HTML structure may have no effect, so compatibility is partial.

Themes cannot fetch remote stylesheets, fonts or images. Tessera removes `@import` rules and declarations that load resources before applying CSS, except `url()` values that hold a `data:` URL.

## Identify bundled palettes

| Palette family | Recorded license |
| --- | --- |
| Flexoki, GitHub, Catppuccin | MIT |
| Bearded Arc variants | GPL-3.0 |

Tessera's theme files map palette values into its own CSS tokens. Bundled fonts and their licenses are listed on the fonts page.

## Related

- [[appearance/css-snippets|CSS snippets]]
- [[appearance/fonts|Fonts]]
- [[reference/vault-compatibility|Vault compatibility]]
