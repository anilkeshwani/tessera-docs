---
title: "Tasks and lists"
description: "Write bullet lists, numbered steps and checkboxes in notes."
order: 4
---

Lists organize steps and tasks inside a note. Task checkboxes store their state in the Markdown text. Dates, priorities, repeat rules and reminders on a task are covered in [[editing/tasks|Task dates, repeats and reminders]], and [[navigating/tasks-pane|Tasks pane]] lists every task in the vault.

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

Run Toggle bullet list, Toggle numbered list or Toggle checklist to change a line's list form. Toggle checkbox status (<kbd>Option+Cmd+X</kbd> in the Tessera keymap) turns a plain line into an open task, an open task into a done task and a done task or any other status back into an open one.

## Use custom statuses

Any single character inside the brackets makes a task. Live preview, Visual mode and Reading view draw each as a checkbox: a space is unchecked and every other character is checked. The Tasks feature names these characters: `/` In progress, `x` Done, `-` Cancelled, `>` Deferred, `!` Important and `?` Question. It treats every status except Done and Cancelled as open. Right-click a checkbox to choose a status from a menu. [[editing/tasks|Task dates, repeats and reminders]] describes the statuses in full.

Clicking a checkbox in Live preview or Visual mode turns an unchecked task into a done one and any other status back into an open one. Search supports `task:`, `task-todo:` and `task-done:`. `task-todo:` matches only tasks with an empty checkbox (`[ ]`), and `task-done:` matches every other status, including in progress, deferred and cancelled tasks.

## Related

- [[editing/tasks|Task dates, repeats and reminders]]
- [[navigating/tasks-pane|Tasks pane]]
- [[editing/markdown|Markdown]]
- [[navigating/search|Search]]
