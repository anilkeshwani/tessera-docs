---
title: "Remote vaults"
description: "Open a vault folder on another machine over SSH, edit it in place and keep working when the connection drops."
order: 8
---

A remote vault is a vault folder on another machine that the macOS app opens over SSH. Tessera edits the files in place on the server and keeps no copy of the vault on your Mac, apart from what it needs to show notes you have opened while offline and to hold changes that are not saved yet. Notes, links, search, the graph, canvases, databases and Source Control work as in a local vault ([[getting-started/open-a-vault|Open a vault]]).

## What you need

On your Mac, Tessera runs your own `ssh` program and never asks for a password.

- Keys come from the SSH agent, the keychain or a key file without a passphrase.
- The host is already in your `known_hosts` file. Run `ssh user@example.com` once in a terminal and accept the host key if it is not.

On the server:

- Node 20 or later. If the server's default `node` is missing or older, enter the path of a newer one under Advanced in the open dialog.
- Git 2.31 or later for Source Control. Without Git, or with an older one, notes still open and save, and the Git features report that Git is missing.

The first connection installs a small server program under `~/.local/state/tessera-server` in your home folder on the server, or under `tessera-server` in the folder that the server's `XDG_STATE_HOME` variable names when it is set. It runs only while a vault is open and opens no port.

## Open a remote vault

Choose Open remote vault... on the start screen, in the File menu or in the command palette. The command palette opens the vault in a new window.

1. Enter a host in the Host field: `user@example.com`, or an alias from your SSH config such as `roastery`. Aliases that match what you type appear as buttons under the field.
2. Choose Connect. The first connection installs the server program and can take several seconds.
3. Browse the server's folders. Double-click a folder or select it and press <kbd>Enter</kbd> to go in, use the up button or <kbd>Backspace</kbd> to go to the parent folder, or type a path in the Folder field and press <kbd>Enter</kbd>.
4. Enter a Vault name, or leave it to default to the folder name, and choose Open.

The start screen marks the vault with a Remote label. Remove from list takes the vault off the list and never deletes files on the server.

If the connection fails, the dialog gives one sentence about what to try, such as checking that `ssh roastery` works in a terminal without a prompt. Details shows the full output.

## What works as in a local vault

Notes, links, search, the graph, canvases, databases and Source Control behave as they do locally. Commits, pulls and pushes run on the server and use the server's Git credentials.

A change made on the server appears in the app within about a second. When the server cannot watch the folder, a note in the status panel says that changes can take up to 30 seconds to appear, because Tessera then checks the whole folder on a timer. Returning to the window also triggers a rescan, at most once every 10 seconds.

A deleted file moves to the vault's `.trash` folder on the server, unless deletion is set to permanent.

## The status bar item

The status bar shows the host with a colored dot for the connection state and, when changes are waiting, a count such as "2 changes waiting". Click it to open the Remote vault panel.

| Field | Shows |
| --- | --- |
| Host and Folder | The host you entered and the vault folder on it |
| State | Connected, Connecting, Offline, reconnecting, Failed or Folder missing |
| Notes waiting to save and Settings waiting to save | Counts of changes held on your Mac, shown when either is above zero |
| Node, Git and Server | Versions on the server; Git reads "not installed" when none is found |
| Round trip | Time for a message to reach the server and return, in milliseconds |

Reconnect starts the connection again. Rescan asks the server to compare the whole folder with what Tessera knows, and it is available while connected.

## Saving and conflicts

A save never overwrites a change made on the server. Tessera reads the note again and merges the server's change into your version, the same way it merges a change made by another program in a local vault. When both sides changed the same lines, the server's version stays beside the note as a conflict copy named like `Roast log (conflict 2026-12-03 1405).md`, and your version is saved. A conflict copy never replaces an existing file.

If the server keeps refusing a save, the note stays unsaved, a notice says so, and Tessera tries again on your next edit or when the window gets focus.

## Working offline

When the connection drops, notes you have opened stay readable. Notes you have not opened are not available. Edits go to a journal on your Mac and are saved to the server when the connection returns, also after you quit and restart the app. The status bar counts the changes that wait, and the panel splits the count into notes and settings. Tessera reconnects on its own and shows "Offline, reconnecting" meanwhile. It tries again after 1, 2, 4 and 8 seconds, then every 15 seconds, and never gives up. After a connection that stayed up for 30 seconds, the next loss starts again at 1 second. Reconnect in the panel tries at once, and so do waking the Mac from sleep and a network change. Tessera stops retrying and shows Failed only when the server refuses the vault or speaks a protocol version that the app cannot use, which Reconnect also retries.

If you changed a note offline and someone changed it on the server too, the same merge and conflict copy rules apply when the journal is saved.

## A missing vault folder

The server can answer and still not have the vault folder: someone deleted or moved it, or it sits on a disk that is not mounted. Tessera treats this as its own state, separate from a lost connection, and never creates the folder.

When you open a vault whose folder is gone, the dialog Folder not found offers three choices.

- Open offline copy opens the notes you have opened before and the changes that were not saved. It appears only when your Mac holds such a copy.
- Remove from list removes the vault. If an offline copy exists, Tessera asks first, because removing deletes that copy with any changes that were not saved to the server. Nothing changes on the server.
- Cancel closes the dialog.

When the folder goes missing while the vault is open, the status bar and panel read Folder missing and a Folder not found dialog appears. The server checks the vault folder every 2 seconds, so the dialog follows the loss within about that time. Keep working offline continues on the copy on your Mac. Try again looks for the folder again. Close vault returns to the start screen. Notes you have not opened are not available, and your changes are saved to the server when the folder is back.

When the folder returns, the dialog closes, a notice says the folder is available again and Tessera saves the waiting changes. Reconnect in the panel and returning to the window also look for the folder.

## Limits

- Remote vaults are in the macOS app only.
- Built-in sync, the system trash, Reveal in Finder and Git worktree changes are off for remote vaults.
- Canvas and database edits made offline are retried when the connection returns, but they are lost if you quit the app while still offline. Only note edits are journaled.
- For a file whose name the server stores in decomposed Unicode form (NFD, as on files that came from an old Mac), the editor's gutter diff, blame and file history fail. The Source Control pane works for such files.
- A disk that is unmounted and leaves an empty mount point looks like an emptied vault, because the folder is still there. Tessera then reports every file as deleted.
- Encrypted notes and locked folders show as locked in a remote vault. Tessera does not unlock or create them there. Open the vault from a local folder in the desktop app to work with them ([[editing/encrypted-notes|Encrypted notes and locked folders]]).

## Related

- [[getting-started/open-a-vault|Open a vault]]
- [[git-and-sync/source-control|Source Control]]
- [[git-and-sync/sync|Sync]]
- [[editing/encrypted-notes|Encrypted notes and locked folders]]
