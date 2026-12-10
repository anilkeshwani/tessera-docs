---
title: "Home"
description: "Open recent notes, recent edits, bookmarks and quick actions from the page that fills an empty workspace."
order: 7
---

Home is a page that lists the notes you opened lately, the notes edited most recently, your bookmarks and a row of quick actions. Tessera opens it when a vault has no tabs to restore and when you close the last tab. Open it at any time with the house button in the ribbon or the command Open home. The command has no default shortcut.

## What Home shows

The header shows the date, the vault name and, once the index is ready, how many notes and tags the vault holds. Below it, the quick actions run commands with the shortcuts you have set. A narrow pane hides the shortcut text, and hovering over an action shows it.

| Quick action | Appears when |
| --- | --- |
| New note | Always. In a new vault it uses the accent color. |
| Open note | The vault has a note. It opens the quick switcher. |
| Search | Search is enabled. |
| Daily note | Daily notes are enabled. |
| Random note | The vault has at least three notes. |

Three lists follow.

- Recent lists up to nine notes you opened, newest first, with the time of each opening. Notes you opened before Tessera recorded open times show "Opened earlier".
- Recently edited lists up to nine notes with the newest changes. A note that already appears under Recent stays out of this list.
- Bookmarks lists up to nine bookmarks, including notes, folders, saved searches, headings and web links. Show all bookmarks opens the Bookmarks pane when you have more. See [[navigating/bookmarks|Bookmarks]].

When several rows in one list changed within the last minute, only the first row shows "Just now".

To add a bookmark, select a row in Home or a file or folder in the file explorer, then choose Add bookmark above the Bookmarks list and pick the Bookmark entry for it. A note row's menu also offers Bookmark.

## Open and manage rows

Click a row or press <kbd>Enter</kbd> to open it in the current tab. Hold <kbd>Cmd</kbd> while clicking or pressing <kbd>Enter</kbd> to open a note in a new tab, and add <kbd>Option</kbd> to open it in a split to the right. On Windows and Linux the keys are <kbd>Ctrl</kbd> and <kbd>Alt</kbd>. A middle click opens a note in a new tab.

Right-click a row, or press <kbd>Shift+F10</kbd>, for its menu. It offers opening in a new tab or to the right, Rename, Duplicate, Move to, Reveal in file explorer, Copy path and Delete. A bookmark row also offers Remove bookmark, which leaves the note alone.

<kbd>Tab</kbd> moves to one row in each list. <kbd>Up</kbd> and <kbd>Down</kbd> move between rows. <kbd>Home</kbd> and <kbd>End</kbd> jump to the first and last row of a list. <kbd>Left</kbd> and <kbd>Right</kbd> move to a list in the next column.

## Getting started checklist

A vault with five notes or fewer shows a Getting started box above the lists. It has three steps, and Tessera ticks each one when you finish it.

1. Create a note.
2. Create a second note. While your only note is named Untitled, the step suggests renaming it first.
3. Link them by typing `[[`. The step is done when any note links to another existing note.

Below the steps are three shortcuts: How linking works, which explains the `[[` picker, Import from Obsidian and Open the command palette. Choose Dismiss to hide the box for that vault. In a vault with no notes, the Bookmarks list stays hidden until the first note exists.

## Keep the workspace blank

Home is the default for an empty workspace. To leave it blank instead, open Settings, General and set Empty workspace to Nothing. Home stays available from the ribbon and the command palette. With the default setting, closing the Home tab that opened on its own leaves it in place. With Nothing, closing it leaves the workspace empty.

## Related

- [[getting-started/first-note|Your first note]]
- [[navigating/bookmarks|Bookmarks]]
- [[getting-started/window-layout|Window layout]]
- [[navigating/quick-switcher|Quick switcher]]
