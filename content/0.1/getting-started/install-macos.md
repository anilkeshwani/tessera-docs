---
title: "Install on macOS"
description: "Install the Apple silicon or Intel build of Tessera on a Mac."
order: 1
---

The macOS app opens vaults in ordinary folders on your Mac. Choose the download that matches your processor.

1. Open the [[download|download page]].
2. Choose the Apple silicon (`arm64`) or Intel (`x64`) disk image.
3. Open the disk image and drag Tessera to Applications.
4. Open Tessera and create a Northlight vault.

## First launch

The release is ad-hoc signed and is not notarized. macOS may block the app or report that it is damaged. After checking that you downloaded the intended app, use Open Anyway in System Settings, Privacy & Security. The release installation instructions also provide this command to clear quarantine:

```sh
xattr -cr /Applications/Tessera.app
```

## Replace the app

Updates are manual. Download the replacement disk image and replace the app in Applications. Your vault is a separate folder.

## Related

- [[0.1/getting-started/open-a-vault|Open a vault]]
- [[0.1/reference/platforms|Platform notes]]
