---
title: "Note URIs"
description: "Copy a Tessera link and understand which URI actions each shell handles."
order: 12
---

URI: Copy link to this note copies a `tessera://open` address for the active vault file. A URI is a link an operating system can route to an app.

1. Open `Recipes/House blend.md` in Northlight.
2. Run URI: Copy link to this note.
3. Paste the result into the place where you want the reference.

```text
tessera://open?vault=Northlight&file=Recipes%2FHouse%20blend
```

## Open a note on macOS

The macOS handler accepts `tessera://open` with a vault name or registered vault ID and an optional `file`. It locates an already registered vault, focuses its window or opens one, then opens the file. It does not accept every action implemented by the shared URI parser.

## Read the shared parser

| Action | Parameters handled by the shared parser |
| --- | --- |
| `open` | Optional `vault`, plus `file` or `path` |
| `new` | Optional `vault`, `name` or `file`, `content` and `append` |
| `search` | Optional `vault` and `query` |
| `daily` | Optional `vault` |

The mobile URL listener passes incoming Tessera addresses to that parser. Mobile builds retain the platform status stated in Platform notes. Parameters must be URL-encoded. The shared handler rejects a named vault that differs from the open vault.

The macOS route is limited to Tessera open links. Use URI: Copy link to this note to obtain an address for that route.

## Related

- [[0.1/reference/platforms|Platforms]]
- [[0.1/editing/links|Links]]
- [[0.1/getting-started/open-a-vault|Open a vault]]
