import * as THREE from 'three';
import { pickKeys } from './Helpers/ShaderHelpers.js';
import { createMistTexture } from './Helpers/TextureHelpers.js';
import { HORIZON, lookUniforms, SUN_DIR } from './looks.js';
import { DRIFT, driftCharge } from './skills.js';

const MAX = 36000;
// Kinds of spark, stored in place of the mist share.
const CHARGING = -1, FULL = -2, LATE = -3;
const AMOUNT = { lowest: 0.2, low: 0.4, medium: 1, high: 2, ultra: 4 };

/** Water spray. Each drop flies on a closed-form ballistic path evaluated on the GPU. */
export class Spray {
  constructor(scene) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4).fill(-100), 4);
    this.b = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
    this.c = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 2), 2);
    [this.a, this.b, this.c].forEach((x) => x.setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aStart', this.a); g.setAttribute('aVel', this.b); g.setAttribute('aLook', this.c);
    this.geometry = g;
    this.uniforms = { uNow: { value: 0 }, uSun: { value: SUN_DIR }, uHorizon: { value: HORIZON }, tMist: { value: createMistTexture() }, ...pickKeys(lookUniforms, 'uSprayLow uSprayHigh') };
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: /* glsl */`
        attribute vec4 aStart,aVel; attribute vec2 aLook; uniform float uNow;
        varying vec2 vQ; varying float vAge,vMist,vSeed,vDist,vSpark; varying vec3 vPos;
        void main(){
          float age=uNow-aStart.w, u=age/max(aVel.w,.01);
          if(u<0.||u>1.){ gl_Position=vec4(2.,2.,2.,1.); return; }
          vSpark=max(-aLook.y,0.); float mist=max(aLook.y,0.), k=mix(.55,2.6,mist), g=mix(9.81,2.6,mist), e=exp(-k*age);
          vec3 p=aStart.xyz+(aVel.xyz+vec3(0.,g/k,0.))*(1.-e)/k; p.y-=g/k*age;
          vec3 v=aVel.xyz*e; v.y-=g/k*(1.-e);
          vec4 mv=viewMatrix*vec4(p,1.);
          // Right at the lens it has faded away, but would still cover the whole screen.
          if(-mv.z<mix(1.,1.6,mist)){ gl_Position=vec4(2.,2.,2.,1.); return; }
          vec3 vv=mat3(viewMatrix)*v;
          float len=length(vv.xy); vec2 ax=len>.01?vv.xy/len:vec2(0.,1.);
          float size=aLook.x*mix(1.-u*.5,.45+u*2.1,mist), stretch=1.+min(len*mix(.075,.16,min(vSpark,1.)),1.6)*(1.-mist);
          vec2 q=position.xy; mv.xy+=(ax*q.y*stretch+vec2(ax.y,-ax.x)*q.x)*size;
          vQ=q; vAge=u; vMist=mist; vSeed=fract(aStart.w*37.7+aLook.x*91.3); vDist=-mv.z; vPos=p;
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader: /* glsl */`
        varying vec2 vQ; varying float vAge,vMist,vSeed,vDist,vSpark; varying vec3 vPos; uniform sampler2D tMist; uniform vec3 uSun,uHorizon,uSprayLow,uSprayHigh;
        void main(){
          float r=length(vQ); if(r>1.) discard;
          float n=texture2D(tMist,vQ*.15+vSeed*vec2(3.1,7.7)).r;
          float soft=smoothstep(1.,.1,r)*smoothstep(.18,.72,n+.25*(1.-r));
          float drop=smoothstep(1.,.35,r);
          float a=mix(drop*.8,soft*.17,vMist)*(1.-vAge*vAge)*smoothstep(.0,.06,vAge+.02)*smoothstep(mix(1.,1.6,vMist),4.5,vDist);
          vec3 view=normalize(vPos-cameraPosition); float back=pow(max(dot(view,uSun),0.),5.);
          vec3 c=mix(uSprayLow,uSprayHigh,.55-.35*vQ.y*.5)+vec3(1.,.8,.5)*back*.9;
          c+=(1.-vMist)*smoothstep(.45,.0,length(vQ-vec2(-.25,.3)))*.7;
          if(vSpark>.5){ c=(vSpark<1.5?vec3(.0,.42,1.):vSpark<2.5?vec3(1.,.5,.0):vec3(1.,.01,.2))*(1.5+smoothstep(.45,.0,r)*1.3); a=smoothstep(1.,.45,r)*(1.-vAge*vAge*vAge); }
          c=mix(c,uHorizon,1.-exp(-vDist*vDist*7e-7));
          gl_FragColor=vec4(c,a);
        }`,
    });
    this.mesh = new THREE.Mesh(g, material);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
    this.mesh.layers.set(1);
    scene.add(this.mesh);
    this.next = 0; this.now = 0; this.fresh = 0;
    this.setAmount('medium');
  }

  setAmount(tier) {
    this.amount = AMOUNT[tier];
    this.limit = this.geometry.instanceCount = Math.round(9000 * this.amount);
    this.next = 0; this.fresh = this.limit;
  }

  /** mist: 0 draws a crisp droplet, 1 a soft expanding cloud. */
  emit(x, y, z, vx, vy, vz, size, life, mist) {
    const i = this.next; this.next = (i + 1) % this.limit; this.fresh++;
    this.a.array.set([x, y, z, this.now], i * 4);
    this.b.array.set([vx, vy, vz, life], i * 4);
    this.c.array.set([size, mist], i * 2);
  }

  burst(p, power, base = { x: 0, y: 0, z: 0 }) {
    const n = Math.round((50 + power * 90) * this.amount);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, r = (1 + Math.random() * 4) * (0.5 + power * 0.6), up = (2 + Math.random() * 5.5) * (0.45 + power * 0.6), mist = i % 7 === 0 ? 1 : 0;
      this.emit(p.x + Math.cos(a) * 0.5, p.y, p.z + Math.sin(a) * 0.5, base.x * 0.4 + Math.cos(a) * r, up, base.z * 0.4 + Math.sin(a) * r, mist ? 0.3 + Math.random() * 0.4 : 0.025 + Math.random() * 0.06, 0.7 + Math.random() * 0.8, mist);
    }
  }

  /** Rooster tail from the jet and sheets of water thrown off the chines. */
  trail(r, dt, near) {
    const detail = near * this.amount;
    if (r.wet <= 0.05) return;
    const sp = r.vel.length(), k = Math.min(sp / 26, 1.3), { X, Z, view: pos, vel } = r, rand = Math.random;
    const thr = r.riding ? r.input.throttle : 0;
    r.jetDebt = (r.jetDebt || 0) + dt * detail * (5 + 230 * thr * (0.35 + k)) * r.wet;
    while (r.jetDebt >= 1) {
      r.jetDebt--;
      const mist = rand() < 0.13 ? 1 : 0, back = 1.75 + rand() * 0.2, s = (rand() - 0.5) * 0.35, up = (1.4 + rand() * 3.4) * (0.45 + k * 0.75) * (r.boosting ? 1.35 : 1);
      const vb = 3 + rand() * 4, steer = -r.input.steer * 3;
      this.emit(pos.x - Z.x * back + X.x * s, pos.y - 0.05, pos.z - Z.z * back + X.z * s,
        vel.x * 0.42 - Z.x * vb + X.x * (s * 5 + steer), up, vel.z * 0.42 - Z.z * vb + X.z * (s * 5 + steer),
        mist ? 0.28 + rand() * 0.35 : 0.018 + rand() * 0.045, 0.55 + rand() * 0.65, mist);
    }
    r.bowDebt = (r.bowDebt || 0) + dt * detail * 190 * Math.max(k - 0.15, 0) * r.wet;
    while (r.bowDebt >= 1) {
      r.bowDebt--;
      const side = rand() < 0.5 + r.lateral * 0.05 ? 1 : -1, mist = rand() < 0.1 ? 1 : 0, along = -0.7 + rand() * 1.3;
      const out = (1.6 + rand() * 3.2) * (0.5 + k) + Math.max(r.lateral * side, 0) * 0.7;
      this.emit(pos.x + Z.x * along + X.x * side * 0.6, pos.y - 0.12, pos.z + Z.z * along + X.z * side * 0.6,
        vel.x * 0.62 + X.x * side * out, 0.7 + rand() * 2.3 * k, vel.z * 0.62 + X.z * side * out,
        mist ? 0.18 + rand() * 0.3 : 0.015 + rand() * 0.04, 0.35 + rand() * 0.5, mist);
    }
  }

  /** Sparks off the stern while the player drifts: blue as it charges, gold when it pays most, pink when it is about to be lost. */
  drift(r, dt) {
    const { held, side } = r.drift, charge = driftCharge(held);
    if (!charge) { r.sparkDebt = 0; return; }
    const { X, Z, view: pos, vel } = r, rand = Math.random, kind = held > DRIFT.lost - 0.3 ? LATE : charge === 1 ? FULL : CHARGING;
    // A small steady flame on each corner, renewed every frame.
    for (const c of [1, -1]) this.emit(pos.x - Z.x * 1.66 + X.x * c * 0.42, pos.y + 0.1, pos.z - Z.z * 1.66 + X.z * c * 0.42, vel.x - Z.x * 3, vel.y, vel.z - Z.z * 3, 0.05 + 0.055 * charge + rand() * 0.02, 0.07, kind);
    r.sparkDebt = (r.sparkDebt || 0) + dt * (90 + 110 * charge);
    while (r.sparkDebt >= 1) {
      r.sparkDebt--;
      // Two fans, one from each corner of the stern, thrown to the outside of the turn.
      const corner = rand() < 0.5 ? 1 : -1, back = 0.6 + rand() * 3, out = -side * (1 + rand() * 2.6) + corner * 0.8;
      this.emit(pos.x - Z.x * 1.6 + X.x * corner * 0.42, pos.y + 0.12, pos.z - Z.z * 1.6 + X.z * corner * 0.42,
        vel.x * 0.94 - Z.x * back + X.x * out, 1.2 + rand() * 2.4 * (0.5 + charge * 0.5), vel.z * 0.94 - Z.z * back + X.z * out,
        (0.022 + rand() * 0.026) * (0.85 + charge * 0.45), 0.22 + rand() * 0.25, kind);
    }
  }

  update(dt) {
    this.now += dt;
    this.uniforms.uNow.value = this.now;
    if (!this.fresh) return;
    // Upload only the drops born since the last frame.
    const n = Math.min(this.fresh, this.limit), from = (this.next - n + this.limit) % this.limit, tail = Math.min(n, this.limit - from);
    for (const x of [this.a, this.b, this.c]) {
      x.addUpdateRange(from * x.itemSize, tail * x.itemSize);
      if (n > tail) x.addUpdateRange(0, (n - tail) * x.itemSize);
      x.needsUpdate = true;
    }
    this.fresh = 0;
  }
}
