---
title: "Download"
description: "Install Tessera 0.1.0 on macOS from Terminal, with Homebrew or from a disk image."
---

Tessera 0.1.0 is available for macOS on Apple silicon and Intel. Install it from Terminal, with Homebrew or from a disk image.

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

| Mac | Download |
| --- | --- |
| Apple silicon | [Tessera 0.1.0 for Apple silicon](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-arm64.dmg) |
| Intel | [Tessera 0.1.0 for Intel](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-x64.dmg) |

Open the disk image and drag Tessera to Applications. A disk image downloaded in a browser needs one extra step before the first launch, which [[getting-started/install-macos|Install on macOS]] explains.

## Verify and update

Each release publishes `SHA256SUMS.txt`. The installer and the Homebrew cask check it for you; for a disk image, compare it with the output of `shasum -a 256`.

Updates are manual: run the installer again, upgrade the cask or replace the app from a new disk image. Your vault is a separate folder and stays in place.

## Release history

Read the [[changelog|changelog]] for release changes. The site documents the latest release.

The [releases page](https://github.com/anilkeshwani/tessera/releases) lists other files. Android and iOS shells are partial in the 0.1.0 feature list; this page documents the macOS download.

Tessera's [source](https://github.com/anilkeshwani/tessera) is available under the [MIT license](https://github.com/anilkeshwani/tessera/blob/main/LICENSE).

[Installation source](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/INSTALL.md)
