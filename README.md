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

The site describes the latest public release. The changelog records public releases. Pages under `how-its-built/` link to the source files behind their claims. Tour examples use Northlight, a fictional coffee roastery; no examples come from a personal vault.

Internal links use wikilinks. Keep every generated internal URL relative: the deployment proxy strips the site's URL prefix before serving files. Do not add a root-absolute link or encode the deployment prefix in page content or components.

The theme takes its violet hue and neutral colors from the release's `src/styles/tokens.css`. `quartz/styles/custom.scss` sets the system font stacks, tile motif, focus rings and reduced-motion styles. The app logo comes from the release's `build/icon.svg` and `build/icon.png`. Quartz search, graph, backlinks and popover previews remain enabled.

## Update the documentation

The site documents the latest release. The changelog records differences between versions. `quartz/release.ts` sets the documented version; the footer and Getting started page read that value.

Manual sections live directly under `content/`. Keep their front matter `order` values in reading order. `quartz/util/navigation.ts` sets the section order for Explorer and previous/next links. Each section index lists its pages with descriptions.

When a release ships, update the documented version, verify feature changes against that release's source and update the changelog and download links. Build the site and run both checks below.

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
uv run --script scripts/check-site-navigation.py
```

The link checker rejects missing manual pages and retired version paths. Scan Markdown prose with the writing guard before publishing:

```sh
uv run --script ~/.agents/skills/deslop/scripts/deslop_guard.py README.md
```

Run `node scripts/check-site-browser.mjs` against the local preview to capture the desktop, tablet and phone layouts in both themes. The check covers navigation order, search, scrolling tables and drawer focus. Set `DOCS_BASE_URL` for a preview served under a prefix. Set `PLAYWRIGHT_MODULE` to a Playwright module path if the package is outside this checkout; `PLAYWRIGHT_BROWSERS_PATH` selects its browser cache. `DOCS_SCREENSHOT_DIR` sets the screenshot folder, which defaults to the system temporary directory.

Inspect `https://` hosts in `public/` after a build. The Quartz footer credit is an external link, which does not fetch a resource. Library license comments and XML namespace identifiers also contain URLs without causing requests. The HTML checker rejects external script, stylesheet, image and preconnect resources.

## Deployment

The Cloudflare Worker `tessera-docs` serves `public/` using `wrangler.jsonc`. The `labs-router` proxy exposes it at [the Tessera site](https://keshwani.io/projects/tessera/) and strips the prefix before forwarding requests.

```sh
npx quartz build
npx wrangler deploy
```

Quartz's engine is vendored under `quartz/` with its MIT license in `QUARTZ_LICENSE.txt`. The footer credits [Quartz](https://quartz.jzhao.xyz/).
