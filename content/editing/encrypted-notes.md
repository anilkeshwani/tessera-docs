---
title: "Encrypted notes and locked folders"
description: "Encrypt a single note or lock a whole folder with a password, unlock it while you work and read the limits first."
order: 31
---

Tessera encrypts a single note or a whole folder with a password. Encrypted files use the open `age` format, so they open without Tessera too. Encryption is experimental: keep a backup of anything you encrypt and read [[#Limits]] first. There is no password reset, so without the password or the recovery key nobody can open the content, including you and the Tessera developers.

## Encrypt a note

Right-click a note in the file explorer and choose Encrypt note…, or run Encryption: Encrypt this note from the command palette.

1. Enter a password twice. A meter estimates its strength, and below "strong" Tessera asks you to confirm. Four or more unrelated words make a strong password that is easy to type.
2. Add a hint if you like. The hint is stored unencrypted next to the note, so it must not give the password away. Tessera refuses a hint that contains the password.
3. Store the recovery key. Tessera shows it once and keeps no copy. Copy it, save it as a text file or print it, then tick "I stored the recovery key somewhere safe".
4. Tessera writes `Plans.md.age` beside `Plans.md`, checks that it decrypts to the same bytes, and deletes `Plans.md` permanently. Open tabs move to the encrypted note.

An encrypted note keeps working. It edits in live preview, source and reading mode, links such as `[[Plans]]` reach it and find and replace work inside it. Each save encrypts the whole note again.

To undo it, right-click the note and choose Remove encryption…, or run Encryption: Remove encryption from this note. Tessera writes the plain note back, checks it and deletes the encrypted file.

## Lock a folder

Right-click a folder and choose Lock folder…, or run Encryption: Lock a folder. The steps match those for a note. Tessera encrypts every file in the folder and its subfolders, attachments included, and shows a progress bar with a Stop button. A stopped or interrupted run is safe: run the command again, or choose Encrypt N unencrypted files on the folder, and it continues where it stopped.

The setup step has one more choice, Hide file names. With it, files on disk get random names such as `k3x9….age`, and the folder reveals only how many files it holds and their sizes. Tessera shows the real names while the folder is unlocked and "Locked file" while it is locked. With hidden names no subfolder exists on disk. Locking removes the subfolders it emptied, and the file list shows each file with its subfolders as part of its name, such as "Trips / Lisbon". A new folder or a move inside the locked folder only changes those names. Removing the lock puts the subfolders back.

Inside an unlocked folder:

- New encrypted note on the folder's menu creates a note that is encrypted from its first byte.
- Tessera encrypts anything it writes into the folder on the way in: a new note, a template, a daily note, a pasted or imported file, a plugin's file, a file or folder you move in. A moved file becomes an encrypted file at its new place and the original is deleted permanently.
- A file you paste or drop into an encrypted note is saved inside the note's locked folder and encrypted. A note encrypted on its own takes no attachments, so move it into a locked folder first.
- Files that appear from outside Tessera, for example from a sync tool or another app, stay as they are. The folder shows a warning badge and each such file shows a warning sign in the file list. Choose Encrypt N unencrypted files on the folder's menu, or Encrypt now on the file's menu, to encrypt them. Deleting such a plain file moves it to the trash like any other file.
- Encrypted files stay in their folder. To move one out, remove the lock first. Renaming keeps the `.age` ending even if you delete it from the name.

While a folder is locked, Tessera writes nothing into it and says so, so unlock it first. Opening today's daily note finds the encrypted one. Locked folders cannot be nested, and a note inside a locked folder cannot have its own lock.

Remove lock… on the folder's menu decrypts every file and deletes the lock files.

## Unlock and lock

Open an encrypted note to see its unlock prompt, or run Encryption: Unlock. The prompt shows the hint and says that it is stored unencrypted. A wrong password gives "Wrong password."; a damaged key file says that it is damaged, so you know which problem you have.

Everything locks again:

- After a set time without typing or clicking (Settings, Encryption, Lock after inactivity, 15 minutes by default).
- When the computer sleeps, or when the window stays hidden for that same time (Lock when the computer sleeps).
- When you run Encryption: Lock all, or choose Lock folder or Lock note.
- When you close the vault or quit Tessera.

Tessera saves open notes before their lock closes, then shows the unlock prompt again.

If the lock of a folder changed since this device last opened it, and you did not change it yourself on another device, someone with access to your vault folder may have replaced it with their own lock and a hint of their choosing, to read what you write next. The folder shows a warning badge. After you enter the password, Tessera explains this and writes nothing to the folder until you confirm that the keys are yours. Cancel locks it again.

## Passwords and the recovery key

A lost password cannot be recovered without the recovery key. If you forget the password, choose Use the recovery key on the unlock prompt and paste the key. Spaces in the key do not matter.

Encryption: Change password asks for the current password or the recovery key every time, also while the folder is unlocked. It offers two ways:

- Change password and re-encrypt (the default) makes new keys and shows the new recovery key first. Nothing changes on disk until you confirm that you stored it. Then Tessera writes the new keys and re-encrypts every file. The old password and the old recovery key stop opening anything saved from then on. Copies of earlier files in sync history or backups still open with them.
- Change password only is faster. Files stay as they are, and an old copy of the key file still opens with the old password.

Encryption: Make a new recovery key asks for the password, shows a new recovery key and, once you confirm that you stored it, re-encrypts with the same password. Remove encryption and Remove lock ask for the password too.

Tessera keeps a copy of the key file while it writes a new one, so a crash during a password change never leaves a folder that nothing opens. If a sync tool keeps two versions of the key file, Tessera uses the newer one and names the other so you can delete it.

## Settings

Settings, Encryption holds these.

| Setting | Effect |
| --- | --- |
| Lock after inactivity | 1, 5, 15 or 60 minutes, or never |
| Lock when the computer sleeps | Also locks when the window stays hidden for the inactivity time |
| Hide file names in new locked folders | Sets the default for the Hide file names choice in the setup step |

The tab also lists the locked folders and notes with their state and file count, with buttons to lock, unlock and change the password.

## Embeds, links and search

- `![[Plans]]` shows the note while it is unlocked and a "Locked" placeholder while it is locked. Hover previews behave the same.
- Export to PDF, HTML export and printing are off for encrypted notes. Printing the window shows no encrypted note.
- Search never finds encrypted notes by their content.
- The metadata cache does not read encrypted notes, so their links, tags and headings do not appear in backlinks, the graph or the tag pane.
- The Git gutter does not compare encrypted notes with the repository.

## Open files without Tessera

Every encrypted file is a standard `age` file whose first line is a small Tessera header. With age 1.3 or later and the recovery key saved as a text file, run:

```sh
printf '%s\n' 'AGE-SECRET-KEY-PQ-1…' > recovery.txt
age -d -i recovery.txt Plans.md.age | tail -n +2 > Plans.md
```

The first line writes your recovery key to `recovery.txt`; replace the placeholder with the key. The second command decrypts the note and drops the header line.

## Older Tessera versions

Tessera 0.5.0 and earlier open a vault that holds encrypted notes without changing them. They leave the `.age` files and the lock files as they are, show the encrypted files as files they cannot open and index none of their text. They do not know about locks, though: a note made in a locked folder with an older version is a plain file. A current Tessera marks it as unencrypted and offers to encrypt it.

## Where encryption is unavailable

In a vault on a remote host over SSH and in the mobile app, Tessera shows locked folders and notes as locked. It cannot unlock or create them there, because the write checks are not proven in those places. To work with encrypted content, open the vault from a local folder in the desktop app ([[getting-started/remote-vaults|Remote vaults]]).

## Limits

Read this section before you encrypt anything.

- Encryption is experimental. Keep a backup of anything you encrypt. The settings tab and the first setup dialog say so too.
- Without the password or the recovery key, nobody can open the content. There is no reset.
- Encrypting a note does not reach copies made before. Git history, sync provider version history, backups such as Time Machine and deleted disk blocks may still hold the plain text. The setup step says so. Tessera removes its own copies and cannot remove the others.
- The hint is stored unencrypted next to the note or folder.
- Remote (SSH) and mobile vaults do not unlock or create locks.
- Two windows on one vault share lock state, never keys. A lock made or removed in one window is known to the others before its first file is encrypted, and locking in one window locks the others after they save. Unlocking is per window: each asks for the password.
- When a note cannot be saved as its lock closes on its own (idle time, sleep, Lock all), Tessera writes your text as an encrypted copy named `<note> (conflict unsaved <date>)` beside it and then locks. Locking one item by hand stays open instead and tells you.
- After you copy the recovery key, Tessera empties the clipboard a minute later if it still holds the key. Some browsers do not let a page read the clipboard, and there Tessera leaves the clipboard alone.
- A plain file inside a locked folder that you edit stays plain until you choose Encrypt now.
- Tessera does not encrypt files above 256 MB.
- Each save rewrites the whole note, so very large encrypted notes save more slowly than plain ones.
- If a reload or a crash happens in the same instant as typing, the last keystrokes can be lost, a little more often than for a plain note, because the save also encrypts.
- Touch ID unlock is not available.
- Encrypted notes are not searched by content, and their links, tags and headings stay out of backlinks, the graph and the tag pane. Export, publish and printing are off for them, and the Git gutter does not compare them.
- Copying text out of an unlocked note to the clipboard is allowed, because copying is your choice.

## Related

- [[editing/embeds|Embeds]]
- [[editing/links|Links]]
- [[navigating/search|Search]]
- [[getting-started/remote-vaults|Remote vaults]]
