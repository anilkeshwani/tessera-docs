import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, join, extname, relative, sep } from 'node:path';

const root = resolve(process.argv[2] ?? 'public');
const walk = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const path = join(directory, entry.name);
  return entry.isDirectory() ? walk(path) : path.endsWith('.html') ? [path] : [];
});
const missing = new Set();
let checked = 0;
for (const file of walk(root)) {
  for (const match of readFileSync(file, 'utf8').matchAll(/\bhref\s*=\s*["']([^"']*)["']/gi)) {
    const href = match[1].replaceAll('&amp;', '&');
    if (!href || href.startsWith('#') || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) continue;
    checked++;
    const pathname = decodeURIComponent(href.split(/[?#]/, 1)[0]);
    const target = pathname.startsWith('/') ? resolve(root, `.${pathname}`) : resolve(dirname(file), pathname);
    const candidates = [target, join(target, 'index.html')];
    if (!extname(target)) candidates.push(`${target}.html`);
    const insideRoot = target === root || target.startsWith(root + sep);
    if (!insideRoot || !candidates.some((path) => existsSync(path) && statSync(path).isFile())) {
      missing.add(`${relative(root, file)}: ${href}`);
    }
  }
}
for (const link of [...missing].sort()) console.error(link);
console.log(`Checked ${checked} internal hrefs; ${missing.size} missing targets.`);
process.exitCode = missing.size ? 1 : 0;
