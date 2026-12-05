---
title: "Footnotes"
description: "Add numbered references and navigate them with the Footnotes pane."
order: 9
---

Footnotes connect a reference in the text to a definition elsewhere in the note. Tessera numbers rendered references.

1. Open `Reading/Roasting handbook.md`.
2. Add a reference and definition with the same label.
3. Run Footnotes view: show footnotes to browse the note's footnotes.

```markdown
Rest the sample before tasting.[^rest]

[^rest]: Compare the aroma again after cooling.
  Record the second observation in the tasting note.
```

## Write a definition

Place `[^label]:` at the start of a definition. Indent continuation lines by at least two spaces. Labels cannot contain spaces. A reference renders as a footnote only when a definition with the same label exists. Run Insert footnote to add the next numbered reference and its definition at the end of the note.

The renderer also accepts an inline footnote such as `A second cup.^[Use the same grind setting.]`. Live preview numbers both kinds in the order the references first appear in the note. Use Reading view to inspect the rendered note.

## Navigate references

Select a footnote in the Footnotes pane to jump to its reference. The pane follows the active note, so select the intended tab before using it.

## Related

- [[editing/markdown|Markdown]]
- [[navigating/outline|Outline]]
