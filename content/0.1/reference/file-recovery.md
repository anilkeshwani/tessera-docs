---
title: "File recovery"
description: "Inspect and restore local snapshots of Markdown notes."
order: 11
---

File recovery keeps local snapshots of edited Markdown notes. Snapshots live in this device's browser storage, outside the vault folder.

1. Open `Recipes/House blend.md`.
2. Run File recovery: Open snapshots.
3. Choose the note and a snapshot time.
4. Compare its text with the current file.
5. Copy the snapshot text or choose Restore.

## Control retention

Settings, File recovery provides Snapshot interval and Keep history. Defaults are 5 minutes between snapshots of a note and 7 days of retention. Older snapshots are pruned.

Restoring an existing note records its present text as a snapshot first. A deleted note can be recreated from a retained snapshot. Snapshots are taken from modified Markdown notes; this feature is not a complete vault backup.

## Clear local history

Clear history deletes every snapshot for the vault after confirmation. Clearing app or browser storage can also remove snapshots. Copying or syncing the vault folder does not carry this local snapshot store.

Use Git or Sync history to inspect committed versions that survive outside the snapshot retention window.

## Related

- [[0.1/git-and-sync/history|History]]
- [[0.1/git-and-sync/conflicts|Conflicts]]
- [[0.1/reference/privacy-and-network|Privacy and network]]
