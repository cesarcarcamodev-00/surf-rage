import { BufferGeometry, CatmullRomCurve3, Color, Float32BufferAttribute, IcosahedronGeometry, SphereGeometry, Vector3 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createRandom } from './MathHelpers.js';
import { loft, tint } from './GeometryHelpers.js';
import { LEAF_ATLAS } from './TextureHelpers.js';

const { size, frond: FROND, cluster: CLUSTER, bark: BARK } = LEAF_ATLAS;
/** Texture coordinates of a point inside a region of the leaf atlas; u and v run from 0 to 1. */
const atlasUv = ([x, y, w, h], u, v) => [(x + u * w) / size, 1 - (y + v * h) / size];

/** Moves a geometry's own texture coordinates into a region of the leaf atlas. */
function toRegion(geometry, region) {
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, ...atlasUv(region, uv.getX(i), uv.getY(i)));
  return geometry;
}

/** Gives every corner the same solid spot of the atlas, for parts without a leaf outline. */
function toSolid(geometry) {
  const uv = geometry.attributes.uv, spot = atlasUv(BARK, 0.5, 0.5);
  for (let i = 0; i < uv.count; i++) uv.setXY(i, ...spot);
  return geometry;
}

function fromLists(pos, nor, uv, col, index) {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  g.setIndex(index);
  return g;
}

/**
 * A crown of arching fronds around a point. Each frond is a strip folded along its rib.
 * `rise` is the starting angle of the oldest and the youngest frond, `dead` how many of the oldest are brown.
 */
function buildCrown({ top, fronds, segments, length, width, rise, bend, dead = 0, seed = 5 }) {
  const rnd = createRandom(seed), pos = [], nor = [], uv = [], col = [], index = [];
  const young = new Color('#7d9a38'), old = new Color('#3f6420'), brown = new Color('#846842'), c = new Color(), up = new Vector3(), n = new Vector3();
  for (let f = 0; f < fronds; f++) {
    // Leaves grow in a spiral: the oldest hang lowest.
    const age = 1 - f / Math.max(fronds - 1, 1), a = f * 2.39996 + rnd() * 0.35, withered = f < dead;
    const dir = new Vector3(Math.cos(a), 0, Math.sin(a)), side = new Vector3(-dir.z, 0, dir.x);
    const len = length * (0.82 + rnd() * 0.3) * (withered ? 0.8 : 1), start = rise[1] + (rise[0] - rise[1]) * age + (rnd() - 0.5) * 0.25, curl = bend * (0.8 + rnd() * 0.45);
    const fold = (0.2 + 0.45 * age + rnd() * 0.15) * (withered ? 1.6 : 1), twist = (rnd() - 0.5) * 0.5, p = top.clone();
    for (let i = 0; i <= segments; i++) {
      const u = i / segments, angle = Math.max(start - curl * Math.pow(u, 1.25), -1.5);
      if (i) p.addScaledVector(dir, (Math.cos(angle) * len) / segments).setY(p.y + (Math.sin(angle) * len) / segments);
      up.copy(dir).multiplyScalar(-Math.sin(angle)).setY(Math.cos(angle));
      const w = width * (withered ? 0.6 : 1);
      for (const s of [-1, 0, 1]) {
        const roll = twist * u * s;
        pos.push(p.x + side.x * s * w - up.x * Math.abs(s) * w * fold, p.y - Math.abs(s) * w * fold * up.y + roll * w, p.z + side.z * s * w - up.z * Math.abs(s) * w * fold);
        n.copy(up).addScaledVector(side, s * fold * 0.9).addScaledVector(dir, 0.25).normalize();
        nor.push(n.x, n.y, n.z);
        uv.push(...atlasUv(FROND, u, 0.5 + s * 0.5));
        // Little light reaches the heart of the crown.
        if (withered) c.copy(brown); else c.copy(old).lerp(young, Math.min((1 - age) * 0.55 + u * 0.45, 1));
        c.multiplyScalar(0.5 + 0.5 * Math.min(u * 2.6 + (1 - age) * 0.3, 1));
        col.push(c.r, c.g, c.b);
      }
      if (i) for (const k of [0, 1]) { const b = pos.length / 3 - 6 + k; index.push(b, b + 1, b + 3, b + 1, b + 4, b + 3); }
    }
  }
  return fromLists(pos, nor, uv, col, index);
}

/** A leaning palm with a ringed trunk. The far version has fewer fronds and no nuts. */
export function buildPalm(far) {
  const V = Vector3, top = new V(1.9, 7.8, 0), rings = far ? 5 : 14, sides = far ? 5 : 9, rows = [];
  const curve = new CatmullRomCurve3([new V(0, -1, 0), new V(0.25, 2, 0), new V(0.9, 5, 0), top.clone()]);
  for (let i = 0; i <= rings; i++) {
    const u = i / rings, p = curve.getPoint(u), r = 0.125 + 0.03 * (1 - u) + 0.17 * Math.exp(-Math.max(u - 0.1, 0) * 13) + 0.05 * Math.max(u - 0.93, 0) / 0.07, row = [];
    for (let j = 0; j <= sides; j++) { const a = (j / sides) * Math.PI * 2; row.push(new V(p.x + Math.cos(a) * r, p.y, p.z - Math.sin(a) * r)); }
    rows.push(row);
  }
  const parts = [tint(toRegion(loft(rows), BARK), '#a08a72')];
  parts.push(buildCrown(far
    ? { top, fronds: 13, segments: 4, length: 4, width: 0.72, rise: [-0.35, 1.25], bend: 1.35 }
    : { top, fronds: 24, segments: 7, length: 4, width: 0.62, rise: [-0.75, 1.35], bend: 1.35, dead: 3 }));
  if (!far) for (let i = 0; i < 5; i++) {
    const a = i * 1.26 + 0.4;
    parts.push(tint(toSolid(new SphereGeometry(0.13, 7, 5).scale(1, 1.2, 1).translate(top.x + Math.cos(a) * 0.23, top.y - 0.2 - (i % 2) * 0.1, Math.sin(a) * 0.23)), i % 3 ? '#6b7a2c' : '#7d5a34'));
  }
  return mergeGeometries(parts);
}

/** A knee-high fern: a crown of short fronds straight from the ground. */
export const buildFern = (far) => buildCrown({
  top: new Vector3(0, -0.05, 0), fronds: far ? 7 : 13, segments: far ? 2 : 4, length: 1.25, width: 0.24, rise: [0.35, 1.25], bend: 1.3, seed: 11,
});

/** A bush of leafy twigs, about one unit in radius, around a dark core that hides the gaps. */
export function buildBush(far) {
  const rnd = createRandom(21), pos = [], nor = [], uv = [], col = [], index = [], cards = far ? 16 : 52, half = far ? 0.6 : 0.4;
  const out = new Vector3(), face = new Vector3(), x = new Vector3(), y = new Vector3(), p = new Vector3();
  for (let i = 0; i < cards; i++) {
    // Evenly spread over the upper part of a ball, then roughened.
    const h = 1 - ((i + 0.5) / cards) * 1.55, a = i * 2.39996, r = Math.sqrt(Math.max(1 - h * h, 0)), reach = 0.62 + rnd() * 0.3;
    out.set(Math.cos(a) * r, h, Math.sin(a) * r);
    face.copy(out).add(p.set(rnd() - 0.5, rnd() - 0.3, rnd() - 0.5).multiplyScalar(1.5)).normalize();
    x.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(face).normalize(); y.crossVectors(face, x);
    const size1 = half * (0.8 + rnd() * 0.5), light = 0.75 + rnd() * 0.35, base = pos.length / 3;
    for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      p.copy(out).multiplyScalar(reach).addScaledVector(x, s * size1).addScaledVector(y, t * size1);
      p.y *= 0.8;
      pos.push(p.x, p.y, p.z);
      // Lit like one rounded mass rather than a pile of cards.
      face.copy(p).setY(p.y + 0.25).normalize(); nor.push(face.x, face.y, face.z);
      uv.push(...atlasUv(CLUSTER, s * 0.5 + 0.5, t * 0.5 + 0.5));
      const shade = light * (0.4 + 0.6 * Math.min(Math.max(p.y + 0.35, 0) / 0.9, 1)); col.push(shade, shade, shade * 0.9);
    }
    index.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const core = new IcosahedronGeometry(0.66, far ? 0 : 1).scale(1, 0.8, 1);
  // The heart of the twig picture has no holes, so the core looks like more leaves in the shade.
  toRegion(core, [CLUSTER[0] + CLUSTER[2] * 0.32, CLUSTER[1] + CLUSTER[3] * 0.32, CLUSTER[2] * 0.36, CLUSTER[3] * 0.36]);
  core.setIndex([...Array(core.attributes.position.count).keys()]);
  return mergeGeometries([tint(core, '#8f8f86'), fromLists(pos, nor, uv, col, index)]);
}

/** A swamp cypress: a trunk that spreads out at the water, flat clumps of leaves and moss hanging from them. Eight units tall. */
export function buildCypress(far) {
  const V = Vector3, rnd = createRandom(33), sides = far ? 6 : 14, rows = [], parts = [], pos = [], nor = [], uv = [], col = [], index = [];
  for (const y of far ? [-0.6, 0.4, 1.6, 7.6] : [-0.6, -0.1, 0.25, 0.6, 1, 1.6, 2.6, 4.4, 6.2, 7.8]) {
    const row = [], r = 0.21 * (1 - Math.max(y, 0) * 0.085) + 0.42 * Math.exp(-Math.max(y, -0.2) * 1.5), folds = 0.2 * Math.exp(-Math.max(y, 0) * 0.8);
    for (let j = 0; j <= sides; j++) { const a = (j / sides) * Math.PI * 2, q = r * (1 + folds * Math.cos(a * 7)); row.push(new V(Math.cos(a) * q + Math.sin(y * 0.6) * 0.12, y, -Math.sin(a) * q)); }
    rows.push(row);
  }
  parts.push(tint(toRegion(loft(rows), BARK), '#8a7a68'));
  const clumps = far ? 5 : 10, c = new Color('#8f9c78');
  for (let i = 0; i < clumps; i++) {
    const u = i / (clumps - 1), a = i * 2.39996 + rnd() * 0.5, y = 4.1 + u * 3.8, reach = (2.1 - u * 1.75) * (0.8 + rnd() * 0.35), s = (1.45 - u * 0.45) * (far ? 1.35 : 1);
    const at = new V(Math.cos(a) * reach, y, Math.sin(a) * reach);
    parts.push(tint(buildBush(true).scale(s, s * 0.5, s).translate(at.x, at.y, at.z), '#a3b06a'));
    if (!far) { const limb = [new V(0.05, y - 0.55, 0), at], side = new V(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(0.05); parts.push(tint(toRegion(loft(limb.map((p) => [p.clone().sub(side), p.clone().setY(p.y + 0.07), p.clone().add(side), p.clone().setY(p.y - 0.07), p.clone().sub(side)])), BARK), '#7d6e5d')); }
    // Moss: a frond hung by its stem.
    for (let k = 0; k < (far ? 1 : 3); k++) {
      const b = pos.length / 3, turn = rnd() * 6.28, w = 0.2 + rnd() * 0.16, drop = 1 + rnd() * 1.3, x = at.x + (rnd() - 0.5) * s * 1.3, z = at.z + (rnd() - 0.5) * s * 1.3, dx = Math.cos(turn) * w, dz = Math.sin(turn) * w;
      for (const [q, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) {
        pos.push(x + dx * q, y - 0.1 - v * drop, z + dz * q); nor.push(at.x * 0.3, 0.6, at.z * 0.3); uv.push(...atlasUv(FROND, 0.05 + v * 0.93, 0.5 + q * 0.5));
        const shade = 0.75 + v * 0.45; col.push(c.r * shade, c.g * shade, c.b * shade);
      }
      index.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
  }
  parts.push(fromLists(pos, nor, uv, col, index));
  return mergeGeometries(parts);
}

/** A tuft of reeds. */
export const buildReeds = (far) => toSolid(buildCrown({
  top: new Vector3(0, -0.1, 0), fronds: far ? 6 : 13, segments: far ? 1 : 3, length: 1.7, width: far ? 0.05 : 0.03, rise: [1.05, 1.5], bend: 0.55, dead: 2, seed: 17,
}));
