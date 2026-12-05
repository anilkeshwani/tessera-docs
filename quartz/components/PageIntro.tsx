import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { FullSlug, resolveRelative } from "../util/path"
import { documentedVersion } from "../release"

const PageIntro: QuartzComponent = ({ fileData, allFiles }) => {
  const slug = fileData.slug!
  const section = slug.split("/")[0]
  const sectionPage = allFiles.find((page) => page.slug === `${section}/index`)
  const isIndex = slug === `${section}/index`
  return (
    <>
      {slug !== "index" && (
        <nav class="page-breadcrumb" aria-label="Breadcrumb">
          <a class="internal" href={resolveRelative(slug, "index" as FullSlug)}>
            Home
          </a>
          <span aria-hidden="true">/</span>
          {sectionPage && !isIndex && (
            <>
              <a class="internal" href={resolveRelative(slug, sectionPage.slug!)}>
                {sectionPage.frontmatter?.title}
              </a>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span aria-current="page">{fileData.frontmatter?.title}</span>
        </nav>
      )}
      <h1 class="article-title">{fileData.frontmatter?.title}</h1>
      <p class="page-description">{fileData.frontmatter?.description}</p>
      {slug === "getting-started/index" && (
        <p class="documented-version">Documented version: {documentedVersion}</p>
      )}
    </>
  )
}
export default (() => PageIntro) satisfies QuartzComponentConstructor
