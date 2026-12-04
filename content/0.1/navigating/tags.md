---
title: "Tags"
description: "Browse nested tags and rename, merge or delete tags across notes."
order: 9
---

Tags collects inline tags and the frontmatter `tags` property across the vault. Nested tags use `/`, such as `#roasting/review`.

1. Add `#roasting/review` to `Recipes/House blend.md`.
2. Run Tags view: show tags.
3. Select the tag to search for notes that use it.

## Browse the list

The pane supports a nested tree or flat list and sorting by name or count. A tag's menu includes Search for tag, Add to current search and New note with this tag. Searching `tag:roasting` includes `#roasting/review`.

## Change tags across notes

Run Tags: Rename tag..., Tags: Merge tags... or Tags: Delete tag..., or use the tag's menu. Convert to nested... moves a tag under a parent. Dragging one tag onto another offers nesting or merging.

1. Choose Rename... on `#roasting/review`.
2. Enter `#roasting/taste`.
3. Review the preview of affected notes and occurrences.
4. Apply the change and inspect the results.

A parent rename includes its nested tags. Changes cover inline tags and frontmatter tags while skipping code, URLs and links. The operation shows progress and a Stop button. Undo tag rename restores the changed notes as one operation.

## Related

- [[0.1/navigating/search|Search]]
- [[0.1/editing/properties|Properties]]
- [[0.1/navigating/graph-view|Graph view]]
