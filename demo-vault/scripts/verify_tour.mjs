import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import sharp from 'sharp';

const ffmpeg=process.env.FFMPEG_BINARY ?? '/opt/homebrew/bin/ffmpeg';
const ffprobe=process.env.FFPROBE_BINARY ?? '/opt/homebrew/bin/ffprobe';
const directory=resolve(process.env.TOUR_OUT ?? 'content/tour/media');
const audit=resolve(process.env.TOUR_AUDIT ?? '.media-audit/tour');
const names=(process.env.ONLY ?? 'first-vault,writing-and-linking,finding-things,the-graph,databases,history-and-sync,making-it-yours').split(',');
mkdirSync(audit,{recursive:true});
const report=[];
for(const name of names) {
  for(const [ext,codec] of [['webm','vp9'],['mp4','h264']]) {
    const file=join(directory,`${name}.${ext}`);
    const info=JSON.parse(execFileSync(ffprobe,['-v','error','-show_streams','-show_format','-of','json',file],{encoding:'utf8'}));
    const video=info.streams.find(s=>s.codec_type==='video');
    const duration=Number(info.format.duration);
    if(video.codec_name!==codec || video.width!==1280 || video.height!==800 || video.r_frame_rate!=='30/1' || video.pix_fmt!=='yuv420p') throw new Error(`Invalid encoding: ${file}`);
    const extended=['the-graph','databases','history-and-sync'].includes(name);
    if(duration<(extended?40:20) || duration>(extended?70:35)) throw new Error(`Outside duration limits: ${file}, ${duration}`);
    if(ext==='mp4') {
      const bytes=readFileSync(file);const atoms=[];
      for(let offset=0;offset+8<=bytes.length;) {
        const size=bytes.readUInt32BE(offset);const type=bytes.toString('ascii',offset+4,offset+8);
        atoms.push(type);if(size<8) break;offset+=size;
      }
      if(atoms.indexOf('moov')<0 || atoms.indexOf('moov')>atoms.indexOf('mdat')) throw new Error('MP4 is missing faststart: '+file);
    }
    const composites=[];
    for(const [i,time] of Array.from({length:8},(_,i)=>i*(duration-.1)/7).entries()) {
      const frame=join(audit,`${name}-${ext}-${i}.png`);
      execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-y','-ss',String(time),'-i',file,'-frames:v','1',frame]);
      const metadata=await sharp(frame).metadata();
      if(metadata.width!==1280 || metadata.height!==800) throw new Error('Wrong decoded dimensions');
      composites.push({input:await sharp(frame).resize(768,480).png().toBuffer(),left:(i%2)*768,top:Math.floor(i/2)*508+28});
      const label=Buffer.from(`<svg width="768" height="28"><rect width="768" height="28" fill="white"/><text x="12" y="19" font-size="16">${name}.${ext}: ${time.toFixed(1)} s</text></svg>`);
      composites.push({input:label,left:(i%2)*768,top:Math.floor(i/2)*508});
    }
    await sharp({create:{width:1536,height:2032,channels:3,background:'#ddd'}}).composite(composites).png().toFile(join(audit,`${name}-${ext}-contact.png`));
    report.push({name,ext,duration,bytes:statSync(file).size,codec,width:1280,height:800,fps:30});
    console.log(`${name}.${ext}: ${duration.toFixed(2)} s, ${(statSync(file).size/1e6).toFixed(3)} MB`);
  }
  const poster=await sharp(join(directory,`${name}-poster.jpg`)).metadata();
  if(poster.width!==1280 || poster.height!==800) throw new Error(`Wrong poster dimensions: ${name}`);
}
writeFileSync(join(audit,'tour-audit.json'),JSON.stringify(report,null,2)+'\n');
