---
title: "Use an existing vault"
description: "Open Markdown files as a vault and choose whether to import existing settings."
order: 5
---

Tessera reads Markdown notes and attachments in place. You can open an Obsidian-format vault with wikilinks, frontmatter, canvases and `.base` databases.

1. Make a backup of the folder you want to open.
2. Choose Open folder as vault and select the folder.
3. Open a note such as `Recipes/House blend.md`.
4. Review compatibility before relying on a specialized format or plugin.

## Keep configuration separate

Tessera stores its settings in `.tessera/settings.json` and its shortcut rules in `.tessera/keybindings.json`. Tessera does not write to `.obsidian/`. Themes and snippets in that folder can be read, and Import settings from Obsidian copies supported choices into Tessera's configuration.

Opening a vault does not convert all its notes. Actions you choose can change files: editing properties writes frontmatter, moving or renaming files can rewrite links, and link conversion rewrites note text. Update links when files move is on by default.

## Import selected files

Use folder import to copy a folder into an open vault. Hidden files and folders are skipped. Importing files and importing app settings are separate actions.

Obsidian plugins do not run in Tessera. Tessera uses its own plugin API.

## Related

- [[0.1/reference/vault-compatibility|Vault compatibility]]
- [[0.1/getting-started/import-and-export|Import and export]]
- [[0.1/reference/settings|Settings]]
