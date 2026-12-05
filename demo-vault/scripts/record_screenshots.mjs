// Captures the manual screenshots in Mosaic from the Northlight vault.
// Each scheme (light, dark) launches the app once; only shots listed in DARK_SET are also kept for dark.
import { freshVault, makeDirty, launch, openFile, reveal, run, settle, shot, shrinkToLimit, sleep, setScheme } from './lib.mjs';

const DARK_SET = new Set(['window-overview', 'live-preview-rich-note', 'quick-switcher', 'command-palette', 'search-results', 'graph-global', 'database-table-view', 'source-control-diff', 'settings-appearance']);
let failures = 0;
const only = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
const schemes = (process.env.SCHEMES ?? 'light,dark').split(',');

for (const scheme of schemes) {
  const vault = freshVault(`shots-${scheme}`);
  const { app, page, errors } = await launch(vault, { scheme });
  const suffix = scheme === 'dark' ? '-dark' : '';
  const esc = async () => { for (let i = 0; i < 3; i++) await page.keyboard.press('Escape'); await sleep(300); };
  // Every shot starts from one empty tab group with both sidebars open, so no earlier step leaks into it.
  const resetWorkspace = async () => {
    await run(page, 'workspace:close-all');
    await sleep(300);
    await sidebars(true, true);
    await reveal(page, 'outline');
    await reveal(page, 'file-explorer');
    await page.evaluate(() => { const s = document.querySelector('.fx-scroll, .fx-tree'); if (s) s.scrollTop = 0; });
    await sleep(500);
  };
  const step = async (name, fn) => {
    if (scheme === 'dark' && !DARK_SET.has(name)) return;
    if (only && !only.has(name)) return;
    try {
      await resetWorkspace();
      await fn();
      await settle(page);
      const f = await shot(page, name + suffix);
      const r = await shrinkToLimit(f);
      console.log(`${name + suffix}: ${r.kb} KB, ${r.w}px`);
    } catch (e) { failures++; console.log(`FAILED ${name}: ${e.message.split('\n')[0]}`); }
    await esc();
  };
  const sidebars = (l, r) => page.evaluate(([a, b]) => { window.__tessera.workspace.toggleSidebar('left', a); window.__tessera.workspace.toggleSidebar('right', b); }, [l, r]);
  const collapseProps = async () => { const h = page.locator('text=Properties').first(); if (await page.locator('.cm-content:visible').count()) { /* keep */ } };
  const explorerOpen = async (paths) => {
    await reveal(page, 'file-explorer');
    for (const p of paths) {
      const row = page.locator(`.fx-row[data-path="${p}"]`);
      if (await row.count() && !(await row.locator('.fx-chevron svg.is-open').count())) await row.click();
    }
    await sleep(300);
  };

  await sleep(1500);
  await step('window-overview', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await sidebars(true, true);
    await reveal(page, 'outline');
    await reveal(page, 'file-explorer');
    await sleep(1500);
  });
  await step('live-preview-rich-note', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await sleep(1500);
    await page.evaluate(() => { const s = document.querySelector('.cm-scroller'); s.scrollTop = 560; });
    await sleep(1500);
  });
  await step('live-preview-embeds-and-callouts', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await sleep(1800);
    await page.evaluate(() => { document.querySelector('.cm-scroller').scrollTop = 1020; });
    await sleep(1200);
  });
  await step('quick-switcher', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await page.evaluate(() => { document.querySelector('.cm-scroller').scrollTop = 600; });
    await sleep(600);
    await run(page, 'switcher:open');
    await sleep(600);
    await page.keyboard.type('house', { delay: 60 });
    await page.waitForSelector('.suggest');
    await sleep(800);
  });
  await step('command-palette', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await sleep(500);
    await run(page, 'command-palette:open');
    await sleep(600);
    await page.keyboard.type('graph', { delay: 60 });
    await page.waitForSelector('.suggest');
    await sleep(800);
  });
  await step('search-results', async () => {
    await openFile(page, 'Recipes/Espresso dial-in.md', { mode: 'live' });
    await sleep(500);
    await run(page, 'global-search:open');
    await sleep(900);
    await page.keyboard.type('espresso', { delay: 60 });
    await sleep(2000);
  });
  await step('backlinks-pane', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await sidebars(true, true);
    await reveal(page, 'backlinks');
    await reveal(page, 'file-explorer');
    await sleep(1500);
  });
  await step('outline-pane', async () => {
    await openFile(page, 'Meetings/Tasting review.md', { mode: 'live' });
    await reveal(page, 'outline');
    await sleep(1200);
  });
  await step('tags-pane', async () => { await openFile(page, 'Recipes/House blend.md', { mode: 'live' }); await reveal(page, 'tags'); await sleep(1000); });
  await step('outgoing-links-pane', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await reveal(page, 'outgoing-links'); await sleep(1000);
  });
  await step('graph-global', async () => {
    await run(page, 'graph:open');
    await sleep(5000);
  });
  await step('graph-local', async () => {
    await sidebars(true, false);
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await run(page, 'graph:open-local');
    await sleep(4500);
  });
  await step('database-table-view', async () => {
    await sidebars(true, false);
    await openFile(page, 'Supplier register.base');
    await sleep(2500);
  });
  await step('database-board-view', async () => {
    await sidebars(true, false);
    await openFile(page, 'Recipe library.base');
    await sleep(2000);
    await page.getByText('By status', { exact: true }).first().click();
    await sleep(1800);
  });
  await step('database-gallery-view', async () => {
    await sidebars(true, false);
    await openFile(page, 'Supplier register.base');
    await sleep(1500);
    await page.getByText('Gallery', { exact: true }).first().click();
    await sleep(1800);
  });
  await step('database-embedded-in-note', async () => {
    await openFile(page, 'Northlight.md', { mode: 'live' });
    await sleep(1500);
    await page.evaluate(() => { const s = document.querySelector('.cm-scroller'); s.scrollTop = 9999; });
    await sleep(1800);
  });
  await step('properties-editing', async () => {
    await openFile(page, 'Suppliers/Harbor coffee.md', { mode: 'live' });
    await sleep(1500);
    await page.getByText('Add property').first().click();
    await sleep(900);
  });
  await step('file-properties-pane', async () => {
    await openFile(page, 'Recipes/Kenya AA roast.md', { mode: 'live' });
    await reveal(page, 'file-properties');
    await sleep(1200);
  });
  makeDirty(vault);
  await run(page, 'git:refresh');
  await step('source-control-pane', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await sidebars(true, false);
    await run(page, 'git:open');
    await page.waitForSelector('.gs-file');
    await sleep(1200);
  });
  await step('source-control-diff', async () => {
    await sidebars(true, false);
    await run(page, 'git:open');
    await page.waitForSelector('.gs-file');
    await sleep(800);
    await page.locator('.gs-file', { hasText: 'House blend' }).click();
    await page.waitForSelector('.gd-hunk', { timeout: 15000 });
    await sleep(1500);
  });
  await step('git-history', async () => {
    await sidebars(false, false);
    await run(page, 'git:show-history');
    await sleep(3000);
  });
  await step('git-file-history', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await sidebars(false, false);
    await run(page, 'git:show-file-history');
    await sleep(3000);
  });
  const tabs = await page.evaluate(() => window.__tessera.workspace.settingsTabList().map((t) => t.id));
  console.log('settings tabs', tabs.join(','));
  await step('settings-appearance', async () => {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await page.evaluate(() => window.__tessera.ui.openSettings('appearance'));
    await page.waitForSelector('.modal-settings', { timeout: 5000 });
    await sleep(1200);
  });
  console.log('page errors:', errors.length ? errors.join(' | ') : 'none');
  if (errors.length) failures++;
  await app.close();
}

if (failures) process.exitCode = 1;
