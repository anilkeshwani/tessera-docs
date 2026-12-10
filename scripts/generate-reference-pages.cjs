// Regenerates the command and keymap reference pages (commands.md, tessera-keymap.md and
// obsidian-keymap.md) from a Tessera checkout. The checkout is only read.
// Usage:
//   node scripts/generate-reference-pages.cjs --tessera TESSERA_DIR --out OUT_DIR [--pages PAGES_DIR] [--version X.Y.Z]
// --pages is the folder with the current pages, which supply the page heads, section intros, group
// names and the Related trailer (default: content/reference in this repository).
// --version defaults to the documentedVersion in quartz/release.ts.
// Writes the three pages and counts.json into OUT_DIR. To update the site, pass content/reference as
// OUT_DIR after reading the diff. See "Regenerate the reference pages" in README.md.
const fs = require('fs');
const path = require('path');
const { createLoader } = require('./load-tessera-typescript.cjs');
const { collectCommands } = require('./list-tessera-commands.cjs');

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i];
    if (!/^--(tessera|out|pages|version)$/.test(key) || argv[i + 1] === undefined) throw new Error(`Unexpected argument ${key}. Usage: --tessera TESSERA_DIR --out OUT_DIR [--pages PAGES_DIR] [--version X.Y.Z]`);
    out[key.slice(2)] = argv[i + 1];
  }
  if (!out.tessera || !out.out) throw new Error('--tessera TESSERA_DIR and --out OUT_DIR are required');
  return out;
}
const args = parseArgs(process.argv.slice(2));
const ROOT = path.resolve(args.tessera);
const OUT = path.resolve(args.out);
const DOCS = path.resolve(args.pages ?? path.join(__dirname, '..', 'content', 'reference'));
const VERSION = args.version ?? /documentedVersion\s*=\s*"([^"]+)"/.exec(fs.readFileSync(path.join(__dirname, '..', 'quartz', 'release.ts'), 'utf8'))?.[1];
if (!VERSION) throw new Error('Pass --version: quartz/release.ts has no documentedVersion');
const { loadTS } = createLoader(ROOT);
const inv = collectCommands(ROOT);
fs.mkdirSync(OUT, { recursive: true });

// ---- parse the current pages: section order, section intros, old group of each id, front matter and trailer
function parsePage(file) {
  const text = fs.readFileSync(path.join(DOCS, file), 'utf8');
  const lines = text.split('\n');
  const sections = []; let cur = null; const head = [];
  for (const l of lines) {
    const m = l.match(/^## (.*)$/);
    if (m) { cur = { title: m[1], lines: [] }; sections.push(cur); continue; }
    (cur ? cur.lines : head).push(l);
  }
  return { head, sections };
}
const cmdPage = parsePage('commands.md');
const oldGroup = {}; const oldRow = {};
for (const s of cmdPage.sections) for (const l of s.lines) { const m = l.match(/^\| `([^`]+)` \| (.*?) \| (.*?) \|$/); if (m && m[1] !== 'Command ID') { oldGroup[m[1]] = s.title; oldRow[m[1]] = [m[2], m[3]]; } }
const INTRO_FIXES = [['reset layout to theme default', 'reset layout to theme settings']];
const intros = {}; // section title -> prose lines (not table rows, not blank edges)
for (const s of cmdPage.sections) { intros[s.title] = s.lines.filter((l) => !l.startsWith('|')).join('\n').trim(); for (const [a, b] of INTRO_FIXES) intros[s.title] = intros[s.title].replace(a, b); }

// ---- commands
const commands = inv.commands.map((c) => ({ ...c }));
const byId = new Map(commands.map((c) => [c.id, c]));

const NEW_GROUP_BY_PREFIX = [['diagrams:', 'Diagrams'], ['pdf:', 'PDF'], ['encryption:', 'Encryption'], ['canvas:', 'Canvas'], ['read-aloud:', 'Notes workflow'], ['export:', 'Notes workflow']];
const NEW_GROUP_EXACT = { 'home:open': 'Navigation', 'remote:open-vault': 'Window', 'tasks:open': 'Sidebars and panes', 'editor:shrink-selection': 'Editor' };
function groupOf(id) {
  if (oldGroup[id]) return oldGroup[id];
  if (NEW_GROUP_EXACT[id]) return NEW_GROUP_EXACT[id];
  if (id.startsWith('tasks:')) return 'Tasks';
  for (const [p, g] of NEW_GROUP_BY_PREFIX) if (id.startsWith(p)) return g;
  if (id.startsWith('editor:find') || id.startsWith('editor:replace')) return 'Search';
  if (id.startsWith('editor:')) return 'Editor';
  throw new Error('no group for ' + id);
}
const ORDER = ['File explorer', 'Navigation', 'General', 'Window', 'Sidebars and panes', 'Appearance', 'Attachments', 'Notes workflow', 'Databases', 'Canvas', 'Diagrams', 'Editor', 'Search', 'Git', 'Graph', 'PDF', 'Tasks', 'Encryption', 'Tabs and panes'];
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const grouped = new Map(ORDER.map((g) => [g, []]));
for (const c of commands) { const g = groupOf(c.id); if (!grouped.has(g)) throw new Error('unknown group ' + g); grouped.get(g).push(c); }
for (const list of grouped.values()) list.sort((a, b) => cmp(a.id, b.id));

// Notes beyond "Hidden from the palette", each checked against the source.
const DESKTOP_ONLY = new Set(['plugins:open-folder', 'snippets:open-folder', 'themes:open-folder', 'remote:open-vault', 'read-aloud:measure-engines']);
function notesOf(c) {
  const n = [];
  if (c.hidden) n.push('Hidden from the palette');
  if (DESKTOP_ONLY.has(c.id)) n.push('Desktop app only');
  return n.join('. ');
}

// ---- section intro text for sections that exist only at 0.6.0 (the others keep the text of the current page)
const NEW_INTROS = {
  Diagrams: 'These commands act on the diagram tab that has focus, except Create new diagram, which works anywhere.',
  PDF: 'The PDF reader commands act on an open PDF tab. PDF: include PDFs in vault search (on or off) works without one.',
  Tasks: 'Set due date, set scheduled date, set status, cycle priority and toggle done act on the task at the cursor. Tasks: open pane is listed under Sidebars and panes.',
  Encryption: 'Encrypt this note and Remove encryption from this note act on the current note. Unlock, Change password and Make a new recovery key act on the lock of the current file, or ask you to choose a locked folder or note.',
};

function renderCommands() {
  const out = [];
  const page = cmdPage;
  out.push(page.head.join('\n').replace(/0\.2\.\d/g, VERSION).replace(/\n+$/, ''));
  for (const g of ORDER) {
    const list = grouped.get(g); if (!list.length) continue;
    out.push('', `## ${g}`, '');
    const intro = intros[g] ?? NEW_INTROS[g];
    if (intro) out.push(intro, '');
    out.push('| Command ID | Name | Notes |', '| --- | --- | --- |');
    for (const c of list) out.push(`| \`${c.id}\` | ${c.name} | ${notesOf(c)} |`);
  }
  // trailer: sections after the last generated group in the current page (Related and the source links)
  const rel = page.sections.find((s) => s.title === 'Related');
  out.push('', '## Related', ...rel.lines);
  return out.join('\n').replace(/\n+$/, '') + '\n';
}
fs.writeFileSync(path.join(OUT, 'commands.md'), renderCommands());

// ---- keymaps
const ROOT_KB = 'src/core/keybindings';
const { DEFAULT_KEYBINDINGS } = loadTS(`${ROOT_KB}/defaults.ts`);
const { presetRules } = loadTS(`${ROOT_KB}/presets.ts`);
const { resolveRules } = loadTS(`${ROOT_KB}/engine.ts`);
const { parseSequence } = loadTS(`${ROOT_KB}/keys.ts`);

const KEY_TEXT = { enter: 'Enter', escape: 'Esc', tab: 'Tab', space: 'Space', backspace: 'Backspace', delete: 'Delete', insert: 'Insert', home: 'Home', end: 'End', pageup: 'PageUp', pagedown: 'PageDown', up: 'Up', down: 'Down', left: 'Left', right: 'Right' };
function chordLabel(c, os) {
  const key = KEY_TEXT[c.key] ?? (/^[a-z]$/.test(c.key) || /^f\d+$/.test(c.key) ? c.key.toUpperCase() : c.key);
  const mods = os === 'mac' ? [c.ctrl && 'Ctrl', c.shift && 'Shift', c.alt && 'Option', c.meta && 'Cmd'] : [c.ctrl && 'Ctrl', c.shift && 'Shift', c.alt && 'Alt', c.meta && (os === 'windows' ? 'Win' : 'Super')];
  return [...mods.filter(Boolean), key].join('+').replace(/\\/g, '&#92;');
}
function seqHtml(seq, os) {
  const chords = parseSequence(seq, os);
  return chords.map((c) => `<kbd>${chordLabel(c, os)}</kbd>`).join(' then ');
}
const OSES = ['mac', 'windows', 'linux'];
// Commands outside the built-in prefixes keep the `hotkeys` of their registration (the extension layer).
// Only the Git diff navigation commands declare any; the scan below fails if another source file starts to.
const { isBuiltinCommand } = loadTS('src/core/keybindings/builtin.ts');
function extensionRules() {
  const rules = [];
  const gitSrc = fs.readFileSync(path.join(ROOT, 'src/features/git/feature.tsx'), 'utf8');
  for (const m of gitSrc.matchAll(/changeNav\('([a-z-]+:[a-z-]+)',[^\n]*\[\{ modifiers: \[([^\]]*)\], key: '([^']+)' \}\]\)/g)) {
    const mods = m[2].split(',').map((s) => s.trim().replace(/'/g, '')).filter(Boolean);
    if (!isBuiltinCommand(m[1])) rules.push({ key: [...mods, m[3]].join('+'), command: m[1] });
  }
  return rules;
}
function checkHotkeyDeclarations() {
  const walk = (d, o = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p, o); else if (/\.tsx?$/.test(e.name)) o.push(p); } return o; };
  for (const f of walk(path.join(ROOT, 'src'))) {
    if (/customize\/plugins|core\/commands\.ts|pluginApi\.ts|keybindings\//.test(f)) continue;
    const t = fs.readFileSync(f, 'utf8');
    if (/hotkeys: \[/.test(t) && !/lazyFeatures\.ts|panes\/search\/index\.tsx/.test(f)) console.error('note: hotkeys declared in', path.relative(ROOT, f));
  }
}
checkHotkeyDeclarations();
function resolveAll(preset) {
  const layers = [{ source: 'default', rules: DEFAULT_KEYBINDINGS }];
  if (preset) layers.push({ source: 'preset', rules: presetRules(preset) });
  layers.push({ source: 'extension', rules: extensionRules() });
  const res = {};
  for (const os of OSES) { const r = resolveRules(layers, os); if (r.issues.length) throw new Error(JSON.stringify(r.issues)); res[os] = r.bindings; }
  return res;
}
const esc = (s) => s.replace(/\|/g, '\\|');
function keymapRows(res, c) {
  const per = {}; const whens = [];
  for (const os of OSES) {
    per[os] = {};
    for (const b of res[os]) if (b.command === c.id) { const w = b.when ?? ''; (per[os][w] ||= []).push(seqHtml(b.key, os)); if (!whens.includes(w)) whens.push(w); }
  }
  if (!whens.length) return [`| ${c.name} (\`${c.id}\`) | Unbound | Unbound | Unbound |  |`];
  return whens.map((w) => `| ${c.name} (\`${c.id}\`) | ${OSES.map((os) => (per[os][w] ? per[os][w].join('<br />') : 'Unbound')).join(' | ')} | ${w ? '`' + esc(w) + '`' : ''} |`);
}
let bindingCount = {};
function renderKeymap(file, preset) {
  const page = parsePage(file);
  const res = resolveAll(preset);
  bindingCount[file] = Object.fromEntries(OSES.map((os) => [os, res[os].length]));
  let head = page.head.join('\n').replace(/0\.2\.\d/g, VERSION).replace(/\n+$/, '');
  // The page text already carries these sentences once the page has been regenerated, so add them only when missing.
  const FOCUS_NOTE = ' `editorFocus` means focus is inside an editor. `explorerFocus`, `canvasFocus` and `diagramFocus` mean focus is in the file explorer, a canvas or a diagram.';
  if (!head.includes(FOCUS_NOTE.trim())) head = head.replace('and `activeViewType` identifies the active view.', 'and `activeViewType` identifies the active view.' + FOCUS_NOTE);
  head = head.replace('Unbound commands appear with no key.', 'Commands without a binding show Unbound.');
  const out = [head];
  for (const g of ORDER) {
    const list = grouped.get(g); if (!list.length) continue;
    out.push('', `## ${g}`, '', '| Command | macOS | Windows | Linux | When |', '| --- | --- | --- | --- | --- |');
    for (const c of list) out.push(...keymapRows(res, c));
  }
  for (const s of page.sections) if (!ORDER.includes(s.title)) out.push('', `## ${s.title}`, ...s.lines.join('\n').replace(/\n+$/, '').split('\n'));
  // bindings whose command is not in the list would be silently missing
  const known = new Set(commands.map((c) => c.id));
  for (const os of OSES) for (const b of res[os]) if (!known.has(b.command)) console.error('WARNING binding for unlisted command', b.command);
  return out.join('\n').replace(/\n+$/, '') + '\n';
}
fs.writeFileSync(path.join(OUT, 'tessera-keymap.md'), renderKeymap('tessera-keymap.md', null));
fs.writeFileSync(path.join(OUT, 'obsidian-keymap.md'), renderKeymap('obsidian-keymap.md', 'obsidian'));
fs.writeFileSync(path.join(OUT, 'counts.json'), JSON.stringify({ commands: commands.length, bindings: bindingCount }, null, 1));
console.log(JSON.stringify({ commands: commands.length, bindings: bindingCount }));
