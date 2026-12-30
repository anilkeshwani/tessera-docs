---
title: "Platform notes"
description: "Read the release status and storage limits for macOS, Linux, Android, iOS and web."
order: 8
---

Tessera 0.6.0 focuses on the macOS app. The source also contains Android, iOS and web builds with the status below. The source is public under the MIT license.

| Platform | Release status | Vault storage |
| --- | --- | --- |
| macOS | Built for Apple silicon and Intel; ad-hoc signed, without notarization | Normal folders selected on the Mac |
| Linux | Built for x86-64 as an AppImage and a tar.gz; tested on Arch Linux | Normal folders selected on the computer |
| Android | Partial; development paused | App-created Documents folders or a shared folder with permission |
| iOS | Partial; development paused and build unverified | App Documents, visible through Files under On My iPhone, Tessera |
| Web/PWA | Built; development paused | Browser origin-private file system |

## Feature availability

| Feature | Where it is available |
| --- | --- |
| Remote vaults | macOS and Linux apps |
| Links from other apps (`obsidian://`) | Installed macOS app only; the setting is disabled elsewhere |
| Source control with native Git | macOS and Linux apps |
| Integrated terminal | macOS and Linux apps |
| Encryption | Local vaults in the desktop app and in the browser. In the mobile app and in remote vaults, locked notes and folders show as locked and cannot be unlocked or created. Marked experimental |
| Read aloud | System voices where the platform offers them; the browser build hides engines that need the desktop app. The voice lab trial and the native text menu entries are macOS app only. The NeuTTS Mini 1 voice needs the macOS app on Apple silicon. The Linux app has none of the neural voices that run in a helper process |
| Task reminders | Fire only while Tessera is open. The macOS app shows system notifications with Done and Snooze buttons; a browser shows a browser notification; a device that cannot show notifications shows the reminder inside Tessera |
| Diagrams | Draw and edit in the macOS app and the web build; printing is in the desktop app. The web build opens a diagram only online or from the browser cache in a new session |

## Use macOS folders

The desktop app watches the selected vault folder. Changes from a text editor or folder sync tool can appear in open vaults. Native Git requires the system Git program and belongs to this shell only. A remote vault opens a folder on another machine over SSH and keeps no copy of the whole vault on the Mac; see [[getting-started/remote-vaults|Remote vaults]].

For Northlight, keep a complete folder backup before moving the vault between storage providers.

## Use Android shared storage

Android's scoped storage can hide files created by another app. Use Open folder as vault for shared-folder access. The first attempt can open the operating system's All files access settings; grant the permission, return and select the folder again. Changes made by other apps are checked when Tessera returns to the foreground.

Reinstalling a debug build can lose access to app-created files. Export important notes before uninstalling.

## Use iOS app storage

The app reads vaults from its Documents area. Copying a folder from iCloud Drive into that area does not establish live iCloud folder sync. Tessera checks external changes when the app returns to the foreground. The iOS build is unverified.

## Protect browser vaults

Browser vaults belong to the site's storage. Clearing site data deletes them and browser eviction can remove storage. Export important files and keep another copy. Built-in Sync requires your own HTTPS CORS proxy in the browser.

The calendar pane in the web build shows a note only on its last edit day, because browser files have no creation time.

The phone layout uses drawers and a mobile editing toolbar. It does not display the desktop ribbon or status bar.

## Related

- [[getting-started/install-macos|Install on macOS]]
- [[getting-started/install-linux|Install on Linux]]
- [[git-and-sync/sync|Sync]]
- [[getting-started/import-and-export|Import and export]]
- [[getting-started/remote-vaults|Remote vaults]]
- [[reference/privacy-and-network|Privacy and network]]
