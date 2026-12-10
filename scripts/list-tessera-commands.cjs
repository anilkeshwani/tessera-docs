// Collects every built-in command (id, name, hidden) from a Tessera checkout, read only.
// Usage: node scripts/list-tessera-commands.cjs TESSERA_DIR
// Prints one line per command: id | name | H when hidden | source file and line.
const fs = require('fs');
const path = require('path');
const { createLoader } = require('./load-tessera-typescript.cjs');

function collectCommands(ROOT) {
  const rd = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
  const { ts, loadTS } = createLoader(ROOT);
  function walk(d, out = []) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p, out); else if (/\.tsx?$/.test(e.name)) out.push(p); } return out; }

  const idRe = /^[a-z][a-z-]*:[a-z0-9-]+$/;
  const found = new Map(); // id -> {name, hidden, from}
  function add(id, name, hidden, from) {
    const prev = found.get(id);
    if (!prev) found.set(id, { id, name, hidden: !!hidden, from: [from] });
    else { if ((prev.name === undefined || String(prev.name).startsWith('?')) && name !== undefined && !String(name).startsWith('?')) prev.name = name; else if (name !== undefined && !String(name).startsWith('?') && name !== prev.name && !String(prev.name).startsWith('?')) (prev.conflicts ||= []).push(name); prev.hidden = prev.hidden || !!hidden; prev.from.push(from); }
  }

  // 1. Static registrations: object literals { id, name }, calls cmd('id', 'name') and editor helpers ec('id', 'name').
  const files = [...walk(ROOT + '/src'), ...walk(ROOT + '/electron')];
  for (const f of files) {
    if (/keybindings\/(defaults|presets)\.ts$/.test(f) || /graph\/presets\.ts$/.test(f)) continue; // key tables and graph preset ids, not commands
    const src = fs.readFileSync(f, 'utf8');
    const sf = ts.createSourceFile(f, src, ts.ScriptTarget.Latest, true, f.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const rel = path.relative(ROOT, f);
    const line = (n) => rel + ':' + (sf.getLineAndCharacterOfPosition(n.getStart()).line + 1);
    const lit = (v) => (v && ts.isStringLiteralLike(v) ? v.text : null);
    (function visit(n) {
      if (ts.isObjectLiteralExpression(n)) {
        const props = {}; for (const p of n.properties) if (ts.isPropertyAssignment(p) && ts.isIdentifier(p.name)) props[p.name.text] = p.initializer;
        const id = lit(props.id);
        if (id && idRe.test(id) && props.name) add(id, lit(props.name) ?? '?' + props.name.getText().slice(0, 60), props.hidden && props.hidden.getText() === 'true', line(n));
      }
      if (ts.isCallExpression(n) || ts.isArrayLiteralExpression(n)) {
        const a = ts.isCallExpression(n) ? [...n.arguments] : [...n.elements];
        const callee = ts.isCallExpression(n) ? n.expression.getText() : '';
        const s0 = lit(a[0]), s1 = lit(a[1]);
        if (s0 && s1 !== null) {
          if (idRe.test(s0)) add(s0, s1, false, line(n));
          else if ((callee === 'ec' || callee === 'panelCommand') && /^[a-z][a-z0-9-]*$/.test(s0)) {
            const opts = a.find((x) => ts.isObjectLiteralExpression(x));
            const hid = !!opts && opts.properties.some((p) => ts.isPropertyAssignment(p) && p.name.getText() === 'hidden' && p.initializer.getText() === 'true');
            add('editor:' + s0, s1, hid, line(n));
          }
        }
      }
      ts.forEachChild(n, visit);
    })(sf);
  }

  // 2. Names of the lazy features' commands (kept equal to the real registrations by a unit test).
  const FT = loadTS('src/features/featureText.ts').COMMAND_NAMES;
  for (const [id, name] of Object.entries(FT)) add(id, name, false, 'featureText.ts');

  // 3. Hidden flags in the lazy manifests.
  const lazy = rd('src/features/lazyFeatures.ts');
  for (const m of lazy.matchAll(/\{ id: '([a-z-]+:[a-z0-9-]+)'[^}\n]*hidden: true/g)) add(m[1], undefined, true, 'lazyFeatures.ts hidden');

  // 4. Generated commands.
  const core = rd('src/features/core/coreCommands.ts');
  for (let n = 1; n <= 3; n++) add(`workspace:focus-group-${n}`, `Focus tab group ${n}`, true, 'coreCommands.ts');
  for (let n = 1; n <= 8; n++) add(`workspace:goto-tab-${n}`, `Go to tab #${n}`, true, 'coreCommands.ts');
  for (const d of ['next', 'previous']) add(`workspace:move-tab-${d}-group`, `Move tab into ${d} group`, false, 'coreCommands.ts');
  for (const d of ['left', 'right', 'up', 'down']) add(`workspace:focus-${d}`, `Focus on tab group ${d === 'up' ? 'above' : d === 'down' ? 'below' : `to the ${d}`}`, false, 'coreCommands.ts');
  for (let n = 1; n <= 6; n++) add(`editor:set-heading-${n}`, `Set heading ${n}`, false, 'editor/commands.ts');
  for (const d of ['up', 'down']) add(`file-explorer:move-item-${d}`, `Move selected file or folder ${d} in manual order`, false, 'explorerManual.ts');
  const tableSrc = rd('src/editor/live/table.ts') || '';
  const tablesText = fs.existsSync(ROOT + '/src/editor/live/table.tsx') ? rd('src/editor/live/table.tsx') : tableSrc;
  const tb = tablesText.match(/export const tableActions = \[([\s\S]*?)\] as const/)[1];
  for (const m of tb.matchAll(/\['([a-z-]+)', '([^']+)'\]/g)) add(`editor:table-${m[1]}`, `Table: ${m[2].toLowerCase()}`, false, 'tableCommands.tsx');
  const { LAYOUT_OPTIONS } = loadTS('src/core/skin/layout.ts');
  const { LAYOUT_LABELS } = loadTS('src/features/customize/themes/layoutLabels.ts');
  for (const key of Object.keys(LAYOUT_OPTIONS)) {
    const c = LAYOUT_LABELS[key].command;
    if (c && LAYOUT_OPTIONS[key].length === 2) add(`appearance:layout-${key}`, `Appearance: ${c}`, false, 'themes/controller.ts');
  }
  // appearance:layout-reset is a literal object in controller.ts and is found by step 1.
  // Periodic notes: the daily set is registered in daily/index.tsx, the rest by periodCommands.ts (same naming as lazyFeatures.ts).
  for (const [i, P] of ['Dai', 'Week', 'Month', 'Quarter', 'Year'].entries()) {
    const p = P.toLowerCase();
    if (i) {
      for (const [id, name] of [['this', `this ${p}'s note`], ['previous', `previous ${p}ly note`], ['next', `next ${p}ly note`]]) add(`daily-notes:open-${id}-${p}`, `${P}ly notes: Open ${name}`, false, 'periodCommands.ts');
    }
  }
  for (const [id, name] of [['today', "today's daily note"], ['yesterday', "yesterday's daily note"], ['tomorrow', "tomorrow's daily note"], ['previous', 'previous daily note'], ['next', 'next daily note']]) add(`daily-notes:open-${id}`, `Daily notes: Open ${name}`, false, 'daily/index.tsx');
  for (const [id, name] of [['apply', 'apply preset...'], ['save', 'save current settings as preset'], ['next', 'next preset'], ['previous', 'previous preset']]) add(`graph:preset-${id}`, `Graph: ${name}`, false, 'graph/feature.tsx');

  for (const [id, name] of Object.entries(FT)) found.get(id).name = name; // the palette names in featureText.ts win over helper-call arguments
  found.get('app:reveal-in-finder').name = 'Reveal file in Finder'; // macOS name; other platforms read 'Show file in the system file manager' (coreCommands.ts)
  const commands = [...found.values()];

  return { commands, found };
}

module.exports = { collectCommands };

if (require.main === module) {
  const root = process.argv[2];
  if (!root) {
    console.error('Usage: node scripts/list-tessera-commands.cjs TESSERA_DIR');
    process.exit(2);
  }
  const { commands } = collectCommands(path.resolve(root));
  for (const c of commands.sort((a, b) => (a.id < b.id ? -1 : 1))) console.log([c.id, c.name, c.hidden ? 'H' : '', c.from.join(',')].join(' | '));
}
