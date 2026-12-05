---
title: "Import and export"
description: "Copy Markdown folders, convert links and export notes or vault files."
order: 6
---

Import and export copies files into a vault and produces files you can use outside Tessera. Enable Import and export under Settings, Feature toggles if its commands are missing, then reopen the vault.

## Copy a folder

1. Run Importer: Import a folder of Markdown files.
2. Select an invented `Northlight-reading` folder.
3. Enter `Reading` in Import into folder or leave the destination empty for the vault root.
4. Review the note and attachment counts and choose Import.

The importer keeps folders, skips hidden entries and adds a number to a name that already exists.

## Convert link syntax

Run Importer: Convert links between Markdown and wikilink styles and choose the direction and scope. Review the confirmation before applying a vault-wide conversion. Tessera also exposes a command for each direction in the current note or the whole vault.

## Export files

| Command | Output |
| --- | --- |
| Export: Download the vault as a ZIP file | Files in the vault index; dot folders such as `.tessera/` are outside that index |
| Export: Download this note as HTML | Rendered HTML with theme variables and the code syntax colors; image inlining is attempted |
| Export to PDF | Opens the system print dialog |
| Copy note as HTML | Copies rendered HTML, with a text fallback when rich clipboard access is unavailable |

A ZIP export of indexed files does not include all app configuration or Git history. Back up the complete vault folder when you need those too.

## Related

- [[getting-started/existing-vault|Use an existing vault]]
- [[editing/links|Links]]
- [[reference/file-recovery|File recovery]]
