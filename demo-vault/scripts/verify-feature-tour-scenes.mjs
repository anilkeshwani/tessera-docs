import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import sharp from 'sharp';

const work=resolve(process.env.MEDIA_WORK ?? '/private/tmp/northlight-feature-tours');
const audit=resolve(process.env.TOUR_AUDIT ?? join(work,'scene-audit'));
const media=resolve('content/tour/media');
const xml=(s)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
mkdirSync(audit,{recursive:true});
for(const name of (process.env.ONLY ?? 'the-graph,history-and-sync,databases').split(',')) {
  const result=JSON.parse(readFileSync(join(work,'feature-tours',name,'result.json'),'utf8'));
  const composites=[];
  for(const [i,scene] of result.timeline.entries()) {
    const frame=join(audit,`${name}-${i}.png`);
    execFileSync('/opt/homebrew/bin/ffmpeg',['-hide_banner','-loglevel','error','-y','-ss',String(scene.time+.1),'-i',join(media,name+'.webm'),'-frames:v','1',frame]);
    const left=(i%2)*768,top=Math.floor(i/2)*510;
    composites.push({input:await sharp(frame).resize(768,480).png().toBuffer(),left,top:top+30});
    composites.push({input:Buffer.from(`<svg width="768" height="30"><rect width="768" height="30" fill="white"/><text x="8" y="20" font-size="13">${scene.time.toFixed(2)} s: ${xml(scene.label)}</text></svg>`),left,top});
  }
  await sharp({create:{width:1536,height:Math.ceil(result.timeline.length/2)*510,channels:3,background:'#ddd'}}).composite(composites).toFile(join(audit,name+'-scenes.png'));
  console.log(`${name}: decoded ${result.timeline.length} scene frames`);
}
