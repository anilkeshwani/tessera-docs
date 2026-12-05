---
title: "Templates"
description: "Insert reusable note text with title, date and time variables."
order: 15
---

Templates insert text from notes in a chosen folder. Their properties merge into the destination note.

1. Create `Templates/Tasting.md` in Northlight.
2. Add the text below in Source mode.
3. Set Template folder location in Settings, Templates to `Templates`.
4. Open a tasting note in an editing mode and run Templates: Insert template.
5. Choose Tasting.

```markdown
---
tags: [tasting]
---
# {{title}}

Date: {{date}}
Time: {{time}}

## Aroma

## Flavor
```

## Expand variables

| Variable | Result |
| --- | --- |
| `{{title}}` | Destination note's file title |
| `{{date}}` | Date using Date format, default `YYYY-MM-DD` |
| `{{time}}` | Insertion time using Time format, default `HH:mm` |
| `{{date:YYYY-MM}}` | Date using the specified format |
| `{{time:HH:mm:ss}}` | Time using the specified format |

Templates: Insert current date and Templates: Insert current time insert those values without a template.

## Merge properties

Template properties add missing keys and combine lists without repeating equal values. An existing nonempty scalar keeps its value. Quote variables in YAML, such as `date: "{{date}}"` and edit the template in Source mode. A template whose frontmatter is not valid YAML is inserted as plain text and properties are not merged into a note whose own YAML is invalid.

## Apply a template to new notes

Insert template adds a template to a note you choose. To fill every new note in a folder from a template, set a folder rule or a vault default. See [[editing/default-templates|Default templates]].

## Related

- [[editing/default-templates|Default templates]]
- [[editing/daily-notes|Daily notes]]
- [[editing/properties|Properties]]
- [[editing/note-composer|Note composer]]
