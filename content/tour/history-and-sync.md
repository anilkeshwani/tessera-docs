---
title: History and sync
description: Record a Northlight recipe change with native Git and learn where remote sync is configured in Tessera 0.1.0.
order: 6
---

Native Git records deliberate checkpoints in Northlight's vault on macOS. The separate Sync feature commits and merges through a remote repository. Start with local history so you can inspect a change before configuring a remote.

<video controls muted playsinline preload="metadata" width="1280" height="800" style="width:100%;height:auto"><source src="media/history-and-sync.webm" type="video/webm"><source src="media/history-and-sync.mp4" type="video/mp4"></video>

1. Make sure system Git is installed and your Git author identity is configured. Tessera uses your system Git binary for the native Source control pane.
2. Open the command palette with <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> and run **Git: Open source control**. For an empty Northlight vault outside an existing repository, choose **Initialize repository**.
3. Review the files under **Changes**. Stage the files you want to record with their row buttons. Enter `Record Northlight recipes` as the commit message, then press <kbd>Cmd</kbd>+<kbd>Enter</kbd>.
4. Edit a sentence in `Brew recipe.md`. Return to Source control and click the changed file to inspect its diff. Use **Stage hunk** if you want to record that part of the change.
5. Run **Git: Show history** from the palette. Select the earlier commit to inspect its changed files and recorded message.

> [!warning] Repository scope
> Native Git actions affect the containing repository, including files outside the vault. Keep this practice vault in its own repository.

To configure remote sync, enable **Sync** under **Settings**, **Features**, then open the **Sync** settings tab and choose **Set up sync**. Use your own private repository. Sync keeps a conflict copy when overlapping edits cannot be merged.

Continue with [[tour/making-it-yours|Making it yours]].

See [[git-and-sync/index|Git and sync]] in the 0.1.0 manual.

[Release source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/GIT.md)
