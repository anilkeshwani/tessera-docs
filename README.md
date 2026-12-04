# Tessera documentation

This repository builds the Tessera documentation site with Quartz 4. Pages under `content/` are plain Markdown with wikilinks, so the folder also opens as a vault in Tessera or Obsidian. The app's source is in the [Tessera repository](https://github.com/anilkeshwani/tessera).

## Local preview

Install dependencies and serve the site from this directory.

```sh
npm ci
npx quartz build --serve
```

Use a writable npm cache if the default cache is unavailable, for example `npm_config_cache=/private/tmp/tessera-docs-npm-cache`. The site uses system fonts. Math and Mermaid rendering are disabled because these pages do not need them. Open Graph metadata uses the static app logo at `quartz/static/og-image.png`, without a font fetch during builds.

## Content and sources

The landing page, download page and tour describe 0.1.0. The changelog separates released features from main-branch work. Pages under `how-its-built/` link to the source files behind their claims. Tour examples use Northlight, a fictional coffee roastery; no examples come from a personal vault.

Internal links use wikilinks. Keep every generated internal URL relative: the deployment proxy strips the site's URL prefix before serving files. Do not add a root-absolute link or encode the deployment prefix in page content or components.

The theme takes its violet hue and neutral colors from the release's `src/styles/tokens.css`. `quartz/styles/custom.scss` sets the system font stacks, tile motif, focus rings and reduced-motion styles. The app logo comes from the release's `build/icon.svg` and `build/icon.png`. Quartz search, graph, backlinks and popover previews remain enabled.

## Release a manual

The version list lives in `quartz/versions.ts`. Its order runs from oldest release to the unreleased version. The last entry marked `released: true` supplies the latest-release link. `ManualVersion` checks the build's file list for a matching path before falling back to the other manual's index.

1. Copy `content/next/` to `content/0.2/` when 0.2.0 ships. Keep page paths consistent across versions.
2. Add `{ folder: "0.2", label: "0.2.0", released: true },` before the `next` entry in `quartz/versions.ts`. This one row registers the release.
3. Update the `next` label for the following development version. Set each manual index title to its Explorer display name, such as `Manual 0.2.0` and `Manual 0.3.0 (unreleased)`.
4. Add `0.2` to the Explorer ordering in `quartz.layout.ts` after `0.1`. Add one row to the All releases table in `content/download.md` using confirmed dates, file sizes and asset URLs.
5. Move the unreleased changelog entries into a dated release section, then check the differences table and landing-page claims.
6. Build and run the checks below.

Manual pages under `next/` receive the unreleased banner from the same version list. The two manual folders belong to a separate documentation task; the site task changes only their index titles for navigation.

## Tour videos

The tour has no video embeds until media files exist. Planned filenames are listed below. When adding one, embed it with `![[tour/media/first-vault.webm]]`, using the matching stop's filename. Add `content/tour/media/index.md` when creating that folder.

- `content/tour/media/first-vault.webm`
- `content/tour/media/writing-and-linking.webm`
- `content/tour/media/finding-things.webm`
- `content/tour/media/the-graph.webm`
- `content/tour/media/databases.webm`
- `content/tour/media/history-and-sync.webm`
- `content/tour/media/making-it-yours.webm`

## Validation

Build the site and scan generated HTML for missing link targets, missing anchors, root-absolute paths and external resource requests.

```sh
npx quartz build
uv run --script scripts/check-site-links.py
```

The link checker includes links into manuals. If another process has not finished a manual section, retain the intended wikilink and report the missing path. Scan Markdown prose with the writing guard before publishing:

```sh
uv run --script ~/.agents/skills/deslop/scripts/deslop_guard.py README.md
```

Inspect `https://` hosts in `public/` after a build. The Quartz footer credit is an external link, which does not fetch a resource. Library license comments and XML namespace identifiers also contain URLs without causing requests. The HTML checker rejects external script, stylesheet, image and preconnect resources.

## Deployment

The Cloudflare Worker `tessera-docs` serves `public/` using `wrangler.jsonc`. The `labs-router` proxy exposes it at [the Tessera site](https://keshwani.io/projects/tessera/) and strips the prefix before forwarding requests.

```sh
npx quartz build
npx wrangler deploy
```

Quartz's engine is vendored under `quartz/` with its MIT license in `QUARTZ_LICENSE.txt`. The footer credits [Quartz](https://quartz.jzhao.xyz/).
