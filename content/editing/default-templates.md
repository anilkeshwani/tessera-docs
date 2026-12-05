---
title: "Default templates"
description: "Fill new notes automatically from a template chosen by folder, by a vault default or by a database view."
order: 16
---

A default template gives a new note its starting text and properties. You assign templates to folders, set a vault default and let a database view choose its own. Notes you create then start from the matching template, with no extra step.

## Set up folder rules

1. Create the notes `Templates/Tasting.md` and `Templates/Supplier.md`. A template must be a Markdown note inside the template folder.
2. Open Settings, Templates and set Template folder location to `Templates`.
3. Under Default templates, choose Add folder rule.
4. For Rule 1, choose Folder and subfolders `Recipes` and Template `Tasting`.
5. Add a second rule for `Suppliers` with the template `Supplier`.
6. Type `Suppliers/Harbor coffee.md` in Try a new-note path to see which rule matches.

New notes created in `Recipes` or a folder below it start from `Tasting`. The folder picker also accepts a folder that does not exist yet.

Each rule has an Enabled switch and move up and move down buttons. A disabled rule or a rule with no template, is skipped. Set a Vault default for notes that match no rule. Choose Clear vault default to remove it.

## How Tessera picks a template

Tessera checks these in order and uses the first match.

1. A creator that supplies its own content, even empty content, skips automatic templates. Extractions from the note composer and imports keep their content.
2. A periodic note uses the template of its period or starts empty. A unique note with its own template uses that one.
3. A database view with a template uses it.
4. The most specific enabled folder rule wins. When two enabled rules name the same folder, the one higher in the list wins.
5. The vault default applies when no rule matches.
6. With no match, the note starts empty.

Create new note, the new-note buttons, the folder menu in the file explorer, the quick switcher and a followed link to a missing note all use these rules. Moving or renaming an existing note never applies a template.

## Choose a template for a database view

In a database view, open Properties and find New notes, then choose Template. The template applies to notes created from that view, including table rows and board cards. Choose Use default rules to return to folder rules. See [[databases/databases|Databases]].

## Write the template

A default template uses the same variables as Insert template.

| Variable | Result |
| --- | --- |
| `{{title}}` | The file name of the new note without its extension |
| `{{date}}` and `{{date:FORMAT}}` | The date, in the Date format setting or in the given format |
| `{{time}}` and `{{time:FORMAT}}` | The time, in the Time format setting or in the given format |
| `{{cursor}}` | Places the cursor here when the note first opens |

A template can contain `{{cursor}}` more than once. The first one sets the cursor and Tessera removes all of them.

Properties in the template merge with properties the creator supplies, such as the filter values of a database view. The creator's values win on a conflict and nested properties merge by key. Quote variables in frontmatter, as in `date: "{{date}}"`.

```markdown
---
tags: [tasting]
status: Planned
---
# {{title}}

Date: {{date}}

## Notes

{{cursor}}
```

## When a template cannot be used

If the selected template is missing or unreadable, Tessera shows one notice that names the rule and the note starts empty. A missing template does not fall through to another rule. Database filter properties are still written. If the note's own frontmatter is invalid and cannot take properties, Tessera reports the error and does not create the note.

Turning off the Templates feature under Settings, Feature toggles turns off automatic templates.

## Rename folders and templates

Renaming or moving a folder, a template or the template folder updates the rules that refer to it. A change that the file system reports only as a deletion followed by a creation cannot be recognized as a rename and the rule then points at a missing path.

## Related

- [[editing/templates|Templates]]
- [[editing/periodic-notes|Periodic notes]]
- [[databases/databases|Databases]]

[Feature source](https://github.com/anilkeshwani/tessera/blob/main/docs/DEFAULT_TEMPLATES.md)
