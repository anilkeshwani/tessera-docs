---
title: "Open a vault"
description: "Create a vault or open an existing folder of Markdown files."
order: 2
---

A vault is the folder Tessera uses for your notes and attachments. The start screen lets you create a vault, open an existing folder or open a demo vault.

1. Start Tessera.
2. Choose Create new vault.
3. Enter `Northlight` as the vault name and choose Create.
4. In the folder dialog, pick the folder that should hold the vault and choose Create vault here. Tessera creates a `Northlight` folder inside it.
5. Create your first note.

Open demo vault creates a sample vault in `~/Documents/Tessera` without asking for a folder.

## Open a folder

Choose Open folder as vault on the start screen and select your Markdown folder. Tessera lists opened vaults under Recent vaults. Select a vault there to reopen it.

To open a vault that lives on another machine, choose Open remote vault... on the start screen. [[getting-started/remote-vaults|Remote vaults]] describes the requirements and the steps.

Run Switch vault to return to the start screen. In the Tessera keymap, press <kbd>Cmd+K Cmd+O</kbd>.

## Remove a recent entry

Right-click a vault under Recent vaults and choose Remove from list, or select the x on its row. This removes the entry and leaves the folder on disk.

The same menu has Delete vault..., which asks for confirmation and then moves the whole vault folder to the macOS Trash. This applies to every vault in the list, including a folder you opened with Open folder as vault.

> [!warning]
> Delete vault moves every note, attachment and the `.git` folder of that vault to the Trash. Use Remove from list when you only want the entry gone.

## Related

- [[getting-started/first-note|Your first note]]
- [[getting-started/existing-vault|Use an existing vault]]
- [[getting-started/remote-vaults|Remote vaults]]
