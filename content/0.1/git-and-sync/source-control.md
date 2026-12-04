---
title: "Source control"
description: "Review vault changes with the macOS app and the system Git installation."
order: 1
---

Source control uses the system `git` program in the macOS app. It reviews changes, stages files and commits them to a repository.

1. Install Git if the Mac does not have it. The release instructions give `xcode-select --install` as one route.
2. Open the Northlight vault.
3. Run Git: Open source control.
4. If the vault has no repository, choose Initialize repository.

## Read the pane

Source control shows the branch and ahead/behind counts. Files appear under Merge changes, Staged changes and Changes. A partly staged file can appear in both change groups.

Click a file to open its diff and double-click to open the file. Row actions stage, unstage or discard changes. More actions switches between list and tree views.

> [!warning]
> Git acts on the containing repository. If the vault is a subfolder of a larger repository, Git actions can include files outside the vault.

## Choose a workflow

Native Git uses terminal credentials, credential helpers and the SSH agent. The separate Sync feature has its own HTTPS connection, credentials and automatic triggers. Git: Sync (pull, then push) belongs to native Git; Sync: Sync now belongs to the separate engine.

Native Git is available only in the macOS shell. Sync also has engines for the other platform builds.

## Related

- [[0.1/git-and-sync/commits|Commits]]
- [[0.1/git-and-sync/sync|Sync]]
- [[0.1/git-and-sync/diffs|Diffs]]
