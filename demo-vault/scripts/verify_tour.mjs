import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import sharp from 'sharp';

const ffmpeg = process.env.FFMPEG_BINARY;
if (!ffmpeg) throw new Error('Set FFMPEG_BINARY');
const directory = resolve(process.env.TOUR_OUT ?? 'content/tour/media');
const audit = resolve(process.env.TOUR_AUDIT ?? '/private/tmp/tessera-tour-audit');
const names = (process.env.ONLY ?? 'first-vault,writing-and-linking,finding-things,the-graph,databases,history-and-sync,making-it-yours').split(',');
mkdirSync(audit, { recursive: true });
const report = [];
for (const name of names) {
  const file = join(directory, `${name}.webm`);
  const info = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8' });
  const diagnostic = info.stderr;
  const clock = diagnostic.match(/Duration: (\d+):(\d+):([\d.]+)/);
  if (!clock) throw new Error(`No duration for ${name}: ${diagnostic}`);
  const duration = Number(clock[1]) * 3600 + Number(clock[2]) * 60 + Number(clock[3]);
  if (!/Video: vp9/.test(diagnostic) || !/1280x800/.test(diagnostic) || !/30 fps/.test(diagnostic)) throw new Error(diagnostic);
  const bytes = statSync(file).size;
  if (duration < 20 || duration > 45 || bytes >= 12_000_000) throw new Error(`Outside limits: ${name}, ${duration} s, ${bytes} bytes`);
  const composites = [];
  for (const [i, time] of [0, duration * .25, duration * .5, duration * .75, duration - .1].entries()) {
    const frame = join(audit, `${name}-${i}.png`);
    execFileSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(time), '-i', file, '-frames:v', '1', frame]);
    if ((await sharp(frame).metadata()).width !== 1280) throw new Error('Wrong decoded frame size');
    const input = await sharp(frame).resize(768, 480).png().toBuffer();
    composites.push({ input, left: (i % 2) * 768, top: Math.floor(i / 2) * 508 + 28 });
    const label = Buffer.from(`<svg width="768" height="28"><rect width="768" height="28" fill="white"/><text x="12" y="19" font-size="16">${name}: ${time.toFixed(1)} s</text></svg>`);
    composites.push({ input: label, left: (i % 2) * 768, top: Math.floor(i / 2) * 508 });
  }
  await sharp({ create: { width: 1536, height: 1524, channels: 3, background: '#ddd' } }).composite(composites).png().toFile(join(audit, `${name}-contact.png`));
  report.push({ name, duration, bytes, codec: 'VP9', width: 1280, height: 800, fps: 30 });
  console.log(`${name}: ${duration.toFixed(2)} s, ${(bytes / 1e6).toFixed(3)} MB, VP9, 1280x800, 30 fps`);
}
writeFileSync(join(audit, 'tour-audit.json'), JSON.stringify(report, null, 2) + '\n');
console.log(`Decoded frames and contact sheets: ${audit}`);
