---
title: "Download"
description: "Download Tessera 0.1.0 for macOS on Apple Silicon or Intel and follow the first-launch instructions."
---

Tessera 0.1.0 is available for macOS. Choose the disk image for your Mac's processor.

| Mac | Download |
| --- | --- |
| Apple Silicon | [Tessera 0.1.0 for Apple Silicon](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-arm64.dmg) |
| Intel | [Tessera 0.1.0 for Intel](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-x64.dmg) |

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

## Release history

Read the [[changelog|changelog]] for release changes. The site documents the latest release.

The [releases page](https://github.com/anilkeshwani/tessera/releases) lists other files. Android and iOS shells are partial in the 0.1.0 feature list; this page documents the macOS download.

Tessera's [source](https://github.com/anilkeshwani/tessera) is available under the [MIT license](https://github.com/anilkeshwani/tessera/blob/main/LICENSE).

[Installation source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/INSTALL.md)
