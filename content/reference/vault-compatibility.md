---
title: "Vault format and compatibility"
description: "Understand which Markdown, database, canvas and configuration formats Tessera reads and which files it writes."
order: 6
---

A vault is a folder of Markdown notes and attachments. Tessera reads compatible file formats directly and stores its own configuration under `.tessera/`.

## Supported files

| Format or feature | Status in 0.6.0 |
| --- | --- |
| Markdown notes | Read and write plain Markdown |
| Wikilinks and Markdown links | Supported, including aliases and heading or block targets |
| Folder links | A wikilink that ends in a slash, such as `[[Projects/]]`, targets a folder; the note itself stays plain Markdown |
| Note, heading and block embeds | Supported, with in-place editing for note content |
| YAML frontmatter | Supported, including nested property editing |
| Typed links | An inline field such as `supports:: [[Claim]]` stays plain Markdown that other tools read as an ordinary link |
| Tasks, callouts, footnotes and comments | Supported; task dates, priorities, repeats and reminders are fields on the task line, in the emoji form or the inline `[key:: value]` form |
| Tables | Pipe tables edit in place; a line break in a cell is written as `<br>` |
| TeX math | KaTeX rendering; supported syntax follows that engine |
| Mermaid diagrams | Rendered from fenced Mermaid blocks |
| Code blocks | Syntax colors for tagged blocks; untagged blocks get a detected language label that is never written to the note |
| Images, audio, video and PDF | View or play according to platform codec support; PDFs open in Tessera's reader |
| Diagrams | `.drawio` and `.dio` files, plus `.drawio.xml`, `.drawio.svg` and `.drawio.png`, open in the diagram editor and save back in the same form |
| JSON Canvas | Text, file, link and group cards with edges |
| Bases `.base` format | Table, Board, Gallery and List views |

## Feature storage

These features read or write ordinary files. Each row names what stays in the note and what Tessera stores outside it.

| Feature | In the vault |
| --- | --- |
| Folder notes | A Markdown file named after its folder (`Projects/Projects.md`) or `index.md`, chosen in Settings, Files and links. The note needs no frontmatter or extra metadata; the settings live in `.tessera/settings.json`. |
| Display titles | Read the `title` property or the first heading. File names do not change and the choice lives in `.tessera/settings.json`. Edit title writes to the property or heading. |
| Periodic notes | Weekly, monthly, quarterly and yearly notes are Markdown files placed by a folder and a name format for each period. The formats and switches live in `.tessera/settings.json`. |
| Attachments | Pasted and dropped files are ordinary files in the folder that Attachment location selects. The location, name pattern and keep list live in `.tessera/settings.json`. |
| Table layout | Column widths and the sticky-column choice live in `.tessera/settings.json`, not in the note. |
| Skins | A theme folder with `theme.css` and an optional `manifest.json` whose `tessera` block only Tessera reads. |
| Graph presets | Saved graph option sets in `.tessera/graph-presets.json`. |
| Tasks | Fields on the task's own line in the note. Which form Tessera writes for new fields and the reminder settings live in `.tessera/settings.json`. |
| PDF annotations | A Markdown note beside the PDF: `Papers/Paper.pdf` gets `Papers/Paper.annotations.md`. Its frontmatter links to the PDF, and each annotation is a block with a one-line HTML comment that carries its data. The PDF file is never changed. |
| Diagrams | A `.drawio` file in the vault. The shape library scratchpad is `.tessera/diagrams/scratchpad.drawiolib`. |
| Encrypted notes and locked folders | An encrypted note `Plans.md.age` replaces `Plans.md` and keeps the hidden files `.Plans.md.age.tessera-lock` and `.Plans.md.age.tessera-key.age` beside it. A locked folder holds a `.tessera-lock` file and a `.tessera-key.age` file and encrypts every file inside as `.age`. The `age` command-line tool decrypts these files. |
| Remote vaults | The notes stay on the host. A killed server can leave temporary files named `.<name>.tessera-tmp-<8 hex>` in vault folders; Tessera removes ones older than an hour. When a save collides with a server change, Tessera keeps the server's version beside the note as a conflict copy. |

## Partial support and gaps

| Area | Limit |
| --- | --- |
| Third-party themes and snippets | Common variables map to Tessera; selectors for another app's markup may have no effect |
| Canvas embeds | Show plain card text and labels; linked note files do not render their full contents in the preview |
| Database layouts | A Calendar view uses a custom `calendar` view type; keep a Table view in the same `.base` file for apps that have no Calendar layout |
| PDF | Annotations live in the Markdown note beside the PDF, so other PDF readers do not show them; freehand ink, text boxes and stamps are outside the release |
| PDF export | Uses the system print dialog |
| Plugins | Tessera API version 1; Obsidian plugins do not run |
| Links through aliases | Tessera resolves a link such as `[[L. Rabiner]]` through a note's `aliases` property and Obsidian does not. In Obsidian the link stays unresolved, and clicking it creates a new note, which then takes over the link in Tessera too. For links that work in both apps, write `[[Lawrence R. Rabiner\|L. Rabiner]]`, which is what Tessera inserts when you pick an alias from the suggestions |
| Diagram languages | Mermaid blocks render; other diagram languages in fenced blocks remain code. Diagrams drawn in the diagram editor are `.drawio` files |
| Collaboration | No real-time collaboration feature |
| Hosted services | No Tessera-hosted Sync or publishing service |

## Configuration paths

| Vault-relative path | Purpose |
| --- | --- |
| `.tessera/settings.json` | Per-vault preferences and feature state |
| `.tessera/keybindings.json` | Custom shortcut rules |
| `.tessera/types.json` | Property type assignments |
| `.tessera/bookmarks.json` | Bookmarks |
| `.tessera/explorer-order.json` | Manual explorer ordering, written after reordering |
| `.tessera/graph-presets.json` | Graph presets and the default preset for the global and local graph |
| `.tessera/workspace.json` | Desktop layout |
| `.tessera/workspace-mobile.json` | Mobile layout |
| `.tessera/workspaces.json` | Named saved layouts |
| `.tessera/themes/` | Vault themes and skins, as a `.css` file or a folder with `theme.css` and an optional `manifest.json` |
| `.tessera/snippets/` | Vault CSS snippets |
| `.tessera/diagrams/scratchpad.drawiolib` | The diagram editor's scratchpad shape library |
| `.tessera/plugins/` | Tessera plugins and their data |
| `.trash/` | Deleted files when vault trash is selected |
| `.git/` | Git history and device-specific Sync state when used |

Tessera does not write to `.obsidian/`. It lists themes and snippets found in `.obsidian/themes` and `.obsidian/snippets` and ignores the Tessera-only `tessera` manifest block for themes there. Import settings from Obsidian reads supported settings, hotkeys and bookmarks into Tessera's own configuration. It does not import a plugin runtime or convert all note contents.

## Share files carefully

1. Back up Northlight before testing another editor against it.
2. Open `Recipes/House blend.md` and inspect its links and frontmatter.
3. Test the specialized formats you use before editing them in several tools.

Editing a note, moving a file, changing a property or applying link conversion can rewrite content. A complete folder backup includes configuration and Git history that the indexed-file ZIP export omits.

## Related

- [[getting-started/existing-vault|Existing vault]]
- [[databases/database-format|Database format]]
- [[reference/plugins|Plugins]]
- [[navigating/folder-notes|Folder notes]]
- [[navigating/display-titles|Display titles]]
- [[appearance/skins|Skins]]
- [[reference/privacy-and-network|Privacy and network]]
- [[editing/pdf-reader|PDF reader]]
- [[editing/encrypted-notes|Encrypted notes and locked folders]]
