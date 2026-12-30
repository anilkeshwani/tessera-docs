---
title: "Install on Linux"
description: "Run the x86-64 AppImage or tar.gz build of Tessera on Linux."
order: 2
---

The Linux app is built for x86-64 and comes as an AppImage and a tar.gz. Each release tests both files on Arch Linux. There is no ARM build, install script or distribution package.

## Run the AppImage

Download [Tessera-0.10.0-linux-x86_64.AppImage](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-linux-x86_64.AppImage), then:

```sh
chmod +x Tessera-0.10.0-linux-x86_64.AppImage
./Tessera-0.10.0-linux-x86_64.AppImage
```

An AppImage mounts itself with FUSE 2. On Arch Linux install `fuse2`. On Debian and Ubuntu install `libfuse2t64` (or `libfuse2`) and `zlib1g-dev`. Without FUSE, add `--appimage-extract-and-run` to the command or use the tar.gz.

## Run the tar.gz

Download [Tessera-0.10.0-linux-x64.tar.gz](https://github.com/anilkeshwani/tessera/releases/download/v0.10.0/Tessera-0.10.0-linux-x64.tar.gz), then:

```sh
tar xzf Tessera-0.10.0-linux-x64.tar.gz
./Tessera-0.10.0-linux-x64/tessera
```

## Verify a download

Each release includes `SHA256SUMS-linux.txt`. Put it next to the files and run `sha256sum -c SHA256SUMS-linux.txt`.

## Notes for specific systems

- Chromium's sandbox needs user namespaces. Arch Linux allows them. Ubuntu 24.04 and later restrict them: there the tar.gz stops at start with a sandbox error, and the AppImage starts without the sandbox. To keep the sandbox, run `sudo sysctl -w kernel.apparmor_restrict_unprivileged_userns=0`.
- Sync tokens are encrypted with the desktop's keyring (GNOME Keyring or KWallet). When no keyring is running, the sync setup dialog says so and offers to store the token unencrypted.
- `tessera://` links open the app only when the desktop has an entry for it. An AppImage launcher such as AppImageLauncher or Gear Lever adds one; the tar.gz has none.
- Shortcuts use `Ctrl` where this manual names `Cmd`. In the terminal panel `Ctrl` keys go to the shell, and `Ctrl+Shift+C` and `Ctrl+Shift+V` copy and paste.

## What the Linux app leaves out

- The neural read aloud voices that run in a helper process (NeuTTS Mini 1 and the voice lab engines). Helpers run inside the macOS sandbox only.
- The translucent sidebar, buttons on notifications and following `obsidian://` links.

System voices and Phonon in read aloud, spellcheck and Wayland without XWayland have not been checked on Linux.

## Replace the app

Updates are manual: download the new file. Your vault is a separate folder, so replacing the app leaves your notes in place.

## Related

- [[getting-started/open-a-vault|Open a vault]]
- [[reference/platforms|Platform notes]]
