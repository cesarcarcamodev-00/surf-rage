import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { tint } from './Helpers/GeometryHelpers.js';
import { fbm, lerp, smoothstep, valueNoise } from './Helpers/MathHelpers.js';
import { buildCypress, buildReeds } from './Helpers/PlantHelpers.js';
import { NOISE_GLSL, patchMaterial, TERRAIN_GLSL } from './Helpers/ShaderHelpers.js';
import { WAVES_GLSL, waveUniforms } from './waves.js';

/** Ground height of the swamp: a deep channel between low mud banks, with shallow pools behind them. `d` is the distance to the racing line. */
export function swampHeight(x, z, d) {
  const width = 25 + 11 * valueNoise(x * 0.018 + 3, z * 0.018 + 8);
  const mud = lerp(-1.7 + 3.9 * fbm(x * 0.022 + 40, z * 0.022 + 11), -10, smoothstep(640, 670, Math.max(Math.abs(x), Math.abs(z))));
  return lerp(-6.4, mud, smoothstep(width, width + 9, d));
}

/** Wet mud at the water, moss and rotting leaves above it. */
export const createSwampGround = () => patchMaterial(new THREE.MeshStandardMaterial({ roughness: 0.95 }), {
  vertexHead: 'varying vec3 vTW;\n', vertex: { begin_vertex: 'vTW=(modelMatrix*vec4(position,1.)).xyz;' },
  fragmentHead: `varying vec3 vTW;\n${NOISE_GLSL}\n`,
  fragment: {
    color_fragment: /* glsl */`
      float tn=fbmN(vTW.xz*.11), tf=vnoise(vTW.xz*1.9), h=vTW.y+(tn-.5)*.7, wet=smoothstep(.45,.1,h);
      vec3 mud=mix(vec3(.115,.082,.046),vec3(.20,.15,.085),tf)*mix(1.,.55,wet), moss=mix(vec3(.075,.13,.028),vec3(.23,.27,.07),clamp(tn*1.4-.3+tf*.4,0.,1.));
      diffuseColor.rgb=mix(mud,moss,smoothstep(.25,.7,h))*mix(.5,1.,smoothstep(-.6,.3,vTW.y));`,
    roughnessmap_fragment: 'roughnessFactor=mix(.96,.45,wet);',
  },
});

/** Places along both sides of the course, between two distances from the racing line. */
function banksideSpots({ course, terrain, rnd }, count, near, far, accept) {
  const out = [];
  for (let tries = 0; out.length < count && tries < count * 30; tries++) {
    const p = course.at(rnd() * course.length, (near + (far - near) * rnd()) * (rnd() < 0.5 ? -1 : 1));
    p.y = terrain.heightAt(p.x, p.z);
    if (accept(p.y) && course.nearest(p.x, p.z).distance > near) out.push(p);
  }
  return out;
}

/** The trees riders weave through, each with a lantern on the side they come from. */
function addCourseTrees(world) {
  const { course, scene, track, obstacles, rnd } = world, spots = [], lamps = [];
  for (const [share, lane, size] of track.trees) {
    const s = share * course.length, p = course.at(s, lane).setY(-0.4), t = course.tangentAt(s);
    spots.push(p);
    obstacles.push({ x: p.x, z: p.z, r: 0.62 * size });
    lamps.push(p.clone().addScaledVector(t, -0.62 * size).setY(2.7));
  }
  world.plant(buildCypress(false), world.leafMaterial, spots, (o, c) => {
    o.scale.setScalar(track.trees[spots.findIndex((p) => p.equals(o.position))][2]);
    c.setHSL(0.24 + rnd() * 0.05, 0.3, 0.6);
  }, { tall: true, keep: 1, far: buildCypress(true) });
  const lamp = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.2, 0.22, 3, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 2.5, 0.7) }), lamps.length), m = new THREE.Matrix4();
  lamps.forEach((p, i) => lamp.setMatrixAt(i, m.makeTranslation(p.x, p.y, p.z)));
  scene.add(lamp);
}

/** Leaves lying on the water, with a flower here and there. They ride the waves. */
function addLilies({ course, terrain, scene, track, rnd }, extra) {
  const pads = [], m = new THREE.InstancedMesh(
    new THREE.CircleGeometry(1, 11, 0.2, Math.PI * 2 - 0.45).rotateX(-Math.PI / 2),
    floating(new THREE.MeshStandardMaterial({ roughness: 0.55, side: THREE.DoubleSide }), terrain), track.lilies.length * 46 + extra.length);
  for (const [share, lane, radius] of track.lilies) for (let i = 0; i < 46; i++) {
    const a = i * 2.39996, r = radius * Math.sqrt((i + 0.5) / 46), s = share * course.length;
    pads.push([course.at(s + Math.cos(a) * r * 1.5 + rnd() * 0.8, lane + Math.sin(a) * r + rnd() * 0.8), 0.55 + rnd() * 0.55]);
  }
  for (const p of extra) pads.push([p, 0.4 + rnd() * 0.7]);
  const o = new THREE.Object3D(), c = new THREE.Color(), blooms = [];
  pads.forEach(([p, size], i) => {
    o.position.set(p.x, 0.07 + rnd() * 0.04, p.z); o.rotation.set(0, rnd() * 6.28, 0); o.scale.setScalar(size); o.updateMatrix();
    m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.setHSL(0.24 + rnd() * 0.06, 0.62, 0.17 + rnd() * 0.13));
    if (rnd() < 0.13) blooms.push(o.position.clone());
  });
  const petals = [0, 1].flatMap((ring) => Array.from({ length: 7 }, (_, i) => new THREE.ConeGeometry(0.1, 0.42, 4).scale(1, 1, 0.4).translate(0, 0.2, 0).rotateX(ring ? 0.5 : 1.05).rotateY((i + ring / 2) * 0.898)));
  const flower = new THREE.InstancedMesh(mergeGeometries(petals), floating(new THREE.MeshStandardMaterial({ roughness: 0.6 }), terrain), blooms.length);
  blooms.forEach((p, i) => { o.position.copy(p).setY(0.12); o.scale.setScalar(1.1); o.updateMatrix(); flower.setMatrixAt(i, o.matrix); flower.setColorAt(i, c.set(i % 3 ? '#ff8fc0' : '#fff2e6')); });
  for (const mesh of [m, flower]) { mesh.frustumCulled = false; mesh.layers.set(2); scene.add(mesh); }
}

/** Lifts every copy of a model with the waves under it. */
const floating = (material, terrain) => patchMaterial(material, {
  uniforms: { ...waveUniforms, ...terrain.uniforms }, vertexHead: `${WAVES_GLSL}${TERRAIN_GLSL}\n`,
  vertex: { begin_vertex: 'transformed.y+=waveDisplace(instanceMatrix[3].xz,waveAtt(-terrainHeight(instanceMatrix[3].xz))).y/length(instanceMatrix[1].xyz);' },
});

/** Wooden cabins on stilts, with warm light behind their windows. */
function addCabins({ course, scene, track, obstacles }) {
  const box = (w, h, d, x, y, z, color) => tint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), color), wood = [], glass = [];
  wood.push(box(8.4, 0.3, 7.4, 0, 2.3, 0, '#5b4630'), box(5.6, 3, 4.4, 0.6, 3.95, -0.7, '#6d4c33'));
  for (const x of [-3.9, 0, 3.9]) for (const z of [-3.4, 3.4]) wood.push(box(0.32, z > 0 ? 6.4 : 5, 0.32, x, z > 0 ? 0.7 : 0, z, '#43321f'));
  for (const s of [-1, 1]) wood.push(tint(new THREE.BoxGeometry(7, 0.18, 3.6).rotateX(s * 0.55).translate(0.6, 6.15, -0.7 + s * 1.45), s > 0 ? '#5c5140' : '#4f4636'));
  wood.push(box(8, 0.12, 0.14, 0, 3.4, 3.5, '#5b4630'), box(1.1, 2.1, 0.1, -0.9, 3.5, 1.53, '#33251a'));
  for (const [x, z, w, d] of [[1.6, 1.52, 1.3, 0.1], [3.42, -0.7, 0.1, 1.4], [-2.22, -0.7, 0.1, 1.4], [0.6, -2.92, 1.4, 0.1]]) glass.push(new THREE.BoxGeometry(w, 1.05, d).translate(x, 4.05, z));
  const body = mergeGeometries(wood), light = mergeGeometries(glass), m = new THREE.Matrix4();
  const meshes = [new THREE.InstancedMesh(body, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }), track.cabins.length), new THREE.InstancedMesh(light, new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 1.75, 0.55) }), track.cabins.length)];
  track.cabins.forEach(([share, lane], i) => {
    const s = share * course.length, p = course.at(s, lane), t = course.tangentAt(s), side = Math.sign(lane);
    m.makeRotationY(Math.atan2(-t.z * side, t.x * side)).setPosition(p.x, 0, p.z);
    for (const mesh of meshes) mesh.setMatrixAt(i, m);
    obstacles.push({ x: p.x, z: p.z, r: 4.6 });
  });
  scene.add(...meshes);
}

function addFireflies({ course, scene, rnd }) {
  const pos = [], count = 520;
  for (let i = 0; i < count; i++) { const p = course.at(rnd() * course.length, (rnd() - 0.5) * 90); pos.push(p.x, 0.8 + rnd() * 5, p.z); }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const points = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: { uTime: waveUniforms.uTime }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`uniform float uTime; varying float vOn;
      void main(){ float k=position.x*3.1+position.z*1.7; vec3 p=position+vec3(sin(uTime*.5+k),.6*sin(uTime*.8+k*2.),cos(uTime*.4+k*1.3))*1.6;
        vec4 v=viewMatrix*vec4(p,1.); vOn=smoothstep(-.1,.8,sin(uTime*1.6+k*5.))*smoothstep(110.,50.,-v.z)*smoothstep(3.,8.,-v.z);
        gl_Position=projectionMatrix*v; gl_PointSize=clamp(projectionMatrix[1][1]*46./-v.z,1.5,9.); }`,
    fragmentShader: 'varying float vOn; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(1.5,1.5,.45)*vOn*pow(max(1.-d,0.),1.6),1.); }',
  }));
  points.frustumCulled = false; points.renderOrder = 3; points.layers.set(1);
  scene.add(points);
}

/** Everything that makes the swamp track a swamp. */
export function addSwamp(world) {
  const { rnd, leafMaterial } = world;
  addCourseTrees(world);
  const near = buildCypress(false), far = buildCypress(true), swampy = (y) => y > -2.2 && y < 1.6, grow = (o, c) => {
    o.scale.setScalar(1.7 + rnd() * 1.5); o.position.y -= 0.2; o.rotation.x = (rnd() - 0.5) * 0.1;
    c.setHSL(0.22 + rnd() * 0.1, 0.35, 0.34 + rnd() * 0.24);
  };
  // The front rows are what riders see and what the water mirrors; the forest behind only fills the gaps.
  world.plant(near, leafMaterial, banksideSpots(world, 800, 27, 58, swampy), grow, { tall: true, far });
  world.plant(far, leafMaterial, banksideSpots(world, 1200, 58, 150, swampy), grow, { mirrored: false });
  world.plant(buildReeds(false), leafMaterial, banksideSpots(world, 2600, 25, 60, (y) => y > -0.9 && y < 0.55), (o, c) => {
    o.scale.setScalar(1 + rnd() * 0.9); o.position.y = Math.max(o.position.y, -0.5);
    c.setHSL(0.19 + rnd() * 0.08, 0.4, 0.42 + rnd() * 0.25);
  }, { mirrored: false, small: true, far: buildReeds(true) });
  addLilies(world, banksideSpots(world, 700, 21, 48, (y) => y < -0.4));
  addCabins(world);
  addFireflies(world);
}
