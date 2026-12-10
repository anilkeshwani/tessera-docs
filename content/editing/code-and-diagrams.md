---
title: "Code and diagrams"
description: "Write code blocks with syntax highlighting and automatic language detection and draw Mermaid diagrams."
order: 6
---

Fenced code blocks keep their spacing and color their syntax. Mermaid blocks render diagrams. Inline code stays plain.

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

Highlighting never changes the text of the note. Backtick and tilde fences both work and highlighting applies inside lists, blockquotes and callouts. Indented code blocks get no highlighting and no language detection. Use Copy code in the block header to copy the source.

## Choose a language with a tag

A language tag after the opening fence gives the most reliable result. Tags are case-insensitive and attributes after the tag do not change the language: `python title="roast.py"`, `python {1,3-5}`, `{python}`, `{.python}`, `python:roast.py` and `python,linenos` all select Python.

| Language | Tags |
| --- | --- |
| Python | `python`, `python3`, `py`, `py3`, `ipython`, `pycon`, `jupyter` |
| Shell | `sh`, `shell`, `zsh`, `bash`, `shellscript`, `console`, `terminal`, `git` |
| JavaScript | `js`, `mjs`, `cjs`, `javascript`, `node` |
| JSX | `jsx` |
| TypeScript | `ts`, `typescript` |
| TSX | `tsx` |
| JSON | `json` |
| JSON with comments | `jsonc`, `json5` |
| YAML | `yaml`, `yml` |
| TOML | `toml` |
| C | `c` |
| C++ | `c++`, `cpp`, `cc`, `h`, `hpp` |
| Ruby | `ruby`, `rb` |
| Rust | `rust`, `rs` |
| Go | `go`, `golang` |
| Java | `java` |
| SQL | `sql` |
| HTML | `html` |
| XML | `xml` |
| CSS | `css` |
| Markdown | `md`, `markdown` |
| Protocol buffers | `proto`, `protobuf` |
| BibTeX | `bibtex`, `bib` |
| Makefile | `makefile`, `make` |
| Dockerfile | `dockerfile`, `docker` |
| INI | `ini`, `conf`, `cfg` |
| LaTeX | `tex`, `latex` |
| Diff | `diff`, `patch` |
| Lisp | `lisp`, `emacs`, `elisp` |

The `git` tag selects the shell grammar for command examples. Use `diff` or `patch` for patch output. Other tags that match a language in CodeMirror's language catalog work too. Tags without a grammar stay plain.

The tags `text`, `txt`, `plain`, `plaintext`, `none`, `default`, `block`, `output` and `log` always stay plain, even when the contents look like code.

## Detect the language of untagged blocks

Tessera guesses the language of a block with no tag. Settings, Editor, Detect language of untagged code blocks controls this and it is on by default. With the setting off, untagged blocks stay plain and blocks with a tag keep their colors.

An empty tag, `unknown`, `auto` or `autodetect` allows detection. The detector recognizes Python, JavaScript, TypeScript, JSON, YAML, TOML, shell, C, C++, Rust, Go, Java, SQL, HTML, XML, CSS, diff, Markdown, Makefile and INI. It also recognizes Dockerfile instructions and shell transcripts with `$ ` prompts.

The detector needs distinctive syntax. The best candidate must score at least six points and lead the next candidate by at least two. Ambiguous text stays plain, including prose, tables drawn with characters, directory trees, logs and pseudocode. A very short fragment can need an explicit tag.

A detected language appears in the block header in italic muted text with the tooltip Detected language. An explicit tag appears upright. Detection never writes a tag into the file.

Blocks longer than 100,000 characters skip detection and Reading view and HTML export skip syntax coloring above that size too.

## Draw diagrams

Mermaid loads when a note first needs it and reports invalid diagram syntax inside the note. PlantUML, Graphviz, D2 and other unsupported diagram languages remain code with a Diagram type not supported label. Tessera does not run a fenced code block as a program. To draw a diagram by hand, with shapes, connectors and pages in a `.drawio` file, see [[editing/diagrams|Diagrams]].

## Change the colors

Themes set syntax colors through `--syntax-*` custom properties and the block background through `--code-bg`. HTML export includes the active syntax colors, so an exported note keeps them. See [[appearance/themes|Themes]].

## Related

- [[editing/math|Math]]
- [[editing/markdown|Markdown basics]]
- [[editing/visual-editing|Visual editing]]
- [[editing/diagrams|Diagrams]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/CODE_HIGHLIGHTING.md)
