import { Vector2, Vector4 } from 'three';
import { smoothstep } from './Helpers/MathHelpers.js';

const G = 9.81;
// heading (rad), amplitude (m), wavelength (m), steepness
const SPEC = [
  [0.5, 0.5, 61, 0.9],
  [1.15, 0.34, 37, 0.9],
  [-0.25, 0.2, 22, 0.85],
  [1.9, 0.1, 12.5, 0.8],
  [0.1, 0.05, 7.1, 0.7],
];

export const WAVES = SPEC.map(([a, amp, len, q]) => {
  const k = (Math.PI * 2) / len;
  return { dx: Math.cos(a), dz: Math.sin(a), amp, k, w: Math.sqrt(G * k), q };
});

export const waveUniforms = {
  uWaveA: { value: WAVES.map((w) => new Vector4(w.dx, w.dz, w.k, w.w)) },
  uWaveB: { value: WAVES.map((w) => new Vector2(w.amp, w.q)) },
  uTime: { value: 0 },
  /** 1 is the open sea; calmer waters have less. */
  uSwell: { value: 1 },
};

/** The GPU version of Ocean.sample: rendering and physics share one wave model. */
export const WAVES_GLSL = /* glsl */`
#define NW ${WAVES.length}
uniform vec4 uWaveA[NW]; uniform vec2 uWaveB[NW]; uniform float uTime,uSwell;
float waveAtt(float depth){ return uSwell*mix(.12,1.,smoothstep(.3,7.,depth)); }
vec3 waveDisplace(vec2 p,float att){ vec3 d=vec3(0.);
  for(int i=0;i<NW;i++){ float ph=uWaveA[i].z*dot(uWaveA[i].xy,p)-uWaveA[i].w*uTime; float a=uWaveB[i].x*att;
    d.xz+=uWaveA[i].xy*(uWaveB[i].y*a*cos(ph)); d.y+=a*sin(ph); } return d; }
vec3 waveNormal(vec2 p,float att){ vec3 n=vec3(0.,1.,0.);
  for(int i=0;i<NW;i++){ float ph=uWaveA[i].z*dot(uWaveA[i].xy,p)-uWaveA[i].w*uTime; float ka=uWaveA[i].z*uWaveB[i].x*att;
    n.xz-=uWaveA[i].xy*(ka*cos(ph)); n.y-=uWaveB[i].y*ka*sin(ph); } return normalize(n); }
`;

export class Ocean {
  constructor(terrain) { this.terrain = terrain; }

  /** Water surface at a world position: height, vertical velocity and slope. */
  sample(x, z, t, out) {
    const att = waveUniforms.uSwell.value * (0.12 + 0.88 * smoothstep(0.3, 7, -this.terrain.heightAt(x, z)));
    let px = x, pz = z;
    // Undo the horizontal Gerstner displacement so we read the crest that is really here.
    for (let it = 0; it < 2; it++) {
      let ox = 0, oz = 0;
      for (const w of WAVES) {
        const c = Math.cos(w.k * (w.dx * px + w.dz * pz) - w.w * t) * w.q * w.amp * att;
        ox += w.dx * c; oz += w.dz * c;
      }
      px = x - ox; pz = z - oz;
    }
    let h = 0, vy = 0, sx = 0, sz = 0;
    for (const w of WAVES) {
      const ph = w.k * (w.dx * px + w.dz * pz) - w.w * t, a = w.amp * att, c = Math.cos(ph);
      h += a * Math.sin(ph); vy -= a * w.w * c;
      sx += w.dx * w.k * a * c; sz += w.dz * w.k * a * c;
    }
    out.h = h; out.vy = vy; out.sx = sx; out.sz = sz;
    return out;
  }

  height(x, z, t) { return this.sample(x, z, t, this._tmp ||= {}).h; }
}
