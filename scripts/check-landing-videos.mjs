import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import serve from "serve-handler";

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
const screenshots =
  process.env.LANDING_SCREENSHOT_DIR || "/private/tmp/tessera-landing-review";
await mkdir(screenshots, { recursive: true });
const server = createServer((request, response) =>
  serve(request, response, {
    public: path.resolve("dist"),
    cleanUrls: true,
  }),
);
await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true });
const errors = [];
const results = [];

async function watch(page, index) {
  const video = page.locator(".motion-preview video").nth(index);
  await video.scrollIntoViewIfNeeded();
  await page.waitForFunction((i) => {
    const v = document.querySelectorAll(".motion-preview video")[i];
    return !v.paused && v.currentTime > 0 && v.videoWidth === 1280;
  }, index);
  return video;
}
function monitor(page) {
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (!request.url().startsWith(origin))
      errors.push(`External request: ${request.url()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(`${response.status()}: ${response.url()}`);
  });
}

try {
  for (const width of [1440, 1024, 390]) {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        colorScheme,
      });
      monitor(page);
      const requestedMedia = [];
      page.on("request", (request) => {
        if (/\.(webm|mp4)(?:$|\?)/.test(request.url()))
          requestedMedia.push(request.url());
      });
      await page.goto(`${origin}/index.html`, { waitUntil: "networkidle" });
      assert.equal(await page.locator("video").count(), 7);
      assert(
        requestedMedia.every((url) => url.includes("northlight-preview")),
        "Only hero media loads initially",
      );
      await page.waitForFunction(() => !document.querySelector("video").paused);
      await page.screenshot({
        path: `${screenshots}/${width}-${colorScheme}-hero.png`,
      });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "No horizontal overflow",
      );
      for (let i = 0; i < 7; i++) {
        const video = await watch(page, i);
        assert.equal(
          await video.evaluate(
            (v) =>
              v.muted &&
              v.playsInline &&
              v.loop &&
              !!v.getAttribute("aria-label"),
          ),
          true,
        );
        const sources = await video
          .locator("source")
          .evaluateAll((nodes) => nodes.map((node) => node.src));
        assert.equal(sources.length, 2);
        for (const source of sources)
          assert((await page.request.head(source)).ok(), source);
        if (i === 1)
          await page
            .locator(".feature")
            .first()
            .screenshot({
              path: `${screenshots}/${width}-${colorScheme}-editor.png`,
            });
      }
      await page.locator(".tour-gallery").scrollIntoViewIfNeeded();
      await page.waitForFunction(() =>
        [...document.querySelectorAll("video")].every((v) => v.paused),
      );
      await page.locator(".tour-gallery").screenshot({
        path: `${screenshots}/${width}-${colorScheme}-gallery.png`,
      });
      await page.screenshot({
        path: `${screenshots}/${width}-${colorScheme}-full.png`,
        fullPage: true,
      });
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await watch(page, 0);
      const button = page.locator(".video-toggle").first();
      await button.focus();
      await page.keyboard.press("Enter");
      await page.waitForFunction(() => document.querySelector("video").paused);
      await page.locator(".tour-gallery").scrollIntoViewIfNeeded();
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(200);
      assert(
        await page
          .locator("video")
          .first()
          .evaluate((v) => v.paused),
        "Manual pause survives scrolling",
      );
      await button.focus();
      await page.keyboard.press("Space");
      await watch(page, 0);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.waitForFunction(() =>
        [...document.querySelectorAll("video")].every((v) => v.paused),
      );
      results.push(
        `${width} ${colorScheme}: seven previews play, sources resolve, keyboard controls and scroll pause pass`,
      );
      await page.close();
    }
  }

  const reduced = await browser.newPage({
    viewport: { width: 390, height: 900 },
    reducedMotion: "reduce",
  });
  monitor(reduced);
  const reducedRequests = [];
  reduced.on("request", (request) => {
    if (/\.(webm|mp4)(?:$|\?)/.test(request.url()))
      reducedRequests.push(request.url());
  });
  await reduced.goto(`${origin}/index.html`, { waitUntil: "networkidle" });
  for (let i = 0; i < 7; i++) {
    await reduced.locator("video").nth(i).scrollIntoViewIfNeeded();
  }
  assert.equal(
    reducedRequests.length,
    0,
    "Reduced motion does not fetch video bytes",
  );
  assert(
    await reduced
      .locator("video")
      .evaluateAll((videos) => videos.every((v) => v.paused && !v.currentSrc)),
  );
  await reduced.locator(".video-toggle").last().focus();
  await reduced.keyboard.press("Enter");
  await watch(reduced, 6);
  await reduced.close();
  results.push(
    "Reduced motion: no video requests on load or scroll; keyboard play works",
  );

  for (const format of ["webm", "mp4"]) {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    monitor(page);
    await page.goto(`${origin}/index.html`);
    await page.locator("source").evaluateAll((sources, format) => {
      for (const source of sources)
        if (!source.dataset.src.endsWith(`.${format}`)) source.remove();
    }, format);
    for (let i = 0; i < 7; i++) {
      await page.locator(".video-toggle").nth(i).click();
      await watch(page, i);
      assert(
        (
          await page
            .locator("video")
            .nth(i)
            .evaluate((v) => v.currentSrc)
        ).endsWith(`.${format}`),
      );
    }
    await page.close();
    results.push(`${format}: all seven videos decode and play`);
  }

  const fallback = await browser.newPage({
    reducedMotion: "reduce",
    colorScheme: "dark",
  });
  await fallback.route("**/*.{webm,mp4}", (route) => route.abort());
  await fallback.goto(`${origin}/index.html`);
  await fallback.locator(".video-toggle").first().click();
  await fallback.waitForFunction(() => document.querySelector("video").hidden);
  assert(
    await fallback
      .locator('[data-shot="hero"] .shot-image.is-active')
      .evaluate(
        (img) =>
          img.complete && img.naturalWidth > 0 && img.dataset.scheme === "dark",
      ),
  );
  assert(await fallback.locator(".video-toggle").first().isDisabled());
  await fallback.screenshot({
    path: `${screenshots}/video-error-fallback.png`,
  });
  await fallback.close();
  results.push(
    "Unavailable media: dark screenshot fallback and tour link remain visible",
  );
  assert.deepEqual(errors, []);
  console.log(results.join("\n"));
  console.log(`Screenshots: ${screenshots}`);
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
