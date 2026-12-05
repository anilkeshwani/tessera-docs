import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { once } from 'node:events';

export function checkEncoder(ffmpeg, codec = 'libvpx-vp9') {
  const encoders = execFileSync(ffmpeg, ['-hide_banner', '-encoders'], { encoding: 'utf8' });
  const formats = execFileSync(ffmpeg, ['-hide_banner', '-formats'], { encoding: 'utf8' });
  const decoders = execFileSync(ffmpeg, ['-hide_banner', '-decoders'], { encoding: 'utf8' });
  if (!new RegExp(`^ V\\S*\\s+${codec}\\s`, 'm').test(encoders)) {
    throw new Error(`Required encoder ${codec} is unavailable.\n${encoders}\n${formats}`);
  }
  if (!/^ D\S*\s+image2pipe\s/m.test(formats) || !/^ V\S*\s+mjpeg\s/m.test(decoders)) {
    throw new Error(`JPEG image2pipe input is unavailable.\n${decoders}\n${formats}`);
  }
  return codec;
}

export async function startScreencast(page, directory) {
  mkdirSync(directory, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  const errors = [];
  let firstFrame;
  const ready = new Promise((resolve) => { firstFrame = resolve; });
  const onFrame = (event) => {
    try {
      const file = join(directory, `${String(frames.length).padStart(6, '0')}.jpg`);
      writeFileSync(file, Buffer.from(event.data, 'base64'));
      frames.push({ file, timestamp: event.metadata.timestamp });
      firstFrame();
    } catch (error) {
      errors.push(error);
    } finally {
      cdp.send('Page.screencastFrameAck', { sessionId: event.sessionId }).catch((error) => errors.push(error));
    }
  };
  cdp.on('Page.screencastFrame', onFrame);
  await cdp.send('Page.startScreencast', {
    format: 'jpeg', quality: 80, maxWidth: 1280, maxHeight: 800, everyNthFrame: 1,
  });
  let timer;
  try {
    await Promise.race([
      ready,
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('No CDP screencast frame within 5 seconds')), 5000); }),
    ]);
  } catch (error) {
    await cdp.send('Page.stopScreencast');
    await cdp.detach();
    throw error;
  } finally {
    clearTimeout(timer);
  }
  const started = performance.now();
  return async () => {
    const duration = (performance.now() - started) / 1000;
    await cdp.send('Page.stopScreencast');
    cdp.off('Page.screencastFrame', onFrame);
    await cdp.detach();
    if (errors.length) throw new AggregateError(errors, 'CDP screencast failed');
    const recording = { frames, duration, width: 1280, height: 800, fps: 30 };
    writeFileSync(join(directory, 'frames.json'), JSON.stringify(recording, null, 2) + '\n');
    return recording;
  };
}

export async function encodeScreencast(ffmpeg, recording, destination, codec = 'libvpx-vp9') {
  checkEncoder(ffmpeg, codec);
  const { frames, duration, fps } = recording;
  if (!frames.length || !(duration > 0)) throw new Error('No recording to encode');
  const encoder = spawn(ffmpeg, [
    '-hide_banner', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps),
    '-i', 'pipe:0', '-an', '-c:v', codec, '-b:v', '1400k', '-crf', '33',
    '-g', '60', '-row-mt', '1', '-threads', '4', '-deadline', 'good', '-cpu-used', '3', '-pix_fmt', 'yuv420p',
    '-f', 'webm', destination,
  ], { stdio: ['pipe', 'ignore', 'pipe'] });
  let diagnostic = '';
  encoder.stderr.on('data', (data) => { diagnostic += data; });
  let pipeError;
  encoder.stdin.on('error', (error) => { pipeError = error; });
  const finished = new Promise((resolve, reject) => {
    encoder.once('error', reject);
    encoder.once('close', (code) => code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}: ${diagnostic}`)));
  });
  // Repaint-only capture omits still intervals; repeated JPEGs preserve wall-clock pauses.
  const total = Math.ceil(duration * fps);
  const epoch = frames[0].timestamp;
  let index = 0;
  let cachedIndex = -1;
  let jpeg;
  try {
    for (let sample = 0; sample < total; sample++) {
      while (index + 1 < frames.length && frames[index + 1].timestamp - epoch <= sample / fps) index++;
      if (index !== cachedIndex) {
        jpeg = readFileSync(frames[index].file);
        cachedIndex = index;
      }
      if (pipeError) throw pipeError;
      if (!encoder.stdin.write(jpeg)) await Promise.race([once(encoder.stdin, 'drain'), finished]);
    }
    encoder.stdin.end();
    await finished;
  } catch (error) {
    encoder.stdin.destroy();
    await finished.catch(() => {});
    throw error;
  }
  return { duration: total / fps, frames: total };
}
