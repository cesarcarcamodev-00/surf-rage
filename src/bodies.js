import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { distanceToSegment, loft, sdCapsule, sdEllipsoid, smax, smin, surfaceNets } from './Helpers/GeometryHelpers.js';
import { smoothstep } from './Helpers/MathHelpers.js';

const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

/** Bones run from one joint to the next. `r` is the flesh radius used for skinning. */
export const BONES = [
  { a: 'pelvis', b: 'belly', r: 0.12 }, { a: 'belly', b: 'chest', r: 0.13 }, { a: 'chest', b: 'head', r: 0.06 },
  { a: 'shL', b: 'elL', r: 0.05 }, { a: 'shR', b: 'elR', r: 0.05 }, { a: 'elL', b: 'wrL', r: 0.038, extend: 0.12 }, { a: 'elR', b: 'wrR', r: 0.038, extend: 0.12 },
  { a: 'hipL', b: 'knL', r: 0.078 }, { a: 'hipR', b: 'knR', r: 0.078 }, { a: 'knL', b: 'anL', r: 0.05 }, { a: 'knR', b: 'anR', r: 0.05 },
  { a: 'anL', b: 'toL', r: 0.04 }, { a: 'anR', b: 'toR', r: 0.04 },
  { a: 'hair0', b: 'hair1', r: 0.03 }, { a: 'hair1', b: 'hair2', r: 0.03 }, { a: 'hair2', b: 'hair3', r: 0.03 }, { a: 'hair3', b: 'hair4', r: 0.03 }, { a: 'hair4', b: 'hair5', r: 0.02 },
];
const FLESH = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], TAIL = [2, 13, 14, 15, 16, 17];
/** Heads are modelled this much above where they sit, which sets the length of the neck. */
export const HEAD_DROP = 0.047;
const HEAD_TOP = 1.66 - HEAD_DROP;
export const HAIR = Object.fromEntries([[1.762, -0.092], [1.738, -0.165], [1.61, -0.2], [1.43, -0.205], [1.24, -0.2], [1.04, -0.19]].map(([y, z], i) => [`hair${i}`, v3(0, y - HEAD_DROP, z)]));

/** Joint positions of the standing sculpts, in metres. Left is +x. */
const JOINTS = {
  woman: { sh: v3(0.155, 1.412, -0.008), el: v3(0.383, 1.254, -0.012), wr: v3(0.592, 1.109, 0.03), hip: v3(0.098, 0.93, 0), kn: v3(0.094, 0.5, 0.02), an: v3(0.086, 0.085, -0.015), to: v3(0.098, 0.035, 0.15) },
  man: { sh: v3(0.192, 1.42, -0.005), el: v3(0.43, 1.255, -0.012), wr: v3(0.647, 1.105, 0.035), hip: v3(0.095, 0.93, 0), kn: v3(0.102, 0.5, 0.025), an: v3(0.102, 0.085, -0.015), to: v3(0.118, 0.035, 0.165) },
};

// ---- Sculpting -----------------------------------------------------------

function headSdf(ax, low, z, man) {
  const y = low + HEAD_DROP;
  let d = sdEllipsoid(ax, y - 1.713, z + 0.012, 0.075, 0.09, 0.095);
  if (!man) {
    // Slim oval face, soft cheeks, small chin, shallow sockets around large eyes.
    d = smin(d, sdEllipsoid(ax, y - 1.658, z - 0.022, 0.0535, 0.074, 0.064), 0.04);
    d = smin(d, sdEllipsoid(ax, y - 1.5935, z - 0.065, 0.0125, 0.011, 0.012), 0.034);
    d = smin(d, sdEllipsoid(ax - 0.036, y - 1.663, z - 0.054, 0.02, 0.018, 0.021), 0.03);
    d = smax(d, -sdEllipsoid(ax - 0.032, y - 1.684, z - 0.104, 0.024, 0.0125, 0.02), 0.014);
    d = smin(d, sdEllipsoid(ax - 0.0315, y - 1.681, z - 0.0655, 0.0195, 0.0125, 0.0145), 0.005);
    d = smin(d, sdCapsule(ax, y, z, _slimBridge, _slimTip, 0.0036, 0.0056), 0.012);
    d = smin(d, sdEllipsoid(ax - 0.0052, y - 1.6525, z - 0.0905, 0.0048, 0.0044, 0.0075), 0.006);
    const m = y - ax * ax * 9;
    d = smin(d, sdEllipsoid(ax - 0.004, m - 1.6318 + ax * 0.12, z - 0.0785, 0.0135, 0.0045, 0.0095), 0.005);
    d = smin(d, sdEllipsoid(ax, m - 1.6215, z - 0.0765, 0.0135, 0.0058, 0.0108), 0.005);
    return smin(d, sdEllipsoid(ax - 0.074, y - 1.677, z + 0.008, 0.0065, 0.024, 0.015), 0.01);
  }
  d = smin(d, sdEllipsoid(ax, y - 1.655, z - 0.022, 0.06, 0.076, 0.066), 0.04);
  d = smin(d, sdEllipsoid(ax - 0.044, y - 1.617, z - 0.016, 0.018, 0.022, 0.034), 0.028);
  d = smin(d, sdEllipsoid(ax, y - 1.592, z - 0.068, 0.026, 0.017, 0.018), 0.028);
  d = smin(d, sdEllipsoid(ax - 0.028, y - 1.713, z - 0.076, 0.03, 0.012, 0.0145), 0.02);
  d = smin(d, sdEllipsoid(ax - 0.044, y - 1.672, z - 0.056, 0.022, 0.015, 0.023), 0.024);
  d = smax(d, -sdEllipsoid(ax - 0.032, y - 1.692, z - 0.1, 0.018, 0.011, 0.014), 0.012);
  d = smin(d, sdCapsule(ax, y, z, _bridge, _tip, 0.0078, 0.0112), 0.012);
  d = smin(d, sdEllipsoid(ax - 0.0095, y - 1.6575, z - 0.091, 0.0085, 0.0068, 0.01), 0.007);
  const m = y - ax * ax * 5.5; // Mouth corners curve up.
  d = smin(d, sdEllipsoid(ax - 0.005, m - 1.6335 + ax * 0.12, z - 0.0815, 0.021, 0.0046, 0.009), 0.004);
  d = smin(d, sdEllipsoid(ax, m - 1.6218, z - 0.079, 0.0205, 0.006, 0.01), 0.004);
  return smin(d, sdEllipsoid(ax - 0.077, y - 1.677, z + 0.008, 0.007, 0.029, 0.016), 0.01);
}
const _slimBridge = v3(0, 1.692, 0.0795), _slimTip = v3(0, 1.6555, 0.0955);
const _bridge = v3(0, 1.697, 0.084), _tip = v3(0, 1.664, 0.1005);

/** Closed hand around a grip: palm, four curled fingers, thumb. */
function handSdf(ax, y, z, w, s) {
  const u = (ax - w.x) * 0.82 - (y - w.y) * 0.57, v = (ax - w.x) * 0.57 + (y - w.y) * 0.82, q = z - w.z;
  let d = sdEllipsoid(u - 0.045, v - 0.004, q - 0.012, 0.05 * s, 0.021 * s, 0.041 * s);
  for (let i = 0; i < 4; i++) {
    const c = -0.022 + i * 0.0215, r = (i === 0 ? 0.0088 : 0.0102) * s, bend = 0.088 - Math.abs(i - 2) * 0.004;
    d = smin(d, sdCapsule(u, v, q, v3(0.07, 0.01, c), v3(bend + 0.012, -0.012, c), r, r), 0.008);
    d = smin(d, sdCapsule(u, v, q, v3(bend + 0.012, -0.012, c), v3(0.07, -0.036, c), r, r * 0.92), 0.004);
  }
  d = smin(d, sdCapsule(u, v, q, v3(0.02, 0, 0.042), v3(0.055, -0.014, 0.062), 0.014 * s, 0.0115 * s), 0.014);
  return smin(d, sdCapsule(u, v, q, v3(0.055, -0.014, 0.062), v3(0.082, -0.028, 0.05), 0.0115 * s, 0.0095 * s), 0.005);
}

function footSdf(ax, y, z, a, s) {
  const x = ax - a.x, q = z - a.z;
  let d = sdCapsule(x, y, q, v3(0, 0.036, -0.03), v3(0.008, 0.03, 0.12), 0.034 * s, 0.03 * s);
  d = smin(d, sdCapsule(x, y, q, v3(0, 0.08, 0.005), v3(0.004, 0.034, 0.11), 0.034 * s, 0.022 * s), 0.03);
  d = smin(d, sdEllipsoid(x, y - 0.088, q - 0.0, 0.037 * s, 0.014, 0.02), 0.015);
  for (let i = 0; i < 5; i++) {
    const c = -0.019 + i * 0.0145, r = (i === 0 ? 0.0125 : 0.0088) * s, l = 0.183 - i * 0.0085;
    d = smin(d, sdCapsule(x, y, q, v3(c, 0.02, 0.13), v3(c * 1.12, 0.012, l * s), r, r * 0.95), 0.007);
  }
  return smax(d, 0.003 - y, 0.006);
}

/** Torso and legs, without arms and head. Shorts are cut from the same shape. */
function trunkSdf(ax, y, z, man) {
  let d;
  if (man) {
    d = smin(sdEllipsoid(ax, y - 1.3, z + 0.004, 0.172, 0.185, 0.118), sdEllipsoid(ax, y - 1.11, z, 0.144, 0.15, 0.1), 0.07);
    d = smin(d, sdEllipsoid(ax, y - 0.965, z + 0.008, 0.152, 0.11, 0.104), 0.05);
    d = smin(d, sdEllipsoid(ax - 0.072, y - 0.91, z + 0.052, 0.083, 0.09, 0.077), 0.035);
    // Lats, shoulder girdle, trapezius.
    d = smin(d, sdEllipsoid(ax - 0.125, y - 1.29, z + 0.036, 0.07, 0.14, 0.06), 0.035);
    d = smin(d, sdCapsule(ax, y, z, v3(0, 1.45, -0.012), v3(0.17, 1.418, -0.005), 0.062, 0.06), 0.045);
    d = smin(d, sdCapsule(ax, y, z, v3(0.025, 1.525, -0.022), v3(0.155, 1.455, -0.016), 0.032, 0.028), 0.04);
    // Chest, with a soft lower edge and a groove down the breastbone.
    d = smin(d, sdEllipsoid(ax - 0.082, y - 1.338, z - 0.07, 0.088, 0.07, 0.048), 0.022);
    d = smax(d, -sdCapsule(ax, y, z, v3(0, 1.41, 0.142), v3(0, 1.0, 0.118), 0.016, 0.01), 0.02);
    for (let i = 0; i < 4; i++) d = smin(d, sdEllipsoid(ax - 0.033, y - 1.02 - i * 0.06, z - 0.083 - Math.min(i, 2) * 0.006, 0.034, 0.033, 0.0185), 0.016);
    d = smax(d, -sdCapsule(ax, y, z, v3(0, 1.36, -0.142), v3(0, 1.0, -0.12), 0.013, 0.013), 0.035);
  } else {
    // Rib cage, waist, and a pelvis that flares into full hips.
    d = smin(sdEllipsoid(ax, y - 1.3, z + 0.004, 0.138, 0.165, 0.099), sdEllipsoid(ax, y - 1.125, z + 0.002, 0.109, 0.13, 0.083), 0.06);
    d = smin(d, sdEllipsoid(ax, y - 0.945, z + 0.006, 0.148, 0.13, 0.098), 0.09);
    d = smin(d, sdEllipsoid(ax - 0.1, y - 0.868, z + 0.006, 0.072, 0.17, 0.084), 0.065);
    d = smin(d, sdEllipsoid(ax - 0.079, y - 0.89, z + 0.056, 0.086, 0.095, 0.08), 0.035);
    d = smin(d, sdCapsule(ax, y, z, v3(0, 1.44, -0.014), v3(0.138, 1.412, -0.008), 0.049, 0.043), 0.045);
    d = smin(d, sdEllipsoid(ax - 0.052, y - 1.355, z - 0.05, 0.06, 0.075, 0.042), 0.04);
    d = smin(d, sdEllipsoid(ax - 0.071, y - 1.29, z - 0.08, 0.066, 0.066, 0.062), 0.024);
    // Soft midline and navel, and the hollow of the spine.
    d = smax(d, -sdCapsule(ax, y, z, v3(0, 1.21, 0.103), v3(0, 1.06, 0.104), 0.008, 0.008), 0.026);
    d = smax(d, -sdEllipsoid(ax, y - 1.062, z - 0.096, 0.0055, 0.009, 0.012), 0.008);
    d = smax(d, -sdCapsule(ax, y, z, v3(0, 1.36, -0.122), v3(0, 1.02, -0.112), 0.011, 0.012), 0.036);
  }
  // Collarbones.
  d = smin(d, sdCapsule(ax, y, z, v3(0.018, 1.43, man ? 0.066 : 0.05), v3(man ? 0.16 : 0.13, 1.448, 0.012), 0.007, 0.006), 0.018);
  const L = JOINTS[man ? 'man' : 'woman'];
  let leg = smin(sdCapsule(ax, y, z, L.hip, L.kn, man ? 0.09 : 0.092, man ? 0.056 : 0.049), sdEllipsoid(ax - L.kn.x - 0.008, y - (man ? 0.75 : 0.765), z - 0.012, man ? 0.077 : 0.078, man ? 0.22 : 0.19, man ? 0.085 : 0.086), 0.05);
  if (man) leg = smin(leg, sdEllipsoid(ax - 0.075, y - 0.575, z - 0.045, 0.026, 0.05, 0.026), 0.02);
  leg = smin(leg, sdCapsule(ax, y, z, L.kn, L.an, man ? 0.051 : 0.044, man ? 0.035 : 0.0275), 0.03);
  leg = smin(leg, sdEllipsoid(ax - L.kn.x - 0.001, y - 0.37, z + 0.024, man ? 0.052 : 0.0455, 0.13, man ? 0.055 : 0.049), 0.03);
  leg = smin(leg, sdEllipsoid(ax - L.kn.x, y - 0.508, z - 0.04, 0.034, 0.04, man ? 0.031 : 0.025), 0.025);
  return smin(d, leg, 0.025);
}

function skinSdf(x, y, z, man) {
  const ax = Math.abs(x), L = JOINTS[man ? 'man' : 'woman'];
  if (y > HEAD_TOP) return headSdf(ax, y, z, man);
  if (y < 0.19) return smin(footSdf(ax, y, z, L.an, man ? 1 : 0.88), sdCapsule(ax, y, z, L.kn, L.an, man ? 0.051 : 0.044, man ? 0.035 : 0.0275), 0.03);
  let d = trunkSdf(ax, y, z, man);
  if (y > 0.95) {
    d = smin(d, sdCapsule(ax, y, z, v3(0, 1.42, -0.008), v3(0, 1.57, 0.002), man ? 0.06 : 0.039, man ? 0.056 : 0.032), man ? 0.04 : 0.034);
    // Throat muscles running to the collarbone.
    d = smin(d, sdCapsule(ax, y, z, v3(0.014, 1.44, man ? 0.052 : 0.04), v3(man ? 0.045 : 0.032, 1.575 - (man ? 0 : 0.02), -0.012), 0.009, man ? 0.011 : 0.008), 0.016);
    // Muscles lie along the bone: `u` runs from joint to joint, `v` across it.
    const along = (A, B, t, up) => { const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy), px = ax - A.x - dx * t, py = y - A.y - dy * t; return [(px * dx + py * dy) / l, (py * dx - px * dy) / l - up]; };
    const [bu, bv] = along(L.sh, L.el, 0.55, man ? 0.008 : 0.003), [tu, tv] = along(L.sh, L.el, 0.45, man ? -0.012 : -0.006), [fu, fv] = along(L.el, L.wr, 0.24, 0), [du, dv] = along(L.sh, L.el, 0.12, 0.004);
    let arm = sdCapsule(ax, y, z, L.sh, L.el, man ? 0.05 : 0.0385, man ? 0.04 : 0.0295);
    arm = smin(arm, sdEllipsoid(du, dv, z, man ? 0.095 : 0.075, man ? 0.07 : 0.05, man ? 0.071 : 0.05), 0.04);
    arm = smin(arm, sdEllipsoid(bu, bv, z - (man ? 0.018 : 0.01), man ? 0.092 : 0.09, man ? 0.052 : 0.036, man ? 0.045 : 0.033), 0.03);
    arm = smin(arm, sdEllipsoid(tu, tv, z + (man ? 0.02 : 0.012), man ? 0.1 : 0.095, man ? 0.052 : 0.036, man ? 0.043 : 0.033), 0.03);
    arm = smin(arm, sdCapsule(ax, y, z, L.el, L.wr, man ? 0.041 : 0.0295, man ? 0.028 : 0.0205), 0.025);
    arm = smin(arm, sdEllipsoid(fu, fv, z - 0.002, 0.1, man ? 0.05 : 0.0345, man ? 0.045 : 0.032), 0.035);
    if (ax > L.wr.x - 0.06) arm = smin(arm, handSdf(ax, y, z, L.wr, man ? 1 : 0.88), 0.014);
    d = smin(d, arm, 0.028);
  }
  return y > 1.47 ? smin(d, headSdf(ax, y, z, man), 0.022) : d;
}

/**
 * Bikini cut, as GLSL over sculpting space: signed distance to the fabric edge,
 * negative inside. Painted onto the body so that it always fits.
 */
export const SUIT_GLSL = /* glsl */`
float suitEdge(vec3 p){
  float ax=abs(p.x), front=smoothstep(-.03,.03,p.z), ahead=step(0.,p.z);
  float cup=(length(vec2((ax-.076)/.073,(p.y-1.284)/.072))-1.)*.07; cup=max(max(cup,p.y-1.342+abs(ax-.082)*.55),(.012-p.z)*.7);
  float band=max(abs(p.y-1.229)-.0105,ax-.2);
  float strap=max(abs(ax-.082)-.0065,mix(1.229,1.325,ahead)-p.y); strap=max(strap,p.y-1.5);
  float line=mix(.806+smoothstep(.04,.18,ax)*.112,.81+smoothstep(.012,.18,ax)*.114,front);
  float brief=max(p.y-.968-ax*.05,(line-p.y)*.8); brief=max(brief,ax-.24);
  return min(min(cup,band),min(strap,brief));
}`;

/** Loose board shorts to just above the knee. */
function shortsSdf(x, y, z) {
  const ax = Math.abs(x), loose = 0.009 + Math.max(0.98 - y, 0) * 0.055 + Math.sin(ax * 70 + z * 45 + y * 9) * 0.0022 * smoothstep(0.95, 0.7, y);
  return smax(smax(trunkSdf(ax, y, z, true) - loose, y - 1.012, 0.006), 0.615 - y, 0.006);
}

/**
 * Eyes and brows, as GLSL. `face` = gaze, eyelid closing, mouth opening, brow lift.
 * Returns the painted colour; `wet` is 1 on the eyeball so that it can shine.
 */
export const EYE_GLSL = /* glsl */`
vec3 paintEyes(vec3 c,vec3 p,vec3 iris,vec3 hair,vec4 face,out float wet){
  float ax=abs(p.x), side=sign(p.x), t=(ax-.032)/.0188, y=p.y-1.6805-t*.0017, b=min(abs(t),1.);
  float up=.0093*(1.-pow(b,2.3))*(1.-.1*t), lo=-.0077*(1.-pow(b,2.)); up=mix(up,lo+.0004,face.y);
  float px=max(fwidth(p.y),.0002), in1=smoothstep(-px,px,min(up-y,y-lo))*step(abs(t),1.);
  // Soft shadow in the crease and smoky colour near the lashes.
  c*=1.-.42*exp(-pow((y-up-.0022)/.0034,2.))*smoothstep(1.45,.6,abs(t))*(1.-.5*step(y,lo));
  c*=1.-.35*smoothstep(.0009,0.,abs(y-.0125*(1.-b*b*.55)-.0012))*smoothstep(1.05,.7,abs(t))*(1.-face.y);
  vec2 q=vec2(p.x-side*.0316-face.x*.004,y-.0012); float r=length(q)/.0088, ang=atan(q.y,q.x);
  vec3 eye=vec3(.86,.85,.85)*(1.-.22*b*b); eye=mix(eye,vec3(.8,.5,.46),smoothstep(.0035,.001,length(vec2(ax-.0142,y+.0012)))*.7);
  vec3 ir=iris*(.5+.75*vnoise(vec2(ang*9.,r*2.5)))*(1.15-.75*smoothstep(-.004,.006,q.y)); ir=mix(ir,iris*1.7,smoothstep(.62,.42,r)*.35);
  ir*=1.-.75*smoothstep(.78,1.,r); ir=mix(ir,vec3(.008),smoothstep(.46,.4,r)); eye=mix(eye,ir,smoothstep(1.04,.96,r));
  eye*=1.-.55*smoothstep(.0042,0.,up-y);
  eye=mix(eye,vec3(1.),smoothstep(.0018,.0012,length(q-vec2(.0026,.0032)))); eye=mix(eye,vec3(.9),smoothstep(.0011,.0006,length(q-vec2(-.0028,-.0034)))*.6);
  c=mix(c,eye,in1); wet=in1;
  // Upper lashes thicken outwards into a wing; the lower line stays fine.
  float wing=max(t-.92,0.)*.0052, base=(t>1.?0.:up)+wing, thick=(.0016+.0021*smoothstep(-.7,.95,t))*smoothstep(1.34,1.,t)*smoothstep(-1.08,-.9,t);
  float lash=smoothstep(-px,px,min(y-base+.0006,base+thick-y+.00035*sin(ax*5200.)))*step(-1.08,t)*step(t,1.34);
  lash=max(lash,smoothstep(.0008+px,.0002,abs(y-lo))*smoothstep(-.5,.9,t)*step(t,1.)*.65); c=mix(c,vec3(.018,.012,.012),lash);
  float by=p.y-1.7015-face.w*.004-.1*(ax-.03)+max(ax-.041,0.)*.42, bt=smoothstep(.012,.02,ax)*smoothstep(.056,.044,ax);
  float brow=smoothstep(.0029,.0012,abs(by)/(.35+.65*bt))*bt*(.75+.35*vnoise(vec2(p.x*1900.,p.y*500.)));
  return mix(c,hair*.6+.01,clamp(brow,0.,1.)*.82);
}`;

const strands = (x, y, z) => Math.sin(x * 260 + Math.sin(z * 38) * 2.2) * 0.0009 + Math.sin(x * 110 + z * 60 + y * 25) * 0.0016;
/** Where the scalp ends, as GLSL: positive on hair. `p` is in unshifted head space. */
export const SCALP_GLSL = /* glsl */`
float scalpEdge(vec3 p,float woman){ float ax=abs(p.x);
  float e=p.y-(mix(1.632,1.642,woman)+smoothstep(-.03,.075,p.z)*mix(.106,.101,woman)-ax*ax*2.2);
  return min(e,(length(vec3(ax-.082,p.y-1.676,p.z+.006)/vec3(.012,.034,.022))-1.)*.02); }`;
function hairSdf(x, low, z, man) {
  if (!man && low < 1.45) return tailSdf(x, low, z);
  const ax = Math.abs(x), y = low + HEAD_DROP;
  const edge = (man ? 1.632 : 1.642) + smoothstep(-0.03, 0.075, z) * (man ? 0.106 : 0.101) - ax * ax * 2.2;
  // Lies flat at the hairline, where the painted scalp takes over, and gains body above it.
  const thin = (1 - smoothstep(-0.006, man ? 0.022 : 0.03, y - edge)) * 0.0105;
  let d = sdEllipsoid(ax, y - 1.713, z + 0.016, man ? 0.0815 : 0.083, man ? 0.0975 : 0.0995, 0.1035);
  if (man) {
    d = smin(d, sdEllipsoid(x - 0.01, y - 1.798, z - 0.034, 0.056, 0.022, 0.054), 0.03);
    d -= (Math.sin(x * 95 + z * 40) * Math.sin(z * 75 - x * 30 + y * 40)) * 0.0028;
  } else d = smin(d, sdEllipsoid(ax, y - 1.742, z + 0.062, 0.062, 0.06, 0.06), 0.03);
  d = smax(d + thin, 1.625 - y, 0.008);
  d = smax(d, -sdEllipsoid(ax - 0.086, y - 1.676, z + 0.004, 0.016, 0.03, 0.02), 0.006);
  d -= strands(x, y, z);
  if (man) return d;
  // Fringe swept to one side, and longer locks framing the face.
  if (z > -0.02 && low > 1.45) for (const [a, b, c, r] of LOCKS) d = smin(d, Math.min(sdCapsule(x, y, z, a, b, r * 0.8, r), sdCapsule(x, y, z, b, c, r, 0.0028)), 0.011);
  if (low > HAIR.hair0.y + 0.05 || z > -0.03) return d;
  return smin(d, tailSdf(x, low, z), 0.012);
}
function tailSdf(x, low, z) {
  const wave = Math.sin(low * 14) * 0.007 * smoothstep(1.66, 1.4, low);
  let tail = 1;
  for (let i = 0; i < 5; i++) if (low < TAIL_LINE[i].y + 0.12 && low > TAIL_LINE[i + 1].y - 0.12) tail = smin(tail, sdCapsule(x + wave, low, z, TAIL_LINE[i], TAIL_LINE[i + 1], TAIL_R[i], TAIL_R[i + 1]), 0.035);
  return tail - strands(x, low + HEAD_DROP, z * 0.3) * 2.2;
}
const TAIL_LINE = Object.values(HAIR);
const TAIL_R = [0.018, 0.036, 0.044, 0.043, 0.034, 0.006];
const LOCKS = [
  [[0.02, 1.781, 0.045], [-0.034, 1.75, 0.075], [-0.061, 1.7, 0.066], 0.0085], [[0.022, 1.781, 0.047], [-0.02, 1.753, 0.082], [-0.046, 1.702, 0.079], 0.008], [[0.024, 1.781, 0.048], [-0.006, 1.756, 0.085], [-0.029, 1.704, 0.087], 0.008],
  [[0.026, 1.781, 0.048], [0.008, 1.757, 0.085], [-0.012, 1.709, 0.09], 0.0075], [[0.028, 1.781, 0.048], [0.021, 1.757, 0.082], [0.007, 1.718, 0.089], 0.0065], [[0.031, 1.78, 0.045], [0.044, 1.752, 0.072], [0.056, 1.71, 0.069], 0.0085],
  [[0.034, 1.778, 0.04], [0.06, 1.74, 0.06], [0.072, 1.68, 0.052], 0.009], [[-0.01, 1.78, 0.04], [-0.055, 1.74, 0.062], [-0.071, 1.68, 0.053], 0.009],
  [[0.055, 1.76, 0.03], [0.076, 1.69, 0.042], [0.069, 1.575, 0.05], 0.0085], [[-0.055, 1.76, 0.03], [-0.076, 1.69, 0.042], [-0.069, 1.565, 0.05], 0.0085],
].map(([a, b, c, r]) => [v3(...a), v3(...b), v3(...c), r]);
const LENS_Y = 1.6915;
const lensHalf = (b) => Math.max(0.0185 * Math.max(1 - Math.abs((b - 0.45) / 0.4) ** 3, 0) ** 0.42, 0.0026);
/** The glass inside the frame, as GLSL over the same outline. */
export const LENS_GLSL = /* glsl */`
float lensEdge(vec3 p){ float b=atan(abs(p.x)/.083,(p.z-.004)/.103);
  return .0185*pow(max(1.-pow(abs((b-.45)/.4),3.),0.),.42)-abs(p.y-${LENS_Y})-.0021; }`;

/** Wraparound sunglasses. uv.x runs ear to ear, uv.y top to bottom. */
function glassesGeometry(man) {
  const rows = [], w = man ? 0.0855 : 0.0825, n = 92;
  for (let r = 0; r <= 10; r++) {
    const row = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n * 2 - 1) * 1.93, b = Math.abs(a), half = lensHalf(b);
      const drop = r / 10 * 2 - 1, y = LENS_Y - HEAD_DROP - drop * half - smoothstep(0.9, 1.3, b) * -0.004;
      const bulge = 1 - drop * drop * 0.02;
      row.push(v3(Math.sin(a) * w * bulge, y, 0.004 + Math.cos(a) * 0.103 * bulge));
    }
    rows.push(row);
  }
  return loft(rows);
}

function skin(geometry, joints, bones) {
  const n = geometry.attributes.position.count, p = v3(0, 0, 0), tmp = v3(0, 0, 0);
  const idx = new Uint16Array(n * 4), wgt = new Float32Array(n * 4), near = new Float32Array(bones.length);
  const segs = bones.map((k) => { const b = BONES[k], A = joints[b.a], B = joints[b.b]; return { k, a: A, b: b.extend ? B.clone().add(B.clone().sub(A).setLength(b.extend)) : B, r: b.r }; });
  for (let i = 0; i < n; i++) {
    p.fromBufferAttribute(geometry.attributes.position, i);
    let min = 1e9, sum = 0;
    segs.forEach((s, c) => { near[c] = distanceToSegment(p, s.a, s.b, tmp) - s.r; min = Math.min(min, near[c]); });
    const list = [];
    segs.forEach((s, c) => { const w = Math.exp(-(near[c] - min) / 0.028); if (w > 0.004) list.push([s.k, w]); });
    list.sort((a, b) => b[1] - a[1]).length = Math.min(list.length, 4);
    for (const e of list) sum += e[1];
    list.forEach(([k, w], c) => { idx[i * 4 + c] = k; wgt[i * 4 + c] = w / sum; });
  }
  geometry.setAttribute('skinIndex', new THREE.BufferAttribute(idx, 4));
  geometry.setAttribute('skinWeight', new THREE.BufferAttribute(wgt, 4));
  geometry.deleteAttribute('uv');
  return geometry;
}

// ---- Finished bodies -----------------------------------------------------

const LINKS = [
  ['pelvis', 'belly'], ['belly', 'chest'], ['chest', 'head'], ['pelvis', 'chest'], ['shL', 'shR'], ['shL', 'chest'], ['shR', 'chest'], ['shL', 'pelvis'], ['shR', 'pelvis'],
  ['hipL', 'hipR'], ['hipL', 'pelvis'], ['hipR', 'pelvis'], ['hipL', 'chest'], ['hipR', 'chest'], ['shL', 'hipR'], ['shR', 'hipL'], ['shL', 'hipL'], ['shR', 'hipR'], ['belly', 'shL'], ['belly', 'shR'], ['belly', 'hipL'], ['belly', 'hipR'],
  ['head', 'shL'], ['head', 'shR'], ['shL', 'elL'], ['elL', 'wrL'], ['shR', 'elR'], ['elR', 'wrR'], ['hipL', 'knL'], ['knL', 'anL'], ['hipR', 'knR'], ['knR', 'anR'], ['anL', 'toL'], ['anR', 'toR'],
];
// Links that hold the torso rigid when standing; a riding body may bend at the waist.
const FLEX = new Set(['pelvis-chest', 'shL-pelvis', 'shR-pelvis', 'hipL-chest', 'hipR-chest', 'shL-hipR', 'shR-hipL', 'shL-hipL', 'shR-hipR', 'belly-shL', 'belly-shR', 'belly-hipL', 'belly-hipR', 'head-shL', 'head-shR']);

// Sculpting grid relative to the standard model: distant, middle, standard, close-up.
// Level -1 is for riders so far away that only their outline shows.
const GRID = { [-1]: 4, 0: 2.4, 1: 1.6, 2: 1.05, 3: 0.75 };

function createBody(sex) {
  const man = sex === 'man', L = JOINTS[sex], hi = 0.0052;
  const joints = { pelvis: v3(0, 0.96, 0), belly: v3(0, 1.12, 0.002), chest: v3(0, 1.42, 0), head: v3(0, 1.67 - HEAD_DROP, 0.015) };
  for (const k in L) { joints[`${k}L`] = L[k]; joints[`${k}R`] = v3(-L[k].x, L[k].y, L[k].z); }
  const names = Object.keys(joints), bind = { ...joints, ...HAIR }, dist = (a, b) => joints[a].distanceTo(joints[b]);
  const sdf = (x, y, z) => skinSdf(x, y, z, man), wx = L.wr.x, levels = [];
  const links = LINKS.map(([a, b]) => ({ a, b, d: dist(a, b), flex: FLEX.has(`${a}-${b}`) }));
  return {
    sex, bind, names, links, sdf,
    arm1: dist('shL', 'elL'), arm2: dist('elL', 'wrL'), leg1: dist('hipL', 'knL'), leg2: dist('knL', 'anL'), foot: dist('anL', 'toL'),
    spine1: dist('pelvis', 'belly'), spine2: dist('belly', 'chest'), neck: dist('chest', 'head'), shoulder: L.sh.x, hip: L.hip.x,
    geometry(level) {
      if (levels[level]) return levels[level];
      const k = GRID[level], h = hi * k, c = 0.0125 * k, lap = c * 2.2, box = (min, max, step, mirror) => surfaceNets(sdf, min, max, step, mirror);
      // Face, hands and feet are sculpted finer; the pieces overlap along identical surfaces.
      const parts = [
        box([-wx - 0.01, 0.1 - lap, -0.19], [wx + 0.01, 1.49 + lap, 0.19], c, true),
        box([-0.11, 1.49 - lap, -0.13], [0.11, 1.8, 0.14], h, true),
      ];
      for (const s of [1, -1]) {
        const a = [wx - 0.01 - lap, wx + 0.13], f = [L.an.x - 0.06, L.an.x + 0.07], span = ([p, q]) => (s > 0 ? [p, q] : [-q, -p]);
        parts.push(box([span(a)[0], 0.98, -0.05], [span(a)[1], 1.17, 0.15], h * 0.9), box([span(f)[0], -0.02, -0.1], [span(f)[1], 0.1 + lap, 0.2], h));
      }
      // The fringe has fine tips; the ponytail can be coarser.
      const locks = (low, high, step) => surfaceNets((x, y, z) => hairSdf(x, y, z, man), [-0.1, low, man ? -0.14 : -0.27], [0.1, high, 0.12], step);
      return (levels[level] = {
        body: skin(mergeGeometries(parts), bind, FLESH),
        wear: man && skin(surfaceNets(shortsSdf, [-0.26, 0.58, -0.2], [0.26, 1.05, 0.2], 0.0125 * k, true), bind, FLESH),
        hair: skin(mergeGeometries(man ? [locks(1.56, 1.82, 0.0055 * k)] : [locks(1.5, 1.82, 0.0038 * k), locks(0.96, 1.5 + 0.02 * k, 0.0066 * k)]), bind, man ? [2] : TAIL),
        glasses: man && skin(glassesGeometry(man), bind, [2]),
      });
    },
  };
}

const made = {};
/** 'woman' or 'man'. Sculpted once and shared by every rider. */
export const getBody = (sex) => (made[sex] ||= createBody(sex));
