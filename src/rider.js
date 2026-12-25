import * as THREE from 'three';
import { BONES, EYE_GLSL, getBody, HAIR, HEAD_DROP, LENS_GLSL, SCALP_GLSL, SUIT_GLSL } from './bodies.js';
import { GRIP, HANDLE_PIVOT, STEER_AXIS } from './bike.js';
import { clamp, damp, smoothstep, solveTwoBone } from './Helpers/MathHelpers.js';
import { BUMP_GLSL, NOISE_GLSL, patchMaterial, WET_GLSL } from './Helpers/ShaderHelpers.js';
import { lookUniforms, wetTime } from './looks.js';

const V = THREE.Vector3;
const v3 = (x, y, z) => new V(x, y, z);

const _x = v3(0, 0, 0), _y = v3(0, 0, 0), _z = v3(0, 0, 0);
function boneMatrix(origin, tip, side, out) {
  _y.subVectors(tip, origin).normalize();
  _x.copy(side).addScaledVector(_y, -side.dot(_y));
  if (_x.lengthSq() < 1e-8) _x.set(_y.y, -_y.x, 0.01);
  _x.normalize();
  _z.crossVectors(_x, _y);
  return out.makeBasis(_x, _y, _z).setPosition(origin);
}

const SIDE = v3(1, 0, 0), HAIR_JOINTS = Object.keys(HAIR);
/** Share of a push each joint gives way to: hands and feet are light, the trunk is heavy. */
const YIELD = { pelvis: 0.45, belly: 0.55, chest: 0.4, head: 0.9, sh: 0.65, hip: 0.6, el: 1.2, wr: 1.6, kn: 1, an: 1.4, to: 1.8 };
const yieldOf = (n) => YIELD[n] ?? YIELD[n.slice(0, -1)];
// Pairs that may bend but never fold completely or pass through each other.
const LIMITS = [['shL', 'wrL', 0.24], ['shR', 'wrR', 0.24], ['hipL', 'anL', 0.4], ['hipR', 'anR', 0.4], ['knL', 'knR', 0.15], ['anL', 'anR', 0.13], ['knL', 'toL', 0.42], ['knR', 'toR', 0.42], ['wrL', 'chest', 0.22], ['wrR', 'chest', 0.22], ['elL', 'pelvis', 0.2], ['elR', 'pelvis', 0.2], ['knL', 'chest', 0.36], ['knR', 'chest', 0.36], ['wrL', 'head', 0.17], ['wrR', 'head', 0.17]]
  .map(([a, b, d]) => ({ a, b, d }));
// Hips and shoulders only open so far.
const SPREAD = [['knL', 'knR', 0.55], ['anL', 'anR', 0.85]].map(([a, b, d]) => ({ a, b, d }));
/** Body parts a boot can land on, with the flesh radius around each bone. */
const TARGETS = BONES.slice(0, 11).map((b, i) => ({ a: b.a, b: b.b, r: i < 2 ? 0.15 : i === 2 ? 0.1 : i < 7 ? 0.055 : 0.075, zone: i === 2 ? 'head' : i < 2 ? 'body' : 'limb' }));

export class Rider {
  constructor(scene) {
    this.colors = { uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uSkin: { value: new THREE.Color() }, uHair: { value: new THREE.Color() }, uWoman: { value: 0 }, uIris: { value: new THREE.Color() }, uFace: { value: new THREE.Vector4() }, uDamp: { value: 0 }, uWetness: lookUniforms.uWetness, uWetTime: wetTime };
    this.bones = BONES.map(() => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; return b; });
    this.body = getBody('man');
    const { bind, names } = this.body;
    this.joints = {}; this.local = {}; this.prev = {}; this.saved = {}; this.hint = {}; this.react = {};
    for (const n of names) {
      for (const set of ['joints', 'local', 'prev', 'saved']) this[set][n] = bind[n].clone();
      this.react[n] = { o: v3(0, 0, 0), v: v3(0, 0, 0) };
    }
    this.tail = HAIR_JOINTS.map((n) => ({ p: HAIR[n].clone(), o: HAIR[n].clone() }));
    this.headSide = SIDE.clone();
    this.skeleton = new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4()));

    const paint = (extra, code, more = {}, vertex = '') => patchMaterial(new THREE.MeshPhysicalMaterial(extra), {
      uniforms: this.colors, vertexHead: `varying vec3 vP; uniform float uWoman;\n${vertex ? SUIT_GLSL : ''}\n`, vertex: { begin_vertex: `vP=position;${vertex}` },
      fragmentHead: `varying vec3 vP; uniform vec3 uA,uB,uSkin,uHair,uIris; uniform vec4 uFace; uniform float uWoman;\nconst float DROP=${HEAD_DROP};\n${NOISE_GLSL}${BUMP_GLSL}${WET_GLSL}${SUIT_GLSL}${SCALP_GLSL}${LENS_GLSL}${EYE_GLSL}\n`, fragment: { color_fragment: code, ...more },
    });
    const materials = {
      // Living skin: blood near the surface at cheeks, knees and knuckles, then brows, lips, scalp and bikini painted on.
      body: paint({ roughness: 0.5, clearcoat: 0.22, clearcoatRoughness: 0.38 }, /* glsl */`
        vec3 p=vP; float ax=abs(p.x); vec3 c=uSkin; vec3 warm=c*vec3(1.16,.76,.68);
        float n=vnoise(p.xy*19.+p.z*17.)*.6+vnoise(p.zy*47.)*.4; c*=.95+.09*n;
        float flush=exp(-pow(length(vec3(ax-.046,p.y+DROP-1.664,p.z-.072))/.026,2.))*(.35+.05*uWoman)+exp(-pow((p.y-.5+.035*uWoman)/.05,2.))*step(0.,p.z)*.35+exp(-pow(length(vec3(ax,p.y+DROP-1.664,p.z-.108))/.012,2.))*.3+smoothstep(.0125,.004,length(vec2((p.y+DROP-1.676)*.5,p.z+.004)))*step(.079,ax)*step(1.6,p.y)*.8+smoothstep(.67,.72,ax)*.45+smoothstep(.05,.01,p.y+.07*uWoman)*.45;
        c=mix(c,warm,clamp(flush,0.,1.));
        float scalp=0.,lip=0.,suit=0.,edge=1.,wet=0.;
        if(p.y>1.54){ p.y+=DROP;
          if(p.z>.04&&uWoman>.5){
            float m=p.y-ax*ax*9., open=.0004+uFace.z*.006, bow=.0088-.0017*exp(-pow(ax/.0028,2.));
            lip=smoothstep(1.,.78,length(vec2(ax/.0178,(m-1.627)/(m>1.627?bow:.0112+uFace.z*.003)))); c=mix(c,mix(c*vec3(1.02,.6,.6),vec3(.62,.1,.14),.42),lip*.9);
            float gapW=max(1.-ax*ax/.00024,0.), gap=smoothstep(.0007,0.,abs(m-1.627)-open*gapW)*step(ax,.0162); vec3 inside=mix(vec3(.09,.012,.015),vec3(.88,.86,.83),smoothstep(-.0002,.0006,m-1.627)*step(.25,uFace.z)); c=mix(c,inside,gap*mix(.7,1.,uFace.z)); lip*=1.-gap;
            c=paintEyes(c,p,uIris,uHair,uFace,wet);
          } else if(p.z>.05){
            float m=p.y-ax*ax*5.5, wide=.0262, bow=.0112-.0022*exp(-pow(ax/.0032,2.));
            lip=smoothstep(1.,.8,length(vec2(ax/wide,(m-1.6282)/(m>1.6282?bow:.0135)))); c=mix(c,mix(uSkin*vec3(1.05,.62,.6),vec3(.66,.09,.14),.08),lip*.6);
            float teeth=smoothstep(1.,.75,length(vec2(ax/(wide*.66),(m-1.6284)/.0017))); c=mix(c,vec3(.93,.9,.86),teeth); lip*=1.-teeth;
            c*=1.-.55*smoothstep(.0011,.0003,abs(abs(m-1.6284)-.0017*sqrt(max(1.-ax*ax/(wide*wide*.46),0.))))*step(ax,wide*.86);
            float brow=smoothstep(.0038,.0018,abs(p.y-1.7175-.12*(ax-.03)+max(ax-.045,0.)*.75))*smoothstep(.012,.018,ax)*smoothstep(.058,.048,ax); c=mix(c,uHair*.7,brow*.85); }
          scalp=smoothstep(-.004,.006,scalpEdge(p,uWoman)+(vnoise(vec2(p.x*1100.+p.z*700.,p.y*60.))-.5)*.006); c=mix(c,uHair*(.85+.9*vnoise(vec2(p.x*420.+p.z*300.,p.y*20.))),scalp);
        } else if(uWoman>.5){
          edge=suitEdge(p); float w=max(fwidth(edge),.0004); suit=smoothstep(w,-w,edge);
          c*=1.-.32*exp(-max(edge,0.)/.0035);
          float trim=1.-step(abs(ax-.082),.0085)*step(1.241,p.y)*max(step(p.z,0.),step(1.328,p.y));
          vec3 cloth=mix(uA,uB,trim*smoothstep(-.0034-w,-.0034,edge)); cloth*=.92+.1*vnoise(p.xy*420.); cloth*=1.-.25*smoothstep(.0008,0.,abs(edge+.004))*trim;
          c=mix(c,cloth,suit); }
        // Water lets less light back out: skin a touch deeper, cloth clearly darker.
        float water=uDamp*uWetness*(1.-wet); vec2 wuv=vec2(vP.x+vP.z*.75,vP.y); c*=1.-water*mix(.1,.3,max(suit,scalp));
        diffuseColor.rgb=c;`, {
        roughnessmap_fragment: /* glsl */`float pore=vnoise(vP.xy*640.+vP.z*510.); roughnessFactor=mix(roughnessFactor*(.82+.3*pore)-.16*lip,.62,max(suit,scalp)); roughnessFactor=mix(roughnessFactor,mix(.34,.42,max(suit,scalp)),water); roughnessFactor=mix(roughnessFactor,.07,wet);`,
        normal_fragment_maps: /* glsl */`normal=bumpNormal(normal,vViewPosition,mix((vnoise(vP.xy*640.+vP.z*510.)+vnoise(vP.zy*570.))*.00011,-smoothstep(-.004,0.,edge)*.0012,suit));`,
        clearcoat_normal_fragment_begin: 'clearcoatNormal=normal; if(water>.01&&pixelSize(vViewPosition)<.01){ float dry=max(suit,scalp); clearcoatNormal=bumpNormal(clearcoatNormal,vViewPosition,waterBeads(wuv,water*.9)*(1.-dry),.010); }',
        lights_physical_fragment: 'material.clearcoat=mix(material.clearcoat,1.,water*(.55+.45*vnoise(wuv*vec2(23.,11.)))); material.clearcoatRoughness=mix(material.clearcoatRoughness,.13,water); material.clearcoat*=1.-max(suit,scalp);',
        // Light scatters under the skin and glows red just past the edge of the shade.
        lights_fragment_end: /* glsl */`
        #if NUM_DIR_LIGHTS > 0
          float facing=dot(normal,directionalLights[0].direction), glow=smoothstep(-.45,.08,facing)*smoothstep(.6,.08,facing)*(1.-max(suit,scalp));
          reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.42,.12,.06)*directionalLights[0].color*glow*.16;
        #endif
        reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(1.14,1.,.93),1.-max(suit,scalp));`,
      }, 'if(uWoman>.5&&position.y<1.52) transformed+=objectNormal*.0018*smoothstep(.002,-.003,suitEdge(position));'),
      wear: paint({ roughness: 0.72, side: THREE.DoubleSide }, /* glsl */`
        vec3 c=uA; float leaf=vnoise(vP.xy*30.+vP.z*22.)+.5*vnoise(vP.yx*64.+vP.z*40.); c=mix(c,uB,smoothstep(.96,.99,leaf)*.9);
        c=mix(c,uB,smoothstep(.978,.98,vP.y)); c=mix(c,uB,smoothstep(.0055,.0045,abs(vP.y-.638)));
        diffuseColor.rgb=c*(.9+.14*vnoise(vP.xy*420.))*(1.-.32*uDamp*uWetness);`, { roughnessmap_fragment: 'roughnessFactor=mix(roughnessFactor,.4,uDamp*uWetness);' }),
      hair: paint({ roughness: 0.5, sheen: 0.5, sheenRoughness: 0.4, sheenColor: new THREE.Color(0.5, 0.4, 0.32) }, /* glsl */`
        float down=smoothstep(1.7,1.6,vP.y)*uWoman; vec2 along=mix(vec2(vP.x*430.+vP.z*70.,vP.y*14.+vP.z*22.),vec2(vP.x*430.+vP.z*360.,vP.y*13.),down);
        float s=vnoise(along)*.6+vnoise(along*vec2(.31,.7)+9.)*.4; vec3 c=uHair*(.45+1.05*s); c=mix(c,uHair*1.9+.03,smoothstep(.62,.9,vnoise(along*vec2(.17,.4)+31.))*.4);
        float tie=smoothstep(.013,.011,length(vP+vec3(0.,DROP,0.)-vec3(0.,1.796,-.106))-.015); c=mix(c,uB,tie*uWoman);
        diffuseColor.rgb=c*(1.-.4*uDamp*uWetness);`, { normal_fragment_maps: 'normal=bumpNormal(normal,vViewPosition,s*.0016);', roughnessmap_fragment: 'roughnessFactor=(.36+.34*s)*(1.-.42*uDamp*uWetness);' }),
      glasses: paint({ roughness: 0.06, metalness: 0.9, clearcoat: 1, side: THREE.DoubleSide }, /* glsl */`
        float ly=vP.y+DROP-1.6915, lens=smoothstep(0.,.0008,lensEdge(vP+vec3(0.,DROP,0.)))*step(.03,vP.z); diffuseColor.rgb=mix(vec3(.015),mix(vec3(.05,.035,.03),vec3(.42,.24,.13),smoothstep(.014,-.02,ly)),lens);`),
    };
    this.meshes = Object.keys(materials).map((k) => {
      const m = new THREE.SkinnedMesh(new THREE.BufferGeometry(), materials[k]);
      m.bindMode = THREE.DetachedBindMode;
      m.bind(this.skeleton, new THREE.Matrix4());
      m.frustumCulled = false;
      m.castShadow = m.receiveShadow = true;
      scene.add(m);
      m.userData.part = k;
      return m;
    });
    this.sway = v3(0, 0, 0); this.swayVel = v3(0, 0, 0);
    this.steer = 0; this.stand = 0; this.fly = 0; this.climb = 0; this.dip = 0; this.dipVel = 0; this.wasAir = false; this.look = 0; this.level = 2; this.clock = 0; this.shown = true; this.blinkAt = Math.random() * 3.7;
    this.recover();
    this.setBody('man');
  }

  /** Swaps between the 'woman' and 'man' bodies. */
  setBody(sex) {
    if (this.sex === sex) return;
    this.sex = sex; this.colors.uWoman.value = sex === 'woman' ? 1 : 0;
    this.body = getBody(sex);
    const { bind } = this.body, m = new THREE.Matrix4();
    this.skeleton.boneInverses = BONES.map((b, i) => {
      // Same frame rule as #writeBones, applied to the sculpting pose.
      return boneMatrix(bind[b.a], bind[b.b], this.#bindSide(i) || SIDE, m).clone().invert();
    });
    this.setLevel(this.level);
  }

  #bindSide(i) {
    if (i < 3 || i > 12) return null;
    const k = BONES[i].a.slice(-1), [a, b, c] = i < 7 ? ['sh', 'el', 'wr'] : ['hip', 'kn', 'an'], { bind } = this.body;
    return v3(0, 0, 0).crossVectors(_u.subVectors(bind[b + k], bind[a + k]), _w.subVectors(bind[c + k], bind[b + k])).normalize();
  }

  setLevel(level) { this.level = level; const g = this.body.geometry(level); for (const m of this.meshes) { const part = g[m.userData.part]; if (part) m.geometry = part; m.visible = this.shown && !!part; } }

  setColors(a, b, skin, hair, eyes) { this.colors.uA.value.set(a); this.colors.uB.value.set(b); this.colors.uSkin.value.set(skin); this.colors.uHair.value.set(hair); this.colors.uIris.value.set(eyes); }

  /** Forgets every knock: back in full control. */
  recover() {
    this.hold = { L: 1, R: 1 }; this.letGo = { L: 0, R: 0 }; this.tone = 1; this.stirred = 0;
    for (const n in this.react) { this.react[n].o.set(0, 0, 0); this.react[n].v.set(0, 0, 0); }
  }

  /** Pushes the upper body, as a collision would. Direction is in bike space. */
  jolt(x, y, z) { this.swayVel.add(_x.set(x, y, z)); }

  /**
   * A blow at a point on the body, both in bike space. Joints near the point
   * are flung first and drag the rest along; muscles go slack, then recover.
   */
  strike(point, push, force) {
    for (const n in this.react) {
      const w = Math.exp(-this.local[n].distanceToSquared(point) / 0.075) * yieldOf(n);
      this.react[n].v.addScaledVector(push, w);
    }
    this.stirred = 1.6;
    this.tone = Math.min(this.tone, 1 - 0.75 * clamp(force, 0, 1));
    this.jolt(push.x * 0.55, 0.35 * force, push.z * 0.55);
    // A solid hit tears the near hand off the bars.
    const near = this.local.chest.x - point.x < 0 ? 'L' : 'R';
    if (force > 0.45) this.letGo[near] = Math.max(this.letGo[near], 0.3 + force * 0.55);
  }

  /** Nearest body part to a world point: { gap, at, zone }, gap measured to the skin. */
  nearest(point) {
    let gap = 9, zone = 'body';
    for (const t of TARGETS) {
      _x.subVectors(this.joints[t.b], this.joints[t.a]);
      const u = clamp(_y.subVectors(point, this.joints[t.a]).dot(_x) / _x.lengthSq(), 0, 1);
      _z.copy(this.joints[t.a]).addScaledVector(_x, u);
      const d = _z.distanceTo(point) - t.r;
      if (d < gap) { gap = d; zone = t.zone; _at.copy(_z); }
    }
    return { gap, zone, at: _at.clone() };
  }

  /**
   * Riding pose. The body is a damped mass on the bike: accelerations throw it
   * around while hands and feet stay planted through inverse kinematics.
   */
  updateRide(matrix, { steer, speed, air, rise, accel, look, kick, kickPoint }, dt) {
    const j = this.local, s = this.sway, sv = this.swayVel, B = this.body, tone = this.tone;
    this.clock += dt;
    this.tone = Math.min(tone + dt * (0.35 + tone * 0.9), 1);
    for (const k of ['L', 'R']) { this.letGo[k] = Math.max(this.letGo[k] - dt, 0); this.hold[k] = damp(this.hold[k], this.letGo[k] > 0 ? 0 : 1, this.letGo[k] > 0 ? 22 : 9, dt); }
    for (let i = 0, h = dt / 2; i < 2; i++) {
      sv.addScaledVector(s, -(35 + 80 * tone) * h).addScaledVector(accel, -0.42 * h).multiplyScalar(Math.exp(-(4 + 7 * tone) * h));
      s.addScaledVector(sv, h);
    }
    s.x = clamp(s.x, -0.42, 0.42); s.y = clamp(s.y, -0.2, 0.22); s.z = clamp(s.z, -0.25, 0.25);
    this.steer = damp(this.steer, steer, 7, dt);
    this.look = damp(this.look, look, 6, dt);
    // In the air: tucked in while the bike climbs, weightless at the top, legs reaching for the water on the way down. Landing folds the knees.
    if (this.wasAir && !air) this.dipVel += clamp(this.fallSpeed * 0.3, 0.3, 2.4);
    if (air) this.fallSpeed = Math.max(-rise, 0);
    this.wasAir = air;
    this.fly = damp(this.fly, air ? 1 : 0, air ? 7 : 10, dt);
    this.climb = damp(this.climb, air ? clamp(rise / 5, -1, 1) : 0, 7, dt);
    for (let i = 0, h = dt / 2; i < 2; i++) { this.dipVel = (this.dipVel - this.dip * 95 * h) * Math.exp(-13 * h); this.dip = clamp(this.dip + this.dipVel * h, -0.05, 0.2); }
    const { fly, climb, dip } = this, up = Math.max(climb, 0), down = Math.max(-climb, 0), top = fly * (1 - Math.abs(climb)), e = matrix.elements;
    this.stand = damp(this.stand, air ? 1.5 - up * 1.5 - down * 0.7 : clamp(speed / 26, 0, 1) * 0.55, 6, dt);
    const st = this.steer, stand = this.stand;

    // Kick phases: lift the knee, snap out, hold, recover.
    let chamber = 0, extend = 0, ks = 0;
    if (kick) {
      ks = kick.side;
      chamber = smoothstep(0, 0.13, kick.t) * (1 - smoothstep(0.42, 0.64, kick.t));
      extend = smoothstep(0.13, 0.235, kick.t) * (1 - smoothstep(0.32, 0.48, kick.t));
      // Straight after another kick the leg pulls back halfway and snaps out again.
      if (kick.from) { chamber = Math.max(chamber, kick.from * (1 - smoothstep(0.1, 0.2, kick.t))); extend = Math.max(extend, kick.from * (1 - smoothstep(0, 0.12, kick.t))); }
    }

    // The trunk stays closer to upright than the bike does while it flies.
    const lat = st * 0.34 + s.x * 1.5 + clamp(e[1], -0.5, 0.5) * 0.6 * fly - ks * (extend * 0.5 + chamber * 0.12);
    let fwd = 0.6 + clamp(speed / 30, 0, 1) * 0.22 + (clamp(e[9], -0.5, 0.5) * 0.6 + up * 0.25 - down * 0.15) * fly + top * 0.4 + dip * 1.6 + s.z * 1.4 - s.y * 1.1 - extend * 0.25;
    j.pelvis.set(st * 0.11 + Math.sin(this.clock * 5) * 0.025 * fly + s.x * 0.35 + ks * (extend * 0.13 - chamber * 0.03), 0.835 + stand * 0.17 + s.y * 0.65 + chamber * 0.09 - dip, -0.36 - stand * 0.09 + s.z * 0.4 + (up * 0.06 - down * 0.2) * fly);
    const q = new THREE.Quaternion().setFromAxisAngle(STEER_AXIS, st * 0.42), grips = { L: null, R: null };
    for (const [k, sg] of [['L', 1], ['R', -1]]) grips[k] = v3(GRIP.x * sg, GRIP.y, GRIP.z).applyQuaternion(q).add(HANDLE_PIVOT);
    const yaw = st * 0.3 + ks * extend * 0.35, dir = v3(0, 1, 0), side = v3(1, 0, 0), reach = (B.arm1 + B.arm2) * 0.97 + 0.07;
    // Hands stay on the bars: when the arms are too short, the trunk leans in and follows them.
    for (let i = 0; i < 6; i++) {
      dir.set(Math.sin(lat), Math.cos(lat) * Math.cos(fwd), Math.cos(lat) * Math.sin(fwd));
      j.belly.copy(j.pelvis).add(_x.set(dir.x * 0.5, 1, dir.z * 0.35).setLength(B.spine1));
      j.chest.copy(j.belly).addScaledVector(dir, B.spine2);
      side.set(Math.cos(yaw), 0, -Math.sin(yaw)).addScaledVector(dir, -(Math.cos(yaw) * dir.x - Math.sin(yaw) * dir.z)).normalize();
      j.shL.copy(j.chest).addScaledVector(side, B.shoulder).addScaledVector(dir, -0.01);
      j.shR.copy(j.chest).addScaledVector(side, -B.shoulder).addScaledVector(dir, -0.01);
      let far = 0;
      for (const k of ['L', 'R']) {
        const over = (_y.subVectors(grips[k], j[`sh${k}`]).length() - reach) * smoothstep(0.5, 1, this.hold[k]);
        if (over > far) { far = over; _z.copy(_y).normalize(); }
      }
      if (far < 0.002) break;
      fwd = Math.min(fwd + far * 1.1, 1.35); j.pelvis.addScaledVector(_z, far * 0.6);
    }
    const hipYaw = ks * extend * 0.5, hipRoll = ks * (chamber * 0.15 + extend * 0.25);
    const hs = v3(Math.cos(hipYaw), Math.sin(hipRoll), -Math.sin(hipYaw)).normalize();
    j.hipL.copy(j.pelvis).addScaledVector(hs, B.hip); j.hipR.copy(j.pelvis).addScaledVector(hs, -B.hip);
    j.hipL.y -= 0.03; j.hipR.y -= 0.03;

    // The head keeps its own horizon and looks where the rider is going.
    const ly = this.look, neck = dir.clone().multiplyScalar(0.45).add(v3(-lat * 0.25, 0.8, 0.16)).normalize();
    j.head.copy(j.chest).addScaledVector(neck, B.neck);
    j.head.z += 0.03;
    const headSide = v3(Math.cos(ly), -lat * 0.35, -Math.sin(ly));

    for (const [k, sg] of [['L', 1], ['R', -1]]) {
      const grip = grips[k];
      const approach = grip.clone().sub(j[`sh${k}`]).normalize();
      const wrist = grip.addScaledVector(approach, -0.075); wrist.y += 0.012;
      // A hand knocked off the grip swings out for balance, then reaches back.
      const loose = 1 - this.hold[k];
      if (loose > 0.001) wrist.lerp(v3(j[`sh${k}`].x + sg * (0.36 + 0.08 * Math.sin(this.clock * 11)), j[`sh${k}`].y + 0.12 + 0.2 * Math.sin(this.clock * 8 + sg), j[`sh${k}`].z + 0.18 * Math.cos(this.clock * 8 + sg)), smoothstep(0, 1, loose));
      solveTwoBone(j[`sh${k}`], wrist, B.arm1, B.arm2, v3(sg * 1.1, -0.35 + stand * 0.3, -0.55), j[`el${k}`], j[`wr${k}`]);

      const foot = v3(sg * 0.385, 0.115, -0.3), pole = v3(sg * (0.55 + Math.abs(st) * 0.2), 0.4, 1), toe = v3(sg * 0.12, -0.25, 1);
      if (kick && sg === ks) {
        foot.lerp(v3(sg * 0.42, 0.88, -0.08), chamber);
        foot.lerp(kickPoint || v3(sg * 1.35, 1.0, 0.05), extend);
        pole.lerp(v3(sg * 0.35, 1, 0.7), chamber);
        toe.lerp(v3(sg * 0.25, 0.75, 0.75), Math.max(chamber * 0.6, extend));
      }
      solveTwoBone(j[`hip${k}`], foot, B.leg1, B.leg2, pole, j[`kn${k}`], j[`an${k}`]);
      j[`to${k}`].copy(j[`an${k}`]).add(toe.setLength(B.foot));
    }
    this.#updateReaction(dt);
    for (const n of B.names) this.joints[n].copy(j[n]).applyMatrix4(matrix);
    this.headSide.copy(headSide).transformDirection(matrix);
  }

  /** Lays the reaction to a blow over the riding pose without stretching any limb. */
  #updateReaction(dt) {
    if (this.stirred <= 0 || dt <= 0) return;
    this.stirred -= dt;
    const j = this.local, h = Math.min(dt, 0.034) / 2, k = 45 + 150 * this.tone, c = 5 + 11 * this.tone, fade = clamp(this.stirred * 3, 0, 1);
    const fixed = (n) => (n[0] === 'a' || n[0] === 't' || n === 'pelvis' ? 0 : n[0] === 'h' && n !== 'head' ? 0.15 : n[0] === 'w' ? 1.4 * (1 - this.hold[n[2]]) : yieldOf(n));
    for (const n in this.react) {
      const { o, v } = this.react[n];
      for (let i = 0; i < 2; i++) { v.addScaledVector(o, -k * h).multiplyScalar(Math.exp(-c * h)); o.addScaledVector(v, h); }
      o.clampLength(0, 0.42);
      if (fixed(n) > 0) j[n].addScaledVector(o, fade * Math.min(fixed(n) * 1.6, 1));
    }
    for (let it = 0; it < 6; it++) for (const l of this.body.links) if (!l.flex) this.#constrain(j, l.a, l.b, l.d, fixed(l.a), fixed(l.b));
  }

  finish(ragdoll, dt, floor) { this.#writeBones(ragdoll); if (this.sex === 'woman') { this.#updateFace(ragdoll, dt); this.#updateTail(dt, floor); } }

  /** Blinks, glances into turns, winces at a blow and gasps in a fall. */
  #updateFace(ragdoll, dt) {
    const f = this.colors.uFace.value, t = (this.clock + this.blinkAt) % 3.7, blink = t < 0.16 ? Math.sin((t / 0.16) * Math.PI) : 0, hurt = ragdoll ? 0 : smoothstep(0.75, 0.35, this.tone);
    f.x = damp(f.x, clamp(this.look * 1.2 + this.steer * 0.5, -1, 1), 9, dt);
    f.y = Math.max(blink, damp(f.y, hurt * 0.75, 20, dt));
    f.z = damp(f.z, ragdoll ? 0.9 : hurt * 0.8, 14, dt);
    f.w = damp(f.w, ragdoll ? 1 : -hurt, 14, dt);
  }

  /** Ponytail: a chain that hangs, streams back with speed and swings with the head. */
  #updateTail(dt, floor) {
    const t = this.tail, head = this.bones[2].matrixWorld, inv = this.skeleton.boneInverses[2], h = Math.min(dt, 0.05) / 3;
    const rest = (n) => _tail.copy(HAIR[n]).applyMatrix4(inv).applyMatrix4(head);
    const root = rest('hair0').clone();
    if (t[0].p.distanceToSquared(root) > 9) t.forEach((q, i) => { q.p.copy(rest(HAIR_JOINTS[i])); q.o.copy(q.p); });
    const from = t[0].p.clone(), skull = _skull.copy(this.joints.head).setY(this.joints.head.y + 0.042);
    for (let s = 1; s <= 3 && h > 0; s++) {
      t[0].p.lerpVectors(from, root, s / 3); t[0].o.copy(t[0].p);
      for (let i = 1; i < t.length; i++) {
        const q = t[i];
        _x.subVectors(q.p, q.o);
        const sp = _x.length() / h, wet = floor > q.p.y;
        _x.multiplyScalar(Math.exp(-(wet ? 6 : 1.2 + sp * 0.11) * h));
        q.o.copy(q.p); q.p.add(_x);
        q.p.y += (wet ? 2 : -9.81) * h * h;
        q.p.x += Math.sin(this.clock * 17 + i) * sp * 0.05 * h * h * 60; // Turbulence grows with speed.
        // Springs lightly back to its styled shape.
        q.p.lerp(rest(HAIR_JOINTS[i]), 0.012 / i);
      }
      for (let it = 0; it < 5; it++) for (let i = 1; i < t.length; i++) {
        const d = HAIR[HAIR_JOINTS[i]].distanceTo(HAIR[HAIR_JOINTS[i - 1]]);
        _x.subVectors(t[i].p, t[i - 1].p); const l = _x.length() || 1e-5, w = i === 1 ? 1 : 0.6;
        t[i].p.addScaledVector(_x, ((d - l) / l) * w); if (i > 1) t[i - 1].p.addScaledVector(_x, (-(d - l) / l) * (1 - w));
        // Stays outside the skull and the upper back.
        _x.subVectors(t[i].p, skull); const r = _x.length(); if (r < 0.128) t[i].p.addScaledVector(_x, 0.128 / (r || 1) - 1);
        _y.subVectors(this.joints.chest, this.joints.pelvis); const u = clamp(_z.subVectors(t[i].p, this.joints.pelvis).dot(_y) / _y.lengthSq(), 0, 1.15);
        _z.addScaledVector(_y, -u); const b = _z.length(); if (b < 0.15) t[i].p.addScaledVector(_z, 0.15 / (b || 1) - 1);
      }
    }
    for (let i = 0; i < t.length - 1; i++) boneMatrix(t[i].p, t[i + 1].p, this.headSide, this.bones[13 + i].matrixWorld);
  }

  /**
   * Leaves the seat with the speed the body really had, plus a blow that is
   * strongest where it landed. One hand may cling to the bars for a moment.
   */
  startRagdoll(velocity, omega, origin, push, at, cling) {
    const { names } = this.body, vel = v3(0, 0, 0), h = 1 / 60;
    for (const n of names) {
      const p = this.joints[n];
      vel.crossVectors(omega, _x.subVectors(p, origin)).clampLength(0, 5).add(velocity);
      vel.addScaledVector(push, 0.55 + (at ? 0.9 * Math.exp(-p.distanceToSquared(at) / 0.12) * yieldOf(n) : 0.45 * clamp((p.y - this.joints.pelvis.y) * 2 + 0.4, 0, 1)));
      vel.x += (Math.random() - 0.5) * 0.6; vel.z += (Math.random() - 0.5) * 0.6;
      this.prev[n].copy(p).addScaledVector(vel, -h);
    }
    this.ragStep = h; this.age = 0; this.phase = Math.random() * 6; this.slack = at ? 0.35 : 0.15;
    this.cling = cling ? { n: `wr${cling}`, sh: `sh${cling}`, t: 0.3 + Math.random() * 0.4, at: this.joints[`wr${cling}`].clone() } : null;
  }

  /**
   * Ragdoll with muscles: it braces and flails in the air, protects itself,
   * treads water, and collides with bikes, ramps and the shore. Returns the
   * hardest splash and the hardest knock of this frame.
   */
  updateRagdoll(dt, { ocean, terrain, world, viewTime, racers }, own) {
    // Whole steps per frame, so the body never moves unevenly against the camera.
    const steps = Math.max(Math.ceil(dt * 60 - 0.2), 1), h = dt / steps, J = this.joints, { names, links } = this.body;
    let splash = 0, knock = 0;
    const near = racers.filter((r) => r.pos.distanceToSquared(J.pelvis) < 16 && (r !== own || this.age > 0.45));
    const grip = (k) => _grip.set(GRIP.x * (k === 'L' ? 1 : -1), GRIP.y, GRIP.z).add(HANDLE_PIVOT).applyMatrix4(own.matrix);
    for (let step = 0; step < steps && h > 0; step++) {
      const stretch = h / this.ragStep;
      this.ragStep = h; this.age += h; this.clock += h;
      const soaked = ocean.height(J.chest.x, J.chest.z, viewTime) - J.chest.y > -0.05;
      this.#muscles(h, soaked);
      for (const n of names) {
        const p = J[n], o = this.prev[n], torso = YIELD[n] !== undefined || n[0] === 's';
        const depth = ocean.height(p.x, p.z, viewTime) - p.y;
        let vx = (p.x - o.x) * stretch, vy = (p.y - o.y) * stretch, vz = (p.z - o.z) * stretch, ay = -9.81;
        if (depth > 0) {
          const flat = Math.hypot(vx, vz) / h, sp = Math.hypot(flat, vy / h), k = Math.exp(-(1.5 + sp * 0.15) * h);
          if (sp > 6 && depth < 0.25) splash = Math.max(splash, sp);
          // Fast and shallow, water is hard: the body skips before it sinks.
          if (torso && depth < 0.22 && flat > 8) ay += Math.min(flat * flat * 0.3, 60) * (1 - depth / 0.22);
          vx *= k; vy *= Math.exp(-(3.2 + sp * 0.22) * h); vz *= k;
          ay += 9.81 * (n === 'chest' || n === 'head' || n[0] === 's' ? 1.95 : torso ? 1.25 : 1.02) * Math.min(depth / 0.18, 1.3);
        }
        o.copy(p);
        p.x += vx; p.y += vy + ay * h * h; p.z += vz;
      }
      const c = this.cling;
      if (c) {
        c.t -= h; c.at.copy(grip(c.n[2]));
        if (c.t <= 0 || J[c.sh].distanceTo(c.at) > 0.95) this.cling = null;
      }
      for (let it = 0; it < 10; it++) {
        for (const { a, b, d } of links) this.#constrain(J, a, b, d, yieldOf(a), yieldOf(b));
        for (const { a, b, d } of LIMITS) if (J[a].distanceToSquared(J[b]) < d * d) this.#constrain(J, a, b, d, yieldOf(a), yieldOf(b));
        for (const { a, b, d } of SPREAD) if (J[a].distanceToSquared(J[b]) > d * d) this.#constrain(J, a, b, d, 1, 1);
        this.#hinges();
        if (this.cling) J[this.cling.n].copy(this.cling.at);
      }
      for (const n of names) {
        const p = J[n], o = this.prev[n];
        for (const r of near) knock = Math.max(knock, this.#touchBike(p, o, r, h));
        const ground = terrain.heightAt(p.x, p.z) + 0.05, ramp = world.rampAt(p.x, p.z), floor = ramp && ramp.y > ground && p.y > ramp.y - 0.6 ? ramp.y + 0.05 : ground;
        if (p.y < floor) { knock = Math.max(knock, (o.y - p.y) / h); p.y = floor; o.y = floor; o.x += (p.x - o.x) * 0.22; o.z += (p.z - o.z) * 0.22; }
      }
      this.#settle(3);
    }
    this.headSide.subVectors(J.shL, J.shR);
    return { splash, knock };
  }

  /** Keeps one joint outside a hull; returns how hard it was struck. */
  #touchBike(p, o, bike, h) {
    _x.subVectors(p, bike.pos);
    const z = _x.dot(bike.Z);
    if (Math.abs(z) > 1.45) return 0;
    _x.addScaledVector(bike.Z, -clamp(z, -1.05, 1.05));
    const d = _x.length(), R = 0.5;
    if (d > R || d < 1e-4) return 0;
    _x.divideScalar(d);
    // Relative motion along the surface normal stops; some of the bike's own speed rubs off.
    _y.subVectors(p, o).addScaledVector(bike.vel, -h);
    const into = -_y.dot(_x) / h;
    p.addScaledVector(_x, R - d);
    if (into > 0) { _y.addScaledVector(_x, into * h * 1.15).multiplyScalar(0.8).addScaledVector(bike.vel, h); o.subVectors(p, _y); bike.vel.addScaledVector(_x, -Math.min(into, 8) * 0.02); } else o.addScaledVector(_x, R - d);
    return into;
  }

  /** Reaches for useful poses with limited strength, reacting on the trunk. */
  #muscles(h, soaked) {
    const J = this.joints, power = clamp((this.age - this.slack) * 2.2, 0, 1) * (soaked ? 30 : 70);
    _up.subVectors(J.chest, J.pelvis).normalize(); _side.subVectors(J.shL, J.shR).normalize(); _front.crossVectors(_side, _up);
    if (power <= 0) return;
    const t = this.age, back = v3(0, 0, 0);
    const reach = (n, from, s, u, f) => {
      const goal = _goal.copy(J[from]).addScaledVector(_side, s).addScaledVector(_up, u).addScaledVector(_front, f).sub(J[n]).multiplyScalar(power).clampLength(0, 45);
      J[n].addScaledVector(goal, h * h); back.addScaledVector(goal, -h * h * 0.12);
    };
    for (const [k, sg] of [['L', 1], ['R', -1]]) {
      const w = t * (soaked ? 3.6 : 10) + this.phase + (sg > 0 ? 0 : 2.4), sin = Math.sin(w), cos = Math.cos(w);
      if (soaked) { reach(`wr${k}`, `sh${k}`, sg * (0.38 + 0.1 * cos), 0.02 + 0.08 * sin, 0.28); reach(`kn${k}`, `hip${k}`, sg * 0.08, -0.36, 0.16 + 0.16 * sin); reach(`an${k}`, `kn${k}`, 0, -0.38, -0.12 + 0.14 * cos); } else {
        reach(`wr${k}`, `sh${k}`, sg * 0.34, 0.2 + 0.24 * sin, 0.22 + 0.2 * cos);
        reach(`kn${k}`, `hip${k}`, sg * 0.1, -0.26 + 0.1 * sin, 0.28); reach(`an${k}`, `kn${k}`, 0, -0.28, -0.24 + 0.14 * cos);
      }
    }
    J.chest.add(back); J.pelvis.add(back);
  }

  /** Knees only fold backwards and elbows forwards. */
  #hinges() {
    const J = this.joints;
    for (const k of ['L', 'R']) for (const [a, b, c, s] of [['hip', 'kn', 'an', 1], ['sh', 'el', 'wr', -1]]) {
      const m = J[b + k], off = _x.copy(J[a + k]).add(J[c + k]).multiplyScalar(0.5).sub(m).dot(_front) * s;
      if (off > 0) { m.addScaledVector(_front, off * s * 0.3); J[a + k].addScaledVector(_front, -off * s * 0.1); J[c + k].addScaledVector(_front, -off * s * 0.2); }
    }
  }

  #constrain(set, a, b, d, wa, wb) {
    const pa = set[a], pb = set[b], w = wa + wb;
    if (w <= 0) return;
    _x.subVectors(pb, pa);
    const l = _x.length() || 1e-5;
    _x.multiplyScalar((l - d) / l / w);
    pa.addScaledVector(_x, wa); pb.addScaledVector(_x, -wb);
  }

  /** Restores limb lengths after something moved single joints. */
  #settle(rounds) {
    for (let it = 0; it < rounds; it++) for (const { a, b, d } of this.body.links) this.#constrain(this.joints, a, b, d, yieldOf(a), yieldOf(b));
  }

  savePose() { for (const n of this.body.names) this.saved[n].copy(this.joints[n]); this.recover(); }

  /** Climbing back on: blends from the floating pose to the riding pose. */
  blendFromSaved(u) {
    const e = smoothstep(0, 1, u), arc = Math.sin(u * Math.PI) * 0.35;
    for (const n of this.body.names) { this.joints[n].lerpVectors(this.saved[n], this.joints[n], e); this.joints[n].y += arc; }
    this.#settle(8);
  }

  #writeBones(ragdoll) {
    const j = this.joints, hips = _hips.subVectors(j.hipL, j.hipR), shoulders = _shoulders.subVectors(j.shL, j.shR);
    const limb = (key, a, b, c) => {
      const n = _n.crossVectors(_u.subVectors(j[b], j[a]), _w.subVectors(j[c], j[b])), last = (this.hint[key] ||= v3(0, 0, 0));
      if (n.lengthSq() < 1e-7) return last;
      n.normalize();
      if (ragdoll && last.lengthSq() > 0) { if (n.dot(last) < 0) n.negate(); last.lerp(n, 0.35).normalize(); } else last.copy(n);
      return last;
    };
    const arm = { L: limb('aL', 'shL', 'elL', 'wrL'), R: limb('aR', 'shR', 'elR', 'wrR') };
    const leg = { L: limb('lL', 'hipL', 'knL', 'anL'), R: limb('lR', 'hipR', 'knR', 'anR') };
    for (let i = 0; i < 13; i++) {
      const b = BONES[i];
      const k = b.a[b.a.length - 1];
      const side = i === 0 ? hips : i === 1 ? shoulders : i === 2 ? this.headSide : i < 7 ? arm[k] : leg[k];
      boneMatrix(j[b.a], j[b.b], side, this.bones[i].matrixWorld);
    }
  }

  get center() { return this.joints.pelvis; }
  set visible(v) { this.shown = v; this.setLevel(this.level); }
}
const _u = v3(0, 0, 0), _w = v3(0, 0, 0), _n = v3(0, 0, 0), _hips = v3(0, 0, 0), _shoulders = v3(0, 0, 0), _at = v3(0, 0, 0), _tail = v3(0, 0, 0), _skull = v3(0, 0, 0);
const _grip = v3(0, 0, 0), _up = v3(0, 1, 0), _side = v3(1, 0, 0), _front = v3(0, 0, 1), _goal = v3(0, 0, 0);
