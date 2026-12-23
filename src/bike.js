import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { loft, resampleTable, smoothPath } from './Helpers/GeometryHelpers.js';
import { BUMP_GLSL, NOISE_GLSL, patchMaterial, STAR_GLSL, WET_GLSL } from './Helpers/ShaderHelpers.js';
import { lookUniforms, wetTime } from './looks.js';

const V = THREE.Vector3;
export const HANDLE_PIVOT = new V(0, 0.86, 0.5);
export const STEER_AXIS = new V(0, 0.92, -0.39).normalize();
/** Where the fists close, relative to the handlebar pivot (left side; mirror x for the right). */
export const GRIP = new V(0.37, 0.12, -0.12);

// z, half width, keel, gunwale, footwell, shoulder, spine half width, spine top
const HULL = [
  [-1.62, 0.5, -0.2, 0.1, 0.08, 0.1, 0.24, 0.16], [-1.3, 0.56, -0.29, 0.12, 0.05, 0.09, 0.23, 0.42],
  [-0.8, 0.58, -0.33, 0.14, 0.0, 0.03, 0.21, 0.5], [-0.2, 0.58, -0.35, 0.16, 0.0, 0.05, 0.2, 0.52],
  [0.3, 0.57, -0.35, 0.19, 0.1, 0.24, 0.23, 0.62], [0.7, 0.51, -0.31, 0.24, 0.3, 0.46, 0.24, 0.7],
  [1.1, 0.38, -0.2, 0.31, 0.39, 0.5, 0.19, 0.6], [1.45, 0.2, 0.0, 0.37, 0.42, 0.46, 0.09, 0.49], [1.7, 0.02, 0.33, 0.4, 0.41, 0.42, 0.01, 0.42],
];

// Mesh density for each level of detail: distant, middle, standard, close-up.
const DENSITY = [0.4, 0.7, 1, 1.8];
// Parts too small to see on a distant bike; each one costs a draw call.
const SMALL = new Set(['glass', 'lamps', 'nozzle', 'trim', 'shield']);
// All that is left of a bike that is only an outline.
const OUTLINE = new Set(['lower', 'deck']);
// Never worth drawing in the mirror or the shadow map.
const MINOR = new Set(['glass', 'lamps', 'nozzle', 'trim', 'shield', 'bar']);
const shared = [];
/** Geometry is identical for every bike, so each level is only built once. */
function getGeometry(level) {
  if (shared[level]) return shared[level];
  const n = (count) => Math.max(Math.round(count * DENSITY[level]), 3);
  const rows = resampleTable(HULL, n(44));
  const cap = (list) => [list[0].map(() => new V(0, 0.02, list[0][0].z)), ...list];
  const mirror = (half) => [...half.map((p) => new V(-p.x, p.y, p.z)), ...half.slice(0, -1).reverse()];
  const lower = loft(cap(rows.map(([z, w, k, g]) => mirror(smoothPath([
    new V(w, g, z), new V(w * 0.985, g - 0.1, z), new V(w * 0.93, g - 0.2 - (g - k) * 0.1, z), new V(w * 0.86, g - 0.24 - (g - k) * 0.14, z),
    new V(w * 0.42, k + (g - k) * 0.14, z), new V(0, k, z)], n(16), 0.35)))));
  const deck = loft(cap(rows.map(([z, w, , g, f, m, sw, sy]) => mirror(smoothPath([
    new V(w, g, z), new V(w * 0.99, g + 0.035, z), new V(w * 0.88, g + 0.05, z), new V(w * 0.8, (g + f) / 2 + 0.02, z), new V(w * 0.72, f, z), new V(w * 0.5, Math.min(m, f + 0.05), z),
    new V(Math.min(sw * 1.25, w * 0.48), (m + sy) / 2, z), new V(sw * 0.85, sy - 0.03, z), new V(0, sy, z)], n(30), 0.4)))));
  const rail = loft(rows.map(([z, w, , g]) => { const r = []; for (let i = 0; i <= 8; i++) { const a = (i / 8) * 6.283; r.push(new V(w + 0.008 + Math.cos(a) * 0.028, g + Math.sin(a) * 0.036, z)); } return r; }));
  const rail2 = rail.clone().scale(-1, 1, 1);
  // z, half width, base, top
  const seatRows = resampleTable([[-1.42, 0.02, 0.44, 0.5], [-1.34, 0.17, 0.4, 0.6], [-1.0, 0.2, 0.44, 0.7], [-0.7, 0.19, 0.44, 0.69], [-0.55, 0.18, 0.44, 0.71], [-0.2, 0.155, 0.44, 0.72], [0.08, 0.13, 0.5, 0.74], [0.17, 0.02, 0.56, 0.68]], n(34));
  const seat = loft(seatRows.map(([z, w, b, t]) => mirror(smoothPath([new V(w * 1.02, b, z), new V(w * 1.05, (b + t) / 2, z), new V(w * 0.93, t - 0.05, z), new V(w * 0.6, t - 0.006, z), new V(0, t, z)], n(14)))));
  const cowlRows = resampleTable([[0.1, 0.13, 0.52, 0.64], [0.3, 0.17, 0.55, 0.8], [0.52, 0.2, 0.55, 0.92], [0.74, 0.2, 0.52, 0.86], [1.0, 0.14, 0.5, 0.7], [1.25, 0.02, 0.5, 0.56]], n(26));
  const cowl = loft(cowlRows.map(([z, w, b, t]) => mirror(smoothPath([new V(w * 1.25, b, z), new V(w * 1.08, (b + t) / 2, z), new V(w * 0.85, t - 0.05, z), new V(w * 0.45, t, z), new V(0, t + 0.01, z)], n(14)))));
  const shieldRows = [];
  for (let i = 0; i <= 12; i++) {
    const u = i / 12, row = [];
    for (let j = 0; j <= 16; j++) { const a = (j / 16 - 0.5) * 2.1; row.push(new V(Math.sin(a) * (0.26 - u * 0.05), 0.86 + u * 0.3 * Math.pow(Math.cos(a * 0.62), 0.7), 0.52 + Math.cos(a) * 0.26 - u * 0.2)); }
    shieldRows.push(row);
  }
  const cyl = (r, len, x, y, z, rx = 0, rz = 0) => new THREE.CylinderGeometry(r, r, len, n(14)).applyMatrix4(new THREE.Matrix4().compose(new V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, 0, rz)), new V(1, 1, 1)));
  const barPath = new THREE.CatmullRomCurve3([[-0.46, 0.12, -0.13], [-0.25, 0.12, -0.09], [-0.1, 0.05, 0], [0.1, 0.05, 0], [0.25, 0.12, -0.09], [0.46, 0.12, -0.13]].map((p) => new V(...p)));
  const bar = mergeGeometries([new THREE.TubeGeometry(barPath, n(30), 0.016, n(8)), cyl(0.05, 0.16, 0, 0, 0, -0.4), new THREE.SphereGeometry(0.075, n(16), n(12)).scale(1.5, 0.7, 1).translate(0, 0.07, -0.01)]);
  const grips = mergeGeometries([cyl(0.024, 0.15, 0.39, 0.12, -0.118, 0, Math.PI / 2 + 0.02), cyl(0.024, 0.15, -0.39, 0.12, -0.118, 0, Math.PI / 2 - 0.02)]);
  const pod = (s) => new THREE.SphereGeometry(0.1, n(18), n(12)).scale(1.05, 0.62, 0.8).translate(s * 0.37, 0.92, 0.72);
  const stalk = (s) => cyl(0.018, 0.2, s * 0.27, 0.87, 0.72, 0, s * 1.15);
  const mirrors = mergeGeometries([pod(1), pod(-1), stalk(1), stalk(-1)]);
  const glass = mergeGeometries([1, -1].map((s) => new THREE.CircleGeometry(0.075, 20).scale(1.1, 0.62, 1).rotateY(Math.PI).translate(s * 0.37, 0.92, 0.638)));
  const nozzle = mergeGeometries([new THREE.CylinderGeometry(0.1, 0.13, 0.22, 20, 1, true).rotateX(Math.PI / 2).translate(0, -0.1, -1.68), new THREE.BoxGeometry(0.7, 0.03, 0.2).translate(0, -0.02, -1.7)]);
  const matGeo = mergeGeometries([1, -1].map((s) => new THREE.BoxGeometry(0.17, 0.02, 1.15).translate(s * 0.385, 0.02, -0.5)));
  const lamps = mergeGeometries([1, -1].map((s) => new THREE.SphereGeometry(0.06, n(16), n(10)).scale(1.5, 0.45, 1).rotateY(s * 0.6).translate(s * 0.17, 0.565, 1.14)));
  // Parts that share a material are merged: fewer draw calls for every bike, mirror image and shadow.
  shared[level] = {
    lower, seat, nozzle, glass, lamps, shield: loft(shieldRows),
    deck: mergeGeometries([deck, cowl, mirrors]), trim: mergeGeometries([rail, rail2, matGeo]), bar: mergeGeometries([bar, grips]),
  };
  return shared[level];
}

/** A sticker with the flag of Honduras behind the seat, on a tail in the bike's own colour: white edge, blue, white and blue, five stars. */
const FLAG = /* glsl */`
  vec2 at=vec2(vL.x,(vL.y+vL.z)*.707+.81), edge=abs(at)-vec2(.165,.092);
  float sticker=length(max(edge,0.))+min(max(edge.x,edge.y),0.)-.014, stars=fiveStars(at,vec2(.09,.023),.024);
  float soft=max(fwidth(at.y),.0005)*.7, near=step(vL.z,-1.);
  lc=mix(lc,uA,step(1.27,tail));
  vec3 flag=mix(uA,vec3(.95),smoothstep(soft,-soft,abs(at.y)-.05)); flag=mix(flag,uA,smoothstep(soft,-soft,stars));
  flag=mix(flag,vec3(.95),smoothstep(-soft,soft,sticker+.014));
  lc=mix(lc,flag,near*smoothstep(soft,-soft,sticker));`;

const LIVERY = /* glsl */`
  float diag=vL.z*1.0+abs(vL.x)*.9+vL.y*1.1; vec3 lc=uA;
  lc=mix(lc,uB,smoothstep(.0,.012,diag-.78)); lc=mix(lc,vec3(.95),smoothstep(.0,.012,diag-1.02)); lc=mix(lc,uA,smoothstep(.0,.012,diag-1.12));
  lc=mix(lc,vec3(.95),smoothstep(.0,.012,diag-1.62)); lc=mix(lc,uB,smoothstep(.0,.012,diag-1.7));
  float tail=-vL.z+abs(vL.x)*.5; lc=mix(lc,uB,smoothstep(.0,.012,tail-1.28)); lc=mix(lc,vec3(.02),smoothstep(.0,.012,tail-1.5));
  if(uFlag>.5){ ${FLAG} }
  diffuseColor.rgb=lc;`;

// Wind drives the water backwards along the hull.
const HULL_WATER = 'float water=uDamp*uWetness; vec2 wuv=vec2(vL.y+abs(vL.x)*.8,vL.z);';

export function createBike() {
  const g = getGeometry(2), parts = [], group = new THREE.Group();
  const colors = { uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uFlag: { value: 0 }, uDamp: { value: 0 }, uWetness: lookUniforms.uWetness, uWetTime: wetTime };
  const paint = (code) => patchMaterial(new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.95 }), {
    uniforms: colors, vertexHead: 'varying vec3 vL;\n', vertex: { begin_vertex: 'vL=position;' },
    fragmentHead: `varying vec3 vL; uniform vec3 uA,uB; uniform float uFlag;\n${NOISE_GLSL}${BUMP_GLSL}${WET_GLSL}${STAR_GLSL}`, fragment: {
      color_fragment: code,
      // The film bends reflections in the lacquer; the paint below stays as it is.
      clearcoat_normal_fragment_begin: `${HULL_WATER}
        if(water>.01){ clearcoatNormal=bumpNormal(clearcoatNormal,vViewPosition,waterSheet(wuv,water)*.0034,.05); if(pixelSize(vViewPosition)<.014) clearcoatNormal=bumpNormal(clearcoatNormal,vViewPosition,waterBeads(wuv,water),.014); }`,
    },
  });
  const std = (color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness, side: THREE.DoubleSide });
  const add = (geometry, material, parent = group) => {
    const m = new THREE.Mesh(geometry, material);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    const key = Object.keys(g).find((k) => g[k] === geometry);
    if (MINOR.has(key)) { m.userData.minor = true; m.castShadow = false; m.layers.set(2); }
    parts.push([m, key]);
    return m;
  };
  add(g.lower, paint('diffuseColor.rgb=mix(vec3(.03,.035,.045),mix(vec3(.94),uA,step(.03,vL.y-vL.z*.05)),step(-.08,vL.y-max(vL.z-.6,0.)*.3));'));
  add(g.deck, paint(LIVERY));
  // Rubber and vinyl are dull when dry and shine in patches when wet.
  const soaked = `${HULL_WATER} float pool=water*smoothstep(.25,.7,vnoise(vL.xz*9.)+water*.3); roughnessFactor=mix(roughnessFactor,.16,pool);`;
  const beaded = 'if(water>.01&&pixelSize(vViewPosition)<.014) normal=bumpNormal(normal,vViewPosition,waterBeads(wuv,water),.014);';
  add(g.trim, patchMaterial(std('#171a1f', 0.75), {
    uniforms: colors, vertexHead: 'varying vec3 vL;\n', vertex: { begin_vertex: 'vL=position;' }, fragmentHead: `varying vec3 vL;\n${NOISE_GLSL}${BUMP_GLSL}${WET_GLSL}`,
    fragment: { roughnessmap_fragment: soaked, normal_fragment_maps: beaded },
  }));
  add(g.seat, patchMaterial(std('#1b1e24', 0.62), {
    uniforms: colors, vertexHead: 'varying vec3 vL;\n', vertex: { begin_vertex: 'vL=position;' }, fragmentHead: `varying vec3 vL; uniform vec3 uA;\n${NOISE_GLSL}${BUMP_GLSL}${WET_GLSL}`,
    fragment: { roughnessmap_fragment: soaked, normal_fragment_maps: beaded, color_fragment: 'float sx=abs(vL.x); diffuseColor.rgb=mix(diffuseColor.rgb,uA,smoothstep(.0,.006,sx-.1)*smoothstep(.125,.119,sx)*step(.58,vL.y)); diffuseColor.rgb*=.85+.15*smoothstep(.0,.12,abs(fract(vL.z*11.)-.5));' },
  }));
  add(g.nozzle, std('#8d949c', 0.3, 0.9));
  add(g.glass, std('#ffffff', 0.03, 1));
  const lampMat = std('#ffffff', 0.1); lampMat.emissive.set('#dff4ff'); lampMat.emissiveIntensity = 1.6;
  add(g.lamps, lampMat);
  const shield = add(g.shield, new THREE.MeshPhysicalMaterial({ color: '#0b1a24', roughness: 0.03, transparent: true, opacity: 0.55, side: THREE.DoubleSide, clearcoat: 1, envMapIntensity: 1.6 }));
  shield.castShadow = false;
  const handle = new THREE.Group();
  handle.position.copy(HANDLE_PIVOT);
  add(g.bar, std('#2b3037', 0.35, 0.7), handle);
  group.add(handle);
  return {
    group, handle,
    setLevel(level) { const next = getGeometry(Math.max(level, 0)); for (const [mesh, key] of parts) { mesh.geometry = next[key]; mesh.visible = level > 0 || (level < 0 ? OUTLINE.has(key) : !SMALL.has(key)); } },
    setDamp(v) { colors.uDamp.value = v; },
    /** flag: adds the sticker with the flag of Honduras. */
    setColors(a, b, flag) { colors.uA.value.set(a); colors.uB.value.set(b); colors.uFlag.value = flag ? 1 : 0; },
  };
}
