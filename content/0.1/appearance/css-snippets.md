---
title: "CSS snippets"
description: "Create and enable local CSS rules for the workspace or selected notes."
order: 3
---

CSS snippets add rules after the theme. Enabled snippets are plain `.css` files in the vault.

1. Run CSS snippets: new snippet.
2. Name it `northlight-reading`.
3. Open `.tessera/snippets/northlight-reading.css` in a text editor.
4. Add the CSS below.
5. Return focus to Tessera or run CSS snippets: reload snippets.

```css
.northlight-reading {
  --line-width: 46rem;
}
```

The creation command enables the snippet. Settings, CSS snippets lets you toggle installed snippets.

## Apply a class to a note

Add the class through the note's properties:

```yaml
---
cssclasses:
  - northlight-reading
---
```

Tessera adds those classes to the note's view container. The example changes the width of Northlight reading notes that use the class.

## Load local styles

Vault snippets live under `.tessera/snippets/`. Tessera can also read `.obsidian/snippets/` without changing it. Enabled snippets apply alphabetically, with Tessera snippets first.

The stylesheet sanitizer removes imports and remote resource references. Data URLs can carry small embedded assets. If rules disappear, check whether they contain a resource-loading function. The app shows a notice when it removes such references.

## Related

- [[0.1/appearance/custom-themes|Custom themes]]
- [[0.1/appearance/themes|Themes]]
- [[0.1/reference/privacy-and-network|Privacy and network]]
