---
title: "Combine and extract notes"
description: "Move a selection or section into a note and merge notes with link updates."
order: 16
---

Note composer splits a note into smaller notes or appends one note to another. These actions change note files.

## Extract a selection

1. Open `Meetings/Tasting review.md` in an editing mode.
2. Select the paragraph about the House blend recipe.
3. Run Note composer: Extract current selection.
4. Choose an existing note, which receives the text at its end, or enter a name for a note to create.

The default replacement is a link to the destination. Settings, Note composer, Text after extraction also offers Embed the new note and Nothing. Template for extracted text supports `{{content}}`, `{{fromTitle}}`, `{{newTitle}}` and date variables.

## Extract a section

Place the cursor under a heading and run Note composer: Extract current heading. Tessera creates a new note named after the heading and replaces the section according to Text after extraction.

## Merge a note

Run Note composer: Merge current note into another file and choose the destination. Tessera appends the source body, merges properties, redirects links to the destination and deletes the source through the configured trash mode.

> [!warning]
> Read the merge confirmation before continuing. Merging removes the source note, and incoming links change to point at the destination. The Confirm before merging setting in Settings, Note composer turns this prompt off.

## Related

- [[editing/templates|Templates]]
- [[editing/properties|Properties]]
- [[reference/file-recovery|File recovery]]
