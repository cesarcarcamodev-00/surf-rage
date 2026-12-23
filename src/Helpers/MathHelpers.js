import { Vector3 } from 'three';

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
/** Frame-rate independent smoothing factor. */
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function createRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x, y) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function valueNoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  return lerp(
    lerp(hash2(xi, yi), hash2(xi + 1, yi), u),
    lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u), v);
}

export function fbm(x, y, octaves = 4) {
  let sum = 0, amp = 0.5;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise(x, y);
    x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; amp *= 0.5;
  }
  return sum;
}

export function formatTime(t) {
  const m = Math.floor(t / 60), s = Math.floor(t % 60), c = Math.floor((t * 100) % 100);
  return `${m}:${String(s).padStart(2, '0')}.${String(c).padStart(2, '0')}`;
}

export const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][n] || 'th');

const _dir = new Vector3(), _pole = new Vector3();
/**
 * Two-bone inverse kinematics. Writes the middle joint and the reachable end
 * joint so that limb lengths never stretch.
 */
export function solveTwoBone(root, target, l1, l2, pole, outMid, outEnd) {
  _dir.subVectors(target, root);
  const max = (l1 + l2) * 0.995;
  const d = clamp(_dir.length(), Math.abs(l1 - l2) + 0.05, max);
  _dir.normalize();
  outEnd.copy(root).addScaledVector(_dir, d);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(l1 * l1 - a * a, 0));
  _pole.copy(pole).addScaledVector(_dir, -pole.dot(_dir)).normalize();
  outMid.copy(root).addScaledVector(_dir, a).addScaledVector(_pole, h);
}
