---
title: Vault compatibility
description: Understand Tessera's clean-room support for Markdown vault formats and the limits of compatibility.
order: 4
---


Tessera reads the same vault format as Obsidian through an independent implementation. The projects share no code. Compatibility concerns files and their documented structure; it does not mean that another app's executable extensions run in Tessera.

## Files at the boundary

Markdown carries the note text. YAML frontmatter carries note properties. Wikilinks, embeds and block identifiers connect notes and sections. Tessera stores its own configuration under `.tessera/`.

| Format | Tessera 0.1.0 behavior |
| --- | --- |
| Markdown with links, tags and frontmatter | Read and write notes in a vault folder |
| JSON Canvas | Open text, file, link and group cards with edges |
| Bases YAML in `.base` files or `base` blocks | Show table, board, gallery and list views over note properties |
| Themes, snippets, settings and hotkeys under `.obsidian/` | Offer an import for supported configuration |
| Obsidian plugins | Do not run; Tessera has its own partial plugin API |

Database saves preserve configuration keys Tessera does not recognize. Cell edits change the corresponding note property. This keeps the view file separate from the data it displays.

## The format reference

The source's `docs/VAULT_FORMAT_REFERENCE.md` is an implementer's inventory of documented vault conventions. It covers Markdown syntax, properties, search expressions, JSON Canvas and Bases. It also records configuration structures, URI actions and behavior relevant to import.

The reference distinguishes confirmed conventions from items needing verification. A reference entry can describe a target format without proving Tessera implements every behavior in it. The release feature list and implementation establish the supported scope.

## Clean-room boundaries

Tessera's development rules prohibit reading or copying the Obsidian app's code, CSS and assets. Tests use synthetic content. This documentation uses the fictional Northlight roastery for examples.

Format compatibility does not include hosted publishing or hosted sync services. Tessera's Sync feature uses a Git remote configured by the reader.

[Vault format reference](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/VAULT_FORMAT_REFERENCE.md) · [Supported features](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/FEATURE_LIST.md) · [Database format](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/DATABASES.md) · [Clean-room development rules](https://github.com/anilkeshwani/tessera/blob/v0.1.0/AGENTS.md)
