---
title: "Note URIs"
description: "Links that open, create, search and append to notes, from inside a note or from another app, under the tessera:// and obsidian:// schemes."
order: 12
---

A note URI is a link that tells Tessera to open a note, create one, run a search or work on today's daily note. Tessera follows these links when you click them in a note and, on macOS, when another app opens them. Both the `tessera://` and the `obsidian://` scheme work with the same actions, so a vault moved from Obsidian keeps its app links.

## Copy a link to a note

1. Open `Recipes/House blend.md` in Northlight.
2. Run URI: Copy link to this note.
3. Paste the result where you want the reference.

```text
tessera://open?vault=Northlight&file=Recipes%2FHouse%20blend
```

The link names the vault and the note path without the `.md` extension. Parameters use standard URL encoding, and `+` reads as a space.

## Link forms

Every form works with either scheme.

| Action | Link | What Tessera does |
| --- | --- | --- |
| `open` | `tessera://open?vault=Northlight&file=Recipes/House blend` | Opens the note. `file` is link text, so the extension is optional and Tessera resolves it like a wikilink. |
| `open` | `...&file=Recipes/House blend%23Roast profile` | Opens the note at a heading. `%23%5Eid` (that is `#^id`) opens at a block. |
| `open` | `...&path=Recipes/House blend.md` | Opens the note at a vault path. |
| `open` | `obsidian://vault/Northlight/Recipes/House blend` | Shorthand for `open` with a path. |
| `new` | `tessera://new?vault=Northlight&name=Tasting log&content=Notes` | Creates a note in the folder for new notes and opens it. |
| `new` | `tessera://new?vault=Northlight&file=Inbox/Tasting log` | Creates the note at that vault path, in the folder it names. |
| `search` | `tessera://search?vault=Northlight&query=tag%3Areview` | Opens the Search pane with the query. |
| `daily` | `tessera://daily?vault=Northlight` | Opens today's daily note. |

`vault` is optional in every link. A `new` link needs a name, text or both. With text and no name the note is called `Untitled`. A note name that starts with a dot, or a `file` path with a folder that starts with a dot (`.obsidian`, `.tessera`, `.git`), is refused.

A link from another app can also bring a vault window forward with `open` and a vault but no note, and can open a note by absolute path, as in `obsidian:///path/to/Northlight/Recipes/House blend.md` or `open` with an absolute `path`. A link inside a note cannot do either.

## Write text into a note

`new` and `daily` links can carry text.

| Parameter | Effect |
| --- | --- |
| `content` | The text to write. |
| `clipboard` | Use the clipboard's text instead of `content`. `content` is the fallback when the clipboard is empty. Only a link from another app can use the clipboard, and only `new` and `daily` links do. |
| `append` | Add the text to the end of an existing note. |
| `prepend` | Add the text at the top of an existing note, below its properties. |
| `overwrite` | Replace an existing note's content with the text. |
| `silent` | Create or change the note without opening it afterwards. Applies to links from another app only. |

A flag counts as set when it is present with no value or with `1`, `true` or `yes`. If a link sets several of `append`, `prepend` and `overwrite`, `append` wins, then `prepend`, then `overwrite`.

A `new` link whose note already exists, with none of the three flags, creates a second note with a number added to the name. A link with `append` or `prepend` creates the note when it is missing.

A `daily` link with `content` or `clipboard` adds the text to today's daily note, appending unless the link says `prepend` or `overwrite`. When today's note does not exist yet, Tessera creates it from the daily note template first. A `daily` link needs daily notes switched on in Settings, Periodic notes, and says so when they are off.

## Which vault a link reaches

A link in a note acts on the open vault. If it has a `vault` parameter, the name must match the open vault's name exactly, or Tessera shows a notice and does nothing.

A link from another app goes to the vault it names, and Tessera opens that vault's window when none is open.

- `vault` matches a vault's Tessera id, then its name, then its name without regard to case.
- A link with no `vault` goes to the vault of the window you used last. If that window is closed, or none has been used, it goes to the vault opened last.
- An absolute path goes to the local vault whose folder contains it. If the link also names a vault, the path must be inside that vault.
- A link for a vault Tessera does not have shows a message and does nothing. It never falls back to another vault.

A link that arrives while a vault is still opening waits and runs once the vault is ready. Tessera keeps at most 20 waiting links per window for up to 10 minutes, and drops one if the window shows another vault by then.

## Links in notes

Clicking a `tessera://` or `obsidian://` link in reading view, live preview or a table cell hands it to Tessera. It never goes to the operating system. Other schemes keep the usual rule: only `http`, `https` and `mailto` links leave the app.

A link in a note runs `open` and `search` straight away. `daily` asks before it creates a missing daily note, and `new` always asks. A link is refused with "This link is not supported." when its action is unknown, its percent encoding is malformed, or a path in it has a `.` or `..` segment, a leading `/` or drive letter, a backslash or a control character.

## Links from other apps

The macOS app declares both schemes. macOS sends a scheme to one app, so Tessera always takes `tessera://` links. For `obsidian://` links, which Obsidian also handles, you choose.

1. Open Settings, Files and links.
2. Under Links from other apps, turn on Open Obsidian links in Tessera.

The setting is off by default, and it appears only in the installed macOS app. In a development build the toggle is disabled. Turning it on saves your choice and asks macOS to make Tessera the handler, so Obsidian stops receiving these links. Turning it off removes the choice and hands the links to another app that declares the scheme, such as Obsidian. The toggle shows as on only while macOS also reports Tessera as the handler, so it switches itself off when another app takes the links back. If macOS does not make the change, Tessera shows a notice.

Without the setting, Tessera does not follow an `obsidian://` link. If macOS still sends one, Tessera shows a message that names the setting and asks macOS to give the scheme to another app that declares it, so the next link reaches Obsidian again. If no other app declares `obsidian://`, macOS keeps sending the links to Tessera and each one shows the message.

### Use a web clipper

A web clipper that saves through `obsidian://new` and `obsidian://daily` works once the setting is on and the vault name in the clipper matches the vault's name in Tessera. Such a clip passes the page text on the clipboard with `clipboard`, a fallback `content`, one of `append`, `prepend` or `overwrite` when the clipper's template asks for it, and `silent` when the clipper opens notes in the background.

## Confirmation before a link writes

Tessera asks before a link creates a note or changes one. The question reads `Create "Inbox/Tasting log.md"?`, or Append to, Prepend to or Overwrite, and the button repeats the verb. It names the note path and the number of characters, and says when the text comes from the clipboard. A question for a link from another app also names the vault. Choosing Cancel leaves the vault unchanged.

For a link from another app, keyboard focus starts on Cancel, so a key pressed as the window comes forward declines the link. While one question is open, Tessera refuses further links that write and shows a notice. For `silent`, the question still appears, because `silent` only skips opening the note afterward. A link in a note ignores `silent`.

A `daily` link without text asks only when today's note is missing.

## Connect to a remote vault

A link for a remote vault with no open window asks first: "Open the remote vault" followed by its name, with the detail that opening connects to its server. Choose Open to connect or Cancel to drop the link. If a link launches Tessera while the vault opened last is remote, Tessera shows the start screen instead of connecting before you answer.

## Limits

- Tessera ignores the `heading`, `spacing`, `paneType`, `x-success` and `x-error` parameters.
- The `unique` and `choose-vault` actions are not supported and show "This link is not supported."
- Tessera does not know Obsidian's own vault ids. A link must name the vault by its name.

## Related

- [[reference/platforms|Platforms]]
- [[editing/links|Links]]
- [[getting-started/open-a-vault|Open a vault]]
- [[getting-started/remote-vaults|Remote vaults]]
