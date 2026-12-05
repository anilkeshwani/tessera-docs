---
title: "Git history"
description: "Browse commits, follow a note through renames and inspect changed files."
order: 4
---

Git history lists commits and their relationships. Use note history to follow changes to one file, including its renames.

![The history view with 22 commits and the details of the latest one.](../media/git-history.png)

1. Open `Recipes/House blend.md`.
2. Run Git: Show history of current note.
3. Select a commit to inspect its metadata and changed files.
4. Choose Open changes to compare the commit with its first parent.

You can also reach history from the status bar. Choose Show history in the Git menu for the repository or Show history in a note's More options menu, the tab menu or the explorer's context menu for that note. The note entry appears only for a file that exists in `HEAD`.

## Browse the repository

Git: Show history opens repository history with All branches turned on. Turn it off to show only the history of the checked-out commit. Note history always follows one file, so All branches is unavailable there. The toolbar switches between compact and detailed rows.

Filter by message, by author or to tagged commits only. Filters hide the commit graph, so clear filters when you want to read branch relationships.

## Act on a commit

Commit actions can create a branch or tag at the commit, check it out in detached mode, cherry-pick it or revert it. Cherry-pick applies a commit's change to the active branch; revert records a new commit that undoes it. Read the selected commit and active branch before using these actions.

## Choose another recovery source

Sync: Show history of the current note uses the separate Sync engine. File recovery: Open snapshots uses snapshots kept in the app's storage on this device. These histories have different storage and retention rules.

![The commit history of one note.](../media/git-file-history.png)

## Related

- [[git-and-sync/branches-and-remotes|Branches and remotes]]
- [[reference/file-recovery|File recovery]]
- [[git-and-sync/conflicts|Conflicts]]
