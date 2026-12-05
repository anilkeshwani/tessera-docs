---
title: "Tasks and lists"
description: "Write bullet lists, numbered steps and checkboxes in notes."
order: 4
---

Lists organize steps and tasks inside a note. Task checkboxes store their state in the Markdown text.

1. Open `Meetings/Roastery review.md`.
2. Enter the example below.
3. Toggle a task checkbox in Live preview or Reading view.

```markdown
## Preparation

- Weigh the sample.
- Set aside a tasting cup.

1. Grind the sample.
2. Record the aroma.

- [ ] Compare the batches
- [x] Clean the grinder
```

## Continue a list

Smart lists continues and renumbers lists when you press <kbd>Enter</kbd>. Settings, Editor controls Smart lists, Indent with tabs and Tab size. Run Indent list or Unindent list to change nesting.

Run Toggle bullet list, Toggle numbered list or Toggle checklist to change a line's list form. Toggle checkbox status turns a plain line into an open task, an open task into a done task and a done task back into an open one.

## Read custom states

The renderer accepts a single status character inside task brackets. A space is unchecked; another character renders checked. Use ordinary `[ ]` and `[x]` for a clear open or completed task. Search supports `task:`, `task-todo:` and `task-done:`.

## Related

- [[editing/markdown|Markdown]]
- [[navigating/search|Search]]
