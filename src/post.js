import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { pickKeys } from './Helpers/ShaderHelpers.js';
import { lookUniforms } from './looks.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

/** HDR scene -> bloom -> lens effects, filmic tone curve and sRGB. */
export function createPost(renderer, scene, camera) {
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  // Glow is blurry anyway, so half the usual resolution looks the same.
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.16, 0.6, 1.5), setSize = bloom.setSize.bind(bloom);
  bloom.setSize = (w, h) => setSize(Math.ceil(w / 2), Math.ceil(h / 2));
  composer.addPass(bloom);
  const lens = new ShaderPass(new THREE.ShaderMaterial({
    uniforms: { tDiffuse: { value: null }, uWet: { value: 0 }, uRush: { value: 0 }, uTime: { value: 0 }, uAspect: { value: 1 }, uFlash: { value: 0 }, ...pickKeys(lookUniforms, 'uFilm uExposure uSaturation uShadowTint uLightTint uOlive uGrain uFringe uRetro') },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uWet,uRush,uTime,uAspect,uFlash,uFilm,uExposure,uSaturation,uOlive,uGrain,uFringe,uRetro; uniform vec3 uShadowTint,uLightTint;
      vec3 h3(vec2 p){ vec3 q=vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9))); return fract(sin(q)*43758.5453); }
      vec2 drops(vec2 uv,float scale,float amount){
        vec2 g=uv*scale; g.y+=uTime*.05*scale*.2; vec2 id=floor(g); vec3 r=h3(id+scale);
        vec2 c=.25+.5*r.xy, d=fract(g)-c; d.y*=.82; float rad=(.08+.2*r.z)*smoothstep(1.-amount,1.15-amount,h3(id*1.7+3.).x);
        float l=length(d); return rad>.01&&l<rad?-d*(1.-l/rad*.3)*smoothstep(rad,rad*.75,l):vec2(0.);
      }
      vec3 film(vec3 x){ x*=.9; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      // ACES film response (Stephen Hill's fit): bright colours bleach towards white instead of clipping.
      vec3 stock(vec3 x){
        x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;
        x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);
        return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);
      }
      float speck(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      vec3 grade(vec3 x){
        x=stock(x*uExposure);
        // Lawn green becomes the olive that cameras see.
        float g=max(x.g-max(x.r,x.b),0.)*uOlive; x+=vec3(.3,-1.,.05)*g;
        float l=dot(x,vec3(.2126,.7152,.0722));
        x*=mix(uShadowTint,uLightTint,smoothstep(.02,.55,l));
        return clamp(mix(vec3(l),x,uSaturation),0.,1.);
      }
      void main(){
        vec2 a=vec2(uAspect,1.), uv=vUv; vec2 c=uv-.5;
        if(uWet>.01) uv+=(drops(vUv*a,7.,uWet*.36)*.30+drops(vUv*a+3.7,13.,uWet*.3)*.16)/a;
        vec3 col=vec3(0.); float w=0.;
        float amt=uRush*.075*smoothstep(.12,.7,length(c));
        for(int i=0;i<7;i++){ float f=float(i)/6.; col+=texture2D(tDiffuse,uv-c*amt*f).rgb; w+=1.; if(amt<.0005) break; }
        col/=w;
        if(uFilm>.5){
          // Glass bends red and blue a little differently towards the edges.
          vec2 fr=c*dot(c,c)*uFringe*12.; col.r=mix(col.r,texture2D(tDiffuse,uv+fr).r,step(amt,.0005)); col.b=mix(col.b,texture2D(tDiffuse,uv-fr).b,step(amt,.0005));
          col=grade(col);
        } else {
          col=film(col); float l=dot(col,vec3(.2126,.7152,.0722));
          col=clamp(mix(vec3(l),col,1.28),0.,1.);
        }
        col*=1.-.32*pow(length(c*vec2(1.,.9))*1.25,3.);
        col=mix(col,vec3(1.,.96,.9),uFlash);
        col=mix(col*12.92,1.055*pow(max(col,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,col));
        if(uFilm>.5){
          float t=fract(uTime*7.31)*91.; float n=speck(gl_FragCoord.xy+t)+speck(gl_FragCoord.xy+t+37.)-1.; col+=n*uGrain*(1.-.65*dot(col,vec3(.333)));
        }
        if(uRetro>.5){
          // 5 bits per colour, with the dots that hide the steps between them.
          vec2 p=mod(floor(gl_FragCoord.xy),4.), q=mod(p,2.), k=floor(p*.5);
          float dots=(4.*mod(2.*q.x+3.*q.y,4.)+mod(2.*k.x+3.*k.y,4.)+.5)/16.;
          col=min(floor(col*31.+dots),31.)/31.;
        }
        gl_FragColor=vec4(col,1.);
      }`,
  }));
  composer.addPass(lens);
  const applyLook = ({ bloom: [strength, radius, threshold] }) => Object.assign(bloom, { strength, radius, threshold });
  return { composer, uniforms: lens.uniforms, applyLook };
}
