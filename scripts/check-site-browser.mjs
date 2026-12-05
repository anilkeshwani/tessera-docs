import assert from "node:assert/strict"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright")
const base = process.env.DOCS_BASE_URL ?? "http://localhost:8080/"
const output = process.env.DOCS_SCREENSHOT_DIR ?? path.join(os.tmpdir(), "tessera-docs-review")
await fs.mkdir(output, { recursive: true })
const findings = []
let screenshotCount = 0
const widths = (process.env.DOCS_REVIEW_WIDTHS ?? "1440,1024,390").split(",").map(Number)
const errors = []
const pages = [
  ["landing", ""],
  ["getting-started", "getting-started/"],
  ["search-page", "navigating/search"],
  ["commands", "reference/commands"],
  ["download", "download"],
  ["changelog", "changelog"],
  ["tour", "tour/first-vault"],
  ["404", "missing-page"],
]
const sections = [
  "Getting started",
  "Editing",
  "Navigating",
  "Databases",
  "Git and sync",
  "Appearance",
  "Reference",
  "Tour",
  "Download",
  "Changelog",
  "How it's built",
]
for (const [width, height] of [
  [1440, 900],
  [1024, 768],
  [390, 844],
]) {
  if (!widths.includes(width)) continue
  for (const theme of ["light", "dark"]) {
    const browser = await chromium.launch({ headless: true, args: ["--disable-gpu"] })
    try {
      const context = await browser.newContext({
        viewport: { width, height },
        colorScheme: theme,
        reducedMotion: "reduce",
      })
      await context.addInitScript((value) => localStorage.setItem("theme", value), theme)
      const page = await context.newPage()
      page.setDefaultTimeout(60000)
      page.setDefaultNavigationTimeout(60000)
      page.on("pageerror", (error) => errors.push({ width, theme, error: error.message }))
      const go = async (route) => {
        const url = new URL(route, base).href
        const response = await page.request.get(url)
        if (page.url() === "about:blank" || route === "missing-page") {
          await page.goto(url, { waitUntil: "domcontentloaded" })
        } else {
          await page.evaluate((target) => window.spaNavigate(new URL(target)), url)
        }
        await page.waitForFunction(() => document.querySelector(".explorer-ul a"))
        await page.waitForTimeout(250)
        return response
      }
      const capture = async (name) => {
        await page.screenshot({
          animations: "disabled",
          path: path.join(output, `${width}-${theme}-${name}.png`),
        })
        screenshotCount++
      }
      for (const [name, route] of pages) {
        console.log(`${width} ${theme}: ${name}`)
        const response = await go(route)
        assert.equal(response.status(), name === "404" ? 404 : 200)
        const index = await page.evaluate(
          async (url) => (await fetch(url)).json(),
          new URL("static/contentIndex.json", base).href,
        )
        assert.equal(
          await page.locator(".explorer-ul a").count(),
          Object.keys(index).length - 1,
          `${name}: every page appears in navigation`,
        )
        const roots = await page
          .locator(".explorer-ul > li")
          .evaluateAll((items) =>
            items
              .filter((item) => !item.classList.contains("overflow-end"))
              .map(
                (item) =>
                  (item.querySelector(".folder-title") ?? item.querySelector("a")).textContent,
              ),
          )
        assert.deepEqual(roots, sections)
        const metrics = await page.evaluate(() => ({
          scrollY,
          viewport: innerWidth,
          width: document.documentElement.scrollWidth,
          title: document.querySelector("h1")?.getBoundingClientRect().top,
          openSections: [...document.querySelectorAll(".folder-container:has(+ .open)")].map(
            (element) => element.textContent,
          ),
          active: [...document.querySelectorAll(".explorer [aria-current]")].map(
            (element) => element.textContent,
          ),
          tableOverflows: [...document.querySelectorAll("article .table-container")].map(
            (table) => ({ client: table.clientWidth, scroll: table.scrollWidth }),
          ),
        }))
        assert.equal(metrics.width, width, `${name}: no page overflow`)
        assert.equal(metrics.scrollY, 0, `${name}: page starts at the top`)
        assert(metrics.title >= 64 && metrics.title < height, `${name}: title is visible`)
        assert.equal(
          metrics.openSections.length,
          route.includes("/") && name !== "404" ? 1 : 0,
          `${name}: only the current section expands`,
        )
        await capture(name)
        findings.push({ width, theme, name, ...metrics })
      }
      await go("navigating/search")
      await page.locator(".search-button").click()
      await page.locator(".search-bar").fill("vault")
      await page.waitForSelector(".result-card")
      if (width === 390) {
        const snippets = await page.locator(".result-card .card-description").evaluateAll((elements) => elements.map((element) => ({
          height: element.getBoundingClientRect().height,
          lineHeight: parseFloat(getComputedStyle(element).lineHeight),
        })))
        assert(snippets.length > 0 && snippets.every((snippet) => snippet.height <= snippet.lineHeight * 3 + 1), "Phone search snippets stay within three lines")
      }
      await capture("search-dialog")
      await page.keyboard.press("ArrowDown")
      const resultOutline = await page
        .locator(".result-card:focus-visible")
        .evaluate((element) => ({
          style: getComputedStyle(element).outlineStyle,
          width: getComputedStyle(element).outlineWidth,
        }))
      assert.equal(resultOutline.style, "solid")
      assert.equal(resultOutline.width, "2px")
      await page.keyboard.press("Escape")
      assert(
        await page
          .locator(".search-button")
          .evaluate((element) => element === document.activeElement),
      )
      if (width === 390) {
        assert(await page.locator(".page-header .toc").isVisible())
        await page.locator(".menu-button").click()
        await capture("drawer")
        assert.equal(await page.locator("#site-navigation").getAttribute("role"), "dialog")
        const drawerWidth = await page
          .locator(".explorer")
          .evaluate((element) => element.getBoundingClientRect().width)
        assert(drawerWidth >= 340, "The drawer leaves room for navigation labels")
        assert(
          await page
            .locator(".drawer-close")
            .evaluate((element) => element === document.activeElement),
        )
        await page.keyboard.press("Shift+Tab")
        assert(
          await page
            .locator(".drawer-github")
            .evaluate((element) => element === document.activeElement),
        )
        await page.keyboard.press("Escape")
        assert.equal(await page.locator(".menu-button").getAttribute("aria-expanded"), "false")
        await go("reference/commands")
        const table = page.locator("article .table-container").first()
        await table.evaluate((element) => {
          element.scrollLeft = 100
        })
        assert(await table.evaluate((element) => element.scrollLeft > 0))
        await go("404.html")
        await page.locator(".menu-button").click()
        await page
          .locator(".folder-title")
          .filter({ hasText: /^Getting started$/ })
          .click()
        await page.waitForFunction(() => document.body.dataset.slug === "getting-started/index")
        assert.equal(await page.locator(".menu-button").getAttribute("aria-expanded"), "false")
      } else {
        assert(
          await page.locator(".sidebar.right > .toc").isVisible(),
          "Desktop and tablet keep the TOC visible",
        )
        if (width === 1024) {
          const column = await page.locator(".sidebar.right").evaluate((element) => ({
            position: getComputedStyle(element).position,
            top: element.querySelector(".toc").getBoundingClientRect().top,
            tocHeight: element.querySelector(".toc").getBoundingClientRect().height,
          }))
          assert.equal(column.position, "sticky")
          assert(column.top >= 100, "The tablet TOC aligns with the page header")
          assert(column.tocHeight < 260, "The tablet TOC keeps its natural height")
        }
        await page.locator('.sidebar.right .toc a[data-for="control-results"]').click()
        await page.waitForTimeout(250)
        assert.equal(
          await page.locator('.sidebar.right .toc a[aria-current="location"]').textContent(),
          "Control results",
        )
        await page.locator('a[rel="next"]').click()
        await page.waitForFunction(() => document.body.dataset.slug === "navigating/backlinks")
        await page.waitForTimeout(250)
        assert.equal(await page.evaluate(() => scrollY), 0)
        await page
          .locator(".folder-title")
          .filter({ hasText: /^Editing$/ })
          .click()
        await page.waitForFunction(() => document.body.dataset.slug === "editing/index")
        await page.waitForSelector(".folder-container.active")
        assert.equal(await page.locator(".folder-outer.open").count(), 1)
        assert.equal(await page.locator(".folder-container.active").textContent(), "Editing")
      }
      await context.close()
      console.log(`${width} ${theme}: screenshots and interactions passed`)
    } finally {
      await browser.close()
      await fs.writeFile(
        path.join(output, "findings.json"),
        JSON.stringify({ findings, errors }, null, 2),
      )
    }
  }
}
assert.deepEqual(errors, [])
console.log(
  `Verified ${screenshotCount} screenshots and browser interactions. Screenshots: ${output}`,
)
