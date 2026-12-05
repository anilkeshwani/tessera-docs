---
title: History and sync
description: Stage and commit changes, explore Git history and commit tiles, then inspect branches, tags, stashes and Sync settings.
order: 6
---

Source control records Northlight's changes in Git. The commit tiles open past changes, while history shows the commit graph and the files each commit changed.

The video uses the unreleased 0.2.0 documentation build with the Mosaic skin. Its temporary repository has fictional history and no remote.

<video controls muted playsinline preload="metadata" poster="media/history-and-sync-poster.jpg" width="1280" height="800" style="width:100%;height:auto"><source src="media/history-and-sync.webm" type="video/webm"><source src="media/history-and-sync.mp4" type="video/mp4"></video>

1. Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> and run **Git: Open source control**. Stage **Cupping evening.md** with its **Stage changes** button.
2. Select **House blend.md** under **Changes**. Review the recipe edit in **Unified**, then **Side by side**. Return to **Unified**, select an added line in its gutter and choose **Stage selected lines**. Select the staged recipe and choose **Unstage hunk**. Return to its working change and choose **Stage hunk**.
3. Enter `Adjust the house roast target` in **Commit message** and press <kbd>Cmd</kbd>+<kbd>Enter</kbd>. The commit records the staged meeting note and recipe hunk.
4. Hover over the recent-commit tiles to read their captions. The Mosaic skin colors tiles by the folder touched. Click a tile to open that commit's diff.
5. Run **Git: Show history** and select a commit. Inspect its graph position and **Changed files**. Right-click the commit to see actions for cherry-picking, reverting, checkout, branch creation and tag creation.
6. Open **House blend**, then run **Git: Show history of current note**. Return to the note and run **Git: Toggle blame for current note** to show the cursor line's author and commit summary.
7. Run **Git: Checkout to...** to inspect branches and tags. Dismiss the picker, then run **Git: Create branch...** and enter `tasting`. Run **Git: Create tag...** to create `winter-tasting` with an annotation.
8. Run **Git: Stash** to set the remaining water recipe edit aside. Enter `Tasting draft`, then open **Git: Stashes...** to inspect its actions. Dismiss the picker and run **Git: Pop latest stash** to restore the edit.
9. Select **Water chemistry.md** in Source control. Choose **Discard hunk** and confirm **Discard** to restore its committed text.
10. Inspect **More actions** and **More commit actions** in Source control. The video also opens the tags, remotes and worktrees pickers and shows branch and worktree commands in the palette.
11. Press <kbd>Cmd</kbd>+<kbd>,</kbd> and select **Sync**. The video stops on this settings screen without connecting to a remote.

> [!warning] Repository scope
> Native Git actions affect the containing repository. Keep the practice vault in its own repository. Discarding a hunk removes its uncommitted changes.

The **Sync** settings tab requires the **Sync** feature to be enabled. The recording enables it before capture. Network and repository maintenance actions appear as controls; the video does not run them.

Continue with [[tour/making-it-yours|Making it yours]].

See [[git-and-sync/index|Git and sync]] for the manual.

[Git guide source](https://github.com/anilkeshwani/tessera/blob/main/docs/GIT.md) and [commit tile source](https://github.com/anilkeshwani/tessera/blob/main/src/features/skin/panes/CommitStrip.tsx).
