---
title: "Troubleshooting and FAQ"
description: "Resolve launch, file, search, rendering, plugin and Sync problems."
order: 10
---

Start with the affected file or feature and check the corresponding setting. Keep a copy of a note before a repair that could replace its contents.

| Problem | Check or action |
| --- | --- |
| macOS refuses to open the app | Follow the first-launch steps on Install on macOS; the release is not notarized |
| A command is missing | Select the relevant view or note, enable its feature in Feature toggles and reopen the vault |
| A shortcut runs another command | Check the selected keymap and the shortcut editor's Conflicts filter |
| Keyboard rules show an error | Open keyboard shortcuts (JSON) and fix the reported parse or rule error; the last valid rules remain active after a parse failure |
| Search misses a note | Check Excluded files, query operators, Match case and Match accents; allow initial indexing to finish |
| A created database row disappears | Review the view filters; the note may not satisfy them |
| A database cell cannot be edited | Check whether it is a formula or read-only file property |
| A changed theme does not reload | Return focus to the window or run Themes: reload themes |
| A CSS rule disappears | Check for imports or remote resource functions removed by the sanitizer |
| Math shows Math error | Hover over the chip to inspect the TeX source and error |
| A diagram stays code | Check the fenced language; Mermaid is the supported diagram renderer |
| A plugin says Changed, needs review | Review its changed files, then use Approve and enable if you accept them |
| Sync fails after a redirect | Use the final HTTPS repository address; check token access and expiration |
| Browser Sync is unavailable | Configure an HTTPS CORS proxy that you control |
| Another app's mobile edits do not appear | Return Tessera to the foreground so it can rescan |
| A rendered note embed is stale | Reopen the containing note; embeds of closed source notes may not refresh after disk changes |

## Recover a Northlight recipe

1. Stop editing `Recipes/House blend.md` while comparing versions.
2. Copy its present text somewhere safe.
3. Open File recovery: Open snapshots or a Git/Sync history view.
4. Inspect the selected version before restoring it.

## Keep using Markdown

The note body and frontmatter are ordinary files. You can open them with a text editor while Tessera is closed. Save a complete folder backup when you need settings, attachments and Git history as well as notes.

## Distinguish closing from deleting

Closing a tab leaves the file in the vault. Removing a recent vault entry leaves its folder on disk. Delete file follows Deleted files in Settings, Files and links, which can permanently delete a file if that mode is selected.

## Related

- [[0.1/reference/file-recovery|File recovery]]
- [[0.1/reference/keyboard-shortcuts|Keyboard shortcuts]]
- [[0.1/git-and-sync/conflicts|Conflicts]]
- [[0.1/getting-started/install-macos|Install macos]]
