---
title: History and sync
description: Review a Northlight roast change, commit it with Git and find the separate Sync settings.
order: 6
---

Source control lets you inspect a recipe change before recording it in Git. Northlight's practice copy has its own repository and fictional commit history.

<video controls muted playsinline preload="metadata" poster="media/history-and-sync-poster.jpg" width="1280" height="800" style="width:100%;height:auto"><source src="media/history-and-sync.webm" type="video/webm"><source src="media/history-and-sync.mp4" type="video/mp4"></video>

1. Open the command palette with <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> and run **Git: Open source control**. The video begins with a prepared edit to **House blend** and a separate untracked meeting note.
2. Select **House blend** under **Changes**. Review the change from 208 C at 11:30 to 207 C at 11:15.
3. Choose **Stage hunk** for the recipe change. Enter `Adjust the house roast target` in the commit message box and press <kbd>Cmd</kbd>+<kbd>Enter</kbd>.
4. Run **Git: Show history** from the palette. The recorded change appears above Northlight's earlier commits.
5. Press <kbd>Cmd</kbd>+<kbd>,</kbd> and select **Sync**. The video stops at the connection settings without setting up a remote.

> [!warning] Repository scope
> Native Git actions affect the containing repository. Keep the practice vault in its own repository.

The **Sync** settings tab requires the **Sync** feature to be enabled. The recording enables it before the video starts.

Continue with [[tour/making-it-yours|Making it yours]].

See [[git-and-sync/index|Git and sync]] for the manual.

[Git command source](https://github.com/anilkeshwani/tessera/blob/main/src/features/git/commands.ts) and [feature settings source](https://github.com/anilkeshwani/tessera/blob/main/src/features/core/settings/featuresTab.tsx).
