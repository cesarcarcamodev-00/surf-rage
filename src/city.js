import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm, lerp, smoothstep, valueNoise } from './Helpers/MathHelpers.js';
import { buildPalm } from './Helpers/PlantHelpers.js';
import { NOISE_GLSL, patchMaterial } from './Helpers/ShaderHelpers.js';
import { createBannerTexture } from './Helpers/TextureHelpers.js';

/** Height of the streets above the water, and the size of a city block with half a street on each side. */
const QUAY = 2.4, BLOCK = 38;
const WALLS = ['#c9b79c', '#b5654a', '#d8d2c6', '#8f9aa5', '#c98f5e', '#a8b8b0', '#e0c9a6', '#77818f'];
const SIGNS = ['#ff2d78', '#ffd21f', '#00d5c8', '#ff7a1a', '#7b4dff'];

/** Ground height of the city: deep canals between flat quays, and a bay that opens to the sea. `d` is the distance to the racing line. */
export function cityHeight(x, z, d, [bx, bz, br]) {
  const width = 31 + 13 * valueNoise(x * 0.011 + 7, z * 0.011 + 3);
  let land = smoothstep(width, width + 6, d);
  land *= smoothstep(0, 7, Math.hypot(x - bx, z - bz) - br);
  land *= 1 - smoothstep(600, 608, Math.max(Math.abs(x), Math.abs(z)));
  return lerp(-6.4 - 2.5 * smoothstep(45, 110, d), QUAY, land);
}

/** Streets, pavements and the stone sides of the canals. */
export const createCityGround = () => patchMaterial(new THREE.MeshStandardMaterial({ roughness: 0.9 }), {
  vertexHead: 'varying vec3 vTW; varying vec3 vTN;\n',
  vertex: { begin_vertex: 'vTW=(modelMatrix*vec4(position,1.)).xyz; vTN=normal;' },
  fragmentHead: `varying vec3 vTW; varying vec3 vTN;\n${NOISE_GLSL}\n`,
  fragment: {
    color_fragment: /* glsl */`
      float gpx=length(dFdx(vTW))+length(dFdy(vTW)), top=smoothstep(.75,.95,normalize(vTN).y)*smoothstep(1.6,2.2,vTW.y), grime=fbmN(vTW.xz*.13);
      vec2 lot=abs(mod(vTW.xz+${BLOCK / 2}.,${BLOCK}.)-${BLOCK / 2}.); float edge=max(lot.x,lot.y), street=smoothstep(14.2,14.5,edge);
      // Paving slabs on the pavement, a dashed line down the middle of the street.
      vec2 slab=abs(fract(vTW.xz*.5)-.5); float joint=smoothstep(.47,.49,max(slab.x,slab.y))*smoothstep(.12,.03,gpx);
      vec3 paving=vec3(.52,.49,.45)*(.8+.35*grime)*(1.-.35*joint);
      float along=lot.x>lot.y?vTW.z:vTW.x, dash=smoothstep(18.8,18.85,edge)*step(.5,fract(along*.2))*step(min(lot.x,lot.y),13.)*smoothstep(.3,.08,gpx);
      vec3 road=mix(vec3(.085,.088,.095)*(.75+.6*grime),vec3(.8,.75,.6),dash);
      // Large stone blocks, dark and green where the water reaches.
      float side=abs(vTN.x)>abs(vTN.z)?vTW.z:vTW.x, row=floor(vTW.y/.7); vec2 st=vec2(side/1.6+.5*mod(row,2.),vTW.y/.7), sj=abs(fract(st)-.5);
      vec3 stoneC=vec3(.40,.37,.33)*(.7+.35*hash21(floor(st))+.3*grime)*(1.-.45*smoothstep(.45,.49,max(sj.x,sj.y))*smoothstep(.2,.05,gpx));
      stoneC=mix(stoneC,vec3(.05,.075,.035),smoothstep(.9,.1,vTW.y+grime*.5));
      diffuseColor.rgb=mix(stoneC,mix(paving,road,street),top);`,
  },
});

/** A box standing on the ground, given by its middle, size and foot. */
const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);

/** One material for every house. Windows are worked out from the real size, so tall and wide houses share a shape. */
const createFacade = () => patchMaterial(new THREE.MeshStandardMaterial({ roughness: 0.85 }), {
  vertexHead: 'varying vec3 vFP; varying vec3 vFN; varying float vFH;\n',
  vertex: { begin_vertex: 'vFP=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vFN=normal; vFH=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.0713);' },
  fragmentHead: `varying vec3 vFP; varying vec3 vFN; varying float vFH;\n${NOISE_GLSL}\n`,
  fragment: {
    color_fragment: /* glsl */`
      float hpx=length(dFdx(vFP))+length(dFdy(vFP)); vec3 hn=abs(vFN); float roof=step(.6,hn.y), modern=step(.55,vFH), shop=step(vFP.y,4.);
      vec2 hu=hn.x>hn.z?vFP.zy:vFP.xy, hc=mix(mix(vec2(3.3,3.5),vec2(1.7,3.6),modern),vec2(5.,4.),shop);
      vec2 hf=hu/hc, hi=floor(hf), hd=abs(fract(hf)-.5), hl=mix(mix(vec2(.27,.30),vec2(.45,.38),modern),vec2(.43,.33),shop), hs=min(vec2(hpx)/hc*.6+.01,.45);
      float pane=smoothstep(hl.x+hs.x,hl.x-hs.x,hd.x)*smoothstep(hl.y+hs.y,hl.y-hs.y,hd.y)*(1.-roof), blur=smoothstep(.4,1.5,hpx/hc.x);
      float lamp=mix(step(.72,hash21(hi+floor(vFH*97.))),.28,blur);
      vec3 wall=diffuseColor.rgb*(.82+.3*vnoise(hu*vec2(.35,.12)+vFH*40.))*(1.-.14*smoothstep(.46,.49,hd.y)*(1.-blur));
      diffuseColor.rgb=mix(mix(wall,vec3(.20,.20,.21),roof),vec3(.035,.055,.08),pane);`,
    roughnessmap_fragment: 'roughnessFactor=mix(.88,.14,pane);',
    emissivemap_fragment: /* glsl */`
      vec3 neon=mix(vec3(1.,.70,.36),.55+.45*cos(6.283*(hash21(hi+vFH*31.)+vec3(0.,.33,.67))),shop*.55);
      totalEmissiveRadiance+=neon*pane*mix(lamp*.75,.9,shop);`,
  },
});

/** Spots along both quays: `step` metres apart and `back` metres behind the edge of the water. */
function quaySpots({ course, terrain }, step, back) {
  const out = [];
  for (let s = 0; s < course.length; s += step) for (const side of [-1, 1]) for (let lane = 30; lane < 62; lane++) {
    const p = course.at(s, lane * side);
    if (terrain.heightAt(p.x, p.z) < QUAY - 0.04) continue;
    const q = course.at(s, (lane + back) * side), t = course.tangentAt(s);
    q.y = QUAY;
    // On the inside of a bend this can be the water of the next stretch.
    if (terrain.heightAt(q.x, q.z) > QUAY - 0.04) out.push(Object.assign(q, { turn: Math.atan2(-t.z * side, t.x * side) }));
    break;
  }
  return out;
}

function addInstances(scene, geometry, material, list, place) {
  const mesh = new THREE.InstancedMesh(geometry, material, list.length), o = new THREE.Object3D(), c = new THREE.Color();
  list.forEach((item, i) => { o.rotation.set(0, 0, 0); o.scale.setScalar(1); c.set('#fff'); place(o, c, item, i); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); mesh.setColorAt(i, c); });
  scene.add(mesh);
  return mesh;
}

function addHouses({ scene, course, terrain, rnd, track }, bridges) {
  // A house with a lift room, one with a chimney, and a tower that narrows twice.
  const shapes = [
    mergeGeometries([box(1, 1, 1), box(0.3, 0.05, 0.35, 0.2, 1, -0.1)]),
    mergeGeometries([box(1, 1, 1), box(1.05, 0.025, 1.05, 0, 0.965), box(0.1, 0.1, 0.1, -0.3, 1, 0.3)]),
    mergeGeometries([box(1, 0.62, 1), box(0.78, 0.26, 0.78, 0, 0.62), box(0.5, 0.12, 0.5, 0, 0.88), box(0.03, 0.14, 0.03, 0, 1)]),
  ];
  const lists = shapes.map(() => []), reach = Math.ceil(580 / BLOCK);
  for (let i = -reach; i <= reach; i++) for (let j = -reach; j <= reach; j++) {
    const x = i * BLOCK, z = j * BLOCK, d = course.nearest(x, z).distance, half = 10 + rnd() * 3.2, chance = rnd(), tall = rnd(), color = Math.floor(rnd() * WALLS.length);
    const corners = [[-1, -1], [-1, 1], [1, -1], [1, 1], [0, 0]];
    if (d > 330 || corners.some(([a, b]) => terrain.heightAt(x + a * (half + 3), z + b * (half + 3)) < QUAY - 0.03)) continue;
    if (bridges.some((b) => Math.hypot(b.x - x, b.z - z) < 24) || Math.hypot(track.wheel[0] - x, track.wheel[1] - z) < 58) continue;
    // Low along the water, with the towers of the centre behind.
    const centre = smoothstep(0.42, 0.72, fbm(x * 0.006 + 3, z * 0.006 + 8)), back = smoothstep(45, 130, d);
    const height = 11 + tall * 17 + back * (12 + centre * 85 * (0.4 + 0.6 * tall));
    lists[height > 48 ? 2 : chance < 0.5 ? 0 : 1].push({ x, z, half, height, color });
  }
  const facade = createFacade();
  shapes.forEach((shape, k) => addInstances(scene, shape, facade, lists[k], (o, c, h) => {
    o.position.set(h.x, QUAY - 0.1, h.z); o.scale.set(h.half * 2, h.height, h.half * 2); c.set(WALLS[h.color]);
  }));
}

/** Arched bridges high enough to ride under. Returns the spots where they land. */
function addBridges({ scene, course, track }) {
  const shape = new THREE.Shape();
  shape.moveTo(-62, -7); shape.lineTo(-62, 12.4); shape.quadraticCurveTo(0, 17, 62, 12.4); shape.lineTo(62, -7); shape.lineTo(50, -7); shape.lineTo(50, 1.5);
  shape.bezierCurveTo(38, 11.5, 18, 12.6, 0, 12.6); shape.bezierCurveTo(-18, 12.6, -38, 11.5, -50, 1.5); shape.lineTo(-50, -7);
  const body = new THREE.ExtrudeGeometry(shape, { depth: 9, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -4.5);
  const material = new THREE.MeshStandardMaterial({ color: '#b9a88f', roughness: 0.85 }), rail = new THREE.MeshStandardMaterial({ color: '#0f7f8c', roughness: 0.5 });
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-62, 13.4, 0), new THREE.Vector3(0, 18, 0), new THREE.Vector3(62, 13.4, 0));
  const railing = mergeGeometries([-4.2, 4.2].map((z) => new THREE.TubeGeometry(curve, 24, 0.22, 6).translate(0, 0, z)));
  const map = createBannerTexture(), banner = new THREE.PlaneGeometry(30, 3.75), sign = new THREE.MeshStandardMaterial({ map, roughness: 0.6, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.35 });
  const ends = [];
  for (const f of track.bridges) {
    const s = f * course.length, t = course.tangentAt(s), group = new THREE.Group();
    group.add(new THREE.Mesh(body, material), new THREE.Mesh(railing, rail));
    // Seen on the way in; riders look along +z.
    const front = new THREE.Mesh(banner, sign); front.position.set(0, 16.4, -4.8); front.rotation.y = Math.PI; group.add(front);
    group.position.copy(course.at(s)); group.rotation.y = Math.atan2(t.x, t.z);
    scene.add(group);
    for (const lane of [-56, 56]) ends.push(course.at(s, lane));
  }
  return ends;
}

function addStreetLife(world) {
  const { scene, rnd } = world, trees = quaySpots(world, 11, 3.5), lamps = quaySpots(world, 27, 1.4), signs = quaySpots(world, 74, 7);
  world.plant(buildPalm(false), world.leafMaterial, trees, (o, c) => { o.scale.setScalar(0.75 + rnd() * 0.45); c.setHSL(0.25 + rnd() * 0.05, 0.25, 0.75 + rnd() * 0.2); }, { tall: true, far: buildPalm(true), keep: 0.4 });
  const iron = new THREE.MeshStandardMaterial({ color: '#2b3238', roughness: 0.6 });
  const post = mergeGeometries([box(0.16, 5.2, 0.16), box(0.12, 0.12, 1.5, 0, 5.1, 0.6)]);
  const stand = (o, spot) => { o.position.copy(spot); o.rotation.y = spot.turn; };
  addInstances(scene, post, iron, lamps, (o, c, p) => stand(o, p));
  addInstances(scene, box(0.5, 0.18, 0.7, 0, 4.92, 1.25), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#ffc27a', emissiveIntensity: 3 }), lamps, (o, c, p) => stand(o, p));
  const map = createBannerTexture();
  addInstances(scene, mergeGeometries([box(0.3, 6, 0.3, -6), box(0.3, 6, 0.3, 6), box(17, 2.9, 0.3, 0, 5.6, -0.2)]), new THREE.MeshStandardMaterial({ roughness: 0.6 }), signs, (o, c, p, i) => { stand(o, p); c.set(SIGNS[i % SIGNS.length]); });
  addInstances(scene, new THREE.PlaneGeometry(16, 2).translate(0, 7.05, 0.02), new THREE.MeshStandardMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.6 }), signs, (o, c, p) => stand(o, p));
}

/** The big wheel at the end of the first straight. Returns what turns it. */
function addWheel({ scene, track }) {
  const R = 32, CABINS = 16, hub = QUAY + R + 5, group = new THREE.Group(), turning = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: '#f2f4f5', roughness: 0.45 }), rims = [], legs = [];
  for (const x of [-1.6, 1.6]) {
    rims.push(new THREE.TorusGeometry(R, 0.35, 6, 64).translate(0, 0, x).toNonIndexed());
    for (let i = 0; i < CABINS / 2; i++) rims.push(new THREE.BoxGeometry(R * 2, 0.16, 0.16).rotateZ((i / CABINS) * Math.PI * 2).translate(0, 0, x).toNonIndexed());
    for (const s of [-1, 1]) legs.push(new THREE.CylinderGeometry(0.5, 0.8, hub + 2, 8).translate(0, -(hub + 2) / 2, 0).rotateZ(s * 0.32).translate(0, 0, x * 2));
  }
  turning.add(new THREE.Mesh(mergeGeometries(rims), white));
  const cabins = new THREE.InstancedMesh(box(3, 2.8, 2.6, 0, -3.2), new THREE.MeshStandardMaterial({ roughness: 0.4, emissive: '#ffb066', emissiveIntensity: 0.12 }), CABINS), o = new THREE.Object3D();
  for (let i = 0; i < CABINS; i++) cabins.setColorAt(i, new THREE.Color(SIGNS[i % SIGNS.length]));
  cabins.frustumCulled = false;
  group.add(turning, cabins, new THREE.Mesh(mergeGeometries(legs), white));
  group.position.set(track.wheel[0], hub, track.wheel[1]); group.rotation.y = Math.PI / 2;
  scene.add(group);
  return (t) => {
    turning.rotation.z = t * 0.06;
    for (let i = 0; i < CABINS; i++) { const a = t * 0.06 + (i / CABINS) * Math.PI * 2; o.position.set(Math.cos(a) * R, Math.sin(a) * R, 0); o.updateMatrix(); cabins.setMatrixAt(i, o.matrix); }
    cabins.instanceMatrix.needsUpdate = true;
  };
}

/** Everything that makes the city track a city. Returns a function that moves its moving parts. */
export function addCity(world) {
  addHouses(world, addBridges(world));
  addStreetLife(world);
  return addWheel(world);
}
