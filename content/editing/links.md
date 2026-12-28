---
title: "Links"
description: "Connect notes with wikilinks, Markdown links, aliases and subpaths."
order: 12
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

A link can also use an alias as its target. If `People/Lawrence R. Rabiner.md` has the alias `L. Rabiner`, then `[[L. Rabiner]]` and `[[People/L. Rabiner]]` both open it, and both count among its backlinks. A file with the linked name always wins over an alias. A link with a folder matches only notes in that folder. When two notes list the same alias, the link opens the one closest to the note that contains the link.

Renaming a note leaves alias links as written. Moving it to another folder leaves links that name the old folder unresolved. An alias that contains a slash does not resolve, and aliases in encrypted notes do not resolve.

## Link to a folder

A link that ends in a slash targets a folder, as in `[[Suppliers/]]`. When the folder has a folder note, the link opens that note. Otherwise it reveals and expands the folder in the file explorer. Without the trailing slash, `[[Suppliers]]` opens a note with that name first, then a note with that alias, and considers a folder only when neither matches. A path that starts with `./` or `../` is relative to the current note and a path that starts with `/` starts at the vault root.

Link suggestions list matching folders after notes, marked with a folder icon and insert the trailing slash. Hovering a folder link previews its folder note or lists up to 12 items in the folder. See [[navigating/file-explorer|File explorer]] for folder notes.

## Show titles on links

When Settings, Files and links, Show note titles from is set to a source other than File name, a wikilink without an alias shows the title of its target in Live preview and Reading view. The source text stays unchanged. Show titles for links turns this off and Insert title as link text makes link suggestions write the title as an explicit alias. See [[navigating/display-titles|Display titles]].

## Set link behavior

Settings, Files and links controls `Use [[Wikilinks]]`, New link format and Open links in. The format choices are Shortest path when possible, Relative path to file and Absolute path in vault. Update links when files move is on by default.

A missing note link can create its target when followed. A deliberate new-tab or split action opens a separate tab even when tab reuse is on.

## Related

- [[editing/embeds|Embeds]]
- [[editing/typed-links|Typed links]]
- [[navigating/backlinks|Backlinks]]
