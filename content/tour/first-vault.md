---
title: First vault
description: Open the Northlight coffee roastery folder and explore its recipes, daily notes and planning canvas.
order: 1
---

Northlight keeps its recipes, suppliers and working notes in one folder. Open the prepared folder as a vault to explore a coffee roastery's connected notes.

<video controls muted playsinline preload="metadata" poster="media/first-vault-poster.jpg" width="1280" height="800" style="width:100%;height:auto"><source src="media/first-vault.webm" type="video/webm"><source src="media/first-vault.mp4" type="video/mp4"></video>

1. If another vault is open, press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> and run **Switch vault**.
2. Choose **Open folder as vault** and select the prepared Northlight folder. The video uses a temporary copy with its own Git history.
3. Press <kbd>Cmd</kbd>+<kbd>P</kbd>, type `House blend` and press <kbd>Enter</kbd>. Collapse **Properties** to give the recipe more room.
4. Use the switcher to open `2026-12-04`. The daily note connects production tasks to suppliers and tasting plans.
5. Open `roastery-planning` through the switcher. The canvas places the blend, supplier and packaging notes beside the decisions they inform.

The explorer lists Northlight's folders and files. Notes remain Markdown files inside that folder; the canvas uses a separate `.canvas` file.

Continue with [[tour/writing-and-linking|Writing and linking]].

See [[getting-started/index|Getting started]] for the manual.

[Folder picker source](https://github.com/anilkeshwani/tessera/blob/main/src/ui/StartScreen.tsx) and [canvas file model](https://github.com/anilkeshwani/tessera/blob/main/src/features/canvas/model.ts).
