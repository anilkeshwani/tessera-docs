---
title: "Web viewer"
description: "Open a web address in a tab and save its link to a note."
order: 19
---

Web viewer opens web pages inside a Tessera tab. Enable Web viewer in Settings, Feature toggles and reopen the vault before using it.

1. Run Web viewer: Open web page.
2. Enter an HTTPS address, such as `https://example.com/` for a Northlight reading-list example.
3. Use Save page link to a note.
4. Choose `Reading/Roastery reading list.md` or create a destination note.

The saved entry is a Markdown link to the page. It does not copy the page's article into the vault.

## Navigate a page

The address bar has Back, Forward, Reload and Open in browser controls. Some sites refuse embedded frames; use Open in browser when a page will not display.

Bare host names receive an HTTPS prefix. Text that looks like a search becomes a DuckDuckGo search URL. Only HTTP and HTTPS addresses are accepted by the viewer's input parser; the desktop security policy permits HTTPS frames.

## Keep web access in mind

An opened page contacts its host and can load its own resources. Saving the link stores a reference in the chosen note. Use local notes and attachments when the content must be available without a network connection.

## Related

- [[0.1/navigating/bookmarks|Bookmarks]]
- [[0.1/editing/attachments|Attachments]]
- [[0.1/reference/privacy-and-network|Privacy and network]]
