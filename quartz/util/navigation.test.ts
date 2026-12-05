import test from "node:test"
import assert from "node:assert/strict"
import { FileTrieNode } from "./fileTrie"
import { compareNavigation } from "./navigation"
import { FilePath, FullSlug } from "./path"

function tree(entries: [string, string, number?][]) {
  const trie = new FileTrieNode([])
  for (const [slug, title, order] of entries) {
    trie.add({
      slug: slug as FullSlug,
      filePath: `${slug}.md` as FilePath,
      title,
      order,
      links: [],
      tags: [],
      content: "",
    })
  }
  return trie
}

test("navigation uses section indexes and page orders", () => {
  const trie = tree([
    ["databases/index", "Databases", 4],
    ["editing/index", "Editing", 2],
    ["editing/alpha", "Alpha", 2],
    ["editing/zebra", "Zebra", 1],
    ["getting-started/index", "Getting started", 1],
  ])
  trie.sort(compareNavigation)
  assert.deepEqual(
    trie
      .entries()
      .filter(([, node]) => node.data)
      .map(([slug]) => slug),
    ["getting-started/index", "editing/index", "editing/zebra", "editing/alpha", "databases/index"],
  )
})

test("navigation falls back to titles and retains the top-level order", () => {
  const trie = tree([
    ["changelog", "Changelog"],
    ["download", "Download"],
    ["reference/index", "Reference"],
    ["how-its-built/index", "How it's built"],
    ["getting-started/index", "Getting started"],
    ["tour/index", "Tour"],
    ["tour/zebra", "Zebra"],
    ["tour/alpha", "Alpha"],
  ])
  trie.sort(compareNavigation)
  assert.deepEqual(
    trie.children.map((node) => node.slugSegment),
    ["getting-started", "reference", "tour", "download", "changelog", "how-its-built"],
  )
  assert.deepEqual(
    trie.findNode(["tour"])!.children.map((node) => node.displayName),
    ["Alpha", "Zebra"],
  )
})

test("browser comparator runs without its module scope", () => {
  const compare = new Function(`return (${compareNavigation.toString()})`)()
  const trie = tree([
    ["tour/second", "Alpha", 2],
    ["tour/first", "Zebra", 1],
  ])
  trie.sort(compare)
  assert.equal(trie.findNode(["tour"])!.children[0].slugSegment, "first")
})

test("top-level names inside a manual follow their page order", () => {
  const trie = tree([
    ["editing/tour", "Tour", 2],
    ["editing/setup", "Setup", 1],
  ])
  trie.sort(compareNavigation)
  assert.equal(trie.findNode(["editing"])!.children[0].slugSegment, "setup")
})
