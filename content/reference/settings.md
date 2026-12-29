---
title: "Settings reference"
description: "Settings by tab with the defaults used in Tessera 0.6.0."
order: 5
---

Settings apply to the open vault unless a row says that the choice belongs to the device. Open settings with <kbd>Cmd+,</kbd> in the Tessera keymap. The tables give untouched defaults for version 0.6.0; an import or an existing settings file can change the values you see. The Settings window has a search box that filters the rows of every tab.

Tessera saves general preferences in `.tessera/settings.json`. Property types and keybindings have separate files. Feature changes require reopening the vault.

The tabs appear in this order. The first group has no heading: General, Editor, Files and links, Appearance, CSS snippets, Keyboard shortcuts, Import from Obsidian and Encryption. The Features group lists Feature toggles, then the tabs of the features that are on: Periodic notes, Templates, Tasks, Unique note creator, Note composer, Read aloud, File recovery and PDF reader. The Plugins and sync group lists Plugins and Sync. Themes live inside the Appearance tab. Most rows show a reset button while their value differs from the default.

## General

The Window block, then a read-only About block.

### Window

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Empty workspace | Home | Choose Home or Nothing for what shows when no tab is open; `appearance.emptyWorkspace` (`home`, `none`) |
| Show ribbon | On | Show the column of action icons at the far left; `appearance.showRibbon` |
| Show tab title bar | On | Show navigation and title above each tab; `appearance.showTabTitleBar` |
| Show status bar | On | Show word count, indexing progress and sync state along the bottom; `appearance.showStatusBar` |
| Zoom | 100% | Scale the whole interface; choices are 80%, 90%, 100%, 110%, 120%, 130% and 150%; `data.zoom` (`1`) |

### About

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Vault | Vault name | Read-only: the open vault |
| Storage | Storage kind | Read-only: where the vault lives |
| Notes | Note count | Read-only: number of Markdown notes |
| Shell | Platform shell | Read-only: web, electron or capacitor |

## Editor

### Editing

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Default editing mode | Live preview | Choose Live preview, Source mode, Reading view or Visual for notes that open without a saved mode; `editor.defaultMode` (`live`, `source`, `reading`, `visual`) |
| Properties in documents | Visible (expanded) | Choose Visible (expanded), Collapsed by default, Hidden or Source for the frontmatter block; `editor.properties` (`visible`, `collapsed`, `hidden`, `source`) |
| Date format | System default | Display format for date properties; presets are `YYYY-MM-DD`, `D MMM YYYY`, `MMM D, YYYY`, `DD/MM/YYYY` and `MM/DD/YYYY` or Custom; dates in notes stay in ISO format; `editor.dateFormat` (empty) |
| Date and time format | System default | Same presets with `HH:mm` appended or Custom; `editor.dateTimeFormat` (empty) |
| Show relative dates | Off | Show today, yesterday and nearby days within a week; hover shows the full date; `editor.relativeDates` |
| Spellcheck | On | Underline misspelled words while you type; `editor.spellcheck` |
| Strict line breaks | Off | When on, ignore single line breaks in Reading view; `editor.strictLineBreaks` |

### Display

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Line numbers | Off | Show editor line numbers; `editor.lineNumbers` |
| Indentation guides | On | Draw a vertical guide for each indent level; `editor.showIndentGuides` |
| Backlinks in document | Off | Show the notes that link here at the bottom of each note; `editor.backlinksInDocument` |
| Render tables in live preview | On | Show Markdown tables as editable table widgets; `editor.renderTables` (missing means on) |
| Detect language of untagged code blocks | On | Color code without a language tag when its syntax identifies the language; `editor.detectCodeLanguage` (missing means on) |
| Align table source | On | Pad edited table columns in Markdown; `editor.alignTableSource` (missing means on) |
| Edit embedded notes in place | On | Click an embedded note, heading or block in live preview to edit it where it appears; `editor.editEmbedsInPlace` |
| Fold headings | On | Show fold arrows beside headings; `editor.foldHeadings` |
| Fold indented lines | On | Show fold arrows beside lines with indented children; `editor.foldIndent` |

### Typing

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Auto-pair brackets | On | Typing `(` or `[` also inserts the closing character; `editor.autoPairBrackets` |
| Auto-pair Markdown syntax | On | Typing `**` or `_` around a selection wraps it; `editor.autoPairMarkdown` |
| Italic marker | Underscore | Choose whether Toggle italic writes `_text_` or `*text*`; inside a word it always writes asterisks; `editor.italicMarker` |
| Smart lists | On | Continue and renumber lists on Enter; `editor.smartLists` |
| Indent with tabs | On | Off indents with spaces; `editor.indentWithTabs` |
| Tab size | 4 columns | Columns per indent level; slider range 2 to 8; `editor.tabSize` |

## Files and links

### Note titles

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Show note titles from | File name | Choose File name, title property, First heading (H1) or Property then heading for one title across the app; a missing or empty title uses the file name; `files.displayTitleSource` (`filename`, `property`, `heading`, `property-heading`) |
| Title property name | `title` | The frontmatter property to read; aliases are not used as titles; `files.displayTitleProperty` |
| Show titles for links | On | Display titles on wikilinks without an alias when titles are enabled; the file text stays the same; `files.showTitlesForLinks` |
| Insert title as link text | Off | Link autocomplete saves the title as an explicit link alias; `files.insertTitleAsLinkText` |

### New notes

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Default location for new notes | Vault folder | Choose Vault folder, Same folder as current file or In the folder specified below; `files.newFileLocation` (`root`, `current`, `folder`) |
| Folder for new notes | Empty | Folder used by the specified-folder location; `files.newFileFolder` |

### Links

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Use `[[Wikilinks]]` | On | Use wikilinks for generated links; off uses Markdown links; `files.useWikilinks` |
| New link format | Shortest path when possible | Also offers Relative path to file and Absolute path in vault; `files.newLinkFormat` (`shortest`, `relative`, `absolute`) |
| Update links when files move | On | Rewrite links when a file or folder is renamed or moved; `files.alwaysUpdateLinks` |

### Opening notes

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Open links in | Current tab | Also offers New tab and New tab in the background; Cmd+click (Ctrl+click on Windows) and middle click always open a new tab; `files.openLinksIn` (`current`, `tab`, `tab-background`) |
| Open files from the explorer in | Current tab | Opening behavior for file explorer clicks, with the same three choices; `files.openExplorerIn` |
| Reuse a tab that already shows the note | On | Switch to the existing tab for ordinary note navigation; a deliberate new tab or split still opens a new tab; `files.reuseOpenTab` |

### File explorer

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Folder notes | On | Attach a Markdown note to each folder by its file name; `files.folderNotes` (missing means on) |
| Folder note name | Folder name.md | Also offers `index.md`; existing files keep their names when you change the choice; `files.folderNoteName` (`folder`, `index`) |
| Hide the folder note in the file list | On | Open the note from the folder name; the file stays in the vault; `files.hideFolderNote` (missing means on) |
| Show all file extensions | Off | Show extensions for non-Markdown files; Markdown extensions stay hidden; `files.showAllExtensions` |
| Sticky folders | On | Keep open ancestor rows pinned at the top of the explorer while scrolling; `files.stickyFolders` |
| New items in manual order | At the bottom of the folder | Alternative: At the top of the folder; applies when the explorer sorts by manual order; `files.manualOrderNewItems` (`bottom`, `top`) |
| Excluded files | None | Paths ranked lowest in the quick switcher and left out of search and graph; add one folder path at a time; `files.excluded` |

### Attachments

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Attachment location | Vault root | Where pasted images, dropped files and audio recordings are saved; choices are Vault root, A fixed folder, Same folder as the note, A subfolder beside the note and A per-note folder; `files.attachmentLocation` (`root`, `folder`, `current`, `subfolder`, `note`) |
| Attachment folder | Empty | Use `{{notename}}` for the note name; empty uses `attachments` for a subfolder or `attachments/{{notename}}` for a per-note folder; `files.attachmentFolder` |
| Attachment name pattern | `{{notename}} {{date:YYYYMMDD-HHmmss}}` | Name for pasted images; variables are `{{notename}}`, `{{date:FORMAT}}`, `{{original}}` (without extension) and `{{n}}`; collisions add a counter; `files.attachmentNamePattern` |
| Rename dropped files | Off | Apply the name pattern to files dropped into notes or canvases; `files.renameDroppedAttachments` |
| Attachments follow their note | Off | Move unshared attachments in a per-note folder when the note moves or is renamed; moves of more than five files show a preview; `files.attachmentsFollowNote` |
| Keep attachments | Empty | Paths or glob patterns excluded from unused attachments, one per line; `*` matches a name and `**` matches across folders; `files.attachmentIgnore` |

### Deleting

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Confirm before deleting | On | Ask before deleting files or folders; `files.confirmDelete` |
| Deleted files | Move to system trash | Also offers Move to .trash in the vault and Delete permanently; `files.trash` (`system`, `vault`, `permanent`) |

### Links from other apps

This heading appears only in the installed macOS app.

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Open Obsidian links in Tessera | Off | Make Tessera the macOS handler for `obsidian://` links from other apps, such as the Obsidian Web Clipper; Obsidian does not receive them while this is on, and Tessera asks before a link writes to a vault; the row is disabled outside the installed app; kept by the app on this device, not in the vault |

## Appearance

The tab has the headings Color, Theme, Layout, Text and Fonts.

### Color

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Base color scheme | System | Choose Light, Dark or System; a theme with a single scheme sets the scheme; `appearance.theme` (`light`, `dark`, `system`) |
| Accent color | From the theme | Choose From theme, a named swatch (Violet, Blue, Teal, Green, Amber, Red, Pink or Slate) or Custom; the active theme can rename the row and supply its own swatches; `appearance.accent` (empty) |

### Theme

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Theme | Mosaic | Choose a theme card; hovering a card previews it and a click keeps it; Vanilla is the plain theme; `appearance.themeName` (`builtin:` plus the theme ID for built-in themes; empty for Vanilla) |
| Reload themes | Action | Reload theme files from the vault |
| Open themes folder | Action | Shown where the app can open folders |

### Text

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Font size | 13 pixels | Set note text size; the default matches sidebar text, and phones and tablets use 16 pixels; the slider offers 12 to 24 pixels; `appearance.fontSize` |
| Line height | `1.60` | Space between lines of note text; the slider offers 1.2 to 2 in steps of 0.05; `data.lineHeight` (`1.6`) |
| Readable line length | On | Limit the width of note text; `appearance.readableLineLength` |
| Show inline title | On | Show the file name as an editable heading at the top of a note; `appearance.showInlineTitle` |

### Fonts

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Interface font | System default | Menus, sidebars and settings; choose System default, a bundled font or Custom (a font-family list); `appearance.interfaceFont` |
| Text font | System default | Note text in reading and editing views; same choices; `appearance.textFont` |
| Monospace font | System default | Code blocks, inline code and source mode; same choices; `appearance.monoFont` |
| Font ligatures | On | Join symbol pairs such as `=>` and `!=` in fonts that have programming ligatures; `appearance.monoLigatures` |

### Layout rows

The Layout heading of the Appearance tab has one select for each layout option. Each select offers Theme setting (the active theme's value) and every explicit value. Picking a value stores it in `appearance.layout.<option>` and wins over the theme. Picking Theme setting removes the override. A theme can set any option in its manifest, so a theme change carries through to every row you left on Theme setting. Reset layout to theme settings clears all overrides.

| Setting | Choices | Default without a theme |
| --- | --- | --- |
| Margin notes | Off, Notes | Off |
| Search results | Snippets, Concordance | Snippets |
| Recede while typing | Off, On | Off |
| Command palette | List, Index | List |
| Focus tile | Off, On | Off |
| Status bar | Standard, Readout | Standard |
| Key legends | Off, On | Off |
| Rulers | Off, On | Off |
| Folder colors | Off, On | Off |
| Graph nodes | Circle, Square, Ring | Circle |
| Graph mosaic | On, Off | On |
| Graph range rings | Off, On | Off |
| Diff hunks | Plain, Cards | Plain |
| Start screen | Standard, Title page, Mosaic, Console | Standard |
| Sidebar vibrancy | Off, Sidebar | Off (macOS desktop app only) |

The Folder colors row, when on, adds a Colors by folder list under the Layout rows. It shows each top-level folder with a select of nine colors (Cobalt, Celadon, Verdigris, Ochre, Oxblood, Aubergine, Slate, Rose and Sienna) and a button that returns the folder to an automatic color. A choice pins the folder to that color and is stored in `data["folder-colors"]`. The Mosaic theme, the default, turns Folder colors on.

## CSS snippets

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| One toggle per snippet | None enabled | `appearance.snippets` (`[]`); snippets from `.tessera/snippets` and, read-only, from the Obsidian config folder |
| New snippet | Action | Create and enable a vault snippet |
| Reload snippets | Action | Refresh local styles |
| Open snippets folder | Action | Shown where the app can open folders |

## Keyboard shortcuts

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Keyboard shortcuts | Action | Open keyboard shortcuts opens the shortcut editor; changes save to `.tessera/keybindings.json` |
| Keymap | Tessera (VS Code style) | Alternative: Obsidian; `keymapPreset` (`tessera`, `obsidian`) |
| Custom rules | No custom rules yet. | Shows the rule count in `.tessera/keybindings.json`; Edit JSON opens the file |

## Import from Obsidian

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Import settings | Action | Read supported `.obsidian/` files and apply them to Tessera; the source files stay unchanged |

## Encryption

Encryption is experimental. The tab is not tied to a feature toggle. The settings apply to this vault and are stored in `data.encryption`.

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Lock after inactivity | 15 minutes | Lock every unlocked folder and note after this long without typing or clicking; choices are 1 minute, 5 minutes, 15 minutes, 1 hour and Never; `idleMinutes` |
| Lock when the computer sleeps | On | Also lock when the window stays hidden for the time above; `lockOnSleep` |
| Hide file names in new locked folders | Off | Give files random names on disk, so a folder reveals only how many files it holds and their sizes; `hideNames` |

Under the heading Locked folders and notes, each lock has a row with its file count and the buttons Change password and Lock or Unlock. The tab ends with a note that encrypted files use the open `age` format and the experimental notice. See [[editing/encrypted-notes|Encrypted notes and locked folders]].

## Feature toggles

Each row has the feature name and an on and off switch. Changes apply after you reopen the vault. The list shows these optional features in this order.

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Attachments | On | `features["attachments"]` |
| Search | On | `features["search"]` |
| Source control | On | `features["git"]`; Desktop app only |
| Bookmarks | On | `features["bookmarks"]` |
| Backlinks | On | `features["backlinks"]` |
| Outgoing links | On | `features["outgoing-links"]` |
| Tags view | On | `features["tags-view"]` |
| Outline | On | `features["outline"]` |
| Tasks | On | `features["tasks"]` |
| Properties view | On | `features["properties-view"]` |
| Footnotes view | On | `features["footnotes-view"]` |
| Graph view | On | `features["graph"]` |
| Canvas | On | `features["canvas"]` |
| Diagrams | On | `features["diagrams"]` |
| Databases | On | `features["bases"]` |
| Periodic notes | On | `features["daily-notes"]` |
| Templates | On | `features["templates"]` |
| Unique note creator | Off | `features["unique-note"]` |
| Note composer | On | `features["note-composer"]` |
| Random note | On | `features["random-note"]` |
| File recovery | On | `features["file-recovery"]` |
| Workspaces | Off | `features["workspaces"]` |
| Slides | On | `features["slides"]` |
| Audio recorder | Off | `features["audio-recorder"]` |
| Read aloud | On | `features["read-aloud"]` |
| Web viewer | Off | `features["web-viewer"]` |
| Import and export | On | `features["import-export"]` |
| URI handling | On | `features["uri"]` |
| Sync | Off | `features["sync"]` |

Source control exists in the desktop app only. Always-on components are outside the optional feature list: Home, the PDF reader, Encryption, Plugins, CSS snippets, themes and the Obsidian settings import. Periodic notes uses the feature ID `daily-notes`.

## Periodic notes

The tab covers daily, weekly, monthly, quarterly and yearly notes and the calendar. Changing a folder or a format never renames or moves notes; it changes where Tessera looks for notes and where it creates new ones.

### Calendar

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Week starts on | Monday (ISO 8601) | Choose Monday (ISO 8601), Sunday, Saturday or Follow locale; sets the first calendar column and how `ww` and `gggg` number weeks; `data.calendar.weekStart` (`monday`, `sunday`, `saturday`, `locale`) |
| Show week numbers | Off | Show a column of week numbers; click one to open that week's note; `data.calendar.weekNumbers` |
| Ask before creating a note | Off | When off, a click on an empty day creates its note and offers to undo; `data.calendar.confirmCreate` |

Each period then has its own section with these rows. The Folder, File name format and Template rows appear while the period is on.

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Use daily, weekly, monthly, quarterly or yearly notes | On | Switch for the period; when off, its commands and calendar clicks do nothing; `dailyNotes` has no switch, so every switch is `periodicNotes.<period>.enabled` (`daily`, `weekly`, `monthly`, `quarterly`, `yearly`) |
| Folder | Vault root | Where new notes go and where the calendar looks for them; `dailyNotes.folder` for daily notes and `periodicNotes.<period>.folder` for the rest |
| File name format | See below | Date tokens such as `YYYY`, `MM`, `DD`, `Q`, `gggg` and `ww`; text in `[brackets]` stays as written; `/` makes folders; `dailyNotes.format` and `periodicNotes.<period>.format` |
| Template | Empty | Note whose text fills a new note of the period; `dailyNotes.template` and `periodicNotes.<period>.template` |
| Open daily note on startup | Off | Daily section only; `dailyNotes.openOnStartup` |

| Period | Default file name format |
| --- | --- |
| Daily | `YYYY-MM-DD` |
| Weekly | `gggg-[W]ww` |
| Monthly | `YYYY-MM` |
| Quarterly | `YYYY-[Q]Q` |
| Yearly | `YYYY` |

The Template variables block lists `{{title}}`, `{{time}}`, `{{date}}`, `{{start:FORMAT}}`, `{{end:FORMAT}}`, `{{monday:FORMAT}}` through `{{sunday:FORMAT}}`, `{{previous}}` and `{{next}}`.

## Templates

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Template folder location | Empty | `templates.folder`; choose a folder before inserting templates |
| Date format | `YYYY-MM-DD` | Used by `{{date}}` and Insert current date; `templates.dateFormat` |
| Time format | `HH:mm` | Used by `{{time}}` and Insert current time; `templates.timeFormat` |
| Vault default | None | Default template for empty new notes when no folder rule matches; `templates.defaultTemplate` |
| Add folder rule | No rules | Each rule has an enable switch, Folder and subfolders, Template, move up and down and delete; the most specific folder rule wins and, for one folder, the first enabled rule; `templates.rules` |
| Try a new-note path | `Projects/Example.md` | Check which rule a path would use; not stored |

## Tasks

The tab appears while the Tasks feature is on. Settings are stored in `data.tasks`. See [[editing/tasks|Task dates, repeats and reminders]].

### Writing tasks

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Field style | Emoji | Choose Emoji (`📅 2026-12-24`) or Inline fields (`[due:: 2026-12-24]`) for fields Tessera adds; fields already in a line keep their style; `format` (`emoji`, `dataview`) |
| Add the done date | On | Write today's date when a task with a date, repeat, priority or other field is completed or cancelled; `stampDone` |
| Date plain checklist items too | Off | Also add the done date to checklist items that have no task fields; `stampPlain` |
| Date suggestions | `@` | Characters that open suggestions for dates, times, repeats and priorities on a task line; up to three characters; empty turns suggestions off; `trigger` |
| Show chips in live preview | On | Show dates, repeats and priorities as small labels until the cursor enters the line; `chips` |

### Repeating tasks

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Next task goes | Above the completed task | Also offers Below the completed task; `placement` (`above`, `below`) |
| Skip past dates | Off | When a late repeating task is completed, give the next one a date after today; rules that end in "when done" always count from today; `skipPast` |

### Reminders

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Reminders | On | Show reminders as notifications; they fire while Tessera is open, and reminders missed while it was closed collect in a list in the status bar; nothing is sent over the network; `reminders` |
| Default time | 09:00 | Time for reminders that name a day without a time; `defaultTime` |
| Remind about every due task | Off | Also remind at the default time on the day each open task is due, without a reminder field; `remindAllDue` |
| Test notification | Action | Send shows a sample reminder now; shown where the device can show notifications |

## Unique note creator

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Timestamp format | `YYYYMMDDHHmm` | `uniqueNote.format` |
| Location | Empty, vault root | `uniqueNote.folder` |
| Template file | Empty | `uniqueNote.template` |

## Note composer

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Text after extraction | Link to the new note | Choose Link to the new note, Embed the new note or Nothing; `data.noteComposer.replacement` (`link`, `embed`, `none`) |
| Template for extracted text | `{{content}}` | Variables are `{{content}}`, `{{fromTitle}}`, `{{newTitle}}` and `{{date}}` or `{{date:FORMAT}}`; `data.noteComposer.template` |
| Confirm before merging | On | Show how many notes link to the note that is merged away; `data.noteComposer.confirmMerge` |

## Read aloud

The tab appears while the Read aloud feature is on. Settings are stored in `data["read-aloud"]`. See [[editing/read-aloud|Read aloud]].

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Engine | System voices | The voices installed on the device; the list can show more engines in the desktop app |
| Voice | First voice of the engine | Switching voice while reading restarts the current sentence; `voices` |
| Speed | 1x | Choices run from 0.75x to 3x; faster speeds keep the voice's pitch; `rate` |
| Volume | 100% | Relative to the system volume, in steps of 5%; `volume` |
| Expand numbers and abbreviations | On | Say `$4.2M` as 4.2 million dollars and `Q3` as Q three before the voice reads it. Off for NeuTTS Mini 1, which reads numbers itself; `normalize` |
| Highlight the sentence | On | Mark the sentence being read in reading view and in the editor; `highlight` |
| Follow the reading position | On | Scroll the note along; scrolling by hand pauses this until you choose Back to reading position; `followScroll` |
| Tables | Automatic | Automatic reads tables of up to 8 rows and 5 columns row by row and announces larger ones; also Read row by row and Skip; `prep.tables` |
| Read code blocks | Off | Off announces each block, for example "Code block, Python, 12 lines"; `prep.readCode` |
| Read math | Off | Off says "equation" in place of each formula; `prep.readMath` |
| Read footnotes | Off | Read footnote text where it is written; footnote numbers are never read; `prep.readFootnotes` |
| Say "Section" before headings | Off | `prep.headingCue` |
| Say "done" or "to do" before tasks | Off | `prep.taskCues` |
| Read the title property first | Off | `prep.frontmatterTitle` |
| Skip web clipping leftovers | On | Drop share buttons, navigation lists and photo credits that clipped articles carry; `prep.clipperCleanup` |
| Rate voices while listening | Off | Add a star button to the player for rating voices; ratings stay on this device until you export them; `trial` |
| Export ratings | Action | Export as note creates a note with a summary per voice |

The macOS desktop app also shows a Voice lab trial block for trying other voices from a folder you supply. It is a trial and not needed for normal use.

## File recovery

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Snapshot interval | 5 minutes | Minutes between snapshots of one note while you edit it; `data.fileRecovery.intervalMinutes` |
| Keep history | 7 days | Days to keep snapshots; `data.fileRecovery.keepDays` |
| Clear history | Action | Delete every snapshot of the vault after confirmation; snapshots live in this device's browser storage, not in the vault |

## PDF reader

The tab is always present. See [[editing/pdf-reader|PDF reader]].

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Include PDFs in vault search | Off | Extract the text of every PDF in the background and add it to search results, one line per page; files over 50 MB are skipped and text stops at 500,000 characters per file; `data.pdf.indexText` |

## Plugins

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Enable plugins | Off | Allow the plugins you turned on to run; off is safe mode; stored on this device, not in the vault |

The tab also has Refresh list, Install from files and Open plugins folder buttons, an Installed list with a toggle per plugin (a plugin you have not approved stays off until you choose Approve and enable) and Sample plugins with an Install button each. Each plugin that declares settings adds its own tab.

## Sync

The tab shows Set up sync until a connection exists. After that it has the rows below. Sync is off by default, so the tab appears after you turn on the Sync feature.

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Repository | Disconnected | Edit opens the connection dialog; per-device configuration under `.git/tessera-sync/config.json` |
| When the vault opens | On | Sync startup trigger |
| Every so many minutes | 10 | 0 turns the timer off |
| After editing stops, in seconds | 60 | 0 turns this trigger off |
| When the app opens or closes | On | Mobile apps only; pulls when you return and sends your changes when you leave |
| Stop syncing this vault on this device | Action | Removes the saved token and connection settings from this device; notes and the `.git` folder stay |

## Sync connection dialog

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Repository address | Empty | HTTPS address, for example `https://github.com/you/notes.git` |
| User name | Empty | Git host account name |
| Access token | Empty | A saved token stays when you leave the field empty while editing |
| Store the token unencrypted | Off | Shown only when secure storage is unavailable |
| CORS proxy | Empty | Shown in browser builds, which need an HTTPS proxy you run yourself |
| Branch | `main` | Remote branch |
| Device name | Platform name | Shown in history and in the names of conflict copies |
| Author name | Empty; falls back to the device name | Recorded in commits |
| Author email | Empty | Recorded in commits |
| History to download | 0 | 0 downloads all history; a positive number limits the first fetch |

## Git command preferences

Two commands store a preference in `data.git`. They run from the command palette inside a Git repository.

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Change markers in the editor | On | `data.git.gutter`; toggle with Git: Toggle change markers in the editor |
| Blame for current note | Off | `data.git.blame`; toggle with Git: Toggle blame for current note |

## Diagrams

Diagrams have no Settings tab. The command palette entry "Diagram: editor settings..." opens the Editor settings dialog while a diagram is open. The choices apply to every diagram in the vault and are stored in `data["diagrams:view"]`. See [[editing/diagrams|Diagrams]].

| Setting | Default | Purpose or stored value |
| --- | --- | --- |
| Units | Pixels (px) | Units for rulers and measurements; also points, inches, millimeters, centimeters and meters; `units` |
| Zoom with mouse wheel | Off | Zoom when you turn the wheel without a modifier key; `zoomWheel` |
| Animations | On | Animate editor transitions; `animations` |
| Guides | On | Show alignment guides while moving shapes; `guides` |
| Connection arrows | On | Show arrows for adding a connector to a shape; `connectionArrows` |
| Connection points | On | Show anchors where connectors can attach; `connectionPoints` |
| Tooltips | On | Show notes when you hover over a shape or connector; `tooltips` |
| Ruler | Off | Show rulers along the edges of the canvas; `ruler` |

## Graph settings

Graph options belong to the Graph settings pane, which edits the active graph tab. Global and local graphs keep separate options in `data.graph`. The pane has the sections Presets, Filters, Local graph, Groups, Link types, Display, Forces and Actions. The Presets section appears when the graph tab supports presets. A graph holds at most 64 groups.

| Control | Global default | Local default |
| --- | --- | --- |
| Search | `""` | `""` |
| Tags | Off | Off |
| Attachments | Off | Off |
| Canvases | On | On |
| Diagrams | On | On |
| Existing files only | On | On |
| Orphans | Off | Off |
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

The Actions section has the buttons Animate, Unpin all and Restore defaults.

## Related

- [[reference/keyboard-shortcuts|Keyboard shortcuts]]
- [[appearance/themes|Themes]]
- [[git-and-sync/sync|Sync]]
- [[editing/tasks|Task dates, repeats and reminders]]
- [[editing/read-aloud|Read aloud]]
- [[navigating/graph-view|Graph view]]

[Default settings](https://github.com/anilkeshwani/tessera/blob/main/src/core/settings.ts) · [Settings tabs](https://github.com/anilkeshwani/tessera/blob/main/src/features/core/settings/index.tsx)
