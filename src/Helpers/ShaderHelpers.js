export const NOISE_GLSL = /* glsl */`
float hash21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y); }
float fbmN(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
`;

/** Tilts a normal by the screen-space slope of a height in metres. Fades out once a pixel covers more than `far` metres. */
export const BUMP_GLSL = /* glsl */`
// Metres covered by one pixel, to skip detail that would not be seen.
float pixelSize(vec3 viewPos){ return length(dFdx(viewPos))+length(dFdy(viewPos)); }
vec3 bumpNormal(vec3 n,vec3 viewPos,float height,float far){
  vec3 dx=dFdx(viewPos),dy=dFdy(viewPos),r1=cross(dy,n),r2=cross(n,dx); float det=dot(dx,r1), px=length(dx)+length(dy);
  vec3 g=sign(det)*(dFdx(height)*r1+dFdy(height)*r2)*smoothstep(far,far*.25,px);
  return normalize(abs(det)*n+g*(gl_FrontFacing?1.:-1.));
}
vec3 bumpNormal(vec3 n,vec3 viewPos,float height){ return bumpNormal(n,viewPos,height,.006); }
`;

/**
 * Water on a surface; needs NOISE_GLSL. `uv` is in metres and water runs towards -y.
 * waterBeads gives the height of drops and trickles in metres, waterSheet that of the moving film between them.
 */
export const WET_GLSL = /* glsl */`
uniform float uDamp,uWetness,uWetTime;
float beadLayer(vec2 uv,float scale,float amount){
  vec2 g=uv*scale, id=floor(g); float pick=hash21(id+scale);
  vec2 d=fract(g)-(.32+.36*vec2(hash21(id+7.7),hash21(id+13.1))); d.y*=.82;
  float rad=.1+.2*hash21(id+3.3), l=dot(d,d)/(rad*rad);
  return step(1.-amount*.75,pick)*sqrt(max(1.-l,0.))*rad/scale*.75;
}
float waterBeads(vec2 uv,float amount){
  float h=max(beadLayer(uv,88.,amount),beadLayer(uv+3.7,37.,amount*.75));
  float lane=uv.x*30.+vnoise(uv*vec2(9.,14.))*.9, id=floor(lane), k=hash21(vec2(id,5.));
  float run=fract(uv.y*(.9+k)+uWetTime*(.12+.3*k)+k*9.), side=(fract(lane)-.5)/(.08+.16*(1.-run));
  return max(h,step(1.-amount*.55,hash21(vec2(id,11.)))*sqrt(max(1.-side*side,0.))*smoothstep(0.,.02,run)*(1.-run)*.0026);
}
float waterSheet(vec2 uv,float amount){ return amount*(vnoise(uv*vec2(34.,8.)+vec2(0.,uWetTime*2.2))+.5*vnoise(uv*vec2(71.,19.)+vec2(4.,uWetTime*3.4))); }
`;

/** Shared look-up of the baked island height map. */
export const TERRAIN_GLSL = /* glsl */`
uniform sampler2D uTerrain; uniform float uTerrainSize;
float terrainHeight(vec2 p){ return texture2D(uTerrain, p/uTerrainSize+.5).r; }
`;

/**
 * Stone for cliffs and boulders; needs NOISE_GLSL. Position and normal in world space, `px` is metres per pixel.
 * Returns the colour, and in .a the height of the surface in metres.
 */
export const ROCK_GLSL = /* glsl */`
// Most faces point mainly one way, so usually only one or two of the three are worked out.
float rockNoise(vec3 p,vec3 w){ float s=0.; if(w.x>0.) s+=vnoise(p.zy)*w.x; if(w.y>0.) s+=vnoise(p.xz+17.)*w.y; if(w.z>0.) s+=vnoise(p.xy+31.)*w.z; return s; }
vec4 stone(vec3 p,vec3 n,float px){
  vec3 w=n*n; w*=w; w=max(w/(w.x+w.y+w.z)-.12,0.); w/=w.x+w.y+w.z;
  float big=rockNoise(p*.23,w), mid=rockNoise(p*vec3(.9,1.7,.9)+big*2.,w), near=smoothstep(.16,.03,px), close=smoothstep(.035,.008,px);
  float fine=near>0.?mix(.5,rockNoise(p*vec3(4.1,6.3,4.1)+mid*1.5,w),near):.5, grit=close>0.?mix(.5,rockNoise(p*21.,w),close):.5;
  // Beds of harder and softer stone, tilted and bent a little; the hard ones stand out as ledges.
  float bed=p.y*.8+p.x*.06+big*2.4+mid*.5, layer=vnoise(vec2(bed,big*3.)), soft=.16+min(px*1.6,.3), ledge=smoothstep(.46-soft,.46+soft,vnoise(vec2(bed*2.6,4.)));
  float pit=smoothstep(.42,.2,fine)*near;
  vec3 c=mix(vec3(.12,.10,.088),vec3(.42,.345,.27),clamp(layer*.45+mid*.35+(fine-.5)*.7+(grit-.5)*.35+.08,0.,1.));
  c=mix(c,vec3(.34,.22,.14),smoothstep(.5,.8,big)*.4); c*=(1.-.16*pit)*(.76+.36*ledge);
  return vec4(c,mid*.16+ledge*.13+fine*.085+grit*.012);
}
`;

/** Patches a standard material with extra GLSL; replacements map chunk name to code appended after it. */
export function patchMaterial(material, { uniforms = {}, vertexHead = '', fragmentHead = '', vertex = {}, fragment = {} }) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    const apply = (src, map) => Object.entries(map).reduce(
      (s, [chunk, code]) => s.replace(`#include <${chunk}>`, `#include <${chunk}>\n${code}`), src);
    shader.vertexShader = vertexHead + apply(shader.vertexShader, vertex);
    shader.fragmentShader = fragmentHead + apply(shader.fragmentShader, fragment);
  };
  const key = vertexHead + fragmentHead + JSON.stringify(vertex) + JSON.stringify(fragment);
  material.customProgramCacheKey = () => key;
  return material;
}

/** Five-pointed stars, one point up: distance to the edge, negative inside. `fiveStars` sets five in an X like the flag of Honduras. */
export const STAR_GLSL = /* glsl */`
float star(vec2 p,float r){
  const vec2 k1=vec2(.809017,-.587785), k2=vec2(-.809017,-.587785);
  p.x=abs(p.x); p-=2.*max(dot(k1,p),0.)*k1; p-=2.*max(dot(k2,p),0.)*k2; p.x=abs(p.x); p.y-=r;
  vec2 ba=.42*vec2(.587785,.809017)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r);
  return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y);
}
float fiveStars(vec2 p,vec2 apart,float r){ float x=abs(p.x)-apart.x; return min(star(p,r),min(star(vec2(x,p.y-apart.y),r),star(vec2(x,p.y+apart.y),r))); }
`;

/** The named entries of an object, names separated by spaces. */
export const pickKeys = (object, names) => Object.fromEntries(names.split(' ').map((n) => [n, object[n]]));
