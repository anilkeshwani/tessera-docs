---
title: "Tags"
description: "Browse nested tags and rename, merge or delete tags across notes."
order: 15
---

Tags collects inline tags and the frontmatter `tags` property across the vault. The pane lives in the left sidebar. Nested tags use `/`, such as `#roasting/review`.

![The tags pane with nested tags and counts.](../media/tags-pane.png)

1. Add `#roasting/review` to `Recipes/House blend.md`.
2. Run Tags view: show tags.
3. Select the tag to search for notes that use it.

## Browse the list

The pane supports a nested tree or flat list and sorting by name or count. A tag's menu includes Search for tag, Add to current search and New note with this tag. Searching `tag:roasting` includes `#roasting/review`.

## Change tags across notes

Run Tags: Rename tag..., Tags: Merge tags... or Tags: Delete tag... or use the tag's menu, which offers Rename..., Merge into..., Convert to nested... and Delete from all notes.... Convert to nested... moves a tag under a parent. Dragging one tag onto another offers nesting or merging.

1. Choose Rename... on `#roasting/review`.
2. Enter `#roasting/taste` and choose Preview.
3. Review the affected notes and occurrences.
4. Choose Rename tag to apply the change and inspect the results.

A parent rename includes its nested tags. Changes cover inline tags and frontmatter tags while skipping code, URLs and links. The operation shows progress and a Stop button. Undo tag rename restores the changed notes as one operation.

## Related

- [[navigating/search|Search]]
- [[editing/properties|Properties]]
- [[navigating/graph-view|Graph view]]
