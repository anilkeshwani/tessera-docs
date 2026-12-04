---
title: "Links"
description: "Connect notes with wikilinks, Markdown links, aliases and subpaths."
order: 10
---

Internal links open another vault file or a heading or block inside it. Tessera supports wikilinks and Markdown links.

1. Create `Recipes/House blend.md` and `Suppliers/Harbor coffee.md`.
2. In the recipe, type `[[` and search for Harbor coffee.
3. Choose the suggestion to insert the link.
4. Place the cursor in the link and run Follow link under cursor.

| Target | Example source |
| --- | --- |
| Note | `[[Harbor coffee]]` |
| Display text | `[[Harbor coffee\|Supplier]]` |
| Vault path | `[[Suppliers/Harbor coffee]]` |
| Heading | `[[House blend#Recipe]]` |
| Block | `[[House blend#^dose]]` |
| Current heading | `[[#Recipe]]` |
| Markdown link | `[Supplier](<../Suppliers/Harbor coffee.md>)` |

## Use aliases and suggestions

Add `aliases: [Harbor]` in the supplier note's frontmatter. Suggestions can match that alias while linking to the real note. Inside a wikilink, `#` offers headings and `^` after the heading separator offers blocks. `[[^^` searches blocks across notes.

## Set link behavior

Settings, Files and links controls Use [[Wikilinks]], New link format and Open links in. The format choices are Shortest path when possible, Relative path to file and Absolute path in vault. Update links when files move is on by default.

A missing note link can create its target when followed. A deliberate new-tab or split action opens a separate tab even when tab reuse is on.

## Related

- [[0.1/editing/embeds|Embeds]]
- [[0.1/editing/typed-links|Typed links]]
- [[0.1/navigating/backlinks|Backlinks]]
