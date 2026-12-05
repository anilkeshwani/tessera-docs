---
title: "Recent commits"
description: "Read the strip of the last 30 commits at the bottom of Source control and open any commit's diff with a click."
order: 8
tags: [git]
---

The recent commit strip is a row of small squares at the bottom of the Source control pane. Each square is one commit, newest first and a click opens that commit's diff. The strip shows how often the vault changes and how large each change was, without opening history.

1. Open the Northlight vault in the macOS app. It must sit in a Git repository with at least one commit.
2. Run Git: Open source control. The pane docks in the left sidebar by default.
3. Scroll below the Changes list or below the "No changes" message. The strip sits under a heading such as "Last 12 commits".
4. Point at a square to see the commit's subject, the number of files it changed and its age.
5. Click the square or focus it and press <kbd>Enter</kbd>, to open the commit's diff.

## What the strip shows

The strip lists up to 30 commits. A repository with fewer commits shows all of them and the heading counts them: "Last 30 commits" for a long history, "Last 12 commits" for twelve. Date captions run from the newest commit on the left to the oldest on the right. A square's tooltip reads like `Record the tasting recipe · 3 files · 2 d ago`; a commit without a message reads "(no message)".

Without folder colors, the shade of a square shows how many files the commit changed and the caption beside the heading reads "by files changed".

| Files changed | Shade |
| --- | --- |
| 1 | Faintest |
| 2 to 3 | Light |
| 4 to 8 | Strong |
| 9 or more | Full |

Every square has a thin edge so the faintest shade stays visible. The hue follows the theme: the accent color in the default theme, ink in Editorial and the signal color in Instrument.

With Folder colors on, which is the default in the Mosaic skin, each square takes the color of the top-level folder that holds most of the commit's changed files and the caption reads "by folder touched". If two folders tie, the folder of the commit's first changed path wins. A commit that changes only files in the vault root has no folder and its square stays neutral. Set Folder colors under Settings, Appearance, Layout; see [[appearance/skins|Skins]].

## Open and move through commits

A click or <kbd>Enter</kbd> on a square opens the commit in a diff tab, compared with its first parent. The tab is read-only and titled with the commit's short hash and subject. [[git-and-sync/diffs|Review diffs]] describes the diff view.

The strip is a single stop in the tab order. Inside it, <kbd>Left</kbd> and <kbd>Up</kbd> move to the previous square, <kbd>Right</kbd> and <kbd>Down</kbd> to the next and <kbd>Home</kbd> and <kbd>End</kbd> to the first and last.

## Where it appears

The strip appears in every skin and theme, in the Source control pane only. It follows the Changes list: a short list leaves the strip right under it and a long list scrolls above the strip.

- It needs native Git, so it appears in the macOS app and not in the web or mobile builds, where the Source control pane does not exist.
- It needs a repository with commits. It stays hidden for a vault without a repository, with Git not installed or with a repository that has no commit yet.
- It refreshes when the repository's `HEAD` changes, so a new commit shows up at once.

No setting turns the strip off by itself. Turning off the Source control feature under Settings, Feature toggles removes the pane and the strip with it.

A skin can restyle the squares with the `--commit-tile-*`, `--commit-level-*` and `--commit-caption-*` tokens. [Skins](https://github.com/anilkeshwani/tessera/blob/main/docs/SKINS.md#commit-strip) in the repository lists them.

## Related

- [[git-and-sync/source-control|Source control]]
- [[git-and-sync/diffs|Review diffs]]
- [[git-and-sync/history|Git history]]
- [[appearance/skins|Skins]]
