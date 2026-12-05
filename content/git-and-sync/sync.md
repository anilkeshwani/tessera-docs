---
title: "Sync between devices"
description: "Connect a vault to an HTTPS Git repository and control automatic sync."
order: 6
---

Sync keeps vault copies on different devices through a Git repository you choose. Tessera has no hosted sync server.

## Connect the first device

1. Create a private repository on your Git host. An empty repository avoids an initial merge with starter files.
2. Create a token that can read and write that repository.
3. Turn on Sync in Settings, Feature toggles and reopen the vault. Sync is off by default.
4. Open the Sync tab in Settings and choose Set up sync.
5. Enter Repository address, User name and Access token. Use the repository's final HTTPS clone address, without embedded credentials.
6. Set Branch, Device name, Author name and Author email. Those identity values appear in commit history.
7. Choose Test connection, review whether Tessera will upload, download or merge, then choose Connect and sync.

For Northlight, use a private repository dedicated to the fictional roastery vault. Supply your own credentials; no token belongs in a note.

## Connect another device

Create an empty vault, turn on Sync and repeat setup with that device's token. Tessera downloads an existing remote branch into an empty vault. If both the vault and the repository already contain files, setup asks before merging. The merge deletes nothing: a file that differs on both sides keeps this device's text, with the other version saved beside it as a conflict copy.

## Choose when to sync

| Trigger | Default |
| --- | --- |
| Sync: Sync now, the ribbon button or the status bar menu | Always available |
| When the vault opens | On, 3 seconds after opening |
| Every so many minutes | 10 |
| After editing stops, in seconds | 60 |
| When the app opens or closes (iOS and Android only) | On |

Zero turns off the timer or the after-editing trigger. The status bar shows progress, errors, commits waiting to be sent and the last sync. Sync: Show activity opens the activity log.

## Know what transfers

Sync commits local changes, fetches, integrates and pushes one branch. It sends notes, attachments, file names, folder structure and commit identity to your Git host. It honors `.gitignore` and excludes workspace files, trash and temporary files. Files larger than 100 MB stay on their original device. If the remote already holds a file larger than 100 MB, Sync stops before changing any file. Sync does not support Git LFS and does not fetch tags.

History to download defaults to 0, meaning all history. A smaller value reduces the first fetch; Tessera fetches more when a merge needs older commits.

> [!warning]
> Do not rewrite the synced branch's history (force push) from another Git client while devices sync it. Do not combine Sync with iCloud Drive, Syncthing or another file sync tool on the same vault: two systems writing the same files produce duplicate conflicts.

## Store credentials

Tessera never writes the token into the vault, the `.git` folder or commits. On macOS the token is encrypted with Electron safeStorage, whose key is in the macOS Keychain. iOS stores it in the Keychain and Android encrypts it with a key from the Android Keystore, when the build includes the secure storage plugin. In the browser, and in mobile builds without that plugin, the token is stored unencrypted, and setup asks for consent first.

Browser Sync requires an HTTPS CORS proxy. Its operator can read the token and all transferred notes, so use a proxy you run yourself.

## Disconnect a device

In the Sync tab, Disconnect (under Stop syncing this vault on this device) asks for confirmation, then removes this device's connection settings and saved token. Notes, the local `.git` folder and the remote repository remain.

## Related

- [[git-and-sync/conflicts|Conflicts]]
- [[reference/privacy-and-network|Privacy and network]]
- [[reference/platforms|Platforms]]
- [[git-and-sync/source-control|Source control]]
