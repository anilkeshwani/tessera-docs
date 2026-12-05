// Shared capture helpers use isolated Northlight copies and fresh app profiles.
import sharp from "sharp";
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const HERE = dirname(fileURLToPath(import.meta.url));
export const DOCS_ROOT = resolve(process.env.DOCS_ROOT ?? join(HERE, '..', '..'));
export const WORK = resolve(process.env.MEDIA_WORK ?? join(tmpdir(), 'tessera-media'));
export const BINARY = process.env.TESSERA_APP_BINARY ?? resolve(DOCS_ROOT, '../tessera/release-docs-media/mac-arm64/Tessera.app/Contents/MacOS/Tessera');
const PW = process.env.PLAYWRIGHT_DIR ?? resolve(DOCS_ROOT, '../tessera/node_modules/playwright');
const pwModule = await import(join(PW, "index.js"));
const _electron = pwModule._electron ?? pwModule.default._electron;

export const SHOT_DIR = join(DOCS_ROOT, 'content/media');
export const TOUR_DIR = join(DOCS_ROOT, 'content/tour/media');

const GIT_ENV = {
  GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1',
  GIT_AUTHOR_NAME: 'Northlight Demo', GIT_AUTHOR_EMAIL: '',
  GIT_COMMITTER_NAME: 'Northlight Demo', GIT_COMMITTER_EMAIL: '',
};
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const git = (cwd, ...args) => execFileSync('git', args, { cwd, env: { ...process.env, ...GIT_ENV }, encoding: 'utf8' });

/** Builds a fresh vault with Git history under WORK and returns its path. */
export function freshVault(name) {
  const parent = join(WORK, 'vaults', name);
  const dir = join(parent, 'Northlight');
  rmSync(parent, { recursive: true, force: true });
  mkdirSync(parent, { recursive: true });
  execFileSync('bash', [join(DOCS_ROOT, 'demo-vault/build_history.sh'), dir], { stdio: 'ignore' });
  return dir;
}

/** Leaves uncommitted changes (one edited note, one new note) so the Git pane has something to show. */
export function makeDirty(dir) {
  const p = join(dir, 'Recipes/House blend.md');
  let t = readFileSync(p, 'utf8');
  t = t.replace('Target a drop temperature of 208 C at about 11:30 minutes.', 'Target a drop temperature of 207 C at about 11:15 minutes.');
  writeFileSync(p, t);
  writeFileSync(join(dir, 'Meetings/Cupping evening.md'), '---\ntype: meeting\ndate: 2026-12-12\ntags:\n  - meeting\n  - tasting\n---\n\n# Cupping evening\n\nGuest tasting for the [[Holiday blend]]. Prepare the [[Cupping protocol]] sheets.\n');
}

export function freshProfile(name) {
  const dir = join(WORK, 'profiles', name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  return dir;
}

/** Profiles isolate recordings from the installed app's settings and recent vaults. */
export async function launch(vault, { scheme = 'light', width = 1440, height = 900, startScreen = false, waitForAttachment = true } = {}) {
  const userData = freshProfile(`ud-${Date.now()}`);
  const env = { ...process.env, ...GIT_ENV, TESSERA_TEST_VAULT: vault, TESSERA_TEST_PICK_FOLDER: vault };
  if (startScreen) {
    delete env.TESSERA_TEST_VAULT;
    env.TESSERA_TEST_PICK_FOLDER = vault;
  }
  const opts = { executablePath: BINARY, args: [`--user-data-dir=${userData}`], env, timeout: 90_000 };
  const app = await _electron.launch(opts);
  try {
    const page = await app.firstWindow();
    await page.context().route(/^https?:/, route => route.abort());
    await page.waitForSelector(startScreen ? '.start' : '.ws-root', { timeout: 60_000 });
    if (!startScreen) await page.waitForFunction(() => !!window.__tessera);
    await app.evaluate(({ BrowserWindow }, [w, h]) => { const win = BrowserWindow.getAllWindows()[0]; win.setPosition(0, 40); win.setContentSize(w, h); }, [width, height]);
    await sleep(800);
    // The metadata index builds in the background; wait until it resolves an attachment by name.
    if (!startScreen && waitForAttachment) await page.waitForFunction(() => window.__tessera.metadata.resolve('roast-curve.png', 'x.md') !== null, null, { timeout: 60_000 });
    await sleep(1500);
    await page.emulateMedia({ colorScheme: scheme });
    if (!startScreen) {
      await setSkin(page);
      await setScheme(page, scheme);
    }
    page.setDefaultTimeout(15_000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    return { app, page, errors };
  } catch (error) {
    await app.close();
    throw error;
  }
}

export async function setSkin(page) {
  await page.evaluate(() => window.__tessera.settings.set("appearance", "themeName", "builtin:mosaic"));
  await sleep(2000);
  await page.waitForFunction(() => document.documentElement.dataset.layoutStartScreen === "mosaic");
}

export async function setScheme(page, scheme) {
  await page.evaluate(() => window.__tessera.commands.execute('theme:use-system'));
  await page.emulateMedia({ colorScheme: scheme });
  await page.waitForFunction((t) => document.documentElement.classList.contains(`theme-${t}`), scheme);
  await sleep(400);
}

export const run = (page, cmd) => page.evaluate((c) => window.__tessera.commands.execute(c), cmd);
export const openFile = (page, path, { mode, target } = {}) =>
  page.evaluate(([p, m, t]) => window.__tessera.workspace.openFile(p, { target: t || undefined, state: m ? { mode: m } : undefined }), [path, mode ?? '', target ?? '']);
export const reveal = (page, pane) => page.evaluate((p) => window.__tessera.workspace.revealPane(p), pane);

/** Clears focus artifacts (caret, hover, open popups) so a capture has no half-states. */
export async function settle(page, ms = 700) {
  await page.evaluate(() => { if (!document.querySelector('.suggest, .modal, .modal-settings, .menu') && document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
  await page.mouse.move(1430, 890);
  await page.evaluate(() => { document.querySelectorAll('.cm-cursor, .cm-cursorLayer').forEach((e) => { e.style.visibility = 'hidden'; }); });
  await sleep(ms);
}

export function pngSizeKB(p) { return Math.round(statSync(p).size / 1024); }

/** Capture stays inside the app page. */
export async function shot(page, name, { clip, hideCaret = true, dir = SHOT_DIR } = {}) {
  mkdirSync(dir, { recursive: true });
  if (hideCaret) await page.addStyleTag({ content: '.cm-cursor, .cm-dropCursor { visibility: hidden !important; } .cm-cursorLayer { visibility: hidden !important; }' }).catch(() => {});
  await sleep(500);
  await page.waitForFunction(() => window.__tessera.settings.store.appearance.themeName === 'builtin:mosaic' && document.documentElement.dataset.layoutStartScreen === 'mosaic');
  const out = join(dir, `${name}.png`);
  await page.screenshot({ path: out, ...(clip ? { clip } : {}) });
  return out;
}

export async function shrinkToLimit(file, limitKB = 600) {
  const input = readFileSync(file);
  const metadata = await sharp(input).metadata();
  if (metadata.width !== 2880 || metadata.height !== 1800) throw new Error(`Wrong screenshot dimensions: ${metadata.width}x${metadata.height}`);
  await sharp(input).png({ compressionLevel: 9, palette: true, quality: 95, colours: 256, dither: 0 }).toFile(file);
  if (statSync(file).size > limitKB * 1024) throw new Error(`Screenshot exceeds ${limitKB} KB: ${file}`);
  return { kb: pngSizeKB(file), w: metadata.width };
}

export { mkdirSync, existsSync, readdirSync, cpSync, join };
