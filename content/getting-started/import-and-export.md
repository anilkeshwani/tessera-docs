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
| Export: Download this note as HTML | One HTML file with theme colors, code syntax colors and vault images embedded |
| Export: Download this note as HTML with contents | The same file with a table of contents at the top |
| Copy as rich text | Copies the selection, or the whole note, with its formatting |
| Copy as HTML source | Copies the same HTML as plain text |
| Export to PDF | Opens the system print dialog |
| Copy note as HTML | Copies rendered HTML, with a text fallback when rich clipboard access is unavailable |

A ZIP export of indexed files does not include all app configuration or Git history. Back up the complete vault folder when you need those too.

## Copy as rich text

Copy as rich text puts a note on the clipboard in two forms: formatted text for mail, Google Docs and Word, and plain text for everything else. It copies the selection, or the whole note when nothing is selected. Copy as HTML source puts the same HTML on the clipboard as plain text, so pasting into a text editor shows the markup.

Both commands render the note as reading view does and then prepare it for pasting.

- Headings, tables, code blocks and quotes carry their styles inline, because pasted HTML cannot bring a stylesheet. Highlighted code keeps its colors.
- Task checkboxes become the characters ☑ and ☐. Callouts become bordered blocks with a bold title.
- Vault images are embedded up to about 1.5 MB. A larger or unreadable image is replaced by its alt text in brackets.
- Wikilinks become plain text. Scripts, frames, form controls and `javascript:` links are removed.

Tessera never downloads a remote image for these commands. A remote image becomes its alt text.

## Export as HTML

Both HTML commands save the rendered note as one file named after the note, for example `House blend.html`. Every heading gets an anchor from its text: lowercase, spaces as hyphens, and a number added to a duplicate. Links such as `[jump](#setup-steps)` and footnote references point at those anchors, so they work in a browser and in a PDF printed from it. Export: Download this note as HTML with contents adds a table of contents, built from the headings, above the note.

Vault images are embedded in the file. A remote image keeps its web address, and Tessera does not fetch it.

## Print the exported page to PDF

Open the exported file in a browser and print it. The page sets 2 cm top and bottom margins, keeps code blocks, tables and images on one page where they fit, and keeps headings h1 to h3 with the text after them. It also asks for a page number such as "3 / 12" at the bottom center. Whether that number appears depends on the browser that prints the file. Some browsers add their own header and footer unless you turn off Headers and footers in the print dialog. Tessera's own Export to PDF prints the open note and does not use this page.

## Related

- [[getting-started/existing-vault|Use an existing vault]]
- [[editing/links|Links]]
- [[editing/embeds|Embeds]]
- [[reference/file-recovery|File recovery]]
