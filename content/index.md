---
title: "Tessera"
description: "A notes app for folders of Markdown files, with links, a graph, databases and Git."
---

Tessera 0.10.0 is a notes app for folders of Markdown files you own.

[[download|Download for macOS or Linux]] · [[getting-started/index|Read the manual]] · [[tour/index|Take the tour]]

## Browse the documentation

- [[getting-started/index|Getting started]]
  Install Tessera, open a vault and write your first Markdown note.
- [[editing/index|Editing]]
  Write Markdown notes with links, properties, embeds and reusable templates.
- [[navigating/index|Navigating]]
  Find notes with search, follow links and organize your workspace.
- [[databases/index|Databases]]
  Organize note properties in database views and edit the notes behind each row.
- [[git-and-sync/index|Git and sync]]
  Review changes, record commits and connect your vault to a Git remote.
- [[appearance/index|Appearance]]
  Choose themes, fonts and CSS snippets for your workspace.
- [[reference/index|Reference]]
  Look up keyboard shortcuts, commands, settings and file formats.

## Keep your files

Open a folder of Markdown notes and attachments. Tessera reads wikilinks, tags and YAML properties, with its own settings in `.tessera/`. You can reach your notes through Finder or another text editor.

## Write in Visual mode

Visual mode hides Markdown syntax while you write. Format a selection with the toolbar, edit a link in its popover or change a table cell in place. The note stays a Markdown file.

[[editing/visual-editing|Use Visual editing]]

## See the connections

The global graph connects notes across your vault. A local graph follows links around the active note, with filters, color groups and a depth control. Dragged nodes stay pinned across sessions.

[[tour/the-graph|Explore a small graph]]

## Work with properties

Databases show table, board, gallery, list and calendar views over note properties. Editing a cell writes to the note's YAML frontmatter. A `.base` file stores the view configuration.

[[tour/databases|Build a recipe tracker]]

## Review your history

The macOS app uses system Git for Source control, diffs and commit history. Stage a file, a hunk or selected lines before committing. The separate Sync feature connects a vault to a Git remote and keeps conflict copies when edits overlap.

[[tour/history-and-sync|Record a checkpoint]]

## Plan and read

Tasks carry due dates, repeat rules and reminders, and the Tasks pane lists them across the vault. The PDF reader keeps your highlights in a Markdown note beside the file. Diagrams open in an editor inside the vault, and read aloud speaks a note with a voice on your device.

[[editing/tasks|Date a task]] · [[editing/pdf-reader|Annotate a PDF]] · [[editing/diagrams|Draw a diagram]] · [[editing/read-aloud|Listen to a note]]

## Open a vault on a server

The macOS app opens a vault on another machine over SSH and edits the files in place. Notes and folders can be encrypted with a password; that feature is experimental.

[[getting-started/remote-vaults|Open a remote vault]] · [[editing/encrypted-notes|Read the limits of encryption]]

## Choose your workspace

Light and dark modes, built-in themes, bundled fonts and CSS snippets shape your workspace. Choose Mosaic, Editorial, Instrument or Vanilla, then adjust the layout options.

[[tour/making-it-yours|Adjust appearance and keys]]

## Move by keyboard

Press <kbd>Cmd</kbd>+<kbd>P</kbd> to open the quick switcher or <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> for commands. The shortcut editor records keys and warns about conflicts.

The 0.1.0 benchmark report measured a first note rendered in **378 ms median** from process spawn on a synthetic 10,000-note vault. Conditions: four cold runs with a visible window, Apple M5 (10 cores, 24 GB), macOS 26.6 and Electron 45.6, using the 2026-12-03 23:33 source build. This measures that benchmark build, not every Mac or vault.

[[how-its-built/performance|Read the measurements and limits]]

[0.6.0 feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/FEATURE_LIST.md) · [Benchmark report](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/PERFORMANCE_FINDINGS.md)
