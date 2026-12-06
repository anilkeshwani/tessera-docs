---
title: "Download"
description: "Install Tessera 0.2.2 on macOS from Terminal, with Homebrew or from a disk image."
---

Tessera 0.2.2 is available for macOS on Apple silicon and Intel. Install it from Terminal, with Homebrew or from a disk image.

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
| Apple silicon | [Tessera 0.2.2 for Apple silicon](https://github.com/anilkeshwani/tessera/releases/download/v0.2.2/Tessera-0.2.2-arm64.dmg) | [Apple silicon ZIP](https://github.com/anilkeshwani/tessera/releases/download/v0.2.2/Tessera-0.2.2-arm64.zip) |
| Intel | [Tessera 0.2.2 for Intel](https://github.com/anilkeshwani/tessera/releases/download/v0.2.2/Tessera-0.2.2-x64.dmg) | [Intel ZIP](https://github.com/anilkeshwani/tessera/releases/download/v0.2.2/Tessera-0.2.2-x64.zip) |

Open the disk image and drag Tessera to Applications. A disk image downloaded in a browser needs one extra step before the first launch, which [[getting-started/install-macos|Install on macOS]] explains.

## Verify and update

Each release publishes `SHA256SUMS.txt`. The installer and the Homebrew cask check it for you; for a disk image, compare it with the output of `shasum -a 256`.

Updates are manual: run the installer again, upgrade the cask or replace the app from a new disk image. Your vault is a separate folder and stays in place.

## Release history

Read the [[changelog|changelog]] for release changes. The site documents the latest release.

The [releases page](https://github.com/anilkeshwani/tessera/releases) lists other files. Android and iOS shells are partial in the release feature list; this page documents the macOS download.

Tessera's [source](https://github.com/anilkeshwani/tessera) is available under the [MIT license](https://github.com/anilkeshwani/tessera/blob/main/LICENSE).

[Installation source](https://github.com/anilkeshwani/tessera/blob/main/docs/INSTALL.md)
