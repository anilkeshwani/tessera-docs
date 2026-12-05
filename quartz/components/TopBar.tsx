import { QuartzComponent, QuartzComponentConstructor } from "./types"
import PageTitle from "./PageTitle"
import Search from "./Search"
import Darkmode from "./Darkmode"
import { FullSlug, resolveRelative } from "../util/path"
// @ts-ignore
import script from "./scripts/navigation.inline"

export default (() => {
  const Brand = PageTitle()
  const Find = Search()
  const Theme = Darkmode()
  const TopBar: QuartzComponent = (props) => (
    <div class="top-bar">
      <button
        class="menu-button"
        type="button"
        aria-label="Open navigation"
        aria-expanded="false"
        aria-controls="site-navigation"
      >
        Menu
      </button>
      <Brand {...props} />
      <nav class="primary-nav" aria-label="Primary navigation">
        {[
          ["getting-started/index", "Docs"],
          ["tour/index", "Tour"],
          ["download", "Download"],
          ["changelog", "Changelog"],
        ].map(([slug, label]) => (
          <a
            class="internal"
            href={
              label === "Download"
                ? "https://keshwani.io/projects/tessera/#download"
                : resolveRelative(props.fileData.slug!, slug as FullSlug)
            }
            aria-current={
              props.fileData.slug === slug ||
              (label === "Tour" && props.fileData.slug!.startsWith("tour/")) ||
              (label === "Docs" &&
                [
                  "getting-started",
                  "editing",
                  "navigating",
                  "databases",
                  "git-and-sync",
                  "appearance",
                  "reference",
                ].includes(props.fileData.slug!.split("/")[0]))
                ? "page"
                : undefined
            }
          >
            {label}
          </a>
        ))}
      </nav>
      <div class="top-tools">
        <Find {...props} />
        <Theme {...props} />
        <a class="github-link" href="https://github.com/anilkeshwani/tessera">
          GitHub
        </a>
      </div>
    </div>
  )
  TopBar.css = [Brand.css, Find.css, Theme.css].filter(Boolean).join("\n")
  TopBar.beforeDOMLoaded = Theme.beforeDOMLoaded
  TopBar.afterDOMLoaded = [Find.afterDOMLoaded, Theme.afterDOMLoaded, script]
    .filter(Boolean)
    .join("\n")
  return TopBar
}) satisfies QuartzComponentConstructor
