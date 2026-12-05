// Records the seven tour videos (1280x800 WebM) with Playwright's recordVideo on the Electron window.
// ONLY=a,b limits the stops; STOPS lists them in order.
import { freshVault, launch, openFile, reveal, run, sleep, TOUR_DIR, join, makeDirty, git } from './lib.mjs';
import { statSync, mkdirSync, renameSync, rmSync } from 'node:fs';
import { WORK } from './lib.mjs';

const W = 1280, H = 800;
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const shotsDir = join(WORK, 'tour-last-frames');
mkdirSync(shotsDir, { recursive: true });

// A visible pointer and click ripple, because the recording shows only page pixels.
const CURSOR = `(() => {
  if (document.getElementById('demo-cursor')) return;
  const c = document.createElement('div'); c.id = 'demo-cursor';
  c.style.cssText = 'position:fixed;left:0;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:rgba(30,30,30,.55);border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.35);z-index:2147483647;pointer-events:none;transition:transform .08s';
  document.body.appendChild(c);
  addEventListener('mousemove', (e) => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }, true);
  addEventListener('mousedown', (e) => {
    c.style.transform = 'scale(.7)';
    const r = document.createElement('div');
    r.style.cssText = 'position:fixed;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:3px solid rgba(80,60,220,.7);z-index:2147483646;pointer-events:none;transition:all .45s ease-out;left:' + e.clientX + 'px;top:' + e.clientY + 'px';
    document.body.appendChild(r);
    requestAnimationFrame(() => { r.style.width = '46px'; r.style.height = '46px'; r.style.margin = '-23px 0 0 -23px'; r.style.opacity = '0'; });
    setTimeout(() => r.remove(), 600);
  }, true);
  addEventListener('mouseup', () => { c.style.transform = ''; }, true);
  const s = document.createElement('style'); s.textContent = '.cm-cursor{visibility:visible}'; document.head.appendChild(s);
})()`;

function human(page) {
  let pos = { x: 640, y: 400 };
  const moveTo = async (x, y) => {
    await page.mouse.move(x, y, { steps: 28 });
    pos = { x, y };
    await sleep(250);
  };
  return {
    pause: (ms = 1200) => sleep(ms),
    async click(loc, opts = {}) {
      const l = typeof loc === 'string' ? page.locator(loc).first() : loc.first();
      await l.waitFor({ state: 'visible', timeout: 15000 });
      const b = await l.boundingBox();
      await moveTo(b.x + (opts.dx ?? b.width / 2), b.y + (opts.dy ?? b.height / 2));
      await page.mouse.click(pos.x, pos.y, opts.button ? { button: opts.button } : undefined);
      await sleep(opts.after ?? 700);
    },
    async hover(loc, after = 900) {
      const l = typeof loc === 'string' ? page.locator(loc).first() : loc.first();
      await l.waitFor({ state: 'visible', timeout: 15000 });
      const b = await l.boundingBox();
      await moveTo(b.x + b.width / 2, b.y + b.height / 2);
      await sleep(after);
    },
    async move(x, y, after = 600) { await moveTo(x, y); await sleep(after); },
    async type(text, delay = 75) { await page.keyboard.type(text, { delay }); await sleep(300); },
    async key(k, after = 500) { await page.keyboard.press(k); await sleep(after); },
  };
}

const stops = {
  async 'first-vault'(page, h) {
    await h.pause(1500);
    for (const p of ['Meetings', 'Reading', 'Suppliers']) await h.click(`.fx-row[data-path="${p}"]`, { after: 900 });
    await h.click('.fx-row[data-path="Recipes"]', { after: 900 });
    await h.click('.fx-row[data-path="Recipes/House blend.md"]', { after: 1800 });
    await page.evaluate(() => { const s = document.querySelector('.cm-scroller'); s && s.scrollTo({ top: 420, behavior: 'smooth' }); });
    await h.pause(2200);
    await h.click('.fx-row[data-path="Recipes/Espresso dial-in.md"]', { dx: 60 });
    await page.keyboard.down('Meta'); await h.click('.fx-row[data-path="Recipes/Brew ratio.md"]', { after: 400 }); await page.keyboard.up('Meta');
    await h.pause(1800);
    await run(page, 'app:toggle-right-sidebar');
    await reveal(page, 'outline');
    await h.pause(2200);
    await run(page, 'app:toggle-right-sidebar');
    await h.pause(1800);
    await run(page, 'app:toggle-left-sidebar');
    await h.pause(1500);
    await run(page, 'app:toggle-left-sidebar');
    await h.pause(1800);
  },
  async 'writing-and-linking'(page, h) {
    await openFile(page, 'Daily/2026-12-04.md', { mode: 'live' });
    await h.pause(1800);
    await h.click('.cm-content', { dy: 380, dx: 40 });
    await h.key('Meta+ArrowDown');
    await h.key('Enter'); await h.key('Enter');
    await h.type('## Evening notes');
    await h.key('Enter');
    await h.type('Brewed the new Ethiopia lot as a ');
    await h.type('[[V60');
    await h.pause(1200);
    await h.key('Enter', 700);
    await h.type(' and it tasted **sweet** and floral. ');
    await h.type('Compare with [[Kenya');
    await h.pause(1200);
    await h.key('Enter', 700);
    await h.key('End');
    await h.key('Enter');
    await h.type('- [ ] Order more filters');
    await h.key('Enter');
    await h.type('Update the ');
    await h.type('[[House bl');
    await h.pause(1000);
    await h.key('Enter', 700);
    await h.type(' notes');
    await h.pause(1500);
    await run(page, 'app:toggle-right-sidebar');
    await reveal(page, 'outgoing-links');
    await h.pause(2800);
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await reveal(page, 'backlinks');
    await h.pause(3200);
  },
  async 'finding-things'(page, h) {
    await openFile(page, 'Northlight.md', { mode: 'live' });
    await h.pause(1500);
    await h.key('Meta+p', 900);
    await h.type('holiday', 110);
    await h.pause(1600);
    await h.key('Enter', 1800);
    await h.key('Meta+Shift+f', 900);
    await h.type('espresso', 110);
    await h.pause(2600);
    await h.click('.search-result-file-match, .sr-match, .search-result-item', { after: 1800 }).catch(() => {});
    await h.key('Meta+Shift+p', 900);
    await h.type('outline', 110);
    await h.pause(1400);
    await h.key('Enter', 1800);
    await reveal(page, 'tags');
    await h.pause(2800);
  },
  async 'the-graph'(page, h) {
    await run(page, 'graph:open');
    await h.pause(5000);
    await h.move(640, 360, 900);
    await h.move(520, 450, 900);
    await h.move(760, 330, 900);
    await run(page, 'graph:show-settings');
    await h.pause(3000);
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await h.pause(1200);
    await run(page, 'graph:open-local');
    await h.pause(4500);
    await h.move(700, 400, 1500);
  },
  async databases(page, h) {
    await openFile(page, 'Supplier register.base');
    await h.pause(3000);
    await h.click(page.getByText('Reviewing', { exact: true }).first(), { after: 2200 });
    await h.click(page.getByText('All suppliers', { exact: true }).first(), { after: 2200 });
    await h.click(page.getByText('Gallery', { exact: true }).first(), { after: 2600 });
    await h.click(page.getByText('All suppliers', { exact: true }).first(), { after: 1500 });
    await h.pause(800);
    await openFile(page, 'Recipe library.base');
    await h.pause(2500);
    await h.click(page.getByText('By status', { exact: true }).first(), { after: 3000 });
    await h.click(page.getByText('All recipes', { exact: true }).first(), { after: 1500 });
    await h.pause(1500);
  },
  async 'history-and-sync'(page, h, vault) {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await h.pause(1500);
    await h.click('.cm-content', { dy: 600, dx: 30 });
    await h.key('Meta+ArrowDown');
    await h.key('Enter'); await h.key('Enter');
    await h.type('Tasting note: rested six days, sweeter than last batch.', 60);
    await h.pause(1800);
    await run(page, 'git:open');
    await page.waitForSelector('.gs-file');
    await h.pause(1800);
    await h.click(page.locator('.gs-file', { hasText: 'House blend' }), { after: 3000 });
    await h.click('.gs-message', { after: 500 });
    await h.type('Add a tasting note to the house blend', 60);
    await h.key('Meta+Enter', 2500);
    await run(page, 'git:show-history');
    await h.pause(4500);
  },
  async 'making-it-yours'(page, h) {
    await openFile(page, 'Recipes/House blend.md', { mode: 'live' });
    await h.pause(1500);
    await h.key('Meta+,', 1800);
    await h.pause(1200);
    await page.evaluate(() => window.__tessera.ui.openSettings('appearance'));
    await h.pause(2500);
    await page.keyboard.press('Escape');
    await h.pause(800);
    await h.key('Meta+k', 300); await h.key('Meta+t', 2500);
    await h.pause(1800);
    await h.key('Meta+k', 300); await h.key('Meta+t', 2200);
    await page.evaluate(() => window.__tessera.ui.openSettings('hotkeys'));
    await h.pause(2800);
    await page.keyboard.press('Escape');
    await h.pause(800);
    await page.evaluate(() => window.__tessera.ui.openSettings('themes'));
    await h.pause(2800);
    await page.keyboard.press('Escape');
    await h.pause(1500);
  },
};

for (const [name, fn] of Object.entries(stops)) {
  if (only && !only.includes(name)) continue;
  const vault = freshVault(`tour-${name}`);
  const videoDir = join(WORK, 'video-raw', name);
  rmSync(videoDir, { recursive: true, force: true });
  const { app, page, errors } = await launch(vault, { video: videoDir, width: W, height: H });
  await page.evaluate(CURSOR);
  await page.mouse.move(640, 400);
  const h = human(page);
  const t0 = Date.now();
  let failed = null;
  try { await fn(page, h, vault); } catch (e) { failed = e; console.log(`FAILED ${name}: ${e.message.split('\n')[0]}`); }
  await sleep(600);
  await page.screenshot({ path: join(shotsDir, `${name}-last.png`) });
  const secs = (Date.now() - t0) / 1000;
  const v = page.video();
  await app.close();
  const raw = await v.path();
  const dest = join(TOUR_DIR, `${name}.webm`);
  mkdirSync(TOUR_DIR, { recursive: true });
  renameSync(raw, dest);
  console.log(`${name}: ${secs.toFixed(1)} s scripted, ${(statSync(dest).size / 1e6).toFixed(2)} MB${failed ? ' (FAILED)' : ''}; page errors: ${errors.length}`);
}
