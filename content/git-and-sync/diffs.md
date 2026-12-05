---
title: "Review diffs"
description: "Compare working, staged and committed files, step between changes and stage selected changes."
order: 3
---

A diff shows the changes between two file versions. Native Git diffs can show the working tree, the staged index or a commit.

![A diff of an edited note beside the list of changes.](../media/source-control-diff.png)

1. Edit the batch instructions in `Recipes/House blend.md`.
2. Open Source control and click the file under Changes.
3. Choose Unified or Side by side.
4. Review the changed lines before staging them.

## Open a diff

| From | Opens |
| --- | --- |
| A file under Changes or Staged changes in Source control | That file's diff |
| The Changes control in a note's header | The diff of that note |
| Open changes in a note's More options menu, the tab menu or the explorer's context menu | The diff of that note |
| Open all changes or Open changes of current note in the status bar Git menu | All uncommitted changes or the active note's changes |
| Git: Open changes of current file | The active note's working-tree diff or its staged diff when only the index differs |
| Git: Open staged changes | Everything in the index compared with `HEAD` |
| Git: Open all changes | The working tree compared with `HEAD`, staged and unstaged changes together; read-only |
| Git: Open changes of last commit | The latest commit compared with its first parent |
| A square in the recent commit strip or Open changes on a commit in history | That commit compared with its first parent |

## Read the diff header

The tab title says what the diff shows: "Changes: Note", "Staged: Note" or "All changes" and "abc1234: Note" or "abc1234: Subject" for a commit when opened from history or the commands. Diffs opened from the recent commit strip use the commit's short hash and subject.

A line above the diff reads Comparing, then the two sides with a minus sign for the removed side and a plus sign for the added side (for example Index and Working tree), then the scope and a Read only label where staging is not offered. A diff with no changes says why and where changes would come from. A binary file shows a Binary label and no line counts.

## Step between changes

Press <kbd>F7</kbd> for the next change and <kbd>Shift+F7</kbd> for the previous change while a diff tab has focus. The toolbar shows the position, for example "Change 2 of 5" and the current change is marked in the line number column. Stepping wraps around at the ends.

The up and down arrow buttons in the toolbar run the same commands, Git: Next change in diff and Git: Previous change in diff and you can assign other shortcuts to them. Previous file and Next file buttons move between files when the diff holds more than one.

Choose Unified or Side by side in the toolbar. Side by side always wraps text.

## Stage a portion

Working-tree diffs offer Stage hunk and Discard hunk in each hunk header. Staged diffs offer Unstage hunk. Click, drag or <kbd>Shift</kbd>-click in the line-number gutter to select lines inside one file, then choose Stage selected lines, Unstage selected lines or Discard.

Commit, stash and "All changes" diffs are read-only. Binary file contents are omitted. A truncated diff has a banner, so do not treat it as a complete file comparison.

## Group hunks into cards

With the Diff hunks setting in Settings, Appearance, Layout set to Cards, a diff groups each hunk into a card titled by the nearest Markdown heading above it or Change when none exists. A dashed separator between cards counts the skipped unchanged lines, for example "12 unchanged lines". The Mosaic skin turns this on; other skins and themes keep plain hunks unless you choose Cards there. See [[appearance/skins|Skins]].

## Inspect the editor gutter

Change markers compare editor text with the staged version. Click a marker to inspect changes, stage them when available or revert them in the editor. Git: Toggle change markers in the editor controls markers and defaults to on.

Git: Toggle blame for current note shows the cursor line's author, relative date and commit summary or "Not committed yet". Blame defaults to off.

## Related

- [[git-and-sync/commits|Commits]]
- [[git-and-sync/history|History]]
- [[git-and-sync/recent-commits|Recent commits]]
- [[reference/file-recovery|File recovery]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/GIT.md)
