import { freshVault, launch, openFile, sleep, TOUR_DIR, WORK, git, join, makeDirty, run } from './lib.mjs';
import { mkdirSync, rmSync, writeFileSync, readFileSync, statSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { startScreencast, encodeScreencast } from './tour-screencast.mjs';
import { CURSOR, human } from './tour-actions.mjs';

const ffmpeg='/opt/homebrew/bin/ffmpeg';
const only=(process.env.ONLY ?? 'the-graph,history-and-sync,databases').split(',');
const button=(p,name)=>p.getByRole('button',{name,exact:true});
const menu=(p,name)=>p.getByRole('menuitem',{name,exact:true});
const pModal=async(p)=>await p.locator('.suggest,.modal').count()>0;
async function savedProperty(vault,value) {
  for(let i=0;i<50;i++){if(readFileSync(join(vault,'Suppliers/Harbor coffee.md'),'utf8').includes(`bags: ${value}`))return;await sleep(100);}
  throw Error(`bags: ${value} was not saved`);
}
const scenes={
  async 'the-graph'(p,h) {
    await h.command('Graph view: Open graph view');
    await p.waitForFunction(()=>document.querySelector('.gr-view')?.__graph?.model?.ids.length>20);
    await h.mark('Global Web graph and folder colors'); await h.pause(1600);
    const graph=p.locator('.gr-view'); const b=await graph.boundingBox();
    await h.move(b.x+90,b.y+100); await p.mouse.down({button:'middle'});
    await h.move(b.x+145,b.y+120); await p.mouse.up({button:'middle'});
    await p.mouse.wheel(0,-150); await h.pause(800); await h.mark('Pan and zoom');
    const node=async(path)=>p.evaluate(path=>{const g=document.querySelector('.gr-view').__graph;const i=g.model.ids.indexOf(path);if(i<0)throw Error(path);const b=g.el.getBoundingClientRect();return {x:b.x+(g.positions[i*2]-g.cam.x)*g.cam.zoom+g.width/2,y:b.y+(g.positions[i*2+1]-g.cam.y)*g.cam.zoom+g.height/2};},path);
    let pt=await node('Suppliers/Harbor coffee.md');await h.move(pt.x,pt.y);await h.pause(1300);await h.mark('Hover highlights Harbor coffee neighbors');
    await p.mouse.down();await h.move(pt.x+48,pt.y-35);await p.mouse.up();await h.pause(700);await h.mark('Drag and pin a node');
    pt=await node('Recipes/House blend.md');await h.move(pt.x,pt.y);await p.keyboard.down('Meta');await p.mouse.click(pt.x,pt.y);await p.keyboard.up('Meta');await h.pause(1000);await h.mark('Click a node to open House blend');
    await h.click(p.locator('.ws-tab').filter({hasText:'Graph view'}));
    await h.click(p.locator('[data-section="presets"] .ps-section-toggle'));
    await h.click(p.locator('[data-section="groups"] .ps-section-toggle'));
    await h.click(button(p,'Fit graph'));await h.click(button(p,'New group'));await h.click(p.getByLabel('Group query',{exact:true}));await h.type('path:Recipes',12);await h.key('Tab');
    await h.mark('Groups color notes by folder');await h.pause(900);
    await h.replace(p.getByPlaceholder('Search files'),'path:Recipes');await h.pause(1100);await h.mark('Filter the graph to Recipes');
    await h.click(p.getByPlaceholder('Search files'));await h.key('Meta+a',40);await h.key('Backspace',400);await h.pause(800);
    await h.click(p.locator('[data-section="groups"] .ps-section-toggle'));
    await h.click(p.getByRole('switch',{name:'Show supplier links',exact:true}));await h.pause(900);await h.mark('Hide supplier typed links');
    await h.click(p.getByRole('switch',{name:'Show supplier links',exact:true}));await h.pause(1100);await h.mark('Link types legend and colored typed edges');
    await h.note('House blend');await h.command('Graph view: Open local graph');await h.pause(700);
    await h.mark('House blend local graph');await h.pause(1800);
    await h.click(p.locator('.ws-tab').filter({hasText:'Local graph'}).locator('.ws-tab-close'));
    await h.click(p.locator('.ws-tab').filter({hasText:'Graph view'}));
    await h.click(button(p,'Mosaic'));await h.pause(1100);await h.click(button(p,'Fit graph'));await h.move(900,700);await h.pause(1300);await h.mark('Mosaic folder patches');
    pt=await node('Suppliers/Harbor coffee.md');await h.move(pt.x,pt.y);await h.pause(1700);await h.mark('Hover Mosaic tile');
    await p.keyboard.down('Meta');await p.mouse.click(pt.x,pt.y);await p.keyboard.up('Meta');await h.pause(1100);await h.mark('Click Mosaic tile to open supplier');
    await h.click(p.locator('.ws-tab').filter({hasText:'Graph view'}));
    if(await button(p,'Mosaic').getAttribute('aria-pressed')!=='true')await h.click(button(p,'Mosaic'));
    await h.move(900,700);await h.pause(3500);
    if(await button(p,'Mosaic').getAttribute('aria-pressed')!=='true')throw Error('Final graph is not Mosaic');
    await h.mark('End on Mosaic');
  },
  async databases(p,h,vault) {
    await h.note('Recipe library');await h.mark('Recipe library table and column summaries');await h.pause(1000);
    await h.click(button(p,'Sort'));await h.select(p.getByLabel('Direction',{exact:true}),'ASC');await h.pause(700);await h.mark('Sort recipes ascending');await h.key('Escape');
    await h.click(button(p,'Filter'));await h.click(p.getByRole('option').filter({hasText:'status'}));
    await h.type('Approved',15);await h.key('Tab');await h.key('Escape');await h.pause(700);await h.mark('Filter recipes by status');
    await h.click(p.locator('.db-pill').filter({hasText:'Approved'}));await h.click(button(p,'Remove filter'));await h.key('Escape');
    await h.click(button(p,'Group'));await h.select(p.getByLabel('Group by',{exact:true}),'status');await h.key('Escape');await h.pause(800);await h.mark('Group recipes by status with calculations');
    await h.note('Supplier register');await h.mark('Supplier register');
    const row=p.locator('.db-tr[data-path="Suppliers/Harbor coffee.md"]');
    await h.click(row.locator('[data-col$="bags"]'),{double:true});await h.key('Meta+a',40);await h.type('44',70);await h.key('Enter',600);
    await savedProperty(vault,44);await h.pause(300);
    await h.click(row.locator('.db-open-btn'));await h.pause(900);await h.mark('Database peek shows saved bags property and adaptive toolbar');
    await h.click(p.getByRole('button',{name:'Edit bags',exact:true}));await h.key('Meta+a',40);await p.locator('.db-peek input.bs-editor').fill('46');await p.locator('.db-peek input.bs-editor').press('Enter');await h.pause(500);
    await savedProperty(vault,46);await h.pause(300);await h.mark('Edit bags in right side peek');
    await h.click(button(p,'Close side peek'));await h.click(button(p,'More database actions'));await h.click(menu(p,'Undo cell edit'));await h.pause(500);
    await h.click(button(p,'More database actions'));await h.click(menu(p,'Undo cell edit'));await h.pause(600);await h.mark('Undo saved edits restores bags to 42');
    await savedProperty(vault,42);await h.pause(300);
    await h.click(p.getByRole('tab',{name:'Gallery',exact:true}));await h.pause(1100);await h.mark('Supplier gallery');
    await h.note('Recipe library');await h.click(p.getByRole('tab',{name:'By status',exact:true}));await h.pause(800);
    const card=p.locator('.db-lane[aria-label^="Draft,"] .db-card').first(); const dest=p.locator('.db-lane[aria-label^="Approved,"] .db-lane-head');
    await h.drag(card,dest);await h.pause(900);await h.mark('Drag a recipe from Draft to Approved');
    await h.click(button(p,'Add a view'));await h.click(menu(p,'List'));await h.pause(900);await h.mark('Create a List view');
    await h.click(button(p,'New page').first());await h.pause(900);await h.mark('Create a database row and open its page');
    await h.click(button(p,'Close side peek'));await h.note('Northlight');await h.move(950,650);await p.mouse.wheel(0,680);await h.pause(1200);await h.mark('Database embedded inside Northlight');await h.pause(2000);
  },
  async 'history-and-sync'(p,h,vault) {
    await h.command('Git: Open source control');await p.waitForSelector('.gs-file');await h.mark('Changed files and folder-colored recent commits');
    const meeting=p.locator('.gs-file',{hasText:'Cupping evening'});
    await h.click(meeting.getByRole('button',{name:'Stage changes',exact:true}));await h.pause(350);await h.mark('Stage a file');
    await h.click(p.locator('.gs-file',{hasText:'House blend'}));await h.pause(500);await h.mark('Unified working tree diff');
    await h.click(button(p,'Side by side'));await h.pause(650);await h.mark('Side by side diff');
    await h.click(button(p,'Unified'));
    await h.click(p.locator('.gd-line.gd-add .gd-gutter').first());await h.click(button(p,'Stage selected lines'));await h.mark('Stage selected diff lines');
    await h.click(p.locator('.gs-file',{hasText:'House blend'}).first());await h.click(button(p,'Unstage hunk'));await h.mark('Unstage a hunk');
    await h.click(p.locator('.gs-file',{hasText:'House blend'}));await h.click(button(p,'Stage hunk').first());
    await h.click('.gs-message');await h.type('Adjust the house roast target',12);await h.key('Meta+Enter',800);await h.mark('Commit staged file and hunk');
    for(const i of [0,5]) { const t=p.locator('.cs-tile').nth(i);const b=await t.boundingBox();await h.move(b.x+b.width/2,b.y+b.height/2);await h.pause(950);await h.mark('Commit tile caption '+i); }
    await h.click(p.locator('.cs-tile').nth(5));await h.pause(700);await h.mark('Commit tile opens historical diff');
    await h.command('Git: Show history');await h.pause(600);await h.click(p.locator('.gh-row').nth(2));await h.pause(650);await h.mark('History commit graph and changed files');
    await h.click(p.locator('.gh-row').nth(2),{button:'right'});await h.pause(700);await h.mark('Commit actions: cherry-pick, revert, checkout, branch and tag');await h.key('Escape');
    await h.note('House blend');await h.command('Git: Show history of current note');await h.pause(650);await h.mark('House blend file history');
    await h.note('House blend');await h.click('.cm-content',{dx:120,dy:90});await h.command('Git: Toggle blame for current note');await h.pause(650);await h.mark('Blame author and commit on cursor line');
    await h.command('Git: Checkout to...');await h.pause(500);await h.mark('Branch and tag checkout picker');await h.key('Escape');
    await h.command('Git: Create branch...');await h.type('tasting',25);await h.key('Enter',650);await h.mark('Create and check out tasting branch');
    await h.command('Git: Create tag...');await h.type('winter-tasting',18);await h.key('Enter',150);await h.type('Northlight tasting checkpoint',10);await h.key('Enter',600);await h.mark('Create annotated tag');
    
    await h.command('Git: Stash');await h.type('Tasting draft',15);await h.key('Enter',650);
    await h.command('Git: Stashes...');await h.key('Enter',250);await h.pause(600);await h.mark('Stash actions: view, apply, pop and drop');
    await h.key('Escape');await h.command('Git: Pop latest stash');await h.pause(500);
    await h.command('Git: Open source control');await h.click(p.locator('.gs-file',{hasText:'Water chemistry'}));await h.click(button(p,'Discard hunk').first());await h.click(button(p,'Discard'));await h.pause(500);await h.mark('Restore an uncommitted hunk');
    await h.click(button(p,'More actions').first());await h.pause(1000);await h.mark('Source control network and repository actions');await h.key('Escape');
    await h.click(button(p,'More commit actions'));await h.pause(800);await h.mark('Commit, amend and combined commit actions');await h.key('Escape');
    await h.command('Git: Tags...');await h.pause(400);await h.mark('Local tags');await h.key('Escape');
    await h.command('Git: Remotes...');await h.pause(400);await h.mark('Remote management without a configured remote');await h.key('Escape');
    await h.command('Git: Worktrees...');await h.pause(400);await h.mark('Linked worktrees and Add worktree');await h.key('Escape');
    for(const [query,label] of [['Git: branch','Branch commands: create, rename, delete, merge and rebase'],['Git: worktree','Worktree commands: add, remove, prune and repair']]) {await h.key('Meta+Shift+p',100);await h.type(query,5);await h.pause(150);await h.mark(label);await h.key('Escape',80);}
    await h.key('Meta+,',250);await h.click('.settings-nav-item[data-tab="sync"]');await h.pause(1500);await h.mark('Sync settings without a remote');
  },
};

for(const name of only) {
  const vault=freshVault('full-'+name);
  git(vault,'config','--local','user.name','Northlight Demo');git(vault,'config','--local','user.email','');git(vault,'config','--local','user.useConfigOnly','true');
  mkdirSync(join(vault,'.tessera'),{recursive:true});
  writeFileSync(join(vault,'.tessera/settings.json'),JSON.stringify({features:{sync:true}}));
  if(name==='history-and-sync') {
    git(vault,'checkout','-b','roast-trials','HEAD~4');
    const recipe=join(vault,'Recipes/House blend.md');writeFileSync(recipe,readFileSync(recipe,'utf8')+'\nTrial: taste a lighter winter roast.\n');git(vault,'add','Recipes/House blend.md');git(vault,'commit','--no-gpg-sign','-m','Test a lighter winter roast');git(vault,'checkout','main');git(vault,'tag','autumn-menu','HEAD~5');makeDirty(vault);
    const water=join(vault,'Reading/Water chemistry.md');writeFileSync(water,readFileSync(water,'utf8')+'\nReview the winter water recipe.\n');
  }
  const directory=join(WORK,'feature-tours',name);rmSync(directory,{recursive:true,force:true});mkdirSync(directory,{recursive:true});
  const {app,page,errors}=await launch(vault,{width:1280,height:800});let recording;
  const timeline=[];
  try {
    await page.evaluate(()=>window.__tessera.workspace.toggleSidebar('right',false));
    await openFile(page,'Northlight.md',{mode:'live'});await sleep(1000);await page.evaluate(CURSOR);
    const h=human(page,directory);const baseClick=h.click;h.click=(t,o={})=>baseClick(t,{after:180,...o});
    h.command=async(text)=>{if(await pModal(page))await h.key('Escape',80);await h.key('Meta+Shift+p',120);await h.type(text,5);await h.pause(200);await h.key('Enter',420);};
    h.note=async(text)=>{await h.key('Meta+p',80);await h.type(text,8);await h.pause(160);await h.key('Enter',550);};
    h.select=async(l,value)=>{await h.click(l);await l.selectOption(value);await h.key('Escape',100);};
    h.drag=async(a,b)=>{const x=await a.boundingBox(),y=await b.boundingBox();await h.move(x.x+x.width/2,x.y+x.height/2);await page.mouse.down();await h.move(y.x+y.width/2,y.y+y.height/2);await page.mouse.up();};
    const stop=await startScreencast(page,directory);const start=performance.now();
    h.mark=async(label)=>{const time=(performance.now()-start)/1000;timeline.push({time:Number(time.toFixed(2)),label});await page.screenshot({path:join(directory,`${String(timeline.length).padStart(2,'0')}.png`)});console.log(name,time.toFixed(2),label);await sleep(name==='history-and-sync'?550:800);};
    try {await scenes[name](page,h,vault);if(performance.now()-start<40000)await h.pause(40000-(performance.now()-start));}
    catch(e){await page.screenshot({path:join(directory,'failed.png')});console.error(await page.locator('body').innerText());throw e;}
    finally {recording=await stop();writeFileSync(join(directory,'timeline.json'),JSON.stringify(timeline,null,2));}
    if(errors.length)throw Error(errors.join(' | '));
  } finally {await app.close();}
  if(recording.duration<40 || recording.duration>70)throw Error(`${name}: ${recording.duration.toFixed(2)} seconds is outside 40 to 70 seconds`);
  if(process.env.REHEARSE==='1')continue;
  const encoded=join(directory,name+'.webm');const result=await encodeScreencast(ffmpeg,recording,encoded);
  copyFileSync(encoded,join(TOUR_DIR,name+'.webm'));
  execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-y','-i',encoded,'-an','-c:v','libx264','-crf','22','-preset','medium','-vf','scale=in_range=full:out_range=limited','-color_range','tv','-pix_fmt','yuv420p','-movflags','+faststart',join(TOUR_DIR,name+'.mp4')]);
  const posterTime=timeline.find(t=>t.label.includes(name==='the-graph'?'Mosaic folder':name==='databases'?'right side peek':'History commit graph'))?.time ?? result.duration/2;
  execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-y','-ss',String(posterTime),'-i',encoded,'-frames:v','1','-q:v','2',join(TOUR_DIR,name+'-poster.jpg')]);
  const report={name,duration:result.duration,posterTime,timeline,webmBytes:statSync(join(TOUR_DIR,name+'.webm')).size,mp4Bytes:statSync(join(TOUR_DIR,name+'.mp4')).size,posterBytes:statSync(join(TOUR_DIR,name+'-poster.jpg')).size};
  writeFileSync(join(directory,'result.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
}
