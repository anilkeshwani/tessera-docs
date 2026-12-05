import { FileTrieNode } from "./fileTrie"

export function compareNavigation(a: FileTrieNode, b: FileTrieNode): number {
  const topLevel = [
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
  const aTopLevel = a.slug === a.slugSegment || a.slug === `${a.slugSegment}/index`
  const bTopLevel = b.slug === b.slugSegment || b.slug === `${b.slugSegment}/index`
  const aIndex = aTopLevel ? topLevel.indexOf(a.slugSegment) : -1
  const bIndex = bTopLevel ? topLevel.indexOf(b.slugSegment) : -1
  const aRank = aIndex < 0 ? topLevel.length : aIndex
  const bRank = bIndex < 0 ? topLevel.length : bIndex
  const aOrder = Number.isInteger(a.data?.order) ? a.data!.order! : Number.MAX_SAFE_INTEGER
  const bOrder = Number.isInteger(b.data?.order) ? b.data!.order! : Number.MAX_SAFE_INTEGER
  return (
    aRank - bRank ||
    aOrder - bOrder ||
    a.displayName.localeCompare(b.displayName, "en", { numeric: true })
  )
}
