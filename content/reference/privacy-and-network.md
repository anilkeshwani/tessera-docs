---
title: "Privacy and network"
description: "Understand local storage, remote resources, Git transfers and plugin access."
order: 9
---

Notes stay in the selected vault storage until an action or embedded resource sends a request. Tessera has no hosted Sync service. Network behavior depends on the features and content you use.

## Know which action connects

| Trigger | Destination and data |
| --- | --- |
| Sync connection test or sync | Configured HTTPS Git repository; note files, names, folder structure and commit identity |
| Browser Sync | Configured CORS proxy also sees the token and transferred vault contents |
| Native Git fetch, pull or push | Configured Git remotes, using system Git credentials |
| Rendering remote images, media or HTTPS iframes | Resource hosts in the note; those hosts receive ordinary resource requests |
| Web viewer navigation | Entered web address; page code can make its own requests |
| Web viewer search text | DuckDuckGo search URL when input is treated as a search |
| Opening an external link | Opens the permitted address through the browser or operating system |
| HTML export with remote images | Attempts to fetch images to inline them in the exported file |
| Approved plugin execution | Plugin code can make network requests |

Typing into the editor, local search and graph layout use vault data on the device. Bundled fonts, KaTeX and Mermaid load from the app. Themes and snippets cannot load remote resources through their CSS.

## Store Sync credentials

| Platform | Credential storage |
| --- | --- |
| macOS | Electron safeStorage backed by the macOS Keychain; credentials remain in the main process |
| iOS | Keychain through the secure-storage plugin when available |
| Android | Encrypted storage backed by the Android Keystore when the plugin is available |
| Browser or mobile without the plugin | Unencrypted local storage, with explicit setup consent |

The access token is not written into the vault, Git config, commits or logs. Sync checks HTTPS repository endpoints and redirects before attaching credentials. Browser Sync refuses redirects; enter the final clone address.

## Keep local copies safe

Settings, layouts and plugin data live under `.tessera/` and may travel with a copied vault or Sync. Live workspace files and caches are excluded by built-in Sync rules. Graph presets live in `.tessera/graph-presets.json` and travel the same way. Recovery snapshots, search caches and the graph's node-position cache live in local browser storage.

Git keeps older committed versions of files. Deleting a note from the working vault does not remove its past content from Git history. A private Git repository restricts access at the host; Tessera does not add end-to-end encryption to the transferred files.

## Review plugins

Plugins are off by default and need device-local approval of their files. Approval permits broad file and network access. A synced plugin update needs review again before it runs.

## Related

- [[git-and-sync/sync|Sync]]
- [[reference/plugins|Plugins]]
- [[appearance/css-snippets|CSS snippets]]
- [[reference/file-recovery|File recovery]]
