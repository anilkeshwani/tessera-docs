// Shared helpers for the Northlight media scripts. Configuration comes from environment variables:
//   TESSERA_APP_BINARY  path to Tessera.app/Contents/MacOS/Tessera (required)
//   PLAYWRIGHT_DIR      path to a node_modules/playwright package (required)
//   MEDIA_WORK          scratch folder for vault copies, profiles and raw recordings (default: $TMPDIR/tessera-media)
//   DOCS_ROOT           docs repository root (default: two levels above this folder)
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync, statSync, existsSync, renameSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const HERE = dirname(fileURLToPath(import.meta.url));
export const DOCS_ROOT = resolve(process.env.DOCS_ROOT ?? join(HERE, '..', '..'));
export const WORK = resolve(process.env.MEDIA_WORK ?? join(tmpdir(), 'tessera-media'));
export const BINARY = process.env.TESSERA_APP_BINARY;
const PW = process.env.PLAYWRIGHT_DIR;
if (!BINARY || !PW) throw new Error('Set TESSERA_APP_BINARY and PLAYWRIGHT_DIR (see demo-vault/scripts/README.md)');
const pwModule = await import(join(PW, "index.js"));
const _electron = pwModule._electron ?? pwModule.default._electron;

export const SHOT_DIR = join(DOCS_ROOT, 'content/0.1/media');
export const TOUR_DIR = join(DOCS_ROOT, 'content/tour/media');

const GIT_ENV = {
  GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1',
  GIT_AUTHOR_NAME: 'Northlight Demo', GIT_AUTHOR_EMAIL: 'demo@example.com',
  GIT_COMMITTER_NAME: 'Northlight Demo', GIT_COMMITTER_EMAIL: 'demo@example.com',
};
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const git = (cwd, ...args) => execFileSync('git', args, { cwd, env: { ...process.env, ...GIT_ENV }, encoding: 'utf8' });

/** Builds a fresh vault with Git history under WORK and returns its path. `dirty` adds uncommitted edits for the Git pane. */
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

/** Launches the packaged app on `vault`. `video` records the window at 1280x800; otherwise the content size is 1440x900. */
export async function launch(vault, { video = null, scheme = 'light', width = 1440, height = 900, startScreen = false, waitForAttachment = true } = {}) {
  const userData = freshProfile(`ud-${Date.now()}`);
  const env = { ...process.env, ...GIT_ENV, TESSERA_TEST_VAULT: vault };
  if (startScreen) {
    delete env.TESSERA_TEST_VAULT;
    env.TESSERA_TEST_PICK_FOLDER = dirname(vault);
  }
  const opts = { executablePath: BINARY, args: [`--user-data-dir=${userData}`], env, timeout: 90_000 };
  if (video) { mkdirSync(video, { recursive: true }); opts.recordVideo = { dir: video, size: { width, height } }; }
  const app = await _electron.launch(opts);
  try {
    const page = await app.firstWindow();
    await page.waitForSelector(startScreen ? '.start' : '.ws-root', { timeout: 60_000 });
    if (!startScreen) await page.waitForFunction(() => !!window.__tessera);
    await app.evaluate(({ BrowserWindow }, [w, h]) => { const win = BrowserWindow.getAllWindows()[0]; win.setPosition(0, 40); win.setContentSize(w, h); }, [width, height]);
    await sleep(800);
    // The metadata index builds in the background; wait until it resolves an attachment by name.
    if (!startScreen && waitForAttachment) await page.waitForFunction(() => window.__tessera.metadata.resolve('roast-curve.png', 'x.md') !== null, null, { timeout: 60_000 });
    await sleep(1500);
    await page.emulateMedia({ colorScheme: scheme });
    if (!startScreen) await setScheme(page, scheme);
    page.setDefaultTimeout(15_000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    return { app, page, errors };
  } catch (error) {
    await app.close();
    throw error;
  }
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

/** Saves a screenshot and downscales it with sips until it is under the size limit (600 KB). */
export async function shot(page, name, { clip, hideCaret = true, dir = SHOT_DIR } = {}) {
  mkdirSync(dir, { recursive: true });
  if (hideCaret) await page.addStyleTag({ content: '.cm-cursor, .cm-dropCursor { visibility: hidden !important; } .cm-cursorLayer { visibility: hidden !important; }' }).catch(() => {});
  await sleep(500);
  const out = join(dir, `${name}.png`);
  await page.screenshot({ path: out, ...(clip ? { clip } : {}) });
  return out;
}

export function shrinkToLimit(file, limitKB = 600) {
  let kb = pngSizeKB(file);
  let w = Number(execFileSync('sips', ['-g', 'pixelWidth', file], { encoding: 'utf8' }).match(/pixelWidth: (\d+)/)[1]);
  while (kb > limitKB && w > 1000) {
    w = Math.round(w * 0.88);
    execFileSync('sips', ['--resampleWidth', String(w), file], { stdio: 'ignore' });
    kb = pngSizeKB(file);
  }
  return { kb, w };
}

/** Closes the app and moves the single recorded video to `dest`. */
export async function finishVideo(app, page, videoDir, dest) {
  const v = page.video();
  await app.close();
  const path = await v.path();
  mkdirSync(dirname(dest), { recursive: true });
  renameSync(path, dest);
  return dest;
}
export { mkdirSync, existsSync, readdirSync, cpSync, join };
