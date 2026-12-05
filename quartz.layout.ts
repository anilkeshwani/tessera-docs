import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import TesseraHero from "./quartz/components/TesseraHero"
import PageNavigation from "./quartz/components/PageNavigation"
import PageIntro from "./quartz/components/PageIntro"
import TopBar from "./quartz/components/TopBar"
import RelatedPages from "./quartz/components/RelatedPages"
import { compareNavigation } from "./quartz/util/navigation"

const left = () => [
  Component.Explorer({
    title: "Documentation",
    folderClickBehavior: "link",
    folderDefaultState: "collapsed",
    useSavedState: false,
    order: ["filter", "map", "sort"],
    filterFn: (node) => !["tags", "tags/index", "index", "404"].includes(node.slug),
    mapFn: (node) => {
      if (node.isFolder && node.data?.title) node.displayName = node.data.title
    },
    sortFn: compareNavigation,
  }),
]
const mobileToc = () => Component.MobileOnly(Component.TableOfContents())
const right = () => [
  Component.ConditionalRender({
    component: Component.TableOfContents(),
    condition: (page) => page.fileData.slug !== "index",
  }),
  Component.ConditionalRender({
    component: RelatedPages(),
    condition: (page) => page.fileData.slug !== "index",
  }),
]
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [TopBar()],
  afterBody: [PageNavigation()],
  footer: Component.Footer({
    links: {
      Source: "https://github.com/anilkeshwani/tessera",
      License: "https://github.com/anilkeshwani/tessera/blob/main/LICENSE",
    },
  }),
}
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [TesseraHero(), PageIntro(), mobileToc()],
  left: left(),
  right: right(),
}
export const defaultListPageLayout: PageLayout = {
  beforeBody: [PageIntro(), mobileToc()],
  left: left(),
  right: right(),
}
