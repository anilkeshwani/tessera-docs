import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { FullSlug, resolveRelative } from "../util/path"
import { versions } from "../versions"

const ManualVersion: QuartzComponent = ({ fileData, allFiles }) => {
  const slug = fileData.slug!
  const current = versions.find((version) =>
    slug.startsWith(`${version.folder}/`),
  )
  if (!current) return null
  const suffix = slug.slice(current.folder.length + 1)
  const slugs = new Set(allFiles.map((file) => file.slug))
  const latest = versions.filter((version) => version.released).at(-1)!
  const target = (folder: string) => {
    const matching = `${folder}/${suffix}` as FullSlug
    return resolveRelative(
      slug,
      slugs.has(matching) ? matching : (`${folder}/index` as FullSlug),
    )
  }
  return (
    <div class="manual-version">
      <nav aria-label="Manual version">
        <span>Manual</span>
        {versions.map((version) => (
          <a
            class="internal"
            href={target(version.folder)}
            aria-current={
              version.folder === current.folder ? "page" : undefined
            }
          >
            {version.label}
          </a>
        ))}
      </nav>
      {!current.released && (
        <p class="version-banner">
          This page describes an unreleased version. The latest release is{" "}
          <a class="internal" href={target(latest.folder)}>
            {latest.label}
          </a>
          .
        </p>
      )}
    </div>
  )
}

export default (() => ManualVersion) satisfies QuartzComponentConstructor
