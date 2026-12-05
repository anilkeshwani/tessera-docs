---
title: "Review diffs"
description: "Compare working, staged and committed files and stage selected changes."
order: 3
---

A diff shows the changes between two file versions. Native Git diffs can show the working tree, the staged index or a commit.

![A diff of an edited note beside the list of changes.](../media/source-control-diff.png)

1. Edit the batch instructions in `Recipes/House blend.md`.
2. Open Source control and click the file under Changes.
3. Choose Unified or Side by side.
4. Review the changed lines before staging them.

## Stage a portion

Working-tree diffs offer Stage hunk and Discard hunk. Staged diffs offer Unstage hunk. Click, drag or <kbd>Shift</kbd>-click in the line-number gutter to select lines inside one file, then choose Stage selected lines, Unstage selected lines or Discard.

Discard hunk and Discard ask for confirmation, then return the lines to their staged or committed text. The discarded edits cannot be restored.

Commit diffs are read-only. Binary file contents are omitted. A banner marks a truncated diff, which does not show every change in the file.

## Navigate changes

Press <kbd>F7</kbd> for the next change and <kbd>Shift+F7</kbd> for the previous change. Side by side always wraps text; Unified has a word-wrap toggle.

## Inspect the editor gutter

Change markers compare editor text with the staged version. Click a marker to inspect changes, stage them when available or revert them in the editor. Git: Toggle change markers in the editor controls markers and defaults to on.

Git: Toggle blame for current note shows the cursor line's author, relative date and commit summary, or Not committed yet. Blame defaults to off.

## Related

- [[git-and-sync/commits|Commits]]
- [[git-and-sync/history|History]]
- [[reference/file-recovery|File recovery]]
