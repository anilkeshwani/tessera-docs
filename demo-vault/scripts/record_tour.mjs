import { freshVault, launch, openFile, sleep, TOUR_DIR, WORK, git, join, run, makeDirty } from './lib.mjs';
import { statSync, mkdirSync, rmSync, copyFileSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { checkEncoder, startScreencast, encodeScreencast } from './tour-screencast.mjs';
import { CURSOR, human } from './tour-actions.mjs';

const ffmpeg = process.env.FFMPEG_BINARY ?? '/opt/homebrew/bin/ffmpeg';
checkEncoder(ffmpeg);
const only = process.env.ONLY?.split(',');
const switchNote = async (h, name) => {
  await h.key('Meta+p', 300);
  await h.type(name, 55);
  await h.pause(700);
  await h.key('Enter', 1200);
};
const stops = {
  async 'first-vault'(page, h) {
    await h.pause(1800);
    await h.command('Switch vault');
    await page.waitForSelector('.start');
    await h.pause(900);
    await h.click(page.getByRole('button', { name: 'Open folder as vault', exact: true }));
    await page.waitForSelector('.ws-root');
    await h.pause(1800);
    await h.mark('01-opened-northlight');
    await switchNote(h, 'House blend');
    await h.click(page.locator('.pp-header').first());
    await h.pause(1800);
    await h.mark('02-recipe');
    await switchNote(h, '2026-12-04');
    await h.pause(2000);
    await h.mark('03-daily-note');
    await switchNote(h, 'roastery-planning');
    await h.pause(2800);
    await h.mark('04-canvas');
  },
  async 'writing-and-linking'(page, h) {
    await h.pause(1800);
    await h.key('Meta+k', 100); await h.key('m', 500);
    await h.click('.cm-content', { dx: 120, dy: 100 });
    await h.key('Meta+ArrowDown', 200);
    await h.type('\n\n## Sample request\n\nSupplier: [[Harbor', 45);
    await h.pause(1200);
    await h.mark('01-link-completion');
    await h.key('Enter', 250);
    await h.key('End', 100);
    await h.type('\n\n![[Harbor coffee#Terms]]\n', 45);
    await h.pause(900);
    await h.key('Meta+k', 100); await h.key('m', 700);
    await h.move(1050, 620);
    await page.mouse.wheel(0, 1800);
    await h.pause(2200);
    await h.mark('02-linked-supplier');
    await switchNote(h, 'Harbor coffee');
    await h.click('.pp-header');
    await h.pause(2000);
    await h.mark('03-supplier-source');
  },
  async 'finding-things'(page, h) {
    await h.pause(1600);
    await switchNote(h, 'Espresso');
    await h.click('.pp-header');
    await h.mark('01-switcher-result');
    await h.key('Meta+Shift+f', 400);
    await h.type('espresso', 65);
    await h.pause(1600);
    await h.mark('02-text-search');
    for (const q of ['tag:#espresso', 'path:Recipes']) {
      await h.replace('.sr-input-field', q);
      await h.click('.sr-summary', { after: 100 });
      await h.pause(1600);
      if (!await page.locator('.sr-file').count()) throw new Error(`No results for ${q}`);
      await h.mark(q.startsWith('tag') ? '03-tag-search' : '04-folder-search');
    }
    await h.click('.cm-content', { dx: 100, dy: 100 });
    await h.key('Meta+f', 300);
    await h.click(page.getByPlaceholder('Find', { exact: true }));
    await h.type('grind', 80);
    await h.key('Enter', 700);
    await h.pause(2200);
    await h.mark('05-find-in-note');
  },
  async 'the-graph'(page, h) {
    await h.pause(1600);
    await h.command('Graph view: Open graph view');
    await page.waitForFunction(() => document.querySelector('.gr-view')?.__graph?.model?.ids.length > 20);
    await h.pause(1800);
    await h.mark('01-global-graph');
    const p = await page.evaluate(() => {
      const g = document.querySelector('.gr-view').__graph;
      const i = g.model.ids.indexOf('Suppliers/Harbor coffee.md');
      if (i < 0) throw new Error('Supplier node missing');
      const b = g.el.getBoundingClientRect();
      return { x: b.x + (g.positions[i*2]-g.cam.x)*g.cam.zoom+g.width/2, y: b.y+(g.positions[i*2+1]-g.cam.y)*g.cam.zoom+g.height/2 };
    });
    await h.move(p.x, p.y);
    await h.pause(1300);
    await page.mouse.down();
    await h.move(p.x+55, p.y-40);
    await page.mouse.up();
    await h.pause(1500);
    await h.mark('02-pinned-supplier');
    await switchNote(h, 'House blend');
    await h.command('Graph view: Open local graph');
    await h.pause(1600);
    const depth = page.getByRole('slider', { name: 'Depth', exact: true });
    await h.click(depth);
    await h.key('Home', 100);
    await h.key('ArrowRight', 1500);
    await h.mark('03-local-graph');
  },
  async databases(page, h) {
    await h.pause(2000);
    await switchNote(h, 'Supplier register');
    await h.pause(1300);
    await h.mark('01-supplier-table');
    const row = page.locator('.db-tr[data-path="Suppliers/Harbor coffee.md"]');
    await h.click(row.locator('.db-td[data-col$="bags"]'), { double: true });
    await h.key('Meta+a', 100);
    await h.type('44', 120);
    await h.key('Enter', 1800);
    await h.mark('02-edited-bags');
    await switchNote(h, 'Harbor coffee');
    await h.key('Meta+k', 100); await h.key('m', 800);
    await h.pause(1600);
    await h.mark('03-markdown-property');
    await switchNote(h, 'Recipe library');
    await h.click(page.getByText('By status', { exact: true }).first());
    await h.pause(2300);
    await h.mark('04-recipe-board');
  },
  async 'history-and-sync'(page, h, vault) {
    await h.pause(1600);
    await h.command('Git: Open source control');
    await page.waitForSelector('.gs-file');
    await h.click(page.locator('.gs-file', { hasText: 'House blend' }), { after: 1700 });
    await h.mark('01-recipe-diff');
    await h.click(page.getByRole('button', { name: 'Stage hunk', exact: true }).first(), { after: 1200 });
    await h.click('.gs-message');
    await h.type('Adjust the house roast target', 45);
    await h.key('Meta+Enter', 1600);
    await h.mark('02-committed-change');
    await h.command('Git: Show history');
    await h.pause(1800);
    await h.mark('03-history');
    await h.key('Meta+,', 500);
    await h.click('.settings-nav-item[data-tab="sync"]', { after: 1300 });
    await h.mark('04-sync-settings');
    await h.pause(2200);
  },
  async 'making-it-yours'(page, h) {
    await h.pause(2000);
    await h.key('Meta+,', 500);
    await h.click('.settings-nav-item[data-tab="appearance"]', { after: 1200 });
    await h.mark('01-mosaic-appearance');
    await h.click(page.getByRole('radio', { name: 'Dark', exact: true }), { after: 1800 });
    await h.mark('02-mosaic-dark');
    await h.click(page.getByRole('radio', { name: 'Light', exact: true }), { after: 1200 });
    await h.click(page.getByRole('button', { name: 'Accent Verdigris', exact: true }), { after: 1400 });
    const font=page.getByLabel('Text font', { exact:true });
    await font.scrollIntoViewIfNeeded();
    const b=await font.boundingBox();
    await h.move(b.x+b.width/2,b.y+b.height/2);
    await font.selectOption({index:1});
    await h.pause(1600);
    await h.mark('03-text-font');
    await h.key('Escape', 300);
    await h.key('Meta+k', 100); await h.key('Meta+s', 700);
    await h.click(page.getByRole('searchbox', { name:'Search keybindings', exact:true }));
    await h.type('Open quick switcher', 55);
    await h.pause(1600);
    await h.click(page.getByRole('button', {name:'Record keys',exact:true}), {after:400});
    await h.key('Meta+p', 1500);
    await h.mark('04-shortcut-lookup');
    await h.key('Escape',300);
  },
};

async function record(name, fn) {
  console.log(`Recording ${name}`);
  const vault=freshVault(`tour-${name}`);
  git(vault,'config','--local','user.name','Northlight Demo');
  git(vault,'config','--local','user.email','');
  git(vault,'config','--local','user.useConfigOnly','true');
  if (name==='history-and-sync') makeDirty(vault);
  // Enable the settings page before recording; no remote is configured.
  if (name==='history-and-sync') {
    mkdirSync(join(vault,'.tessera'),{recursive:true});
    writeFileSync(join(vault,'.tessera/settings.json'),JSON.stringify({features:{sync:true}}));
  }
  const directory=join(WORK,'video-raw',name);
  rmSync(directory,{recursive:true,force:true});
  mkdirSync(directory,{recursive:true});
  const {app,page,errors}=await launch(vault,{width:1280,height:800});
  let recording;
  try {
    const initial=name==='writing-and-linking'?'Daily/2026-12-04.md':name==='making-it-yours'?'Reading/Roastery reading list.md':name==='finding-things'?'Recipes/House blend.md':'Northlight.md';
    await openFile(page,initial,{mode:'live'});
    await sleep(1200);
    await page.evaluate(CURSOR);
    await page.mouse.move(900,600);
    const h=human(page,directory);
    await h.mark('00-start');
    const stopCapture=await startScreencast(page,directory);
    const started=performance.now();
    try {
      await fn(page,h,vault);
      const remaining=26_000-(performance.now()-started);
      if(remaining>0) await h.pause(remaining);
      await h.mark('99-end');
    } catch(error) {
      await h.mark('failed');
      console.error((await page.locator('body').innerText()).slice(-4500));
      throw error;
    } finally {recording=await stopCapture();}
    if(errors.length) throw new Error(`Page errors: ${errors.join(' | ')}`);
    if(recording.duration<20 || recording.duration>35) throw new Error(`${name}: ${recording.duration.toFixed(1)} seconds is outside 20 to 35 seconds`);
    if(await page.locator('.notice.is-error, .toast.is-error').count()) throw new Error('Error notice');
    if(name==='databases' && !readFileSync(join(vault,'Suppliers/Harbor coffee.md'),'utf8').includes('bags: 44')) throw new Error('Cell edit did not reach Markdown');
    if(name==='writing-and-linking' && !readFileSync(join(vault,'Daily/2026-12-04.md'),'utf8').includes('![[Harbor coffee#Terms]]')) throw new Error('Link edit did not reach Markdown');
    if(name==='history-and-sync' && git(vault,'log','-1','--format=%s').trim()!=='Adjust the house roast target') throw new Error('Commit failed');
  } finally {await app.close();}
  const encoded=join(directory,`${name}.webm`);
  const result=await encodeScreencast(ffmpeg,recording,encoded);
  mkdirSync(TOUR_DIR,{recursive:true});
  const destination=join(TOUR_DIR,`${name}.webm`);
  copyFileSync(encoded,destination);
  execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-y','-i',encoded,'-an','-c:v','libx264','-crf','22','-preset','medium','-vf','scale=in_range=full:out_range=limited','-color_range','tv','-pix_fmt','yuv420p','-movflags','+faststart',join(TOUR_DIR,`${name}.mp4`)]);
  execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-y','-ss',String(result.duration/2),'-i',encoded,'-frames:v','1','-q:v','2',join(TOUR_DIR,`${name}-poster.jpg`)]);
  const report={stop:name,skin:'Mosaic',vault:'Northlight',width:1280,height:800,fps:30,duration:result.duration,webmBytes:statSync(destination).size,mp4Bytes:statSync(join(TOUR_DIR,`${name}.mp4`)).size,pageErrors:errors};
  writeFileSync(join(directory,'result.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report));
}
let failures=0;
for (const [name,fn] of Object.entries(stops)) {
  if(only && !only.includes(name)) continue;
  try {await record(name,fn);} catch(error) {failures++;console.error(`${name}: ${error.stack}`);}
}
if(failures) process.exitCode=1;
