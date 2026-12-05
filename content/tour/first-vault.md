---
title: First vault
description: Create a Northlight vault and organize its first Markdown notes in Tessera 0.1.0.
order: 1
---

A vault gives Northlight one folder for its Markdown notes and attachments. Tessera opens that folder directly on macOS, so you can also reach the files in Finder. Use an empty vault for this walkthrough.

<video controls muted playsinline preload="metadata" width="1280" height="800" style="width:100%;height:auto"><source src="media/first-vault.webm" type="video/webm"><source src="media/first-vault.mp4" type="video/mp4"></video>

1. Open Tessera and choose **Create new vault**. In the **New vault** dialog, enter `Northlight`, then choose **Create**. To use a folder you already prepared, choose **Open folder as vault** instead.
2. Right-click the empty area in the file explorer, choose **New folder** and name it `recipes`. Repeat from the empty area to create `suppliers` and `meetings` at the vault root. These folders separate brewing instructions from purchasing records and meeting notes.
3. Right-click the empty area and choose **New note**. In the note's explorer context menu, choose **Rename**, enter `Reading list` and press <kbd>Enter</kbd>. Tessera adds the `.md` extension.
4. Write `# Reading list` followed by a blank line and `- Read about washed coffee processing.` This is invented material for the tour.
5. Right-click the note and choose **Reveal in Finder**. The file sits inside Northlight as an ordinary Markdown document.

Tessera keeps its own vault configuration in `.tessera/`. Your note text stays in the Markdown files. Folders organize the files without changing their format, and the explorer also supports moving and manually ordering them.

Continue with [[tour/writing-and-linking|Writing and linking]] to add a recipe and connect it to a supplier.

See [[getting-started/index|Getting started]] in the 0.1.0 manual.

[Release source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/src/ui/StartScreen.tsx)
