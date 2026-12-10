---
title: "Diagrams"
description: "Draw, link, embed, export and compare diagrams stored as files in your vault."
order: 29
---

Diagrams opens `.drawio` and `.dio` files in an editor with a tool rail, a shape library, a style panel, layers and pages. A diagram is a file in the vault like any note, so it syncs, shows in the file explorer with its own icon and appears in vault search and the graph. The editor draws with the open-source draw.io engine and reads `.drawio` files, so a diagram made elsewhere opens here and a diagram saved here opens in other editors that read that format. For Mermaid blocks written inside a note, see [[editing/code-and-diagrams|Code and diagrams]].

## Files the editor opens

The editor opens these file types and saves each back in the same form.

| Extension | What it is |
| --- | --- |
| `.drawio`, `.dio` | A diagram file. |
| `.drawio.xml` | A diagram file with an XML extension. |
| `.drawio.svg`, `.drawio.png` | An image that keeps the diagram inside it, so other apps show a picture and the editor opens the diagram. |

Opening a file never writes to it. A change marks the tab as unsaved and saves half a second later. While you drag or pan, the save waits until the pointer is up and the view has been still for about 0.8 seconds, and never longer than 10 seconds after the first unsaved change. When the file changes on disk while you have no edits, the editor reloads it. When you do have edits, your version stays open and is saved, and the outside version is kept beside it as a conflict copy named like `Roast flow (conflict 2026-12-03 1405).drawio`, with a notice that names it. A file the editor cannot read opens read-only with Reload and Open as text, and nothing is saved until it opens.

## Create a diagram

1. Press <kbd>Cmd+K</kbd> then <kbd>N</kbd> (Windows and Linux: <kbd>Ctrl+K</kbd> then <kbd>N</kbd>) in the default keymap, or run Create new diagram from the command palette.
2. Tessera creates `Untitled diagram.drawio` in the folder where new notes go and opens it.
3. Add a shape from the tool rail or the shape library.

A new empty diagram shows three cards: add a shape, grow it with the hover arrows and browse the library. They disappear with the first shape. To start from a layout, use a template.

## Parts of the editor

| Part | What it does |
| --- | --- |
| Tool rail | Floats at the left edge with Select, Hand, Shapes, Rectangle, Ellipse, Text, Note, Container, Table and Format painter. Each tooltip shows the key bound to the tool. |
| Shape library | Opens with Shapes in the rail or <kbd>Cmd+Shift+K</kbd>. Search shapes, keep Favorites and Recent, browse the built-in shape palettes and the shapes already used in this diagram, and create or open your own library files. A scratchpad holds selections you add to it. |
| Style panel | Shows the options for the selected shapes or connectors: colors, fonts, line styles, arrowheads, arrangement and links. Run Diagram: focus the style panel to move into it. |
| Pages | The page strip along the bottom lists the pages of the file. Add a page with the plus button. Double-click a tab or use its context menu to rename, duplicate, move or delete a page. The last page cannot be deleted. |
| Layers | Opens with <kbd>Cmd+Shift+L</kbd>. Add, rename, hide, lock and reorder layers and move the selection to another layer. |
| Find | <kbd>Cmd+F</kbd> opens Find in diagram. It matches shape labels, supports regular expressions and has a Replace field. Replace all changes the current page in one undo step. |
| Minimap | Toggles with <kbd>Cmd+Shift+M</kbd>. |
| Menus | The more menu holds File, Edit, View, Insert, Arrange and Extras, plus Table when a table is selected. Every menu entry is also a command in the command palette that starts with "Diagram:". |

New shapes and connectors take a style preset that follows the active skin. The style panel offers the presets Tile, Outline, Solid, Mono and Sketch. A preset applies to new shapes only, so a file opened from elsewhere keeps its own styles. The editor follows the light or dark theme without changing the file.

### Arrange and layouts

Arrange layout offers ten layouts with a preview before you apply one: Tree down, Tree right, Organic, Circle, Flow down, Flow right and four ELK layouts (layered, tree, radial and force). Route around shapes, Tidy connectors and Tidy up are in the same menu. These commands load their code the first time you use them.

## Templates

A template starts a diagram or adds to one.

- Run Create diagram from template to make a new file from a template.
- Run Diagram: insert template to add a template to the open diagram.

The chooser has a search box and a category list. Tessera's own templates are a flowchart with decisions, a software architecture, a swimlane process, a Kanban board, an entity relationship model and a roadmap timeline. The chooser also lists the stock templates that ship with the engine, grouped by category, with a credit to JGraph (CC BY 4.0) at the bottom. Templates load from the app itself with no network request.

## Embed a diagram in a note

Embed a diagram with the same syntax as any file.

```markdown
![[Roastery workflow.drawio]]
![[Roastery workflow.drawio#Packing]]
```

The first line shows the first page. The second shows the page named after the `#`. An embed is a read-only image that follows the light or dark theme, and clicking it opens the diagram. A page name that does not exist shows a message that names the page and the file. An embed draws only while it is on screen, and a note exported to HTML includes the diagram as an image. See [[editing/embeds|Embed notes]].

## Link shapes to notes

A shape can link to a note, a web address, a page of the diagram or an action that shows or hides tagged shapes or a layer.

1. Select a shape and open its link with <kbd>Alt+Shift+L</kbd>, Edit link in the shape's context menu or the style panel.
2. Choose Note or file, Web or mail, Page or Action.
3. For a note, type its name or path and choose Save.

Select a linked shape to see its link under it, and click that link to follow it. Links open only right after you act in the editor. A link written as `tessera:` or `obsidian:` goes through the app's URI handler and asks you to confirm.

### Backlinks and the graph

A note that a diagram links to lists that diagram in its Backlinks pane, with one row for each linking shape. The row shows the page name and the shape's label, or "(unlabeled shape)". Clicking a row opens the diagram on that page and centers, selects and flashes the shape. A shape that is hidden or gone still opens the diagram. The editor then says why, for example "On the hidden layer" or "The linked shape is no longer in this diagram". Revealing a shape never changes the file.

In the graph, each diagram appears as a diamond with one edge per linked file. Settings in the graph pane include a Diagrams toggle that is on by default. See [[navigating/backlinks|Backlinks and outgoing links]] and [[navigating/graph-view|Graph view]].

When Update links when files move is on, renaming or moving a linked note rewrites the link in each diagram that cites it. Tessera reads the links of saved diagrams, so an unsaved edit appears after the save. A diagram that is too large or cannot be read adds no links.

Vault search matches page names, shape labels and tooltips of diagrams. It never matches the file's XML. Exported SVG and PNG files, links typed into label text and links from a note to a single shape are not indexed.

## Export, print and save as PDF

Run Export from the more menu or the command palette. Choose a format, set the options and choose Download or Save to vault.

| Format | Notes |
| --- | --- |
| SVG | Sharp at any size. |
| PNG | An image for slides and chats. Scale 1x to 4x. |
| JPEG | A compact image with a solid background. Has a Quality slider. |
| WebP | A compact image with optional transparency. Has a Quality slider. |
| HTML | An offline web page with clickable links. Covers all pages or the selection. |
| PDF | One image per page with clickable web and mail links on linked shapes. Text and shapes inside the PDF are not vector, and links inside label text are not clickable. |
| Diagram | A copy of the diagram file. |

Include chooses the current page, the selection or all pages, depending on the format. Dark version exports the canvas colors adapted for a dark background. Transparent background applies to SVG, PNG and WebP. Keep editable stores the diagram inside an SVG or PNG file, so the exported image has the extension `.drawio.svg` or `.drawio.png` and opens in the editor again. Export again repeats the last export with the last settings.

Print or save as PDF in the File menu has its own dialog with Pages, Fit, Paper (A4 or US Letter, or the size from page setup), Orientation, Background and Theme. In the desktop app the dialog offers Save to vault, Print and Save as PDF, and links stay clickable in those PDFs. In the web build, Print opens the browser's print dialog and links are not clickable.

## Compare two versions

A diagram diff shows two read-only canvases side by side with a list of changes. It matches pages and shapes by id and reports additions, removals, relabeled shapes, restyles, reconnections, regrouping and layout changes.

- Run Diagram: compare with file to compare the open diagram with another diagram in the vault.
- In Source control or the commit history, open a `.drawio` or `.dio` file to see its diagram diff. Git: Open changes of current file opens the same view. In a diff that covers several files, choose Open diagram diff beside a diagram. A `.drawio.svg`, `.drawio.png` or `.drawio.xml` file shows the text diff, and so does any file when the Diagrams feature is off.

Both canvases pan and zoom together. Removed shapes are outlined on the old side, added shapes on the new side and changed shapes on both. Select a row in the list to reveal its shape on both sides. <kbd>F7</kbd> and <kbd>Shift+F7</kbd> step to the next and previous change. Show moves draws a dashed arrow from a moved shape's old position to its new one. Hide layout changes hides moves, resizes, reroutes and restacking and counts what it hides.

In a diff of several files, each diagram shows a summary line with its shape counts. It reads "Diagram: layout only" when only layout changed. A file that cannot be read shape by shape shows the reason and a button for the text diff. For other file types, see [[git-and-sync/diffs|Review diffs]].

## Mermaid in both directions

Mermaid text becomes a drawing, and a drawing becomes Mermaid text.

### Insert from Mermaid

Run Insert from Mermaid in the command palette, paste Mermaid source and choose Insert. Tessera draws the diagram into the open page.

### Copy as Mermaid

Run Diagram: copy as mermaid. It writes the selection, or the current page when nothing is selected, as a Mermaid flowchart. The dialog shows the text beside a report of what changed on the way. Choose Copy as code block for a fenced `mermaid` block that pastes straight into a note, or Copy source for the plain text.

- Shapes map to eight Mermaid forms: rectangle, rounded, circle, stadium, rhombus, hexagon, cylinder and parallelogram.
- Connectors keep their arrowheads and, where Mermaid has an operator for it, a dashed or thick line.
- Containers become subgraphs.
- The report lists what was simplified and what was left out, such as hidden layers or connectors with a missing end. Click a row to select that shape.
- Positions, sizes, colors and fonts are not exported. The diagram file is never changed.

### Mermaid text panel

Diagram: toggle Mermaid text panel (View, Mermaid text) shows the current page as Mermaid flowchart text. Edit the text, then choose Apply or press <kbd>Cmd+Enter</kbd>. Nothing changes in the drawing until you apply. Applying relabels shapes and connectors and adds new shapes and connectors in one undo step, and the panel says what it will do (for example "Will add 1 shape and relabel 2"). A line that would remove a shape or connector, reconnect a connector, change a shape's form, move a shape to another subgraph, change the flowchart direction or add a subgraph is refused with a message that names the line, so make those changes on the canvas. If the drawing changes while you have unapplied text, the panel keeps your text and offers Reload text, which discards it. With no unapplied text, the panel refreshes by itself.

## Import other formats

Run Import Visio, Gliffy or Lucidchart file and choose a `.vsdx`, `.vssx`, `.vsd`, `.gliffy` or `.json` file (Lucidchart exports `.json`). The converter loads the first time you import and runs without a network connection.

## Keys while a diagram has focus

Tessera's keymap sees each key first. The editor passes on only the keys that the keymap claims, so the arrow keys, Delete and Backspace inside a label, and copy and paste stay with the editor. Tessera's own keys for the sidebar, search, backlinks and the file explorer keep working inside a diagram. A few of the engine's shortcuts moved to a nearby key for that reason. Single-letter keys work only while the canvas has focus and not while you edit a label.

| Action | Key |
| --- | --- |
| Select tool, Hand tool | <kbd>V</kbd>, <kbd>H</kbd> |
| Insert rectangle, ellipse, text, note | <kbd>R</kbd>, <kbd>O</kbd>, <kbd>T</kbd>, <kbd>N</kbd> |
| Undo, redo | <kbd>Cmd+Z</kbd>, <kbd>Cmd+Shift+Z</kbd> |
| Duplicate | <kbd>Cmd+D</kbd> |
| Group, ungroup | <kbd>Cmd+G</kbd>, <kbd>Cmd+Shift+U</kbd> |
| Find | <kbd>Cmd+F</kbd> |
| Zoom in, zoom out | <kbd>=</kbd>, <kbd>-</kbd> |
| Zoom to fit, zoom to selection, reset zoom | <kbd>Shift+1</kbd>, <kbd>Shift+2</kbd>, <kbd>Shift+0</kbd> |
| Bring forward, send backward | <kbd>Cmd+]</kbd>, <kbd>Cmd+[</kbd> |
| Lock or unlock | <kbd>Cmd+L</kbd> |
| Shape library, layers, minimap | <kbd>Cmd+Shift+K</kbd>, <kbd>Cmd+Shift+L</kbd>, <kbd>Cmd+Shift+M</kbd> |
| Edit link | <kbd>Alt+Shift+L</kbd> |
| Save now | <kbd>Cmd+S</kbd> |
| Print | <kbd>Cmd+Opt+P</kbd> |

The keyboard shortcut editor lists every diagram command under Diagrams, including the ones without a default key, and lets you rebind them. See [[reference/keyboard-shortcuts|Keyboard shortcuts]].

Keys and links that come from inside the editor act only right after you did something in it. Commands that sync, close many tabs or leave the vault never run from a key typed in the editor.

## Limits

- The engine runs in a sandboxed frame with no network access. The frame cannot reach the app's storage, open windows or load anything from the web, and it cleans labels of scripts and remote content.
- The web build's service worker does not store the engine, so a diagram opens offline only while the browser's own HTTP cache still holds the engine files. The desktop app carries the engine and has no such limit.
- The editor checks a file before it opens: up to 32 MB of text, 32 MB after decompression and 50,000 cells. A larger file shows Open anyway and Open as text.
- Real-time collaboration, cloud storage, plugins and free-hand drawing are not part of the editor.
- PlantUML import is not included.
- A page with unsafe or invalid SVG is refused for printing and export.
- The desktop app runs one print job at a time and abandons a job that takes more than 30 seconds.

## Related

- [[editing/code-and-diagrams|Code and diagrams]]
- [[editing/embeds|Embed notes]]
- [[git-and-sync/diffs|Review diffs]]
- [[navigating/backlinks|Backlinks and outgoing links]]
- [[reference/keyboard-shortcuts|Keyboard shortcuts]]
