(()=>{var rp=0,vu=1,op=2;var Os=1,ap=2,Ir=3,ss=0,ci=1,be=2,nn=0,Lr=1,Bs=2,yu=3,_u=4,lp=5;var ks=100,cp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,Mu=204,Su=205,xp=206,vp=207,yp=208,_p=209,Mp=210,Sp=211,bp=212,wp=213,Tp=214,nl=0,sl=1,rl=2,vr=3,ol=4,al=5,ll=6,cl=7,bu=0,Ep=1,Ap=2,Yi=0,wu=1,Tu=2,Eu=3,Au=4,Ru=5,Cu=6,Pu=7,ou="attached",Bl="detached",Iu=300,On=301,rs=302,Yo=303,$o=304,yr=1e3,Pi=1001,hl=1002,He=1003,kl=1004;var Lu=1005;var ti=1006,Rp=1007;var sn=1008;var mi=1009,Du=1010,Nu=1011,Dr=1012,zl=1013,rn=1014,gi=1015,Ne=1016,Hl=1017,Vl=1018,zs=1020,Fu=35902,Uu=35899,Ou=1021,Bu=1022,wi=1023,pn=1026,_n=1027,Nr=1028,Gl=1029,os=1030,Wl=1031;var Xl=1033,Zo=33776,Ko=33777,Jo=33778,jo=33779,ql=35840,Yl=35841,$l=35842,Zl=35843,Kl=36196,Jl=37492,jl=37496,Ql=37488,tc=37489,Qo=37490,ec=37491,ic=37808,nc=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,dc=37818,fc=37819,pc=37820,mc=37821,gc=36492,xc=36494,vc=36495,yc=36283,_c=36284,ta=36285,Mc=36286;var mo=2300,ul=2301,el=2302,au=2303,lu=2400,cu=2401,hu=2402;var Cp=3200;var Sc=0,Pp=1,Bn="",Mi="srgb",go="srgb-linear",xo="linear",Ee="srgb";var il=7680;var Ip=519,Lp=512,Dp=513,Np=514,ku=515,Fp=516,Up=517,zu=518,Hu=519,Op=35044,Vu=35048;var Gu="300 es",Wi=2e3,_r=2001;function Ag(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Rg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rg.Float16Array=Float16Array);function Cg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function vo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bp(){let s=vo("canvas");return s.style.display="block",s}var vf={},Mr=null;function Wu(...s){let t="THREE."+s.shift();Mr?Mr("log",t,...s):console.log(t,...s)}function kp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=kp(s);let t="THREE."+s.shift();if(Mr)Mr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Xt(...s){s=kp(s);let t="THREE."+s.shift();if(Mr)Mr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Xi(...s){let t=s.join(" ");t in vf||(vf[t]=!0,Ht(...s))}function zp(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Hp={[nl]:nl,[rl]:ll,[ol]:ol,[vr]:al,[sl]:sl,[ll]:rl,[cl]:cl,[al]:vr},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ih=Math.PI/180,dl=180/Math.PI;function Hs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[s&255]+di[s>>8&255]+di[s>>16&255]+di[s>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Pg(s,t){return(s%t+t)%t}function Lh(s,t,e){return(1-e)*s+e*t}function bc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Xu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ig(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Lg(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,a=Math.sin(a*y)/b,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+v*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new C,yf=new Oe,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],y=n[1],b=n[4],M=n[7],A=n[2],_=n[5],x=n[8];return r[0]=o*v+a*y+l*A,r[3]=o*m+a*b+l*_,r[6]=o*g+a*M+l*x,r[1]=c*v+h*y+u*A,r[4]=c*m+h*b+u*_,r[7]=c*g+h*M+u*x,r[2]=d*v+f*y+p*A,r[5]=d*m+f*b+p*_,r[8]=d*g+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-a*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new Kt,_f=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let s={enabled:!0,workingColorSpace:go,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(n.r=Dn(n.r),n.g=Dn(n.g),n.b=Dn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(n.r=xr(n.r),n.g=xr(n.g),n.b=xr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Bn?xo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[go]:{primaries:t,whitePoint:i,transfer:xo,toXYZ:_f,fromXYZ:Mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:_f,fromXYZ:Mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),s}var me=Dg();function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var nr,fl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{nr===void 0&&(nr=vo("canvas")),nr.width=t.width,nr.height=t.height;let n=nr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Dn(e[i]/255)*255):e[i]=Dn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ng=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Fh(n[o].image)):r.push(Fh(n[o]))}else r=Fh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Fg=0,Uh=new C,Si=class s extends mn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Pi,n=Pi,r=ti,o=sn,a=wi,l=mi,c=s.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Hs(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yr:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yr:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=Iu;Si.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,A=(g+1)/2,_=(h+d)/4,x=(u+v)/4,S=(p+m)/4;return b>M&&b>A?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=_/i,r=x/i):M>A?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=_/n,r=S/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=x/r,n=S/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends mn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Si({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yo=class extends Si{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends Si{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,p,v,m)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ug,t,Og)}lookAt(t,e,i){let n=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),$n.crossVectors(i,Ai),$n.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),$n.crossVectors(i,Ai)),$n.normalize(),wa.crossVectors(Ai,$n),n[0]=$n.x,n[4]=wa.x,n[8]=Ai.x,n[1]=$n.y,n[5]=wa.y,n[9]=Ai.y,n[2]=$n.z,n[6]=wa.z,n[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],y=i[3],b=i[7],M=i[11],A=i[15],_=n[0],x=n[4],S=n[8],E=n[12],w=n[1],I=n[5],D=n[9],L=n[13],F=n[2],O=n[6],z=n[10],k=n[14],q=n[3],W=n[7],$=n[11],et=n[15];return r[0]=o*_+a*w+l*F+c*q,r[4]=o*x+a*I+l*O+c*W,r[8]=o*S+a*D+l*z+c*$,r[12]=o*E+a*L+l*k+c*et,r[1]=h*_+u*w+d*F+f*q,r[5]=h*x+u*I+d*O+f*W,r[9]=h*S+u*D+d*z+f*$,r[13]=h*E+u*L+d*k+f*et,r[2]=p*_+v*w+m*F+g*q,r[6]=p*x+v*I+m*O+g*W,r[10]=p*S+v*D+m*z+g*$,r[14]=p*E+v*L+m*k+g*et,r[3]=y*_+b*w+M*F+A*q,r[7]=y*x+b*I+M*O+A*W,r[11]=y*S+b*D+M*z+A*$,r[15]=y*E+b*L+M*k+A*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*f-c*d,b=a*f-c*u,M=a*d-l*u,A=o*f-c*h,_=o*d-l*h,x=o*u-a*h;return e*(v*y-m*b+g*M)-i*(p*y-m*A+g*_)+n*(p*b-v*A+g*x)-r*(p*M-v*_+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*a-i*o,b=e*l-n*o,M=e*c-r*o,A=i*l-n*a,_=i*c-r*a,x=n*c-r*l,S=h*v-u*p,E=h*m-d*p,w=h*g-f*p,I=u*m-d*v,D=u*g-f*v,L=d*g-f*m,F=y*L-b*D+M*I+A*w-_*E+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(a*L-l*D+c*I)*O,t[1]=(n*D-i*L-r*I)*O,t[2]=(v*x-m*_+g*A)*O,t[3]=(d*_-u*x-f*A)*O,t[4]=(l*w-o*L-c*E)*O,t[5]=(e*L-n*w+r*E)*O,t[6]=(m*M-p*x-g*b)*O,t[7]=(h*x-d*M+f*b)*O,t[8]=(o*D-a*w+c*S)*O,t[9]=(i*w-e*D-r*S)*O,t[10]=(p*_-v*M+g*y)*O,t[11]=(u*M-h*_-f*y)*O,t[12]=(a*E-o*I-l*S)*O,t[13]=(e*I-i*E+n*S)*O,t[14]=(v*b-p*A-m*y)*O,t[15]=(h*A-u*b+d*y)*O,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,m=o*u,g=a*u,y=l*c,b=l*h,M=l*u,A=i.x,_=i.y,x=i.z;return n[0]=(1-(v+g))*A,n[1]=(f+M)*A,n[2]=(p-b)*A,n[3]=0,n[4]=(f-M)*_,n[5]=(1-(d+g))*_,n[6]=(m+y)*_,n[7]=0,n[8]=(p+b)*x,n[9]=(m-y)*x,n[10]=(1-(d+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=sr.set(n[0],n[1],n[2]).length(),a=sr.set(n[4],n[5],n[6]).length(),l=sr.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Ki.copy(this);let c=1/o,h=1/a,u=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=u,Ki.elements[9]*=u,Ki.elements[10]*=u,e.setFromRotationMatrix(Ki),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Wi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Wi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===_r)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Wi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Wi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===_r)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},sr=new C,Ki=new Vt,Ug=new C(0,0,0),Og=new C(1,1,1),$n=new C,wa=new C,Ai=new C,Sf=new Vt,bf=new Oe,tn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bg=0,wf=new C,rr=new Oe,An=new Vt,Ta=new C,no=new C,kg=new C,zg=new Oe,Tf=new C(1,0,0),Ef=new C(0,1,0),Af=new C(0,0,1),Rf={type:"added"},Hg={type:"removed"},or={type:"childadded",child:null},Oh={type:"childremoved",child:null},Bh=!0,kh=!0,Be=class s extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new tn,i=new Oe,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Kt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Bh,this.matrixWorldAutoUpdate=kh,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return wf.copy(t).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ta.copy(t):Ta.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(no,Ta,this.up):An.lookAt(Ta,no,this.up),this.quaternion.setFromRotationMatrix(An),n&&(An.extractRotation(n.matrixWorld),rr.setFromRotationMatrix(An),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rf),or.child=t,this.dispatchEvent(or),or.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hg),Oh.child=t,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rf),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh=t}};Be.DEFAULT_UP=new C(0,1,0);var Ye=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function zh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var St=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=me.workingColorSpace){if(t=Pg(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=zh(o,r,t+1/3),this.g=zh(o,r,t),this.b=zh(o,r,t-1/3)}return me.colorSpaceToWorking(this,n),this}setStyle(t,e=Mi){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mi){let i=Vp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return me.workingToColorSpace(fi.copy(this),t),Math.round(ie(fi.r*255,0,255))*65536+Math.round(ie(fi.g*255,0,255))*256+Math.round(ie(fi.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(fi.copy(this),e);let i=fi.r,n=fi.g,r=fi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=Mi){me.workingToColorSpace(fi.copy(this),t);let e=fi.r,i=fi.g,n=fi.b;return t!==Mi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Ms),Ji.s===0&&(Ji.h=Ms.h),Ms.s===0&&(Ms.h=Ji.h);let i=Lh(Ji.h,Ms.h,e),n=Lh(Ji.s,Ms.s,e),r=Lh(Ji.l,Ms.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new St;St.NAMES=Vp;var Mo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var As=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new C,Rn=new C,Hh=new C,Cn=new C,ar=new C,lr=new C,Cf=new C,Vh=new C,Gh=new C,Wh=new C,Xh=new Qt,qh=new Qt,Yh=new Qt,So=class s{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ji.subVectors(t,e),n.cross(ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ji.subVectors(n,e),Rn.subVectors(i,e),Hh.subVectors(t,e);let o=ji.dot(ji),a=ji.dot(Rn),l=ji.dot(Hh),c=Rn.dot(Rn),h=Rn.dot(Hh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,i),Yh.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Xh,r.x),o.addScaledVector(qh,r.y),o.addScaledVector(Yh,r.z),o}static isFrontFacing(t,e,i,n){return ji.subVectors(i,e),Rn.subVectors(t,e),ji.cross(Rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),ji.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;ar.subVectors(n,i),lr.subVectors(r,i),Vh.subVectors(t,i);let l=ar.dot(Vh),c=lr.dot(Vh);if(l<=0&&c<=0)return e.copy(i);Gh.subVectors(t,n);let h=ar.dot(Gh),u=lr.dot(Gh);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ar,o);Wh.subVectors(t,r);let f=ar.dot(Wh),p=lr.dot(Wh);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(lr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Cf.subVectors(r,n),a=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Cf,a);let g=1/(m+v+d);return o=v*g,a=d*g,e.copy(i).addScaledVector(ar,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qi):Qi.fromBufferAttribute(r,o),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(so),Aa.subVectors(this.max,so),cr.subVectors(t.a,so),hr.subVectors(t.b,so),ur.subVectors(t.c,so),!$h(Gg,cr,hr,ur,Aa)))return!1;Zn.subVectors(hr,cr),Kn.subVectors(ur,hr),Ss.subVectors(cr,ur);let e=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-Ss.z,Ss.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,Ss.z,0,-Ss.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-Ss.y,Ss.x,0];return $h(e,cr,hr,ur,Aa)?(Ra.crossVectors(Zn,Kn),e=[Ra.x,Ra.y,Ra.z],$h(e,cr,hr,ur,Aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new C,new C,new C,new C,new C,new C,new C,new C],Qi=new C,Ea=new Ii,cr=new C,hr=new C,ur=new C,Zn=new C,Kn=new C,Ss=new C,so=new C,Aa=new C,Ra=new C,bs=new C,Gg=[1,0,0,0,1,0,0,0,1];function $h(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){bs.fromArray(s,r);let a=n.x*Math.abs(bs.x)+n.y*Math.abs(bs.y)+n.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ke=new C,Ca=new tt,Wg=0,Qe=class extends mn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Op,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?Xu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ig(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lg(t,this.array)}};var Rs=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Cs=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ft=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xg=new Ii,ro=new C,Zh=new C,bi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xg.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ro,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Zh)),this.expandByPoint(ro.copy(t.center).sub(Zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qg=0,Gi=new Vt,Kh=new Be,dr=new C,Ri=new Ii,oo=new Ii,dn=new C,Pa=new C,Ia=new C,ue=class s extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ag(t)?Cs:Rs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Pa.addVectors(this.boundingBox.min,Ri.min),Ia.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Pa),this.boundingBox.expandByPoint(Ia)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Pa.addVectors(Ri.min,oo.min),Ia.addVectors(Ri.max,oo.max),Ri.expandByPoint(Pa),Ri.expandByPoint(Ia)):(Ri.expandByPoint(oo.min),Ri.expandByPoint(oo.max))}Ri.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(t,c),dn.add(dr)),n=Math.max(n,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new C,l[E]=new C;let h=new C,u=new C,d=new C,f=new tt,p=new tt,v=new tt,m=new C,g=new C;function y(E,w,I){c[E]=c[w]=c[I]=1,h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,w),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(D),a[E].add(m),a[w].add(m),a[I].add(m),l[E].add(g),l[w].add(g),l[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,w=b.length;E<w;++E){let I=b[E],D=I.start,L=I.count;for(let F=D,O=Math.min(t.count,D+L);F<O;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new C,A=new C,_=new C,x=new C;function S(E){_.fromBufferAttribute(n,E),x.copy(_);let w=a[E];M.copy(w),M.sub(_.multiplyScalar(_.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,w);let D=A.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,D)}for(let E=0,w=i.count;E<w;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Qe(d,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jh=new C,Yg=new C,$g=new Kt,Ci=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Jh.subVectors(i,e).cross(Yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Jh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$g.getNormalMatrix(t),n=this.coplanarPoint(Jh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zg=0,Nn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Lr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=Su,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ci().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var In=new C,jh=new C,La=new C,Da=new C,wr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){jh.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Da.copy(this.origin).sub(jh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(La),a=Da.dot(this.direction),l=-Da.dot(La),c=Da.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(jh).addScaledVector(La,d),f}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let i=In.dot(this.direction),n=In.dot(In)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,b=i.z-o.z,M=Math.abs(l),A=Math.abs(c),_=Math.abs(h),x,S,E,w,I,D,L,F,O,z,k,q;if(M>=A&&M>=_?(E=l,D=u,O=p,q=g,l>=0?(x=c,S=h,w=d,I=f,L=v,F=m,z=y,k=b):(x=h,S=c,w=f,I=d,L=m,F=v,z=b,k=y)):A>=_?(E=c,D=d,O=v,q=y,c>=0?(x=h,S=l,w=f,I=u,L=m,F=p,z=b,k=g):(x=l,S=h,w=u,I=f,L=p,F=m,z=g,k=b)):(E=h,D=f,O=m,q=b,h>=0?(x=l,S=c,w=u,I=d,L=p,F=v,z=g,k=y):(x=c,S=l,w=d,I=u,L=v,F=p,z=y,k=g)),E===0)return null;let W=x/E,$=S/E,et=1/E,lt=w-W*D,Wt=I-$*D,Y=L-W*O,_t=F-$*O,rt=z-W*q,ft=k-$*q,ht=rt*_t-ft*Y,Ut=lt*ft-Wt*rt,Ae=Y*Wt-_t*lt;if(n){if(ht<0||Ut<0||Ae<0)return null}else if((ht<0||Ut<0||Ae<0)&&(ht>0||Ut>0||Ae>0))return null;let kt=ht+Ut+Ae;if(kt===0)return null;let jt=et*(ht*D+Ut*O+Ae*q);return(kt>0?jt<0:jt>0)?null:this.at(jt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pf=new Vt,ws=new wr,Na=new bi,If=new C,Fa=new C,Ua=new C,Oa=new C,Lf=new C,Df=new C,Nf=new C,Ba=new tt,ka=new tt,za=new tt,Qh=new Qt,Ha=new Qt,Ff=new C,Va=new C,te=class extends Be{constructor(t=new ue,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ha.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Qh.fromBufferAttribute(o[c],e),a?Ha.addScaledVector(Qh,u):Ha.addScaledVector(Qh.sub(i),u))}i.add(Ha)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(Na.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Na,If)===null||ws.origin.distanceToSquared(If)>(t.far-t.near)**2))&&(Pf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(Pf),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=b;M<A;M+=3){let _=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);n=Ga(this,g,t,i,c,h,u,_,x,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);n=Ga(this,o,t,i,c,h,u,y,b,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=b;M<A;M+=3){let _=M,x=M+1,S=M+2;n=Ga(this,g,t,i,c,h,u,_,x,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=m,b=m+1,M=m+2;n=Ga(this,o,t,i,c,h,u,y,b,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Kg(s,t,e,i,n,r,o,a){let l;if(t.side===ci?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===ss,a),l===null)return null;Va.copy(a),Va.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:s}}function Ga(s,t,e,i,n,r,o,a,l,c){s.getVertexAttribute("position",a,Fa),s.getVertexAttribute("position",l,Ua),s.getVertexAttribute("position",c,Oa);let h=Kg(s,t,e,i,Fa,Ua,Oa,Ff);if(h){let u=new C;So.getBarycoord(Ff,Fa,Ua,Oa,u),n&&(s.getVertexAttribute("uv",a,Ba),s.getVertexAttribute("uv",l,ka),s.getVertexAttribute("uv",c,za),h.uv=new tt().addScaledVector(Ba,u.x).addScaledVector(ka,u.y).addScaledVector(za,u.z)),r&&(s.getVertexAttribute("uv1",a,Ba),s.getVertexAttribute("uv1",l,ka),s.getVertexAttribute("uv1",c,za),h.uv1=new tt().addScaledVector(Ba,u.x).addScaledVector(ka,u.y).addScaledVector(za,u.z)),o&&(s.getVertexAttribute("normal",a,Lf),s.getVertexAttribute("normal",l,Df),s.getVertexAttribute("normal",c,Nf),h.normal=new C().addScaledVector(Lf,u.x).addScaledVector(Df,u.y).addScaledVector(Nf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};So.getNormal(Fa,Ua,Oa,d.normal),h.face=d,h.barycoord=u}return h}var ao=new Qt,Uf=new Qt,Of=new Qt,Bf=new Qt,lo=new Qt,Wa=new C,tu=new bi,kf=new Vt,eu=new wr,bo=class extends te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ou,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wa),this.boundingSphere.expandByPoint(Wa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tu.copy(this.boundingSphere),tu.applyMatrix4(n),t.ray.intersectsSphere(tu)!==!1&&(kf.copy(n).invert(),eu.copy(t.ray).applyMatrix4(kf),!(this.boundingBox!==null&&eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,eu)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(lo.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,lo),i.x=lo.x,i.y=lo.y,i.z=lo.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Qt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bl?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ht("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Uf.fromBufferAttribute(n.attributes.skinIndex,t),Of.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(ao.copy(e),e.set(0,0,0,0)):(ao.set(e.x,e.y,e.z,1),e.set(0,0,0)),ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Of.getComponent(r);if(o!==0){let a=Uf.getComponent(r);Bf.copy(ao).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Bf,o)}}return e.isVector4&&(e.w=ao.w),e.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends Be{constructor(){super(),this.isBone=!0,this.type="Bone"}},gn=class extends Si{constructor(t=null,e=1,i=1,n,r,o,a,l,c=He,h=He,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zf=new Vt,Jg=new Vt,wo=class s{constructor(t=[],e=[]){this.uuid=Hs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ht("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Vt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Jg;zf.multiplyMatrices(a,e[r]),zf.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new gn(e,t,t,wi,gi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],o=e[r];o===void 0&&(Ht("Skeleton: No bone found with UUID:",r),o=new Tr),this.bones.push(o),this.boneInverses.push(new Vt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let o=e[n];t.bones.push(o.uuid);let a=i[n];t.boneInverses.push(a.toArray())}return t}},xn=class extends Qe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fr=new Vt,Hf=new Vt,Xa=[],Vf=new Ii,jg=new Vt,co=new te,ho=new bi,pi=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fr),Vf.copy(t.boundingBox).applyMatrix4(fr),this.boundingBox.union(Vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fr),ho.copy(t.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(i),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,fr),Hf.multiplyMatrices(i,fr),co.matrixWorld=Hf,co.raycast(t,Xa);for(let o=0,a=Xa.length;o<a;o++){let l=Xa[o];l.instanceId=r,l.object=this,e.push(l)}Xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(n*this.count),n,this.count,Nr,gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new bi,Qg=new tt(.5,.5),qa=new C,vn=class{constructor(t=new Ci,e=new Ci,i=new Ci,n=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],b=r[13],M=r[14],A=r[15];if(n[0].setComponents(c-o,f-h,g-p,A-y).normalize(),n[1].setComponents(c+o,f+h,g+p,A+y).normalize(),n[2].setComponents(c+a,f+u,g+v,A+b).normalize(),n[3].setComponents(c-a,f-u,g-v,A-b).normalize(),i)n[4].setComponents(l,d,m,M).normalize(),n[5].setComponents(c-l,f-d,g-m,A-M).normalize();else if(n[4].setComponents(c-l,f-d,g-m,A-M).normalize(),e===Wi)n[5].setComponents(c+l,f+d,g+m,A+M).normalize();else if(e===_r)n[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=Qg.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(qa.x=n.normal.x>0?t.max.x:t.min.x,qa.y=n.normal.y>0?t.max.y:t.min.y,qa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gf=new Vt,gl=class s{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new vn),i[n].setFromProjectionMatrix(Gf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new vn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var xl=class extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wf=new Vt,uu=new wr,Ya=new bi,$a=new C,To=class extends Be{constructor(t=new ue,e=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(n),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;Wf.copy(n).invert(),uu.copy(t.ray).applyMatrix4(Wf);let a=r/n.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let m=c.getX(p);$a.fromBufferAttribute(u,m),Xf($a,m,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)$a.fromBufferAttribute(u,p),Xf($a,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xf(s,t,e,i,n,r,o){let a=uu.distanceSqToPoint(s);if(a<e){let l=new C;uu.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Eo=class extends Si{constructor(t=[],e=On,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Er=class extends Si{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends Si{constructor(t,e,i=rn,n,r,o,a=He,l=He,c,h=pn,u=1){if(h!==pn&&h!==_n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ao=class extends Fn{constructor(t,e=rn,i=On,n,r,o=He,a=He,l,c=pn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ro=class extends Si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oi=class s extends ue{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function p(v,m,g,y,b,M,A,_,x,S,E){let w=M/x,I=A/S,D=M/2,L=A/2,F=_/2,O=x+1,z=S+1,k=0,q=0,W=new C;for(let $=0;$<z;$++){let et=$*I-L;for(let lt=0;lt<O;lt++){let Wt=lt*w-D;W[v]=Wt*y,W[m]=et*b,W[g]=F,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=_>0?1:-1,h.push(W.x,W.y,W.z),u.push(lt/x),u.push(1-$/S),k+=1}}for(let $=0;$<S;$++)for(let et=0;et<x;et++){let lt=d+et+O*$,Wt=d+et+O*($+1),Y=d+(et+1)+O*($+1),_t=d+(et+1)+O*$;l.push(lt,Wt,_t),l.push(Wt,Y,_t),q+=6}a.addGroup(f,q,E),f+=q,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ps=class s extends ue{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,h=new tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qi=class s extends ue{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=i/2,g=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function y(){let M=new C,A=new C,_=0,x=(e-t)/i;for(let S=0;S<=r;S++){let E=[],w=S/r,I=w*(e-t)+t;for(let D=0;D<=n;D++){let L=D/n,F=L*l+a,O=Math.sin(F),z=Math.cos(F);A.x=I*O,A.y=-w*i+m,A.z=I*z,u.push(A.x,A.y,A.z),M.set(O,x,z).normalize(),d.push(M.x,M.y,M.z),f.push(L,1-w),E.push(p++)}v.push(E)}for(let S=0;S<n;S++)for(let E=0;E<r;E++){let w=v[E][S],I=v[E+1][S],D=v[E+1][S+1],L=v[E][S+1];(t>0||E!==0)&&(h.push(w,I,L),_+=3),(e>0||E!==r-1)&&(h.push(I,D,L),_+=3)}c.addGroup(g,_,0),g+=_}function b(M){let A=p,_=new tt,x=new C,S=0,E=M===!0?t:e,w=M===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),p++;let I=p;for(let D=0;D<=n;D++){let F=D/n*l+a,O=Math.cos(F),z=Math.sin(F);x.x=E*z,x.y=m*w,x.z=E*O,u.push(x.x,x.y,x.z),d.push(0,w,0),_.x=O*.5+.5,_.y=z*.5*w+.5,f.push(_.x,_.y),p++}for(let D=0;D<n;D++){let L=A+D,F=I+D;M===!0?h.push(F,F+1,L):h.push(F+1,F,L),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Is=class s extends qi{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Co=class s extends ue{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new C,M=new C,A=new C;for(let _=0;_<e.length;_+=3)f(e[_+0],b),f(e[_+1],M),f(e[_+2],A),l(b,M,A,y)}function l(y,b,M,A){let _=A+1,x=[];for(let S=0;S<=_;S++){x[S]=[];let E=y.clone().lerp(M,S/_),w=b.clone().lerp(M,S/_),I=_-S;for(let D=0;D<=I;D++)D===0&&S===_?x[S][D]=E:x[S][D]=E.clone().lerp(w,D/I)}for(let S=0;S<_;S++)for(let E=0;E<2*(_-S)-1;E++){let w=Math.floor(E/2);E%2===0?(d(x[S][w+1]),d(x[S+1][w]),d(x[S][w])):(d(x[S][w+1]),d(x[S+1][w+1]),d(x[S+1][w]))}}function c(y){let b=new C;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let y=new C;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;o.push(M,1-A)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],M=o[y+2],A=o[y+4],_=Math.max(b,M,A),x=Math.min(b,M,A);_>.9&&x<.1&&(b<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){let M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let y=new C,b=new C,M=new C,A=new C,_=new tt,x=new tt,S=new tt;for(let E=0,w=0;E<r.length;E+=9,w+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),_.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),S.set(o[w+4],o[w+5]),A.copy(y).add(b).add(M).divideScalar(3);let I=m(A);v(_,w+0,y,I),v(x,w+2,b,I),v(S,w+4,M,I)}}function v(y,b,M,A){A<0&&y.x===1&&(o[b]=y.x-1),M.x===0&&M.z===0&&(o[b]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new tt:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,n=[],r=[],o=[],a=new C,l=new Vt;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ie(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ar=class extends Li{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new tt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vl=class extends Ar{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qu(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var qf=new C,Yf=new C,iu=new qu,nu=new qu,su=new qu,Di=class extends Li{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Yf.subVectors(n[0],n[1]).add(n[0]),c=Yf);let u=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(qf.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=qf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),iu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),nu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),su.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),su.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(iu.calc(l),nu.calc(l),su.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $f(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function tx(s,t){let e=1-s;return e*e*t}function ex(s,t){return 2*(1-s)*s*t}function ix(s,t){return s*s*t}function fo(s,t,e,i){return tx(s,t)+ex(s,e)+ix(s,i)}function nx(s,t){let e=1-s;return e*e*e*t}function sx(s,t){let e=1-s;return 3*e*e*s*t}function rx(s,t){return 3*(1-s)*s*s*t}function ox(s,t){return s*s*s*t}function po(s,t,e,i,n){return nx(s,t)+sx(s,e)+rx(s,i)+ox(s,n)}var Po=class extends Li{constructor(t=new tt,e=new tt,i=new tt,n=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new tt){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,n.x,r.x,o.x,a.x),po(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends Li{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,n.x,r.x,o.x,a.x),po(t,n.y,r.y,o.y,a.y),po(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends Li{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends Li{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Li{constructor(t=new tt,e=new tt,i=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new tt){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(fo(t,n.x,r.x,o.x),fo(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ls=class extends Li{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(fo(t,n.x,r.x,o.x),fo(t,n.y,r.y,o.y),fo(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qn=class extends Li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set($f(a,l.x,c.x,h.x,u.x),$f(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new tt().fromArray(n))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:Di,CubicBezierCurve:Po,CubicBezierCurve3:yl,EllipseCurve:Ar,LineCurve:Io,LineCurve3:_l,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Ls,SplineCurve:Qn}),Sl=class extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Ml[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Do=class extends Sl{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Io(this.currentPoint.clone(),new tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Lo(this.currentPoint.clone(),new tt(t,e),new tt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new Po(this.currentPoint.clone(),new tt(t,e),new tt(i,n),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qn(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let c=new Ar(t,e,i,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rr=class extends Do{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Do().fromJSON(n))}return this}};function ax(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Gp(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=dx(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let d=e;d<n;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return No(r,o,e,a,l,c,0),o}function Gp(s,t,e,i,n){let r;if(n===bx(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=Zf(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Zf(o/i|0,s[o],s[o+1],r);return r&&Cr(r,r.next)&&(Uo(r),r=r.next),r}function Ds(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Cr(e,e.next)||ze(e.prev,e,e.next)===0)){if(Uo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function No(s,t,e,i,n,r,o){if(!s)return;!o&&r&&xx(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?cx(s,i,n,r):lx(s)){t.push(l.i,s.i,c.i),Uo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=hx(Ds(s),t),No(s,t,e,i,n,r,2)):o===2&&ux(s,t,e,i,n,r):No(Ds(s),t,e,i,n,r,1);break}}}function lx(s){let t=s.prev,e=s,i=s.next;if(ze(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),u=Math.min(a,l,c),d=Math.max(n,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&uo(n,a,r,l,o,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cx(s,t,e,i){let n=s.prev,r=s,o=s.next;if(ze(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),v=Math.max(a,l,c),m=Math.max(h,u,d),g=du(f,p,t,e,i),y=du(v,m,t,e,i),b=s.prevZ,M=s.nextZ;for(;b&&b.z>=g&&M&&M.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==n&&b!==o&&uo(a,h,l,u,c,d,b.x,b.y)&&ze(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&uo(a,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==n&&b!==o&&uo(a,h,l,u,c,d,b.x,b.y)&&ze(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&uo(a,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function hx(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Cr(i,n)&&Xp(i,e,e.next,n)&&Fo(i,n)&&Fo(n,i)&&(t.push(i.i,e.i,n.i),Uo(e),Uo(e.next),e=s=n),e=e.next}while(e!==s);return Ds(e)}function ux(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_x(o,a)){let l=qp(o,a);o=Ds(o,o.next),l=Ds(l,l.next),No(o,t,e,i,n,r,0),No(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function dx(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=Gp(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(yx(c))}n.sort(fx);for(let r=0;r<n.length;r++)e=px(n[r],e);return e}function fx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function px(s,t){let e=mx(s,t);if(!e)return t;let i=qp(e,s);return Ds(i,i.next),Ds(e,e.next)}function mx(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Cr(s,e))return e;do{if(Cr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Wp(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Fo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&gx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function gx(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function xx(s,t,e,i){let n=s;do n.z===0&&(n.z=du(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,vx(n)}function vx(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function du(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function yx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Wp(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function uo(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&Wp(s,t,e,i,n,r,o,a)}function _x(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Mx(s,t)&&(Fo(s,t)&&Fo(t,s)&&Sx(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||Cr(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Cr(s,t){return s.x===t.x&&s.y===t.y}function Xp(s,t,e,i){let n=Ka(ze(s,t,e)),r=Ka(ze(s,t,i)),o=Ka(ze(e,i,s)),a=Ka(ze(e,i,t));return!!(n!==r&&o!==a||n===0&&Za(s,e,t)||r===0&&Za(s,i,t)||o===0&&Za(e,s,i)||a===0&&Za(e,t,i))}function Za(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ka(s){return s>0?1:s<0?-1:0}function Mx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Xp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Fo(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function Sx(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function qp(s,t){let e=fu(s.i,s.x,s.y),i=fu(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Zf(s,t,e,i){let n=fu(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Uo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function fu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bx(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var pu=class{static triangulate(t,e,i=2){return ax(t,e,i)}},Es=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Kf(t),Jf(i,t);let o=t.length;e.forEach(Kf);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Jf(i,e[l]);let a=pu.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Kf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Jf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Oo=class s extends ue{constructor(t=new Rr([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ft(n,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:wx,b,M=!1,A,_,x,S;if(g){b=g.getSpacedPoints(h),M=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,Q),_=new C,x=new C,S=new C}d||(m=0,f=0,p=0,v=0);let E=a.extractPoints(c),w=E.shape,I=E.holes;!Es.isClockWise(w)&&(w=w.reverse());for(let Q=0,pt=I.length;Q<pt;Q++){let ct=I[Q];Es.isClockWise(ct)&&(I[Q]=ct.reverse())}function L(Q){let ct=10000000000000001e-36,At=Q[0];for(let yt=1;yt<=Q.length;yt++){let Jt=yt%Q.length,Ot=Q[Jt],ae=Ot.x-At.x,fe=Ot.y-At.y,we=ae*ae+fe*fe,B=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(At.x),Math.abs(At.y)),$e=ct*B*B;if(we<=$e){Q.splice(Jt,1),yt--;continue}At=Ot}}L(w),I.forEach(L);let F=I.length,O=w;for(let Q=0;Q<F;Q++){let pt=I[Q];w=w.concat(pt)}function z(Q,pt,ct){return pt||Xt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(pt,ct)}let k=w.length;function q(Q,pt,ct){let At,yt,Jt,Ot=Q.x-pt.x,ae=Q.y-pt.y,fe=ct.x-Q.x,we=ct.y-Q.y,B=Ot*Ot+ae*ae,$e=Ot*we-ae*fe;if(Math.abs($e)>Number.EPSILON){let le=Math.sqrt(B),Ie=Math.sqrt(fe*fe+we*we),ut=pt.x-ae/le,We=pt.y+Ot/le,Gt=ct.x-we/Ie,Zt=ct.y+fe/Ie,P=((Gt-ut)*we-(Zt-We)*fe)/(Ot*we-ae*fe);At=ut+Ot*P-Q.x,yt=We+ae*P-Q.y;let T=At*At+yt*yt;if(T<=2)return new tt(At,yt);Jt=Math.sqrt(T/2)}else{let le=!1;Ot>Number.EPSILON?fe>Number.EPSILON&&(le=!0):Ot<-Number.EPSILON?fe<-Number.EPSILON&&(le=!0):Math.sign(ae)===Math.sign(we)&&(le=!0),le?(At=-ae,yt=Ot,Jt=Math.sqrt(B)):(At=Ot,yt=ae,Jt=Math.sqrt(B/2))}return new tt(At/Jt,yt/Jt)}let W=[];for(let Q=0,pt=O.length,ct=pt-1,At=Q+1;Q<pt;Q++,ct++,At++)ct===pt&&(ct=0),At===pt&&(At=0),W[Q]=q(O[Q],O[ct],O[At]);let $=[],et,lt=W.concat();for(let Q=0,pt=F;Q<pt;Q++){let ct=I[Q];et=[];for(let At=0,yt=ct.length,Jt=yt-1,Ot=At+1;At<yt;At++,Jt++,Ot++)Jt===yt&&(Jt=0),Ot===yt&&(Ot=0),et[At]=q(ct[At],ct[Jt],ct[Ot]);$.push(et),lt=lt.concat(et)}let Wt;if(m===0)Wt=Es.triangulateShape(O,I);else{let Q=[],pt=[];for(let ct=0;ct<m;ct++){let At=ct/m,yt=f*Math.cos(At*Math.PI/2),Jt=p*Math.sin(At*Math.PI/2)+v;for(let Ot=0,ae=O.length;Ot<ae;Ot++){let fe=z(O[Ot],W[Ot],Jt);Ut(fe.x,fe.y,-yt),At===0&&Q.push(fe)}for(let Ot=0,ae=F;Ot<ae;Ot++){let fe=I[Ot];et=$[Ot];let we=[];for(let B=0,$e=fe.length;B<$e;B++){let le=z(fe[B],et[B],Jt);Ut(le.x,le.y,-yt),At===0&&we.push(le)}At===0&&pt.push(we)}}Wt=Es.triangulateShape(Q,pt)}let Y=Wt.length,_t=p+v;for(let Q=0;Q<k;Q++){let pt=d?z(w[Q],lt[Q],_t):w[Q];M?(x.copy(A.normals[0]).multiplyScalar(pt.x),_.copy(A.binormals[0]).multiplyScalar(pt.y),S.copy(b[0]).add(x).add(_),Ut(S.x,S.y,S.z)):Ut(pt.x,pt.y,0)}for(let Q=1;Q<=h;Q++)for(let pt=0;pt<k;pt++){let ct=d?z(w[pt],lt[pt],_t):w[pt];M?(x.copy(A.normals[Q]).multiplyScalar(ct.x),_.copy(A.binormals[Q]).multiplyScalar(ct.y),S.copy(b[Q]).add(x).add(_),Ut(S.x,S.y,S.z)):Ut(ct.x,ct.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let pt=Q/m,ct=f*Math.cos(pt*Math.PI/2),At=p*Math.sin(pt*Math.PI/2)+v;for(let yt=0,Jt=O.length;yt<Jt;yt++){let Ot=z(O[yt],W[yt],At);Ut(Ot.x,Ot.y,u+ct)}for(let yt=0,Jt=I.length;yt<Jt;yt++){let Ot=I[yt];et=$[yt];for(let ae=0,fe=Ot.length;ae<fe;ae++){let we=z(Ot[ae],et[ae],At);M?Ut(we.x,we.y+b[h-1].y,b[h-1].x+ct):Ut(we.x,we.y,u+ct)}}}rt(),ft();function rt(){let Q=n.length/3;if(d){let pt=0,ct=k*pt;for(let At=0;At<Y;At++){let yt=Wt[At];Ae(yt[2]+ct,yt[1]+ct,yt[0]+ct)}pt=h+m*2,ct=k*pt;for(let At=0;At<Y;At++){let yt=Wt[At];Ae(yt[0]+ct,yt[1]+ct,yt[2]+ct)}}else{for(let pt=0;pt<Y;pt++){let ct=Wt[pt];Ae(ct[2],ct[1],ct[0])}for(let pt=0;pt<Y;pt++){let ct=Wt[pt];Ae(ct[0]+k*h,ct[1]+k*h,ct[2]+k*h)}}i.addGroup(Q,n.length/3-Q,0)}function ft(){let Q=n.length/3,pt=0;ht(O,pt),pt+=O.length;for(let ct=0,At=I.length;ct<At;ct++){let yt=I[ct];ht(yt,pt),pt+=yt.length}i.addGroup(Q,n.length/3-Q,1)}function ht(Q,pt){let ct=Q.length;for(;--ct>=0;){let At=ct,yt=ct-1;yt<0&&(yt=Q.length-1);for(let Jt=0,Ot=h+m*2;Jt<Ot;Jt++){let ae=k*Jt,fe=k*(Jt+1),we=pt+At+ae,B=pt+yt+ae,$e=pt+yt+fe,le=pt+At+fe;kt(we,B,$e,le)}}}function Ut(Q,pt,ct){l.push(Q),l.push(pt),l.push(ct)}function Ae(Q,pt,ct){jt(Q),jt(pt),jt(ct);let At=n.length/3,yt=y.generateTopUV(i,n,At-3,At-2,At-1);he(yt[0]),he(yt[1]),he(yt[2])}function kt(Q,pt,ct,At){jt(Q),jt(pt),jt(At),jt(pt),jt(ct),jt(At);let yt=n.length/3,Jt=y.generateSideWallUV(i,n,yt-6,yt-3,yt-2,yt-1);he(Jt[0]),he(Jt[1]),he(Jt[3]),he(Jt[1]),he(Jt[2]),he(Jt[3])}function jt(Q){n.push(l[Q*3+0]),n.push(l[Q*3+1]),n.push(l[Q*3+2])}function he(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Tx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ml[n.type]().fromJSON(n)),new s(i,t.options)}},wx={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new tt(r,o),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new tt(o,1-l),new tt(c,1-u),new tt(d,1-p),new tt(v,1-g)]:[new tt(a,1-l),new tt(h,1-u),new tt(f,1-p),new tt(m,1-g)]}};function Tx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ns=class s extends Co{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Pr=class s extends ue{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ie(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,d=new tt,f=new C,p=new C,v=new C,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=e;y++){let b=i+y*h*n,M=Math.sin(b),A=Math.cos(b);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*M,u.y=t[_].y,u.z=t[_].x*A,o.push(u.x,u.y,u.z),d.x=y/e,d.y=_/(t.length-1),a.push(d.x,d.y);let x=l[3*_+0]*M,S=l[3*_+1],E=l[3*_+0]*A;c.push(x,S,E)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let M=b+y*t.length,A=M,_=M+t.length,x=M+t.length+1,S=M+1;r.push(A,_,S),r.push(x,S,_)}this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("uv",new Ft(a,2)),this.setAttribute("normal",new Ft(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Bo=class s extends Co{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},yn=class s extends ue{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let b=0;b<c;b++){let M=b*u-r;p.push(M,-y,0),v.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let b=y+c*g,M=y+c*(g+1),A=y+1+c*(g+1),_=y+1+c*g;f.push(b,M,_),f.push(M,A,_)}this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var en=class s extends ue{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let y=[],b=g/i,M=o+b*a,A=t*Math.cos(M),_=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let E=S/e,w=n+E*r;u.x=-_*Math.cos(w),u.y=A,u.z=_*Math.sin(w),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+x,1-b),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let b=h[g][y+1],M=h[g][y],A=h[g+1][y],_=h[g+1][y+1];(g!==0||o>0)&&f.push(b,M,_),(g!==i-1||l<Math.PI)&&f.push(M,A,_)}this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fs=class s extends ue{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let g=0;g<=n;g++){let y=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,y=(n+1)*(v-1)+m-1,b=(n+1)*(v-1)+m,M=(n+1)*v+m;l.push(g,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Un=class s extends ue{constructor(t=new Ls(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new tt,h=new C,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function v(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),y(),g()}function m(b){h=t.getPointAt(b/e,h);let M=o.normals[b],A=o.binormals[b];for(let _=0;_<=n;_++){let x=_/n*Math.PI*2,S=Math.sin(x),E=-Math.cos(x);l.x=E*M.x+S*A.x,l.y=E*M.y+S*A.y,l.z=E*M.z+S*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=n;M++){let A=(n+1)*(b-1)+(M-1),_=(n+1)*b+(M-1),x=(n+1)*b+M,S=(n+1)*(b-1)+M;p.push(A,_,S),p.push(_,x,S)}}function y(){for(let b=0;b<=e;b++)for(let M=0;M<=n;M++)c.x=b/e,c.y=M/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(jf(n))n.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(jf(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function xi(s){let t={};for(let e=0;e<s.length;e++){let i=Vs(s[e]);for(let n in i)t[n]=i[n]}return t}function jf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ex(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Yu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Gs={clone:Vs,merge:xi},Ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ax,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Ex(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(n.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Vt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xe=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ni=class extends xe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var wl=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ja(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ts=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends ts{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case cu:r=t,a=2*e-i;break;case hu:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cu:o=t,l=2*i-e;break;case hu:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*v+.5*p,M=f*m-f*v;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+y*o[c+A]+b*o[l+A]+M*o[u+A];return r}},Al=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Rl=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends ts{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=f*d+p*2,y=u[g],b=u[g+1],M=t*d+p*2,A=h[M],_=h[M+1],x=Px(i,e,y,A,n);r[p]=Yp(x,v,b,_,m)}return r}};function Yp(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Cx(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Px(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=Yp(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=Cx(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pr(e,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:pr(t.times,Array),values:pr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ja(t.settings)&&(i.settings={inTangents:pr(t.settings.inTangents,Array),outTangents:pr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case el:e=this.InterpolantFactoryMethodSmooth;break;case au:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return au}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ja(this.settings)&&(Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ja(this.settings)&&(tp(this.settings.inTangents,t),tp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Xt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Cg(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===el,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ja(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Qf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function tp(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=ul;var es=class extends Fi{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=mo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};Pl.prototype.ValueTypeName="color";var Il=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};Il.prototype.ValueTypeName="number";var Ll=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Fi{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=mo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};Dl.prototype.ValueTypeName="vector";var Nl=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$p=new Nl,Fl=class{constructor(t){this.manager=t!==void 0?t:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var ru=new Vt,ep=new C,ip=new C,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vn,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ip),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ru,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ja=new C,Qa=new Oe,fn=new C,Ho=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ja,Qa,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ja,Qa,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,fn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Jn=new C,np=new tt,sp=new tt,li=class extends Ho{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dl*2*Math.atan(Math.tan(Ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,np,sp),e.subVectors(sp,np)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ih*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Us=class extends Ho{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mu=class extends Ul{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vo=class extends zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Go=class extends zo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Wo=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var mr=-90,gr=1,ns=class extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new li(mr,gr,t,e);n.layers=this.layers,this.add(n);let r=new li(mr,gr,t,e);r.layers=this.layers,this.add(r);let o=new li(mr,gr,t,e);o.layers=this.layers,this.add(o);let a=new li(mr,gr,t,e);a.layers=this.layers,this.add(a);let l=new li(mr,gr,t,e);l.layers=this.layers,this.add(l);let c=new li(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ol=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Xo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ix.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ix(){this._document.hidden===!1&&this.reset()}var $u="\\[\\]\\.:\\/",Lx=new RegExp("["+$u+"]","g"),Zu="[^"+$u+"]",Dx="[^"+$u.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",Zu),Fx=/(WCOD+)?/.source.replace("WCOD",Dx),Ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),Ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),Bx=new RegExp("^"+Nx+Fx+Ux+Ox+"$"),kx=["material","materials","bones","map"],tl=["__proto__","constructor","prototype"],gu=class{constructor(t,e,i){let n=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lx,"")}static parseTrackName(t){let e=Bx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);kx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(tl.includes(i)||tl.includes(e.objectIndex)||tl.includes(n)||tl.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=gu;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Db=new Float32Array(1);var xu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};var Ln=zx();function zx(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function Hx(s){Math.abs(s)>65504&&Ht("DataUtils.toHalfFloat(): Value out of range."),s=ie(s,-65504,65504),Ln.floatView[0]=s;let t=Ln.uint32View[0],e=t>>23&511;return Ln.baseTable[e]+((t&8388607)>>Ln.shiftTable[e])}function Vx(s){let t=s>>10;return Ln.uint32View[0]=Ln.mantissaTable[Ln.offsetTable[t]+(s&1023)]+Ln.exponentTable[t],Ln.floatView[0]}var qo=class{static toHalfFloat(t){return Hx(t)}static fromHalfFloat(t){return Vx(t)}};function Ku(s,t,e,i){let n=Gx(i);switch(e){case Ou:return s*t;case Nr:return s*t/n.components*n.byteLength;case Gl:return s*t/n.components*n.byteLength;case os:return s*t*2/n.components*n.byteLength;case Wl:return s*t*2/n.components*n.byteLength;case Bu:return s*t*3/n.components*n.byteLength;case wi:return s*t*4/n.components*n.byteLength;case Xl:return s*t*4/n.components*n.byteLength;case Zo:case Ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Jo:case jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yl:case Zl:return Math.max(s,16)*Math.max(t,8)/4;case ql:case $l:return Math.max(s,8)*Math.max(t,8)/2;case Kl:case Jl:case Ql:case tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jl:case Qo:case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case vc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yc:case _c:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ta:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gx(s){switch(s){case mi:case Du:return{byteLength:1,components:1};case Dr:case Nu:case Ne:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case rn:case zl:case gi:return{byteLength:4,components:1};case Fu:case Uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gm(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Jx(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ov=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,uv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Mv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Gv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Kv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ay=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_y=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,My=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ey=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Uy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,s_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,r_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,o_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,u_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,d_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,g_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,v_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,__=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,S_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,E_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:jx,alphahash_pars_fragment:Qx,alphamap_fragment:tv,alphamap_pars_fragment:ev,alphatest_fragment:iv,alphatest_pars_fragment:nv,aomap_fragment:sv,aomap_pars_fragment:rv,batching_pars_vertex:ov,batching_vertex:av,begin_vertex:lv,beginnormal_vertex:cv,bsdfs:hv,iridescence_fragment:uv,bumpmap_pars_fragment:dv,clipping_planes_fragment:fv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:xv,color_pars_fragment:vv,color_pars_vertex:yv,color_vertex:_v,common:Mv,defaultnormal_vertex:Sv,displacementmap_pars_vertex:bv,displacementmap_vertex:wv,emissivemap_fragment:Tv,emissivemap_pars_fragment:Ev,colorspace_fragment:Av,colorspace_pars_fragment:Rv,envmap_fragment:Cv,envmap_common_pars_fragment:Pv,envmap_pars_fragment:Iv,envmap_pars_vertex:Lv,envmap_physical_pars_fragment:Gv,envmap_vertex:Dv,fog_vertex:Nv,fog_pars_vertex:Fv,fog_fragment:Uv,fog_pars_fragment:Ov,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:kv,lights_lambert_fragment:zv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Vv,lights_toon_fragment:Wv,lights_toon_pars_fragment:Xv,lights_phong_fragment:qv,lights_phong_pars_fragment:Yv,lights_physical_fragment:$v,lights_physical_pars_fragment:Zv,lights_fragment_begin:Kv,lights_fragment_maps:Jv,lights_fragment_end:jv,lightprobes_pars_fragment:Qv,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:ny,map_fragment:sy,map_pars_fragment:ry,map_particle_fragment:oy,map_particle_pars_fragment:ay,metalnessmap_fragment:ly,metalnessmap_pars_fragment:cy,morphinstance_vertex:hy,morphcolor_vertex:uy,morphnormal_vertex:dy,morphtarget_pars_vertex:fy,morphtarget_vertex:py,normal_fragment_begin:my,normal_fragment_maps:gy,normal_pars_fragment:xy,normal_pars_vertex:vy,normal_vertex:yy,normalmap_pars_fragment:_y,clearcoat_normal_fragment_begin:My,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:by,iridescence_pars_fragment:wy,opaque_fragment:Ty,packing:Ey,premultiplied_alpha_fragment:Ay,project_vertex:Ry,dithering_fragment:Cy,dithering_pars_fragment:Py,roughnessmap_fragment:Iy,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:Dy,shadowmap_pars_vertex:Ny,shadowmap_vertex:Fy,shadowmask_pars_fragment:Uy,skinbase_vertex:Oy,skinning_pars_vertex:By,skinning_vertex:ky,skinnormal_vertex:zy,specularmap_fragment:Hy,specularmap_pars_fragment:Vy,tonemapping_fragment:Gy,tonemapping_pars_fragment:Wy,transmission_fragment:Xy,transmission_pars_fragment:qy,uv_pars_fragment:Yy,uv_pars_vertex:$y,uv_vertex:Zy,worldpos_vertex:Ky,background_vert:Jy,background_frag:jy,backgroundCube_vert:Qy,backgroundCube_frag:t_,cube_vert:e_,cube_frag:i_,depth_vert:n_,depth_frag:s_,distance_vert:r_,distance_frag:o_,equirect_vert:a_,equirect_frag:l_,linedashed_vert:c_,linedashed_frag:h_,meshbasic_vert:u_,meshbasic_frag:d_,meshlambert_vert:f_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:x_,meshnormal_frag:v_,meshphong_vert:y_,meshphong_frag:__,meshphysical_vert:M_,meshphysical_frag:S_,meshtoon_vert:b_,meshtoon_frag:w_,points_vert:T_,points_frag:E_,shadow_vert:A_,shadow_frag:R_,sprite_vert:C_,sprite_frag:P_},Ws=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Eo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new oi(5,5,5),r=new Se({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:nn});r.uniforms.tEquirect.value=e;let o=new te(n,r),a=e.minFilter;return e.minFilter===sn&&(e.minFilter=ti),new ns(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ns(1,10,null),this._boxMesh=new te(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===On||t.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(s,t,e){return new Ws(s,{minFilter:sn,generateMipmaps:t,type:Ne,colorSpace:go,depthBuffer:e})}function Or(s,t,e){return new Se({name:s,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:ci,blending:nn,depthTest:!1,depthWrite:!1})}function Zp(s){return Or(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kp(s){return Or(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var I_=256,Jp=256,L_=512,Qu=class{constructor(t){this._cubeMapGenerator=new Ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(bc(6/r),16),I_),a=Math.min(2*o,Jp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ac(o,!1,!1),i.texture.minFilter=ti);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=D_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===On||t.mapping===rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(bc(n),Jp),L_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function D_(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Sn={basic:{uniforms:xi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:xi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:xi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:xi([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:xi([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new St(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:xi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:xi([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:xi([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:xi([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:xi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:xi([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:xi([Tt.common,Tt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:xi([Tt.lights,Tt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Sn.physical={uniforms:xi([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var wc={r:0,b:0,g:0},N_=new Vt,xm=new Kt;xm.set(-1,0,0,0,1,0,0,0,1);function F_(s,t,e,i,n,r){let o=new St(0),a=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function v(A){let _=A.isScene===!0?A.background:null;if(_&&_.isTexture){let x=_.mapping;(x===On||x===rs||x===Yo||x===$o)&&A.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(A):_=t.get(_)}return _}function m(A){let _=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==S){let E=_.image;if(!(E&&(_.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new Qu(s)),x.renderTarget=p.fromTexture(_,S,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let _=!1,x=v(A);x===null?b(o,a):x&&x.isColor&&(b(x,1),_=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(A,_){let x=v(_);x&&x.isCubeTexture?(c===void 0&&(c=new te(new oi(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:Vs(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xm),c.material.toneMapped=me.getTransfer(x.colorSpace)!==Ee,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new te(new yn(2,2),new Se({name:"BackgroundMaterial",uniforms:Vs(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,_){A.getRGB(wc,Yu(s)),e.buffers.color.setClear(wc.r,wc.g,wc.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,_=1){o.set(A),a=_,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,b(o,a)},render:g,addToRenderList:y,dispose:M}}function U_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(I,D,L,F,O){let z=!1,k=u(I,F,L,D);r!==k&&(r=k,c(r.object)),z=f(I,F,L,O),z&&p(I,F,L,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(I,D,L,F),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,D,L,F){let O=F.wireframe===!0,z=i[D.id];z===void 0&&(z={},i[D.id]=z);let k=I.isInstancedMesh===!0?I.id:0,q=z[k];q===void 0&&(q={},z[k]=q);let W=q[L.id];W===void 0&&(W={},q[L.id]=W);let $=W[O];return $===void 0&&($=d(l()),W[O]=$),$}function d(I){let D=[],L=[],F=[];for(let O=0;O<e;O++)D[O]=0,L[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:F,object:I,attributes:{},index:null}}function f(I,D,L,F){let O=r.attributes,z=D.attributes,k=0,q=L.getAttributes();for(let W in q)if(q[W].location>=0){let et=O[W],lt=z[W];if(lt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function p(I,D,L,F){let O={},z=D.attributes,k=0,q=L.getAttributes();for(let W in q)if(q[W].location>=0){let et=z[W];et===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));let lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),O[W]=lt,k++}r.attributes=O,r.attributesNum=k,r.index=F}function v(){let I=r.newAttributes;for(let D=0,L=I.length;D<L;D++)I[D]=0}function m(I){g(I,0)}function g(I,D){let L=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;L[I]=1,F[I]===0&&(s.enableVertexAttribArray(I),F[I]=1),O[I]!==D&&(s.vertexAttribDivisor(I,D),O[I]=D)}function y(){let I=r.newAttributes,D=r.enabledAttributes;for(let L=0,F=D.length;L<F;L++)D[L]!==I[L]&&(s.disableVertexAttribArray(L),D[L]=0)}function b(I,D,L,F,O,z,k){k===!0?s.vertexAttribIPointer(I,D,L,O,z):s.vertexAttribPointer(I,D,L,F,O,z)}function M(I,D,L,F){v();let O=F.attributes,z=L.getAttributes(),k=D.defaultAttributeValues;for(let q in z){let W=z[q];if(W.location>=0){let $=O[q];if($===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let et=$.normalized,lt=$.itemSize,Wt=t.get($);if(Wt===void 0)continue;let Y=Wt.buffer,_t=Wt.type,rt=Wt.bytesPerElement,ft=_t===s.INT||_t===s.UNSIGNED_INT||$.gpuType===zl;if($.isInterleavedBufferAttribute){let ht=$.data,Ut=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Ae=$.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let kt=0;kt<W.locationSize;kt++)g(W.location+kt,ht.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let kt=0;kt<W.locationSize;kt++)m(W.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let kt=0;kt<W.locationSize;kt++)b(W.location+kt,lt/W.locationSize,_t,et,Ut*rt,(Ae+lt/W.locationSize*kt)*rt,ft)}else{if($.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)g(W.location+ht,$.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ht=0;ht<W.locationSize;ht++)m(W.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ht=0;ht<W.locationSize;ht++)b(W.location+ht,lt/W.locationSize,_t,et,lt*rt,lt/W.locationSize*ht*rt,ft)}}else if(k!==void 0){let et=k[q];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(W.location,et);break;case 3:s.vertexAttrib3fv(W.location,et);break;case 4:s.vertexAttrib4fv(W.location,et);break;default:s.vertexAttrib1fv(W.location,et)}}}}y()}function A(){E();for(let I in i){let D=i[I];for(let L in D){let F=D[L];for(let O in F){let z=F[O];for(let k in z)h(z[k].object),delete z[k];delete F[O]}}delete i[I]}}function _(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let L in D){let F=D[L];for(let O in F){let z=F[O];for(let k in z)h(z[k].object),delete z[k];delete F[O]}}delete i[I.id]}function x(I){for(let D in i){let L=i[D];for(let F in L){let O=L[F];if(O[I.id]===void 0)continue;let z=O[I.id];for(let k in z)h(z[k].object),delete z[k];delete O[I.id]}}}function S(I){for(let D in i){let L=i[D],F=I.isInstancedMesh===!0?I.id:0,O=L[F];if(O!==void 0){for(let z in O){let k=O[z];for(let q in k)h(k[q].object),delete k[q];delete O[z]}delete L[F],Object.keys(L).length===0&&delete i[D]}}}function E(){w(),o=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function O_(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function B_(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==wi&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Ne&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mi&&x!==gi&&!S&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),_=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:A,samples:_}}function k_(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Ci,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,b=y*4,M=g.clippingState||null;l.value=M,M=h(p,d,b,f);for(let A=0;A!==b;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=f;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var jp=256,z_=3,H_=20,vm=256,ym=16,V_=3,G_=new C,W_=new St,Ur=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=G_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(W_));let m=new ns(i,n,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jp,bc(t))}_fromTexture(t,e){t.mapping===On||t.mapping===rs?this._setSize(t.image.length===0?jp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ac(t,!1,!1),i=Math.log2(t)-z_;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=X_(),this._integrationMaterial=q_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ym);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-V_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vm*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y_());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function X_(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function q_(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Y_(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $_(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Yo||f===$o)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Ws(p.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Yo||f===$o,v=f===On||f===rs;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ur(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Ur(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Yo?d.mapping=On:f===$o&&(d.mapping=rs),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Z_(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Xi("WebGLRenderer: "+i+" extension not supported."),n}}}function K_(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,b=m.count>=65535?Cs:Rs,M=new b(Math.ceil(y/3)*6,1),A=M.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,E=0;S<y;S+=3){let w=x[S+0],I=x[S+1],D=x[S+2];A[E++]=w,A[E++]=I,A[E++]=I,A[E++]=D,A[E++]=D,A[E++]=w}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let E=x+0,w=x+1,I=x+2;A[S++]=E,A[S++]=w,A[S++]=w,A[S++]=I,A[S++]=I,A[S++]=E}}M.version=g;let _=r.get(p);_&&t.remove(_),r.set(p,M)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function J_(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Q_(s,t,e){let i=new WeakMap,n=new Qt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let E=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*A*4*u),x=new yo(_,M,A,u);x.type=gi,x.needsUpdate=!0;let S=b*4;for(let w=0;w<u;w++){let I=m[w],D=g[w],L=y[w],F=M*A*4*w;for(let O=0;O<I.count;O++){let z=O*S;f===!0&&(n.fromBufferAttribute(I,O),_[F+z+0]=n.x,_[F+z+1]=n.y,_[F+z+2]=n.z,_[F+z+3]=0),p===!0&&(n.fromBufferAttribute(D,O),_[F+z+4]=n.x,_[F+z+5]=n.y,_[F+z+6]=n.z,_[F+z+7]=0),v===!0&&(n.fromBufferAttribute(L,O),_[F+z+8]=n.x,_[F+z+9]=n.y,_[F+z+10]=n.z,_[F+z+11]=L.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new tt(M,A)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function t1(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var e1={[wu]:"LINEAR_TONE_MAPPING",[Tu]:"REINHARD_TONE_MAPPING",[Eu]:"CINEON_TONE_MAPPING",[Au]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Pu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function i1(s,t,e,i,n,r){let o=new ke(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ue;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let u=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new te(h,u),f=new Us(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,b=[],M=!1,A=performance.now();this.setSize=function(_,x){o.setSize(_,x),a!==null&&a.setSize(_,x),l!==null&&l.setSize(_,x);for(let S=0;S<b.length;S++){let E=b[S];E.setSize&&E.setSize(_,x)}},this.setEffects=function(_){b=_,M=b.length>0&&b[0].isRenderPass===!0;let x=o.width,S=o.height;b.length>0&&a===null&&(a=new ke(x,S,{type:Ne,depthBuffer:!1,stencilBuffer:!1}),l=new ke(x,S,{type:Ne,depthBuffer:!1,stencilBuffer:!1}));let E=n===!0&&b.some(w=>w.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Fn(x,S),r===!0&&(c.format=_n,c.type=zs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let w=0;w<b.length;w++){let I=b[w];I.setSize&&I.setSize(x,S),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(_,x){if(m||_.toneMapping===Yi&&b.length===0)return!1;if(y=x,x!==null){let S=x.width,E=x.height;(o.width!==S||o.height!==E)&&this.setSize(S,E)}return M===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=Yi,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=g,m=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let E=o,w=a;for(let I=0;I<b.length;I++){let D=b[I];D.enabled!==!1&&(D.render(_,w,E,S),D.needsSwap!==!1&&(E=w,w=w===a?l:a))}if(p!==_.outputColorSpace||v!==_.toneMapping){p=_.outputColorSpace,v=_.toneMapping,u.defines={},me.getTransfer(p)===Ee&&(u.defines.SRGB_TRANSFER="");let I=e1[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,_.setRenderTarget(y),_.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var _m=new Si,Mm=new Fn(1,1),Sm=new Ao(1),bm=new yo,wm=new ml,Tm=new Eo,Qp=[],tm=[],em=new Float32Array(16),im=new Float32Array(9),nm=new Float32Array(4);function Br(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Qp[n];if(r===void 0&&(r=new Float32Array(n),Qp[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ei(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ii(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Cc(s,t){let e=tm[t];e===void 0&&(e=new Int32Array(t),tm[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function n1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function s1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;s.uniform2fv(this.addr,t),ii(e,t)}}function r1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ei(e,t))return;s.uniform3fv(this.addr,t),ii(e,t)}}function o1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;s.uniform4fv(this.addr,t),ii(e,t)}}function a1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;nm.set(i),s.uniformMatrix2fv(this.addr,!1,nm),ii(e,i)}}function l1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;im.set(i),s.uniformMatrix3fv(this.addr,!1,im),ii(e,i)}}function c1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;em.set(i),s.uniformMatrix4fv(this.addr,!1,em),ii(e,i)}}function h1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function u1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;s.uniform2iv(this.addr,t),ii(e,t)}}function d1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;s.uniform3iv(this.addr,t),ii(e,t)}}function f1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;s.uniform4iv(this.addr,t),ii(e,t)}}function p1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function m1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;s.uniform2uiv(this.addr,t),ii(e,t)}}function g1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;s.uniform3uiv(this.addr,t),ii(e,t)}}function x1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;s.uniform4uiv(this.addr,t),ii(e,t)}}function Pc(s){return s.version===0&&(s.compareFunction=Hu,s.needsUpdate=!0),s}function v1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Pc(Mm):r=_m,e.setTexture2D(t||r,n)}function y1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||wm,n)}function _1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Pc(Sm):r=Tm,e.setTextureCube(t||r,n)}function M1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||bm,n)}function S1(s){switch(s){case 5126:return n1;case 35664:return s1;case 35665:return r1;case 35666:return o1;case 35674:return a1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return d1;case 35669:case 35673:return f1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return M1}}function b1(s,t){s.uniform1fv(this.addr,t)}function w1(s,t){let e=Br(t,this.size,2);s.uniform2fv(this.addr,e)}function T1(s,t){let e=Br(t,this.size,3);s.uniform3fv(this.addr,e)}function E1(s,t){let e=Br(t,this.size,4);s.uniform4fv(this.addr,e)}function A1(s,t){let e=Br(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function R1(s,t){let e=Br(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function C1(s,t){let e=Br(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function P1(s,t){s.uniform1iv(this.addr,t)}function I1(s,t){s.uniform2iv(this.addr,t)}function L1(s,t){s.uniform3iv(this.addr,t)}function D1(s,t){s.uniform4iv(this.addr,t)}function N1(s,t){s.uniform1uiv(this.addr,t)}function F1(s,t){s.uniform2uiv(this.addr,t)}function U1(s,t){s.uniform3uiv(this.addr,t)}function O1(s,t){s.uniform4uiv(this.addr,t)}function B1(s,t,e){let i=this.cache,n=t.length,r=Cc(e,n);ei(i,r)||(s.uniform1iv(this.addr,r),ii(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Pc(Mm):o=_m;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function k1(s,t,e){let i=this.cache,n=t.length,r=Cc(e,n);ei(i,r)||(s.uniform1iv(this.addr,r),ii(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||wm,r[o])}function z1(s,t,e){let i=this.cache,n=t.length,r=Cc(e,n);ei(i,r)||(s.uniform1iv(this.addr,r),ii(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Pc(Sm):o=Tm;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function H1(s,t,e){let i=this.cache,n=t.length,r=Cc(e,n);ei(i,r)||(s.uniform1iv(this.addr,r),ii(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||bm,r[o])}function V1(s){switch(s){case 5126:return b1;case 35664:return w1;case 35665:return T1;case 35666:return E1;case 35674:return A1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return P1;case 35667:case 35671:return I1;case 35668:case 35672:return L1;case 35669:case 35673:return D1;case 5125:return N1;case 36294:return F1;case 36295:return U1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return H1}}var td=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=S1(e.type)}},ed=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V1(e.type)}},id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function sm(s,t){s.seq.push(t),s.map[t.id]=t}function G1(s,t,e){let i=s.name,n=i.length;for(Ju.lastIndex=0;;){let r=Ju.exec(i),o=Ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){sm(e,c===void 0?new td(a,s,t):new ed(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new id(a),sm(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);G1(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function rm(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var W1=37297,X1=0;function q1(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var om=new Kt;function Y1(s){me._getMatrix(om,me.workingColorSpace,s);let t=`mat3( ${om.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case xo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function am(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+q1(s.getShaderSource(t),a)}else return r}function $1(s,t){let e=Y1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z1={[wu]:"Linear",[Tu]:"Reinhard",[Eu]:"Cineon",[Au]:"ACESFilmic",[Cu]:"AgX",[Pu]:"Neutral",[Ru]:"Custom"};function K1(s,t){let e=Z1[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new C;function J1(){me.getLuminanceCoefficients(Tc);let s=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function Q1(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function tM(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ia(s){return s!==""}function lm(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eM=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(s){return s.replace(eM,iM)}function iM(s,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nd(e)}var nM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(s){return s.replace(nM,sM)}function sM(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function um(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var rM={[Os]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function oM(s){return rM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var aM={[rs]:"ENVMAP_MODE_REFRACTION"};function lM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":aM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cM={[bu]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function hM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":cM[s.combine]||"ENVMAP_BLENDING_NONE"}function uM(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=oM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lM(e),u=hM(e),d=j1(e),f=Q1(r),p=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(v=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?se.tonemapping_pars_fragment:"",e.toneMapping!==Yi?K1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,$1("linearToOutputTexel",e.outputColorSpace),J1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),o=nd(o),o=lm(o,e),o=cm(o,e),a=nd(a),a=lm(a,e),a=cm(a,e),o=hm(o),a=hm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,b=g+m+a,M=rm(n,n.VERTEX_SHADER,y),A=rm(n,n.FRAGMENT_SHADER,b);n.attachShader(p,M),n.attachShader(p,A),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function _(w){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",D=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(A)||"",F=I.trim(),O=D.trim(),z=L.trim(),k=!0,q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,A);else{let W=am(n,M,"vertex"),$=am(n,A,"fragment");Xt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+W+`
`+$)}else F!==""?Ht("WebGLProgram: Program Info Log:",F):(O===""||z==="")&&(q=!1);q&&(w.diagnostics={runnable:k,programLog:F,vertexShader:{log:O,prefix:v},fragmentShader:{log:z,prefix:m}})}n.deleteShader(M),n.deleteShader(A),x=new Fr(n,p),S=tM(n,p)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(p,W1)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var dM=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rd(t),e.set(t,i)),i}},rd=class{constructor(t){this.id=dM++,this.code=t,this.usedTimes=0}};function fM(s){return s===os||s===Qo||s===ta}function pM(s,t,e,i,n,r){let o=new _o,a=new sd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,E,w,I,D){let L=w.fog,F=I.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||O,z),q=d[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Ht("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,et=$!==void 0?$.length:0,lt=0;F.morphAttributes.position!==void 0&&(lt=1),F.morphAttributes.normal!==void 0&&(lt=2),F.morphAttributes.color!==void 0&&(lt=3);let Wt,Y,_t,rt;if(q){let wt=Sn[q];Wt=wt.vertexShader,Y=wt.fragmentShader}else{Wt=x.vertexShader,Y=x.fragmentShader;let wt=a.getVertexShaderStage(x),ne=a.getFragmentShaderStage(x);a.update(x,wt,ne),_t=wt.id,rt=ne.id}let ft=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,kt=!!x.map,jt=!!x.matcap,he=!!k,Q=he&&k.isPMREMTexture===!0,pt=!!x.aoMap,ct=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,Jt=!!x.displacementMap,Ot=!!x.emissiveMap,ae=!!x.metalnessMap,fe=!!x.roughnessMap,we=x.anisotropy>0,B=x.clearcoat>0,$e=x.diffuseRoughness>0,le=x.dispersion>0,Ie=x.retroreflectivity>0,ut=x.iridescence>0,We=x.sheen>0,Gt=x.transmission>0,Zt=we&&!!x.anisotropyMap,P=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,it=$e&&!!x.diffuseRoughnessMap,j=ut&&!!x.iridescenceMap,dt=ut&&!!x.iridescenceThicknessMap,gt=We&&!!x.sheenColorMap,K=We&&!!x.sheenRoughnessMap,J=!!x.specularMap,mt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,N=Gt&&!!x.transmissionMap,Z=Gt&&!!x.thicknessMap,nt=!!x.gradientMap,ot=!!x.alphaMap,Mt=x.alphaTest>0,bt=!!x.alphaHash,Yt=!!x.extensions,st=Yi;x.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(st=s.toneMapping);let ee=Q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Nt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:Y,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,outputColorSpace:ft===null?s.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:jt,envMap:he,envMapMode:he&&k.mapping,envMapPMREM:Q,envMapMaxLod:Q?ee.length-1:null,envMapSize:Q?ee[0].width:null,aoMap:pt,lightMap:ct,bumpMap:At,normalMap:yt,displacementMap:Jt,emissiveMap:Ot,normalMapObjectSpace:yt&&x.normalMapType===Pp,normalMapTangentSpace:yt&&x.normalMapType===Sc,packedNormalMap:yt&&x.normalMapType===Sc&&fM(x.normalMap.format),metalnessMap:ae,roughnessMap:fe,anisotropy:we,anisotropyMap:Zt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:$e,diffuseRoughnessMap:it,dispersion:le,retroreflection:Ie,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:dt,sheen:We,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:J,specularColorMap:mt,specularIntensityMap:Ct,transmission:Gt,transmissionMap:N,thicknessMap:Z,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Lr&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:Mt,alphaHash:bt,combine:x.combine,mapUv:kt&&f(x.map.channel),aoMapUv:pt&&f(x.aoMap.channel),lightMapUv:ct&&f(x.lightMap.channel),bumpMapUv:At&&f(x.bumpMap.channel),normalMapUv:yt&&f(x.normalMap.channel),displacementMapUv:Jt&&f(x.displacementMap.channel),emissiveMapUv:Ot&&f(x.emissiveMap.channel),metalnessMapUv:ae&&f(x.metalnessMap.channel),roughnessMapUv:fe&&f(x.roughnessMap.channel),anisotropyMapUv:Zt&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:mt&&f(x.specularColorMap.channel),specularIntensityMapUv:Ct&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(yt||we),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(kt||ot),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===be,flipSided:x.side===ci,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)S.push(E),S.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=d[x.type],E;if(S){let w=Sn[S];E=Gs.clone(w.uniforms)}else E=x.uniforms;return E}function b(x,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new uM(s,S,x,n),c.push(E),h.set(S,E)),E}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:_}}function mM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function gM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function dm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fm(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,m,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let b=a(d,f,p,v,m,g);p.transmission>0?i.push(b):p.transparent===!0?n.push(b):e.push(b)}function c(d,f,p,v,m,g){let y=a(d,f,p,v,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||gM),i.length>1&&i.sort(f||dm),n.length>1&&n.sort(f||dm)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function xM(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new fm,s.set(i,[o])):n>=r.length?(o=new fm,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function vM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new St};break;case"SpotLight":e={position:new C,direction:new C,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function yM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var _M=0;function MM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function SM(s){let t=new vM,e=yM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new C,r=new Vt,o=new Vt;function a(c){let h=0,u=0,d=0,f=0,p=0,v=0,m=0,g=0,y=0,b=0,M=0,A=0,_=0,x=0,S=0,E=0;c.sort(MM);for(let I=0,D=c.length;I<D;I++){let L=c[I],F=L.color,O=L.intensity,z=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===os?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,$=e.get(L);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=k;let et=W.getViewportCount();for(let lt=0;lt<et;lt++)i.sunShadowMatrix[v+lt]=W.getMatrix(lt),i.sunShadowCascade[v+lt]=W._cascadeData[lt];v+=et,p++}i.sun[f]=q,f++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,$=e.get(L);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=q,m++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(F).multiplyScalar(O),q.distance=z,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[y]=q;let W=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[y]=W.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=k,x++}y++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(F).multiplyScalar(O),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=q,b++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let W=L.shadow,$=e.get(L);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=q,g++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(O),q.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[M]=q,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let w=i.hash;(w.sunLength!==f||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==y||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==A||w.numPointShadows!==_||w.numSpotShadows!==x||w.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,w.sunLength=f,w.directionalLength=m,w.pointLength=g,w.spotLength=y,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=A,w.numPointShadows=_,w.numSpotShadows=x,w.numSpotMaps=S,i.version=_M++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),d++}else if(M.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function pm(s){let t=new SM(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function bM(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new pm(s),t.set(n,[a])):r>=o.length?(a=new pm(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,EM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],AM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],mm=new Vt,ea=new C,ju=new C;function RM(s,t,e){let i=new vn,n=new tt,r=new tt,o=new Qt,a=new wl,l=new Tl,c={},h=e.maxTextureSize,u={[ss]:ci,[ci]:ss,[be]:be},d=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:wM,fragmentShader:TM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let g=this.type;this.render=function(_,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===ap&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let E=s.getRenderTarget(),w=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(nn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=_.length;F<O;F++){let z=_[F],k=z.shadow;if(k===void 0){Ht("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let q=k.getFrameExtents();n.multiply(q),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/q.x),n.x=r.x*q.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/q.y),n.y=r.y*q.y,k.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ir){if(z.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ke(n.x,n.y,{format:os,type:Ne,minFilter:ti,magFilter:ti,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Fn(n.x,n.y,gi),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=pn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He}else z.isPointLight?(k.map=new Ws(n.x),k.map.depthTexture=new Ao(n.x,rn)):(k.map=new ke(n.x,n.y),k.map.depthTexture=new Fn(n.x,n.y,rn)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=pn,this.type===Os?(k.map.depthTexture.compareFunction=W?zu:ku,k.map.depthTexture.minFilter=ti,k.map.depthTexture.magFilter=ti):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,S);let et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let lt=0;lt<$;lt++){let Wt=k.getCamera(lt);if(z.isPointLight){let Y=k.camera,_t=k.matrix,rt=z.distance||Y.far;rt!==Y.far&&(Y.far=rt,Y.updateProjectionMatrix()),ea.setFromMatrixPosition(z.matrixWorld),Y.position.copy(ea),ju.copy(Y.position),ju.add(EM[lt]),Y.up.copy(AM[lt]),Y.lookAt(ju),Y.updateMatrixWorld(),_t.makeTranslation(-ea.x,-ea.y,-ea.z),mm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(mm,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(k.map),s.clear());let Y=k.getViewport(lt);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(o)}i=k.getFrustum(lt),M(x,S,Wt,z,et,this.type)}k.isPointLightShadow!==!0&&this.type===Ir&&y(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(E,w,I)};function y(_,x){let S=t.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new ke(n.x,n.y,{format:os,type:Ne}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(x,null,S,d,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(x,null,S,f,v,null)}function b(_,x,S,E){let w=null,I=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)w=I;else if(w=S.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=w.uuid,L=x.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let O=F[L];O===void 0&&(O=w.clone(),F[L]=O,x.addEventListener("dispose",A)),w=O}if(w.visible=x.visible,w.wireframe=x.wireframe,E===Ir?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=s.properties.get(w);D.light=S}return w}function M(_,x,S,E,w,I){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===Ir)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let F=t.update(_),O=_.material;if(Array.isArray(O)){let z=F.groups;for(let k=0,q=z.length;k<q;k++){let W=z[k],$=O[W.materialIndex];if($&&$.visible){let et=b(_,$,E,I);_.onBeforeShadow(s,_,x,S,F,et,W),s.renderBufferDirect(S,null,F,et,_,W),_.onAfterShadow(s,_,x,S,F,et,W)}}}else if(O.visible){let z=b(_,O,E,I);_.onBeforeShadow(s,_,x,S,F,z,null),s.renderBufferDirect(S,null,F,z,_,null),_.onAfterShadow(s,_,x,S,F,z,null)}}let L=_.children;for(let F=0,O=L.length;F<O;F++)M(L[F],x,S,E,w,I)}function A(_){_.target.removeEventListener("dispose",A);for(let S in c){let E=c[S],w=_.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function CM(s,t){function e(){let N=!1,Z=new Qt,nt=null,ot=new Qt(0,0,0,0);return{setMask:function(Mt){nt!==Mt&&!N&&(s.colorMask(Mt,Mt,Mt,Mt),nt=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,bt,Yt,st,ee){ee===!0&&(Mt*=st,bt*=st,Yt*=st),Z.set(Mt,bt,Yt,st),ot.equals(Z)===!1&&(s.clearColor(Mt,bt,Yt,st),ot.copy(Z))},reset:function(){N=!1,nt=null,ot.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,nt=null,ot=null,Mt=null;return{setReversed:function(bt){if(Z!==bt){let Yt=t.get("EXT_clip_control");bt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Z=bt;let st=Mt;Mt=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(bt){bt?ht(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(bt){nt!==bt&&!N&&(s.depthMask(bt),nt=bt)},setFunc:function(bt){if(Z&&(bt=Hp[bt]),ot!==bt){switch(bt){case nl:s.depthFunc(s.NEVER);break;case sl:s.depthFunc(s.ALWAYS);break;case rl:s.depthFunc(s.LESS);break;case vr:s.depthFunc(s.LEQUAL);break;case ol:s.depthFunc(s.EQUAL);break;case al:s.depthFunc(s.GEQUAL);break;case ll:s.depthFunc(s.GREATER);break;case cl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=bt}},setLocked:function(bt){N=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,Z&&(bt=1-bt),s.clearDepth(bt))},reset:function(){N=!1,nt=null,ot=null,Mt=null,Z=!1}}}function n(){let N=!1,Z=null,nt=null,ot=null,Mt=null,bt=null,Yt=null,st=null,ee=null;return{setTest:function(Nt){N||(Nt?ht(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Nt){Z!==Nt&&!N&&(s.stencilMask(Nt),Z=Nt)},setFunc:function(Nt,wt,ne){(nt!==Nt||ot!==wt||Mt!==ne)&&(s.stencilFunc(Nt,wt,ne),nt=Nt,ot=wt,Mt=ne)},setOp:function(Nt,wt,ne){(bt!==Nt||Yt!==wt||st!==ne)&&(s.stencilOp(Nt,wt,ne),bt=Nt,Yt=wt,st=ne)},setLocked:function(Nt){N=Nt},setClear:function(Nt){ee!==Nt&&(s.clearStencil(Nt),ee=Nt)},reset:function(){N=!1,Z=null,nt=null,ot=null,Mt=null,bt=null,Yt=null,st=null,ee=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,b=null,M=null,A=null,_=null,x=null,S=new St(0,0,0),E=0,w=!1,I=null,D=null,L=null,F=null,O=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=q>=2);let $=null,et={},lt=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),Y=new Qt().fromArray(lt),_t=new Qt().fromArray(Wt);function rt(N,Z,nt,ot){let Mt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(N,bt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<nt;Yt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(Z+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return bt}let ft={};ft[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(vr),yt(!1),Jt(vu),ht(s.CULL_FACE),ct(nn);function ht(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Ut(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ae(N,Z){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Z&&d[s.READ_FRAMEBUFFER]===Z?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Z),d[s.DRAW_FRAMEBUFFER]=Z,d[s.READ_FRAMEBUFFER]=Z,!0):d[N]===Z?!1:(s.bindFramebuffer(N,Z),d[N]=Z,!0)}function kt(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function jt(N,Z){let nt=p,ot=!1;if(N){nt=f.get(Z),nt===void 0&&(nt=[],f.set(Z,nt));let Mt=N.textures;if(nt.length!==Mt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Yt=Mt.length;bt<Yt;bt++)nt[bt]=s.COLOR_ATTACHMENT0+bt;nt.length=Mt.length,ot=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,ot=!0);ot&&s.drawBuffers(nt)}function he(N){return v!==N?(s.useProgram(N),v=N,!0):!1}let Q={[ks]:s.FUNC_ADD,[cp]:s.FUNC_SUBTRACT,[hp]:s.FUNC_REVERSE_SUBTRACT};Q[up]=s.MIN,Q[dp]=s.MAX;let pt={[fp]:s.ZERO,[pp]:s.ONE,[mp]:s.SRC_COLOR,[Mu]:s.SRC_ALPHA,[Mp]:s.SRC_ALPHA_SATURATE,[yp]:s.DST_COLOR,[xp]:s.DST_ALPHA,[gp]:s.ONE_MINUS_SRC_COLOR,[Su]:s.ONE_MINUS_SRC_ALPHA,[_p]:s.ONE_MINUS_DST_COLOR,[vp]:s.ONE_MINUS_DST_ALPHA,[Sp]:s.CONSTANT_COLOR,[bp]:s.ONE_MINUS_CONSTANT_COLOR,[wp]:s.CONSTANT_ALPHA,[Tp]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(N,Z,nt,ot,Mt,bt,Yt,st,ee,Nt){if(N===nn){m===!0&&(Ut(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),N!==lp){if(N!==g||Nt!==w){if((y!==ks||A!==ks)&&(s.blendEquation(s.FUNC_ADD),y=ks,A=ks),Nt)switch(N){case Lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFunc(s.ONE,s.ONE);break;case yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _u:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xt("WebGLState: Invalid blending: ",N);break}else switch(N){case Lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case yu:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",N);break}b=null,M=null,_=null,x=null,S.set(0,0,0),E=0,g=N,w=Nt}return}Mt=Mt||Z,bt=bt||nt,Yt=Yt||ot,(Z!==y||Mt!==A)&&(s.blendEquationSeparate(Q[Z],Q[Mt]),y=Z,A=Mt),(nt!==b||ot!==M||bt!==_||Yt!==x)&&(s.blendFuncSeparate(pt[nt],pt[ot],pt[bt],pt[Yt]),b=nt,M=ot,_=bt,x=Yt),(st.equals(S)===!1||ee!==E)&&(s.blendColor(st.r,st.g,st.b,ee),S.copy(st),E=ee),g=N,w=!1}function At(N,Z){N.side===be?Ut(s.CULL_FACE):ht(s.CULL_FACE);let nt=N.side===ci;Z&&(nt=!nt),yt(nt),N.blending===Lr&&N.transparent===!1?ct(nn):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ot=N.stencilWrite;a.setTest(ot),ot&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function Jt(N){N!==rp?(ht(s.CULL_FACE),N!==D&&(N===vu?s.cullFace(s.BACK):N===op?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),D=N}function Ot(N){N!==L&&(k&&s.lineWidth(N),L=N)}function ae(N,Z,nt){N?(ht(s.POLYGON_OFFSET_FILL),(F!==Z||O!==nt)&&(F=Z,O=nt,o.getReversed()&&(Z=-Z,nt=-nt),s.polygonOffset(Z,nt))):Ut(s.POLYGON_OFFSET_FILL)}function fe(N){N?ht(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function we(N){N===void 0&&(N=s.TEXTURE0+z-1),$!==N&&(s.activeTexture(N),$=N)}function B(N,Z,nt){nt===void 0&&($===null?nt=s.TEXTURE0+z-1:nt=$);let ot=et[nt];ot===void 0&&(ot={type:void 0,texture:void 0},et[nt]=ot),(ot.type!==N||ot.texture!==Z)&&($!==nt&&(s.activeTexture(nt),$=nt),s.bindTexture(N,Z||ft[N]),ot.type=N,ot.texture=Z)}function $e(){let N=et[$];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Ie(){try{s.compressedTexImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function ut(){try{s.texSubImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function We(){try{s.texSubImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Gt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Zt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function P(){try{s.texStorage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function T(){try{s.texStorage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function H(){try{s.texImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function it(){try{s.texImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function j(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function dt(N,Z){u[N]!==Z&&(s.pixelStorei(N,Z),u[N]=Z)}function gt(N){Y.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function K(N){_t.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),_t.copy(N))}function J(N,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let ot=nt.get(N);ot===void 0&&(ot=s.getUniformBlockIndex(Z,N.name),s.uniformBlockBinding(Z,ot,ot),nt.set(N,ot))}function mt(N,Z,nt){let Mt=c.get(Z).get(N);l[Mt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Mt,nt),l[Mt]=nt)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,et={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,b=null,M=null,A=null,_=null,x=null,S=new St(0,0,0),E=0,w=!1,I=null,D=null,L=null,F=null,O=null,Y.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Ut,bindFramebuffer:Ae,getBoundFramebuffer:kt,drawBuffers:jt,useProgram:he,setBlending:ct,setMaterial:At,setFlipSided:yt,setCullFace:Jt,setLineWidth:Ot,setPolygonOffset:ae,setScissorTest:fe,activeTexture:we,bindTexture:B,unbindTexture:$e,compressedTexImage2D:le,compressedTexImage3D:Ie,texImage2D:H,texImage3D:it,pixelStorei:dt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:mt,texStorage2D:P,texStorage3D:T,texSubImage2D:ut,texSubImage3D:We,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Zt,scissor:gt,viewport:K,reset:Ct}}function PM(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):vo("canvas")}function y(P,T,H){let it=1,j=Zt(P);if((j.width>H||j.height>H)&&(it=H/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let dt=Math.floor(it*j.width),gt=Math.floor(it*j.height);d===void 0&&(d=g(dt,gt));let K=T?g(dt,gt):d;return K.width=dt,K.height=gt,K.getContext("2d").drawImage(P,0,0,dt,gt),Ht("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+gt+")."),K}else return"data"in P&&Ht("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function b(P){return P.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(P,T,H,it,j,dt=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let gt;it&&(gt=t.get("EXT_texture_norm16"),gt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===s.RED&&(H===s.FLOAT&&(K=s.R32F),H===s.HALF_FLOAT&&(K=s.R16F),H===s.UNSIGNED_BYTE&&(K=s.R8),H===s.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),H===s.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.R8UI),H===s.UNSIGNED_SHORT&&(K=s.R16UI),H===s.UNSIGNED_INT&&(K=s.R32UI),H===s.BYTE&&(K=s.R8I),H===s.SHORT&&(K=s.R16I),H===s.INT&&(K=s.R32I)),T===s.RG&&(H===s.FLOAT&&(K=s.RG32F),H===s.HALF_FLOAT&&(K=s.RG16F),H===s.UNSIGNED_BYTE&&(K=s.RG8),H===s.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),H===s.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RG8UI),H===s.UNSIGNED_SHORT&&(K=s.RG16UI),H===s.UNSIGNED_INT&&(K=s.RG32UI),H===s.BYTE&&(K=s.RG8I),H===s.SHORT&&(K=s.RG16I),H===s.INT&&(K=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGB8UI),H===s.UNSIGNED_SHORT&&(K=s.RGB16UI),H===s.UNSIGNED_INT&&(K=s.RGB32UI),H===s.BYTE&&(K=s.RGB8I),H===s.SHORT&&(K=s.RGB16I),H===s.INT&&(K=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),H===s.UNSIGNED_INT&&(K=s.RGBA32UI),H===s.BYTE&&(K=s.RGBA8I),H===s.SHORT&&(K=s.RGBA16I),H===s.INT&&(K=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),H===s.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),T===s.RGBA){let J=dt?xo:me.getTransfer(j);H===s.FLOAT&&(K=s.RGBA32F),H===s.HALF_FLOAT&&(K=s.RGBA16F),H===s.UNSIGNED_BYTE&&(K=J===Ee?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),H===s.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(P,T){let H;return P?T===null||T===rn||T===zs?H=s.DEPTH24_STENCIL8:T===gi?H=s.DEPTH32F_STENCIL8:T===Dr&&(H=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rn||T===zs?H=s.DEPTH_COMPONENT24:T===gi?H=s.DEPTH_COMPONENT32F:T===Dr&&(H=s.DEPTH_COMPONENT16),H}function S(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==He&&P.minFilter!==ti?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),v.register(P,T,T)}function w(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function I(P){L(P.target)}function D(P){F(P.target)}function L(P){P.removeEventListener("dispose",I),w(P),z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function F(P){P.removeEventListener("dispose",D),w(P),q(P)}function O(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):L(T))}p.clear(),u.clear()}function z(P){let T=i.get(P);if(T.__webglInit===void 0)return;let H=P.source,it=f.get(H);if(it){let j=it[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(P),Object.keys(it).length===0&&f.delete(H)}i.remove(P)}function k(P){let T=i.get(P);s.deleteTexture(T.__webglTexture);let H=P.source,it=f.get(H);delete it[T.__cacheKey],o.memory.textures--}function q(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&L(H),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let dt=0;dt<T.__webglFramebuffer[j].length;dt++)s.deleteFramebuffer(T.__webglFramebuffer[j][dt]);else s.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)s.deleteFramebuffer(T.__webglFramebuffer[j]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=P.textures;for(let j=0,dt=it.length;j<dt;j++){let gt=i.get(it[j]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(it[j])}i.remove(P)}let W=0;function $(){W=0}function et(){return W}function lt(P){W=P}function Wt(){let P=W;return P>=n.maxTextures&&Ht("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,P}function Y(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function _t(P,T){let H=i.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let it=P.image;if(it===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function rt(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ct(H,P,T);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function ft(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ct(H,P,T);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function ht(P,T){let H=i.get(P);if(P.version>0&&H.__version!==P.version){At(H,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}let Ut={[yr]:s.REPEAT,[Pi]:s.CLAMP_TO_EDGE,[hl]:s.MIRRORED_REPEAT},Ae={[He]:s.NEAREST,[kl]:s.NEAREST_MIPMAP_NEAREST,[Lu]:s.NEAREST_MIPMAP_LINEAR,[ti]:s.LINEAR,[Rp]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},kt={[Lp]:s.NEVER,[Hu]:s.ALWAYS,[Dp]:s.LESS,[ku]:s.LEQUAL,[Np]:s.EQUAL,[zu]:s.GEQUAL,[Fp]:s.GREATER,[Up]:s.NOTEQUAL};function jt(P,T){let H=T.magFilter,it=T.minFilter;if(T.type===gi&&T.format!==pn&&T.format!==_n&&t.has("OES_texture_float_linear")===!1&&((H!==He||it!==He&&it!==kl)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=He,it=it!==He&&it!==ti&&T.mipmaps.length>0?kl:He),s.texParameteri(P,s.TEXTURE_WRAP_S,Ut[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ut[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ut[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Ae[H]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Ae[it]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===He||T.minFilter!==Lu&&T.minFilter!==sn||T.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function he(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),E(T));let it=T.source,j=f.get(it);j===void 0&&(j={},f.set(it,j));let dt=Y(T);if(dt!==P.__cacheKey){j[dt]===void 0&&(j[dt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[dt].usedTimes++;let gt=j[P.__cacheKey];gt!==void 0&&(j[P.__cacheKey].usedTimes--,gt.usedTimes===0&&k(T)),P.__cacheKey=dt,P.__webglTexture=j[dt].texture}return H}function Q(P,T,H){return Math.floor(Math.floor(P/H)/T)}function pt(P,T,H,it){let dt=P.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,it,T.data);else{dt.sort((Ct,N)=>Ct.start-N.start);let gt=0;for(let Ct=1;Ct<dt.length;Ct++){let N=dt[gt],Z=dt[Ct],nt=N.start+N.count,ot=Q(Z.start,T.width,4),Mt=Q(N.start,T.width,4);Z.start<=nt+1&&ot===Mt&&Q(Z.start+Z.count-1,T.width,4)===ot?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++gt,dt[gt]=Z)}dt.length=gt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ct=0,N=dt.length;Ct<N;Ct++){let Z=dt[Ct],nt=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),Mt=nt%T.width,bt=Math.floor(nt/T.width),Yt=ot,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(s.TEXTURE_2D,0,Mt,bt,Yt,st,H,it,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt)}}function ct(P,T,H){let it=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=s.TEXTURE_3D);let j=he(P,T),dt=T.source;e.bindTexture(it,P.__webglTexture,s.TEXTURE0+H);let gt=i.get(dt);if(dt.version!==gt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=me.getPrimaries(me.workingColorSpace),ee=T.colorSpace===Bn?null:me.getPrimaries(T.colorSpace),Nt=T.colorSpace===Bn||st===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=y(T.image,!1,n.maxTextureSize);J=Gt(T,J);let mt=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),N=_(T.internalFormat,mt,Ct,T.normalized,T.colorSpace,T.isVideoTexture);jt(it,T);let Z,nt=T.mipmaps,ot=T.isVideoTexture!==!0,Mt=gt.__version===void 0||j===!0,bt=dt.dataReady,Yt=S(T,J);if(T.isDepthTexture)N=x(T.format===_n,T.type),Mt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,N,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,N,J.width,J.height,0,mt,Ct,null));else if(T.isDataTexture)if(nt.length>0){ot&&Mt&&e.texStorage2D(s.TEXTURE_2D,Yt,N,nt[0].width,nt[0].height);for(let st=0,ee=nt.length;st<ee;st++)Z=nt[st],ot?bt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Z.width,Z.height,mt,Ct,Z.data):e.texImage2D(s.TEXTURE_2D,st,N,Z.width,Z.height,0,mt,Ct,Z.data);T.generateMipmaps=!1}else ot?(Mt&&e.texStorage2D(s.TEXTURE_2D,Yt,N,J.width,J.height),bt&&pt(T,J,mt,Ct)):e.texImage2D(s.TEXTURE_2D,0,N,J.width,J.height,0,mt,Ct,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ot&&Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,N,nt[0].width,nt[0].height,J.depth);for(let st=0,ee=nt.length;st<ee;st++)if(Z=nt[st],T.format!==wi)if(mt!==null)if(ot){if(bt)if(T.layerUpdates.size>0){let Nt=Ku(Z.width,Z.height,T.format,T.type);for(let wt of T.layerUpdates){let ne=Z.data.subarray(wt*Nt/Z.data.BYTES_PER_ELEMENT,(wt+1)*Nt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,wt,Z.width,Z.height,1,mt,ne)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,J.depth,mt,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,N,Z.width,Z.height,J.depth,0,Z.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,J.depth,mt,Ct,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,N,Z.width,Z.height,J.depth,0,mt,Ct,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ot&&Mt&&e.texStorage2D(s.TEXTURE_2D,Yt,N,nt[0].width,nt[0].height);for(let st=0,ee=nt.length;st<ee;st++)Z=nt[st],T.format!==wi?mt!==null?ot?bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,Z.width,Z.height,mt,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,st,N,Z.width,Z.height,0,Z.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?bt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Z.width,Z.height,mt,Ct,Z.data):e.texImage2D(s.TEXTURE_2D,st,N,Z.width,Z.height,0,mt,Ct,Z.data)}else if(T.isDataArrayTexture)if(ot){if(Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,N,J.width,J.height,J.depth),bt)if(T.layerUpdates.size>0){let st=Ku(J.width,J.height,T.format,T.type);for(let ee of T.layerUpdates){let Nt=J.data.subarray(ee*st/J.data.BYTES_PER_ELEMENT,(ee+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,J.width,J.height,1,mt,Ct,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,mt,Ct,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,J.width,J.height,J.depth,0,mt,Ct,J.data);else if(T.isData3DTexture)ot?(Mt&&e.texStorage3D(s.TEXTURE_3D,Yt,N,J.width,J.height,J.depth),bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,mt,Ct,J.data)):e.texImage3D(s.TEXTURE_3D,0,N,J.width,J.height,J.depth,0,mt,Ct,J.data);else if(T.isFramebufferTexture){if(Mt)if(ot)e.texStorage2D(s.TEXTURE_2D,Yt,N,J.width,J.height);else{let st=J.width,ee=J.height;for(let Nt=0;Nt<Yt;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,N,st,ee,0,mt,Ct,null),st>>=1,ee>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),u.add(T),st.onpaint=ne=>{let Ze=ne.changedElements;for(let $i of u)Ze.includes($i.image)&&($i.needsUpdate=!0)},st.requestPaint();return}let ee;try{ee=st.getElementImageDefaultSize(J)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;st.requestPaint();return}let Nt=Math.ceil(ee.width),wt=Math.ceil(ee.height);if(Nt===0||wt===0)return;(Mt||P.__width!==Nt||P.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Nt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Nt,P.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Nt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ot&&Mt){let st=Zt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Yt,N,st.width,st.height)}for(let st=0,ee=nt.length;st<ee;st++)Z=nt[st],ot?bt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,mt,Ct,Z):e.texImage2D(s.TEXTURE_2D,st,N,mt,Ct,Z);T.generateMipmaps=!1}else if(ot){if(Mt){let st=Zt(J);e.texStorage2D(s.TEXTURE_2D,Yt,N,st.width,st.height)}bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Ct,J)}else e.texImage2D(s.TEXTURE_2D,0,N,mt,Ct,J);b(T)&&T.mipmapsAutoUpdate===!0&&M(it),gt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function At(P,T,H){if(T.image.length!==6)return;let it=he(P,T),j=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let dt=i.get(j);if(j.version!==dt.__version||it===!0){e.activeTexture(s.TEXTURE0+H);let gt=me.getPrimaries(me.workingColorSpace),K=T.colorSpace===Bn?null:me.getPrimaries(T.colorSpace),J=T.colorSpace===Bn||gt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let mt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,N=[];for(let wt=0;wt<6;wt++)!mt&&!Ct?N[wt]=y(T.image[wt],!0,n.maxCubemapSize):N[wt]=Ct?T.image[wt].image:T.image[wt],N[wt]=Gt(T,N[wt]);let Z=N[0],nt=r.convert(T.format,T.colorSpace),ot=r.convert(T.type),Mt=_(T.internalFormat,nt,ot,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,Yt=dt.__version===void 0||it===!0,st=j.dataReady,ee=S(T,Z);jt(s.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(Mt=x(T.format===_n,T.type),Yt)if(bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Mt,Z.width,Z.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,Z.width,Z.height,0,nt,ot,null)}else if(mt){bt&&Yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Mt,Z.width,Z.height);for(let wt=0;wt<6;wt++){Nt=N[wt].mipmaps;for(let ne=0;ne<Nt.length;ne++){let Ze=Nt[ne];T.format!==wi?nt!==null?bt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,0,0,Ze.width,Ze.height,nt,Ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,Mt,Ze.width,Ze.height,0,Ze.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,0,0,Ze.width,Ze.height,nt,ot,Ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,Mt,Ze.width,Ze.height,0,nt,ot,Ze.data)}}}else{if(Nt=T.mipmaps,bt&&Yt){Nt.length>0&&ee++;let wt=Zt(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ct){bt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,N[wt].width,N[wt].height,nt,ot,N[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,N[wt].width,N[wt].height,0,nt,ot,N[wt].data);for(let ne=0;ne<Nt.length;ne++){let $i=Nt[ne].image[wt].image;bt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,0,0,$i.width,$i.height,nt,ot,$i.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,Mt,$i.width,$i.height,0,nt,ot,$i.data)}}else{bt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,nt,ot,N[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,nt,ot,N[wt]);for(let ne=0;ne<Nt.length;ne++){let Ze=Nt[ne];bt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,0,0,nt,ot,Ze.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,Mt,nt,ot,Ze.image[wt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),dt.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function yt(P,T,H,it,j,dt){let gt=r.convert(H.format,H.colorSpace),K=r.convert(H.type),J=_(H.internalFormat,gt,K,H.normalized,H.colorSpace),mt=i.get(T),Ct=i.get(H);if(Ct.__renderTarget=T,!mt.__hasExternalTextures){let N=Math.max(1,T.width>>dt),Z=Math.max(1,T.height>>dt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,J,N,Z,T.depth,0,gt,K,null):e.texImage2D(j,dt,J,N,Z,0,gt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ut(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,j,Ct.__webglTexture,0,Ie(T)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,j,Ct.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(P,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let it=T.depthTexture,j=it&&it.isDepthTexture?it.type:null,dt=x(T.stencilBuffer,j),gt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(T),dt,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(T),dt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,dt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,P)}else{let it=T.textures;for(let j=0;j<it.length;j++){let dt=it[j],gt=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),J=_(dt.internalFormat,gt,K,dt.normalized,dt.colorSpace);ut(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(T),J,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(P,T,H){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(T.depthTexture);j.__renderTarget=T;let dt=it?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||dt.width!==T.width||dt.height!==T.height)&&(dt.width=T.width,dt.height=T.height,T.depthTexture.needsUpdate=!0),it?ht(T.depthTexture,0):_t(T.depthTexture,0);let gt=j.__webglTexture,K=Ie(T),J=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,mt=T.depthTexture.format===_n?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===pn)ut(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,J,gt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,mt,J,gt,0);else if(T.depthTexture.format===_n)ut(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,J,gt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,mt,J,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(P){let T=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=it}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Ot(T.__webglFramebuffer[it],P,it);else P.texture.mipmaps.length>0?Ot(T.__webglFramebuffer[0],P,0):Ot(T.__webglFramebuffer,P,0);else if(H){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=s.createRenderbuffer(),Jt(T.__webglDepthbuffer[it],P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,dt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Jt(T.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(P,T,H){let it=i.get(P);T!==void 0&&yt(it.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&ae(P)}function we(P){let T=P.texture,H=i.get(P),it=i.get(T);P.addEventListener("dispose",D),E(P);let j=P.textures,dt=P.isWebGLCubeRenderTarget===!0,gt=j.length>1;if(gt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=T.version,o.memory.textures++),dt){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let J=0;J<T.mipmaps.length;J++)H.__webglFramebuffer[K][J]=s.createFramebuffer()}else H.__webglFramebuffer[K]=s.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)H.__webglFramebuffer[K]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(gt)for(let K=0,J=j.length;K<J;K++){let mt=i.get(j[K]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ut(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let J=j[K];H.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let mt=r.convert(J.format,J.colorSpace),Ct=r.convert(J.type),N=_(J.internalFormat,mt,Ct,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),Z=Ie(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,N,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,H.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Jt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),jt(s.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)yt(H.__webglFramebuffer[K][J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else yt(H.__webglFramebuffer[K],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,J=j.length;K<J;K++){let mt=j[K],Ct=i.get(mt),N=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Ct.__webglTexture),jt(N,mt),yt(H.__webglFramebuffer,P,mt,s.COLOR_ATTACHMENT0+K,N,0),b(mt)&&M(N)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),jt(K,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)yt(H.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,K,J);else yt(H.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,K,0);b(T)?M(K):T.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ae(P)}function B(P){let T=P.textures;for(let H=0,it=T.length;H<it;H++){let j=T[H];if(b(j)&&j.mipmapsAutoUpdate===!0){let dt=A(P),gt=i.get(j).__webglTexture;e.bindTexture(dt,gt),M(dt),e.unbindTexture()}}}let $e=[];function le(P){if(P.samples>0){if(ut(P)===!1){let T=P.textures,H=P.width,it=P.height,j=s.COLOR_BUFFER_BIT,dt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=i.get(P),K=T.length>1;if(K)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Ct=i.get(T[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,j,s.NEAREST),l===!0&&($e.length=0,$e.push(s.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&$e.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Ct=i.get(T[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ie(P){return Math.min(n.maxSamples,P.samples)}function ut(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Gt(P,T){let H=P.colorSpace,it=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==go&&H!==Bn&&(me.getTransfer(H)===Ee?(it!==wi||j!==mi)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",H)),T}function Zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=$,this.getTextureUnits=et,this.setTextureUnits=lt,this.setTexture2D=_t,this.setTexture2DArray=rt,this.setTexture3D=ft,this.setTextureCube=ht,this.rebindTextures=fe,this.setupRenderTarget=we,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ut,this.dispose=O}function IM(s,t){function e(i,n=Bn){let r,o=me.getTransfer(n);if(i===mi)return s.UNSIGNED_BYTE;if(i===Hl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Vl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Uu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return s.BYTE;if(i===Nu)return s.SHORT;if(i===Dr)return s.UNSIGNED_SHORT;if(i===zl)return s.INT;if(i===rn)return s.UNSIGNED_INT;if(i===gi)return s.FLOAT;if(i===Ne)return s.HALF_FLOAT;if(i===Ou)return s.ALPHA;if(i===Bu)return s.RGB;if(i===wi)return s.RGBA;if(i===pn)return s.DEPTH_COMPONENT;if(i===_n)return s.DEPTH_STENCIL;if(i===Nr)return s.RED;if(i===Gl)return s.RED_INTEGER;if(i===os)return s.RG;if(i===Wl)return s.RG_INTEGER;if(i===Xl)return s.RGBA_INTEGER;if(i===Zo||i===Ko||i===Jo||i===jo)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ql||i===Yl||i===$l||i===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Jl||i===jl||i===Ql||i===tc||i===Qo||i===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kl||i===Jl)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ql)return r.COMPRESSED_R11_EAC;if(i===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qo)return r.COMPRESSED_RG11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ic||i===nc||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gc||i===xc||i===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gc)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yc||i===_c||i===ta||i===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Se({vertexShader:LM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends mn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new od,g={},y=e.getContextAttributes(),b=null,M=null,A=[],_=[],x=new tt,S=null,E=null,w=new li;w.viewport=new Qt;let I=new li;I.viewport=new Qt;let D=[w,I],L=new Ol,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let _t=A[Y];return _t===void 0&&(_t=new br,A[Y]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Y){let _t=A[Y];return _t===void 0&&(_t=new br,A[Y]=_t),_t.getGripSpace()},this.getHand=function(Y){let _t=A[Y];return _t===void 0&&(_t=new br,A[Y]=_t),_t.getHandSpace()};function z(Y){let _t=_.indexOf(Y.inputSource);if(_t===-1)return;let rt=A[_t];rt!==void 0&&(rt.update(Y.inputSource,Y.frame,c||o),rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",q);for(let Y=0;Y<A.length;Y++){let _t=_[Y];_t!==null&&(_[Y]=null,A[Y].disconnect(_t))}F=null,O=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(b),f=null,d=null,u=null,n=null,M=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",k),n.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ft=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=y.stencil?_n:pn,ft=y.stencil?zs:rn);let Ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ut),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ke(d.textureWidth,d.textureHeight,{format:wi,type:mi,depthTexture:new Fn(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let rt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,rt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ke(f.framebufferWidth,f.framebufferHeight,{format:wi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Wt.setContext(n),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(Y){for(let _t=0;_t<Y.removed.length;_t++){let rt=Y.removed[_t],ft=_.indexOf(rt);ft>=0&&(_[ft]=null,A[ft].disconnect(rt))}for(let _t=0;_t<Y.added.length;_t++){let rt=Y.added[_t],ft=_.indexOf(rt);if(ft===-1){for(let Ut=0;Ut<A.length;Ut++)if(Ut>=_.length){_.push(rt),ft=Ut;break}else if(_[Ut]===null){_[Ut]=rt,ft=Ut;break}if(ft===-1)break}let ht=A[ft];ht&&ht.connect(rt)}}function W(Y,_t){_t===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(_t.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let _t=Y.near,rt=Y.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),L.near=I.near=w.near=_t,L.far=I.far=w.far=rt,(F!==L.near||O!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,O=L.far),L.layers.mask=Y.layers.mask|6,w.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let ft=Y.parent,ht=L.cameras;W(L,ft);for(let Ut=0;Ut<ht.length;Ut++)W(ht[Ut],ft);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,L,ft)};function $(Y,_t,rt){rt===null?Y.matrix.copy(_t.matrixWorld):(Y.matrix.copy(rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(_t.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(_t.projectionMatrix),Y.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=dl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let et=null;function lt(Y,_t){if(h=_t.getViewerPose(c||o),p=_t,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ft=!1;rt.length!==L.cameras.length&&(L.cameras.length=0,ft=!0);for(let kt=0;kt<rt.length;kt++){let jt=rt[kt],he=null;if(f!==null)he=f.getViewport(jt);else{let pt=u.getViewSubImage(d,jt);he=pt.viewport,kt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let Q=D[kt];Q===void 0&&(Q=new li,Q.layers.enable(kt),Q.viewport=new Qt,D[kt]=Q),Q.matrix.fromArray(jt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(jt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(he.x,he.y,he.width,he.height),kt===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ft===!0&&L.cameras.push(Q)}let ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let kt=u.getDepthInformation(rt[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,n.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<rt.length;kt++){let jt=rt[kt].camera;if(jt){let he=g[jt];he||(he=new Ro,g[jt]=he);let Q=u.getCameraImage(jt);he.sourceTexture=Q}}}}for(let rt=0;rt<A.length;rt++){let ft=_[rt],ht=A[rt];ft!==null&&ht!==void 0&&ht.update(ft,_t,c||o)}et&&et(Y,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Wt=new gm;Wt.setAnimationLoop(lt),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},NM=new Vt,Em=new Kt;Em.set(-1,0,0,0,1,0,0,0,1);function FM(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Yu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ci&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ci&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(NM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Em),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ci&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function UM(s,t,e,i){let n={},r={};function o(y,b){let M=b.program;i.uniformBlockBinding(y,M,n[y.id])}function a(y,b){let M=n[y.id];M===void 0&&(p(y),M=l(y),n[y.id]=M,y.addEventListener("dispose",m));let A=b.program;i.updateUBOMapping(y,A);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let b=s.createBuffer(),M=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,A),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(y){let b=n[y.id],M=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let _=0,x=M.length;_<x;_++){let S=M[_];if(Array.isArray(S))for(let E=0,w=S.length;E<w;E++)h(S[E],_,E,A);else h(S,_,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,b,M,A){if(d(y,b,M,A)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let E=0;E<x.length;E++){let w=x[E],I=v(w,!0);u(w,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,y.__data)}}function u(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function d(y,b,M,A){let _=y.value,x=b+"_"+M;if(Array.isArray(_)){A[x]===void 0&&(A[x]=[]);let S=A[x],E=!1;for(let w=0;w<_.length;w++)f(_[w],S,w)===!0&&(E=!0);return E}return f(_,A,x)}function f(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let A=b[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let b=y.uniforms,M=0,A=16;for(let x=0,S=b.length;x<S;x++){let E=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,I=E.length;w<I;w++){let D=E[w],L=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(b[x])||Array.isArray(D.value),O=M;for(let k=0,q=L.length;k<q;k++){let W=L[k],$=v(W,F),et=M%A,lt=et%$.boundary,Wt=et+lt;M+=lt,Wt!==0&&A-Wt<$.storage&&(M+=A-Wt),k===0&&(O=M),M+=$.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((M-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let _=M%A;return _>0&&(M+=A-_),y.__size=M,y.__cache={},this}function v(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let b=y.target;b.removeEventListener("dispose",m),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:g}}var OM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function BM(){return Mn===null&&(Mn=new gn(OM,16,16,os,Ne),Mn.name="DFG_LUT",Mn.minFilter=ti,Mn.magFilter=ti,Mn.wrapS=Pi,Mn.wrapT=Pi,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var Rc=class{constructor(t={}){let{canvas:e=Bp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=f,m=new Set([Xl,Wl,Gl]),g=new Set([mi,rn,Dr,zs,Hl,Vl]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,_=null,x=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,D=null,L=null,F=null,O=null;this._outputColorSpace=Mi;let z=0,k=0,q=null,W=-1,$=null,et=new Qt,lt=new Qt,Wt=null,Y=new St(0),_t=0,rt=e.width,ft=e.height,ht=1,Ut=null,Ae=null,kt=new Qt(0,0,rt,ft),jt=new Qt(0,0,rt,ft),he=!1,Q=new vn,pt=new gl,ct=!1,At=!1,yt=new Vt,Jt=new C,Ot=new Qt,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function we(){return q===null?ht:1}let B=i;function $e(R,U){return e.getContext(R,U)}let le,Ie,ut,We,Gt,Zt,P,T,H,it,j,dt,gt,K,J,mt,Ct,N,Z,nt,ot,Mt,bt;try{let R={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),B===null){let U="webgl2";if(B=$e(U,R),B===null)throw $e(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(R){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Xt("WebGLRenderer: "+R.message),R}function Yt(){le=new Z_(B),le.init(),ot=new IM(B,le),Ie=new B_(B,le,t,ot),ut=new CM(B,le),Ie.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),L=B.createFramebuffer(),F=B.createFramebuffer(),O=B.createFramebuffer(),We=new j_(B),Gt=new mM,Zt=new PM(B,le,ut,Gt,Ie,ot,We),P=new $_(w),T=new Jx(B),Mt=new U_(B,T),H=new K_(B,T,We,Mt),it=new t1(B,H,T,Mt,We),N=new Q_(B,Ie,Zt),J=new k_(Gt),j=new pM(w,P,le,Ie,Mt,J),dt=new FM(w,Gt),gt=new xM,K=new bM(le),Ct=new F_(w,P,ut,it,p,l),mt=new RM(w,it,Ie),bt=new UM(B,We,Ie,ut),Z=new O_(B,le,We),nt=new J_(B,le,We),We.programs=j.programs,w.capabilities=Ie,w.extensions=le,w.properties=Gt,w.renderLists=gt,w.shadowMap=mt,w.state=ut,w.info=We}v!==mi&&(E=new i1(v,e.width,e.height,a,n,r));let st=new ad(w,B);this.xr=st,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(R){R===void 0||R===ht||(ht=R,this.setSize(rt,ft,!1))},this.getSize=function(R){return R.set(rt,ft)},this.setSize=function(R,U,X=!0){if(st.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=R,ft=U,e.width=Math.floor(R*ht),e.height=Math.floor(U*ht),X===!0&&(e.style.width=R+"px",e.style.height=U+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(rt*ht,ft*ht).floor()},this.setDrawingBufferSize=function(R,U,X){rt=R,ft=U,ht=X,e.width=Math.floor(R*X),e.height=Math.floor(U*X),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,U)},this.setEffects=function(R){if(v===mi){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let U=0;U<R.length;U++)if(R[U].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(et)},this.getViewport=function(R){return R.copy(kt)},this.setViewport=function(R,U,X,V){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,U,X,V),ut.viewport(et.copy(kt).multiplyScalar(we()).round())},this.getScissor=function(R){return R.copy(jt)},this.setScissor=function(R,U,X,V){R.isVector4?jt.set(R.x,R.y,R.z,R.w):jt.set(R,U,X,V),ut.scissor(lt.copy(jt).multiplyScalar(we()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){ut.setScissorTest(he=R)},this.setOpaqueSort=function(R){Ut=R},this.setTransparentSort=function(R){Ae=R},this.getClearColor=function(R){return R.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(R=!0,U=!0,X=!0){let V=0;if(R){let G=!1;if(q!==null){let xt=q.texture.format;G=m.has(xt)}if(G){let xt=q.texture.type,It=g.has(xt),vt=Ct.getClearColor(),Et=Ct.getClearAlpha(),zt=vt.r,$t=vt.g,pe=vt.b;It?(y[0]=zt,y[1]=$t,y[2]=pe,y[3]=Et,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=zt,b[1]=$t,b[2]=pe,b[3]=Et,B.clearBufferiv(B.COLOR,0,b))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),E!==null&&E.dispose(),Ct.dispose(),gt.dispose(),K.dispose(),Zt.dispose(),Gt.dispose(),P.dispose(),it.dispose(),H.dispose(),Mt.dispose(),bt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",lf),st.removeEventListener("sessionend",cf),vs.stop()};function ee(R){R.preventDefault(),Wu("WebGLRenderer: Context Lost."),I=!0}function Nt(){Wu("WebGLRenderer: Context Restored."),I=!1;let R=We.autoReset,U=mt.enabled,X=mt.autoUpdate,V=mt.needsUpdate,G=mt.type;Yt(),We.autoReset=R,mt.enabled=U,mt.autoUpdate=X,mt.needsUpdate=V,mt.type=G}function wt(R){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){let U=R.target;U.removeEventListener("dispose",ne),Ze(U)}function Ze(R){$i(R),Gt.remove(R)}function $i(R){let U=Gt.get(R).programs;U!==void 0&&(U.forEach(function(X){j.releaseProgram(X)}),(R.isShaderMaterial||R.isNodeMaterial)&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,X,V,G,xt){U===null&&(U=ae);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,vt=wg(R,U,X,V,G);ut.setMaterial(V,It);let Et=X.index,zt=1;if(V.wireframe===!0){if(Et=H.getWireframeAttribute(X),Et===void 0)return;zt=2}let $t=X.drawRange,pe=X.attributes.position,Dt=$t.start*zt,ce=($t.start+$t.count)*zt;xt!==null&&(Dt=Math.max(Dt,xt.start*zt),ce=Math.min(ce,(xt.start+xt.count)*zt)),Et!==null?(Dt=Math.max(Dt,0),ce=Math.min(ce,Et.count)):pe!=null&&(Dt=Math.max(Dt,0),ce=Math.min(ce,pe.count));let Xe=ce-Dt;if(Xe<0||Xe===1/0)return;Mt.setup(G,V,vt,X,Et);let De,Le=Z;if(Et!==null&&(De=T.get(Et),Le=nt,Le.setIndex(De)),G.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*we()),Le.setMode(B.LINES)):Le.setMode(B.TRIANGLES);else if(G.isLine){let hi=V.linewidth;hi===void 0&&(hi=1),ut.setLineWidth(hi*we()),G.isLineSegments?Le.setMode(B.LINES):G.isLineLoop?Le.setMode(B.LINE_LOOP):Le.setMode(B.LINE_STRIP)}else G.isPoints?Le.setMode(B.POINTS):G.isSprite&&Le.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let hi=G._multiDrawStarts,Lt=G._multiDrawCounts,_i=G._multiDrawCount,Te=Et?T.get(Et).bytesPerElement:1,ys=Gt.get(V).currentProgram.getUniforms();for(let ui=0;ui<_i;ui++)ys.setValue(B,"_gl_DrawID",ui),Le.render(hi[ui]/Te,Lt[ui])}else if(G.isInstancedMesh)Le.renderInstances(Dt,Xe,G.count);else if(X.isInstancedBufferGeometry){let hi=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,hi);Le.renderInstances(Dt,Xe,Lt)}else Le.render(Dt,Xe)};function af(R,U,X,V){D!==null&&R.isNodeMaterial&&D.setObject(V,R),ct===!0&&J.setState(R,X,!1),R.transparent===!0&&R.side===be&&R.forceSinglePass===!1?(R.side=ci,R.needsUpdate=!0,io(R,U,V),R.side=ss,R.needsUpdate=!0,io(R,U,V),R.side=be):io(R,U,V)}this.compile=function(R,U,X=null){X===null&&(X=R),D!==null&&D.renderStart(R,U,X),_=K.get(X),_.init(U),S.push(_),X.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),R!==X&&R.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights(),D!==null&&D.updateLights(_.state.lightsArray),At=this.localClippingEnabled,ct=J.init(this.clippingPlanes,At),ct===!0&&J.setGlobalState(this.clippingPlanes,U),D!==null&&mt.render(_.state.shadowsArray,X,U);let V=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xt=G.material;if(xt)if(Array.isArray(xt))for(let It=0;It<xt.length;It++){let vt=xt[It];af(vt,X,U,G),V.add(vt)}else af(xt,X,U,G),V.add(xt)}),_=S.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(R,U,X=null){let V=this.compile(R,U,X);return new Promise(G=>{function xt(){if(V.forEach(function(It){let Et=Gt.get(It).currentProgram;(Et===void 0||Et.isReady())&&V.delete(It)}),V.size===0){G(R);return}setTimeout(xt,10)}le.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ch=null;function Sg(R){Ch&&Ch(R)}function lf(){vs.stop()}function cf(){vs.start()}let vs=new gm;vs.setAnimationLoop(Sg),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(R){Ch=R,st.setAnimationLoop(R),R===null?vs.stop():vs.start()},st.addEventListener("sessionstart",lf),st.addEventListener("sessionend",cf),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(R,U);let X=st.enabled===!0&&st.isPresenting===!0,V=E!==null&&(q===null||X)&&E.begin(w,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,U,q),_=K.get(R,S.length),_.init(U),_.state.textureUnits=Zt.getTextureUnits(),S.push(_),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pt.setFromArrayCamera(U):Q.setFromProjectionMatrix(yt,Wi,U.reversedDepth),At=this.localClippingEnabled,ct=J.init(this.clippingPlanes,At),A=gt.get(R,x.length),A.init(),x.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let It=w.xr.getDepthSensingMesh();It!==null&&Ph(It,U,-1/0,w.sortObjects)}Ph(R,U,0,w.sortObjects),A.finish(),D!==null&&D.updateLights(_.state.lightsArray),w.sortObjects===!0&&A.sort(Ut,Ae),fe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,fe&&Ct.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),ct===!0&&J.beginShadows();let G=_.state.shadowsArray;if(mt.render(G,R,U),ct===!0&&J.endShadows(),(V&&E.hasRenderPass())===!1){let It=A.opaque,vt=A.transmissive;if(_.setupLights(),U.isArrayCamera){let Et=U.cameras;if(vt.length>0)for(let zt=0,$t=Et.length;zt<$t;zt++){let pe=Et[zt];uf(It,vt,R,pe)}fe&&Ct.render(R);for(let zt=0,$t=Et.length;zt<$t;zt++){let pe=Et[zt];hf(A,R,pe,pe.viewport)}}else vt.length>0&&uf(It,vt,R,U),fe&&Ct.render(R),hf(A,R,U)}q!==null&&k===0&&(Zt.updateMultisampleRenderTarget(q),Zt.updateRenderTargetMipmap(q)),V&&E.end(w),R.isScene===!0&&R.onAfterRender(w,R,U),Mt.resetDefaultState(),W=-1,$=null,S.pop(),S.length>0?(_=S[S.length-1],Zt.setTextureUnits(_.state.textureUnits),ct===!0&&J.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,D!==null&&D.renderEnd()};function Ph(R,U,X,V){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){let It=U.isArrayCamera?pt:Q;if(!R.frustumCulled||R.intersectsFrustum(It)){V&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);let vt=it.update(R),Et=R.material;Et.visible&&A.push(R,vt,Et,X,Ot.z,null,U)}}else if(R.isMesh||R.isLine||R.isPoints){let It=U.isArrayCamera?pt:Q;if(!R.frustumCulled||R.intersectsFrustum(It)){let vt=it.update(R),Et=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ot.copy(vt.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(Et)){let zt=vt.groups;for(let $t=0,pe=zt.length;$t<pe;$t++){let Dt=zt[$t],ce=Et[Dt.materialIndex];ce&&ce.visible&&A.push(R,vt,ce,X,Ot.z,Dt,U)}}else Et.visible&&A.push(R,vt,Et,X,Ot.z,null,U)}}}let xt=R.children;for(let It=0,vt=xt.length;It<vt;It++)Ph(xt[It],U,X,V)}function hf(R,U,X,V){let{opaque:G,transmissive:xt,transparent:It}=R;_.setupLightsView(X),ct===!0&&J.setGlobalState(w.clippingPlanes,X),V&&ut.viewport(et.copy(V)),G.length>0&&Sa(G,U,X),xt.length>0&&Sa(xt,U,X),It.length>0&&Sa(It,U,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function uf(R,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0){let Dt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[V.id]=new ke(1,1,{generateMipmaps:!0,type:Dt?Ne:mi,minFilter:sn,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let xt=_.state.transmissionRenderTarget[V.id],It=V.viewport||et;xt.setSize(It.z*w.transmissionResolutionScale,It.w*w.transmissionResolutionScale);let vt=w.getRenderTarget(),Et=w.getActiveCubeFace(),zt=w.getActiveMipmapLevel();w.setRenderTarget(xt),w.getClearColor(Y),_t=w.getClearAlpha(),_t<1&&w.setClearColor(16777215,.5),w.clear(),fe&&Ct.render(X);let $t=w.toneMapping;w.toneMapping=Yi;let pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),_.setupLightsView(V),ct===!0&&J.setGlobalState(w.clippingPlanes,V),Sa(R,X,V),Zt.updateMultisampleRenderTarget(xt),Zt.updateRenderTargetMipmap(xt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ce=0,Xe=U.length;ce<Xe;ce++){let De=U[ce],{object:Le,geometry:hi,material:Lt,group:_i}=De;if(Lt.side===be&&Le.layers.test(V.layers)){let Te=Lt.side;Lt.side=ci,Lt.needsUpdate=!0,df(Le,X,V,hi,Lt,_i),Lt.side=Te,Lt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Zt.updateMultisampleRenderTarget(xt),Zt.updateRenderTargetMipmap(xt))}w.setRenderTarget(vt,Et,zt),w.setClearColor(Y,_t),pe!==void 0&&(V.viewport=pe),w.toneMapping=$t}function Sa(R,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let G=0,xt=R.length;G<xt;G++){let It=R[G],{object:vt,geometry:Et,group:zt}=It,$t=It.material;$t.allowOverride===!0&&V!==null&&($t=V),vt.layers.test(X.layers)&&df(vt,U,X,Et,$t,zt)}}function df(R,U,X,V,G,xt){D!==null&&G.isNodeMaterial&&D.setObject(R,G),R.onBeforeRender(w,U,X,V,G,xt),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(w,U,X,V,R,xt),G.transparent===!0&&G.side===be&&G.forceSinglePass===!1?(G.side=ci,G.needsUpdate=!0,w.renderBufferDirect(X,U,V,G,R,xt),G.side=ss,G.needsUpdate=!0,w.renderBufferDirect(X,U,V,G,R,xt),G.side=be):w.renderBufferDirect(X,U,V,G,R,xt),R.onAfterRender(w,U,X,V,G,xt)}function ff(R){let U=0;for(let X of R)X.texture!==null&&U++;return U}function io(R,U,X){U.isScene!==!0&&(U=ae);let V=Gt.get(R),G=_.state.lights,xt=_.state.shadowsArray,It=G.state.version,vt=j.getParameters(R,G.state,xt,U,X,_.state.lightProbeGridArray),Et=j.getProgramCacheKey(vt),zt=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let $t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=P.get(R.envMap||V.environment,$t),V.envMapRotation=V.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",ne),zt=new Map,V.programs=zt,V.programVariants=new Map);let pe=zt.get(Et);if(pe!==void 0){if(V.currentProgram===pe&&V.lightsStateVersion===It)return mf(R,vt),pe}else vt.uniforms=j.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,X,vt),R.onBeforeCompile(vt,w),pe=j.acquireProgram(vt,Et),zt.set(Et,pe),V.uniforms=vt.uniforms;let Dt=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Dt.clippingPlanes=J.uniform),mf(R,vt),V.needsLights=Eg(R),V.lightsStateVersion=It,V.needsLights&&(Dt.ambientLightColor.value=G.state.ambient,Dt.sunLights.value=G.state.sun,Dt.sunLightShadows.value=G.state.sunShadow,Dt.directionalLights.value=G.state.directional,Dt.directionalLightShadows.value=G.state.directionalShadow,Dt.spotLights.value=G.state.spot,Dt.spotLightShadows.value=G.state.spotShadow,Dt.rectAreaLights.value=G.state.rectArea,Dt.ltc_1.value=G.state.rectAreaLTC1,Dt.ltc_2.value=G.state.rectAreaLTC2,Dt.pointLights.value=G.state.point,Dt.pointLightShadows.value=G.state.pointShadow,Dt.hemisphereLights.value=G.state.hemi,Dt.sunShadowMatrix.value=G.state.sunShadowMatrix,Dt.sunShadowCascade.value=G.state.sunShadowCascade,Dt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Dt.spotLightMatrix.value=G.state.spotLightMatrix,Dt.spotLightMap.value=G.state.spotLightMap,Dt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=ff(_.state.lightProbeGridArray),V.currentProgram=pe,V.uniformsList=null,pe}function bg(R,U,X,V,G){let xt=Gt.get(R),It=xt.currentProgram.id+","+V+","+G,vt=xt.programVariants.get(It);return vt===void 0?(vt=io(R,U,X),xt.programVariants.set(It,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=V,xt.toneMapping=G),vt}function pf(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=Fr.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function mf(R,U){let X=Gt.get(R);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function wg(R,U,X,V,G){U.isScene!==!0&&(U=ae),Zt.resetTextureUnits();let xt=U.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,vt=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:me.workingColorSpace,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,zt=P.get(V.envMap||It,Et),$t=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pe=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,Xe=!!X.morphAttributes.color,De=Yi;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(De=w.toneMapping);let Le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,hi=Le!==void 0?Le.length:0,Lt=Gt.get(V),_i=_.state.lights;if(ct===!0&&(At===!0||R!==$)){let Fe=R===$&&V.id===W;J.setState(V,R,Fe)}let Te=!1,ys=!1;V.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==_i.state.version||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==zt||V.fog===!0&&Lt.fog!==xt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==J.numPlanes||Lt.numIntersection!==J.numIntersection)||Lt.vertexAlphas!==$t||Lt.vertexTangents!==pe||Lt.morphTargets!==Dt||Lt.morphNormals!==ce||Lt.morphColors!==Xe||Lt.morphTargetsCount!==hi||Lt.numLightProbeGrids!==ff(_.state.lightProbeGridArray)?Te=!0:(Lt.outputColorSpace!==vt||Lt.toneMapping!==De)&&(ys=!0):(Te=!0,Lt.__version=V.version);let ui=Lt.currentProgram;(Te===!0||ys===!0)&&(ui=ys===!0?bg(V,U,G,vt,De):io(V,U,G),D&&V.isNodeMaterial&&D.onUpdateProgram(V,ui,Lt));let ba=!1,Yn=!1,_s=!1,Me=ui.getUniforms(),ri=Lt.uniforms;if(ut.useProgram(ui.program)&&(ba=!0,Yn=!0,_s=!0),V.id!==W&&(W=V.id,Yn=!0),ba||$!==R){ut.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Me.setValue(B,"projectionMatrix",R.projectionMatrix),Me.setValue(B,"viewMatrix",R.matrixWorldInverse);let je=Me.map.cameraPosition;je!==void 0&&je.setValue(B,Jt.setFromMatrixPosition(R.matrixWorld)),Ie.logarithmicDepthBuffer&&Me.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Me.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,Yn=!0,_s=!0)}if(Lt.needsLights&&(_i.state.sunShadowMap.length>0&&Me.setValue(B,"sunShadowMap",_i.state.sunShadowMap,Zt),_i.state.directionalShadowMap.length>0&&Me.setValue(B,"directionalShadowMap",_i.state.directionalShadowMap,Zt),_i.state.spotShadowMap.length>0&&Me.setValue(B,"spotShadowMap",_i.state.spotShadowMap,Zt),_i.state.pointShadowMap.length>0&&Me.setValue(B,"pointShadowMap",_i.state.pointShadowMap,Zt)),G.isSkinnedMesh){Me.setOptional(B,G,"bindMatrix"),Me.setOptional(B,G,"bindMatrixInverse");let Fe=G.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Me.setValue(B,"boneTexture",Fe.boneTexture,Zt))}G.isBatchedMesh&&(Me.setOptional(B,G,"batchingTexture"),Me.setValue(B,"batchingTexture",G._matricesTexture,Zt),Me.setOptional(B,G,"batchingIdTexture"),Me.setValue(B,"batchingIdTexture",G._indirectTexture,Zt),Me.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&Me.setValue(B,"batchingColorTexture",G._colorsTexture,Zt));let Zi=X.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&N.update(G,X,ui),(Yn||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,Me.setValue(B,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(ri.envMapIntensity.value=U.environmentIntensity),ri.dfgLUT!==void 0&&(ri.dfgLUT.value=BM()),Yn){if(Me.setValue(B,"toneMappingExposure",w.toneMappingExposure),Lt.needsLights&&Tg(ri,_s),xt&&V.fog===!0&&dt.refreshFogUniforms(ri,xt),dt.refreshMaterialUniforms(ri,V,ht,ft,_.state.transmissionRenderTarget[R.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Fe=M,je=0;for(let un of _.state.lightProbeGridArray)un.texture!==null&&(Fe.textures[je]=un.texture,Fe.min[je]=un.boundingBox.min,Fe.max[je]=un.boundingBox.max,Fe.resolution[je]=un.resolution,Fe.intensity[je]=un.intensity,je++);for(let un in Fe)Fe[un].length=je;ri.probesSH.value=Fe.textures,ri.probesMin.value=Fe.min,ri.probesMax.value=Fe.max,ri.probesResolution.value=Fe.resolution,ri.probesIntensity.value=Fe.intensity}Fr.upload(B,pf(Lt),ri,Zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Fr.upload(B,pf(Lt),ri,Zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Me.setValue(B,"center",G.center),Me.setValue(B,"modelViewMatrix",G.modelViewMatrix),Me.setValue(B,"normalMatrix",G.normalMatrix),Me.setValue(B,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Fe=V.uniformsGroups;for(let je=0,un=Fe.length;je<un;je++){let xf=Fe[je];bt.update(xf,ui),bt.bind(xf,ui)}}return ui}function Tg(R,U){R.ambientLightColor.needsUpdate=U,R.sunLights.needsUpdate=U,R.sunLightShadows.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function Eg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,U,X){let V=Gt.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=U,Gt.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,U){let X=Gt.get(R);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,X=0){q=R,z=U,k=X;let V=null,G=!1,xt=!1;if(R){let vt=Gt.get(R);if(vt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(B.FRAMEBUFFER,vt.__webglFramebuffer),et.copy(R.viewport),lt.copy(R.scissor),Wt=R.scissorTest,ut.viewport(et),ut.scissor(lt),ut.setScissorTest(Wt),W=-1;return}else if(vt.__webglFramebuffer===void 0)Zt.setupRenderTarget(R);else if(vt.__hasExternalTextures)Zt.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $t=R.depthTexture;if(vt.__boundDepthTexture!==$t){if($t!==null&&Gt.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(R)}}let Et=R.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(xt=!0);let zt=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?V=zt[U][X]:V=zt[U],G=!0):R.samples>0&&Zt.useMultisampledRTT(R)===!1?V=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?V=zt[X]:V=zt,et.copy(R.viewport),lt.copy(R.scissor),Wt=R.scissorTest}else et.copy(kt).multiplyScalar(ht).round(),lt.copy(jt).multiplyScalar(ht).round(),Wt=he;if(X!==0&&(V=L),ut.bindFramebuffer(B.FRAMEBUFFER,V)&&ut.drawBuffers(R,V),ut.viewport(et),ut.scissor(lt),ut.setScissorTest(Wt),G){let vt=Gt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,X)}else if(xt){let vt=U;for(let Et=0;Et<R.textures.length;Et++){let zt=Gt.get(R.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,zt.__webglTexture,X,vt)}}else if(R!==null&&X!==0){let vt=Gt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,X)}W=-1};function gf(R){let U=Gt.get(R);return(U.__readFormat!==R.format||U.__readType!==R.type)&&(U.__readFormat=R.format,U.__readType=R.type,U.__formatReadable=Ie.textureFormatReadable(R.format),U.__typeReadable=Ie.textureTypeReadable(R.type)),U}this.readRenderTargetPixels=function(R,U,X,V,G,xt,It,vt=0){if(!(R&&R.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et){let zt=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Et);try{let $t=R.textures[vt],pe=$t.format,Dt=$t.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);let ce=gf($t);if(ce.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-V&&X>=0&&X<=R.height-G&&B.readPixels(U,X,V,G,ot.convert(pe),ot.convert(Dt),xt)}finally{ut.bindFramebuffer(B.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,U,X,V,G,xt,It,vt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et)if(U>=0&&U<=R.width-V&&X>=0&&X<=R.height-G){let zt=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Et);let $t=R.textures[vt],pe=$t.format,Dt=$t.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);let ce=gf($t);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.bufferData(B.PIXEL_PACK_BUFFER,xt.byteLength,B.STREAM_READ),B.readPixels(U,X,V,G,ot.convert(pe),ot.convert(Dt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(B.READ_FRAMEBUFFER,zt);let De=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zp(B,De,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Xe),B.deleteSync(De),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,U=null,X=0){let V=Math.pow(2,-X),G=Math.floor(R.image.width*V),xt=Math.floor(R.image.height*V),It=U!==null?U.x:0,vt=U!==null?U.y:0;Zt.setTexture2D(R,0),ut.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,It,vt,G,xt),ut.unbindTexture()},this.copyTextureToTexture=function(R,U,X=null,V=null,G=0,xt=0){let It,vt,Et,zt,$t,pe,Dt,ce,Xe,De=R.isCompressedTexture?R.mipmaps[xt]:R.image;if(X!==null)It=X.max.x-X.min.x,vt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,$t=X.min.y,pe=X.isBox3?X.min.z:0;else{let Me=Math.pow(2,-G);It=Math.floor(R.width*Me),vt=Math.floor(R.height*Me),R.isDataArrayTexture?Et=De.depth:R.isData3DTexture?Et=Math.floor(De.depth*Me):Et=1,zt=0,$t=0,pe=0}V!==null?(Dt=V.x,ce=V.y,Xe=V.z):(Dt=0,ce=0,Xe=0);let Le=ot.convert(U.format),hi=ot.convert(U.type),Lt;U.isData3DTexture?(Zt.setTexture3D(U,0),Lt=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Zt.setTexture2DArray(U,0),Lt=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(U,0),Lt=B.TEXTURE_2D),ut.activeTexture(B.TEXTURE0),ut.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ut.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ut.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let _i=ut.getParameter(B.UNPACK_ROW_LENGTH),Te=ut.getParameter(B.UNPACK_IMAGE_HEIGHT),ys=ut.getParameter(B.UNPACK_SKIP_PIXELS),ui=ut.getParameter(B.UNPACK_SKIP_ROWS),ba=ut.getParameter(B.UNPACK_SKIP_IMAGES);ut.pixelStorei(B.UNPACK_ROW_LENGTH,De.width),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,De.height),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,zt),ut.pixelStorei(B.UNPACK_SKIP_ROWS,$t),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,pe);let Yn=R.isDataArrayTexture||R.isData3DTexture,_s=U.isDataArrayTexture||U.isData3DTexture;if(R.isDepthTexture){let Me=Gt.get(R),ri=Gt.get(U),Zi=Gt.get(Me.__renderTarget),Fe=Gt.get(ri.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Zi.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let je=0;je<Et;je++)Yn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,G,pe+je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(U).__webglTexture,xt,Xe+je)),B.blitFramebuffer(zt,$t,zt+It,$t+vt,Dt,ce,Dt+It,ce+vt,B.DEPTH_BUFFER_BIT,B.NEAREST);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||Gt.has(R)){let Me=Gt.get(R),ri=Gt.get(U);ut.bindFramebuffer(B.READ_FRAMEBUFFER,F),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let Zi=0;Zi<Et;Zi++)Yn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.__webglTexture,G,pe+Zi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,G),_s?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ri.__webglTexture,xt,Xe+Zi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ri.__webglTexture,xt),G!==0?B.blitFramebuffer(zt,$t,zt+It,$t+vt,Dt,ce,Dt+It,ce+vt,B.COLOR_BUFFER_BIT,B.NEAREST):_s?B.copyTexSubImage3D(Lt,xt,Dt,ce,Xe+Zi,zt,$t,It,vt):B.copyTexSubImage2D(Lt,xt,Dt,ce,zt,$t,It,vt);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _s?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Lt,xt,Dt,ce,Xe,It,vt,Et,Le,hi,De.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,xt,Dt,ce,Xe,De.width,De.height,Et,Le,De.data):B.texSubImage3D(Lt,xt,Dt,ce,Xe,It,vt,Et,Le,hi,De):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xt,Dt,ce,It,vt,Le,hi,De.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xt,Dt,ce,De.width,De.height,Le,De.data):B.texSubImage2D(B.TEXTURE_2D,xt,Dt,ce,It,vt,Le,hi,De);ut.pixelStorei(B.UNPACK_ROW_LENGTH,_i),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Te),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,ys),ut.pixelStorei(B.UNPACK_SKIP_ROWS,ui),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,ba),xt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Lt),ut.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&Zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Zt.setTextureCube(R,0):R.isData3DTexture?Zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Zt.setTexture2DArray(R,0):Zt.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){z=0,k=0,q=null,ut.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var at=(s,t,e)=>s<t?t:s>e?e:s,Ti=(s,t,e)=>s+(t-s)*e,de=(s,t,e)=>{let i=at((e-s)/(t-s),0,1);return i*i*(3-2*i)},Re=(s,t,e,i)=>Ti(s,t,1-Math.exp(-e*i)),Lc=s=>Math.atan2(Math.sin(s),Math.cos(s));function Oi(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ic(s,t){let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function qs(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,o=n*n*(3-2*n),a=r*r*(3-2*r);return Ti(Ti(Ic(e,i),Ic(e+1,i),o),Ti(Ic(e,i+1),Ic(e+1,i+1),o),a)}function on(s,t,e=4){let i=0,n=.5;for(let r=0;r<e;r++)i+=n*qs(s,t),s=s*2.03+17.1,t=t*2.03+9.7,n*=.5;return i}function Dc(s){let t=Math.floor(s/60),e=Math.floor(s%60),i=Math.floor(s*100%100);return`${t}:${String(e).padStart(2,"0")}.${String(i).padStart(2,"0")}`}var Xs=new C,Am=new C;function ld(s,t,e,i,n,r,o){Xs.subVectors(t,s);let a=(e+i)*.995,l=at(Xs.length(),Math.abs(e-i)+.05,a);Xs.normalize(),o.copy(s).addScaledVector(Xs,l);let c=(e*e-i*i+l*l)/(2*l),h=Math.sqrt(Math.max(e*e-c*c,0));Am.copy(n).addScaledVector(Xs,-n.dot(Xs)).normalize(),r.copy(s).addScaledVector(Xs,c).addScaledVector(Am,h)}var na=new C,Nc=class{constructor(t,e){this.racer=t,this.lane=(e-3.5)*2.2,this.want=this.lane,this.seed=e,this.think=e*.17,this.aggression=.35+e*37%60/100,this.hunger=1-e*3%8*.07,this.skill=.955+e*53%7*.0075}update(t,e,i,n){let r=this.racer,o=r.input;this.think-=t,this.think<=0&&(this.think=.35+Math.random()*.4,this.#n(e,n)),this.lane=Re(this.lane,this.want,1.4,t);let a=13+r.speed*.62;n.course.at(r.dist+a,this.lane,na);let l=Lc(Math.atan2(na.x-r.pos.x,na.z-r.pos.z)-Math.atan2(r.Z.x,r.Z.z));o.steer=Re(o.steer,at(l*2.3-r.omega.y*.18,-1,1),9,t),o.throttle=Math.abs(l)>1.1?.55:1,o.brake=0;let{speed:c,wait:h,chase:u,reach:d,aim:f}=n.difficulty,p=r===i?0:i.dist-r.dist;r.power=this.skill*c*(1+at((p+(r===i?0:f))/d*u*this.hunger,-h,u*this.hunger)),this.#t(t,i),o.boost=r.boost>25&&Math.abs(l)<.2&&(p>25||this.hunting)&&Math.sin(n.time*.7+this.seed*2)>.2}#t(t,e){let i=this.racer,n=i.attack;if(!n)return;let r=na.subVectors(e.pos,i.pos),o=Math.sign(r.dot(i.X))||1;if(n.wait-=t,!i.riding||!e.riding||r.length()>4.5){i.attack=null;return}n.wait<=0&&(i.attack=null,i.tryKick(o),i.kickCooldown=1.7+Math.random()*2)}#n(t,e){let i=this.racer,n=null,r=1e9;for(let c of t){if(c===i||!c.riding)continue;let h=c.dist-i.dist;if(h>-4&&h<16){let u=Math.abs(h)+Math.random()*6-(c.isPlayer?3:0);u<r&&(r=u,n=c)}}this.hunting=!!n&&Math.random()<this.aggression,this.want=at(this.want+(Math.random()-.5)*5,-11,11);let o=e.world.ramps.find(c=>{let u=((c.s-i.dist)%e.course.length+e.course.length)%e.course.length;return u>20&&u<90});if(o&&this.seed%2===0&&(this.want=o.lane),n){let c=n.courseIndex,h=e.course.points[c],u=e.course.tangents[c],d=(n.pos.x-h.x)*u.z-(n.pos.z-h.z)*u.x,f=Math.sign(this.lane-d)||1;this.want=at(d+f*(this.hunting?1.9:3.6),-13,13)}o&&Math.abs(this.want-o.lane)>2.2&&Math.abs(this.want-o.lane)<o.W/2+2&&(this.want=o.lane+(Math.sign(this.want-o.lane)||1)*(Math.abs(this.want-o.lane)<3.2?2:o.W/2+2));let{length:a}=e.course,l=e.world.lilies.find(c=>(c.s-i.dist%a+a)%a<75);if(l&&Math.abs(this.want-l.lane)<l.radius+2&&(this.want=l.lane-Math.sign(l.lane)*(l.radius+2)),e.racing&&i.kickCooldown<=0&&!i.attack&&e.raceTime>5){let c=i.findTarget(t,0,2.7);if(c&&Math.random()<this.aggression*e.difficulty.aggression){if(c.isPlayer){c.attacker()||(i.attack={target:c,wait:e.difficulty.windup});return}i.tryKick(Math.sign(na.subVectors(c.pos,i.pos).dot(i.X))||1),i.kickCooldown=1.7+Math.random()*2}}}};var cd=s=>`music/${encodeURIComponent(s)}`,kM=[8,16,32,64,128,256],zM=60,HM=200;function Rm(s,t=.015){let e=null,i=t;for(let n of kM){let r=Math.round(n*60/s),o=n*60/r;r>=zM&&r<=HM&&Math.abs(o-s)<i&&(e={beats:n,seconds:o},i=Math.abs(o-s))}return e}function Cm(s,t,e){let i=Rm(t);if(!i)return null;let n=t*4/i.beats;return Math.ceil((s+e)/n)*n-s}function Pm(s,t=.01,e=.1){let i=Array.from({length:s.numberOfChannels},(f,p)=>s.getChannelData(p)),n=f=>i.every(p=>Math.abs(p[f])<t),r=Math.min(Math.round(e*s.sampleRate),s.length>>2),o=0,a=s.length;for(;o<r&&n(o);)o++;for(;s.length-a<r&&n(a-1);)a--;let l=o/s.sampleRate,c=s.length/s.sampleRate,h=a/s.sampleRate-l,u=Math.min(Rm(h)?.seconds??h,c),d=Math.min(l,c-u);return{from:d,to:d+u}}function Im(s,t){let e=[...s];for(let i=e.length-1;i>0;i--){let n=Math.floor(Math.random()*(i+1));[e[i],e[n]]=[e[n],e[i]]}return e.length>1&&e[0]===t&&e.push(e.shift()),e}var Lm=380,VM=1,GM=1.4,hd=class{#t=null;#n=0;#e=0;constructor(t,e,i){Object.assign(this,{ctx:t,out:e,buffer:i},Pm(i))}get paused(){return!this.#t}async play(){if(this.#t)return;let t=this.#t=this.ctx.createBufferSource();Object.assign(t,{buffer:this.buffer,loop:!0,loopStart:this.from,loopEnd:this.to}),t.connect(this.out),this.#e=this.ctx.currentTime,t.start(0,this.from+this.#n)}get position(){return(this.#n+(this.#t?this.ctx.currentTime-this.#e:0))%(this.to-this.from)}nextBar(t){return this.#t?Cm(this.position,this.to-this.from,t):null}pause(){this.#t&&(this.#n=this.position,this.#t.stop(),this.#t.disconnect(),this.#t=null)}},Fc=class{#t=Array.isArray(window.SURF_SONGS)?[...window.SURF_SONGS]:[];#n=[];#e=null;#i=null;#o=null;#a=null;#s=null;#r=null;#l=null;#c=null;#h=0;#u=!1;get ready(){return this.#t.length>0}start(t,e){if(!this.#e){this.#e=t;for(let i of["pointerup","keydown"])addEventListener(i,()=>{this.#u=!1});document.addEventListener("visibilitychange",()=>{document.hidden&&this.#s?.pause()}),location.protocol!=="file:"&&(this.#i=t.createGain(),this.#o=t.createBiquadFilter(),this.#a=t.createGain(),this.#o.type="lowpass",this.#o.frequency.value=t.sampleRate/2,this.#i.connect(this.#o).connect(this.#a).connect(t.destination),this.#a.connect(e)),this.setLevel(this.#h)}}newRace(){this.#s?.pause(),this.#s=null,this.#d(),!(!this.#e||!this.ready)&&(this.#n.length||(this.#n=Im(this.#t,this.current)),this.#c=this.current,this.current=this.#n.shift(),this.#i?this.#f(this.current):this.#p(this.current))}#d(){if(this.#o){for(let t of[this.#o.frequency,this.#a.gain])t.cancelScheduledValues(0);this.#o.frequency.value=this.#e.sampleRate/2,this.#a.gain.value=1}}finish(){let t=this.#s?.nextBar?.(VM)??GM;if(!this.#o)return t;let e=this.#e.currentTime,i=this.#e.sampleRate/2,{frequency:n}=this.#o,{gain:r}=this.#a;return this.#d(),n.setValueAtTime(i,e),n.exponentialRampToValueAtTime(Lm,e+.3),n.setValueAtTime(Lm,e+t-.6),n.exponentialRampToValueAtTime(1500,e+t-.02),n.setValueAtTime(i,e+t),r.setValueAtTime(1,e),r.linearRampToValueAtTime(.8,e+.3),r.setValueAtTime(.8,e+t-.12),r.linearRampToValueAtTime(.3,e+t-.02),r.setValueAtTime(1.35,e+t),r.linearRampToValueAtTime(1.15,e+t+3),t+(this.#e.outputLatency||0)}async#f(t){let e=this.#l?.name===t?this.#l:{name:t};this.#l=e;try{if(!e.buffer){let i=await fetch(cd(t));if(!i.ok)throw new Error("Song not found");e.buffer=await this.#e.decodeAudioData(await i.arrayBuffer())}}catch{this.#l===e&&!this.#s&&this.#p(t);return}this.#l===e&&!this.#s&&(this.#s=new hd(this.#e,this.#i,e.buffer))}#p(t){this.#r||(this.#r=Object.assign(new Audio,{loop:!0,onerror:()=>this.#m()}),this.#i&&this.#e.createMediaElementSource(this.#r).connect(this.#i)),this.#s=this.#r,this.#r.src=cd(t),this.setLevel(this.#h)}setLevel(t){this.#h=t,this.#i?this.#i.gain.value=t:this.#r&&(this.#r.volume=t)}play(t){!this.#s||!this.ready||t===!this.#s.paused||(t?!this.#u&&!document.hidden&&this.#s.play().catch(e=>{e.name==="NotAllowedError"&&(this.#u=!0)}):this.#s.pause())}#m(){if(this.#s!==this.#r)return;let t=this.current;console.warn(`Song skipped: ${t}`),this.#t=this.#t.filter(e=>e!==t),this.#n=this.#n.filter(e=>e!==t),this.current=this.#c,this.newRace()}};var WM=.68,Dm=.3,Nm=[.03,.036],XM=220,Fm=[2.2,.5],Uc=class{constructor(){this.muted=!1,this.musicOn=!0,this.volume=.7,this.musicVolume=1,this.songs=new Fc}setLevels(t,e){this.volume=t,this.musicVolume=e,this.musicGain&&(this.musicGain.gain.value=Dm*e),this.setMuted(this.muted)}start(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:this.volume;let i=e.createDynamicsCompressor();this.master.connect(i).connect(e.destination),this.effects=e.createGain(),this.duck=e.createGain();let n=[.54,1.31].map(u=>{let d=e.createBiquadFilter();return d.type="highpass",d.frequency.value=XM,d.Q.value=20*Math.log10(u),d});this.effects.connect(n[0]).connect(n[1]).connect(this.duck).connect(this.master);let r=this.#t(),o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=o.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=Math.random()*2-1;this.noise=o,this.engineGain=e.createGain(),this.engineGain.gain.value=0,this.engineFilter=e.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.Q.value=3;let l=e.createWaveShaper(),c=new Float32Array(257);for(let u=0;u<257;u++)c[u]=Math.tanh((u/128-1)*2.4);l.curve=c,this.osc=[["sawtooth",1,.3],["sawtooth",1.505,.16],["square",.5,.26]].map(([u,d,f])=>{let p=e.createOscillator(),v=e.createGain();return p.type=u,v.gain.value=f,p.connect(v).connect(l),p.start(),{o:p,ratio:d}}),l.connect(this.engineFilter).connect(this.engineGain).connect(this.effects);let h=(u,d,f)=>{let p=e.createBufferSource(),v=e.createBiquadFilter(),m=e.createGain();return p.buffer=o,p.loop=!0,v.type=u,v.frequency.value=d,v.Q.value=f,m.gain.value=0,p.connect(v).connect(m).connect(this.effects),p.start(),{f:v,g:m}};this.wash=h("bandpass",900,.5),this.sea=h("lowpass",420,.3),this.sea.g.gain.value=.09,this.musicGain=e.createGain(),this.musicGain.gain.value=Dm*this.musicVolume,this.musicGain.connect(this.master),this.musicGain.connect(r),this.stepIndex=0,this.nextStep=e.currentTime+.1,this.songs.start(e,r)}#t(){let t=this.ctx,e=r=>{let o=t.createWaveShaper();return o.curve=Float32Array.from({length:1025},(a,l)=>r(Math.abs(l/512-1))),o},[i,n]=[150,14].map(r=>{let o=t.createBiquadFilter();return o.type="lowpass",o.frequency.value=r,o});return i.connect(e(r=>r)).connect(n).connect(e(r=>-Math.min(r*Fm[0],Fm[1]))).connect(this.duck.gain),i}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:this.volume),this.songs.setLevel(t?0:this.volume*this.musicVolume*WM)}engine(t,e,i,n){if(!this.ctx)return;let r=this.ctx.currentTime,o=e*(i>.1?1:1.35),a=42+at(Math.abs(t)/32,0,1.4)*74+o*34+(n?22:0);this.osc.forEach(({o:l,ratio:c})=>l.frequency.setTargetAtTime(a*c,r,.07)),this.engineFilter.frequency.setTargetAtTime(260+o*1300+Math.abs(t)*22,r,.08),this.engineGain.gain.setTargetAtTime(Nm[0]+e*Nm[1],r,.08),this.wash.g.gain.setTargetAtTime(at(Math.abs(t)/34,0,1)*.13*i,r,.05),this.wash.f.frequency.setTargetAtTime(600+Math.abs(t)*38,r,.1)}#n(t,e,i,n="lowpass",r=.3){if(!this.ctx)return;let o=this.ctx,a=o.currentTime,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain();l.buffer=this.noise,c.type=n,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(t*r,a+e),h.gain.setValueAtTime(i,a),h.gain.exponentialRampToValueAtTime(.001,a+e),l.connect(c).connect(h).connect(this.effects),l.start(a,Math.random()),l.stop(a+e)}#e(t,e,i,n="sine",r=t,o=0,a=this.effects){if(!this.ctx)return;let l=this.ctx,c=o||l.currentTime,h=l.createOscillator(),u=l.createGain();h.type=n,h.frequency.setValueAtTime(t,c),h.frequency.exponentialRampToValueAtTime(r,c+e),u.gain.setValueAtTime(i,c),u.gain.exponentialRampToValueAtTime(.001,c+e),h.connect(u).connect(a),h.start(c),h.stop(c+e)}splash(t){this.#n(1500+t*900,.35+t*.5,.35*t,"lowpass",.2)}hit(t=1){this.#e(560,.13,.42*t,"triangle",240),this.#n(2600,.09,.55*t,"bandpass",.4)}bump(t=1){this.#e(380,.09,.3*t,"triangle",230),this.#n(1300,.1,.35*t)}pickup(){[880,1320,1760].forEach((t,e)=>setTimeout(()=>this.#e(t,.14,.16,"triangle"),e*45))}whoosh(){this.#n(500,.2,.25,"bandpass",3.5)}ko(){[523,659,784,1047].forEach((t,e)=>setTimeout(()=>this.#e(t,.22,.2,"square"),e*65))}finish(){this.#e(900,1.1,.22,"triangle",240),this.#n(3800,1.1,.4,"lowpass",.05)}slam(){this.#e(620,.45,.4,"triangle",230),this.#n(5200,1.5,.35,"highpass",.7),this.#n(900,.25,.6)}warn(){this.#n(5200,.07,.4,"bandpass",.9),setTimeout(()=>this.#n(6400,.07,.4,"bandpass",.9),90)}release(t){this.#n(700,t?.55:.3,t?.5:.3,"bandpass",5)}beep(t){this.#e(t?1046:523,t?.7:.2,.3,"square")}music(t){if(!this.ctx)return;let e=this.ctx,i=60/164/2;for(this.nextStep<e.currentTime-.3&&(this.nextStep=e.currentTime+.05);this.nextStep<e.currentTime+.12;){let n=this.stepIndex++,r=this.nextStep,o=n%8,a=Math.floor(n/8)%16;if(this.nextStep+=i,!t||!this.musicOn||this.songs.ready)continue;let l=[40,40,45,40,43,45,40,47,40,40,45,40,48,47,43,40][a],c=d=>440*Math.pow(2,(d-69)/12),h=this.musicGain;(o===0||o===3||o===4)&&this.#e(130,.16,1,"sine",45,r,h),(o===2||o===6||o===5)&&this.#i(r,.13,.55,1700),this.#i(r,.035,o%2?.16:.28,7500),this.#e(c(l+[0,0,7,0,10,7,12,7][o]-12),i*.95,.75,"triangle",c(l+[0,0,7,0,10,7,12,7][o]-12),r,h);let u=[12,12,15,17,19,17,15,12,10,12,15,12,19,22,19,15][(n+a*3)%16];if(a%8>1)for(let d of[0,.5])this.#e(c(l+u+12),i*.45,.17,"sawtooth",c(l+u+12),r+d*i,h)}}#i(t,e,i,n){let r=this.ctx,o=r.createBufferSource(),a=r.createBiquadFilter(),l=r.createGain();o.buffer=this.noise,a.type="highpass",a.frequency.value=n,l.gain.setValueAtTime(i,t),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(a).connect(l).connect(this.musicGain),o.start(t,Math.random()),o.stop(t+e)}};var Um={Lap:"Vuelta",Time:"Tiempo","Knocked off":"Derribos",Kick:"Patada",Counter:"Contra",Drift:"Derrape",Boost:"Turbo",Balance:"Equilibrio",Brake:"Freno",Go:"Gas",YOU:"T\xDA",Pause:"Pausa",Steering:"Direcci\xF3n","Climbing back on":"Volviendo a subir","Wrong way":"Sentido contrario","Off course":"Fuera de la pista","Shortcut. Back to where you left":"Atajo. Vuelves a donde saliste","GO!":"\xA1YA!","Final lap":"\xDAltima vuelta","Lap {0}":"Vuelta {0}","You take the lead":"Vas en cabeza",Perfect:"Perfecta","Countered!":"\xA1Contraataque!","{0} is in the water":"{0} est\xE1 en el agua","{0} got you. Get even for extra boost":"{0} te derrib\xF3. V\xE9ngate y gana m\xE1s turbo",Wipeout:"Al agua","{0} countered you":"{0} contraatac\xF3","{0} dodged. Kick when level":"{0} esquiv\xF3. Patea cuando vayan a la par","Held too long":"Demasiado tiempo",Dodged:"Esquiv\xF3","Tilt is blocked, use the arrows":"La inclinaci\xF3n est\xE1 bloqueada, usa las flechas","{0} ms, slowest {1} ms":"{0} ms, el m\xE1s lento {1} ms","Perfect kick":"Patada perfecta","Knock-off":"Derribo",Payback:"Venganza",Dodge:"Esquiva","Close pass":"Pase rozando","Buoy shave":"Roce de boya","Boost cell":"Celda de turbo","Sky cell":"Celda a\xE9rea","Big air":"Gran salto",Sideflip:"Giro lateral",Slipstream:"Rebufo","Perfect drift":"Derrape perfecto","Island Bay":"Bah\xEDa de las Islas","Canal City":"Ciudad de los Canales","Cypress Swamp":"Pantano de los Cipreses","Next stop: {0}\u2026":"Pr\xF3xima parada: {0}\u2026","Filling the ocean\u2026":"Llenando el oc\xE9ano\u2026","Surf Rage needs WebGL 2. Turn on hardware acceleration in your browser settings, then reload.":"Surf Rage necesita WebGL 2. Activa la aceleraci\xF3n por hardware en los ajustes del navegador y recarga la p\xE1gina.","Eight water bikes, three laps, no rules. Kick your rivals into the sea and cross the line first.":"Ocho motos de agua, tres vueltas, ninguna regla. Tira a tus rivales al mar a patadas y cruza la meta primero.","Tilt the phone to steer.":"Inclina el tel\xE9fono para girar.","Hold Go to ride.":"Mant\xE9n Gas para avanzar.","Kick hits the nearest rival.":"Patada golpea al rival m\xE1s cercano.","Tap Go twice and hold to boost.":"Toca Gas dos veces y mant\xE9n para usar el turbo.","Hold Boost to spend what you earn.":"Mant\xE9n Turbo para gastar lo que ganas.","2 taps: Boost":"2 toques: Turbo","Your colours":"Tus colores","Your rider":"Tu piloto",Woman:"Mujer",Man:"Hombre",Rivals:"Rivales",Easy:"F\xE1cil",Normal:"Normal",Hard:"Dif\xEDcil","Start race":"Correr","Race friends":"Con amigos",Settings:"Ajustes",Ride:"Conducir","Kick left, right":"Patada izq., der.","Kick nearest":"Patada al rival",Space:"Espacio","Camera, FPS":"C\xE1mara, FPS","Change look":"Cambiar imagen","Sound, music":"Sonido, m\xFAsica",Language:"Idioma","Phone controls":"Controles del tel\xE9fono",Look:"Imagen","The film looks have natural colours, haze and a little grain. N64 has simple graphics of its own, whatever the quality.":"Las im\xE1genes de cine tienen colores naturales, bruma y un poco de grano. N64 usa sus propios gr\xE1ficos sencillos, sea cual sea la calidad.","Adjusting\u2026":"Ajustando\u2026","Sharpness {0}%":"Nitidez {0} %",Quality:"Calidad","Auto lowers quality until the race runs smoothly. Ultra and Extreme are for a dedicated graphics card.":"Auto baja la calidad hasta que la carrera va fluida. Ultra y Extrema son para tarjetas gr\xE1ficas dedicadas.",Graphics:"Gr\xE1ficos","Effects and display":"Efectos y pantalla","Uses the nearest rate that fits your screen evenly. Lower keeps a phone cooler.":"Usa la velocidad m\xE1s cercana que encaja con tu pantalla. M\xE1s baja calienta menos el tel\xE9fono.","Camera and sound":"C\xE1mara y sonido",Done:"Listo",Bright:"Brillante","Film day":"Cine de d\xEDa","Film sunset":"Cine al atardecer",Auto:"Auto",Off:"No",Lowest:"M\xEDnima",Low:"Baja",Medium:"Media",High:"Alta",Ultra:"Ultra",Extreme:"Extrema",Resolution:"Resoluci\xF3n","100% (native)":"100% (nativa)",Antialiasing:"Suavizado de bordes","Water reflections":"Reflejos del agua","Wave detail":"Detalle de las olas","Bikes and riders":"Motos y pilotos",Shadows:"Sombras",Spray:"Salpicaduras","Plants and rocks":"Plantas y rocas",Glow:"Resplandor","Water on the lens":"Agua en la lente","Speed blur":"Desenfoque de velocidad","Camera shake":"Vibraci\xF3n de la c\xE1mara","Hold frame rate":"Mantener los fps","FPS counter":"Contador de FPS","Frame limit":"L\xEDmite de fps","No limit":"Sin l\xEDmite","Left and right buttons":"Botones de flechas",Joystick:"Joystick","Tilt the phone":"Inclinar el tel\xE9fono",Speed:"Velocidad","Hold Go to ride":"Mantener Gas","Rides by itself":"Avanza sola","Field of view":"Campo de visi\xF3n",Volume:"Volumen",Music:"M\xFAsica","Tilt for full turn":"Inclinaci\xF3n para giro total","Getting the tracks ready\u2026":"Preparando las pistas\u2026","Connecting\u2026":"Conectando\u2026",Ready:"Listo","Not ready":"No listo",Racing:"En carrera",Cancel:"Cancelar",You:"T\xFA","{0} of {1} riders":"{0} de {1} pilotos","Your nickname":"Tu apodo","Send your friends this link:":"Env\xEDa este enlace a tus amigos:","On the other devices, join the same Wi-Fi and open:":"En los otros dispositivos, con\xE9ctate al mismo Wi-Fi y abre:","Press Ready when everyone you are waiting for is here.":"Pulsa Listo cuando est\xE9n todos los que esperas.","Waiting for the others\u2026":"Esperando a los dem\xE1s\u2026","The race starts in {0} s.":"La carrera empieza en {0} s.","Turn voice on":"Activar voz","Turn voice off":"Quitar voz","Allow the microphone\u2026":"Permite el micr\xF3fono\u2026",Mute:"Silenciar",Unmute:"Activar micr\xF3fono","No microphone. Allow it in the browser":"Sin micr\xF3fono. Perm\xEDtelo en el navegador","No voice connection with {0}. Another network may help.":"Sin conexi\xF3n de voz con {0}. Prueba con otra red.","Everyone here with voice on hears you. In the race, only those close by. Headphones prevent echo.":"Te oyen todos los que tienen la voz activada. En la carrera, solo los que est\xE1n cerca. Con auriculares no hay eco.","Talk to your friends, louder the closer you ride. Your microphone is off.":"Habla con tus amigos: se oye m\xE1s fuerte cuanto m\xE1s cerca van. Tu micr\xF3fono est\xE1 apagado.","Everyone is ready. Here we go!":"Todos listos. \xA1All\xE1 vamos!","Waiting for the current race to end.":"Esperando a que termine la carrera actual.","Four riders are already here. Try again later.":"Ya hay cuatro pilotos. Int\xE9ntalo m\xE1s tarde.","The race server stopped answering.":"El servidor de la carrera dej\xF3 de responder.",'This needs the race server. Run "npm run friends" in the game folder, then open the address it prints on every device.':'Esto necesita el servidor de carreras. Ejecuta "npm run friends" en la carpeta del juego y abre en cada dispositivo la direcci\xF3n que muestra.',"{0} left. The computer takes over":"{0} se fue. Sigue la computadora","Connection lost. The computer takes over":"Conexi\xF3n perdida. Sigue la computadora","Added delay, for testing":"Retraso a\xF1adido, para pruebas",None:"Nada",Rough:"Mala red","Milliseconds added to every reply, for every rider. Rough adds sudden stalls, like a weak phone signal.":"Milisegundos a\xF1adidos a cada respuesta, para todos los pilotos. Mala red a\xF1ade cortes repentinos, como una se\xF1al d\xE9bil.","Back to menu":"Volver al men\xFA",Finish:"Meta","Race again":"Otra vez",Results:"Resultados",Menu:"Men\xFA","You won":"\xA1Ganaste!","You finished {0}":"Terminaste {0}","{0} knocked off":"Derribos: {0}","On the podium":"En el podio","of {0} riders":"de {0} pilotos","Still racing":"En carrera",Paused:"Pausa",Resume:"Seguir","Quit race":"Salir","Ways to earn boost":"C\xF3mo ganar turbo","Kick rivals, and knock them off for more":"Patea a los rivales, y derr\xEDbalos para ganar m\xE1s","Get even with whoever hit you last":"V\xE9ngate del \xFAltimo que te golpe\xF3","Kick when level with a rival: the Kick sign turns gold":"Patea cuando vayas a la par de un rival: Patada se pone dorada","Counter: kick back when the sign turns red":"Contra: devuelve la patada cuando la se\xF1al se pone roja","Drift: hold a hard turn, and steer out while the circle is gold":"Derrape: mant\xE9n un giro fuerte y endereza cuando el c\xEDrculo est\xE9 dorado","Dodge a kick or pass a rival closely":"Esquiva una patada o adelanta rozando a un rival","Ride in a rival\u2019s slipstream":"Aprovecha el rebufo de un rival","Jump high, skim past buoys":"Salta alto, pasa rozando las boyas","Collect glowing cells, on the water and in the air":"Recoge celdas brillantes, en el agua y en el aire","Mix different moves quickly for up to double":"Combina jugadas distintas deprisa para ganar hasta el doble"};var ud={en:"English",es:"Espa\xF1ol"},Oc={en:{},es:Um},kr=new WeakMap,dd=Oc.en;function Bt(s,...t){return(dd[s]??s).replace(/\{(\d)\}/g,(e,i)=>t[i])}var Bc=s=>dd===Oc.en?["th","st","nd","rd"][s]||"th":"\xBA";function fd(s){dd=Oc[s]||Oc.en,document.documentElement.lang=s,qM()}function qM(){let s=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t=s.nextNode();t;t=s.nextNode()){if(!t.data.trim()||t.parentNode.nodeName==="SCRIPT")continue;kr.has(t)||kr.set(t,t.data);let e=kr.get(t),i=e.trim(),n=e.replace(i,()=>Bt(i));t.data!==n&&(t.data=n)}for(let t of document.querySelectorAll("[aria-label]"))kr.has(t)||kr.set(t,t.ariaLabel),t.ariaLabel=Bt(kr.get(t))}function ge(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ue;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Om(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let p=Om(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Om(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?gi:h.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qe(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var zm=new Float64Array(1),Bm=new Int32Array(zm.buffer);function Hm(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e=s.getIndex(),i=Object.values(s.attributes),n=0;for(let _ of i)n+=_.itemSize;let r=i.length>0?i[0].count:0,o=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,h=new Float64Array(r*n),u=0;for(let _ of i){let x=_.itemSize;for(let S=0;S<r;S++)for(let E=0;E<x;E++){let w=Math.trunc(_.getComponent(S,E)*l+c)+0;h[S*n+u+E]=w===w?w:.5}u+=x}let d=1;for(;d<r*2;)d<<=1;let f=d-1,p=new Uint32Array(d).fill(4294967295),v=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(o),y=0;for(let _=0;_<o;_++){let x=e?e.getX(_):_,S=v[x];if(S===4294967295){let E=x*n,w=-2128831035;for(let D=0;D<n;D++)zm[0]=h[E+D],w^=Bm[0]^Bm[1],w=Math.imul(w,2654435761),w^=w>>>16;w=Math.imul(w,2246822507),w^=w>>>13,w=Math.imul(w,3266489909),w^=w>>>16;let I=w&f;for(;;){let D=p[I];if(D===4294967295){m[y]=x,S=y++,p[I]=x;break}let L=D*n,F=!0;for(let O=0;O<n;O++)if(h[L+O]!==h[E+O]){F=!1;break}if(F){S=v[D];break}I=I+1&f}v[x]=S}g[_]=S}let b=m.subarray(0,y),M=new Map,A=s.clone();for(let _ in s.attributes)A.setAttribute(_,km(s.attributes[_],b,M));for(let _ in s.morphAttributes)A.morphAttributes[_]=s.morphAttributes[_].map(x=>km(x,b,M));return A.setIndex(y>65535?new Cs(g.buffer,1):new Rs(g,1)),A}function km(s,t,e=new Map){let i=s.isInterleavedBufferAttribute,n=i?s.data:s,r=i?n.stride:s.itemSize,o=i?e.get(n):void 0;if(o===void 0){let l=new n.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=n.array[t[c]*r+h];o=i?new n.constructor(l,r,n.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),o.setUsage(n.usage),i&&e.set(n,o)}let a=i?new s.constructor(o,s.itemSize,s.offset,s.normalized):o;return a.name=s.name,i||(a.gpuType=s.gpuType),a}var pd={kick:[5,"Kick"],perfect:[8,"Perfect kick"],counter:[10,"Counter"],ko:[32,"Knock-off"],payback:[22,"Payback"],dodge:[15,"Dodge"],pass:[9,"Close pass"],buoy:[7,"Buoy shave"],cell:[16,"Boost cell"],skyCell:[26,"Sky cell"],air:[0,"Big air"],flip:[20,"Sideflip"],draft:[5,"Slipstream"],drift:[7,"Drift"],perfectDrift:[14,"Perfect drift"]},YM=5,$M=12,ZM=[[19,4],[33,9.5]],Vm={water:[2.1,2],sky:[2.4,2.4]},zr=new C,kc=class{constructor(t){this.game=t,this.reset()}reset(){this.chain=[],this.comboLeft=0,this.draftTime=0,this.grudge=null,this.rivals=new Map,this.buoyWait=0,this.touched=0}earn(t,e=pd[t][0]){let i=this.game.player;if(this.game.state!=="race")return;this.chain.includes(t)||(this.chain.push(t),this.comboLeft=YM);let n=Math.min(1+(this.chain.length-1)*.25,2),r=Math.round(e*n);i.boost=Math.min(i.boost+r,100),this.game.hud.earned(Bt(pd[t][1]),r,n)}onEvent(t){let e=this.game.player;if(t.type==="hit")t.racer===e&&this.earn(t.grade==="perfect"?"perfect":"kick"),t.target===e&&(this.grudge=t.racer);else if(t.type==="counter")t.racer===e?this.earn("counter"):t.target===e&&(this.grudge=t.racer);else if(t.type==="flip")t.racer===e&&this.earn("flip",pd.flip[0]*t.turns);else if(t.type==="drift")this.earn(t.full?"perfectDrift":"drift");else if(t.type==="ko"&&t.racer===e)this.earn("ko"),this.grudge===t.target&&(this.earn("payback"),this.grudge=null);else if(t.type==="ko"&&t.target===e&&t.racer)this.grudge=t.racer;else if(t.type==="miss"&&t.racer!==e&&e.riding){zr.subVectors(e.pos,t.racer.pos);let i=zr.dot(t.racer.X)*t.side;i>0&&i<4.2&&Math.abs(zr.dot(t.racer.Z))<3.2&&this.earn("dodge")}else(t.type==="bump"||t.type==="buoy")&&(t.racer===e||t.target===e)&&(this.touched=.7)}update(t){let{player:e,racers:i,world:n}=this.game;if(this.comboLeft-=t,this.buoyWait-=t,this.touched-=t,this.comboLeft<=0&&(this.chain.length=0),this.game.state!=="race"||!e.riding){this.draftTime=0;return}let r=!1;for(let o of i){if(o===e)continue;zr.subVectors(o.pos,e.pos);let a=zr.dot(e.Z),l=Math.abs(zr.dot(e.X)),c=this.rivals.get(o)||{ahead:a,wait:0};a>2.5&&a<13&&l<1.9&&e.speed>14&&o.speed>12&&(r=!0),c.wait-=t,c.ahead>0&&a<=0&&l<2.6&&e.speed-o.speed>1.5&&o.riding&&c.wait<=0&&this.touched<=0&&(this.earn("pass"),c.wait=5),c.ahead=a,this.rivals.set(o,c)}if(this.draftTime=r?this.draftTime+t:0,this.draftTime>.7&&(this.draftTime-=.7,this.earn("draft")),this.buoyWait<=0&&this.touched<=0&&e.speed>15)for(let o of n.buoys){let a=o.x+o.ox-e.pos.x,l=o.z+o.oz-e.pos.z;if(!(a*a+l*l>7.5||a*e.Z.x+l*e.Z.z>0)){this.earn("buoy"),this.buoyWait=2;break}}}},zc=class{constructor(t,e,i,n,r){this.ocean=i,this.cells=[];let o=(l,c,h)=>{let u=e.at(l,c);this.cells.push({x:u.x,z:u.z,lift:h,y:0,wait:0,size:1})};for(let[l,c,h]of r)for(let u=0;u<4;u++)o(l*e.length+u*13,c+u*h,0);for(let l of n)for(let[c,h]of ZM)this.cells.push({x:l.x+l.tx*c,z:l.z+l.tz*c,lift:h,y:0,wait:0,size:1});let a=ge([new Bo(.42).scale(.75,1.35,.75).toNonIndexed(),new Fs(.82,.085,6,24).toNonIndexed()]);this.mesh=new pi(a,new xe({color:"#ffe23d",emissive:"#ffb300",emissiveIntensity:1.5,roughness:.25}),this.cells.length),this.mesh.frustumCulled=!1,this.object=new Be,t.add(this.mesh)}update(t,e,i,n){this.cells.forEach((r,o)=>{r.wait=Math.max(r.wait-e,0),r.y=this.ocean.height(r.x,r.z,t)+1.15+r.lift+Math.sin(t*2+o)*.12;let a=i.pos.y+.7-r.y,[l,c]=r.lift?Vm.sky:Vm.water;r.wait===0&&i.riding&&(i.pos.x-r.x)**2+(i.pos.z-r.z)**2<l*l&&Math.abs(a)<c&&(r.wait=$M,n(r)),r.size+=((r.wait>0?0:1)-r.size)*Math.min(e*9,1);let h=this.object;h.position.set(r.x,r.y,r.z),h.rotation.y=t*1.8+o,h.scale.setScalar(Math.max(r.size,.001)*(r.lift?1.3:1)),h.updateMatrix(),this.mesh.setMatrixAt(o,h.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}reset(){for(let t of this.cells)t.wait=0}};function Hc(s,t=8){let e=[];return s.forEach(([i,n,r],o)=>{let[a,l]=s.at(o-1),[c,h]=s[(o+1)%s.length],u=Math.atan2(n-l,i-a),d=Math.atan2(h-n,c-i),f=Math.atan2(Math.sin(d-u),Math.cos(d-u));if(!r||Math.abs(f)<.01){e.push([i,n]);return}let p=Math.sign(f),v=r*Math.tan(Math.abs(f)/2),m=Math.max(Math.round(r*Math.abs(f)/t),2),g=i-Math.cos(u)*v-Math.sin(u)*r*p,y=n-Math.sin(u)*v+Math.cos(u)*r*p;for(let b=0;b<=m;b++){let M=u+f*b/m;e.push([g+Math.sin(M)*r*p,y-Math.cos(M)*r*p])}}),e}var kn=[{name:"Island Bay",points:Hc([[0,-262,0],[225,-262,38],[248,-132,32],[140,-74,32],[192,44,34],[-45,150,34],[-72,38,32],[-245,5,36],[-218,-160,60],[-140,-262,60]]),ramps:[[.055,5],[.43,-5],[.64,5],[.945,-4]],cells:[[.17,-7,3],[.325,6,-3],[.49,-2,4],[.565,7,-4],[.76,-8,3],[.845,5,-3]],islands:[[30,-110,130,34],[205,115,100,32],[-20,330,130,44],[-160,-60,120,52],[430,-270,150,70],[-30,-430,150,42],[-420,200,170,85],[340,330,170,62],[-210,400,140,48],[420,20,110,38],[-470,-200,150,66],[170,-430,100,30]],balloons:[[60,62,-60],[-160,85,20],[260,95,190],[-330,75,-210],[90,110,260],[380,80,-140],[-60,120,-330]]},{name:"Canal City",city:!0,points:Hc([[0,-250,0],[225,-250,38],[225,-112,32],[118,-112,32],[118,28,32],[-20,62,32],[-20,188,34],[-242,188,40],[-230,-70,60],[-140,-250,34]]),ramps:[[.045,-5],[.69,-4],[.815,5],[.955,-4]],cells:[[.165,7,-4],[.24,-7,3],[.39,5,-3],[.485,-6,4],[.545,6,-3],[.64,-4,3]],islands:[],bridges:[.18,.325,.48,.58],bay:[40,-520,235],wheel:[345,-262],balloons:[[120,150,-90],[-330,170,60],[330,160,160],[-60,190,330]]},{name:"Cypress Swamp",swamp:!0,swell:.3,points:Hc([[0,-221,0],[170,-221,36],[189,-120,32],[97,-87,30],[115,0,30],[198,32,32],[175,138,36],[55,152,32],[32,60,32],[-64,46,32],[-83,147,34],[-198,120,36],[-161,-14,40],[-216,-120,40],[-138,-221,45]]),ramps:[[.94,-5],[.968,6]],cells:[[.137,-9,3],[.297,6,-3],[.43,-7,3],[.55,6,-3],[.685,-4,4],[.815,6,-3]],islands:[],balloons:[],lilies:[[.218,-10,7],[.322,9,8],[.455,8,8],[.565,-9,7],[.66,-10,8],[.7,9,7],[.765,-8,7],[.852,8,8]],cabins:[[.02,33],[.075,-34],[.13,34],[.235,33],[.345,-34],[.41,34],[.53,-34],[.65,34],[.735,34],[.8,-34],[.89,34],[.965,33],[.985,-34]]}],as=19;function md(s,t=kn.length){let[e,i]=s.slice(-2),n=Math.floor(Math.random()*t);return n===e&&n===i?(n+1)%t:n}var Gm=s=>at((1-s)/.45,0,1),Vc=new C;function Gc(s,t){return Vc.copy(s).project(t),Vc.z>1?null:[(Vc.x+1)*innerWidth/2,(1-Vc.y)*innerHeight/2]}function Wm(s,t){let e=Math.tan(s*Math.PI/360)*(1+.38*t);return Math.min(Math.atan(e)*360/Math.PI,Math.max(s,100))}var sa=()=>navigator.maxTouchPoints>0&&matchMedia("(hover: none) and (pointer: coarse)").matches;function Xm(s,t,e){let i=Math.PI/180,n=s*i,r=t*i,o=e*i,a=-Math.cos(n)*Math.sin(r),l=Math.sin(n);return Math.asin(Math.min(Math.max(a*Math.cos(o)-l*Math.sin(o),-1),1))/i}var qm=()=>screen.orientation?.angle??window.orientation??0;async function Ym(s){try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),s?await screen.orientation?.lock?.(innerHeight>innerWidth?"portrait":"landscape"):screen.orientation?.unlock?.()}catch{}}var $m=(s=14)=>new Promise(t=>{let e=[],i=0,n=()=>t(e.length>4?e.sort((a,l)=>a-l)[e.length>>1]:1e3/60),r=setTimeout(n,600),o=a=>{i&&e.push(a-i),i=a,e.length<s?requestAnimationFrame(o):(clearTimeout(r),n())};requestAnimationFrame(o)});var KM={0:0,60:10,40:21.5,30:29},gd=s=>KM[s]??0,Zm=(s,t)=>t*Math.max(Math.ceil(gd(s)/t),1);function ls(s){try{return JSON.parse(localStorage.getItem(s))||{}}catch{return{}}}function cs(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}var Km={perfect:.55,fair:1.35},xd={perfect:1.4,counter:1.4,fair:.75,poor:.4},Qm=24,Wc=s=>Math.abs(s)<Km.perfect?"perfect":Math.abs(s)<Km.fair?"fair":"poor",bn={slide:.25,full:.85,lost:1.7},Jm=.4,jm=[.35,1.05],Xc=s=>Math.min(Math.max((s-bn.slide)/(bn.full-bn.slide),0),1),t0=s=>s>bn.lost-.3?"late":s>=bn.full?"full":"charging",e0=s=>s<Jm?0:s<1?jm[0]+(s-Jm)*.4:jm[1];var i0=[12,150],vd=8,ye=s=>document.getElementById(s),qc=class{#t=new C;constructor(){this.map=ye("map"),this.g=this.map.getContext("2d"),this.bases=new Map,this.cache={},this.tags=[]}refresh(){this.cache={}}setTrack(t,e){this.course=t,this.bases.has(t)||this.bases.set(t,this.#e(e)),this.base=this.bases.get(t)}#n(t,e){let i=this.map.width/840;return[this.map.width/2-(t+10)*i,this.map.height/2-(e-30)*i]}#e(t){let e=document.createElement("canvas"),i=e.width=e.height=this.map.width,n=e.getContext("2d"),r=n.createImageData(i,i),o=840/i;for(let a=0,l=0;a<i;a++)for(let c=0;c<i;c++,l+=4){let h=t.heightAt((i/2-c)*o-10,(i/2-a)*o+30),u=t.track.city&&h>0?[158,172,186,235]:t.track.swamp&&h>-3.5?[84,112,58,170]:h>4?[92,200,84,235]:h>0?[255,224,150,235]:[0,60,90,0];r.data.set(u,l)}n.putImageData(r,0,0),n.lineJoin="round";for(let[a,l]of[[11,"rgba(6,24,38,.55)"],[6,"#fff"]])n.beginPath(),n.lineWidth=a,n.strokeStyle=l,this.course.points.forEach((c,h)=>{h%6===0&&n[h?"lineTo":"moveTo"](...this.#n(c.x,c.z))}),n.closePath(),n.stroke();return e}#i(t,e){this.cache[t]!==e&&(this.cache[t]=e,ye(t).textContent=e)}#o(t,e){let i=Math.round(Math.max(e,0)*2)/200;this.cache[t]!==i&&(this.cache[t]=i,ye(t).style.transform=`scaleX(${i})`)}update(t){let e=t.player,i=t.order;this.#i("pos",String(i.indexOf(e)+1)),this.#i("posOf",`${Bc(i.indexOf(e)+1)} / ${i.length}`),this.#i("lap",`${Math.min(e.lap,t.laps)}/${t.laps}`),this.#i("time",Dc(t.raceTime).slice(0,-1)),this.#i("speed",String(Math.round(Math.abs(e.speed)*3.6))),this.#o("boost",e.boost),this.#o("balance",e.balance),ye("balanceRow").classList.toggle("danger",e.balance<40),this.#i("kos",String(e.kos));let n=t.state!=="race"?"":e.state==="fallen"?"Climbing back on":e.wrongWay?"Wrong way":"";this.#i("warn",Bt(n));let r=e.offCourseLeft,o=ye("offCourse");o.classList.toggle("on",r!==null&&!n),r!==null&&(o.classList.toggle("late",r<1/3),ye("offCourseFill").style.strokeDashoffset=(1-r).toFixed(3));let a=t.state==="race"&&e.riding&&e.findTarget(t.racers,1),l=t.state==="race"&&e.riding&&e.findTarget(t.racers,-1),c=m=>!!m&&Wc(m.pos.clone().sub(e.pos).dot(e.Z))==="perfect",h=t.state==="race"&&e.riding?e.attacker():null,u=h?e.sideOf(h):0,d=e.kickCooldown<=0,f=m=>Bt(m?"Counter":"Kick");for(let[m,g,y]of[["kickL",a,1],["kickR",l,-1]]){let{classList:b}=ye(m);b.toggle("on",!!g||u===y),b.toggle("level",d&&!u&&c(g)),b.toggle("threat",u===y)}let p=ye("touchKick").classList;p.toggle("ready",!!(a||l||u)),p.toggle("level",d&&!u&&c(e.findTarget(t.racers,0))),p.toggle("threat",!!u),this.#i("touchKick",f(u)),this.#i("kickTextL",f(u===1)),this.#i("kickTextR",f(u===-1));for(let m of["touchBoost","touchGo"])ye(m).classList.toggle("ready",e.boost>vd);this.tick=(this.tick||0)+1,this.tick%4===0&&this.#r(t);let v=i.map(m=>m.index+m.color+m.name).join();this.tick%12===0&&this.cache.board!==v&&(this.cache.board=v,ye("board").replaceChildren(...i.map((m,g)=>{let y=document.createElement("li"),b=document.createElement("i");return b.style.background=m.color,y.className=m.isPlayer?"me":"",y.append(`${g+1}`,b,m.isPlayer?Bt("YOU"):m.name),y})))}setTags(t){this.tags=t.map(({racer:e,name:i})=>{let n=document.createElement("b");return n.textContent=i,n.style.setProperty("--bike",e.color),{racer:e,el:n}}),ye("tags").replaceChildren(...this.tags.map(e=>e.el))}follow({player:t,camera:e}){for(let{racer:i,el:n}of this.tags){let r=i.state==="fallen",o=i.view.distanceTo(e.position),a=o<i0[1]&&Gc(this.#t.copy(r?i.rider.center:i.view).setY((r?i.rider.center.y:i.view.y)+(r?.8:1.75)),e);n.hidden=!a,a&&(n.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px) translate(-50%,-100%) scale(${Math.min(Math.max(i0[0]/o,.7),1).toFixed(2)})`)}this.#a(t,e),this.#s(t,e)}#a(t,e){let{held:i}=t.drift,n=ye("drift"),r=i>bn.slide&&Gc(this.#t.copy(t.view).setY(t.view.y+1.35),e);n.classList.toggle("on",!!r),r&&(n.dataset.stage=t0(i),n.style.transform=`translate(${(r[0]+34).toFixed(1)}px,${r[1].toFixed(1)}px) translateY(-50%)`,ye("driftFill").style.strokeDashoffset=(1-Xc(i)).toFixed(3))}#s(t,e){let i=ye("boostArc").classList,n=t.boosting&&t.burst<=0,r=t.riding&&(t.boost>vd||n)&&Gc(this.#t.copy(t.view).addScaledVector(t.Z,-1.7),e);i.toggle("on",!!r),i.toggle("using",!!r&&n),i.toggle("ready",t.boost>vd),r&&(ye("boostArc").style.transform=`translate(${r[0].toFixed(1)}px,${(r[1]+12).toFixed(1)}px) translateX(-50%)`,ye("boostFill").style.strokeDashoffset=(1-t.boost/100).toFixed(3))}#r(t){let e=this.g,i=this.map.width;e.clearRect(0,0,i,i),e.drawImage(this.base,0,0);for(let a of[...t.order].reverse()){if(a.isPlayer)continue;let[l,c]=this.#n(a.pos.x,a.pos.z);e.beginPath(),e.arc(l,c,7,0,7),e.fillStyle=a.color,e.fill(),e.lineWidth=2.5,e.strokeStyle="#06202f",e.stroke()}let n=t.player,[r,o]=this.#n(n.pos.x,n.pos.z);e.save(),e.translate(r,o),e.rotate(-Math.atan2(n.Z.x,n.Z.z)),e.beginPath(),e.moveTo(0,-15),e.lineTo(11,11),e.lineTo(0,5),e.lineTo(-11,11),e.closePath(),e.fillStyle=n.color,e.fill(),e.lineWidth=3.5,e.strokeStyle="#06202f",e.stroke(),e.restore()}earned(t,e,i){let n=document.createElement("div"),r=document.createElement("b");for(r.textContent=`+${e}`,n.append(r,` ${t}${i>1?` \xD7${i}`:""}`),ye("feed").append(n);ye("feed").children.length>3;)ye("feed").firstChild.remove();setTimeout(()=>n.remove(),1700);let o=ye("boostRow");o.classList.remove("gain"),o.offsetWidth,o.classList.add("gain")}say(t,e=""){let i=document.createElement("div");for(i.className=`call ${e}`,i.textContent=t,ye("calls").prepend(i);ye("calls").children.length>3;)ye("calls").lastChild.remove();setTimeout(()=>i.remove(),1900)}count(t){let e=ye("count");e.textContent=t,e.classList.remove("pop"),e.offsetWidth,t&&e.classList.add("pop"),clearTimeout(this.countTimer),this.countTimer=setTimeout(()=>{e.textContent="",e.classList.remove("pop")},960)}fps(t,e){let i=this.frames||={n:0,sum:0,worst:0};if(i.n++,i.sum+=t,i.worst=Math.max(i.worst,t),i.sum<500)return;let{width:n,height:r}=e.domElement;ye("fpsNow").textContent=Math.round(i.n*1e3/i.sum),ye("fpsMore").textContent=`${Bt("{0} ms, slowest {1} ms",(i.sum/i.n).toFixed(1),i.worst.toFixed(0))} \xB7 ${n} \xD7 ${r}`,ye("fpsPhone").textContent=`\xB7 ${i.worst.toFixed(0)} ms`,this.frames=null}drawing(t,e,i){let n=this.drawn||={n:0,sum:0};if(n.n++,n.sum+=t,i!==this.busy)this.drawn={n:0,sum:0};else if(n.sum<500)return;let r=Math.round(n.n*1e3/n.sum);i?ye("drawing").textContent=Bt("Adjusting\u2026"):i===this.busy&&(ye("drawing").textContent=`${r} fps${e?` \xB7 ${Bt("Sharpness {0}%",Math.round(e*100))}`:""}`,this.drawn=null),this.busy=i}finale(t){ye("finale").dataset.step=t}screen(t){document.body.dataset.screen=t}results(t){let e=t.order.indexOf(t.player)+1,i=e===1?Bt("You won"):Bt("You finished {0}",e+Bc(e)),n=`${Bt("{0} knocked off",t.player.kos)} \xB7 ${Dc(t.player.finished)}`;ye("resultTitle").textContent=i,ye("resultSub").textContent=n,ye("finale").dataset.place=e,this.#i("finalePlace",String(e)),this.#i("finaleTh",Bc(e)),this.#i("finaleSub",n),this.#i("finaleTitle",e===1?Bt("You won"):e<=3&&t.order.length>3?Bt("On the podium"):Bt("of {0} riders",t.order.length)),ye("resultList").replaceChildren(...t.order.map((r,o)=>{let a=document.createElement("li"),l=document.createElement("i"),c=document.createElement("b"),h=document.createElement("span");return l.style.background=r.color,c.textContent=r.isPlayer?Bt("YOU"):r.name,h.textContent=r.finished?Dc(r.finished):Bt("Still racing"),a.className=r.isPlayer?"me":"",a.append(String(o+1),l,c,h),a}))}};var JM=(s,t)=>Math.round(s*t)/t,yd=["t","x","y","z","qx","qy","qz","qw","vx","vy","vz","ox","oy","oz","steer","throttle","boosting","balance","state","safe","dist","air","wet","hit","cx","cy","cz"],n0=s=>yd.map(t=>JM(s[t],t[0]==="q"?1e4:1e3));function s0(s){return!Array.isArray(s)||s.length!==yd.length||!s.every(Number.isFinite)?null:Object.fromEntries(yd.map((t,e)=>[t,s[e]]))}var r0={head:1.45,body:1.1,limb:.75};var ra=["ride","fallen","mount"];var o0=new C(0,1,0),jM=.6,Ys=new C,oa=new Oe,an=new C,Yc=class{constructor(t,e,i){Object.assign(this,{racer:t,id:e,ocean:i}),this.last=null,this.clear=0,this.steer=0,this.error=new C,this.twist=new Oe,this.push=new C,this.setPos=new C,this.setVel=new C,this.center=new C}#t(t){let e=this.last,i=at(t-e.t,0,jM),n=e.air>.1?0:at(e.oy*i,-.9,.9);Ys.set(e.vx,0,e.vz).applyAxisAngle(o0,n/2),an.set(e.x+Ys.x*i,0,e.z+Ys.z*i),e.air>.1?an.y=Math.max(e.y+e.vy*i-4.905*i*i,this.ocean.height(an.x,an.z,t)-.3):an.y=this.ocean.height(an.x,an.z,t)+e.ride,oa.setFromAxisAngle(o0,n),this.setVel.set(e.vx,e.vy,e.vz).applyQuaternion(oa),oa.multiply(e.quat)}receive(t,e){let i=this.racer;if(this.last&&t.t<=this.last.t)return;t.ride=t.y-this.ocean.height(t.x,t.z,t.t),t.quat=new Oe(t.qx,t.qy,t.qz,t.qw).normalize();let n=!this.last;this.last=t,this.#t(e),this.error.subVectors(i.pos,an),this.twist.copy(i.quat).multiply(oa.conjugate());let r=this.error.length()>7;(n||r)&&(this.error.set(0,0,0),this.twist.identity(),i.pos.copy(an),i.prevPos.copy(an)),Object.assign(i,{balance:t.balance,dist:t.dist,airTime:t.air,wet:t.wet,boost:t.boosting?50:30,boosting:!!t.boosting}),i.input.throttle=t.throttle,this.steer=t.steer,t.safe&&(i.invuln=.2);let o=ra[t.state];t.hit<this.clear||(o==="fallen"?(this.center.set(t.cx,t.cy,t.cz),i.riding&&i.knockOff(Ys.copy(i.X).multiplyScalar(2).setY(1.4).clone(),null,void 0,!0)):i.state==="fallen"&&r?(i.state="ride",i.rider.recover()):i.state==="fallen"&&(i.state="mount",i.timer=.75,i.rider.savePose()))}step(t,e){let i=this.racer;if(i.prevPos.copy(i.pos),i.prevQuat.copy(i.quat),!this.last)return;let n=Math.exp(-9*t);this.error.addScaledVector(this.push,t).multiplyScalar(n),this.push.multiplyScalar(Math.exp(-5*t)),this.twist.slerp(QM,1-n),this.#t(e),i.pos.copy(an).add(this.error),i.quat.copy(this.twist).multiply(oa).normalize(),i.vel.lerp(this.setVel.add(this.push),1-Math.exp(-30*t)),i.omega.set(this.last.ox,this.last.oy,this.last.oz),i.input.steer+=(this.steer-i.input.steer)*(1-Math.exp(-12*t)),i.syncAxes(),this.setPos.copy(i.pos),this.setVel.copy(i.vel)}afterCollisions(){this.error.add(Ys.subVectors(this.racer.pos,this.setPos)).clampLength(0,3),this.push.add(Ys.subVectors(this.racer.vel,this.setVel)).clampLength(0,8)}pullRider(t){if(ra[this.last?.state]!=="fallen"||this.last.hit<this.clear)return;let{rider:e}=this.racer,i=Ys.subVectors(this.center,e.center).multiplyScalar(1-Math.exp(-3*t));for(let n of e.body.names)e.joints[n].add(i),e.prev[n].add(i)}},QM=new Oe;function a0(){let s=()=>performance.timeOrigin+performance.now(),t=[],e,i,n=[],r=!1,o=()=>{n.length&&!r&&(r=!0,postMessage(n),n=[])},a=h=>{(h.type==="s"||h.type==="clock")&&(n=n.filter(u=>u.type!==h.type||u.id!==h.id)),n.push(h),o()},l=()=>{e.readyState===1&&e.send(JSON.stringify({type:"ping",c:s()}))},c=({c:h,s:u})=>{let d=s(),f=d-h;t.push({trip:f,offset:u+f/2-d}),t.length>10&&t.shift();let p=[...t].sort((v,m)=>v.trip-m.trip);a({type:"clock",offset:p[0].offset,ping:p[p.length>>1].trip})};onmessage=({data:h})=>{h==="next"?(r=!1,o()):h==="close"?(clearInterval(i),e.close(),close()):h.open?(e=new WebSocket(h.open),e.onopen=()=>{l(),e.send(h.hello),i=setInterval(l,500),a({type:"open"})},e.onmessage=u=>{let d=JSON.parse(u.data);d.type==="pong"?c(d):a(d)},e.onclose=()=>{clearInterval(i),a({type:"closed"})}):e.readyState===1&&e.send(h.send)}}var eS=new C,$c=class{constructor(t,e,i){Object.assign(this,{game:t,look:e,on:i}),this.puppets=new Map,this.offset=null,this.ping=0,this.sendClock=0,this.hitId=0,this.racing=!1,this.code=URL.createObjectURL(new Blob([`(${a0})()`],{type:"text/javascript"})),this.thread=new Worker(this.code),this.thread.onmessage=({data:n})=>{this.thread.postMessage("next");for(let r of n)this.left||this.#n(r)},this.thread.postMessage({open:`${location.protocol==="https:"?"wss":"ws"}://${location.host}/race`,hello:JSON.stringify({type:"join",...e})})}send(t){this.thread.postMessage({send:JSON.stringify(t)})}leave(){this.left||(this.left=!0,this.thread.postMessage("close"))}#t({offset:t,ping:e}){this.offset=this.offset===null||!this.racing||this.game.state!=="race"?t:this.offset+Math.max(Math.min(t-this.offset,4),-4),this.ping=e}get raceClock(){return(performance.timeOrigin+performance.now()+(this.offset||0)-this.startAt)/1e3}get worldTime(){return 40+this.raceClock}#n(t){let{game:e}=this,i=this.puppets.get(t.id),n=e.player;switch(t.type){case"open":this.joined=!0,URL.revokeObjectURL(this.code);break;case"closed":this.leave(),this.on.lost(this.joined);break;case"clock":this.#t(t);break;case"lobby":this.on.lobby(t);break;case"full":this.on.lobby({full:!0}),this.leave();break;case"start":this.startAt=t.at,this.you=t.you,this.hitId=0,this.racing=!0,this.on.start(t.riders,t.you,t.track);break;case"signal":this.on.signal(t.from,t.data);break;case"over":this.endRace();break;case"s":{let r=i&&s0(t.v);r&&i.receive(r,e.time);break}case"kick":i&&i.racer.showKick(t.side,e.time-t.t);break;case"miss":i&&e.events.push({type:"miss",racer:i.racer,side:t.side});break;case"fall":i&&i.racer.knockOff(new C(...t.push),t.by===this.you?n:null,void 0,!0);break;case"finish":i&&(i.racer.finished=t.time,e.addFinisher(i.racer));break;case"left":i&&(this.puppets.delete(t.id),i.racer.puppet=null,this.on.left(i.racer));break;case"hit":this.#e(t);break;case"refused":if(t.by===this.you){if(this.on.refused(t.reason),t.reason==="countered"){let r=this.puppets.get(t.target)?.racer;r&&n.riding&&n.countered(r)}}else t.target===this.you&&t.reason==="countered"&&this.puppets.has(t.by)?e.events.push({type:"counter",racer:n,target:this.puppets.get(t.by).racer}):t.target===this.you&&this.puppets.has(t.by)&&e.events.push({type:"miss",racer:this.puppets.get(t.by).racer,side:t.side});break}}#e(t){let e=t.target===this.you,i=e?this.game.player:this.puppets.get(t.target)?.racer,n=t.by===this.you?this.game.player:this.puppets.get(t.by)?.racer;!i||!n||(e?this.hitId=t.hit:t.ko&&(this.puppets.get(t.target).clear=t.hit),i.takeHit(n,{...t,at:i.toWorld(new C(...t.at)),push:new C(...t.push),confirmed:!0,seen:n===this.game.player}))}addPuppet(t,e){let i=new Yc(t,e,this.game.ocean);t.puppet=i,this.puppets.set(e,i)}endRace(){for(let t of this.puppets.values())t.racer.puppet=null;this.puppets.clear(),this.racing=!1}kicked(t){this.send({type:"kick",side:t,t:this.game.time})}missed(t){this.send({type:"miss",side:t})}claim(t,e,{zone:i,at:n,push:r,power:o}){let a=t.toLocal(eS.copy(n));this.send({type:"claim",target:t.puppet.id,t:this.game.time,side:e,zone:i,at:a.toArray(),push:r.toArray(),power:o})}fell(t,e){this.send({type:"fall",push:t.toArray(),by:e?.puppet?.id||0})}finished(t){this.send({type:"finish",time:t})}update(t){if(!this.racing||(this.sendClock+=t,this.sendClock<1/30-.002))return;this.sendClock=Math.min(this.sendClock-1/30,1/30);let e=this.game.player,{pos:i,quat:n,vel:r,omega:o}=e,a=e.rider.center;this.send({type:"s",v:n0({t:this.game.time,x:i.x,y:i.y,z:i.z,qx:n.x,qy:n.y,qz:n.z,qw:n.w,vx:r.x,vy:r.y,vz:r.z,ox:o.x,oy:o.y,oz:o.z,steer:e.input.steer,throttle:e.input.throttle,boosting:+!!e.boosting,balance:e.balance,state:ra.indexOf(e.state),safe:+(e.invuln>0),dist:e.dist,air:e.airTime,wet:e.wet,hit:this.hitId,cx:a.x,cy:a.y,cz:a.z})})}};var Md={near:25,far:120},iS=.75;function l0(s){let t=1-Math.min(Math.max((s-Md.near)/(Md.far-Md.near),0),1);return t*t}function c0(s,t,e,i){return(s*e+t*i)/Math.max(Math.hypot(s,t),8)*iS}var nS=[{urls:"stun:stun.l.google.com:19302"}],sS=3,Sd=1.5,rS=.1,Hr=class{constructor(t,e,i){Object.assign(this,{sound:t,send:e,onChange:i}),this.peers=new Map,this.on=!1,this.muted=!1,this.asking=!1,this.players=[],this.clock=0}static get possible(){return!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection)}async start(){if(this.on||this.asking)return this.on;this.asking=!0,this.onChange();let t=this.visit={};try{let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});if(t!==this.visit){for(let i of e.getTracks())i.stop();return!1}this.mic=e,this.on=!0,this.muted=!1;for(let i of e.getTracks())i.onended=()=>this.stop();this.sound.start(),this.send({type:"voice",value:!0})}catch{}return t===this.visit&&(this.asking=!1,this.onChange()),this.on}stop(){if(this.visit=null,this.asking=!1,!!this.on){this.on=!1;for(let t of this.mic.getTracks())t.onended=null,t.stop();this.mic=null;for(let t of[...this.peers.keys()])this.#i(t);this.send({type:"voice",value:!1}),this.onChange()}}mute(t){this.muted=t;for(let e of this.mic?.getTracks()||[])e.enabled=!t;this.onChange()}state(t){let e=this.peers.get(t)?.pc.connectionState;return e==="connected"?"on":e==="failed"?"failed":"connecting"}sync(t,e){this.you=e;let i=t.filter(r=>r.voice&&r.id!==e).map(r=>r.id),n=this.on&&t.some(r=>r.id===e&&r.voice);for(let r of[...this.peers.keys()])(!n||!i.includes(r))&&this.#i(r);if(n)for(let r of i)!this.peers.has(r)&&e<r&&this.#n(this.#t(r))}#t(t){let e=new RTCPeerConnection({iceServers:nS}),i={id:t,pc:e,early:[],tries:0};this.peers.set(t,i);for(let n of this.mic.getTracks())e.addTrack(n,this.mic);return e.onicecandidate=({candidate:n})=>{n&&this.send({type:"signal",to:t,data:{candidate:n.toJSON()}})},e.ontrack=({track:n})=>this.#e(i,new MediaStream([n])),e.onconnectionstatechange=()=>{this.peers.get(t)===i&&(e.connectionState==="connected"&&(i.tries=0),e.connectionState==="failed"&&this.you<t&&i.tries++<sS&&this.#n(i,!0),this.onChange())},i}async#n(t,e=!1){let{pc:i,id:n}=t;try{await i.setLocalDescription(await i.createOffer({iceRestart:e})),this.send({type:"signal",to:n,data:{sdp:i.localDescription.toJSON()}})}catch{}}async signal(t,e){if(!this.on||!e)return;let i=e.sdp?.type==="offer",n=this.peers.get(t)||i&&this.#t(t);if(!n)return;let{pc:r}=n;try{if(e.sdp){await r.setRemoteDescription(e.sdp);for(let o of n.early.splice(0))await r.addIceCandidate(o);i&&(await r.setLocalDescription(await r.createAnswer()),this.send({type:"signal",to:t,data:{sdp:r.localDescription.toJSON()}}))}else e.candidate&&(r.remoteDescription?await r.addIceCandidate(e.candidate):n.early.push(e.candidate))}catch{}}#e(t,e){let{ctx:i,master:n}=this.sound;i&&(t.player=new Audio,t.player.muted=!0,t.player.srcObject=e,t.player.play().catch(()=>{}),t.source=i.createMediaStreamSource(e),t.level=i.createGain(),t.side=i.createStereoPanner(),t.level.gain.value=Sd,t.source.connect(t.level).connect(t.side).connect(n))}#i(t){let e=this.peers.get(t);this.peers.delete(t),e.pc.close();for(let i of[e.source,e.level,e.side])i?.disconnect();e.player&&(e.player.srcObject=null)}place(t,e,i,n){if(this.clock+=t,!this.peers.size||this.clock<rS)return;this.clock=0;let r=i.matrixWorld.elements,o=this.sound.ctx?.currentTime;for(let a of this.peers.values()){if(!a.level)continue;let l=n(a.id),c=l?l.x-e.x:0,h=l?l.z-e.z:0;a.level.gain.setTargetAtTime(l?Sd*l0(Math.hypot(c,h)):Sd,o,.1),a.side.pan.setTargetAtTime(l?c0(c,h,r[0],r[2]):0,o,.1)}}};var u0="surf-rage-name",d0='<svg viewBox="0 0 24 24"><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/><path class="slash" d="M4 3l16 18"/></svg>',_e=s=>document.getElementById(s),Zc=class{constructor(t,e){Object.assign(this,{game:t,presets:e,link:null,last:null}),_e("lobbyLeave").onclick=()=>t.menu(),_e("lobbyReady").onclick=()=>this.link?.send({type:"ready",value:!this.#n()?.ready});let i=_e("nickname");i.maxLength=14,i.value=ls(u0).name||"",i.oninput=()=>{cs(u0,{name:i.value}),this.link?.send({type:"name",value:i.value})},i.onkeydown=n=>{n.key==="Enter"&&i.blur()},this.voice=new Hr(t.sound,n=>this.link?.send(n),()=>this.#i()),_e("lobbyVoice").onclick=()=>{this.voice.on?this.voice.stop():this.#e()},_e("mic").onclick=()=>{_e("mic").blur(),this.voice.on?this.voice.mute(!this.voice.muted):this.#e()},_e("mic").innerHTML=d0;for(let n of _e("delays").children)n.onclick=()=>this.link?.send({type:"delay",value:n.dataset.delay});setInterval(()=>{this.link&&(_e("ping").textContent=`Ping ${Math.round(this.link.ping)} ms`,this.startsAt&&this.#t()&&this.#c())},500)}#t(){return document.body.dataset.screen==="lobby"}#n(){return this.last?.players.find(t=>t.id===this.last.you)}async open(t){if(this.link)return;if(this.last=null,this.startsAt=0,!location.protocol.startsWith("http")){this.#s();return}if(this.#a("Getting the tracks ready\u2026"),await this.game.prepareTracks(),this.link||!this.#t())return;this.#a("Connecting\u2026");let e=this.link=new $c(this.game,{...t,name:_e("nickname").value},{lobby:i=>{this.link===e&&this.#l(i)},start:(i,n,r)=>{this.link===e&&this.game.startOnline(i,n,r)},left:i=>this.game.hud.say(Bt("{0} left. The computer takes over",i.name),"info"),refused:i=>{i!=="countered"&&this.game.hud.say(Bt("Dodged"),"bad")},signal:(i,n)=>{this.link===e&&this.voice.signal(i,n)},lost:i=>{this.link===e&&this.#r(i)}});document.body.classList.add("online"),document.body.classList.toggle("can-talk",Hr.possible),this.#u()}again(){this.link.send({type:"ready",value:!0}),this.game.hud.screen("lobby"),this.#c()}leave(){let{link:t}=this;this.#o(),t?.leave()}async#e(){!await this.voice.start()&&this.link&&(this.noMic=!0,this.#i(),this.#t()||this.game.hud.say(Bt("No microphone. Allow it in the browser"),"bad"))}#i(){let{voice:t}=this,e=(this.last?.players||[]).filter(r=>r.voice&&r.id!==this.last.you),i=r=>r.name||this.presets[r.bike].name;t.on&&(this.noMic=!1),_e("lobbyVoice").textContent=Bt(t.asking?"Allow the microphone\u2026":t.on?"Turn voice off":"Turn voice on");let n=t.on?e.filter(r=>t.state(r.id)==="failed"):[];_e("lobbyVoiceHint").textContent=n.length?Bt("No voice connection with {0}. Another network may help.",n.map(i).join(", ")):Bt(this.noMic?"No microphone. Allow it in the browser":t.on?"Everyone here with voice on hears you. In the race, only those close by. Headphones prevent echo.":"Talk to your friends, louder the closer you ride. Your microphone is off.");for(let r of _e("lobbyRiders").children){let o=r.querySelector(".mic"),a=Number(r.dataset.id),l=this.last?.players.find(c=>c.id===a);o.hidden=!l?.voice,o.dataset.state=a===this.last?.you?t.muted?"muted":"on":t.on?t.state(a):"on"}_e("mic").dataset.state=t.on?t.muted?"muted":"on":"off",_e("mic").ariaLabel=Bt(t.on?t.muted?"Unmute":"Mute":"Turn voice on")}placeVoices(t){let{game:e,link:i}=this;if(!i||!this.voice.on)return;let n=i.racing&&e.state==="race";this.voice.place(t,e.player.pos,e.camera,r=>n&&i.puppets.get(r)?.racer.pos||null)}#o(){this.voice.stop(),this.noMic=!1,this.link?.endRace(),this.link=this.last=null,this.startsAt=0,document.body.classList.remove("online","can-talk")}#a(t){_e("lobbyText").textContent=Bt(t),_e("lobbyLinks").replaceChildren(),_e("lobbyRiders").replaceChildren(),_e("lobbyName").hidden=_e("lobbyTalk").hidden=_e("lobbyDelay").hidden=_e("lobbyReady").hidden=!0,_e("lobbyInvite").textContent="",this.game.hud.screen("lobby")}#s(){this.#a('This needs the race server. Run "npm run friends" in the game folder, then open the address it prints on every device.')}#r(t){this.#o(),t?this.#t()?this.#a("The race server stopped answering."):this.game.hud.say(Bt("Connection lost. The computer takes over"),"bad"):this.#s()}#l(t){if(t.full){this.#o(),this.#a("Four riders are already here. Try again later.");return}this.last=t,this.startsAt=t.wait?performance.now()+t.wait:0;for(let i of _e("delays").children)i.ariaPressed=String(i.dataset.delay===t.delay);_e("lobbyName").hidden=_e("lobbyDelay").hidden=_e("lobbyReady").hidden=!1,_e("lobbyTalk").hidden=!Hr.possible,this.voice.sync(t.players,t.you);let e=!!this.#n()?.ready;_e("lobbyReady").textContent=Bt(e?"Cancel":"Ready"),_e("lobbyReady").className=e?"plain":"go",_e("lobbyRiders").replaceChildren(...t.players.map(i=>{let n=document.createElement("li"),r=document.createElement("i"),o=document.createElement("b"),a=document.createElement("span"),l=document.createElement("em"),{a:c,name:h}=this.presets[i.bike],u=i.name||h;return r.style.background=c,o.textContent=i.id===t.you?`${u} (${Bt("You")})`:u,a.textContent=Bt(i.racing?"Racing":i.ready?"Ready":"Not ready"),l.className="mic",l.innerHTML=d0,o.append(l),n.dataset.id=i.id,n.className=i.ready?"ready":"",n.append(r,o,a),n})),this.#c(),this.#h(),this.#i()}#c(){let t=this.last?.players||[],e=this.#n(),i=t.length>1&&t.every(n=>n.ready);_e("lobbyText").textContent=`${Bt("{0} of {1} riders",t.length,4)}. ${i?Bt("Everyone is ready. Here we go!"):this.startsAt?Bt("The race starts in {0} s.",Math.max(Math.ceil((this.startsAt-performance.now())/1e3),0)):e&&!e.ready?Bt("Press Ready when everyone you are waiting for is here."):Bt(t.some(n=>n.racing)?"Waiting for the current race to end.":"Waiting for the others\u2026")}`}#h(){let t=(this.last?.players.length||0)<4&&this.addresses?.length>0;_e("lobbyInvite").textContent=t?Bt(this.online?"Send your friends this link:":"On the other devices, join the same Wi-Fi and open:"):"",_e("lobbyLinks").replaceChildren(...(t?this.addresses:[]).map(e=>{let i=document.createElement("li");return i.textContent=e,i}))}async#u(){try{Object.assign(this,await(await fetch("race-info")).json())}catch{this.addresses=[]}this.link&&this.#h()}};var Kc=class{constructor(){this.keys=new Set,this.pressed=new Set,this.padPrev=[],this.steer=0,addEventListener("keydown",t=>{t.target instanceof Element&&t.target.closest("button,select,input")&&t.code!=="Escape"||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),t.repeat||this.pressed.add(t.code),this.keys.add(t.code))}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>this.keys.clear())}#t(...t){return t.some(e=>this.keys.has(e))}hit(...t){let e=!1;for(let i of t)e=this.pressed.delete(i)||e;return e}read(t){let e=this.#t("KeyW","ArrowUp")?1:0,i=this.#t("KeyS","ArrowDown")?1:0,n=(this.#t("KeyA","ArrowLeft")?1:0)-(this.#t("KeyD","ArrowRight")?1:0),r=this.#t("ShiftLeft","ShiftRight"),o=navigator.getGamepads?.().find(l=>l);if(o){let l=h=>o.buttons[h]?.value||0,c=Math.abs(o.axes[0])>.12?-o.axes[0]:0;n=at(n+c,-1,1),e=Math.max(e,l(7)),i=Math.max(i,l(6)),r||=l(0)>.5,[[4,"KeyQ"],[5,"KeyE"],[2,"Space"],[3,"KeyC"],[9,"Escape"]].forEach(([h,u])=>{l(h)>.5&&!this.padPrev[h]&&this.pressed.add(u),this.padPrev[h]=l(h)>.5})}let a=n===0?10:6.5;if(this.touch?.active){let l=this.touch.read();e=Math.max(e,l.throttle),i=Math.max(i,l.brake),r||=l.boost,l.steer&&(n=at(n+l.steer,-1,1),(this.touch.tilting||this.touch.sticking)&&(a=14))}return this.steer=Re(this.steer,n,a,t),{throttle:e,brake:i,steer:this.steer,boost:r}}};var Vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},aS=new Us(-1,1,1,-1,0,1),bd=class extends ue{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}},lS=new bd,hs=class{constructor(t){this._mesh=new te(lS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,aS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Gr=class extends ln{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Se?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new Se({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new hs(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var aa=class extends ln{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Jc=class extends ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var jc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new tt);this._width=i.width,this._height=i.height,e=new ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ne}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gr(Vr),this.copyPass.material.blending=nn,this.timer=new Xo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}aa!==void 0&&(o instanceof aa?i=!0:o instanceof Jc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qc=class extends ln{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new St}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var vi=`
float hash21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y); }
float fbmN(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
`,zn=`
// Metres covered by one pixel, to skip detail that would not be seen.
float pixelSize(vec3 viewPos){ return length(dFdx(viewPos))+length(dFdy(viewPos)); }
vec3 bumpNormal(vec3 n,vec3 viewPos,float height,float far){
  vec3 dx=dFdx(viewPos),dy=dFdy(viewPos),r1=cross(dy,n),r2=cross(n,dx); float det=dot(dx,r1), px=length(dx)+length(dy);
  vec3 g=sign(det)*(dFdx(height)*r1+dFdy(height)*r2)*smoothstep(far,far*.25,px);
  return normalize(abs(det)*n+g*(gl_FrontFacing?1.:-1.));
}
vec3 bumpNormal(vec3 n,vec3 viewPos,float height){ return bumpNormal(n,viewPos,height,.006); }
`,Wr=`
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
`,us=`
uniform sampler2D uTerrain; uniform float uTerrainSize;
float terrainHeight(vec2 p){ return texture2D(uTerrain, p/uTerrainSize+.5).r; }
`,wd=`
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
`;function ni(s,{uniforms:t={},vertexHead:e="",fragmentHead:i="",vertex:n={},fragment:r={}}){s.onBeforeCompile=a=>{Object.assign(a.uniforms,t);let l=(c,h)=>Object.entries(h).reduce((u,[d,f])=>u.replace(`#include <${d}>`,`#include <${d}>
${f}`),c);a.vertexShader=e+l(a.vertexShader,n),a.fragmentShader=i+l(a.fragmentShader,r)};let o=e+i+JSON.stringify(n)+JSON.stringify(r);return s.customProgramCacheKey=()=>o,s}var f0=`
float star(vec2 p,float r){
  const vec2 k1=vec2(.809017,-.587785), k2=vec2(-.809017,-.587785);
  p.x=abs(p.x); p-=2.*max(dot(k1,p),0.)*k1; p-=2.*max(dot(k2,p),0.)*k2; p.x=abs(p.x); p.y-=r;
  vec2 ba=.42*vec2(.587785,.809017)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r);
  return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y);
}
float fiveStars(vec2 p,vec2 apart,float r){ float x=abs(p.x)-apart.x; return min(star(p,r),min(star(vec2(x,p.y-apart.y),r),star(vec2(x,p.y+apart.y),r))); }
`,ds=(s,t)=>Object.fromEntries(t.split(" ").map(e=>[e,s[e]]));var la={sunDir:[.62,.55,.42],horizon:[.46,.77,1],fog:85e-5,sunLight:[16772556,3.9],fill:[16769732,.75],environment:.62,uZenith:[.03,.24,.88],uGlow:[1,.78,.45],uGlowAmount:[.16,.4,0],uCover:0,uCloudLit:[1.25,1.2,1.12],uCloudShade:[.62,.74,.92],uCloudEdge:[1,.85,.6],uPuffLit:[1.12,1.08,1.03],uPuffShade:[.72,.84,.97],uDeep:[0,.085,.24],uMid:[0,.27,.42],uShallow:[.03,.66,.66],uThrough:[0,.42,.36],uFoamCol:[.86,.95,1],uAerated:[.12,.72,.74],uSparkle:[1,.86,.62],uWetness:0,uSprayLow:[.72,.88,1],uSprayHigh:[1.02,1.02,1],uRetro:0,uFilm:0,uExposure:1,uSaturation:1,uShadowTint:[1,1,1],uLightTint:[1,1,1],uOlive:0,uGrain:0,uFringe:0,bloom:[.16,.6,1.5]},cS={sunDir:[.7,.46,.52],horizon:[.62,.79,.93],fog:.0012,sunLight:[16769208,4.6],fill:[13622512,.28],environment:.8,uZenith:[.035,.17,.56],uGlow:[1,.8,.56],uGlowAmount:[.3,.5,.35],uCover:-.045,uCloudLit:[1.45,1.36,1.24],uCloudShade:[.58,.65,.76],uCloudEdge:[1,.82,.58],uPuffLit:[1.2,1.14,1.05],uPuffShade:[.62,.72,.84],uDeep:[.004,.034,.062],uMid:[.006,.13,.185],uShallow:[.05,.42,.41],uThrough:[.01,.22,.185],uFoamCol:[.88,.9,.9],uAerated:[.13,.36,.37],uSparkle:[1,.84,.62],uWetness:1,uSprayLow:[.66,.72,.78],uSprayHigh:[1,.98,.94],uFilm:1,uExposure:1.42,uSaturation:1.12,uShadowTint:[.93,1,1.06],uLightTint:[1.03,1,.955],uOlive:.38,uGrain:.03,uFringe:6e-4,bloom:[.16,.7,1.7]},hS={sunDir:[.72,.21,.6],horizon:[.98,.5,.34],fog:.0013,sunLight:[16753756,5.6],fill:[11121884,.34],environment:.95,uZenith:[.075,.13,.4],uGlow:[1,.42,.13],uGlowAmount:[.34,.9,.42],uCover:-.03,uCloudLit:[1.9,.8,.46],uCloudShade:[.38,.27,.42],uCloudEdge:[1.5,.75,.35],uPuffLit:[1.35,.66,.44],uPuffShade:[.56,.36,.44],uDeep:[.004,.026,.06],uMid:[.008,.078,.12],uShallow:[.07,.23,.22],uThrough:[.05,.17,.115],uFoamCol:[1,.84,.74],uAerated:[.15,.25,.24],uSparkle:[1,.62,.32],uWetness:1,uSprayLow:[.6,.5,.5],uSprayHigh:[1.12,.84,.64],uFilm:1,uExposure:1.42,uSaturation:1.18,uShadowTint:[.92,.99,1.09],uLightTint:[1.05,.995,.92],uOlive:.5,uGrain:.034,uFringe:7e-4,bloom:[.17,.7,1.9]},uS={...la,uRetro:1,sunDir:[.58,.62,.45],horizon:[.55,.74,.92],fog:.0026,sunLight:[16773328,2.7],fill:[14674175,1.5],environment:.12,uZenith:[.06,.24,.72],uGlowAmount:[.1,.2,0],uDeep:[.004,.045,.19],uMid:[.01,.13,.36],uShallow:[.05,.42,.52],uFoamCol:[.92,.97,1]},$s={bright:["Bright",la],day:["Film day",cS],sunset:["Film sunset",hS],n64:["N64",uS]},cn=new C(...la.sunDir).normalize(),Hn=new St(...la.horizon),Bi=Object.fromEntries(Object.entries(la).filter(([s])=>s.startsWith("u")).map(([s,t])=>[s,{value:Array.isArray(t)?new C(...t):t}])),Xr={value:0},p0={sunDir:[.72,.3,.5],horizon:[.44,.38,.19],fog:.0046,sunLight:[16760432,3.7],uZenith:[.1,.2,.22],uGlow:[1,.55,.18],uGlowAmount:[.14,.3,.1],bloom:[.08,.6,1.8],uSparkle:[.6,.42,.2],uCloudLit:[.95,.74,.46],uCloudShade:[.36,.36,.3],uCloudEdge:[1,.68,.35],uPuffLit:[.62,.52,.3],uPuffShade:[.4,.37,.22],uDeep:[.012,.028,.012],uMid:[.035,.066,.022],uShallow:[.1,.115,.035],uThrough:[.06,.075,.012],uAerated:[.2,.22,.12],uFoamCol:[.86,.84,.7],uSprayLow:[.66,.64,.5],uSprayHigh:[1,.95,.8],retro:{sunDir:[.5,.95,.35],sunLight:[16767136,2.7],uDeep:[.012,.06,.04],uMid:[.025,.105,.065],uShallow:[.12,.26,.15]}};function m0(s,t){let e={...$s[s][1],...t,...$s[s][1].uRetro&&t?.retro};cn.set(...e.sunDir).normalize(),Hn.setRGB(...e.horizon);for(let[i,n]of Object.entries(Bi))Array.isArray(e[i])?n.value.set(...e[i]):n.value=e[i]??0;return e}var g0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var qr=class s extends ln{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ke(r,o,{type:Ne,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ke(r,o,{type:Ne,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new ke(r,o,{type:Ne,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=g0;this.highPassUniforms=Gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Se({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gs.clone(Vr.uniforms),this.blendMaterial=new Se({uniforms:this.copyUniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader,premultipliedAlpha:!0,blending:Bs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new jn,this._fsQuad=new hs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),r.push(c)}return new Se({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Se({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};qr.BlurDirectionX=new tt(1,0);qr.BlurDirectionY=new tt(0,1);function x0(s,t,e){let i=new ke(4,4,{type:Ne,samples:4}),n=new jc(s,i);n.addPass(new Qc(t,e));let r=new qr(new tt(256,256),.16,.6,1.5),o=r.setSize.bind(r);r.setSize=(c,h)=>o(Math.ceil(c/2),Math.ceil(h/2)),n.addPass(r);let a=new Gr(new Se({uniforms:{tDiffuse:{value:null},uWet:{value:0},uRush:{value:0},uTime:{value:0},uAspect:{value:1},uFlash:{value:0},...ds(Bi,"uFilm uExposure uSaturation uShadowTint uLightTint uOlive uGrain uFringe uRetro")},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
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
      }`}));n.addPass(a);let l=({bloom:[c,h,u]})=>Object.assign(r,{strength:c,radius:h,threshold:u});return{composer:n,uniforms:a.uniforms,applyLook:l}}function Je(s){let t=s[0].length,e=[],i=[],n=[];s.forEach((o,a)=>o.forEach((l,c)=>{e.push(l.x,l.y,l.z),i.push(c/(t-1),a/(s.length-1))}));for(let o=0;o<s.length-1;o++)for(let a=0;a<t-1;a++){let l=o*t+a,c=l+1,h=l+t,u=h+1;n.push(l,c,h,c,u,h)}let r=new ue;return r.setAttribute("position",new Ft(e,3)),r.setAttribute("uv",new Ft(i,2)),r.setIndex(n),r.computeVertexNormals(),r}function Yr(s,t){let e=[],i=s.length-1;for(let n=0;n<t;n++){let r=n/(t-1)*i,o=Math.min(Math.floor(r),i-1),a=r-o,l=s[Math.max(o-1,0)],c=s[o],h=s[o+1],u=s[Math.min(o+2,i)];e.push(c.map((d,f)=>.5*(2*d+(h[f]-l[f])*a+(2*l[f]-5*d+4*h[f]-u[f])*a*a+(3*d-l[f]-3*h[f]+u[f])*a*a*a)))}return e}var ca=(s,t,e=.5)=>new Di(s,!1,"catmullrom",e).getPoints(t);function ki(s,t){let e=new St(t),i=s.attributes.position.count,n=new Float32Array(i*3);for(let r=0;r<i;r++)e.toArray(n,r*3);return s.setAttribute("color",new Ft(n,3)),s}var Rt=(s,t,e)=>{let i=Math.max(e-Math.abs(s-t),0)/e;return Math.min(s,t)-i*i*e*.25},zi=(s,t,e)=>-Rt(-s,-t,e);function Ce(s,t,e,i,n,r,o){let a=n.x-i.x,l=n.y-i.y,c=n.z-i.z,h=s-i.x,u=t-i.y,d=e-i.z,f=Math.min(Math.max((h*a+u*l+d*c)/(a*a+l*l+c*c),0),1);return Math.hypot(h-a*f,u-l*f,d-c*f)-(r+(o-r)*f)}function qt(s,t,e,i,n,r){let o=Math.hypot(s/i,t/n,e/r),a=Math.hypot(s/(i*i),t/(n*n),e/(r*r));return a<1e-6?-Math.min(i,n,r):o*(o-1)/a}function th(s,t,e,i,n=!1){let r=[0,1,2].map(M=>Math.ceil((e[M]-t[M])/i)+1);n&&(r[0]+=r[0]%2,t=[-(r[0]-1)*i/2,t[1],t[2]]);let[o,a,l]=r,c=n?o/2:0,h=[1,o,o*a],u=new Float32Array(o*a*l),d=new Int32Array(o*a*l).fill(-1),f=4,p=i*f*.87*1.7+i;for(let M=0;M<l;M+=f)for(let A=0;A<a;A+=f)for(let _=c;_<o;_+=f){let x=s(t[0]+(_+1.5)*i,t[1]+(A+1.5)*i,t[2]+(M+1.5)*i),S=Math.abs(x)>p;for(let E=M;E<Math.min(M+f,l);E++)for(let w=A;w<Math.min(A+f,a);w++)for(let I=_;I<Math.min(_+f,o);I++)u[I+w*o+E*o*a]=S?x:s(t[0]+I*i,t[1]+w*i,t[2]+E*i)}for(let M=0;M<u.length&&n;M+=o)for(let A=0;A<c;A++)u[M+A]=u[M+o-1-A];let v=[],m=[];for(let M=0;M<l-1;M++)for(let A=0;A<a-1;A++)for(let _=0;_<o-1;_++){let x=_+A*o+M*o*a;if(Math.abs(u[x])>i*4)continue;let S=0,E=0,w=0,I=0;for(let D=0;D<3;D++){let L=(D+1)%3,F=(D+2)%3;for(let O=0;O<4;O++){let z=[0,0,0];z[L]=O&1,z[F]=O>>1;let k=x+z[0]+z[1]*o+z[2]*o*a,q=u[k],W=u[k+h[D]];q<0!=W<0&&(z[D]=q/(q-W),S+=z[0],E+=z[1],w+=z[2],I++)}}I&&(d[x]=v.length/3,v.push(t[0]+(_+S/I)*i,t[1]+(A+E/I)*i,t[2]+(M+w/I)*i))}for(let M=1;M<l-1;M++)for(let A=1;A<a-1;A++)for(let _=1;_<o-1;_++){let x=_+A*o+M*o*a;for(let S=0;S<3;S++){let E=u[x]<0,w=u[x+h[S]]<0;if(E===w)continue;let I=h[(S+1)%3],D=h[(S+2)%3],L=d[x],F=d[x-I],O=d[x-I-D],z=d[x-D];E?m.push(L,F,O,L,O,z):m.push(L,O,F,L,z,O)}}let g=new Float32Array(v.length),y=i*.6;for(let M=0;M<v.length;M+=3){let A=v[M],_=v[M+1],x=v[M+2],S=s(A+y,_-y,x-y),E=s(A-y,_-y,x+y),w=s(A-y,_+y,x-y),I=s(A+y,_+y,x+y),D=S-E-w+I,L=w+I-S-E,F=E+I-S-w,O=Math.hypot(D,L,F)||1;g[M]=D/O,g[M+1]=L/O,g[M+2]=F/O}let b=new ue;return b.setAttribute("position",new Ft(v,3)),b.setAttribute("normal",new Ft(g,3)),b.setIndex(m),b}function v0(s,t,e,i=new C){i.subVectors(e,t);let n=Math.min(Math.max(((s.x-t.x)*i.x+(s.y-t.y)*i.y+(s.z-t.z)*i.z)/i.lengthSq(),0),1);return Math.hypot(s.x-t.x-i.x*n,s.y-t.y-i.y*n,s.z-t.z-i.z*n)}var ve=C,ih=new ve(0,.86,.5),M0=new ve(0,.92,-.39).normalize(),Zs=new ve(.37,.12,-.12),dS=[[-1.62,.5,-.2,.1,.08,.1,.24,.16],[-1.3,.56,-.29,.12,.05,.09,.23,.42],[-.8,.58,-.33,.14,0,.03,.21,.5],[-.2,.58,-.35,.16,0,.05,.2,.52],[.3,.57,-.35,.19,.1,.24,.23,.62],[.7,.51,-.31,.24,.3,.46,.24,.7],[1.1,.38,-.2,.31,.39,.5,.19,.6],[1.45,.2,0,.37,.42,.46,.09,.49],[1.7,.02,.33,.4,.41,.42,.01,.42]],fS=[.4,.7,1,1.8],pS=new Set(["glass","lamps","nozzle","trim","shield"]),mS=new Set(["lower","deck"]),gS=new Set(["glass","lamps","nozzle","trim","shield","bar"]),eh=[];function y0(s){if(eh[s])return eh[s];let t=E=>Math.max(Math.round(E*fS[s]),3),e=Yr(dS,t(44)),i=E=>[E[0].map(()=>new ve(0,.02,E[0][0].z)),...E],n=E=>[...E.map(w=>new ve(-w.x,w.y,w.z)),...E.slice(0,-1).reverse()],r=Je(i(e.map(([E,w,I,D])=>n(ca([new ve(w,D,E),new ve(w*.985,D-.1,E),new ve(w*.93,D-.2-(D-I)*.1,E),new ve(w*.86,D-.24-(D-I)*.14,E),new ve(w*.42,I+(D-I)*.14,E),new ve(0,I,E)],t(16),.35))))),o=Je(i(e.map(([E,w,,I,D,L,F,O])=>n(ca([new ve(w,I,E),new ve(w*.99,I+.035,E),new ve(w*.88,I+.05,E),new ve(w*.8,(I+D)/2+.02,E),new ve(w*.72,D,E),new ve(w*.5,Math.min(L,D+.05),E),new ve(Math.min(F*1.25,w*.48),(L+O)/2,E),new ve(F*.85,O-.03,E),new ve(0,O,E)],t(30),.4))))),a=Je(e.map(([E,w,,I])=>{let D=[];for(let L=0;L<=8;L++){let F=L/8*6.283;D.push(new ve(w+.008+Math.cos(F)*.028,I+Math.sin(F)*.036,E))}return D})),l=a.clone().scale(-1,1,1),c=Yr([[-1.42,.02,.44,.5],[-1.34,.17,.4,.6],[-1,.2,.44,.7],[-.7,.19,.44,.69],[-.55,.18,.44,.71],[-.2,.155,.44,.72],[.08,.13,.5,.74],[.17,.02,.56,.68]],t(34)),h=Je(c.map(([E,w,I,D])=>n(ca([new ve(w*1.02,I,E),new ve(w*1.05,(I+D)/2,E),new ve(w*.93,D-.05,E),new ve(w*.6,D-.006,E),new ve(0,D,E)],t(14))))),u=Yr([[.1,.13,.52,.64],[.3,.17,.55,.8],[.52,.2,.55,.92],[.74,.2,.52,.86],[1,.14,.5,.7],[1.25,.02,.5,.56]],t(26)),d=Je(u.map(([E,w,I,D])=>n(ca([new ve(w*1.25,I,E),new ve(w*1.08,(I+D)/2,E),new ve(w*.85,D-.05,E),new ve(w*.45,D,E),new ve(0,D+.01,E)],t(14))))),f=[];for(let E=0;E<=12;E++){let w=E/12,I=[];for(let D=0;D<=16;D++){let L=(D/16-.5)*2.1;I.push(new ve(Math.sin(L)*(.26-w*.05),.86+w*.3*Math.pow(Math.cos(L*.62),.7),.52+Math.cos(L)*.26-w*.2))}f.push(I)}let p=(E,w,I,D,L,F=0,O=0)=>new qi(E,E,w,t(14)).applyMatrix4(new Vt().compose(new ve(I,D,L),new Oe().setFromEuler(new tn(F,0,O)),new ve(1,1,1))),v=new Di([[-.46,.12,-.13],[-.25,.12,-.09],[-.1,.05,0],[.1,.05,0],[.25,.12,-.09],[.46,.12,-.13]].map(E=>new ve(...E))),m=ge([new Un(v,t(30),.016,t(8)),p(.05,.16,0,0,0,-.4),new en(.075,t(16),t(12)).scale(1.5,.7,1).translate(0,.07,-.01)]),g=ge([p(.024,.15,.39,.12,-.118,0,Math.PI/2+.02),p(.024,.15,-.39,.12,-.118,0,Math.PI/2-.02)]),y=E=>new en(.1,t(18),t(12)).scale(1.05,.62,.8).translate(E*.37,.92,.72),b=E=>p(.018,.2,E*.27,.87,.72,0,E*1.15),M=ge([y(1),y(-1),b(1),b(-1)]),A=ge([1,-1].map(E=>new Ps(.075,20).scale(1.1,.62,1).rotateY(Math.PI).translate(E*.37,.92,.638))),_=ge([new qi(.1,.13,.22,20,1,!0).rotateX(Math.PI/2).translate(0,-.1,-1.68),new oi(.7,.03,.2).translate(0,-.02,-1.7)]),x=ge([1,-1].map(E=>new oi(.17,.02,1.15).translate(E*.385,.02,-.5))),S=ge([1,-1].map(E=>new en(.06,t(16),t(10)).scale(1.5,.45,1).rotateY(E*.6).translate(E*.17,.565,1.14)));return eh[s]={lower:r,seat:h,nozzle:_,glass:A,lamps:S,shield:Je(f),deck:ge([o,d,M]),trim:ge([a,l,x]),bar:ge([m,g])},eh[s]}var xS=`
  vec2 at=vec2(vL.x,(vL.y+vL.z)*.707+.81), edge=abs(at)-vec2(.165,.092);
  float sticker=length(max(edge,0.))+min(max(edge.x,edge.y),0.)-.014, stars=fiveStars(at,vec2(.09,.023),.024);
  float soft=max(fwidth(at.y),.0005)*.7, near=step(vL.z,-1.);
  lc=mix(lc,uA,step(1.27,tail));
  vec3 flag=mix(uA,vec3(.95),smoothstep(soft,-soft,abs(at.y)-.05)); flag=mix(flag,uA,smoothstep(soft,-soft,stars));
  flag=mix(flag,vec3(.95),smoothstep(-soft,soft,sticker+.014));
  lc=mix(lc,flag,near*smoothstep(soft,-soft,sticker));`,vS=`
  float diag=vL.z*1.0+abs(vL.x)*.9+vL.y*1.1; vec3 lc=uA;
  lc=mix(lc,uB,smoothstep(.0,.012,diag-.78)); lc=mix(lc,vec3(.95),smoothstep(.0,.012,diag-1.02)); lc=mix(lc,uA,smoothstep(.0,.012,diag-1.12));
  lc=mix(lc,vec3(.95),smoothstep(.0,.012,diag-1.62)); lc=mix(lc,uB,smoothstep(.0,.012,diag-1.7));
  float tail=-vL.z+abs(vL.x)*.5; lc=mix(lc,uB,smoothstep(.0,.012,tail-1.28)); lc=mix(lc,vec3(.02),smoothstep(.0,.012,tail-1.5));
  if(uFlag>.5){ ${xS} }
  diffuseColor.rgb=lc;`,_0="float water=uDamp*uWetness; vec2 wuv=vec2(vL.y+abs(vL.x)*.8,vL.z);";function S0(){let s=y0(2),t=[],e=new Ye,i={uA:{value:new St},uB:{value:new St},uFlag:{value:0},uDamp:{value:0},uWetness:Bi.uWetness,uWetTime:Xr},n=d=>ni(new Ni({side:be,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:.95}),{uniforms:i,vertexHead:`varying vec3 vL;
`,vertex:{begin_vertex:"vL=position;"},fragmentHead:`varying vec3 vL; uniform vec3 uA,uB; uniform float uFlag;
${vi}${zn}${Wr}${f0}`,fragment:{color_fragment:d,clearcoat_normal_fragment_begin:`${_0}
        if(water>.01){ clearcoatNormal=bumpNormal(clearcoatNormal,vViewPosition,waterSheet(wuv,water)*.0034,.05); if(pixelSize(vViewPosition)<.014) clearcoatNormal=bumpNormal(clearcoatNormal,vViewPosition,waterBeads(wuv,water),.014); }`}}),r=(d,f,p=0)=>new xe({color:d,roughness:f,metalness:p,side:be}),o=(d,f,p=e)=>{let v=new te(d,f);v.castShadow=v.receiveShadow=!0,p.add(v);let m=Object.keys(s).find(g=>s[g]===d);return gS.has(m)&&(v.userData.minor=!0,v.castShadow=!1,v.layers.set(2)),t.push([v,m]),v};o(s.lower,n("diffuseColor.rgb=mix(vec3(.03,.035,.045),mix(vec3(.94),uA,step(.03,vL.y-vL.z*.05)),step(-.08,vL.y-max(vL.z-.6,0.)*.3));")),o(s.deck,n(vS));let a=`${_0} float pool=water*smoothstep(.25,.7,vnoise(vL.xz*9.)+water*.3); roughnessFactor=mix(roughnessFactor,.16,pool);`,l="if(water>.01&&pixelSize(vViewPosition)<.014) normal=bumpNormal(normal,vViewPosition,waterBeads(wuv,water),.014);";o(s.trim,ni(r("#171a1f",.75),{uniforms:i,vertexHead:`varying vec3 vL;
`,vertex:{begin_vertex:"vL=position;"},fragmentHead:`varying vec3 vL;
${vi}${zn}${Wr}`,fragment:{roughnessmap_fragment:a,normal_fragment_maps:l}})),o(s.seat,ni(r("#1b1e24",.62),{uniforms:i,vertexHead:`varying vec3 vL;
`,vertex:{begin_vertex:"vL=position;"},fragmentHead:`varying vec3 vL; uniform vec3 uA;
${vi}${zn}${Wr}`,fragment:{roughnessmap_fragment:a,normal_fragment_maps:l,color_fragment:"float sx=abs(vL.x); diffuseColor.rgb=mix(diffuseColor.rgb,uA,smoothstep(.0,.006,sx-.1)*smoothstep(.125,.119,sx)*step(.58,vL.y)); diffuseColor.rgb*=.85+.15*smoothstep(.0,.12,abs(fract(vL.z*11.)-.5));"}})),o(s.nozzle,r("#8d949c",.3,.9)),o(s.glass,r("#ffffff",.03,1));let c=r("#ffffff",.1);c.emissive.set("#dff4ff"),c.emissiveIntensity=1.6,o(s.lamps,c);let h=o(s.shield,new Ni({color:"#0b1a24",roughness:.03,transparent:!0,opacity:.55,side:be,clearcoat:1,envMapIntensity:1.6}));h.castShadow=!1;let u=new Ye;return u.position.copy(ih),o(s.bar,r("#2b3037",.35,.7),u),e.add(u),{group:e,handle:u,setLevel(d){let f=y0(Math.max(d,0));for(let[p,v]of t)p.geometry=f[v],p.visible=d>0||(d<0?mS.has(v):!pS.has(v))},setDamp(d){i.uDamp.value=d},setColors(d,f,p){i.uA.value.set(d),i.uB.value.set(f),i.uFlag.value=p?1:0}}}var E0=new Oe,Hi=new C,yS=new C,nh=new C,b0=new C,Td=new C,sh=new C,ha=new C;function ua(s,t,e,i=1){s.vel.addScaledVector(t,1/s.mass),Hi.subVectors(e,s.pos).cross(t).applyQuaternion(E0.copy(s.quat).conjugate()),s.omega.x+=Hi.x/s.inertia.x*i,s.omega.y+=Hi.y/s.inertia.y*i,s.omega.z+=Hi.z/s.inertia.z*i}function w0(s,t,e){return Hi.copy(s.omega).applyQuaternion(s.quat),e.crossVectors(Hi,yS.subVectors(t,s.pos)).add(s.vel)}function T0(s,t,e){return Hi.crossVectors(t,e).applyQuaternion(E0.copy(s.quat).conjugate()),1/s.mass+Hi.x*Hi.x/s.inertia.x+Hi.y*Hi.y/s.inertia.y+Hi.z*Hi.z/s.inertia.z}function Ed(s,t,e,i,n,r){w0(s,e,nh).negate(),t&&nh.add(w0(t,e,b0)),Td.copy(nh);let o=-Td.dot(i);if(o<=0)return 0;let a=h=>T0(s,nh.subVectors(e,s.pos),h)+(t?T0(t,b0.subVectors(e,t.pos),h):0),l=(1+n)*o/a(i);ha.copy(Td).addScaledVector(i,o);let c=ha.length();return sh.copy(i).multiplyScalar(l),c>.001&&(ha.divideScalar(c),sh.addScaledVector(ha,-at(c/a(ha),0,r*l))),t&&ua(t,sh,e),ua(s,sh.negate(),e),o}var Pt=(s,t,e)=>new C(s,t,e),Ks=[{a:"pelvis",b:"belly",r:.12},{a:"belly",b:"chest",r:.13},{a:"chest",b:"head",r:.06},{a:"shL",b:"elL",r:.05},{a:"shR",b:"elR",r:.05},{a:"elL",b:"wrL",r:.038,extend:.12},{a:"elR",b:"wrR",r:.038,extend:.12},{a:"hipL",b:"knL",r:.078},{a:"hipR",b:"knR",r:.078},{a:"knL",b:"anL",r:.05},{a:"knR",b:"anR",r:.05},{a:"anL",b:"toL",r:.04},{a:"anR",b:"toR",r:.04},{a:"hair0",b:"hair1",r:.03},{a:"hair1",b:"hair2",r:.03},{a:"hair2",b:"hair3",r:.03},{a:"hair3",b:"hair4",r:.03},{a:"hair4",b:"hair5",r:.02}],A0=[0,1,2,3,4,5,6,7,8,9,10,11,12],_S=[2,13,14,15,16,17],Vn=.047,MS=1.66-Vn,wn=Object.fromEntries([[1.788,-.082],[1.8,-.158],[1.69,-.222],[1.47,-.232],[1.24,-.222],[.99,-.2]].map(([s,t],e)=>[`hair${e}`,Pt(0,s-Vn,t)])),Ad={woman:{sh:Pt(.155,1.412,-.008),el:Pt(.383,1.254,-.012),wr:Pt(.592,1.109,.03),hip:Pt(.098,.93,0),kn:Pt(.094,.465,.02),an:Pt(.086,.015,-.015),to:Pt(.098,-.035,.15)},man:{sh:Pt(.192,1.42,-.005),el:Pt(.43,1.255,-.012),wr:Pt(.647,1.105,.035),hip:Pt(.095,.93,0),kn:Pt(.102,.5,.025),an:Pt(.102,.085,-.015),to:Pt(.118,.035,.165)}};function R0(s,t,e,i){let n=t+Vn,r=qt(s,n-1.713,e+.012,.075,.09,.095);if(!i){r=Rt(r,qt(s,n-1.658,e-.022,.0535,.074,.064),.04),r=Rt(r,qt(s,n-1.5935,e-.065,.0125,.011,.012),.034),r=Rt(r,qt(s-.036,n-1.663,e-.054,.02,.018,.021),.03),r=zi(r,-qt(s-.032,n-1.684,e-.104,.024,.0125,.02),.014),r=Rt(r,qt(s-.0315,n-1.681,e-.0655,.0195,.0125,.0145),.005),r=Rt(r,Ce(s,n,e,SS,bS,.0036,.0056),.012),r=Rt(r,qt(s-.0052,n-1.6525,e-.0905,.0048,.0044,.0075),.006);let a=n-s*s*9;return r=Rt(r,qt(s-.004,a-1.6318+s*.12,e-.0785,.0135,.0045,.0095),.005),r=Rt(r,qt(s,a-1.6215,e-.0765,.0135,.0058,.0108),.005),Rt(r,qt(s-.074,n-1.677,e+.008,.0065,.024,.015),.01)}r=Rt(r,qt(s,n-1.655,e-.022,.06,.076,.066),.04),r=Rt(r,qt(s-.044,n-1.617,e-.016,.018,.022,.034),.028),r=Rt(r,qt(s,n-1.592,e-.068,.026,.017,.018),.028),r=Rt(r,qt(s-.028,n-1.713,e-.076,.03,.012,.0145),.02),r=Rt(r,qt(s-.044,n-1.672,e-.056,.022,.015,.023),.024),r=zi(r,-qt(s-.032,n-1.692,e-.1,.018,.011,.014),.012),r=Rt(r,Ce(s,n,e,wS,TS,.0078,.0112),.012),r=Rt(r,qt(s-.0095,n-1.6575,e-.091,.0085,.0068,.01),.007);let o=n-s*s*5.5;return r=Rt(r,qt(s-.005,o-1.6335+s*.12,e-.0815,.021,.0046,.009),.004),r=Rt(r,qt(s,o-1.6218,e-.079,.0205,.006,.01),.004),Rt(r,qt(s-.077,n-1.677,e+.008,.007,.029,.016),.01)}var SS=Pt(0,1.692,.0795),bS=Pt(0,1.6555,.0955),wS=Pt(0,1.697,.084),TS=Pt(0,1.664,.1005);function ES(s,t,e,i,n){let r=(s-i.x)*.82-(t-i.y)*.57,o=(s-i.x)*.57+(t-i.y)*.82,a=e-i.z,l=qt(r-.045,o-.004,a-.012,.05*n,.021*n,.041*n);for(let c=0;c<4;c++){let h=-.022+c*.0215,u=(c===0?.0088:.0102)*n,d=.088-Math.abs(c-2)*.004;l=Rt(l,Ce(r,o,a,Pt(.07,.01,h),Pt(d+.012,-.012,h),u,u),.008),l=Rt(l,Ce(r,o,a,Pt(d+.012,-.012,h),Pt(.07,-.036,h),u,u*.92),.004)}return l=Rt(l,Ce(r,o,a,Pt(.02,0,.042),Pt(.055,-.014,.062),.014*n,.0115*n),.014),Rt(l,Ce(r,o,a,Pt(.055,-.014,.062),Pt(.082,-.028,.05),.0115*n,.0095*n),.005)}function AS(s,t,e,i,n){let r=s-i.x,o=t-i.y+.085,a=e-i.z,l=Ce(r,o,a,Pt(0,.036,-.03),Pt(.008,.03,.12),.034*n,.03*n);l=Rt(l,Ce(r,o,a,Pt(0,.08,.005),Pt(.004,.034,.11),.034*n,.022*n),.03),l=Rt(l,qt(r,o-.088,a-0,.037*n,.014,.02),.015);for(let c=0;c<5;c++){let h=-.019+c*.0145,u=(c===0?.0125:.0088)*n,d=.183-c*.0085;l=Rt(l,Ce(r,o,a,Pt(h,.02,.13),Pt(h*1.12,.012,d*n),u,u*.95),.007)}return zi(l,.003-o,.006)}function I0(s,t,e,i){let n;if(i){n=Rt(qt(s,t-1.3,e+.004,.172,.185,.118),qt(s,t-1.11,e,.144,.15,.1),.07),n=Rt(n,qt(s,t-.965,e+.008,.152,.11,.104),.05),n=Rt(n,qt(s-.072,t-.91,e+.052,.083,.09,.077),.035),n=Rt(n,qt(s-.125,t-1.29,e+.036,.07,.14,.06),.035),n=Rt(n,Ce(s,t,e,Pt(0,1.45,-.012),Pt(.17,1.418,-.005),.062,.06),.045),n=Rt(n,Ce(s,t,e,Pt(.025,1.525,-.022),Pt(.155,1.455,-.016),.032,.028),.04),n=Rt(n,qt(s-.082,t-1.338,e-.07,.088,.07,.048),.022),n=zi(n,-Ce(s,t,e,Pt(0,1.41,.142),Pt(0,1,.118),.016,.01),.02);for(let a=0;a<4;a++)n=Rt(n,qt(s-.033,t-1.02-a*.06,e-.083-Math.min(a,2)*.006,.034,.033,.0185),.016);n=zi(n,-Ce(s,t,e,Pt(0,1.36,-.142),Pt(0,1,-.12),.013,.013),.035)}else n=Rt(qt(s,t-1.3,e+.004,.138,.165,.099),qt(s,t-1.125,e+.002,.096,.13,.077),.055),n=Rt(n,qt(s,t-.94,e+.006,.15,.115,.098),.08),n=Rt(n,qt(s-.103,t-.86,e+.006,.076,.165,.085),.06),n=Rt(n,qt(s-.077,t-.897,e+.071,.088,.096,.09),.032),n=Rt(n,Ce(s,t,e,Pt(0,1.44,-.014),Pt(.138,1.412,-.008),.049,.043),.045),n=Rt(n,qt(s-.052,t-1.355,e-.05,.06,.075,.042),.04),n=Rt(n,qt(s-.071,t-1.29,e-.08,.066,.066,.062),.024),n=zi(n,-Ce(s,t,e,Pt(0,1.21,.103),Pt(0,1.06,.104),.008,.008),.026),n=zi(n,-qt(s,t-1.062,e-.096,.0055,.009,.012),.008),n=zi(n,-Ce(s,t,e,Pt(0,1.36,-.122),Pt(0,1.02,-.112),.011,.012),.036);n=Rt(n,Ce(s,t,e,Pt(.018,1.43,i?.066:.05),Pt(i?.16:.13,1.448,.012),.007,.006),.018);let r=Ad[i?"man":"woman"],o=Rt(Ce(s,t,e,r.hip,r.kn,i?.09:.092,i?.056:.049),qt(s-r.kn.x-.008,t-(i?.75:.745),e-.012,i?.077:.079,i?.22:.205,i?.085:.086),.05);return i&&(o=Rt(o,qt(s-.075,t-.575,e-.045,.026,.05,.026),.02)),o=Rt(o,Ce(s,t,e,r.kn,r.an,i?.051:.044,i?.035:.0275),.03),o=Rt(o,qt(s-r.kn.x-.001,t-r.kn.y+.13,e+.024,i?.052:.0455,.13,i?.055:.049),.03),o=Rt(o,qt(s-r.kn.x,t-r.kn.y-.008,e-.04,.034,.04,i?.031:.025),.025),Rt(n,o,.025)}function RS(s,t,e,i){let n=Math.abs(s),r=Ad[i?"man":"woman"];if(t>MS)return R0(n,t,e,i);if(t<r.an.y+.105)return Rt(AS(n,t,e,r.an,i?1:.88),Ce(n,t,e,r.kn,r.an,i?.051:.044,i?.035:.0275),.03);let o=I0(n,t,e,i);if(t>.95){o=Rt(o,Ce(n,t,e,Pt(0,1.42,-.008),Pt(0,1.57,.002),i?.06:.039,i?.056:.032),i?.04:.034),o=Rt(o,Ce(n,t,e,Pt(.014,1.44,i?.052:.04),Pt(i?.045:.032,1.575-(i?0:.02),-.012),.009,i?.011:.008),.016);let a=(g,y,b,M)=>{let A=y.x-g.x,_=y.y-g.y,x=Math.hypot(A,_),S=n-g.x-A*b,E=t-g.y-_*b;return[(S*A+E*_)/x,(E*A-S*_)/x-M]},[l,c]=a(r.sh,r.el,.55,i?.008:.003),[h,u]=a(r.sh,r.el,.45,i?-.012:-.006),[d,f]=a(r.el,r.wr,.24,0),[p,v]=a(r.sh,r.el,.12,.004),m=Ce(n,t,e,r.sh,r.el,i?.05:.0385,i?.04:.0295);m=Rt(m,qt(p,v,e,i?.095:.075,i?.07:.05,i?.071:.05),.04),m=Rt(m,qt(l,c,e-(i?.018:.01),i?.092:.09,i?.052:.036,i?.045:.033),.03),m=Rt(m,qt(h,u,e+(i?.02:.012),i?.1:.095,i?.052:.036,i?.043:.033),.03),m=Rt(m,Ce(n,t,e,r.el,r.wr,i?.041:.0295,i?.028:.0205),.025),m=Rt(m,qt(d,f,e-.002,.1,i?.05:.0345,i?.045:.032),.035),n>r.wr.x-.06&&(m=Rt(m,ES(n,t,e,r.wr,i?1:.88),.014)),o=Rt(o,m,.028)}return t>1.47?Rt(o,R0(n,t,e,i),.022):o}var Rd=`
float suitEdge(vec3 p){
  float ax=abs(p.x), front=smoothstep(-.03,.03,p.z), ahead=step(0.,p.z);
  float cup=(length(vec2((ax-.076)/.073,(p.y-1.284)/.072))-1.)*.07; cup=max(max(cup,p.y-1.342+abs(ax-.082)*.55),(.012-p.z)*.7);
  float band=max(abs(p.y-1.229)-.0105,ax-.2);
  float strap=max(abs(ax-.082)-.0065,mix(1.229,1.325,ahead)-p.y); strap=max(strap,p.y-1.5);
  float line=mix(.806+smoothstep(.04,.18,ax)*.112,.81+smoothstep(.012,.18,ax)*.114,front);
  float brief=max(p.y-.968-ax*.05,(line-p.y)*.8); brief=max(brief,ax-.24);
  return min(min(cup,band),min(strap,brief));
}`;function CS(s,t,e){let i=Math.abs(s),n=.009+Math.max(.98-t,0)*.055+Math.sin(i*70+e*45+t*9)*.0022*de(.95,.7,t);return zi(zi(I0(i,t,e,!0)-n,t-1.012,.006),.615-t,.006)}var L0=`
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
}`,D0=(s,t,e)=>Math.sin(s*260+Math.sin(e*38)*2.2)*9e-4+Math.sin(s*110+e*60+t*25)*.0016,N0=`
float scalpEdge(vec3 p,float woman){ float ax=abs(p.x);
  float e=p.y-(mix(1.632,1.642,woman)+smoothstep(-.03,.075,p.z)*mix(.106,.101,woman)-ax*ax*2.2);
  return min(e,(length(vec3(ax-.082,p.y-1.676,p.z+.006)/vec3(.012,.034,.022))-1.)*.02); }`;function PS(s,t,e,i){if(!i&&t<1.45)return C0(s,t,e);let n=Math.abs(s),r=t+Vn,o=(i?1.632:1.642)+de(-.03,.075,e)*(i?.106:.101)-n*n*2.2,a=(1-de(-.006,i?.022:.03,r-o))*.0105,l=qt(n,r-1.713,e+.016,i?.0815:.083,i?.0975:.0995,.1035);if(i?(l=Rt(l,qt(s-.01,r-1.798,e-.034,.056,.022,.054),.03),l-=Math.sin(s*95+e*40)*Math.sin(e*75-s*30+r*40)*.0028):l=Rt(l,qt(n,r-1.742,e+.062,.062,.06,.06),.03),l=zi(l+a,1.625-r,.008),l=zi(l,-qt(n-.086,r-1.676,e+.004,.016,.03,.02),.006),l-=D0(s,r,e),i)return l;if(e>-.02&&t>1.45)for(let[c,h,u,d,f]of IS)l=Rt(l,Math.min(Ce(s,r,e,c,h,d*.8,d),Ce(s,r,e,h,u,d,f)),.008);return t>wn.hair1.y+.06||e>-.03?l:Rt(l,C0(s,t,e),.012)}function C0(s,t,e){let i=Math.sin(t*14)*.007*de(1.66,1.4,t),n=1;for(let r=0;r<5;r++)t<rh[r].y+.12&&t>rh[r+1].y-.12&&(n=Rt(n,Ce(s+i,t,e,rh[r],rh[r+1],P0[r],P0[r+1]),.008));return n-D0(s,t+Vn,e*.3)*2.2}var rh=Object.values(wn),P0=[.019,.037,.048,.049,.041,.007],IS=[...Array.from({length:11},(s,t)=>{let e=(t-5)*.0118,i=Math.sqrt(1-(e/.088)**2);return[[e*.55,1.786,.04],[e*.95,1.755,.05+.036*i],[e*1.03,1.7065+t%3*.0016-Math.abs(e)*.05,.012+.0815*i],.0078,.0046]}),...[-1,1].flatMap(s=>[[[s*.034,1.778,.036],[s*.066,1.735,.052],[s*.0735,1.655,.046],.009,.004],[[s*.055,1.76,.03],[s*.077,1.69,.04],[s*.07,1.56,.048],.0088,.0028]])].map(([s,t,e,i,n])=>[Pt(...s),Pt(...t),Pt(...e),i,n]),F0=1.6915,LS=s=>Math.max(.0185*Math.max(1-Math.abs((s-.45)/.4)**3,0)**.42,.0026),U0=`
float lensEdge(vec3 p){ float b=atan(abs(p.x)/.083,(p.z-.004)/.103);
  return .0185*pow(max(1.-pow(abs((b-.45)/.4),3.),0.),.42)-abs(p.y-${F0})-.0021; }`;function DS(s){let t=[],e=s?.0855:.0825,i=92;for(let n=0;n<=10;n++){let r=[];for(let o=0;o<=i;o++){let a=(o/i*2-1)*1.93,l=Math.abs(a),c=LS(l),h=n/10*2-1,u=F0-Vn-h*c-de(.9,1.3,l)*-.004,d=1-h*h*.02;r.push(Pt(Math.sin(a)*e*d,u,.004+Math.cos(a)*.103*d))}t.push(r)}return Je(t)}function oh(s,t,e){let i=s.attributes.position.count,n=Pt(0,0,0),r=Pt(0,0,0),o=new Uint16Array(i*4),a=new Float32Array(i*4),l=new Float32Array(e.length),c=e.map(h=>{let u=Ks[h],d=t[u.a],f=t[u.b];return{k:h,a:d,b:u.extend?f.clone().add(f.clone().sub(d).setLength(u.extend)):f,r:u.r}});for(let h=0;h<i;h++){n.fromBufferAttribute(s.attributes.position,h);let u=1e9,d=0;c.forEach((p,v)=>{l[v]=v0(n,p.a,p.b,r)-p.r,u=Math.min(u,l[v])});let f=[];c.forEach((p,v)=>{let m=Math.exp(-(l[v]-u)/.028);m>.004&&f.push([p.k,m])}),f.sort((p,v)=>v[1]-p[1]).length=Math.min(f.length,4);for(let p of f)d+=p[1];f.forEach(([p,v],m)=>{o[h*4+m]=p,a[h*4+m]=v/d})}return s.setAttribute("skinIndex",new Qe(o,4)),s.setAttribute("skinWeight",new Qe(a,4)),s.deleteAttribute("uv"),s}var NS=[["pelvis","belly"],["belly","chest"],["chest","head"],["pelvis","chest"],["shL","shR"],["shL","chest"],["shR","chest"],["shL","pelvis"],["shR","pelvis"],["hipL","hipR"],["hipL","pelvis"],["hipR","pelvis"],["hipL","chest"],["hipR","chest"],["shL","hipR"],["shR","hipL"],["shL","hipL"],["shR","hipR"],["belly","shL"],["belly","shR"],["belly","hipL"],["belly","hipR"],["head","shL"],["head","shR"],["shL","elL"],["elL","wrL"],["shR","elR"],["elR","wrR"],["hipL","knL"],["knL","anL"],["hipR","knR"],["knR","anR"],["anL","toL"],["anR","toR"]],FS=new Set(["pelvis-chest","shL-pelvis","shR-pelvis","hipL-chest","hipR-chest","shL-hipR","shR-hipL","shL-hipL","shR-hipR","belly-shL","belly-shR","belly-hipL","belly-hipR","head-shL","head-shR"]),US={[-1]:4,0:2.4,1:1.6,2:1.05,3:.75};function OS(s){let t=s==="man",e=Ad[s],i=.0052,n=e.an.y-.085,r={pelvis:Pt(0,.96,0),belly:Pt(0,1.12,.002),chest:Pt(0,1.42,0),head:Pt(0,1.67-Vn,.015)};for(let f in e)r[`${f}L`]=e[f],r[`${f}R`]=Pt(-e[f].x,e[f].y,e[f].z);let o=Object.keys(r),a={...r,...wn},l=(f,p)=>r[f].distanceTo(r[p]),c=(f,p,v)=>RS(f,p,v,t),h=e.wr.x,u=[],d=NS.map(([f,p])=>({a:f,b:p,d:l(f,p),flex:FS.has(`${f}-${p}`)}));return{sex:s,bind:a,names:o,links:d,sdf:c,arm1:l("shL","elL"),arm2:l("elL","wrL"),leg1:l("hipL","knL"),leg2:l("knL","anL"),foot:l("anL","toL"),spine1:l("pelvis","belly"),spine2:l("belly","chest"),neck:l("chest","head"),shoulder:e.sh.x,hip:e.hip.x,geometry(f){if(u[f])return u[f];let p=US[f],v=i*p,m=.0125*p,g=m*2.2,y=(A,_,x,S)=>th(c,A,_,x,S),b=[y([-h-.01,n+.1-g,-.19],[h+.01,1.49+g,.19],m,!0),y([-.11,1.49-g,-.13],[.11,1.8,.14],v,!0)];for(let A of[1,-1]){let _=[h-.01-g,h+.13],x=[e.an.x-.06,e.an.x+.07],S=([E,w])=>A>0?[E,w]:[-w,-E];b.push(y([S(_)[0],.98,-.05],[S(_)[1],1.17,.15],v*.9),y([S(x)[0],n-.02,-.1],[S(x)[1],n+.1+g,.2],v))}let M=(A,_,x)=>th((S,E,w)=>PS(S,E,w,t),[-.1,A,t?-.14:-.3],[.1,_,.12],x);return u[f]={body:oh(ge(b),a,A0),wear:t&&oh(th(CS,[-.26,.58,-.2],[.26,1.05,.2],.0125*p,!0),a,A0),hair:oh(ge(t?[M(1.56,1.82,.0055*p)]:[M(1.5,1.82,.0038*p),M(.92,1.5+.02*p,.0066*p)]),a,t?[2]:_S),glasses:t&&oh(DS(t),a,[2])}}}}var BS={},Cd=s=>BS[s]||=OS(s);var kS=C,oe=(s,t,e)=>new kS(s,t,e),re=oe(0,0,0),ai=oe(0,0,0),hn=oe(0,0,0);function Pd(s,t,e,i){return ai.subVectors(t,s).normalize(),re.copy(e).addScaledVector(ai,-e.dot(ai)),re.lengthSq()<1e-8&&re.set(ai.y,-ai.x,.01),re.normalize(),hn.crossVectors(re,ai),i.makeBasis(re,ai,hn).setPosition(s)}var O0=oe(1,0,0),da=Object.keys(wn),Dd={pelvis:.45,belly:.55,chest:.4,head:.9,sh:.65,hip:.6,el:1.2,wr:1.6,kn:1,an:1.4,to:1.8},Gn=s=>Dd[s]??Dd[s.slice(0,-1)],zS=[["shL","wrL",.24],["shR","wrR",.24],["hipL","anL",.4],["hipR","anR",.4],["knL","knR",.15],["anL","anR",.13],["knL","toL",.42],["knR","toR",.42],["wrL","chest",.22],["wrR","chest",.22],["elL","pelvis",.2],["elR","pelvis",.2],["knL","chest",.36],["knR","chest",.36],["wrL","head",.17],["wrR","head",.17]].map(([s,t,e])=>({a:s,b:t,d:e})),HS=[["knL","knR",.55],["anL","anR",.85]].map(([s,t,e])=>({a:s,b:t,d:e})),VS=Ks.slice(0,11).map((s,t)=>({a:s.a,b:s.b,r:t<2?.15:t===2?.1:t<7?.055:.075,zone:t===2?"head":t<2?"body":"limb"})),ah=class{constructor(t){this.colors={uA:{value:new St},uB:{value:new St},uSkin:{value:new St},uHair:{value:new St},uWoman:{value:0},uIris:{value:new St},uFace:{value:new Qt},uDamp:{value:0},uWetness:Bi.uWetness,uWetTime:Xr},this.bones=Ks.map(()=>{let o=new Tr;return o.matrixAutoUpdate=!1,o}),this.body=Cd("man");let{bind:e,names:i}=this.body;this.joints={},this.local={},this.prev={},this.saved={},this.hint={},this.react={};for(let o of i){for(let a of["joints","local","prev","saved"])this[a][o]=e[o].clone();this.react[o]={o:oe(0,0,0),v:oe(0,0,0)}}this.tail=da.map(o=>({p:wn[o].clone(),o:wn[o].clone()})),this.headSide=O0.clone(),this.skeleton=new wo(this.bones,this.bones.map(()=>new Vt));let n=(o,a,l={},c="")=>ni(new Ni(o),{uniforms:this.colors,vertexHead:`varying vec3 vP; uniform float uWoman;
${c?Rd:""}
`,vertex:{begin_vertex:`vP=position;${c}`},fragmentHead:`varying vec3 vP; uniform vec3 uA,uB,uSkin,uHair,uIris; uniform vec4 uFace; uniform float uWoman;
const float DROP=${Vn};
${vi}${zn}${Wr}${Rd}${N0}${U0}${L0}
`,fragment:{color_fragment:a,...l}}),r={body:n({roughness:.5,clearcoat:.22,clearcoatRoughness:.38},`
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
        diffuseColor.rgb=c;`,{roughnessmap_fragment:"float pore=vnoise(vP.xy*640.+vP.z*510.); roughnessFactor=mix(roughnessFactor*(.82+.3*pore)-.16*lip,.62,max(suit,scalp)); roughnessFactor=mix(roughnessFactor,mix(.34,.42,max(suit,scalp)),water); roughnessFactor=mix(roughnessFactor,.07,wet);",normal_fragment_maps:"normal=bumpNormal(normal,vViewPosition,mix((vnoise(vP.xy*640.+vP.z*510.)+vnoise(vP.zy*570.))*.00011,-smoothstep(-.004,0.,edge)*.0012,suit));",clearcoat_normal_fragment_begin:"clearcoatNormal=normal; if(water>.01&&pixelSize(vViewPosition)<.01){ float dry=max(suit,scalp); clearcoatNormal=bumpNormal(clearcoatNormal,vViewPosition,waterBeads(wuv,water*.9)*(1.-dry),.010); }",lights_physical_fragment:"material.clearcoat=mix(material.clearcoat,1.,water*(.55+.45*vnoise(wuv*vec2(23.,11.)))); material.clearcoatRoughness=mix(material.clearcoatRoughness,.13,water); material.clearcoat*=1.-max(suit,scalp);",lights_fragment_end:`
        #if NUM_DIR_LIGHTS > 0
          float facing=dot(normal,directionalLights[0].direction), glow=smoothstep(-.45,.08,facing)*smoothstep(.6,.08,facing)*(1.-max(suit,scalp));
          reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.42,.12,.06)*directionalLights[0].color*glow*.16;
        #endif
        reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(1.14,1.,.93),1.-max(suit,scalp));`},"if(uWoman>.5&&position.y<1.52) transformed+=objectNormal*.0018*smoothstep(.002,-.003,suitEdge(position));"),wear:n({roughness:.72,side:be},`
        vec3 c=uA; float leaf=vnoise(vP.xy*30.+vP.z*22.)+.5*vnoise(vP.yx*64.+vP.z*40.); c=mix(c,uB,smoothstep(.96,.99,leaf)*.9);
        c=mix(c,uB,smoothstep(.978,.98,vP.y)); c=mix(c,uB,smoothstep(.0055,.0045,abs(vP.y-.638)));
        diffuseColor.rgb=c*(.9+.14*vnoise(vP.xy*420.))*(1.-.32*uDamp*uWetness);`,{roughnessmap_fragment:"roughnessFactor=mix(roughnessFactor,.4,uDamp*uWetness);"}),hair:n({roughness:.5,sheen:.5,sheenRoughness:.4,sheenColor:new St(.5,.4,.32)},`
        float down=smoothstep(1.7,1.6,vP.y)*uWoman; vec2 along=mix(vec2(vP.x*430.+vP.z*70.,vP.y*14.+vP.z*22.),vec2(vP.x*430.+vP.z*360.,vP.y*13.),down);
        float s=vnoise(along)*.6+vnoise(along*vec2(.31,.7)+9.)*.4; vec3 c=uHair*(.45+1.05*s); c=mix(c,uHair*1.9+.03,smoothstep(.62,.9,vnoise(along*vec2(.17,.4)+31.))*.4);
        float tie=smoothstep(.013,.011,length(vP+vec3(0.,DROP,0.)-vec3(0.,1.796,-.106))-.015); c=mix(c,uB,tie*uWoman);
        diffuseColor.rgb=c*(1.-.4*uDamp*uWetness);`,{normal_fragment_maps:"normal=bumpNormal(normal,vViewPosition,s*.0016);",roughnessmap_fragment:"roughnessFactor=(.36+.34*s)*(1.-.42*uDamp*uWetness);"}),glasses:n({roughness:.06,metalness:.9,clearcoat:1,side:be},`
        float ly=vP.y+DROP-1.6915, lens=smoothstep(0.,.0008,lensEdge(vP+vec3(0.,DROP,0.)))*step(.03,vP.z); diffuseColor.rgb=mix(vec3(.015),mix(vec3(.05,.035,.03),vec3(.42,.24,.13),smoothstep(.014,-.02,ly)),lens);`)};this.meshes=Object.keys(r).map(o=>{let a=new bo(new ue,r[o]);return a.bindMode=Bl,a.bind(this.skeleton,new Vt),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,t.add(a),a.userData.part=o,a}),this.sway=oe(0,0,0),this.swayVel=oe(0,0,0),this.steer=0,this.stand=0,this.fly=0,this.climb=0,this.dip=0,this.dipVel=0,this.wasAir=!1,this.look=0,this.level=2,this.clock=0,this.shown=!0,this.blinkAt=Math.random()*3.7,this.recover(),this.setBody("man")}setBody(t){if(this.sex===t)return;this.sex=t,this.colors.uWoman.value=t==="woman"?1:0,this.body=Cd(t);let{bind:e}=this.body,i=new Vt;this.skeleton.boneInverses=Ks.map((n,r)=>Pd(e[n.a],e[n.b],this.#t(r)||O0,i).clone().invert()),this.setLevel(this.level)}#t(t){if(t<3||t>12)return null;let e=Ks[t].a.slice(-1),[i,n,r]=t<7?["sh","el","wr"]:["hip","kn","an"],{bind:o}=this.body;return oe(0,0,0).crossVectors(B0.subVectors(o[n+e],o[i+e]),k0.subVectors(o[r+e],o[n+e])).normalize()}setLevel(t){this.level=t;let e=this.body.geometry(t);for(let i of this.meshes){let n=e[i.userData.part];n&&(i.geometry=n),i.visible=this.shown&&!!n}}setColors(t,e,i,n,r){this.colors.uA.value.set(t),this.colors.uB.value.set(e),this.colors.uSkin.value.set(i),this.colors.uHair.value.set(n),this.colors.uIris.value.set(r)}recover(){this.hold={L:1,R:1},this.letGo={L:0,R:0},this.tone=1,this.stirred=0;for(let t in this.react)this.react[t].o.set(0,0,0),this.react[t].v.set(0,0,0)}jolt(t,e,i){this.swayVel.add(re.set(t,e,i))}strike(t,e,i){for(let r in this.react){let o=Math.exp(-this.local[r].distanceToSquared(t)/.075)*Gn(r);this.react[r].v.addScaledVector(e,o)}this.stirred=1.6,this.tone=Math.min(this.tone,1-.75*at(i,0,1)),this.jolt(e.x*.55,.35*i,e.z*.55);let n=this.local.chest.x-t.x<0?"L":"R";i>.45&&(this.letGo[n]=Math.max(this.letGo[n],.3+i*.55))}nearest(t){let e=9,i="body";for(let n of VS){re.subVectors(this.joints[n.b],this.joints[n.a]);let r=at(ai.subVectors(t,this.joints[n.a]).dot(re)/re.lengthSq(),0,1);hn.copy(this.joints[n.a]).addScaledVector(re,r);let o=hn.distanceTo(t)-n.r;o<e&&(e=o,i=n.zone,z0.copy(hn))}return{gap:e,zone:i,at:z0.clone()}}updateRide(t,{steer:e,speed:i,air:n,rise:r,accel:o,look:a,kick:l,kickPoint:c},h){let u=this.local,d=this.sway,f=this.swayVel,p=this.body,v=this.tone;this.clock+=h,this.tone=Math.min(v+h*(.35+v*.9),1);for(let rt of["L","R"])this.letGo[rt]=Math.max(this.letGo[rt]-h,0),this.hold[rt]=Re(this.hold[rt],this.letGo[rt]>0?0:1,this.letGo[rt]>0?22:9,h);for(let rt=0,ft=h/2;rt<2;rt++)f.addScaledVector(d,-(35+80*v)*ft).addScaledVector(o,-.42*ft).multiplyScalar(Math.exp(-(4+7*v)*ft)),d.addScaledVector(f,ft);d.x=at(d.x,-.42,.42),d.y=at(d.y,-.2,.22),d.z=at(d.z,-.25,.25),this.steer=Re(this.steer,e,7,h),this.look=Re(this.look,a,6,h),this.wasAir&&!n&&(this.dipVel+=at(this.fallSpeed*.3,.3,2.4)),n&&(this.fallSpeed=Math.max(-r,0)),this.wasAir=n,this.fly=Re(this.fly,n?1:0,n?7:10,h),this.climb=Re(this.climb,n?at(r/5,-1,1):0,7,h);for(let rt=0,ft=h/2;rt<2;rt++)this.dipVel=(this.dipVel-this.dip*95*ft)*Math.exp(-13*ft),this.dip=at(this.dip+this.dipVel*ft,-.05,.2);let{fly:m,climb:g,dip:y}=this,b=Math.max(g,0),M=Math.max(-g,0),A=m*(1-Math.abs(g)),_=t.elements;this.stand=Re(this.stand,n?1.5-b*1.5-M*.7:at(i/26,0,1)*.55,6,h);let x=this.steer,S=this.stand,E=0,w=0,I=0;l&&(I=l.side,E=de(0,.13,l.t)*(1-de(.42,.64,l.t)),w=de(.13,.235,l.t)*(1-de(.32,.48,l.t)),l.from&&(E=Math.max(E,l.from*(1-de(.1,.2,l.t))),w=Math.max(w,l.from*(1-de(0,.12,l.t)))));let D=x*.34+d.x*1.5+at(_[1],-.5,.5)*.6*m-I*(w*.5+E*.12),L=.6+at(i/30,0,1)*.22+(at(_[9],-.5,.5)*.6+b*.25-M*.15)*m+A*.4+y*1.6+d.z*1.4-d.y*1.1-w*.25;u.pelvis.set(x*.11+Math.sin(this.clock*5)*.025*m+d.x*.35+I*(w*.13-E*.03),.835+S*.17+d.y*.65+E*.09-y,-.36-S*.09+d.z*.4+(b*.06-M*.2)*m);let F=new Oe().setFromAxisAngle(M0,x*.42),O={L:null,R:null};for(let[rt,ft]of[["L",1],["R",-1]])O[rt]=oe(Zs.x*ft,Zs.y,Zs.z).applyQuaternion(F).add(ih);let z=x*.3+I*w*.35,k=oe(0,1,0),q=oe(1,0,0),W=(p.arm1+p.arm2)*.97+.07;for(let rt=0;rt<6;rt++){k.set(Math.sin(D),Math.cos(D)*Math.cos(L),Math.cos(D)*Math.sin(L)),u.belly.copy(u.pelvis).add(re.set(k.x*.5,1,k.z*.35).setLength(p.spine1)),u.chest.copy(u.belly).addScaledVector(k,p.spine2),q.set(Math.cos(z),0,-Math.sin(z)).addScaledVector(k,-(Math.cos(z)*k.x-Math.sin(z)*k.z)).normalize(),u.shL.copy(u.chest).addScaledVector(q,p.shoulder).addScaledVector(k,-.01),u.shR.copy(u.chest).addScaledVector(q,-p.shoulder).addScaledVector(k,-.01);let ft=0;for(let ht of["L","R"]){let Ut=(ai.subVectors(O[ht],u[`sh${ht}`]).length()-W)*de(.5,1,this.hold[ht]);Ut>ft&&(ft=Ut,hn.copy(ai).normalize())}if(ft<.002)break;L=Math.min(L+ft*1.1,1.35),u.pelvis.addScaledVector(hn,ft*.6)}let $=I*w*.5,et=I*(E*.15+w*.25),lt=oe(Math.cos($),Math.sin(et),-Math.sin($)).normalize();u.hipL.copy(u.pelvis).addScaledVector(lt,p.hip),u.hipR.copy(u.pelvis).addScaledVector(lt,-p.hip),u.hipL.y-=.03,u.hipR.y-=.03;let Wt=this.look,Y=k.clone().multiplyScalar(.45).add(oe(-D*.25,.8,.16)).normalize();u.head.copy(u.chest).addScaledVector(Y,p.neck),u.head.z+=.03;let _t=oe(Math.cos(Wt),-D*.35,-Math.sin(Wt));for(let[rt,ft]of[["L",1],["R",-1]]){let ht=O[rt],Ut=ht.clone().sub(u[`sh${rt}`]).normalize(),Ae=ht.addScaledVector(Ut,-.075);Ae.y+=.012;let kt=1-this.hold[rt];kt>.001&&Ae.lerp(oe(u[`sh${rt}`].x+ft*(.36+.08*Math.sin(this.clock*11)),u[`sh${rt}`].y+.12+.2*Math.sin(this.clock*8+ft),u[`sh${rt}`].z+.18*Math.cos(this.clock*8+ft)),de(0,1,kt)),ld(u[`sh${rt}`],Ae,p.arm1,p.arm2,oe(ft*1.1,-.35+S*.3,-.55),u[`el${rt}`],u[`wr${rt}`]);let jt=oe(ft*.385,.115,-.3),he=oe(ft*(.55+Math.abs(x)*.2),.4,1),Q=oe(ft*.12,-.25,1);l&&ft===I&&(jt.lerp(oe(ft*.42,.88,-.08),E),jt.lerp(c||oe(ft*1.35,1,.05),w),he.lerp(oe(ft*.35,1,.7),E),Q.lerp(oe(ft*.25,.75,.75),Math.max(E*.6,w))),ld(u[`hip${rt}`],jt,p.leg1,p.leg2,he,u[`kn${rt}`],u[`an${rt}`]),u[`to${rt}`].copy(u[`an${rt}`]).add(Q.setLength(p.foot))}this.#n(h);for(let rt of p.names)this.joints[rt].copy(u[rt]).applyMatrix4(t);this.headSide.copy(_t).transformDirection(t)}#n(t){if(this.stirred<=0||t<=0)return;this.stirred-=t;let e=this.local,i=Math.min(t,.034)/2,n=45+150*this.tone,r=5+11*this.tone,o=at(this.stirred*3,0,1),a=l=>l[0]==="a"||l[0]==="t"||l==="pelvis"?0:l[0]==="h"&&l!=="head"?.15:l[0]==="w"?1.4*(1-this.hold[l[2]]):Gn(l);for(let l in this.react){let{o:c,v:h}=this.react[l];for(let u=0;u<2;u++)h.addScaledVector(c,-n*i).multiplyScalar(Math.exp(-r*i)),c.addScaledVector(h,i);c.clampLength(0,.42),a(l)>0&&e[l].addScaledVector(c,o*Math.min(a(l)*1.6,1))}for(let l=0;l<6;l++)for(let c of this.body.links)c.flex||this.#r(e,c.a,c.b,c.d,a(c.a),a(c.b))}finish(t,e,i){this.#c(t),this.sex==="woman"&&(this.#e(t,e),this.#i(e,i))}#e(t,e){let i=this.colors.uFace.value,n=(this.clock+this.blinkAt)%3.7,r=n<.16?Math.sin(n/.16*Math.PI):0,o=t?0:de(.75,.35,this.tone);i.x=Re(i.x,at(this.look*1.2+this.steer*.5,-1,1),9,e),i.y=Math.max(r,Re(i.y,o*.75,20,e)),i.z=Re(i.z,t?.9:o*.8,14,e),i.w=Re(i.w,t?1:-o,14,e)}#i(t,e){let i=this.tail,n=this.bones[2].matrixWorld,r=this.skeleton.boneInverses[2],o=Math.min(t,.05)/3,a=u=>qS.copy(wn[u]).applyMatrix4(r).applyMatrix4(n),l=a("hair0").clone();i[0].p.distanceToSquared(l)>9&&i.forEach((u,d)=>{u.p.copy(a(da[d])),u.o.copy(u.p)});let c=i[0].p.clone(),h=YS.copy(this.joints.head).setY(this.joints.head.y+.042);for(let u=1;u<=3&&o>0;u++){i[0].p.lerpVectors(c,l,u/3),i[0].o.copy(i[0].p);for(let d=1;d<i.length;d++){let f=i[d];re.subVectors(f.p,f.o);let p=re.length()/o,v=e>f.p.y;re.multiplyScalar(Math.exp(-(v?6:1.2+p*.11)*o)),f.o.copy(f.p),f.p.add(re),f.p.y+=(v?2:-9.81)*o*o,f.p.x+=Math.sin(this.clock*17+d)*p*.05*o*o*60,f.p.lerp(a(da[d]),.012/d)}for(let d=0;d<5;d++)for(let f=1;f<i.length;f++){let p=wn[da[f]].distanceTo(wn[da[f-1]]);re.subVectors(i[f].p,i[f-1].p);let v=re.length()||1e-5,m=f===1?1:.6;i[f].p.addScaledVector(re,(p-v)/v*m),f>1&&i[f-1].p.addScaledVector(re,-(p-v)/v*(1-m)),re.subVectors(i[f].p,h);let g=re.length();g<.128&&i[f].p.addScaledVector(re,.128/(g||1)-1),ai.subVectors(this.joints.chest,this.joints.pelvis);let y=at(hn.subVectors(i[f].p,this.joints.pelvis).dot(ai)/ai.lengthSq(),0,1.15);hn.addScaledVector(ai,-y);let b=hn.length();b<.15&&i[f].p.addScaledVector(hn,.15/(b||1)-1)}}for(let u=0;u<i.length-1;u++)Pd(i[u].p,i[u+1].p,this.headSide,this.bones[13+u].matrixWorld)}startRagdoll(t,e,i,n,r,o){let{names:a}=this.body,l=oe(0,0,0),c=1/60;for(let h of a){let u=this.joints[h];l.crossVectors(e,re.subVectors(u,i)).clampLength(0,5).add(t),l.addScaledVector(n,.55+(r?.9*Math.exp(-u.distanceToSquared(r)/.12)*Gn(h):.45*at((u.y-this.joints.pelvis.y)*2+.4,0,1))),l.x+=(Math.random()-.5)*.6,l.z+=(Math.random()-.5)*.6,this.prev[h].copy(u).addScaledVector(l,-c)}this.ragStep=c,this.age=0,this.phase=Math.random()*6,this.slack=r?.35:.15,this.cling=o?{n:`wr${o}`,sh:`sh${o}`,t:.3+Math.random()*.4,at:this.joints[`wr${o}`].clone()}:null}updateRagdoll(t,{ocean:e,terrain:i,world:n,viewTime:r,racers:o},a){let l=Math.max(Math.ceil(t*60-.2),1),c=t/l,h=this.joints,{names:u,links:d}=this.body,f=0,p=0,v=o.filter(g=>g.pos.distanceToSquared(h.pelvis)<16&&(g!==a||this.age>.45)),m=g=>$S.set(Zs.x*(g==="L"?1:-1),Zs.y,Zs.z).add(ih).applyMatrix4(a.matrix);for(let g=0;g<l&&c>0;g++){let y=c/this.ragStep;this.ragStep=c,this.age+=c,this.clock+=c;let b=e.height(h.chest.x,h.chest.z,r)-h.chest.y>-.05;this.#a(c,b);for(let A of u){let _=h[A],x=this.prev[A],S=Dd[A]!==void 0||A[0]==="s",E=e.height(_.x,_.z,r)-_.y,w=(_.x-x.x)*y,I=(_.y-x.y)*y,D=(_.z-x.z)*y,L=-9.81;if(E>0){let F=Math.hypot(w,D)/c,O=Math.hypot(F,I/c),z=Math.exp(-(1.5+O*.15)*c);O>6&&E<.25&&(f=Math.max(f,O)),S&&E<.22&&F>8&&(L+=Math.min(F*F*.3,60)*(1-E/.22)),w*=z,I*=Math.exp(-(3.2+O*.22)*c),D*=z,L+=9.81*(A==="chest"||A==="head"||A[0]==="s"?1.95:S?1.25:1.02)*Math.min(E/.18,1.3)}x.copy(_),_.x+=w,_.y+=I+L*c*c,_.z+=D}let M=this.cling;M&&(M.t-=c,M.at.copy(m(M.n[2])),(M.t<=0||h[M.sh].distanceTo(M.at)>.95)&&(this.cling=null));for(let A=0;A<10;A++){for(let{a:_,b:x,d:S}of d)this.#r(h,_,x,S,Gn(_),Gn(x));for(let{a:_,b:x,d:S}of zS)h[_].distanceToSquared(h[x])<S*S&&this.#r(h,_,x,S,Gn(_),Gn(x));for(let{a:_,b:x,d:S}of HS)h[_].distanceToSquared(h[x])>S*S&&this.#r(h,_,x,S,1,1);this.#s(),this.cling&&h[this.cling.n].copy(this.cling.at)}for(let A of u){let _=h[A],x=this.prev[A];for(let I of v)p=Math.max(p,this.#o(_,x,I,c));let S=i.heightAt(_.x,_.z)+.05,E=n.rampAt(_.x,_.z),w=E&&E.y>S&&_.y>E.y-.6?E.y+.05:S;_.y<w&&(p=Math.max(p,(x.y-_.y)/c),_.y=w,x.y=w,x.x+=(_.x-x.x)*.22,x.z+=(_.z-x.z)*.22)}this.#l(3)}return this.headSide.subVectors(h.shL,h.shR),{splash:f,knock:p}}#o(t,e,i,n){re.subVectors(t,i.pos);let r=re.dot(i.Z);if(Math.abs(r)>1.45)return 0;re.addScaledVector(i.Z,-at(r,-1.05,1.05));let o=re.length(),a=.5;if(o>a||o<1e-4)return 0;re.divideScalar(o),ai.subVectors(t,e).addScaledVector(i.vel,-n);let l=-ai.dot(re)/n;return t.addScaledVector(re,a-o),l>0?(ai.addScaledVector(re,l*n*1.15).multiplyScalar(.8).addScaledVector(i.vel,n),e.subVectors(t,ai),i.vel.addScaledVector(re,-Math.min(l,8)*.02)):e.addScaledVector(re,a-o),l}#a(t,e){let i=this.joints,n=at((this.age-this.slack)*2.2,0,1)*(e?30:70);if(Id.subVectors(i.chest,i.pelvis).normalize(),Ld.subVectors(i.shL,i.shR).normalize(),$r.crossVectors(Ld,Id),n<=0)return;let r=this.age,o=oe(0,0,0),a=(l,c,h,u,d)=>{let f=ZS.copy(i[c]).addScaledVector(Ld,h).addScaledVector(Id,u).addScaledVector($r,d).sub(i[l]).multiplyScalar(n).clampLength(0,45);i[l].addScaledVector(f,t*t),o.addScaledVector(f,-t*t*.12)};for(let[l,c]of[["L",1],["R",-1]]){let h=r*(e?3.6:10)+this.phase+(c>0?0:2.4),u=Math.sin(h),d=Math.cos(h);e?(a(`wr${l}`,`sh${l}`,c*(.38+.1*d),.02+.08*u,.28),a(`kn${l}`,`hip${l}`,c*.08,-.36,.16+.16*u),a(`an${l}`,`kn${l}`,0,-.38,-.12+.14*d)):(a(`wr${l}`,`sh${l}`,c*.34,.2+.24*u,.22+.2*d),a(`kn${l}`,`hip${l}`,c*.1,-.26+.1*u,.28),a(`an${l}`,`kn${l}`,0,-.28,-.24+.14*d))}i.chest.add(o),i.pelvis.add(o)}#s(){let t=this.joints;for(let e of["L","R"])for(let[i,n,r,o]of[["hip","kn","an",1],["sh","el","wr",-1]]){let a=t[n+e],l=re.copy(t[i+e]).add(t[r+e]).multiplyScalar(.5).sub(a).dot($r)*o;l>0&&(a.addScaledVector($r,l*o*.3),t[i+e].addScaledVector($r,-l*o*.1),t[r+e].addScaledVector($r,-l*o*.2))}}#r(t,e,i,n,r,o){let a=t[e],l=t[i],c=r+o;if(c<=0)return;re.subVectors(l,a);let h=re.length()||1e-5;re.multiplyScalar((h-n)/h/c),a.addScaledVector(re,r),l.addScaledVector(re,-o)}#l(t){for(let e=0;e<t;e++)for(let{a:i,b:n,d:r}of this.body.links)this.#r(this.joints,i,n,r,Gn(i),Gn(n))}savePose(){for(let t of this.body.names)this.saved[t].copy(this.joints[t]);this.recover()}blendFromSaved(t){let e=de(0,1,t),i=Math.sin(t*Math.PI)*.35;for(let n of this.body.names)this.joints[n].lerpVectors(this.saved[n],this.joints[n],e),this.joints[n].y+=i;this.#l(8)}#c(t){let e=this.joints,i=WS.subVectors(e.hipL,e.hipR),n=XS.subVectors(e.shL,e.shR),r=(l,c,h,u)=>{let d=GS.crossVectors(B0.subVectors(e[h],e[c]),k0.subVectors(e[u],e[h])),f=this.hint[l]||=oe(0,0,0);return d.lengthSq()<1e-7||(d.normalize(),t&&f.lengthSq()>0?(d.dot(f)<0&&d.negate(),f.lerp(d,.35).normalize()):f.copy(d)),f},o={L:r("aL","shL","elL","wrL"),R:r("aR","shR","elR","wrR")},a={L:r("lL","hipL","knL","anL"),R:r("lR","hipR","knR","anR")};for(let l=0;l<13;l++){let c=Ks[l],h=c.a[c.a.length-1],u=l===0?i:l===1?n:l===2?this.headSide:l<7?o[h]:a[h];Pd(e[c.a],e[c.b],u,this.bones[l].matrixWorld)}}get center(){return this.joints.pelvis}set visible(t){this.shown=t,this.setLevel(this.level)}},B0=oe(0,0,0),k0=oe(0,0,0),GS=oe(0,0,0),WS=oe(0,0,0),XS=oe(0,0,0),z0=oe(0,0,0),qS=oe(0,0,0),YS=oe(0,0,0),$S=oe(0,0,0),Id=oe(0,1,0),Ld=oe(1,0,0),$r=oe(0,0,1),ZS=oe(0,0,0);var qe=C,ps=380,si=new qe(340,360,95),lh=9.81,X0=5600,H0=X0/961,JS=2,Kr=[];for(let[s,t,e]of[[-1.4,.44,-.24],[-.5,.48,-.3],[.45,.46,-.3],[1.35,.24,-.08]])for(let i of[-1,0,1])Kr.push(new qe(i*t,e+Math.abs(i)*.08,s));var jS=ps*lh/Kr.length/.24,Nd=.225,QS=.4,V0=.66,tb=.5,G0=.4,q0=.5,Zr={slant:.16,begin:.45,flight:.95,spin:4.6,most:7.5},Fd=new qe,Wn=new qe,Ve=new qe,Pe=new qe,eb=new qe,Ud=new qe,Ge=new qe,fs=new Oe,fa={},W0=new Vt,ib=new qe,Xn={margin:5,free:1,limit:3,skip:30,shoved:2},ch=class{constructor(t,e,i){this.index=t,this.world=i,this.model=S0(),this.rider=new ah(e),e.add(this.model.group),this.pos=new qe,this.vel=new qe,this.quat=new Oe,this.omega=new qe,this.prevPos=new qe,this.prevQuat=new Oe,this.X=new qe(1,0,0),this.Y=new qe(0,1,0),this.Z=new qe(0,0,1),this.mass=ps,this.inertia=si,this.stun=0,this.lastVel=new qe,this.accel=new qe,this.input={throttle:0,brake:0,steer:0,boost:!1},this.wake={x:0,z:0,px:0,pz:0,hx:0,hz:0,fx:0,fz:1,push:0,foam:0,lift:1},this.matrix=new Vt,this.view=this.model.group.position,this.puppet=null,this.slot=t,this.damp=.4}setPreset(t,e){Object.assign(this,{name:e?"YOU":t.name,color:t.a,isPlayer:e}),this.model.setColors(t.a,t.b,t.flag),this.rider.setBody(t.sex),this.rider.setColors(t.a,t.b,t.skin,t.hair,t.eyes||"#5a3a22")}place(t,e){let{course:i,ocean:n}=this.world,r=i.tangentAt(t);i.at(t,e,this.pos),this.pos.y=n.height(this.pos.x,this.pos.z,this.world.time)+.15,this.quat.setFromAxisAngle(Ge.set(0,1,0),Math.atan2(r.x,r.z)),this.vel.set(0,0,0),this.omega.set(0,0,0),this.lastVel.set(0,0,0),this.prevPos.copy(this.pos),this.prevQuat.copy(this.quat),this.courseIndex=i.nearest(this.pos.x,this.pos.z).index,this.syncAxes()}reset(t,e){this.place(t,e),Object.assign(this,{dist:t,lap:1,balance:100,boost:this.isPlayer?25:45,state:"ride",timer:0,kick:null,kickCooldown:0,airTime:0,offRamp:9,launch:0,flip:{dir:0,turned:0,goal:0,done:0},wet:1,finished:0,offTime:0,stuck:0,protect:0,kos:0,upside:0,slam:0,sore:0,boosting:!1,lateral:0,power:1,invuln:0,stun:0,attack:null,drift:{held:0,side:0},burst:0,out:null,away:0,shoved:0}),this.rider.recover(),this.input.throttle=this.input.brake=this.input.steer=0}syncAxes(){this.X.set(1,0,0).applyQuaternion(this.quat),this.Y.set(0,1,0).applyQuaternion(this.quat),this.Z.set(0,0,1).applyQuaternion(this.quat)}get speed(){return this.vel.dot(this.Z)}get riding(){return this.state==="ride"}toWorld(t){return t.applyMatrix4(this.matrix)}toLocal(t){return t.applyMatrix4(W0.copy(this.matrix).invert())}step(t){let{ocean:e,terrain:i,world:n,time:r}=this.world,o=this.input,a=this.state==="ride";if(this.puppet){this.puppet.step(t,r);return}this.prevPos.copy(this.pos),this.prevQuat.copy(this.quat),this.syncAxes();let l=eb.set(0,-ps*lh,0),c=Ud.set(0,0,0),h=0,u=!1,d=0,f=this.speed,p=at(Math.abs(f)/26,0,1.2),v=this.omega.clone().applyQuaternion(this.quat),m=!1,g=n.rampAt(this.pos.x,this.pos.z),y=g&&this.pos.y>g.y-.1;for(let F=0;F<Kr.length;F++){Wn.copy(Kr[F]).applyQuaternion(this.quat),Ve.copy(this.pos).add(Wn),Pe.crossVectors(v,Wn).add(this.vel),e.sample(Ve.x,Ve.z,r,fa);let O=fa.h-Ve.y,z=0,k=0,q=0;if(O>0){h++,F<3&&(m=!0);let et=Pe.y-fa.vy,lt=Math.min(O/.12,1),Wt=et<0?250+55*Math.min(-et,12):170,Y=jS*Math.min(O,.95)*(1+p*.35);k=Math.max(Y-Wt*et*lt,-200),z=-fa.sx*Y*.65,q=-fa.sz*Y*.65,et<d&&(d=et)}let W=i.heightAt(Ve.x,Ve.z)-Ve.y;W>0&&(k+=Math.max(16e3*Math.min(W,.6)-1300*Pe.y,0),z-=Pe.x*95,q-=Pe.z*95,this.grounded=.2);let $=n.rampAt(Ve.x,Ve.z);if($){let et=$.y-Ve.y;if(et>0&&(y||et<q0)){Ge.set(-$.slope*$.tx,1,-$.slope*$.tz).normalize();let lt=Math.max(15e3*Math.min(et,.8)-1e3*Pe.dot(Ge),0);z+=Ge.x*lt*.85,k+=Ge.y*lt,q+=Ge.z*lt*.85,u=!0,this.launch=this.X.x*$.tx+this.X.z*$.tz}}l.x+=z,l.y+=k,l.z+=q,c.x+=Wn.y*q-Wn.z*k,c.y+=Wn.z*z-Wn.x*q,c.z+=Wn.x*k-Wn.y*z}let b=at(h/Kr.length*2.2,0,1);this.wet=b,this.grounded=Math.max((this.grounded||0)-t,0);let M=h===0&&!u;u?this.offRamp=0:this.offRamp+=t,M?this.airTime+=t:(this.airTime>.22&&h&&(this.slam=Math.max(this.slam,at(-d/8,.15,1.6)),this.landedAir=this.airTime,this.#n()),h&&(this.airTime=0));let A=this.vel.dot(this.X);this.lateral=A;let _=a?o.throttle:0,x=a&&o.boost&&this.boost>0&&_>0;x&&(this.boost=Math.max(this.boost-27*t,0)),this.burst=a?Math.max(this.burst-t,0):0,this.boosting=x||this.burst>0&&_>0;let S=this.drift.held>bn.slide;if(m||u){let F=X0*_*this.power*(this.boosting?x&&this.burst>0?1.95:1.6:1)-(a?o.brake:0)*(f>0?3600:1700);l.addScaledVector(this.Z,F),c.addScaledVector(this.X,-F*.1)}if(b>0){this.world.world.inLilies(this.pos.x,this.pos.z)&&l.addScaledVector(this.Z,-H0*JS*f*Math.abs(f)*b*(this.boosting?.35:1)),l.addScaledVector(this.Z,-(H0*f*Math.abs(f)+25*f+(a?0:260*f))*b);let F=a?S?1.9:2.9:1.2;l.addScaledVector(this.X,-ps*F*A*b),S&&f>5&&l.addScaledVector(this.Z,ps*F*b*Math.min(A*A/f,7)*.85)}else l.addScaledVector(this.vel,-.35*this.vel.length());fs.copy(this.quat).conjugate(),c.applyQuaternion(fs);let E=this.stun*Math.sin(r*13+this.index*2),w=a?at(o.steer*(1-this.stun*.45)+E*.5,-1,1):0,I=de(.5,9,Math.abs(f))*(.35+.65*Math.max(_,.45))*(f<-.5?-1:1),D=(S?.38:1)*w*Ti(1.7,1.12,de(8,32,f))*I+w*.35*_;if(M)this.#t(t,c,w,a);else{c.y+=(D-this.omega.y)*si.y*(5.5*b+.35);let F=-w*.5*de(3,20,f),O=Ge.set(0,1,0).applyQuaternion(fs),z=Math.atan2(O.x,O.y);c.z+=(F-z)*si.z*(24*b+7)-this.omega.z*si.z*(5*b+2.4);let k=Math.atan2(O.z,O.y),q=b>0?.03:at(this.vel.y*.035,-.28,.3)+(a?(o.brake-0)*.35:0);c.x+=(k-q)*si.x*(3*b+6*(1-b))-this.omega.x*si.x*(2.6*b+2.4)}this.vel.addScaledVector(l,t/ps),this.omega.x+=c.x/si.x*t,this.omega.y+=c.y/si.y*t,this.omega.z+=c.z/si.z*t;let L=this.omega.length();L>9&&this.omega.multiplyScalar(9/L),this.pos.addScaledVector(this.vel,t),L>1e-6&&(M&&Fd.set(0,G0,0).applyQuaternion(this.quat),fs.setFromAxisAngle(Ge.copy(this.omega).divideScalar(this.omega.length()),this.omega.length()*t),this.quat.multiply(fs).normalize(),M&&this.pos.add(Fd).sub(Ge.set(0,G0,0).applyQuaternion(this.quat))),this.upside=this.Y.y<.1&&b>0?this.upside+t:0}#t(t,e,i,n){let r=Ge.set(0,1,0).applyQuaternion(fs),o=this.omega,a=this.flip;if(!n){a.dir=0,e.addScaledVector(Fd.set(o.x*si.x,o.y*si.y,o.z*si.z),-.3);return}let l=(this.vel.y+Math.sqrt(Math.max(this.vel.y*this.vel.y+2*lh*(this.pos.y-.2),0)))/lh,c=Math.atan2(r.x,r.y),h=-i;if(!a.dir&&this.isPlayer&&this.offRamp<Zr.begin&&Math.abs(h)>.6&&h*this.launch>0&&Math.abs(this.launch)>Zr.slant&&l>Zr.flight&&(a.dir=Math.sign(h),a.turned=a.dir*c,a.goal=Math.PI*2),a.dir){a.turned+=a.dir*o.z*t,a.goal-a.turned<.9&&h*a.dir>.6&&l>(a.goal-a.turned+Math.PI*2)/Zr.spin+.2&&(a.goal+=Math.PI*2),a.turned<1.6&&h*a.dir<.3&&(a.dir=0);let p=a.goal-a.turned;p<.12&&(a.done+=Math.round(a.goal/(Math.PI*2)),a.dir=0);let v=at(p/Math.max(l-.25,.1),Zr.spin,Zr.most);a.dir&&(e.z+=(a.dir*Math.min(v,p*4+.4)-o.z)*si.z*11)}a.dir||(e.z+=((-i*.3-c)*5-o.z*2.6)*si.z),e.y+=((a.dir?0:i*.3)-o.y)*si.y*.6;let u=Math.hypot(r.x,r.y);if(u<.2)return;let d=at(this.vel.y*.035,-.28,.3)+this.input.brake*.35,f=(Math.asin(at(r.z,-1,1))-d)*6;e.x+=r.y/u*f*si.x-o.x*si.x*2.4,e.y-=r.x/u*f*si.y+(a.dir?o.y*si.y*1.8:0)}#n(){let t=this.flip,e=t.done+(t.dir?Math.floor((t.turned+.7)/(Math.PI*2)):0);e&&this.riding&&this.Y.y>.6&&this.world.events.push({type:"flip",racer:this,turns:e}),t.dir=t.done=0}tryKick(t){let e=this.kick;return!this.riding||this.kickCooldown>0||e&&!(e.done&&(e.side===t||e.t>tb))?!1:(this.kick={t:0,side:t,done:!1,force:1,from:this.#i(t)},this.kickCooldown=.34,this.isPlayer&&(this.world.net?.kicked(t),this.#e(t)),!0)}attacker(){return this.world.racers.find(t=>t!==this&&!t.puppet&&t.riding&&(t.attack?t.attack.target===this:t.kick?.target===this&&!t.kick.done&&!t.kick.blocked))||null}sideOf(t){return Math.sign(Pe.subVectors(t.pos,this.pos).dot(this.X))||1}#e(t){let{kick:e,world:i}=this,{difficulty:n,racers:r}=i,o=this.attacker();if(o&&this.sideOf(o)===t){o.countered(this),o.attack=null,o.kick&&(o.kick.blocked=!0),e.grade="counter",e.force=xd.counter;return}let a=this.findTarget(r,t,3.2);if(e.grade=a?Wc(Pe.subVectors(a.pos,this.pos).dot(this.Z)):"fair",e.force=Math.max(xd[e.grade],a?.puppet?0:n.forgive),!a||e.grade==="perfect"||(e.grade==="poor"&&e.force<1&&(this.stun=Math.max(this.stun,.4)),a.puppet))return;let l=Math.random();l<n.counter&&a.kickCooldown<=.5?(e.blocked=!0,this.countered(a)):l<n.counter+n.dodge&&(e.blocked=!0,a.vel.addScaledVector(this.X,t*4.5),i.events.push({type:"dodged",racer:a,target:this}))}countered(t){let e=this.sideOf(t);this.balance=Math.max(this.balance-Qm,Math.min(this.balance,5)),this.sore=5,this.stun=Math.max(this.stun,.9),this.rider.shown!==!1&&this.rider.jolt(-e*3,.4,-.6),this.vel.addScaledVector(this.X,-e*2.5),this.world.events.push({type:"counter",racer:t,target:this,at:this.pos.clone().setY(this.pos.y+1)})}#i(t){let e=this.kick;return e?.side===t&&e.t>Nd?1-de(.32,.48,e.t):0}showKick(t,e){this.riding&&(this.kick={t:at(e,0,.2),side:t,done:!1,from:this.#i(t)})}findTarget(t,e,i=2.9){let n=null,r=1/0;for(let o of t){if(o===this||!o.riding||o.invuln>0)continue;Pe.subVectors(o.pos,this.pos);let a=Pe.dot(this.X),l=Pe.dot(this.Z);if(Math.abs(Pe.y)>1.6||Math.abs(l)>2.3||Math.abs(a)>i||e&&a*e<.25)continue;let c=Math.abs(a)+Math.abs(l)*.6;c<r&&(r=c,n=o)}return n}update(t,e,i){let{course:n,ocean:r,viewTime:o,events:a}=this.world,l=this.rider;this.kickCooldown=Math.max(this.kickCooldown-t,0),this.invuln=Math.max(this.invuln-t,0),this.riding&&!this.puppet&&(this.sore=Math.max(this.sore-t,0),this.stun=Math.max(this.stun-t*1.1,0),this.sore===0&&(this.balance=Math.min(this.balance+7*t,100)),this.isPlayer||(this.boost=Math.min(this.boost+2.2*t,100)));let c=n.nearest(this.pos.x,this.pos.z,this.courseIndex),h=c.index-this.courseIndex;h>n.count/2?h-=n.count:h<-n.count/2&&(h+=n.count),this.courseIndex=c.index,this.puppet||(this.dist+=h*n.step),this.offset=c.distance;let u=n.tangents[c.index];this.wrongWay=this.speed>5&&this.Z.x*u.x+this.Z.z*u.z<-.3;let d=this.world.racing&&this.riding&&this.vel.length()<2.5;this.stuck=d?this.stuck+t:0,this.offTime=c.distance>80?this.offTime+t:0,!this.puppet&&(this.offTime>2.5||this.stuck>(this.isPlayer?6:3)&&(this.grounded>0||!this.isPlayer))&&this.recover(),this.isPlayer&&this.#o(t,c),this.upside>1.2&&this.riding&&!this.puppet&&this.knockOff(new qe(0,1.2,0),null);let f=Ve.lerpVectors(this.prevPos,this.pos,e),p=fs.slerpQuaternions(this.prevQuat,this.quat,e);if(this.model.group.position.copy(f),this.model.group.quaternion.copy(p),this.model.group.updateMatrixWorld(),this.matrix.copy(this.model.group.matrixWorld),t>0){let v=p.clone().conjugate();Pe.subVectors(this.vel,this.lastVel).divideScalar(t).clampLength(0,45).applyQuaternion(v),this.accel.lerp(Pe,1-Math.exp(-22*t)),this.lastVel.copy(this.vel)}if(this.isPlayer&&this.#r(t),this.riding||(this.attack=null),this.kick&&this.#u(t,i),this.state==="fallen"){let{splash:v,knock:m}=l.updateRagdoll(t,this.world,this);this.knockWait=Math.max((this.knockWait||0)-t,0),m>4&&this.knockWait===0&&(this.knockWait=.35,a.push({type:"thud",racer:this,at:l.center.clone(),power:m})),this.splashWait=Math.max((this.splashWait||0)-t,0),v>0&&this.splashWait===0&&(this.splashWait=.28,a.push({type:"bodySplash",racer:this,at:l.center.clone(),power:at(v/24,.2,.9)})),this.puppet?this.puppet.pullRider(t):this.#c(t)}else{let v=this.kick?.target?this.#h(this.kick):null,m=n.at(this.dist+18+this.speed*.5,0,Pe),g=Lc(Math.atan2(m.x-this.pos.x,m.z-this.pos.z)-Math.atan2(this.Z.x,this.Z.z)),y=this.kick?this.kick.side*.9:0;l.updateRide(this.matrix,{steer:this.input.steer,speed:this.speed,air:this.airTime>.12,rise:this.vel.y,accel:this.accel,look:y||at(g,-.7,.7)*(this.world.racing?1:0),kick:this.kick,kickPoint:v},t),this.state==="mount"&&(this.timer-=t,l.blendFromSaved(1-at(this.timer/.75,0,1)),this.timer<=0&&(this.state="ride",this.balance=100,this.invuln=2.2,l.recover()))}this.#l(t),l.finish(this.state==="fallen",t,r.height(l.joints.chest.x,l.joints.chest.z,o)),this.model.handle.quaternion.setFromAxisAngle(nb,l.steer*.42),this.#f(t)}#o(t,{index:e,distance:i}){if(this.shoved=this.riding?Math.max(this.shoved-t,0):Xn.shoved,!this.world.racing||this.finished){this.out=null,this.away=0;return}if(this.out&&i<as){let{dist:n,path:r}=this.out;if(this.dist-n-r>Xn.skip){this.#a(!0);return}this.out=null}if(!this.out&&i>as+Xn.margin){let{points:n,tangents:r}=this.world.course,o=n[e],a=r[e];this.out={dist:this.dist,path:0,side:Math.sign((this.pos.x-o.x)*a.z-(this.pos.z-o.z)*a.x)||1}}if(!this.out){this.away=Math.max(this.away-t,0);return}this.out.path+=Math.hypot(this.vel.x,this.vel.z)*t,!(this.shoved>0)&&(this.away+=t,this.away>Xn.free+Xn.limit&&this.#a(!1))}#a(t){this.recover(),this.away=0,this.world.events.push({type:"putBack",racer:this,shortcut:t})}#s(){let{points:t,tangents:e}=this.world.course,i=t[this.courseIndex],n=e[this.courseIndex];this.out&&(this.dist=Math.min(this.dist,this.out.dist+this.out.path));let r=at((this.pos.x-i.x)*n.z-(this.pos.z-i.z)*n.x,-10,10);this.out=null,this.recover(r),this.away=0,this.balance=100,this.isPlayer&&this.world.events.push({type:"putBack",racer:this})}get offCourseLeft(){return this.out&&this.away>Xn.free?at(1-(this.away-Xn.free)/Xn.limit,0,1):null}#r(t){let e=this.drift,{steer:i,throttle:n}=this.input,r=Math.sign(i);if(!this.riding||!this.world.racing){e.held=0,e.lost=!1;return}let o=Math.abs(i)>.72&&(!e.side||r===e.side);if(o&&this.speed>13&&n>0){this.wet>.1&&!e.lost&&(e.held+=t),e.side=r,e.held>bn.lost&&(e.held=0,e.lost=!0,this.stun=Math.max(this.stun,.45),this.vel.multiplyScalar(.88),this.world.events.push({type:"spill",racer:this}));return}let a=Xc(e.held),l=o?0:e0(a);l&&(this.burst=l,this.world.events.push({type:"drift",racer:this,full:a===1})),e.held=0,e.side=0,e.lost=!1}#l(t){let e=this.state==="fallen"||this.slam>.5,i=e?1:.4+.45*at(this.speed/28,0,1);this.damp=at(this.damp+(i-this.damp)*(1-Math.exp(-(e?9:i>this.damp?.6:.07)*t)),0,1),this.model.setDamp(this.damp),this.rider.colors.uDamp.value=this.damp}#c(t){let e=this.rider;this.timer-=t,Pe.subVectors(e.center,this.pos).setY(0);let i=Pe.length();if(i>1.4&&this.vel.addScaledVector(Pe.normalize(),Math.min(i*2.2,16)*t),this.timer<=0){let{course:n,racing:r}=this.world,o=n.tangents[this.courseIndex];if(r&&!this.finished&&(this.offset>as||this.Z.x*o.x+this.Z.z*o.z<.2)){this.#s();return}this.state="mount",this.timer=.75,i>5&&(this.pos.set(e.center.x,this.pos.y,e.center.z),this.vel.multiplyScalar(.2),this.prevPos.copy(this.pos)),e.savePose()}}setDetail(t){if(this.near===t)return;this.near=t;let e=i=>{!i.isMesh||i.userData.minor||(i.layers.set(t?0:2),i.userData.casts===void 0&&(i.userData.casts=i.castShadow),i.castShadow=t&&i.userData.casts)};this.model.group.traverse(e),this.rider.meshes.forEach(e)}setShown(t){this.rider.shown!==t&&(this.rider.visible=t)}setLevel(t){this.level!==t&&(this.level=t,this.model.setLevel(t),this.rider.setLevel(t))}#h({target:t,high:e}){let i=t.rider.joints;return ib.copy(i.belly).lerp(e?i.head:i.chest,e?1:.55).applyMatrix4(W0.copy(this.matrix).invert())}#u(t,e){let i=this.kick,n=this.rider;if(i.t+=t,this.puppet){!i.target&&i.t<Nd&&(i.target=this.findTarget(e,i.side,3)),i.t>=V0&&(this.kick=null);return}i.blocked?i.target=null:!i.target&&!i.done&&i.t<Nd&&(i.target=this.findTarget(e,i.side,3),i.high=Math.random()<.28);let r=i.target;if(r&&!i.done){Pe.subVectors(r.pos,this.pos);let o=Pe.dot(this.X)*i.side,a=Pe.dot(this.Z),l=Ve.subVectors(this.vel,r.vel),c=at((o-1.22)*9,-1,6.5),h=at(a*5,-4,4);if(this.vel.addScaledVector(this.X,i.side*at(c-l.dot(this.X)*i.side,0,65*t)),this.vel.addScaledVector(this.Z,at(h-l.dot(this.Z),-26*t,26*t)),i.t>.15){let u=i.side>0?"L":"R",d=Ud.copy(n.joints[`an${u}`]).lerp(n.joints[`to${u}`],.6),f=r.riding&&r.invuln<=0&&r.rider.nearest(d);f&&f.gap<.13&&(i.done=!0,this.#d(r,i.side,f,d))}}!i.done&&i.t>QS&&(i.done=!0,i.target=null,n.jolt(i.side*2.4,-.2,.3),this.omega.z-=i.side*.7,this.balance=Math.max(this.balance-3,5),this.world.events.push({type:"miss",racer:this,side:i.side}),this.isPlayer&&this.world.net?.missed(i.side)),i.t>=V0&&(this.kick=null)}#d(t,e,{zone:i,at:n},r){let o=this.X.clone().multiplyScalar(e).setY(0).normalize(),a=at(Pe.subVectors(this.vel,t.vel).dot(o),0,8),{force:l,grade:c}=this.kick,h=(1+a*.06+(this.boosting?.2:0))*l,u=Math.min(h,1.7);if(o.y=i==="head"?.12:.22,ua(this,Ge.copy(o).multiplyScalar(ps*4.3*u).multiplyScalar(-.34),r,.12),this.rider.jolt(-e*1.6,0,-.3),t.puppet){t.takeHit(this,{zone:i,at:n,push:o,power:u,damage:0,grade:c}),this.world.net.claim(t,e,{zone:i,at:n,push:o,power:h});return}let d=(this.isPlayer?46:t.isPlayer?22*this.world.difficulty.damage:32)*h*r0[i];this.isPlayer||(this.boost=Math.min(this.boost+12,100)),t.takeHit(this,{zone:i,at:n,push:o,power:u,damage:d,grade:c,ko:t.balance-d<=0})}takeHit(t,{zone:e,at:i,push:n,power:r=1,damage:o,ko:a,confirmed:l,seen:c,grade:h}){if(!this.riding)return;this.puppet||(this.balance=a?0:l?Math.max(this.balance-o,1):this.balance-o,this.sore=5,this.shoved=Xn.shoved);let u=1-at(this.balance/100,0,1),d=at((o||40)/60*(.75+u*.6),.25,1);if(!c){let f=Ve.copy(this.vel);ua(this,Ge.copy(n).multiplyScalar(ps*4.3*r),i,.2),this.puppet&&this.puppet.push.add(Pe.subVectors(this.vel,f));let p=fs.copy(this.quat).conjugate(),v=n.clone().multiplyScalar((5.5+5*d)*(e==="head"?1.15:1)).applyQuaternion(p);this.rider.strike(this.toLocal(Ud.copy(i)),v,d),this.stun=Math.max(this.stun,d*.9)}this.world.events.push({type:o?"hit":"touch",racer:t,target:this,at:i,force:d,zone:e,seen:c,grade:h}),a&&this.knockOff(n.multiplyScalar(3.6+d*2).setY(1.5),t,i,l)}knockOff(t,e,i,n=!1){if(!this.riding||this.puppet&&!n)return;this.state="fallen",this.timer=this.isPlayer?2.4:3,this.kick=this.attack=null,this.balance=0,this.stun=0,this.isPlayer&&!n&&this.world.net?.fell(t,e);let r=t.dot(this.X),o=Math.random()<.75?r>0?"R":"L":null;this.omega.z-=Math.sign(r)*1.6,this.rider.startRagdoll(this.vel,this.omega.clone().applyQuaternion(this.quat),this.pos,t,i,o),e&&(e.isPlayer||(e.boost=Math.min(e.boost+35,100)),e.kos++),this.world.events.push({type:"ko",racer:e,target:this})}recover(t=at((this.slot-3.5)*2,-8,8)){let e=this.out?this.out.dist:this.dist;this.place(e,this.out?this.out.side*10:t),this.dist=e,this.vel.copy(this.world.course.tangentAt(e)).multiplyScalar(9),Object.assign(this,{state:"ride",offTime:0,stuck:0,upside:0,out:null,kick:null,attack:null,stun:0,balance:Math.max(this.balance,60),invuln:2}),this.rider.recover()}#f(){let t=this.wake,e=this.vel.length(),i=Math.hypot(this.Z.x,this.Z.z)||1;t.x=this.view.x-this.Z.x*1.35,t.z=this.view.z-this.Z.z*1.35,t.hx=this.view.x,t.hz=this.view.z,t.fx=this.Z.x/i,t.fz=this.Z.z/i,t.push=this.wet*(.012+at(e/28,0,1)*.055),t.foam=this.wet*at(e/16,0,1)*.26,t.lift=.8+Math.max(this.airTime,0)*3}},nb=new qe(0,.92,-.39).normalize();function Bd(s,t,e,i){let n=s.vel.x*t+s.vel.z*e;if(n>=0)return;let r=Pe.copy(s.vel).clone();Ed(s,null,Ve.set(s.pos.x-t*.9,s.pos.y+.1,s.pos.z-e*.9),Ge.set(-t,0,-e),.25,.35),!(n>=-4)&&(s.balance-=-n*3,s.stun=Math.max(s.stun,at(-n/20,0,.8)),s.rider.jolt(t*s.X.x*n*-.1,0,0),s.balance<=0&&s.riding&&s.knockOff(r.sub(s.vel).multiplyScalar(.85).setY(2.4),null),i.events.push({type:"bump",racer:s,target:s,at:s.pos.clone(),power:-n}))}function sb(s,t){let e=t.world.ramps.find(u=>(u.x-s.pos.x)**2+(u.z-s.pos.z)**2<90);if(!e)return;let i=t.world.rampAt(s.pos.x,s.pos.z);if(i&&s.pos.y>i.y-.1)return;let n=0,r=0,o=0;for(let u of Kr){Ve.copy(u).applyQuaternion(s.quat).add(s.pos);let d=t.world.rampAt(Ve.x,Ve.z);if(!d||d.y-Ve.y<q0)continue;let f=Ve.x-e.x,p=Ve.z-e.z,v=f*e.tz-p*e.tx,m=e.W/2-Math.abs(v),g=e.L/2-(f*e.tx+p*e.tz),y=Math.min(m,g);if(y<=n)continue;let b=Math.sign(v)||1;n=y,r=m<g?e.tz*b:e.tx,o=m<g?-e.tx*b:e.tz}if(!n||(s.pos.x+=r*n,s.pos.z+=o*n,Bd(s,r,o,t),s.grounded=.2,s.vel.length()>9||s.Z.x*r+s.Z.z*o>.1))return;let a=o,l=-r,c=s.Z.x*a+s.Z.z*l,h=a*e.tx+l*e.tz;(Math.abs(c)>.3?c:h||c)<0&&(a=-a,l=-l),s.omega.y=Math.sign(s.Z.z*a-s.Z.x*l)*1.9,s.vel.x+=a*.12,s.vel.z+=l*.12}function rb(s,t){let{terrain:e}=t,{x:i,z:n}=s.pos,r=e.heightAt(i,n)+2.4;if(r<=0)return;let o=e.heightAt(i+2,n)-e.heightAt(i-2,n),a=e.heightAt(i,n+2)-e.heightAt(i,n-2),l=Math.hypot(o,a);if(l<.2)return;let c=Math.min(r*4/l,.5);s.pos.x-=o/l*c,s.pos.z-=a/l*c,Bd(s,-o/l,-a/l,t)}var Od=new qe;function Y0(s,t){let e=[-.95,0,.95],i=.56;for(let n=0;n<s.length;n++)for(let r=n+1;r<s.length;r++){let o=s[n],a=s[r];if(o.pos.distanceToSquared(a.pos)>13)continue;let l=0;for(let h of e)for(let u of e){Ve.copy(o.pos).addScaledVector(o.Z,h),Pe.copy(a.pos).addScaledVector(a.Z,u).sub(Ve);let d=Pe.length(),f=i*2-d;f<=l||d<1e-4||(l=f,Ge.copy(Pe).divideScalar(d),Od.copy(Ve).addScaledVector(Ge,i-f/2))}if(!l)continue;Ge.y*=.5,Ge.normalize(),o.pos.addScaledVector(Ge,-l*.3),a.pos.addScaledVector(Ge,l*.3);let c=Ed(o,a,Od,Ge,.22,.25);if(!(c<3)){for(let[h,u,d]of[[o,a,-1],[a,o,1]])h.rider.jolt(-Ge.dot(h.X)*d*c*.2,c*.04,-Ge.dot(h.Z)*d*c*.2),c>6&&(h.balance-=(c-6)*2.4,h.sore=3,h.stun=Math.max(h.stun,at((c-6)/12,0,.7)),h.balance<=0&&h.riding&&h.knockOff(Pe.copy(Ge).multiplyScalar(-d*c*.35).setY(1.2+c*.1).clone(),u));t.events.push({type:"bump",racer:o,target:a,at:Od.clone(),power:c})}}for(let n of s){n.puppet||sb(n,t),t.terrain.track.city&&!n.puppet&&rb(n,t);for(let r of t.world.buoys){let o=r.x+r.ox-n.pos.x,a=r.z+r.oz-n.pos.z;if(o*o+a*a>5)continue;let l=at(o*n.Z.x+a*n.Z.z,-1.3,1.3),c=o-n.Z.x*l,h=a-n.Z.z*l,u=Math.hypot(c,h);if(u>1.15||n.pos.y>2.6)continue;let d=c/(u||1),f=h/(u||1),p=(n.vel.x-r.vx)*d+(n.vel.z-r.vz)*f;r.ox+=d*(1.15-u),r.oz+=f*(1.15-u),p>0&&(r.vx+=d*p*1.3,r.vz+=f*p*1.3,n.vel.x-=d*p*.1,n.vel.z-=f*p*.1,p>3&&t.events.push({type:"buoy",racer:n,at:n.pos.clone(),power:p}))}for(let r of t.world.obstacles){let o=n.pos.x-r.x,a=n.pos.z-r.z,l=Math.hypot(o,a),c=r.r+.9;if(l>c||l<.001)continue;let h=o/l,u=a/l;n.pos.x=r.x+h*c,n.pos.z=r.z+u*c,Bd(n,h,u,t)}n.balance<=0&&n.riding&&n.knockOff(n.X.clone().multiplyScalar(Math.random()<.5?2.4:-2.4).setY(1.4),null)}}var $0="surf-rage-settings",kd="surf-rage-auto",Z0=2,Vd=[["off","Off"],["low","Low"],["medium","Medium"],["high","High"],["ultra","Ultra"]],hh=[["lowest","Lowest"],...Vd.slice(1)],pa={resolution:{label:"Resolution",values:[[50,"50%"],[65,"65%"],[75,"75%"],[85,"85%"],[100,"100% (native)"],[125,"125%"],[150,"150%"],[200,"200%"]]},antialiasing:{label:"Antialiasing",values:[[0,"Off"],[2,"2x"],[4,"4x"],[8,"8x"]]},reflections:{label:"Water reflections",values:Vd},water:{label:"Wave detail",values:hh},riders:{label:"Bikes and riders",values:hh},shadows:{label:"Shadows",values:Vd},spray:{label:"Spray",values:hh},scenery:{label:"Plants and rocks",values:hh}},K0={bloom:"Glow",droplets:"Water on the lens",rush:"Speed blur",shake:"Camera shake",steady:"Hold frame rate",fps:"FPS counter"},zd={limit:{label:"Frame limit",values:[[0,"No limit"],[60,"60 fps"],[40,"40 fps"],[30,"30 fps"]]}},Hd={steering:{label:"Steering",values:[["buttons","Left and right buttons"],["stick","Joystick"],["tilt","Tilt the phone"]]},speed:{label:"Speed",values:[["hold","Hold Go to ride"],["auto","Rides by itself"]]}},J0={fov:["Field of view",55,95,"\xB0"],volume:["Volume",0,100,"%"],music:["Music",0,100,"%"],tilt:["Tilt for full turn",12,45,"\xB0"]},qn=(s,t,e,i,n,r,o,a,l=!0)=>({resolution:s,antialiasing:t,reflections:e,water:i,riders:n,shadows:r,spray:o,scenery:a,bloom:l}),Js={lowest:qn(50,0,"off","lowest","lowest","off","lowest","lowest",!1),low:qn(65,0,"low","low","low","low","low","low"),medium:qn(85,2,"medium","medium","medium","medium","medium","medium"),high:qn(100,4,"medium","medium","high","medium","medium","medium"),ultra:qn(100,4,"high","high","high","high","high","high"),extreme:qn(150,8,"ultra","ultra","ultra","ultra","ultra","ultra")},ob={...qn(100,0,"off","lowest","low","off","low","low",!1),droplets:!1,rush:!1,lines:240},uh=[Js.high,Js.medium,qn(75,2,"low","medium","low","low","medium","medium"),Js.low,qn(50,0,"off","low","low","off","low","low",!1),Js.lowest],j0=[["auto","Auto"],["lowest","Lowest"],["low","Low"],["medium","Medium"],["high","High"],["ultra","Ultra"],["extreme","Extreme"]],ab={preset:"auto",look:"sunset",language:"en",...Js.medium,droplets:!0,rush:!0,shake:!0,steady:!0,limit:0,fps:!1,fov:66,volume:70,music:65,steering:"buttons",speed:"hold",tilt:24},dh=class{constructor(t,e){this.onChange=e,this.autoStart=sa()?2:t?1:0;let i=ls(kd).level;Number.isInteger(i)&&i>this.autoStart&&i<uh.length&&(this.autoFound=i),this.values={...ab,limit:sa()?60:0};let n=ls($0);n.version!==Z0&&delete n.steering,n.calm&&(n.limit??=30);for(let[r,{values:o}]of Object.entries({...pa,...zd,...Hd}))o.some(([a])=>a===n[r])&&(this.values[r]=n[r]);for(let r of Object.keys(K0))typeof n[r]=="boolean"&&(this.values[r]=n[r]);for(let[r,[,o,a]]of Object.entries(J0))n[r]>=o&&n[r]<=a&&(this.values[r]=n[r]);Object.hasOwn(ud,n.language)&&(this.values.language=n.language),Object.hasOwn($s,n.look)&&(this.values.look=n.look),this.values.preset=n.preset==="custom"||j0.some(([r])=>r===n.preset)?n.preset:"auto",this.#t(),this.#e(),this.#i()}get graphics(){return this.values.look==="n64"?{...this.values,...ob}:this.values}#t(){let{preset:t}=this.values;t==="auto"?(this.autoLevel=this.autoFound??this.autoStart,Object.assign(this.values,uh[this.autoLevel])):Js[t]&&Object.assign(this.values,Js[t])}#n(){cs($0,{...this.values,version:Z0}),this.#i(),this.onChange(this.values)}setPreset(t){this.remeasure=!0,this.values.preset=t,this.autoFound=void 0,cs(kd,{}),this.#t(),this.#n()}set(t,e){this.values[t]=e,(t in pa||t==="bloom")&&(this.values.preset="custom"),this.#n()}nextLook(){let t=Object.keys($s),e=t[(t.indexOf(this.values.look)+1)%t.length];return this.set("look",e),$s[e][0]}stepDown(){return this.values.preset!=="auto"||this.autoLevel>=uh.length-1?!1:(Object.assign(this.values,uh[++this.autoLevel]),this.autoFound=this.autoLevel,cs(kd,{level:this.autoLevel}),this.#i(),this.onChange(this.values),!0)}#e(){let t=(a,l,...c)=>{let h=Object.assign(document.createElement(a),l);return h.append(...c),h};this.inputs={};let e=document.getElementById("presets");for(let[a,l]of j0)e.append(t("button",{type:"button",textContent:l,name:a,onclick:()=>this.setPreset(a)}));this.presetButtons=[...e.children];let i=document.getElementById("looks");for(let[a,[l]]of Object.entries($s))i.append(t("button",{type:"button",textContent:l,name:a,onclick:()=>this.set("look",a)}));this.lookButtons=[...i.children];let n=document.getElementById("languages");for(let[a,l]of Object.entries(ud))n.append(t("button",{type:"button",textContent:a.toUpperCase(),ariaLabel:l,lang:a,name:a,onclick:()=>this.set("language",a)}));this.languageButtons=[...n.children];for(let[a,{label:l,values:c}]of Object.entries({...pa,...zd,...Hd})){let h=t("select",{onchange:()=>this.set(a,c[h.selectedIndex][0])},...c.map(([,u])=>t("option",{textContent:u})));this.inputs[a]=()=>{h.selectedIndex=c.findIndex(([u])=>u===this.values[a])},document.getElementById(a in Hd?"touchOptions":a in zd?"display":"graphics").append(t("label",{},l,h))}let r=document.getElementById("toggles");for(let[a,l]of Object.entries(K0)){let c=t("input",{type:"checkbox",onchange:()=>this.set(a,c.checked)});this.inputs[a]=()=>{c.checked=this.values[a]},r.append(t("label",{},c,l))}let o=document.getElementById("ranges");for(let[a,[l,c,h,u]]of Object.entries(J0)){let d=t("output",{}),f=t("input",{type:"range",min:c,max:h,oninput:()=>this.set(a,Number(f.value))});this.inputs[a]=()=>{f.value=this.values[a],d.textContent=this.values[a]+u},(a==="tilt"?document.getElementById("touchOptions"):o).append(t("label",{},l,f,d))}}#i(){for(let t of Object.values(this.inputs))t();for(let t of this.languageButtons)t.ariaPressed=String(t.name===this.values.language);for(let t of this.lookButtons)t.ariaPressed=String(t.name===this.values.look);for(let t of this.presetButtons)t.ariaPressed=String(t.name===this.values.preset)}};var lb=`
varying vec3 vDir; uniform vec3 uSun, uHorizon; uniform float uTime, uSunDisc, uCover, uStill; uniform samplerCube tStill;
uniform vec3 uZenith, uGlow, uGlowAmount, uCloudLit, uCloudShade, uCloudEdge, uPuffLit, uPuffShade;
${vi}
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
}`,cb={low:[1024,40],medium:[2048,45],high:[4096,70],ultra:[8192,110]},fh=class{constructor(t,e){this.uniforms={uSun:{value:cn},uHorizon:{value:Hn},uTime:{value:0},uSunDisc:{value:1},uStill:{value:0},tStill:{value:null},...ds(Bi,"uZenith uGlow uGlowAmount uCover uCloudLit uCloudShade uCloudEdge uPuffLit uPuffShade")};let i=new Se({uniforms:this.uniforms,side:ci,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir=(modelMatrix*vec4(position,0.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:lb});this.mesh=new te(new en(5e3,48,32),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.mesh.layers.set(1);let n=this.bake=new As,r=new te(this.mesh.geometry,i);n.add(r),this.renderer=t,this.scene=e;let o=new Ws(512,{type:Ne,generateMipmaps:!0,minFilter:sn});this.cubeCamera=new ns(1,9e3,o),this.cube=o.texture,this.still=!1,e.fog=new Mo(Hn,0),e.add(this.mesh),this.sun=new Vo,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:10,far:260}),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.fill=new Go,e.add(this.sun,this.sun.target,this.fill)}applyLook({fog:t,sunLight:e,fill:i,environment:n}){let{scene:r,renderer:o,uniforms:a}=this;r.fog.color.copy(Hn),r.fog.density=t,this.sun.color.set(e[0]),this.sun.intensity=e[1],this.fill.color.set(i[0]),this.fill.intensity=i[1],a.uSunDisc.value=0,a.uStill.value=0,a.tStill.value=null,this.cubeCamera.update(o,this.bake);let l=new Ur(o),c=this.baked;this.baked=l.fromScene(this.bake,0,1,9e3),r.environment=this.baked.texture,r.environmentIntensity=n,c?.dispose(),l.dispose(),a.uSunDisc.value=1,this.setStill(this.still)}setStill(t){this.still=t,this.uniforms.uStill.value=t?1:0,this.uniforms.tStill.value=this.cube}setShadows(t,e){let{shadow:i}=this.sun;if(i.intensity=t==="off"?0:1,t==="off")return;let[n,r]=cb[t],o=i.camera,a=Math.min(n,e);i.mapSize.x!==a&&(i.mapSize.set(a,a),i.map?.dispose(),i.map=null),o.left=o.bottom=-r,o.right=o.top=r,o.updateProjectionMatrix()}update(t,e,i){this.uniforms.uTime.value=t,this.mesh.position.copy(i.position),this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(cn,130)}};function Gd(s,t){let e=new gn(s,t,t,wi,mi);return e.wrapS=e.wrapT=yr,e.magFilter=ti,e.minFilter=sn,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function Q0(s=256){let t=Oi(7),e=[];for(let a=0;a<44;a++){let l=t()*Math.PI*2,c=2+Math.pow(t(),1.5)*22,h=Math.round(Math.cos(l)*c),u=Math.round(Math.sin(l)*c),d=Math.hypot(h,u)||1;e.push([h,u,1/Math.pow(d,1.25),t()*6.28])}let i=new Float32Array(s*s*3),n=0,r=0;for(let a=0,l=0;a<s;a++)for(let c=0;c<s;c++,l+=3){let h=0,u=0,d=0;for(let[f,p,v,m]of e){let g=(f*c+p*a)/s*Math.PI*2+m,y=Math.sin(g),b=Math.cos(g);h+=v*y,u+=v*f*b,d+=v*p*b}i[l]=u,i[l+1]=d,i[l+2]=h,n=Math.max(n,Math.abs(u),Math.abs(d)),r=Math.max(r,Math.abs(h))}let o=new Uint8Array(s*s*4);for(let a=0;a<s*s;a++)o[a*4]=127.5+127*i[a*3]/n,o[a*4+1]=127.5+127*i[a*3+1]/n,o[a*4+2]=127.5+127*i[a*3+2]/r,o[a*4+3]=255;return Gd(o,s)}function tg(s=256){let t=Oi(21),e=[9,19,40].map(r=>{let o=[];for(let a=0;a<r*r;a++)o.push([t(),t()]);return{n:r,pts:o}}),i=({n:r,pts:o},a,l)=>{let c=a*r,h=l*r,u=Math.floor(c),d=Math.floor(h),f=9,p=9;for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++){let g=o[(d+v+r)%r*r+(u+m+r)%r],y=Math.hypot(u+m+g[0]-c,d+v+g[1]-h);y<f?(p=f,f=y):y<p&&(p=y)}return 1-Math.min((p-f)*1.7,1)},n=new Uint8Array(s*s*4);for(let r=0,o=0;r<s;r++)for(let a=0;a<s;a++,o+=4){let l=a/s,c=r/s,h=i(e[0],l,c)*.45+i(e[1],l,c)*.35+i(e[2],l,c)*.2;n[o]=n[o+1]=n[o+2]=h*255,n[o+3]=255}return Gd(n,s)}function ma(){let s=document.createElement("canvas");s.width=2048,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,2048,0);[[0,"#ff2d78"],[.35,"#ff7a1a"],[.65,"#ffd21f"],[1,"#00d5c8"]].forEach(([n,r])=>e.addColorStop(n,r)),t.fillStyle=e,t.fillRect(0,0,2048,256);for(let n=0;n<2;n++)for(let r=0;r<8;r++)for(let o=0;o<8;o++)t.fillStyle=(r+o)%2?"#fff":"#101418",t.fillRect(n*1792+r*32,o*32,32,32);t.font='italic 900 190px "Arial Black", Impact, sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=26,t.strokeStyle="#101418",t.lineJoin="round",t.strokeText("SURF RAGE",1024,136),t.fillStyle="#fff",t.fillText("SURF RAGE",1024,136);let i=new Er(s);return i.colorSpace=Mi,i.anisotropy=8,i}function eg(s=256){let t=Oi(33),e=a=>a*a*(3-2*a),i=a=>{let l=Array.from({length:a*a},t),c=(h,u)=>l[u%a*a+h%a];return(h,u)=>{let d=h*a,f=u*a,p=Math.floor(d),v=Math.floor(f),m=e(d-p),g=e(f-v);return(c(p,v)*(1-m)+c(p+1,v)*m)*(1-g)+(c(p,v+1)*(1-m)+c(p+1,v+1)*m)*g}},n=i(16),r=i(37),o=new Uint8Array(s*s*4);for(let a=0,l=0;a<s;a++)for(let c=0;c<s;c++,l+=4)o.fill(255*(n(c/s,a/s)*.65+r(c/s,a/s)*.35),l,l+3),o[l+3]=255;return Gd(o,s)}var Wd={size:1024,frond:[8,8,1008,432],cluster:[8,504,504,504],bark:[540,504,476,512]};function ig(){let{size:s,frond:t,cluster:e,bark:i}=Wd,n=Oi(8),r=document.createElement("canvas");r.width=r.height=s;let o=r.getContext("2d"),a=(E,w=255)=>`rgb(${Math.round(E)},${w},0)`;o.fillStyle=a(165,0),o.fillRect(0,0,s,s);let l=(E,w,I,D,L,F,O=0)=>{o.save(),o.translate(E,w),o.rotate(I);for(let[z,k]of[[-1,.86],[1,1.08]])o.fillStyle=a(Math.min(F*k,255)),o.beginPath(),o.moveTo(0,0),o.quadraticCurveTo(D*.35,z*L+O*.3,D,O),o.quadraticCurveTo(D*.5,O*.45,0,0),o.fill();o.restore()},[c,h,u,d]=t,f=h+d/2,p=52;for(let E=0;E<p;E++)for(let w of[-1,1]){let I=.06+E/p*.92,D=(d/2-6)*Math.pow(Math.sin(Math.min(I*.86+.12,1)*Math.PI),.55),L=w*(1.12-I*.62+(n()-.5)*.16),F=Math.min(D/Math.sin(Math.abs(L))*(.86+n()*.14),(c+u-(c+I*u))/Math.cos(L)+6);l(c+I*u,f,L,F,11-I*3,140+n()*85,w*12)}o.strokeStyle=a(235),o.lineCap="round";for(let E=0;E<24;E++)o.lineWidth=11-E*.38,o.beginPath(),o.moveTo(c+E/24*u*.97,f),o.lineTo(c+(E+1)/24*u*.97,f),o.stroke();let[v,m,g]=e,y=v+g/2,b=m+g/2;o.fillStyle=a(70),o.beginPath(),o.arc(y,b,g*.27,0,7),o.fill();for(let E=0;E<300;E++){let w=E*2.39996+n()*.6,I=g*.39*Math.sqrt(n()),D=34+n()*20;l(y+Math.cos(w)*I,b+Math.sin(w)*I,w+(n()-.5)*3.4,D,12+n()*5,75+E/300*110+n()*60,(n()-.5)*10)}let[M,A,_,x]=i;o.fillStyle=a(175),o.fillRect(M-14,A-14,_+28,x+28);for(let E=A;E<A+x;E+=11+n()*5)o.fillStyle=a(100+n()*25),o.fillRect(M-14,E,_+28,3),o.fillStyle=a(215+n()*25),o.fillRect(M-14,E+3,_+28,2.5);for(let E=0;E<700;E++)o.fillStyle=a(115+n()*110),o.fillRect(M-14+n()*(_+20),A+n()*x,1.5+n()*2,4+n()*16);let S=new Er(r);return S.anisotropy=8,S}var Xd=36e3,hb={lowest:.2,low:.4,medium:1,high:2,ultra:4},ph=class{constructor(t){let e=new Wo;e.setAttribute("position",new Ft([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.a=new xn(new Float32Array(Xd*4).fill(-100),4),this.b=new xn(new Float32Array(Xd*4),4),this.c=new xn(new Float32Array(Xd*2),2),[this.a,this.b,this.c].forEach(n=>n.setUsage(Vu)),e.setAttribute("aStart",this.a),e.setAttribute("aVel",this.b),e.setAttribute("aLook",this.c),this.geometry=e,this.uniforms={uNow:{value:0},uSun:{value:cn},uHorizon:{value:Hn},tMist:{value:eg()},...ds(Bi,"uSprayLow uSprayHigh")};let i=new Se({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:be,vertexShader:`
        attribute vec4 aStart,aVel; attribute vec2 aLook; uniform float uNow;
        varying vec2 vQ; varying float vAge,vMist,vSeed,vDist; varying vec3 vPos;
        void main(){
          float age=uNow-aStart.w, u=age/max(aVel.w,.01);
          if(u<0.||u>1.){ gl_Position=vec4(2.,2.,2.,1.); return; }
          float mist=aLook.y, k=mix(.55,2.6,mist), g=mix(9.81,2.6,mist), e=exp(-k*age);
          vec3 p=aStart.xyz+(aVel.xyz+vec3(0.,g/k,0.))*(1.-e)/k; p.y-=g/k*age;
          vec3 v=aVel.xyz*e; v.y-=g/k*(1.-e);
          vec4 mv=viewMatrix*vec4(p,1.);
          // Right at the lens it has faded away, but would still cover the whole screen.
          if(-mv.z<mix(1.,1.6,mist)){ gl_Position=vec4(2.,2.,2.,1.); return; }
          vec3 vv=mat3(viewMatrix)*v;
          float len=length(vv.xy); vec2 ax=len>.01?vv.xy/len:vec2(0.,1.);
          float size=aLook.x*mix(1.-u*.5,.45+u*2.1,mist), stretch=1.+min(len*.075,1.6)*(1.-mist);
          vec2 q=position.xy; mv.xy+=(ax*q.y*stretch+vec2(ax.y,-ax.x)*q.x)*size;
          vQ=q; vAge=u; vMist=mist; vSeed=fract(aStart.w*37.7+aLook.x*91.3); vDist=-mv.z; vPos=p;
          gl_Position=projectionMatrix*mv;
        }`,fragmentShader:`
        varying vec2 vQ; varying float vAge,vMist,vSeed,vDist; varying vec3 vPos; uniform sampler2D tMist; uniform vec3 uSun,uHorizon,uSprayLow,uSprayHigh;
        void main(){
          float r=length(vQ); if(r>1.) discard;
          float n=texture2D(tMist,vQ*.15+vSeed*vec2(3.1,7.7)).r;
          float soft=smoothstep(1.,.1,r)*smoothstep(.18,.72,n+.25*(1.-r));
          float drop=smoothstep(1.,.35,r);
          float a=mix(drop*.8,soft*.17,vMist)*(1.-vAge*vAge)*smoothstep(.0,.06,vAge+.02)*smoothstep(mix(1.,1.6,vMist),4.5,vDist);
          vec3 view=normalize(vPos-cameraPosition); float back=pow(max(dot(view,uSun),0.),5.);
          vec3 c=mix(uSprayLow,uSprayHigh,.55-.35*vQ.y*.5)+vec3(1.,.8,.5)*back*.9;
          c+=(1.-vMist)*smoothstep(.45,.0,length(vQ-vec2(-.25,.3)))*.7;
          c=mix(c,uHorizon,1.-exp(-vDist*vDist*7e-7));
          gl_FragColor=vec4(c,a);
        }`});this.mesh=new te(e,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.layers.set(1),t.add(this.mesh),this.next=0,this.now=0,this.fresh=0,this.setAmount("medium")}setAmount(t){this.amount=hb[t],this.limit=this.geometry.instanceCount=Math.round(9e3*this.amount),this.next=0,this.fresh=this.limit}emit(t,e,i,n,r,o,a,l,c){let h=this.next;this.next=(h+1)%this.limit,this.fresh++,this.a.array.set([t,e,i,this.now],h*4),this.b.array.set([n,r,o,l],h*4),this.c.array.set([a,c],h*2)}burst(t,e,i={x:0,y:0,z:0}){let n=Math.round((50+e*90)*this.amount);for(let r=0;r<n;r++){let o=Math.random()*6.283,a=(1+Math.random()*4)*(.5+e*.6),l=(2+Math.random()*5.5)*(.45+e*.6),c=r%7===0?1:0;this.emit(t.x+Math.cos(o)*.5,t.y,t.z+Math.sin(o)*.5,i.x*.4+Math.cos(o)*a,l,i.z*.4+Math.sin(o)*a,c?.3+Math.random()*.4:.025+Math.random()*.06,.7+Math.random()*.8,c)}}trail(t,e,i){let n=i*this.amount;if(t.wet<=.05)return;let r=t.vel.length(),o=Math.min(r/26,1.3),{X:a,Z:l,view:c,vel:h}=t,u=Math.random,d=t.riding?t.input.throttle:0;for(t.jetDebt=(t.jetDebt||0)+e*n*(5+230*d*(.35+o))*t.wet;t.jetDebt>=1;){t.jetDebt--;let f=u()<.13?1:0,p=1.75+u()*.2,v=(u()-.5)*.35,m=(1.4+u()*3.4)*(.45+o*.75)*(t.boosting?1.35:1),g=3+u()*4,y=-t.input.steer*3;this.emit(c.x-l.x*p+a.x*v,c.y-.05,c.z-l.z*p+a.z*v,h.x*.42-l.x*g+a.x*(v*5+y),m,h.z*.42-l.z*g+a.z*(v*5+y),f?.28+u()*.35:.018+u()*.045,.55+u()*.65,f)}for(t.bowDebt=(t.bowDebt||0)+e*n*190*Math.max(o-.15,0)*t.wet;t.bowDebt>=1;){t.bowDebt--;let f=u()<.5+t.lateral*.05?1:-1,p=u()<.1?1:0,v=-.7+u()*1.3,m=(1.6+u()*3.2)*(.5+o)+Math.max(t.lateral*f,0)*.7;this.emit(c.x+l.x*v+a.x*f*.6,c.y-.12,c.z+l.z*v+a.z*f*.6,h.x*.62+a.x*f*m,.7+u()*2.3*o,h.z*.62+a.z*f*m,p?.18+u()*.3:.015+u()*.04,.35+u()*.5,p)}}update(t){if(this.now+=t,this.uniforms.uNow.value=this.now,!this.fresh)return;let e=Math.min(this.fresh,this.limit),i=(this.next-e+this.limit)%this.limit,n=Math.min(e,this.limit-i);for(let r of[this.a,this.b,this.c])r.addUpdateRange(i*r.itemSize,n*r.itemSize),e>n&&r.addUpdateRange(0,(e-n)*r.itemSize),r.needsUpdate=!0;this.fresh=0}};var ms=s=>document.getElementById(s),ng=1.5,Jr={full:42,dead:4},ub=500,mh=280,gh={touchGo:"go",touchBoost:"boost",touchBrake:"brake",touchKick:"kick"},xh=class{constructor(t,e,i){Object.assign(this,{settings:t,onKick:e,onNotice:i}),this.active=!1,this.thumbs=new Map,this.pad=0,this.roll=null,this.coastUntil=0,this.goUp=-mh;for(let n of Object.keys(gh))this.#n(ms(n));this.#o(ms("touchSteer")),this.#a(ms("touchStick")),ms("touch").addEventListener("contextmenu",n=>n.preventDefault()),sa()?this.#t():addEventListener("pointerdown",n=>{n.pointerType==="touch"&&this.#t()})}#t(){this.active=!0,document.body.classList.add("touch"),this.sync()}#n(t){let e=i=>{let n=this.thumbs.get(i.pointerId),r=performance.now();n&&(this.thumbs.delete(i.pointerId),!this.autoGo&&n.hold!=="kick"&&(this.coastUntil=r+ub,n.over==="go"&&(this.goUp=r)),this.#i())};t.addEventListener("pointerdown",i=>{i.preventDefault(),t.setPointerCapture(i.pointerId);let n=gh[t.id],r=n==="go"&&performance.now()-this.goUp<mh;this.thumbs.set(i.pointerId,{over:n,hold:r?"boost":n}),n==="kick"&&(this.goUp=-mh,this.onKick()),this.#i()}),t.addEventListener("pointermove",i=>{let n=this.thumbs.get(i.pointerId),r=gh[document.elementFromPoint(i.clientX,i.clientY)?.id];!n||n.over===r||(n.over=r,r==="kick"?this.onKick():r&&!(r==="go"&&n.hold==="boost")&&(n.hold=r),this.#i())});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,e)}#e(t){return[...this.thumbs.values()].some(e=>e.hold===t)}boostEmpty(){if(!(this.autoGo||!this.#e("boost"))){for(let t of this.thumbs.values())t.hold==="boost"&&(t.hold="go");this.#i()}}#i(){let t=[...this.thumbs.values()];for(let[e,i]of Object.entries(gh))ms(e).classList.toggle("down",t.some(n=>n.over===i||n.hold===i&&i!=="kick"));ms("touchGo").classList.toggle("boosting",this.#e("boost"))}#o(t){let e=n=>{this.pad=n,t.dataset.side=n>0?"left":n<0?"right":""},i=n=>{let r=t.getBoundingClientRect();e(n.clientX<r.left+r.width/2?1:-1)};t.addEventListener("pointerdown",n=>{n.preventDefault(),t.setPointerCapture(n.pointerId),i(n)}),t.addEventListener("pointermove",n=>{this.pad&&i(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(n,()=>e(0))}#a(t){let e=ms("stickBase"),i=ms("stickKnob"),n=null,r=0,o=a=>{let l=at(a-r,-Jr.full,Jr.full),c=l<0?at(r-6,16,Jr.full):Jr.full;i.style.transform=`translateX(${l}px)`,this.pad=-Math.sign(l)*at((Math.abs(l)-Jr.dead)/(c-Jr.dead),0,1)};this.letGo=()=>{n=null,this.pad=0,e.style.transform=i.style.transform="",t.classList.remove("down")},t.addEventListener("pointerdown",a=>{if(n!==null)return;a.preventDefault(),t.setPointerCapture(a.pointerId);let l=e.getBoundingClientRect();n=a.pointerId,r=a.clientX,e.style.transform=`translate(${r-l.left-l.width/2}px,${Math.min(a.clientY,innerHeight-l.height/2)-l.top-l.height/2}px)`,t.classList.add("down"),o(a.clientX)}),t.addEventListener("pointermove",a=>{a.pointerId===n&&o(a.clientX)});for(let a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,l=>{l.pointerId===n&&this.letGo()})}get sticking(){return this.settings.values.steering==="stick"}get tilting(){return this.settings.values.steering==="tilt"&&!this.noSensor}get autoGo(){return this.settings.values.speed==="auto"}sync(){document.body.classList.toggle("tilt",this.tilting),document.body.classList.toggle("stick",this.sticking),document.body.classList.toggle("autogo",this.autoGo)}release(){this.thumbs.clear(),this.letGo(),this.coastUntil=0,this.goUp=-mh,this.#i()}async start(){if(!this.active)return;this.release();let t=this.settings.values.steering==="tilt",e=t&&!this.listening?this.#s():null;Ym(t),await e,this.sync()}async#s(){let t=window.DeviceOrientationEvent;try{if(!t||t.requestPermission&&await t.requestPermission()!=="granted")throw new Error("No tilt sensor")}catch{this.#r();return}this.listening=!0,addEventListener("deviceorientation",e=>{e.beta===null||e.gamma===null||(this.roll=Xm(e.beta,e.gamma,qm()),this.noSensor&&(this.noSensor=!1,this.sync()))}),setTimeout(()=>{this.roll===null&&this.#r()},1500)}#r(){this.noSensor=!0,this.sync(),this.onNotice("Tilt is blocked, use the arrows")}read(){let t=this.pad;if(!t&&this.tilting&&this.roll!==null){let n=Math.max(Math.abs(this.roll)-ng,0)*Math.sign(this.roll);t=at(n/(this.settings.values.tilt-ng),-1,1)}let e=this.#e("boost"),i=this.#e("brake")&&!e;return{throttle:!i&&(this.autoGo||e||this.#e("go")||performance.now()<this.coastUntil)?1:0,brake:i?1:0,boost:e,steer:t}}};var db=9.81,fb=[[.5,.5,61,.9],[1.15,.34,37,.9],[-.25,.2,22,.85],[1.9,.1,12.5,.8],[.1,.05,7.1,.7]],ga=fb.map(([s,t,e,i])=>{let n=Math.PI*2/e;return{dx:Math.cos(s),dz:Math.sin(s),amp:t,k:n,w:Math.sqrt(db*n),q:i}}),Vi={uWaveA:{value:ga.map(s=>new Qt(s.dx,s.dz,s.k,s.w))},uWaveB:{value:ga.map(s=>new tt(s.amp,s.q))},uTime:{value:0},uSwell:{value:1}},js=`
#define NW ${ga.length}
uniform vec4 uWaveA[NW]; uniform vec2 uWaveB[NW]; uniform float uTime,uSwell;
float waveAtt(float depth){ return uSwell*mix(.12,1.,smoothstep(.3,7.,depth)); }
vec3 waveDisplace(vec2 p,float att){ vec3 d=vec3(0.);
  for(int i=0;i<NW;i++){ float ph=uWaveA[i].z*dot(uWaveA[i].xy,p)-uWaveA[i].w*uTime; float a=uWaveB[i].x*att;
    d.xz+=uWaveA[i].xy*(uWaveB[i].y*a*cos(ph)); d.y+=a*sin(ph); } return d; }
vec3 waveNormal(vec2 p,float att){ vec3 n=vec3(0.,1.,0.);
  for(int i=0;i<NW;i++){ float ph=uWaveA[i].z*dot(uWaveA[i].xy,p)-uWaveA[i].w*uTime; float ka=uWaveA[i].z*uWaveB[i].x*att;
    n.xz-=uWaveA[i].xy*(ka*cos(ph)); n.y-=uWaveB[i].y*ka*sin(ph); } return normalize(n); }
`,vh=class{constructor(t){this.terrain=t}sample(t,e,i,n){let r=Vi.uSwell.value*(.12+.88*de(.3,7,-this.terrain.heightAt(t,e))),o=t,a=e;for(let d=0;d<2;d++){let f=0,p=0;for(let v of ga){let m=Math.cos(v.k*(v.dx*o+v.dz*a)-v.w*i)*v.q*v.amp*r;f+=v.dx*m,p+=v.dz*m}o=t-f,a=e-p}let l=0,c=0,h=0,u=0;for(let d of ga){let f=d.k*(d.dx*o+d.dz*a)-d.w*i,p=d.amp*r,v=Math.cos(f);l+=p*Math.sin(f),c-=p*d.w*v,h+=d.dx*d.k*p*v,u+=d.dz*d.k*p*v}return n.h=l,n.vy=c,n.sx=h,n.sz=u,n}height(t,e,i){return this.sample(t,e,i,this._tmp||={}).h}};var gs=128,Yd={lowest:256,low:256,medium:512,high:512,ultra:512},Qs=8,yh=6,xa={off:0,low:.36,medium:.42,high:.7,ultra:1},pb={lowest:.5,low:.7,medium:1,high:1.6,ultra:2.4},Tn=24,qd=30,$d=class{constructor(){this.res=Yd.medium;let t=()=>new ke(this.res,this.res,{type:Ne,depthBuffer:!1,wrapS:Pi,wrapT:Pi});this.a=t(),this.b=t(),this.texel={value:1/this.res},this.center=new tt,this.uniforms={tPrev:{value:null},uShift:{value:new tt},uCenter:{value:this.center},uSeg:{value:Array.from({length:Qs},()=>new Qt)},uHull:{value:Array.from({length:Qs},()=>new Qt)},uPush:{value:Array.from({length:Qs},()=>new tt)},uSplash:{value:Array.from({length:yh},()=>new Qt)},uSun:{value:cn},uTexel:this.texel,uSpread:{value:1}},this.quad=new hs(new Se({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,blending:nn,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
        varying vec2 vUv; uniform sampler2D tPrev; uniform vec2 uShift,uCenter; uniform vec3 uSun; uniform float uTexel,uSpread;
        uniform vec4 uSeg[${Qs}],uHull[${Qs}],uSplash[${yh}]; uniform vec2 uPush[${Qs}];
        void main(){
          vec2 uv=vUv+uShift; float e=uTexel;
          vec4 c=texture2D(tPrev,uv),n=texture2D(tPrev,uv+vec2(0,e)),s=texture2D(tPrev,uv-vec2(0,e)),r=texture2D(tPrev,uv+vec2(e,0)),l=texture2D(tPrev,uv-vec2(e,0));
          float inside=step(max(abs(uv.x-.5),abs(uv.y-.5)),.497);
          float h=(c.r+(c.r-c.g)*.988+.16*uSpread*(n.r+s.r+r.r+l.r-4.*c.r))*.996;
          float foam=mix(c.b,(n.b+s.b+r.b+l.b)*.25,.14*uSpread)*.988;
          vec2 w=uCenter+(vUv-.5)*${gs}.; float shade=0.;
          for(int i=0;i<${Qs};i++){
            vec4 g=uSeg[i]; vec2 ba=g.zw-g.xy,pa=w-g.xy; float d=length(pa-ba*clamp(dot(pa,ba)/max(dot(ba,ba),1e-4),0.,1.));
            h-=uPush[i].x*exp(-d*d*1.6);
            foam+=uPush[i].y*exp(-d*d*2.4);
            vec4 k=uHull[i]; vec2 q=w-k.xy;
            vec2 loc=vec2(dot(q,k.zw),dot(q,vec2(k.w,-k.z)));
            shade=max(shade,exp(-pow(dot(loc*loc,vec2(.42,2.6)),1.5)));
          }
          for(int i=0;i<${yh};i++){ vec4 g=uSplash[i]; float d=length(w-g.xy)/max(g.z,.01);
            float k=exp(-d*d); h-=g.w*k*.35; foam+=g.w*k*1.4; }
          float edge=smoothstep(.5,.44,max(abs(vUv.x-.5),abs(vUv.y-.5)))*inside;
          gl_FragColor=vec4(clamp(h,-.7,.7)*edge,c.r*edge,clamp(foam,0.,1.05)*edge,shade);
        }`})),this.queue=[]}setRes(t){this.res!==t&&(this.res=t,this.texel.value=1/t,this.uniforms.uSpread.value=(t/Yd.medium)**2,this.a.setSize(t,t),this.b.setSize(t,t))}splash(t,e,i,n){this.queue.length<yh&&this.queue.push([t,e,i,n])}step(t,e,i){let n=gs/this.res,r=this.uniforms,o=Math.round(e.x/n)*n,a=Math.round(e.z/n)*n;r.uShift.value.set((o-this.center.x)/gs,(a-this.center.y)/gs),this.center.set(o,a),i.forEach((c,h)=>{let u=c.wake;r.uSeg.value[h].set(u.px,u.pz,u.x,u.z),Math.hypot(u.x-u.px,u.z-u.pz)>6&&r.uSeg.value[h].set(u.x,u.z,u.x,u.z),u.px=u.x,u.pz=u.z,r.uHull.value[h].set(u.hx-cn.x*u.lift,u.hz-cn.z*u.lift,u.fx,u.fz),r.uPush.value[h].set(u.push,u.foam)});for(let c=i.length;c<r.uPush.value.length;c++)r.uPush.value[c].set(0,0);r.uSplash.value.forEach(c=>c.set(...this.queue.shift()||[0,0,.01,0])),r.tPrev.value=this.a.texture;let l=t.getRenderTarget();t.setRenderTarget(this.b),this.quad.render(t),t.setRenderTarget(l),[this.a,this.b]=[this.b,this.a]}},Zd=`
${js}
${us}
uniform vec2 uOrigin,uSimCenter; uniform sampler2D tSim; uniform mat4 uReflectMatrix;
varying vec2 vGrid; varying vec3 vWorld; varying float vCrest,vPatches; varying vec4 vRefl; uniform sampler2D tDetail;
void main(){
  vec2 g=position.xz+uOrigin; float att=waveAtt(-terrainHeight(g));
  vec3 d=waveDisplace(g,att); vec3 p=vec3(g.x,0.,g.y)+d;
  vec2 su=(p.xz-uSimCenter)/${gs}.+.5;
  p.y+=texture2D(tSim,su).r*step(max(abs(su.x-.5),abs(su.y-.5)),.5);
  vPatches=texture2D(tDetail,g*.0035).b;
  vGrid=g; vWorld=p; vCrest=d.y; vRefl=uReflectMatrix*vec4(p.x,d.y*.35,p.z,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,sg=`
${js}
${us}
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
  vec2 su=(vWorld.xz-uSimCenter)/${gs}.+.5; vec4 sim=vec4(0.);
  if(max(abs(su.x-.5),abs(su.y-.5))<.497){
    float e=uTexel; sim=texture2D(tSim,su);
    // Still water has no slope to work out.
    if(abs(sim.r)+abs(sim.g)+sim.b>.0008){
    #ifdef LIGHT
    vec2 g=2.*vec2(texture2D(tSim,su+vec2(e,0)).r-sim.r,texture2D(tSim,su+vec2(0,e)).r-sim.r);
    #else
    vec2 g=vec2(texture2D(tSim,su+vec2(e,0)).r-texture2D(tSim,su-vec2(e,0)).r,texture2D(tSim,su+vec2(0,e)).r-texture2D(tSim,su-vec2(0,e)).r);
    #endif
    d-=clamp(g/(uTexel*2.*${gs}.),-1.1,1.1); }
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
}`,mb=Zd.replace("varying vec4 vRefl;","varying vec4 vRefl; varying float vLight; uniform vec3 uSun;").replace("  gl_Position",`  vLight=clamp(dot(waveNormal(g,att),uSun),0.,1.);
  gl_Position`),gb=`
${us}
uniform vec2 uSimCenter; uniform float uTime,uFog; uniform sampler2D tSim,tFoam; uniform vec3 uHorizon,uDeep,uMid,uShallow,uFoamCol;
varying vec2 vGrid; varying vec3 vWorld; varying float vCrest,vLight;
void main(){
  vec3 toCam=cameraPosition-vWorld; float dist=length(toCam), depth=max(vWorld.y-terrainHeight(vWorld.xz),0.);
  vec2 su=(vWorld.xz-uSimCenter)/${gs}.+.5; vec4 sim=max(abs(su.x-.5),abs(su.y-.5))<.497?texture2D(tSim,su):vec4(0.);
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
}`,_h=class{constructor(t,e,i){this.sim=new $d,this.simClock=0,this.grids={},this.reflection=new ke(960,540,{type:Ne}),this.mirror=new li,this.uniforms={...Vi,...e.uniforms,uOrigin:{value:new tt},uSimCenter:{value:this.sim.center},uTexel:this.sim.texel,tSim:{value:null},uReflectMatrix:{value:new Vt},tReflect:{value:this.reflection.texture},tDetail:{value:Q0()},tFoam:{value:tg()},tSky:{value:i.cube},uSun:{value:cn},uHorizon:{value:Hn},uFog:{value:0},...ds(Bi,"uDeep uMid uShallow uThrough uFoamCol uAerated uSparkle uGlow uGlowAmount")},this.mesh=new te(this.grids.medium=this.#t(1),new Se({uniforms:this.uniforms,vertexShader:Zd,fragmentShader:sg,transparent:!0,side:be})),this.full=this.mesh.material=[this.mesh.material],this.light=[new Se({defines:{LIGHT:1},uniforms:this.uniforms,vertexShader:Zd,fragmentShader:sg,transparent:!0,side:be})],this.plain=[new Se({uniforms:this.uniforms,vertexShader:mb,fragmentShader:gb,transparent:!0,side:be})],this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),t.add(this.mesh),this.scene=t}#t(t){let e=Math.round(250*t),i=Math.round(288*t),n=[0,0,0],r=[],o=[],a=.35,l=0;for(let u=0;u<e;u++){for(let d=0;d<i;d++){let f=d/i*Math.PI*2;n.push(Math.cos(f)*a,0,Math.sin(f)*a)}a<qd&&(l=u),a+=Math.max(.35,a*.0385)/t}for(let u=0;u<i;u++)r.push(0,1+(u+1)%i,1+u);let c=(u,d,f,p)=>{for(let v=u;v<d;v++)for(let m=f;m<p;m++){let g=1+v*i+m,y=1+v*i+(m+1)%i;r.push(g,y,g+i,y,y+i,g+i)}};c(0,l,0,i);for(let u=0;u<Tn*2;u++){let d=u%Tn;o.push(r.length),c(l,e-1,Math.round(d*i/Tn),Math.round((d+1)*i/Tn))}o.push(r.length);let h=new ue;return h.setAttribute("position",new Ft(n,3)),h.setIndex(r),h.addGroup(0,o[0],0),h.addGroup(o[0],o[Tn]-o[0],0),h.userData.starts=o,h}#n(t,e){let{starts:i}=this.mesh.geometry.userData,n=this.mesh.geometry.groups[1],r=t.getWorldDirection(new C),o=Math.hypot(t.position.x-e.x,t.position.z-e.z),a=0,l=Tn;if(o<qd*.7&&Math.abs(r.y)<.5){let c=Math.atan(Math.tan(t.fov*Math.PI/360)*t.aspect)+Math.asin(o/qd)+.2,h=Math.PI*2/Tn,u=Math.floor((Math.atan2(r.z,r.x)-c)/h),d=Math.ceil((Math.atan2(r.z,r.x)+c)/h);d-u<Tn&&(a=(u+Tn*2)%Tn,l=d-u)}n.start=i[a],n.count=i[a+l]-i[a]}setTerrain(t){this.uniforms.uTerrain.value=t.texture}setQuality(t,e,i){let n=xa[t]<=xa.low,r=n?2:8;this.mesh.material=i?this.plain:n?this.light:this.full;for(let{value:o}of[this.uniforms.tDetail,this.uniforms.tFoam])o.anisotropy!==r&&(o.anisotropy=r,o.needsUpdate=!0);this.mirrorScale=xa[t],t==="ultra"?this.mirror.layers.enable(2):this.mirror.layers.disable(2),this.detail!==e&&(this.detail=e,this.sim.setRes(Yd[e]),this.mesh.geometry=this.grids[e]||=this.#t(pb[e]))}setSize(t,e,i){this.reflection.setSize(Math.max(2,Math.round(e*this.mirrorScale)),Math.max(2,Math.round(i*this.mirrorScale)));let n=t.getRenderTarget();t.setRenderTarget(this.reflection),t.setClearColor(0,0),t.clear(),t.setRenderTarget(n)}update(t,e,i,n,r){for(this.simClock=Math.min(this.simClock+(Math.abs(r-1/60)<.004?1/60:r),.034);this.simClock>=1/60-1e-5;)this.sim.step(t,i,n),this.simClock-=1/60;this.uniforms.tSim.value=this.sim.a.texture,this.uniforms.uOrigin.value.set(i.x,i.z),this.#n(e,i),this.tick=(this.tick||0)+1,(this.mirrorScale>xa.low||this.mirrorScale>0&&this.tick%2)&&this.#e(t,e,n)}#e(t,e,i){let n=this.mirror,r=e.getWorldDirection(new C),o=new C(0,1,0).applyQuaternion(e.quaternion);n.position.set(e.position.x,-e.position.y,e.position.z),n.up.set(o.x,-o.y,o.z).negate(),n.lookAt(n.position.x+r.x,n.position.y-r.y,n.position.z+r.z),n.near=e.near,n.far=1500,n.projectionMatrix.copy(e.projectionMatrix),n.updateMatrixWorld(),this.uniforms.uReflectMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let a=new Ci(new C(0,1,0),.05).applyMatrix4(n.matrixWorldInverse),l=new Qt(a.normal.x,a.normal.y,a.normal.z,a.constant),c=n.projectionMatrix.elements,h=new Qt((Math.sign(l.x)+c[8])/c[0],(Math.sign(l.y)+c[9])/c[5],-1,(1+c[10])/c[14]);l.multiplyScalar(2/l.dot(h)),c[2]=l.x,c[6]=l.y,c[10]=l.z+1,c[14]=l.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let u=t.getRenderTarget();t.setRenderTarget(this.reflection),t.setClearColor(0,0),t.clear();let d=this.mirrorScale<xa.high?i.map(f=>f.level):[];d.forEach((f,p)=>i[p].setLevel(Math.min(i[p].level,0))),t.render(this.scene,n),d.forEach((f,p)=>i[p].setLevel(f)),t.setRenderTarget(u)}};var{size:rg,frond:og,cluster:tr,bark:Mh}=Wd,va=([s,t,e,i],n,r)=>[(s+n*e)/rg,1-(t+r*i)/rg];function Sh(s,t){let e=s.attributes.uv;for(let i=0;i<e.count;i++)e.setXY(i,...va(t,e.getX(i),e.getY(i)));return s}function ag(s){let t=s.attributes.uv,e=va(Mh,.5,.5);for(let i=0;i<t.count;i++)t.setXY(i,...e);return s}function Kd(s,t,e,i,n){let r=new ue;return r.setAttribute("position",new Ft(s,3)),r.setAttribute("normal",new Ft(t,3)),r.setAttribute("uv",new Ft(e,2)),r.setAttribute("color",new Ft(i,3)),r.setIndex(n),r}function Jd({top:s,fronds:t,segments:e,length:i,width:n,rise:r,bend:o,dead:a=0,seed:l=5}){let c=Oi(l),h=[],u=[],d=[],f=[],p=[],v=new St("#7d9a38"),m=new St("#3f6420"),g=new St("#846842"),y=new St,b=new C,M=new C;for(let A=0;A<t;A++){let _=1-A/Math.max(t-1,1),x=A*2.39996+c()*.35,S=A<a,E=new C(Math.cos(x),0,Math.sin(x)),w=new C(-E.z,0,E.x),I=i*(.82+c()*.3)*(S?.8:1),D=r[1]+(r[0]-r[1])*_+(c()-.5)*.25,L=o*(.8+c()*.45),F=(.2+.45*_+c()*.15)*(S?1.6:1),O=(c()-.5)*.5,z=s.clone();for(let k=0;k<=e;k++){let q=k/e,W=Math.max(D-L*Math.pow(q,1.25),-1.5);k&&z.addScaledVector(E,Math.cos(W)*I/e).setY(z.y+Math.sin(W)*I/e),b.copy(E).multiplyScalar(-Math.sin(W)).setY(Math.cos(W));let $=n*(S?.6:1);for(let et of[-1,0,1]){let lt=O*q*et;h.push(z.x+w.x*et*$-b.x*Math.abs(et)*$*F,z.y-Math.abs(et)*$*F*b.y+lt*$,z.z+w.z*et*$-b.z*Math.abs(et)*$*F),M.copy(b).addScaledVector(w,et*F*.9).addScaledVector(E,.25).normalize(),u.push(M.x,M.y,M.z),d.push(...va(og,q,.5+et*.5)),S?y.copy(g):y.copy(m).lerp(v,Math.min((1-_)*.55+q*.45,1)),y.multiplyScalar(.5+.5*Math.min(q*2.6+(1-_)*.3,1)),f.push(y.r,y.g,y.b)}if(k)for(let et of[0,1]){let lt=h.length/3-6+et;p.push(lt,lt+1,lt+3,lt+1,lt+4,lt+3)}}}return Kd(h,u,d,f,p)}function jr(s){let t=C,e=new t(1.9,7.8,0),i=s?5:14,n=s?5:9,r=[],o=new Di([new t(0,-1,0),new t(.25,2,0),new t(.9,5,0),e.clone()]);for(let l=0;l<=i;l++){let c=l/i,h=o.getPoint(c),u=.125+.03*(1-c)+.17*Math.exp(-Math.max(c-.1,0)*13)+.05*Math.max(c-.93,0)/.07,d=[];for(let f=0;f<=n;f++){let p=f/n*Math.PI*2;d.push(new t(h.x+Math.cos(p)*u,h.y,h.z-Math.sin(p)*u))}r.push(d)}let a=[ki(Sh(Je(r),Mh),"#a08a72")];if(a.push(Jd(s?{top:e,fronds:13,segments:4,length:4,width:.72,rise:[-.35,1.25],bend:1.35}:{top:e,fronds:24,segments:7,length:4,width:.62,rise:[-.75,1.35],bend:1.35,dead:3})),!s)for(let l=0;l<5;l++){let c=l*1.26+.4;a.push(ki(ag(new en(.13,7,5).scale(1,1.2,1).translate(e.x+Math.cos(c)*.23,e.y-.2-l%2*.1,Math.sin(c)*.23)),l%3?"#6b7a2c":"#7d5a34"))}return ge(a)}var jd=s=>Jd({top:new C(0,-.05,0),fronds:s?7:13,segments:s?2:4,length:1.25,width:.24,rise:[.35,1.25],bend:1.3,seed:11});function bh(s){let t=Oi(21),e=[],i=[],n=[],r=[],o=[],a=s?16:52,l=s?.6:.4,c=new C,h=new C,u=new C,d=new C,f=new C;for(let v=0;v<a;v++){let m=1-(v+.5)/a*1.55,g=v*2.39996,y=Math.sqrt(Math.max(1-m*m,0)),b=.62+t()*.3;c.set(Math.cos(g)*y,m,Math.sin(g)*y),h.copy(c).add(f.set(t()-.5,t()-.3,t()-.5).multiplyScalar(1.5)).normalize(),u.set(t()-.5,t()-.5,t()-.5).cross(h).normalize(),d.crossVectors(h,u);let M=l*(.8+t()*.5),A=.75+t()*.35,_=e.length/3;for(let[x,S]of[[-1,-1],[1,-1],[1,1],[-1,1]]){f.copy(c).multiplyScalar(b).addScaledVector(u,x*M).addScaledVector(d,S*M),f.y*=.8,e.push(f.x,f.y,f.z),h.copy(f).setY(f.y+.25).normalize(),i.push(h.x,h.y,h.z),n.push(...va(tr,x*.5+.5,S*.5+.5));let E=A*(.4+.6*Math.min(Math.max(f.y+.35,0)/.9,1));r.push(E,E,E*.9)}o.push(_,_+1,_+2,_,_+2,_+3)}let p=new Ns(.66,s?0:1).scale(1,.8,1);return Sh(p,[tr[0]+tr[2]*.32,tr[1]+tr[3]*.32,tr[2]*.36,tr[3]*.36]),p.setIndex([...Array(p.attributes.position.count).keys()]),ge([ki(p,"#8f8f86"),Kd(e,i,n,r,o)])}function Qd(s){let t=C,e=Oi(33),i=s?6:14,n=[],r=[],o=[],a=[],l=[],c=[],h=[];for(let f of s?[-.6,.4,1.6,7.6]:[-.6,-.1,.25,.6,1,1.6,2.6,4.4,6.2,7.8]){let p=[],v=.21*(1-Math.max(f,0)*.085)+.42*Math.exp(-Math.max(f,-.2)*1.5),m=.2*Math.exp(-Math.max(f,0)*.8);for(let g=0;g<=i;g++){let y=g/i*Math.PI*2,b=v*(1+m*Math.cos(y*7));p.push(new t(Math.cos(y)*b+Math.sin(f*.6)*.12,f,-Math.sin(y)*b))}n.push(p)}r.push(ki(Sh(Je(n),Mh),"#8a7a68"));let u=s?5:10,d=new St("#8f9c78");for(let f=0;f<u;f++){let p=f/(u-1),v=f*2.39996+e()*.5,m=4.1+p*3.8,g=(2.1-p*1.75)*(.8+e()*.35),y=(1.45-p*.45)*(s?1.35:1),b=new t(Math.cos(v)*g,m,Math.sin(v)*g);if(r.push(ki(bh(!0).scale(y,y*.5,y).translate(b.x,b.y,b.z),"#a3b06a")),!s){let M=[new t(.05,m-.55,0),b],A=new t(-Math.sin(v),0,Math.cos(v)).multiplyScalar(.05);r.push(ki(Sh(Je(M.map(_=>[_.clone().sub(A),_.clone().setY(_.y+.07),_.clone().add(A),_.clone().setY(_.y-.07),_.clone().sub(A)])),Mh),"#7d6e5d"))}for(let M=0;M<(s?1:3);M++){let A=o.length/3,_=e()*6.28,x=.2+e()*.16,S=1+e()*1.3,E=b.x+(e()-.5)*y*1.3,w=b.z+(e()-.5)*y*1.3,I=Math.cos(_)*x,D=Math.sin(_)*x;for(let[L,F]of[[-1,0],[1,0],[1,1],[-1,1]]){o.push(E+I*L,m-.1-F*S,w+D*L),a.push(b.x*.3,.6,b.z*.3),l.push(...va(og,.05+F*.93,.5+L*.5));let O=.75+F*.45;c.push(d.r*O,d.g*O,d.b*O)}h.push(A,A+1,A+2,A,A+2,A+3)}}return r.push(Kd(o,a,l,c,h)),ge(r)}var tf=s=>ag(Jd({top:new C(0,-.1,0),fronds:s?6:13,segments:s?1:3,length:1.7,width:s?.05:.03,rise:[1.05,1.5],bend:.55,dead:2,seed:17}));var ef=38;function ya(s,t){let e=new Ns(1,t);e.deleteAttribute("normal"),e.deleteAttribute("uv");let i=Hm(e,1e-4),n=i.attributes.position,r=new C,o=Oi(s),a=Array.from({length:11},()=>({n:new C(o()-.5,o()-.5,o()-.5).normalize(),d:.62+o()*.34}));for(let l=0;l<n.count;l++){r.fromBufferAttribute(n,l).normalize();let c=Math.exp(-ef*1.08);for(let{n:u,d}of a){let f=u.dot(r);f>.05&&(c+=Math.exp(-ef*d/f))}let h=-Math.log(c)/ef+(on(r.x*2.6+r.z*1.9+s,r.y*2.6+r.z+5)-.47)*.2+(on(r.x*7+r.y*3+s,r.z*7-r.y*4)-.47)*.09;n.setXYZ(l,r.x*h*1.15,r.y*h*.85,r.z*h)}return i.computeVertexNormals(),i}var er=2.4,Qr=38,lg=["#c9b79c","#b5654a","#d8d2c6","#8f9aa5","#c98f5e","#a8b8b0","#e0c9a6","#77818f"],wh=["#ff2d78","#ffd21f","#00d5c8","#ff7a1a","#7b4dff"];function cg(s,t,e,[i,n,r]){let o=31+13*qs(s*.011+7,t*.011+3),a=de(o,o+6,e);return a*=de(0,7,Math.hypot(s-i,t-n)-r),a*=1-de(600,608,Math.max(Math.abs(s),Math.abs(t))),Ti(-6.4-2.5*de(45,110,e),er,a)}var hg=()=>ni(new xe({roughness:.9}),{vertexHead:`varying vec3 vTW; varying vec3 vTN;
`,vertex:{begin_vertex:"vTW=(modelMatrix*vec4(position,1.)).xyz; vTN=normal;"},fragmentHead:`varying vec3 vTW; varying vec3 vTN;
${vi}
`,fragment:{color_fragment:`
      float gpx=length(dFdx(vTW))+length(dFdy(vTW)), top=smoothstep(.75,.95,normalize(vTN).y)*smoothstep(1.6,2.2,vTW.y), grime=fbmN(vTW.xz*.13);
      vec2 lot=abs(mod(vTW.xz+${Qr/2}.,${Qr}.)-${Qr/2}.); float edge=max(lot.x,lot.y), street=smoothstep(14.2,14.5,edge);
      // Paving slabs on the pavement, a dashed line down the middle of the street.
      vec2 slab=abs(fract(vTW.xz*.5)-.5); float joint=smoothstep(.47,.49,max(slab.x,slab.y))*smoothstep(.12,.03,gpx);
      vec3 paving=vec3(.52,.49,.45)*(.8+.35*grime)*(1.-.35*joint);
      float along=lot.x>lot.y?vTW.z:vTW.x, dash=smoothstep(18.8,18.85,edge)*step(.5,fract(along*.2))*step(min(lot.x,lot.y),13.)*smoothstep(.3,.08,gpx);
      vec3 road=mix(vec3(.085,.088,.095)*(.75+.6*grime),vec3(.8,.75,.6),dash);
      // Large stone blocks, dark and green where the water reaches.
      float side=abs(vTN.x)>abs(vTN.z)?vTW.z:vTW.x, row=floor(vTW.y/.7); vec2 st=vec2(side/1.6+.5*mod(row,2.),vTW.y/.7), sj=abs(fract(st)-.5);
      vec3 stoneC=vec3(.40,.37,.33)*(.7+.35*hash21(floor(st))+.3*grime)*(1.-.45*smoothstep(.45,.49,max(sj.x,sj.y))*smoothstep(.2,.05,gpx));
      stoneC=mix(stoneC,vec3(.05,.075,.035),smoothstep(.9,.1,vTW.y+grime*.5));
      diffuseColor.rgb=mix(stoneC,mix(paving,road,street),top);`}}),yi=(s,t,e,i=0,n=0,r=0)=>new oi(s,t,e).translate(i,n+t/2,r),xb=()=>ni(new xe({roughness:.85}),{vertexHead:`varying vec3 vFP; varying vec3 vFN; varying float vFH;
`,vertex:{begin_vertex:"vFP=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vFN=normal; vFH=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.0713);"},fragmentHead:`varying vec3 vFP; varying vec3 vFN; varying float vFH;
${vi}
`,fragment:{color_fragment:`
      float hpx=length(dFdx(vFP))+length(dFdy(vFP)); vec3 hn=abs(vFN); float roof=step(.6,hn.y), modern=step(.55,vFH), shop=step(vFP.y,4.);
      vec2 hu=hn.x>hn.z?vFP.zy:vFP.xy, hc=mix(mix(vec2(3.3,3.5),vec2(1.7,3.6),modern),vec2(5.,4.),shop);
      vec2 hf=hu/hc, hi=floor(hf), hd=abs(fract(hf)-.5), hl=mix(mix(vec2(.27,.30),vec2(.45,.38),modern),vec2(.43,.33),shop), hs=min(vec2(hpx)/hc*.6+.01,.45);
      float pane=smoothstep(hl.x+hs.x,hl.x-hs.x,hd.x)*smoothstep(hl.y+hs.y,hl.y-hs.y,hd.y)*(1.-roof), blur=smoothstep(.4,1.5,hpx/hc.x);
      float lamp=mix(step(.72,hash21(hi+floor(vFH*97.))),.28,blur);
      vec3 wall=diffuseColor.rgb*(.82+.3*vnoise(hu*vec2(.35,.12)+vFH*40.))*(1.-.14*smoothstep(.46,.49,hd.y)*(1.-blur));
      diffuseColor.rgb=mix(mix(wall,vec3(.20,.20,.21),roof),vec3(.035,.055,.08),pane);`,roughnessmap_fragment:"roughnessFactor=mix(.88,.14,pane);",emissivemap_fragment:`
      vec3 neon=mix(vec3(1.,.70,.36),.55+.45*cos(6.283*(hash21(hi+vFH*31.)+vec3(0.,.33,.67))),shop*.55);
      totalEmissiveRadiance+=neon*pane*mix(lamp*.75,.9,shop);`}});function nf({course:s,terrain:t},e,i){let n=[];for(let r=0;r<s.length;r+=e)for(let o of[-1,1])for(let a=30;a<62;a++){let l=s.at(r,a*o);if(t.heightAt(l.x,l.z)<er-.04)continue;let c=s.at(r,(a+i)*o),h=s.tangentAt(r);c.y=er,t.heightAt(c.x,c.z)>er-.04&&n.push(Object.assign(c,{turn:Math.atan2(-h.z*o,h.x*o)}));break}return n}function _a(s,t,e,i,n){let r=new pi(t,e,i.length),o=new Be,a=new St;return i.forEach((l,c)=>{o.rotation.set(0,0,0),o.scale.setScalar(1),a.set("#fff"),n(o,a,l,c),o.updateMatrix(),r.setMatrixAt(c,o.matrix),r.setColorAt(c,a)}),s.add(r),r}function vb({scene:s,course:t,terrain:e,rnd:i,track:n},r){let o=[ge([yi(1,1,1),yi(.3,.05,.35,.2,1,-.1)]),ge([yi(1,1,1),yi(1.05,.025,1.05,0,.965),yi(.1,.1,.1,-.3,1,.3)]),ge([yi(1,.62,1),yi(.78,.26,.78,0,.62),yi(.5,.12,.5,0,.88),yi(.03,.14,.03,0,1)])],a=o.map(()=>[]),l=Math.ceil(580/Qr);for(let h=-l;h<=l;h++)for(let u=-l;u<=l;u++){let d=h*Qr,f=u*Qr,p=t.nearest(d,f).distance,v=10+i()*3.2,m=i(),g=i(),y=Math.floor(i()*lg.length),b=[[-1,-1],[-1,1],[1,-1],[1,1],[0,0]];if(p>330||b.some(([x,S])=>e.heightAt(d+x*(v+3),f+S*(v+3))<er-.03)||r.some(x=>Math.hypot(x.x-d,x.z-f)<24)||Math.hypot(n.wheel[0]-d,n.wheel[1]-f)<58)continue;let M=de(.42,.72,on(d*.006+3,f*.006+8)),A=de(45,130,p),_=11+g*17+A*(12+M*85*(.4+.6*g));a[_>48?2:m<.5?0:1].push({x:d,z:f,half:v,height:_,color:y})}let c=xb();o.forEach((h,u)=>_a(s,h,c,a[u],(d,f,p)=>{d.position.set(p.x,er-.1,p.z),d.scale.set(p.half*2,p.height,p.half*2),f.set(lg[p.color])}))}function yb({scene:s,course:t,track:e}){let i=new Rr;i.moveTo(-62,-7),i.lineTo(-62,12.4),i.quadraticCurveTo(0,17,62,12.4),i.lineTo(62,-7),i.lineTo(50,-7),i.lineTo(50,1.5),i.bezierCurveTo(38,11.5,18,12.6,0,12.6),i.bezierCurveTo(-18,12.6,-38,11.5,-50,1.5),i.lineTo(-50,-7);let n=new Oo(i,{depth:9,bevelEnabled:!1,curveSegments:20}).translate(0,0,-4.5),r=new xe({color:"#b9a88f",roughness:.85}),o=new xe({color:"#0f7f8c",roughness:.5}),a=new Ls(new C(-62,13.4,0),new C(0,18,0),new C(62,13.4,0)),l=ge([-4.2,4.2].map(f=>new Un(a,24,.22,6).translate(0,0,f))),c=ma(),h=new yn(30,3.75),u=new xe({map:c,roughness:.6,emissive:16777215,emissiveMap:c,emissiveIntensity:.35}),d=[];for(let f of e.bridges){let p=f*t.length,v=t.tangentAt(p),m=new Ye;m.add(new te(n,r),new te(l,o));let g=new te(h,u);g.position.set(0,16.4,-4.8),g.rotation.y=Math.PI,m.add(g),m.position.copy(t.at(p)),m.rotation.y=Math.atan2(v.x,v.z),s.add(m);for(let y of[-56,56])d.push(t.at(p,y))}return d}function _b(s){let{scene:t,rnd:e}=s,i=nf(s,11,3.5),n=nf(s,27,1.4),r=nf(s,74,7);s.plant(jr(!1),s.leafMaterial,i,(h,u)=>{h.scale.setScalar(.75+e()*.45),u.setHSL(.25+e()*.05,.25,.75+e()*.2)},{tall:!0,far:jr(!0),keep:.4});let o=new xe({color:"#2b3238",roughness:.6}),a=ge([yi(.16,5.2,.16),yi(.12,.12,1.5,0,5.1,.6)]),l=(h,u)=>{h.position.copy(u),h.rotation.y=u.turn};_a(t,a,o,n,(h,u,d)=>l(h,d)),_a(t,yi(.5,.18,.7,0,4.92,1.25),new xe({color:"#fff",emissive:"#ffc27a",emissiveIntensity:3}),n,(h,u,d)=>l(h,d));let c=ma();_a(t,ge([yi(.3,6,.3,-6),yi(.3,6,.3,6),yi(17,2.9,.3,0,5.6,-.2)]),new xe({roughness:.6}),r,(h,u,d,f)=>{l(h,d),u.set(wh[f%wh.length])}),_a(t,new yn(16,2).translate(0,7.05,.02),new xe({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.6}),r,(h,u,d)=>l(h,d))}function Mb({scene:s,track:t}){let n=er+32+5,r=new Ye,o=new Ye,a=new xe({color:"#f2f4f5",roughness:.45}),l=[],c=[];for(let d of[-1.6,1.6]){l.push(new Fs(32,.35,6,64).translate(0,0,d).toNonIndexed());for(let f=0;f<16/2;f++)l.push(new oi(64,.16,.16).rotateZ(f/16*Math.PI*2).translate(0,0,d).toNonIndexed());for(let f of[-1,1])c.push(new qi(.5,.8,n+2,8).translate(0,-(n+2)/2,0).rotateZ(f*.32).translate(0,0,d*2))}o.add(new te(ge(l),a));let h=new pi(yi(3,2.8,2.6,0,-3.2),new xe({roughness:.4,emissive:"#ffb066",emissiveIntensity:.12}),16),u=new Be;for(let d=0;d<16;d++)h.setColorAt(d,new St(wh[d%wh.length]));return h.frustumCulled=!1,r.add(o,h,new te(ge(c),a)),r.position.set(t.wheel[0],n,t.wheel[1]),r.rotation.y=Math.PI/2,s.add(r),d=>{o.rotation.z=d*.06;for(let f=0;f<16;f++){let p=d*.06+f/16*Math.PI*2;u.position.set(Math.cos(p)*32,Math.sin(p)*32,0),u.updateMatrix(),h.setMatrixAt(f,u.matrix)}h.instanceMatrix.needsUpdate=!0}}function ug(s){return vb(s,yb(s)),_b(s),Mb(s)}var fg=1.5,pg=(s,t,e)=>s.some(i=>{let n=t-i.x,r=e-i.z,o=(n*i.tx+r*i.tz)/fg,a=n*i.tz-r*i.tx;return o*o+a*a<i.radius*i.radius});function mg(s,t,e){let i=25+11*qs(s*.018+3,t*.018+8),n=Ti(-1.7+3.9*on(s*.022+40,t*.022+11),-10,de(175,200,e));return Ti(-6.4,n,de(i,i+9,e))}var gg=()=>ni(new xe({roughness:.95}),{vertexHead:`varying vec3 vTW;
`,vertex:{begin_vertex:"vTW=(modelMatrix*vec4(position,1.)).xyz;"},fragmentHead:`varying vec3 vTW;
${vi}
`,fragment:{color_fragment:`
      float tn=fbmN(vTW.xz*.11), tf=vnoise(vTW.xz*1.9), h=vTW.y+(tn-.5)*.7, wet=smoothstep(.45,.1,h);
      vec3 mud=mix(vec3(.115,.082,.046),vec3(.20,.15,.085),tf)*mix(1.,.55,wet), moss=mix(vec3(.075,.13,.028),vec3(.23,.27,.07),clamp(tn*1.4-.3+tf*.4,0.,1.));
      diffuseColor.rgb=mix(mud,moss,smoothstep(.25,.7,h))*mix(.5,1.,smoothstep(-.6,.3,vTW.y));`,roughnessmap_fragment:"roughnessFactor=mix(.96,.45,wet);"}});function Th({course:s,terrain:t,rnd:e},i,n,r,o){let a=[];for(let l=0;a.length<i&&l<i*30;l++){let c=s.at(e()*s.length,(n+(r-n)*e())*(e()<.5?-1:1));c.y=t.heightAt(c.x,c.z),o(c.y)&&s.nearest(c.x,c.z).distance>n&&a.push(c)}return a}function Sb({course:s,terrain:t,scene:e,track:i,rnd:n,lilies:r},o){let a=[],l=new pi(new Ps(1,11,.2,Math.PI*2-.45).rotateX(-Math.PI/2),dg(new xe({roughness:.55,side:be}),t),i.lilies.length*46+o.length);for(let[p,v,m]of i.lilies){let g=p*s.length,y=s.at(g,v),b=s.tangentAt(g);r.push({s:g,lane:v,radius:m,x:y.x,z:y.z,tx:b.x,tz:b.z});for(let M=0;M<46;M++){let A=M*2.39996,_=m*Math.sqrt((M+.5)/46),x=Math.cos(A)*_*fg+n()*.8,S=Math.sin(A)*_+n()*.8;a.push([y.clone().set(y.x+b.x*x+b.z*S,0,y.z+b.z*x-b.x*S),.55+n()*.55])}}for(let p of o)a.push([p,.4+n()*.7]);let c=new Be,h=new St,u=[];a.forEach(([p,v],m)=>{c.position.set(p.x,.07+n()*.04,p.z),c.rotation.set(0,n()*6.28,0),c.scale.setScalar(v),c.updateMatrix(),l.setMatrixAt(m,c.matrix),l.setColorAt(m,h.setHSL(.24+n()*.06,.62,.17+n()*.13)),n()<.13&&u.push(c.position.clone())});let d=[0,1].flatMap(p=>Array.from({length:7},(v,m)=>new Is(.1,.42,4).scale(1,1,.4).translate(0,.2,0).rotateX(p?.5:1.05).rotateY((m+p/2)*.898))),f=new pi(ge(d),dg(new xe({roughness:.6}),t),u.length);u.forEach((p,v)=>{c.position.copy(p).setY(.12),c.scale.setScalar(1.1),c.updateMatrix(),f.setMatrixAt(v,c.matrix),f.setColorAt(v,h.set(v%3?"#ff8fc0":"#fff2e6"))});for(let p of[l,f])p.frustumCulled=!1,p.layers.set(2),e.add(p)}var dg=(s,t)=>ni(s,{uniforms:{...Vi,...t.uniforms},vertexHead:`${js}${us}
`,vertex:{begin_vertex:"transformed.y+=waveDisplace(instanceMatrix[3].xz,waveAtt(-terrainHeight(instanceMatrix[3].xz))).y/length(instanceMatrix[1].xyz);"}});function bb({course:s,scene:t,track:e,obstacles:i}){let n=(u,d,f,p,v,m,g)=>ki(new oi(u,d,f).translate(p,v,m),g),r=[],o=[];r.push(n(8.4,.3,7.4,0,2.3,0,"#5b4630"),n(5.6,3,4.4,.6,3.95,-.7,"#6d4c33"));for(let u of[-3.9,0,3.9])for(let d of[-3.4,3.4])r.push(n(.32,d>0?6.4:5,.32,u,d>0?.7:0,d,"#43321f"));for(let u of[-1,1])r.push(ki(new oi(7,.18,3.6).rotateX(u*.55).translate(.6,6.15,-.7+u*1.45),u>0?"#5c5140":"#4f4636"));r.push(n(8,.12,.14,0,3.4,3.5,"#5b4630"),n(1.1,2.1,.1,-.9,3.5,1.53,"#33251a"));for(let[u,d,f,p]of[[1.6,1.52,1.3,.1],[3.42,-.7,.1,1.4],[-2.22,-.7,.1,1.4],[.6,-2.92,1.4,.1]])o.push(new oi(f,1.05,p).translate(u,4.05,d));let a=ge(r),l=ge(o),c=new Vt,h=[new pi(a,new xe({vertexColors:!0,roughness:.92}),e.cabins.length),new pi(l,new jn({color:new St(3.4,1.75,.55)}),e.cabins.length)];e.cabins.forEach(([u,d],f)=>{let p=u*s.length,v=s.at(p,d),m=s.tangentAt(p),g=Math.sign(d);c.makeRotationY(Math.atan2(-m.z*g,m.x*g)).setPosition(v.x,0,v.z);for(let y of h)y.setMatrixAt(f,c);i.push({x:v.x,z:v.z,r:4.6})}),t.add(...h)}function wb({course:s,scene:t,rnd:e}){let i=[];for(let a=0;a<520;a++){let l=s.at(e()*s.length,(e()-.5)*90);i.push(l.x,.8+e()*5,l.z)}let r=new ue().setAttribute("position",new Ft(i,3)),o=new To(r,new Se({uniforms:{uTime:Vi.uTime},transparent:!0,depthWrite:!1,blending:Bs,vertexShader:`uniform float uTime; varying float vOn;
      void main(){ float k=position.x*3.1+position.z*1.7; vec3 p=position+vec3(sin(uTime*.5+k),.6*sin(uTime*.8+k*2.),cos(uTime*.4+k*1.3))*1.6;
        vec4 v=viewMatrix*vec4(p,1.); vOn=smoothstep(-.1,.8,sin(uTime*1.6+k*5.))*smoothstep(110.,50.,-v.z)*smoothstep(3.,8.,-v.z);
        gl_Position=projectionMatrix*v; gl_PointSize=clamp(projectionMatrix[1][1]*46./-v.z,1.5,9.); }`,fragmentShader:"varying float vOn; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(1.5,1.5,.45)*vOn*pow(max(1.-d,0.),1.6),1.); }"}));o.frustumCulled=!1,o.renderOrder=3,o.layers.set(1),t.add(o)}function xg(s){let{rnd:t,leafMaterial:e}=s,i=Qd(!1),n=Qd(!0),r=a=>a>-2.2&&a<1.6,o=(a,l)=>{a.scale.setScalar(1.7+t()*1.5),a.position.y-=.2,a.rotation.x=(t()-.5)*.1,l.setHSL(.22+t()*.1,.35,.34+t()*.24)};s.plant(i,e,Th(s,800,27,58,r),o,{tall:!0,far:n}),s.plant(n,e,Th(s,1200,58,150,r),o,{mirrored:!1}),s.plant(tf(!1),e,Th(s,2600,25,60,a=>a>-.9&&a<.55),(a,l)=>{a.scale.setScalar(1+t()*.9),a.position.y=Math.max(a.position.y,-.5),l.setHSL(.19+t()*.08,.4,.42+t()*.25)},{mirrored:!1,small:!0,far:tf(!0)}),Sb(s,Th(s,700,21,48,a=>a<-.4)),bb(s),wb(s)}var Ma=["#ff2d78","#ffd21f","#00d5c8","#ff7a1a","#7b4dff","#35d04a","#ffffff","#1e8bff"],Ei=1400,sf=512,En=5,Tb={lowest:.09,low:.15,medium:1/3,high:.6,ultra:1},to=3,Eh=class{constructor(t){let e=new Di(t.points.map(([i,n])=>new C(i,0,n)),!0,"centripetal");e.arcLengthDivisions=2e3,this.count=1024,this.points=e.getSpacedPoints(this.count).slice(0,this.count),this.length=e.getLength(),this.step=this.length/this.count,this.tangents=this.points.map((i,n)=>this.points[(n+1)%this.count].clone().sub(this.points[(n-1+this.count)%this.count]).normalize())}at(t,e=0,i=new C){let n=(t/this.step%this.count+this.count)%this.count,r=Math.floor(n)%this.count,o=(r+1)%this.count;i.lerpVectors(this.points[r],this.points[o],n-Math.floor(n));let a=this.tangents[r];return i.x+=a.z*e,i.z-=a.x*e,i}tangentAt(t){return this.tangents[Math.floor((t/this.step%this.count+this.count)%this.count)]}nearest(t,e,i=-1,n=40){let r=0,o=1/0,a=i<0?0:i-n,l=i<0?this.count-1:i+n;for(let c=a;c<=l;c++){let h=(c+this.count)%this.count,u=this.points[h],d=(u.x-t)**2+(u.z-e)**2;d<o&&(o=d,r=h)}return{index:r,distance:Math.sqrt(o)}}},Ah=class{constructor(t,e){this.track=e;let i=sf;this.size=Ei,this.data=new Float32Array(i*i);let n=new Uint16Array(i*i);for(let r=0,o=0;r<i;r++)for(let a=0;a<i;a++,o++){let l=((a+.5)/i-.5)*Ei,c=((r+.5)/i-.5)*Ei;this.data[o]=this.#t(l,c,t),n[o]=qo.toHalfFloat(this.data[o])}this.texture=new gn(n,i,i,Nr,Ne),this.texture.minFilter=this.texture.magFilter=ti,this.texture.needsUpdate=!0,this.uniforms={uTerrain:{value:this.texture},uTerrainSize:{value:Ei}}}#t(t,e,i){let n=1/0;for(let l=0;l<i.count;l+=4){let c=i.points[l];n=Math.min(n,(c.x-t)**2+(c.z-e)**2)}if(this.track.city)return cg(t,e,Math.sqrt(n),this.track.bay);if(this.track.swamp)return mg(t,e,Math.sqrt(n));let r=t+(on(t*.012,e*.012)-.5)*75,o=e+(on(t*.012+50,e*.012+9)-.5)*75,a=-10+(qs(t*.02,e*.02)-.5)*3;for(let[l,c,h,u]of this.track.islands){let d=1-Math.hypot(r-l,o-c)/h;if(d<=0)continue;let f=1-Math.abs(on(t*.022+l,e*.022,5)*2-1);a=Math.max(a,-10+13*de(0,.4,d)+u*de(.3,.95,d)*(.25+.95*f))}return Math.min(a,-6+Math.max(Math.sqrt(n)-25,0)*.42+Math.max(Math.sqrt(n)-45,0)*.7)}heightAt(t,e){let i=sf,n=(t/Ei+.5)*i-.5,r=(e/Ei+.5)*i-.5;if(!(n>=0&&r>=0&&n<i-1&&r<i-1))return-10;let o=Math.floor(n),a=Math.floor(r),l=n-o,c=r-a,h=a*i+o,u=this.data;return(u[h]*(1-l)+u[h+1]*l)*(1-c)+(u[h+i]*(1-l)+u[h+i+1]*l)*c}createMesh(){let t=sf,e=Ei/t,i=new Float32Array(t*t*3),n=[],r=Array.from({length:En*En},()=>[]);for(let h=0,u=0;h<t;h++)for(let d=0;d<t;d++,u++){if(i[u*3]=(d+.5)*e-Ei/2,i[u*3+1]=this.data[u],i[u*3+2]=(h+.5)*e-Ei/2,d===t-1||h===t-1||Math.max(this.data[u],this.data[u+1],this.data[u+t],this.data[u+t+1])<-6.5)continue;let f=[u,u+t,u+1,u+1,u+t,u+t+1];n.push(...f),r[Math.floor(h/t*En)*En+Math.floor(d/t*En)].push(...f)}let o=new ue;o.setAttribute("position",new Qe(i,3)),o.setIndex(n),o.computeVertexNormals();let a=this.track.city?hg():this.track.swamp?gg():ni(new xe({roughness:.95}),{uniforms:{uTime:Vi.uTime},vertexHead:`varying vec3 vTW; varying vec3 vTN;
`,vertex:{begin_vertex:"vTW=(modelMatrix*vec4(position,1.)).xyz; vTN=normal;"},fragmentHead:`varying vec3 vTW; varying vec3 vTN; uniform float uTime;
${vi}${zn}${wd}
`,fragment:{color_fragment:`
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
          diffuseColor.rgb=tc;`,roughnessmap_fragment:"roughnessFactor=mix(.96,.42,wet*(1.-green)*(1.-bare));",normal_fragment_maps:`
          { vec2 e=vec2(.22,0.); float soft=green*(1.-bare); vec3 b=vec3(0.);
            if(soft>.01&&length(vViewPosition)<260.){ float n0=vnoise(vTW.xz*1.7)+.4*vnoise(vTW.xz*5.);
              b=vec3(n0-vnoise((vTW.xz+e.xy)*1.7)-.4*vnoise((vTW.xz+e.xy)*5.),0.,n0-vnoise((vTW.xz+e.yx)*1.7)-.4*vnoise((vTW.xz+e.yx)*5.)); }
            normal=normalize(normal+(viewMatrix*vec4(b*.55*soft*smoothstep(260.,30.,length(vViewPosition)),0.)).xyz);
            float lie=(hollow*.16+ripple*ripples*.012+grain*.0012)*(1.-green)*(1.-wet*.8);
            normal=bumpNormal(normal,vViewPosition,mix(lie,rock.a,bare),.6); }`}}),l=new Ye,c=Ei/En;return r.forEach((h,u)=>{if(!h.length)return;let d=new ue;d.setAttribute("position",o.attributes.position),d.setAttribute("normal",o.attributes.normal),d.setIndex(h),d.boundingSphere=new bi(new C((u%En+.5)*c-Ei/2,30,(Math.floor(u/En)+.5)*c-Ei/2),c*.72+45);let f=new te(d,a);f.receiveShadow=!0,l.add(f)}),l}},Eb={lowest:0,low:30,medium:80,high:170,ultra:600},Ab={lowest:90,low:130,medium:220,high:1/0,ultra:1/0},Rb={lowest:240,low:450,medium:1/0,high:1/0,ultra:1/0},Rh=class{constructor(t,e,i,n,r){Object.assign(this,{scene:t,course:e,terrain:i,ocean:n,track:r}),this.rnd=Oi(1234),this.obstacles=[],this.floaters=[],this.lilies=[],this.plants=[],t.add(i.createMesh()),this.#e(),r.city?this.animate=ug(this):r.swamp?xg(this):this.#i(),this.#a(),this.#s(),this.#r(),this.#l(),this.#c(),this.#h(),!r.city&&!r.swamp&&this.#o()}#t(t,e,i,n=9){let r=[];for(let o=0;r.length<t&&o<t*80;o++){let a=(this.rnd()-.5)*1250,l=(this.rnd()-.5)*1250,c=this.terrain.heightAt(a,l);if(c<e||c>i)continue;Math.hypot(this.terrain.heightAt(a+2,l)-c,this.terrain.heightAt(a,l+2)-c)/2<n&&r.push(new C(a,c,l))}return r}plant(t,e,i,n,r){let o=Map.groupBy(i,a=>`${Math.floor((a.x/Ei+.5)*En)},${Math.floor((a.z/Ei+.5)*En)}`);for(let a of o.values())this.#n(t,e,a,n,r)}#n(t,e,i,n,{mirrored:r=!0,tall:o=!1,small:a=!1,far:l=null,keep:c=0}={}){let h=new pi(t,e,i.length),u=new Be,d=new St;i.forEach((f,p)=>{u.position.copy(f),u.rotation.set(0,this.rnd()*6.28,0),u.scale.setScalar(1),d.set(16777215),n(u,d,p),u.updateMatrix(),h.setMatrixAt(p,u.matrix),h.setColorAt(p,d)}),r||h.layers.set(2),this.plants.push({mesh:h,total:i.length,keep:c,tall:o,small:a,near:t,far:l,box:new Ii().setFromPoints(i)}),this.scene.add(h)}#e(){this.leafMaterial=ni(new xe({vertexColors:!0,side:be,roughness:.9,envMapIntensity:.75,alphaMap:ig(),alphaTest:.36,alphaToCoverage:!0}),{uniforms:{uTime:Vi.uTime},vertexHead:`uniform float uTime;
`,vertex:{begin_vertex:"float swayP=instanceMatrix[3].x*.7+instanceMatrix[3].z; float swayH=max(position.y,0.)*.1; transformed.xz+=vec2(sin(uTime*1.3+swayP),cos(uTime*1.7+swayP))*swayH*swayH*.35; transformed.y+=sin(uTime*3.1+swayP+position.x*2.+position.z*2.)*.07*swayH;"},fragment:{color_fragment:"diffuseColor.rgb*=.18+1.05*texture2D(alphaMap,vAlphaMapUv).r;",normal_fragment_begin:"normal=normalize(vNormal);",lights_fragment_end:`
        #if NUM_DIR_LIGHTS > 0
          float leafy=1.-step(.52,vAlphaMapUv.x)*step(vAlphaMapUv.y,.51); vec3 sunL=directionalLights[0].direction;
          float through=(.35+.65*pow(max(dot(-sunL,geometryViewDir),0.),2.))*(1.-.6*max(dot(normal,sunL),0.));
          reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.95,.35)*directionalLights[0].color*through*leafy*.22;
        #endif`}})}#i(){let{rnd:t}=this;this.plant(jr(!1),this.leafMaterial,this.#t(520*to,1.6,16,.6),(r,o)=>{r.scale.setScalar(.85+t()*.75),r.rotation.x=(t()-.5)*.2,o.setHSL(.24+t()*.06,.25,.75+t()*.2)},{tall:!0,far:jr(!0)}),this.plant(bh(!1),this.leafMaterial,this.#t(1500*to,3.4,60,1.3),(r,o)=>{let a=1.2+t()*3;r.scale.set(a,a*(.7+t()*.6),a),o.setHSL(.23+t()*.07,.6,.15+t()*.12)},{mirrored:!1,far:bh(!0)}),this.rockMaterial=ni(new xe({roughness:.9}),{vertexHead:`varying vec3 vRW; varying vec3 vRN;
`,vertex:{begin_vertex:"vRW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz; vRN=mat3(instanceMatrix)*normal;"},fragmentHead:`varying vec3 vRW; varying vec3 vRN;
${vi}${zn}${wd}
`,fragment:{color_fragment:`
          vec3 rn=normalize(vRN); vec4 rk=stone(vRW*1.7,rn,pixelSize(vViewPosition)); float edge=vnoise(vRW.xz*2.3)*.35, soaked=smoothstep(.75,.35,vRW.y-edge);
          vec3 rc=rk.rgb*1.35; rc=mix(rc,vec3(.55,.45,.33),smoothstep(.6,.95,rn.y)*smoothstep(.35,.7,vnoise(vRW.xz*1.6+3.))*.35*(1.-soaked));
          rc=mix(rc,vec3(.10,.13,.04),soaked*smoothstep(.45,.0,vRW.y-edge)*.6); diffuseColor.rgb*=rc*mix(1.,.5,soaked);`,roughnessmap_fragment:"roughnessFactor=mix(.95,.5,soaked);",normal_fragment_maps:"normal=bumpNormal(normal,vViewPosition,rk.a*.5,.35);"}}),this.rockMaterial.userData.rock=!0;let e=this.#t(260*to,-1.4,5,2);for(let r of[0,1])this.plant(ya(3+r*4,7),this.rockMaterial,e.filter((o,a)=>a%2===r),(o,a)=>{let l=.5+t()*t()*4.5;o.scale.set(l,l,l*1.2),o.rotation.x=t(),a.setHSL(.07,.1,.72+t()*.28)},{far:ya(3+r*4,2)});let i=ki(new Is(1.7,.75,10,1,!0).translate(0,2.4,0),"#ffffff"),n=ki(new qi(.04,.04,3,5,1,!0).translate(0,1,0),"#ffffff");this.plant(ge([i,n]),new xe({side:be,roughness:.7}),this.#t(170*to,.9,2.3,.35),(r,o)=>{o.set(Ma[Math.floor(t()*8)]),r.rotation.z=.18},{mirrored:!1})}#o(){let{rnd:t,terrain:e}=this,i=this.#t(420*to,2.6,26,.9).flatMap(r=>Array.from({length:2+Math.floor(t()*5)},()=>{let o=r.x+(t()-.5)*6,a=r.z+(t()-.5)*6;return new C(o,e.heightAt(o,a),a)})).filter(r=>r.y>2.2);this.plant(jd(!1),this.leafMaterial,i,(r,o)=>{r.scale.setScalar(1+t()*t()*1.8),r.rotation.x=(t()-.5)*.3,o.setHSL(.23+t()*.07,.35,.5+t()*.25)},{mirrored:!1,small:!0,far:jd(!0)});let n=this.#t(300*to,-.3,2.6,.6).flatMap(r=>Array.from({length:2+Math.floor(t()*6)},()=>{let o=r.x+(t()-.5)*5,a=r.z+(t()-.5)*5;return new C(o,e.heightAt(o,a),a)}));this.plant(ya(12,3),this.rockMaterial,n,(r,o)=>{let a=.07+t()*t()*.4;r.scale.set(a*(1+t()*.5),a*.8,a),r.rotation.x=t(),o.setHSL(.07,.1,.7+t()*.3)},{mirrored:!1,small:!0,far:ya(12,1)})}#a(){let t=[[0,-.55],[.62,-.5],[.78,-.2],[.74,.1],[.6,.6],[.42,1.25],[.25,1.8],[.12,2.05],[0,2.1]].map(([o,a])=>new tt(o,a)),e=(o,a)=>{let l=new Pr(new Qn(t).getPoints(o),a),c=l.attributes.position,h=new Float32Array(c.count*3);for(let u=0;u<c.count;u++)h.fill(c.getY(u)>.75&&c.getY(u)<1.2?3:1,u*3,u*3+3);return l.setAttribute("color",new Qe(h,3))},i=e(26,24);this.buoyShapes=[e(13,10),i],this.buoys=[];let n=46,r=Math.floor(this.course.length/n);for(let o=0;o<r;o++)for(let a of[-1,1]){let l=this.course.at(o*n+20,a*as);this.buoys.push({x:l.x,z:l.z,ox:0,oz:0,vx:0,vz:0,side:a})}this.buoyMesh=new pi(i,new Ni({vertexColors:!0,roughness:.32,clearcoat:.7,clearcoatRoughness:.2}),this.buoys.length),this.buoys.forEach((o,a)=>this.buoyMesh.setColorAt(a,new St(o.side>0?"#ff2a12":"#ffc400"))),this.buoyMesh.castShadow=!0,this.buoyMesh.frustumCulled=!1,this.scene.add(this.buoyMesh)}#s(){let{course:t}=this,e=[],i=[],n=[],r=Math.floor(t.length/2.5);for(let l of[-1,1]){let c=[];for(let d=0;d<r;d++){let f=t.at(d/r*t.length,l*as);t.nearest(f.x,f.z).distance>as-.4&&c.push(f)}let h=e.length/3,u=c.length;c.forEach((d,f)=>{let p=h+f*2,v=h+(f+1)%u*2;for(let m of[0,1])e.push(d.x,0,d.z),i.push(m,l);n.push(p,v,p+1,p+1,v,v+1)})}let o=new ue;o.setAttribute("position",new Ft(e,3)),o.setAttribute("side",new Ft(i,2)),o.setIndex(n);let a=new te(o,new Se({uniforms:{...Vi,...this.terrain.uniforms},transparent:!0,depthWrite:!1,side:be,vertexShader:`
        ${js}
        ${us}
        attribute vec2 side; varying vec2 vSide; varying float vFar;
        void main(){
          vec3 p=vec3(position.x,0.,position.z)+waveDisplace(position.xz,waveAtt(-terrainHeight(position.xz)));
          vFar=distance(p,cameraPosition);
          // Never lower than a few pixels, however far away.
          p.y+=side.x*max(.9,vFar*.02)-.08; vSide=side;
          // Drawn slightly closer to the eye, so the coarser waves far out do not cut through it.
          vec4 v=viewMatrix*vec4(p,1.); v.xyz*=.97; gl_Position=projectionMatrix*v;
        }`,fragmentShader:`
        varying vec2 vSide; varying float vFar;
        void main(){ gl_FragColor=vec4(vSide.y>0.?vec3(2.4,.2,.16):vec3(2.,1.35,.12),(pow(1.-vSide.x,1.6)*.5+smoothstep(.35,.1,vSide.x)*.35)*mix(.45,1.,smoothstep(8.,70.,vFar))*smoothstep(380.,180.,vFar)); }`}));a.frustumCulled=!1,a.renderOrder=2,a.layers.set(1),this.scene.add(a)}#r(){let r=f=>-.4+2.9*Math.pow(f,1.45),o=C,a=[],l=[],c=[];for(let f=0;f<=14;f++){let p=f/14,v=(p-.5)*11;a.push([new o(-8/2,r(p),v),new o(0,r(p),v),new o(8/2,r(p),v)]);for(let[m,g]of[[l,-1],[c,1]])m.push([new o(g*8/2,r(p),v),new o(g*8/2,-.7,v)])}let h=[[new o(-8/2,r(1),11/2),new o(8/2,r(1),11/2)],[new o(-8/2,-.7,11/2),new o(8/2,-.7,11/2)]],u=ge([Je(a),Je(l),Je(c),Je(h)]),d=ni(new Ni({side:be,...this.track.swamp?{roughness:.85,envMapIntensity:.4}:{roughness:.35,clearcoat:.8}}),{vertexHead:`varying vec3 vR;
`,vertex:{begin_vertex:"vR=position;"},fragmentHead:`varying vec3 vR;
`,fragment:{color_fragment:this.track.swamp?`float lg=vR.z*1.1, bow=fract(lg), id=floor(lg); vec3 rc=mix(vec3(.30,.13,.035),vec3(.50,.25,.075),fract(sin(id*12.99)*43758.5))*(.25+.75*sin(bow*3.1416));
          if(abs(vR.x)>3.7) rc=vec3(1.,.74,.12); diffuseColor.rgb=rc;`:`float ch=fract((vR.z-abs(vR.x)*.8)*.34); vec3 rc=mix(vec3(1.,.09,.32),vec3(1.,.82,.05),step(.5,ch));
          if(abs(vR.x)>3.7) rc=vec3(.95); if(abs(vR.x)>3.98) rc=vec3(0.,.55,.62); diffuseColor.rgb=rc;`}});this.ramps=this.track.ramps.map(([f,p])=>{let v=f*this.course.length,m=this.course.at(v,p),g=this.course.tangentAt(v),y=new te(u,d);return y.castShadow=y.receiveShadow=!0,y.position.copy(m),y.rotation.y=Math.atan2(g.x,g.z),this.scene.add(y),{mesh:y,x:m.x,z:m.z,tx:g.x,tz:g.z,s:v,lane:p,L:11,W:8,y:0,surface:r}})}inLilies(t,e){return pg(this.lilies,t,e)}setTreeRange(t){this.treeRange=Eb[t],this.smallRange=Ab[t],this.plantRange=Rb[t],this.buoyMesh.geometry=this.buoyShapes[t==="low"||t==="lowest"?0:1]}setTreeDetail(t){for(let e of this.plants)e.far&&(e.mesh.geometry=t?e.near:e.far)}setScenery(t,e){for(let{mesh:i,total:n,keep:r,tall:o}of this.plants)i.count=Math.ceil(n*Math.max(Tb[t],r)),i.castShadow=o&&e}rampAt(t,e){for(let i of this.ramps){let n=t-i.x,r=e-i.z,o=n*i.tx+r*i.tz,a=n*i.tz-r*i.tx;if(Math.abs(a)>i.W/2||Math.abs(o)>i.L/2)continue;let l=o/i.L+.5,c=(i.surface(Math.min(l+.02,1.02))-i.surface(l))/(.02*i.L);return{y:i.y+i.surface(l),slope:c,tx:i.tx,tz:i.tz}}return null}#l(){let t=C,e=this.course.at(0),i=this.course.tangentAt(0),n=new Ye,r=new Di([[-23,-1.5],[-22.5,5],[-19,11],[-11,14.2],[0,15],[11,14.2],[19,11],[22.5,5],[23,-1.5]].map(([l,c])=>new t(l,c,0))),o=new te(new Un(r,90,1.5,20),ni(new Ni({roughness:.4,clearcoat:.5}),{vertexHead:`varying vec2 vAU;
`,vertex:{begin_vertex:"vAU=uv;"},fragmentHead:`varying vec2 vAU;
`,fragment:{color_fragment:"float k=floor(vAU.x*18.); vec3 ac=mod(k,3.)<.5?vec3(1.,.06,.28):mod(k,3.)<1.5?vec3(1.,.72,.02):vec3(0.,.68,.62); diffuseColor.rgb=ac*(.75+.25*smoothstep(0.,.08,min(fract(vAU.x*18.),1.-fract(vAU.x*18.))));"}})),a=ma();for(let l of[0,Math.PI]){let c=new te(new yn(27,3.4),new xe({map:a,roughness:.6,emissive:16777215,emissiveMap:a,emissiveIntensity:.25}));c.position.set(0,11.4,l?-.06:.06),c.rotation.y=l,n.add(c)}o.castShadow=!0,n.add(o),n.position.copy(e),n.rotation.y=Math.atan2(i.x,i.z),this.scene.add(n),this.floaters.push({group:n,scale:.3});for(let l of[-23,23]){let c=this.course.at(0,l);this.obstacles.push({x:c.x,z:c.z,r:1.7})}}#c(){let t=C,e=Yr([[-3.6,.9,.75,-.1],[-2,1.3,.75,-.5],[0,1.4,.85,-.6],[2,1,1.05,-.4],[3.6,.35,1.3,.1],[4.2,.03,1.45,1.1]],22),i=Je(e.map(([h,u,d,f])=>[[-u*.8,d],[-u,d],[-u*.9,(d+f)/2-.1],[0,f],[u*.9,(d+f)/2-.1],[u,d],[u*.8,d],[-u*.8,d]].map(([p,v])=>new t(p,v,h)))),n=new Ni({color:"#ffffff",side:be,roughness:.3,clearcoat:.8}),r=new qi(.06,.08,10,8).translate(0,5.6,.6),o=(h,u,d)=>{let f=[];for(let p=0;p<=12;p++){let v=p/12,m=[];for(let g=0;g<=8;g++){let y=g/8;m.push(new t(Math.sin(y*Math.PI)*.6*(1-v),1.7+v*d,h+(u-h)*y*(1-v)))}f.push(m)}return Je(f)},a=o(.45,-3.4,8.6),l=o(.8,4,7),c=0;for(let h=0;c<9&&h<4e3;h++){let u=(this.rnd()-.5)*1100,d=(this.rnd()-.5)*1100,f=this.course.nearest(u,d).distance;if(f<42||f>150||this.terrain.heightAt(u,d)>-4||this.obstacles.some(v=>Math.hypot(v.x-u,v.z-d)<90))continue;let p=new Ye;p.add(new te(i,n),new te(r,n)),p.add(new te(a,new xe({color:Ma[c%8],side:be,roughness:.8}))),p.add(new te(l,new xe({color:Ma[(c+3)%8],side:be,roughness:.8}))),p.position.set(u,0,d),p.rotation.y=this.rnd()*6.28,p.scale.setScalar(1.35),this.scene.add(p),this.floaters.push({group:p,scale:.8}),this.obstacles.push({x:u,z:d,r:3.5}),c++}}#h(){let t=[[.5,-5.4],[1.3,-4.6],[3.4,-2],[4.6,1],[4.3,3.6],[2.6,5.4],[0,6]].map(([n,r])=>new tt(n,r)),e=new Pr(new Qn(t).getPoints(30),40),i=new oi(1.2,.9,1.2).translate(0,-7.4,0);this.balloons=this.track.balloons.map(([n,r,o],a)=>{let l=new St(Ma[a%6]),c=new St(Ma[(a+1)%6]),h=ni(new xe({roughness:.7}),{uniforms:{uA:{value:l},uB:{value:c}},vertexHead:`varying vec2 vBU;
`,vertex:{begin_vertex:"vBU=uv;"},fragmentHead:`varying vec2 vBU; uniform vec3 uA,uB;
`,fragment:{color_fragment:"float g=fract(vBU.x*8.+floor(vBU.y*5.)*.5); diffuseColor.rgb=mix(uA,uB,step(.5,g))*(.8+.2*abs(sin(vBU.x*100.5)));"}}),u=new Ye;return u.add(new te(e,h),new te(i,new xe({color:"#6b4423"}))),u.position.set(n,r,o),u.scale.setScalar(1.7),this.scene.add(u),{group:u,y:r,phase:a}})}update(t,e,i){for(let o=0;o<6;o++){let a=this.plants[this.nextPlant=((this.nextPlant||0)+1)%this.plants.length],l=a.box.distanceToPoint(i);a.far&&(a.mesh.geometry=l<this.treeRange?a.near:a.far),a.mesh.visible=a.tall||l<(a.small?this.smallRange:this.plantRange)}let n=this._o||=new Be,r={};this.buoys.forEach((o,a)=>{o.vx+=(-o.ox*5-o.vx*1.6)*e,o.vz+=(-o.oz*5-o.vz*1.6)*e,o.ox+=o.vx*e,o.oz+=o.vz*e,this.ocean.sample(o.x+o.ox,o.z+o.oz,t,r),n.position.set(o.x+o.ox,r.h,o.z+o.oz),n.rotation.set(r.sz*1.4+o.oz*.25,0,-r.sx*1.4-o.ox*.25),n.updateMatrix(),this.buoyMesh.setMatrixAt(a,n.matrix)}),this.buoyMesh.instanceMatrix.needsUpdate=!0;for(let{group:o,scale:a}of this.floaters)this.ocean.sample(o.position.x,o.position.z,t,r),o.position.y=r.h*a,o.rotation.x=r.sz*.4*a,o.rotation.z=-r.sx*.4*a;for(let o of this.ramps)this.ocean.sample(o.x,o.z,t,r),o.y=Re(o.y,r.h*.55,3,e),o.mesh.position.y=o.y;this.animate?.(t);for(let o of this.balloons)o.group.position.y=o.y+Math.sin(t*.25+o.phase)*3}};var ir=[{name:"Riptide",a:"#ff1f6b",b:"#ffd21f",sex:"woman",skin:"#d9a07c",hair:"#17110f",eyes:"#3f7f8f"},{name:"Marlin",a:"#0a7bff",b:"#e8f6ff",sex:"man",skin:"#b57a52",hair:"#1c1410"},{name:"Mango",a:"#ff7a0f",b:"#12c9c0",sex:"woman",skin:"#e6b594",hair:"#b98546",eyes:"#4f86b8"},{name:"Kelp",a:"#1fc743",b:"#f4ff3a",sex:"man",skin:"#6f4329",hair:"#0f0b09"},{name:"Sunny",a:"#ffc800",b:"#e3202f",sex:"woman",skin:"#8f5a3c",hair:"#120c0a",eyes:"#7a4a20"},{name:"Urchin",a:"#7a35ff",b:"#3df0d0",sex:"man",skin:"#d9a37c",hair:"#6b4526"},{name:"Lagoon",a:"#00c2c7",b:"#ff4fa0",sex:"woman",skin:"#dba882",hair:"#5a2415",eyes:"#4c8a4a"},{name:"Coral",a:"#f0202c",b:"#ffffff",sex:"man",skin:"#a56a45",hair:"#2b1c14"},{name:"Catracho",a:"#00b4e4",b:"#ffffff",flag:!0,sex:"man",skin:"#b07a50",hair:"#17110f"}],Cb=8,vg={easy:{speed:.9,damage:.65,aggression:.55,wait:.2,chase:.22,reach:260,aim:0,windup:.6,dodge:0,counter:0,forgive:1},normal:{speed:1,damage:1.15,aggression:1.1,wait:.07,chase:.5,reach:110,aim:0,windup:.5,dodge:.3,counter:0,forgive:0},hard:{speed:1.06,damage:1.45,aggression:1.6,wait:0,chase:.7,reach:100,aim:12,windup:.38,dodge:.25,counter:.35,forgive:0}},eo=1/120,yg="surf-rage-rider",_g={off:12,low:12,medium:28,high:75,ultra:120},Pb={lowest:[6,0,0],low:[8,0,0],medium:[16,7,0],high:[70,14,0],ultra:[400,400,40]},Ib={lowest:18,low:40,medium:70,high:150,ultra:1/0},rf={slow:.13,buttons:1.1,release:2.2},Mg=s=>new Promise(t=>{setTimeout(t,s)}),Lb=34e6,xs=C,of=class{constructor(t){this.refresh=t,this.evened=0,this.fits={},this.view=new vn,this.viewMatrix=new Vt,this.around=new bi(new xs,12);let e=document.getElementById("view");this.renderer=new Rc({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Yi,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Os,this.renderer.shadowMap.autoUpdate=!1,this.renderer.autoClear=!0,this.scene=new As,this.camera=new li(68,1,.15,9e3),this.camera.layers.enable(1),this.camera.layers.enable(2),this.time=this.viewTime=20,this.dynamic=1,this.raceTime=0,this.events=[],this.laps=3,this.difficulty=vg.normal,this.racing=!1,this.slow=1,this.shake=0,this.wet=0,this.flash=0,this.accum=0,this.camMode=0,this.selected=0,this.sex=ls(yg).sex==="man"?"man":"woman",this.ocean=new vh(null),this.stages=[],this.recent=[],this.#n(md(this.recent)),this.sky=new fh(this.renderer,this.scene),this.water=new _h(this.scene,this.terrain,this.sky),this.spray=new ph(this.scene),this.boosts=new kc(this),this.everyone=ir.slice(0,Cb).map((o,a)=>new ch(a,this.scene,this)),this.racers=this.everyone,this.drivers=this.everyone.map((o,a)=>new Nc(o,a)),this.player=this.racers[0],this.order=[...this.racers],this.post=x0(this.renderer,this.scene,this.camera),this.sound=new Uc,this.controls=new Kc,this.hud=new qc,this.hud.setTrack(this.course,this.terrain),this.camPos=new xs,this.camLook=new xs,this.camYaw=0,this.focus=new xs;let i=this.renderer.getContext(),n=i.getExtension("WEBGL_debug_renderer_info"),r=/Intel|UHD|Iris|Mali|Adreno|SwiftShader/i.test(n?i.getParameter(n.UNMASKED_RENDERER_WEBGL):"");this.settings=new dh(r,()=>this.#o()),e.addEventListener("webglcontextlost",()=>{this.settings.values.preset!=="auto"&&(this.settings.setPreset("auto"),location.reload())}),addEventListener("resize",()=>this.resize()),this.touch=this.controls.touch=new xh(this.settings,()=>this.controls.pressed.add("Space"),o=>this.hud.say(Bt(o),"info")),this.#o(),this.lobby=new Zc(this,ir),this.#l(),this.menu(),this.simulate(0),this.#r(),this.last=performance.now(),this.renderer.setAnimationLoop(o=>{if(o-this.last<this.wait)return;let a=o-this.last,l=at(a/1e3,0,.1);this.last=o,this.#s(a),this.frame(Math.min(l,this.net?.1:.05)),a>0&&(this.hud.fps(a,this.renderer),this.inSettings&&this.hud.drawing(a,this.settings.graphics.lines?0:this.dynamic,!!this.fitting))})}#t(){let t=this.settings.graphics;this.world.setTreeRange(t.scenery),this.world.setScenery(t.scenery,t.shadows==="ultra")}#n(t){let e=kn[t],i=new Ye;if(!this.stages[t]){let r=new Eh(e),o=new Ah(r,e),a=new Rh(i,r,o,this.ocean,e);this.stages[t]={scene:i,course:r,terrain:o,world:a,cells:new zc(i,r,this.ocean,a.ramps,e.cells)},this.scene.add(i)}let n=this.stages[t];for(let r of this.stages)r&&(r.scene.visible=r===n);this.track=t,this.ocean.terrain=n.terrain,Vi.uSwell.value=kn[t].swell??1,Object.assign(this,{course:n.course,terrain:n.terrain,world:n.world,cells:n.cells})}#e(t){if(this.track===t)return;let e=!this.stages[t];this.#n(t),this.water.setTerrain(this.terrain),this.hud.setTrack(this.course,this.terrain),this.#i(),this.#t(),e&&(this.#u(),this.simulate(0),this.#r(),this.#t())}async prepareTracks(){let{track:t}=this;for(let e=0;e<kn.length;e++)this.stages[e]||(await Mg(80),this.#e(e));this.track!==t&&(this.#e(t),this.#u())}resize(){let t=innerWidth||1280,e=innerHeight||720,i=this.settings.graphics,n=this.renderer.getContext(),r=Math.min(i.antialiasing,this.renderer.capabilities.maxSamples),o=n.getParameter(n.MAX_RENDERBUFFER_SIZE),a=devicePixelRatio*i.resolution*this.dynamic/100;i.preset==="auto"&&(a=Math.min(a,1.5)),i.lines&&(a=devicePixelRatio/Math.max(1,Math.round(Math.min(t,e)*devicePixelRatio/i.lines))),this.drawn=this.dynamic,this.scale=Math.min(a,o/t,o/e,Math.sqrt(Lb/(t*e))),this.renderer.setPixelRatio(this.scale),this.renderer.setSize(t,e,!1);for(let l of[this.post.composer.renderTarget1,this.post.composer.renderTarget2])l.samples!==r&&(l.samples=r,l.dispose());this.post.composer.setPixelRatio(this.scale),this.post.composer.setSize(t,e),this.post.uniforms.uAspect.value=t/e,this.water.setSize(this.renderer,t*this.scale,e*this.scale),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}#i(){let t=this.settings.graphics.look,e=kn[this.track].swamp?p0:null;if(this.look===t&&this.mood===e)return;this.look=t,this.mood=e;let i=m0(t,e);this.sky.applyLook(i),this.post.applyLook(i),this.water.uniforms.uFog.value=i.fog,document.body.classList.toggle("retro",!!i.uRetro)}#o(){let t=this.settings.graphics;this.#i(),this.water.setQuality(t.reflections,t.water,!!t.lines),this.sky.setShadows(t.shadows,this.renderer.capabilities.maxTextureSize),this.#t(),this.spray.setAmount(t.spray),this.touch.sync(),this.sky.setStill(t.scenery==="lowest"||t.scenery==="low"),this.wait=gd(t.limit),this.budget=Math.max(Zm(t.limit,this.refresh),at(this.refresh,1e3/60,1e3/48))*1.06,this.detailRange=Math.max(_g[t.shadows],_g[t.reflections]),this.post.composer.passes[1].enabled=t.bloom,this.sound.setLevels(t.volume/100,t.music/100),t.language!==this.language&&(this.language=t.language,fd(t.language),this.hud.refresh()),document.body.classList.toggle("show-fps",t.fps),this.settings.remeasure&&(this.settings.remeasure=!1,this.fits={},this.sizeKey=null);let e=[t.preset==="auto",t.look,t.bloom,t.steady,t.limit,...Object.keys(pa).map(i=>t[i])].join();e!==this.sizeKey&&(this.sizeKey=e,this.dynamic=this.fits[e]??1,this.resize(),this.fitting=e in this.fits?null:{time:0,frames:[],tries:0,stalls:0}),this.settle=this.slowWindows=0,this.samples=[],this.trim=null,this.rest=0,this.patience=6}openSettings(t){t&&(this.settingsFrom=document.body.dataset.screen),this.inSettings=t,this.hud.screen(t?"settings":this.settingsFrom)}#a(t){let e=this.fitting,i=this.settings.graphics,n=i.preset==="auto",{budget:r}=this;if(!e)return!1;if(document.hidden||t<=0||t>250&&++e.stalls<6||(e.time+=t,e.time<200)||(e.frames.push(t),e.time<550||e.frames.length<8))return!0;let o=e.frames.sort((a,l)=>a-l)[e.frames.length>>1];if(e.first??=o,o>r&&e.tries<4&&this.dynamic>.5&&(i.steady||n)&&!i.lines){let a=Math.max(this.dynamic*at(Math.sqrt(r*.9/o),.8,.95),.5);if(n&&(a<.8||!i.steady)&&this.settings.stepDown())return!0;if(i.steady)return this.dynamic=a,e.tries++,e.time=0,e.frames=[],this.resize(),!0}return e.tries&&o>e.first*.95&&(this.dynamic=1,this.resize()),this.fits[this.sizeKey]=this.dynamic,this.fitting=null,this.settle=0,this.samples.length=0,!1}#s(t){let e=this.settings.graphics,i=e.preset==="auto";if(this.#a(t)||document.hidden||this.paused||t<=0||t>250||!e.steady&&!i||e.lines||(this.settle+=t,this.settle<600)||(this.samples.push(t),this.settle<1600))return;let n=this.samples.reduce((f,p)=>f+p,0)/this.samples.length,{budget:r,trim:o}=this,a=this.samples.length,l=this.samples.filter(f=>f>r*1.3).length/a;this.settle=600,this.samples.length=0,this.rest>0&&this.rest--;let c=n>r*1.3,h=e.steady&&n<=r&&l>.05&&this.evened<2;if(this.slowWindows=n>r||h?this.slowWindows+1:0,this.slowWindows<(c?1:2))return;if(this.slowWindows=this.settle=0,h){this.evened++,this.trim=null,this.dynamic=this.fits[this.sizeKey]=Math.max(this.dynamic*.85,.5),this.resize();return}let u=o&&n>o.average*.95;if(u&&!o.again){o.again=!0;return}let d=u;d&&(this.dynamic=o.from,this.rest=this.patience,this.patience=Math.min(this.patience*2,60)),this.trim=null,!(i&&(c||d||!e.steady||this.dynamic<.8)&&this.settings.stepDown())&&(e.steady&&!d&&!this.rest&&this.dynamic>.5&&(this.trim={average:n,from:this.dynamic},this.dynamic=Math.max(this.dynamic*at(Math.sqrt(r*.9/n),.75,.92),.5)),this.fits[this.sizeKey]=this.dynamic,this.dynamic!==this.drawn&&this.resize())}#r(){let t=[],e=this.settings.graphics;this.scene.traverse(i=>{i.isMesh&&(t.push([i,i.frustumCulled,i.visible]),i.frustumCulled=!1,i.visible=!0)});for(let i of[-1,0,1,2]){for(let n of this.racers)n.setDetail(i===0),n.setLevel(i);this.world.setTreeDetail(i),this.water.setQuality(i?e.reflections:"low",i?e.water:"low",!!e.lines),this.render(1/60)}for(let[i,n,r]of t)i.frustumCulled=n,i.visible=r;for(let i of this.racers)i.level=null}#l(){let t=o=>document.getElementById(o),e=t("bikes");ir.forEach((o,a)=>{let l=document.createElement("button");l.type="button",l.title=o.name,l.ariaLabel=`${o.name} colours`,l.ariaPressed=String(a===0),o.flag?l.className="flag":l.style.background=`linear-gradient(115deg, ${o.a} 0 58%, ${o.b} 58%)`,l.onclick=()=>{this.selected=a,[...e.children].forEach((c,h)=>{c.ariaPressed=String(h===a)}),this.#c()},e.append(l)});let i=[...t("riders").children],n=()=>i.forEach(o=>{o.ariaPressed=String(o.dataset.sex===this.sex)});for(let o of i)o.onclick=()=>{this.sex=o.dataset.sex,cs(yg,{sex:this.sex}),n(),this.#c()};n();for(let o of t("levels").children)o.onclick=()=>{this.difficulty=vg[o.dataset.level],[...t("levels").children].forEach(a=>{a.ariaPressed=String(a===o)})};t("start").onclick=()=>this.startRace(),t("finaleAgain").onclick=t("again").onclick=()=>{this.net?this.lobby.again():this.startRace()},t("friends").onclick=()=>{this.sound.start(),this.touch.start(),this.lobby.open({bike:this.selected,sex:this.sex})},t("showResults").onclick=()=>this.hud.screen("results"),t("finaleMenu").onclick=t("toMenu").onclick=t("quit").onclick=()=>this.menu(),t("openSettings").onclick=t("pauseSettings").onclick=()=>this.openSettings(!0),t("closeSettings").onclick=()=>this.openSettings(!1),t("resume").onclick=()=>{this.touch.start(),this.pause(!1)},t("touchPause").onclick=()=>this.pause(!0);let r=()=>{this.state==="race"&&!this.paused&&!this.net&&this.pause(!0)};document.addEventListener("visibilitychange",()=>{document.hidden&&r()}),matchMedia("(orientation: portrait)").addEventListener("change",()=>{this.touch.active&&r()}),addEventListener("blur",r)}get net(){return this.lobby?.link||null}#c(){this.everyone.forEach((t,e)=>{let i=ir[(this.selected+e)%ir.length];t.setPreset(e?i:{...i,sex:this.sex},e===0)})}#h(t){this.racers=t;for(let e of this.everyone)e.model.group.visible=e.rider.visible=t.includes(e)}#u(){this.#h(this.everyone),this.hud.setTags([]),this.everyone.forEach(t=>{t.slot=t.index}),this.#c(),this.racers.forEach((t,e)=>{let i=e===0?7:e-1;t.reset(-9-Math.floor(i/2)*7,i%2?4.2:-4.2)}),this.drivers.forEach(t=>{t.lane=t.want=(t.seed-3.5)*2.4}),this.#d()}#d(){this.racing=!1,this.away=!1,this.raceTime=0,this.order=[...this.racers],this.finishers=[],this.wet=0,this.slow=this.slowTo=1,this.camBack=5.4,this.camHigh=2.25,this.camBoost=this.camSide=this.camSpeed=0,this.boosts.reset(),this.cells.reset()}menu(){this.lobby.leave(),this.#u(),this.state="menu",this.paused=!1,this.hud.screen("menu"),this.menuAngle=2.5}async startRace(t=this.recent.length?md(this.recent):this.track){this.sound.start(),this.touch.start(),this.lobby.leave(),this.recent=[...this.recent,t].slice(-2),this.stages[t]||(document.getElementById("loading").textContent=Bt("Next stop: {0}\u2026",Bt(kn[t].name)),this.hud.screen("loading"),await Mg(80)),this.#e(t),this.#u(),this.#f()}startOnline(t,e,i){this.#e(kn[i]?i:0);let{net:n}=this,r=t.find(l=>l.id===e),o=t.filter(l=>l!==r);n.endRace(),n.racing=!0,this.time=this.viewTime=n.worldTime,this.accum=0,this.#h(this.everyone.slice(0,t.length));let a=[];[r,...o].forEach((l,c)=>{let h=this.racers[c],u=l.name||ir[l.bike].name;h.setPreset({...ir[l.bike],sex:l.sex,name:u},c===0),a.push({racer:h,name:u}),h.slot=3+l.slot,h.puppet=null,h.reset(-9,((t.length-1)/2-l.slot)*5.2),c&&n.addPuppet(h,l.id)}),this.hud.setTags(a),this.#d(),this.#f()}#f(){this.state="countdown",this.timer=4.2,this.count=4,this.paused=!1,this.sound.songs.newRace(),this.hud.screen("race"),this.hud.count(""),this.hud.say(Bt(kn[this.track].name),"info"),this.camYaw=Math.atan2(this.player.Z.x,this.player.Z.z),document.activeElement?.blur()}pause(t){this.state!=="race"&&this.state!=="countdown"||(this.away=t,this.paused=t&&!this.net,this.touch.release(),this.hud.screen(t?"pause":"race"),this.sound.ctx&&!this.net&&(t?this.sound.ctx.suspend():this.sound.ctx.resume()))}frame(t){this.inSettings?this.controls.hit("Escape")&&this.openSettings(!1):this.controls.hit("Escape","KeyP")&&this.pause(!this.away),this.controls.hit("KeyF")&&this.settings.set("fps",!this.settings.values.fps),this.controls.hit("KeyM")&&this.sound.setMuted(!this.sound.muted),this.controls.hit("KeyN")&&(this.sound.musicOn=!this.sound.musicOn),this.controls.hit("KeyV")&&this.hud.say(Bt(this.settings.nextLook()),"info"),this.controls.hit("KeyC")&&(this.camMode=(this.camMode+1)%3),this.state==="menu"&&document.body.dataset.screen==="menu"&&this.controls.hit("Enter")&&this.startRace(),this.paused?this.controls.pressed.clear():this.simulate(t),this.sound.songs.play(this.state!=="menu"&&!this.paused&&this.sound.musicOn),this.render(this.paused?0:t*this.slow)}simulate(t){this.state==="finished"&&this.#v(t),this.slowTo=Math.min(this.slowTo+t*(this.state==="finished"?.3:.9),1),this.slow=Re(this.slow,this.slowTo,14,t);let{net:e}=this,i=t*this.slow;if(e?.racing){this.slow=1;let a=e.worldTime-this.time-this.accum-t;Math.abs(a)>.3&&(this.time+=a),i=Math.max(t+(Math.abs(a)>.3?0:at(a*.1,-.003,.003)),0),this.state==="countdown"?this.timer=-e.raceClock:this.raceTime=e.raceClock-i}this.#m(i);let n=this.player,r=this.controls.read(t);if(this.state==="race"){if(Object.assign(n.input,this.away?{throttle:0,brake:0,steer:0,boost:!1}:r),this.controls.hit("KeyQ","KeyJ")&&this.#p(1),this.controls.hit("KeyE","KeyL")&&this.#p(-1),this.controls.hit("Space","KeyK")){let a=n.attacker()||n.findTarget(this.racers,0,3.6);this.#p(a?n.sideOf(a):1)}else this.nextKick&&this.time<this.nextKick.until&&n.tryKick(this.nextKick.side)&&(this.nextKick=null,this.sound.whoosh());this.controls.hit("KeyR")&&n.riding&&n.recover()}for(this.controls.pressed.clear(),this.racing&&this.drivers.forEach(a=>{!this.racers.includes(a.racer)||a.racer.puppet||(a.racer!==n||this.state==="finished")&&a.update(i,this.racers,n,this)}),this.accum+=i;this.accum>=eo;){this.accum-=eo,this.time+=eo;for(let a of this.racers)a.step(eo);if(Y0(this.racers,this),e)for(let a of e.puppets.values())a.afterCollisions()}this.viewTime=this.time-eo+this.accum,Vi.uTime.value=this.viewTime,this.world.update(this.viewTime,i,this.focus),n.boost<=0&&this.touch.boostEmpty(),this.cells.update(this.viewTime,i,n,a=>{this.state==="race"&&(this.boosts.earn(a.lift?"skyCell":"cell"),this.sound.pickup())}),this.boosts.update(i);for(let a of this.racers)a.update(i,this.accum/eo,this.racers);this.#g(),e?.update(t),this.#y(i),this.hud.update(this);let o=n.attacker();o&&o!==this.threat&&this.sound.warn(),this.threat=o,this.sound.ctx&&(this.sound.engine(n.speed*(this.state==="finished"?this.slow:1),n.riding?this.state==="countdown"?r.throttle*.7:n.input.throttle:0,n.wet,n.boosting),this.sound.music(this.state!=="menu")),this.#_(t,i),this.hud.follow(this)}#p(t){this.player.tryKick(t)?(this.nextKick=null,this.sound.whoosh()):this.nextKick={side:t,until:this.time+.2}}#m(t){if(this.state==="countdown"){this.timer-=t;let e=Math.ceil(this.timer);e<this.count&&(this.count=e,e>0?(this.hud.count(String(e)),this.sound.beep(!1)):(this.hud.count(Bt("GO!")),this.sound.beep(!0),this.state="race",this.racing=!0));for(let i of this.racers)i.vel.x*=.9,i.vel.z*=.9}else if(this.state==="race")this.raceTime+=t;else if(this.state==="finished")this.raceTime+=t;else for(let e of this.racers)e.vel.x*=.92,e.vel.z*=.92}#g(){if(!this.racing){this.order=[...this.racers].sort((i,n)=>n.dist-i.dist);return}for(let i of this.racers){let n=Math.max(Math.floor(i.dist/this.course.length)+1,1);n>i.lap&&(i.lap=n,n>this.laps&&!i.finished&&!i.puppet?(i.finished=this.raceTime,this.addFinisher(i),i.isPlayer&&(this.net?.finished(i.finished),this.#x())):i.isPlayer&&n<=this.laps&&this.hud.say(n===this.laps?Bt("Final lap"):Bt("Lap {0}",n),"info"))}let t=this.racers.filter(i=>!i.finished).sort((i,n)=>n.dist-i.dist),e=this.order.indexOf(this.player);this.order=[...this.finishers,...t],this.state==="race"&&this.raceTime>6&&e>0&&this.order[0]===this.player&&this.hud.say(Bt("You take the lead"),"info"),this.state==="finished"&&(this.resultClock=(this.resultClock||0)+1,this.resultClock%30===0&&this.hud.results(this))}addFinisher(t){this.finishers.push(t),this.finishers.sort((e,i)=>e.finished-i.finished)}#x(){this.order=[...this.finishers,...this.racers.filter(t=>!t.finished).sort((t,e)=>e.dist-t.dist)],this.state="finished",this.menuAngle=.55,this.sound.finish(),this.finale={clock:0,step:0,slam:this.sound.songs.finish()},this.camera.fov=48,this.slow=.4,navigator.vibrate?.(60),this.hud.results(this),this.hud.finale(0),this.hud.screen("finished")}#v(t){let e=this.finale;e.clock+=t,e.clock<e.slam+rf.release&&(this.slowTo=rf.slow),e.step===0&&e.clock>=e.slam&&(e.step=1,this.hud.finale(1),this.sound.slam(),this.shake=.7,navigator.vibrate?.(120)),e.step===1&&e.clock>=e.slam+rf.buttons&&(e.step=2,this.hud.finale(2))}#y(t){let e=this.player,i=this.camera.position;for(let o of this.events){this.boosts.onEvent(o);let a=o.at?at(1-o.at.distanceTo(i)/60,0,1):1;if(o.type==="hit"||o.type==="touch"){if(o.seen)continue;this.spray.burst(o.at,.2+o.force*.3,o.target.vel),a>0&&this.sound.hit(a),o.racer===e&&(this.shake=Math.max(this.shake,.2+o.force*.3),navigator.vibrate?.(35),o.grade==="perfect"&&this.hud.say(Bt("Perfect"),"hit")),o.target===e&&(this.shake=Math.max(this.shake,.6),this.flash=.22,navigator.vibrate?.(90))}else o.type==="ko"?o.racer===e?(this.slowTo=.4,this.hud.say(Bt("{0} is in the water",o.target.name),"ko"),this.sound.ko()):o.target===e&&(this.slowTo=.45,this.hud.say(o.racer?Bt("{0} got you. Get even for extra boost",o.racer.name):Bt("Wipeout"),"bad")):o.type==="counter"?(a>0&&this.sound.hit(a),o.racer===e&&(this.slowTo=.55,this.shake=Math.max(this.shake,.3),this.hud.say(Bt("Countered!"),"ko"),navigator.vibrate?.(35)),o.target===e&&(this.shake=Math.max(this.shake,.5),this.hud.say(Bt("{0} countered you",o.racer.name),"bad"),navigator.vibrate?.(90))):o.type==="dodged"?this.hud.say(Bt("{0} dodged. Kick when level",o.racer.name),"bad"):o.type==="drift"?this.sound.release(o.full):o.type==="putBack"?(o.shortcut&&this.hud.say(Bt("Shortcut. Back to where you left"),"info"),this.flash=.5,this.camYaw=Math.atan2(e.Z.x,e.Z.z),navigator.vibrate?.(60)):o.type==="spill"?this.hud.say(Bt("Held too long"),"bad"):o.type==="bodySplash"?(this.spray.burst(o.at,o.power,o.racer.vel),this.water.sim.splash(o.at.x,o.at.z,1,.5),a>0&&this.sound.splash(o.power*a)):o.type==="thud"?(a>0&&this.sound.hit(a*at(o.power/12,.25,1)),o.racer===e&&(this.shake=Math.max(this.shake,at(o.power/20,.15,.6)),navigator.vibrate?.(50))):(o.type==="bump"||o.type==="buoy")&&(this.spray.burst(o.at,.2,o.racer.vel),a>0&&this.sound.bump(at(o.power/9,.2,1)*a),(o.racer===e||o.target===e)&&(this.shake=Math.max(this.shake,at(o.power/22,0,.5))))}this.events.length=0;let n=this.settings.graphics.riders,r=n==="lowest"||n==="low";this.view.setFromProjectionMatrix(this.viewMatrix.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));for(let o of this.racers){let a=o.view.distanceTo(i);this.around.center.copy(o.view),o.setShown(o===e||this.view.intersectsSphere(this.around));let l=o===e?r&&this.state!=="menu"&&this.state!=="finished"?1:2:a>Ib[n]+(o.level===-1?-1.5:0)?-1:0;if(Pb[n].forEach((c,h)=>{c&&a<c+(o.level>h?1.5:0)&&(l=Math.max(l,h+1))}),o.setLevel(l),o.setDetail(a<this.detailRange+(o.near?3:-3)),o.slam>0&&(a<160&&(this.spray.burst(o.pos,o.slam,o.vel),this.water.sim.splash(o.pos.x,o.pos.z,1.9,o.slam*.8)),o===e&&(this.sound.splash(at(o.slam,.2,1.2)),this.shake=Math.max(this.shake,o.slam*.3),this.wet=Math.min(this.wet+o.slam*.5,1),o.landedAir>.9&&this.state==="race"&&this.boosts.earn("air",Math.round(o.landedAir*13))),o.slam=0),a<190&&this.spray.trail(o,t,o===e?1:a<45?.75:.35),o!==e&&o.speed>12){let c=o.pos.clone().sub(e.pos),h=c.dot(e.Z);h>2&&h<11&&Math.abs(c.dot(e.X))<2&&(this.wet=Math.min(this.wet+t*1.6,1))}}this.wet=Math.max(this.wet-t*.42,0),this.flash=Math.max(this.flash-t*1.4,0),this.shake=Re(this.shake,0,5,t),this.spray.update(t)}#_(t,e){let i=this.player,n=i.model.group.position,r=this.camera,o=new xs,a=new xs,l=Gm(r.aspect),c=66;if(this.state==="menu"||this.state==="finished"){this.menuAngle+=t*.14;let f=this.state==="finished"?1-Math.exp(-this.finale.clock*.35):0,p=this.menuAngle+Math.atan2(i.Z.x,i.Z.z),v=(this.state==="menu"?4.3:3.7+f*2)*(1+.45*l);if(a.set(n.x+Math.sin(p)*v,n.y+(this.state==="menu"?1.5:.75+f*.75),n.z+Math.cos(p)*v),o.set(n.x,n.y+.75,n.z),this.state==="menu"?innerWidth>900:r.aspect>1.2){let m=new xs().subVectors(o,a).setY(0).normalize();o.x+=m.z*1.15,o.z-=m.x*1.15}this.state==="menu"&&(o.y-=.7*l),c=48,this.camPos.copy(a),this.camLook.copy(o)}else{let f=i.state==="fallen",p=f?i.rider.center:n,v=new xs().setFromMatrixColumn(i.model.group.matrixWorld,2),m=(S,E,w)=>(this[S]=Re(this[S]||0,E,w,e),this[S]),g=m("camSpeed",at(i.speed/30,0,1.4),6),y=Math.atan2(Ti(v.x,i.vel.x/30,.25*g),Ti(v.z,i.vel.z/30,.25*g));f||(this.camYaw+=Math.atan2(Math.sin(y-this.camYaw),Math.cos(y-this.camYaw))*(1-Math.exp(-5.2*e)));let b=Math.sin(this.camYaw),M=Math.cos(this.camYaw),A=[[5.4,2.25,1.15],[3.3,1.75,1.2],[8.5,3.6,1]][this.camMode],_=m("camBack",A[0]*(1+.18*l),7)+g*.7+m("camBoost",i.boosting?.7:0,3.5),x=m("camSide",i.kick?-i.kick.side*.4:0,5);a.set(p.x-b*_+M*x,p.y+m("camHigh",A[1]*(1+.25*l),7),p.z-M*_-b*x),o.set(p.x+b*5,p.y+A[2]-.25-.3*l,p.z+M*5),f&&o.set(p.x,p.y+.4,p.z),this.camPos.x=a.x,this.camPos.z=a.z,this.camPos.y=Re(this.camPos.y,a.y,6,e),this.camLook.x=f?Re(this.camLook.x,o.x,8,e):o.x,this.camLook.z=f?Re(this.camLook.z,o.z,8,e):o.z,this.camLook.y=Re(this.camLook.y,o.y,7,e),c=this.settings.values.fov+g*9+(i.boosting?10:0)}let h=Math.max(this.ocean.height(this.camPos.x,this.camPos.z,this.viewTime)+.6,this.terrain.heightAt(this.camPos.x,this.camPos.z)+.8);r.position.copy(this.camPos),r.position.y=Math.max(r.position.y,h);let u=this.settings.values.shake?this.shake*.22:0,d=this.viewTime*38;r.position.x+=Math.sin(d)*u,r.position.y+=Math.sin(d*1.3+1)*u,r.position.z+=Math.sin(d*.9+2)*u,r.up.set(0,1,0),r.lookAt(this.camLook),this.state==="race"&&r.rotateZ(i.input.steer*.045*at(i.speed/20,0,1)),r.fov=Re(r.fov,Wm(c,l),this.state==="menu"?50:4,t),r.updateProjectionMatrix(),r.updateMatrixWorld(),this.focus.copy(i.state==="fallen"?i.rider.center:n)}render(t){this.lobby?.placeVoices(t),Xr.value=this.viewTime%1e3,this.sky.update(this.viewTime,this.focus,this.camera),this.renderer.shadowMap.needsUpdate=this.settings.graphics.shadows!=="off"||!this.sky.sun.shadow.map,this.water.update(this.renderer,this.camera,this.focus,this.racers,t);let e=this.post.uniforms,i=this.player;e.uWet.value=this.state==="race"&&this.settings.graphics.droplets?this.wet:0,e.uRush.value=this.state==="race"&&this.settings.graphics.rush?Re(e.uRush.value,i.boosting?1:at((i.speed-24)/40,0,.3),5,t):0,e.uFlash.value=this.flash,e.uTime.value=this.viewTime,this.post.composer.render(t)}};fd(ls("surf-rage-settings").language||"en");$m().then(s=>{try{window.game=new of(s)}catch(t){console.error(t),document.body.dataset.screen="error"}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
