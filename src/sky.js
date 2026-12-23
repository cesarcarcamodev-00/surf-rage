import * as THREE from 'three';
import { NOISE_GLSL, pickKeys } from './Helpers/ShaderHelpers.js';
import { HORIZON, lookUniforms, SUN_DIR } from './looks.js';

const FRAG = /* glsl */`
varying vec3 vDir; uniform vec3 uSun, uHorizon; uniform float uTime, uSunDisc, uCover, uStill; uniform samplerCube tStill;
uniform vec3 uZenith, uGlow, uGlowAmount, uCloudLit, uCloudShade, uCloudEdge, uPuffLit, uPuffShade;
${NOISE_GLSL}
float cloudDensity(vec2 p){ return smoothstep(.53,.80,fbmN(p)+.14*vnoise(p*.35)-.05+uCover); }
void main(){
  vec3 d=normalize(vDir); float y=max(d.y,0.);
  // Weak graphics: a picture of the sky instead of working out every cloud again.
  if(uStill>.5){ gl_FragColor=vec4(textureCube(tStill,vec3(-d.x,d.yz)).rgb+vec3(1.,.9,.7)*smoothstep(.9994,.9998,dot(d,uSun))*12.,1.); return; }
  vec3 col=mix(uHorizon,uZenith,pow(1.-pow(1.-y,2.6),.85));
  float s=max(dot(d,uSun),0.);
  // Near the sun the haze itself lights up, most of all low over the water.
  col+=uGlow*(pow(s,6.)*uGlowAmount.x+pow(s,60.)*uGlowAmount.y+pow(s,3.)*pow(1.-y,8.)*uGlowAmount.z);
  if(d.y>.0){
    vec2 p=d.xz/(d.y+.16)*1.25+uTime*vec2(.004,.002);
    float c=cloudDensity(p);
    float lit=c>.001?cloudDensity(p+uSun.xz*.16):0.;
    vec3 cc=mix(uCloudLit,uCloudShade,clamp(lit*.85+c*.15,0.,1.));
    cc+=uCloudEdge*pow(s,10.)*(1.-lit)*.9;
    col=mix(col,cc,c*smoothstep(.02,.2,d.y)*.93);
    // Tall cumulus sitting on the horizon.
    if(d.y<.36){ float az=atan(d.z,d.x);
    float top=.03+.13*pow(fbmN(vec2(az*3.2+3.,1.)),1.6)*2.;
    float puff=fbmN(vec2(az*14.,d.y*42.));
    float m=smoothstep(top,top-.05,d.y-(puff-.5)*.07);
    col=mix(col,mix(uPuffShade,uPuffLit,smoothstep(.0,.13,d.y+(puff-.5)*.12)),m*.75*smoothstep(-.01,.03,d.y)); }
    col+=uSunDisc*vec3(1.,.9,.7)*smoothstep(.9994,.9998,s)*30.*(1.-c);
  } else {
    col=mix(uHorizon,vec3(.02,.33,.42),smoothstep(0.,.25,-d.y));
  }
  gl_FragColor=vec4(col,1.);
}`;

// Shadow map resolution and how far around the player it reaches (metres).
const SHADOWS = { low: [1024, 40], medium: [2048, 45], high: [4096, 70], ultra: [8192, 110] };

export class Sky {
  constructor(renderer, scene) {
    this.uniforms = {
      uSun: { value: SUN_DIR }, uHorizon: { value: HORIZON }, uTime: { value: 0 }, uSunDisc: { value: 1 }, uStill: { value: 0 }, tStill: { value: null },
      ...pickKeys(lookUniforms, 'uZenith uGlow uGlowAmount uCover uCloudLit uCloudShade uCloudEdge uPuffLit uPuffShade'),
    };
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vDir; void main(){ vDir=(modelMatrix*vec4(position,0.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: FRAG,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(5000, 48, 32), material);
    this.mesh.frustumCulled = false;
    // Drawn after solid objects, so hidden sky costs nothing.
    this.mesh.renderOrder = 10;
    this.mesh.layers.set(1);

    // Bake the sky once for reflections and image based lighting.
    const bake = (this.bake = new THREE.Scene());
    const dome = new THREE.Mesh(this.mesh.geometry, material);
    bake.add(dome);
    this.renderer = renderer; this.scene = scene;
    const target = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.cubeCamera = new THREE.CubeCamera(1, 9000, target);
    this.cube = target.texture;
    this.still = false;

    scene.fog = new THREE.FogExp2(HORIZON, 0);
    scene.add(this.mesh);

    this.sun = new THREE.DirectionalLight();
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 10, far: 260 });
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.04;
    // Warm fill stops the blue sky from greying out bright paint in the shade.
    this.fill = new THREE.AmbientLight();
    scene.add(this.sun, this.sun.target, this.fill);
  }

  /** Relights the scene. Call after setLook. */
  applyLook({ fog, sunLight, fill, environment }) {
    const { scene, renderer, uniforms } = this;
    scene.fog.color.copy(HORIZON); scene.fog.density = fog;
    this.sun.color.set(sunLight[0]); this.sun.intensity = sunLight[1];
    this.fill.color.set(fill[0]); this.fill.intensity = fill[1];
    uniforms.uSunDisc.value = 0; uniforms.uStill.value = 0; uniforms.tStill.value = null;
    this.cubeCamera.update(renderer, this.bake);
    const pmrem = new THREE.PMREMGenerator(renderer), old = this.baked;
    this.baked = pmrem.fromScene(this.bake, 0, 1, 9000);
    scene.environment = this.baked.texture; scene.environmentIntensity = environment;
    old?.dispose(); pmrem.dispose();
    uniforms.uSunDisc.value = 1;
    this.setStill(this.still);
  }

  /** Shows the baked sky, whose clouds do not move, at a fraction of the cost. */
  setStill(still) { this.still = still; this.uniforms.uStill.value = still ? 1 : 0; this.uniforms.tStill.value = this.cube; }

  setShadows(tier, maxSize) {
    const { shadow } = this.sun;
    // Dropping the shadow light would recompile every material, a freeze of seconds; fade it out instead.
    shadow.intensity = tier === 'off' ? 0 : 1;
    if (tier === 'off') return;
    const [size, reach] = SHADOWS[tier], cam = shadow.camera, n = Math.min(size, maxSize);
    if (shadow.mapSize.x !== n) { shadow.mapSize.set(n, n); shadow.map?.dispose(); shadow.map = null; }
    cam.left = cam.bottom = -reach; cam.right = cam.top = reach;
    cam.updateProjectionMatrix();
  }

  update(time, focus, camera) {
    this.uniforms.uTime.value = time;
    this.mesh.position.copy(camera.position);
    this.sun.target.position.copy(focus);
    this.sun.position.copy(focus).addScaledVector(SUN_DIR, 130);
  }
}
