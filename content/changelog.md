---
title: "Changelog"
description: "Release notes record the changes in each public Tessera release."
---

The changelog records differences between public Tessera releases.

## 0.10.0

Tessera 0.10.0 adds a Linux desktop app for x86-64, as an AppImage and a tar.gz.

Each release carries both files and `SHA256SUMS-linux.txt`. They are built on Ubuntu 22.04 and tested on Arch Linux before they are published. [[getting-started/install-linux|Install on Linux]] has the commands.

The Linux app keeps the window manager's own title bar, with the menu behind `Alt`, and uses `Ctrl` where macOS uses `Cmd`. The integrated terminal runs your login shell: `Ctrl` keys go to the shell, and `Ctrl+Shift+C` and `Ctrl+Shift+V` copy and paste. Sync tokens are encrypted with the desktop's keyring. When no keyring is running, the sync setup dialog says so and offers to store the token unencrypted.

The neural read aloud voices that run in a helper process, the translucent sidebar, buttons on notifications and following `obsidian://` links stay macOS only. There is no ARM build, install script or distribution package. System voices, spellcheck and Wayland without XWayland have not been checked on Linux.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.10.0.md)

## 0.9.0

Tessera 0.9.0 adds NeuTTS Mini 1, a neural voice in six languages, to read aloud on Apple silicon Macs.

NeuTTS Mini 1 (Neuphonic) has 13 voices in English, German, Spanish, French, Italian and Portuguese, and each voice speaks its own language. Settings, Read aloud, Neural voices lists it, and it needs no voice lab folder and no Python. After one dialog that names both sources, it downloads 89 MB: the model from `neuphonic/neutts-mini-1` on Hugging Face and the maker's engine library from its `neutts` 2.1.0 package on PyPI. Every file is checked against a pinned size and SHA-256 checksum.

The model is gated. Accept its terms on the [model page](https://huggingface.co/neuphonic/neutts-mini-1) and run `hf auth login` in a terminal before the download. Tessera reads the saved login or `HF_TOKEN`, sends it to huggingface.co only and does not store it.

The voice runs in a sandboxed helper process that has no network access and cannot read a vault or the Hugging Face login. It reads numbers, dates and symbols itself in each language.

The model and its library are under the NeuTTS Open License 1.1, which allows commercial use only by organizations with less than 1 million US dollars of annual revenue. Tessera ships neither of them.

A sentence with many digits, such as a phone number or a large amount, is no longer replaced by the skip chime with an engine that reads numbers itself.

Intel Macs list NeuTTS Mini 1 as "Not for this Mac". Nobody has judged how its voices sound, and its speed has been measured only in a virtual machine. A sentence the library refuses, such as one that would take more than 30 seconds to speak, is skipped without a sound.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.9.0.md)

## 0.8.0

Tessera 0.8.0 resolves links through a note's `aliases` property.

A link can use any name listed under `aliases` in a note's properties. If `People/Lawrence R. Rabiner.md` has the alias `L. Rabiner`, then `[[L. Rabiner]]` and `[[People/L. Rabiner]]` both open it, and both count among its backlinks. In 0.7.0 such links were unresolved. A file with the linked name always wins over an alias, and a link with a folder matches only notes in that folder.

Adding or removing an alias updates the links that use it without a restart. Renaming or moving a note leaves alias links as written. Obsidian does not resolve links through aliases, so these links show as unresolved there.

Links in a note open in reading view update their unresolved styling when the vault's index changes.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.8.0.md)

## 0.7.0

Tessera 0.7.0 adds an integrated terminal to the desktop app, sets note text to the sidebar text size and writes italics with underscores.

<kbd>Ctrl+`</kbd> opens a terminal panel under the tabs in the desktop app. It runs your login shell in the vault folder, so your dotfiles and `PATH` load as they do in any other terminal. The shell keeps running while the panel is hidden. Colors and font follow the theme, and the panel height is saved with the vault.

Note text in the reading view and the editor defaults to the sidebar text size, 13px on desktop, where it was 16px. Phones and tablets keep 16px. A vault opened in an earlier version keeps 16px until you reset "Font size" under Settings, Appearance.

The italic command writes `_text_` where it wrote `*text*`. "Italic marker" under Settings, Editor switches back to asterisks. Inside a word the command uses asterisks whatever the setting, because Markdown ignores underscores next to a letter or digit.

Settings opens on General on desktop.

A plugin runs in the same page as the terminal, so an enabled plugin can start a shell and send it commands without asking. Enable only plugins you trust.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.7.0.md)

## 0.6.3

Tessera 0.6.3 shows the selection inside inline code.

Text selected inside inline code shows the selection color in live preview. In 0.6.2 selected inline code looked unselected, because its background covered the selection. Source mode was already correct.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.6.3.md)

## 0.6.2

Tessera 0.6.2 shows the selection inside code blocks and makes line start in a list item stop after the marker.

Text selected inside a code block shows the selection color in live preview and source mode. In 0.6.1 selected code looked unselected, because the block's background covered the selection. Inside a code block the color covers the text only.

<kbd>Home</kbd> and <kbd>Cmd+Left</kbd> in a list item go to the start of its text, after `- `, `1. ` or `- [ ] `. With <kbd>Shift</kbd> they select the text without the marker. A second press goes on to the start of the line, and <kbd>Ctrl+A</kbd> on a Mac goes straight there.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.6.2.md)

## 0.6.1

Tessera 0.6.1 fixes the order of results in the quick switcher and adds a neural read aloud voice that the desktop app downloads on request.

The quick switcher lists every note on disk before a link to a note that does not exist. In 0.6.0 a query with a folder, such as `people/ada`, listed every matching "Not created yet" link above the real notes in that folder.

Settings, Read aloud, Neural voices lists the Phonon voice. Choosing it opens a dialog that names the source, the size (72 MB) and the license, then downloads the files and reads with them inside the app. The system voices stay the default, and Tessera never downloads a voice unless you ask. Phonon is in the desktop app only.

| Fix | Behavior |
| --- | --- |
| Folders moved into a vault | The notes inside a folder that is moved or renamed into a vault from outside Tessera show at once. Before, they appeared at the next launch. |
| Database cell editors | A database keeps a cell editor open when it re-evaluates. Before, an editor opened just after another cell was edited could close and lose what was typed. |
| Settings before a reload | In the web app, a setting changed less than a second before a reload or close is kept, for example a folder that was just expanded. |
| Views that load on first use | The backlinks footer, date pickers, canvas, diagram, graph and diff views no longer stay empty when two open at once and one is closed. |

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.6.1.md)

## 0.6.0

Tessera 0.6.0 adds five features: tasks with repeats and reminders, a PDF reader with annotations, a diagram editor, read aloud and encrypted notes.

| Change | Behavior |
| --- | --- |
| [[editing/tasks|Tasks]] | Every checkbox is a task with a due date, priority, repeat rule and reminder stored on its own line. The Tasks pane groups and filters tasks, and a `tasks` code block runs a query inside a note. Reminders arrive as system notifications while Tessera is running. |
| [[editing/pdf-reader|PDF reader]] | PDFs open in Tessera's reader with text selection, find, an outline and page links. Highlights, underlines, strikethroughs, rectangles and notes are saved in a Markdown note beside the PDF, and the PDF file is never changed. A setting adds PDF text to vault search. |
| [[editing/diagrams|Diagrams]] | `.drawio` files open in a diagram editor with a toolbar, shape library, style panel, layers and pages. Diagrams embed in notes and export to SVG, PNG and PDF. Two versions of a diagram can be compared shape by shape, and a shape can link to a note. |
| [[editing/read-aloud|Read aloud]] | Tessera reads a note, a section, a selection or the text from the cursor with the system voices and highlights the sentence being spoken. Nothing is sent to the network. |
| [[editing/encrypted-notes|Encrypted notes and locked folders]] | A note can be protected with a password and a folder can be locked. Files are encrypted on disk in the `age` format, and setup shows a recovery key first. This feature is experimental: keep a backup of anything you encrypt. |

The "Vim key bindings" switch in Settings is removed. It never enabled Vim editing.

Reminders need Tessera to be running. PDFs have no free-hand drawing. Vaults on a remote host and in the mobile app show locked items as locked and cannot create or open them.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.6.0.md)

## 0.5.0

Tessera 0.5.0 follows `obsidian://` links that other apps open, so the Obsidian Web Clipper, Shortcuts and launchers can save into a Tessera vault.

The setting "Open Obsidian links in Tessera" under Settings, Files and links makes Tessera the macOS handler for `obsidian://` links. It is off until you turn it on. The `open`, `new`, `search` and `daily` actions work from outside the app under the `obsidian://` and `tessera://` schemes, and a link reaches the vault it names. See [[reference/note-uris|Note URIs]].

Tessera asks before a link creates or changes a note. The question names the note, the vault and the number of characters, and it opens with the focus on Cancel.

The `heading`, `spacing`, `paneType`, `x-success` and `x-error` parameters are ignored, and the `unique` action is not supported. A link has to name the vault by its name.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.5.0.md)

## 0.4.1

Tessera 0.4.1 fixes how a remote vault behaves when its folder is deleted, moved or on a disk that is not mounted. Opening such a vault shows "Folder not found" with the choice to open the offline copy, remove the vault or cancel. A vault that loses its folder while open says so within about two seconds, keeps the notes you have opened and saves your changes to the server when the folder is back.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.4.1.md)

## 0.4.0

Tessera 0.4.0 opens a vault that lives on another machine, over SSH. The macOS app edits the files in place on the server and keeps no copy of the vault on your computer.

| Change | Behavior |
| --- | --- |
| [[getting-started/remote-vaults|Open remote vault]] | Enter a host as `user@host` or an alias from `~/.ssh/config`, browse the server's folders and open one as a vault. Tessera runs your own `ssh` and never asks for a password. |
| Server requirements | The server needs Node 20 or later, and Git 2.31 or later for Git features. The first connection installs a small server program in your home folder there. It runs only while a vault is open and opens no port. |
| Features | Notes, links, search, the graph, canvases, databases and Source Control work as they do in a local vault. Commits, pulls and pushes run on the server. |
| Saving | A save never overwrites a change made on the server. Tessera merges the server's change into the note, and keeps the server's version as a conflict copy when both sides changed the same lines. |
| Offline | Notes you have opened stay readable when the connection drops. Edits to notes are kept on your computer and saved when the connection returns. |

Built-in sync, the system trash and Reveal in Finder are off for remote vaults. Canvas and database edits made offline are lost if you quit the app while still offline. Remote vaults are in the macOS app only.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.4.0.md)

## 0.3.0

Tessera 0.3.0 adds a Home page, a Tasks pane with due dates, a database calendar and drag between database groups. Canvas cards take part in links, and Mosaic is the default theme.

| Change | Behavior |
| --- | --- |
| [[getting-started/home|Home]] | Home opens in a vault with no tabs to restore and when you close the last tab. It lists recent notes, recently edited notes and bookmarks beside quick actions. Settings, General, Empty workspace can keep the workspace blank instead. |
| [[navigating/tasks-pane|Tasks pane]] | The pane lists every task in the vault, grouped by due date. Live preview renders custom task statuses such as `[-]` and `[!]` as checkboxes. |
| [[databases/calendar-layout|Database calendar]] | The Calendar layout shows notes on a month grid, a week or day timeline or an agenda. Drag an entry to reschedule it. |
| Database groups | In a grouped Table, List or Gallery, drag a row or card onto another group to change its group. Boards show dates on cards and move several selected cards together. |
| Canvas | Links inside [[navigating/canvas|canvas]] cards appear in backlinks and the graph, and renaming a note rewrites them. Canvas keys are commands you can rebind. |
| Links and export | `obsidian://` and `tessera://` links in notes open notes, searches and daily notes. Copy as rich text pastes a note with its formatting into other apps, and HTML export adds heading anchors and a table of contents. |

Mosaic is the default theme for new vaults and the plain theme is renamed Vanilla. A vault with saved settings keeps its theme. <kbd>Cmd+O</kbd> opens the quick switcher, and Switch vault moves to <kbd>Cmd+K Cmd+O</kbd>.

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.3.0.md)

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

[Release notes source](https://github.com/anilkeshwani/tessera/blob/main/docs/RELEASE_NOTES_0.2.0.md) · [[download|Download the latest release]]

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
