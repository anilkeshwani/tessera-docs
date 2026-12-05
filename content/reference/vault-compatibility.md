---
title: "Vault format and compatibility"
description: "Understand which Markdown, database, canvas and configuration formats Tessera reads and which files it writes."
order: 6
---

A vault is a folder of Markdown notes and attachments. Tessera reads compatible file formats directly and stores its own configuration under `.tessera/`.

## Supported files

| Format or feature | Status in 0.2.0 |
| --- | --- |
| Markdown notes | Read and write plain Markdown |
| Wikilinks and Markdown links | Supported, including aliases and heading or block targets |
| Folder links | A wikilink that ends in a slash, such as `[[Projects/]]`, targets a folder; the note itself stays plain Markdown |
| Note, heading and block embeds | Supported, with in-place editing for note content |
| YAML frontmatter | Supported, including nested property editing |
| Typed links | An inline field such as `supports:: [[Claim]]` stays plain Markdown that other tools read as an ordinary link |
| Tasks, callouts, footnotes and comments | Supported |
| Tables | Pipe tables edit in place; a line break in a cell is written as `<br>` |
| TeX math | KaTeX rendering; supported syntax follows that engine |
| Mermaid diagrams | Rendered from fenced Mermaid blocks |
| Code blocks | Syntax colors for tagged blocks; untagged blocks get a detected language label that is never written to the note |
| Images, audio, video and PDF | View or play according to platform codec support |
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

## Partial support and gaps

| Area | Limit |
| --- | --- |
| Third-party themes and snippets | Common variables map to Tessera; selectors for another app's markup may have no effect |
| Canvas embeds | Show plain card text and labels; linked note files do not render their full contents in the preview |
| Database layouts | Calendar and map layouts are outside the release |
| PDF | Viewing is supported; annotation is outside the release |
| PDF export | Uses the system print dialog |
| Plugins | Tessera API version 1; Obsidian plugins do not run |
| Diagrams beyond Mermaid | Unsupported diagram languages remain code |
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
