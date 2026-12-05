---
title: "Slides"
description: "Present a Markdown note as slides separated by horizontal rules."
order: 17
---

Slides presents a Markdown note as a sequence of screens. A `---` line after a blank line separates slides. Frontmatter and fenced-code contents are excluded from splitting, and empty slides are dropped.

1. Create `Meetings/Tasting presentation.md`.
2. Enter the example below.
3. Run Slides: Start presentation.
4. Press <kbd>Right</kbd> or <kbd>Space</kbd> to advance.

```markdown
# Northlight tasting

Compare the House blend samples.

---

## Preparation

- Use the same cups.
- Record the grind setting.

---

## Discussion

Record the next recipe change.
```

## Navigate a presentation

| Keys | Action |
| --- | --- |
| <kbd>Right</kbd>, <kbd>Down</kbd>, <kbd>PageDown</kbd>, <kbd>Space</kbd>, <kbd>Enter</kbd>, <kbd>N</kbd>, <kbd>L</kbd>, <kbd>J</kbd> | Next slide |
| <kbd>Left</kbd>, <kbd>Up</kbd>, <kbd>PageUp</kbd>, <kbd>Backspace</kbd>, <kbd>P</kbd>, <kbd>H</kbd>, <kbd>K</kbd> | Previous slide |
| <kbd>Home</kbd>, <kbd>End</kbd> | First or last slide |
| <kbd>Escape</kbd> | End presentation |

The presentation also has Previous slide, Next slide and Exit presentation buttons. Clicking the right two thirds of the screen advances and clicking the left third goes back; a horizontal swipe also changes slides. On desktop the presentation goes full screen, and leaving full screen ends it. Standard Markdown renders inside each slide. Keep the source note as your editable presentation file.

## Related

- [[editing/markdown|Markdown]]
- [[getting-started/import-and-export|Import and export]]
