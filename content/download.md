---
title: "Download"
description: "Install Tessera 0.10.0 on macOS from Terminal, with Homebrew or from a disk image, or download the Linux build."
---

Tessera 0.10.0 is available for macOS on Apple silicon and Intel, and for Linux on x86-64. On a Mac, install it from Terminal, with Homebrew or from a disk image.

## Install from Terminal

```sh
curl -fsSL https://keshwani.io/projects/tessera/install.sh | sh
```

The installer picks the build for your processor, downloads it from the GitHub release, checks it against the release's SHA-256 checksum and puts Tessera in Applications.

## Install with Homebrew

```sh
brew install --cask anilkeshwani/tap/tessera
```

Upgrade later with `brew upgrade --cask tessera`.

## Download a disk image

| Mac | Disk image | ZIP archive |
| --- | --- | --- |
| Apple silicon | [Tessera 0.10.0 for Apple silicon](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-arm64.dmg) | [Apple silicon ZIP](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-arm64.zip) |
| Intel | [Tessera 0.10.0 for Intel](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-x64.dmg) | [Intel ZIP](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-x64.zip) |

Open the disk image and drag Tessera to Applications. A disk image downloaded in a browser needs one extra step before the first launch, which [[getting-started/install-macos|Install on macOS]] explains.

## Download for Linux

| File | Download |
| --- | --- |
| AppImage, x86-64 | [Tessera-0.10.0-linux-x86_64.AppImage](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-linux-x86_64.AppImage) |
| tar.gz, x86-64 | [Tessera-0.10.0-linux-x64.tar.gz](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-linux-x64.tar.gz) |

Both files are tested on Arch Linux. [[getting-started/install-linux|Install on Linux]] has the commands and what the Linux app leaves out.

## Verify and update

Each release publishes `SHA256SUMS.txt`. The installer and the Homebrew cask check it for you; for a disk image, compare it with the output of `shasum -a 256`. The Linux files have their own list, `SHA256SUMS-linux.txt`.

Updates are manual: run the installer again, upgrade the cask, replace the app from a new disk image or download the new Linux file. Your vault is a separate folder and stays in place.

## Release history

Read the [[changelog|changelog]] for release changes. The site documents the latest release.

The [releases page](https://github.com/anilkeshwani/tessera/releases) lists other files. Android and iOS shells are partial in the release feature list; this page documents the macOS and Linux downloads.

Tessera's [source](https://github.com/anilkeshwani/tessera) is available under the [MIT license](https://github.com/anilkeshwani/tessera/blob/main/LICENSE).

[Installation source](https://github.com/anilkeshwani/tessera/blob/main/docs/INSTALL.md)
