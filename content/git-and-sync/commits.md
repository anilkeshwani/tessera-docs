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

Commit... in the status bar's Git menu runs the same Git: Commit command. After the commit, the new commit appears first in the strip of recent commits at the bottom of Source control.

## Stage deliberately

Stage all changes includes new files as well as changes to tracked files. Unstage all changes removes files from the index while keeping their working copies.

If nothing is staged, Commit asks whether to stage and commit all changes, including untracked files. Accepting remembers that choice on this device and later commits with nothing staged commit everything without asking. Review the offer before accepting when the repository holds more than your notes.

## Use commit actions

| Command | Effect |
| --- | --- |
| Git: Commit | Commit staged changes |
| Git: Commit all | Stage and commit all changes |
| Git: Commit staged and push | Commit staged changes and push |
| Git: Commit and sync | Commit, then pull and push |
| Git: Amend last commit | Replace the last commit with one that includes the staged changes; an empty message box keeps the old message |
| Git: Undo last commit | Remove the last commit and keep its changes staged; its message returns to the message box |
| Git: Commit all with dated message | Stage all changes and commit with the date as the subject and the changed files as the body |
| Git: Pull, commit all and push | Pull, commit all with a dated message, then push |

Amend runs without a confirmation and rewrites the last commit. Avoid amending or undoing a commit you have already pushed.

Discard actions ask for confirmation, then remove working changes for good: changes to tracked files are lost and untracked files move to the trash. Use Unstage to keep edits while changing what enters the next commit.

## Related

- [[git-and-sync/source-control|Source control]]
- [[git-and-sync/diffs|Diffs]]
- [[git-and-sync/history|History]]
