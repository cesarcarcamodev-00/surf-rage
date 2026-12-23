/**
 * Points along a closed path with rounded corners. Each corner is [x, z, radius]: straight lines meet there, joined by an arc.
 * Radius 0 is a plain point on the way. The lap starts at the first corner, so that one has to be plain.
 */
export function roundCorners(corners, step = 8) {
  const points = [];
  corners.forEach(([x, z, radius], i) => {
    const [px, pz] = corners.at(i - 1), [nx, nz] = corners[(i + 1) % corners.length];
    const a = Math.atan2(z - pz, x - px), b = Math.atan2(nz - z, nx - x), turn = Math.atan2(Math.sin(b - a), Math.cos(b - a));
    if (!radius || Math.abs(turn) < 0.01) { points.push([x, z]); return; }
    const side = Math.sign(turn), back = radius * Math.tan(Math.abs(turn) / 2), n = Math.max(Math.round((radius * Math.abs(turn)) / step), 2);
    const cx = x - Math.cos(a) * back - Math.sin(a) * radius * side, cz = z - Math.sin(a) * back + Math.cos(a) * radius * side;
    for (let k = 0; k <= n; k++) { const h = a + (turn * k) / n; points.push([cx + Math.sin(h) * radius * side, cz - Math.cos(h) * radius * side]); }
  });
  return points;
}
