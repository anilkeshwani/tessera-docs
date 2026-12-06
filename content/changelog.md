---
title: "Changelog"
description: "Release notes record the changes in each public Tessera release."
---

The changelog records differences between public Tessera releases.

## 0.2.2

Tessera 0.2.2 makes the ribbon customizable. Drag view buttons, Graph view and plugin actions into any order, or move the focused button with <kbd>Option+Up</kbd> and <kbd>Option+Down</kbd>. Right-click the ribbon to show or hide buttons, reset it or hide it. The Toggle left sidebar button is hidden by default and sits above Manage when shown. Toggle ribbon in the command palette and the View menu shows a hidden ribbon again. See [[navigating/ribbon|Ribbon]].

## 0.2.1

Tessera 0.2.1 fixes the version number the app displays. Version 0.2.0 showed "0.1.0" in Settings > About, on the start screen and to plugins that check the app version. Nothing else changed.

## 0.2.0

### Differences from 0.1.0

Tessera 0.2.0 adds Visual editing, in-place table editing and the Editorial, Instrument and Mosaic skins. Notes remain Markdown files. The release also adds folder notes, display titles and tools for managing attachments.

### Writing and reading

| Change | Behavior |
| --- | --- |
| [[editing/visual-editing|Visual editing]] | Write with Markdown syntax hidden, format selections and edit links or blocks in popovers. |
| [[editing/tables|Tables]] | Edit cells, move rows and columns and paste HTML, CSV or TSV tables. Columns fit their contents and support drag resizing. |
| [[editing/code-and-diagrams|Code blocks]] | Untagged blocks can detect a language for highlighting without changing the file. Explicit language tags take precedence. |
| [[editing/properties-display|Properties]] | Collapse properties to a one-line summary. Each note remembers the choice. Date properties offer display formats and relative dates. |

### Finding and organizing notes

| Change | Behavior |
| --- | --- |
| [[navigating/find-and-replace|Find and replace]] | Preview replacements across notes, apply them to a match, note or result set and undo the run. |
| [[navigating/command-palette|Palette and switcher]] | Switch between Commands, Notes, Headings, Tags and Settings scopes. |
| [[navigating/display-titles|Display titles]] | Show a property or first heading as a note title while keeping the file name. |
| [[navigating/folder-notes|Folder notes]] | Attach a note to a folder, open it from the folder row and link to or embed the folder note. |
| [[editing/attachment-manager|Attachments view]] | Find unused and missing attachments, preview moves and undo cleanup. Settings control attachment locations and naming. |

### Templates and calendar

Folder rules apply [[editing/default-templates|default templates]] to notes. Database views can choose a template that combines with properties required by their filters. [[editing/periodic-notes|Periodic notes]] cover weeks, months, quarters and years as well as days. The [[navigating/calendar-pane|calendar]] opens or creates these notes and displays note dots, tasks and daily activity.

### Databases and graph

| Change | Behavior |
| --- | --- |
| [[databases/side-peek|Database peek pane]] | Open a page inside the database tab and follow its context in the right sidebar. |
| [[databases/editing-cells|Database editing]] | Toolbars adapt to narrow panes. Undo and redo cover saved property edits, pasted ranges and bulk changes. |
| [[navigating/graph-presets|Graph presets]] | Save filters, groups, display settings and forces, with optional camera positions and pinned nodes. Import or export presets and choose global and local defaults. |
| [[navigating/graph-view|Mosaic graph layout]] | Arrange notes into folder patches in every theme. |

### Appearance and source control

[[appearance/built-in-skins|Editorial, Instrument and Mosaic]] provide light and dark schemes, bundled fonts and matching start screens. Appearance settings include theme cards, accent choices, a sample page and layout overrides. The left ribbon switches sidebar views.

Native Git source control displays a [[git-and-sync/recent-commits|recent commit strip]] in every theme. Select a tile to inspect the commit's diff. Mosaic colors tiles by the folder most affected.

### Reliability and downloads

Title edits use the shared editor buffer to preserve unsaved text. Attachment-move undo preserves later edits. Replace operations check for changes before writing. Quitting the macOS app waits for pending note saves.

macOS downloads include checksums and build attestations. Tessera uses the MIT license.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.2.0.md) · [[download|Download Tessera 0.2.2]]

## 0.1.0 (2026-12-04)

### Added

| Area | Released behavior |
| --- | --- |
| Vault and files | Markdown folders, file operations, manual explorer order, link updates on rename, recovery snapshots and attachment viewers. |
| Editing | Live preview, source mode, reading view, typed properties, completion and editable note, heading and block embeds. |
| Markdown | Tables, tasks, callouts, footnotes, math, Mermaid and syntax highlighting. |
| Navigation | Tabs, splits, pinned tabs, workspaces, quick switcher, command palette, full-text search and backlinks. |
| Properties | Nested YAML editing and bulk tag and property operations with preview and undo. |
| Graph and canvas | Global and local graphs with filters and groups, plus JSON Canvas cards and edges. |
| Databases | Table, board, gallery and list views over note properties, with inline editing, filters, sorting and grouping. |
| Workflow | Daily notes, templates, unique notes, note composer, random note, slides and audio recording. |
| Appearance | Light and dark modes, themes, bundled fonts, CSS snippets and a shortcut editor. |
| Git and sync | Native macOS Source control, diffs, history and repository actions, plus Git-remote sync with three-way merge. |

The macOS app ships for Apple Silicon and Intel. Mobile shells are partial in this release. Plugins use Tessera's own partial API; Obsidian plugins do not run.

[Release feature list](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/FEATURE_LIST.md) · [Download 0.1.0](https://github.com/anilkeshwani/tessera/releases/tag/v0.1.0) · [[getting-started/index|Read the manual]]
