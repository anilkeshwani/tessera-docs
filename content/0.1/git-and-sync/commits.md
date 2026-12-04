---
title: "Stage and commit"
description: "Choose files to stage and record a commit from Source control."
order: 2
---

A commit records staged changes in Git history. Stage the files or lines you want before committing.

1. Change `Recipes/House blend.md`.
2. Run Git: Open source control.
3. Click the recipe under Changes to review it.
4. Use its Stage changes action.
5. Enter `Record the tasting recipe` as the commit message.
6. Choose Commit or press <kbd>Cmd+Enter</kbd> in the commit input.

## Stage deliberately

Stage all changes includes new files as well as changes to tracked files. Unstage all changes removes files from the index while keeping their working copies.

If nothing is staged, Commit offers to stage everything, including untracked files. Accepting remembers that choice. Review the offer before accepting when the repository holds more than your notes.

## Use commit actions

| Command | Effect |
| --- | --- |
| Git: Commit | Commit staged changes |
| Git: Commit all | Stage and commit all changes |
| Git: Commit staged and push | Commit staged changes and push |
| Git: Commit and sync | Commit, then run native Git sync |
| Git: Amend last commit | Replace the last commit with an amended commit |
| Git: Undo last commit | Undo the latest commit through the app's Git action |
| Git: Commit all with dated message | Commit all using a generated date-based message |

Amending changes commit history. Review the confirmation and avoid replacing a commit other devices rely on.

Discard actions remove working changes. Use Unstage when you want to keep edits while changing what enters the next commit.

## Related

- [[0.1/git-and-sync/source-control|Source control]]
- [[0.1/git-and-sync/diffs|Diffs]]
- [[0.1/git-and-sync/history|History]]
