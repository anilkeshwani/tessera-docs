import { QuartzComponent, QuartzComponentConstructor } from "../types"

const NotFound: QuartzComponent = () => (
  <article class="popover-hint">
    <h1 class="article-title">Page not found</h1>
    <p>The requested page is unavailable. Use the navigation to find a topic.</p>
    <p>
      <a class="internal" href="./getting-started/">
        Browse the documentation
      </a>{" "}
      ·{" "}
      <a class="internal" href="./">
        Return to Tessera
      </a>
    </p>
  </article>
)
export default (() => NotFound) satisfies QuartzComponentConstructor
