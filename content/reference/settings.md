---
title: "Settings reference"
description: "Settings by tab with the defaults used in Tessera 0.1.0."
order: 5
---

Settings apply to the open vault unless a row says that the choice belongs to the device. Open settings with <kbd>Cmd+,</kbd> in the Tessera keymap. The tables give untouched defaults for version 0.1.0; an import or an existing settings file can change the values you see.

Tessera saves general preferences in `.tessera/settings.json`. Property types and keybindings have separate files. Feature changes require reopening the vault.

## General

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Show ribbon | On | Show the column of action icons at the far left; `appearance.showRibbon` |
| Show tab title bar | On | Show navigation and title above each tab; `appearance.showTabTitleBar` |
| Show status bar | On | Show word count, indexing progress and sync state along the bottom; `appearance.showStatusBar` |
| Zoom | `1` (100%) | `data.zoom`, whole-interface scale |

## Appearance

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Base color scheme | System | Choose Light, Dark or System; a single-scheme theme controls its scheme; `appearance.theme` |
| Font size | 16 pixels | Set note text size; the slider offers 12 to 24 pixels; `appearance.fontSize` |
| Readable line length | On | Limit the width of note text; `appearance.readableLineLength` |
| Show inline title | On | Show the file name as an editable heading; `appearance.showInlineTitle` |
| Interface font | System default | Set the font for menus, sidebars and settings; `appearance.interfaceFont` |
| Text font | System default | Set the font for editing and reading note text; `appearance.textFont` |
| Monospace font | System default | Set the font for code and source text; `appearance.monoFont` |
| Font ligatures | On | Join programming symbol pairs in fonts with ligatures; `appearance.monoLigatures` |
| Line height | `1.6` | `data.lineHeight` |
| Theme | Default | `appearance.themeName` is empty |
| Accent color | Theme default | `appearance.accent` is empty |

## Editor

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Default view for new tabs | Live Preview | Choose Live Preview, Source mode or Reading view; `editor.defaultMode` |
| Properties in document | Visible | Choose Visible, Hidden or Source for frontmatter in the document; `editor.properties` |
| Spellcheck | On | Mark misspelled text using the available system spellchecker; `editor.spellcheck` |
| Strict line breaks | Off | When on, ignore single line breaks in Reading view; `editor.strictLineBreaks` |
| Vim key bindings | Off | Stored switch; this release has no implemented Vim editing keymap; `editor.vimMode` |
| Line numbers | Off | Show editor line numbers; `editor.lineNumbers` |
| Indentation guides | On | Show a guide for each indentation level; `editor.showIndentGuides` |
| Backlinks in document | Off | Show incoming links below the note; `editor.backlinksInDocument` |
| Edit embedded notes in place | On | Allow embedded note content to open in a nested editor; `editor.editEmbedsInPlace` |
| Fold headings | On | Show fold arrows beside headings; `editor.foldHeadings` |
| Fold indented lines | On | Show fold arrows for lines with indented children; `editor.foldIndent` |
| Auto-pair brackets | On | Insert closing brackets when opening brackets are typed; `editor.autoPairBrackets` |
| Auto-pair Markdown syntax | On | Wrap a selection with paired Markdown syntax; `editor.autoPairMarkdown` |
| Smart lists | On | Continue and renumber lists on Enter; `editor.smartLists` |
| Indent with tabs | On | Use tab characters; off uses spaces; `editor.indentWithTabs` |
| Tab size | 4 columns | Set columns per indent level; slider range 2 to 8; `editor.tabSize` |

## Files and links

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Default location for new notes | Vault folder | Choose Vault folder, Same folder as current file or In the folder specified below; `files.newFileLocation` |
| Folder for new notes | Empty | Folder used by the specified-folder note location; `files.newFileFolder` |
| `Use [[Wikilinks]]` | On | Use wikilinks for generated links; off uses Markdown links; `files.useWikilinks` |
| New link format | Shortest path when possible | Also offers Relative path to file and Absolute path in vault; `files.newLinkFormat` |
| Update links when files move | On | Rewrite links when a file or folder is renamed or moved; `files.alwaysUpdateLinks` |
| Open links in | Current tab | Also offers New tab and New tab in the background; `files.openLinksIn` |
| Open files from the explorer in | Current tab | Opening behavior for file-explorer clicks, with the same three choices; `files.openExplorerIn` |
| Reuse a tab that already shows the note | On | Focus an existing tab for ordinary note navigation; `files.reuseOpenTab` |
| Show all file extensions | Off | Show extensions for non-Markdown files; Markdown extensions stay hidden; `files.showAllExtensions` |
| Sticky folders | On | Keep open ancestor rows visible while scrolling in File explorer; `files.stickyFolders` |
| New items in manual order | At the bottom of the folder | Alternative: At the top of the folder; `files.manualOrderNewItems` |
| Excluded files | None | Paths left out of search and graph and ranked lower in the quick switcher; `files.excluded` |
| Default location for attachments | Vault folder | Also offers a specified folder, the current file folder or its subfolder; `files.attachmentLocation` |
| Attachment folder | Empty | Folder name used by specified-folder or subfolder attachment locations; `files.attachmentFolder` |
| Confirm before deleting | On | Ask before deleting files or folders; `files.confirmDelete` |
| Deleted files | Move to system trash | Also offers Move to .trash in the vault and Delete permanently; `files.trash` |


## Keyboard shortcuts

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Keymap | Tessera (VS Code style) | `keymapPreset: "tessera"`; alternative: Obsidian |
| Custom rules | None | `.tessera/keybindings.json`; opens in the shortcut editor |
| Keyboard shortcuts | Action | Open the shortcut editor or cheat sheet |

## Feature toggles

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Search | On | `features["search"]` |
| Source control | On | `features["git"]` |
| Bookmarks | On | `features["bookmarks"]` |
| Backlinks | On | `features["backlinks"]` |
| Outgoing links | On | `features["outgoing-links"]` |
| Tags view | On | `features["tags-view"]` |
| Outline | On | `features["outline"]` |
| Properties view | On | `features["properties-view"]` |
| Footnotes view | On | `features["footnotes-view"]` |
| Databases | On | `features["bases"]` |
| Canvas | On | `features["canvas"]` |
| Sync | Off | `features["sync"]` |
| Daily notes | On | `features["daily-notes"]` |
| Templates | On | `features["templates"]` |
| Unique note creator | Off | `features["unique-note"]` |
| Note composer | On | `features["note-composer"]` |
| Random note | On | `features["random-note"]` |
| File recovery | On | `features["file-recovery"]` |
| Workspaces | Off | `features["workspaces"]` |
| Slides | On | `features["slides"]` |
| Audio recorder | Off | `features["audio-recorder"]` |
| Web viewer | Off | `features["web-viewer"]` |
| Import and export | On | `features["import-export"]` |
| Graph view | On | `features["graph"]` |
| URI handling | On | `features["uri"]` |

Source control is only registered in the macOS app. Always-on shell and customization components are outside the optional feature list.

## Daily notes

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Date format | `YYYY-MM-DD` | `dailyNotes.format` |
| New file location | Empty, vault root | `dailyNotes.folder` |
| Template file | Empty | `dailyNotes.template` |
| Open daily note on startup | Off | `dailyNotes.openOnStartup` |
| Show week numbers | Off | `data.calendar.weekNumbers` |
| Week starts on | Monday | `data.calendar.weekStart: "monday"` |

## Templates

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Template folder location | Empty | `templates.folder`; choose a folder before inserting templates |
| Date format | `YYYY-MM-DD` | `templates.dateFormat` |
| Time format | `HH:mm` | `templates.timeFormat` |

## Unique note creator

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Timestamp format | `YYYYMMDDHHmm` | `uniqueNote.format` |
| Location | Empty, vault root | `uniqueNote.folder` |
| Template file | Empty | `uniqueNote.template` |

## Note composer

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Text after extraction | Link to the new note | `data.noteComposer.replacement: "link"` |
| Template for extracted text | `{{content}}` | `data.noteComposer.template` |
| Confirm before merging | On | `data.noteComposer.confirmMerge` |

## File recovery

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Snapshot interval | 5 minutes | `data.fileRecovery.intervalMinutes` |
| Keep history | 7 days | `data.fileRecovery.keepDays` |
| Clear history | Action | Deletes every snapshot for the vault after confirmation; snapshots live in this device's browser storage, outside the vault |

## Themes

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Theme selection | Default | `appearance.themeName: ""`; hovering a theme previews it and selecting its card keeps it |

## CSS snippets

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Snippet toggles | None enabled | `appearance.snippets: []` |
| New snippet | Action | Creates and enables a vault snippet |
| Reload snippets | Action | Refreshes local styles |

## Plugins

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Enable plugins | Off | Device-local trust store |
| Per-plugin toggle | Off for an unapproved plugin | Device-local enabled IDs and approved file hashes |
| Plugin settings | Defined by each plugin | Fields and defaults come from the installed plugin schema |

## Import from Obsidian

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Import settings | Action | Reads supported `.obsidian/` choices and applies them to Tessera; source files remain unchanged |

## Sync

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Connection | Disconnected | Per-device configuration under `.git/tessera-sync/config.json` |
| When the vault opens | On | Sync startup trigger |
| Every so many minutes | 10 | 0 disables the timer |
| After editing stops, in seconds | 60 | 0 disables this trigger |
| When the app opens or closes | On | Shown only in the mobile apps |
| Stop syncing this vault on this device | Action | Removes the saved token and connection settings from this device; notes, the `.git` folder and the remote repository stay |

## Sync connection dialog

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Repository address | Empty | Final HTTPS clone address |
| User name | Empty input | Git host account name |
| Access token | Empty input | Existing token can be retained when editing a connection |
| Store the token unencrypted | Off | Consent shown only when secure storage is unavailable |
| CORS proxy | Empty | Browser builds require an HTTPS proxy |
| Branch | `main` | Remote branch |
| Device name | Platform name | Mac, iPhone, Android, Browser or Computer |
| Author name | Empty input; falls back to device name | Recorded in commits |
| Author email | Empty input | Recorded in commits; optional |
| History to download | 0 | All history; positive values limit the first fetch |

## Git command preferences

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Change markers in the editor | On | `data.git.gutter`; toggle with Git: Toggle change markers in the editor |
| Blame for current note | Off | `data.git.blame`; toggle with Git: Toggle blame for current note |

## Graph settings

Graph options belong to the Graph settings pane. Global and local graphs keep separate options.

| Control | Global default | Local default |
| --- | --- | --- |
| Search | `""` | `""` |
| Tags | Off | Off |
| Attachments | Off | Off |
| Existing files only | On | On |
| Orphans | Off | Not applicable |
| Groups | `[]` | `[]` |
| Hidden link types | `[]` | `[]` |
| Arrows | Off | Off |
| Pin dragged nodes | On | On |
| Text fade threshold | `0` | `0` |
| Node size | `1` | `1` |
| Link thickness | `1` | `1` |
| Center force | `0.5` | `0.5` |
| Repel force | `10` | `10` |
| Link force | `0.6` | `0.6` |
| Link distance | `160` | `120` |
| Depth | Not applicable | `1` |
| Incoming links | Not applicable | On |
| Outgoing links | Not applicable | On |
| Neighbor links | Not applicable | On |

## Related

- [[reference/keyboard-shortcuts|Keyboard shortcuts]]
- [[appearance/themes|Themes]]
- [[git-and-sync/sync|Sync]]
- [[navigating/graph-view|Graph view]]
