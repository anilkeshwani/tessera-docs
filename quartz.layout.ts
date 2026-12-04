import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import ManualVersion from "./quartz/components/ManualVersion"
import TesseraHero from "./quartz/components/TesseraHero"

const explorer = () =>
  Component.Explorer({
    title: "Explore Tessera",
    folderClickBehavior: "link",
    folderDefaultState: "collapsed",
    order: ["filter", "map", "sort"],
    filterFn: (node) => !["tags", "index", "404"].includes(node.slugSegment),
    mapFn: (node) => {
      if (node.isFolder && node.data?.title) node.displayName = node.data.title
    },
    sortFn: (a, b) => {
      const order = [
        "tour",
        "0.1",
        "next",
        "download",
        "changelog",
        "how-its-built",
      ]
      let aRank = order.indexOf(a.slugSegment)
      let bRank = order.indexOf(b.slugSegment)
      if (aRank < 0) aRank = order.length
      if (bRank < 0) bRank = order.length
      return (
        aRank - bRank ||
        a.displayName.localeCompare(b.displayName, undefined, { numeric: true })
      )
    },
  })

const left = () => [
  Component.PageTitle(),
  Component.MobileOnly(Component.Spacer()),
  Component.Flex({
    components: [
      { Component: Component.Search(), grow: true },
      { Component: Component.Darkmode() },
      { Component: Component.ReaderMode() },
    ],
  }),
  explorer(),
]

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      Source: "https://github.com/anilkeshwani/tessera",
      License: "https://github.com/anilkeshwani/tessera/blob/main/LICENSE",
    },
  }),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    ManualVersion(),
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    TesseraHero(),
    Component.ArticleTitle(),
    Component.TagList(),
  ],
  left: left(),
  right: [
    Component.Graph({
      localGraph: { showTags: false, focusOnHover: true },
      globalGraph: { showTags: false },
    }),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    ManualVersion(),
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
  ],
  left: left(),
  right: [],
}
