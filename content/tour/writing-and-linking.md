---
title: Writing and linking
description: Connect Northlight recipe and supplier notes with wikilinks and an editable embed in Tessera 0.1.0.
order: 2
---

Links connect Northlight's recipes to the notes that explain them. Create a recipe and a supplier note, then show the supplier's text inside the recipe with an embed.

<video controls muted playsinline preload="metadata" width="1280" height="800" style="width:100%;height:auto"><source src="media/writing-and-linking.webm" type="video/webm"><source src="media/writing-and-linking.mp4" type="video/mp4"></video>

1. Right-click `suppliers` in the explorer and choose **New note**. Choose **Rename** from the note's context menu, enter `Cedar supplier` and press <kbd>Enter</kbd>. Tessera adds `.md`. Write `# Cedar supplier`, a blank line and `Ask for the next harvest sample.` Cedar is a fictional supplier for this walkthrough.
2. Right-click `recipes`, choose **New note** and rename the note by entering `Brew recipe`. Write `# Brew recipe`, a blank line and `Use a medium grind for the Northlight tasting.` Add `#recipe` on a separate line so the next stop has a tag to find.
3. Add `Supplier: [[Cedar supplier]]` to the recipe. When you type the opening brackets and part of the name, autocomplete offers matching notes. Choose the supplier note to complete the link.
4. On a separate line, add `![[Cedar supplier]]`. In live preview, the embed displays the supplier note's content inside the recipe.
5. Click the embed's **Edit** button, change the sample request and choose **Done**. Open `Cedar supplier.md` to see the same change in its source note.

An embed edits the source note, so changes also appear wherever that note is used. A normal link gives the reader a route to the note without displaying its full contents.

Continue with [[tour/finding-things|Finding things]].

See [[editing/index|Editing]] in the 0.1.0 manual.

[Release source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/FEATURE_LIST.md)
