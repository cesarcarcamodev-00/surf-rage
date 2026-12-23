import { IcosahedronGeometry, Vector3 } from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createRandom, fbm } from './MathHelpers.js';

/** Higher keeps the edges between splits crisper. */
const SHARP = 38;

/**
 * A boulder about one unit in radius: a ball split along flat planes, with worn edges and a rough skin.
 * The same seed gives the same boulder at every level of detail.
 */
export function buildRock(seed, detail) {
  const g = new IcosahedronGeometry(1, detail);
  // Shared corners give smooth shading; the splits stay visible because they are real shapes.
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  const rock = mergeVertices(g, 1e-4), p = rock.attributes.position, v = new Vector3(), rnd = createRandom(seed);
  const planes = Array.from({ length: 11 }, () => ({ n: new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(), d: 0.62 + rnd() * 0.34 }));
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    // Distance to the nearest split, softened so that edges look worn.
    let sum = Math.exp(-SHARP * 1.08);
    for (const { n, d } of planes) { const c = n.dot(v); if (c > 0.05) sum += Math.exp((-SHARP * d) / c); }
    const r = -Math.log(sum) / SHARP + (fbm(v.x * 2.6 + v.z * 1.9 + seed, v.y * 2.6 + v.z + 5) - 0.47) * 0.2 + (fbm(v.x * 7 + v.y * 3 + seed, v.z * 7 - v.y * 4) - 0.47) * 0.09;
    p.setXYZ(i, v.x * r * 1.15, v.y * r * 0.85, v.z * r);
  }
  rock.computeVertexNormals();
  return rock;
}
