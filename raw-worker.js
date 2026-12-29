// CHROMATIC-X, AGPL-3.0-or-later. Decodes a camera RAW file to linear 16-bit sRGB with FlashRaw.
import { FlashRaw } from './flashraw/browser.js';
self.onmessage = async ({ data: { buf, max } }) => {
  let raw;
  try {
    raw = await FlashRaw.open(buf);
    const m = raw.metadata, half = Math.max(m.width, m.height) / 2 >= Math.min(max, 2400);
    const f = await raw.decode({ output: 'linear-rgb16', demosaic: half ? 'half-size' : 'auto', highlights: 'neutral' });
    let { width: w, height: h, data } = f; const o = f.orientation || 1;
    let d = data instanceof Uint16Array ? data.slice() : Uint16Array.from(data);
    if (o > 1) { // apply the camera's orientation (EXIF codes 2 to 8)
      const turn = o > 4, W = turn ? h : w, H = turn ? w : h, r = new Uint16Array(d.length);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const X = [0, x, w - 1 - x, w - 1 - x, x, y, h - 1 - y, h - 1 - y, y][o], Y = [0, y, y, h - 1 - y, h - 1 - y, x, x, w - 1 - x, w - 1 - x][o];
        const a = (y * w + x) * 3, b = (Y * W + X) * 3; r[b] = d[a]; r[b + 1] = d[a + 1]; r[b + 2] = d[a + 2];
      }
      d = r; w = W; h = H;
    }
    self.postMessage({ w, h, d, camera: m.camera?.name || '' }, [d.buffer]);
  } catch (e) { self.postMessage({ error: String(e?.message || e) }); } finally { try { raw?.close(); } catch {} }
};
