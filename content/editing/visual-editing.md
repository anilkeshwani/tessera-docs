---
title: "Visual editing"
description: "Write with Markdown syntax hidden, using a selection toolbar and popovers for links, code and other blocks."
order: 2
---

Visual is an editing mode that hides Markdown syntax while you write. The file on disk stays plain Markdown and switching between Visual and the other modes never changes it. Formatting commands edit the Markdown text at the selection, so the note saves like any other.

## Switch to Visual

1. Open `Recipes/House blend.md`.
2. Click the mode button in the note header or the status bar and choose Visual. You can also run Editor: use visual editing.
3. To open notes in Visual by default, set Settings, Editor, Default editing mode to Visual.

## Format text

Select text to show the formatting toolbar above it. The toolbar has these buttons, from left to right.

| Button | Effect |
| --- | --- |
| Bold, Italic, Strikethrough, Highlight, Code | Wraps the selection in the matching Markdown marks; a button shows as pressed while its mark applies |
| Link | Opens the link popover |
| Block type | Opens a menu with Paragraph and Heading 1 to Heading 6 |
| Bullet list, Numbered list, Task list | Turns the lines into the list type |
| Quote | Turns the lines into a blockquote |
| Callout | Inserts a callout |

Press <kbd>Alt+F10</kbd> to move focus into the toolbar. <kbd>Left</kbd> and <kbd>Right</kbd> move between buttons and <kbd>Escape</kbd> returns to the text.

Keyboard shortcuts work as in the other editing modes. <kbd>Cmd+B</kbd> and <kbd>Cmd+I</kbd> at an empty cursor arm a pending mark: the next text you type is bold or italic. <kbd>Cmd+Option+0</kbd> sets a paragraph and <kbd>Cmd+Option+1</kbd> to <kbd>Cmd+Option+6</kbd> set a heading level.

## Type Markdown shortcuts

Markdown shortcuts still work. When the parser recognizes a complete construct, such as `**bold**` or a `# ` heading prefix, Visual mode hides its syntax. An unfinished construct stays visible text while you type it.

- <kbd>Enter</kbd> continues a list and ends it on an empty item.
- <kbd>Tab</kbd> and <kbd>Shift+Tab</kbd> indent and outdent a list item together with its children.
- <kbd>Backspace</kbd> at the start of a heading, quote or list item removes the block prefix.
- <kbd>Right</kbd> at the end of marked text steps past the closing mark so you can continue unformatted.
- Typing `[] ` at the start of a line creates a task item, `- [ ] `.
- Typing `---` on the first line creates a properties block.

## Edit links

Click a link to open its popover while the cursor stays in the note. The popover has Text and Target fields, with note suggestions in Target. Its buttons are Open, Remove, Cancel and Apply.

1. Place the cursor in a link or select text and press <kbd>Cmd+K</kbd>. <kbd>Cmd+Option+K</kbd> opens the same popover.
2. Edit the Text or start typing a note name in Target. Type `#` after a note name to see its headings.
3. Press <kbd>Cmd+Enter</kbd> or choose Apply.

<kbd>Cmd+click</kbd> follows a link. <kbd>Escape</kbd> closes the popover. Editing the text of a wikilink such as `[[Harbor coffee]]` saves an alias, `[[Harbor coffee|Supplier]]`, so the target stays the same.

## Edit code, math and other blocks

Code blocks and display math show an Edit code or Edit math button. The button opens a popover with the content between the fence lines. Apply writes only the changed text and Cancel leaves the note alone. A code block keeps its language tag and its fence characters.

Blocks without a visual control open as Markdown source in a popover titled Edit as Markdown. This covers:

- Callouts, including their type, title and body.
- Raw HTML blocks and indented code blocks.
- Reference-link definitions and comment blocks.
- Images and display math that span several lines.
- List items and quotes that contain tables, code, math, HTML or callouts.

Mermaid and other rendered code blocks use Edit code. Right-click a block and choose Edit as Markdown to open its source. Run Show Markdown for this line to open only the current line as source. Double-click inline math to edit its containing block.

If a block changes while its popover is open, Apply refuses to overwrite it and shows a notice.

## Tables, properties and embeds

Tables use the same editable table as Live preview. See [[editing/tables|Tables]]. The properties block at the top is the properties editor ([[editing/properties|Properties]]). An embedded note opens for in-place editing in Visual mode as well ([[editing/embeds|Embeds]]).

## Copy and paste

Copy and cut put three formats on the clipboard: rich text, plain text of what you see and `text/markdown` with the matching Markdown source.

## Related

- [[editing/editor-modes|Editor modes]]
- [[editing/markdown|Markdown basics]]
- [[editing/links|Links]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/VISUAL_EDITING.md)
