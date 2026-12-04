---
title: "Review diffs"
description: "Compare working, staged and committed files and stage selected changes."
order: 3
---

A diff shows the changes between two file versions. Native Git diffs can show the working tree, the staged index or a commit.

1. Edit the batch instructions in `Recipes/House blend.md`.
2. Open Source control and click the file under Changes.
3. Choose Unified or Side by side.
4. Review the changed lines before staging them.

## Stage a portion

Working-tree diffs offer Stage hunk and Discard hunk. Staged diffs offer Unstage hunk. Click, drag or <kbd>Shift</kbd>-click in the line-number gutter to select lines inside one file, then choose Stage selected lines, Unstage selected lines or Discard.

Commit diffs are read-only. Binary file contents are omitted. A truncated diff has a banner, so do not treat it as a complete file comparison.

## Navigate changes

Press <kbd>F7</kbd> for the next change and <kbd>Shift+F7</kbd> for the previous change. Side-by-side diffs wrap text.

## Inspect the editor gutter

Change markers compare editor text with the staged version. Click a marker to inspect changes, stage them when available or revert them in the editor. Git: Toggle change markers in the editor controls markers and defaults to on.

Git: Toggle blame for current note shows the cursor line's author, relative date and commit summary. Blame defaults to off.

## Related

- [[0.1/git-and-sync/commits|Commits]]
- [[0.1/git-and-sync/history|History]]
- [[0.1/reference/file-recovery|File recovery]]
