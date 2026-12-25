import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, createRandom, damp, fbm, smoothstep, valueNoise } from './Helpers/MathHelpers.js';
import { loft, resampleTable, tint } from './Helpers/GeometryHelpers.js';
import { buildBush, buildFern, buildPalm } from './Helpers/PlantHelpers.js';
import { buildRock } from './Helpers/RockHelpers.js';
import { BUMP_GLSL, NOISE_GLSL, patchMaterial, ROCK_GLSL, TERRAIN_GLSL } from './Helpers/ShaderHelpers.js';
import { createBannerTexture, createLeafTexture } from './Helpers/TextureHelpers.js';
import { addCity, cityHeight, createCityGround } from './city.js';
import { addSwamp, createSwampGround, inLilies, swampHeight } from './swamp.js';
import { CONES } from './tracks.js';
import { WAVES_GLSL, waveUniforms } from './waves.js';

export const BRIGHT = ['#ff2d78', '#ffd21f', '#00d5c8', '#ff7a1a', '#7b4dff', '#35d04a', '#ffffff', '#1e8bff'];
const TERRAIN_SIZE = 1400, TERRAIN_RES = 512;
/** Scenery is split into square tiles so off-screen parts are skipped. */
const TILES = 5;
/** Planted at the densest setting; lower settings draw a share of each tile. */
const DENSITY = { lowest: 0.09, low: 0.15, medium: 1 / 3, high: 0.6, ultra: 1 }, MAX_DENSITY = 3;

export class Course {
  constructor(track) {
    const curve = new THREE.CatmullRomCurve3(track.points.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal');
    curve.arcLengthDivisions = 2000;
    this.count = 1024;
    this.points = curve.getSpacedPoints(this.count).slice(0, this.count);
    this.length = curve.getLength();
    this.step = this.length / this.count;
    this.tangents = this.points.map((p, i) => this.points[(i + 1) % this.count].clone()
      .sub(this.points[(i - 1 + this.count) % this.count]).normalize());
  }

  /** Point at a distance along the lap, moved sideways by `lane` metres (positive = left). */
  at(s, lane = 0, out = new THREE.Vector3()) {
    const f = (((s / this.step) % this.count) + this.count) % this.count;
    const i = Math.floor(f) % this.count, j = (i + 1) % this.count;
    out.lerpVectors(this.points[i], this.points[j], f - Math.floor(f));
    const t = this.tangents[i];
    out.x += t.z * lane; out.z -= t.x * lane;
    return out;
  }

  tangentAt(s) {
    return this.tangents[Math.floor((((s / this.step) % this.count) + this.count) % this.count)];
  }

  /** Closest sample index, searching only near `hint` so racers cannot skip across the lap. */
  nearest(x, z, hint = -1, range = 40) {
    let best = 0, bd = Infinity;
    const from = hint < 0 ? 0 : hint - range, to = hint < 0 ? this.count - 1 : hint + range;
    for (let k = from; k <= to; k++) {
      const i = (k + this.count) % this.count, p = this.points[i];
      const d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    return { index: best, distance: Math.sqrt(bd) };
  }
}

export class Terrain {
  constructor(course, track) {
    this.track = track;
    const n = TERRAIN_RES;
    this.size = TERRAIN_SIZE;
    this.data = new Float32Array(n * n);
    const half = new Uint16Array(n * n);
    for (let j = 0, o = 0; j < n; j++) for (let i = 0; i < n; i++, o++) {
      const x = ((i + 0.5) / n - 0.5) * TERRAIN_SIZE, z = ((j + 0.5) / n - 0.5) * TERRAIN_SIZE;
      this.data[o] = this.#shape(x, z, course);
      half[o] = THREE.DataUtils.toHalfFloat(this.data[o]);
    }
    this.texture = new THREE.DataTexture(half, n, n, THREE.RedFormat, THREE.HalfFloatType);
    this.texture.minFilter = this.texture.magFilter = THREE.LinearFilter;
    this.texture.needsUpdate = true;
    this.uniforms = { uTerrain: { value: this.texture }, uTerrainSize: { value: TERRAIN_SIZE } };
  }

  #shape(x, z, course) {
    let d = Infinity;
    for (let i = 0; i < course.count; i += 4) {
      const p = course.points[i];
      d = Math.min(d, (p.x - x) ** 2 + (p.z - z) ** 2);
    }
    if (this.track.city) return cityHeight(x, z, Math.sqrt(d), this.track.bay);
    if (this.track.swamp) return swampHeight(x, z, Math.sqrt(d));
    const wx = x + (fbm(x * 0.012, z * 0.012) - 0.5) * 75, wz = z + (fbm(x * 0.012 + 50, z * 0.012 + 9) - 0.5) * 75;
    let h = -10 + (valueNoise(x * 0.02, z * 0.02) - 0.5) * 3;
    for (const [ix, iz, r, peak] of this.track.islands) {
      const f = 1 - Math.hypot(wx - ix, wz - iz) / r;
      if (f <= 0) continue;
      const ridge = 1 - Math.abs(fbm(x * 0.022 + ix, z * 0.022, 5) * 2 - 1);
      h = Math.max(h, -10 + 13 * smoothstep(0, 0.4, f) + peak * smoothstep(0.3, 0.95, f) * (0.25 + 0.95 * ridge));
    }
    // Keep the racing line deep, then let the seabed climb gently to the beaches.
    return Math.min(h, -6 + Math.max(Math.sqrt(d) - 25, 0) * 0.42 + Math.max(Math.sqrt(d) - 45, 0) * 0.7);
  }

  heightAt(x, z) {
    const n = TERRAIN_RES, fx = (x / TERRAIN_SIZE + 0.5) * n - 0.5, fz = (z / TERRAIN_SIZE + 0.5) * n - 0.5;
    if (!(fx >= 0 && fz >= 0 && fx < n - 1 && fz < n - 1)) return -10;
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, o = j * n + i, d = this.data;
    return (d[o] * (1 - u) + d[o + 1] * u) * (1 - v) + (d[o + n] * (1 - u) + d[o + n + 1] * u) * v;
  }

  createMesh() {
    const n = TERRAIN_RES, cell = TERRAIN_SIZE / n, pos = new Float32Array(n * n * 3), index = [], tiles = Array.from({ length: TILES * TILES }, () => []);
    for (let j = 0, o = 0; j < n; j++) for (let i = 0; i < n; i++, o++) {
      pos[o * 3] = (i + 0.5) * cell - TERRAIN_SIZE / 2;
      pos[o * 3 + 1] = this.data[o];
      pos[o * 3 + 2] = (j + 0.5) * cell - TERRAIN_SIZE / 2;
      if (i === n - 1 || j === n - 1) continue;
      if (Math.max(this.data[o], this.data[o + 1], this.data[o + n], this.data[o + n + 1]) < -6.5) continue;
      const quad = [o, o + n, o + 1, o + 1, o + n, o + n + 1];
      index.push(...quad);
      tiles[Math.floor((j / n) * TILES) * TILES + Math.floor((i / n) * TILES)].push(...quad);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    const material = this.track.city ? createCityGround() : this.track.swamp ? createSwampGround() : patchMaterial(new THREE.MeshStandardMaterial({ roughness: 0.95 }), {
      uniforms: { uTime: waveUniforms.uTime },
      vertexHead: 'varying vec3 vTW; varying vec3 vTN;\n',
      vertex: { begin_vertex: 'vTW=(modelMatrix*vec4(position,1.)).xyz; vTN=normal;' },
      fragmentHead: `varying vec3 vTW; varying vec3 vTN; uniform float uTime;\n${NOISE_GLSL}${BUMP_GLSL}${ROCK_GLSL}\n`,
      fragment: {
        color_fragment: /* glsl */`
          float tn=fbmN(vTW.xz*.09), tf=vnoise(vTW.xz*1.7), tg=vnoise(vTW.xz*7.);
          float th=vTW.y+(tn-.5)*3.; float slope=normalize(vTN).y+(tn-.5)*.25;
          float px=pixelSize(vViewPosition), bare=smoothstep(.80,.62,slope)*smoothstep(1.,3.,vTW.y), green=smoothstep(2.4,4.2,th);
          // Dry sand: soft hollows, wind ripples and grains, each gone before it is too small to see.
          float shore=vTW.y+(tn-.5)*.5+(tf-.5)*.12, wet=smoothstep(.62,.3,shore), hollow=.5, ripple=.5, ripples=0., grain=.5; vec3 sand=vec3(0.);
          if(green<1.&&bare<1.){
            if(vTW.y>-1.){
              float shown=smoothstep(-1.,-.5,vTW.y); hollow=mix(.5,vnoise(vTW.xz*.55+9.),shown); ripples=smoothstep(.09,.02,px)*(1.-wet)*smoothstep(.25,.6,hollow);
              if(ripples>0.) ripple=sin(dot(vTW.xz,vec2(9.,13.))+tn*34.+tf*2.6)*.5+.5;
              if(px<.03) grain=mix(.5,hash21(floor(vTW.xz*170.)),smoothstep(.03,.006,px)*shown);
            }
            sand=mix(vec3(.74,.57,.38),vec3(.90,.76,.56),tn*.6+hollow*.4)*(.93+.168*(grain-.5)+.07*(ripple-.5)*ripples);
            // Shell and pebble flecks gather along the line the last tide reached.
            float tide=exp(-pow((shore-.78)*7.,2.)); sand*=1.-tide*.13*tg;
            if(px<.03&&vTW.y>0.){ float fleck=smoothstep(.9-tide*.14,.93-tide*.14,vnoise(vTW.xz*46.))*smoothstep(.03,.01,px);
              sand=mix(sand,mix(vec3(.30,.22,.16),vec3(.95,.90,.82),step(.5,hash21(floor(vTW.xz*46.+.5)))),fleck*(.35+.45*tide)); }
            sand*=mix(vec3(1.),vec3(.56,.51,.45),wet);
          }
          vec3 grass=mix(vec3(.05,.20,.02),vec3(.26,.46,.05),clamp(tn*1.5-.25+tf*.25,0.,1.))*(.75+.4*tg);
          vec4 rock=bare>0.?stone(vTW,normalize(vTN),px):vec4(0.);
          vec3 tc=mix(sand,grass,green);
          tc=mix(tc,rock.rgb,bare);
          tc*=mix(.55,1.,smoothstep(-.1,.9,vTW.y));
          if(vTW.y<0.){ vec2 cp=vTW.xz*.9; float c1=vnoise(cp+uTime*.7),c2=vnoise(cp*1.3-uTime*.6+5.);
            tc*=1.+1.6*pow(1.-abs(c1-c2),9.)*smoothstep(0.,-.8,vTW.y); }
          diffuseColor.rgb=tc;`,
        roughnessmap_fragment: 'roughnessFactor=mix(.96,.42,wet*(1.-green)*(1.-bare));',
        normal_fragment_maps: /* glsl */`
          { vec2 e=vec2(.22,0.); float soft=green*(1.-bare); vec3 b=vec3(0.);
            if(soft>.01&&length(vViewPosition)<260.){ float n0=vnoise(vTW.xz*1.7)+.4*vnoise(vTW.xz*5.);
              b=vec3(n0-vnoise((vTW.xz+e.xy)*1.7)-.4*vnoise((vTW.xz+e.xy)*5.),0.,n0-vnoise((vTW.xz+e.yx)*1.7)-.4*vnoise((vTW.xz+e.yx)*5.)); }
            normal=normalize(normal+(viewMatrix*vec4(b*.55*soft*smoothstep(260.,30.,length(vViewPosition)),0.)).xyz);
            float lie=(hollow*.16+ripple*ripples*.012+grain*.0012)*(1.-green)*(1.-wet*.8);
            normal=bumpNormal(normal,vViewPosition,mix(lie,rock.a,bare),.6); }`,
      },
    });
    const group = new THREE.Group(), side = TERRAIN_SIZE / TILES;
    tiles.forEach((list, k) => {
      if (!list.length) return;
      const part = new THREE.BufferGeometry();
      part.setAttribute('position', g.attributes.position); part.setAttribute('normal', g.attributes.normal);
      part.setIndex(list);
      part.boundingSphere = new THREE.Sphere(new THREE.Vector3(((k % TILES) + 0.5) * side - TERRAIN_SIZE / 2, 30, (Math.floor(k / TILES) + 0.5) * side - TERRAIN_SIZE / 2), side * 0.72 + 45);
      const mesh = new THREE.Mesh(part, material);
      mesh.receiveShadow = true;
      group.add(mesh);
    });
    return group;
  }
}

/** How close a tile must be for its detailed models, by scenery setting. */
const TREE_RANGE = { lowest: 0, low: 30, medium: 80, high: 170, ultra: 600 };
/** How far ferns and stones, and everything else but palms, are drawn. Each tile skipped saves a draw call. */
const SMALL_RANGE = { lowest: 90, low: 130, medium: 220, high: Infinity, ultra: Infinity }, PLANT_RANGE = { lowest: 240, low: 450, medium: Infinity, high: Infinity, ultra: Infinity };

/** Scenery and floating objects placed around the course. */
export class World {
  constructor(scene, course, terrain, ocean, track) {
    Object.assign(this, { scene, course, terrain, ocean, track });
    this.rnd = createRandom(1234);
    this.obstacles = [];
    this.floaters = [];
    /** Patches of floating leaves on the course. */
    this.lilies = [];
    this.plants = [];
    scene.add(terrain.createMesh());
    this.#leaves();
    if (track.city) this.animate = addCity(this); else if (track.swamp) addSwamp(this); else this.#vegetation();
    this.#buoys();
    this.#limits();
    this.#ramps();
    this.#arch();
    this.#boats();
    this.#balloons();
    if (!track.city && !track.swamp) this.#undergrowth();
  }

  /** Random terrain spots whose height and steepness fall in a range. */
  #spots(count, minH, maxH, maxSlope = 9) {
    const out = [];
    for (let tries = 0; out.length < count && tries < count * 80; tries++) {
      const x = (this.rnd() - 0.5) * 1250, z = (this.rnd() - 0.5) * 1250, y = this.terrain.heightAt(x, z);
      if (y < minH || y > maxH) continue;
      const slope = Math.hypot(this.terrain.heightAt(x + 2, z) - y, this.terrain.heightAt(x, z + 2) - y) / 2;
      if (slope < maxSlope) out.push(new THREE.Vector3(x, y, z));
    }
    return out;
  }

  plant(geometry, material, spots, setup, options) {
    const tiles = Map.groupBy(spots, (p) => `${Math.floor((p.x / TERRAIN_SIZE + 0.5) * TILES)},${Math.floor((p.z / TERRAIN_SIZE + 0.5) * TILES)}`);
    for (const list of tiles.values()) this.#instanceTile(geometry, material, list, setup, options);
  }

  #instanceTile(geometry, material, spots, setup, { mirrored = true, tall = false, small = false, far = null, keep = 0 } = {}) {
    const mesh = new THREE.InstancedMesh(geometry, material, spots.length), o = new THREE.Object3D(), c = new THREE.Color();
    spots.forEach((p, i) => {
      o.position.copy(p); o.rotation.set(0, this.rnd() * 6.28, 0); o.scale.setScalar(1);
      c.set(0xffffff);
      setup(o, c, i);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      mesh.setColorAt(i, c);
    });
    // Layer 2 only reaches the water mirror at the top reflection setting.
    if (!mirrored) mesh.layers.set(2);
    this.plants.push({ mesh, total: spots.length, keep, tall, small, near: geometry, far, box: new THREE.Box3().setFromPoints(spots) });
    this.scene.add(mesh);
  }

  #leaves() {
    this.leafMaterial = patchMaterial(new THREE.MeshStandardMaterial({
      vertexColors: true, side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.75, alphaMap: createLeafTexture(), alphaTest: 0.36, alphaToCoverage: true,
    }), {
      uniforms: { uTime: waveUniforms.uTime },
      vertexHead: 'uniform float uTime;\n',
      vertex: { begin_vertex: 'float swayP=instanceMatrix[3].x*.7+instanceMatrix[3].z; float swayH=max(position.y,0.)*.1; transformed.xz+=vec2(sin(uTime*1.3+swayP),cos(uTime*1.7+swayP))*swayH*swayH*.35; transformed.y+=sin(uTime*3.1+swayP+position.x*2.+position.z*2.)*.07*swayH;' },
      fragment: {
        color_fragment: 'diffuseColor.rgb*=.18+1.05*texture2D(alphaMap,vAlphaMapUv).r;',
        // Both faces of a leaf are lit as the crown is, so cards never show as dark and light tiles.
        normal_fragment_begin: 'normal=normalize(vNormal);',
        // Sunlight shines through leaves, most of all when you look towards the sun. Bark sits in its own corner of the texture.
        lights_fragment_end: /* glsl */`
        #if NUM_DIR_LIGHTS > 0
          float leafy=1.-step(.52,vAlphaMapUv.x)*step(vAlphaMapUv.y,.51); vec3 sunL=directionalLights[0].direction;
          float through=(.35+.65*pow(max(dot(-sunL,geometryViewDir),0.),2.))*(1.-.6*max(dot(normal,sunL),0.));
          reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.95,.35)*directionalLights[0].color*through*leafy*.22;
        #endif`,
      },
    });
  }

  #vegetation() {
    const { rnd } = this;
    this.plant(buildPalm(false), this.leafMaterial, this.#spots(520 * MAX_DENSITY, 1.6, 16, 0.6), (o, c) => {
      o.scale.setScalar(0.85 + rnd() * 0.75); o.rotation.x = (rnd() - 0.5) * 0.2;
      c.setHSL(0.24 + rnd() * 0.06, 0.25, 0.75 + rnd() * 0.2);
    }, { tall: true, far: buildPalm(true) });

    this.plant(buildBush(false), this.leafMaterial, this.#spots(1500 * MAX_DENSITY, 3.4, 60, 1.3), (o, c) => {
      const s = 1.2 + rnd() * 3; o.scale.set(s, s * (0.7 + rnd() * 0.6), s);
      c.setHSL(0.23 + rnd() * 0.07, 0.6, 0.15 + rnd() * 0.12);
    }, { mirrored: false, far: buildBush(true) });
    this.rockMaterial = patchMaterial(new THREE.MeshStandardMaterial({ roughness: 0.9 }), {
      vertexHead: 'varying vec3 vRW; varying vec3 vRN;\n',
      vertex: { begin_vertex: 'vRW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz; vRN=mat3(instanceMatrix)*normal;' },
      fragmentHead: `varying vec3 vRW; varying vec3 vRN;\n${NOISE_GLSL}${BUMP_GLSL}${ROCK_GLSL}\n`,
      fragment: {
        // Waves keep the foot of a boulder dark and shiny, with a band of weed; sand and dust settle on top.
        color_fragment: /* glsl */`
          vec3 rn=normalize(vRN); vec4 rk=stone(vRW*1.7,rn,pixelSize(vViewPosition)); float edge=vnoise(vRW.xz*2.3)*.35, soaked=smoothstep(.75,.35,vRW.y-edge);
          vec3 rc=rk.rgb*1.35; rc=mix(rc,vec3(.55,.45,.33),smoothstep(.6,.95,rn.y)*smoothstep(.35,.7,vnoise(vRW.xz*1.6+3.))*.35*(1.-soaked));
          rc=mix(rc,vec3(.10,.13,.04),soaked*smoothstep(.45,.0,vRW.y-edge)*.6); diffuseColor.rgb*=rc*mix(1.,.5,soaked);`,
        roughnessmap_fragment: 'roughnessFactor=mix(.95,.5,soaked);',
        normal_fragment_maps: 'normal=bumpNormal(normal,vViewPosition,rk.a*.5,.35);',
      },
    });
    this.rockMaterial.userData.rock = true;
    // Two shapes, turned and stretched differently, are enough that no pair looks alike.
    const boulders = this.#spots(260 * MAX_DENSITY, -1.4, 5, 2);
    for (const k of [0, 1]) this.plant(buildRock(3 + k * 4, 7), this.rockMaterial, boulders.filter((_, i) => i % 2 === k), (o, c) => {
      const s = 0.5 + rnd() * rnd() * 4.5; o.scale.set(s, s, s * 1.2); o.rotation.x = rnd();
      c.setHSL(0.07, 0.1, 0.72 + rnd() * 0.28);
    }, { far: buildRock(3 + k * 4, 2) });

    const canopy = tint(new THREE.ConeGeometry(1.7, 0.75, 10, 1, true).translate(0, 2.4, 0), '#ffffff');
    const pole = tint(new THREE.CylinderGeometry(0.04, 0.04, 3, 5, 1, true).translate(0, 1, 0), '#ffffff');
    this.plant(mergeGeometries([canopy, pole]), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.7 }),
      this.#spots(170 * MAX_DENSITY, 0.9, 2.3, 0.35), (o, c) => { c.set(BRIGHT[Math.floor(rnd() * 8)]); o.rotation.z = 0.18; }, { mirrored: false });
  }

  /** Ferns on the lower slopes and stones on the beaches. Planted last, so everything placed before them stays where it was. */
  #undergrowth() {
    const { rnd, terrain } = this, spots = this.#spots(420 * MAX_DENSITY, 2.6, 26, 0.9).flatMap((p) => Array.from({ length: 2 + Math.floor(rnd() * 5) }, () => {
      const x = p.x + (rnd() - 0.5) * 6, z = p.z + (rnd() - 0.5) * 6;
      return new THREE.Vector3(x, terrain.heightAt(x, z), z);
    })).filter((p) => p.y > 2.2);
    this.plant(buildFern(false), this.leafMaterial, spots, (o, c) => {
      o.scale.setScalar(1 + rnd() * rnd() * 1.8); o.rotation.x = (rnd() - 0.5) * 0.3;
      c.setHSL(0.23 + rnd() * 0.07, 0.35, 0.5 + rnd() * 0.25);
    }, { mirrored: false, small: true, far: buildFern(true) });
    const stones = this.#spots(300 * MAX_DENSITY, -0.3, 2.6, 0.6).flatMap((p) => Array.from({ length: 2 + Math.floor(rnd() * 6) }, () => {
      const x = p.x + (rnd() - 0.5) * 5, z = p.z + (rnd() - 0.5) * 5;
      return new THREE.Vector3(x, terrain.heightAt(x, z), z);
    }));
    this.plant(buildRock(12, 3), this.rockMaterial, stones, (o, c) => {
      const s = 0.07 + rnd() * rnd() * 0.4; o.scale.set(s * (1 + rnd() * 0.5), s * 0.8, s); o.rotation.x = rnd();
      c.setHSL(0.07, 0.1, 0.7 + rnd() * 0.3);
    }, { mirrored: false, small: true, far: buildRock(12, 1) });
  }

  #buoys() {
    const pts = [[0, -0.55], [0.62, -0.5], [0.78, -0.2], [0.74, 0.1], [0.6, 0.6], [0.42, 1.25], [0.25, 1.8], [0.12, 2.05], [0, 2.1]].map(([x, y]) => new THREE.Vector2(x, y));
    const build = (rings, sides) => {
      const g = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(rings), sides), n = g.attributes.position, c = new Float32Array(n.count * 3);
      for (let i = 0; i < n.count; i++) c.fill(n.getY(i) > 0.75 && n.getY(i) < 1.2 ? 3 : 1, i * 3, i * 3 + 3);
      return g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    };
    const g = build(26, 24);
    this.buoyShapes = [build(13, 10), g];
    this.buoys = [];
    const per = 46, count = Math.floor(this.course.length / per);
    for (let i = 0; i < count; i++) for (const side of [-1, 1]) {
      const p = this.course.at(i * per + 20, side * CONES);
      this.buoys.push({ x: p.x, z: p.z, ox: 0, oz: 0, vx: 0, vz: 0, side });
    }
    this.buoyMesh = new THREE.InstancedMesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2 }), this.buoys.length);
    this.buoys.forEach((b, i) => this.buoyMesh.setColorAt(i, new THREE.Color(b.side > 0 ? '#ff2a12' : '#ffc400')));
    this.buoyMesh.castShadow = true;
    this.buoyMesh.frustumCulled = false;
    this.scene.add(this.buoyMesh);
  }

  /** A low, see-through band standing on the water from cone to cone, in the colour of its side. A flat line would vanish from the low camera. */
  #limits() {
    const { course } = this, pos = [], side = [], index = [], steps = Math.floor(course.length / 2.5);
    for (const s of [-1, 1]) {
      const line = [];
      for (let i = 0; i < steps; i++) {
        const p = course.at((i / steps) * course.length, s * CONES);
        // Inside a tight corner the offset line would fold over itself.
        if (course.nearest(p.x, p.z).distance > CONES - 0.4) line.push(p);
      }
      const first = pos.length / 3, n = line.length;
      line.forEach((p, i) => {
        const k = first + i * 2, m = first + ((i + 1) % n) * 2;
        for (const top of [0, 1]) { pos.push(p.x, 0, p.z); side.push(top, s); }
        index.push(k, m, k + 1, k + 1, m, m + 1);
      });
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('side', new THREE.Float32BufferAttribute(side, 2)); g.setIndex(index);
    const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...waveUniforms, ...this.terrain.uniforms }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: /* glsl */`
        ${WAVES_GLSL}
        ${TERRAIN_GLSL}
        attribute vec2 side; varying vec2 vSide; varying float vFar;
        void main(){
          vec3 p=vec3(position.x,0.,position.z)+waveDisplace(position.xz,waveAtt(-terrainHeight(position.xz)));
          vFar=distance(p,cameraPosition);
          // Never lower than a few pixels, however far away.
          p.y+=side.x*max(.9,vFar*.02)-.08; vSide=side;
          // Drawn slightly closer to the eye, so the coarser waves far out do not cut through it.
          vec4 v=viewMatrix*vec4(p,1.); v.xyz*=.97; gl_Position=projectionMatrix*v;
        }`,
      fragmentShader: /* glsl */`
        varying vec2 vSide; varying float vFar;
        void main(){ gl_FragColor=vec4(vSide.y>0.?vec3(2.4,.2,.16):vec3(2.,1.35,.12),(pow(1.-vSide.x,1.6)*.5+smoothstep(.35,.1,vSide.x)*.35)*mix(.45,1.,smoothstep(8.,70.,vFar))*smoothstep(380.,180.,vFar)); }`,
    }));
    mesh.frustumCulled = false; mesh.renderOrder = 2; mesh.layers.set(1);
    this.scene.add(mesh);
  }

  #ramps() {
    const L = 11, W = 8, H = 2.5, rows = 14;
    const y = (u) => -0.4 + (H + 0.4) * Math.pow(u, 1.45), V = THREE.Vector3;
    const top = [], left = [], right = [];
    for (let i = 0; i <= rows; i++) {
      const u = i / rows, z = (u - 0.5) * L;
      top.push([new V(-W / 2, y(u), z), new V(0, y(u), z), new V(W / 2, y(u), z)]);
      for (const [arr, s] of [[left, -1], [right, 1]]) arr.push([new V((s * W) / 2, y(u), z), new V((s * W) / 2, -0.7, z)]);
    }
    const back = [[new V(-W / 2, y(1), L / 2), new V(W / 2, y(1), L / 2)], [new V(-W / 2, -0.7, L / 2), new V(W / 2, -0.7, L / 2)]];
    const geometry = mergeGeometries([loft(top), loft(left), loft(right), loft(back)]);
    const material = patchMaterial(new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, ...(this.track.swamp ? { roughness: 0.85, envMapIntensity: 0.4 } : { roughness: 0.35, clearcoat: 0.8 }) }), {
      vertexHead: 'varying vec3 vR;\n', vertex: { begin_vertex: 'vR=position;' }, fragmentHead: 'varying vec3 vR;\n',
      fragment: {
        color_fragment: this.track.swamp ? `float lg=vR.z*1.1, bow=fract(lg), id=floor(lg); vec3 rc=mix(vec3(.30,.13,.035),vec3(.50,.25,.075),fract(sin(id*12.99)*43758.5))*(.25+.75*sin(bow*3.1416));
          if(abs(vR.x)>3.7) rc=vec3(1.,.74,.12); diffuseColor.rgb=rc;` : `float ch=fract((vR.z-abs(vR.x)*.8)*.34); vec3 rc=mix(vec3(1.,.09,.32),vec3(1.,.82,.05),step(.5,ch));
          if(abs(vR.x)>3.7) rc=vec3(.95); if(abs(vR.x)>3.98) rc=vec3(0.,.55,.62); diffuseColor.rgb=rc;`,
      },
    });
    this.ramps = this.track.ramps.map(([f, lane]) => {
      const s = f * this.course.length, p = this.course.at(s, lane), t = this.course.tangentAt(s);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.position.copy(p);
      mesh.rotation.y = Math.atan2(t.x, t.z);
      this.scene.add(mesh);
      return { mesh, x: p.x, z: p.z, tx: t.x, tz: t.z, s, lane, L, W, y: 0, surface: y };
    });
  }

  inLilies(x, z) { return inLilies(this.lilies, x, z); }

  setTreeRange(tier) { this.treeRange = TREE_RANGE[tier]; this.smallRange = SMALL_RANGE[tier]; this.plantRange = PLANT_RANGE[tier]; this.buoyMesh.geometry = this.buoyShapes[tier === 'low' || tier === 'lowest' ? 0 : 1]; }

  setTreeDetail(level) { for (const p of this.plants) if (p.far) p.mesh.geometry = level ? p.near : p.far; }

  setScenery(tier, treeShadows) {
    for (const { mesh, total, keep, tall } of this.plants) { mesh.count = Math.ceil(total * Math.max(DENSITY[tier], keep)); mesh.castShadow = tall && treeShadows; }
  }

  /** Height and slope of a ramp deck above a point, or null when not over one. */
  rampAt(x, z) {
    for (const r of this.ramps) {
      const dx = x - r.x, dz = z - r.z;
      const along = dx * r.tx + dz * r.tz, across = dx * r.tz - dz * r.tx;
      if (Math.abs(across) > r.W / 2 || Math.abs(along) > r.L / 2) continue;
      const u = along / r.L + 0.5, slope = (r.surface(Math.min(u + 0.02, 1.02)) - r.surface(u)) / (0.02 * r.L);
      return { y: r.y + r.surface(u), slope, tx: r.tx, tz: r.tz };
    }
    return null;
  }

  #arch() {
    const V = THREE.Vector3, p = this.course.at(0), t = this.course.tangentAt(0), group = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([[-23, -1.5], [-22.5, 5], [-19, 11], [-11, 14.2], [0, 15], [11, 14.2], [19, 11], [22.5, 5], [23, -1.5]].map(([x, y]) => new V(x, y, 0)));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 90, 1.5, 20), patchMaterial(new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: 0.5 }), {
      vertexHead: 'varying vec2 vAU;\n', vertex: { begin_vertex: 'vAU=uv;' }, fragmentHead: 'varying vec2 vAU;\n',
      fragment: { color_fragment: 'float k=floor(vAU.x*18.); vec3 ac=mod(k,3.)<.5?vec3(1.,.06,.28):mod(k,3.)<1.5?vec3(1.,.72,.02):vec3(0.,.68,.62); diffuseColor.rgb=ac*(.75+.25*smoothstep(0.,.08,min(fract(vAU.x*18.),1.-fract(vAU.x*18.))));' },
    }));
    const map = createBannerTexture();
    for (const r of [0, Math.PI]) {
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(27, 3.4), new THREE.MeshStandardMaterial({ map, roughness: 0.6, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.25 }));
      banner.position.set(0, 11.4, r ? -0.06 : 0.06); banner.rotation.y = r;
      group.add(banner);
    }
    tube.castShadow = true;
    group.add(tube);
    group.position.copy(p); group.rotation.y = Math.atan2(t.x, t.z);
    this.scene.add(group);
    this.floaters.push({ group, scale: 0.3 });
    for (const s of [-23, 23]) { const q = this.course.at(0, s); this.obstacles.push({ x: q.x, z: q.z, r: 1.7 }); }
  }

  #boats() {
    const V = THREE.Vector3;
    // z, half width, deck height, keel depth
    const table = resampleTable([[-3.6, 0.9, 0.75, -0.1], [-2, 1.3, 0.75, -0.5], [0, 1.4, 0.85, -0.6], [2, 1, 1.05, -0.4], [3.6, 0.35, 1.3, 0.1], [4.2, 0.03, 1.45, 1.1]], 22);
    const hull = loft(table.map(([z, w, d, k]) => [[-w * 0.8, d], [-w, d], [-w * 0.9, (d + k) / 2 - 0.1], [0, k], [w * 0.9, (d + k) / 2 - 0.1], [w, d], [w * 0.8, d], [-w * 0.8, d]].map(([x, y]) => new V(x, y, z))));
    const hullMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.3, clearcoat: 0.8 });
    const mast = new THREE.CylinderGeometry(0.06, 0.08, 10, 8).translate(0, 5.6, 0.6);
    const sail = (z0, z1, h) => {
      const rows = [];
      for (let i = 0; i <= 12; i++) {
        const u = i / 12, row = [];
        for (let j = 0; j <= 8; j++) { const v = j / 8; row.push(new V(Math.sin(v * Math.PI) * 0.6 * (1 - u), 1.7 + u * h, z0 + (z1 - z0) * v * (1 - u))); }
        rows.push(row);
      }
      return loft(rows);
    };
    const main = sail(0.45, -3.4, 8.6), jib = sail(0.8, 4, 7);
    let made = 0;
    for (let tries = 0; made < 9 && tries < 4000; tries++) {
      const x = (this.rnd() - 0.5) * 1100, z = (this.rnd() - 0.5) * 1100, d = this.course.nearest(x, z).distance;
      if (d < 42 || d > 150 || this.terrain.heightAt(x, z) > -4 || this.obstacles.some((o) => Math.hypot(o.x - x, o.z - z) < 90)) continue;
      const group = new THREE.Group();
      group.add(new THREE.Mesh(hull, hullMat), new THREE.Mesh(mast, hullMat));
      group.add(new THREE.Mesh(main, new THREE.MeshStandardMaterial({ color: BRIGHT[made % 8], side: THREE.DoubleSide, roughness: 0.8 })));
      group.add(new THREE.Mesh(jib, new THREE.MeshStandardMaterial({ color: BRIGHT[(made + 3) % 8], side: THREE.DoubleSide, roughness: 0.8 })));
      group.position.set(x, 0, z); group.rotation.y = this.rnd() * 6.28; group.scale.setScalar(1.35);
      this.scene.add(group);
      this.floaters.push({ group, scale: 0.8 });
      this.obstacles.push({ x, z, r: 3.5 });
      made++;
    }
  }

  #balloons() {
    const pts = [[0.5, -5.4], [1.3, -4.6], [3.4, -2], [4.6, 1], [4.3, 3.6], [2.6, 5.4], [0, 6]].map(([x, y]) => new THREE.Vector2(x, y));
    const envelope = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(30), 40), basket = new THREE.BoxGeometry(1.2, 0.9, 1.2).translate(0, -7.4, 0);
    this.balloons = this.track.balloons.map(([x, y, z], i) => {
      const a = new THREE.Color(BRIGHT[i % 6]), b = new THREE.Color(BRIGHT[(i + 1) % 6]);
      const material = patchMaterial(new THREE.MeshStandardMaterial({ roughness: 0.7 }), {
        uniforms: { uA: { value: a }, uB: { value: b } }, vertexHead: 'varying vec2 vBU;\n', vertex: { begin_vertex: 'vBU=uv;' },
        fragmentHead: 'varying vec2 vBU; uniform vec3 uA,uB;\n',
        fragment: { color_fragment: 'float g=fract(vBU.x*8.+floor(vBU.y*5.)*.5); diffuseColor.rgb=mix(uA,uB,step(.5,g))*(.8+.2*abs(sin(vBU.x*100.5)));' },
      });
      const group = new THREE.Group();
      group.add(new THREE.Mesh(envelope, material), new THREE.Mesh(basket, new THREE.MeshStandardMaterial({ color: '#6b4423' })));
      group.position.set(x, y, z); group.scale.setScalar(1.7);
      this.scene.add(group);
      return { group, y, phase: i };
    });
  }

  update(t, dt, focus) {
    // A few tiles per frame are enough; bikes take seconds to cross one.
    for (let i = 0; i < 6; i++) {
      const p = this.plants[(this.nextPlant = ((this.nextPlant || 0) + 1) % this.plants.length)];
      const away = p.box.distanceToPoint(focus);
      if (p.far) p.mesh.geometry = away < this.treeRange ? p.near : p.far;
      p.mesh.visible = p.tall || away < (p.small ? this.smallRange : this.plantRange);
    }
    const o = (this._o ||= new THREE.Object3D()), s = {};
    this.buoys.forEach((b, i) => {
      // Anchored on an elastic line.
      b.vx += (-b.ox * 5 - b.vx * 1.6) * dt; b.vz += (-b.oz * 5 - b.vz * 1.6) * dt;
      b.ox += b.vx * dt; b.oz += b.vz * dt;
      this.ocean.sample(b.x + b.ox, b.z + b.oz, t, s);
      o.position.set(b.x + b.ox, s.h, b.z + b.oz);
      o.rotation.set(s.sz * 1.4 + b.oz * 0.25, 0, -s.sx * 1.4 - b.ox * 0.25);
      o.updateMatrix();
      this.buoyMesh.setMatrixAt(i, o.matrix);
    });
    this.buoyMesh.instanceMatrix.needsUpdate = true;
    for (const { group, scale } of this.floaters) {
      this.ocean.sample(group.position.x, group.position.z, t, s);
      group.position.y = s.h * scale;
      group.rotation.x = s.sz * 0.4 * scale; group.rotation.z = -s.sx * 0.4 * scale;
    }
    for (const r of this.ramps) {
      this.ocean.sample(r.x, r.z, t, s);
      r.y = damp(r.y, s.h * 0.55, 3, dt);
      r.mesh.position.y = r.y;
    }
    this.animate?.(t);
    for (const b of this.balloons) b.group.position.y = b.y + Math.sin(t * 0.25 + b.phase) * 3;
  }
}
