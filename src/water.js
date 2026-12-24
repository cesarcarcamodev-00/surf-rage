import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { TERRAIN_GLSL } from './Helpers/ShaderHelpers.js';
import { createFoamTexture, createWaterDetailTexture } from './Helpers/TextureHelpers.js';
import { pickKeys } from './Helpers/ShaderHelpers.js';
import { HORIZON, lookUniforms, SUN_DIR } from './looks.js';
import { WAVES_GLSL, waveUniforms } from './waves.js';

const SIM_SIZE = 128, SIM_RES = { lowest: 256, low: 256, medium: 512, high: 512, ultra: 512 }, RACERS = 8, SPLASHES = 6;
/** Mirror image size relative to the screen, and mesh density relative to the original grid. */
const MIRROR = { off: 0, low: 0.36, medium: 0.42, high: 0.7, ultra: 1 }, GRID = { lowest: 0.5, low: 0.7, medium: 1, high: 1.6, ultra: 2.4 };

/** Water farther than NEAR metres is split into slices around the rider, and only those in view are drawn. */
const SLICES = 24, NEAR = 30;

/** Interactive wave equation that follows the camera: wakes, splash rings, foam and hull shadows. */
class RippleSim {
  constructor() {
    this.res = SIM_RES.medium;
    const make = () => new THREE.WebGLRenderTarget(this.res, this.res, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
    this.a = make(); this.b = make();
    this.texel = { value: 1 / this.res };
    this.center = new THREE.Vector2();
    this.uniforms = {
      tPrev: { value: null }, uShift: { value: new THREE.Vector2() }, uCenter: { value: this.center },
      uSeg: { value: Array.from({ length: RACERS }, () => new THREE.Vector4()) },
      uHull: { value: Array.from({ length: RACERS }, () => new THREE.Vector4()) },
      uPush: { value: Array.from({ length: RACERS }, () => new THREE.Vector2()) },
      uSplash: { value: Array.from({ length: SPLASHES }, () => new THREE.Vector4()) },
      uSun: { value: SUN_DIR }, uTexel: this.texel, uSpread: { value: 1 },
    };
    this.quad = new FullScreenQuad(new THREE.ShaderMaterial({
      uniforms: this.uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: /* glsl */`
        varying vec2 vUv; uniform sampler2D tPrev; uniform vec2 uShift,uCenter; uniform vec3 uSun; uniform float uTexel,uSpread;
        uniform vec4 uSeg[${RACERS}],uHull[${RACERS}],uSplash[${SPLASHES}]; uniform vec2 uPush[${RACERS}];
        void main(){
          vec2 uv=vUv+uShift; float e=uTexel;
          vec4 c=texture2D(tPrev,uv),n=texture2D(tPrev,uv+vec2(0,e)),s=texture2D(tPrev,uv-vec2(0,e)),r=texture2D(tPrev,uv+vec2(e,0)),l=texture2D(tPrev,uv-vec2(e,0));
          float inside=step(max(abs(uv.x-.5),abs(uv.y-.5)),.497);
          float h=(c.r+(c.r-c.g)*.988+.16*uSpread*(n.r+s.r+r.r+l.r-4.*c.r))*.996;
          float foam=mix(c.b,(n.b+s.b+r.b+l.b)*.25,.14*uSpread)*.988;
          vec2 w=uCenter+(vUv-.5)*${SIM_SIZE}.; float shade=0.;
          for(int i=0;i<${RACERS};i++){
            vec4 g=uSeg[i]; vec2 ba=g.zw-g.xy,pa=w-g.xy; float d=length(pa-ba*clamp(dot(pa,ba)/max(dot(ba,ba),1e-4),0.,1.));
            h-=uPush[i].x*exp(-d*d*1.6);
            foam+=uPush[i].y*exp(-d*d*2.4);
            vec4 k=uHull[i]; vec2 q=w-k.xy;
            vec2 loc=vec2(dot(q,k.zw),dot(q,vec2(k.w,-k.z)));
            shade=max(shade,exp(-pow(dot(loc*loc,vec2(.42,2.6)),1.5)));
          }
          for(int i=0;i<${SPLASHES};i++){ vec4 g=uSplash[i]; float d=length(w-g.xy)/max(g.z,.01);
            float k=exp(-d*d); h-=g.w*k*.35; foam+=g.w*k*1.4; }
          float edge=smoothstep(.5,.44,max(abs(vUv.x-.5),abs(vUv.y-.5)))*inside;
          gl_FragColor=vec4(clamp(h,-.7,.7)*edge,c.r*edge,clamp(foam,0.,1.05)*edge,shade);
        }`,
    }));
    this.queue = [];
  }

  /** Fewer cells cost less. Waves and foam still spread at the same speed in metres. */
  setRes(res) {
    if (this.res === res) return;
    this.res = res; this.texel.value = 1 / res; this.uniforms.uSpread.value = (res / SIM_RES.medium) ** 2;
    this.a.setSize(res, res); this.b.setSize(res, res);
  }

  splash(x, z, radius, strength) { if (this.queue.length < SPLASHES) this.queue.push([x, z, radius, strength]); }

  step(renderer, focus, racers) {
    const texel = SIM_SIZE / this.res, u = this.uniforms;
    const nx = Math.round(focus.x / texel) * texel, nz = Math.round(focus.z / texel) * texel;
    u.uShift.value.set((nx - this.center.x) / SIM_SIZE, (nz - this.center.y) / SIM_SIZE);
    this.center.set(nx, nz);
    racers.forEach((r, i) => {
      const w = r.wake;
      u.uSeg.value[i].set(w.px, w.pz, w.x, w.z);
      if (Math.hypot(w.x - w.px, w.z - w.pz) > 6) u.uSeg.value[i].set(w.x, w.z, w.x, w.z);
      w.px = w.x; w.pz = w.z;
      u.uHull.value[i].set(w.hx - SUN_DIR.x * w.lift, w.hz - SUN_DIR.z * w.lift, w.fx, w.fz);
      u.uPush.value[i].set(w.push, w.foam);
    });
    for (let i = racers.length; i < u.uPush.value.length; i++) u.uPush.value[i].set(0, 0);
    u.uSplash.value.forEach((v) => v.set(...(this.queue.shift() || [0, 0, 0.01, 0])));
    u.tPrev.value = this.a.texture;
    const old = renderer.getRenderTarget();
    renderer.setRenderTarget(this.b);
    this.quad.render(renderer);
    renderer.setRenderTarget(old);
    [this.a, this.b] = [this.b, this.a];
  }
}

const VERT = /* glsl */`
${WAVES_GLSL}
${TERRAIN_GLSL}
uniform vec2 uOrigin,uSimCenter; uniform sampler2D tSim; uniform mat4 uReflectMatrix;
varying vec2 vGrid; varying vec3 vWorld; varying float vCrest,vPatches; varying vec4 vRefl; uniform sampler2D tDetail;
void main(){
  vec2 g=position.xz+uOrigin; float att=waveAtt(-terrainHeight(g));
  vec3 d=waveDisplace(g,att); vec3 p=vec3(g.x,0.,g.y)+d;
  vec2 su=(p.xz-uSimCenter)/${SIM_SIZE}.+.5;
  p.y+=texture2D(tSim,su).r*step(max(abs(su.x-.5),abs(su.y-.5)),.5);
  vPatches=texture2D(tDetail,g*.0035).b;
  vGrid=g; vWorld=p; vCrest=d.y; vRefl=uReflectMatrix*vec4(p.x,d.y*.35,p.z,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;

const FRAG = /* glsl */`
${WAVES_GLSL}
${TERRAIN_GLSL}
uniform vec2 uSimCenter; uniform float uTexel; uniform sampler2D tSim,tDetail,tFoam,tReflect; uniform samplerCube tSky;
uniform vec3 uSun,uHorizon,uDeep,uMid,uShallow,uThrough,uFoamCol,uAerated,uSparkle,uGlow,uGlowAmount; uniform float uFog;
varying vec2 vGrid; varying vec3 vWorld; varying float vCrest,vPatches; varying vec4 vRefl;
vec2 det(vec2 uv){ return texture2D(tDetail,uv).rg*2.-1.; }
void main(){
  vec3 toCam=cameraPosition-vWorld; float dist=length(toCam); vec3 V=toCam/dist;
  float ground=terrainHeight(vWorld.xz), depth=max(vWorld.y-ground,0.);
  float att=waveAtt(-ground);
  vec3 N=waveNormal(vGrid,att);
  float nearF=smoothstep(130.,8.,dist), midF=smoothstep(900.,60.,dist);
  vec2 d=det(vGrid*.021+uTime*vec2(.011,.008))*.16*midF+det(vGrid.yx*.067-uTime*vec2(.017,.021))*.15*midF
        ;
  if(nearF>0.) d+=det(vGrid*.21+uTime*vec2(.05,-.04))*.13*nearF+det(vGrid*vec2(.6,.52)-uTime*vec2(.09,.05))*.07*nearF*nearF;
  vec2 su=(vWorld.xz-uSimCenter)/${SIM_SIZE}.+.5; vec4 sim=vec4(0.);
  if(max(abs(su.x-.5),abs(su.y-.5))<.497){
    float e=uTexel; sim=texture2D(tSim,su);
    // Still water has no slope to work out.
    if(abs(sim.r)+abs(sim.g)+sim.b>.0008){
    #ifdef LIGHT
    vec2 g=2.*vec2(texture2D(tSim,su+vec2(e,0)).r-sim.r,texture2D(tSim,su+vec2(0,e)).r-sim.r);
    #else
    vec2 g=vec2(texture2D(tSim,su+vec2(e,0)).r-texture2D(tSim,su-vec2(e,0)).r,texture2D(tSim,su+vec2(0,e)).r-texture2D(tSim,su-vec2(0,e)).r);
    #endif
    d-=clamp(g/(uTexel*2.*${SIM_SIZE}.),-1.1,1.1); }
  }
  N=normalize(N+vec3(d.x,0.,d.y));
  float NV=max(dot(N,V),.02);
  // Far away the facets we see lean towards us, which softens the mirror effect.
  float F=.02+.98*pow(1.-NV,5.)*mix(.55,.95,nearF);

  vec3 R=reflect(-V,N); R.y=abs(R.y)+.02;
  vec3 refl=textureCube(tSky,R,1.+(1.-midF)*3.).rgb;
  vec2 ru=vRefl.xy/vRefl.w+d*.06+(N.xz)*.03;
  vec4 mirror=texture2D(tReflect,clamp(ru,.002,.998));
  refl=mix(refl,mirror.rgb/max(mirror.a,.001),clamp(mirror.a,0.,1.)*.92);

  // Water body: absorbs red first, so depth runs from aqua to cobalt.
  float patches=vPatches;
  vec3 body=mix(uDeep,uMid,exp(-max(depth-3.5,0.)*.17)*(.62+.6*patches));
  body=mix(body,uShallow,exp(-depth*.38));
  float up=clamp(dot(N,uSun),0.,1.); body*=.62+.62*up;
  float back=pow(max(dot(-V,normalize(vec3(uSun.x,.05,uSun.z))),0.),2.);
  float thin=clamp(vCrest*.75+.35+sim.r*2.,0.,1.4);
  body+=uThrough*thin*(back*.75+.13)*(1.-NV*.5);
  body*=1.-sim.a*.6;

  vec3 H=normalize(V+uSun); float nh=max(dot(N,H),0.);
  float spec=pow(nh,mix(260.,900.,nearF))*mix(5.,16.,nearF)+pow(nh,60.)*.35;
  vec3 col=mix(body,refl,F)+uSparkle*min(spec,14.)*(.25+F)*(1.-sim.a);

  float crest=smoothstep(.62,1.15,vCrest+patches*.35)*.62*nearF;
  float shoreWave=sin(depth*3.4-uTime*1.5+patches*7.)*.5+.5;
  float shore=smoothstep(1.7,.0,depth)*(.45+.55*shoreWave)+smoothstep(.28,.02,depth);
  float amount=clamp(max(max(sim.b,crest),shore*step(.001,ground+8.)),0.,1.25);
  float foam=0.;
  if(amount>0.){
    float ft=texture2D(tFoam,vGrid*.19+d*.05).r*.6+texture2D(tFoam,vGrid*.47-uTime*.012).r*.4;
    foam=smoothstep(1.02-amount*.8,1.3-amount*.62,ft+.1)*smoothstep(0.,.14,amount);
  }
  vec3 foamCol=uFoamCol*(.55+.62*up)*(1.-sim.a*.55);
  // Aerated water around foam glows turquoise.
  col=mix(col,uAerated*(.5+.6*up),clamp(sim.b,0.,1.)*.42*(1.-F));
  col=mix(col,foamCol,foam*.94);

  float fog=1.-exp(-uFog*uFog*dist*dist);
  col=mix(col,uHorizon+uGlow*pow(max(dot(-V,uSun),0.),3.)*uGlowAmount.z,clamp(fog,0.,1.));
  float alpha=clamp(1.-exp(-depth*.85)+F*.6+foam,0.,1.)*smoothstep(0.,.1,depth);
  gl_FragColor=vec4(min(col,vec3(18.)),max(alpha,fog));
}`;

/** Water for the N64 look: light worked out per corner, one blurry picture sliding twice over the waves, no mirror. */
const PLAIN_VERT = VERT.replace('varying vec4 vRefl;', 'varying vec4 vRefl; varying float vLight; uniform vec3 uSun;')
  .replace('  gl_Position', '  vLight=clamp(dot(waveNormal(g,att),uSun),0.,1.);\n  gl_Position');
const PLAIN_FRAG = /* glsl */`
${TERRAIN_GLSL}
uniform vec2 uSimCenter; uniform float uTime,uFog; uniform sampler2D tSim,tFoam; uniform vec3 uHorizon,uDeep,uMid,uShallow,uFoamCol;
varying vec2 vGrid; varying vec3 vWorld; varying float vCrest,vLight;
void main(){
  vec3 toCam=cameraPosition-vWorld; float dist=length(toCam), depth=max(vWorld.y-terrainHeight(vWorld.xz),0.);
  vec2 su=(vWorld.xz-uSimCenter)/${SIM_SIZE}.+.5; vec4 sim=max(abs(su.x-.5),abs(su.y-.5))<.497?texture2D(tSim,su):vec4(0.);
  float net=smoothstep(.3,.75,texture2D(tFoam,vGrid*.03+uTime*vec2(.012,.007)).r)*.6+smoothstep(.3,.75,texture2D(tFoam,vGrid.yx*.045-uTime*vec2(.009,.013)).r)*.4;
  vec3 col=mix(mix(uDeep,uMid,clamp(vCrest*.8+.4,0.,1.)),uShallow,exp(-depth*.3));
  col*=.1+1.25*smoothstep(.5,1.,vLight);
  col=mix(col,uHorizon,.4*pow(1.-max(toCam.y/dist,0.),4.));
  col+=uShallow*(net-.25)*.55*smoothstep(320.,30.,dist)+uShallow*clamp(sim.r*1.6,-.3,.5);
  col=max(col,0.)*(1.-sim.a*.55);
  float foam=max(smoothstep(.22,.5,sim.b*(.6+net)),smoothstep(1.1,.3,depth+.5*sin(uTime*1.3+vGrid.x*.2)));
  col=mix(col,uFoamCol*(.5+.5*vLight),foam*.9);
  col=mix(col,uHorizon,1.-exp(-uFog*uFog*dist*dist));
  gl_FragColor=vec4(col,smoothstep(0.,1.6,depth)*.35+.65*smoothstep(0.,.25,depth));
}`;

export class Water {
  constructor(scene, terrain, sky) {
    this.sim = new RippleSim();
    this.simClock = 0;
    /** Built grids by detail, kept so a quality change does not stall the race. */
    this.grids = {};
    this.reflection = new THREE.WebGLRenderTarget(960, 540, { type: THREE.HalfFloatType });
    this.mirror = new THREE.PerspectiveCamera();
    this.uniforms = {
      ...waveUniforms, ...terrain.uniforms,
      uOrigin: { value: new THREE.Vector2() }, uSimCenter: { value: this.sim.center }, uTexel: this.sim.texel, tSim: { value: null },
      uReflectMatrix: { value: new THREE.Matrix4() }, tReflect: { value: this.reflection.texture },
      tDetail: { value: createWaterDetailTexture() }, tFoam: { value: createFoamTexture() }, tSky: { value: sky.cube },
      uSun: { value: SUN_DIR }, uHorizon: { value: HORIZON }, uFog: { value: 0 },
      ...pickKeys(lookUniforms, 'uDeep uMid uShallow uThrough uFoamCol uAerated uSparkle uGlow uGlowAmount'),
    };
    this.mesh = new THREE.Mesh(this.grids.medium = this.#grid(1), new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, side: THREE.DoubleSide,
    }));
    // Lists of one: only then does three draw the parts that #cull picks.
    this.full = this.mesh.material = [this.mesh.material];
    // The same water with fewer looks at its pictures, for weak graphics.
    this.light = [new THREE.ShaderMaterial({ defines: { LIGHT: 1 }, uniforms: this.uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, side: THREE.DoubleSide })];
    this.plain = [new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: PLAIN_VERT, fragmentShader: PLAIN_FRAG, transparent: true, side: THREE.DoubleSide })];
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    this.mesh.layers.set(1);
    scene.add(this.mesh);
    this.scene = scene;
  }

  /** Rings that get wider with distance: fine detail at the bikes, reaching to the horizon. */
  #grid(detail) {
    const rings = Math.round(250 * detail), segs = Math.round(288 * detail), pos = [0, 0, 0], index = [], starts = [];
    let r = 0.35, near = 0;
    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < segs; j++) { const a = (j / segs) * Math.PI * 2; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); }
      if (r < NEAR) near = i;
      r += Math.max(0.35, r * 0.0385) / detail;
    }
    for (let j = 0; j < segs; j++) index.push(0, 1 + ((j + 1) % segs), 1 + j);
    const cells = (from, to, first, last) => {
      for (let i = from; i < to; i++) for (let j = first; j < last; j++) {
        const a = 1 + i * segs + j, b = 1 + i * segs + ((j + 1) % segs);
        index.push(a, b, a + segs, b, b + segs, a + segs);
      }
    };
    cells(0, near, 0, segs);
    // Twice round, so the slices in view always follow each other in the list.
    for (let k = 0; k < SLICES * 2; k++) { const s = k % SLICES; starts.push(index.length); cells(near, rings - 1, Math.round((s * segs) / SLICES), Math.round(((s + 1) * segs) / SLICES)); }
    starts.push(index.length);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(index);
    g.addGroup(0, starts[0], 0); g.addGroup(starts[0], starts[SLICES] - starts[0], 0);
    g.userData.starts = starts;
    return g;
  }

  /** Picks the far slices that the camera can see. */
  #cull(camera, focus) {
    const { starts } = this.mesh.geometry.userData, far = this.mesh.geometry.groups[1], dir = camera.getWorldDirection(new THREE.Vector3());
    const off = Math.hypot(camera.position.x - focus.x, camera.position.z - focus.z);
    let first = 0, count = SLICES;
    if (off < NEAR * 0.7 && Math.abs(dir.y) < 0.5) {
      // Half the view, plus room for a leaning camera and for it not standing in the middle.
      const half = Math.atan(Math.tan((camera.fov * Math.PI) / 360) * camera.aspect) + Math.asin(off / NEAR) + 0.2, slice = (Math.PI * 2) / SLICES;
      const from = Math.floor((Math.atan2(dir.z, dir.x) - half) / slice), to = Math.ceil((Math.atan2(dir.z, dir.x) + half) / slice);
      if (to - from < SLICES) { first = (from + SLICES * 2) % SLICES; count = to - from; }
    }
    far.start = starts[first]; far.count = starts[first + count] - starts[first];
  }

  /** Depth decides colour, foam and wave height, so the water has to know the ground of the current track. */
  setTerrain(terrain) { this.uniforms.uTerrain.value = terrain.texture; }

  setQuality(reflections, detail, plain) {
    const light = MIRROR[reflections] <= MIRROR.low, sharp = light ? 2 : 8;
    this.mesh.material = plain ? this.plain : light ? this.light : this.full;
    for (const { value: t } of [this.uniforms.tDetail, this.uniforms.tFoam]) if (t.anisotropy !== sharp) { t.anisotropy = sharp; t.needsUpdate = true; }
    this.mirrorScale = MIRROR[reflections];
    if (reflections === 'ultra') this.mirror.layers.enable(2); else this.mirror.layers.disable(2);
    if (this.detail !== detail) {
      this.detail = detail;
      this.sim.setRes(SIM_RES[detail]);
      this.mesh.geometry = this.grids[detail] ||= this.#grid(GRID[detail]);
    }
  }

  setSize(renderer, w, h) {
    this.reflection.setSize(Math.max(2, Math.round(w * this.mirrorScale)), Math.max(2, Math.round(h * this.mirrorScale)));
    // An empty mirror makes the water fall back to reflecting the sky alone.
    const old = renderer.getRenderTarget();
    renderer.setRenderTarget(this.reflection);
    renderer.setClearColor(0x000000, 0); renderer.clear();
    renderer.setRenderTarget(old);
  }

  update(renderer, camera, focus, racers, dt) {
    // Two steps at most: catching up further would make a late frame cause the next one.
    // At about 60 fps run exactly one step per frame; two then none would make wakes flicker.
    this.simClock = Math.min(this.simClock + (Math.abs(dt - 1 / 60) < 0.004 ? 1 / 60 : dt), 0.034);
    while (this.simClock >= 1 / 60 - 1e-5) { this.sim.step(renderer, focus, racers); this.simClock -= 1 / 60; }
    this.uniforms.tSim.value = this.sim.a.texture;
    this.uniforms.uOrigin.value.set(focus.x, focus.z);
    this.#cull(camera, focus);
    // The low setting refreshes the mirror every other frame.
    this.tick = (this.tick || 0) + 1;
    if (this.mirrorScale > MIRROR.low || (this.mirrorScale > 0 && this.tick % 2)) this.#renderReflection(renderer, camera, racers);
  }

  #renderReflection(renderer, camera, racers) {
    const m = this.mirror, dir = camera.getWorldDirection(new THREE.Vector3());
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    m.position.set(camera.position.x, -camera.position.y, camera.position.z);
    m.up.set(up.x, -up.y, up.z).negate();
    m.lookAt(m.position.x + dir.x, m.position.y - dir.y, m.position.z + dir.z);
    m.near = camera.near; m.far = 1500;
    m.projectionMatrix.copy(camera.projectionMatrix);
    m.updateMatrixWorld();
    this.uniforms.uReflectMatrix.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
      .multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
    // Oblique near plane: nothing below the surface may leak into the mirror image.
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.05).applyMatrix4(m.matrixWorldInverse);
    const clip = new THREE.Vector4(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant), e = m.projectionMatrix.elements;
    const q = new THREE.Vector4((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w;
    m.projectionMatrixInverse.copy(m.projectionMatrix).invert();
    const old = renderer.getRenderTarget();
    renderer.setRenderTarget(this.reflection);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    // Ripples blur the mirror, so the simplest riders look the same in it at a fraction of the cost.
    const levels = this.mirrorScale < MIRROR.high ? racers.map((r) => r.level) : [];
    levels.forEach((_, i) => racers[i].setLevel(Math.min(racers[i].level, 0)));
    renderer.render(this.scene, m);
    levels.forEach((level, i) => racers[i].setLevel(level));
    renderer.setRenderTarget(old);
  }
}
