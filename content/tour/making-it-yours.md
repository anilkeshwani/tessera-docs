---
title: Making it yours
description: Set a theme, adjust text and inspect keyboard shortcuts for Northlight in Tessera 0.1.0.
order: 7
---

Appearance settings change how Northlight looks while its notes stay Markdown files. Tessera 0.1.0 includes light and dark modes, built-in themes and editable keyboard shortcuts. Choose the text settings you want before adding more notes.

<video controls muted playsinline preload="metadata" width="1280" height="800" style="width:100%;height:auto"><source src="media/making-it-yours.webm" type="video/webm"><source src="media/making-it-yours.mp4" type="video/mp4"></video>

1. Open `Reading list.md` so you have some text to read while adjusting the app. Add another item about roast development to make the line spacing and font easier to judge.
2. Press <kbd>Cmd</kbd>+<kbd>,</kbd> to open Settings, then select **Appearance**. Choose a built-in theme such as **Warm paper** or **High contrast**. A theme with both color schemes follows the app's base color scheme; a dark-only theme uses dark mode.
3. Adjust the accent and text font settings. **System default** uses the system font stack. Bundled fonts load from the app when selected, without a font download from the network.
4. Press <kbd>Cmd</kbd>+<kbd>K</kbd>, then <kbd>Cmd</kbd>+<kbd>S</kbd> to open the shortcut editor. Search for `Open quick switcher` and inspect its binding.
5. Use key recording to inspect a key sequence. Read any conflict warning before assigning a shortcut you already use for another command. Custom rules are saved in `.tessera/keybindings.json` inside the vault.

You can also add user themes and CSS snippets. Tessera sanitizes their CSS and blocks remote resource loads. Start with the built-in choices while learning the app, then use the [[appearance/index|appearance manual]] for the settings you want to change.

See [[appearance/index|Appearance]] in the 0.1.0 manual.

[Release source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/src/features/core/settings/appearanceTab.tsx)
