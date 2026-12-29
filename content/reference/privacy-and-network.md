---
title: "Privacy and network"
description: "Understand local storage, remote resources, remote vaults, Git transfers and plugin access."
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
| Open remote vault | The host you name, over your own `ssh`; see Remote vaults below |
| Opening a link inside a PDF | Only `http`, `https` and `mailto` addresses open, in the system browser |
| Downloading a neural read aloud voice | Hugging Face, and PyPI for NeuTTS Mini 1, after you agree in a dialog that names the sources, the size and the license; no note text is sent. NeuTTS Mini 1 is gated, so your Hugging Face token goes to huggingface.co |
| Approved plugin execution | Plugin code can make network requests |

Typing into the editor, local search and graph layout use vault data on the device. HTML export and Copy as rich text never download remote images: HTML export leaves their web addresses in the file, and rich text replaces them with their alt text. Task reminders, the PDF reader, diagrams, read aloud and encryption make no network request. Bundled fonts, KaTeX and Mermaid load from the app. Themes and snippets cannot load remote resources through their CSS.

## Remote vaults

A remote vault is a folder on a host you name, opened by the macOS app. Tessera runs your own `ssh` to that host and never asks for an SSH password. Keys come from your agent, keychain or key file, and the host must already be in `known_hosts`; Tessera never changes the host key checking. Note text and file names between the app and the host travel through that SSH session.

The first connection installs a small server program under `~/.local/state/tessera-server` on the host. It runs only while a vault is open and opens no port. Git commands run on the host with the host's own Git credentials. Tessera keeps an offline copy of the notes you opened and a journal of unsaved changes on your computer, so they survive a dropped connection. Removing a remote vault from the list asks first, because it deletes that offline copy.

## Links from other apps

With Settings, Files and links, "Open Obsidian links in Tessera" on, macOS hands `obsidian://` links from other apps, such as the Obsidian Web Clipper, to Tessera. Tessera follows `tessera://` and `obsidian://` links without a network request. A link that creates or changes a note asks first, naming the note, the vault and the number of characters. For a link with a clipboard parameter, Tessera reads the clipboard's text only when such a link arrives, and writes it only after you confirm. A link for a remote vault that has no open window asks before it connects to the host.

## PDF reader, diagrams, read aloud and encryption

- The PDF reader gets the file's bytes from the vault and makes no network request. JavaScript inside a PDF does not run. Annotations go into a Markdown note beside the PDF; the PDF file is never changed. The option to include PDFs in vault search is off by default and extracts text on the device.
- Diagrams are drawn by an engine that ships inside the app. It runs in a sandboxed frame that has no network access and no access to the app's storage, and it never loads anything from the web. A link on a shape opens only after you act on it in the frame.
- Read aloud speaks with voices on the device. No note text leaves the computer, audio is not written to disk and Tessera bundles no model. The macOS app downloads the Phonon and NeuTTS Mini 1 voices only when you ask for them. NeuTTS Mini 1 runs in a helper process with networking denied. The voice lab trial in the macOS app runs each engine in a helper process with networking denied.
- Encryption runs locally and sends nothing anywhere. Search does not index the content of encrypted notes, and the stores Tessera keeps hold only ciphertext. Encrypted files travel through Git and Sync as ciphertext. The password hint is stored unencrypted next to the note, and file names stay readable unless you choose Hide file names for a folder.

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
- [[getting-started/remote-vaults|Remote vaults]]
- [[editing/encrypted-notes|Encrypted notes and locked folders]]
