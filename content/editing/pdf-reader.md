---
title: "PDF reader"
description: "Read PDFs in Tessera, mark passages and areas with notes, and link to pages, passages and annotations from any note."
order: 28
---

Tessera opens PDF files in its own reader. You can search, jump through the outline, highlight, underline or strike through text, mark a rectangle around a figure, and attach a note to each mark. The marks live in a Markdown note beside the PDF, so the PDF file is never changed.

1. Open `Suppliers/Grinder manual.pdf` from the file explorer or with a link. It opens in its own tab.
2. Select a sentence and press <kbd>H</kbd> to highlight it.
3. Open `Suppliers/Grinder manual.annotations.md` to see the highlight as text.

## Move through a PDF

The toolbar holds the pages panel toggle, the page number, zoom, the highlight colors, the area tool, dark pages, find and the annotations panel.

| To do this | Do this |
| --- | --- |
| Show thumbnails or the PDF's own table of contents | Choose Pages and outline, or press <kbd>[</kbd> |
| Go to a page | Press <kbd>G</kbd> and type the page number, or click a thumbnail or outline entry |
| Zoom | Choose Zoom in or Zoom out, or press <kbd>=</kbd> and <kbd>-</kbd>. <kbd>0</kbd> fits the width |
| Set a fit, a fixed zoom, the page layout or rotation | Choose the zoom label to open the menu |
| Find text | Press <kbd>Cmd+F</kbd> (Windows and Linux: <kbd>Ctrl+F</kbd>) |
| Turn dark pages on or off | Press <kbd>D</kbd> |
| Rotate | <kbd>R</kbd> clockwise, <kbd>Shift+R</kbd> counterclockwise |

The zoom menu offers Fit width, Fit page, fixed levels from 50% to 300%, Continuous scroll or Single page, and rotation. Dark pages recolor the page with the theme's text and background colors, and they are on by default in a dark theme. A PDF without a table of contents says so in the outline.

Find searches the whole document. The bar shows a count such as "3 of 12", marks the matches on the visible pages, and <kbd>Enter</kbd> and <kbd>Shift+Enter</kbd> move to the next and previous match. It has a Match case option.

The reader remembers the page and zoom for each file. Following a link inside the PDF, a thumbnail or an outline entry counts as a jump. The app's back and forward commands step through those jumps first, then through the tab's earlier files.

## Select text

Drag over text the way you would in any web page. Tessera shows a small bar with the colors, Underline, Strike through, Highlight with a note and Copy link to selection. A PDF that is a scan without a text layer has no text to select.

## Annotate

An annotation is a highlight, an underline, a strike through or an area. Each has a color and an optional note.

| Kind | How to make it |
| --- | --- |
| Highlight | Select text and press <kbd>H</kbd>, or pick a color in the bar |
| Underline | Select text and press <kbd>U</kbd> |
| Strike through | Select text and press <kbd>S</kbd> |
| Highlight with a note | Select text and press <kbd>N</kbd>. The note field opens |
| Area | Press <kbd>A</kbd> and drag, or hold <kbd>Alt</kbd> and drag |

The colors are yellow, green, blue, pink, purple and red, on keys <kbd>1</kbd> to <kbd>6</kbd> in that order. With text selected, a number key highlights in that color. With an annotation selected, it recolors the annotation. The reader draws each color with the matching color of the active skin.

Click an annotation to open its popover. It holds the color, the style (highlight, underline or strike through), Copy link to annotation, Delete and an Add a note field that takes any Markdown. <kbd>Enter</kbd> on a selected annotation opens its note, and <kbd>Delete</kbd> removes it. <kbd>Cmd+Z</kbd> and <kbd>Shift+Cmd+Z</kbd> undo and redo annotation changes. <kbd>Esc</kbd> closes the popover, then the find bar, then the selection.

The annotations panel (the Annotations button, or <kbd>]</kbd>) lists every annotation by page and filters by color. Its Linked notes tab lists the notes that link to this PDF and the page each link points at. Right-click a row for Copy link, Copy quote and Delete. Copy quote puts the annotation's quoted text on the clipboard and is off for an annotation that has no quote. Annotations that are already inside the PDF file show under "In the PDF file". Tessera draws and lists them but does not change them.

Extract to note writes a new note named `Grinder manual highlights` beside the PDF. It holds every quote and note in page order, each with a link back to its annotation.

## Where annotations are saved

Annotations for `Suppliers/Grinder manual.pdf` are saved in `Suppliers/Grinder manual.annotations.md`, an ordinary note beside the PDF. Tessera only reads the PDF. The note works with search, backlinks, Git and sync like any other note, and deleting it never harms the PDF.

````markdown
---
annotation-target: "[[Suppliers/Grinder manual.pdf]]"
pdf-fingerprint: 3f1c0e9b2a7d4c55e01f9a2b6c3d4e5f
tessera-annotations: 1
---

## Page 3

<!-- tessera-annotation {"id":"k3x9q2","type":"highlight","color":"yellow","page":3,"quote":{"exact":"Clean the burrs weekly"},"created":"2026-12-09T10:21:00Z","modified":"2026-12-09T10:21:00Z"} -->
> Clean the burrs weekly [[Suppliers/Grinder manual.pdf#page=3&annotation=k3x9q2|p. 3]]

Do this on Monday before the first roast.
````

Each annotation starts with a one-line comment that holds its data and that Reading view hides. The lines after it are the quote with a link back, or for an area an embed of the marked region. Text after those lines is the note, and you can edit it here or in the reader. The sample comment omits some fields Tessera also records, such as the exact position of the text on the page.

- `type` is `highlight`, `underline`, `strike` or `area`.
- Annotations sort by page under `## Page N` headings.
- A deleted annotation leaves a one-line marker at the end of the file, so merging two copies does not bring it back.
- Renaming the PDF updates `annotation-target`, so the pair stays together.
- Text from the PDF is escaped before it is written, so a quote cannot become a link, an embed, a tag or HTML.

Tessera writes to `X.annotations.md` only when the note is its own. If a note of that name exists without Tessera's marks, Tessera leaves it alone, saves to `X.annotations 2.md` and shows a notice.

If you replace a PDF with a new version, Tessera finds each annotation again by its quoted text when it opens. A notice at the top of the reader counts the annotations it placed again and those it could not find, which keep their old position. The notice closes by itself after ten seconds.

Two copies of an annotation note edited on different devices merge by annotation id. When a sync tool leaves conflict markers in the file, Tessera reads both sides, merges them and writes the file back without markers.

## Link to a page, passage or annotation

Links to a PDF use the ordinary link syntax with a subpath. Join keys with `&`.

| Link | Opens |
| --- | --- |
| `[[Grinder manual.pdf#page=3]]` | Page 3 |
| `[[Grinder manual.pdf#page=3&chars=118-136]]` | Page 3 with that passage selected |
| `[[Grinder manual.pdf#page=3&annotation=k3x9q2]]` | The annotation, selected and flashed |
| `[[Grinder manual.pdf#page=3&rect=70,300,520,480]]` | Page 3 scrolled to that area |
| `[label](Grinder%20manual.pdf#page=3)` | Page 3, as a Markdown link |

Unknown keys are ignored, so a link written by another tool still opens the right page. A bare number after the `#`, as in `Grinder manual.pdf#3`, is a page. The `chars` range counts characters in the page's text, and its end must be larger than its start, otherwise the range is ignored. A link stores only the offsets, not the quoted words, so after you replace the PDF with another version the range selects whatever text now sits at those offsets. Annotations are different: Tessera finds them again by their quote. A range that starts after the end of the page's text selects nothing and shows no message. The reader then scrolls to the `rect` area when the link has one, and to the top of the page otherwise. A range that runs past the end of the text selects the part that exists. To copy a link, press <kbd>L</kbd> with text selected for a passage, use Copy link to annotation in the popover, or run PDF: copy link to current page from the command palette. Paste it into a note.

## Embed a page or an area

An embed shows part of a PDF inside a note.

| Embed | Shows |
| --- | --- |
| `![[Grinder manual.pdf#page=3]]` | Page 3 |
| `![[Grinder manual.pdf#page=3&height=400]]` | Page 3 at a height of 400 pixels |
| `![[Grinder manual.pdf#page=3&rect=70,300,520,480]]` | A crop of that area |
| `![[Grinder manual.pdf#page=3&annotation=k3x9q2]]` | The annotated area or passage, with its note below |

An embed draws when it scrolls into view. Clicking it opens the PDF at that place. An embed draws the page as an image and follows no link inside it.

## Search the text of PDFs

PDF text joins vault search when you turn on Include PDFs in vault search. It is off by default. To turn it on, use any of:

- Settings, PDF reader
- the zoom menu in a PDF tab
- the command palette, PDF: include PDFs in vault search (on or off)

Tessera then reads the text of every PDF in the background, one file at a time, and adds it to search results with one line per page. A result's line number is its page, and opening a result scrolls to the match. Files over 50 MB are skipped, and a file's text stops at 500,000 characters. Tessera keeps extracted text so unchanged files are not read again. Encrypted or damaged files are skipped. Turning the setting off removes PDF text from the index.

## Links inside a PDF

A link inside a PDF to another page of the same PDF scrolls the reader there. A link to a web address opens in the system browser only when it starts with `http`, `https` or `mailto`. Any other address, such as `file:`, `javascript:` or an app link, is ignored and a notice says "Tessera only opens web and mail links from a PDF." The same rule applies to outline entries. JavaScript inside a PDF does not run, and the reader makes no network request of its own.

## Settings

The PDF reader is a core feature, so it has no switch under Settings, Feature toggles. Settings, PDF reader has one option, Include PDFs in vault search. The reader's other choices (zoom, page layout, dark pages and rotation) are in the toolbar and the zoom menu. Reader commands appear in the command palette under "PDF:" once a PDF has been opened.

## What is not built

- Free-hand drawing, text boxes and stamps.
- Writing annotations into the PDF file, or exporting an annotated copy.
- Editing or deleting annotations that are already stored inside a PDF.
- Opening a PDF that is protected with a password. The reader says "This PDF is protected with a password. Tessera cannot open encrypted PDFs." A damaged file shows "This file is damaged or is not a PDF."
- OCR for scanned pages.

## Related

- [[editing/attachments|Attachments and images]]
- [[editing/embeds|Embed notes]]
- [[editing/links|Links]]
- [[editing/diagrams|Diagrams]]
