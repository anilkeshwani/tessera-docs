---
title: Writing and linking
description: Connect a Northlight daily note to Harbor coffee with a wikilink and an embedded Terms section.
order: 2
---

A wikilink connects a daily note to the supplier behind an order. An embed displays the supplier's Terms section inside the daily note.

<video controls muted playsinline preload="metadata" poster="media/writing-and-linking-poster.jpg" width="1280" height="800" style="width:100%;height:auto"><source src="media/writing-and-linking.webm" type="video/webm"><source src="media/writing-and-linking.mp4" type="video/mp4"></video>

1. Open `Daily/2026-12-04.md`. Press <kbd>Cmd</kbd>+<kbd>K</kbd>, then <kbd>M</kbd> to switch to source mode.
2. Go to the end of the note. Add a heading, `## Sample request`, followed by a blank line.
3. Type `Supplier: [[Harbor` and pause at the matching suggestion. Press <kbd>Enter</kbd> to complete the link to Harbor coffee.
4. Add `![[Harbor coffee#Terms]]` on a separate line. Press <kbd>Cmd</kbd>+<kbd>K</kbd>, then <kbd>M</kbd> to return to live preview. Scroll to the end of the note to read the embedded terms.
5. Press <kbd>Cmd</kbd>+<kbd>P</kbd> and open `Harbor coffee`. Collapse **Properties** to read the same Terms section in the supplier note.

The link and embed point to the existing supplier note. Keep purchasing terms there so daily notes can refer to the same information.

Continue with [[tour/finding-things|Finding things]].

See [[editing/index|Editing]] for the manual.

[Editor shortcut source](https://github.com/anilkeshwani/tessera/blob/main/src/core/keybindings/defaults.ts).
