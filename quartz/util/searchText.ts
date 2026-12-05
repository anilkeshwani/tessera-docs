import { Root, RootContent } from "hast"

const boundaries = new Set([
  "p",
  "div",
  "section",
  "article",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "li",
  "ul",
  "ol",
  "blockquote",
  "pre",
  "table",
  "tr",
  "th",
  "td",
  "br",
  "hr",
])

export function searchableText(node: Root | RootContent): string {
  if (node.type === "text") return node.value
  const text = "children" in node ? node.children.map(searchableText).join("") : ""
  return node.type === "element" && boundaries.has(node.tagName) ? `${text} ` : text
}
