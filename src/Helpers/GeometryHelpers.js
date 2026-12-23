import { BufferGeometry, Float32BufferAttribute, CatmullRomCurve3, Vector3, Color } from 'three';

/** Skins a surface over rows of points. Every row must have the same length. */
export function loft(rows) {
  const n = rows[0].length, pos = [], uv = [], index = [];
  rows.forEach((row, i) => row.forEach((p, j) => {
    pos.push(p.x, p.y, p.z);
    uv.push(j / (n - 1), i / (rows.length - 1));
  }));
  for (let i = 0; i < rows.length - 1; i++) {
    for (let j = 0; j < n - 1; j++) {
      const a = i * n + j, b = a + 1, c = a + n, d = c + 1;
      index.push(a, b, c, b, d, c);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** Smoothly resamples a table of numeric rows, used for lofting sections. */
export function resampleTable(table, count) {
  const out = [], last = table.length - 1;
  for (let i = 0; i < count; i++) {
    const f = (i / (count - 1)) * last, k = Math.min(Math.floor(f), last - 1), t = f - k;
    const p0 = table[Math.max(k - 1, 0)], p1 = table[k], p2 = table[k + 1], p3 = table[Math.min(k + 2, last)];
    out.push(p1.map((v, c) => 0.5 * (2 * v + (p2[c] - p0[c]) * t
      + (2 * p0[c] - 5 * v + 4 * p2[c] - p3[c]) * t * t
      + (3 * v - p0[c] - 3 * p2[c] + p3[c]) * t * t * t)));
  }
  return out;
}

export const smoothPath = (points, count, tension = 0.5) =>
  new CatmullRomCurve3(points, false, 'catmullrom', tension).getPoints(count);

/** Paints a whole geometry in one vertex colour. */
export function tint(geometry, color) {
  const c = new Color(color), n = geometry.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(a, i * 3);
  geometry.setAttribute('color', new Float32BufferAttribute(a, 3));
  return geometry;
}

export const smin = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
export const smax = (a, b, k) => -smin(-a, -b, k);

export function sdCapsule(px, py, pz, a, b, r1, r2) {
  const bx = b.x - a.x, by = b.y - a.y, bz = b.z - a.z;
  const x = px - a.x, y = py - a.y, z = pz - a.z;
  const t = Math.min(Math.max((x * bx + y * by + z * bz) / (bx * bx + by * by + bz * bz), 0), 1);
  return Math.hypot(x - bx * t, y - by * t, z - bz * t) - (r1 + (r2 - r1) * t);
}

export function sdEllipsoid(x, y, z, rx, ry, rz) {
  const k0 = Math.hypot(x / rx, y / ry, z / rz);
  const k1 = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz));
  return k1 < 1e-6 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
}

/**
 * Turns a signed distance function into a smooth mesh (naive surface nets).
 * `mirror` samples only x >= 0, for shapes that are the same on both sides of a box centred on x = 0.
 */
export function surfaceNets(sdf, min, max, step, mirror = false) {
  const n = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / step) + 1);
  if (mirror) { n[0] += n[0] % 2; min = [-(n[0] - 1) * step / 2, min[1], min[2]]; }
  const [nx, ny, nz] = n, left = mirror ? nx / 2 : 0, stride = [1, nx, nx * ny];
  const data = new Float32Array(nx * ny * nz), cell = new Int32Array(nx * ny * nz).fill(-1);
  // Blocks well clear of the surface are filled from one sample, so fine grids stay quick to build.
  const B = 4, clear = step * B * 0.87 * 1.7 + step;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = left; i < nx; i += B) {
    const mid = sdf(min[0] + (i + 1.5) * step, min[1] + (j + 1.5) * step, min[2] + (k + 1.5) * step), far = Math.abs(mid) > clear;
    for (let c = k; c < Math.min(k + B, nz); c++) for (let b = j; b < Math.min(j + B, ny); b++) for (let a = i; a < Math.min(i + B, nx); a++) {
      data[a + b * nx + c * nx * ny] = far ? mid : sdf(min[0] + a * step, min[1] + b * step, min[2] + c * step);
    }
  }
  for (let row = 0; row < data.length && mirror; row += nx) for (let a = 0; a < left; a++) data[row + a] = data[row + nx - 1 - a];
  const pos = [], index = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const o = i + j * nx + k * nx * ny;
    if (Math.abs(data[o]) > step * 4) continue;
    let sx = 0, sy = 0, sz = 0, count = 0;
    for (let axis = 0; axis < 3; axis++) {
      const u = (axis + 1) % 3, v = (axis + 2) % 3;
      for (let e = 0; e < 4; e++) {
        const c = [0, 0, 0];
        c[u] = e & 1; c[v] = e >> 1;
        const p = o + c[0] + c[1] * nx + c[2] * nx * ny;
        const d0 = data[p], d1 = data[p + stride[axis]];
        if (d0 < 0 === d1 < 0) continue;
        c[axis] = d0 / (d0 - d1);
        sx += c[0]; sy += c[1]; sz += c[2]; count++;
      }
    }
    if (!count) continue;
    cell[o] = pos.length / 3;
    pos.push(min[0] + (i + sx / count) * step, min[1] + (j + sy / count) * step, min[2] + (k + sz / count) * step);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = i + j * nx + k * nx * ny;
    for (let axis = 0; axis < 3; axis++) {
      const d0 = data[o] < 0, d1 = data[o + stride[axis]] < 0;
      if (d0 === d1) continue;
      const u = stride[(axis + 1) % 3], v = stride[(axis + 2) % 3];
      const a = cell[o], b = cell[o - u], c = cell[o - u - v], d = cell[o - v];
      if (d0) index.push(a, b, c, a, c, d); else index.push(a, c, b, a, d, c);
    }
  }
  const normal = new Float32Array(pos.length), h = step * 0.6;
  for (let i = 0; i < pos.length; i += 3) {
    const x = pos[i], y = pos[i + 1], z = pos[i + 2];
    // Four samples on a tetrahedron give the gradient.
    const a = sdf(x + h, y - h, z - h), b = sdf(x - h, y - h, z + h), c = sdf(x - h, y + h, z - h), d = sdf(x + h, y + h, z + h);
    const gx = a - b - c + d, gy = c + d - a - b, gz = b + d - a - c;
    const l = Math.hypot(gx, gy, gz) || 1;
    normal[i] = gx / l; normal[i + 1] = gy / l; normal[i + 2] = gz / l;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(normal, 3));
  g.setIndex(index);
  return g;
}

export function distanceToSegment(p, a, b, out = new Vector3()) {
  out.subVectors(b, a);
  const t = Math.min(Math.max(((p.x - a.x) * out.x + (p.y - a.y) * out.y + (p.z - a.z) * out.z) / out.lengthSq(), 0), 1);
  return Math.hypot(p.x - a.x - out.x * t, p.y - a.y - out.y * t, p.z - a.z - out.z * t);
}
