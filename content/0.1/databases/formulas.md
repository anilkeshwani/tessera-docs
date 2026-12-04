---
title: "Formulas"
description: "Calculate database columns with note properties, file metadata and functions."
order: 5
---

Formulas calculate values for each row without storing the result in note frontmatter. Define a formula, then display it with the `formula.` prefix.

1. Give Northlight's supplier notes numeric `bags` and `price` properties.
2. Add a formula named `total` with the expression `bags * price`.
3. Show `formula.total` in the view.
4. Edit a source property to recalculate the result.

```yaml
formulas:
  total: 'bags * price'
  review: 'if(bags > 4, "Check stock", "Keep")'
views:
  - type: table
    name: Stock
    order: [file.name, bags, price, formula.total, formula.review]
```

## Read values

| Expression | Value |
| --- | --- |
| `bags`, `note.bags` | Note property |
| `note.contact.role` | Nested property |
| `note.steps.0.title` | Property path syntax in column IDs; use `note.steps[0].title` inside an expression |
| `file.name`, `file.path`, `file.folder`, `file.ext` | File identity |
| `file.size`, `file.ctime`, `file.mtime` | File size and timestamps |
| `file.tags`, `file.links`, `file.embeds`, `file.backlinks`, `file.properties` | File metadata |
| `formula.total` | Another formula |
| `this` | Context file, such as the containing note for an embedded database |

Use arithmetic `+`, `-`, `*`, `/` and `%`, comparisons `==`, `!=`, `<`, `>`, `<=` and `>=`, and Boolean operators `!`, `&&` and `||`. Parentheses control evaluation. Strings use quotes, lists use brackets and list indexes start at zero.

## Use functions

| Family | Functions or methods |
| --- | --- |
| Globals | `if`, `now`, `today`, `date`, `duration`, `number`, `min`, `max`, `random`, `link`, `file`, `image`, `icon`, `html`, `escapeHTML`, `list` |
| Any value | `isTruthy`, `isType`, `toString` |
| String | `contains`, `containsAll`, `containsAny`, `startsWith`, `endsWith`, `isEmpty`, `lower`, `upper`, `title`, `trim`, `repeat`, `reverse`, `slice`, `split`, `replace` |
| Number | `abs`, `ceil`, `floor`, `round`, `toFixed`, `isEmpty` |
| List | `contains`, `containsAll`, `containsAny`, `filter`, `map`, `reduce`, `flat`, `join`, `reverse`, `slice`, `sort`, `unique`, `isEmpty`, `sum`, `mean`, `min`, `max` |
| Date | `date`, `format`, `time`, `relative`, `isEmpty` |
| Link | `asFile`, `linksTo` |
| File | `asLink`, `hasLink`, `hasProperty`, `hasTag`, `inFolder`, `isEmpty` |
| Object | `isEmpty`, `keys`, `values` |
| Regular expression | `matches` |

Call methods with parentheses, such as `status.lower()` or `file.inFolder("Suppliers")`. String and list values have a `length` field. `map` and `filter` expose `value` and `index`; `reduce` also exposes `acc`. For example, `[2, 4].reduce(acc + value, 0)` returns `6`.

Dates expose `year`, `month`, `day`, `hour`, `minute`, `second` and `millisecond`. Durations expose `milliseconds`, `seconds`, `minutes`, `hours`, `days` and `weeks`. `now() - "1 week"` supports date arithmetic.

## Handle errors and summaries

Circular formula references produce errors and null results. Rendered HTML is sanitized. Keep formulas small enough to inspect when results look wrong.

Table footers offer calculations such as Count all, Sum, Average, Median, Min, Max, Range, Earliest, Latest, Checked, Unchecked and Percent checked. Custom summaries evaluate an expression with `values` bound to the column's values. For example, `values.mean()` calculates a numeric mean.

## Related

- [[0.1/databases/filters-sorts-and-groups|Filters sorts and groups]]
- [[0.1/databases/editing-cells|Editing cells]]
- [[0.1/databases/database-format|Database format]]
