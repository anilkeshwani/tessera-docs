---
title: Media recording scripts
description: Record Tessera screenshots and tour videos in Mosaic from temporary copies of the Northlight vault.
---

# Media recording scripts

The recorders launch a packaged Tessera build with Mosaic and capture its own window through Playwright. Every scene uses the full fictional Northlight vault, including the first tutorial.

## Requirements

| Tool | Purpose |
| --- | --- |
| Packaged Tessera with Mosaic | App window and local assets |
| Playwright | Launch Electron and drive its window |
| Git | Build Northlight's fictional history |
| `/opt/homebrew/bin/ffmpeg` | Encode VP9 WebM, H.264 MP4 and JPEG posters |
| `/opt/homebrew/bin/ffprobe` | Verify both video encodings |
| Site dependencies | Compress PNGs and create contact sheets with `sharp` |

`TESSERA_APP_BINARY` selects the app. Its default is the `release-docs-media/mac-arm64/Tessera.app/Contents/MacOS/Tessera` build inside the sibling Tessera checkout. `PLAYWRIGHT_DIR` defaults to that checkout's `node_modules/playwright`. `FFMPEG_BINARY` and `FFPROBE_BINARY` override the encoder and probe paths.

## Record media

Use a temporary work directory and remove it after the recording commands finish. The commands below preserve the full Northlight vault and rebuild its 22 commits for each capture session.

```sh
export MEDIA_WORK="$(mktemp -d /private/tmp/northlight-media.XXXXXX)"
trap 'rm -rf "$MEDIA_WORK"' EXIT
node demo-vault/scripts/record_screenshots.mjs
node demo-vault/scripts/record_landing_shots.mjs
node demo-vault/scripts/record_tour.mjs
node demo-vault/scripts/record-feature-tours.mjs
```

| Recorder | Output |
| --- | --- |
| `record_screenshots.mjs` | 32 PNGs in `content/media/` |
| `record_landing_shots.mjs` | 14 PNGs in `landing/assets/shots/` |
| `record_tour.mjs` | Seven WebM files, seven MP4 files and seven JPEG posters in `content/tour/media/` |
| `record-feature-tours.mjs` | Replaces the graph, Git and database videos with their extended tours |

The extended recorder accepts `ONLY=the-graph,history-and-sync,databases` or any subset of those names.

`ONLY=quick-switcher,graph-global` limits manual screenshots by base name. `ONLY=editor,git` limits landing shots. `ONLY=writing-and-linking` limits tour stops. `SCHEMES=light` or `SCHEMES=dark` limits screenshot schemes. `LANDING_OUT` changes the landing destination.

The screenshot scripts use a 1440x900 app viewport at device scale factor 2. PNG compression preserves all 2880x1800 pixels. A screenshot with different dimensions or a file above its size limit fails the capture. Every selected skin is Mosaic; files ending in `-dark.png` use its dark scheme.

The tour recorder uses a 1280x800 app viewport. CDP screencast frames omit the native pointer, so `tour-actions.mjs` draws a visible pointer inside the captured page and moves it between actions. Timestamp sampling preserves pauses at 30 fps. The graph, Git and database tours run for 40 to 70 seconds. Other stops run for 20 to 35 seconds.

`tour-screencast.mjs` encodes VP9 WebM with `libvpx-vp9`. The tour recorder also produces H.264 MP4 with `yuv420p` and `+faststart`. The extended tours select a poster from a recorded feature scene. Other posters use the middle frame.

## Capture boundaries

`build_history.sh` copies the vault into `MEDIA_WORK` and builds its history with a fictional author and empty email fields. The scripts pass a fresh app profile through `--user-data-dir`. Edits, table changes and commits affect the temporary vault copies.

The first video starts inside Northlight, switches to the vault picker and chooses **Open folder as vault**. `TESSERA_TEST_PICK_FOLDER` supplies the prepared folder without displaying a native chooser. Other scenes start with a Northlight note already open.

The history scene enables Sync before recording and stops at its settings screen. It configures no remote. The appearance scene keeps Mosaic selected while changing its base color scheme, accent and text font. Key recording looks up a sequence without assigning a replacement binding.

The extended recorder checks that table and peek edits reach Markdown and that undo restores the original value. It prepares a divergent `roast-trials` branch, an `autumn-menu` tag and a water recipe edit in the temporary Git vault. Scene timestamps and rehearsal images stay under `MEDIA_WORK/feature-tours/`.

The scripts block HTTP and HTTPS requests from the captured app context. They capture no desktop or external window and close only apps they launch.

## Verify media

Decode eight frames from each WebM and each MP4, then inspect the contact sheets. The verifier checks codec, pixel format, dimensions, frame rate and the duration limits above. It also checks every poster's dimensions.

```sh
node demo-vault/scripts/verify_tour.mjs
node demo-vault/scripts/verify-feature-tour-scenes.mjs
node demo-vault/scripts/audit_screenshots.mjs
```

Video frames and contact sheets go under `.media-audit/tour/`. `TOUR_AUDIT` changes that folder and `TOUR_OUT` selects another video folder. Screenshot contact sheets and file sizes go under `.media-audit/screenshots/`. Inspect every screenshot and all eight decoded frames for each encoding before accepting a run.

Build the site into a temporary workspace folder and check its local links and media:

```sh
npx quartz build -o .quartz-media-check
node demo-vault/scripts/check_public_links.mjs .quartz-media-check
rm -rf .quartz-media-check
```
