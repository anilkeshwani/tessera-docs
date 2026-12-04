---
title: "Branches and remotes"
description: "Manage Git branches, tags, stashes, remotes and worktrees."
order: 5
---

Native Git provides commands for branch and repository management. Each action uses the system Git installation.

## Create a branch

1. Open Source control in Northlight.
2. Run Git: Create branch....
3. Enter `tasting-plan`.
4. Confirm the branch choice before making recipe edits.

Creating a branch also checks it out. Git: Checkout to... lists local branches, remote branches and tags. Checking out a remote branch creates a tracking branch.

## Manage repository objects

| Object | Actions |
| --- | --- |
| Branch | Create, create from a revision, rename, delete, merge, rebase or publish |
| Remote | Add, remove, change URL or copy URL |
| Tag | Create lightweight or annotated tag, delete a local tag or push tags |
| Stash | Save tracked changes or include untracked files; view, apply, pop or drop |
| Worktree | List, add, remove, prune or repair linked folders |

Applying a stash keeps it in the stash list; Pop applies and removes it. Dropping a stash discards the saved entry.

## Send and receive commits

Fetch downloads remote history. Pull integrates remote changes, and Pull (rebase) rebases local work. Push publishes commits; when the branch lacks an upstream, the app offers to publish it.

Force push (with lease) requires confirmation and uses Git's lease check. It can replace published history, so coordinate shared branches before using it.

## Work in another folder

Add worktree... uses a folder dialog and an existing or new branch. Remove worktree... deletes that folder while keeping the branch. Open as vault in new window is offered for another worktree already registered as a vault.

## Related

- [[0.1/git-and-sync/source-control|Source control]]
- [[0.1/git-and-sync/history|History]]
- [[0.1/git-and-sync/conflicts|Conflicts]]
