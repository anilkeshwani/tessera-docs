import test from "node:test"
import assert from "node:assert/strict"
import { Root, Element, Text } from "hast"
import { searchableText } from "./searchText"

const text = (value: string): Text => ({ type: "text", value })
const element = (tagName: string, ...children: (Element | Text)[]): Element => ({
  type: "element",
  tagName,
  properties: {},
  children,
})

test("search text separates headings and table cells", () => {
  const tree: Root = {
    type: "root",
    children: [
      element("h2", text("Recipes")),
      element(
        "table",
        element("tr", element("td", text("Northlight")), element("td", text("Ready"))),
      ),
      element("p", text("Supplier records")),
    ],
  }
  assert.equal(
    searchableText(tree).replace(/\s+/g, " ").trim(),
    "Recipes Northlight Ready Supplier records",
  )
})

test("search text preserves inline keys and paths", () => {
  const tree = element(
    "p",
    element("kbd", text("Cmd")),
    text("+"),
    element("kbd", text("P")),
    text(" opens "),
    element("code", text("Recipes/House blend.md")),
  )
  assert.equal(searchableText(tree).trim(), "Cmd+P opens Recipes/House blend.md")
})
