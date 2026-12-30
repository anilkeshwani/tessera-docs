---
title: "Install on macOS"
description: "Install the Apple silicon or Intel build of Tessera on a Mac."
order: 1
---

The macOS app opens vaults in ordinary folders on your Mac. Install it with one command, with Homebrew or from a disk image.

## Install from Terminal

```sh
curl -fsSL https://keshwani.io/projects/tessera/install.sh | sh
```

The script picks the build for your processor, downloads it from the GitHub release, checks it against the SHA-256 checksum published with that release and puts Tessera in Applications. The app then opens without a Gatekeeper warning. You can read [the script](https://keshwani.io/projects/tessera/install.sh) before you run it. Set `TESSERA_VERSION` to install a specific release and `TESSERA_APPDIR` to install to another folder.

## Install with Homebrew

```sh
brew install --cask anilkeshwani/tap/tessera
```

The cask verifies the same checksum. Upgrade with `brew upgrade --cask tessera`.

## Install from a disk image

1. Download the disk image for your Mac from the v0.10.0 release:
   - Apple silicon: [Tessera-0.10.0-arm64.dmg](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-arm64.dmg)
   - Intel: [Tessera-0.10.0-x64.dmg](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-x64.dmg)
2. Open the disk image and drag Tessera to Applications.
3. Remove the quarantine flag once in Terminal:

```sh
xattr -cr /Applications/Tessera.app
```

Tessera is open source and is not notarized by Apple. A browser marks the disk image as quarantined, so without step 3 Gatekeeper refuses the app on first launch with the message "Tessera is damaged". You can also use Open Anyway in System Settings, Privacy & Security. The Terminal and Homebrew installs skip this step.

## Verify a download

Each release includes `SHA256SUMS.txt`. Compare it with the output of `shasum -a 256` on the file you downloaded.

## Replace the app

Updates are manual. Run the installer again, run `brew upgrade --cask tessera` or replace the app from a new disk image. Your vault is a separate folder, so replacing the app leaves your notes in place.

## Related

- [[getting-started/open-a-vault|Open a vault]]
- [[reference/platforms|Platform notes]]
