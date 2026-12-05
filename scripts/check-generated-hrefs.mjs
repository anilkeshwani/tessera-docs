import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { resolve, dirname, join, extname, relative, sep } from 'node:path';

const root=resolve(process.argv[2] ?? 'public');
const html=(dir)=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?html(join(dir,e.name)):e.name.endsWith('.html')?[join(dir,e.name)]:[]);
const failures=[];
let checked=0;
for(const file of html(root)) {
  for(const match of readFileSync(file,'utf8').matchAll(/\bhref\s*=\s*["']([^"']*)["']/gi)) {
    const href=match[1].replaceAll('&amp;','&');
    if(!href || href.startsWith('#') || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href))continue;
    checked++;
    const path=decodeURIComponent(href.split(/[?#]/)[0]);
    const target=resolve(dirname(file),path);
    const candidates=[target,join(target,'index.html'),...(!extname(target)?[target+'.html']:[])];
    if(path.startsWith('/') || !(target===root || target.startsWith(root+sep)) || !candidates.some(p=>existsSync(p)&&statSync(p).isFile()))failures.push(`${relative(root,file)}: ${href}`);
  }
}
failures.forEach(f=>console.error(f));
console.log(`${checked} relative href targets checked; ${failures.length} failures.`);
if(failures.length)process.exitCode=1;
