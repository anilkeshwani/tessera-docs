---
title: Media map
description: Inventory of Tessera screenshots and tour videos recorded in Mosaic from the fictional Northlight vault.
---

# Media map

All 46 screenshots and seven tour videos show the Mosaic skin in the full fictional Northlight vault. The packaged documentation build includes Mosaic, which arrives in version 0.2.0. These visuals do not represent the appearance of the 0.1.0 release.

Every capture starts with a temporary vault copy and the 22 commits produced by `build_history.sh`. The extended Git tour adds a divergent branch before capture and creates a commit during capture. Northlight contains recipes, suppliers, meetings, daily notes, tasks, tags, two images, two databases and a planning canvas. All people and businesses are fictional. Commit email fields are empty.

## Tour videos

Each video starts inside Northlight and runs at 1280x800 and 30 fps with a visible pointer. Every stop has VP9 WebM and H.264 MP4 encodings, plus a JPEG poster from a feature scene. MP4 uses `yuv420p` and `+faststart`. Sizes below use decimal MB.

| Base name | Duration | WebM | MP4 | Poster | Shows |
| --- | --- | --- | --- | --- | --- |
| `first-vault` | 26.10 s | 1.817 MB | 1.607 MB | 99.9 KB | Open Northlight as a folder, then explore House blend, the daily note and the planning canvas. |
| `writing-and-linking` | 26.10 s | 1.422 MB | 1.064 MB | 71.2 KB | Add a Harbor coffee link and Terms embed to the daily note, then open the supplier. |
| `finding-things` | 26.10 s | 1.302 MB | 0.837 MB | 105.9 KB | Open Espresso dial-in, search text, tag and folder, then find grind inside the note. |
| `the-graph` | 52.53 s | 4.227 MB | 3.531 MB | 94.0 KB | Web pan, zoom, hover, node opening and dragging; folder group and filter; typed links; local graph; Mosaic tile hover and opening, ending on Mosaic. |
| `databases` | 47.57 s | 2.438 MB | 1.753 MB | 105.0 KB | Recipe and supplier tables, sort, filter, grouping and summaries; table and peek edits with undo; gallery, board drag, list creation, new row and embedded database. |
| `history-and-sync` | 66.90 s | 4.661 MB | 4.776 MB | 117.4 KB | File and line staging, hunk unstaging, commit, both diff layouts, commit tiles, history graph, file history, blame, branch and tag creation, stash, restore and Sync settings. |
| `making-it-yours` | 26.10 s | 1.545 MB | 1.028 MB | 114.2 KB | Preview Mosaic dark, return to light, choose Verdigris and a text font, then look up a shortcut. |

The first stop starts with Northlight open, switches to the vault picker and opens the prepared folder through **Open folder as vault**. The app's test hook supplies the folder without showing a native chooser. The recording keeps the full vault intact.

The extended history stop stages the meeting note and recipe hunk, then commits both. A separate water recipe edit supplies its stash and restore scenes. Sync is enabled before recording; its scene ends on the Sync settings screen without a remote. The appearance stop keeps Mosaic selected.

## Extended tour coverage

The timestamps below identify settled scenes in the final WebM files. Actions begin before these timestamps. Both encodings show the same sequence.

### Graph tour

| Second | Visible feature |
| --- | --- |
| 1.04 | Global Web graph and folder colors |
| 5.18 | Pan and zoom |
| 7.81 | Hover highlights Harbor coffee neighbors |
| 9.96 | Drag and pin a node |
| 12.29 | Click a node to open House blend |
| 17.38 | Groups color notes by folder |
| 21.52 | Filter the graph to Recipes |
| 26.39 | Hide supplier typed links |
| 29.04 | Link types legend and colored typed edges |
| 32.65 | House blend local graph |
| 40.61 | Mosaic folder patches |
| 43.61 | Hover Mosaic tile |
| 45.62 | Click Mosaic tile to open supplier |
| 51.63 | End on Mosaic |

Poster frame: 40.61 seconds.

### Database tour

| Second | Visible feature |
| --- | --- |
| 1.03 | Recipe library table and column summaries |
| 5.01 | Sort recipes ascending |
| 8.58 | Filter recipes by status |
| 13.79 | Group recipes by status with calculations |
| 15.67 | Supplier register |
| 19.78 | Database peek shows saved bags property and adaptive toolbar |
| 22.65 | Edit bags in right side peek |
| 27.62 | Undo saved edits restores bags to 42 |
| 30.51 | Supplier gallery |
| 35.38 | Drag a recipe from Draft to Approved |
| 38.36 | Create a List view |
| 40.72 | Create a database row and open its page |
| 44.70 | Database embedded inside Northlight |

Poster frame: 22.65 seconds.

### History and sync tour

| Second | Visible feature |
| --- | --- |
| 0.97 | Changed files and folder-colored recent commits |
| 2.60 | Stage a file |
| 4.35 | Unified working tree diff |
| 6.22 | Side by side diff |
| 8.67 | Stage selected diff lines |
| 10.54 | Unstage a hunk |
| 14.23 | Commit staged file and hunk |
| 16.21 | Hover a recent commit caption |
| 18.19 | Hover another commit caption |
| 20.12 | Commit tile opens historical diff |
| 23.49 | History commit graph and changed files |
| 25.44 | Commit actions: cherry-pick, revert, checkout, branch and tag |
| 28.93 | House blend file history |
| 32.81 | Blame author and commit on cursor line |
| 34.87 | Branch and tag checkout picker |
| 37.50 | Create and check out tasting branch |
| 40.46 | Create annotated tag |
| 44.57 | Stash actions: view, apply, pop and drop |
| 50.19 | Restore an uncommitted hunk |
| 52.43 | Source control network and repository actions |
| 54.66 | Commit, amend and combined commit actions |
| 56.75 | Local tags |
| 58.86 | Remote management without a configured remote |
| 60.95 | Linked worktrees and Add worktree |
| 62.12 | Branch commands: create, rename, delete, merge and rebase |
| 63.20 | Worktree commands: add, remove, prune and repair |
| 66.24 | Sync settings without a remote |

Poster frame: 23.49 seconds.

### Coverage limits

The database layout registry contains table, board, gallery and list. Calendar and timeline layouts are absent, so the database tour includes all four available layouts. The side peek edits properties; its note body is rendered. The recording edits the bags property there.

The Git tour executes file staging, selected-line staging, hunk unstaging, hunk staging, committing, branch creation, annotated tag creation, stashing, popping and hunk discard. It opens commit diffs, repository history, file history and blame. Branch maintenance, worktree maintenance, additional commit actions and network operations appear as commands or menu items. The tour does not execute those operations. Commit cherry-pick, revert and detached checkout appear in the history action menu. Restore uses hunk discard.

Repository initialization, conflict resolution, history filters and editor gutter popovers are absent from the recording. These features exist in the checked Git source. No remote is configured, so ahead and behind counts and remote branches have no populated example. The recording makes no claim that those workflows were tested.

No requested interaction failed in the accepted captures. Temporary copies contain the extra branch, tags and changes; the checked-in Northlight vault already supplies typed links and an embedded database.

## Manual screenshots

All files below live in `content/media/` and measure 2880x1800. Files with `-dark` use Mosaic dark; the others use Mosaic light. Compression preserves the pixel dimensions. Sizes use decimal KB.

| File | Size | Shows |
| --- | --- | --- |
| `backlinks-pane.png` | 141.8 KB | House blend with linked mentions in the backlinks pane |
| `command-palette-dark.png` | 90.9 KB | Matching view in Mosaic dark |
| `command-palette.png` | 111.1 KB | Command palette with results |
| `database-board-view.png` | 91.5 KB | Board view |
| `database-embedded-in-note.png` | 88.5 KB | Database embedded in a note |
| `database-gallery-view.png` | 92.7 KB | Gallery view |
| `database-table-view-dark.png` | 103.4 KB | Matching view in Mosaic dark |
| `database-table-view.png` | 109.4 KB | Supplier register table |
| `file-properties-pane.png` | 104.0 KB | File properties pane |
| `git-file-history.png` | 72.3 KB | The two commits that changed House blend |
| `git-history.png` | 141.8 KB | Northlight’s 22 scripted commits with empty email fields |
| `graph-global-dark.png` | 269.1 KB | Matching view in Mosaic dark |
| `graph-global.png` | 251.8 KB | Global graph |
| `graph-local.png` | 172.8 KB | Local graph |
| `live-preview-embeds-and-callouts.png` | 98.3 KB | House blend with its rest callout, embedded roast curve and YAML code block |
| `live-preview-rich-note-dark.png` | 109.0 KB | Matching view in Mosaic dark |
| `live-preview-rich-note.png` | 112.2 KB | Note with properties, heading, table |
| `outgoing-links-pane.png` | 126.7 KB | Outgoing links pane |
| `outline-pane.png` | 101.3 KB | Outline pane |
| `properties-editing.png` | 95.7 KB | Properties editor |
| `quick-switcher-dark.png` | 82.3 KB | Matching view in Mosaic dark |
| `quick-switcher.png` | 97.4 KB | Quick switcher with fuzzy results |
| `search-results-dark.png` | 93.4 KB | Matching view in Mosaic dark |
| `search-results.png` | 96.8 KB | Global search with matches |
| `settings-appearance-dark.png` | 142.0 KB | Matching view in Mosaic dark |
| `settings-appearance.png` | 162.8 KB | Appearance settings |
| `source-control-diff-dark.png` | 77.2 KB | Matching view in Mosaic dark |
| `source-control-diff.png` | 80.3 KB | Diff of an edited note |
| `source-control-pane.png` | 73.3 KB | Source control pane |
| `tags-pane.png` | 89.3 KB | Tags pane with nested tags |
| `window-overview-dark.png` | 92.4 KB | Matching view in Mosaic dark |
| `window-overview.png` | 94.3 KB | Full window: explorer, open note, right sidebar |

## Landing shots

All files below live in `landing/assets/shots/` and measure 2880x1800. Every pair uses Mosaic in light and dark schemes. Sizes use decimal KB.

| Base name | Light | Dark | Shows |
| --- | --- | --- | --- |
| `hero` | 92.0 KB | 90.2 KB | House blend roast curve, code block, commit tile strip and outline |
| `editor` | 106.8 KB | 105.7 KB | House blend heading, recipe table and rest callout |
| `graph` | 123.1 KB | 130.8 KB | Northlight graph in its Mosaic layout |
| `search` | 93.5 KB | 90.4 KB | Espresso search results beside Espresso dial-in |
| `database` | 119.8 KB | 121.6 KB | Recipe library table with typed properties and summaries |
| `git` | 80.3 KB | 77.2 KB | House blend diff beside Source control and the commit tile strip |
| `themes` | 165.3 KB | 142.4 KB | Appearance settings over House blend |

The editor frame includes the recipe heading, table and callout. The hero frame shows the roast curve and code block beside Source control.

## Verification

The screenshot audit checks every PNG's dimensions and records its size. The extended video audit checks VP9 WebM and H.264 MP4, dimensions, frame rate, pixel format, duration and MP4 faststart. It decodes eight evenly spaced frames from each encoding for visual review. The scene audit also decodes one frame at each of the 54 recorded scene timestamps. All 102 decoded frames were visually inspected. Posters use 1280x800 frames from the corresponding WebM files. The graph ends on Mosaic. The database capture checks saved values of 44, 46 and 42 in Markdown. Recording and audit commands are documented in `scripts/README.md`.

`npx quartz build` and `scripts/build-site.sh` pass with 93 Markdown inputs. The generated href check passes for both outputs. The links and media check reports 1,919 valid references in `public/` and 2,006 in the combined site, with no missing targets or root-absolute URLs. The site resource check reports no broken links or external resources. The writing guard passes for all six Markdown files added or edited in this pass. Temporary vault copies and `dist/` are deleted after validation.
