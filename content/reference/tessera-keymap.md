---
title: "Tessera keymap"
description: "All built-in command bindings for the Tessera preset, resolved for macOS, Windows and Linux in Tessera 0.2.0."
order: 2
---

The Tessera preset is the default keymap. It includes two-step chords. These tables resolve the 0.2.0 keymap rules for each platform before user overrides. Unbound commands appear with no key.

Read each condition literally: `editorTextFocus` means the text editor has focus, `visualEditorTextFocus` means text in a visual editing surface has focus, `searchPanelFocus` means its find panel has focus and `activeViewType` identifies the active view. A blank condition means the binding is global. `!` means negation, `&&` means both conditions and `||` means either condition. Default chords that start with <kbd>Cmd+K</kbd> carry `!visualEditorTextFocus` because <kbd>Cmd+K</kbd> opens the link popover in visual editing text.

## File explorer

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Copy file path (`app:copy-path`) | <kbd>Cmd+K</kbd> then <kbd>P</kbd> | <kbd>Ctrl+K</kbd> then <kbd>P</kbd> | <kbd>Ctrl+K</kbd> then <kbd>P</kbd> | `!visualEditorTextFocus` |
| Delete current file (`app:delete-file`) | Unbound | Unbound | Unbound |  |
| Duplicate current file (`app:duplicate-file`) | Unbound | Unbound | Unbound |  |
| Manage workspace layouts (`app:manage-workspaces`) | Unbound | Unbound | Unbound |  |
| Move current file to another folder (`app:move-file`) | Unbound | Unbound | Unbound |  |
| Create new note (`app:new-note`) | <kbd>Cmd+N</kbd> | <kbd>Ctrl+N</kbd> | <kbd>Ctrl+N</kbd> |  |
| Create new note in new tab (`app:new-note-tab`) | Unbound | Unbound | Unbound |  |
| Rename file (`app:rename-file`) | <kbd>F2</kbd> | <kbd>F2</kbd> | <kbd>F2</kbd> | `!explorerFocus` |
| Reveal file in file explorer (`app:reveal-in-explorer`) | Unbound | Unbound | Unbound |  |
| Reveal file in Finder (`app:reveal-in-finder`) | <kbd>Cmd+K</kbd> then <kbd>R</kbd> | <kbd>Ctrl+K</kbd> then <kbd>R</kbd> | <kbd>Ctrl+K</kbd> then <kbd>R</kbd> | `!visualEditorTextFocus` |
| Move selected file or folder down in manual order (`file-explorer:move-item-down`) | Unbound | Unbound | Unbound |  |
| Move selected file or folder up in manual order (`file-explorer:move-item-up`) | Unbound | Unbound | Unbound |  |
| Create new folder (`file-explorer:new-folder`) | Unbound | Unbound | Unbound |  |
| Show file explorer (`file-explorer:open`) | <kbd>Shift+Cmd+E</kbd> | <kbd>Ctrl+Shift+E</kbd> | <kbd>Ctrl+Shift+E</kbd> |  |
| Reveal current file in navigation (`file-explorer:reveal-active-file`) | <kbd>Cmd+K</kbd> then <kbd>E</kbd> | <kbd>Ctrl+K</kbd> then <kbd>E</kbd> | <kbd>Ctrl+K</kbd> then <kbd>E</kbd> | `!visualEditorTextFocus` |

## Navigation

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Navigate back (`app:go-back`) | <kbd>Ctrl+-</kbd> | <kbd>Alt+Left</kbd> | <kbd>Ctrl+Alt+-</kbd> |  |
| Navigate forward (`app:go-forward`) | <kbd>Ctrl+Shift+-</kbd> | <kbd>Alt+Right</kbd> | <kbd>Ctrl+Shift+-</kbd> |  |
| Follow link under cursor (`editor:follow-link`) | <kbd>F12</kbd> | <kbd>F12</kbd> | <kbd>F12</kbd> | `editorTextFocus` |
| Open link under cursor in new tab (`editor:follow-link-new-tab`) | <kbd>Option+Cmd+Enter</kbd> | <kbd>Ctrl+Alt+Enter</kbd> | <kbd>Ctrl+Alt+Enter</kbd> | `editorTextFocus` |
| Open link under cursor to the right (`editor:follow-link-split`) | <kbd>Cmd+K</kbd> then <kbd>F12</kbd> | <kbd>Ctrl+K</kbd> then <kbd>F12</kbd> | <kbd>Ctrl+K</kbd> then <kbd>F12</kbd> | `(editorTextFocus) && !visualEditorTextFocus` |
| Go to heading (`editor:go-to-heading`) | <kbd>Shift+Cmd+O</kbd> | <kbd>Ctrl+Shift+O</kbd> | <kbd>Ctrl+Shift+O</kbd> | `activeViewType == 'markdown'` |
| Go to line (`editor:go-to-line`) | <kbd>Ctrl+G</kbd> | <kbd>Ctrl+G</kbd> | <kbd>Ctrl+G</kbd> | `activeViewType == 'markdown'` |
| Random note: Open random note (`random-note:open`) | Unbound | Unbound | Unbound |  |
| Open quick switcher (`switcher:open`) | <kbd>Cmd+P</kbd> | <kbd>Ctrl+P</kbd> | <kbd>Ctrl+P</kbd> |  |

## General

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Import hotkeys from Obsidian (`app:import-obsidian-hotkeys`) | Unbound | Unbound | Unbound |  |
| Open keyboard shortcuts (`app:open-hotkeys`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+S</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+S</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+S</kbd> | `!visualEditorTextFocus` |
| Open keyboard shortcuts (JSON) (`app:open-hotkeys-json`) | Unbound | Unbound | Unbound |  |
| Open settings (`app:open-settings`) | <kbd>Cmd+,</kbd> | <kbd>Ctrl+,</kbd> | <kbd>Ctrl+,</kbd> |  |
| Show keyboard shortcuts cheat sheet (`app:print-keyboard-cheat-sheet`) | Unbound | Unbound | Unbound |  |
| Select keymap preset (`app:select-keymap-preset`) | Unbound | Unbound | Unbound |  |
| Open command palette (`command-palette:open`) | <kbd>Shift+Cmd+P</kbd><br /><kbd>F1</kbd> | <kbd>Ctrl+Shift+P</kbd><br /><kbd>F1</kbd> | <kbd>Ctrl+Shift+P</kbd><br /><kbd>F1</kbd> |  |
| Import settings from Obsidian (`obsidian-import:run`) | Unbound | Unbound | Unbound |  |
| Plugins: open plugins folder (`plugins:open-folder`) | Unbound | Unbound | Unbound |  |
| Plugins: reload all plugins (`plugins:reload`) | Unbound | Unbound | Unbound |  |
| CSS snippets: new snippet (`snippets:new`) | Unbound | Unbound | Unbound |  |
| CSS snippets: open snippets folder (`snippets:open-folder`) | Unbound | Unbound | Unbound |  |
| CSS snippets: reload snippets (`snippets:reload`) | Unbound | Unbound | Unbound |  |
| Sync: Show activity (`sync:activity`) | Unbound | Unbound | Unbound |  |
| Sync: Show history of the current note (`sync:file-history`) | Unbound | Unbound | Unbound |  |
| Sync: Sync now (`sync:now`) | <kbd>Cmd+K</kbd> then <kbd>S</kbd> | <kbd>Ctrl+K</kbd> then <kbd>S</kbd> | <kbd>Ctrl+K</kbd> then <kbd>S</kbd> | `!visualEditorTextFocus` |
| Sync: Set up or edit connection (`sync:setup`) | Unbound | Unbound | Unbound |  |
| Toggle light and dark theme (`theme:toggle`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+T</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+T</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+T</kbd> | `!visualEditorTextFocus` |
| Use system theme (`theme:use-system`) | Unbound | Unbound | Unbound |  |
| Themes: open themes folder (`themes:open-folder`) | Unbound | Unbound | Unbound |  |
| Themes: reload themes (`themes:reload`) | Unbound | Unbound | Unbound |  |

## Window

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Switch vault (`app:switch-vault`) | <kbd>Cmd+O</kbd> | <kbd>Ctrl+O</kbd> | <kbd>Ctrl+O</kbd> |  |
| Toggle zen mode (`app:toggle-zen-mode`) | <kbd>Cmd+K</kbd> then <kbd>Z</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Z</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Z</kbd> | `!visualEditorTextFocus` |
| Reset zoom (`window:reset-zoom`) | <kbd>Cmd+0</kbd> | <kbd>Ctrl+0</kbd> | <kbd>Ctrl+0</kbd> |  |
| Zoom in (`window:zoom-in`) | <kbd>Cmd+=</kbd><br /><kbd>Shift+Cmd+=</kbd> | <kbd>Ctrl+=</kbd><br /><kbd>Ctrl+Shift+=</kbd> | <kbd>Ctrl+=</kbd><br /><kbd>Ctrl+Shift+=</kbd> |  |
| Zoom out (`window:zoom-out`) | <kbd>Cmd+-</kbd> | <kbd>Ctrl+-</kbd> | <kbd>Ctrl+-</kbd> |  |

## Sidebars and panes

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Toggle left sidebar (`app:toggle-left-sidebar`) | <kbd>Cmd+B</kbd> | <kbd>Ctrl+B</kbd> | <kbd>Ctrl+B</kbd> | `!editorTextFocus` |
| Toggle left sidebar (`app:toggle-left-sidebar`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+B</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+B</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+B</kbd> | `!visualEditorTextFocus` |
| Toggle right sidebar (`app:toggle-right-sidebar`) | <kbd>Option+Cmd+B</kbd> | <kbd>Ctrl+Alt+B</kbd> | <kbd>Ctrl+Alt+B</kbd> |  |
| Backlinks: show backlinks pane (`backlinks:open`) | <kbd>Shift+Cmd+B</kbd> | <kbd>Ctrl+Shift+B</kbd> | <kbd>Ctrl+Shift+B</kbd> |  |
| Bookmarks: show bookmarks pane (`bookmarks:show`) | Unbound | Unbound | Unbound |  |
| Footnotes view: show footnotes (`footnotes:open`) | Unbound | Unbound | Unbound |  |
| Outgoing links: show outgoing links pane (`outgoing-links:open`) | Unbound | Unbound | Unbound |  |
| Outline: show outline (`outline:open`) | Unbound | Unbound | Unbound |  |
| Properties view: show file properties (`properties:open`) | Unbound | Unbound | Unbound |  |
| Properties view: show all properties (`properties:open-vault`) | Unbound | Unbound | Unbound |  |
| Tags: Delete tag... (`tags-view:delete-tag`) | Unbound | Unbound | Unbound |  |
| Tags: Merge tags... (`tags-view:merge-tags`) | Unbound | Unbound | Unbound |  |
| Tags view: show tags (`tags-view:open`) | Unbound | Unbound | Unbound |  |
| Tags: Rename tag... (`tags-view:rename-tag`) | Unbound | Unbound | Unbound |  |

## Appearance

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Appearance: toggle focus tile (`appearance:layout-focusTile`) | Unbound | Unbound | Unbound |  |
| Appearance: toggle folder colors (`appearance:layout-folderColor`) | Unbound | Unbound | Unbound |  |
| Appearance: toggle key legends (`appearance:layout-keyLegends`) | Unbound | Unbound | Unbound |  |
| Appearance: toggle margin notes (`appearance:layout-margin`) | Unbound | Unbound | Unbound |  |
| Appearance: toggle index command palette (`appearance:layout-palette`) | Unbound | Unbound | Unbound |  |
| Appearance: toggle recede while typing (`appearance:layout-recede`) | Unbound | Unbound | Unbound |  |
| Appearance: reset layout to theme default (`appearance:layout-reset`) | Unbound | Unbound | Unbound |  |
| Appearance: toggle rulers (`appearance:layout-rulers`) | Unbound | Unbound | Unbound |  |
| Appearance: toggle concordance search results (`appearance:layout-searchResults`) | Unbound | Unbound | Unbound |  |
| Appearance: toggle status bar readout (`appearance:layout-statusBar`) | Unbound | Unbound | Unbound |  |

## Attachments

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Attachments: find unused attachments (`attachments:find-unused`) | Unbound | Unbound | Unbound |  |

## Notes workflow

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Audio recorder: Start recording (`audio-recorder:start`) | Unbound | Unbound | Unbound |  |
| Audio recorder: Stop recording (`audio-recorder:stop`) | Unbound | Unbound | Unbound |  |
| Bookmarks: bookmark all tabs (`bookmarks:bookmark-all-tabs`) | Unbound | Unbound | Unbound |  |
| Bookmarks: bookmark block under cursor (`bookmarks:bookmark-block`) | Unbound | Unbound | Unbound |  |
| Bookmarks: bookmark current file (`bookmarks:bookmark-current-file`) | <kbd>Cmd+K</kbd> then <kbd>B</kbd> | <kbd>Ctrl+K</kbd> then <kbd>B</kbd> | <kbd>Ctrl+K</kbd> then <kbd>B</kbd> | `!visualEditorTextFocus` |
| Bookmarks: bookmark current search (`bookmarks:bookmark-current-search`) | Unbound | Unbound | Unbound |  |
| Bookmarks: bookmark heading under cursor (`bookmarks:bookmark-heading`) | Unbound | Unbound | Unbound |  |
| Bookmarks: open bookmark (`bookmarks:open`) | Unbound | Unbound | Unbound |  |
| Daily notes: Open next daily note (`daily-notes:open-next`) | Unbound | Unbound | Unbound |  |
| Monthly notes: Open next monthly note (`daily-notes:open-next-month`) | Unbound | Unbound | Unbound |  |
| Quarterly notes: Open next quarterly note (`daily-notes:open-next-quarter`) | Unbound | Unbound | Unbound |  |
| Weekly notes: Open next weekly note (`daily-notes:open-next-week`) | Unbound | Unbound | Unbound |  |
| Yearly notes: Open next yearly note (`daily-notes:open-next-year`) | Unbound | Unbound | Unbound |  |
| Daily notes: Open previous daily note (`daily-notes:open-previous`) | Unbound | Unbound | Unbound |  |
| Monthly notes: Open previous monthly note (`daily-notes:open-previous-month`) | Unbound | Unbound | Unbound |  |
| Quarterly notes: Open previous quarterly note (`daily-notes:open-previous-quarter`) | Unbound | Unbound | Unbound |  |
| Weekly notes: Open previous weekly note (`daily-notes:open-previous-week`) | Unbound | Unbound | Unbound |  |
| Yearly notes: Open previous yearly note (`daily-notes:open-previous-year`) | Unbound | Unbound | Unbound |  |
| Monthly notes: Open this month's note (`daily-notes:open-this-month`) | Unbound | Unbound | Unbound |  |
| Quarterly notes: Open this quarter's note (`daily-notes:open-this-quarter`) | Unbound | Unbound | Unbound |  |
| Weekly notes: Open this week's note (`daily-notes:open-this-week`) | Unbound | Unbound | Unbound |  |
| Yearly notes: Open this year's note (`daily-notes:open-this-year`) | Unbound | Unbound | Unbound |  |
| Daily notes: Open today's daily note (`daily-notes:open-today`) | <kbd>Cmd+K</kbd> then <kbd>D</kbd> | <kbd>Ctrl+K</kbd> then <kbd>D</kbd> | <kbd>Ctrl+K</kbd> then <kbd>D</kbd> | `!visualEditorTextFocus` |
| Daily notes: Open tomorrow's daily note (`daily-notes:open-tomorrow`) | Unbound | Unbound | Unbound |  |
| Daily notes: Open yesterday's daily note (`daily-notes:open-yesterday`) | Unbound | Unbound | Unbound |  |
| Export: Download this note as HTML (`export:note-html`) | Unbound | Unbound | Unbound |  |
| Export: Download the vault as a ZIP file (`export:vault-zip`) | Unbound | Unbound | Unbound |  |
| File recovery: Open snapshots (`file-recovery:open`) | Unbound | Unbound | Unbound |  |
| Importer: Convert links between Markdown and wikilink styles (`import:convert-links`) | Unbound | Unbound | Unbound |  |
| Importer: Convert wikilinks to Markdown links in this note (`import:convert-links-to-markdown`) | Unbound | Unbound | Unbound |  |
| Importer: Convert Markdown links to wikilinks in this note (`import:convert-links-to-wikilinks`) | Unbound | Unbound | Unbound |  |
| Importer: Convert wikilinks to Markdown links in the whole vault (`import:convert-vault-links-to-markdown`) | Unbound | Unbound | Unbound |  |
| Importer: Convert Markdown links to wikilinks in the whole vault (`import:convert-vault-links-to-wikilinks`) | Unbound | Unbound | Unbound |  |
| Importer: Import a folder of Markdown files (`import:markdown-folder`) | Unbound | Unbound | Unbound |  |
| Note composer: Extract current heading (`note-composer:extract-heading`) | Unbound | Unbound | Unbound |  |
| Note composer: Extract current selection (`note-composer:extract-selection`) | Unbound | Unbound | Unbound |  |
| Note composer: Merge current note into another file (`note-composer:merge`) | Unbound | Unbound | Unbound |  |
| Slides: Start presentation (`slides:start`) | Unbound | Unbound | Unbound |  |
| Templates: Insert template (`templates:insert`) | <kbd>Cmd+K</kbd> then <kbd>T</kbd> | <kbd>Ctrl+K</kbd> then <kbd>T</kbd> | <kbd>Ctrl+K</kbd> then <kbd>T</kbd> | `(editorTextFocus) && !visualEditorTextFocus` |
| Templates: Insert current date (`templates:insert-date`) | Unbound | Unbound | Unbound |  |
| Templates: Insert current time (`templates:insert-time`) | Unbound | Unbound | Unbound |  |
| Unique note creator: Create new unique note (`unique-note:create`) | Unbound | Unbound | Unbound |  |
| URI: Copy link to this note (`uri:copy-link`) | Unbound | Unbound | Unbound |  |
| Web viewer: Open web page (`web-viewer:open`) | Unbound | Unbound | Unbound |  |

## Databases

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Databases: Insert database into note (`bases:insert`) | Unbound | Unbound | Unbound |  |
| Databases: Create new database (`bases:new`) | Unbound | Unbound | Unbound |  |

## Canvas

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Convert card to file (`canvas:convert-to-file`) | Unbound | Unbound | Unbound |  |
| Create new canvas (`canvas:new`) | <kbd>Cmd+K</kbd> then <kbd>C</kbd> | <kbd>Ctrl+K</kbd> then <kbd>C</kbd> | <kbd>Ctrl+K</kbd> then <kbd>C</kbd> | `!visualEditorTextFocus` |
| Zoom canvas to fit (`canvas:zoom-to-fit`) | Unbound | Unbound | Unbound |  |

## Editor

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Add cursor above (`editor:add-cursor-above`) | <kbd>Option+Cmd+Up</kbd> | <kbd>Ctrl+Alt+Up</kbd> | <kbd>Shift+Alt+Up</kbd> | `editorTextFocus` |
| Add cursor below (`editor:add-cursor-below`) | <kbd>Option+Cmd+Down</kbd> | <kbd>Ctrl+Alt+Down</kbd> | <kbd>Shift+Alt+Down</kbd> | `editorTextFocus` |
| Add cursor at end of each selected line (`editor:add-cursors-line-ends`) | <kbd>Shift+Option+I</kbd> | <kbd>Shift+Alt+I</kbd> | <kbd>Shift+Alt+I</kbd> | `editorTextFocus && editorHasSelection` |
| Add file property (`editor:add-property`) | <kbd>Cmd+;</kbd> | <kbd>Ctrl+;</kbd> | <kbd>Ctrl+;</kbd> | `activeViewType == 'markdown'` |
| Copy note as HTML (`editor:copy-html`) | Unbound | Unbound | Unbound |  |
| Copy line up (`editor:copy-line-up`) | <kbd>Shift+Option+Up</kbd> | <kbd>Shift+Alt+Up</kbd> | <kbd>Ctrl+Shift+Alt+Up</kbd> | `editorTextFocus` |
| Cycle heading level (`editor:cycle-heading`) | Unbound | Unbound | Unbound |  |
| Delete line (`editor:delete-line`) | <kbd>Shift+Cmd+K</kbd> | <kbd>Ctrl+Shift+K</kbd> | <kbd>Ctrl+Shift+K</kbd> | `editorTextFocus` |
| Copy line down (`editor:duplicate-line`) | <kbd>Shift+Option+Down</kbd> | <kbd>Shift+Alt+Down</kbd> | <kbd>Ctrl+Shift+Alt+Down</kbd> | `editorTextFocus` |
| Edit embed at cursor (`editor:edit-embed`) | Unbound | Unbound | Unbound |  |
| Expand selection (`editor:expand-selection`) | <kbd>Ctrl+Shift+Cmd+Right</kbd> | <kbd>Shift+Alt+Right</kbd> | <kbd>Shift+Alt+Right</kbd> | `editorTextFocus` |
| Export to PDF (`editor:export-pdf`) | Unbound | Unbound | Unbound |  |
| Fold at cursor (`editor:fold`) | <kbd>Option+Cmd+[</kbd> | <kbd>Ctrl+Shift+[</kbd> | <kbd>Ctrl+Shift+[</kbd> | `editorTextFocus` |
| Fold all headings and lists (`editor:fold-all`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+0</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+0</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+0</kbd> | `(editorTextFocus) && !visualEditorTextFocus` |
| Indent list (`editor:indent`) | <kbd>Cmd+]</kbd> | <kbd>Ctrl+]</kbd> | <kbd>Ctrl+]</kbd> | `editorTextFocus` |
| Insert callout (`editor:insert-callout`) | Unbound | Unbound | Unbound |  |
| Insert code block (`editor:insert-codeblock`) | <kbd>Shift+Cmd+C</kbd> | <kbd>Ctrl+Shift+C</kbd> | <kbd>Ctrl+Shift+C</kbd> | `editorTextFocus` |
| Insert footnote (`editor:insert-footnote`) | Unbound | Unbound | Unbound |  |
| Insert horizontal rule (`editor:insert-hr`) | Unbound | Unbound | Unbound |  |
| Insert line above (`editor:insert-line-above`) | <kbd>Shift+Cmd+Enter</kbd> | <kbd>Ctrl+Shift+Enter</kbd> | <kbd>Ctrl+Shift+Enter</kbd> | `editorTextFocus` |
| Insert line below (`editor:insert-line-below`) | <kbd>Cmd+Enter</kbd> | <kbd>Ctrl+Enter</kbd> | <kbd>Ctrl+Enter</kbd> | `editorTextFocus` |
| Insert Markdown link (`editor:insert-link`) | <kbd>Option+Cmd+K</kbd> | <kbd>Ctrl+Alt+K</kbd> | <kbd>Ctrl+Alt+K</kbd> | `editorTextFocus` |
| Insert Markdown link (`editor:insert-link`) | <kbd>Cmd+K</kbd> | <kbd>Ctrl+K</kbd> | <kbd>Ctrl+K</kbd> | `visualEditorTextFocus` |
| Insert table (`editor:insert-table`) | Unbound | Unbound | Unbound |  |
| Insert internal link (`editor:insert-wikilink`) | <kbd>Option+Cmd+L</kbd> | <kbd>Ctrl+Alt+L</kbd> | <kbd>Ctrl+Alt+L</kbd> | `editorTextFocus` |
| Jump to matching bracket (`editor:jump-to-bracket`) | <kbd>Shift+Cmd+&#92;</kbd> | <kbd>Ctrl+Shift+&#92;</kbd> | <kbd>Ctrl+Shift+&#92;</kbd> | `editorTextFocus` |
| Move line down (`editor:move-line-down`) | <kbd>Option+Down</kbd> | <kbd>Alt+Down</kbd> | <kbd>Alt+Down</kbd> | `editorTextFocus` |
| Move line up (`editor:move-line-up`) | <kbd>Option+Up</kbd> | <kbd>Alt+Up</kbd> | <kbd>Alt+Up</kbd> | `editorTextFocus` |
| Open embedded note (`editor:open-embed`) | Unbound | Unbound | Unbound |  |
| Unindent list (`editor:outdent`) | <kbd>Cmd+[</kbd> | <kbd>Ctrl+[</kbd> | <kbd>Ctrl+[</kbd> | `editorTextFocus` |
| Paste without formatting (`editor:paste-plain`) | <kbd>Shift+Option+Cmd+V</kbd> | <kbd>Ctrl+Shift+Alt+V</kbd> | <kbd>Ctrl+Shift+Alt+V</kbd> | `editorTextFocus` |
| Select all occurrences of selection (`editor:select-all-occurrences`) | <kbd>Shift+Cmd+L</kbd> | <kbd>Ctrl+Shift+L</kbd> | <kbd>Ctrl+Shift+L</kbd> | `editorTextFocus` |
| Select all occurrences of current word (`editor:select-all-occurrences-word`) | <kbd>Cmd+F2</kbd> | <kbd>Ctrl+F2</kbd> | <kbd>Ctrl+F2</kbd> | `editorTextFocus` |
| Select current line (`editor:select-line`) | <kbd>Cmd+L</kbd> | <kbd>Ctrl+L</kbd> | <kbd>Ctrl+L</kbd> | `editorTextFocus` |
| Add selection to next match (`editor:select-next-occurrence`) | <kbd>Cmd+D</kbd> | <kbd>Ctrl+D</kbd> | <kbd>Ctrl+D</kbd> | `editorTextFocus` |
| Set heading 1 (`editor:set-heading-1`) | <kbd>Option+Cmd+1</kbd> | <kbd>Ctrl+Alt+1</kbd> | <kbd>Ctrl+Alt+1</kbd> | `editorTextFocus` |
| Set heading 2 (`editor:set-heading-2`) | <kbd>Option+Cmd+2</kbd> | <kbd>Ctrl+Alt+2</kbd> | <kbd>Ctrl+Alt+2</kbd> | `editorTextFocus` |
| Set heading 3 (`editor:set-heading-3`) | <kbd>Option+Cmd+3</kbd> | <kbd>Ctrl+Alt+3</kbd> | <kbd>Ctrl+Alt+3</kbd> | `editorTextFocus` |
| Set heading 4 (`editor:set-heading-4`) | <kbd>Option+Cmd+4</kbd> | <kbd>Ctrl+Alt+4</kbd> | <kbd>Ctrl+Alt+4</kbd> | `editorTextFocus` |
| Set heading 5 (`editor:set-heading-5`) | <kbd>Option+Cmd+5</kbd> | <kbd>Ctrl+Alt+5</kbd> | <kbd>Ctrl+Alt+5</kbd> | `editorTextFocus` |
| Set heading 6 (`editor:set-heading-6`) | <kbd>Option+Cmd+6</kbd> | <kbd>Ctrl+Alt+6</kbd> | <kbd>Ctrl+Alt+6</kbd> | `editorTextFocus` |
| Switch to live preview (`editor:set-mode-live`) | Unbound | Unbound | Unbound |  |
| Editor: use visual editing (`editor:set-mode-visual`) | Unbound | Unbound | Unbound |  |
| Remove heading (`editor:set-paragraph`) | <kbd>Option+Cmd+0</kbd> | <kbd>Ctrl+Alt+0</kbd> | <kbd>Ctrl+Alt+0</kbd> | `editorTextFocus` |
| Show Markdown for this line (`editor:show-markdown-line`) | Unbound | Unbound | Unbound |  |
| Table: align center (`editor:table-align-center`) | Unbound | Unbound | Unbound |  |
| Table: align left (`editor:table-align-left`) | Unbound | Unbound | Unbound |  |
| Table: align right (`editor:table-align-right`) | Unbound | Unbound | Unbound |  |
| Table: insert column right (`editor:table-column-after`) | Unbound | Unbound | Unbound |  |
| Table: insert column left (`editor:table-column-before`) | Unbound | Unbound | Unbound |  |
| Table: delete column (`editor:table-column-delete`) | Unbound | Unbound | Unbound |  |
| Table: duplicate column (`editor:table-column-duplicate`) | Unbound | Unbound | Unbound |  |
| Table: move column left (`editor:table-column-left`) | Unbound | Unbound | Unbound |  |
| Table: move column right (`editor:table-column-right`) | Unbound | Unbound | Unbound |  |
| Table: select column (`editor:table-column-select`) | Unbound | Unbound | Unbound |  |
| Table: copy range as markdown (`editor:table-copy-markdown`) | Unbound | Unbound | Unbound |  |
| Table: copy range as tab-separated text (`editor:table-copy-tsv`) | Unbound | Unbound | Unbound |  |
| Table: fit column to content (`editor:table-fit`) | Unbound | Unbound | Unbound |  |
| Table: paste range (`editor:table-paste`) | Unbound | Unbound | Unbound |  |
| Table: edit as markdown (`editor:table-raw`) | Unbound | Unbound | Unbound |  |
| Table: reset widths (`editor:table-reset-widths`) | Unbound | Unbound | Unbound |  |
| Table: insert row below (`editor:table-row-after`) | Unbound | Unbound | Unbound |  |
| Table: insert row above (`editor:table-row-before`) | Unbound | Unbound | Unbound |  |
| Table: delete row (`editor:table-row-delete`) | Unbound | Unbound | Unbound |  |
| Table: move row down (`editor:table-row-down`) | Unbound | Unbound | Unbound |  |
| Table: duplicate row (`editor:table-row-duplicate`) | Unbound | Unbound | Unbound |  |
| Table: select row (`editor:table-row-select`) | Unbound | Unbound | Unbound |  |
| Table: move row up (`editor:table-row-up`) | Unbound | Unbound | Unbound |  |
| Table: sort ascending (`editor:table-sort-asc`) | Unbound | Unbound | Unbound |  |
| Table: sort descending (`editor:table-sort-desc`) | Unbound | Unbound | Unbound |  |
| Table: keep first column visible (`editor:table-sticky`) | Unbound | Unbound | Unbound |  |
| Toggle blockquote (`editor:toggle-blockquote`) | <kbd>Shift+Cmd+.</kbd> | <kbd>Ctrl+Shift+.</kbd> | <kbd>Ctrl+Shift+.</kbd> | `editorTextFocus` |
| Toggle bold (`editor:toggle-bold`) | <kbd>Cmd+B</kbd> | <kbd>Ctrl+B</kbd> | <kbd>Ctrl+B</kbd> | `editorTextFocus` |
| Toggle bullet list (`editor:toggle-bullet-list`) | <kbd>Shift+Cmd+8</kbd> | <kbd>Ctrl+Shift+8</kbd> | <kbd>Ctrl+Shift+8</kbd> | `editorTextFocus` |
| Toggle checklist (`editor:toggle-checklist`) | <kbd>Shift+Cmd+9</kbd> | <kbd>Ctrl+Shift+9</kbd> | <kbd>Ctrl+Shift+9</kbd> | `editorTextFocus` |
| Toggle checkbox status (`editor:toggle-checklist-status`) | <kbd>Option+Cmd+X</kbd> | <kbd>Ctrl+Alt+X</kbd> | <kbd>Ctrl+Alt+X</kbd> | `editorTextFocus` |
| Toggle inline code (`editor:toggle-code`) | <kbd>Cmd+E</kbd> | <kbd>Ctrl+E</kbd> | <kbd>Ctrl+E</kbd> | `editorTextFocus` |
| Toggle comment (`editor:toggle-comment`) | <kbd>Cmd+/</kbd> | <kbd>Ctrl+/</kbd> | <kbd>Ctrl+/</kbd> | `editorTextFocus` |
| Toggle fold at cursor (`editor:toggle-fold`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+L</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+L</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+L</kbd> | `(editorTextFocus) && !visualEditorTextFocus` |
| Toggle highlight (`editor:toggle-highlight`) | <kbd>Shift+Cmd+H</kbd> | <kbd>Ctrl+Shift+H</kbd> | <kbd>Ctrl+Shift+H</kbd> | `editorTextFocus` |
| Toggle italic (`editor:toggle-italic`) | <kbd>Cmd+I</kbd> | <kbd>Ctrl+I</kbd> | <kbd>Ctrl+I</kbd> | `editorTextFocus` |
| Toggle inline math (`editor:toggle-math`) | <kbd>Shift+Cmd+M</kbd> | <kbd>Ctrl+Shift+M</kbd> | <kbd>Ctrl+Shift+M</kbd> | `editorTextFocus` |
| Toggle numbered list (`editor:toggle-numbered-list`) | <kbd>Shift+Cmd+7</kbd> | <kbd>Ctrl+Shift+7</kbd> | <kbd>Ctrl+Shift+7</kbd> | `editorTextFocus` |
| Toggle properties (`editor:toggle-properties`) | <kbd>Cmd+K</kbd> then <kbd>I</kbd> | <kbd>Ctrl+K</kbd> then <kbd>I</kbd> | <kbd>Ctrl+K</kbd> then <kbd>I</kbd> | `(activeViewType == 'markdown') && !visualEditorTextFocus` |
| Toggle reading view (`editor:toggle-reading`) | <kbd>Shift+Cmd+V</kbd> | <kbd>Ctrl+Shift+V</kbd> | <kbd>Ctrl+Shift+V</kbd> | `activeViewType == 'markdown'` |
| Open reading view to the side (`editor:toggle-reading-side`) | <kbd>Cmd+K</kbd> then <kbd>V</kbd> | <kbd>Ctrl+K</kbd> then <kbd>V</kbd> | <kbd>Ctrl+K</kbd> then <kbd>V</kbd> | `(activeViewType == 'markdown') && !visualEditorTextFocus` |
| Toggle live preview and source mode (`editor:toggle-source`) | <kbd>Cmd+K</kbd> then <kbd>M</kbd> | <kbd>Ctrl+K</kbd> then <kbd>M</kbd> | <kbd>Ctrl+K</kbd> then <kbd>M</kbd> | `(activeViewType == 'markdown') && !visualEditorTextFocus` |
| Toggle strikethrough (`editor:toggle-strikethrough`) | <kbd>Shift+Cmd+X</kbd> | <kbd>Ctrl+Shift+X</kbd> | <kbd>Ctrl+Shift+X</kbd> | `editorTextFocus` |
| Undo last cursor operation (`editor:undo-selection`) | <kbd>Cmd+U</kbd> | <kbd>Ctrl+U</kbd> | <kbd>Ctrl+U</kbd> | `editorTextFocus` |
| Unfold at cursor (`editor:unfold`) | <kbd>Option+Cmd+]</kbd> | <kbd>Ctrl+Shift+]</kbd> | <kbd>Ctrl+Shift+]</kbd> | `editorTextFocus` |
| Unfold all headings and lists (`editor:unfold-all`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+J</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+J</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+J</kbd> | `(editorTextFocus) && !visualEditorTextFocus` |

## Search

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Search current file (`editor:find`) | <kbd>Cmd+F</kbd> | <kbd>Ctrl+F</kbd> | <kbd>Ctrl+F</kbd> |  |
| Find next (`editor:find-next`) | <kbd>Cmd+G</kbd> | <kbd>F3</kbd> | <kbd>F3</kbd> | `editorFocus \|\| activeViewType == 'markdown'` |
| Find previous (`editor:find-previous`) | <kbd>Shift+Cmd+G</kbd> | <kbd>Shift+F3</kbd> | <kbd>Shift+F3</kbd> | `editorFocus \|\| activeViewType == 'markdown'` |
| Find: select all matches (`editor:find-select-all`) | <kbd>Option+Enter</kbd> | <kbd>Alt+Enter</kbd> | <kbd>Alt+Enter</kbd> | `searchPanelFocus` |
| Find: toggle match case (`editor:find-toggle-case`) | <kbd>Option+Cmd+C</kbd> | <kbd>Alt+C</kbd> | <kbd>Alt+C</kbd> | `searchPanelFocus` |
| Find: toggle regular expression (`editor:find-toggle-regex`) | <kbd>Option+Cmd+R</kbd> | <kbd>Alt+R</kbd> | <kbd>Alt+R</kbd> | `searchPanelFocus` |
| Find: toggle whole word (`editor:find-toggle-word`) | <kbd>Option+Cmd+W</kbd> | <kbd>Alt+W</kbd> | <kbd>Alt+W</kbd> | `searchPanelFocus` |
| Search and replace in current file (`editor:replace`) | <kbd>Option+Cmd+F</kbd> | <kbd>Ctrl+Alt+F</kbd><br /><kbd>Ctrl+H</kbd> | <kbd>Ctrl+Alt+F</kbd><br /><kbd>Ctrl+H</kbd> |  |
| Search: search in all files (`global-search:open`) | <kbd>Shift+Cmd+F</kbd> | <kbd>Ctrl+Shift+F</kbd> | <kbd>Ctrl+Shift+F</kbd> |  |
| Search: replace in all notes (`global-search:replace`) | <kbd>Shift+Option+Cmd+F</kbd> | <kbd>Ctrl+Shift+Alt+F</kbd> | <kbd>Ctrl+Shift+Alt+F</kbd> |  |
| Search: undo last replace (`global-search:undo-replace`) | Unbound | Unbound | Unbound |  |

## Git

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Git: Abort merge, rebase, cherry-pick or revert (`git:abort-operation`) | Unbound | Unbound | Unbound |  |
| Git: Add remote... (`git:add-remote`) | Unbound | Unbound | Unbound |  |
| Git: Amend last commit (`git:amend`) | Unbound | Unbound | Unbound |  |
| Git: Checkout to... (`git:checkout`) | Unbound | Unbound | Unbound |  |
| Git: Cherry-pick... (`git:cherry-pick`) | Unbound | Unbound | Unbound |  |
| Git: Commit (`git:commit`) | Unbound | Unbound | Unbound |  |
| Git: Commit all (`git:commit-all`) | Unbound | Unbound | Unbound |  |
| Git: Commit all with dated message (`git:commit-dated`) | Unbound | Unbound | Unbound |  |
| Git: Commit staged and push (`git:commit-push`) | Unbound | Unbound | Unbound |  |
| Git: Commit and sync (`git:commit-sync`) | Unbound | Unbound | Unbound |  |
| Git: Continue merge, rebase, cherry-pick or revert (`git:continue-operation`) | Unbound | Unbound | Unbound |  |
| Git: Copy describe (`git:copy-describe`) | Unbound | Unbound | Unbound |  |
| Git: Create branch... (`git:create-branch`) | Unbound | Unbound | Unbound |  |
| Git: Create branch from... (`git:create-branch-from`) | Unbound | Unbound | Unbound |  |
| Git: Create tag... (`git:create-tag`) | Unbound | Unbound | Unbound |  |
| Git: Delete branch... (`git:delete-branch`) | Unbound | Unbound | Unbound |  |
| Git: Delete tag... (`git:delete-tag`) | Unbound | Unbound | Unbound |  |
| Git: Discard all changes (`git:discard-all`) | Unbound | Unbound | Unbound |  |
| Git: Discard changes in current file (`git:discard-file`) | Unbound | Unbound | Unbound |  |
| Git: Fetch (`git:fetch`) | Unbound | Unbound | Unbound |  |
| Git: Fetch all and prune (`git:fetch-all-prune`) | Unbound | Unbound | Unbound |  |
| Git: Force push (with lease) (`git:force-push`) | Unbound | Unbound | Unbound |  |
| Git: Initialize repository (`git:init`) | Unbound | Unbound | Unbound |  |
| Git: Merge branch into current... (`git:merge-branch`) | Unbound | Unbound | Unbound |  |
| Git: Next change in diff (`git:next-change`) | <kbd>F7</kbd> | <kbd>F7</kbd> | <kbd>F7</kbd> |  |
| Git: Open source control (`git:open`) | Unbound | Unbound | Unbound |  |
| Git: Open all changes (`git:open-all-changes`) | Unbound | Unbound | Unbound |  |
| Git: Open changes of current file (`git:open-changes`) | Unbound | Unbound | Unbound |  |
| Git: Open changes of last commit (`git:open-last-commit`) | Unbound | Unbound | Unbound |  |
| Git: Open staged changes (`git:open-staged`) | Unbound | Unbound | Unbound |  |
| Git: Previous change in diff (`git:previous-change`) | <kbd>Shift+F7</kbd> | <kbd>Shift+F7</kbd> | <kbd>Shift+F7</kbd> |  |
| Git: Publish branch (`git:publish-branch`) | Unbound | Unbound | Unbound |  |
| Git: Pull (`git:pull`) | Unbound | Unbound | Unbound |  |
| Git: Pull from all remotes and prune (`git:pull-all-prune`) | Unbound | Unbound | Unbound |  |
| Git: Pull, commit all and push (`git:pull-commit-push`) | Unbound | Unbound | Unbound |  |
| Git: Pull (rebase) (`git:pull-rebase`) | Unbound | Unbound | Unbound |  |
| Git: Push (`git:push`) | Unbound | Unbound | Unbound |  |
| Git: Push tags (`git:push-tags`) | Unbound | Unbound | Unbound |  |
| Git: Rebase current branch onto... (`git:rebase-branch`) | Unbound | Unbound | Unbound |  |
| Git: Refresh (`git:refresh`) | Unbound | Unbound | Unbound |  |
| Git: Remotes... (`git:remotes`) | Unbound | Unbound | Unbound |  |
| Git: Remove remote... (`git:remove-remote`) | Unbound | Unbound | Unbound |  |
| Git: Rename branch... (`git:rename-branch`) | Unbound | Unbound | Unbound |  |
| Git: Revert commit... (`git:revert-commit`) | Unbound | Unbound | Unbound |  |
| Git: Show history of current note (`git:show-file-history`) | Unbound | Unbound | Unbound |  |
| Git: Show history (`git:show-history`) | Unbound | Unbound | Unbound |  |
| Git: Stage all changes (`git:stage-all`) | Unbound | Unbound | Unbound |  |
| Git: Stage current file (`git:stage-file`) | Unbound | Unbound | Unbound |  |
| Git: Stash (`git:stash`) | Unbound | Unbound | Unbound |  |
| Git: Apply stash... (`git:stash-apply`) | Unbound | Unbound | Unbound |  |
| Git: Drop stash... (`git:stash-drop`) | Unbound | Unbound | Unbound |  |
| Git: Stash (include untracked) (`git:stash-include-untracked`) | Unbound | Unbound | Unbound |  |
| Git: Stashes... (`git:stash-list`) | Unbound | Unbound | Unbound |  |
| Git: Pop stash... (`git:stash-pop`) | Unbound | Unbound | Unbound |  |
| Git: Pop latest stash (`git:stash-pop-latest`) | Unbound | Unbound | Unbound |  |
| Git: Sync (pull, then push) (`git:sync`) | Unbound | Unbound | Unbound |  |
| Git: Tags... (`git:tags`) | Unbound | Unbound | Unbound |  |
| Git: Toggle blame for current note (`git:toggle-blame`) | Unbound | Unbound | Unbound |  |
| Git: Toggle change markers in the editor (`git:toggle-gutter`) | Unbound | Unbound | Unbound |  |
| Git: Undo last commit (`git:undo-commit`) | Unbound | Unbound | Unbound |  |
| Git: Unstage all changes (`git:unstage-all`) | Unbound | Unbound | Unbound |  |
| Git: Unstage current file (`git:unstage-file`) | Unbound | Unbound | Unbound |  |
| Git: Add worktree... (`git:worktree-add`) | Unbound | Unbound | Unbound |  |
| Git: Prune worktrees (`git:worktree-prune`) | Unbound | Unbound | Unbound |  |
| Git: Remove worktree... (`git:worktree-remove`) | Unbound | Unbound | Unbound |  |
| Git: Repair worktrees (`git:worktree-repair`) | Unbound | Unbound | Unbound |  |
| Git: Worktrees... (`git:worktrees`) | Unbound | Unbound | Unbound |  |

## Graph

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Graph view: Open graph view (`graph:open`) | <kbd>Ctrl+Shift+G</kbd> | <kbd>Ctrl+Shift+G</kbd> | <kbd>Ctrl+Shift+G</kbd> |  |
| Graph view: Open local graph (`graph:open-local`) | <kbd>Cmd+K</kbd> then <kbd>G</kbd> | <kbd>Ctrl+K</kbd> then <kbd>G</kbd> | <kbd>Ctrl+K</kbd> then <kbd>G</kbd> | `!visualEditorTextFocus` |
| Graph: apply preset... (`graph:preset-apply`) | Unbound | Unbound | Unbound |  |
| Graph: next preset (`graph:preset-next`) | Unbound | Unbound | Unbound |  |
| Graph: previous preset (`graph:preset-previous`) | Unbound | Unbound | Unbound |  |
| Graph: save current settings as preset (`graph:preset-save`) | Unbound | Unbound | Unbound |  |
| Graph view: Show graph settings (`graph:show-settings`) | Unbound | Unbound | Unbound |  |

## Tabs and panes

| Command | macOS | Windows | Linux | When |
| --- | --- | --- | --- | --- |
| Close current tab (`workspace:close`) | <kbd>Cmd+W</kbd> | <kbd>Ctrl+W</kbd> | <kbd>Ctrl+W</kbd> |  |
| Close all tabs (`workspace:close-all`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+W</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+W</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+W</kbd> | `!visualEditorTextFocus` |
| Close tab group (`workspace:close-group`) | <kbd>Cmd+K</kbd> then <kbd>W</kbd> | <kbd>Ctrl+K</kbd> then <kbd>W</kbd> | <kbd>Ctrl+K</kbd> then <kbd>W</kbd> | `!visualEditorTextFocus` |
| Close all other tabs (`workspace:close-others`) | <kbd>Option+Cmd+T</kbd> | <kbd>Ctrl+Alt+T</kbd> | <kbd>Ctrl+Alt+T</kbd> |  |
| Focus on tab group below (`workspace:focus-down`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+Down</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+Down</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+Down</kbd> | `!visualEditorTextFocus` |
| Focus tab group 1 (`workspace:focus-group-1`) | <kbd>Cmd+1</kbd> | <kbd>Ctrl+1</kbd> | <kbd>Ctrl+1</kbd> |  |
| Focus tab group 2 (`workspace:focus-group-2`) | <kbd>Cmd+2</kbd> | <kbd>Ctrl+2</kbd> | <kbd>Ctrl+2</kbd> |  |
| Focus tab group 3 (`workspace:focus-group-3`) | <kbd>Cmd+3</kbd> | <kbd>Ctrl+3</kbd> | <kbd>Ctrl+3</kbd> |  |
| Focus on tab group to the left (`workspace:focus-left`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+Left</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+Left</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+Left</kbd> | `!visualEditorTextFocus` |
| Focus on tab group to the right (`workspace:focus-right`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+Right</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+Right</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+Right</kbd> | `!visualEditorTextFocus` |
| Focus on tab group above (`workspace:focus-up`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+Up</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+Up</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+Up</kbd> | `!visualEditorTextFocus` |
| Go to last tab (`workspace:goto-last-tab`) | <kbd>Ctrl+9</kbd> | <kbd>Alt+9</kbd> | <kbd>Alt+9</kbd> |  |
| Go to tab #1 (`workspace:goto-tab-1`) | <kbd>Ctrl+1</kbd> | <kbd>Alt+1</kbd> | <kbd>Alt+1</kbd> |  |
| Go to tab #2 (`workspace:goto-tab-2`) | <kbd>Ctrl+2</kbd> | <kbd>Alt+2</kbd> | <kbd>Alt+2</kbd> |  |
| Go to tab #3 (`workspace:goto-tab-3`) | <kbd>Ctrl+3</kbd> | <kbd>Alt+3</kbd> | <kbd>Alt+3</kbd> |  |
| Go to tab #4 (`workspace:goto-tab-4`) | <kbd>Ctrl+4</kbd> | <kbd>Alt+4</kbd> | <kbd>Alt+4</kbd> |  |
| Go to tab #5 (`workspace:goto-tab-5`) | <kbd>Ctrl+5</kbd> | <kbd>Alt+5</kbd> | <kbd>Alt+5</kbd> |  |
| Go to tab #6 (`workspace:goto-tab-6`) | <kbd>Ctrl+6</kbd> | <kbd>Alt+6</kbd> | <kbd>Alt+6</kbd> |  |
| Go to tab #7 (`workspace:goto-tab-7`) | <kbd>Ctrl+7</kbd> | <kbd>Alt+7</kbd> | <kbd>Alt+7</kbd> |  |
| Go to tab #8 (`workspace:goto-tab-8`) | <kbd>Ctrl+8</kbd> | <kbd>Alt+8</kbd> | <kbd>Alt+8</kbd> |  |
| Move tab into next group (`workspace:move-tab-next-group`) | <kbd>Ctrl+Cmd+Right</kbd> | <kbd>Ctrl+Alt+Right</kbd> | <kbd>Ctrl+Alt+Right</kbd> |  |
| Move tab into previous group (`workspace:move-tab-previous-group`) | <kbd>Ctrl+Cmd+Left</kbd> | <kbd>Ctrl+Alt+Left</kbd> | <kbd>Ctrl+Alt+Left</kbd> |  |
| New tab (`workspace:new-tab`) | <kbd>Cmd+T</kbd> | <kbd>Ctrl+T</kbd> | <kbd>Ctrl+T</kbd> |  |
| Go to next tab (`workspace:next-tab`) | <kbd>Ctrl+Tab</kbd><br /><kbd>Option+Cmd+Right</kbd> | <kbd>Ctrl+Tab</kbd><br /><kbd>Ctrl+PageDown</kbd> | <kbd>Ctrl+Tab</kbd><br /><kbd>Ctrl+PageDown</kbd> |  |
| Go to previous tab (`workspace:previous-tab`) | <kbd>Ctrl+Shift+Tab</kbd><br /><kbd>Option+Cmd+Left</kbd> | <kbd>Ctrl+Shift+Tab</kbd><br /><kbd>Ctrl+PageUp</kbd> | <kbd>Ctrl+Shift+Tab</kbd><br /><kbd>Ctrl+PageUp</kbd> |  |
| Split down (`workspace:split-down`) | <kbd>Cmd+K</kbd> then <kbd>Cmd+&#92;</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+&#92;</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Ctrl+&#92;</kbd> | `!visualEditorTextFocus` |
| Split right (`workspace:split-right`) | <kbd>Cmd+&#92;</kbd> | <kbd>Ctrl+&#92;</kbd> | <kbd>Ctrl+&#92;</kbd> |  |
| Toggle pin (`workspace:toggle-pin`) | <kbd>Cmd+K</kbd> then <kbd>Shift+Enter</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Shift+Enter</kbd> | <kbd>Ctrl+K</kbd> then <kbd>Shift+Enter</kbd> | `!visualEditorTextFocus` |
| Reopen closed tab (`workspace:undo-close-pane`) | <kbd>Shift+Cmd+T</kbd> | <kbd>Ctrl+Shift+T</kbd> | <kbd>Ctrl+Shift+T</kbd> |  |
| Workspaces: Load workspace layout (`workspaces:load`) | Unbound | Unbound | Unbound |  |
| Workspaces: Manage workspace layouts (`workspaces:manage`) | Unbound | Unbound | Unbound |  |
| Workspaces: Save workspace layout (`workspaces:save`) | Unbound | Unbound | Unbound |  |

## Local controls

Canvas, table cells, lists and dialogs also handle local keys. Those controls are described on their feature pages and do not all appear as rebindable commands. Native macOS menu roles and ordinary cursor, clipboard and undo keys are outside these tables.

## Related

- [[reference/keyboard-shortcuts|Keyboard shortcuts]]
- [[reference/commands|Commands]]
- [[reference/settings|Settings]]

[Default bindings](https://github.com/anilkeshwani/tessera/blob/main/src/core/keybindings/defaults.ts) · [Preset rules](https://github.com/anilkeshwani/tessera/blob/main/src/core/keybindings/presets.ts)
