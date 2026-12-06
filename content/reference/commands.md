---
title: "Command reference"
description: "Built-in command IDs and names in Tessera 0.2.0, grouped by purpose."
order: 4
---

The tables list built-in command IDs and their registered names in version 0.2.0. Availability depends on the platform, enabled features and active view. The Notes column marks commands that stay hidden from the palette but can still have shortcuts. Plugin commands depend on the plugins you install.

On macOS, `app:reveal-in-finder` is named Reveal file in Finder. Other platforms name it Show file in the system file manager.

The two file explorer commands `file-explorer:move-item-up` and `file-explorer:move-item-down` register when the file explorer loads its manual-order support, which happens when the sort order is Manual or when the vault has a saved manual order. A feature that you turn off under Feature toggles registers no commands.

## File explorer

| Command ID | Name | Notes |
| --- | --- | --- |
| `app:copy-path` | Copy file path |  |
| `app:delete-file` | Delete current file |  |
| `app:duplicate-file` | Duplicate current file |  |
| `app:manage-workspaces` | Manage workspace layouts | Hidden from the palette |
| `app:move-file` | Move current file to another folder |  |
| `app:new-note` | Create new note |  |
| `app:new-note-tab` | Create new note in new tab |  |
| `app:rename-file` | Rename file |  |
| `app:reveal-in-explorer` | Reveal file in file explorer | Hidden from the palette |
| `app:reveal-in-finder` | Reveal file in Finder |  |
| `file-explorer:move-item-down` | Move selected file or folder down in manual order |  |
| `file-explorer:move-item-up` | Move selected file or folder up in manual order |  |
| `file-explorer:new-folder` | Create new folder |  |
| `file-explorer:open` | Show file explorer |  |
| `file-explorer:reveal-active-file` | Reveal current file in navigation |  |

## Navigation

| Command ID | Name | Notes |
| --- | --- | --- |
| `app:go-back` | Navigate back |  |
| `app:go-forward` | Navigate forward |  |
| `editor:follow-link` | Follow link under cursor |  |
| `editor:follow-link-new-tab` | Open link under cursor in new tab |  |
| `editor:follow-link-split` | Open link under cursor to the right |  |
| `editor:go-to-heading` | Go to heading |  |
| `editor:go-to-line` | Go to line |  |
| `random-note:open` | Random note: Open random note |  |
| `switcher:open` | Open quick switcher |  |

## General

| Command ID | Name | Notes |
| --- | --- | --- |
| `app:import-obsidian-hotkeys` | Import hotkeys from Obsidian |  |
| `app:open-hotkeys` | Open keyboard shortcuts |  |
| `app:open-hotkeys-json` | Open keyboard shortcuts (JSON) |  |
| `app:open-settings` | Open settings |  |
| `app:print-keyboard-cheat-sheet` | Show keyboard shortcuts cheat sheet |  |
| `app:select-keymap-preset` | Select keymap preset |  |
| `command-palette:open` | Open command palette |  |
| `obsidian-import:run` | Import settings from Obsidian |  |
| `plugins:open-folder` | Plugins: open plugins folder |  |
| `plugins:reload` | Plugins: reload all plugins |  |
| `snippets:new` | CSS snippets: new snippet |  |
| `snippets:open-folder` | CSS snippets: open snippets folder |  |
| `snippets:reload` | CSS snippets: reload snippets |  |
| `sync:activity` | Sync: Show activity |  |
| `sync:file-history` | Sync: Show history of the current note |  |
| `sync:now` | Sync: Sync now |  |
| `sync:setup` | Sync: Set up or edit connection |  |
| `theme:toggle` | Toggle light and dark theme |  |
| `theme:use-system` | Use system theme |  |
| `themes:open-folder` | Themes: open themes folder |  |
| `themes:reload` | Themes: reload themes |  |

## Window

| Command ID | Name | Notes |
| --- | --- | --- |
| `app:switch-vault` | Switch vault |  |
| `app:toggle-zen-mode` | Toggle zen mode |  |
| `window:reset-zoom` | Reset zoom |  |
| `window:zoom-in` | Zoom in |  |
| `window:zoom-out` | Zoom out |  |

## Sidebars and panes

| Command ID | Name | Notes |
| --- | --- | --- |
| `app:toggle-left-sidebar` | Toggle left sidebar |  |
| `app:toggle-right-sidebar` | Toggle right sidebar |  |
| `app:toggle-ribbon` | Toggle ribbon |  |
| `backlinks:open` | Backlinks: show backlinks pane |  |
| `bookmarks:show` | Bookmarks: show bookmarks pane |  |
| `footnotes:open` | Footnotes view: show footnotes |  |
| `outgoing-links:open` | Outgoing links: show outgoing links pane |  |
| `outline:open` | Outline: show outline |  |
| `properties:open` | Properties view: show file properties |  |
| `properties:open-vault` | Properties view: show all properties |  |
| `tags-view:delete-tag` | Tags: Delete tag... |  |
| `tags-view:merge-tags` | Tags: Merge tags... |  |
| `tags-view:open` | Tags view: show tags |  |
| `tags-view:rename-tag` | Tags: Rename tag... |  |

## Appearance

Each toggle command switches one two-value layout option. Appearance: reset layout to theme default clears your layout overrides.

| Command ID | Name | Notes |
| --- | --- | --- |
| `appearance:layout-focusTile` | Appearance: toggle focus tile |  |
| `appearance:layout-folderColor` | Appearance: toggle folder colors |  |
| `appearance:layout-keyLegends` | Appearance: toggle key legends |  |
| `appearance:layout-margin` | Appearance: toggle margin notes |  |
| `appearance:layout-palette` | Appearance: toggle index command palette |  |
| `appearance:layout-recede` | Appearance: toggle recede while typing |  |
| `appearance:layout-reset` | Appearance: reset layout to theme default |  |
| `appearance:layout-rulers` | Appearance: toggle rulers |  |
| `appearance:layout-searchResults` | Appearance: toggle concordance search results |  |
| `appearance:layout-statusBar` | Appearance: toggle status bar readout |  |

## Attachments

| Command ID | Name | Notes |
| --- | --- | --- |
| `attachments:find-unused` | Attachments: find unused attachments |  |

## Notes workflow

The weekly, monthly, quarterly and yearly commands open the matching periodic note. When that period is off, the command shows a notice that points to Settings, Periodic notes.

| Command ID | Name | Notes |
| --- | --- | --- |
| `audio-recorder:start` | Audio recorder: Start recording |  |
| `audio-recorder:stop` | Audio recorder: Stop recording |  |
| `bookmarks:bookmark-all-tabs` | Bookmarks: bookmark all tabs |  |
| `bookmarks:bookmark-block` | Bookmarks: bookmark block under cursor |  |
| `bookmarks:bookmark-current-file` | Bookmarks: bookmark current file |  |
| `bookmarks:bookmark-current-search` | Bookmarks: bookmark current search |  |
| `bookmarks:bookmark-heading` | Bookmarks: bookmark heading under cursor |  |
| `bookmarks:open` | Bookmarks: open bookmark |  |
| `daily-notes:open-next` | Daily notes: Open next daily note |  |
| `daily-notes:open-next-month` | Monthly notes: Open next monthly note |  |
| `daily-notes:open-next-quarter` | Quarterly notes: Open next quarterly note |  |
| `daily-notes:open-next-week` | Weekly notes: Open next weekly note |  |
| `daily-notes:open-next-year` | Yearly notes: Open next yearly note |  |
| `daily-notes:open-previous` | Daily notes: Open previous daily note |  |
| `daily-notes:open-previous-month` | Monthly notes: Open previous monthly note |  |
| `daily-notes:open-previous-quarter` | Quarterly notes: Open previous quarterly note |  |
| `daily-notes:open-previous-week` | Weekly notes: Open previous weekly note |  |
| `daily-notes:open-previous-year` | Yearly notes: Open previous yearly note |  |
| `daily-notes:open-this-month` | Monthly notes: Open this month's note |  |
| `daily-notes:open-this-quarter` | Quarterly notes: Open this quarter's note |  |
| `daily-notes:open-this-week` | Weekly notes: Open this week's note |  |
| `daily-notes:open-this-year` | Yearly notes: Open this year's note |  |
| `daily-notes:open-today` | Daily notes: Open today's daily note |  |
| `daily-notes:open-tomorrow` | Daily notes: Open tomorrow's daily note |  |
| `daily-notes:open-yesterday` | Daily notes: Open yesterday's daily note |  |
| `export:note-html` | Export: Download this note as HTML |  |
| `export:vault-zip` | Export: Download the vault as a ZIP file |  |
| `file-recovery:open` | File recovery: Open snapshots |  |
| `import:convert-links` | Importer: Convert links between Markdown and wikilink styles |  |
| `import:convert-links-to-markdown` | Importer: Convert wikilinks to Markdown links in this note |  |
| `import:convert-links-to-wikilinks` | Importer: Convert Markdown links to wikilinks in this note |  |
| `import:convert-vault-links-to-markdown` | Importer: Convert wikilinks to Markdown links in the whole vault |  |
| `import:convert-vault-links-to-wikilinks` | Importer: Convert Markdown links to wikilinks in the whole vault |  |
| `import:markdown-folder` | Importer: Import a folder of Markdown files |  |
| `note-composer:extract-heading` | Note composer: Extract current heading |  |
| `note-composer:extract-selection` | Note composer: Extract current selection |  |
| `note-composer:merge` | Note composer: Merge current note into another file |  |
| `slides:start` | Slides: Start presentation |  |
| `templates:insert` | Templates: Insert template |  |
| `templates:insert-date` | Templates: Insert current date |  |
| `templates:insert-time` | Templates: Insert current time |  |
| `unique-note:create` | Unique note creator: Create new unique note |  |
| `uri:copy-link` | URI: Copy link to this note |  |
| `web-viewer:open` | Web viewer: Open web page |  |

## Databases

| Command ID | Name | Notes |
| --- | --- | --- |
| `bases:insert` | Databases: Insert database into note |  |
| `bases:new` | Databases: Create new database |  |

## Canvas

| Command ID | Name | Notes |
| --- | --- | --- |
| `canvas:convert-to-file` | Convert card to file |  |
| `canvas:new` | Create new canvas |  |
| `canvas:zoom-to-fit` | Zoom canvas to fit |  |

## Editor

| Command ID | Name | Notes |
| --- | --- | --- |
| `editor:add-cursor-above` | Add cursor above |  |
| `editor:add-cursor-below` | Add cursor below |  |
| `editor:add-cursors-line-ends` | Add cursor at end of each selected line |  |
| `editor:add-property` | Add file property |  |
| `editor:copy-html` | Copy note as HTML |  |
| `editor:copy-line-up` | Copy line up |  |
| `editor:cycle-heading` | Cycle heading level |  |
| `editor:delete-line` | Delete line |  |
| `editor:duplicate-line` | Copy line down |  |
| `editor:edit-embed` | Edit embed at cursor |  |
| `editor:expand-selection` | Expand selection |  |
| `editor:export-pdf` | Export to PDF |  |
| `editor:fold` | Fold at cursor |  |
| `editor:fold-all` | Fold all headings and lists |  |
| `editor:indent` | Indent list |  |
| `editor:insert-callout` | Insert callout |  |
| `editor:insert-codeblock` | Insert code block |  |
| `editor:insert-footnote` | Insert footnote |  |
| `editor:insert-hr` | Insert horizontal rule |  |
| `editor:insert-line-above` | Insert line above |  |
| `editor:insert-line-below` | Insert line below |  |
| `editor:insert-link` | Insert Markdown link |  |
| `editor:insert-table` | Insert table |  |
| `editor:insert-wikilink` | Insert internal link |  |
| `editor:jump-to-bracket` | Jump to matching bracket |  |
| `editor:move-line-down` | Move line down |  |
| `editor:move-line-up` | Move line up |  |
| `editor:open-embed` | Open embedded note |  |
| `editor:outdent` | Unindent list |  |
| `editor:paste-plain` | Paste without formatting | Hidden from the palette |
| `editor:select-all-occurrences` | Select all occurrences of selection |  |
| `editor:select-all-occurrences-word` | Select all occurrences of current word |  |
| `editor:select-line` | Select current line |  |
| `editor:select-next-occurrence` | Add selection to next match |  |
| `editor:set-heading-1` | Set heading 1 |  |
| `editor:set-heading-2` | Set heading 2 |  |
| `editor:set-heading-3` | Set heading 3 |  |
| `editor:set-heading-4` | Set heading 4 |  |
| `editor:set-heading-5` | Set heading 5 |  |
| `editor:set-heading-6` | Set heading 6 |  |
| `editor:set-mode-live` | Switch to live preview | Hidden from the palette |
| `editor:set-mode-visual` | Editor: use visual editing |  |
| `editor:set-paragraph` | Remove heading |  |
| `editor:show-markdown-line` | Show Markdown for this line |  |
| `editor:table-align-center` | Table: align center |  |
| `editor:table-align-left` | Table: align left |  |
| `editor:table-align-right` | Table: align right |  |
| `editor:table-column-after` | Table: insert column right |  |
| `editor:table-column-before` | Table: insert column left |  |
| `editor:table-column-delete` | Table: delete column |  |
| `editor:table-column-duplicate` | Table: duplicate column |  |
| `editor:table-column-left` | Table: move column left |  |
| `editor:table-column-right` | Table: move column right |  |
| `editor:table-column-select` | Table: select column |  |
| `editor:table-copy-markdown` | Table: copy range as markdown |  |
| `editor:table-copy-tsv` | Table: copy range as tab-separated text |  |
| `editor:table-fit` | Table: fit column to content |  |
| `editor:table-paste` | Table: paste range |  |
| `editor:table-raw` | Table: edit as markdown |  |
| `editor:table-reset-widths` | Table: reset widths |  |
| `editor:table-row-after` | Table: insert row below |  |
| `editor:table-row-before` | Table: insert row above |  |
| `editor:table-row-delete` | Table: delete row |  |
| `editor:table-row-down` | Table: move row down |  |
| `editor:table-row-duplicate` | Table: duplicate row |  |
| `editor:table-row-select` | Table: select row |  |
| `editor:table-row-up` | Table: move row up |  |
| `editor:table-sort-asc` | Table: sort ascending |  |
| `editor:table-sort-desc` | Table: sort descending |  |
| `editor:table-sticky` | Table: keep first column visible |  |
| `editor:toggle-blockquote` | Toggle blockquote |  |
| `editor:toggle-bold` | Toggle bold |  |
| `editor:toggle-bullet-list` | Toggle bullet list |  |
| `editor:toggle-checklist` | Toggle checklist |  |
| `editor:toggle-checklist-status` | Toggle checkbox status |  |
| `editor:toggle-code` | Toggle inline code |  |
| `editor:toggle-comment` | Toggle comment |  |
| `editor:toggle-fold` | Toggle fold at cursor |  |
| `editor:toggle-highlight` | Toggle highlight |  |
| `editor:toggle-italic` | Toggle italic |  |
| `editor:toggle-math` | Toggle inline math |  |
| `editor:toggle-numbered-list` | Toggle numbered list |  |
| `editor:toggle-properties` | Toggle properties |  |
| `editor:toggle-reading` | Toggle reading view |  |
| `editor:toggle-reading-side` | Open reading view to the side |  |
| `editor:toggle-source` | Toggle live preview and source mode |  |
| `editor:toggle-strikethrough` | Toggle strikethrough |  |
| `editor:undo-selection` | Undo last cursor operation |  |
| `editor:unfold` | Unfold at cursor |  |
| `editor:unfold-all` | Unfold all headings and lists |  |

## Search

| Command ID | Name | Notes |
| --- | --- | --- |
| `editor:find` | Search current file |  |
| `editor:find-next` | Find next |  |
| `editor:find-previous` | Find previous |  |
| `editor:find-select-all` | Find: select all matches |  |
| `editor:find-toggle-case` | Find: toggle match case |  |
| `editor:find-toggle-regex` | Find: toggle regular expression |  |
| `editor:find-toggle-word` | Find: toggle whole word |  |
| `editor:replace` | Search and replace in current file |  |
| `global-search:open` | Search: search in all files |  |
| `global-search:replace` | Search: replace in all notes |  |
| `global-search:undo-replace` | Search: undo last replace |  |

## Git

Only the desktop app registers these commands. Most of them hide from the palette until the vault is inside a Git repository.

| Command ID | Name | Notes |
| --- | --- | --- |
| `git:abort-operation` | Git: Abort merge, rebase, cherry-pick or revert |  |
| `git:add-remote` | Git: Add remote... |  |
| `git:amend` | Git: Amend last commit |  |
| `git:checkout` | Git: Checkout to... |  |
| `git:cherry-pick` | Git: Cherry-pick... |  |
| `git:commit` | Git: Commit |  |
| `git:commit-all` | Git: Commit all |  |
| `git:commit-dated` | Git: Commit all with dated message |  |
| `git:commit-push` | Git: Commit staged and push |  |
| `git:commit-sync` | Git: Commit and sync |  |
| `git:continue-operation` | Git: Continue merge, rebase, cherry-pick or revert |  |
| `git:copy-describe` | Git: Copy describe |  |
| `git:create-branch` | Git: Create branch... |  |
| `git:create-branch-from` | Git: Create branch from... |  |
| `git:create-tag` | Git: Create tag... |  |
| `git:delete-branch` | Git: Delete branch... |  |
| `git:delete-tag` | Git: Delete tag... |  |
| `git:discard-all` | Git: Discard all changes |  |
| `git:discard-file` | Git: Discard changes in current file |  |
| `git:fetch` | Git: Fetch |  |
| `git:fetch-all-prune` | Git: Fetch all and prune |  |
| `git:force-push` | Git: Force push (with lease) |  |
| `git:init` | Git: Initialize repository |  |
| `git:merge-branch` | Git: Merge branch into current... |  |
| `git:next-change` | Git: Next change in diff |  |
| `git:open` | Git: Open source control |  |
| `git:open-all-changes` | Git: Open all changes |  |
| `git:open-changes` | Git: Open changes of current file |  |
| `git:open-last-commit` | Git: Open changes of last commit |  |
| `git:open-staged` | Git: Open staged changes |  |
| `git:previous-change` | Git: Previous change in diff |  |
| `git:publish-branch` | Git: Publish branch |  |
| `git:pull` | Git: Pull |  |
| `git:pull-all-prune` | Git: Pull from all remotes and prune |  |
| `git:pull-commit-push` | Git: Pull, commit all and push |  |
| `git:pull-rebase` | Git: Pull (rebase) |  |
| `git:push` | Git: Push |  |
| `git:push-tags` | Git: Push tags |  |
| `git:rebase-branch` | Git: Rebase current branch onto... |  |
| `git:refresh` | Git: Refresh |  |
| `git:remotes` | Git: Remotes... |  |
| `git:remove-remote` | Git: Remove remote... |  |
| `git:rename-branch` | Git: Rename branch... |  |
| `git:revert-commit` | Git: Revert commit... |  |
| `git:show-file-history` | Git: Show history of current note |  |
| `git:show-history` | Git: Show history |  |
| `git:stage-all` | Git: Stage all changes |  |
| `git:stage-file` | Git: Stage current file |  |
| `git:stash` | Git: Stash |  |
| `git:stash-apply` | Git: Apply stash... |  |
| `git:stash-drop` | Git: Drop stash... |  |
| `git:stash-include-untracked` | Git: Stash (include untracked) |  |
| `git:stash-list` | Git: Stashes... |  |
| `git:stash-pop` | Git: Pop stash... |  |
| `git:stash-pop-latest` | Git: Pop latest stash |  |
| `git:sync` | Git: Sync (pull, then push) |  |
| `git:tags` | Git: Tags... |  |
| `git:toggle-blame` | Git: Toggle blame for current note |  |
| `git:toggle-gutter` | Git: Toggle change markers in the editor |  |
| `git:undo-commit` | Git: Undo last commit |  |
| `git:unstage-all` | Git: Unstage all changes |  |
| `git:unstage-file` | Git: Unstage current file |  |
| `git:worktree-add` | Git: Add worktree... |  |
| `git:worktree-prune` | Git: Prune worktrees |  |
| `git:worktree-remove` | Git: Remove worktree... |  |
| `git:worktree-repair` | Git: Repair worktrees |  |
| `git:worktrees` | Git: Worktrees... |  |

## Graph

| Command ID | Name | Notes |
| --- | --- | --- |
| `graph:open` | Graph view: Open graph view |  |
| `graph:open-local` | Graph view: Open local graph |  |
| `graph:preset-apply` | Graph: apply preset... |  |
| `graph:preset-next` | Graph: next preset |  |
| `graph:preset-previous` | Graph: previous preset |  |
| `graph:preset-save` | Graph: save current settings as preset |  |
| `graph:show-settings` | Graph view: Show graph settings |  |

## Tabs and panes

| Command ID | Name | Notes |
| --- | --- | --- |
| `workspace:close` | Close current tab |  |
| `workspace:close-all` | Close all tabs |  |
| `workspace:close-group` | Close tab group |  |
| `workspace:close-others` | Close all other tabs |  |
| `workspace:focus-down` | Focus on tab group below |  |
| `workspace:focus-group-1` | Focus tab group 1 | Hidden from the palette |
| `workspace:focus-group-2` | Focus tab group 2 | Hidden from the palette |
| `workspace:focus-group-3` | Focus tab group 3 | Hidden from the palette |
| `workspace:focus-left` | Focus on tab group to the left |  |
| `workspace:focus-right` | Focus on tab group to the right |  |
| `workspace:focus-up` | Focus on tab group above |  |
| `workspace:goto-last-tab` | Go to last tab | Hidden from the palette |
| `workspace:goto-tab-1` | Go to tab #1 | Hidden from the palette |
| `workspace:goto-tab-2` | Go to tab #2 | Hidden from the palette |
| `workspace:goto-tab-3` | Go to tab #3 | Hidden from the palette |
| `workspace:goto-tab-4` | Go to tab #4 | Hidden from the palette |
| `workspace:goto-tab-5` | Go to tab #5 | Hidden from the palette |
| `workspace:goto-tab-6` | Go to tab #6 | Hidden from the palette |
| `workspace:goto-tab-7` | Go to tab #7 | Hidden from the palette |
| `workspace:goto-tab-8` | Go to tab #8 | Hidden from the palette |
| `workspace:move-tab-next-group` | Move tab into next group |  |
| `workspace:move-tab-previous-group` | Move tab into previous group |  |
| `workspace:new-tab` | New tab |  |
| `workspace:next-tab` | Go to next tab |  |
| `workspace:previous-tab` | Go to previous tab |  |
| `workspace:split-down` | Split down |  |
| `workspace:split-right` | Split right |  |
| `workspace:toggle-pin` | Toggle pin |  |
| `workspace:undo-close-pane` | Reopen closed tab |  |
| `workspaces:load` | Workspaces: Load workspace layout |  |
| `workspaces:manage` | Workspaces: Manage workspace layouts |  |
| `workspaces:save` | Workspaces: Save workspace layout |  |

## Related

- [[reference/keyboard-shortcuts|Keyboard shortcuts]]
- [[navigating/command-palette|Command palette]]
- [[reference/settings|Settings]]

[Lazy command registrations](https://github.com/anilkeshwani/tessera/blob/main/src/features/lazyFeatures.ts) · [Editor commands](https://github.com/anilkeshwani/tessera/blob/main/src/editor/commands.ts)
