---
title: "Git history"
description: "Browse commits, follow a note through renames and inspect changed files."
order: 4
---

Git history lists commits and their relationships. Use note history to follow changes to one file, including its renames.

1. Open `Recipes/House blend.md`.
2. Run Git: Show history of current note.
3. Select a commit to inspect its metadata and changed files.
4. Choose Open changes to compare the commit with its first parent.

## Browse the repository

Git: Show history opens repository history with All branches enabled. Turn it off to focus on the selected history scope. The history view offers compact and detailed rows.

Filter by message, author or tagged commits. Filters hide the commit graph, so clear filters when you want to read branch relationships.

## Act on a commit

Commit actions can create a branch or tag, check out a commit, cherry-pick it or revert it. Cherry-pick applies a commit's change to the active branch; revert records a change that undoes a commit. Read the selected commit and active branch before using these actions.

## Choose another recovery source

Sync: Show history of the current note uses the separate Sync engine. File recovery: Open snapshots uses local browser-storage snapshots. These histories have different storage and retention rules.

## Related

- [[0.1/git-and-sync/branches-and-remotes|Branches and remotes]]
- [[0.1/reference/file-recovery|File recovery]]
- [[0.1/git-and-sync/conflicts|Conflicts]]
