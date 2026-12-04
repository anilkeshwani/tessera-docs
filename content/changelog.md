---
title: "Changelog"
description: "Release notes for Tessera 0.1.0 and unreleased 0.2.0 work, with a version comparison."
---

Tessera 0.1.0 is the latest public release. The 0.2.0 section describes unreleased work on the main branch.

## Unreleased (0.2.0)

### Added

- Visual editing hides Markdown syntax while keeping files in Markdown. Choose the mode in the note header, status bar or Editor settings.
- Find and replace in the search pane previews changes across notes, supports excluding individual matches and provides undo.
- Periodic notes cover weeks, months, quarters and years. A calendar pane opens or creates their notes.
- Folder notes open from folder rows. Folder links and embeds open a folder note or a listing of its contents.
- Display titles show a title property or first heading across navigation views. The setting is off by default.
- Default templates apply by folder rule or database view.
- Attachment settings control locations and naming. The attachment manager lists unused and missing files, with a preview and undo for cleanup.
- Graph presets save options with optional camera and pinned positions, separate defaults for local and global graphs and JSON import and export.
- Editorial, Instrument and Mosaic skins combine theme tokens with layout options under Settings, Appearance.
- Untagged code fences can detect a language for highlighting; a setting disables detection.

### Changed

- The left ribbon switches sidebar views and opens Graph view. Its Manage menu provides settings and workspace actions.
- The quick switcher and command palette share a window with Commands, Notes, Headings, Tags and Settings scopes.
- Tables edit in place with row and column controls, cell ranges and paste conversion. **Edit as Markdown** reveals the source.
- Properties collapse to a summary. Dates display in a chosen format while YAML retains ISO values.
- The database side peek docks inside its tab, with actions to open a note as a page or in another tab.
- Theme cards preview colors and layout. Appearance settings provide named accent choices.
- The graph's mosaic layout and the recent-commit strip are available across themes.

### Fixed

- Find and replace preserves undo when a note closes or is renamed and bounds regular-expression execution.
- Database view tabs remain readable and overflow into a menu; selected rows and cards remain visible beside the peek.
- Graph presets survive a failed load; graph zoom and pinned positions restore correctly.
- Attachment move undo keeps edits made after the move, and canvas backgrounds stay protected.
- Folder links, embedded-note editing and exported URLs resolve correctly.
- Menu triggers close an open menu on a second click. Date pickers close and return focus.
- Search and backlink snippets retain whitespace and display titles. Long property values show their full text on hover.

[Main-branch feature list](https://github.com/anilkeshwani/tessera/blob/main/docs/FEATURE_LIST.md) · [Changes since 0.1.0](https://github.com/anilkeshwani/tessera/compare/v0.1.0...main)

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

[Release feature list](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/FEATURE_LIST.md) · [[download|Download 0.1.0]] · [[0.1/index|Read the manual]]

## Differences between versions

Both versions keep note content in Markdown files. Unreleased features can change before release.

| Feature | 0.1.0 | 0.2.0 unreleased |
| --- | --- | --- |
| Editor modes | Live preview, source and reading | Adds visual editing |
| Search | Full-text search with operators | Adds replacement preview and undo across notes |
| Date-based notes | Daily notes | Adds weekly, monthly, quarterly and yearly notes plus calendar |
| Templates | Insert templates | Adds defaults by folder and database view |
| Folder navigation | File explorer | Adds folder notes and folder links |
| Note labels | File names and aliases | Adds optional display titles |
| Graph | Filters, groups and cached positions | Adds saved presets |
| Appearance | Themes and CSS snippets | Adds layout skins |
| Attachments | Paste, drop and viewers | Adds naming, locations and cleanup manager |
| Tables | Markdown table support | Adds in-place editing controls and range paste |
