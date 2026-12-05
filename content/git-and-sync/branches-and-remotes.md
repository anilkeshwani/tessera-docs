---
title: "Branches and remotes"
description: "Manage Git branches, tags, stashes, remotes and worktrees."
order: 5
---

Native Git commands manage branches, remotes, tags, stashes and worktrees with the system Git installation.

## Create a branch

1. Open Source control in Northlight.
2. Run Git: Create branch....
3. Enter `tasting-plan`.
4. Choose Create branch. Tessera creates `tasting-plan` and checks it out.

Git: Checkout to... lists local branches, remote branches and tags. Checking out a remote branch creates a tracking branch.

Switch branch... in the status bar's Git menu runs Git: Checkout to.... Click the branch name in the status bar to open that menu. Its Pull and Push entries show how many commits are behind or ahead and Push reads Publish branch for a branch without an upstream.

## Manage repository objects

| Object | Actions |
| --- | --- |
| Branch | Create, create from a revision, rename, delete, merge, rebase or publish |
| Remote | Add, remove, change URL or copy URL |
| Tag | Create lightweight or annotated tag, delete a local tag or push tags |
| Stash | Save tracked changes or include untracked files; view, apply, pop or drop |
| Worktree | List, add, remove, prune or repair linked folders |

Applying a stash keeps it in the stash list; Pop applies and removes it. Drop asks for confirmation, then deletes the stash and its changes cannot be restored from the stash list.

Deleting a branch asks for confirmation. If the branch has commits that no other branch has, a second confirmation offers Force delete, which discards the commits that no other branch has.

## Send and receive commits

Fetch downloads remote history. Pull integrates remote changes and Pull (rebase) rebases local work onto them. Push sends commits; on a branch without an upstream, Push publishes the branch to `origin` (or the only remote) and sets its upstream. If the remote has commits you lack, Tessera offers to pull first.

Force push (with lease) asks for confirmation and overwrites the remote branch with your local history. Git's lease check makes it fail when the remote has commits you have not fetched. Coordinate shared branches before using it and do not force push a branch that Sync uses.

## Work in another folder

Add worktree... uses a folder dialog and an existing or new branch. Remove worktree... asks for confirmation, then deletes that folder and keeps the branch. If the worktree has uncommitted changes or is locked, a second confirmation offers Force remove, which discards the uncommitted work. Open as vault in new window is offered for another worktree already registered as a vault.

## Related

- [[git-and-sync/source-control|Source control]]
- [[git-and-sync/history|History]]
- [[git-and-sync/conflicts|Conflicts]]
