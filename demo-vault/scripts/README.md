# Media recording scripts

The scripts launch a packaged Tessera app through Playwright and capture its own window on a scratch copy of the fictional Northlight vault. The tour recorder uses CDP screencast frames and the VP9 encoder in Playwright's bundled ffmpeg.

## Requirements

- A packaged `Tessera.app` for the release being documented.
- Node and an existing Playwright package.
- Git and permission to launch Electron outside the command sandbox.
- `sips` for the screenshot scripts.
- Playwright's ffmpeg with MJPEG decoding, `image2pipe` input and `libvpx-vp9` WebM output.

## Run screenshots

```sh
export TESSERA_APP_BINARY=/path/to/Tessera.app/Contents/MacOS/Tessera
export PLAYWRIGHT_DIR=/path/to/tessera/node_modules/playwright
export MEDIA_WORK=/tmp/tessera-media

node demo-vault/scripts/record_screenshots.mjs
node demo-vault/scripts/record_landing_shots.mjs
```

`record_screenshots.mjs` writes to `content/0.1/media/`. `record_landing_shots.mjs` writes to `landing/assets/shots/`; set `LANDING_OUT` to change its destination. `ONLY=quick-switcher,graph-global` limits the screenshot run. `SCHEMES=light` selects the light pass.

`lib.mjs` runs `demo-vault/build_history.sh` with a fictional Git identity and disables global and system Git configuration. Each app launch receives a scratch vault through `TESSERA_TEST_VAULT` and a fresh `--user-data-dir`. The screenshot helper waits for the workspace and attachment index, then selects the color scheme.

Screenshots use `page.screenshot()` on the launched app window at 1440x900 CSS pixels. The scripts wait for rendering and use `sips` to shrink large PNGs.

## Record the tour

Run Electron commands outside the command sandbox. The binary stays a parameter so the recordings can be repeated against another release.

```sh
export TESSERA_APP_BINARY=/path/to/released/Tessera.app/Contents/MacOS/Tessera
export PLAYWRIGHT_DIR=/path/to/tessera/node_modules/playwright
export MEDIA_WORK=/tmp/tessera-tour-media
export FFMPEG_BINARY=/path/to/tessera/.cache/ms-playwright/ffmpeg-1013/ffmpeg-mac

node demo-vault/scripts/record_tour.mjs
```

The recorder writes seven WebM files to `content/tour/media/`. `ONLY=writing-and-linking` selects one stop. A failed stop reports its error and the recorder continues with the other selected stops. Any failure makes the final exit status nonzero.

Each stop starts from a scratch copy made by `build_history.sh`. The recorder removes the sample notes from that copy and prepares the smaller Northlight vault described in the walkthroughs. These changes affect the temporary copy. The source vault stays unchanged.

The first stop starts on the settled vault picker. The app's `TESSERA_TEST_PICK_FOLDER` hook directs vault creation to the scratch folder without opening a native folder dialog. Other stops start after their workspace and note have settled. The app uses its default theme and light color scheme at 1280x800. The appearance stop previews Warm paper, returns to Default and changes the accent and text font. Typing uses a per-key delay of 40 to 80 ms; the pointer moves to each click target.

`tour-screencast.mjs` opens a CDP session on the app page and calls `Page.startScreencast` with JPEG quality 80 and `everyNthFrame: 1`. It acknowledges each frame and writes JPEGs with their CDP timestamps under `MEDIA_WORK/video-raw/<stop>/`. A timestamp-based sampler repeats frames at 30 fps through ffmpeg's `image2pipe` input so pauses retain their duration. Encoding uses VP9 at CRF 33 with a 1400 kbit/s target, a keyframe interval of 60 frames and row multithreading.

The recorder closes each app through Playwright before encoding. It also closes the app when a stop fails. It captures no desktop, external window or developer tools. Playwright's `recordVideo` option hangs this packaged app's launch, so the tour recorder leaves it unset.

The recorder rejects videos outside 20 to 45 seconds or at least 12 MB. It checks page errors and verifies that the database edit reaches the recipe file, the embed edit reaches the supplier file and the Git commit succeeds. It saves screenshots at action checkpoints and extracts five frames from each encoded video. Temporary frames and reports stay outside the documentation site.

## Verify videos

```sh
export FFMPEG_BINARY=/path/to/tessera/.cache/ms-playwright/ffmpeg-1013/ffmpeg-mac
node demo-vault/scripts/verify_tour.mjs
```

The verifier uses the site's installed `sharp` package for contact sheets. It checks the encoded duration, file size, codec, dimensions and frame rate. It decodes five frames across each video and creates contact sheets plus `tour-audit.json` under `/private/tmp/tessera-tour-audit`. Set `TOUR_AUDIT` to change that folder or `TOUR_OUT` to inspect another video folder. `ONLY` selects stops. Inspect the contact sheets and the recorder's checkpoint screenshots before accepting a recording.

`check_public_links.mjs` scans generated HTML for internal `href` targets that do not exist. Run it after building the site:

```sh
npx quartz build
node demo-vault/scripts/check_public_links.mjs
```

## Capture boundaries

The first stop shows the **Reveal in Finder** menu item and dismisses the menu because Finder is outside the app window. The native folder chooser is bypassed with the app's test hook. The history stop uses the scratch vault's existing repository and repository-local fictional Git identity with empty email fields. Sync setup stops before entering a repository or credentials. The keyboard recorder inspects a sequence without assigning a replacement binding.

## Bundled ffmpeg

The binary used for these recordings reports version `n7.0.1-playwright-build-1013` with the following capabilities.

| Capability | Reported support |
| --- | --- |
| Encoders | `png`, `libvpx-vp9` |
| Decoders | `mjpeg`, `libvpx-vp9` |
| Input formats | `image2pipe`, `matroska,webm` |
| Output formats | `image2`, `webm` |

The binary has no VP8 encoder or concat demuxer. VP9 in WebM is approved for this tour. The recording scripts install no software.
