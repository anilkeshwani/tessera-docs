---
title: "Math"
description: "Render inline and display math with KaTeX."
order: 6
---

Tessera renders TeX math with KaTeX. Inline math sits inside a sentence, while display math occupies its own block.

1. Create `Recipes/Brew ratio.md`.
2. Enter the example below.
3. Open Reading view to inspect the equation.

```markdown
The ratio is $r = w / c$.

$$
r = \frac{240}{16} = 15
$$
```

## Edit a formula

In Live Preview, move the cursor into the formula to edit its source. Run Toggle inline math to wrap a selection in dollar signs.

## Read an error

Invalid TeX produces a Math error chip. Hover over the chip to inspect the message and original source. KaTeX loads on demand from the app; rendering does not require a remote math service.

## Related

- [[0.1/editing/code-and-diagrams|Code and diagrams]]
- [[0.1/editing/tables|Tables]]
