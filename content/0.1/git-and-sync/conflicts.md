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

Sync leaves this device's text at the original path and writes the other version beside it. It does not insert conflict markers into a note. Concurrent binary edits also keep both files. If one side deletes a file while the other edits it, the edit survives.

## Finish a native Git operation

Native Git shows unresolved files under Merge changes. Resolve the file contents, stage the files and choose Continue. Abort ends the active operation after confirmation. A native Git conflict can contain ordinary Git conflict markers; the Sync copy behavior belongs to the separate Sync engine.

## Handle external edits

Tessera attempts a three-way merge when an external edit reaches an open note. Keep a backup when several tools can edit the same file.

If you keep typing while Sync applies an incoming edit, the editor can save its text over the merged file. The merged version remains in repository history. Use Sync: Show history of the current note to inspect and restore it.

## Restore a synced version

Run Sync: Show history of the current note, choose a version and inspect its differences. Restore writes the selected version; Copy puts it on the clipboard. A later sync records the restored note like another edit.

## Related

- [[0.1/git-and-sync/sync|Sync]]
- [[0.1/git-and-sync/history|History]]
- [[0.1/reference/file-recovery|File recovery]]
