---
title: "Troubleshooting and FAQ"
description: "Resolve launch, file, search, rendering, plugin and Sync problems."
order: 10
---

Start with the affected file or feature and check the corresponding setting. Keep a copy of a note before a repair that could replace its contents.

| Problem | Check or action |
| --- | --- |
| macOS refuses to open the app or reports that it is damaged | This affects disk images downloaded in a browser. Install with the Terminal installer or Homebrew or follow the disk image steps on [[getting-started/install-macos\|Install on macOS]] |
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
| A note shows its file name, not its title | Display titles are off. In Settings, Files and links, choose a source under Show note titles from; the note needs a `title` property or a first heading or Tessera falls back to the file name |
| A folder note is missing from the file list | Hide the folder note in the file list is on by default; open the note from the folder name. Check Folder note name (`Folder name.md` or `index.md`), because a file with the other name is an ordinary note |
| `[[Projects]]` opens a note, not the folder | A matching note wins over a folder. End the link with a slash, `[[Projects/]]`, to target the folder |
| A pasted image lands in an unexpected folder | Check Attachment location and Attachment folder in Settings, Files and links |
| An attachment is missing from the unused list | The list leaves out files in hidden folders, the templates folder, excluded paths and anything that matches a Keep attachments pattern in Settings, Files and links |
| A periodic note name format is not saved | Read the status line under the File name format field in Settings, Periodic notes; Tessera saves a format only when every period gets a unique name |
| Find and replace skips a note | Tessera skips a note that changed after the preview, so the replace never overwrites newer edits. Use Undo replace in the search pane to restore the last run |
| A code block has an italic language label | The label marks a detected language and is never written to the note; add an explicit language tag or turn off Detect language of untagged code blocks under Settings, Editor |
| A skin layout option looks wrong | Choose Reset layout to theme default in Settings, Appearance, Layout to clear your overrides |
| Another app's mobile edits do not appear | Return Tessera to the foreground so it can rescan |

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

- [[reference/file-recovery|File recovery]]
- [[reference/keyboard-shortcuts|Keyboard shortcuts]]
- [[git-and-sync/conflicts|Conflicts]]
- [[getting-started/install-macos|Install on macOS]]
