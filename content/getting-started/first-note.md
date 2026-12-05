---
title: "Your first note"
description: "Create a Markdown note, rename it and connect it to another note."
order: 4
---

Tessera saves a note as a Markdown file in your vault. The editor opens in Live preview by default. The mode button in the note header and the status bar switches to Source, Visual or Reading.

1. Open the Northlight vault.
2. Run Create new note or press <kbd>Cmd+N</kbd> in the Tessera keymap.
3. Run Rename file and enter `House blend`.
4. Enter the text below.
5. Open the quick switcher with <kbd>Cmd+P</kbd> to find the note again.

```markdown
# House blend

## Recipe

- Weigh the beans.
- Record the roast date.

- [ ] Review the next batch

Supplier: [[Harbor coffee]]
```

## Save your work

The editor saves changes automatically. The file stays readable in a text editor. Settings, Files and links, Default location for new notes controls where Tessera creates notes.

## Start from a template

A new note starts empty unless a default template applies to its folder. Settings, Templates assigns templates to folders and sets a vault default. See [[editing/default-templates|Default templates]].

## Connect a second note

Follow `[[Harbor coffee]]` to create its missing target, then write a supplier record. In an editing mode, place the cursor in the link and run Follow link under cursor. The default key is <kbd>F12</kbd>; some Mac keyboards require <kbd>Fn</kbd> for function keys.

## Related

- [[editing/editor-modes|Editor modes]]
- [[editing/visual-editing|Visual editing]]
- [[editing/links|Links]]
- [[navigating/file-explorer|File explorer]]
