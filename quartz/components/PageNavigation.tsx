import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { FileTrieNode } from "../util/fileTrie"
import { compareNavigation } from "../util/navigation"
import { resolveRelative } from "../util/path"

const PageNavigation: QuartzComponent = ({ fileData, allFiles }) => {
  const slug = fileData.slug!
  const folder = slug.split("/")[0]
  const sections = [
    "getting-started",
    "editing",
    "navigating",
    "databases",
    "git-and-sync",
    "appearance",
    "reference",
    "tour",
    "download",
    "changelog",
    "how-its-built",
  ]
  if (!sections.includes(folder)) return null

  const trie = new FileTrieNode([])
  for (const file of allFiles) {
    if (!file.slug || !sections.includes(file.slug.split("/")[0])) continue
    trie.add({
      slug: file.slug!,
      filePath: file.relativePath!,
      title: file.frontmatter?.title ?? "",
      order: file.frontmatter?.order as number | undefined,
      links: [],
      tags: [],
      content: "",
    })
  }
  trie.sort(compareNavigation)
  const pages = trie.entries().flatMap(([, node]) => (node.data ? [node.data] : []))
  const index = pages.findIndex((page) => page.slug === slug)
  if (index < 0 || pages.length < 2) return null
  return (
    <nav class="page-navigation" aria-label="Page navigation">
      {[pages[index - 1], pages[index + 1]].map((page, direction) =>
        page ? (
          <a
            class="internal"
            rel={direction === 0 ? "prev" : "next"}
            href={resolveRelative(slug, page.slug)}
          >
            <span>{direction === 0 ? "Previous" : "Next"}</span>
            {page.title}
          </a>
        ) : (
          <span />
        ),
      )}
    </nav>
  )
}

export default (() => PageNavigation) satisfies QuartzComponentConstructor
