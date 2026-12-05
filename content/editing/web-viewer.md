---
title: "Web viewer"
description: "Open a web address in a tab and save its link to a note."
order: 26
---

Web viewer opens web pages inside a Tessera tab. Enable Web viewer in Settings, Feature toggles and reopen the vault before using it.

1. Run Web viewer: Open web page.
2. Enter a web address, such as `https://example.com/` for a Northlight reading-list example.
3. Use Save page link to a note.
4. Choose `Reading/Roastery reading list.md` or create a destination note.

Tessera appends a bullet to the end of the chosen note, a Markdown link whose text is the page's host name. It does not copy the page's content into the vault.

## Navigate a page

The address bar has Back, Forward, Reload and Open in browser controls. Some sites refuse embedded frames; use Open in browser when a page will not display.

Bare host names receive an HTTPS prefix. Text that contains spaces or has no dot becomes a DuckDuckGo search. The address bar refuses schemes other than HTTP and HTTPS. The desktop app's security policy allows HTTPS pages in the frame, so plain HTTP pages need Open in browser there.

## Keep web access in mind

An opened page contacts its host and can load its own resources. Saving the link stores a reference in the chosen note. Use local notes and attachments when the content must be available without a network connection.

## Related

- [[navigating/bookmarks|Bookmarks]]
- [[editing/attachments|Attachments]]
- [[reference/privacy-and-network|Privacy and network]]
