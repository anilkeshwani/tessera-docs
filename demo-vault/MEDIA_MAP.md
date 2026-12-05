# Media map

Every image comes from the fictional Northlight vault. Screenshots in `content/0.1/media/` are 2880x1800 PNGs (1440x900 at device scale factor 2) from Tessera 0.1.0 and stay under 600 KB. Landing shots in `landing/assets/shots/` are 2880x1800 PNGs from a newer build in the Mosaic and Editorial skins and stay under 700 KB. Paths in the "Page" column are suggestions under `content/0.1/`.

Seven tour videos in `content/tour/media/` show Tessera 0.1.0 on a scratch Northlight vault. Each is a silent VP9 WebM at 1280x800 and 30 fps. The recordings use the default theme and light color scheme; the appearance stop previews Warm paper and returns to Default.

## Tour videos (`content/tour/media/`)

| File | Duration | Size (decimal MB) | Shows |
| --- | --- | --- | --- |
| `first-vault.webm` | 26.87 s | 0.426 MB | Create Northlight, add the recipes, suppliers and meetings folders, write Reading list and show Reveal in Finder in the context menu. |
| `writing-and-linking.webm` | 29.93 s | 0.544 MB | Create Cedar supplier and Brew recipe, accept link completion, add an embed and edit the supplier through it. |
| `finding-things.webm` | 23.00 s | 0.576 MB | Open Brew recipe with the switcher, search Northlight, a tag and a folder, find grind in the note and open the graph. |
| `the-graph.webm` | 24.77 s | 0.852 MB | Hover and drag a node, unpin it, open the recipe and local graph, change depth and add a group query. |
| `databases.webm` | 24.47 s | 0.703 MB | Add status and dose frontmatter, create Recipe tracker, filter recipes, show properties and change dose from 18 to 19 before inspecting source. |
| `history-and-sync.webm` | 26.60 s | 1.346 MB | Stage and commit the tour notes, edit the recipe, inspect its diff, stage a hunk, inspect history and enable Sync to show its settings. |
| `making-it-yours.webm` | 22.30 s | 0.949 MB | Extend Reading list, preview Warm paper, return to Default, change the accent and text font, search shortcuts and record Cmd+P for lookup. |

All seven videos pass codec, dimensions, frame rate, duration and size checks. Five frames across each encoded file and screenshots at action checkpoints were visually inspected. See `scripts/README.md` for recording and verification commands.

The first stop bypasses the native folder chooser with Tessera's test hook. It shows the Reveal in Finder menu item and dismisses the menu. The history stop uses the scratch vault's existing Git repository with a fictional author and empty email fields. Its Sync scene ends at Settings, Sync and the Set up sync button. Remote connections and native Finder windows stay outside the recordings. The shortcut scene records keys for lookup and preserves the existing binding.

## Manual screenshots (`content/0.1/media/`)

| File | Shows | Alt text | Page and section |
| --- | --- | --- | --- |
| `window-overview.png` | Full window: explorer, open note, right sidebar | The Tessera window with the file explorer on the left, a recipe note in the middle and linked panes on the right. | `getting-started/window-layout.md`, opening section |
| `window-overview-dark.png` | Same, dark | The same window in the dark theme. | `appearance/themes.md` |
| `live-preview-rich-note.png` | Note with properties, heading, table | A recipe note in live preview showing properties, a heading and a table. | `editing/editor-modes.md`, live preview |
| `live-preview-rich-note-dark.png` | Same, dark | The same note in the dark theme. | `appearance/themes.md` |
| `live-preview-embeds-and-callouts.png` | Callout, embedded image, code block | A note with a callout, an embedded roast curve image and a code block. | `editing/callouts.md`, `editing/embeds.md` |
| `quick-switcher.png` | Quick switcher with fuzzy results | The quick switcher listing notes that match a typed query. | `navigating/quick-switcher.md` |
| `quick-switcher-dark.png` | Same, dark | The quick switcher in the dark theme. | `navigating/quick-switcher.md` |
| `command-palette.png` | Command palette with results | The command palette filtered to matching commands. | `navigating/command-palette.md` |
| `command-palette-dark.png` | Same, dark | The command palette in the dark theme. | `navigating/command-palette.md` |
| `search-results.png` | Global search with matches | Search results grouped by note with the query highlighted. | `navigating/search.md` |
| `search-results-dark.png` | Same, dark | Search results in the dark theme. | `navigating/search.md` |
| `backlinks-pane.png` | Backlinks pane for House blend | The backlinks pane listing 16 notes that link to House blend, with the matches highlighted. | `navigating/backlinks.md` |
| `outline-pane.png` | Outline pane | The outline pane showing a note's headings. | `navigating/outline.md` |
| `tags-pane.png` | Tags pane with nested tags | The tags pane with nested tags and counts. | `navigating/tags.md` |
| `outgoing-links-pane.png` | Outgoing links pane | The outgoing links pane for a note. | `navigating/backlinks.md`, outgoing links |
| `graph-global.png` | Global graph | The global graph of the vault with notes colored by folder. | `navigating/graph-view.md` |
| `graph-global-dark.png` | Same, dark | The global graph in the dark theme. | `navigating/graph-view.md` |
| `graph-local.png` | Local graph | The local graph centered on one note and its neighbors. | `navigating/graph-view.md`, local graph |
| `database-table-view.png` | Supplier register table | A database in table view with typed columns and summaries. | `databases/views-and-layouts.md`, table |
| `database-table-view-dark.png` | Same, dark | The same table in the dark theme. | `databases/views-and-layouts.md` |
| `database-board-view.png` | Board view | A database grouped into board columns. | `databases/views-and-layouts.md`, board |
| `database-gallery-view.png` | Gallery view | A database shown as a gallery of cards. | `databases/views-and-layouts.md`, gallery |
| `database-embedded-in-note.png` | Database embedded in a note | A database view embedded inside a note. | `databases/create-a-database.md` |
| `properties-editing.png` | Properties editor | The properties panel of a note with typed fields. | `editing/properties.md` |
| `file-properties-pane.png` | File properties pane | The file properties pane in the right sidebar. | `editing/properties.md` |
| `source-control-pane.png` | Source control pane | The source control pane with a commit message box and changed files. | `git-and-sync/source-control.md` |
| `source-control-diff.png` | Diff of an edited note | A diff of an edited note beside the list of changes. | `git-and-sync/diffs.md` |
| `source-control-diff-dark.png` | Same, dark | The diff in the dark theme. | `git-and-sync/diffs.md` |
| `git-history.png` | History view | The history view with 22 commits and the details of the latest one. | `git-and-sync/history.md` |
| `git-file-history.png` | File history | The commit history of one note. | `git-and-sync/history.md`, file history |
| `settings-appearance.png` | Appearance settings | The appearance tab of the settings window. | `appearance/themes.md` |
| `settings-appearance-dark.png` | Same, dark | The appearance tab in the dark theme. | `appearance/themes.md` |

## Landing shots (`landing/assets/shots/`)

Each has a `-light` and a `-dark` file.

| Base name | Skin | Shows | Alt text |
| --- | --- | --- | --- |
| `hero` | Mosaic | House blend note with the source control pane and its commit tile strip, outline on the right | Tessera in the Mosaic skin with a recipe note, the commit tile strip and the outline. |
| `editor` | Editorial | Live preview with heading, table, callout and image | A note in live preview in the Editorial skin. |
| `graph` | Mosaic | Graph in the Mosaic grid layout | The vault graph in the Mosaic layout. |
| `search` | Editorial | Global search results | Search results in the Editorial skin. |
| `database` | Mosaic | Supplier register in table view | A database table in the Mosaic skin. |
| `git` | Editorial | Diff or history view | Git history in the Editorial skin. |
| `themes` | Mosaic | Appearance settings | The appearance settings in the Mosaic skin. |

Known gaps: the `editor` shots show a table, callout and heading but no task list or code block in one viewport. The `hero` left pane shows source control, so the explorer is not visible beside the strip.
