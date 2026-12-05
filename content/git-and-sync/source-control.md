---
title: "Source control"
description: "Review vault changes with the macOS app and the system Git installation."
order: 1
---

Source control uses the system `git` program in the macOS app. It reviews changes, stages files and commits them to a repository.

![The source control pane with a commit message box and changed files.](../media/source-control-pane.png)

1. Install Git if the Mac does not have it, for example with `xcode-select --install` or `brew install git` in Terminal, then reopen the vault.
2. Open the Northlight vault.
3. Run Git: Open source control.
4. If the vault has no repository, choose Initialize repository.

## Read the pane

Source control shows the branch and ahead/behind counts. Files appear under Merge changes, Staged changes and Changes. A partly staged file can appear in both change groups.

Click a file to open its diff and double-click to open the file. Row actions stage, unstage or discard changes. More actions holds View as list or View as tree.

> [!warning]
> Git acts on the containing repository. If the vault is a subfolder of a larger repository, Git actions can include files outside the vault.

## Choose a workflow

Native Git authenticates through your Git credential helper and SSH agent. Tessera turns off Git's terminal password prompt, so set up credentials in Terminal first. The separate Sync feature has its own HTTPS connection, credentials and automatic triggers. Git: Sync (pull, then push) belongs to native Git; Sync: Sync now belongs to the separate engine.

Native Git works only in the macOS app. Sync runs on macOS, iOS and Android and in the browser.

## Related

- [[git-and-sync/commits|Commits]]
- [[git-and-sync/sync|Sync]]
- [[git-and-sync/diffs|Diffs]]
