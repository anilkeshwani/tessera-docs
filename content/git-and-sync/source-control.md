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

In a [[getting-started/remote-vaults|remote vault]], commits, pulls and pushes run on the server with the server's Git and its credentials. Git worktree changes are off there.

## Read the pane

Source control shows the branch and ahead/behind counts. Files appear under Merge changes, Staged changes and Changes. A partly staged file can appear in both change groups.

Click a file to open its diff and double-click to open the file. Row actions stage, unstage or discard changes. More actions holds View as list or View as tree.

Below the changes, a strip of squares shows the last 30 commits. Click a square to open that commit's diff. [[git-and-sync/recent-commits|Recent commits]] describes the strip.

> [!warning]
> Git acts on the containing repository. If the vault is a subfolder of a larger repository, Git actions can include files outside the vault.

## Use the branch menu in the status bar

The status bar shows the current branch, with a dot when files have uncommitted changes and counts of commits ahead and behind, such as `main ● ↑1`. The tooltip says what a click does and gives the state in words. A screen reader hears the branch, the number of changed files and the ahead and behind counts.

Click the branch or focus it and press <kbd>Enter</kbd>, <kbd>Space</kbd>, <kbd>Up</kbd> or <kbd>Down</kbd>, to open the Git menu.

| Menu item | Effect |
| --- | --- |
| Open source control | Opens the Source control pane |
| Open all changes | Opens a diff of every uncommitted change; the label includes the number of changed files and the item is disabled when nothing changed |
| Open changes of current note | Opens the diff of the active note; enabled only when that note has changes |
| Open changes of last commit | Opens the diff of the latest commit |
| Show history | Opens repository history |
| Commit... | Commits, as Git: Commit does |
| Pull | Pulls; the label shows how many commits are behind |
| Push | Pushes; the label shows how many commits are ahead and reads Publish branch for a branch without an upstream |
| Sync | Pulls, then pushes |
| Switch branch... | Opens the branch picker |

While a merge, rebase, cherry-pick or revert waits, the menu also offers Continue and Abort for it.

Each item runs the palette command of the same name, so a keyboard shortcut you assign to one of those commands shows in the menu. The refresh button next to the branch runs Sync.

## See the changes of the open note

A note with uncommitted changes shows a Changes control at the right of its header row, before the action buttons. When change markers are on, the control also shows the lines added and removed in the open editor, such as +4 −1. The editor already computes those counts, so no extra Git process runs while you type.

Click the control to open that note's diff. The diff compares the working tree with the index or the index with `HEAD` when the note has only staged changes. A note that Git does not track yet shows New in place of Changes and a note with merge conflicts shows Conflict.

The note's More options menu, the tab menu and the file explorer's context menu add Open changes for a file with changes and Show history for a file that exists in `HEAD`. Nothing appears when the vault is not in a Git repository.

## Choose a workflow

Native Git authenticates through your Git credential helper and SSH agent. Tessera turns off Git's terminal password prompt, so set up credentials in Terminal first. The separate Sync feature has its own HTTPS connection, credentials and automatic triggers. Git: Sync (pull, then push) belongs to native Git; Sync: Sync now belongs to the separate engine.

Native Git works only in the macOS app. Sync runs on macOS, iOS and Android and in the browser.

## Related

- [[git-and-sync/commits|Commits]]
- [[git-and-sync/diffs|Diffs]]
- [[git-and-sync/recent-commits|Recent commits]]
- [[git-and-sync/sync|Sync]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/GIT.md)
