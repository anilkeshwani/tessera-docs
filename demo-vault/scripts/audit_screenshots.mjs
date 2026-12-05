import {readdirSync,mkdirSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
const root=resolve('.');
const out=join(root,'.media-audit/screenshots');mkdirSync(out,{recursive:true});
const report=[];
for(const folder of ['content/media','landing/assets/shots']) {
 const files=readdirSync(folder).filter(f=>f.endsWith('.png')).sort();
 for(let offset=0;offset<files.length;offset+=4) {
  const comps=[];
  for(const [i,f] of files.slice(offset,offset+4).entries()) {
   const p=join(folder,f);const m=await sharp(p).metadata();
   if(m.width!==2880||m.height!==1800) throw new Error(`Wrong dimensions: ${p}`);
   const {size}=await import('node:fs').then(fs=>fs.statSync(p));
   report.push({file:p,width:m.width,height:m.height,bytes:size});
   comps.push({input:await sharp(p).resize(960,600).png().toBuffer(),left:(i%2)*960,top:Math.floor(i/2)*630+30});
   comps.push({input:Buffer.from(`<svg width="960" height="30"><rect width="960" height="30" fill="white"/><text x="12" y="21" font-size="18">${p}</text></svg>`),left:(i%2)*960,top:Math.floor(i/2)*630});
  }
  await sharp({create:{width:1920,height:1260,channels:3,background:'#ddd'}}).composite(comps).png().toFile(join(out,`${folder.includes('landing')?'landing':'manual'}-${offset/4+1}.png`));
 }
}
writeFileSync(join(out,'sizes.json'),JSON.stringify(report,null,2)+'\n');
console.log(`${report.length} screenshots; largest ${Math.max(...report.map(r=>r.bytes))} bytes`);
