---
title: "Tasks and lists"
description: "Write bullet lists, numbered steps and checkboxes in notes."
order: 3
---

Lists organize steps and tasks inside a note. Task checkboxes store their state in the Markdown text.

1. Open `Meetings/Roastery review.md`.
2. Enter the example below.
3. Toggle a task checkbox in Live Preview or Reading view.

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

Run Toggle bullet list, Toggle numbered list or Toggle checklist to change a line's list form. Toggle checkbox status changes the task on the current line.

## Read custom states

The renderer accepts a single status character inside task brackets. A space is unchecked; another character renders checked. Use ordinary `[ ]` and `[x]` for a clear open or completed task. Search supports `task:`, `task-todo:` and `task-done:`.

## Related

- [[0.1/editing/markdown|Markdown]]
- [[0.1/navigating/search|Search]]
