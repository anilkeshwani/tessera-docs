import {sleep, join} from './lib.mjs';

// CDP omits the native pointer, so the page draws the recording's pointer and click marker.
export const CURSOR = `(() => {
  const c = document.createElement('div'); c.id = 'demo-cursor';
  c.style.cssText = 'position:fixed;left:640px;top:400px;width:14px;height:14px;margin:-7px;border-radius:50%;background:rgba(30,30,30,.55);border:2px solid white;box-shadow:0 0 0 1px #3338;z-index:2147483647;pointer-events:none';
  document.body.appendChild(c);
  addEventListener('mousemove', e => { c.style.left=e.clientX+'px'; c.style.top=e.clientY+'px'; }, true);
  addEventListener('mousedown', () => { c.style.background='#6c5ce7'; c.style.transform='scale(.75)'; }, true);
  addEventListener('mouseup', () => { c.style.background='rgba(30,30,30,.55)'; c.style.transform=''; }, true);
})()`;

export function human(page, directory) {
  let pos = { x: 640, y: 400 };
  const move = async (x, y) => {
    const from = { ...pos };
    for (let step = 1; step <= 16; step++) {
      const t = step / 16;
      const ease = t * t * (3 - 2 * t);
      await page.mouse.move(from.x + (x - from.x) * ease, from.y + (y - from.y) * ease);
      await sleep(18);
    }
    pos = { x, y };
  };
  const h = {
    pause: (ms = 900) => sleep(ms),
    async click(target, opts = {}) {
      const l = (typeof target === 'string' ? page.locator(target) : target).first();
      await l.waitFor({ state: 'visible' });
      await l.scrollIntoViewIfNeeded();
      const b = await l.boundingBox();
      await move(b.x + (opts.dx ?? b.width / 2), b.y + (opts.dy ?? b.height / 2));
      await page.mouse.click(pos.x, pos.y, { button: opts.button ?? 'left', clickCount: opts.double ? 2 : 1 });
      await sleep(opts.after ?? 350);
    },
    async move(x, y) { await move(x, y); },
    async type(text, delay = 40) { await page.keyboard.type(text, { delay }); },
    async key(key, after = 180) { await page.keyboard.press(key); await sleep(after); },
    async replace(target, text) { await h.click(target); await h.key('Meta+a', 60); await h.type(text); },
    async command(text) {
      await h.key('Meta+Shift+p', 250);
      await h.type(text);
      await h.pause(450);
      await h.key('Enter', 900);
    },
    async mark(label) {
      await page.screenshot({ path: join(directory, `${label}.png`) });
      console.log(`  ${label}`);
    },

  };
  return h;
}

