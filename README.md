# Tessera documentation

Source for the Tessera documentation site at [keshwani.io/projects/tessera](https://keshwani.io/projects/tessera/), built with [Quartz 4](https://quartz.jzhao.xyz). The pages are a folder of linked Markdown notes under `content/`, which Tessera itself can open as a vault. The app lives in the [tessera](https://github.com/anilkeshwani/tessera) repository, which includes this one as a submodule at `website/`.

## Local preview

```bash
npm ci
npx quartz build --serve   # http://localhost:8080, rebuilds on change
```

## Versions

Each release has its own manual in a folder named for the version: `content/0.1/` for 0.1.0. `content/next/` holds the manual for the unreleased version. When a release ships, copy `content/next/` to a folder for that version.

## Deployment

The site is a Cloudflare Worker named `tessera-docs` that serves the static files in `public/` (see `wrangler.jsonc`). The `labs-router` worker serves it at `keshwani.io/projects/tessera/` and strips that prefix before the request reaches this worker.

```bash
npx quartz build
npx wrangler deploy
```

The `quartz/` folder is the Quartz engine, under the MIT license in `QUARTZ_LICENSE.txt`.
