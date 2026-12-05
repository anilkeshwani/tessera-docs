// Captures only the Electron window launched by the shared Playwright helper.
import { freshVault, launch, openFile, sleep, TOUR_DIR, WORK, git, join } from './lib.mjs';
import { statSync, mkdirSync, rmSync, copyFileSync, readdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { checkEncoder, startScreencast, encodeScreencast } from './tour-screencast.mjs';

const ffmpeg = process.env.FFMPEG_BINARY;
if (!ffmpeg) throw new Error('Set FFMPEG_BINARY to the Playwright ffmpeg binary');
checkEncoder(ffmpeg);
const only = process.env.ONLY?.split(',');
const recipe = '# Brew recipe\n\nUse a medium grind for the Northlight tasting.\n\n#recipe\n\nSupplier: [[Cedar supplier]]\n\n![[Cedar supplier]]\n';
const supplier = '# Cedar supplier\n\nAsk for the next harvest sample.\n';
const reading = '# Reading list\n\n- Read about washed coffee processing.\n';

function prepare(name) {
  const vault = freshVault(`tour-${name}`);
  for (const entry of readdirSync(vault)) {
    if (entry !== '.git' && entry !== '.gitignore') rmSync(join(vault, entry), { recursive: true, force: true });
  }
  git(vault, 'add', '-A');
  git(vault, 'commit', '-q', '-m', 'Prepare the Northlight tour');
  // Native Git strips author environment variables, so the scratch repository owns its identity.
  git(vault, 'config', '--local', 'user.name', 'Northlight Demo');
  git(vault, 'config', '--local', 'user.email', '');
  git(vault, 'config', '--local', 'user.useConfigOnly', 'true');
  if (name === 'first-vault') return vault;
  for (const folder of ['recipes', 'suppliers', 'meetings']) mkdirSync(join(vault, folder));
  writeFileSync(join(vault, 'Reading list.md'), reading);
  if (name !== 'writing-and-linking') {
    writeFileSync(join(vault, 'recipes/Brew recipe.md'), recipe);
    writeFileSync(join(vault, 'suppliers/Cedar supplier.md'), supplier.replace('next harvest', 'washed coffee'));
  }
  if (name !== 'history-and-sync') {
    git(vault, 'add', '-A');
    git(vault, 'commit', '-q', '-m', 'Record Northlight recipes');
  }
  return vault;
}

// CDP omits the native pointer, so the page draws the recording's pointer and click marker.
const CURSOR = `(() => {
  const c = document.createElement('div'); c.id = 'demo-cursor';
  c.style.cssText = 'position:fixed;left:640px;top:400px;width:14px;height:14px;margin:-7px;border-radius:50%;background:rgba(30,30,30,.55);border:2px solid white;box-shadow:0 0 0 1px #3338;z-index:2147483647;pointer-events:none';
  document.body.appendChild(c);
  addEventListener('mousemove', e => { c.style.left=e.clientX+'px'; c.style.top=e.clientY+'px'; }, true);
  addEventListener('mousedown', () => { c.style.background='#6c5ce7'; c.style.transform='scale(.75)'; }, true);
  addEventListener('mouseup', () => { c.style.background='rgba(30,30,30,.55)'; c.style.transform=''; }, true);
})()`;

function human(page, directory) {
  let pos = { x: 640, y: 400 };
  const move = async (x, y) => {
    const from = { ...pos };
    for (let step = 1; step <= 16; step++) {
      const t = step / 16;
      const ease = t * t * (3 - 2 * t);
      await page.mouse.move(from.x + (x - from.x) * ease, from.y + (y - from.y) * ease);
      await sleep(18);
    }
    pos = { x, y };
  };
  const h = {
    pause: (ms = 900) => sleep(ms),
    async click(target, opts = {}) {
      const l = (typeof target === 'string' ? page.locator(target) : target).first();
      await l.waitFor({ state: 'visible' });
      await l.scrollIntoViewIfNeeded();
      const b = await l.boundingBox();
      await move(b.x + (opts.dx ?? b.width / 2), b.y + (opts.dy ?? b.height / 2));
      await page.mouse.click(pos.x, pos.y, { button: opts.button ?? 'left', clickCount: opts.double ? 2 : 1 });
      await sleep(opts.after ?? 350);
    },
    async move(x, y) { await move(x, y); },
    async type(text, delay = 40) { await page.keyboard.type(text, { delay }); },
    async key(key, after = 180) { await page.keyboard.press(key); await sleep(after); },
    async replace(target, text) { await h.click(target); await h.key('Meta+a', 60); await h.type(text); },
    async command(text) {
      await h.key('Meta+Shift+p', 250);
      await h.type(text);
      await h.pause(450);
      await h.key('Enter', 900);
    },
    async mark(label) {
      await page.screenshot({ path: join(directory, `${label}.png`) });
      console.log(`  ${label}`);
    },
    async newNote(folder, name, text) {
      await h.click(`.fx-row[data-path="${folder}"]`, { button: 'right' });
      await h.click(page.getByRole('menuitem', { name: 'New note', exact: true }));
      await page.locator(`.fx-row[data-path="${folder}/Untitled.md"]`).waitFor();
      await h.click(`.fx-row[data-path="${folder}/Untitled.md"]`, { button: 'right' });
      await h.click(page.getByRole('menuitem', { name: /^Rename/ }));
      await page.locator('.fx-rename').waitFor();
      await h.type(name);
      await h.key('Enter', 300);
      await h.click('.cm-content', { dx: 70, dy: 15 });
      await h.type(text);
      await h.pause();
    },
  };
  return h;
}

const stops = {
  async 'first-vault'(page, h) {
    await h.pause(1000);
    await h.click(page.getByRole('button', { name: 'Create new vault', exact: true }));
    await h.type('Northlight', 65);
    await h.click(page.getByRole('button', { name: 'Create', exact: true }));
    await page.waitForSelector('.ws-root');
    await h.pause(1000);
    await h.mark('01-created-vault');
    for (const folder of ['recipes', 'suppliers', 'meetings']) {
      await h.click('.fx-tree', { button: 'right', dx: 110, dy: 360 });
      await h.click(page.getByRole('menuitem', { name: 'New folder', exact: true }));
      await h.type(folder, 65);
      await h.key('Enter', 750);
    }
    await h.click('.fx-tree', { button: 'right', dx: 110, dy: 360 });
    await h.click(page.getByRole('menuitem', { name: 'New note', exact: true }));
    await h.click('.fx-row[data-path="Untitled.md"]', { button: 'right' });
    await h.click(page.getByRole('menuitem', { name: /^Rename/ }));
    await h.type('Reading list', 65);
    await h.key('Enter', 500);
    await h.click('.cm-content', { dx: 70, dy: 15 });
    await h.type(reading.trimEnd(), 65);
    await h.pause(1000);
    await h.mark('02-reading-list');
    await h.click('.fx-row[data-path="Reading list.md"]', { button: 'right' });
    const finder = page.getByRole('menuitem', { name: 'Reveal in Finder' });
    const b = await finder.boundingBox();
    await h.move(b.x + b.width / 2, b.y + b.height / 2);
    await h.pause(1100);
    await h.mark('03-finder-menu');
    await h.key('Escape');
    await h.move(900, 650);
    await h.pause(1000);
  },
  async 'writing-and-linking'(page, h) {
    await h.pause();
    await h.newNote('suppliers', 'Cedar supplier', supplier);
    await h.mark('01-supplier');
    await h.newNote('recipes', 'Brew recipe', '# Brew recipe\n\nUse a medium grind for the Northlight tasting.\n\n#recipe');
    await h.type('\n\nSupplier: [[Cedar', 40);
    await h.pause(750);
    await h.mark('02-link-completion');
    await h.key('Enter', 350);
    await h.key('End', 40);
    await h.type('\n\n![[Cedar', 40);
    await h.pause(750);
    await h.key('Enter', 350);
    await h.key('End', 40);
    await h.key('Enter', 600);
    await h.move(1000, 650);
    await h.pause();
    await h.click(page.getByRole('button', { name: 'Edit', exact: true }), { after: 500 });
    await h.click('.lp-embed-editor .cm-content', { dx: 90, dy: 50 });
    await h.key('Meta+ArrowDown', 80);
    await h.key('Meta+Shift+ArrowUp', 80);
    await h.type('# Cedar supplier\n\nAsk for the washed coffee sample.', 40);
    await h.click(page.getByRole('button', { name: 'Done', exact: true }), { after: 850 });
    await h.mark('03-edited-embed');
    await h.click('.fx-row[data-path="suppliers/Cedar supplier.md"]', { after: 1000 });
    await h.mark('04-source-note');
  },
  async 'finding-things'(page, h) {
    await h.pause(1400);
    await h.key('Meta+p', 350);
    await h.type('Brew', 80);
    await h.pause(850);
    await h.mark('01-switcher');
    await h.key('Enter', 900);
    await h.key('Meta+Shift+f', 350);
    await h.type('Northlight', 80);
    await h.pause(1500);
    await h.click('.sr-match', { after: 1000 });
    await h.mark('02-text-search');
    for (const q of ['tag:#recipe', 'path:recipes']) {
      await h.replace('.sr-input-field', q);
      await h.click('.sr-summary', { after: 80 });
      await h.pause(1500);
      if (await page.locator('.sr-input-field').inputValue() !== q || !await page.locator('.sr-file').count()) throw new Error(`Search did not retain ${q}`);
      await h.mark(q.startsWith('tag') ? '03-tag-search' : '04-folder-search');
    }
    await h.click('.cm-content', { dx: 150, dy: 65 });
    await h.key('Meta+f', 350);
    await h.click(page.getByPlaceholder('Find', { exact: true }));
    await h.type('grind', 80);
    await h.pause(1500);
    if (await page.getByPlaceholder('Find', { exact: true }).inputValue() !== 'grind') throw new Error('Find query lost focus');
    await h.mark('05-find-in-note');
    await h.key('Escape');
    await h.command('Graph view: Open graph view');
    await h.pause(1000);
  },
  async 'the-graph'(page, h) {
    await h.pause();
    await h.command('Graph view: Open graph view');
    await page.waitForFunction(() => document.querySelector('.gr-view')?.__graph?.model?.ids.length === 2);
    await h.pause(1000);
    await h.mark('01-global-graph');
    const node = async (path) => page.evaluate((p) => {
      const host = document.querySelector('.gr-view');
      const g = host.__graph;
      const i = g.model.ids.indexOf(p);
      if (i < 0) throw new Error('Missing graph node ' + p);
      const b = g.el.getBoundingClientRect();
      return { x: b.x + (g.positions[i * 2] - g.cam.x) * g.cam.zoom + g.width / 2, y: b.y + (g.positions[i * 2 + 1] - g.cam.y) * g.cam.zoom + g.height / 2 };
    }, path);
    let p = await node('suppliers/Cedar supplier.md');
    await h.move(p.x, p.y);
    await h.pause(1000);
    await page.mouse.down();
    await h.move(p.x + 70, p.y - 65);
    await page.mouse.up();
    await h.pause(900);
    await h.mark('02-pinned-node');
    await h.move(730, 420);
    await h.pause(1100);
    const actions = page.locator('[data-section="actions"]');
    if (!(await actions.getByRole('button', { name: 'Unpin all', exact: true }).isVisible())) await h.click(actions.locator('button').first());
    await h.click(page.getByRole('button', { name: 'Unpin all', exact: true }), { after: 900 });
    p = await node('recipes/Brew recipe.md');
    await h.move(p.x, p.y);
    await h.pause(900);
    await page.mouse.click(p.x, p.y);
    await h.pause(900);
    await h.command('Graph view: Open local graph');
    await h.pause(900);
    await h.mark('03-local-graph');
    const depth = page.getByRole('slider', { name: 'Depth', exact: true });
    await h.click(depth);
    await h.key('Home', 60);
    await h.key('ArrowRight', 900);
    await h.click(page.locator('[data-section="groups"] button').first(), { after: 800 });
    await h.click(page.getByRole('button', { name: 'New group', exact: true }));
    await h.click(page.getByRole('textbox', { name: 'Group query', exact: true }));
    await h.type('path:recipes', 65);
    await h.key('Enter', 1000);
    await h.mark('04-graph-settings');
    await h.move(760, 500);
    await h.pause(1400);
  },
  async databases(page, h) {
    await h.pause();
    await h.key('Meta+k', 90); await h.key('m', 350);
    await h.click('.cm-content', { dx: 90, dy: 20 });
    await h.key('Meta+ArrowUp', 80);
    await h.type('---\nstatus: Testing\ndose: 18\n---\n', 40);
    await h.pause(900);
    await h.mark('01-frontmatter');
    await h.command('Databases: Create new database');
    await h.click('.fx-row[data-path="recipes/Untitled database.base"]', { button: 'right' });
    await h.click(page.getByRole('menuitem', { name: /^Rename/ }));
    await h.type('Recipe tracker', 45);
    await h.key('Enter', 600);
    await h.click(page.getByRole('button', { name: 'Filter', exact: true }));
    await h.click(page.getByText('Name', { exact: true }).last());
    await h.click(page.getByRole('button', { name: 'Edit as expression', exact: true }));
    await h.replace(page.getByRole('textbox', { name: 'Filter expression', exact: true }), 'file.inFolder("recipes")');
    await h.key('Tab', 500);
    await h.key('Escape', 350);
    await h.click(page.getByRole('button', { name: 'Properties', exact: true }));
    await h.click(page.getByRole('button', { name: 'Show status', exact: true }));
    await h.click(page.getByRole('button', { name: 'Show dose', exact: true }));
    await h.key('Escape', 800);
    await h.mark('02-recipe-table');
    await h.click('.db-td[data-col="note.dose"]', { double: true });
    await h.key('Meta+a', 40);
    await h.type('19', 80);
    await h.key('Enter', 1000);
    await h.mark('03-edited-dose');
    await h.click('.fx-row[data-path="recipes/Brew recipe.md"]', { after: 1000 });
    await h.key('Meta+k', 90); await h.key('m', 650);
    await h.mark('04-markdown-dose');
    await h.move(950, 600);
    await h.pause(1000);
  },
  async 'history-and-sync'(page, h, vault) {
    await h.pause();
    await h.command('Git: Open source control');
    await page.waitForSelector('.gs-file');
    await h.click(page.getByRole('button', { name: 'Stage changes', exact: true }).first(), { after: 650 });
    await h.click(page.getByRole('button', { name: 'Stage changes', exact: true }).first(), { after: 650 });
    await h.click(page.getByRole('button', { name: 'Stage changes', exact: true }).first(), { after: 650 });
    await h.click('.gs-message');
    await h.type('Record Northlight recipes', 50);
    await h.key('Meta+Enter', 1000);
    if (git(vault, 'log', '-1', '--format=%an|%ae|%ce').trim() !== 'Northlight Demo||') throw new Error('Unexpected commit identity');
    await h.mark('01-committed-recipes');
    await h.click('.cm-content', { dx: 150, dy: 65 });
    await h.key('Meta+ArrowUp', 60);
    await h.key('Meta+ArrowDown', 60);
    await h.type('\nUse filtered water for the tasting.', 50);
    await h.pause(1000);
    await page.waitForSelector('.gs-file');
    await h.click('.gs-file', { after: 1000 });
    await h.mark('02-recipe-diff');
    await h.click(page.getByRole('button', { name: 'Stage hunk', exact: true }).first(), { after: 900 });
    await h.command('Git: Show history');
    await h.pause(900);
    await h.mark('03-history');
    await h.key('Meta+,', 450);
    await h.click('.settings-nav-item[data-tab="features"]');
    await h.click(page.getByRole('switch', { name: 'Sync', exact: true }));
    await h.mark('04-sync-feature');
    await h.key('Escape', 300);
    await page.evaluate(() => window.__tesseraReopen());
    await page.waitForSelector('.ws-root');
    await h.key('Meta+,', 450);
    await h.click('.settings-nav-item[data-tab="sync"]', { after: 900 });
    await h.mark('04-sync-settings');
    await h.move(950, 650);
    await h.pause(1000);
  },
  async 'making-it-yours'(page, h) {
    await h.pause(1300);
    await h.click('.cm-content', { dx: 100, dy: 65 });
    await h.key('Meta+ArrowDown', 90);
    await h.type('- Read about roast development.', 80);
    await h.pause(1000);
    await h.key('Meta+,', 500);
    await h.click('.settings-nav-item[data-tab="appearance"]', { after: 700 });
    await h.mark('01-appearance');
    await h.click(page.getByRole('button', { name: 'Use theme Warm paper', exact: true }), { after: 900 });
    await h.mark('02-warm-paper');
    await h.click(page.getByRole('button', { name: 'Use theme Default', exact: true }), { after: 650 });
    await h.click(page.getByRole('button', { name: 'Accent #0f8b8d', exact: true }), { after: 900 });
    const font = page.getByLabel('Text font', { exact: true });
    await font.scrollIntoViewIfNeeded();
    const b = await font.boundingBox();
    await h.move(b.x + b.width / 2, b.y + b.height / 2);
    await font.selectOption({ index: 1 });
    await h.pause(1000);
    await h.mark('02-text-font');
    await h.key('Escape', 300);
    await h.key('Meta+k', 90); await h.key('Meta+s', 700);
    await h.click(page.getByRole('searchbox', { name: 'Search keybindings', exact: true }));
    await h.type('Open quick switcher', 80);
    await h.pause(1500);
    await h.mark('03-shortcut');
    await h.click(page.getByRole('button', { name: 'Record keys', exact: true }), { after: 450 });
    await h.key('Meta+p', 1500);
    await h.mark('04-recorded-keys');
    await h.key('Escape', 250);
    await h.move(1000, 680);
    await h.pause(1000);
  },
};

async function record(name, fn) {
  console.log(`Recording ${name}`);
  const vault = prepare(name);
  const directory = join(WORK, 'video-raw', name);
  rmSync(directory, { recursive: true, force: true });
  mkdirSync(directory, { recursive: true });
  const { app, page, errors } = await launch(vault, { width: 1280, height: 800, startScreen: name === 'first-vault', waitForAttachment: false });
  let recording;
  try {
    if (name !== 'first-vault') {
      await openFile(page, ['writing-and-linking', 'making-it-yours'].includes(name) ? 'Reading list.md' : 'recipes/Brew recipe.md', { mode: 'live' });
      await sleep(1000);
    }
    await page.evaluate(CURSOR);
    await page.mouse.move(640, 400);
    const h = human(page, directory);
    await h.mark('00-start');
    const stopCapture = await startScreencast(page, directory);
    try {
      await fn(page, h, vault);
      await h.mark('99-end');
    } catch (error) {
      await h.mark('failed');
      console.error((await page.locator('body').innerText()).slice(-6000));
      throw error;
    } finally {
      recording = await stopCapture();
    }
    if (errors.length) throw new Error(`Page errors: ${errors.join(' | ')}`);
    if (recording.duration < 20 || recording.duration > 45) throw new Error(`${name}: ${recording.duration.toFixed(1)} seconds is outside 20 to 45 seconds`);
    if (await page.locator('.notice.is-error, .toast.is-error').count()) throw new Error('Error notice on screen');
    if (name === 'databases' && !readFileSync(join(vault, 'recipes/Brew recipe.md'), 'utf8').includes('dose: 19')) throw new Error('Dose edit did not reach Markdown');
    if (name === 'writing-and-linking' && !readFileSync(join(vault, 'suppliers/Cedar supplier.md'), 'utf8').includes('washed coffee sample')) throw new Error('Embed edit did not reach the supplier note');
    if (name === 'history-and-sync' && !git(vault, 'log', '-1', '--format=%s').includes('Record Northlight recipes')) throw new Error('Commit failed');
  } finally {
    await app.close();
  }
  const encoded = join(directory, `${name}.webm`);
  const result = await encodeScreencast(ffmpeg, recording, encoded);
  if (statSync(encoded).size >= 12_000_000) throw new Error(`${name}: encoded video exceeds 12 MB`);
  for (const [i, t] of [0, result.duration * .25, result.duration * .5, result.duration * .75, result.duration - .1].entries()) {
    execFileSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(t), '-i', encoded, '-frames:v', '1', join(directory, `decoded-${i}.png`)]);
  }
  mkdirSync(TOUR_DIR, { recursive: true });
  const destination = join(TOUR_DIR, `${name}.webm`);
  copyFileSync(encoded, destination);
  const report = { stop: name, codec: 'vp9', width: 1280, height: 800, fps: 30, duration: result.duration, bytes: statSync(destination).size, capturedFrames: recording.frames.length, pageErrors: errors };
  writeFileSync(join(directory, 'result.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report));
}

let failures = 0;
for (const [name, fn] of Object.entries(stops)) {
  if (only && !only.includes(name)) continue;
  try { await record(name, fn); }
  catch (error) { failures++; console.error(`${name}: ${error.stack}`); }
}
if (failures) process.exitCode = 1;
