---
title: Finding things
description: Find Northlight notes by file name, content, tag and folder in Tessera 0.1.0.
order: 3
---

The quick switcher opens a known note by name. Vault search finds text across Northlight's notes and accepts operators that narrow the results. Use the recipe and supplier notes from the previous stop.

<video controls muted playsinline preload="metadata" width="1280" height="800" style="width:100%;height:auto"><source src="media/finding-things.webm" type="video/webm"><source src="media/finding-things.mp4" type="video/mp4"></video>

1. Press <kbd>Cmd</kbd>+<kbd>P</kbd>, type `Brew` and choose the recipe. The switcher matches file names and aliases, with recent files listed when the query is empty. You do not need to expand the recipe's folder first.
2. Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> to open vault search. Search for `Northlight` to find the tasting sentence in the recipe. Select a result to open its note at the match.
3. Search for `tag:#recipe`. The tag you added to the recipe makes it a match even if its file name changes. Search for `path:recipes` to limit the results by their folder path.
4. Open the recipe and press <kbd>Cmd</kbd>+<kbd>F</kbd>. Search for `grind` to find text inside that note. This find panel searches the active file.
5. Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> to open the command palette. Search for `Graph view: Open graph view`, then run it for the next stop.

Vault search ranks results by relevance and ignores accents in ordinary words. Quoted phrases and regular expressions have their own matching rules, so use a plain word first when exploring an unfamiliar vault.

Continue with [[tour/the-graph|The graph]].

See [[navigating/index|Navigating]] in the 0.1.0 manual.

[Release source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/src/core/keybindings/defaults.ts)
