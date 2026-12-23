const round = (v, digits) => Math.round(v * digits) / digits;

/** Order of the numbers in one position update. */
const FIELDS = ['t', 'x', 'y', 'z', 'qx', 'qy', 'qz', 'qw', 'vx', 'vy', 'vz', 'ox', 'oy', 'oz', 'steer', 'throttle', 'boosting', 'balance', 'state', 'safe', 'dist', 'air', 'wet', 'hit', 'cx', 'cy', 'cz'];

/** Snapshot object to a compact list. */
export const packState = (s) => FIELDS.map((f) => round(s[f], f[0] === 'q' ? 1e4 : 1e3));

/** List back to a snapshot, or null if anything is missing or not a number. */
export function unpackState(list) {
  if (!Array.isArray(list) || list.length !== FIELDS.length || !list.every(Number.isFinite)) return null;
  return Object.fromEntries(FIELDS.map((f, i) => [f, list[i]]));
}

export const isPoint = (p, size) => Array.isArray(p) && p.length === size && p.every((v) => Number.isFinite(v) && Math.abs(v) < 100);

/** A nickname safe to show: one line, no invisible characters, at most `length` characters. */
export const cleanName = (name, length) => (typeof name === 'string' ? [...name.replace(/\p{C}/gu, '').replace(/\s+/g, ' ').trim()].slice(0, length).join('').trim() : '');

export function parseJson(text) {
  try { const m = JSON.parse(text); return m && typeof m === 'object' ? m : null; } catch { return null; }
}

/** Where a rider was at time t, from its closest update carried along its velocity. */
export function sampleHistory(history, t) {
  let best = null;
  for (const s of history) if (!best || Math.abs(s.t - t) < Math.abs(best.t - t)) best = s;
  if (!best) return null;
  const d = t - best.t;
  return { ...best, x: best.x + best.vx * d, y: best.y + best.vy * d, z: best.z + best.vz * d };
}
