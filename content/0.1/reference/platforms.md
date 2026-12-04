---
title: "Platform notes"
description: "Read the release status and storage limits for macOS, Android, iOS and web."
order: 8
---

Version 0.1.0 focuses on the macOS app. The source also contains Android, iOS and web builds with the release status below.

| Platform | Release status | Vault storage |
| --- | --- | --- |
| macOS | Built for Apple silicon and Intel; ad-hoc signed, without notarization | Normal folders selected on the Mac |
| Android | Partial; development paused | App-created Documents folders or a shared folder with permission |
| iOS | Partial; development paused and build unverified | App Documents, visible through Files under On My iPhone, Tessera |
| Web/PWA | Built; development paused | Browser origin-private file system |

## Use macOS folders

The desktop app watches the selected vault folder. Changes from a text editor or folder sync tool can appear in open vaults. Native Git requires the system Git program and belongs to this shell only.

For Northlight, keep a complete folder backup before moving the vault between storage providers.

## Use Android shared storage

Android's scoped storage can hide files created by another app. Use Open folder as vault for shared-folder access. The first attempt can open the operating system's All files access settings; grant the permission, return and select the folder again. Changes made by other apps are checked when Tessera returns to the foreground.

Reinstalling a debug build can lose access to app-created files. Export important notes before uninstalling.

## Use iOS app storage

The app reads vaults from its Documents area. Copying a folder from iCloud Drive into that area does not establish live iCloud folder sync. Tessera checks external changes when the app returns to the foreground. The iOS build remains unverified in this release.

## Protect browser vaults

Browser vaults belong to the site's storage. Clearing site data deletes them, and browser eviction can remove storage. Export important files and keep another copy. Built-in Sync requires your own HTTPS CORS proxy in the browser.

The phone layout uses drawers and a mobile editing toolbar. It does not display the desktop ribbon or status bar.

## Related

- [[0.1/getting-started/install-macos|Install macos]]
- [[0.1/git-and-sync/sync|Sync]]
- [[0.1/getting-started/import-and-export|Import and export]]
