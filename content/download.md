---
title: "Download"
description: "Download Tessera 0.1.0 for macOS on Apple Silicon or Intel and follow the first-launch instructions."
---

Tessera 0.1.0 is available for macOS. Choose the disk image for your Mac's processor.

| Mac | Download | Size |
| --- | --- | --- |
| Apple Silicon | [Tessera 0.1.0 for Apple Silicon](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-arm64.dmg) | 121 MB |
| Intel | [Tessera 0.1.0 for Intel](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-x64.dmg) | 129 MB |

## Install on macOS

Drag Tessera into Applications, then complete the first-launch step.

1. Open the downloaded `.dmg` file.
2. Drag Tessera to Applications.
3. In Terminal, run the command below. Alternatively, use **Open Anyway** in **System Settings**, **Privacy & Security** after macOS blocks the first launch.
4. Open Tessera and choose **Create new vault** or **Open folder as vault**.

```sh
xattr -cr /Applications/Tessera.app
```

> [!warning] First launch
> Tessera is ad-hoc signed and is not notarized by Apple. Gatekeeper can report that the app is damaged and refuse to open it. The command removes the quarantine flag from the installed app. Use it only after downloading the release you intended to install.

Updates are manual: download the next release's disk image and replace the app in Applications. Keep a backup of your vault before updating.

## All releases

Each released version has its own manual and changelog entry.

| Version | Date | Apple Silicon | Intel | Documentation |
| --- | --- | --- | --- | --- |
| 0.1.0 | 2026-12-04 | [121 MB](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-arm64.dmg) | [129 MB](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-x64.dmg) | [[changelog#0.1.0 (2026-12-04)|Changelog]] · [[0.1/index|Manual]] |

The [releases page](https://github.com/anilkeshwani/tessera/releases) lists other files. Android and iOS shells are partial in the 0.1.0 feature list; this page documents the macOS download.

Tessera's [source](https://github.com/anilkeshwani/tessera) is available under the [MIT license](https://github.com/anilkeshwani/tessera/blob/main/LICENSE).

[Installation source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/INSTALL.md)
