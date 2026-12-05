---
title: "Conflicts and recovery"
description: "Resolve Sync copies, native Git conflicts and overlapping file edits."
order: 7
---

Sync keeps both file versions when its text merge cannot combine overlapping changes. Native Git uses its own conflict workflow.

## Resolve a Sync copy

1. Open the affected note, such as `Recipes/House blend.md`.
2. Open its neighboring conflict file, for example `Recipes/House blend (conflict from Roastery tablet 2026-12-05 1405).md`.
3. Compare both versions and combine the intended text in the main note.
4. Delete the conflict copy after checking the result.
5. Run Sync: Sync now.

Sync leaves this device's text at the original path and writes the other version beside it. The copy's name gives the device that wrote the other version and the time of the merge. It does not insert conflict markers into a note. Concurrent binary edits also keep both files. If one side deletes a file while the other edits it, the edit survives.

## Finish a native Git operation

Native Git shows unresolved files under Merge changes, and a banner names the merge, rebase, cherry-pick or revert in progress. Edit each file to resolve its Git conflict markers, choose Mark as resolved, then choose Continue. Continue stays disabled while any file remains under Merge changes.

Abort asks for confirmation, then discards the changes made while resolving and returns the branch to where it was.

## Handle external edits

When another program changes a note that has unsaved edits in Tessera, Tessera merges the two versions line by line. If the edits overlap, your text stays in the editor and the version on disk is saved beside the note as a copy such as `Recipes/House blend (conflict 2026-12-05 1405).md`.

Sync saves open editors before it writes files. If you keep typing in a note while Sync writes an incoming change to that note, the editor saves your text over the merged file and the incoming edit disappears from the note. The merged version remains in repository history; use Sync: Show history of the current note to restore it.

## Restore a synced version

Run Sync: Show history of the current note, or choose Show sync history in the file menu. Choose a version to see its differences from the current text. Restore asks for confirmation, then writes the selected version into the note; the replaced text stays in sync history. Copy puts the version on the clipboard. A later sync records the restored note like another edit.

## Related

- [[git-and-sync/sync|Sync]]
- [[git-and-sync/history|History]]
- [[reference/file-recovery|File recovery]]
