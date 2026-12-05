// Records the product-page screenshots in the Mosaic skin (1440x900 at DSF 2, light and dark).
// Needs a build that ships those skins; set TESSERA_APP_BINARY to it (see README.md). Output: landing/assets/shots/<name>-<scheme>.png
import { freshVault, makeDirty, launch, openFile, reveal, run, settle, shot, shrinkToLimit, sleep, DOCS_ROOT, join } from './lib.mjs';

const OUT = process.env.LANDING_OUT ?? join(DOCS_ROOT, 'landing/assets/shots');
let failures = 0;
const only = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
const schemes = (process.env.SCHEMES ?? 'light,dark').split(',');

for (const scheme of schemes) {
  const vault = freshVault(`landing-${scheme}`);
  const { app, page, errors } = await launch(vault, { scheme });
  const sidebars = (l, r) => page.evaluate(([a, b]) => { window.__tessera.workspace.toggleSidebar('left', a); window.__tessera.workspace.toggleSidebar('right', b); }, [l, r]);
  const skin = async (id) => {
    await page.evaluate((k) => window.__tessera.settings.set('appearance', 'themeName', k), `builtin:${id}`);
    await sleep(2500);
    await page.emulateMedia({ colorScheme: scheme });
  };
  const reset = async () => {
    await run(page, 'workspace:close-all');
    await sleep(300);
    await sidebars(true, true);
    await reveal(page, 'file-explorer');
    await sleep(400);
  };
  const scrollNote = (y) => page.evaluate((top) => { const s = document.querySelector('.cm-scroller'); if (s) s.scrollTop = top; }, y);
  const step = async (name, skinId, fn) => {
    if (only && !only.has(name)) return;
    try {
      await skin(skinId);
      await reset();
      await fn();
      await settle(page, 900);
      const f = await shot(page, `${name}-${scheme}`, { dir: OUT });
      const r = await shrinkToLimit(f, 690);
      console.log(`${name}-${scheme}: ${r.kb} KB, ${r.w}px`);
    } catch (e) { failures++; console.log(`FAILED ${name}-${scheme}: ${e.message.split('\n')[0]}`); }
    for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
    await sleep(300);
  };
  await sleep(1000);

  await step('hero', 'mosaic', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await sleep(1800);
    await scrollNote(1100);
    await run(page, 'git:open');
    await page.waitForSelector('.gs');
    await reveal(page, 'outline');
    await sleep(2500);
  });
  await step('editor', 'mosaic', async () => {
    await sidebars(true, false);
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await sleep(1800);
    await scrollNote(430);
    await sleep(1500);
  });
  await step('graph', 'mosaic', async () => {
    await run(page, 'graph:open');
    await sleep(4500);
    const toggle = page.getByText('Mosaic', { exact: true }).first();
    await toggle.click();
    await sleep(5000);
  });
  await step('search', 'mosaic', async () => {
    await sidebars(true, false);
    await run(page, 'global-search:open');
    await sleep(900);
    await page.keyboard.type('espresso', { delay: 60 });
    await openFile(page, 'Recipes/Espresso dial-in.md', { mode: 'live' });
    await sleep(2500);
  });
  await step('database', 'mosaic', async () => {
    await sidebars(true, false);
    await openFile(page, 'Recipe library.base');
    await sleep(3000);
  });
  makeDirty(vault);
  await run(page, 'git:refresh');
  await step('git', 'mosaic', async () => {
    await sidebars(true, false);
    await run(page, 'git:open');
    await page.waitForSelector('.gs-file');
    await sleep(800);
    await page.locator('.gs-file', { hasText: 'House blend' }).click();
    await page.waitForSelector('.gd-hunk', { timeout: 15000 });
    await sleep(2000);
  });
  await step('themes', 'mosaic', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await page.evaluate(() => window.__tessera.ui.openSettings('appearance'));
    await page.waitForSelector('.modal-settings', { timeout: 5000 });
    await sleep(1500);
  });
  console.log('page errors:', errors.length ? errors.join(' | ') : 'none');
  if (errors.length) failures++;
  await app.close();
}

if (failures) process.exitCode = 1;
