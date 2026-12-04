---
title: "Markdown basics"
description: "Write headings, emphasis, quotes and comments in a Markdown note."
order: 2
---

Markdown uses punctuation to mark structure and formatting. Tessera renders the same note in Live Preview and Reading view.

1. Create `Reading/Roasting handbook.md`.
2. Add a heading and a short paragraph with the syntax below.
3. Switch to Reading view to inspect the result.

| Element | Example source |
| --- | --- |
| Heading | `# Roasting handbook`, with up to six `#` characters |
| Bold | `**Record the batch**` |
| Italic | `*Light roast*` |
| Strikethrough | `~~Old recipe~~` |
| Highlight | `==Check the grind==` |
| Inline code | Use backticks around `batch_id` |
| Quote | `> Rest the beans before tasting.` |
| Horizontal rule | `---` on a separate line |
| Hidden comment | `%%Review this sentence%%` |

## Control line breaks

Single line breaks render as line breaks by default. Turn on Strict line breaks under Settings, Editor to follow Markdown paragraph wrapping. A blank line separates paragraphs.

## Use editing commands

Select text and run Toggle bold, Toggle italic or another formatting command. In the Tessera keymap, <kbd>Cmd+B</kbd> applies bold when the editor has focus. Type `/` at a line start or after whitespace to search available commands from the editor.

HTML passes through a sanitizer. Scripts, styles and forms are removed from rendered notes.

## Related

- [[0.1/editing/editor-modes|Editor modes]]
- [[0.1/editing/tasks-and-lists|Tasks and lists]]
- [[0.1/editing/tables|Tables]]
