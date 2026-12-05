---
title: Media map
description: Inventory of Tessera screenshots and tour videos recorded in Mosaic from the fictional Northlight vault.
---

# Media map

All 46 screenshots and seven tour videos show the Mosaic skin in the full fictional Northlight vault. The packaged documentation build includes Mosaic, which arrives in version 0.2.0. These visuals do not represent the appearance of the 0.1.0 release.

Every capture uses a temporary vault copy with the 22 commits produced by `build_history.sh`. Northlight contains recipes, suppliers, meetings, daily notes, tasks, tags, two images, two databases and a planning canvas. All people and businesses are fictional. Commit email fields are empty.

## Tour videos

Each video starts inside Northlight and runs at 1280x800 and 30 fps with a visible pointer. Every stop has VP9 WebM and H.264 MP4 encodings, plus a JPEG poster from its middle frame. MP4 uses `yuv420p` and `+faststart`. Sizes below use decimal MB.

| Base name | Duration | WebM | MP4 | Poster | Shows |
| --- | --- | --- | --- | --- | --- |
| `first-vault` | 26.10 s | 1.817 MB | 1.607 MB | 99.9 KB | Open Northlight as a folder, then explore House blend, the daily note and the planning canvas. |
| `writing-and-linking` | 26.10 s | 1.422 MB | 1.064 MB | 71.2 KB | Add a Harbor coffee link and Terms embed to the daily note, then open the supplier. |
| `finding-things` | 26.10 s | 1.302 MB | 0.837 MB | 105.9 KB | Open Espresso dial-in, search text, tag and folder, then find grind inside the note. |
| `the-graph` | 26.13 s | 1.953 MB | 1.513 MB | 109.0 KB | Hover and drag Harbor coffee in the full graph, then open House blend’s local graph and adjust depth. |
| `databases` | 26.10 s | 1.502 MB | 1.118 MB | 84.8 KB | Change Harbor coffee’s bags from 42 to 44, inspect its Markdown and open the recipe board. |
| `history-and-sync` | 26.10 s | 1.397 MB | 1.060 MB | 58.7 KB | Review and stage the House blend hunk, commit it, inspect history and open Sync settings. |
| `making-it-yours` | 26.10 s | 1.545 MB | 1.028 MB | 114.2 KB | Preview Mosaic dark, return to light, choose Verdigris and a text font, then look up a shortcut. |

The first stop starts with Northlight open, switches to the vault picker and opens the prepared folder through **Open folder as vault**. The app's test hook supplies the folder without showing a native chooser. The recording keeps the full vault intact.

The history stop uses the temporary repository and leaves the meeting note untracked while committing the recipe hunk. Sync is enabled before recording; its scene ends at connection settings without a remote. The appearance stop keeps Mosaic selected.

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

The screenshot audit checks every PNG's dimensions and records its size. The video audit checks both encodings and decodes five frames from each file for visual review. Posters use 1280x800 frames from the corresponding WebM files. Recording and audit commands are documented in `scripts/README.md`.
