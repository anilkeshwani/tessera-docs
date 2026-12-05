# Media recording scripts

These scripts launch a packaged Tessera app on a throwaway copy of the Northlight vault, drive it with Playwright and write the screenshots and tour videos into the docs repository. The app, not a dev build, is recorded, so the media matches the release.

## What you need

- A packaged `Tessera.app` (macOS) for the version you document.
- Node 20 or later and a `node_modules/playwright` folder (any checkout of the Tessera source that ran `npm install` has one).
- `git` and the macOS tool `sips` (used to shrink PNGs).
- Permission to launch Electron. Inside a command sandbox, run the scripts outside it.

## Run

Set the app binary and Playwright location, then run a script:

```sh
export TESSERA_APP_BINARY=/path/to/Tessera.app/Contents/MacOS/Tessera
export PLAYWRIGHT_DIR=/path/to/tessera/node_modules/playwright
export MEDIA_WORK=/tmp/tessera-media        # scratch folder for vault copies and profiles

node demo-vault/scripts/record_screenshots.mjs   # content/0.1/media/*.png
node demo-vault/scripts/record_landing_shots.mjs # landing/assets/shots/*.png (Mosaic and Editorial skins; set LANDING_OUT to change the folder)
node demo-vault/scripts/record_tour.mjs          # content/tour/media/*.webm (does not work yet, see below)
```

To re-record for a newer release, change `TESSERA_APP_BINARY` and set `DOCS_ROOT` or edit `SHOT_DIR` in `lib.mjs` to point at the new media folder (for example `content/0.2/media`). `ONLY=quick-switcher,graph-global` limits the screenshot run to named shots, `SCHEMES=light` skips the dark pass, and `ONLY=databases` limits the tour run to one stop.

## How it works

- `lib.mjs` copies `northlight/` into `MEDIA_WORK`, runs `build_history.sh` to give it a Git history, and launches the app with `TESSERA_TEST_VAULT=<vault>` (no dialogs) and a fresh `--user-data-dir`. Git runs with `GIT_CONFIG_GLOBAL=/dev/null` and a fixed "Northlight Demo" identity, so no personal config is read or written.
- Screenshots are 1440x900 CSS pixels at device scale factor 2 (2880x1800 files), taken with `page.screenshot()` only. The script hides the text caret, moves the pointer away, waits for the metadata index and for animations, and shrinks any PNG above 600 KB with `sips`. Dark variants set the color scheme through `theme:use-system` and `emulateMedia`.
- Tour videos use Playwright's `recordVideo` at 1280x800. A small overlay draws a pointer and click ripple because the recording contains page pixels only. Each stop types with a per-key delay and pauses on results.
- Both scripts run against a fresh vault copy for every stop or scheme, so runs do not affect each other or the committed vault.

## Known limits

- `record_tour.mjs` produces no video. With `recordVideo` set, `electron.launch` returns, the window shows after about 15 s, but the Playwright page stays at an empty URL and every `page.evaluate`, `screenshot` or `waitForLoadState` call times out. Tested on 0.1.0 and on `release-next-13` (Electron on macOS, Playwright from the main checkout). Launching without `recordVideo` works, so the script cannot be verified.

- The app indexes the vault in the background. `lib.mjs` waits until an attachment resolves by name before it records; without that wait, embedded images show as missing.
- The Sync feature needs a remote and credentials, so the history-and-sync tour stop covers Git commits and history only.
