---
title: "Vault format and compatibility"
description: "Understand which Markdown, database, canvas and configuration formats Tessera reads."
order: 6
---

A vault is a folder of Markdown notes and attachments. Tessera reads compatible file formats directly and stores its own configuration under `.tessera/`.

## Supported files

| Format or feature | Status in 0.1.0 |
| --- | --- |
| Markdown notes | Read and write plain Markdown |
| Wikilinks and Markdown links | Supported, including aliases and heading or block targets |
| Note, heading and block embeds | Supported, with in-place editing for note content |
| YAML frontmatter | Supported, including nested property editing |
| Tasks, callouts, footnotes and comments | Supported |
| TeX math | KaTeX rendering; supported syntax follows that engine |
| Mermaid diagrams | Rendered from fenced Mermaid blocks |
| Images, audio, video and PDF | View or play according to platform codec support |
| JSON Canvas | Text, file, link and group cards with edges |
| Bases `.base` format | Table, Board, Gallery and List views |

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
| `.tessera/workspace.json` | Desktop layout |
| `.tessera/workspace-mobile.json` | Mobile layout |
| `.tessera/workspaces.json` | Named saved layouts |
| `.tessera/themes/` | Vault themes |
| `.tessera/snippets/` | Vault CSS snippets |
| `.tessera/plugins/` | Tessera plugins and their data |
| `.trash/` | Deleted files when vault trash is selected |
| `.git/` | Git history and device-specific Sync state when used |

Tessera does not write to `.obsidian/`. Import settings from Obsidian reads supported settings, hotkeys and bookmarks into Tessera's own configuration. It does not import a plugin runtime or convert all note contents.

## Share files carefully

1. Back up Northlight before testing another editor against it.
2. Open `Recipes/House blend.md` and inspect its links and frontmatter.
3. Test the specialized formats you use before editing them in several tools.

Editing a note, moving a file, changing a property or applying link conversion can rewrite content. A complete folder backup includes configuration and Git history that the indexed-file ZIP export omits.

## Related

- [[0.1/getting-started/existing-vault|Existing vault]]
- [[0.1/databases/database-format|Database format]]
- [[0.1/reference/plugins|Plugins]]
- [[0.1/reference/privacy-and-network|Privacy and network]]
