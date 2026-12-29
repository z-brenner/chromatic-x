// CHROMATIC-X, AGPL-3.0-or-later. Finds the person in a photo, down to loose hair, with MODNet.
import * as ort from './cutout/ort.js';
const at = p => new URL(p, import.meta.url).href;
ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false;
ort.env.wasm.wasmPaths = { mjs: at('./cutout/ort-wasm.js'), wasm: at('./cutout/ort-wasm.wasm') };
let ses;
self.onmessage = async ({ data: { px, w, h } }) => { // px: planar RGB, -1..1, sides divisible by 32
  try {
    if (!ses) { const r = await fetch(at('./cutout/modnet-uint8.onnx')); if (!r.ok) throw Error('model ' + r.status);
      ses = await ort.InferenceSession.create(new Uint8Array(await r.arrayBuffer()), { executionProviders: ['wasm'] }); }
    self.postMessage({ stage: 'run' });
    const o = Object.values(await ses.run({ [ses.inputNames[0]]: new ort.Tensor('float32', px, [1, 3, h, w]) }))[0];
    const d = Float32Array.from(o.data); self.postMessage({ d, w: o.dims[3], h: o.dims[2] }, [d.buffer]);
  } catch (e) { self.postMessage({ error: String(e?.message || e) }); }
};
