---
title: "Install on macOS"
description: "Install the Apple silicon or Intel build of Tessera on a Mac."
order: 1
---

The macOS app opens vaults in ordinary folders on your Mac. Choose the download that matches your processor.

1. Download the disk image for your Mac from the [[download|download page]] or directly from the v0.1.0 release:
   - Apple silicon: [Tessera-0.1.0-arm64.dmg](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-arm64.dmg)
   - Intel: [Tessera-0.1.0-x64.dmg](https://github.com/anilkeshwani/tessera/releases/download/v0.1.0/Tessera-0.1.0-x64.dmg)
2. Open the disk image and drag Tessera to Applications.
3. Open Tessera and create a Northlight vault.

## First launch

The app is ad-hoc signed and not notarized, so Gatekeeper refuses it on first launch with the message "Tessera is damaged". Remove the quarantine flag once in Terminal:

```sh
xattr -cr /Applications/Tessera.app
```

You can also right-click the app and choose Open, or use Open Anyway in System Settings, Privacy & Security.

## Replace the app

Updates are manual. Download the new disk image and replace the app in Applications. Your vault is a separate folder, so replacing the app leaves your notes in place.

## Related

- [[getting-started/open-a-vault|Open a vault]]
- [[reference/platforms|Platform notes]]
