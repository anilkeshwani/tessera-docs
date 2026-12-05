---
title: "Callouts"
description: "Highlight a note, warning or quoted passage inside a Markdown callout."
order: 7
---

A callout adds a type and title to a blockquote. Its contents remain Markdown text.

![A note with a callout, an embedded roast curve image and a code block.](../media/live-preview-embeds-and-callouts.png)

1. Open `Recipes/House blend.md`.
2. Enter the callout below, or select text and run Insert callout.
3. In Reading view, click the title to expand the folded callout.

```markdown
> [!tip]- Tasting preparation
> Use the same water for each cup.
```

The minus after the type starts a callout collapsed. A plus starts it expanded. Leave the sign out for a callout without a fold control.

## Choose a type

| Type | Accepted aliases |
| --- | --- |
| `note` | Unknown types also use note styling |
| `abstract` | `summary`, `tldr` |
| `info`, `todo`, `important` | None |
| `tip` | `hint` |
| `success` | `check`, `done` |
| `question` | `help`, `faq` |
| `warning` | `caution`, `attention` |
| `failure` | `fail`, `missing` |
| `danger` | `error` |
| `bug`, `example` | None |
| `quote` | `cite` |

Type names ignore case. A title after the closing bracket replaces the default title. Add another quote marker to nest a callout.

## Related

- [[editing/markdown|Markdown]]
- [[editing/code-and-diagrams|Code and diagrams]]
