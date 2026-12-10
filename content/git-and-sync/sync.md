---
title: "Sync between devices"
description: "Connect a vault to an HTTPS Git repository and control automatic sync."
order: 7
---

Sync keeps vault copies on different devices through a Git repository you choose. Tessera has no hosted sync server. Sync is off in a [[getting-started/remote-vaults|remote vault]], because the vault's files already live on the server.

## Connect the first device

1. Create a private repository on your Git host. An empty repository avoids an initial merge with starter files.
2. Create a token that can read and write that repository.
3. Enable Sync under Settings, Feature toggles and reopen the vault.
4. Open Settings, Sync and choose Set up sync.
5. Enter Repository address, User name and Access token. Use the repository's final HTTPS clone address, without embedded credentials.
6. Set Branch, Device name, Author name and Author email. Those identity values appear in commit history.
7. Choose Test connection, review whether Tessera will upload, download or merge, then choose Connect and sync.

For Northlight, use a private repository dedicated to the fictional roastery vault. Supply your own credentials; no token belongs in a note.

## Connect another device

Create an empty vault and repeat setup with that device's token. Tessera downloads an existing remote branch into an empty vault. If both the vault and remote already contain files, setup merges both sides and keeps conflicting versions.

## Choose when to sync

| Trigger | Default |
| --- | --- |
| Sync: Sync now, the status bar menu or Sync now in Settings > Sync | Manual action |
| When the vault opens | On |
| Every so many minutes | 10 |
| After editing stops, in seconds | 60 |
| When the app opens or closes | On for mobile app lifecycle events |

Zero disables the timer or after-editing trigger. Status shows progress, errors and the last sync; Sync: Show activity opens the activity log.

## Know what transfers

Sync commits local changes, fetches, integrates and pushes one branch. It sends notes, attachments, file names, folder structure and commit identity to your Git host. It honors `.gitignore` and excludes workspace files, trash and temporary files. Files larger than 100 MB stay on their original device. Git LFS and tag fetching are outside this Sync engine.

History to download defaults to 0, meaning all history. A smaller value reduces the first fetch; Tessera can fetch more when a merge needs older commits.

## Store credentials

macOS uses Electron safeStorage backed by the Keychain. Mobile uses secure storage when the native plugin is available. Browser storage and mobile builds without that plugin require consent to unencrypted token storage.

Browser Sync requires an HTTPS CORS proxy. Its operator can read the token and all transferred notes, so use a proxy you control.

## Disconnect a device

Stop syncing this vault on this device removes that device's connection and saved token. Notes, the local `.git` folder and the remote repository remain.

## Related

- [[git-and-sync/conflicts|Conflicts]]
- [[reference/privacy-and-network|Privacy and network]]
- [[reference/platforms|Platforms]]
- [[git-and-sync/source-control|Source control]]
