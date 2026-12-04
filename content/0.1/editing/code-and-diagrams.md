---
title: "Code and diagrams"
description: "Write highlighted code blocks and Mermaid diagrams in notes."
order: 5
---

Fenced code blocks preserve spacing and can highlight a named language. Mermaid blocks render diagrams.

1. Open `Reading/Roast calculations.md`.
2. Add a fenced block with a language after its opening fence.
3. Switch to Reading view to check the rendering.

````markdown
```javascript
const cups = 4;
const gramsPerCup = 12;
const total = cups * gramsPerCup;
```

```mermaid
flowchart LR
  Weigh --> Grind --> Taste
```
````

## Highlight code

The renderer loads a language parser on demand. An unknown language remains readable code. Very large code blocks skip syntax highlighting. Use Copy code in the block header to copy the source.

## Handle diagram errors

Mermaid loads when needed and reports invalid diagram syntax in the note. PlantUML, Graphviz, D2 and other unsupported diagram languages remain code with a Diagram type not supported label. Tessera does not execute a fenced code block as a program.

## Related

- [[0.1/editing/math|Math]]
- [[0.1/editing/markdown|Markdown]]
