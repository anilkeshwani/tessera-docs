import { QuartzComponent, QuartzComponentConstructor } from "./types"
import Backlinks from "./Backlinks"
import Graph from "./Graph"

export default (() => {
  const Links = Backlinks()
  const Map = Graph({
    localGraph: { showTags: false, focusOnHover: true },
    globalGraph: { showTags: false },
  })
  const RelatedPages: QuartzComponent = (props) => (
    <>
      <details class="related-links">
        <summary>Linked from</summary>
        <Links {...props} />
      </details>
      <details class="related-graph">
        <summary>Page graph</summary>
        <Map {...props} />
      </details>
    </>
  )
  RelatedPages.css = [Links.css, Map.css].join("\n")
  RelatedPages.afterDOMLoaded = [Links.afterDOMLoaded, Map.afterDOMLoaded].join("\n")
  return RelatedPages
}) satisfies QuartzComponentConstructor
