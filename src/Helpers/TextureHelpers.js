import { DataTexture, RGBAFormat, UnsignedByteType, RepeatWrapping, LinearFilter, LinearMipmapLinearFilter, CanvasTexture, SRGBColorSpace } from 'three';
import { createRandom } from './MathHelpers.js';

function toTexture(data, size) {
  const t = new DataTexture(data, size, size, RGBAFormat, UnsignedByteType);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.magFilter = LinearFilter;
  t.minFilter = LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/** Seamless water ripple texture: slope in RG, height in B. */
export function createWaterDetailTexture(size = 256) {
  const rnd = createRandom(7), waves = [];
  for (let i = 0; i < 44; i++) {
    const a = rnd() * Math.PI * 2, f = 2 + Math.pow(rnd(), 1.5) * 22;
    const kx = Math.round(Math.cos(a) * f), ky = Math.round(Math.sin(a) * f);
    const k = Math.hypot(kx, ky) || 1;
    waves.push([kx, ky, 1 / Math.pow(k, 1.25), rnd() * 6.28]);
  }
  const raw = new Float32Array(size * size * 3);
  let ms = 0, mh = 0;
  for (let y = 0, o = 0; y < size; y++) for (let x = 0; x < size; x++, o += 3) {
    let h = 0, dx = 0, dy = 0;
    for (const [kx, ky, a, p] of waves) {
      const ph = ((kx * x + ky * y) / size) * Math.PI * 2 + p, s = Math.sin(ph), c = Math.cos(ph);
      h += a * s; dx += a * kx * c; dy += a * ky * c;
    }
    raw[o] = dx; raw[o + 1] = dy; raw[o + 2] = h;
    ms = Math.max(ms, Math.abs(dx), Math.abs(dy)); mh = Math.max(mh, Math.abs(h));
  }
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    data[i * 4] = 127.5 + (127 * raw[i * 3]) / ms;
    data[i * 4 + 1] = 127.5 + (127 * raw[i * 3 + 1]) / ms;
    data[i * 4 + 2] = 127.5 + (127 * raw[i * 3 + 2]) / mh;
    data[i * 4 + 3] = 255;
  }
  return toTexture(data, size);
}

/** Seamless bubbly foam (inverted cellular noise, three scales). */
export function createFoamTexture(size = 256) {
  const rnd = createRandom(21), layers = [9, 19, 40].map((n) => {
    const pts = [];
    for (let i = 0; i < n * n; i++) pts.push([rnd(), rnd()]);
    return { n, pts };
  });
  const cellular = ({ n, pts }, u, v) => {
    const x = u * n, y = v * n, xi = Math.floor(x), yi = Math.floor(y);
    let f1 = 9, f2 = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const p = pts[((yi + j + n) % n) * n + ((xi + i + n) % n)];
      const d = Math.hypot(xi + i + p[0] - x, yi + j + p[1] - y);
      if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
    }
    return 1 - Math.min((f2 - f1) * 1.7, 1);
  };
  const data = new Uint8Array(size * size * 4);
  for (let y = 0, o = 0; y < size; y++) for (let x = 0; x < size; x++, o += 4) {
    const u = x / size, v = y / size;
    const f = cellular(layers[0], u, v) * 0.45 + cellular(layers[1], u, v) * 0.35 + cellular(layers[2], u, v) * 0.2;
    data[o] = data[o + 1] = data[o + 2] = f * 255;
    data[o + 3] = 255;
  }
  return toTexture(data, size);
}

export function createBannerTexture() {
  const c = document.createElement('canvas');
  c.width = 2048; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 2048, 0);
  [[0, '#ff2d78'], [0.35, '#ff7a1a'], [0.65, '#ffd21f'], [1, '#00d5c8']].forEach(([o, col]) => grad.addColorStop(o, col));
  g.fillStyle = grad;
  g.fillRect(0, 0, 2048, 256);
  for (let s = 0; s < 2; s++) for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    g.fillStyle = (i + j) % 2 ? '#fff' : '#101418';
    g.fillRect(s * (2048 - 256) + i * 32, j * 32, 32, 32);
  }
  g.font = 'italic 900 190px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 26; g.strokeStyle = '#101418'; g.lineJoin = 'round';
  g.strokeText('SURF RAGE', 1024, 136);
  g.fillStyle = '#fff';
  g.fillText('SURF RAGE', 1024, 136);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Seamless soft noise for mist, ready mixed: 16 coarse cells across with finer ones on top. */
export function createMistTexture(size = 256) {
  const rnd = createRandom(33), ease = (t) => t * t * (3 - 2 * t);
  const layer = (n) => {
    const v = Array.from({ length: n * n }, rnd), at = (x, y) => v[(y % n) * n + (x % n)];
    return (u, w) => {
      const x = u * n, y = w * n, i = Math.floor(x), j = Math.floor(y), a = ease(x - i), b = ease(y - j);
      return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
    };
  };
  const coarse = layer(16), fine = layer(37), data = new Uint8Array(size * size * 4);
  for (let y = 0, o = 0; y < size; y++) for (let x = 0; x < size; x++, o += 4) {
    data.fill(255 * (coarse(x / size, y / size) * 0.65 + fine(x / size, y / size) * 0.35), o, o + 3); data[o + 3] = 255;
  }
  return toTexture(data, size);
}

/** Regions of the leaf atlas in pixels: x, y, width, height. */
export const LEAF_ATLAS = { size: 1024, frond: [8, 8, 1008, 432], cluster: [8, 504, 504, 504], bark: [540, 504, 476, 512] };

/** Leaf shapes for all plants. Green is the outline (solid or cut away), red the brightness. */
export function createLeafTexture() {
  const { size, frond, cluster, bark } = LEAF_ATLAS, rnd = createRandom(8), canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d'), fill = (shade, solid = 255) => `rgb(${Math.round(shade)},${solid},0)`;
  g.fillStyle = fill(165, 0); g.fillRect(0, 0, size, size);
  /** One pointed leaf with a lighter half, from its stem at x, y. */
  const leaf = (x, y, angle, length, width, shade, curve = 0) => {
    g.save(); g.translate(x, y); g.rotate(angle);
    for (const [s, light] of [[-1, 0.86], [1, 1.08]]) {
      g.fillStyle = fill(Math.min(shade * light, 255)); g.beginPath(); g.moveTo(0, 0);
      g.quadraticCurveTo(length * 0.35, s * width + curve * 0.3, length, curve); g.quadraticCurveTo(length * 0.5, curve * 0.45, 0, 0); g.fill();
    }
    g.restore();
  };
  // Palm frond: rib along the middle, leaflets sweeping towards the tip.
  const [fx, fy, fw, fh] = frond, mid = fy + fh / 2, count = 52;
  for (let i = 0; i < count; i++) for (const s of [-1, 1]) {
    const u = 0.06 + (i / count) * 0.92, reach = (fh / 2 - 6) * Math.pow(Math.sin(Math.min(u * 0.86 + 0.12, 1) * Math.PI), 0.55), angle = s * (1.12 - u * 0.62 + (rnd() - 0.5) * 0.16);
    const length = Math.min(reach / Math.sin(Math.abs(angle)) * (0.86 + rnd() * 0.14), (fx + fw - (fx + u * fw)) / Math.cos(angle) + 6);
    leaf(fx + u * fw, mid, angle, length, 11 - u * 3, 140 + rnd() * 85, s * 12);
  }
  g.strokeStyle = fill(235); g.lineCap = 'round';
  for (let i = 0; i < 24; i++) { g.lineWidth = 11 - i * 0.38; g.beginPath(); g.moveTo(fx + (i / 24) * fw * 0.97, mid); g.lineTo(fx + ((i + 1) / 24) * fw * 0.97, mid); g.stroke(); }
  // Twig cluster: leaves in a loose round spray, the darkest at the back.
  const [cx, cy, cw] = cluster, ox = cx + cw / 2, oy = cy + cw / 2;
  g.fillStyle = fill(70); g.beginPath(); g.arc(ox, oy, cw * 0.27, 0, 7); g.fill();
  for (let i = 0; i < 300; i++) {
    const a = i * 2.39996 + rnd() * 0.6, r = cw * 0.39 * Math.sqrt(rnd()), length = 34 + rnd() * 20;
    leaf(ox + Math.cos(a) * r, oy + Math.sin(a) * r, a + (rnd() - 0.5) * 3.4, length, 12 + rnd() * 5, 75 + (i / 300) * 110 + rnd() * 60, (rnd() - 0.5) * 10);
  }
  // Bark: rings left by old fronds, broken up by fine cracks.
  const [bx, by, bw, bh] = bark;
  g.fillStyle = fill(175); g.fillRect(bx - 14, by - 14, bw + 28, bh + 28);
  for (let y = by; y < by + bh; y += 11 + rnd() * 5) { g.fillStyle = fill(100 + rnd() * 25); g.fillRect(bx - 14, y, bw + 28, 3); g.fillStyle = fill(215 + rnd() * 25); g.fillRect(bx - 14, y + 3, bw + 28, 2.5); }
  for (let i = 0; i < 700; i++) { g.fillStyle = fill(115 + rnd() * 110); g.fillRect(bx - 14 + rnd() * (bw + 20), by + rnd() * bh, 1.5 + rnd() * 2, 4 + rnd() * 16); }
  const t = new CanvasTexture(canvas);
  t.anisotropy = 8;
  return t;
}
