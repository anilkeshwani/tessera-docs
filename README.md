# Tessera documentation

Source for the Tessera documentation site at [keshwani.io/projects/tessera](https://keshwani.io/projects/tessera/), built with [Docusaurus](https://docusaurus.io). The app itself lives in the `tessera` repository, which includes this one as a submodule.

## Local preview

```bash
npm install
npm start        # dev server for the unreleased docs
npm run build    # production build into build/
npm run serve    # serve build/, including search
```

## Versions

`docs/` holds the documentation for the unreleased version. `versioned_docs/version-<x.y.z>/` holds a frozen copy for each release. Cut a copy when a release ships:

```bash
npx docusaurus docs:version 0.2.0
```

Then set `lastVersion` and the labels in `docusaurus.config.ts`.

## Deployment

The site is a Cloudflare Worker named `tessera-docs` that serves the static files in `build/` (see `wrangler.jsonc`). The `labs-router` worker serves it at `keshwani.io/projects/tessera/` and strips that prefix before the request reaches this worker, so `baseUrl` is `/projects/tessera/` while the built files sit at the root of `build/`.

```bash
npm run build
npx wrangler deploy
```
