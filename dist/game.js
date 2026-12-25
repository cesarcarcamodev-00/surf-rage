(()=>{var kf=0,ou=1,zf=2;var Ps=1,Hf=2,br=3,ts=0,ri=1,Se=2,ji=0,wr=1,Ho=2,au=3,lu=4,Vf=5;var Is=100,Gf=101,Wf=102,Xf=103,qf=104,Yf=200,$f=201,Zf=202,Kf=203,cu=204,hu=205,Jf=206,jf=207,Qf=208,tp=209,ep=210,ip=211,np=212,sp=213,rp=214,ja=0,Qa=1,tl=2,hr=3,el=4,il=5,nl=6,sl=7,uu=0,op=1,ap=2,zi=0,du=1,fu=2,pu=3,mu=4,gu=5,xu=6,vu=7,Zh="attached",Ll="detached",yu=300,Ln=301,es=302,Vo=303,Go=304,ur=1e3,Ai=1001,rl=1002,ze=1003,Dl=1004;var _u=1005;var je=1006,lp=1007;var Qi=1008;var ui=1009,Mu=1010,Su=1011,Tr=1012,Nl=1013,tn=1014,di=1015,Ne=1016,Fl=1017,Ul=1018,Ls=1020,bu=35902,wu=35899,Tu=1021,Eu=1022,Mi=1023,hn=1026,gn=1027,Er=1028,Ol=1029,is=1030,Bl=1031;var kl=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,zl=35840,Hl=35841,Vl=35842,Gl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37488,$l=37489,$o=37490,Zl=37491,Kl=37808,Jl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,ic=37814,nc=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,hc=36492,uc=36494,dc=36495,fc=36283,pc=36284,Zo=36285,mc=36286;var oo=2300,ol=2301,Ka=2302,Kh=2303,Jh=2400,jh=2401,Qh=2402;var cp=3200;var gc=0,hp=1,Dn="",xi="srgb",ao="srgb-linear",lo="linear",Te="srgb";var Ja=7680;var up=519,dp=512,fp=513,pp=514,Au=515,mp=516,gp=517,Ru=518,Cu=519,xp=35044,Pu=35048;var Iu="300 es",Oi=2e3,dr=2001;function ng(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sg.Float16Array=Float16Array);function rg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function co(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vp(){let s=co("canvas");return s.style.display="block",s}var Qd={},fr=null;function Lu(...s){let t="THREE."+s.shift();fr?fr("log",t,...s):console.log(t,...s)}function yp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Vt(...s){s=yp(s);let t="THREE."+s.shift();if(fr)fr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Wt(...s){s=yp(s);let t="THREE."+s.shift();if(fr)fr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Bi(...s){let t=s.join(" ");t in Qd||(Qd[t]=!0,Vt(...s))}function _p(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Mp={[ja]:ja,[tl]:nl,[el]:el,[hr]:il,[Qa]:Qa,[nl]:tl,[sl]:sl,[il]:hr},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _h=Math.PI/180,al=180/Math.PI;function Ds(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[s&255]+ci[s>>8&255]+ci[s>>16&255]+ci[s>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function og(s,t){return(s%t+t)%t}function Mh(s,t,e){return(1-e)*s+e*t}function xc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Du(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ag(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function lg(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);x=Math.sin(x*y)/w,a=Math.sin(a*y)/w,l=l*x+d*a,c=c*x+f*a,h=h*x+p*a,u=u*x+v*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+p*a,u=u*x+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new C,tf=new Oe,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],m=n[3],x=n[6],y=n[1],w=n[4],M=n[7],R=n[2],_=n[5],g=n[8];return r[0]=o*v+a*y+l*R,r[3]=o*m+a*w+l*_,r[6]=o*x+a*M+l*g,r[1]=c*v+h*y+u*R,r[4]=c*m+h*w+u*_,r[7]=c*x+h*M+u*g,r[2]=d*v+f*y+p*R,r[5]=d*m+f*w+p*_,r[8]=d*x+f*M+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-a*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return Bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return Bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bh=new Kt,ef=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let s={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(n.r=Cn(n.r),n.g=Cn(n.g),n.b=Cn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(n.r=cr(n.r),n.g=cr(n.g),n.b=cr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Dn?lo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ao]:{primaries:t,whitePoint:i,transfer:lo,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),s}var fe=cg();function Cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zs,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zs===void 0&&(Zs=co("canvas")),Zs.width=t.width,Zs.height=t.height;let n=Zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Zs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=co("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Cn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cn(e[i]/255)*255):e[i]=Cn(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hg=0,pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(wh(n[o].image)):r.push(wh(n[o]))}else r=wh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function wh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ll.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var ug=0,Th=new C,vi=class s extends un{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ai,n=Ai,r=je,o=Qi,a=Mi,l=ui,c=s.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ds(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ur:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ur:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=yu;vi.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,R=(x+1)/2,_=(h+d)/4,g=(u+v)/4,S=(p+m)/4;return w>M&&w>R?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=_/i,r=g/i):M>R?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=_/n,r=S/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=g/r,n=S/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends un{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new vi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ho=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,p,v,m)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,p,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dg,t,fg)}lookAt(t,e,i){let n=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Wn.crossVectors(i,wi),Wn.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Wn.crossVectors(i,wi)),Wn.normalize(),Ma.crossVectors(wi,Wn),n[0]=Wn.x,n[4]=Ma.x,n[8]=wi.x,n[1]=Wn.y,n[5]=Ma.y,n[9]=wi.y,n[2]=Wn.z,n[6]=Ma.z,n[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],x=i[14],y=i[3],w=i[7],M=i[11],R=i[15],_=n[0],g=n[4],S=n[8],T=n[12],E=n[1],I=n[5],L=n[9],D=n[13],O=n[2],B=n[6],z=n[10],k=n[14],Y=n[3],W=n[7],Z=n[11],rt=n[15];return r[0]=o*_+a*E+l*O+c*Y,r[4]=o*g+a*I+l*B+c*W,r[8]=o*S+a*L+l*z+c*Z,r[12]=o*T+a*D+l*k+c*rt,r[1]=h*_+u*E+d*O+f*Y,r[5]=h*g+u*I+d*B+f*W,r[9]=h*S+u*L+d*z+f*Z,r[13]=h*T+u*D+d*k+f*rt,r[2]=p*_+v*E+m*O+x*Y,r[6]=p*g+v*I+m*B+x*W,r[10]=p*S+v*L+m*z+x*Z,r[14]=p*T+v*D+m*k+x*rt,r[3]=y*_+w*E+M*O+R*Y,r[7]=y*g+w*I+M*B+R*W,r[11]=y*S+w*L+M*z+R*Z,r[15]=y*T+w*D+M*k+R*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],x=t[15],y=l*f-c*d,w=a*f-c*u,M=a*d-l*u,R=o*f-c*h,_=o*d-l*h,g=o*u-a*h;return e*(v*y-m*w+x*M)-i*(p*y-m*R+x*_)+n*(p*w-v*R+x*g)-r*(p*M-v*_+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],x=t[15],y=e*a-i*o,w=e*l-n*o,M=e*c-r*o,R=i*l-n*a,_=i*c-r*a,g=n*c-r*l,S=h*v-u*p,T=h*m-d*p,E=h*x-f*p,I=u*m-d*v,L=u*x-f*v,D=d*x-f*m,O=y*D-w*L+M*I+R*E-_*T+g*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(a*D-l*L+c*I)*B,t[1]=(n*L-i*D-r*I)*B,t[2]=(v*g-m*_+x*R)*B,t[3]=(d*_-u*g-f*R)*B,t[4]=(l*E-o*D-c*T)*B,t[5]=(e*D-n*E+r*T)*B,t[6]=(m*M-p*g-x*w)*B,t[7]=(h*g-d*M+f*w)*B,t[8]=(o*L-a*E+c*S)*B,t[9]=(i*E-e*L-r*S)*B,t[10]=(p*_-v*M+x*y)*B,t[11]=(u*M-h*_-f*y)*B,t[12]=(a*T-o*I-l*S)*B,t[13]=(e*I-i*T+n*S)*B,t[14]=(v*w-p*R-m*y)*B,t[15]=(h*R-u*w+d*y)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,m=o*u,x=a*u,y=l*c,w=l*h,M=l*u,R=i.x,_=i.y,g=i.z;return n[0]=(1-(v+x))*R,n[1]=(f+M)*R,n[2]=(p-w)*R,n[3]=0,n[4]=(f-M)*_,n[5]=(1-(d+x))*_,n[6]=(m+y)*_,n[7]=0,n[8]=(p+w)*g,n[9]=(m-y)*g,n[10]=(1-(d+v))*g,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ks.set(n[0],n[1],n[2]).length(),a=Ks.set(n[4],n[5],n[6]).length(),l=Ks.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Xi.copy(this);let c=1/o,h=1/a,u=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Oi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===dr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Oi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===dr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ks=new C,Xi=new Yt,dg=new C(0,0,0),fg=new C(1,1,1),Wn=new C,Ma=new C,wi=new C,sf=new Yt,rf=new Oe,Zi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pg=0,of=new C,Js=new Oe,bn=new Yt,Sa=new C,Zr=new C,mg=new C,gg=new Oe,af=new C(1,0,0),lf=new C(0,1,0),cf=new C(0,0,1),hf={type:"added"},xg={type:"removed"},js={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ah=!0,Rh=!0,Ge=class s extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Zi,i=new Oe,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Kt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Ah,this.matrixWorldAutoUpdate=Rh,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(af,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(cf,t)}translateOnAxis(t,e){return of.copy(t).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(af,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sa.copy(t):Sa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Zr,Sa,this.up):bn.lookAt(Sa,Zr,this.up),this.quaternion.setFromRotationMatrix(bn),n&&(bn.extractRotation(n.matrixWorld),Js.setFromRotationMatrix(bn),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hf),js.child=t,this.dispatchEvent(js),js.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xg),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hf),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,mg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,gg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh=t}};Ge.DEFAULT_UP=new C(0,1,0);var We=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},vg={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Ch(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=fe.workingColorSpace){if(t=og(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ch(o,r,t+1/3),this.g=Ch(o,r,t),this.b=Ch(o,r,t-1/3)}return fe.colorSpaceToWorking(this,n),this}setStyle(t,e=xi){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xi){let i=Sp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xi){return fe.workingToColorSpace(hi.copy(this),t),Math.round(ie(hi.r*255,0,255))*65536+Math.round(ie(hi.g*255,0,255))*256+Math.round(ie(hi.b*255,0,255))}getHexString(t=xi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(hi.copy(this),e);let i=hi.r,n=hi.g,r=hi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=xi){fe.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,n=hi.b;return t!==xi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(gs),qi.s===0&&(qi.h=gs.h),gs.s===0&&(gs.h=qi.h);let i=Mh(qi.h,gs.h,e),n=Mh(qi.s,gs.s,e),r=Mh(qi.l,gs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Tt;Tt.NAMES=Sp;var fo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ss=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new C,wn=new C,Ph=new C,Tn=new C,Qs=new C,tr=new C,uf=new C,Ih=new C,Lh=new C,Dh=new C,Nh=new Qt,Fh=new Qt,Uh=new Qt,po=class s{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yi.subVectors(t,e),n.cross(Yi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Yi.subVectors(n,e),wn.subVectors(i,e),Ph.subVectors(t,e);let o=Yi.dot(Yi),a=Yi.dot(wn),l=Yi.dot(Ph),c=wn.dot(wn),h=wn.dot(Ph),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(o,Tn.y),l.addScaledVector(a,Tn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Nh.setScalar(0),Fh.setScalar(0),Uh.setScalar(0),Nh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,i),Uh.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Nh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Uh,r.z),o}static isFrontFacing(t,e,i,n){return Yi.subVectors(i,e),wn.subVectors(t,e),Yi.cross(wn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),Yi.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Qs.subVectors(n,i),tr.subVectors(r,i),Ih.subVectors(t,i);let l=Qs.dot(Ih),c=tr.dot(Ih);if(l<=0&&c<=0)return e.copy(i);Lh.subVectors(t,n);let h=Qs.dot(Lh),u=tr.dot(Lh);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Qs,o);Dh.subVectors(t,r);let f=Qs.dot(Dh),p=tr.dot(Dh);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(tr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return uf.subVectors(r,n),a=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(uf,a);let x=1/(m+v+d);return o=v*x,a=d*x,e.copy(i).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$i):$i.fromBufferAttribute(r,o),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Kr),wa.subVectors(this.max,Kr),er.subVectors(t.a,Kr),ir.subVectors(t.b,Kr),nr.subVectors(t.c,Kr),!Oh(yg,er,ir,nr,wa)))return!1;Xn.subVectors(ir,er),qn.subVectors(nr,ir),xs.subVectors(er,nr);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-xs.z,xs.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,xs.z,0,-xs.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-xs.y,xs.x,0];return Oh(e,er,ir,nr,wa)?(Ta.crossVectors(Xn,qn),e=[Ta.x,Ta.y,Ta.z],Oh(e,er,ir,nr,wa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new C,new C,new C,new C,new C,new C,new C,new C],$i=new C,ba=new Ri,er=new C,ir=new C,nr=new C,Xn=new C,qn=new C,xs=new C,Kr=new C,wa=new C,Ta=new C,vs=new C,yg=[1,0,0,0,1,0,0,0,1];function Oh(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){vs.fromArray(s,r);let a=n.x*Math.abs(vs.x)+n.y*Math.abs(vs.y)+n.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ze=new C,Ea=new tt,_g=0,Je=class extends un{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xp,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ag(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lg(t,this.array)}};var bs=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ws=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},Mg=new Ri,Jr=new C,Bh=new C,yi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mg.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Jr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Bh)),this.expandByPoint(Jr.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sg=0,Ui=new Yt,kh=new Ge,sr=new C,Ti=new Ri,jr=new Ri,ln=new C,Aa=new C,Ra=new C,me=class s extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ng(t)?ws:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,Ti.min),Ra.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Aa.addVectors(Ti.min,jr.min),Ra.addVectors(Ti.max,jr.max),Ti.expandByPoint(Aa),Ti.expandByPoint(Ra)):(Ti.expandByPoint(jr.min),Ti.expandByPoint(jr.max))}Ti.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),ln.add(sr)),n=Math.max(n,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new C,l[T]=new C;let h=new C,u=new C,d=new C,f=new tt,p=new tt,v=new tt,m=new C,x=new C;function y(T,E,I){c[T]=c[E]=c[I]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(L),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(L),a[T].add(m),a[E].add(m),a[I].add(m),l[T].add(x),l[E].add(x),l[I].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,E=w.length;T<E;++T){let I=w[T],L=I.start,D=I.count;for(let O=L,B=Math.min(t.count,L+D);O<B;O+=3)y(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new C,R=new C,_=new C,g=new C;function S(T){_.fromBufferAttribute(n,T),g.copy(_);let E=a[T];M.copy(E),M.sub(_.multiplyScalar(_.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),R.crossVectors(g,E);let L=R.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,L)}for(let T=0,E=i.count;T<E;++T)c[T]&&S(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new Je(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zh=new C,bg=new C,wg=new Kt,Ei=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=zh.subVectors(i,e).cross(bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(zh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wg.getNormalMatrix(t),n=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tg=0,$n=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=wr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=hu,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var An=new C,Hh=new C,Ca=new C,Pa=new C,mo=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Hh.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(Hh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ca),a=Pa.dot(this.direction),l=-Pa.dot(Ca),c=Pa.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Hh).addScaledVector(Ca,d),f}intersectSphere(t,e){if(t.radius<0)return null;An.subVectors(t.center,this.origin);let i=An.dot(this.direction),n=An.dot(An)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,x=i.x-o.x,y=i.y-o.y,w=i.z-o.z,M=Math.abs(l),R=Math.abs(c),_=Math.abs(h),g,S,T,E,I,L,D,O,B,z,k,Y;if(M>=R&&M>=_?(T=l,L=u,B=p,Y=x,l>=0?(g=c,S=h,E=d,I=f,D=v,O=m,z=y,k=w):(g=h,S=c,E=f,I=d,D=m,O=v,z=w,k=y)):R>=_?(T=c,L=d,B=v,Y=y,c>=0?(g=h,S=l,E=f,I=u,D=m,O=p,z=w,k=x):(g=l,S=h,E=u,I=f,D=p,O=m,z=x,k=w)):(T=h,L=f,B=m,Y=w,h>=0?(g=l,S=c,E=u,I=d,D=p,O=v,z=x,k=y):(g=c,S=l,E=d,I=u,D=v,O=p,z=y,k=x)),T===0)return null;let W=g/T,Z=S/T,rt=1/T,at=E-W*L,Ft=I-Z*L,q=D-W*B,gt=O-Z*B,et=z-W*Y,ft=k-Z*Y,ht=et*gt-ft*q,Ut=at*ft-Ft*et,Ae=q*Ft-gt*at;if(n){if(ht<0||Ut<0||Ae<0)return null}else if((ht<0||Ut<0||Ae<0)&&(ht>0||Ut>0||Ae>0))return null;let zt=ht+Ut+Ae;if(zt===0)return null;let jt=rt*(ht*L+Ut*B+Ae*Y);return(zt>0?jt<0:jt>0)?null:this.at(jt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gr=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},df=new Yt,ys=new mo,Ia=new yi,ff=new C,La=new C,Da=new C,Na=new C,pf=new C,mf=new C,gf=new C,Fa=new tt,Ua=new tt,Oa=new tt,Vh=new Qt,Ba=new Qt,xf=new C,ka=new C,te=class extends Ge{constructor(t=new me,e=new gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ba.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Vh.fromBufferAttribute(o[c],e),a?Ba.addScaledVector(Vh,u):Ba.addScaledVector(Vh.sub(i),u))}i.add(Ba)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(Ia.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ia,ff)===null||ys.origin.distanceToSquared(ff)>(t.far-t.near)**2))&&(df.copy(r).invert(),ys.copy(t.ray).applyMatrix4(df),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,R=w;M<R;M+=3){let _=a.getX(M),g=a.getX(M+1),S=a.getX(M+2);n=za(this,x,t,i,c,h,u,_,g,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,x=v;m<x;m+=3){let y=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);n=za(this,o,t,i,c,h,u,y,w,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,R=w;M<R;M+=3){let _=M,g=M+1,S=M+2;n=za(this,x,t,i,c,h,u,_,g,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,x=v;m<x;m+=3){let y=m,w=m+1,M=m+2;n=za(this,o,t,i,c,h,u,y,w,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Eg(s,t,e,i,n,r,o,a){let l;if(t.side===ri?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===ts,a),l===null)return null;ka.copy(a),ka.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ka);return c<e.near||c>e.far?null:{distance:c,point:ka.clone(),object:s}}function za(s,t,e,i,n,r,o,a,l,c){s.getVertexAttribute("position",a,La),s.getVertexAttribute("position",l,Da),s.getVertexAttribute("position",c,Na);let h=Eg(s,t,e,i,La,Da,Na,xf);if(h){let u=new C;po.getBarycoord(xf,La,Da,Na,u),n&&(s.getVertexAttribute("uv",a,Fa),s.getVertexAttribute("uv",l,Ua),s.getVertexAttribute("uv",c,Oa),h.uv=new tt().addScaledVector(Fa,u.x).addScaledVector(Ua,u.y).addScaledVector(Oa,u.z)),r&&(s.getVertexAttribute("uv1",a,Fa),s.getVertexAttribute("uv1",l,Ua),s.getVertexAttribute("uv1",c,Oa),h.uv1=new tt().addScaledVector(Fa,u.x).addScaledVector(Ua,u.y).addScaledVector(Oa,u.z)),o&&(s.getVertexAttribute("normal",a,pf),s.getVertexAttribute("normal",l,mf),s.getVertexAttribute("normal",c,gf),h.normal=new C().addScaledVector(pf,u.x).addScaledVector(mf,u.y).addScaledVector(gf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};po.getNormal(La,Da,Na,d.normal),h.face=d,h.barycoord=u}return h}var Qr=new Qt,vf=new Qt,yf=new Qt,_f=new Qt,to=new Qt,Ha=new C,Gh=new yi,Mf=new Yt,Wh=new mo,go=class extends te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zh,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ha),this.boundingSphere.expandByPoint(Ha)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gh.copy(this.boundingSphere),Gh.applyMatrix4(n),t.ray.intersectsSphere(Gh)!==!1&&(Mf.copy(n).invert(),Wh.copy(t.ray).applyMatrix4(Mf),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(to.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,to),i.x=to.x,i.y=to.y,i.z=to.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Qt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ll?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;vf.fromBufferAttribute(n.attributes.skinIndex,t),yf.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Qr.copy(e),e.set(0,0,0,0)):(Qr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=yf.getComponent(r);if(o!==0){let a=vf.getComponent(r);_f.copy(Qr).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(_f,o)}}return e.isVector4&&(e.w=Qr.w),e.applyMatrix4(this.bindMatrixInverse)}},xr=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},dn=class extends vi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=ze,h=ze,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sf=new Yt,Ag=new Yt,xo=class s{constructor(t=[],e=[]){this.uuid=Ds(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Yt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ag;Sf.multiplyMatrices(a,e[r]),Sf.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new dn(e,t,t,Mi,di);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],o=e[r];o===void 0&&(Vt("Skeleton: No bone found with UUID:",r),o=new xr),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let o=e[n];t.bones.push(o.uuid);let a=i[n];t.boneInverses.push(a.toArray())}return t}},fn=class extends Je{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Yt,bf=new Yt,Va=[],wf=new Ri,Rg=new Yt,eo=new te,io=new yi,Ki=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rr),wf.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rr),io.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,rr),bf.multiplyMatrices(i,rr),eo.matrixWorld=bf,eo.raycast(t,Va);for(let o=0,a=Va.length;o<a;o++){let l=Va[o];l.instanceId=r,l.object=this,e.push(l)}Va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new dn(new Float32Array(n*this.count),n,this.count,Er,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new yi,Cg=new tt(.5,.5),Ga=new C,pn=class{constructor(t=new Ei,e=new Ei,i=new Ei,n=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],x=r[11],y=r[12],w=r[13],M=r[14],R=r[15];if(n[0].setComponents(c-o,f-h,x-p,R-y).normalize(),n[1].setComponents(c+o,f+h,x+p,R+y).normalize(),n[2].setComponents(c+a,f+u,x+v,R+w).normalize(),n[3].setComponents(c-a,f-u,x-v,R-w).normalize(),i)n[4].setComponents(l,d,m,M).normalize(),n[5].setComponents(c-l,f-d,x-m,R-M).normalize();else if(n[4].setComponents(c-l,f-d,x-m,R-M).normalize(),e===Oi)n[5].setComponents(c+l,f+d,x+m,R+M).normalize();else if(e===dr)n[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Cg.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ga.x=n.normal.x>0?t.max.x:t.min.x,Ga.y=n.normal.y>0?t.max.y:t.min.y,Ga.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new Yt,ul=class s{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new pn),i[n].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new pn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var vo=class extends vi{constructor(t=[],e=Ln,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vr=class extends vi{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends vi{constructor(t,e,i=tn,n,r,o,a=ze,l=ze,c,h=hn,u=1){if(h!==hn&&h!==gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yo=class extends Pn{constructor(t,e=tn,i=Ln,n,r,o=ze,a=ze,l,c=hn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_o=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_i=class s extends me{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function p(v,m,x,y,w,M,R,_,g,S,T){let E=M/g,I=R/S,L=M/2,D=R/2,O=_/2,B=g+1,z=S+1,k=0,Y=0,W=new C;for(let Z=0;Z<z;Z++){let rt=Z*I-D;for(let at=0;at<B;at++){let Ft=at*E-L;W[v]=Ft*y,W[m]=rt*w,W[x]=O,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[x]=_>0?1:-1,h.push(W.x,W.y,W.z),u.push(at/g),u.push(1-Z/S),k+=1}}for(let Z=0;Z<S;Z++)for(let rt=0;rt<g;rt++){let at=d+rt+B*Z,Ft=d+rt+B*(Z+1),q=d+(rt+1)+B*(Z+1),gt=d+(rt+1)+B*Z;l.push(at,Ft,gt),l.push(Ft,q,gt),Y+=6}a.addGroup(f,Y,T),f+=Y,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mo=class s extends me{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,h=new tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ki=class s extends me{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=i/2,x=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function y(){let M=new C,R=new C,_=0,g=(e-t)/i;for(let S=0;S<=r;S++){let T=[],E=S/r,I=E*(e-t)+t;for(let L=0;L<=n;L++){let D=L/n,O=D*l+a,B=Math.sin(O),z=Math.cos(O);R.x=I*B,R.y=-E*i+m,R.z=I*z,u.push(R.x,R.y,R.z),M.set(B,g,z).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-E),T.push(p++)}v.push(T)}for(let S=0;S<n;S++)for(let T=0;T<r;T++){let E=v[T][S],I=v[T+1][S],L=v[T+1][S+1],D=v[T][S+1];(t>0||T!==0)&&(h.push(E,I,D),_+=3),(e>0||T!==r-1)&&(h.push(I,L,D),_+=3)}c.addGroup(x,_,0),x+=_}function w(M){let R=p,_=new tt,g=new C,S=0,T=M===!0?t:e,E=M===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),p++;let I=p;for(let L=0;L<=n;L++){let O=L/n*l+a,B=Math.cos(O),z=Math.sin(O);g.x=T*z,g.y=m*E,g.z=T*B,u.push(g.x,g.y,g.z),d.push(0,E,0),_.x=B*.5+.5,_.y=z*.5*E+.5,f.push(_.x,_.y),p++}for(let L=0;L<n;L++){let D=R+L,O=I+L;M===!0?h.push(O,O+1,D):h.push(O+1,O,D),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},So=class s extends ki{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class s extends me{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new C,M=new C,R=new C;for(let _=0;_<e.length;_+=3)f(e[_+0],w),f(e[_+1],M),f(e[_+2],R),l(w,M,R,y)}function l(y,w,M,R){let _=R+1,g=[];for(let S=0;S<=_;S++){g[S]=[];let T=y.clone().lerp(M,S/_),E=w.clone().lerp(M,S/_),I=_-S;for(let L=0;L<=I;L++)L===0&&S===_?g[S][L]=T:g[S][L]=T.clone().lerp(E,L/I)}for(let S=0;S<_;S++)for(let T=0;T<2*(_-S)-1;T++){let E=Math.floor(T/2);T%2===0?(d(g[S][E+1]),d(g[S+1][E]),d(g[S][E])):(d(g[S][E+1]),d(g[S+1][E+1]),d(g[S+1][E]))}}function c(y){let w=new C;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(y),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let y=new C;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let M=m(y)/2/Math.PI+.5,R=x(y)/Math.PI+.5;o.push(M,1-R)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let w=o[y+0],M=o[y+2],R=o[y+4],_=Math.max(w,M,R),g=Math.min(w,M,R);_>.9&&g<.1&&(w<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let M=y*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){let y=new C,w=new C,M=new C,R=new C,_=new tt,g=new tt,S=new tt;for(let T=0,E=0;T<r.length;T+=9,E+=6){y.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),_.set(o[E+0],o[E+1]),g.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),R.copy(y).add(w).add(M).divideScalar(3);let I=m(R);v(_,E+0,y,I),v(g,E+2,w,I),v(S,E+4,M,I)}}function v(y,w,M,R){R<0&&y.x===1&&(o[w]=y.x-1),M.x===0&&M.z===0&&(o[w]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new tt:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,n=[],r=[],o=[],a=new C,l=new Yt;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ie(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Ci{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new tt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends yr{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var Ef=new C,Af=new C,Xh=new Nu,qh=new Nu,Yh=new Nu,Pi=class extends Ci{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Af.subVectors(n[0],n[1]).add(n[0]),c=Af);let u=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Ef.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Ef),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Xh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),qh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),Yh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),qh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Yh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Xh.calc(l),qh.calc(l),Yh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rf(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function Pg(s,t){let e=1-s;return e*e*t}function Ig(s,t){return 2*(1-s)*s*t}function Lg(s,t){return s*s*t}function so(s,t,e,i){return Pg(s,t)+Ig(s,e)+Lg(s,i)}function Dg(s,t){let e=1-s;return e*e*e*t}function Ng(s,t){let e=1-s;return 3*e*e*s*t}function Fg(s,t){return 3*(1-s)*s*s*t}function Ug(s,t){return s*s*s*t}function ro(s,t,e,i,n){return Dg(s,t)+Ng(s,e)+Fg(s,i)+Ug(s,n)}var wo=class extends Ci{constructor(t=new tt,e=new tt,i=new tt,n=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new tt){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ro(t,n.x,r.x,o.x,a.x),ro(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends Ci{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ro(t,n.x,r.x,o.x,a.x),ro(t,n.y,r.y,o.y,a.y),ro(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends Ci{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Ci{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Ci{constructor(t=new tt,e=new tt,i=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new tt){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(so(t,n.x,r.x,o.x),so(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ts=class extends Ci{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(so(t,n.x,r.x,o.x),so(t,n.y,r.y,o.y),so(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zn=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Rf(a,l.x,c.x,h.x,u.x),Rf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new tt().fromArray(n))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Pi,CubicBezierCurve:wo,CubicBezierCurve3:fl,EllipseCurve:yr,LineCurve:To,LineCurve3:pl,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:Ts,SplineCurve:Zn}),gl=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ml[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ao=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new To(this.currentPoint.clone(),new tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Eo(this.currentPoint.clone(),new tt(t,e),new tt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new wo(this.currentPoint.clone(),new tt(t,e),new tt(i,n),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Zn(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let c=new yr(t,e,i,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_r=class extends Ao{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ao().fromJSON(n))}return this}};function Og(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=bp(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Vg(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let d=e;d<n;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ro(r,o,e,a,l,c,0),o}function bp(s,t,e,i,n){let r;if(n===Qg(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=Cf(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Cf(o/i|0,s[o],s[o+1],r);return r&&Mr(r,r.next)&&(Po(r),r=r.next),r}function Es(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Mr(e,e.next)||ke(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ro(s,t,e,i,n,r,o){if(!s)return;!o&&r&&Yg(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?kg(s,i,n,r):Bg(s)){t.push(l.i,s.i,c.i),Po(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=zg(Es(s),t),Ro(s,t,e,i,n,r,2)):o===2&&Hg(s,t,e,i,n,r):Ro(Es(s),t,e,i,n,r,1);break}}}function Bg(s){let t=s.prev,e=s,i=s.next;if(ke(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),u=Math.min(a,l,c),d=Math.max(n,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&no(n,a,r,l,o,c,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kg(s,t,e,i){let n=s.prev,r=s,o=s.next;if(ke(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),v=Math.max(a,l,c),m=Math.max(h,u,d),x=tu(f,p,t,e,i),y=tu(v,m,t,e,i),w=s.prevZ,M=s.nextZ;for(;w&&w.z>=x&&M&&M.z<=y;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==n&&w!==o&&no(a,h,l,u,c,d,w.x,w.y)&&ke(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&no(a,h,l,u,c,d,M.x,M.y)&&ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==n&&w!==o&&no(a,h,l,u,c,d,w.x,w.y)&&ke(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&no(a,h,l,u,c,d,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zg(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Mr(i,n)&&Tp(i,e,e.next,n)&&Co(i,n)&&Co(n,i)&&(t.push(i.i,e.i,n.i),Po(e),Po(e.next),e=s=n),e=e.next}while(e!==s);return Es(e)}function Hg(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kg(o,a)){let l=Ep(o,a);o=Es(o,o.next),l=Es(l,l.next),Ro(o,t,e,i,n,r,0),Ro(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function Vg(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=bp(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Zg(c))}n.sort(Gg);for(let r=0;r<n.length;r++)e=Wg(n[r],e);return e}function Gg(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Wg(s,t){let e=Xg(s,t);if(!e)return t;let i=Ep(e,s);return Es(i,i.next),Es(e,e.next)}function Xg(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Mr(s,e))return e;do{if(Mr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&wp(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Co(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&qg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function qg(s,t){return ke(s.prev,s,t.prev)<0&&ke(t.next,s,s.next)<0}function Yg(s,t,e,i){let n=s;do n.z===0&&(n.z=tu(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,$g(n)}function $g(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function tu(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Zg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function wp(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function no(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&wp(s,t,e,i,n,r,o,a)}function Kg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Jg(s,t)&&(Co(s,t)&&Co(t,s)&&jg(s,t)&&(ke(s.prev,s,t.prev)||ke(s,t.prev,t))||Mr(s,t)&&ke(s.prev,s,s.next)>0&&ke(t.prev,t,t.next)>0)}function ke(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Mr(s,t){return s.x===t.x&&s.y===t.y}function Tp(s,t,e,i){let n=Xa(ke(s,t,e)),r=Xa(ke(s,t,i)),o=Xa(ke(e,i,s)),a=Xa(ke(e,i,t));return!!(n!==r&&o!==a||n===0&&Wa(s,e,t)||r===0&&Wa(s,i,t)||o===0&&Wa(e,s,i)||a===0&&Wa(e,t,i))}function Wa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Xa(s){return s>0?1:s<0?-1:0}function Jg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Tp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Co(s,t){return ke(s.prev,s,s.next)<0?ke(s,t,s.next)>=0&&ke(s,s.prev,t)>=0:ke(s,t,s.prev)<0||ke(s,s.next,t)<0}function jg(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Ep(s,t){let e=eu(s.i,s.x,s.y),i=eu(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Cf(s,t,e,i){let n=eu(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Po(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function eu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qg(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var iu=class{static triangulate(t,e,i=2){return Og(t,e,i)}},Ms=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Pf(t),If(i,t);let o=t.length;e.forEach(Pf);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,If(i,e[l]);let a=iu.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function If(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Io=class s extends me{constructor(t=new _r([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Bt(n,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:tx,w,M=!1,R,_,g,S;if(x){w=x.getSpacedPoints(h),M=!0,d=!1;let Q=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,Q),_=new C,g=new C,S=new C}d||(m=0,f=0,p=0,v=0);let T=a.extractPoints(c),E=T.shape,I=T.holes;!Ms.isClockWise(E)&&(E=E.reverse());for(let Q=0,pt=I.length;Q<pt;Q++){let lt=I[Q];Ms.isClockWise(lt)&&(I[Q]=lt.reverse())}function D(Q){let lt=10000000000000001e-36,At=Q[0];for(let _t=1;_t<=Q.length;_t++){let Jt=_t%Q.length,Ot=Q[Jt],ae=Ot.x-At.x,ue=Ot.y-At.y,ye=ae*ae+ue*ue,U=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(At.x),Math.abs(At.y)),Ye=lt*U*U;if(ye<=Ye){Q.splice(Jt,1),_t--;continue}At=Ot}}D(E),I.forEach(D);let O=I.length,B=E;for(let Q=0;Q<O;Q++){let pt=I[Q];E=E.concat(pt)}function z(Q,pt,lt){return pt||Wt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(pt,lt)}let k=E.length;function Y(Q,pt,lt){let At,_t,Jt,Ot=Q.x-pt.x,ae=Q.y-pt.y,ue=lt.x-Q.x,ye=lt.y-Q.y,U=Ot*Ot+ae*ae,Ye=Ot*ye-ae*ue;if(Math.abs(Ye)>Number.EPSILON){let le=Math.sqrt(U),Ie=Math.sqrt(ue*ue+ye*ye),ut=pt.x-ae/le,He=pt.y+Ot/le,Gt=lt.x-ye/Ie,Zt=lt.y+ue/Ie,P=((Gt-ut)*ye-(Zt-He)*ue)/(Ot*ye-ae*ue);At=ut+Ot*P-Q.x,_t=He+ae*P-Q.y;let b=At*At+_t*_t;if(b<=2)return new tt(At,_t);Jt=Math.sqrt(b/2)}else{let le=!1;Ot>Number.EPSILON?ue>Number.EPSILON&&(le=!0):Ot<-Number.EPSILON?ue<-Number.EPSILON&&(le=!0):Math.sign(ae)===Math.sign(ye)&&(le=!0),le?(At=-ae,_t=Ot,Jt=Math.sqrt(U)):(At=Ot,_t=ae,Jt=Math.sqrt(U/2))}return new tt(At/Jt,_t/Jt)}let W=[];for(let Q=0,pt=B.length,lt=pt-1,At=Q+1;Q<pt;Q++,lt++,At++)lt===pt&&(lt=0),At===pt&&(At=0),W[Q]=Y(B[Q],B[lt],B[At]);let Z=[],rt,at=W.concat();for(let Q=0,pt=O;Q<pt;Q++){let lt=I[Q];rt=[];for(let At=0,_t=lt.length,Jt=_t-1,Ot=At+1;At<_t;At++,Jt++,Ot++)Jt===_t&&(Jt=0),Ot===_t&&(Ot=0),rt[At]=Y(lt[At],lt[Jt],lt[Ot]);Z.push(rt),at=at.concat(rt)}let Ft;if(m===0)Ft=Ms.triangulateShape(B,I);else{let Q=[],pt=[];for(let lt=0;lt<m;lt++){let At=lt/m,_t=f*Math.cos(At*Math.PI/2),Jt=p*Math.sin(At*Math.PI/2)+v;for(let Ot=0,ae=B.length;Ot<ae;Ot++){let ue=z(B[Ot],W[Ot],Jt);Ut(ue.x,ue.y,-_t),At===0&&Q.push(ue)}for(let Ot=0,ae=O;Ot<ae;Ot++){let ue=I[Ot];rt=Z[Ot];let ye=[];for(let U=0,Ye=ue.length;U<Ye;U++){let le=z(ue[U],rt[U],Jt);Ut(le.x,le.y,-_t),At===0&&ye.push(le)}At===0&&pt.push(ye)}}Ft=Ms.triangulateShape(Q,pt)}let q=Ft.length,gt=p+v;for(let Q=0;Q<k;Q++){let pt=d?z(E[Q],at[Q],gt):E[Q];M?(g.copy(R.normals[0]).multiplyScalar(pt.x),_.copy(R.binormals[0]).multiplyScalar(pt.y),S.copy(w[0]).add(g).add(_),Ut(S.x,S.y,S.z)):Ut(pt.x,pt.y,0)}for(let Q=1;Q<=h;Q++)for(let pt=0;pt<k;pt++){let lt=d?z(E[pt],at[pt],gt):E[pt];M?(g.copy(R.normals[Q]).multiplyScalar(lt.x),_.copy(R.binormals[Q]).multiplyScalar(lt.y),S.copy(w[Q]).add(g).add(_),Ut(S.x,S.y,S.z)):Ut(lt.x,lt.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let pt=Q/m,lt=f*Math.cos(pt*Math.PI/2),At=p*Math.sin(pt*Math.PI/2)+v;for(let _t=0,Jt=B.length;_t<Jt;_t++){let Ot=z(B[_t],W[_t],At);Ut(Ot.x,Ot.y,u+lt)}for(let _t=0,Jt=I.length;_t<Jt;_t++){let Ot=I[_t];rt=Z[_t];for(let ae=0,ue=Ot.length;ae<ue;ae++){let ye=z(Ot[ae],rt[ae],At);M?Ut(ye.x,ye.y+w[h-1].y,w[h-1].x+lt):Ut(ye.x,ye.y,u+lt)}}}et(),ft();function et(){let Q=n.length/3;if(d){let pt=0,lt=k*pt;for(let At=0;At<q;At++){let _t=Ft[At];Ae(_t[2]+lt,_t[1]+lt,_t[0]+lt)}pt=h+m*2,lt=k*pt;for(let At=0;At<q;At++){let _t=Ft[At];Ae(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let pt=0;pt<q;pt++){let lt=Ft[pt];Ae(lt[2],lt[1],lt[0])}for(let pt=0;pt<q;pt++){let lt=Ft[pt];Ae(lt[0]+k*h,lt[1]+k*h,lt[2]+k*h)}}i.addGroup(Q,n.length/3-Q,0)}function ft(){let Q=n.length/3,pt=0;ht(B,pt),pt+=B.length;for(let lt=0,At=I.length;lt<At;lt++){let _t=I[lt];ht(_t,pt),pt+=_t.length}i.addGroup(Q,n.length/3-Q,1)}function ht(Q,pt){let lt=Q.length;for(;--lt>=0;){let At=lt,_t=lt-1;_t<0&&(_t=Q.length-1);for(let Jt=0,Ot=h+m*2;Jt<Ot;Jt++){let ae=k*Jt,ue=k*(Jt+1),ye=pt+At+ae,U=pt+_t+ae,Ye=pt+_t+ue,le=pt+At+ue;zt(ye,U,Ye,le)}}}function Ut(Q,pt,lt){l.push(Q),l.push(pt),l.push(lt)}function Ae(Q,pt,lt){jt(Q),jt(pt),jt(lt);let At=n.length/3,_t=y.generateTopUV(i,n,At-3,At-2,At-1);he(_t[0]),he(_t[1]),he(_t[2])}function zt(Q,pt,lt,At){jt(Q),jt(pt),jt(At),jt(pt),jt(lt),jt(At);let _t=n.length/3,Jt=y.generateSideWallUV(i,n,_t-6,_t-3,_t-2,_t-1);he(Jt[0]),he(Jt[1]),he(Jt[3]),he(Jt[1]),he(Jt[2]),he(Jt[3])}function jt(Q){n.push(l[Q*3+0]),n.push(l[Q*3+1]),n.push(l[Q*3+2])}function he(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ex(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ml[n.type]().fromJSON(n)),new s(i,t.options)}},tx={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new tt(r,o),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],v=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new tt(o,1-l),new tt(c,1-u),new tt(d,1-p),new tt(v,1-x)]:[new tt(a,1-l),new tt(h,1-u),new tt(f,1-p),new tt(m,1-x)]}};function ex(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var As=class s extends bo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Sr=class s extends me{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ie(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,d=new tt,f=new C,p=new C,v=new C,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,f.x=x*1,f.y=-m,f.z=x*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=e;y++){let w=i+y*h*n,M=Math.sin(w),R=Math.cos(w);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*M,u.y=t[_].y,u.z=t[_].x*R,o.push(u.x,u.y,u.z),d.x=y/e,d.y=_/(t.length-1),a.push(d.x,d.y);let g=l[3*_+0]*M,S=l[3*_+1],T=l[3*_+0]*R;c.push(g,S,T)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let M=w+y*t.length,R=M,_=M+t.length,g=M+t.length+1,S=M+1;r.push(R,_,S),r.push(g,S,_)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Lo=class s extends bo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},mn=class s extends me{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],v=[],m=[];for(let x=0;x<h;x++){let y=x*d-o;for(let w=0;w<c;w++){let M=w*u-r;p.push(M,-y,0),v.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let w=y+c*x,M=y+c*(x+1),R=y+1+c*(x+1),_=y+1+c*x;f.push(w,M,_),f.push(M,R,_)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ji=class s extends me{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],v=[],m=[];for(let x=0;x<=i;x++){let y=[],w=x/i,M=o+w*a,R=t*Math.cos(M),_=Math.sqrt(t*t-R*R),g=0;x===0&&o===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let T=S/e,E=n+T*r;u.x=-_*Math.cos(E),u.y=R,u.z=_*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+g,1-w),y.push(c++)}h.push(y)}for(let x=0;x<i;x++)for(let y=0;y<e;y++){let w=h[x][y+1],M=h[x][y],R=h[x+1][y],_=h[x+1][y+1];(x!==0||o>0)&&f.push(w,M,_),(x!==i-1||l<Math.PI)&&f.push(M,R,_)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rs=class s extends me{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let x=0;x<=n;x++){let y=x/n*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let x=(n+1)*v+m-1,y=(n+1)*(v-1)+m-1,w=(n+1)*(v-1)+m,M=(n+1)*v+m;l.push(x,y,M),l.push(y,w,M)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var In=class s extends me{constructor(t=new Ts(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new tt,h=new C,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function v(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),y(),x()}function m(w){h=t.getPointAt(w/e,h);let M=o.normals[w],R=o.binormals[w];for(let _=0;_<=n;_++){let g=_/n*Math.PI*2,S=Math.sin(g),T=-Math.cos(g);l.x=T*M.x+S*R.x,l.y=T*M.y+S*R.y,l.z=T*M.z+S*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let w=1;w<=e;w++)for(let M=1;M<=n;M++){let R=(n+1)*(w-1)+(M-1),_=(n+1)*w+(M-1),g=(n+1)*w+M,S=(n+1)*(w-1)+M;p.push(R,_,S),p.push(_,g,S)}}function y(){for(let w=0;w<=e;w++)for(let M=0;M<=n;M++)c.x=w/e,c.y=M/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ns(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Lf(n))n.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Lf(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function fi(s){let t={};for(let e=0;e<s.length;e++){let i=Ns(s[e]);for(let n in i)t[n]=i[n]}return t}function Lf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ix(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Fs={clone:Ns,merge:fi},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=ix(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Tt().setHex(n.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xl=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ii=class extends Ee{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var vl=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function qa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Kn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends Kn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case jh:r=t,a=2*e-i;break;case Qh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jh:o=t,l=2*i-e;break;case Qh:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,m=v*p,x=-d*m+2*d*v-d*p,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*v+.5*p,M=f*m-f*v;for(let R=0;R!==a;++R)r[R]=x*o[h+R]+y*o[c+R]+w*o[l+R]+M*o[u+R];return r}},Ml=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Sl=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},bl=class extends Kn{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],x=f*d+p*2,y=u[x],w=u[x+1],M=t*d+p*2,R=h[M],_=h[M+1],g=ox(i,e,y,R,n);r[p]=Ap(g,v,w,_,m)}return r}};function Ap(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function rx(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function ox(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=Ap(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=rx(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),qa(t.settings)&&(i.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break;case Kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;qa(this.settings)&&(Df(this.settings.inTangents,t),Df(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;qa(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&rg(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,qa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Df(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Nf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=ol;var Jn=class extends Li{constructor(t,e,i){super(t,e,i)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=oo;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};wl.prototype.ValueTypeName="color";var Tl=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};Tl.prototype.ValueTypeName="number";var El=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Do=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Li{constructor(t,e,i){super(t,e,i)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=oo;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};Al.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rp=new Rl,Cl=class{constructor(t){this.manager=t!==void 0?t:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var $h=new Yt,Ff=new C,Uf=new C,Pl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pn,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ff),Uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ya=new C,$a=new Oe,cn=new C,Fo=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ya,$a,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,$a,cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ya,$a,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,$a,cn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Yn=new C,Of=new tt,Bf=new tt,si=class extends Fo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_h*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(_h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Of,Bf),e.subVectors(Bf,Of)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_h*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cs=class extends Fo{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends Pl{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends No{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Oo=class extends No{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bo=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ar=-90,lr=1,Qn=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new si(ar,lr,t,e);n.layers=this.layers,this.add(n);let r=new si(ar,lr,t,e);r.layers=this.layers,this.add(r);let o=new si(ar,lr,t,e);o.layers=this.layers,this.add(o);let a=new si(ar,lr,t,e);a.layers=this.layers,this.add(a);let l=new si(ar,lr,t,e);l.layers=this.layers,this.add(l);let c=new si(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Il=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ko=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ax.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ax(){this._document.hidden===!1&&this.reset()}var Uu="\\[\\]\\.:\\/",lx=new RegExp("["+Uu+"]","g"),Ou="[^"+Uu+"]",cx="[^"+Uu.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",Ou),ux=/(WCOD+)?/.source.replace("WCOD",cx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),px=new RegExp("^"+hx+ux+dx+fx+"$"),mx=["material","materials","bones","map"],Za=["__proto__","constructor","prototype"],su=class{constructor(t,e,i){let n=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(t){let e=px.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);mx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Za.includes(i)||Za.includes(e.objectIndex)||Za.includes(n)||Za.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=su;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ob=new Float32Array(1);var ru=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};var Rn=gx();function gx(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function xx(s){Math.abs(s)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),s=ie(s,-65504,65504),Rn.floatView[0]=s;let t=Rn.uint32View[0],e=t>>23&511;return Rn.baseTable[e]+((t&8388607)>>Rn.shiftTable[e])}function vx(s){let t=s>>10;return Rn.uint32View[0]=Rn.mantissaTable[Rn.offsetTable[t]+(s&1023)]+Rn.exponentTable[t],Rn.floatView[0]}var zo=class{static toHalfFloat(t){return xx(t)}static fromHalfFloat(t){return vx(t)}};function Bu(s,t,e,i){let n=yx(i);switch(e){case Tu:return s*t;case Er:return s*t/n.components*n.byteLength;case Ol:return s*t/n.components*n.byteLength;case is:return s*t*2/n.components*n.byteLength;case Bl:return s*t*2/n.components*n.byteLength;case Eu:return s*t*3/n.components*n.byteLength;case Mi:return s*t*4/n.components*n.byteLength;case kl:return s*t*4/n.components*n.byteLength;case Wo:case Xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hl:case Gl:return Math.max(s,16)*Math.max(t,8)/4;case zl:case Vl:return Math.max(s,8)*Math.max(t,8)/2;case Wl:case Xl:case Yl:case $l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ql:case $o:case Zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case dc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fc:case pc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Zo:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yx(s){switch(s){case ui:case Mu:return{byteLength:1,components:1};case Tr:case Su:case Ne:return{byteLength:2,components:1};case Fl:case Ul:return{byteLength:2,components:4};case tn:case Nl:case di:return{byteLength:4,components:1};case bu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kp(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ax(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cx=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nx=`#ifdef USE_AOMAP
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
#endif`,Fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ux=`#ifdef USE_BATCHING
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
#endif`,Ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jx=`#define PI 3.141592653589793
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
} // validated`,jx=`vec3 transformedNormal = objectNormal;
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
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",sv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pv=`#ifdef USE_GRADIENTMAP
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
}`,mv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yv=`#ifdef USE_ANISOTROPY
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
#endif`,_v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wv=`PhysicalMaterial material;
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
#endif`,Tv=`uniform sampler2D dfgLUT;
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
}`,Ev=`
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ov=`#if defined( USE_POINTS_UV )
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
#endif`,Bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`#ifdef USE_MORPHTARGETS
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
#endif`,Wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kv=`#ifdef USE_NORMALMAP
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
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ry=`uniform sampler2D t2D;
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform float backgroundBlurriness;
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`#include <common>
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
}`,Ny=`#if DEPTH_PACKING == 3200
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
}`,Fy=`#define DISTANCE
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
}`,Uy=`#define DISTANCE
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,By=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Gy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,$y=`#define NORMAL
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
}`,Zy=`#define PHONG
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
}`,Ky=`#define PHONG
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
}`,Jy=`#define STANDARD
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
}`,jy=`#define STANDARD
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
}`,Qy=`#define TOON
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
}`,t_=`#define TOON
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
}`,e_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,s_=`uniform vec3 color;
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
}`,r_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Rx,alphahash_pars_fragment:Cx,alphamap_fragment:Px,alphamap_pars_fragment:Ix,alphatest_fragment:Lx,alphatest_pars_fragment:Dx,aomap_fragment:Nx,aomap_pars_fragment:Fx,batching_pars_vertex:Ux,batching_vertex:Ox,begin_vertex:Bx,beginnormal_vertex:kx,bsdfs:zx,iridescence_fragment:Hx,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Wx,clipping_planes_pars_vertex:Xx,clipping_planes_vertex:qx,color_fragment:Yx,color_pars_fragment:$x,color_pars_vertex:Zx,color_vertex:Kx,common:Jx,defaultnormal_vertex:jx,displacementmap_pars_vertex:Qx,displacementmap_vertex:tv,emissivemap_fragment:ev,emissivemap_pars_fragment:iv,colorspace_fragment:nv,colorspace_pars_fragment:sv,envmap_fragment:rv,envmap_common_pars_fragment:ov,envmap_pars_fragment:av,envmap_pars_vertex:lv,envmap_physical_pars_fragment:yv,envmap_vertex:cv,fog_vertex:hv,fog_pars_vertex:uv,fog_fragment:dv,fog_pars_fragment:fv,gradientmap_pars_fragment:pv,lightmap_pars_fragment:mv,lights_lambert_fragment:gv,lights_lambert_pars_fragment:xv,lights_pars_begin:vv,lights_toon_fragment:_v,lights_toon_pars_fragment:Mv,lights_phong_fragment:Sv,lights_phong_pars_fragment:bv,lights_physical_fragment:wv,lights_physical_pars_fragment:Tv,lights_fragment_begin:Ev,lights_fragment_maps:Av,lights_fragment_end:Rv,lightprobes_pars_fragment:Cv,logdepthbuf_fragment:Pv,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Lv,logdepthbuf_vertex:Dv,map_fragment:Nv,map_pars_fragment:Fv,map_particle_fragment:Uv,map_particle_pars_fragment:Ov,metalnessmap_fragment:Bv,metalnessmap_pars_fragment:kv,morphinstance_vertex:zv,morphcolor_vertex:Hv,morphnormal_vertex:Vv,morphtarget_pars_vertex:Gv,morphtarget_vertex:Wv,normal_fragment_begin:Xv,normal_fragment_maps:qv,normal_pars_fragment:Yv,normal_pars_vertex:$v,normal_vertex:Zv,normalmap_pars_fragment:Kv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:jv,clearcoat_pars_fragment:Qv,iridescence_pars_fragment:ty,opaque_fragment:ey,packing:iy,premultiplied_alpha_fragment:ny,project_vertex:sy,dithering_fragment:ry,dithering_pars_fragment:oy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:ly,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:hy,shadowmap_vertex:uy,shadowmask_pars_fragment:dy,skinbase_vertex:fy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:xy,specularmap_pars_fragment:vy,tonemapping_fragment:yy,tonemapping_pars_fragment:_y,transmission_fragment:My,transmission_pars_fragment:Sy,uv_pars_fragment:by,uv_pars_vertex:wy,uv_vertex:Ty,worldpos_vertex:Ey,background_vert:Ay,background_frag:Ry,backgroundCube_vert:Cy,backgroundCube_frag:Py,cube_vert:Iy,cube_frag:Ly,depth_vert:Dy,depth_frag:Ny,distance_vert:Fy,distance_frag:Uy,equirect_vert:Oy,equirect_frag:By,linedashed_vert:ky,linedashed_frag:zy,meshbasic_vert:Hy,meshbasic_frag:Vy,meshlambert_vert:Gy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:qy,meshnormal_vert:Yy,meshnormal_frag:$y,meshphong_vert:Zy,meshphong_frag:Ky,meshphysical_vert:Jy,meshphysical_frag:jy,meshtoon_vert:Qy,meshtoon_frag:t_,points_vert:e_,points_frag:i_,shadow_vert:n_,shadow_frag:s_,sprite_vert:r_,sprite_frag:o_},Us=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new vo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new _i(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:ji});r.uniforms.tEquirect.value=e;let o=new te(n,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=je),new Qn(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},_c=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qn(1,10,null),this._boxMesh=new te(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ln||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mc(s,t,e){return new Us(s,{minFilter:Qi,generateMipmaps:t,type:Ne,colorSpace:ao,depthBuffer:e})}function Cr(s,t,e){return new Me({name:s,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:ri,blending:ji,depthTest:!1,depthWrite:!1})}function Cp(s){return Cr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pp(s){return Cr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a_=256,Ip=256,l_=512,Hu=class{constructor(t){this._cubeMapGenerator=new _c(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(xc(6/r),16),a_),a=Math.min(2*o,Ip),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Mc(o,!1,!1),i.texture.minFilter=je);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Ln||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xc(n),Ip),l_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function c_(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},vn={basic:{uniforms:fi([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:fi([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:fi([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:fi([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:fi([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:fi([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:fi([wt.points,wt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:fi([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:fi([wt.common,wt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:fi([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:fi([wt.sprite,wt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:fi([wt.common,wt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:fi([wt.lights,wt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};vn.physical={uniforms:fi([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var vc={r:0,b:0,g:0},h_=new Yt,Jp=new Kt;Jp.set(-1,0,0,0,1,0,0,0,1);function u_(s,t,e,i,n,r){let o=new Tt(0),a=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function v(R){let _=R.isScene===!0?R.background:null;if(_&&_.isTexture){let g=_.mapping;(g===Ln||g===es||g===Vo||g===Go)&&R.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(R):_=t.get(_)}return _}function m(R){let _=R.background,g=f.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(R,g));let S=R.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==S){let T=_.image;if(!(T&&(_.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new Hu(s)),g.renderTarget=p.fromTexture(_,S,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(R){let _=!1,g=v(R);g===null?w(o,a):g&&g.isColor&&(w(g,1),_=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(R,_){let g=v(_);g&&g.isCubeTexture?(c===void 0&&(c=new te(new _i(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Ns(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jp),c.material.toneMapped=fe.getTransfer(g.colorSpace)!==Te,(h!==g||u!==g.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new te(new mn(2,2),new Me({name:"BackgroundMaterial",uniforms:Ns(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=fe.getTransfer(g.colorSpace)!==Te,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,_){R.getRGB(vc,Fu(s)),e.buffers.color.setClear(vc.r,vc.g,vc.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(R,_=1){o.set(R),a=_,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,w(o,a)},render:x,addToRenderList:y,dispose:M}}function d_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(I,L,D,O,B){let z=!1,k=u(I,O,D,L);r!==k&&(r=k,c(r.object)),z=f(I,O,D,B),z&&p(I,O,D,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(I,L,D,O),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,L,D,O){let B=O.wireframe===!0,z=i[L.id];z===void 0&&(z={},i[L.id]=z);let k=I.isInstancedMesh===!0?I.id:0,Y=z[k];Y===void 0&&(Y={},z[k]=Y);let W=Y[D.id];W===void 0&&(W={},Y[D.id]=W);let Z=W[B];return Z===void 0&&(Z=d(l()),W[B]=Z),Z}function d(I){let L=[],D=[],O=[];for(let B=0;B<e;B++)L[B]=0,D[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:O,object:I,attributes:{},index:null}}function f(I,L,D,O){let B=r.attributes,z=L.attributes,k=0,Y=D.getAttributes();for(let W in Y)if(Y[W].location>=0){let rt=B[W],at=z[W];if(at===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(at=I.instanceColor)),rt===void 0||rt.attribute!==at||at&&rt.data!==at.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function p(I,L,D,O){let B={},z=L.attributes,k=0,Y=D.getAttributes();for(let W in Y)if(Y[W].location>=0){let rt=z[W];rt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(rt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(rt=I.instanceColor));let at={};at.attribute=rt,rt&&rt.data&&(at.data=rt.data),B[W]=at,k++}r.attributes=B,r.attributesNum=k,r.index=O}function v(){let I=r.newAttributes;for(let L=0,D=I.length;L<D;L++)I[L]=0}function m(I){x(I,0)}function x(I,L){let D=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;D[I]=1,O[I]===0&&(s.enableVertexAttribArray(I),O[I]=1),B[I]!==L&&(s.vertexAttribDivisor(I,L),B[I]=L)}function y(){let I=r.newAttributes,L=r.enabledAttributes;for(let D=0,O=L.length;D<O;D++)L[D]!==I[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function w(I,L,D,O,B,z,k){k===!0?s.vertexAttribIPointer(I,L,D,B,z):s.vertexAttribPointer(I,L,D,O,B,z)}function M(I,L,D,O){v();let B=O.attributes,z=D.getAttributes(),k=L.defaultAttributeValues;for(let Y in z){let W=z[Y];if(W.location>=0){let Z=B[Y];if(Z===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let rt=Z.normalized,at=Z.itemSize,Ft=t.get(Z);if(Ft===void 0)continue;let q=Ft.buffer,gt=Ft.type,et=Ft.bytesPerElement,ft=gt===s.INT||gt===s.UNSIGNED_INT||Z.gpuType===Nl;if(Z.isInterleavedBufferAttribute){let ht=Z.data,Ut=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Ae=Z.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let zt=0;zt<W.locationSize;zt++)x(W.location+zt,ht.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let zt=0;zt<W.locationSize;zt++)m(W.location+zt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let zt=0;zt<W.locationSize;zt++)w(W.location+zt,at/W.locationSize,gt,rt,Ut*et,(Ae+at/W.locationSize*zt)*et,ft)}else{if(Z.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)x(W.location+ht,Z.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ht=0;ht<W.locationSize;ht++)m(W.location+ht);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ht=0;ht<W.locationSize;ht++)w(W.location+ht,at/W.locationSize,gt,rt,at*et,at/W.locationSize*ht*et,ft)}}else if(k!==void 0){let rt=k[Y];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(W.location,rt);break;case 3:s.vertexAttrib3fv(W.location,rt);break;case 4:s.vertexAttrib4fv(W.location,rt);break;default:s.vertexAttrib1fv(W.location,rt)}}}}y()}function R(){T();for(let I in i){let L=i[I];for(let D in L){let O=L[D];for(let B in O){let z=O[B];for(let k in z)h(z[k].object),delete z[k];delete O[B]}}delete i[I]}}function _(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let D in L){let O=L[D];for(let B in O){let z=O[B];for(let k in z)h(z[k].object),delete z[k];delete O[B]}}delete i[I.id]}function g(I){for(let L in i){let D=i[L];for(let O in D){let B=D[O];if(B[I.id]===void 0)continue;let z=B[I.id];for(let k in z)h(z[k].object),delete z[k];delete B[I.id]}}}function S(I){for(let L in i){let D=i[L],O=I.isInstancedMesh===!0?I.id:0,B=D[O];if(B!==void 0){for(let z in B){let k=B[z];for(let Y in k)h(k[Y].object),delete k[Y];delete B[z]}delete D[O],Object.keys(D).length===0&&delete i[L]}}}function T(){E(),o=!0,r!==n&&(r=n,c(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function f_(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function p_(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(g){return!(g!==Mi&&i.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===Ne&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ui&&g!==di&&!S&&i.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),_=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:_}}function m_(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Ei,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,w=y*4,M=x.clippingState||null;l.value=M,M=h(p,d,w,f);for(let R=0;R!==w;++R)M[R]=e[R];x.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let x=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,M=f;w!==v;++w,M+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Lp=256,g_=3,x_=20,jp=256,Qp=16,v_=3,y_=new C,__=new Tt,Rr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _c(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=y_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(__));let m=new Qn(i,n,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lp,xc(t))}_fromTexture(t,e){t.mapping===Ln||t.mapping===es?this._setSize(t.image.length===0?Lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Mc(t,!1,!1),i=Math.log2(t)-g_;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M_(),this._integrationMaterial=S_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qp);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-v_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(jp*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b_());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function M_(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jp}u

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
	`)}function S_(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qp}},`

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
	`)}function b_(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x_}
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
	`)}function w_(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vo||f===Go)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Us(p.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Vo||f===Go,v=f===Ln||f===es;if(p||v){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Rr(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Rr(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Vo?d.mapping=Ln:f===Go&&(d.mapping=es),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function T_(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Bi("WebGLRenderer: "+i+" extension not supported."),n}}}function E_(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,w=m.count>=65535?ws:bs,M=new w(Math.ceil(y/3)*6,1),R=M.array;if(v!==null){let g=v.array;x=v.version;for(let S=0,T=0;S<y;S+=3){let E=g[S+0],I=g[S+1],L=g[S+2];R[T++]=E,R[T++]=I,R[T++]=I,R[T++]=L,R[T++]=L,R[T++]=E}}else{x=m.version;for(let g=0,S=0;g<y;g+=3){let T=g+0,E=g+1,I=g+2;R[S++]=T,R[S++]=E,R[S++]=E,R[S++]=I,R[S++]=I,R[S++]=T}}M.version=x;let _=r.get(p);_&&t.remove(_),r.set(p,M)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function A_(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function C_(s,t,e){let i=new WeakMap,n=new Qt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let T=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*R*4*u),g=new ho(_,M,R,u);g.type=di,g.needsUpdate=!0;let S=w*4;for(let E=0;E<u;E++){let I=m[E],L=x[E],D=y[E],O=M*R*4*E;for(let B=0;B<I.count;B++){let z=B*S;f===!0&&(n.fromBufferAttribute(I,B),_[O+z+0]=n.x,_[O+z+1]=n.y,_[O+z+2]=n.z,_[O+z+3]=0),p===!0&&(n.fromBufferAttribute(L,B),_[O+z+4]=n.x,_[O+z+5]=n.y,_[O+z+6]=n.z,_[O+z+7]=0),v===!0&&(n.fromBufferAttribute(D,B),_[O+z+8]=n.x,_[O+z+9]=n.y,_[O+z+10]=n.z,_[O+z+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:g,size:new tt(M,R)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function P_(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var I_={[du]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function L_(s,t,e,i,n,r){let o=new Be(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new me;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new te(h,u),f=new Cs(-1,1,1,-1,0,1),p=null,v=null,m=!1,x,y=null,w=[],M=!1,R=performance.now();this.setSize=function(_,g){o.setSize(_,g),a!==null&&a.setSize(_,g),l!==null&&l.setSize(_,g);for(let S=0;S<w.length;S++){let T=w[S];T.setSize&&T.setSize(_,g)}},this.setEffects=function(_){w=_,M=w.length>0&&w[0].isRenderPass===!0;let g=o.width,S=o.height;w.length>0&&a===null&&(a=new Be(g,S,{type:Ne,depthBuffer:!1,stencilBuffer:!1}),l=new Be(g,S,{type:Ne,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&w.some(E=>E.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Pn(g,S),r===!0&&(c.format=gn,c.type=Ls)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let E=0;E<w.length;E++){let I=w[E];I.setSize&&I.setSize(g,S),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(_,g){if(m||_.toneMapping===zi&&w.length===0)return!1;if(y=g,g!==null){let S=g.width,T=g.height;(o.width!==S||o.height!==T)&&this.setSize(S,T)}return M===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=zi,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=x,m=!0;let g=performance.now(),S=(g-R)/1e3;R=g;let T=o,E=a;for(let I=0;I<w.length;I++){let L=w[I];L.enabled!==!1&&(L.render(_,E,T,S),L.needsSwap!==!1&&(T=E,E=E===a?l:a))}if(p!==_.outputColorSpace||v!==_.toneMapping){p=_.outputColorSpace,v=_.toneMapping,u.defines={},fe.getTransfer(p)===Te&&(u.defines.SRGB_TRANSFER="");let I=I_[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(y),_.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var tm=new vi,em=new Pn(1,1),im=new yo(1),nm=new ho,sm=new hl,rm=new vo,Dp=[],Np=[],Fp=new Float32Array(16),Up=new Float32Array(9),Op=new Float32Array(4);function Pr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Dp[n];if(r===void 0&&(r=new Float32Array(n),Dp[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ti(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function bc(s,t){let e=Np[t];e===void 0&&(e=new Int32Array(t),Np[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function D_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function N_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),ti(e,t)}}function F_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),ti(e,t)}}function U_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),ti(e,t)}}function O_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Op.set(i),s.uniformMatrix2fv(this.addr,!1,Op),ti(e,i)}}function B_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Up.set(i),s.uniformMatrix3fv(this.addr,!1,Up),ti(e,i)}}function k_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Fp.set(i),s.uniformMatrix4fv(this.addr,!1,Fp),ti(e,i)}}function z_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function H_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),ti(e,t)}}function V_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),ti(e,t)}}function G_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),ti(e,t)}}function W_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function X_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),ti(e,t)}}function q_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),ti(e,t)}}function Y_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),ti(e,t)}}function wc(s){return s.version===0&&(s.compareFunction=Cu,s.needsUpdate=!0),s}function $_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=wc(em):r=tm,e.setTexture2D(t||r,n)}function Z_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||sm,n)}function K_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=wc(im):r=rm,e.setTextureCube(t||r,n)}function J_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||nm,n)}function j_(s){switch(s){case 5126:return D_;case 35664:return N_;case 35665:return F_;case 35666:return U_;case 35674:return O_;case 35675:return B_;case 35676:return k_;case 5124:case 35670:return z_;case 35667:case 35671:return H_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return J_}}function Q_(s,t){s.uniform1fv(this.addr,t)}function t1(s,t){let e=Pr(t,this.size,2);s.uniform2fv(this.addr,e)}function e1(s,t){let e=Pr(t,this.size,3);s.uniform3fv(this.addr,e)}function i1(s,t){let e=Pr(t,this.size,4);s.uniform4fv(this.addr,e)}function n1(s,t){let e=Pr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function s1(s,t){let e=Pr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function r1(s,t){let e=Pr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function o1(s,t){s.uniform1iv(this.addr,t)}function a1(s,t){s.uniform2iv(this.addr,t)}function l1(s,t){s.uniform3iv(this.addr,t)}function c1(s,t){s.uniform4iv(this.addr,t)}function h1(s,t){s.uniform1uiv(this.addr,t)}function u1(s,t){s.uniform2uiv(this.addr,t)}function d1(s,t){s.uniform3uiv(this.addr,t)}function f1(s,t){s.uniform4uiv(this.addr,t)}function p1(s,t,e){let i=this.cache,n=t.length,r=bc(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),ti(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=wc(em):o=tm;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function m1(s,t,e){let i=this.cache,n=t.length,r=bc(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),ti(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||sm,r[o])}function g1(s,t,e){let i=this.cache,n=t.length,r=bc(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),ti(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=wc(im):o=rm;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function x1(s,t,e){let i=this.cache,n=t.length,r=bc(e,n);Qe(i,r)||(s.uniform1iv(this.addr,r),ti(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||nm,r[o])}function v1(s){switch(s){case 5126:return Q_;case 35664:return t1;case 35665:return e1;case 35666:return i1;case 35674:return n1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return l1;case 35669:case 35673:return c1;case 5125:return h1;case 36294:return u1;case 36295:return d1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return x1}}var Vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=j_(e.type)}},Gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v1(e.type)}},Wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},ku=/(\w+)(\])?(\[|\.)?/g;function Bp(s,t){s.seq.push(t),s.map[t.id]=t}function y1(s,t,e){let i=s.name,n=i.length;for(ku.lastIndex=0;;){let r=ku.exec(i),o=ku.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Bp(e,c===void 0?new Vu(a,s,t):new Gu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Wu(a),Bp(e,u)),e=u}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);y1(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function kp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var _1=37297,M1=0;function S1(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var zp=new Kt;function b1(s){fe._getMatrix(zp,fe.workingColorSpace,s);let t=`mat3( ${zp.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case lo:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+S1(s.getShaderSource(t),a)}else return r}function w1(s,t){let e=b1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var T1={[du]:"Linear",[fu]:"Reinhard",[pu]:"Cineon",[mu]:"ACESFilmic",[xu]:"AgX",[vu]:"Neutral",[gu]:"Custom"};function E1(s,t){let e=T1[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yc=new C;function A1(){fe.getLuminanceCoefficients(yc);let s=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function C1(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function P1(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Jo(s){return s!==""}function Vp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(s){return s.replace(I1,L1)}function L1(s,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xu(e)}var D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(s){return s.replace(D1,N1)}function N1(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Xp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var F1={[Ps]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function U1(s){return F1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var O1={[es]:"ENVMAP_MODE_REFRACTION"};function B1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":O1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k1={[uu]:"ENVMAP_BLENDING_MULTIPLY",[op]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function z1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":k1[s.combine]||"ENVMAP_BLENDING_NONE"}function H1(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=U1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=B1(e),u=z1(e),d=R1(e),f=C1(r),p=n.createProgram(),v,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Jo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Jo).join(`
`),m.length>0&&(m+=`
`)):(v=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),m=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?se.tonemapping_pars_fragment:"",e.toneMapping!==zi?E1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,w1("linearToOutputTexel",e.outputColorSpace),A1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jo).join(`
`)),o=Xu(o),o=Vp(o,e),o=Gp(o,e),a=Xu(a),a=Vp(a,e),a=Gp(a,e),o=Wp(o),a=Wp(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+v+o,w=x+m+a,M=kp(n,n.VERTEX_SHADER,y),R=kp(n,n.FRAGMENT_SHADER,w);n.attachShader(p,M),n.attachShader(p,R),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function _(E){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",L=n.getShaderInfoLog(M)||"",D=n.getShaderInfoLog(R)||"",O=I.trim(),B=L.trim(),z=D.trim(),k=!0,Y=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,R);else{let W=Hp(n,M,"vertex"),Z=Hp(n,R,"fragment");Wt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+W+`
`+Z)}else O!==""?Vt("WebGLProgram: Program Info Log:",O):(B===""||z==="")&&(Y=!1);Y&&(E.diagnostics={runnable:k,programLog:O,vertexShader:{log:B,prefix:v},fragmentShader:{log:z,prefix:m}})}n.deleteShader(M),n.deleteShader(R),g=new Ar(n,p),S=P1(n,p)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(p,_1)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var V1=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yu(t),e.set(t,i)),i}},Yu=class{constructor(t){this.id=V1++,this.code=t,this.usedTimes=0}};function G1(s){return s===is||s===$o||s===Zo}function W1(s,t,e,i,n,r){let o=new uo,a=new qu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,S,T,E,I,L){let D=E.fog,O=I.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||B,z),Y=d[g.type],W=i.precision;g.precision!==null&&(W=i.getMaxPrecision(g.precision),W!==g.precision&&Vt("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,rt=Z!==void 0?Z.length:0,at=0;O.morphAttributes.position!==void 0&&(at=1),O.morphAttributes.normal!==void 0&&(at=2),O.morphAttributes.color!==void 0&&(at=3);let Ft,q,gt,et;if(Y){let bt=vn[Y];Ft=bt.vertexShader,q=bt.fragmentShader}else{Ft=g.vertexShader,q=g.fragmentShader;let bt=a.getVertexShaderStage(g),ne=a.getFragmentShaderStage(g);a.update(g,bt,ne),gt=bt.id,et=ne.id}let ft=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,zt=!!g.map,jt=!!g.matcap,he=!!k,Q=he&&k.isPMREMTexture===!0,pt=!!g.aoMap,lt=!!g.lightMap,At=!!g.bumpMap&&g.wireframe===!1,_t=!!g.normalMap,Jt=!!g.displacementMap,Ot=!!g.emissiveMap,ae=!!g.metalnessMap,ue=!!g.roughnessMap,ye=g.anisotropy>0,U=g.clearcoat>0,Ye=g.diffuseRoughness>0,le=g.dispersion>0,Ie=g.retroreflectivity>0,ut=g.iridescence>0,He=g.sheen>0,Gt=g.transmission>0,Zt=ye&&!!g.anisotropyMap,P=U&&!!g.clearcoatMap,b=U&&!!g.clearcoatNormalMap,H=U&&!!g.clearcoatRoughnessMap,it=Ye&&!!g.diffuseRoughnessMap,j=ut&&!!g.iridescenceMap,dt=ut&&!!g.iridescenceThicknessMap,xt=He&&!!g.sheenColorMap,K=He&&!!g.sheenRoughnessMap,J=!!g.specularMap,mt=!!g.specularColorMap,Ct=!!g.specularIntensityMap,N=Gt&&!!g.transmissionMap,$=Gt&&!!g.thicknessMap,nt=!!g.gradientMap,ot=!!g.alphaMap,Mt=g.alphaTest>0,St=!!g.alphaHash,qt=!!g.extensions,st=zi;g.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(st=s.toneMapping);let ee=Q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Nt={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Ft,fragmentShader:q,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:et,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,outputColorSpace:ft===null?s.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:zt,matcap:jt,envMap:he,envMapMode:he&&k.mapping,envMapPMREM:Q,envMapMaxLod:Q?ee.length-1:null,envMapSize:Q?ee[0].width:null,aoMap:pt,lightMap:lt,bumpMap:At,normalMap:_t,displacementMap:Jt,emissiveMap:Ot,normalMapObjectSpace:_t&&g.normalMapType===hp,normalMapTangentSpace:_t&&g.normalMapType===gc,packedNormalMap:_t&&g.normalMapType===gc&&G1(g.normalMap.format),metalnessMap:ae,roughnessMap:ue,anisotropy:ye,anisotropyMap:Zt,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:Ye,diffuseRoughnessMap:it,dispersion:le,retroreflection:Ie,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:dt,sheen:He,sheenColorMap:xt,sheenRoughnessMap:K,specularMap:J,specularColorMap:mt,specularIntensityMap:Ct,transmission:Gt,transmissionMap:N,thicknessMap:$,gradientMap:nt,opaque:g.transparent===!1&&g.blending===wr&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:Mt,alphaHash:St,combine:g.combine,mapUv:zt&&f(g.map.channel),aoMapUv:pt&&f(g.aoMap.channel),lightMapUv:lt&&f(g.lightMap.channel),bumpMapUv:At&&f(g.bumpMap.channel),normalMapUv:_t&&f(g.normalMap.channel),displacementMapUv:Jt&&f(g.displacementMap.channel),emissiveMapUv:Ot&&f(g.emissiveMap.channel),metalnessMapUv:ae&&f(g.metalnessMap.channel),roughnessMapUv:ue&&f(g.roughnessMap.channel),anisotropyMapUv:Zt&&f(g.anisotropyMap.channel),clearcoatMapUv:P&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(g.sheenRoughnessMap.channel),specularMapUv:J&&f(g.specularMap.channel),specularColorMapUv:mt&&f(g.specularColorMap.channel),specularIntensityMapUv:Ct&&f(g.specularIntensityMap.channel),transmissionMapUv:N&&f(g.transmissionMap.channel),thicknessMapUv:$&&f(g.thicknessMap.channel),alphaMapUv:ot&&f(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||ye),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(zt||ot),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&_t===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:at,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:zt&&g.map.isVideoTexture===!0&&fe.getTransfer(g.map.colorSpace)===Te,decodeVideoTextureEmissive:Ot&&g.emissiveMap.isVideoTexture===!0&&fe.getTransfer(g.emissiveMap.colorSpace)===Te,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Se,flipSided:g.side===ri,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&g.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function v(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let T in g.defines)S.push(T),S.push(g.defines[T]);return g.isRawShaderMaterial===!1&&(m(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let S=d[g.type],T;if(S){let E=vn[S];T=Fs.clone(E.uniforms)}else T=g.uniforms;return T}function w(g,S){let T=h.get(S);return T!==void 0?++T.usedTimes:(T=new H1(s,S,g,n),c.push(T),h.set(S,T)),T}function M(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:_}}function X1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function q1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function qp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,m,x){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:x},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=x),t++,y}function l(d,f,p,v,m,x,y){y.reversedDepth===!0&&(m=-m);let w=a(d,f,p,v,m,x);p.transmission>0?i.push(w):p.transparent===!0?n.push(w):e.push(w)}function c(d,f,p,v,m,x){let y=a(d,f,p,v,m,x);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||q1),i.length>1&&i.sort(f||qp),n.length>1&&n.sort(f||qp)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Y1(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Yp,s.set(i,[o])):n>=r.length?(o=new Yp,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function $1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Tt};break;case"SpotLight":e={position:new C,direction:new C,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function Z1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var K1=0;function J1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function j1(s){let t=new $1,e=Z1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new C,r=new Yt,o=new Yt;function a(c){let h=0,u=0,d=0,f=0,p=0,v=0,m=0,x=0,y=0,w=0,M=0,R=0,_=0,g=0,S=0,T=0;c.sort(J1);for(let I=0,L=c.length;I<L;I++){let D=c[I],O=D.color,B=D.intensity,z=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===is?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*B,u+=O.g*B,d+=O.b*B;else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Z=e.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=k;let rt=W.getViewportCount();for(let at=0;at<rt;at++)i.sunShadowMatrix[v+at]=W.getMatrix(at),i.sunShadowCascade[v+at]=W._cascadeData[at];v+=rt,p++}i.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Z=e.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=D.shadow.matrix,R++}i.directional[m]=Y,m++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(O).multiplyScalar(B),Y.distance=z,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[y]=Y;let W=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,W.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[y]=W.matrix,D.castShadow){let Z=e.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=k,g++}y++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(O).multiplyScalar(B),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=Y,w++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let W=D.shadow,Z=e.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,i.pointShadow[x]=Z,i.pointShadowMap[x]=k,i.pointShadowMatrix[x]=D.shadow.matrix,_++}i.point[x]=Y,x++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(B),Y.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[M]=Y,M++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==w||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==R||E.numPointShadows!==_||E.numSpotShadows!==g||E.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=x,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,E.sunLength=f,E.directionalLength=m,E.pointLength=x,E.spotLength=y,E.rectAreaLength=w,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=R,E.numPointShadows=_,E.numSpotShadows=g,E.numSpotMaps=S,i.version=K1++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,m=0,x=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(x),d++}else if(M.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function $p(s){let t=new j1(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Q1(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new $p(s),t.set(n,[a])):r>=o.length?(a=new $p(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var tM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eM=`uniform sampler2D shadow_pass;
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
}`,iM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],nM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Zp=new Yt,Ko=new C,zu=new C;function sM(s,t,e){let i=new pn,n=new tt,r=new tt,o=new Qt,a=new vl,l=new yl,c={},h=e.maxTextureSize,u={[ts]:ri,[ri]:ts,[Se]:Se},d=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:tM,fragmentShader:eM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let x=this.type;this.render=function(_,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Hf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let T=s.getRenderTarget(),E=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(ji),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=x!==this.type;D&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=_.length;O<B;O++){let z=_[O],k=z.shadow;if(k===void 0){Vt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let Y=k.getFrameExtents();n.multiply(Y),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Y.x),n.x=r.x*Y.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Y.y),n.y=r.y*Y.y,k.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===br){if(z.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Be(n.x,n.y,{format:is,type:Ne,minFilter:je,magFilter:je,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Pn(n.x,n.y,di),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=hn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ze,k.map.depthTexture.magFilter=ze}else z.isPointLight?(k.map=new Us(n.x),k.map.depthTexture=new yo(n.x,tn)):(k.map=new Be(n.x,n.y),k.map.depthTexture=new Pn(n.x,n.y,tn)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=hn,this.type===Ps?(k.map.depthTexture.compareFunction=W?Ru:Au,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ze,k.map.depthTexture.magFilter=ze);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let Z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,S);let rt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let at=0;at<Z;at++){let Ft=k.getCamera(at);if(z.isPointLight){let q=k.camera,gt=k.matrix,et=z.distance||q.far;et!==q.far&&(q.far=et,q.updateProjectionMatrix()),Ko.setFromMatrixPosition(z.matrixWorld),q.position.copy(Ko),zu.copy(q.position),zu.add(iM[at]),q.up.copy(nM[at]),q.lookAt(zu),q.updateMatrixWorld(),gt.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Zp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Zp,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,at),s.clear();else{at===0&&(s.setRenderTarget(k.map),s.clear());let q=k.getViewport(at);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(o)}i=k.getFrustum(at),M(g,S,Ft,z,rt,this.type)}k.isPointLightShadow!==!0&&this.type===br&&y(k,S),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(T,E,I)};function y(_,g){let S=t.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new Be(n.x,n.y,{format:is,type:Ne}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(g,null,S,d,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(g,null,S,f,v,null)}function w(_,g,S,T){let E=null,I=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)E=I;else if(E=S.isPointLight===!0?l:a,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=E.uuid,D=g.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let B=O[D];B===void 0&&(B=E.clone(),O[D]=B,g.addEventListener("dispose",R)),E=B}if(E.visible=g.visible,E.wireframe=g.wireframe,T===br?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=s.properties.get(E);L.light=S}return E}function M(_,g,S,T,E,I){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===br)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let O=t.update(_),B=_.material;if(Array.isArray(B)){let z=O.groups;for(let k=0,Y=z.length;k<Y;k++){let W=z[k],Z=B[W.materialIndex];if(Z&&Z.visible){let rt=w(_,Z,T,I);_.onBeforeShadow(s,_,g,S,O,rt,W),s.renderBufferDirect(S,null,O,rt,_,W),_.onAfterShadow(s,_,g,S,O,rt,W)}}}else if(B.visible){let z=w(_,B,T,I);_.onBeforeShadow(s,_,g,S,O,z,null),s.renderBufferDirect(S,null,O,z,_,null),_.onAfterShadow(s,_,g,S,O,z,null)}}let D=_.children;for(let O=0,B=D.length;O<B;O++)M(D[O],g,S,T,E,I)}function R(_){_.target.removeEventListener("dispose",R);for(let S in c){let T=c[S],E=_.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function rM(s,t){function e(){let N=!1,$=new Qt,nt=null,ot=new Qt(0,0,0,0);return{setMask:function(Mt){nt!==Mt&&!N&&(s.colorMask(Mt,Mt,Mt,Mt),nt=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,St,qt,st,ee){ee===!0&&(Mt*=st,St*=st,qt*=st),$.set(Mt,St,qt,st),ot.equals($)===!1&&(s.clearColor(Mt,St,qt,st),ot.copy($))},reset:function(){N=!1,nt=null,ot.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,nt=null,ot=null,Mt=null;return{setReversed:function(St){if($!==St){let qt=t.get("EXT_clip_control");St?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),$=St;let st=Mt;Mt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(St){St?ht(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(St){nt!==St&&!N&&(s.depthMask(St),nt=St)},setFunc:function(St){if($&&(St=Mp[St]),ot!==St){switch(St){case ja:s.depthFunc(s.NEVER);break;case Qa:s.depthFunc(s.ALWAYS);break;case tl:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case el:s.depthFunc(s.EQUAL);break;case il:s.depthFunc(s.GEQUAL);break;case nl:s.depthFunc(s.GREATER);break;case sl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=St}},setLocked:function(St){N=St},setClear:function(St){Mt!==St&&(Mt=St,$&&(St=1-St),s.clearDepth(St))},reset:function(){N=!1,nt=null,ot=null,Mt=null,$=!1}}}function n(){let N=!1,$=null,nt=null,ot=null,Mt=null,St=null,qt=null,st=null,ee=null;return{setTest:function(Nt){N||(Nt?ht(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Nt){$!==Nt&&!N&&(s.stencilMask(Nt),$=Nt)},setFunc:function(Nt,bt,ne){(nt!==Nt||ot!==bt||Mt!==ne)&&(s.stencilFunc(Nt,bt,ne),nt=Nt,ot=bt,Mt=ne)},setOp:function(Nt,bt,ne){(St!==Nt||qt!==bt||st!==ne)&&(s.stencilOp(Nt,bt,ne),St=Nt,qt=bt,st=ne)},setLocked:function(Nt){N=Nt},setClear:function(Nt){ee!==Nt&&(s.clearStencil(Nt),ee=Nt)},reset:function(){N=!1,$=null,nt=null,ot=null,Mt=null,St=null,qt=null,st=null,ee=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,x=null,y=null,w=null,M=null,R=null,_=null,g=null,S=new Tt(0,0,0),T=0,E=!1,I=null,L=null,D=null,O=null,B=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=Y>=2);let Z=null,rt={},at=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),q=new Qt().fromArray(at),gt=new Qt().fromArray(Ft);function et(N,$,nt,ot){let Mt=new Uint8Array(4),St=s.createTexture();s.bindTexture(N,St),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<nt;qt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D($+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return St}let ft={};ft[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(hr),_t(!1),Jt(ou),ht(s.CULL_FACE),lt(ji);function ht(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Ut(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ae(N,$){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===$&&d[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),d[s.DRAW_FRAMEBUFFER]=$,d[s.READ_FRAMEBUFFER]=$,!0):d[N]===$?!1:(s.bindFramebuffer(N,$),d[N]=$,!0)}function zt(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function jt(N,$){let nt=p,ot=!1;if(N){nt=f.get($),nt===void 0&&(nt=[],f.set($,nt));let Mt=N.textures;if(nt.length!==Mt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let St=0,qt=Mt.length;St<qt;St++)nt[St]=s.COLOR_ATTACHMENT0+St;nt.length=Mt.length,ot=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,ot=!0);ot&&s.drawBuffers(nt)}function he(N){return v!==N?(s.useProgram(N),v=N,!0):!1}let Q={[Is]:s.FUNC_ADD,[Gf]:s.FUNC_SUBTRACT,[Wf]:s.FUNC_REVERSE_SUBTRACT};Q[Xf]=s.MIN,Q[qf]=s.MAX;let pt={[Yf]:s.ZERO,[$f]:s.ONE,[Zf]:s.SRC_COLOR,[cu]:s.SRC_ALPHA,[ep]:s.SRC_ALPHA_SATURATE,[Qf]:s.DST_COLOR,[Jf]:s.DST_ALPHA,[Kf]:s.ONE_MINUS_SRC_COLOR,[hu]:s.ONE_MINUS_SRC_ALPHA,[tp]:s.ONE_MINUS_DST_COLOR,[jf]:s.ONE_MINUS_DST_ALPHA,[ip]:s.CONSTANT_COLOR,[np]:s.ONE_MINUS_CONSTANT_COLOR,[sp]:s.CONSTANT_ALPHA,[rp]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(N,$,nt,ot,Mt,St,qt,st,ee,Nt){if(N===ji){m===!0&&(Ut(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),N!==Vf){if(N!==x||Nt!==E){if((y!==Is||R!==Is)&&(s.blendEquation(s.FUNC_ADD),y=Is,R=Is),Nt)switch(N){case wr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ho:s.blendFunc(s.ONE,s.ONE);break;case au:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Wt("WebGLState: Invalid blending: ",N);break}else switch(N){case wr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ho:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case au:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",N);break}w=null,M=null,_=null,g=null,S.set(0,0,0),T=0,x=N,E=Nt}return}Mt=Mt||$,St=St||nt,qt=qt||ot,($!==y||Mt!==R)&&(s.blendEquationSeparate(Q[$],Q[Mt]),y=$,R=Mt),(nt!==w||ot!==M||St!==_||qt!==g)&&(s.blendFuncSeparate(pt[nt],pt[ot],pt[St],pt[qt]),w=nt,M=ot,_=St,g=qt),(st.equals(S)===!1||ee!==T)&&(s.blendColor(st.r,st.g,st.b,ee),S.copy(st),T=ee),x=N,E=!1}function At(N,$){N.side===Se?Ut(s.CULL_FACE):ht(s.CULL_FACE);let nt=N.side===ri;$&&(nt=!nt),_t(nt),N.blending===wr&&N.transparent===!1?lt(ji):lt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ot=N.stencilWrite;a.setTest(ot),ot&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function Jt(N){N!==kf?(ht(s.CULL_FACE),N!==L&&(N===ou?s.cullFace(s.BACK):N===zf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),L=N}function Ot(N){N!==D&&(k&&s.lineWidth(N),D=N)}function ae(N,$,nt){N?(ht(s.POLYGON_OFFSET_FILL),(O!==$||B!==nt)&&(O=$,B=nt,o.getReversed()&&($=-$,nt=-nt),s.polygonOffset($,nt))):Ut(s.POLYGON_OFFSET_FILL)}function ue(N){N?ht(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function ye(N){N===void 0&&(N=s.TEXTURE0+z-1),Z!==N&&(s.activeTexture(N),Z=N)}function U(N,$,nt){nt===void 0&&(Z===null?nt=s.TEXTURE0+z-1:nt=Z);let ot=rt[nt];ot===void 0&&(ot={type:void 0,texture:void 0},rt[nt]=ot),(ot.type!==N||ot.texture!==$)&&(Z!==nt&&(s.activeTexture(nt),Z=nt),s.bindTexture(N,$||ft[N]),ot.type=N,ot.texture=$)}function Ye(){let N=rt[Z];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Ie(){try{s.compressedTexImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function ut(){try{s.texSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function He(){try{s.texSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Gt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function Zt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function P(){try{s.texStorage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function b(){try{s.texStorage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function H(){try{s.texImage2D(...arguments)}catch(N){Wt("WebGLState:",N)}}function it(){try{s.texImage3D(...arguments)}catch(N){Wt("WebGLState:",N)}}function j(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function dt(N,$){u[N]!==$&&(s.pixelStorei(N,$),u[N]=$)}function xt(N){q.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function K(N){gt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),gt.copy(N))}function J(N,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let ot=nt.get(N);ot===void 0&&(ot=s.getUniformBlockIndex($,N.name),s.uniformBlockBinding($,ot,ot),nt.set(N,ot))}function mt(N,$,nt){let Mt=c.get($).get(N);l[Mt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Mt,nt),l[Mt]=nt)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,rt={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,x=null,y=null,w=null,M=null,R=null,_=null,g=null,S=new Tt(0,0,0),T=0,E=!1,I=null,L=null,D=null,O=null,B=null,q.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Ut,bindFramebuffer:Ae,getBoundFramebuffer:zt,drawBuffers:jt,useProgram:he,setBlending:lt,setMaterial:At,setFlipSided:_t,setCullFace:Jt,setLineWidth:Ot,setPolygonOffset:ae,setScissorTest:ue,activeTexture:ye,bindTexture:U,unbindTexture:Ye,compressedTexImage2D:le,compressedTexImage3D:Ie,texImage2D:H,texImage3D:it,pixelStorei:dt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:mt,texStorage2D:P,texStorage3D:b,texSubImage2D:ut,texSubImage3D:He,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Zt,scissor:xt,viewport:K,reset:Ct}}function oM(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,b){return m?new OffscreenCanvas(P,b):co("canvas")}function y(P,b,H){let it=1,j=Zt(P);if((j.width>H||j.height>H)&&(it=H/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let dt=Math.floor(it*j.width),xt=Math.floor(it*j.height);d===void 0&&(d=x(dt,xt));let K=b?x(dt,xt):d;return K.width=dt,K.height=xt,K.getContext("2d").drawImage(P,0,0,dt,xt),Vt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+xt+")."),K}else return"data"in P&&Vt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function w(P){return P.type===di&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(P,b,H,it,j,dt=!1){if(P!==null){if(s[P]!==void 0)return s[P];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;it&&(xt=t.get("EXT_texture_norm16"),xt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===s.RED&&(H===s.FLOAT&&(K=s.R32F),H===s.HALF_FLOAT&&(K=s.R16F),H===s.UNSIGNED_BYTE&&(K=s.R8),H===s.UNSIGNED_SHORT&&xt&&(K=xt.R16_EXT),H===s.SHORT&&xt&&(K=xt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.R8UI),H===s.UNSIGNED_SHORT&&(K=s.R16UI),H===s.UNSIGNED_INT&&(K=s.R32UI),H===s.BYTE&&(K=s.R8I),H===s.SHORT&&(K=s.R16I),H===s.INT&&(K=s.R32I)),b===s.RG&&(H===s.FLOAT&&(K=s.RG32F),H===s.HALF_FLOAT&&(K=s.RG16F),H===s.UNSIGNED_BYTE&&(K=s.RG8),H===s.UNSIGNED_SHORT&&xt&&(K=xt.RG16_EXT),H===s.SHORT&&xt&&(K=xt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RG8UI),H===s.UNSIGNED_SHORT&&(K=s.RG16UI),H===s.UNSIGNED_INT&&(K=s.RG32UI),H===s.BYTE&&(K=s.RG8I),H===s.SHORT&&(K=s.RG16I),H===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGB8UI),H===s.UNSIGNED_SHORT&&(K=s.RGB16UI),H===s.UNSIGNED_INT&&(K=s.RGB32UI),H===s.BYTE&&(K=s.RGB8I),H===s.SHORT&&(K=s.RGB16I),H===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),H===s.UNSIGNED_INT&&(K=s.RGBA32UI),H===s.BYTE&&(K=s.RGBA8I),H===s.SHORT&&(K=s.RGBA16I),H===s.INT&&(K=s.RGBA32I)),b===s.RGB&&(H===s.UNSIGNED_SHORT&&xt&&(K=xt.RGB16_EXT),H===s.SHORT&&xt&&(K=xt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),b===s.RGBA){let J=dt?lo:fe.getTransfer(j);H===s.FLOAT&&(K=s.RGBA32F),H===s.HALF_FLOAT&&(K=s.RGBA16F),H===s.UNSIGNED_BYTE&&(K=J===Te?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&xt&&(K=xt.RGBA16_EXT),H===s.SHORT&&xt&&(K=xt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(P,b){let H;return P?b===null||b===tn||b===Ls?H=s.DEPTH24_STENCIL8:b===di?H=s.DEPTH32F_STENCIL8:b===Tr&&(H=s.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===tn||b===Ls?H=s.DEPTH_COMPONENT24:b===di?H=s.DEPTH_COMPONENT32F:b===Tr&&(H=s.DEPTH_COMPONENT16),H}function S(P,b){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==ze&&P.minFilter!==je?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function T(P){let b=new WeakRef(P);i.get(P).__ref=b,p.add(b),v.register(P,b,b)}function E(P){let b=i.get(P).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function I(P){D(P.target)}function L(P){O(P.target)}function D(P){P.removeEventListener("dispose",I),E(P),z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function O(P){P.removeEventListener("dispose",L),E(P),Y(P)}function B(){for(let P of p){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):D(b))}p.clear(),u.clear()}function z(P){let b=i.get(P);if(b.__webglInit===void 0)return;let H=P.source,it=f.get(H);if(it){let j=it[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(P),Object.keys(it).length===0&&f.delete(H)}i.remove(P)}function k(P){let b=i.get(P);s.deleteTexture(b.__webglTexture);let H=P.source,it=f.get(H);delete it[b.__cacheKey],o.memory.textures--}function Y(P){let b=i.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&D(H),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let dt=0;dt<b.__webglFramebuffer[j].length;dt++)s.deleteFramebuffer(b.__webglFramebuffer[j][dt]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=P.textures;for(let j=0,dt=it.length;j<dt;j++){let xt=i.get(it[j]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),o.memory.textures--),i.remove(it[j])}i.remove(P)}let W=0;function Z(){W=0}function rt(){return W}function at(P){W=P}function Ft(){let P=W;return P>=n.maxTextures&&Vt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,P}function q(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function gt(P,b){let H=i.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let it=P.image;if(it===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(H,P,b);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+b)}function et(P,b){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){lt(H,P,b);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+b)}function ft(P,b){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){lt(H,P,b);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+b)}function ht(P,b){let H=i.get(P);if(P.version>0&&H.__version!==P.version){At(H,P,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+b)}let Ut={[ur]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[rl]:s.MIRRORED_REPEAT},Ae={[ze]:s.NEAREST,[Dl]:s.NEAREST_MIPMAP_NEAREST,[_u]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[lp]:s.LINEAR_MIPMAP_NEAREST,[Qi]:s.LINEAR_MIPMAP_LINEAR},zt={[dp]:s.NEVER,[Cu]:s.ALWAYS,[fp]:s.LESS,[Au]:s.LEQUAL,[pp]:s.EQUAL,[Ru]:s.GEQUAL,[mp]:s.GREATER,[gp]:s.NOTEQUAL};function jt(P,b){let H=b.magFilter,it=b.minFilter;if(b.type===di&&b.format!==hn&&b.format!==gn&&t.has("OES_texture_float_linear")===!1&&((H!==ze||it!==ze&&it!==Dl)&&Bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ze,it=it!==ze&&it!==je&&b.mipmaps.length>0?Dl:ze),s.texParameteri(P,s.TEXTURE_WRAP_S,Ut[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ut[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ut[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Ae[H]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Ae[it]),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,zt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ze||b.minFilter!==_u&&b.minFilter!==Qi||b.type===di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function he(P,b){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",I),T(b));let it=b.source,j=f.get(it);j===void 0&&(j={},f.set(it,j));let dt=q(b);if(dt!==P.__cacheKey){j[dt]===void 0&&(j[dt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[dt].usedTimes++;let xt=j[P.__cacheKey];xt!==void 0&&(j[P.__cacheKey].usedTimes--,xt.usedTimes===0&&k(b)),P.__cacheKey=dt,P.__webglTexture=j[dt].texture}return H}function Q(P,b,H){return Math.floor(Math.floor(P/H)/b)}function pt(P,b,H,it){let dt=P.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,H,it,b.data);else{dt.sort((Ct,N)=>Ct.start-N.start);let xt=0;for(let Ct=1;Ct<dt.length;Ct++){let N=dt[xt],$=dt[Ct],nt=N.start+N.count,ot=Q($.start,b.width,4),Mt=Q(N.start,b.width,4);$.start<=nt+1&&ot===Mt&&Q($.start+$.count-1,b.width,4)===ot?N.count=Math.max(N.count,$.start+$.count-N.start):(++xt,dt[xt]=$)}dt.length=xt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Ct=0,N=dt.length;Ct<N;Ct++){let $=dt[Ct],nt=Math.floor($.start/4),ot=Math.ceil($.count/4),Mt=nt%b.width,St=Math.floor(nt/b.width),qt=ot,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,St),e.texSubImage2D(s.TEXTURE_2D,0,Mt,St,qt,st,H,it,b.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt)}}function lt(P,b,H){let it=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=s.TEXTURE_3D);let j=he(P,b),dt=b.source;e.bindTexture(it,P.__webglTexture,s.TEXTURE0+H);let xt=i.get(dt);if(dt.version!==xt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=fe.getPrimaries(fe.workingColorSpace),ee=b.colorSpace===Dn?null:fe.getPrimaries(b.colorSpace),Nt=b.colorSpace===Dn||st===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let J=y(b.image,!1,n.maxTextureSize);J=Gt(b,J);let mt=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),N=_(b.internalFormat,mt,Ct,b.normalized,b.colorSpace,b.isVideoTexture);jt(it,b);let $,nt=b.mipmaps,ot=b.isVideoTexture!==!0,Mt=xt.__version===void 0||j===!0,St=dt.dataReady,qt=S(b,J);if(b.isDepthTexture)N=g(b.format===gn,b.type),Mt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,N,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,N,J.width,J.height,0,mt,Ct,null));else if(b.isDataTexture)if(nt.length>0){ot&&Mt&&e.texStorage2D(s.TEXTURE_2D,qt,N,nt[0].width,nt[0].height);for(let st=0,ee=nt.length;st<ee;st++)$=nt[st],ot?St&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,mt,Ct,$.data):e.texImage2D(s.TEXTURE_2D,st,N,$.width,$.height,0,mt,Ct,$.data);b.generateMipmaps=!1}else ot?(Mt&&e.texStorage2D(s.TEXTURE_2D,qt,N,J.width,J.height),St&&pt(b,J,mt,Ct)):e.texImage2D(s.TEXTURE_2D,0,N,J.width,J.height,0,mt,Ct,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,N,nt[0].width,nt[0].height,J.depth);for(let st=0,ee=nt.length;st<ee;st++)if($=nt[st],b.format!==Mi)if(mt!==null)if(ot){if(St)if(b.layerUpdates.size>0){let Nt=Bu($.width,$.height,b.format,b.type);for(let bt of b.layerUpdates){let ne=$.data.subarray(bt*Nt/$.data.BYTES_PER_ELEMENT,(bt+1)*Nt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,bt,$.width,$.height,1,mt,ne)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,J.depth,mt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,N,$.width,$.height,J.depth,0,$.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,J.depth,mt,Ct,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,N,$.width,$.height,J.depth,0,mt,Ct,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&Mt&&e.texStorage2D(s.TEXTURE_2D,qt,N,nt[0].width,nt[0].height);for(let st=0,ee=nt.length;st<ee;st++)$=nt[st],b.format!==Mi?mt!==null?ot?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,mt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,st,N,$.width,$.height,0,$.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?St&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,mt,Ct,$.data):e.texImage2D(s.TEXTURE_2D,st,N,$.width,$.height,0,mt,Ct,$.data)}else if(b.isDataArrayTexture)if(ot){if(Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,N,J.width,J.height,J.depth),St)if(b.layerUpdates.size>0){let st=Bu(J.width,J.height,b.format,b.type);for(let ee of b.layerUpdates){let Nt=J.data.subarray(ee*st/J.data.BYTES_PER_ELEMENT,(ee+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,J.width,J.height,1,mt,Ct,Nt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,mt,Ct,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,J.width,J.height,J.depth,0,mt,Ct,J.data);else if(b.isData3DTexture)ot?(Mt&&e.texStorage3D(s.TEXTURE_3D,qt,N,J.width,J.height,J.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,mt,Ct,J.data)):e.texImage3D(s.TEXTURE_3D,0,N,J.width,J.height,J.depth,0,mt,Ct,J.data);else if(b.isFramebufferTexture){if(Mt)if(ot)e.texStorage2D(s.TEXTURE_2D,qt,N,J.width,J.height);else{let st=J.width,ee=J.height;for(let Nt=0;Nt<qt;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,N,st,ee,0,mt,Ct,null),st>>=1,ee>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),u.add(b),st.onpaint=ne=>{let $e=ne.changedElements;for(let Gi of u)$e.includes(Gi.image)&&(Gi.needsUpdate=!0)},st.requestPaint();return}let ee;try{ee=st.getElementImageDefaultSize(J)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;st.requestPaint();return}let Nt=Math.ceil(ee.width),bt=Math.ceil(ee.height);if(Nt===0||bt===0)return;(Mt||P.__width!==Nt||P.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Nt,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Nt,P.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Nt,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ot&&Mt){let st=Zt(nt[0]);e.texStorage2D(s.TEXTURE_2D,qt,N,st.width,st.height)}for(let st=0,ee=nt.length;st<ee;st++)$=nt[st],ot?St&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,mt,Ct,$):e.texImage2D(s.TEXTURE_2D,st,N,mt,Ct,$);b.generateMipmaps=!1}else if(ot){if(Mt){let st=Zt(J);e.texStorage2D(s.TEXTURE_2D,qt,N,st.width,st.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Ct,J)}else e.texImage2D(s.TEXTURE_2D,0,N,mt,Ct,J);w(b)&&b.mipmapsAutoUpdate===!0&&M(it),xt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function At(P,b,H){if(b.image.length!==6)return;let it=he(P,b),j=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let dt=i.get(j);if(j.version!==dt.__version||it===!0){e.activeTexture(s.TEXTURE0+H);let xt=fe.getPrimaries(fe.workingColorSpace),K=b.colorSpace===Dn?null:fe.getPrimaries(b.colorSpace),J=b.colorSpace===Dn||xt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let mt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ct=b.image[0]&&b.image[0].isDataTexture,N=[];for(let bt=0;bt<6;bt++)!mt&&!Ct?N[bt]=y(b.image[bt],!0,n.maxCubemapSize):N[bt]=Ct?b.image[bt].image:b.image[bt],N[bt]=Gt(b,N[bt]);let $=N[0],nt=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),Mt=_(b.internalFormat,nt,ot,b.normalized,b.colorSpace),St=b.isVideoTexture!==!0,qt=dt.__version===void 0||it===!0,st=j.dataReady,ee=S(b,$);jt(s.TEXTURE_CUBE_MAP,b);let Nt;if(b.isDepthTexture){if(Mt=g(b.format===gn,b.type),qt)if(St)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Mt,$.width,$.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,$.width,$.height,0,nt,ot,null)}else if(mt){St&&qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Mt,$.width,$.height);for(let bt=0;bt<6;bt++){Nt=N[bt].mipmaps;for(let ne=0;ne<Nt.length;ne++){let $e=Nt[ne];b.format!==Mi?nt!==null?St?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,$e.width,$e.height,nt,$e.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,Mt,$e.width,$e.height,0,$e.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,$e.width,$e.height,nt,ot,$e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,Mt,$e.width,$e.height,0,nt,ot,$e.data)}}}else{if(Nt=b.mipmaps,St&&qt){Nt.length>0&&ee++;let bt=Zt(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Mt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Ct){St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,N[bt].width,N[bt].height,nt,ot,N[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,N[bt].width,N[bt].height,0,nt,ot,N[bt].data);for(let ne=0;ne<Nt.length;ne++){let Gi=Nt[ne].image[bt].image;St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,Gi.width,Gi.height,nt,ot,Gi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,Mt,Gi.width,Gi.height,0,nt,ot,Gi.data)}}else{St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,nt,ot,N[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,nt,ot,N[bt]);for(let ne=0;ne<Nt.length;ne++){let $e=Nt[ne];St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,nt,ot,$e.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,Mt,nt,ot,$e.image[bt])}}}w(b)&&b.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),dt.__version=j.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function _t(P,b,H,it,j,dt){let xt=r.convert(H.format,H.colorSpace),K=r.convert(H.type),J=_(H.internalFormat,xt,K,H.normalized,H.colorSpace),mt=i.get(b),Ct=i.get(H);if(Ct.__renderTarget=b,!mt.__hasExternalTextures){let N=Math.max(1,b.width>>dt),$=Math.max(1,b.height>>dt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,J,N,$,b.depth,0,xt,K,null):e.texImage2D(j,dt,J,N,$,0,xt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ut(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,j,Ct.__webglTexture,0,Ie(b)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,j,Ct.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(P,b,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer){let it=b.depthTexture,j=it&&it.isDepthTexture?it.type:null,dt=g(b.stencilBuffer,j),xt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(b),dt,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(b),dt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,dt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,P)}else{let it=b.textures;for(let j=0;j<it.length;j++){let dt=it[j],xt=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),J=_(dt.internalFormat,xt,K,dt.normalized,dt.colorSpace);ut(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(b),J,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(b),J,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,J,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(P,b,H){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(b.depthTexture);j.__renderTarget=b;let dt=it?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),it?ht(b.depthTexture,0):gt(b.depthTexture,0);let xt=j.__webglTexture,K=Ie(b),J=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,mt=b.depthTexture.format===gn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===hn)ut(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,J,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,mt,J,xt,0);else if(b.depthTexture.format===gn)ut(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,J,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,mt,J,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(P){let b=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=it}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Ot(b.__webglFramebuffer[it],P,it);else P.texture.mipmaps.length>0?Ot(b.__webglFramebuffer[0],P,0):Ot(b.__webglFramebuffer,P,0);else if(H){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=s.createRenderbuffer(),Jt(b.__webglDepthbuffer[it],P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,dt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Jt(b.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(P,b,H){let it=i.get(P);b!==void 0&&_t(it.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&ae(P)}function ye(P){let b=P.texture,H=i.get(P),it=i.get(b);P.addEventListener("dispose",L),T(P);let j=P.textures,dt=P.isWebGLCubeRenderTarget===!0,xt=j.length>1;if(xt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=b.version,o.memory.textures++),dt){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let J=0;J<b.mipmaps.length;J++)H.__webglFramebuffer[K][J]=s.createFramebuffer()}else H.__webglFramebuffer[K]=s.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)H.__webglFramebuffer[K]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(xt)for(let K=0,J=j.length;K<J;K++){let mt=i.get(j[K]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ut(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let J=j[K];H.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let mt=r.convert(J.format,J.colorSpace),Ct=r.convert(J.type),N=_(J.internalFormat,mt,Ct,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),$=Ie(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,N,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,H.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Jt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),jt(s.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)_t(H.__webglFramebuffer[K][J],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else _t(H.__webglFramebuffer[K],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(b)?M(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let K=0,J=j.length;K<J;K++){let mt=j[K],Ct=i.get(mt),N=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Ct.__webglTexture),jt(N,mt),_t(H.__webglFramebuffer,P,mt,s.COLOR_ATTACHMENT0+K,N,0),w(mt)&&M(N)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),jt(K,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)_t(H.__webglFramebuffer[J],P,b,s.COLOR_ATTACHMENT0,K,J);else _t(H.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,K,0);w(b)?M(K):b.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ae(P)}function U(P){let b=P.textures;for(let H=0,it=b.length;H<it;H++){let j=b[H];if(w(j)&&j.mipmapsAutoUpdate===!0){let dt=R(P),xt=i.get(j).__webglTexture;e.bindTexture(dt,xt),M(dt),e.unbindTexture()}}}let Ye=[];function le(P){if(P.samples>0){if(ut(P)===!1){let b=P.textures,H=P.width,it=P.height,j=s.COLOR_BUFFER_BIT,dt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(P),K=b.length>1;if(K)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Ct=i.get(b[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,j,s.NEAREST),l===!0&&(Ye.length=0,Ye.push(s.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ye.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Ct=i.get(b[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ie(P){return Math.min(n.maxSamples,P.samples)}function ut(P){let b=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function He(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Gt(P,b){let H=P.colorSpace,it=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==ao&&H!==Dn&&(fe.getTransfer(H)===Te?(it!==Mi||j!==ui)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",H)),b}function Zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=Z,this.getTextureUnits=rt,this.setTextureUnits=at,this.setTexture2D=gt,this.setTexture2DArray=et,this.setTexture3D=ft,this.setTextureCube=ht,this.rebindTextures=ue,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ut,this.dispose=B}function aM(s,t){function e(i,n=Dn){let r,o=fe.getTransfer(n);if(i===ui)return s.UNSIGNED_BYTE;if(i===Fl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return s.UNSIGNED_SHORT_5_5_5_1;if(i===bu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===wu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mu)return s.BYTE;if(i===Su)return s.SHORT;if(i===Tr)return s.UNSIGNED_SHORT;if(i===Nl)return s.INT;if(i===tn)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===Ne)return s.HALF_FLOAT;if(i===Tu)return s.ALPHA;if(i===Eu)return s.RGB;if(i===Mi)return s.RGBA;if(i===hn)return s.DEPTH_COMPONENT;if(i===gn)return s.DEPTH_STENCIL;if(i===Er)return s.RED;if(i===Ol)return s.RED_INTEGER;if(i===is)return s.RG;if(i===Bl)return s.RG_INTEGER;if(i===kl)return s.RGBA_INTEGER;if(i===Wo||i===Xo||i===qo||i===Yo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===Hl||i===Vl||i===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===$o||i===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wl||i===Xl)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ql)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yl)return r.COMPRESSED_R11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$o)return r.COMPRESSED_RG11_EAC;if(i===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kl||i===Jl||i===jl||i===Ql||i===tc||i===ec||i===ic||i===nc||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===uc||i===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fc||i===pc||i===Zo||i===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cM=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new _o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Me({vertexShader:lM,fragmentShader:cM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends un{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new $u,x={},y=e.getContextAttributes(),w=null,M=null,R=[],_=[],g=new tt,S=null,T=null,E=new si;E.viewport=new Qt;let I=new si;I.viewport=new Qt;let L=[E,I],D=new Il,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let gt=R[q];return gt===void 0&&(gt=new mr,R[q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(q){let gt=R[q];return gt===void 0&&(gt=new mr,R[q]=gt),gt.getGripSpace()},this.getHand=function(q){let gt=R[q];return gt===void 0&&(gt=new mr,R[q]=gt),gt.getHandSpace()};function z(q){let gt=_.indexOf(q.inputSource);if(gt===-1)return;let et=R[gt];et!==void 0&&(et.update(q.inputSource,q.frame,c||o),et.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",Y);for(let q=0;q<R.length;q++){let gt=_[q];gt!==null&&(_[q]=null,R[q].disconnect(gt))}O=null,B=null,m.reset();for(let q in x)delete x[q];if(t.setRenderTarget(w),f=null,d=null,u=null,n=null,M=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),T!==null){let q=T.camera;q.fov=T.fov,q.zoom=T.zoom,q.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",k),n.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,ft=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=y.stencil?gn:hn,ft=y.stencil?Ls:tn);let Ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ut),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Be(d.textureWidth,d.textureHeight,{format:Mi,type:ui,depthTexture:new Pn(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Be(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Ft.setContext(n),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(q){for(let gt=0;gt<q.removed.length;gt++){let et=q.removed[gt],ft=_.indexOf(et);ft>=0&&(_[ft]=null,R[ft].disconnect(et))}for(let gt=0;gt<q.added.length;gt++){let et=q.added[gt],ft=_.indexOf(et);if(ft===-1){for(let Ut=0;Ut<R.length;Ut++)if(Ut>=_.length){_.push(et),ft=Ut;break}else if(_[Ut]===null){_[Ut]=et,ft=Ut;break}if(ft===-1)break}let ht=R[ft];ht&&ht.connect(et)}}function W(q,gt){gt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(gt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let gt=q.near,et=q.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(et=m.depthFar)),D.near=I.near=E.near=gt,D.far=I.far=E.far=et,(O!==D.near||B!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,B=D.far),D.layers.mask=q.layers.mask|6,E.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let ft=q.parent,ht=D.cameras;W(D,ft);for(let Ut=0;Ut<ht.length;Ut++)W(ht[Ut],ft);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&q.isPerspectiveCamera&&(T={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,D,ft)};function Z(q,gt,et){et===null?q.matrix.copy(gt.matrixWorld):(q.matrix.copy(et.matrixWorld),q.matrix.invert(),q.matrix.multiply(gt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(gt.projectionMatrix),q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=al*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(q){return x[q]};let rt=null;function at(q,gt){if(h=gt.getViewerPose(c||o),p=gt,h!==null){let et=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ft=!1;et.length!==D.cameras.length&&(D.cameras.length=0,ft=!0);for(let zt=0;zt<et.length;zt++){let jt=et[zt],he=null;if(f!==null)he=f.getViewport(jt);else{let pt=u.getViewSubImage(d,jt);he=pt.viewport,zt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let Q=L[zt];Q===void 0&&(Q=new si,Q.layers.enable(zt),Q.viewport=new Qt,L[zt]=Q),Q.matrix.fromArray(jt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(jt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(he.x,he.y,he.width,he.height),zt===0&&(D.matrix.copy(Q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ft===!0&&D.cameras.push(Q)}let ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let zt=u.getDepthInformation(et[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,n.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let zt=0;zt<et.length;zt++){let jt=et[zt].camera;if(jt){let he=x[jt];he||(he=new _o,x[jt]=he);let Q=u.getCameraImage(jt);he.sourceTexture=Q}}}}for(let et=0;et<R.length;et++){let ft=_[et],ht=R[et];ft!==null&&ht!==void 0&&ht.update(ft,gt,c||o)}rt&&rt(q,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Ft=new Kp;Ft.setAnimationLoop(at),this.setAnimationLoop=function(q){rt=q},this.dispose=function(){}}},hM=new Yt,om=new Kt;om.set(-1,0,0,0,1,0,0,0,1);function uM(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Fu(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function n(m,x,y,w,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===ri&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===ri&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(hM.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(om),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ri&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function dM(s,t,e,i){let n={},r={};function o(y,w){let M=w.program;i.uniformBlockBinding(y,M,n[y.id])}function a(y,w){let M=n[y.id];M===void 0&&(p(y),M=l(y),n[y.id]=M,y.addEventListener("dispose",m));let R=w.program;i.updateUBOMapping(y,R);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let w=s.createBuffer(),M=y.__size,R=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,M,R),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=n[y.id],M=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let _=0,g=M.length;_<g;_++){let S=M[_];if(Array.isArray(S))for(let T=0,E=S.length;T<E;T++)h(S[T],_,T,R);else h(S,_,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,w,M,R){if(d(y,w,M,R)===!0){let _=y.__offset,g=y.value;if(Array.isArray(g)){let S=0;for(let T=0;T<g.length;T++){let E=g[T],I=v(E,!0);u(E,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,y.__data)}}function u(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,R){let _=y.value,g=w+"_"+M;if(Array.isArray(_)){R[g]===void 0&&(R[g]=[]);let S=R[g],T=!1;for(let E=0;E<_.length;E++)f(_[E],S,E)===!0&&(T=!0);return T}return f(_,R,g)}function f(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let R=w[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let w=y.uniforms,M=0,R=16;for(let g=0,S=w.length;g<S;g++){let T=Array.isArray(w[g])?w[g]:[w[g]];for(let E=0,I=T.length;E<I;E++){let L=T[E],D=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(w[g])||Array.isArray(L.value),B=M;for(let k=0,Y=D.length;k<Y;k++){let W=D[k],Z=v(W,O),rt=M%R,at=rt%Z.boundary,Ft=rt+at;M+=at,Ft!==0&&R-Ft<Z.storage&&(M+=R-Ft),k===0&&(B=M),M+=Z.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((M-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let _=M%R;return _>0&&(M+=R-_),y.__size=M,y.__cache={},this}function v(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let w=y.target;w.removeEventListener("dispose",m),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function x(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:x}}var fM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xn=null;function pM(){return xn===null&&(xn=new dn(fM,16,16,is,Ne),xn.name="DFG_LUT",xn.minFilter=je,xn.magFilter=je,xn.wrapS=Ai,xn.wrapT=Ai,xn.generateMipmaps=!1,xn.needsUpdate=!0),xn}var Sc=class{constructor(t={}){let{canvas:e=vp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ui}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=f,m=new Set([kl,Bl,Ol]),x=new Set([ui,tn,Tr,Ls,Fl,Ul]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,_=null,g=[],S=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,L=null,D=null,O=null,B=null;this._outputColorSpace=xi;let z=0,k=0,Y=null,W=-1,Z=null,rt=new Qt,at=new Qt,Ft=null,q=new Tt(0),gt=0,et=e.width,ft=e.height,ht=1,Ut=null,Ae=null,zt=new Qt(0,0,et,ft),jt=new Qt(0,0,et,ft),he=!1,Q=new pn,pt=new ul,lt=!1,At=!1,_t=new Yt,Jt=new C,Ot=new Qt,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ye(){return Y===null?ht:1}let U=i;function Ye(A,F){return e.getContext(A,F)}let le,Ie,ut,He,Gt,Zt,P,b,H,it,j,dt,xt,K,J,mt,Ct,N,$,nt,ot,Mt,St;try{let A={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){let F="webgl2";if(U=Ye(F,A),U===null)throw Ye(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Wt("WebGLRenderer: "+A.message),A}function qt(){le=new T_(U),le.init(),ot=new aM(U,le),Ie=new p_(U,le,t,ot),ut=new rM(U,le),Ie.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),B=U.createFramebuffer(),He=new R_(U),Gt=new X1,Zt=new oM(U,le,ut,Gt,Ie,ot,He),P=new w_(E),b=new Ax(U),Mt=new d_(U,b),H=new E_(U,b,He,Mt),it=new P_(U,H,b,Mt,He),N=new C_(U,Ie,Zt),J=new m_(Gt),j=new W1(E,P,le,Ie,Mt,J),dt=new uM(E,Gt),xt=new Y1,K=new Q1(le),Ct=new u_(E,P,ut,it,p,l),mt=new sM(E,it,Ie),St=new dM(U,He,Ie,ut),$=new f_(U,le,He),nt=new A_(U,le,He),He.programs=j.programs,E.capabilities=Ie,E.extensions=le,E.properties=Gt,E.renderLists=xt,E.shadowMap=mt,E.state=ut,E.info=He}v!==ui&&(T=new L_(v,e.width,e.height,a,n,r));let st=new Zu(E,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(A){A===void 0||A===ht||(ht=A,this.setSize(et,ft,!1))},this.getSize=function(A){return A.set(et,ft)},this.setSize=function(A,F,X=!0){if(st.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}et=A,ft=F,e.width=Math.floor(A*ht),e.height=Math.floor(F*ht),X===!0&&(e.style.width=A+"px",e.style.height=F+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(et*ht,ft*ht).floor()},this.setDrawingBufferSize=function(A,F,X){et=A,ft=F,ht=X,e.width=Math.floor(A*X),e.height=Math.floor(F*X),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(v===ui){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(zt)},this.setViewport=function(A,F,X,V){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,F,X,V),ut.viewport(rt.copy(zt).multiplyScalar(ye()).round())},this.getScissor=function(A){return A.copy(jt)},this.setScissor=function(A,F,X,V){A.isVector4?jt.set(A.x,A.y,A.z,A.w):jt.set(A,F,X,V),ut.scissor(at.copy(jt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(A){ut.setScissorTest(he=A)},this.setOpaqueSort=function(A){Ut=A},this.setTransparentSort=function(A){Ae=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,X=!0){let V=0;if(A){let G=!1;if(Y!==null){let vt=Y.texture.format;G=m.has(vt)}if(G){let vt=Y.texture.type,It=x.has(vt),yt=Ct.getClearColor(),Et=Ct.getClearAlpha(),Ht=yt.r,$t=yt.g,de=yt.b;It?(y[0]=Ht,y[1]=$t,y[2]=de,y[3]=Et,U.clearBufferuiv(U.COLOR,0,y)):(w[0]=Ht,w[1]=$t,w[2]=de,w[3]=Et,U.clearBufferiv(U.COLOR,0,w))}else V|=U.COLOR_BUFFER_BIT}F&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),T!==null&&T.dispose(),Ct.dispose(),xt.dispose(),K.dispose(),Zt.dispose(),Gt.dispose(),P.dispose(),it.dispose(),H.dispose(),Mt.dispose(),St.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",Gd),st.removeEventListener("sessionend",Wd),fs.stop()};function ee(A){A.preventDefault(),Lu("WebGLRenderer: Context Lost."),I=!0}function Nt(){Lu("WebGLRenderer: Context Restored."),I=!1;let A=He.autoReset,F=mt.enabled,X=mt.autoUpdate,V=mt.needsUpdate,G=mt.type;qt(),He.autoReset=A,mt.enabled=F,mt.autoUpdate=X,mt.needsUpdate=V,mt.type=G}function bt(A){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ne(A){let F=A.target;F.removeEventListener("dispose",ne),$e(F)}function $e(A){Gi(A),Gt.remove(A)}function Gi(A){let F=Gt.get(A).programs;F!==void 0&&(F.forEach(function(X){j.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,V,G,vt){F===null&&(F=ae);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,yt=tg(A,F,X,V,G);ut.setMaterial(V,It);let Et=X.index,Ht=1;if(V.wireframe===!0){if(Et=H.getWireframeAttribute(X),Et===void 0)return;Ht=2}let $t=X.drawRange,de=X.attributes.position,Dt=$t.start*Ht,ce=($t.start+$t.count)*Ht;vt!==null&&(Dt=Math.max(Dt,vt.start*Ht),ce=Math.min(ce,(vt.start+vt.count)*Ht)),Et!==null?(Dt=Math.max(Dt,0),ce=Math.min(ce,Et.count)):de!=null&&(Dt=Math.max(Dt,0),ce=Math.min(ce,de.count));let Ve=ce-Dt;if(Ve<0||Ve===1/0)return;Mt.setup(G,V,yt,X,Et);let De,Le=$;if(Et!==null&&(De=b.get(Et),Le=nt,Le.setIndex(De)),G.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*ye()),Le.setMode(U.LINES)):Le.setMode(U.TRIANGLES);else if(G.isLine){let ai=V.linewidth;ai===void 0&&(ai=1),ut.setLineWidth(ai*ye()),G.isLineSegments?Le.setMode(U.LINES):G.isLineLoop?Le.setMode(U.LINE_LOOP):Le.setMode(U.LINE_STRIP)}else G.isPoints?Le.setMode(U.POINTS):G.isSprite&&Le.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ai=G._multiDrawStarts,Lt=G._multiDrawCounts,gi=G._multiDrawCount,_e=Et?b.get(Et).bytesPerElement:1,ps=Gt.get(V).currentProgram.getUniforms();for(let li=0;li<gi;li++)ps.setValue(U,"_gl_DrawID",li),Le.render(ai[li]/_e,Lt[li])}else if(G.isInstancedMesh)Le.renderInstances(Dt,Ve,G.count);else if(X.isInstancedBufferGeometry){let ai=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,ai);Le.renderInstances(Dt,Ve,Lt)}else Le.render(Dt,Ve)};function Vd(A,F,X,V){L!==null&&A.isNodeMaterial&&L.setObject(V,A),lt===!0&&J.setState(A,X,!1),A.transparent===!0&&A.side===Se&&A.forceSinglePass===!1?(A.side=ri,A.needsUpdate=!0,$r(A,F,V),A.side=ts,A.needsUpdate=!0,$r(A,F,V),A.side=Se):$r(A,F,V)}this.compile=function(A,F,X=null){X===null&&(X=A),L!==null&&L.renderStart(A,F,X),_=K.get(X),_.init(F),S.push(_),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),A!==X&&A.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights(),L!==null&&L.updateLights(_.state.lightsArray),At=this.localClippingEnabled,lt=J.init(this.clippingPlanes,At),lt===!0&&J.setGlobalState(this.clippingPlanes,F),L!==null&&mt.render(_.state.shadowsArray,X,F);let V=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let vt=G.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let yt=vt[It];Vd(yt,X,F,G),V.add(yt)}else Vd(vt,X,F,G),V.add(vt)}),_=S.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(A,F,X=null){let V=this.compile(A,F,X);return new Promise(G=>{function vt(){if(V.forEach(function(It){let Et=Gt.get(It).currentProgram;(Et===void 0||Et.isReady())&&V.delete(It)}),V.size===0){G(A);return}setTimeout(vt,10)}le.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let vh=null;function j0(A){vh&&vh(A)}function Gd(){fs.stop()}function Wd(){fs.start()}let fs=new Kp;fs.setAnimationLoop(j0),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(A){vh=A,st.setAnimationLoop(A),A===null?fs.stop():fs.start()},st.addEventListener("sessionstart",Gd),st.addEventListener("sessionend",Wd),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,F);let X=st.enabled===!0&&st.isPresenting===!0,V=T!==null&&(Y===null||X)&&T.begin(E,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,F,Y),_=K.get(A,S.length),_.init(F),_.state.textureUnits=Zt.getTextureUnits(),S.push(_),_t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?pt.setFromArrayCamera(F):Q.setFromProjectionMatrix(_t,Oi,F.reversedDepth),At=this.localClippingEnabled,lt=J.init(this.clippingPlanes,At),R=xt.get(A,g.length),R.init(),g.push(R),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let It=E.xr.getDepthSensingMesh();It!==null&&yh(It,F,-1/0,E.sortObjects)}yh(A,F,0,E.sortObjects),R.finish(),L!==null&&L.updateLights(_.state.lightsArray),E.sortObjects===!0&&R.sort(Ut,Ae),ue=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ue&&Ct.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),lt===!0&&J.beginShadows();let G=_.state.shadowsArray;if(mt.render(G,A,F),lt===!0&&J.endShadows(),(V&&T.hasRenderPass())===!1){let It=R.opaque,yt=R.transmissive;if(_.setupLights(),F.isArrayCamera){let Et=F.cameras;if(yt.length>0)for(let Ht=0,$t=Et.length;Ht<$t;Ht++){let de=Et[Ht];qd(It,yt,A,de)}ue&&Ct.render(A);for(let Ht=0,$t=Et.length;Ht<$t;Ht++){let de=Et[Ht];Xd(R,A,de,de.viewport)}}else yt.length>0&&qd(It,yt,A,F),ue&&Ct.render(A),Xd(R,A,F)}Y!==null&&k===0&&(Zt.updateMultisampleRenderTarget(Y),Zt.updateRenderTargetMipmap(Y)),V&&T.end(E),A.isScene===!0&&A.onAfterRender(E,A,F),Mt.resetDefaultState(),W=-1,Z=null,S.pop(),S.length>0?(_=S[S.length-1],Zt.setTextureUnits(_.state.textureUnits),lt===!0&&J.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,L!==null&&L.renderEnd()};function yh(A,F,X,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let It=F.isArrayCamera?pt:Q;if(!A.frustumCulled||A.intersectsFrustum(It)){V&&Ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_t);let yt=it.update(A),Et=A.material;Et.visible&&R.push(A,yt,Et,X,Ot.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let It=F.isArrayCamera?pt:Q;if(!A.frustumCulled||A.intersectsFrustum(It)){let yt=it.update(A),Et=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ot.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ot.copy(yt.boundingSphere.center)),Ot.applyMatrix4(A.matrixWorld).applyMatrix4(_t)),Array.isArray(Et)){let Ht=yt.groups;for(let $t=0,de=Ht.length;$t<de;$t++){let Dt=Ht[$t],ce=Et[Dt.materialIndex];ce&&ce.visible&&R.push(A,yt,ce,X,Ot.z,Dt,F)}}else Et.visible&&R.push(A,yt,Et,X,Ot.z,null,F)}}}let vt=A.children;for(let It=0,yt=vt.length;It<yt;It++)yh(vt[It],F,X,V)}function Xd(A,F,X,V){let{opaque:G,transmissive:vt,transparent:It}=A;_.setupLightsView(X),lt===!0&&J.setGlobalState(E.clippingPlanes,X),V&&ut.viewport(rt.copy(V)),G.length>0&&ya(G,F,X),vt.length>0&&ya(vt,F,X),It.length>0&&ya(It,F,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function qd(A,F,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0){let Dt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[V.id]=new Be(1,1,{generateMipmaps:!0,type:Dt?Ne:ui,minFilter:Qi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let vt=_.state.transmissionRenderTarget[V.id],It=V.viewport||rt;vt.setSize(It.z*E.transmissionResolutionScale,It.w*E.transmissionResolutionScale);let yt=E.getRenderTarget(),Et=E.getActiveCubeFace(),Ht=E.getActiveMipmapLevel();E.setRenderTarget(vt),E.getClearColor(q),gt=E.getClearAlpha(),gt<1&&E.setClearColor(16777215,.5),E.clear(),ue&&Ct.render(X);let $t=E.toneMapping;E.toneMapping=zi;let de=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),_.setupLightsView(V),lt===!0&&J.setGlobalState(E.clippingPlanes,V),ya(A,X,V),Zt.updateMultisampleRenderTarget(vt),Zt.updateRenderTargetMipmap(vt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ce=0,Ve=F.length;ce<Ve;ce++){let De=F[ce],{object:Le,geometry:ai,material:Lt,group:gi}=De;if(Lt.side===Se&&Le.layers.test(V.layers)){let _e=Lt.side;Lt.side=ri,Lt.needsUpdate=!0,Yd(Le,X,V,ai,Lt,gi),Lt.side=_e,Lt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Zt.updateMultisampleRenderTarget(vt),Zt.updateRenderTargetMipmap(vt))}E.setRenderTarget(yt,Et,Ht),E.setClearColor(q,gt),de!==void 0&&(V.viewport=de),E.toneMapping=$t}function ya(A,F,X){let V=F.isScene===!0?F.overrideMaterial:null;for(let G=0,vt=A.length;G<vt;G++){let It=A[G],{object:yt,geometry:Et,group:Ht}=It,$t=It.material;$t.allowOverride===!0&&V!==null&&($t=V),yt.layers.test(X.layers)&&Yd(yt,F,X,Et,$t,Ht)}}function Yd(A,F,X,V,G,vt){L!==null&&G.isNodeMaterial&&L.setObject(A,G),A.onBeforeRender(E,F,X,V,G,vt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(E,F,X,V,A,vt),G.transparent===!0&&G.side===Se&&G.forceSinglePass===!1?(G.side=ri,G.needsUpdate=!0,E.renderBufferDirect(X,F,V,G,A,vt),G.side=ts,G.needsUpdate=!0,E.renderBufferDirect(X,F,V,G,A,vt),G.side=Se):E.renderBufferDirect(X,F,V,G,A,vt),A.onAfterRender(E,F,X,V,G,vt)}function $d(A){let F=0;for(let X of A)X.texture!==null&&F++;return F}function $r(A,F,X){F.isScene!==!0&&(F=ae);let V=Gt.get(A),G=_.state.lights,vt=_.state.shadowsArray,It=G.state.version,yt=j.getParameters(A,G.state,vt,F,X,_.state.lightProbeGridArray),Et=j.getProgramCacheKey(yt),Ht=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let $t=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,$t),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",ne),Ht=new Map,V.programs=Ht,V.programVariants=new Map);let de=Ht.get(Et);if(de!==void 0){if(V.currentProgram===de&&V.lightsStateVersion===It)return Kd(A,yt),de}else yt.uniforms=j.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,X,yt),A.onBeforeCompile(yt,E),de=j.acquireProgram(yt,Et),Ht.set(Et,de),V.uniforms=yt.uniforms;let Dt=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=J.uniform),Kd(A,yt),V.needsLights=ig(A),V.lightsStateVersion=It,V.needsLights&&(Dt.ambientLightColor.value=G.state.ambient,Dt.sunLights.value=G.state.sun,Dt.sunLightShadows.value=G.state.sunShadow,Dt.directionalLights.value=G.state.directional,Dt.directionalLightShadows.value=G.state.directionalShadow,Dt.spotLights.value=G.state.spot,Dt.spotLightShadows.value=G.state.spotShadow,Dt.rectAreaLights.value=G.state.rectArea,Dt.ltc_1.value=G.state.rectAreaLTC1,Dt.ltc_2.value=G.state.rectAreaLTC2,Dt.pointLights.value=G.state.point,Dt.pointLightShadows.value=G.state.pointShadow,Dt.hemisphereLights.value=G.state.hemi,Dt.sunShadowMatrix.value=G.state.sunShadowMatrix,Dt.sunShadowCascade.value=G.state.sunShadowCascade,Dt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Dt.spotLightMatrix.value=G.state.spotLightMatrix,Dt.spotLightMap.value=G.state.spotLightMap,Dt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=$d(_.state.lightProbeGridArray),V.currentProgram=de,V.uniformsList=null,de}function Q0(A,F,X,V,G){let vt=Gt.get(A),It=vt.currentProgram.id+","+V+","+G,yt=vt.programVariants.get(It);return yt===void 0?(yt=$r(A,F,X),vt.programVariants.set(It,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=V,vt.toneMapping=G),yt}function Zd(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ar.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Kd(A,F){let X=Gt.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function tg(A,F,X,V,G){F.isScene!==!0&&(F=ae),Zt.resetTextureUnits();let vt=F.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,yt=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:fe.workingColorSpace,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ht=P.get(V.envMap||It,Et),$t=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,de=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,Ve=!!X.morphAttributes.color,De=zi;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(De=E.toneMapping);let Le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ai=Le!==void 0?Le.length:0,Lt=Gt.get(V),gi=_.state.lights;if(lt===!0&&(At===!0||A!==Z)){let Fe=A===Z&&V.id===W;J.setState(V,A,Fe)}let _e=!1,ps=!1;V.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==gi.state.version||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==Ht||V.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==J.numPlanes||Lt.numIntersection!==J.numIntersection)||Lt.vertexAlphas!==$t||Lt.vertexTangents!==de||Lt.morphTargets!==Dt||Lt.morphNormals!==ce||Lt.morphColors!==Ve||Lt.morphTargetsCount!==ai||Lt.numLightProbeGrids!==$d(_.state.lightProbeGridArray)?_e=!0:(Lt.outputColorSpace!==yt||Lt.toneMapping!==De)&&(ps=!0):(_e=!0,Lt.__version=V.version);let li=Lt.currentProgram;(_e===!0||ps===!0)&&(li=ps===!0?Q0(V,F,G,yt,De):$r(V,F,G),L&&V.isNodeMaterial&&L.onUpdateProgram(V,li,Lt));let _a=!1,Gn=!1,ms=!1,ve=li.getUniforms(),ei=Lt.uniforms;if(ut.useProgram(li.program)&&(_a=!0,Gn=!0,ms=!0),V.id!==W&&(W=V.id,Gn=!0),_a||Z!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ve.setValue(U,"projectionMatrix",A.projectionMatrix),ve.setValue(U,"viewMatrix",A.matrixWorldInverse);let Ke=ve.map.cameraPosition;Ke!==void 0&&Ke.setValue(U,Jt.setFromMatrixPosition(A.matrixWorld)),Ie.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ve.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Gn=!0,ms=!0)}if(Lt.needsLights&&(gi.state.sunShadowMap.length>0&&ve.setValue(U,"sunShadowMap",gi.state.sunShadowMap,Zt),gi.state.directionalShadowMap.length>0&&ve.setValue(U,"directionalShadowMap",gi.state.directionalShadowMap,Zt),gi.state.spotShadowMap.length>0&&ve.setValue(U,"spotShadowMap",gi.state.spotShadowMap,Zt),gi.state.pointShadowMap.length>0&&ve.setValue(U,"pointShadowMap",gi.state.pointShadowMap,Zt)),G.isSkinnedMesh){ve.setOptional(U,G,"bindMatrix"),ve.setOptional(U,G,"bindMatrixInverse");let Fe=G.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ve.setValue(U,"boneTexture",Fe.boneTexture,Zt))}G.isBatchedMesh&&(ve.setOptional(U,G,"batchingTexture"),ve.setValue(U,"batchingTexture",G._matricesTexture,Zt),ve.setOptional(U,G,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",G._indirectTexture,Zt),ve.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",G._colorsTexture,Zt));let Wi=X.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&N.update(G,X,li),(Gn||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,ve.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(ei.envMapIntensity.value=F.environmentIntensity),ei.dfgLUT!==void 0&&(ei.dfgLUT.value=pM()),Gn){if(ve.setValue(U,"toneMappingExposure",E.toneMappingExposure),Lt.needsLights&&eg(ei,ms),vt&&V.fog===!0&&dt.refreshFogUniforms(ei,vt),dt.refreshMaterialUniforms(ei,V,ht,ft,_.state.transmissionRenderTarget[A.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Fe=M,Ke=0;for(let an of _.state.lightProbeGridArray)an.texture!==null&&(Fe.textures[Ke]=an.texture,Fe.min[Ke]=an.boundingBox.min,Fe.max[Ke]=an.boundingBox.max,Fe.resolution[Ke]=an.resolution,Fe.intensity[Ke]=an.intensity,Ke++);for(let an in Fe)Fe[an].length=Ke;ei.probesSH.value=Fe.textures,ei.probesMin.value=Fe.min,ei.probesMax.value=Fe.max,ei.probesResolution.value=Fe.resolution,ei.probesIntensity.value=Fe.intensity}Ar.upload(U,Zd(Lt),ei,Zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ar.upload(U,Zd(Lt),ei,Zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ve.setValue(U,"center",G.center),ve.setValue(U,"modelViewMatrix",G.modelViewMatrix),ve.setValue(U,"normalMatrix",G.normalMatrix),ve.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Fe=V.uniformsGroups;for(let Ke=0,an=Fe.length;Ke<an;Ke++){let jd=Fe[Ke];St.update(jd,li),St.bind(jd,li)}}return li}function eg(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function ig(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,F,X){let V=Gt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Gt.get(A.texture).__webglTexture=F,Gt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let X=Gt.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,X=0){Y=A,z=F,k=X;let V=null,G=!1,vt=!1;if(A){let yt=Gt.get(A);if(yt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(U.FRAMEBUFFER,yt.__webglFramebuffer),rt.copy(A.viewport),at.copy(A.scissor),Ft=A.scissorTest,ut.viewport(rt),ut.scissor(at),ut.setScissorTest(Ft),W=-1;return}else if(yt.__webglFramebuffer===void 0)Zt.setupRenderTarget(A);else if(yt.__hasExternalTextures)Zt.rebindTextures(A,Gt.get(A.texture).__webglTexture,Gt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $t=A.depthTexture;if(yt.__boundDepthTexture!==$t){if($t!==null&&Gt.has($t)&&(A.width!==$t.image.width||A.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(A)}}let Et=A.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let Ht=Gt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?V=Ht[F][X]:V=Ht[F],G=!0):A.samples>0&&Zt.useMultisampledRTT(A)===!1?V=Gt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?V=Ht[X]:V=Ht,rt.copy(A.viewport),at.copy(A.scissor),Ft=A.scissorTest}else rt.copy(zt).multiplyScalar(ht).round(),at.copy(jt).multiplyScalar(ht).round(),Ft=he;if(X!==0&&(V=D),ut.bindFramebuffer(U.FRAMEBUFFER,V)&&ut.drawBuffers(A,V),ut.viewport(rt),ut.scissor(at),ut.setScissorTest(Ft),G){let yt=Gt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,X)}else if(vt){let yt=F;for(let Et=0;Et<A.textures.length;Et++){let Ht=Gt.get(A.textures[Et]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Et,Ht.__webglTexture,X,yt)}}else if(A!==null&&X!==0){let yt=Gt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,X)}W=-1};function Jd(A){let F=Gt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ie.textureFormatReadable(A.format),F.__typeReadable=Ie.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,X,V,G,vt,It,yt=0){if(!(A&&A.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ht=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Et);try{let $t=A.textures[yt],de=$t.format,Dt=$t.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let ce=Jd($t);if(ce.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&X>=0&&X<=A.height-G&&U.readPixels(F,X,V,G,ot.convert(de),ot.convert(Dt),vt)}finally{ut.bindFramebuffer(U.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,V,G,vt,It,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et)if(F>=0&&F<=A.width-V&&X>=0&&X<=A.height-G){let Ht=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Et);let $t=A.textures[yt],de=$t.format,Dt=$t.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let ce=Jd($t);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),U.readPixels(F,X,V,G,ot.convert(de),ot.convert(Dt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(U.READ_FRAMEBUFFER,Ht);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await _p(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ve),U.deleteSync(De),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,X=0){let V=Math.pow(2,-X),G=Math.floor(A.image.width*V),vt=Math.floor(A.image.height*V),It=F!==null?F.x:0,yt=F!==null?F.y:0;Zt.setTexture2D(A,0),ut.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,It,yt,G,vt),ut.unbindTexture()},this.copyTextureToTexture=function(A,F,X=null,V=null,G=0,vt=0){let It,yt,Et,Ht,$t,de,Dt,ce,Ve,De=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(X!==null)It=X.max.x-X.min.x,yt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Ht=X.min.x,$t=X.min.y,de=X.isBox3?X.min.z:0;else{let ve=Math.pow(2,-G);It=Math.floor(A.width*ve),yt=Math.floor(A.height*ve),A.isDataArrayTexture?Et=De.depth:A.isData3DTexture?Et=Math.floor(De.depth*ve):Et=1,Ht=0,$t=0,de=0}V!==null?(Dt=V.x,ce=V.y,Ve=V.z):(Dt=0,ce=0,Ve=0);let Le=ot.convert(F.format),ai=ot.convert(F.type),Lt;F.isData3DTexture?(Zt.setTexture3D(F,0),Lt=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Zt.setTexture2DArray(F,0),Lt=U.TEXTURE_2D_ARRAY):(Zt.setTexture2D(F,0),Lt=U.TEXTURE_2D),ut.activeTexture(U.TEXTURE0),ut.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),ut.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ut.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let gi=ut.getParameter(U.UNPACK_ROW_LENGTH),_e=ut.getParameter(U.UNPACK_IMAGE_HEIGHT),ps=ut.getParameter(U.UNPACK_SKIP_PIXELS),li=ut.getParameter(U.UNPACK_SKIP_ROWS),_a=ut.getParameter(U.UNPACK_SKIP_IMAGES);ut.pixelStorei(U.UNPACK_ROW_LENGTH,De.width),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,De.height),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),ut.pixelStorei(U.UNPACK_SKIP_ROWS,$t),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,de);let Gn=A.isDataArrayTexture||A.isData3DTexture,ms=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let ve=Gt.get(A),ei=Gt.get(F),Wi=Gt.get(ve.__renderTarget),Fe=Gt.get(ei.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Wi.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ke=0;Ke<Et;Ke++)Gn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(A).__webglTexture,G,de+Ke),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(F).__webglTexture,vt,Ve+Ke)),U.blitFramebuffer(Ht,$t,Ht+It,$t+yt,Dt,ce,Dt+It,ce+yt,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Gt.has(A)){let ve=Gt.get(A),ei=Gt.get(F);ut.bindFramebuffer(U.READ_FRAMEBUFFER,O),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let Wi=0;Wi<Et;Wi++)Gn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.__webglTexture,G,de+Wi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ve.__webglTexture,G),ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ei.__webglTexture,vt,Ve+Wi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ei.__webglTexture,vt),G!==0?U.blitFramebuffer(Ht,$t,Ht+It,$t+yt,Dt,ce,Dt+It,ce+yt,U.COLOR_BUFFER_BIT,U.NEAREST):ms?U.copyTexSubImage3D(Lt,vt,Dt,ce,Ve+Wi,Ht,$t,It,yt):U.copyTexSubImage2D(Lt,vt,Dt,ce,Ht,$t,It,yt);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ms?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Lt,vt,Dt,ce,Ve,It,yt,Et,Le,ai,De.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Lt,vt,Dt,ce,Ve,De.width,De.height,Et,Le,De.data):U.texSubImage3D(Lt,vt,Dt,ce,Ve,It,yt,Et,Le,ai,De):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vt,Dt,ce,It,yt,Le,ai,De.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vt,Dt,ce,De.width,De.height,Le,De.data):U.texSubImage2D(U.TEXTURE_2D,vt,Dt,ce,It,yt,Le,ai,De);ut.pixelStorei(U.UNPACK_ROW_LENGTH,gi),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,ps),ut.pixelStorei(U.UNPACK_SKIP_ROWS,li),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,_a),vt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Lt),ut.unbindTexture()},this.initRenderTarget=function(A){Gt.get(A).__webglFramebuffer===void 0&&Zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Zt.setTextureCube(A,0):A.isData3DTexture?Zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Zt.setTexture2DArray(A,0):Zt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){z=0,k=0,Y=null,ut.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var ct=(s,t,e)=>s<t?t:s>e?e:s,en=(s,t,e)=>s+(t-s)*e,be=(s,t,e)=>{let i=ct((e-s)/(t-s),0,1);return i*i*(3-2*i)},Re=(s,t,e,i)=>en(s,t,1-Math.exp(-e*i)),Ec=s=>Math.atan2(Math.sin(s),Math.cos(s));function Vi(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Tc(s,t){let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function jo(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,o=n*n*(3-2*n),a=r*r*(3-2*r);return en(en(Tc(e,i),Tc(e+1,i),o),en(Tc(e,i+1),Tc(e+1,i+1),o),a)}function Nn(s,t,e=4){let i=0,n=.5;for(let r=0;r<e;r++)i+=n*jo(s,t),s=s*2.03+17.1,t=t*2.03+9.7,n*=.5;return i}function Ac(s){let t=Math.floor(s/60),e=Math.floor(s%60),i=Math.floor(s*100%100);return`${t}:${String(e).padStart(2,"0")}.${String(i).padStart(2,"0")}`}var Os=new C,am=new C;function Ku(s,t,e,i,n,r,o){Os.subVectors(t,s);let a=(e+i)*.995,l=ct(Os.length(),Math.abs(e-i)+.05,a);Os.normalize(),o.copy(s).addScaledVector(Os,l);let c=(e*e-i*i+l*l)/(2*l),h=Math.sqrt(Math.max(e*e-c*c,0));am.copy(n).addScaledVector(Os,-n.dot(Os)).normalize(),r.copy(s).addScaledVector(Os,c).addScaledVector(am,h)}var Qo=new C,Rc=class{constructor(t,e){this.racer=t,this.lane=(e-3.5)*2.2,this.want=this.lane,this.seed=e,this.think=e*.17,this.aggression=.35+e*37%60/100,this.hunger=1-e*3%8*.07,this.skill=.955+e*53%7*.0075}update(t,e,i,n){let r=this.racer,o=r.input;this.think-=t,this.think<=0&&(this.think=.35+Math.random()*.4,this.#n(e,n)),this.lane=Re(this.lane,this.want,1.4,t);let a=13+r.speed*.62;n.course.at(r.dist+a,this.lane,Qo);let l=Ec(Math.atan2(Qo.x-r.pos.x,Qo.z-r.pos.z)-Math.atan2(r.Z.x,r.Z.z));o.steer=Re(o.steer,ct(l*2.3-r.omega.y*.18,-1,1),9,t),o.throttle=Math.abs(l)>1.1?.55:1,o.brake=0;let{speed:c,wait:h,chase:u,reach:d,aim:f}=n.difficulty,p=r===i?0:i.dist-r.dist;r.power=this.skill*c*(1+ct((p+(r===i?0:f))/d*u*this.hunger,-h,u*this.hunger)),this.#t(t,i),o.boost=r.boost>25&&Math.abs(l)<.2&&(p>25||this.hunting)&&Math.sin(n.time*.7+this.seed*2)>.2}#t(t,e){let i=this.racer,n=i.attack;if(!n)return;let r=Qo.subVectors(e.pos,i.pos),o=Math.sign(r.dot(i.X))||1;if(n.wait-=t,!i.riding||!e.riding||r.length()>4.5){i.attack=null;return}n.wait<=0&&(i.attack=null,i.tryKick(o),i.kickCooldown=1.7+Math.random()*2)}#n(t,e){let i=this.racer,n=null,r=1e9;for(let a of t){if(a===i||!a.riding)continue;let l=a.dist-i.dist;if(l>-4&&l<16){let c=Math.abs(l)+Math.random()*6-(a.isPlayer?3:0);c<r&&(r=c,n=a)}}this.hunting=!!n&&Math.random()<this.aggression,this.want=ct(this.want+(Math.random()-.5)*5,-11,11);let o=e.world.ramps.find(a=>{let c=((a.s-i.dist)%e.course.length+e.course.length)%e.course.length;return c>20&&c<90});if(o&&this.seed%2===0&&(this.want=o.lane),n){let a=n.courseIndex,l=e.course.points[a],c=e.course.tangents[a],h=(n.pos.x-l.x)*c.z-(n.pos.z-l.z)*c.x,u=Math.sign(this.lane-h)||1;this.want=ct(h+u*(this.hunting?1.9:3.6),-13,13)}if(e.racing&&i.kickCooldown<=0&&!i.attack&&e.raceTime>5){let a=i.findTarget(t,0,2.7);if(a&&Math.random()<this.aggression*e.difficulty.aggression){if(a.isPlayer){a.attacker()||(i.attack={target:a,wait:e.difficulty.windup});return}i.tryKick(Math.sign(Qo.subVectors(a.pos,i.pos).dot(i.X))||1),i.kickCooldown=1.7+Math.random()*2}}}};var Ju=s=>`music/${encodeURIComponent(s)}`,mM=[8,16,32,64,128,256],gM=60,xM=200;function lm(s,t=.015){let e=null,i=t;for(let n of mM){let r=Math.round(n*60/s),o=n*60/r;r>=gM&&r<=xM&&Math.abs(o-s)<i&&(e={beats:n,seconds:o},i=Math.abs(o-s))}return e}function cm(s,t,e){let i=lm(t);if(!i)return null;let n=t*4/i.beats;return Math.ceil((s+e)/n)*n-s}function hm(s,t=.01,e=.1){let i=Array.from({length:s.numberOfChannels},(f,p)=>s.getChannelData(p)),n=f=>i.every(p=>Math.abs(p[f])<t),r=Math.min(Math.round(e*s.sampleRate),s.length>>2),o=0,a=s.length;for(;o<r&&n(o);)o++;for(;s.length-a<r&&n(a-1);)a--;let l=o/s.sampleRate,c=s.length/s.sampleRate,h=a/s.sampleRate-l,u=Math.min(lm(h)?.seconds??h,c),d=Math.min(l,c-u);return{from:d,to:d+u}}function um(s,t){let e=[...s];for(let i=e.length-1;i>0;i--){let n=Math.floor(Math.random()*(i+1));[e[i],e[n]]=[e[n],e[i]]}return e.length>1&&e[0]===t&&e.push(e.shift()),e}var dm=380,vM=1,yM=1.4,ju=class{#t=null;#n=0;#e=0;constructor(t,e,i){Object.assign(this,{ctx:t,out:e,buffer:i},hm(i))}get paused(){return!this.#t}async play(){if(this.#t)return;let t=this.#t=this.ctx.createBufferSource();Object.assign(t,{buffer:this.buffer,loop:!0,loopStart:this.from,loopEnd:this.to}),t.connect(this.out),this.#e=this.ctx.currentTime,t.start(0,this.from+this.#n)}get position(){return(this.#n+(this.#t?this.ctx.currentTime-this.#e:0))%(this.to-this.from)}nextBar(t){return this.#t?cm(this.position,this.to-this.from,t):null}pause(){this.#t&&(this.#n=this.position,this.#t.stop(),this.#t.disconnect(),this.#t=null)}},Cc=class{#t=Array.isArray(window.SURF_SONGS)?[...window.SURF_SONGS]:[];#n=[];#e=null;#i=null;#o=null;#a=null;#s=null;#r=null;#l=null;#c=null;#h=0;#u=!1;get ready(){return this.#t.length>0}start(t,e){if(!this.#e){this.#e=t;for(let i of["pointerup","keydown"])addEventListener(i,()=>{this.#u=!1});document.addEventListener("visibilitychange",()=>{document.hidden&&this.#s?.pause()}),location.protocol!=="file:"&&(this.#i=t.createGain(),this.#o=t.createBiquadFilter(),this.#a=t.createGain(),this.#o.type="lowpass",this.#o.frequency.value=t.sampleRate/2,this.#i.connect(this.#o).connect(this.#a).connect(t.destination),this.#a.connect(e)),this.setLevel(this.#h)}}newRace(){this.#s?.pause(),this.#s=null,this.#d(),!(!this.#e||!this.ready)&&(this.#n.length||(this.#n=um(this.#t,this.current)),this.#c=this.current,this.current=this.#n.shift(),this.#i?this.#f(this.current):this.#p(this.current))}#d(){if(this.#o){for(let t of[this.#o.frequency,this.#a.gain])t.cancelScheduledValues(0);this.#o.frequency.value=this.#e.sampleRate/2,this.#a.gain.value=1}}finish(){let t=this.#s?.nextBar?.(vM)??yM;if(!this.#o)return t;let e=this.#e.currentTime,i=this.#e.sampleRate/2,{frequency:n}=this.#o,{gain:r}=this.#a;return this.#d(),n.setValueAtTime(i,e),n.exponentialRampToValueAtTime(dm,e+.3),n.setValueAtTime(dm,e+t-.6),n.exponentialRampToValueAtTime(1500,e+t-.02),n.setValueAtTime(i,e+t),r.setValueAtTime(1,e),r.linearRampToValueAtTime(.8,e+.3),r.setValueAtTime(.8,e+t-.12),r.linearRampToValueAtTime(.3,e+t-.02),r.setValueAtTime(1.35,e+t),r.linearRampToValueAtTime(1.15,e+t+3),t+(this.#e.outputLatency||0)}async#f(t){let e=this.#l?.name===t?this.#l:{name:t};this.#l=e;try{if(!e.buffer){let i=await fetch(Ju(t));if(!i.ok)throw new Error("Song not found");e.buffer=await this.#e.decodeAudioData(await i.arrayBuffer())}}catch{this.#l===e&&!this.#s&&this.#p(t);return}this.#l===e&&!this.#s&&(this.#s=new ju(this.#e,this.#i,e.buffer))}#p(t){this.#r||(this.#r=Object.assign(new Audio,{loop:!0,onerror:()=>this.#m()}),this.#i&&this.#e.createMediaElementSource(this.#r).connect(this.#i)),this.#s=this.#r,this.#r.src=Ju(t),this.setLevel(this.#h)}setLevel(t){this.#h=t,this.#i?this.#i.gain.value=t:this.#r&&(this.#r.volume=t)}play(t){!this.#s||!this.ready||t===!this.#s.paused||(t?!this.#u&&!document.hidden&&this.#s.play().catch(e=>{e.name==="NotAllowedError"&&(this.#u=!0)}):this.#s.pause())}#m(){if(this.#s!==this.#r)return;let t=this.current;console.warn(`Song skipped: ${t}`),this.#t=this.#t.filter(e=>e!==t),this.#n=this.#n.filter(e=>e!==t),this.current=this.#c,this.newRace()}};var _M=.68,fm=.3,pm=[.03,.036],MM=220,mm=[2.2,.5],Pc=class{constructor(){this.muted=!1,this.musicOn=!0,this.volume=.7,this.musicVolume=1,this.songs=new Cc}setLevels(t,e){this.volume=t,this.musicVolume=e,this.musicGain&&(this.musicGain.gain.value=fm*e),this.setMuted(this.muted)}start(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:this.volume;let i=e.createDynamicsCompressor();this.master.connect(i).connect(e.destination),this.effects=e.createGain(),this.duck=e.createGain();let n=[.54,1.31].map(u=>{let d=e.createBiquadFilter();return d.type="highpass",d.frequency.value=MM,d.Q.value=20*Math.log10(u),d});this.effects.connect(n[0]).connect(n[1]).connect(this.duck).connect(this.master);let r=this.#t(),o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=o.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=Math.random()*2-1;this.noise=o,this.engineGain=e.createGain(),this.engineGain.gain.value=0,this.engineFilter=e.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.Q.value=3;let l=e.createWaveShaper(),c=new Float32Array(257);for(let u=0;u<257;u++)c[u]=Math.tanh((u/128-1)*2.4);l.curve=c,this.osc=[["sawtooth",1,.3],["sawtooth",1.505,.16],["square",.5,.26]].map(([u,d,f])=>{let p=e.createOscillator(),v=e.createGain();return p.type=u,v.gain.value=f,p.connect(v).connect(l),p.start(),{o:p,ratio:d}}),l.connect(this.engineFilter).connect(this.engineGain).connect(this.effects);let h=(u,d,f)=>{let p=e.createBufferSource(),v=e.createBiquadFilter(),m=e.createGain();return p.buffer=o,p.loop=!0,v.type=u,v.frequency.value=d,v.Q.value=f,m.gain.value=0,p.connect(v).connect(m).connect(this.effects),p.start(),{f:v,g:m}};this.wash=h("bandpass",900,.5),this.sea=h("lowpass",420,.3),this.sea.g.gain.value=.09,this.musicGain=e.createGain(),this.musicGain.gain.value=fm*this.musicVolume,this.musicGain.connect(this.master),this.musicGain.connect(r),this.stepIndex=0,this.nextStep=e.currentTime+.1,this.songs.start(e,r)}#t(){let t=this.ctx,e=r=>{let o=t.createWaveShaper();return o.curve=Float32Array.from({length:1025},(a,l)=>r(Math.abs(l/512-1))),o},[i,n]=[150,14].map(r=>{let o=t.createBiquadFilter();return o.type="lowpass",o.frequency.value=r,o});return i.connect(e(r=>r)).connect(n).connect(e(r=>-Math.min(r*mm[0],mm[1]))).connect(this.duck.gain),i}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:this.volume),this.songs.setLevel(t?0:this.volume*this.musicVolume*_M)}engine(t,e,i,n){if(!this.ctx)return;let r=this.ctx.currentTime,o=e*(i>.1?1:1.35),a=42+ct(Math.abs(t)/32,0,1.4)*74+o*34+(n?22:0);this.osc.forEach(({o:l,ratio:c})=>l.frequency.setTargetAtTime(a*c,r,.07)),this.engineFilter.frequency.setTargetAtTime(260+o*1300+Math.abs(t)*22,r,.08),this.engineGain.gain.setTargetAtTime(pm[0]+e*pm[1],r,.08),this.wash.g.gain.setTargetAtTime(ct(Math.abs(t)/34,0,1)*.13*i,r,.05),this.wash.f.frequency.setTargetAtTime(600+Math.abs(t)*38,r,.1)}#n(t,e,i,n="lowpass",r=.3){if(!this.ctx)return;let o=this.ctx,a=o.currentTime,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain();l.buffer=this.noise,c.type=n,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(t*r,a+e),h.gain.setValueAtTime(i,a),h.gain.exponentialRampToValueAtTime(.001,a+e),l.connect(c).connect(h).connect(this.effects),l.start(a,Math.random()),l.stop(a+e)}#e(t,e,i,n="sine",r=t,o=0,a=this.effects){if(!this.ctx)return;let l=this.ctx,c=o||l.currentTime,h=l.createOscillator(),u=l.createGain();h.type=n,h.frequency.setValueAtTime(t,c),h.frequency.exponentialRampToValueAtTime(r,c+e),u.gain.setValueAtTime(i,c),u.gain.exponentialRampToValueAtTime(.001,c+e),h.connect(u).connect(a),h.start(c),h.stop(c+e)}splash(t){this.#n(1500+t*900,.35+t*.5,.35*t,"lowpass",.2)}hit(t=1){this.#e(560,.13,.42*t,"triangle",240),this.#n(2600,.09,.55*t,"bandpass",.4)}bump(t=1){this.#e(380,.09,.3*t,"triangle",230),this.#n(1300,.1,.35*t)}pickup(){[880,1320,1760].forEach((t,e)=>setTimeout(()=>this.#e(t,.14,.16,"triangle"),e*45))}whoosh(){this.#n(500,.2,.25,"bandpass",3.5)}ko(){[523,659,784,1047].forEach((t,e)=>setTimeout(()=>this.#e(t,.22,.2,"square"),e*65))}finish(){this.#e(900,1.1,.22,"triangle",240),this.#n(3800,1.1,.4,"lowpass",.05)}slam(){this.#e(620,.45,.4,"triangle",230),this.#n(5200,1.5,.35,"highpass",.7),this.#n(900,.25,.6)}warn(){this.#n(5200,.07,.4,"bandpass",.9),setTimeout(()=>this.#n(6400,.07,.4,"bandpass",.9),90)}release(t){this.#n(700,t?.55:.3,t?.5:.3,"bandpass",5)}beep(t){this.#e(t?1046:523,t?.7:.2,.3,"square")}music(t){if(!this.ctx)return;let e=this.ctx,i=60/164/2;for(this.nextStep<e.currentTime-.3&&(this.nextStep=e.currentTime+.05);this.nextStep<e.currentTime+.12;){let n=this.stepIndex++,r=this.nextStep,o=n%8,a=Math.floor(n/8)%16;if(this.nextStep+=i,!t||!this.musicOn||this.songs.ready)continue;let l=[40,40,45,40,43,45,40,47,40,40,45,40,48,47,43,40][a],c=d=>440*Math.pow(2,(d-69)/12),h=this.musicGain;(o===0||o===3||o===4)&&this.#e(130,.16,1,"sine",45,r,h),(o===2||o===6||o===5)&&this.#i(r,.13,.55,1700),this.#i(r,.035,o%2?.16:.28,7500),this.#e(c(l+[0,0,7,0,10,7,12,7][o]-12),i*.95,.75,"triangle",c(l+[0,0,7,0,10,7,12,7][o]-12),r,h);let u=[12,12,15,17,19,17,15,12,10,12,15,12,19,22,19,15][(n+a*3)%16];if(a%8>1)for(let d of[0,.5])this.#e(c(l+u+12),i*.45,.17,"sawtooth",c(l+u+12),r+d*i,h)}}#i(t,e,i,n){let r=this.ctx,o=r.createBufferSource(),a=r.createBiquadFilter(),l=r.createGain();o.buffer=this.noise,a.type="highpass",a.frequency.value=n,l.gain.setValueAtTime(i,t),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(a).connect(l).connect(this.musicGain),o.start(t,Math.random()),o.stop(t+e)}};var gm={Lap:"Vuelta",Time:"Tiempo","Knocked off":"Derribos",Kick:"Patada",Counter:"Contra",Drift:"Derrape",Boost:"Turbo",Balance:"Equilibrio",Brake:"Freno",Go:"Gas",YOU:"T\xDA",Pause:"Pausa",Steering:"Direcci\xF3n","Climbing back on":"Volviendo a subir","Wrong way":"Sentido contrario","Off course":"Fuera de la pista","Shortcut. Back to where you left":"Atajo. Vuelves a donde saliste","GO!":"\xA1YA!","Final lap":"\xDAltima vuelta","Lap {0}":"Vuelta {0}","You take the lead":"Vas en cabeza",Perfect:"Perfecta","Countered!":"\xA1Contraataque!","{0} is in the water":"{0} est\xE1 en el agua","{0} got you. Get even for extra boost":"{0} te derrib\xF3. V\xE9ngate y gana m\xE1s turbo",Wipeout:"Al agua","{0} countered you":"{0} contraatac\xF3","{0} dodged. Kick when level":"{0} esquiv\xF3. Patea cuando vayan a la par","Held too long":"Demasiado tiempo",Dodged:"Esquiv\xF3","Tilt is blocked, use the arrows":"La inclinaci\xF3n est\xE1 bloqueada, usa las flechas","{0} ms, slowest {1} ms":"{0} ms, el m\xE1s lento {1} ms","Perfect kick":"Patada perfecta","Knock-off":"Derribo",Payback:"Venganza",Dodge:"Esquiva","Close pass":"Pase rozando","Buoy shave":"Roce de boya","Boost cell":"Celda de turbo","Sky cell":"Celda a\xE9rea","Big air":"Gran salto",Slipstream:"Rebufo","Perfect drift":"Derrape perfecto","Island Bay":"Bah\xEDa de las Islas","Canal City":"Ciudad de los Canales","Next stop: {0}\u2026":"Pr\xF3xima parada: {0}\u2026","Filling the ocean\u2026":"Llenando el oc\xE9ano\u2026","Surf Rage needs WebGL 2. Turn on hardware acceleration in your browser settings, then reload.":"Surf Rage necesita WebGL 2. Activa la aceleraci\xF3n por hardware en los ajustes del navegador y recarga la p\xE1gina.","Eight water bikes, three laps, no rules. Kick your rivals into the sea and cross the line first.":"Ocho motos de agua, tres vueltas, ninguna regla. Tira a tus rivales al mar a patadas y cruza la meta primero.","Tilt the phone to steer.":"Inclina el tel\xE9fono para girar.","Hold Go to ride.":"Mant\xE9n Gas para avanzar.","Kick hits the nearest rival.":"Patada golpea al rival m\xE1s cercano.","Tap Go twice and hold to boost.":"Toca Gas dos veces y mant\xE9n para usar el turbo.","Hold Boost to spend what you earn.":"Mant\xE9n Turbo para gastar lo que ganas.","2 taps: Boost":"2 toques: Turbo","Your colours":"Tus colores","Your rider":"Tu piloto",Woman:"Mujer",Man:"Hombre",Rivals:"Rivales",Easy:"F\xE1cil",Normal:"Normal",Hard:"Dif\xEDcil","Start race":"Correr","Race friends":"Con amigos",Settings:"Ajustes",Ride:"Conducir","Kick left, right":"Patada izq., der.","Kick nearest":"Patada al rival",Space:"Espacio","Camera, FPS":"C\xE1mara, FPS","Change look":"Cambiar imagen","Sound, music":"Sonido, m\xFAsica",Language:"Idioma","Phone controls":"Controles del tel\xE9fono",Look:"Imagen","The film looks have natural colours, haze and a little grain. N64 has simple graphics of its own, whatever the quality.":"Las im\xE1genes de cine tienen colores naturales, bruma y un poco de grano. N64 usa sus propios gr\xE1ficos sencillos, sea cual sea la calidad.","Adjusting\u2026":"Ajustando\u2026","Sharpness {0}%":"Nitidez {0} %",Quality:"Calidad","Auto lowers quality until the race runs smoothly. Ultra and Extreme are for a dedicated graphics card.":"Auto baja la calidad hasta que la carrera va fluida. Ultra y Extrema son para tarjetas gr\xE1ficas dedicadas.",Graphics:"Gr\xE1ficos","Effects and display":"Efectos y pantalla","Uses the nearest rate that fits your screen evenly. Lower keeps a phone cooler.":"Usa la velocidad m\xE1s cercana que encaja con tu pantalla. M\xE1s baja calienta menos el tel\xE9fono.","Camera and sound":"C\xE1mara y sonido",Done:"Listo",Bright:"Brillante","Film day":"Cine de d\xEDa","Film sunset":"Cine al atardecer",Auto:"Auto",Off:"No",Lowest:"M\xEDnima",Low:"Baja",Medium:"Media",High:"Alta",Ultra:"Ultra",Extreme:"Extrema",Resolution:"Resoluci\xF3n","100% (native)":"100% (nativa)",Antialiasing:"Suavizado de bordes","Water reflections":"Reflejos del agua","Wave detail":"Detalle de las olas","Bikes and riders":"Motos y pilotos",Shadows:"Sombras",Spray:"Salpicaduras","Plants and rocks":"Plantas y rocas",Glow:"Resplandor","Water on the lens":"Agua en la lente","Speed blur":"Desenfoque de velocidad","Camera shake":"Vibraci\xF3n de la c\xE1mara","Hold frame rate":"Mantener los fps","FPS counter":"Contador de FPS","Frame limit":"L\xEDmite de fps","No limit":"Sin l\xEDmite","Left and right buttons":"Botones de flechas",Joystick:"Joystick","Tilt the phone":"Inclinar el tel\xE9fono",Speed:"Velocidad","Hold Go to ride":"Mantener Gas","Rides by itself":"Avanza sola","Field of view":"Campo de visi\xF3n",Volume:"Volumen",Music:"M\xFAsica","Tilt for full turn":"Inclinaci\xF3n para giro total","Getting the tracks ready\u2026":"Preparando las pistas\u2026","Connecting\u2026":"Conectando\u2026",Ready:"Listo","Not ready":"No listo",Racing:"En carrera",Cancel:"Cancelar",You:"T\xFA","{0} of {1} riders":"{0} de {1} pilotos","Your nickname":"Tu apodo","Send your friends this link:":"Env\xEDa este enlace a tus amigos:","On the other devices, join the same Wi-Fi and open:":"En los otros dispositivos, con\xE9ctate al mismo Wi-Fi y abre:","Press Ready when everyone you are waiting for is here.":"Pulsa Listo cuando est\xE9n todos los que esperas.","Waiting for the others\u2026":"Esperando a los dem\xE1s\u2026","The race starts in {0} s.":"La carrera empieza en {0} s.","Turn voice on":"Activar voz","Turn voice off":"Quitar voz","Allow the microphone\u2026":"Permite el micr\xF3fono\u2026",Mute:"Silenciar",Unmute:"Activar micr\xF3fono","No microphone. Allow it in the browser":"Sin micr\xF3fono. Perm\xEDtelo en el navegador","No voice connection with {0}. Another network may help.":"Sin conexi\xF3n de voz con {0}. Prueba con otra red.","Everyone here with voice on hears you. In the race, only those close by. Headphones prevent echo.":"Te oyen todos los que tienen la voz activada. En la carrera, solo los que est\xE1n cerca. Con auriculares no hay eco.","Talk to your friends, louder the closer you ride. Your microphone is off.":"Habla con tus amigos: se oye m\xE1s fuerte cuanto m\xE1s cerca van. Tu micr\xF3fono est\xE1 apagado.","Everyone is ready. Here we go!":"Todos listos. \xA1All\xE1 vamos!","Waiting for the current race to end.":"Esperando a que termine la carrera actual.","Four riders are already here. Try again later.":"Ya hay cuatro pilotos. Int\xE9ntalo m\xE1s tarde.","The race server stopped answering.":"El servidor de la carrera dej\xF3 de responder.",'This needs the race server. Run "npm run friends" in the game folder, then open the address it prints on every device.':'Esto necesita el servidor de carreras. Ejecuta "npm run friends" en la carpeta del juego y abre en cada dispositivo la direcci\xF3n que muestra.',"{0} left. The computer takes over":"{0} se fue. Sigue la computadora","Connection lost. The computer takes over":"Conexi\xF3n perdida. Sigue la computadora","Added delay, for testing":"Retraso a\xF1adido, para pruebas",None:"Nada",Rough:"Mala red","Milliseconds added to every reply, for every rider. Rough adds sudden stalls, like a weak phone signal.":"Milisegundos a\xF1adidos a cada respuesta, para todos los pilotos. Mala red a\xF1ade cortes repentinos, como una se\xF1al d\xE9bil.","Back to menu":"Volver al men\xFA",Finish:"Meta","Race again":"Otra vez",Results:"Resultados",Menu:"Men\xFA","You won":"\xA1Ganaste!","You finished {0}":"Terminaste {0}","{0} knocked off":"Derribos: {0}","On the podium":"En el podio","of {0} riders":"de {0} pilotos","Still racing":"En carrera",Paused:"Pausa",Resume:"Seguir","Quit race":"Salir","Ways to earn boost":"C\xF3mo ganar turbo","Kick rivals, and knock them off for more":"Patea a los rivales, y derr\xEDbalos para ganar m\xE1s","Get even with whoever hit you last":"V\xE9ngate del \xFAltimo que te golpe\xF3","Kick when level with a rival: the Kick sign turns gold":"Patea cuando vayas a la par de un rival: Patada se pone dorada","Counter: kick back when the sign turns red":"Contra: devuelve la patada cuando la se\xF1al se pone roja","Drift: hold a hard turn, and steer out while the circle is gold":"Derrape: mant\xE9n un giro fuerte y endereza cuando el c\xEDrculo est\xE9 dorado","Dodge a kick or pass a rival closely":"Esquiva una patada o adelanta rozando a un rival","Ride in a rival\u2019s slipstream":"Aprovecha el rebufo de un rival","Jump high, skim past buoys":"Salta alto, pasa rozando las boyas","Collect glowing cells, on the water and in the air":"Recoge celdas brillantes, en el agua y en el aire","Mix different moves quickly for up to double":"Combina jugadas distintas deprisa para ganar hasta el doble"};var Qu={en:"English",es:"Espa\xF1ol"},Ic={en:{},es:gm},Ir=new WeakMap,td=Ic.en;function kt(s,...t){return(td[s]??s).replace(/\{(\d)\}/g,(e,i)=>t[i])}var Lc=s=>td===Ic.en?["th","st","nd","rd"][s]||"th":"\xBA";function ed(s){td=Ic[s]||Ic.en,document.documentElement.lang=s,SM()}function SM(){let s=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t=s.nextNode();t;t=s.nextNode()){if(!t.data.trim()||t.parentNode.nodeName==="SCRIPT")continue;Ir.has(t)||Ir.set(t,t.data);let e=Ir.get(t),i=e.trim(),n=e.replace(i,()=>kt(i));t.data!==n&&(t.data=n)}for(let t of document.querySelectorAll("[aria-label]"))Ir.has(t)||Ir.set(t,t.ariaLabel),t.ariaLabel=kt(Ir.get(t))}function we(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=xm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let p=xm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function xm(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?di:h.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Je(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var _m=new Float64Array(1),vm=new Int32Array(_m.buffer);function Mm(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e=s.getIndex(),i=Object.values(s.attributes),n=0;for(let _ of i)n+=_.itemSize;let r=i.length>0?i[0].count:0,o=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,h=new Float64Array(r*n),u=0;for(let _ of i){let g=_.itemSize;for(let S=0;S<r;S++)for(let T=0;T<g;T++){let E=Math.trunc(_.getComponent(S,T)*l+c)+0;h[S*n+u+T]=E===E?E:.5}u+=g}let d=1;for(;d<r*2;)d<<=1;let f=d-1,p=new Uint32Array(d).fill(4294967295),v=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),x=new Uint32Array(o),y=0;for(let _=0;_<o;_++){let g=e?e.getX(_):_,S=v[g];if(S===4294967295){let T=g*n,E=-2128831035;for(let L=0;L<n;L++)_m[0]=h[T+L],E^=vm[0]^vm[1],E=Math.imul(E,2654435761),E^=E>>>16;E=Math.imul(E,2246822507),E^=E>>>13,E=Math.imul(E,3266489909),E^=E>>>16;let I=E&f;for(;;){let L=p[I];if(L===4294967295){m[y]=g,S=y++,p[I]=g;break}let D=L*n,O=!0;for(let B=0;B<n;B++)if(h[D+B]!==h[T+B]){O=!1;break}if(O){S=v[L];break}I=I+1&f}v[g]=S}x[_]=S}let w=m.subarray(0,y),M=new Map,R=s.clone();for(let _ in s.attributes)R.setAttribute(_,ym(s.attributes[_],w,M));for(let _ in s.morphAttributes)R.morphAttributes[_]=s.morphAttributes[_].map(g=>ym(g,w,M));return R.setIndex(y>65535?new ws(x.buffer,1):new bs(x,1)),R}function ym(s,t,e=new Map){let i=s.isInterleavedBufferAttribute,n=i?s.data:s,r=i?n.stride:s.itemSize,o=i?e.get(n):void 0;if(o===void 0){let l=new n.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=n.array[t[c]*r+h];o=i?new n.constructor(l,r,n.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),o.setUsage(n.usage),i&&e.set(n,o)}let a=i?new s.constructor(o,s.itemSize,s.offset,s.normalized):o;return a.name=s.name,i||(a.gpuType=s.gpuType),a}var Sm={kick:[12,"Kick"],perfect:[20,"Perfect kick"],counter:[24,"Counter"],ko:[32,"Knock-off"],payback:[22,"Payback"],dodge:[15,"Dodge"],pass:[9,"Close pass"],buoy:[7,"Buoy shave"],cell:[16,"Boost cell"],skyCell:[26,"Sky cell"],air:[0,"Big air"],draft:[5,"Slipstream"],drift:[7,"Drift"],perfectDrift:[14,"Perfect drift"]},bM=5,wM=12,TM=[[19,4],[33,9.5]],bm={water:[2.1,2],sky:[2.4,2.4]},Lr=new C,Dc=class{constructor(t){this.game=t,this.reset()}reset(){this.chain=[],this.comboLeft=0,this.draftTime=0,this.grudge=null,this.rivals=new Map,this.buoyWait=0,this.touched=0}earn(t,e=Sm[t][0]){let i=this.game.player;if(this.game.state!=="race")return;this.chain.includes(t)||(this.chain.push(t),this.comboLeft=bM);let n=Math.min(1+(this.chain.length-1)*.25,2),r=Math.round(e*n);i.boost=Math.min(i.boost+r,100),this.game.hud.earned(kt(Sm[t][1]),r,n)}onEvent(t){let e=this.game.player;if(t.type==="hit")t.racer===e&&this.earn(t.grade==="perfect"?"perfect":"kick"),t.target===e&&(this.grudge=t.racer);else if(t.type==="counter")t.racer===e?this.earn("counter"):t.target===e&&(this.grudge=t.racer);else if(t.type==="drift")this.earn(t.full?"perfectDrift":"drift");else if(t.type==="ko"&&t.racer===e)this.earn("ko"),this.grudge===t.target&&(this.earn("payback"),this.grudge=null);else if(t.type==="ko"&&t.target===e&&t.racer)this.grudge=t.racer;else if(t.type==="miss"&&t.racer!==e&&e.riding){Lr.subVectors(e.pos,t.racer.pos);let i=Lr.dot(t.racer.X)*t.side;i>0&&i<4.2&&Math.abs(Lr.dot(t.racer.Z))<3.2&&this.earn("dodge")}else(t.type==="bump"||t.type==="buoy")&&(t.racer===e||t.target===e)&&(this.touched=.7)}update(t){let{player:e,racers:i,world:n}=this.game;if(this.comboLeft-=t,this.buoyWait-=t,this.touched-=t,this.comboLeft<=0&&(this.chain.length=0),this.game.state!=="race"||!e.riding){this.draftTime=0;return}let r=!1;for(let o of i){if(o===e)continue;Lr.subVectors(o.pos,e.pos);let a=Lr.dot(e.Z),l=Math.abs(Lr.dot(e.X)),c=this.rivals.get(o)||{ahead:a,wait:0};a>2.5&&a<13&&l<1.9&&e.speed>14&&o.speed>12&&(r=!0),c.wait-=t,c.ahead>0&&a<=0&&l<2.6&&e.speed-o.speed>1.5&&o.riding&&c.wait<=0&&this.touched<=0&&(this.earn("pass"),c.wait=5),c.ahead=a,this.rivals.set(o,c)}if(this.draftTime=r?this.draftTime+t:0,this.draftTime>.7&&(this.draftTime-=.7,this.earn("draft")),this.buoyWait<=0&&this.touched<=0&&e.speed>15)for(let o of n.buoys){let a=o.x+o.ox-e.pos.x,l=o.z+o.oz-e.pos.z;if(!(a*a+l*l>7.5||a*e.Z.x+l*e.Z.z>0)){this.earn("buoy"),this.buoyWait=2;break}}}},Nc=class{constructor(t,e,i,n,r){this.ocean=i,this.cells=[];let o=(l,c,h)=>{let u=e.at(l,c);this.cells.push({x:u.x,z:u.z,lift:h,y:0,wait:0,size:1})};for(let[l,c,h]of r)for(let u=0;u<4;u++)o(l*e.length+u*13,c+u*h,0);for(let l of n)for(let[c,h]of TM)this.cells.push({x:l.x+l.tx*c,z:l.z+l.tz*c,lift:h,y:0,wait:0,size:1});let a=we([new Lo(.42).scale(.75,1.35,.75).toNonIndexed(),new Rs(.82,.085,6,24).toNonIndexed()]);this.mesh=new Ki(a,new Ee({color:"#ffe23d",emissive:"#ffb300",emissiveIntensity:1.5,roughness:.25}),this.cells.length),this.mesh.frustumCulled=!1,this.object=new Ge,t.add(this.mesh)}update(t,e,i,n){this.cells.forEach((r,o)=>{r.wait=Math.max(r.wait-e,0),r.y=this.ocean.height(r.x,r.z,t)+1.15+r.lift+Math.sin(t*2+o)*.12;let a=i.pos.y+.7-r.y,[l,c]=r.lift?bm.sky:bm.water;r.wait===0&&i.riding&&(i.pos.x-r.x)**2+(i.pos.z-r.z)**2<l*l&&Math.abs(a)<c&&(r.wait=wM,n(r)),r.size+=((r.wait>0?0:1)-r.size)*Math.min(e*9,1);let h=this.object;h.position.set(r.x,r.y,r.z),h.rotation.y=t*1.8+o,h.scale.setScalar(Math.max(r.size,.001)*(r.lift?1.3:1)),h.updateMatrix(),this.mesh.setMatrixAt(o,h.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}reset(){for(let t of this.cells)t.wait=0}};function id(s,t=8){let e=[];return s.forEach(([i,n,r],o)=>{let[a,l]=s.at(o-1),[c,h]=s[(o+1)%s.length],u=Math.atan2(n-l,i-a),d=Math.atan2(h-n,c-i),f=Math.atan2(Math.sin(d-u),Math.cos(d-u));if(!r||Math.abs(f)<.01){e.push([i,n]);return}let p=Math.sign(f),v=r*Math.tan(Math.abs(f)/2),m=Math.max(Math.round(r*Math.abs(f)/t),2),x=i-Math.cos(u)*v-Math.sin(u)*r*p,y=n-Math.sin(u)*v+Math.cos(u)*r*p;for(let w=0;w<=m;w++){let M=u+f*w/m;e.push([x+Math.sin(M)*r*p,y-Math.cos(M)*r*p])}}),e}var Bs=[{name:"Island Bay",points:id([[0,-262,0],[225,-262,38],[248,-132,32],[140,-74,32],[192,44,34],[-45,150,34],[-72,38,32],[-245,5,36],[-218,-160,60],[-140,-262,60]]),ramps:[[.055,5],[.43,-5],[.64,5],[.945,-4]],cells:[[.17,-7,3],[.325,6,-3],[.49,-2,4],[.565,7,-4],[.76,-8,3],[.845,5,-3]],islands:[[30,-110,130,34],[205,115,100,32],[-20,330,130,44],[-160,-60,120,52],[430,-270,150,70],[-30,-430,150,42],[-420,200,170,85],[340,330,170,62],[-210,400,140,48],[420,20,110,38],[-470,-200,150,66],[170,-430,100,30]],balloons:[[60,62,-60],[-160,85,20],[260,95,190],[-330,75,-210],[90,110,260],[380,80,-140],[-60,120,-330]]},{name:"Canal City",city:!0,points:id([[0,-250,0],[225,-250,38],[225,-112,32],[118,-112,32],[118,28,32],[-20,62,32],[-20,188,34],[-242,188,40],[-230,-70,60],[-140,-250,34]]),ramps:[[.045,-5],[.69,-4],[.815,5],[.955,-4]],cells:[[.165,7,-4],[.24,-7,3],[.39,5,-3],[.485,-6,4],[.545,6,-3],[.64,-4,3]],islands:[],bridges:[.18,.325,.48,.58],bay:[40,-520,235],wheel:[345,-262],balloons:[[120,150,-90],[-330,170,60],[330,160,160],[-60,190,330]]}],ns=19;function nd(s,t=Bs.length){let[e,i]=s.slice(-2),n=Math.floor(Math.random()*t);return n===e&&n===i?(n+1)%t:n}var wm=s=>ct((1-s)/.45,0,1),Fc=new C;function Uc(s,t){return Fc.copy(s).project(t),Fc.z>1?null:[(Fc.x+1)*innerWidth/2,(1-Fc.y)*innerHeight/2]}function Tm(s,t){let e=Math.tan(s*Math.PI/360)*(1+.38*t);return Math.min(Math.atan(e)*360/Math.PI,Math.max(s,100))}var ta=()=>navigator.maxTouchPoints>0&&matchMedia("(hover: none) and (pointer: coarse)").matches;function Em(s,t,e){let i=Math.PI/180,n=s*i,r=t*i,o=e*i,a=-Math.cos(n)*Math.sin(r),l=Math.sin(n);return Math.asin(Math.min(Math.max(a*Math.cos(o)-l*Math.sin(o),-1),1))/i}var Am=()=>screen.orientation?.angle??window.orientation??0;async function Rm(s){try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),s?await screen.orientation?.lock?.(innerHeight>innerWidth?"portrait":"landscape"):screen.orientation?.unlock?.()}catch{}}var Cm=(s=14)=>new Promise(t=>{let e=[],i=0,n=()=>t(e.length>4?e.sort((a,l)=>a-l)[e.length>>1]:1e3/60),r=setTimeout(n,600),o=a=>{i&&e.push(a-i),i=a,e.length<s?requestAnimationFrame(o):(clearTimeout(r),n())};requestAnimationFrame(o)});var EM={0:0,60:10,40:21.5,30:29},sd=s=>EM[s]??0,Pm=(s,t)=>t*Math.max(Math.ceil(sd(s)/t),1);function ss(s){try{return JSON.parse(localStorage.getItem(s))||{}}catch{return{}}}function rs(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}var Im={perfect:.55,fair:1.35},rd={perfect:1.4,counter:1.4,fair:.75,poor:.4},Nm=24,Oc=s=>Math.abs(s)<Im.perfect?"perfect":Math.abs(s)<Im.fair?"fair":"poor",yn={slide:.25,full:.85,lost:1.7},Lm=.4,Dm=[.35,1.05],Bc=s=>Math.min(Math.max((s-yn.slide)/(yn.full-yn.slide),0),1),Fm=s=>s>yn.lost-.3?"late":s>=yn.full?"full":"charging",Um=s=>s<Lm?0:s<1?Dm[0]+(s-Lm)*.4:Dm[1];var Om=[12,150],od=8,ge=s=>document.getElementById(s),kc=class{#t=new C;constructor(){this.map=ge("map"),this.g=this.map.getContext("2d"),this.bases=new Map,this.cache={},this.tags=[]}refresh(){this.cache={}}setTrack(t,e){this.course=t,this.bases.has(t)||this.bases.set(t,this.#e(e)),this.base=this.bases.get(t)}#n(t,e){let i=this.map.width/840;return[this.map.width/2-(t+10)*i,this.map.height/2-(e-30)*i]}#e(t){let e=document.createElement("canvas"),i=e.width=e.height=this.map.width,n=e.getContext("2d"),r=n.createImageData(i,i),o=840/i;for(let a=0,l=0;a<i;a++)for(let c=0;c<i;c++,l+=4){let h=t.heightAt((i/2-c)*o-10,(i/2-a)*o+30),u=t.track.city&&h>0?[158,172,186,235]:h>4?[92,200,84,235]:h>0?[255,224,150,235]:[0,60,90,0];r.data.set(u,l)}n.putImageData(r,0,0),n.lineJoin="round";for(let[a,l]of[[11,"rgba(6,24,38,.55)"],[6,"#fff"]])n.beginPath(),n.lineWidth=a,n.strokeStyle=l,this.course.points.forEach((c,h)=>{h%6===0&&n[h?"lineTo":"moveTo"](...this.#n(c.x,c.z))}),n.closePath(),n.stroke();return e}#i(t,e){this.cache[t]!==e&&(this.cache[t]=e,ge(t).textContent=e)}#o(t,e){let i=Math.round(Math.max(e,0)*2)/200;this.cache[t]!==i&&(this.cache[t]=i,ge(t).style.transform=`scaleX(${i})`)}update(t){let e=t.player,i=t.order;this.#i("pos",String(i.indexOf(e)+1)),this.#i("posOf",`${Lc(i.indexOf(e)+1)} / ${i.length}`),this.#i("lap",`${Math.min(e.lap,t.laps)}/${t.laps}`),this.#i("time",Ac(t.raceTime).slice(0,-1)),this.#i("speed",String(Math.round(Math.abs(e.speed)*3.6))),this.#o("boost",e.boost),this.#o("balance",e.balance),ge("balanceRow").classList.toggle("danger",e.balance<40),this.#i("kos",String(e.kos));let n=t.state!=="race"?"":e.state==="fallen"?"Climbing back on":e.wrongWay?"Wrong way":"";this.#i("warn",kt(n));let r=e.offCourseLeft,o=ge("offCourse");o.classList.toggle("on",r!==null&&!n),r!==null&&(o.classList.toggle("late",r<1/3),ge("offCourseFill").style.strokeDashoffset=(1-r).toFixed(3));let a=t.state==="race"&&e.riding&&e.findTarget(t.racers,1),l=t.state==="race"&&e.riding&&e.findTarget(t.racers,-1),c=m=>!!m&&Oc(m.pos.clone().sub(e.pos).dot(e.Z))==="perfect",h=t.state==="race"&&e.riding?e.attacker():null,u=h?e.sideOf(h):0,d=e.kickCooldown<=0,f=m=>kt(m?"Counter":"Kick");for(let[m,x,y]of[["kickL",a,1],["kickR",l,-1]]){let{classList:w}=ge(m);w.toggle("on",!!x||u===y),w.toggle("level",d&&!u&&c(x)),w.toggle("threat",u===y)}let p=ge("touchKick").classList;p.toggle("ready",!!(a||l||u)),p.toggle("level",d&&!u&&c(e.findTarget(t.racers,0))),p.toggle("threat",!!u),this.#i("touchKick",f(u)),this.#i("kickTextL",f(u===1)),this.#i("kickTextR",f(u===-1));for(let m of["touchBoost","touchGo"])ge(m).classList.toggle("ready",e.boost>od);this.tick=(this.tick||0)+1,this.tick%4===0&&this.#r(t);let v=i.map(m=>m.index+m.color+m.name).join();this.tick%12===0&&this.cache.board!==v&&(this.cache.board=v,ge("board").replaceChildren(...i.map((m,x)=>{let y=document.createElement("li"),w=document.createElement("i");return w.style.background=m.color,y.className=m.isPlayer?"me":"",y.append(`${x+1}`,w,m.isPlayer?kt("YOU"):m.name),y})))}setTags(t){this.tags=t.map(({racer:e,name:i})=>{let n=document.createElement("b");return n.textContent=i,n.style.setProperty("--bike",e.color),{racer:e,el:n}}),ge("tags").replaceChildren(...this.tags.map(e=>e.el))}follow({player:t,camera:e}){for(let{racer:i,el:n}of this.tags){let r=i.state==="fallen",o=i.view.distanceTo(e.position),a=o<Om[1]&&Uc(this.#t.copy(r?i.rider.center:i.view).setY((r?i.rider.center.y:i.view.y)+(r?.8:1.75)),e);n.hidden=!a,a&&(n.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px) translate(-50%,-100%) scale(${Math.min(Math.max(Om[0]/o,.7),1).toFixed(2)})`)}this.#a(t,e),this.#s(t,e)}#a(t,e){let{held:i}=t.drift,n=ge("drift"),r=i>yn.slide&&Uc(this.#t.copy(t.view).setY(t.view.y+1.35),e);n.classList.toggle("on",!!r),r&&(n.dataset.stage=Fm(i),n.style.transform=`translate(${(r[0]+34).toFixed(1)}px,${r[1].toFixed(1)}px) translateY(-50%)`,ge("driftFill").style.strokeDashoffset=(1-Bc(i)).toFixed(3))}#s(t,e){let i=ge("boostArc").classList,n=t.boosting&&t.burst<=0,r=t.riding&&(t.boost>od||n)&&Uc(this.#t.copy(t.view).addScaledVector(t.Z,-1.7),e);i.toggle("on",!!r),i.toggle("using",!!r&&n),i.toggle("ready",t.boost>od),r&&(ge("boostArc").style.transform=`translate(${r[0].toFixed(1)}px,${(r[1]+12).toFixed(1)}px) translateX(-50%)`,ge("boostFill").style.strokeDashoffset=(1-t.boost/100).toFixed(3))}#r(t){let e=this.g,i=this.map.width;e.clearRect(0,0,i,i),e.drawImage(this.base,0,0);for(let a of[...t.order].reverse()){if(a.isPlayer)continue;let[l,c]=this.#n(a.pos.x,a.pos.z);e.beginPath(),e.arc(l,c,7,0,7),e.fillStyle=a.color,e.fill(),e.lineWidth=2.5,e.strokeStyle="#06202f",e.stroke()}let n=t.player,[r,o]=this.#n(n.pos.x,n.pos.z);e.save(),e.translate(r,o),e.rotate(-Math.atan2(n.Z.x,n.Z.z)),e.beginPath(),e.moveTo(0,-15),e.lineTo(11,11),e.lineTo(0,5),e.lineTo(-11,11),e.closePath(),e.fillStyle=n.color,e.fill(),e.lineWidth=3.5,e.strokeStyle="#06202f",e.stroke(),e.restore()}earned(t,e,i){let n=document.createElement("div"),r=document.createElement("b");for(r.textContent=`+${e}`,n.append(r,` ${t}${i>1?` \xD7${i}`:""}`),ge("feed").append(n);ge("feed").children.length>3;)ge("feed").firstChild.remove();setTimeout(()=>n.remove(),1700);let o=ge("boostRow");o.classList.remove("gain"),o.offsetWidth,o.classList.add("gain")}say(t,e=""){let i=document.createElement("div");for(i.className=`call ${e}`,i.textContent=t,ge("calls").prepend(i);ge("calls").children.length>3;)ge("calls").lastChild.remove();setTimeout(()=>i.remove(),1900)}count(t){let e=ge("count");e.textContent=t,e.classList.remove("pop"),e.offsetWidth,t&&e.classList.add("pop"),clearTimeout(this.countTimer),this.countTimer=setTimeout(()=>{e.textContent="",e.classList.remove("pop")},960)}fps(t,e){let i=this.frames||={n:0,sum:0,worst:0};if(i.n++,i.sum+=t,i.worst=Math.max(i.worst,t),i.sum<500)return;let{width:n,height:r}=e.domElement;ge("fpsNow").textContent=Math.round(i.n*1e3/i.sum),ge("fpsMore").textContent=`${kt("{0} ms, slowest {1} ms",(i.sum/i.n).toFixed(1),i.worst.toFixed(0))} \xB7 ${n} \xD7 ${r}`,ge("fpsPhone").textContent=`\xB7 ${i.worst.toFixed(0)} ms`,this.frames=null}drawing(t,e,i){let n=this.drawn||={n:0,sum:0};if(n.n++,n.sum+=t,i!==this.busy)this.drawn={n:0,sum:0};else if(n.sum<500)return;let r=Math.round(n.n*1e3/n.sum);i?ge("drawing").textContent=kt("Adjusting\u2026"):i===this.busy&&(ge("drawing").textContent=`${r} fps${e?` \xB7 ${kt("Sharpness {0}%",Math.round(e*100))}`:""}`,this.drawn=null),this.busy=i}finale(t){ge("finale").dataset.step=t}screen(t){document.body.dataset.screen=t}results(t){let e=t.order.indexOf(t.player)+1,i=e===1?kt("You won"):kt("You finished {0}",e+Lc(e)),n=`${kt("{0} knocked off",t.player.kos)} \xB7 ${Ac(t.player.finished)}`;ge("resultTitle").textContent=i,ge("resultSub").textContent=n,ge("finale").dataset.place=e,this.#i("finalePlace",String(e)),this.#i("finaleTh",Lc(e)),this.#i("finaleSub",n),this.#i("finaleTitle",e===1?kt("You won"):e<=3&&t.order.length>3?kt("On the podium"):kt("of {0} riders",t.order.length)),ge("resultList").replaceChildren(...t.order.map((r,o)=>{let a=document.createElement("li"),l=document.createElement("i"),c=document.createElement("b"),h=document.createElement("span");return l.style.background=r.color,c.textContent=r.isPlayer?kt("YOU"):r.name,h.textContent=r.finished?Ac(r.finished):kt("Still racing"),a.className=r.isPlayer?"me":"",a.append(String(o+1),l,c,h),a}))}};var AM=(s,t)=>Math.round(s*t)/t,ad=["t","x","y","z","qx","qy","qz","qw","vx","vy","vz","ox","oy","oz","steer","throttle","boosting","balance","state","safe","dist","air","wet","hit","cx","cy","cz"],Bm=s=>ad.map(t=>AM(s[t],t[0]==="q"?1e4:1e3));function km(s){return!Array.isArray(s)||s.length!==ad.length||!s.every(Number.isFinite)?null:Object.fromEntries(ad.map((t,e)=>[t,s[e]]))}var zm={head:1.45,body:1.1,limb:.75};var ea=["ride","fallen","mount"];var Hm=new C(0,1,0),RM=.6,ks=new C,ia=new Oe,nn=new C,zc=class{constructor(t,e,i){Object.assign(this,{racer:t,id:e,ocean:i}),this.last=null,this.clear=0,this.steer=0,this.error=new C,this.twist=new Oe,this.push=new C,this.setPos=new C,this.setVel=new C,this.center=new C}#t(t){let e=this.last,i=ct(t-e.t,0,RM),n=e.air>.1?0:ct(e.oy*i,-.9,.9);ks.set(e.vx,0,e.vz).applyAxisAngle(Hm,n/2),nn.set(e.x+ks.x*i,0,e.z+ks.z*i),e.air>.1?nn.y=Math.max(e.y+e.vy*i-4.905*i*i,this.ocean.height(nn.x,nn.z,t)-.3):nn.y=this.ocean.height(nn.x,nn.z,t)+e.ride,ia.setFromAxisAngle(Hm,n),this.setVel.set(e.vx,e.vy,e.vz).applyQuaternion(ia),ia.multiply(e.quat)}receive(t,e){let i=this.racer;if(this.last&&t.t<=this.last.t)return;t.ride=t.y-this.ocean.height(t.x,t.z,t.t),t.quat=new Oe(t.qx,t.qy,t.qz,t.qw).normalize();let n=!this.last;this.last=t,this.#t(e),this.error.subVectors(i.pos,nn),this.twist.copy(i.quat).multiply(ia.conjugate());let r=this.error.length()>7;(n||r)&&(this.error.set(0,0,0),this.twist.identity(),i.pos.copy(nn),i.prevPos.copy(nn)),Object.assign(i,{balance:t.balance,dist:t.dist,airTime:t.air,wet:t.wet,boost:t.boosting?50:30,boosting:!!t.boosting}),i.input.throttle=t.throttle,this.steer=t.steer,t.safe&&(i.invuln=.2);let o=ea[t.state];t.hit<this.clear||(o==="fallen"?(this.center.set(t.cx,t.cy,t.cz),i.riding&&i.knockOff(ks.copy(i.X).multiplyScalar(2).setY(1.4).clone(),null,void 0,!0)):i.state==="fallen"&&r?(i.state="ride",i.rider.recover()):i.state==="fallen"&&(i.state="mount",i.timer=.75,i.rider.savePose()))}step(t,e){let i=this.racer;if(i.prevPos.copy(i.pos),i.prevQuat.copy(i.quat),!this.last)return;let n=Math.exp(-9*t);this.error.addScaledVector(this.push,t).multiplyScalar(n),this.push.multiplyScalar(Math.exp(-5*t)),this.twist.slerp(CM,1-n),this.#t(e),i.pos.copy(nn).add(this.error),i.quat.copy(this.twist).multiply(ia).normalize(),i.vel.lerp(this.setVel.add(this.push),1-Math.exp(-30*t)),i.omega.set(this.last.ox,this.last.oy,this.last.oz),i.input.steer+=(this.steer-i.input.steer)*(1-Math.exp(-12*t)),i.syncAxes(),this.setPos.copy(i.pos),this.setVel.copy(i.vel)}afterCollisions(){this.error.add(ks.subVectors(this.racer.pos,this.setPos)).clampLength(0,3),this.push.add(ks.subVectors(this.racer.vel,this.setVel)).clampLength(0,8)}pullRider(t){if(ea[this.last?.state]!=="fallen"||this.last.hit<this.clear)return;let{rider:e}=this.racer,i=ks.subVectors(this.center,e.center).multiplyScalar(1-Math.exp(-3*t));for(let n of e.body.names)e.joints[n].add(i),e.prev[n].add(i)}},CM=new Oe;function Vm(){let s=()=>performance.timeOrigin+performance.now(),t=[],e,i,n=[],r=!1,o=()=>{n.length&&!r&&(r=!0,postMessage(n),n=[])},a=h=>{(h.type==="s"||h.type==="clock")&&(n=n.filter(u=>u.type!==h.type||u.id!==h.id)),n.push(h),o()},l=()=>{e.readyState===1&&e.send(JSON.stringify({type:"ping",c:s()}))},c=({c:h,s:u})=>{let d=s(),f=d-h;t.push({trip:f,offset:u+f/2-d}),t.length>10&&t.shift();let p=[...t].sort((v,m)=>v.trip-m.trip);a({type:"clock",offset:p[0].offset,ping:p[p.length>>1].trip})};onmessage=({data:h})=>{h==="next"?(r=!1,o()):h==="close"?(clearInterval(i),e.close(),close()):h.open?(e=new WebSocket(h.open),e.onopen=()=>{l(),e.send(h.hello),i=setInterval(l,500),a({type:"open"})},e.onmessage=u=>{let d=JSON.parse(u.data);d.type==="pong"?c(d):a(d)},e.onclose=()=>{clearInterval(i),a({type:"closed"})}):e.readyState===1&&e.send(h.send)}}var IM=new C,Hc=class{constructor(t,e,i){Object.assign(this,{game:t,look:e,on:i}),this.puppets=new Map,this.offset=null,this.ping=0,this.sendClock=0,this.hitId=0,this.racing=!1,this.code=URL.createObjectURL(new Blob([`(${Vm})()`],{type:"text/javascript"})),this.thread=new Worker(this.code),this.thread.onmessage=({data:n})=>{this.thread.postMessage("next");for(let r of n)this.left||this.#n(r)},this.thread.postMessage({open:`${location.protocol==="https:"?"wss":"ws"}://${location.host}/race`,hello:JSON.stringify({type:"join",...e})})}send(t){this.thread.postMessage({send:JSON.stringify(t)})}leave(){this.left||(this.left=!0,this.thread.postMessage("close"))}#t({offset:t,ping:e}){this.offset=this.offset===null||!this.racing||this.game.state!=="race"?t:this.offset+Math.max(Math.min(t-this.offset,4),-4),this.ping=e}get raceClock(){return(performance.timeOrigin+performance.now()+(this.offset||0)-this.startAt)/1e3}get worldTime(){return 40+this.raceClock}#n(t){let{game:e}=this,i=this.puppets.get(t.id),n=e.player;switch(t.type){case"open":this.joined=!0,URL.revokeObjectURL(this.code);break;case"closed":this.leave(),this.on.lost(this.joined);break;case"clock":this.#t(t);break;case"lobby":this.on.lobby(t);break;case"full":this.on.lobby({full:!0}),this.leave();break;case"start":this.startAt=t.at,this.you=t.you,this.hitId=0,this.racing=!0,this.on.start(t.riders,t.you,t.track);break;case"signal":this.on.signal(t.from,t.data);break;case"over":this.endRace();break;case"s":{let r=i&&km(t.v);r&&i.receive(r,e.time);break}case"kick":i&&i.racer.showKick(t.side,e.time-t.t);break;case"miss":i&&e.events.push({type:"miss",racer:i.racer,side:t.side});break;case"fall":i&&i.racer.knockOff(new C(...t.push),t.by===this.you?n:null,void 0,!0);break;case"finish":i&&(i.racer.finished=t.time,e.addFinisher(i.racer));break;case"left":i&&(this.puppets.delete(t.id),i.racer.puppet=null,this.on.left(i.racer));break;case"hit":this.#e(t);break;case"refused":if(t.by===this.you){if(this.on.refused(t.reason),t.reason==="countered"){let r=this.puppets.get(t.target)?.racer;r&&n.riding&&n.countered(r)}}else t.target===this.you&&t.reason==="countered"&&this.puppets.has(t.by)?e.events.push({type:"counter",racer:n,target:this.puppets.get(t.by).racer}):t.target===this.you&&this.puppets.has(t.by)&&e.events.push({type:"miss",racer:this.puppets.get(t.by).racer,side:t.side});break}}#e(t){let e=t.target===this.you,i=e?this.game.player:this.puppets.get(t.target)?.racer,n=t.by===this.you?this.game.player:this.puppets.get(t.by)?.racer;!i||!n||(e?this.hitId=t.hit:t.ko&&(this.puppets.get(t.target).clear=t.hit),i.takeHit(n,{...t,at:i.toWorld(new C(...t.at)),push:new C(...t.push),confirmed:!0,seen:n===this.game.player}))}addPuppet(t,e){let i=new zc(t,e,this.game.ocean);t.puppet=i,this.puppets.set(e,i)}endRace(){for(let t of this.puppets.values())t.racer.puppet=null;this.puppets.clear(),this.racing=!1}kicked(t){this.send({type:"kick",side:t,t:this.game.time})}missed(t){this.send({type:"miss",side:t})}claim(t,e,{zone:i,at:n,push:r,power:o}){let a=t.toLocal(IM.copy(n));this.send({type:"claim",target:t.puppet.id,t:this.game.time,side:e,zone:i,at:a.toArray(),push:r.toArray(),power:o})}fell(t,e){this.send({type:"fall",push:t.toArray(),by:e?.puppet?.id||0})}finished(t){this.send({type:"finish",time:t})}update(t){if(!this.racing||(this.sendClock+=t,this.sendClock<1/30-.002))return;this.sendClock=Math.min(this.sendClock-1/30,1/30);let e=this.game.player,{pos:i,quat:n,vel:r,omega:o}=e,a=e.rider.center;this.send({type:"s",v:Bm({t:this.game.time,x:i.x,y:i.y,z:i.z,qx:n.x,qy:n.y,qz:n.z,qw:n.w,vx:r.x,vy:r.y,vz:r.z,ox:o.x,oy:o.y,oz:o.z,steer:e.input.steer,throttle:e.input.throttle,boosting:+!!e.boosting,balance:e.balance,state:ea.indexOf(e.state),safe:+(e.invuln>0),dist:e.dist,air:e.airTime,wet:e.wet,hit:this.hitId,cx:a.x,cy:a.y,cz:a.z})})}};var cd={near:25,far:120},LM=.75;function Gm(s){let t=1-Math.min(Math.max((s-cd.near)/(cd.far-cd.near),0),1);return t*t}function Wm(s,t,e,i){return(s*e+t*i)/Math.max(Math.hypot(s,t),8)*LM}var DM=[{urls:"stun:stun.l.google.com:19302"}],NM=3,hd=1.5,FM=.1,Dr=class{constructor(t,e,i){Object.assign(this,{sound:t,send:e,onChange:i}),this.peers=new Map,this.on=!1,this.muted=!1,this.asking=!1,this.players=[],this.clock=0}static get possible(){return!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection)}async start(){if(this.on||this.asking)return this.on;this.asking=!0,this.onChange();let t=this.visit={};try{let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});if(t!==this.visit){for(let i of e.getTracks())i.stop();return!1}this.mic=e,this.on=!0,this.muted=!1;for(let i of e.getTracks())i.onended=()=>this.stop();this.sound.start(),this.send({type:"voice",value:!0})}catch{}return t===this.visit&&(this.asking=!1,this.onChange()),this.on}stop(){if(this.visit=null,this.asking=!1,!!this.on){this.on=!1;for(let t of this.mic.getTracks())t.onended=null,t.stop();this.mic=null;for(let t of[...this.peers.keys()])this.#i(t);this.send({type:"voice",value:!1}),this.onChange()}}mute(t){this.muted=t;for(let e of this.mic?.getTracks()||[])e.enabled=!t;this.onChange()}state(t){let e=this.peers.get(t)?.pc.connectionState;return e==="connected"?"on":e==="failed"?"failed":"connecting"}sync(t,e){this.you=e;let i=t.filter(r=>r.voice&&r.id!==e).map(r=>r.id),n=this.on&&t.some(r=>r.id===e&&r.voice);for(let r of[...this.peers.keys()])(!n||!i.includes(r))&&this.#i(r);if(n)for(let r of i)!this.peers.has(r)&&e<r&&this.#n(this.#t(r))}#t(t){let e=new RTCPeerConnection({iceServers:DM}),i={id:t,pc:e,early:[],tries:0};this.peers.set(t,i);for(let n of this.mic.getTracks())e.addTrack(n,this.mic);return e.onicecandidate=({candidate:n})=>{n&&this.send({type:"signal",to:t,data:{candidate:n.toJSON()}})},e.ontrack=({track:n})=>this.#e(i,new MediaStream([n])),e.onconnectionstatechange=()=>{this.peers.get(t)===i&&(e.connectionState==="connected"&&(i.tries=0),e.connectionState==="failed"&&this.you<t&&i.tries++<NM&&this.#n(i,!0),this.onChange())},i}async#n(t,e=!1){let{pc:i,id:n}=t;try{await i.setLocalDescription(await i.createOffer({iceRestart:e})),this.send({type:"signal",to:n,data:{sdp:i.localDescription.toJSON()}})}catch{}}async signal(t,e){if(!this.on||!e)return;let i=e.sdp?.type==="offer",n=this.peers.get(t)||i&&this.#t(t);if(!n)return;let{pc:r}=n;try{if(e.sdp){await r.setRemoteDescription(e.sdp);for(let o of n.early.splice(0))await r.addIceCandidate(o);i&&(await r.setLocalDescription(await r.createAnswer()),this.send({type:"signal",to:t,data:{sdp:r.localDescription.toJSON()}}))}else e.candidate&&(r.remoteDescription?await r.addIceCandidate(e.candidate):n.early.push(e.candidate))}catch{}}#e(t,e){let{ctx:i,master:n}=this.sound;i&&(t.player=new Audio,t.player.muted=!0,t.player.srcObject=e,t.player.play().catch(()=>{}),t.source=i.createMediaStreamSource(e),t.level=i.createGain(),t.side=i.createStereoPanner(),t.level.gain.value=hd,t.source.connect(t.level).connect(t.side).connect(n))}#i(t){let e=this.peers.get(t);this.peers.delete(t),e.pc.close();for(let i of[e.source,e.level,e.side])i?.disconnect();e.player&&(e.player.srcObject=null)}place(t,e,i,n){if(this.clock+=t,!this.peers.size||this.clock<FM)return;this.clock=0;let r=i.matrixWorld.elements,o=this.sound.ctx?.currentTime;for(let a of this.peers.values()){if(!a.level)continue;let l=n(a.id),c=l?l.x-e.x:0,h=l?l.z-e.z:0;a.level.gain.setTargetAtTime(l?hd*Gm(Math.hypot(c,h)):hd,o,.1),a.side.pan.setTargetAtTime(l?Wm(c,h,r[0],r[2]):0,o,.1)}}};var qm="surf-rage-name",Ym='<svg viewBox="0 0 24 24"><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/><path class="slash" d="M4 3l16 18"/></svg>',xe=s=>document.getElementById(s),Vc=class{constructor(t,e){Object.assign(this,{game:t,presets:e,link:null,last:null}),xe("lobbyLeave").onclick=()=>t.menu(),xe("lobbyReady").onclick=()=>this.link?.send({type:"ready",value:!this.#n()?.ready});let i=xe("nickname");i.maxLength=14,i.value=ss(qm).name||"",i.oninput=()=>{rs(qm,{name:i.value}),this.link?.send({type:"name",value:i.value})},i.onkeydown=n=>{n.key==="Enter"&&i.blur()},this.voice=new Dr(t.sound,n=>this.link?.send(n),()=>this.#i()),xe("lobbyVoice").onclick=()=>{this.voice.on?this.voice.stop():this.#e()},xe("mic").onclick=()=>{xe("mic").blur(),this.voice.on?this.voice.mute(!this.voice.muted):this.#e()},xe("mic").innerHTML=Ym;for(let n of xe("delays").children)n.onclick=()=>this.link?.send({type:"delay",value:n.dataset.delay});setInterval(()=>{this.link&&(xe("ping").textContent=`Ping ${Math.round(this.link.ping)} ms`,this.startsAt&&this.#t()&&this.#c())},500)}#t(){return document.body.dataset.screen==="lobby"}#n(){return this.last?.players.find(t=>t.id===this.last.you)}async open(t){if(this.link)return;if(this.last=null,this.startsAt=0,!location.protocol.startsWith("http")){this.#s();return}if(this.#a("Getting the tracks ready\u2026"),await this.game.prepareTracks(),this.link||!this.#t())return;this.#a("Connecting\u2026");let e=this.link=new Hc(this.game,{...t,name:xe("nickname").value},{lobby:i=>{this.link===e&&this.#l(i)},start:(i,n,r)=>{this.link===e&&this.game.startOnline(i,n,r)},left:i=>this.game.hud.say(kt("{0} left. The computer takes over",i.name),"info"),refused:i=>{i!=="countered"&&this.game.hud.say(kt("Dodged"),"bad")},signal:(i,n)=>{this.link===e&&this.voice.signal(i,n)},lost:i=>{this.link===e&&this.#r(i)}});document.body.classList.add("online"),document.body.classList.toggle("can-talk",Dr.possible),this.#u()}again(){this.link.send({type:"ready",value:!0}),this.game.hud.screen("lobby"),this.#c()}leave(){let{link:t}=this;this.#o(),t?.leave()}async#e(){!await this.voice.start()&&this.link&&(this.noMic=!0,this.#i(),this.#t()||this.game.hud.say(kt("No microphone. Allow it in the browser"),"bad"))}#i(){let{voice:t}=this,e=(this.last?.players||[]).filter(r=>r.voice&&r.id!==this.last.you),i=r=>r.name||this.presets[r.bike].name;t.on&&(this.noMic=!1),xe("lobbyVoice").textContent=kt(t.asking?"Allow the microphone\u2026":t.on?"Turn voice off":"Turn voice on");let n=t.on?e.filter(r=>t.state(r.id)==="failed"):[];xe("lobbyVoiceHint").textContent=n.length?kt("No voice connection with {0}. Another network may help.",n.map(i).join(", ")):kt(this.noMic?"No microphone. Allow it in the browser":t.on?"Everyone here with voice on hears you. In the race, only those close by. Headphones prevent echo.":"Talk to your friends, louder the closer you ride. Your microphone is off.");for(let r of xe("lobbyRiders").children){let o=r.querySelector(".mic"),a=Number(r.dataset.id),l=this.last?.players.find(c=>c.id===a);o.hidden=!l?.voice,o.dataset.state=a===this.last?.you?t.muted?"muted":"on":t.on?t.state(a):"on"}xe("mic").dataset.state=t.on?t.muted?"muted":"on":"off",xe("mic").ariaLabel=kt(t.on?t.muted?"Unmute":"Mute":"Turn voice on")}placeVoices(t){let{game:e,link:i}=this;if(!i||!this.voice.on)return;let n=i.racing&&e.state==="race";this.voice.place(t,e.player.pos,e.camera,r=>n&&i.puppets.get(r)?.racer.pos||null)}#o(){this.voice.stop(),this.noMic=!1,this.link?.endRace(),this.link=this.last=null,this.startsAt=0,document.body.classList.remove("online","can-talk")}#a(t){xe("lobbyText").textContent=kt(t),xe("lobbyLinks").replaceChildren(),xe("lobbyRiders").replaceChildren(),xe("lobbyName").hidden=xe("lobbyTalk").hidden=xe("lobbyDelay").hidden=xe("lobbyReady").hidden=!0,xe("lobbyInvite").textContent="",this.game.hud.screen("lobby")}#s(){this.#a('This needs the race server. Run "npm run friends" in the game folder, then open the address it prints on every device.')}#r(t){this.#o(),t?this.#t()?this.#a("The race server stopped answering."):this.game.hud.say(kt("Connection lost. The computer takes over"),"bad"):this.#s()}#l(t){if(t.full){this.#o(),this.#a("Four riders are already here. Try again later.");return}this.last=t,this.startsAt=t.wait?performance.now()+t.wait:0;for(let i of xe("delays").children)i.ariaPressed=String(i.dataset.delay===t.delay);xe("lobbyName").hidden=xe("lobbyDelay").hidden=xe("lobbyReady").hidden=!1,xe("lobbyTalk").hidden=!Dr.possible,this.voice.sync(t.players,t.you);let e=!!this.#n()?.ready;xe("lobbyReady").textContent=kt(e?"Cancel":"Ready"),xe("lobbyReady").className=e?"plain":"go",xe("lobbyRiders").replaceChildren(...t.players.map(i=>{let n=document.createElement("li"),r=document.createElement("i"),o=document.createElement("b"),a=document.createElement("span"),l=document.createElement("em"),{a:c,name:h}=this.presets[i.bike],u=i.name||h;return r.style.background=c,o.textContent=i.id===t.you?`${u} (${kt("You")})`:u,a.textContent=kt(i.racing?"Racing":i.ready?"Ready":"Not ready"),l.className="mic",l.innerHTML=Ym,o.append(l),n.dataset.id=i.id,n.className=i.ready?"ready":"",n.append(r,o,a),n})),this.#c(),this.#h(),this.#i()}#c(){let t=this.last?.players||[],e=this.#n(),i=t.length>1&&t.every(n=>n.ready);xe("lobbyText").textContent=`${kt("{0} of {1} riders",t.length,4)}. ${i?kt("Everyone is ready. Here we go!"):this.startsAt?kt("The race starts in {0} s.",Math.max(Math.ceil((this.startsAt-performance.now())/1e3),0)):e&&!e.ready?kt("Press Ready when everyone you are waiting for is here."):kt(t.some(n=>n.racing)?"Waiting for the current race to end.":"Waiting for the others\u2026")}`}#h(){let t=(this.last?.players.length||0)<4&&this.addresses?.length>0;xe("lobbyInvite").textContent=t?kt(this.online?"Send your friends this link:":"On the other devices, join the same Wi-Fi and open:"):"",xe("lobbyLinks").replaceChildren(...(t?this.addresses:[]).map(e=>{let i=document.createElement("li");return i.textContent=e,i}))}async#u(){try{Object.assign(this,await(await fetch("race-info")).json())}catch{this.addresses=[]}this.link&&this.#h()}};var Gc=class{constructor(){this.keys=new Set,this.pressed=new Set,this.padPrev=[],this.steer=0,addEventListener("keydown",t=>{t.target instanceof Element&&t.target.closest("button,select,input")&&t.code!=="Escape"||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),t.repeat||this.pressed.add(t.code),this.keys.add(t.code))}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>this.keys.clear())}#t(...t){return t.some(e=>this.keys.has(e))}hit(...t){let e=!1;for(let i of t)e=this.pressed.delete(i)||e;return e}read(t){let e=this.#t("KeyW","ArrowUp")?1:0,i=this.#t("KeyS","ArrowDown")?1:0,n=(this.#t("KeyA","ArrowLeft")?1:0)-(this.#t("KeyD","ArrowRight")?1:0),r=this.#t("ShiftLeft","ShiftRight"),o=navigator.getGamepads?.().find(l=>l);if(o){let l=h=>o.buttons[h]?.value||0,c=Math.abs(o.axes[0])>.12?-o.axes[0]:0;n=ct(n+c,-1,1),e=Math.max(e,l(7)),i=Math.max(i,l(6)),r||=l(0)>.5,[[4,"KeyQ"],[5,"KeyE"],[2,"Space"],[3,"KeyC"],[9,"Escape"]].forEach(([h,u])=>{l(h)>.5&&!this.padPrev[h]&&this.pressed.add(u),this.padPrev[h]=l(h)>.5})}let a=n===0?10:6.5;if(this.touch?.active){let l=this.touch.read();e=Math.max(e,l.throttle),i=Math.max(i,l.brake),r||=l.boost,l.steer&&(n=ct(n+l.steer,-1,1),(this.touch.tilting||this.touch.sticking)&&(a=14))}return this.steer=Re(this.steer,n,a,t),{throttle:e,brake:i,steer:this.steer,boost:r}}};var Nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},OM=new Cs(-1,1,1,-1,0,1),ud=class extends me{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}},BM=new ud,os=class{constructor(t){this._mesh=new te(BM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,OM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fr=class extends sn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fs.clone(t.uniforms),this.material=new Me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new os(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var na=class extends sn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Wc=class extends sn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Xc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new tt);this._width=i.width,this._height=i.height,e=new Be(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ne}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fr(Nr),this.copyPass.material.blending=ji,this.timer=new ko}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}na!==void 0&&(o instanceof na?i=!0:o instanceof Wc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var qc=class extends sn{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Tt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var Si=`
float hash21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y); }
float fbmN(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
`,Fn=`
// Metres covered by one pixel, to skip detail that would not be seen.
float pixelSize(vec3 viewPos){ return length(dFdx(viewPos))+length(dFdy(viewPos)); }
vec3 bumpNormal(vec3 n,vec3 viewPos,float height,float far){
  vec3 dx=dFdx(viewPos),dy=dFdy(viewPos),r1=cross(dy,n),r2=cross(n,dx); float det=dot(dx,r1), px=length(dx)+length(dy);
  vec3 g=sign(det)*(dFdx(height)*r1+dFdy(height)*r2)*smoothstep(far,far*.25,px);
  return normalize(abs(det)*n+g*(gl_FrontFacing?1.:-1.));
}
vec3 bumpNormal(vec3 n,vec3 viewPos,float height){ return bumpNormal(n,viewPos,height,.006); }
`,Ur=`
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
`,Or=`
uniform sampler2D uTerrain; uniform float uTerrainSize;
float terrainHeight(vec2 p){ return texture2D(uTerrain, p/uTerrainSize+.5).r; }
`,dd=`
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
`;function pi(s,{uniforms:t={},vertexHead:e="",fragmentHead:i="",vertex:n={},fragment:r={}}){s.onBeforeCompile=a=>{Object.assign(a.uniforms,t);let l=(c,h)=>Object.entries(h).reduce((u,[d,f])=>u.replace(`#include <${d}>`,`#include <${d}>
${f}`),c);a.vertexShader=e+l(a.vertexShader,n),a.fragmentShader=i+l(a.fragmentShader,r)};let o=e+i+JSON.stringify(n)+JSON.stringify(r);return s.customProgramCacheKey=()=>o,s}var $m=`
float star(vec2 p,float r){
  const vec2 k1=vec2(.809017,-.587785), k2=vec2(-.809017,-.587785);
  p.x=abs(p.x); p-=2.*max(dot(k1,p),0.)*k1; p-=2.*max(dot(k2,p),0.)*k2; p.x=abs(p.x); p.y-=r;
  vec2 ba=.42*vec2(.587785,.809017)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r);
  return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y);
}
float fiveStars(vec2 p,vec2 apart,float r){ float x=abs(p.x)-apart.x; return min(star(p,r),min(star(vec2(x,p.y-apart.y),r),star(vec2(x,p.y+apart.y),r))); }
`,as=(s,t)=>Object.fromEntries(t.split(" ").map(e=>[e,s[e]]));var sa={sunDir:[.62,.55,.42],horizon:[.46,.77,1],fog:85e-5,sunLight:[16772556,3.9],fill:[16769732,.75],environment:.62,uZenith:[.03,.24,.88],uGlow:[1,.78,.45],uGlowAmount:[.16,.4,0],uCover:0,uCloudLit:[1.25,1.2,1.12],uCloudShade:[.62,.74,.92],uCloudEdge:[1,.85,.6],uPuffLit:[1.12,1.08,1.03],uPuffShade:[.72,.84,.97],uDeep:[0,.085,.24],uMid:[0,.27,.42],uShallow:[.03,.66,.66],uThrough:[0,.42,.36],uFoamCol:[.86,.95,1],uAerated:[.12,.72,.74],uSparkle:[1,.86,.62],uWetness:0,uSprayLow:[.72,.88,1],uSprayHigh:[1.02,1.02,1],uRetro:0,uFilm:0,uExposure:1,uSaturation:1,uShadowTint:[1,1,1],uLightTint:[1,1,1],uOlive:0,uGrain:0,uFringe:0,bloom:[.16,.6,1.5]},kM={sunDir:[.7,.46,.52],horizon:[.62,.79,.93],fog:.0012,sunLight:[16769208,4.6],fill:[13622512,.28],environment:.8,uZenith:[.035,.17,.56],uGlow:[1,.8,.56],uGlowAmount:[.3,.5,.35],uCover:-.045,uCloudLit:[1.45,1.36,1.24],uCloudShade:[.58,.65,.76],uCloudEdge:[1,.82,.58],uPuffLit:[1.2,1.14,1.05],uPuffShade:[.62,.72,.84],uDeep:[.004,.034,.062],uMid:[.006,.13,.185],uShallow:[.05,.42,.41],uThrough:[.01,.22,.185],uFoamCol:[.88,.9,.9],uAerated:[.13,.36,.37],uSparkle:[1,.84,.62],uWetness:1,uSprayLow:[.66,.72,.78],uSprayHigh:[1,.98,.94],uFilm:1,uExposure:1.42,uSaturation:1.12,uShadowTint:[.93,1,1.06],uLightTint:[1.03,1,.955],uOlive:.38,uGrain:.03,uFringe:6e-4,bloom:[.16,.7,1.7]},zM={sunDir:[.72,.21,.6],horizon:[.98,.5,.34],fog:.0013,sunLight:[16753756,5.6],fill:[11121884,.34],environment:.95,uZenith:[.075,.13,.4],uGlow:[1,.42,.13],uGlowAmount:[.34,.9,.42],uCover:-.03,uCloudLit:[1.9,.8,.46],uCloudShade:[.38,.27,.42],uCloudEdge:[1.5,.75,.35],uPuffLit:[1.35,.66,.44],uPuffShade:[.56,.36,.44],uDeep:[.004,.026,.06],uMid:[.008,.078,.12],uShallow:[.07,.23,.22],uThrough:[.05,.17,.115],uFoamCol:[1,.84,.74],uAerated:[.15,.25,.24],uSparkle:[1,.62,.32],uWetness:1,uSprayLow:[.6,.5,.5],uSprayHigh:[1.12,.84,.64],uFilm:1,uExposure:1.42,uSaturation:1.18,uShadowTint:[.92,.99,1.09],uLightTint:[1.05,.995,.92],uOlive:.5,uGrain:.034,uFringe:7e-4,bloom:[.17,.7,1.9]},HM={...sa,uRetro:1,sunDir:[.58,.62,.45],horizon:[.55,.74,.92],fog:.0026,sunLight:[16773328,2.7],fill:[14674175,1.5],environment:.12,uZenith:[.06,.24,.72],uGlowAmount:[.1,.2,0],uDeep:[.004,.045,.19],uMid:[.01,.13,.36],uShallow:[.05,.42,.52],uFoamCol:[.92,.97,1]},Br={bright:["Bright",sa],day:["Film day",kM],sunset:["Film sunset",zM],n64:["N64",HM]},rn=new C(...sa.sunDir).normalize(),Un=new Tt(...sa.horizon),Di=Object.fromEntries(Object.entries(sa).filter(([s])=>s.startsWith("u")).map(([s,t])=>[s,{value:Array.isArray(t)?new C(...t):t}])),kr={value:0};function Zm(s){let t=Br[s][1];rn.set(...t.sunDir).normalize(),Un.setRGB(...t.horizon);for(let[e,i]of Object.entries(Di))Array.isArray(t[e])?i.value.set(...t[e]):i.value=t[e]??0;return t}var Km={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var zr=class s extends sn{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new Tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Be(r,o,{type:Ne,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Be(r,o,{type:Ne,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Be(r,o,{type:Ne,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Km;this.highPassUniforms=Fs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fs.clone(Nr.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:Nr.vertexShader,fragmentShader:Nr.fragmentShader,premultipliedAlpha:!0,blending:Ho,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Tt,this._oldClearAlpha=1,this._basic=new gr,this._fsQuad=new os(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),r.push(c)}return new Me({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};zr.BlurDirectionX=new tt(1,0);zr.BlurDirectionY=new tt(0,1);function Jm(s,t,e){let i=new Be(4,4,{type:Ne,samples:4}),n=new Xc(s,i);n.addPass(new qc(t,e));let r=new zr(new tt(256,256),.16,.6,1.5),o=r.setSize.bind(r);r.setSize=(c,h)=>o(Math.ceil(c/2),Math.ceil(h/2)),n.addPass(r);let a=new Fr(new Me({uniforms:{tDiffuse:{value:null},uWet:{value:0},uRush:{value:0},uTime:{value:0},uAspect:{value:1},uFlash:{value:0},...as(Di,"uFilm uExposure uSaturation uShadowTint uLightTint uOlive uGrain uFringe uRetro")},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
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
      }`}));n.addPass(a);let l=({bloom:[c,h,u]})=>Object.assign(r,{strength:c,radius:h,threshold:u});return{composer:n,uniforms:a.uniforms,applyLook:l}}function ii(s){let t=s[0].length,e=[],i=[],n=[];s.forEach((o,a)=>o.forEach((l,c)=>{e.push(l.x,l.y,l.z),i.push(c/(t-1),a/(s.length-1))}));for(let o=0;o<s.length-1;o++)for(let a=0;a<t-1;a++){let l=o*t+a,c=l+1,h=l+t,u=h+1;n.push(l,c,h,c,u,h)}let r=new me;return r.setAttribute("position",new Bt(e,3)),r.setAttribute("uv",new Bt(i,2)),r.setIndex(n),r.computeVertexNormals(),r}function Hr(s,t){let e=[],i=s.length-1;for(let n=0;n<t;n++){let r=n/(t-1)*i,o=Math.min(Math.floor(r),i-1),a=r-o,l=s[Math.max(o-1,0)],c=s[o],h=s[o+1],u=s[Math.min(o+2,i)];e.push(c.map((d,f)=>.5*(2*d+(h[f]-l[f])*a+(2*l[f]-5*d+4*h[f]-u[f])*a*a+(3*d-l[f]-3*h[f]+u[f])*a*a*a)))}return e}var ra=(s,t,e=.5)=>new Pi(s,!1,"catmullrom",e).getPoints(t);function zs(s,t){let e=new Tt(t),i=s.attributes.position.count,n=new Float32Array(i*3);for(let r=0;r<i;r++)e.toArray(n,r*3);return s.setAttribute("color",new Bt(n,3)),s}var Rt=(s,t,e)=>{let i=Math.max(e-Math.abs(s-t),0)/e;return Math.min(s,t)-i*i*e*.25},Ni=(s,t,e)=>-Rt(-s,-t,e);function Ce(s,t,e,i,n,r,o){let a=n.x-i.x,l=n.y-i.y,c=n.z-i.z,h=s-i.x,u=t-i.y,d=e-i.z,f=Math.min(Math.max((h*a+u*l+d*c)/(a*a+l*l+c*c),0),1);return Math.hypot(h-a*f,u-l*f,d-c*f)-(r+(o-r)*f)}function Xt(s,t,e,i,n,r){let o=Math.hypot(s/i,t/n,e/r),a=Math.hypot(s/(i*i),t/(n*n),e/(r*r));return a<1e-6?-Math.min(i,n,r):o*(o-1)/a}function Yc(s,t,e,i,n=!1){let r=[0,1,2].map(M=>Math.ceil((e[M]-t[M])/i)+1);n&&(r[0]+=r[0]%2,t=[-(r[0]-1)*i/2,t[1],t[2]]);let[o,a,l]=r,c=n?o/2:0,h=[1,o,o*a],u=new Float32Array(o*a*l),d=new Int32Array(o*a*l).fill(-1),f=4,p=i*f*.87*1.7+i;for(let M=0;M<l;M+=f)for(let R=0;R<a;R+=f)for(let _=c;_<o;_+=f){let g=s(t[0]+(_+1.5)*i,t[1]+(R+1.5)*i,t[2]+(M+1.5)*i),S=Math.abs(g)>p;for(let T=M;T<Math.min(M+f,l);T++)for(let E=R;E<Math.min(R+f,a);E++)for(let I=_;I<Math.min(_+f,o);I++)u[I+E*o+T*o*a]=S?g:s(t[0]+I*i,t[1]+E*i,t[2]+T*i)}for(let M=0;M<u.length&&n;M+=o)for(let R=0;R<c;R++)u[M+R]=u[M+o-1-R];let v=[],m=[];for(let M=0;M<l-1;M++)for(let R=0;R<a-1;R++)for(let _=0;_<o-1;_++){let g=_+R*o+M*o*a;if(Math.abs(u[g])>i*4)continue;let S=0,T=0,E=0,I=0;for(let L=0;L<3;L++){let D=(L+1)%3,O=(L+2)%3;for(let B=0;B<4;B++){let z=[0,0,0];z[D]=B&1,z[O]=B>>1;let k=g+z[0]+z[1]*o+z[2]*o*a,Y=u[k],W=u[k+h[L]];Y<0!=W<0&&(z[L]=Y/(Y-W),S+=z[0],T+=z[1],E+=z[2],I++)}}I&&(d[g]=v.length/3,v.push(t[0]+(_+S/I)*i,t[1]+(R+T/I)*i,t[2]+(M+E/I)*i))}for(let M=1;M<l-1;M++)for(let R=1;R<a-1;R++)for(let _=1;_<o-1;_++){let g=_+R*o+M*o*a;for(let S=0;S<3;S++){let T=u[g]<0,E=u[g+h[S]]<0;if(T===E)continue;let I=h[(S+1)%3],L=h[(S+2)%3],D=d[g],O=d[g-I],B=d[g-I-L],z=d[g-L];T?m.push(D,O,B,D,B,z):m.push(D,B,O,D,z,B)}}let x=new Float32Array(v.length),y=i*.6;for(let M=0;M<v.length;M+=3){let R=v[M],_=v[M+1],g=v[M+2],S=s(R+y,_-y,g-y),T=s(R-y,_-y,g+y),E=s(R-y,_+y,g-y),I=s(R+y,_+y,g+y),L=S-T-E+I,D=E+I-S-T,O=T+I-S-E,B=Math.hypot(L,D,O)||1;x[M]=L/B,x[M+1]=D/B,x[M+2]=O/B}let w=new me;return w.setAttribute("position",new Bt(v,3)),w.setAttribute("normal",new Bt(x,3)),w.setIndex(m),w}function jm(s,t,e,i=new C){i.subVectors(e,t);let n=Math.min(Math.max(((s.x-t.x)*i.x+(s.y-t.y)*i.y+(s.z-t.z)*i.z)/i.lengthSq(),0),1);return Math.hypot(s.x-t.x-i.x*n,s.y-t.y-i.y*n,s.z-t.z-i.z*n)}var pe=C,Zc=new pe(0,.86,.5),e0=new pe(0,.92,-.39).normalize(),Hs=new pe(.37,.12,-.12),VM=[[-1.62,.5,-.2,.1,.08,.1,.24,.16],[-1.3,.56,-.29,.12,.05,.09,.23,.42],[-.8,.58,-.33,.14,0,.03,.21,.5],[-.2,.58,-.35,.16,0,.05,.2,.52],[.3,.57,-.35,.19,.1,.24,.23,.62],[.7,.51,-.31,.24,.3,.46,.24,.7],[1.1,.38,-.2,.31,.39,.5,.19,.6],[1.45,.2,0,.37,.42,.46,.09,.49],[1.7,.02,.33,.4,.41,.42,.01,.42]],GM=[.4,.7,1,1.8],WM=new Set(["glass","lamps","nozzle","trim","shield"]),XM=new Set(["lower","deck"]),qM=new Set(["glass","lamps","nozzle","trim","shield","bar"]),$c=[];function Qm(s){if($c[s])return $c[s];let t=T=>Math.max(Math.round(T*GM[s]),3),e=Hr(VM,t(44)),i=T=>[T[0].map(()=>new pe(0,.02,T[0][0].z)),...T],n=T=>[...T.map(E=>new pe(-E.x,E.y,E.z)),...T.slice(0,-1).reverse()],r=ii(i(e.map(([T,E,I,L])=>n(ra([new pe(E,L,T),new pe(E*.985,L-.1,T),new pe(E*.93,L-.2-(L-I)*.1,T),new pe(E*.86,L-.24-(L-I)*.14,T),new pe(E*.42,I+(L-I)*.14,T),new pe(0,I,T)],t(16),.35))))),o=ii(i(e.map(([T,E,,I,L,D,O,B])=>n(ra([new pe(E,I,T),new pe(E*.99,I+.035,T),new pe(E*.88,I+.05,T),new pe(E*.8,(I+L)/2+.02,T),new pe(E*.72,L,T),new pe(E*.5,Math.min(D,L+.05),T),new pe(Math.min(O*1.25,E*.48),(D+B)/2,T),new pe(O*.85,B-.03,T),new pe(0,B,T)],t(30),.4))))),a=ii(e.map(([T,E,,I])=>{let L=[];for(let D=0;D<=8;D++){let O=D/8*6.283;L.push(new pe(E+.008+Math.cos(O)*.028,I+Math.sin(O)*.036,T))}return L})),l=a.clone().scale(-1,1,1),c=Hr([[-1.42,.02,.44,.5],[-1.34,.17,.4,.6],[-1,.2,.44,.7],[-.7,.19,.44,.69],[-.55,.18,.44,.71],[-.2,.155,.44,.72],[.08,.13,.5,.74],[.17,.02,.56,.68]],t(34)),h=ii(c.map(([T,E,I,L])=>n(ra([new pe(E*1.02,I,T),new pe(E*1.05,(I+L)/2,T),new pe(E*.93,L-.05,T),new pe(E*.6,L-.006,T),new pe(0,L,T)],t(14))))),u=Hr([[.1,.13,.52,.64],[.3,.17,.55,.8],[.52,.2,.55,.92],[.74,.2,.52,.86],[1,.14,.5,.7],[1.25,.02,.5,.56]],t(26)),d=ii(u.map(([T,E,I,L])=>n(ra([new pe(E*1.25,I,T),new pe(E*1.08,(I+L)/2,T),new pe(E*.85,L-.05,T),new pe(E*.45,L,T),new pe(0,L+.01,T)],t(14))))),f=[];for(let T=0;T<=12;T++){let E=T/12,I=[];for(let L=0;L<=16;L++){let D=(L/16-.5)*2.1;I.push(new pe(Math.sin(D)*(.26-E*.05),.86+E*.3*Math.pow(Math.cos(D*.62),.7),.52+Math.cos(D)*.26-E*.2))}f.push(I)}let p=(T,E,I,L,D,O=0,B=0)=>new ki(T,T,E,t(14)).applyMatrix4(new Yt().compose(new pe(I,L,D),new Oe().setFromEuler(new Zi(O,0,B)),new pe(1,1,1))),v=new Pi([[-.46,.12,-.13],[-.25,.12,-.09],[-.1,.05,0],[.1,.05,0],[.25,.12,-.09],[.46,.12,-.13]].map(T=>new pe(...T))),m=we([new In(v,t(30),.016,t(8)),p(.05,.16,0,0,0,-.4),new Ji(.075,t(16),t(12)).scale(1.5,.7,1).translate(0,.07,-.01)]),x=we([p(.024,.15,.39,.12,-.118,0,Math.PI/2+.02),p(.024,.15,-.39,.12,-.118,0,Math.PI/2-.02)]),y=T=>new Ji(.1,t(18),t(12)).scale(1.05,.62,.8).translate(T*.37,.92,.72),w=T=>p(.018,.2,T*.27,.87,.72,0,T*1.15),M=we([y(1),y(-1),w(1),w(-1)]),R=we([1,-1].map(T=>new Mo(.075,20).scale(1.1,.62,1).rotateY(Math.PI).translate(T*.37,.92,.638))),_=we([new ki(.1,.13,.22,20,1,!0).rotateX(Math.PI/2).translate(0,-.1,-1.68),new _i(.7,.03,.2).translate(0,-.02,-1.7)]),g=we([1,-1].map(T=>new _i(.17,.02,1.15).translate(T*.385,.02,-.5))),S=we([1,-1].map(T=>new Ji(.06,t(16),t(10)).scale(1.5,.45,1).rotateY(T*.6).translate(T*.17,.565,1.14)));return $c[s]={lower:r,seat:h,nozzle:_,glass:R,lamps:S,shield:ii(f),deck:we([o,d,M]),trim:we([a,l,g]),bar:we([m,x])},$c[s]}var YM=`
  vec2 at=vec2(vL.x,(vL.y+vL.z)*.707+.81), edge=abs(at)-vec2(.165,.092);
  float sticker=length(max(edge,0.))+min(max(edge.x,edge.y),0.)-.014, stars=fiveStars(at,vec2(.09,.023),.024);
  float soft=max(fwidth(at.y),.0005)*.7, near=step(vL.z,-1.);
  lc=mix(lc,uA,step(1.27,tail));
  vec3 flag=mix(uA,vec3(.95),smoothstep(soft,-soft,abs(at.y)-.05)); flag=mix(flag,uA,smoothstep(soft,-soft,stars));
  flag=mix(flag,vec3(.95),smoothstep(-soft,soft,sticker+.014));
  lc=mix(lc,flag,near*smoothstep(soft,-soft,sticker));`,$M=`
  float diag=vL.z*1.0+abs(vL.x)*.9+vL.y*1.1; vec3 lc=uA;
  lc=mix(lc,uB,smoothstep(.0,.012,diag-.78)); lc=mix(lc,vec3(.95),smoothstep(.0,.012,diag-1.02)); lc=mix(lc,uA,smoothstep(.0,.012,diag-1.12));
  lc=mix(lc,vec3(.95),smoothstep(.0,.012,diag-1.62)); lc=mix(lc,uB,smoothstep(.0,.012,diag-1.7));
  float tail=-vL.z+abs(vL.x)*.5; lc=mix(lc,uB,smoothstep(.0,.012,tail-1.28)); lc=mix(lc,vec3(.02),smoothstep(.0,.012,tail-1.5));
  if(uFlag>.5){ ${YM} }
  diffuseColor.rgb=lc;`,t0="float water=uDamp*uWetness; vec2 wuv=vec2(vL.y+abs(vL.x)*.8,vL.z);";function i0(){let s=Qm(2),t=[],e=new We,i={uA:{value:new Tt},uB:{value:new Tt},uFlag:{value:0},uDamp:{value:0},uWetness:Di.uWetness,uWetTime:kr},n=d=>pi(new Ii({side:Se,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:.95}),{uniforms:i,vertexHead:`varying vec3 vL;
`,vertex:{begin_vertex:"vL=position;"},fragmentHead:`varying vec3 vL; uniform vec3 uA,uB; uniform float uFlag;
${Si}${Fn}${Ur}${$m}`,fragment:{color_fragment:d,clearcoat_normal_fragment_begin:`${t0}
        if(water>.01){ clearcoatNormal=bumpNormal(clearcoatNormal,vViewPosition,waterSheet(wuv,water)*.0034,.05); if(pixelSize(vViewPosition)<.014) clearcoatNormal=bumpNormal(clearcoatNormal,vViewPosition,waterBeads(wuv,water),.014); }`}}),r=(d,f,p=0)=>new Ee({color:d,roughness:f,metalness:p,side:Se}),o=(d,f,p=e)=>{let v=new te(d,f);v.castShadow=v.receiveShadow=!0,p.add(v);let m=Object.keys(s).find(x=>s[x]===d);return qM.has(m)&&(v.userData.minor=!0,v.castShadow=!1,v.layers.set(2)),t.push([v,m]),v};o(s.lower,n("diffuseColor.rgb=mix(vec3(.03,.035,.045),mix(vec3(.94),uA,step(.03,vL.y-vL.z*.05)),step(-.08,vL.y-max(vL.z-.6,0.)*.3));")),o(s.deck,n($M));let a=`${t0} float pool=water*smoothstep(.25,.7,vnoise(vL.xz*9.)+water*.3); roughnessFactor=mix(roughnessFactor,.16,pool);`,l="if(water>.01&&pixelSize(vViewPosition)<.014) normal=bumpNormal(normal,vViewPosition,waterBeads(wuv,water),.014);";o(s.trim,pi(r("#171a1f",.75),{uniforms:i,vertexHead:`varying vec3 vL;
`,vertex:{begin_vertex:"vL=position;"},fragmentHead:`varying vec3 vL;
${Si}${Fn}${Ur}`,fragment:{roughnessmap_fragment:a,normal_fragment_maps:l}})),o(s.seat,pi(r("#1b1e24",.62),{uniforms:i,vertexHead:`varying vec3 vL;
`,vertex:{begin_vertex:"vL=position;"},fragmentHead:`varying vec3 vL; uniform vec3 uA;
${Si}${Fn}${Ur}`,fragment:{roughnessmap_fragment:a,normal_fragment_maps:l,color_fragment:"float sx=abs(vL.x); diffuseColor.rgb=mix(diffuseColor.rgb,uA,smoothstep(.0,.006,sx-.1)*smoothstep(.125,.119,sx)*step(.58,vL.y)); diffuseColor.rgb*=.85+.15*smoothstep(.0,.12,abs(fract(vL.z*11.)-.5));"}})),o(s.nozzle,r("#8d949c",.3,.9)),o(s.glass,r("#ffffff",.03,1));let c=r("#ffffff",.1);c.emissive.set("#dff4ff"),c.emissiveIntensity=1.6,o(s.lamps,c);let h=o(s.shield,new Ii({color:"#0b1a24",roughness:.03,transparent:!0,opacity:.55,side:Se,clearcoat:1,envMapIntensity:1.6}));h.castShadow=!1;let u=new We;return u.position.copy(Zc),o(s.bar,r("#2b3037",.35,.7),u),e.add(u),{group:e,handle:u,setLevel(d){let f=Qm(Math.max(d,0));for(let[p,v]of t)p.geometry=f[v],p.visible=d>0||(d<0?XM.has(v):!WM.has(v))},setDamp(d){i.uDamp.value=d},setColors(d,f,p){i.uA.value.set(d),i.uB.value.set(f),i.uFlag.value=p?1:0}}}var o0=new Oe,Fi=new C,ZM=new C,Kc=new C,n0=new C,fd=new C,Jc=new C,oa=new C;function aa(s,t,e,i=1){s.vel.addScaledVector(t,1/s.mass),Fi.subVectors(e,s.pos).cross(t).applyQuaternion(o0.copy(s.quat).conjugate()),s.omega.x+=Fi.x/s.inertia.x*i,s.omega.y+=Fi.y/s.inertia.y*i,s.omega.z+=Fi.z/s.inertia.z*i}function s0(s,t,e){return Fi.copy(s.omega).applyQuaternion(s.quat),e.crossVectors(Fi,ZM.subVectors(t,s.pos)).add(s.vel)}function r0(s,t,e){return Fi.crossVectors(t,e).applyQuaternion(o0.copy(s.quat).conjugate()),1/s.mass+Fi.x*Fi.x/s.inertia.x+Fi.y*Fi.y/s.inertia.y+Fi.z*Fi.z/s.inertia.z}function pd(s,t,e,i,n,r){s0(s,e,Kc).negate(),t&&Kc.add(s0(t,e,n0)),fd.copy(Kc);let o=-fd.dot(i);if(o<=0)return 0;let a=h=>r0(s,Kc.subVectors(e,s.pos),h)+(t?r0(t,n0.subVectors(e,t.pos),h):0),l=(1+n)*o/a(i);oa.copy(fd).addScaledVector(i,o);let c=oa.length();return Jc.copy(i).multiplyScalar(l),c>.001&&(oa.divideScalar(c),Jc.addScaledVector(oa,-ct(c/a(oa),0,r*l))),t&&aa(t,Jc,e),aa(s,Jc.negate(),e),o}var Pt=(s,t,e)=>new C(s,t,e),Vs=[{a:"pelvis",b:"belly",r:.12},{a:"belly",b:"chest",r:.13},{a:"chest",b:"head",r:.06},{a:"shL",b:"elL",r:.05},{a:"shR",b:"elR",r:.05},{a:"elL",b:"wrL",r:.038,extend:.12},{a:"elR",b:"wrR",r:.038,extend:.12},{a:"hipL",b:"knL",r:.078},{a:"hipR",b:"knR",r:.078},{a:"knL",b:"anL",r:.05},{a:"knR",b:"anR",r:.05},{a:"anL",b:"toL",r:.04},{a:"anR",b:"toR",r:.04},{a:"hair0",b:"hair1",r:.03},{a:"hair1",b:"hair2",r:.03},{a:"hair2",b:"hair3",r:.03},{a:"hair3",b:"hair4",r:.03},{a:"hair4",b:"hair5",r:.02}],a0=[0,1,2,3,4,5,6,7,8,9,10,11,12],KM=[2,13,14,15,16,17],On=.047,JM=1.66-On,_n=Object.fromEntries([[1.762,-.092],[1.738,-.165],[1.61,-.2],[1.43,-.205],[1.24,-.2],[1.04,-.19]].map(([s,t],e)=>[`hair${e}`,Pt(0,s-On,t)])),md={woman:{sh:Pt(.155,1.412,-.008),el:Pt(.383,1.254,-.012),wr:Pt(.592,1.109,.03),hip:Pt(.098,.93,0),kn:Pt(.094,.5,.02),an:Pt(.086,.085,-.015),to:Pt(.098,.035,.15)},man:{sh:Pt(.192,1.42,-.005),el:Pt(.43,1.255,-.012),wr:Pt(.647,1.105,.035),hip:Pt(.095,.93,0),kn:Pt(.102,.5,.025),an:Pt(.102,.085,-.015),to:Pt(.118,.035,.165)}};function l0(s,t,e,i){let n=t+On,r=Xt(s,n-1.713,e+.012,.075,.09,.095);if(!i){r=Rt(r,Xt(s,n-1.658,e-.022,.0535,.074,.064),.04),r=Rt(r,Xt(s,n-1.5935,e-.065,.0125,.011,.012),.034),r=Rt(r,Xt(s-.036,n-1.663,e-.054,.02,.018,.021),.03),r=Ni(r,-Xt(s-.032,n-1.684,e-.104,.024,.0125,.02),.014),r=Rt(r,Xt(s-.0315,n-1.681,e-.0655,.0195,.0125,.0145),.005),r=Rt(r,Ce(s,n,e,jM,QM,.0036,.0056),.012),r=Rt(r,Xt(s-.0052,n-1.6525,e-.0905,.0048,.0044,.0075),.006);let a=n-s*s*9;return r=Rt(r,Xt(s-.004,a-1.6318+s*.12,e-.0785,.0135,.0045,.0095),.005),r=Rt(r,Xt(s,a-1.6215,e-.0765,.0135,.0058,.0108),.005),Rt(r,Xt(s-.074,n-1.677,e+.008,.0065,.024,.015),.01)}r=Rt(r,Xt(s,n-1.655,e-.022,.06,.076,.066),.04),r=Rt(r,Xt(s-.044,n-1.617,e-.016,.018,.022,.034),.028),r=Rt(r,Xt(s,n-1.592,e-.068,.026,.017,.018),.028),r=Rt(r,Xt(s-.028,n-1.713,e-.076,.03,.012,.0145),.02),r=Rt(r,Xt(s-.044,n-1.672,e-.056,.022,.015,.023),.024),r=Ni(r,-Xt(s-.032,n-1.692,e-.1,.018,.011,.014),.012),r=Rt(r,Ce(s,n,e,tS,eS,.0078,.0112),.012),r=Rt(r,Xt(s-.0095,n-1.6575,e-.091,.0085,.0068,.01),.007);let o=n-s*s*5.5;return r=Rt(r,Xt(s-.005,o-1.6335+s*.12,e-.0815,.021,.0046,.009),.004),r=Rt(r,Xt(s,o-1.6218,e-.079,.0205,.006,.01),.004),Rt(r,Xt(s-.077,n-1.677,e+.008,.007,.029,.016),.01)}var jM=Pt(0,1.692,.0795),QM=Pt(0,1.6555,.0955),tS=Pt(0,1.697,.084),eS=Pt(0,1.664,.1005);function iS(s,t,e,i,n){let r=(s-i.x)*.82-(t-i.y)*.57,o=(s-i.x)*.57+(t-i.y)*.82,a=e-i.z,l=Xt(r-.045,o-.004,a-.012,.05*n,.021*n,.041*n);for(let c=0;c<4;c++){let h=-.022+c*.0215,u=(c===0?.0088:.0102)*n,d=.088-Math.abs(c-2)*.004;l=Rt(l,Ce(r,o,a,Pt(.07,.01,h),Pt(d+.012,-.012,h),u,u),.008),l=Rt(l,Ce(r,o,a,Pt(d+.012,-.012,h),Pt(.07,-.036,h),u,u*.92),.004)}return l=Rt(l,Ce(r,o,a,Pt(.02,0,.042),Pt(.055,-.014,.062),.014*n,.0115*n),.014),Rt(l,Ce(r,o,a,Pt(.055,-.014,.062),Pt(.082,-.028,.05),.0115*n,.0095*n),.005)}function nS(s,t,e,i,n){let r=s-i.x,o=e-i.z,a=Ce(r,t,o,Pt(0,.036,-.03),Pt(.008,.03,.12),.034*n,.03*n);a=Rt(a,Ce(r,t,o,Pt(0,.08,.005),Pt(.004,.034,.11),.034*n,.022*n),.03),a=Rt(a,Xt(r,t-.088,o-0,.037*n,.014,.02),.015);for(let l=0;l<5;l++){let c=-.019+l*.0145,h=(l===0?.0125:.0088)*n,u=.183-l*.0085;a=Rt(a,Ce(r,t,o,Pt(c,.02,.13),Pt(c*1.12,.012,u*n),h,h*.95),.007)}return Ni(a,.003-t,.006)}function u0(s,t,e,i){let n;if(i){n=Rt(Xt(s,t-1.3,e+.004,.172,.185,.118),Xt(s,t-1.11,e,.144,.15,.1),.07),n=Rt(n,Xt(s,t-.965,e+.008,.152,.11,.104),.05),n=Rt(n,Xt(s-.072,t-.91,e+.052,.083,.09,.077),.035),n=Rt(n,Xt(s-.125,t-1.29,e+.036,.07,.14,.06),.035),n=Rt(n,Ce(s,t,e,Pt(0,1.45,-.012),Pt(.17,1.418,-.005),.062,.06),.045),n=Rt(n,Ce(s,t,e,Pt(.025,1.525,-.022),Pt(.155,1.455,-.016),.032,.028),.04),n=Rt(n,Xt(s-.082,t-1.338,e-.07,.088,.07,.048),.022),n=Ni(n,-Ce(s,t,e,Pt(0,1.41,.142),Pt(0,1,.118),.016,.01),.02);for(let a=0;a<4;a++)n=Rt(n,Xt(s-.033,t-1.02-a*.06,e-.083-Math.min(a,2)*.006,.034,.033,.0185),.016);n=Ni(n,-Ce(s,t,e,Pt(0,1.36,-.142),Pt(0,1,-.12),.013,.013),.035)}else n=Rt(Xt(s,t-1.3,e+.004,.138,.165,.099),Xt(s,t-1.125,e+.002,.109,.13,.083),.06),n=Rt(n,Xt(s,t-.945,e+.006,.148,.13,.098),.09),n=Rt(n,Xt(s-.1,t-.868,e+.006,.072,.17,.084),.065),n=Rt(n,Xt(s-.079,t-.89,e+.056,.086,.095,.08),.035),n=Rt(n,Ce(s,t,e,Pt(0,1.44,-.014),Pt(.138,1.412,-.008),.049,.043),.045),n=Rt(n,Xt(s-.052,t-1.355,e-.05,.06,.075,.042),.04),n=Rt(n,Xt(s-.071,t-1.29,e-.08,.066,.066,.062),.024),n=Ni(n,-Ce(s,t,e,Pt(0,1.21,.103),Pt(0,1.06,.104),.008,.008),.026),n=Ni(n,-Xt(s,t-1.062,e-.096,.0055,.009,.012),.008),n=Ni(n,-Ce(s,t,e,Pt(0,1.36,-.122),Pt(0,1.02,-.112),.011,.012),.036);n=Rt(n,Ce(s,t,e,Pt(.018,1.43,i?.066:.05),Pt(i?.16:.13,1.448,.012),.007,.006),.018);let r=md[i?"man":"woman"],o=Rt(Ce(s,t,e,r.hip,r.kn,i?.09:.092,i?.056:.049),Xt(s-r.kn.x-.008,t-(i?.75:.765),e-.012,i?.077:.078,i?.22:.19,i?.085:.086),.05);return i&&(o=Rt(o,Xt(s-.075,t-.575,e-.045,.026,.05,.026),.02)),o=Rt(o,Ce(s,t,e,r.kn,r.an,i?.051:.044,i?.035:.0275),.03),o=Rt(o,Xt(s-r.kn.x-.001,t-.37,e+.024,i?.052:.0455,.13,i?.055:.049),.03),o=Rt(o,Xt(s-r.kn.x,t-.508,e-.04,.034,.04,i?.031:.025),.025),Rt(n,o,.025)}function sS(s,t,e,i){let n=Math.abs(s),r=md[i?"man":"woman"];if(t>JM)return l0(n,t,e,i);if(t<.19)return Rt(nS(n,t,e,r.an,i?1:.88),Ce(n,t,e,r.kn,r.an,i?.051:.044,i?.035:.0275),.03);let o=u0(n,t,e,i);if(t>.95){o=Rt(o,Ce(n,t,e,Pt(0,1.42,-.008),Pt(0,1.57,.002),i?.06:.039,i?.056:.032),i?.04:.034),o=Rt(o,Ce(n,t,e,Pt(.014,1.44,i?.052:.04),Pt(i?.045:.032,1.575-(i?0:.02),-.012),.009,i?.011:.008),.016);let a=(x,y,w,M)=>{let R=y.x-x.x,_=y.y-x.y,g=Math.hypot(R,_),S=n-x.x-R*w,T=t-x.y-_*w;return[(S*R+T*_)/g,(T*R-S*_)/g-M]},[l,c]=a(r.sh,r.el,.55,i?.008:.003),[h,u]=a(r.sh,r.el,.45,i?-.012:-.006),[d,f]=a(r.el,r.wr,.24,0),[p,v]=a(r.sh,r.el,.12,.004),m=Ce(n,t,e,r.sh,r.el,i?.05:.0385,i?.04:.0295);m=Rt(m,Xt(p,v,e,i?.095:.075,i?.07:.05,i?.071:.05),.04),m=Rt(m,Xt(l,c,e-(i?.018:.01),i?.092:.09,i?.052:.036,i?.045:.033),.03),m=Rt(m,Xt(h,u,e+(i?.02:.012),i?.1:.095,i?.052:.036,i?.043:.033),.03),m=Rt(m,Ce(n,t,e,r.el,r.wr,i?.041:.0295,i?.028:.0205),.025),m=Rt(m,Xt(d,f,e-.002,.1,i?.05:.0345,i?.045:.032),.035),n>r.wr.x-.06&&(m=Rt(m,iS(n,t,e,r.wr,i?1:.88),.014)),o=Rt(o,m,.028)}return t>1.47?Rt(o,l0(n,t,e,i),.022):o}var gd=`
float suitEdge(vec3 p){
  float ax=abs(p.x), front=smoothstep(-.03,.03,p.z), ahead=step(0.,p.z);
  float cup=(length(vec2((ax-.076)/.073,(p.y-1.284)/.072))-1.)*.07; cup=max(max(cup,p.y-1.342+abs(ax-.082)*.55),(.012-p.z)*.7);
  float band=max(abs(p.y-1.229)-.0105,ax-.2);
  float strap=max(abs(ax-.082)-.0065,mix(1.229,1.325,ahead)-p.y); strap=max(strap,p.y-1.5);
  float line=mix(.806+smoothstep(.04,.18,ax)*.112,.81+smoothstep(.012,.18,ax)*.114,front);
  float brief=max(p.y-.968-ax*.05,(line-p.y)*.8); brief=max(brief,ax-.24);
  return min(min(cup,band),min(strap,brief));
}`;function rS(s,t,e){let i=Math.abs(s),n=.009+Math.max(.98-t,0)*.055+Math.sin(i*70+e*45+t*9)*.0022*be(.95,.7,t);return Ni(Ni(u0(i,t,e,!0)-n,t-1.012,.006),.615-t,.006)}var d0=`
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
}`,f0=(s,t,e)=>Math.sin(s*260+Math.sin(e*38)*2.2)*9e-4+Math.sin(s*110+e*60+t*25)*.0016,p0=`
float scalpEdge(vec3 p,float woman){ float ax=abs(p.x);
  float e=p.y-(mix(1.632,1.642,woman)+smoothstep(-.03,.075,p.z)*mix(.106,.101,woman)-ax*ax*2.2);
  return min(e,(length(vec3(ax-.082,p.y-1.676,p.z+.006)/vec3(.012,.034,.022))-1.)*.02); }`;function oS(s,t,e,i){if(!i&&t<1.45)return c0(s,t,e);let n=Math.abs(s),r=t+On,o=(i?1.632:1.642)+be(-.03,.075,e)*(i?.106:.101)-n*n*2.2,a=(1-be(-.006,i?.022:.03,r-o))*.0105,l=Xt(n,r-1.713,e+.016,i?.0815:.083,i?.0975:.0995,.1035);if(i?(l=Rt(l,Xt(s-.01,r-1.798,e-.034,.056,.022,.054),.03),l-=Math.sin(s*95+e*40)*Math.sin(e*75-s*30+r*40)*.0028):l=Rt(l,Xt(n,r-1.742,e+.062,.062,.06,.06),.03),l=Ni(l+a,1.625-r,.008),l=Ni(l,-Xt(n-.086,r-1.676,e+.004,.016,.03,.02),.006),l-=f0(s,r,e),i)return l;if(e>-.02&&t>1.45)for(let[c,h,u,d]of aS)l=Rt(l,Math.min(Ce(s,r,e,c,h,d*.8,d),Ce(s,r,e,h,u,d,.0028)),.011);return t>_n.hair0.y+.05||e>-.03?l:Rt(l,c0(s,t,e),.012)}function c0(s,t,e){let i=Math.sin(t*14)*.007*be(1.66,1.4,t),n=1;for(let r=0;r<5;r++)t<jc[r].y+.12&&t>jc[r+1].y-.12&&(n=Rt(n,Ce(s+i,t,e,jc[r],jc[r+1],h0[r],h0[r+1]),.035));return n-f0(s,t+On,e*.3)*2.2}var jc=Object.values(_n),h0=[.018,.036,.044,.043,.034,.006],aS=[[[.02,1.781,.045],[-.034,1.75,.075],[-.061,1.7,.066],.0085],[[.022,1.781,.047],[-.02,1.753,.082],[-.046,1.702,.079],.008],[[.024,1.781,.048],[-.006,1.756,.085],[-.029,1.704,.087],.008],[[.026,1.781,.048],[.008,1.757,.085],[-.012,1.709,.09],.0075],[[.028,1.781,.048],[.021,1.757,.082],[.007,1.718,.089],.0065],[[.031,1.78,.045],[.044,1.752,.072],[.056,1.71,.069],.0085],[[.034,1.778,.04],[.06,1.74,.06],[.072,1.68,.052],.009],[[-.01,1.78,.04],[-.055,1.74,.062],[-.071,1.68,.053],.009],[[.055,1.76,.03],[.076,1.69,.042],[.069,1.575,.05],.0085],[[-.055,1.76,.03],[-.076,1.69,.042],[-.069,1.565,.05],.0085]].map(([s,t,e,i])=>[Pt(...s),Pt(...t),Pt(...e),i]),m0=1.6915,lS=s=>Math.max(.0185*Math.max(1-Math.abs((s-.45)/.4)**3,0)**.42,.0026),g0=`
float lensEdge(vec3 p){ float b=atan(abs(p.x)/.083,(p.z-.004)/.103);
  return .0185*pow(max(1.-pow(abs((b-.45)/.4),3.),0.),.42)-abs(p.y-${m0})-.0021; }`;function cS(s){let t=[],e=s?.0855:.0825,i=92;for(let n=0;n<=10;n++){let r=[];for(let o=0;o<=i;o++){let a=(o/i*2-1)*1.93,l=Math.abs(a),c=lS(l),h=n/10*2-1,u=m0-On-h*c-be(.9,1.3,l)*-.004,d=1-h*h*.02;r.push(Pt(Math.sin(a)*e*d,u,.004+Math.cos(a)*.103*d))}t.push(r)}return ii(t)}function Qc(s,t,e){let i=s.attributes.position.count,n=Pt(0,0,0),r=Pt(0,0,0),o=new Uint16Array(i*4),a=new Float32Array(i*4),l=new Float32Array(e.length),c=e.map(h=>{let u=Vs[h],d=t[u.a],f=t[u.b];return{k:h,a:d,b:u.extend?f.clone().add(f.clone().sub(d).setLength(u.extend)):f,r:u.r}});for(let h=0;h<i;h++){n.fromBufferAttribute(s.attributes.position,h);let u=1e9,d=0;c.forEach((p,v)=>{l[v]=jm(n,p.a,p.b,r)-p.r,u=Math.min(u,l[v])});let f=[];c.forEach((p,v)=>{let m=Math.exp(-(l[v]-u)/.028);m>.004&&f.push([p.k,m])}),f.sort((p,v)=>v[1]-p[1]).length=Math.min(f.length,4);for(let p of f)d+=p[1];f.forEach(([p,v],m)=>{o[h*4+m]=p,a[h*4+m]=v/d})}return s.setAttribute("skinIndex",new Je(o,4)),s.setAttribute("skinWeight",new Je(a,4)),s.deleteAttribute("uv"),s}var hS=[["pelvis","belly"],["belly","chest"],["chest","head"],["pelvis","chest"],["shL","shR"],["shL","chest"],["shR","chest"],["shL","pelvis"],["shR","pelvis"],["hipL","hipR"],["hipL","pelvis"],["hipR","pelvis"],["hipL","chest"],["hipR","chest"],["shL","hipR"],["shR","hipL"],["shL","hipL"],["shR","hipR"],["belly","shL"],["belly","shR"],["belly","hipL"],["belly","hipR"],["head","shL"],["head","shR"],["shL","elL"],["elL","wrL"],["shR","elR"],["elR","wrR"],["hipL","knL"],["knL","anL"],["hipR","knR"],["knR","anR"],["anL","toL"],["anR","toR"]],uS=new Set(["pelvis-chest","shL-pelvis","shR-pelvis","hipL-chest","hipR-chest","shL-hipR","shR-hipL","shL-hipL","shR-hipR","belly-shL","belly-shR","belly-hipL","belly-hipR","head-shL","head-shR"]),dS={[-1]:4,0:2.4,1:1.6,2:1.05,3:.75};function fS(s){let t=s==="man",e=md[s],i=.0052,n={pelvis:Pt(0,.96,0),belly:Pt(0,1.12,.002),chest:Pt(0,1.42,0),head:Pt(0,1.67-On,.015)};for(let d in e)n[`${d}L`]=e[d],n[`${d}R`]=Pt(-e[d].x,e[d].y,e[d].z);let r=Object.keys(n),o={...n,..._n},a=(d,f)=>n[d].distanceTo(n[f]),l=(d,f,p)=>sS(d,f,p,t),c=e.wr.x,h=[],u=hS.map(([d,f])=>({a:d,b:f,d:a(d,f),flex:uS.has(`${d}-${f}`)}));return{sex:s,bind:o,names:r,links:u,sdf:l,arm1:a("shL","elL"),arm2:a("elL","wrL"),leg1:a("hipL","knL"),leg2:a("knL","anL"),foot:a("anL","toL"),spine1:a("pelvis","belly"),spine2:a("belly","chest"),neck:a("chest","head"),shoulder:e.sh.x,hip:e.hip.x,geometry(d){if(h[d])return h[d];let f=dS[d],p=i*f,v=.0125*f,m=v*2.2,x=(M,R,_,g)=>Yc(l,M,R,_,g),y=[x([-c-.01,.1-m,-.19],[c+.01,1.49+m,.19],v,!0),x([-.11,1.49-m,-.13],[.11,1.8,.14],p,!0)];for(let M of[1,-1]){let R=[c-.01-m,c+.13],_=[e.an.x-.06,e.an.x+.07],g=([S,T])=>M>0?[S,T]:[-T,-S];y.push(x([g(R)[0],.98,-.05],[g(R)[1],1.17,.15],p*.9),x([g(_)[0],-.02,-.1],[g(_)[1],.1+m,.2],p))}let w=(M,R,_)=>Yc((g,S,T)=>oS(g,S,T,t),[-.1,M,t?-.14:-.27],[.1,R,.12],_);return h[d]={body:Qc(we(y),o,a0),wear:t&&Qc(Yc(rS,[-.26,.58,-.2],[.26,1.05,.2],.0125*f,!0),o,a0),hair:Qc(we(t?[w(1.56,1.82,.0055*f)]:[w(1.5,1.82,.0038*f),w(.96,1.5+.02*f,.0066*f)]),o,t?[2]:KM),glasses:t&&Qc(cS(t),o,[2])}}}}var pS={},xd=s=>pS[s]||=fS(s);var mS=C,oe=(s,t,e)=>new mS(s,t,e),re=oe(0,0,0),ni=oe(0,0,0),on=oe(0,0,0);function vd(s,t,e,i){return ni.subVectors(t,s).normalize(),re.copy(e).addScaledVector(ni,-e.dot(ni)),re.lengthSq()<1e-8&&re.set(ni.y,-ni.x,.01),re.normalize(),on.crossVectors(re,ni),i.makeBasis(re,ni,on).setPosition(s)}var x0=oe(1,0,0),la=Object.keys(_n),Md={pelvis:.45,belly:.55,chest:.4,head:.9,sh:.65,hip:.6,el:1.2,wr:1.6,kn:1,an:1.4,to:1.8},Bn=s=>Md[s]??Md[s.slice(0,-1)],gS=[["shL","wrL",.24],["shR","wrR",.24],["hipL","anL",.4],["hipR","anR",.4],["knL","knR",.15],["anL","anR",.13],["knL","toL",.42],["knR","toR",.42],["wrL","chest",.22],["wrR","chest",.22],["elL","pelvis",.2],["elR","pelvis",.2],["knL","chest",.36],["knR","chest",.36],["wrL","head",.17],["wrR","head",.17]].map(([s,t,e])=>({a:s,b:t,d:e})),xS=[["knL","knR",.55],["anL","anR",.85]].map(([s,t,e])=>({a:s,b:t,d:e})),vS=Vs.slice(0,11).map((s,t)=>({a:s.a,b:s.b,r:t<2?.15:t===2?.1:t<7?.055:.075,zone:t===2?"head":t<2?"body":"limb"})),th=class{constructor(t){this.colors={uA:{value:new Tt},uB:{value:new Tt},uSkin:{value:new Tt},uHair:{value:new Tt},uWoman:{value:0},uIris:{value:new Tt},uFace:{value:new Qt},uDamp:{value:0},uWetness:Di.uWetness,uWetTime:kr},this.bones=Vs.map(()=>{let o=new xr;return o.matrixAutoUpdate=!1,o}),this.body=xd("man");let{bind:e,names:i}=this.body;this.joints={},this.local={},this.prev={},this.saved={},this.hint={},this.react={};for(let o of i){for(let a of["joints","local","prev","saved"])this[a][o]=e[o].clone();this.react[o]={o:oe(0,0,0),v:oe(0,0,0)}}this.tail=la.map(o=>({p:_n[o].clone(),o:_n[o].clone()})),this.headSide=x0.clone(),this.skeleton=new xo(this.bones,this.bones.map(()=>new Yt));let n=(o,a,l={},c="")=>pi(new Ii(o),{uniforms:this.colors,vertexHead:`varying vec3 vP; uniform float uWoman;
${c?gd:""}
`,vertex:{begin_vertex:`vP=position;${c}`},fragmentHead:`varying vec3 vP; uniform vec3 uA,uB,uSkin,uHair,uIris; uniform vec4 uFace; uniform float uWoman;
const float DROP=${On};
${Si}${Fn}${Ur}${gd}${p0}${g0}${d0}
`,fragment:{color_fragment:a,...l}}),r={body:n({roughness:.5,clearcoat:.22,clearcoatRoughness:.38},`
        vec3 p=vP; float ax=abs(p.x); vec3 c=uSkin; vec3 warm=c*vec3(1.16,.76,.68);
        float n=vnoise(p.xy*19.+p.z*17.)*.6+vnoise(p.zy*47.)*.4; c*=.95+.09*n;
        float flush=exp(-pow(length(vec3(ax-.046,p.y+DROP-1.664,p.z-.072))/.026,2.))*(.35+.05*uWoman)+exp(-pow((p.y-.5)/.05,2.))*step(0.,p.z)*.35+exp(-pow(length(vec3(ax,p.y+DROP-1.664,p.z-.108))/.012,2.))*.3+smoothstep(.0125,.004,length(vec2((p.y+DROP-1.676)*.5,p.z+.004)))*step(.079,ax)*step(1.6,p.y)*.8+smoothstep(.67,.72,ax)*.45+smoothstep(.05,.01,p.y)*.45;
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
        reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(1.14,1.,.93),1.-max(suit,scalp));`},"if(uWoman>.5&&position.y<1.52) transformed+=objectNormal*.0018*smoothstep(.002,-.003,suitEdge(position));"),wear:n({roughness:.72,side:Se},`
        vec3 c=uA; float leaf=vnoise(vP.xy*30.+vP.z*22.)+.5*vnoise(vP.yx*64.+vP.z*40.); c=mix(c,uB,smoothstep(.96,.99,leaf)*.9);
        c=mix(c,uB,smoothstep(.978,.98,vP.y)); c=mix(c,uB,smoothstep(.0055,.0045,abs(vP.y-.638)));
        diffuseColor.rgb=c*(.9+.14*vnoise(vP.xy*420.))*(1.-.32*uDamp*uWetness);`,{roughnessmap_fragment:"roughnessFactor=mix(roughnessFactor,.4,uDamp*uWetness);"}),hair:n({roughness:.5,sheen:.5,sheenRoughness:.4,sheenColor:new Tt(.5,.4,.32)},`
        float down=smoothstep(1.7,1.6,vP.y)*uWoman; vec2 along=mix(vec2(vP.x*430.+vP.z*70.,vP.y*14.+vP.z*22.),vec2(vP.x*430.+vP.z*360.,vP.y*13.),down);
        float s=vnoise(along)*.6+vnoise(along*vec2(.31,.7)+9.)*.4; vec3 c=uHair*(.45+1.05*s); c=mix(c,uHair*1.9+.03,smoothstep(.62,.9,vnoise(along*vec2(.17,.4)+31.))*.4);
        float tie=smoothstep(.013,.011,length(vP+vec3(0.,DROP,0.)-vec3(0.,1.752,-.108))-.015); c=mix(c,uB,tie*uWoman);
        diffuseColor.rgb=c*(1.-.4*uDamp*uWetness);`,{normal_fragment_maps:"normal=bumpNormal(normal,vViewPosition,s*.0016);",roughnessmap_fragment:"roughnessFactor=(.36+.34*s)*(1.-.42*uDamp*uWetness);"}),glasses:n({roughness:.06,metalness:.9,clearcoat:1,side:Se},`
        float ly=vP.y+DROP-1.6915, lens=smoothstep(0.,.0008,lensEdge(vP+vec3(0.,DROP,0.)))*step(.03,vP.z); diffuseColor.rgb=mix(vec3(.015),mix(vec3(.05,.035,.03),vec3(.42,.24,.13),smoothstep(.014,-.02,ly)),lens);`)};this.meshes=Object.keys(r).map(o=>{let a=new go(new me,r[o]);return a.bindMode=Ll,a.bind(this.skeleton,new Yt),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,t.add(a),a.userData.part=o,a}),this.sway=oe(0,0,0),this.swayVel=oe(0,0,0),this.steer=0,this.stand=0,this.fly=0,this.climb=0,this.dip=0,this.dipVel=0,this.wasAir=!1,this.look=0,this.level=2,this.clock=0,this.shown=!0,this.blinkAt=Math.random()*3.7,this.recover(),this.setBody("man")}setBody(t){if(this.sex===t)return;this.sex=t,this.colors.uWoman.value=t==="woman"?1:0,this.body=xd(t);let{bind:e}=this.body,i=new Yt;this.skeleton.boneInverses=Vs.map((n,r)=>vd(e[n.a],e[n.b],this.#t(r)||x0,i).clone().invert()),this.setLevel(this.level)}#t(t){if(t<3||t>12)return null;let e=Vs[t].a.slice(-1),[i,n,r]=t<7?["sh","el","wr"]:["hip","kn","an"],{bind:o}=this.body;return oe(0,0,0).crossVectors(v0.subVectors(o[n+e],o[i+e]),y0.subVectors(o[r+e],o[n+e])).normalize()}setLevel(t){this.level=t;let e=this.body.geometry(t);for(let i of this.meshes){let n=e[i.userData.part];n&&(i.geometry=n),i.visible=this.shown&&!!n}}setColors(t,e,i,n,r){this.colors.uA.value.set(t),this.colors.uB.value.set(e),this.colors.uSkin.value.set(i),this.colors.uHair.value.set(n),this.colors.uIris.value.set(r)}recover(){this.hold={L:1,R:1},this.letGo={L:0,R:0},this.tone=1,this.stirred=0;for(let t in this.react)this.react[t].o.set(0,0,0),this.react[t].v.set(0,0,0)}jolt(t,e,i){this.swayVel.add(re.set(t,e,i))}strike(t,e,i){for(let r in this.react){let o=Math.exp(-this.local[r].distanceToSquared(t)/.075)*Bn(r);this.react[r].v.addScaledVector(e,o)}this.stirred=1.6,this.tone=Math.min(this.tone,1-.75*ct(i,0,1)),this.jolt(e.x*.55,.35*i,e.z*.55);let n=this.local.chest.x-t.x<0?"L":"R";i>.45&&(this.letGo[n]=Math.max(this.letGo[n],.3+i*.55))}nearest(t){let e=9,i="body";for(let n of vS){re.subVectors(this.joints[n.b],this.joints[n.a]);let r=ct(ni.subVectors(t,this.joints[n.a]).dot(re)/re.lengthSq(),0,1);on.copy(this.joints[n.a]).addScaledVector(re,r);let o=on.distanceTo(t)-n.r;o<e&&(e=o,i=n.zone,_0.copy(on))}return{gap:e,zone:i,at:_0.clone()}}updateRide(t,{steer:e,speed:i,air:n,rise:r,accel:o,look:a,kick:l,kickPoint:c},h){let u=this.local,d=this.sway,f=this.swayVel,p=this.body,v=this.tone;this.clock+=h,this.tone=Math.min(v+h*(.35+v*.9),1);for(let et of["L","R"])this.letGo[et]=Math.max(this.letGo[et]-h,0),this.hold[et]=Re(this.hold[et],this.letGo[et]>0?0:1,this.letGo[et]>0?22:9,h);for(let et=0,ft=h/2;et<2;et++)f.addScaledVector(d,-(35+80*v)*ft).addScaledVector(o,-.42*ft).multiplyScalar(Math.exp(-(4+7*v)*ft)),d.addScaledVector(f,ft);d.x=ct(d.x,-.42,.42),d.y=ct(d.y,-.2,.22),d.z=ct(d.z,-.25,.25),this.steer=Re(this.steer,e,7,h),this.look=Re(this.look,a,6,h),this.wasAir&&!n&&(this.dipVel+=ct(this.fallSpeed*.3,.3,2.4)),n&&(this.fallSpeed=Math.max(-r,0)),this.wasAir=n,this.fly=Re(this.fly,n?1:0,n?7:10,h),this.climb=Re(this.climb,n?ct(r/5,-1,1):0,7,h);for(let et=0,ft=h/2;et<2;et++)this.dipVel=(this.dipVel-this.dip*95*ft)*Math.exp(-13*ft),this.dip=ct(this.dip+this.dipVel*ft,-.05,.2);let{fly:m,climb:x,dip:y}=this,w=Math.max(x,0),M=Math.max(-x,0),R=m*(1-Math.abs(x)),_=t.elements;this.stand=Re(this.stand,n?1.5-w*1.5-M*.7:ct(i/26,0,1)*.55,6,h);let g=this.steer,S=this.stand,T=0,E=0,I=0;l&&(I=l.side,T=be(0,.13,l.t)*(1-be(.42,.64,l.t)),E=be(.13,.235,l.t)*(1-be(.32,.48,l.t)));let L=g*.34+d.x*1.5+ct(_[1],-.5,.5)*.6*m-I*(E*.5+T*.12),D=.6+ct(i/30,0,1)*.22+(ct(_[9],-.5,.5)*.6+w*.25-M*.15)*m+R*.4+y*1.6+d.z*1.4-d.y*1.1-E*.25;u.pelvis.set(g*.11+Math.sin(this.clock*5)*.025*m+d.x*.35+I*(E*.13-T*.03),.835+S*.17+d.y*.65+T*.09-y,-.36-S*.09+d.z*.4+(w*.06-M*.2)*m);let O=new Oe().setFromAxisAngle(e0,g*.42),B={L:null,R:null};for(let[et,ft]of[["L",1],["R",-1]])B[et]=oe(Hs.x*ft,Hs.y,Hs.z).applyQuaternion(O).add(Zc);let z=g*.3+I*E*.35,k=oe(0,1,0),Y=oe(1,0,0),W=(p.arm1+p.arm2)*.97+.07;for(let et=0;et<6;et++){k.set(Math.sin(L),Math.cos(L)*Math.cos(D),Math.cos(L)*Math.sin(D)),u.belly.copy(u.pelvis).add(re.set(k.x*.5,1,k.z*.35).setLength(p.spine1)),u.chest.copy(u.belly).addScaledVector(k,p.spine2),Y.set(Math.cos(z),0,-Math.sin(z)).addScaledVector(k,-(Math.cos(z)*k.x-Math.sin(z)*k.z)).normalize(),u.shL.copy(u.chest).addScaledVector(Y,p.shoulder).addScaledVector(k,-.01),u.shR.copy(u.chest).addScaledVector(Y,-p.shoulder).addScaledVector(k,-.01);let ft=0;for(let ht of["L","R"]){let Ut=(ni.subVectors(B[ht],u[`sh${ht}`]).length()-W)*be(.5,1,this.hold[ht]);Ut>ft&&(ft=Ut,on.copy(ni).normalize())}if(ft<.002)break;D=Math.min(D+ft*1.1,1.35),u.pelvis.addScaledVector(on,ft*.6)}let Z=I*E*.5,rt=I*(T*.15+E*.25),at=oe(Math.cos(Z),Math.sin(rt),-Math.sin(Z)).normalize();u.hipL.copy(u.pelvis).addScaledVector(at,p.hip),u.hipR.copy(u.pelvis).addScaledVector(at,-p.hip),u.hipL.y-=.03,u.hipR.y-=.03;let Ft=this.look,q=k.clone().multiplyScalar(.45).add(oe(-L*.25,.8,.16)).normalize();u.head.copy(u.chest).addScaledVector(q,p.neck),u.head.z+=.03;let gt=oe(Math.cos(Ft),-L*.35,-Math.sin(Ft));for(let[et,ft]of[["L",1],["R",-1]]){let ht=B[et],Ut=ht.clone().sub(u[`sh${et}`]).normalize(),Ae=ht.addScaledVector(Ut,-.075);Ae.y+=.012;let zt=1-this.hold[et];zt>.001&&Ae.lerp(oe(u[`sh${et}`].x+ft*(.36+.08*Math.sin(this.clock*11)),u[`sh${et}`].y+.12+.2*Math.sin(this.clock*8+ft),u[`sh${et}`].z+.18*Math.cos(this.clock*8+ft)),be(0,1,zt)),Ku(u[`sh${et}`],Ae,p.arm1,p.arm2,oe(ft*1.1,-.35+S*.3,-.55),u[`el${et}`],u[`wr${et}`]);let jt=oe(ft*.385,.115,-.3),he=oe(ft*(.55+Math.abs(g)*.2),.4,1),Q=oe(ft*.12,-.25,1);l&&ft===I&&(jt.lerp(oe(ft*.42,.88,-.08),T),jt.lerp(c||oe(ft*1.35,1,.05),E),he.lerp(oe(ft*.35,1,.7),T),Q.lerp(oe(ft*.25,.75,.75),Math.max(T*.6,E))),Ku(u[`hip${et}`],jt,p.leg1,p.leg2,he,u[`kn${et}`],u[`an${et}`]),u[`to${et}`].copy(u[`an${et}`]).add(Q.setLength(p.foot))}this.#n(h);for(let et of p.names)this.joints[et].copy(u[et]).applyMatrix4(t);this.headSide.copy(gt).transformDirection(t)}#n(t){if(this.stirred<=0||t<=0)return;this.stirred-=t;let e=this.local,i=Math.min(t,.034)/2,n=45+150*this.tone,r=5+11*this.tone,o=ct(this.stirred*3,0,1),a=l=>l[0]==="a"||l[0]==="t"||l==="pelvis"?0:l[0]==="h"&&l!=="head"?.15:l[0]==="w"?1.4*(1-this.hold[l[2]]):Bn(l);for(let l in this.react){let{o:c,v:h}=this.react[l];for(let u=0;u<2;u++)h.addScaledVector(c,-n*i).multiplyScalar(Math.exp(-r*i)),c.addScaledVector(h,i);c.clampLength(0,.42),a(l)>0&&e[l].addScaledVector(c,o*Math.min(a(l)*1.6,1))}for(let l=0;l<6;l++)for(let c of this.body.links)c.flex||this.#r(e,c.a,c.b,c.d,a(c.a),a(c.b))}finish(t,e,i){this.#c(t),this.sex==="woman"&&(this.#e(t,e),this.#i(e,i))}#e(t,e){let i=this.colors.uFace.value,n=(this.clock+this.blinkAt)%3.7,r=n<.16?Math.sin(n/.16*Math.PI):0,o=t?0:be(.75,.35,this.tone);i.x=Re(i.x,ct(this.look*1.2+this.steer*.5,-1,1),9,e),i.y=Math.max(r,Re(i.y,o*.75,20,e)),i.z=Re(i.z,t?.9:o*.8,14,e),i.w=Re(i.w,t?1:-o,14,e)}#i(t,e){let i=this.tail,n=this.bones[2].matrixWorld,r=this.skeleton.boneInverses[2],o=Math.min(t,.05)/3,a=u=>SS.copy(_n[u]).applyMatrix4(r).applyMatrix4(n),l=a("hair0").clone();i[0].p.distanceToSquared(l)>9&&i.forEach((u,d)=>{u.p.copy(a(la[d])),u.o.copy(u.p)});let c=i[0].p.clone(),h=bS.copy(this.joints.head).setY(this.joints.head.y+.042);for(let u=1;u<=3&&o>0;u++){i[0].p.lerpVectors(c,l,u/3),i[0].o.copy(i[0].p);for(let d=1;d<i.length;d++){let f=i[d];re.subVectors(f.p,f.o);let p=re.length()/o,v=e>f.p.y;re.multiplyScalar(Math.exp(-(v?6:1.2+p*.11)*o)),f.o.copy(f.p),f.p.add(re),f.p.y+=(v?2:-9.81)*o*o,f.p.x+=Math.sin(this.clock*17+d)*p*.05*o*o*60,f.p.lerp(a(la[d]),.012/d)}for(let d=0;d<5;d++)for(let f=1;f<i.length;f++){let p=_n[la[f]].distanceTo(_n[la[f-1]]);re.subVectors(i[f].p,i[f-1].p);let v=re.length()||1e-5,m=f===1?1:.6;i[f].p.addScaledVector(re,(p-v)/v*m),f>1&&i[f-1].p.addScaledVector(re,-(p-v)/v*(1-m)),re.subVectors(i[f].p,h);let x=re.length();x<.128&&i[f].p.addScaledVector(re,.128/(x||1)-1),ni.subVectors(this.joints.chest,this.joints.pelvis);let y=ct(on.subVectors(i[f].p,this.joints.pelvis).dot(ni)/ni.lengthSq(),0,1.15);on.addScaledVector(ni,-y);let w=on.length();w<.15&&i[f].p.addScaledVector(on,.15/(w||1)-1)}}for(let u=0;u<i.length-1;u++)vd(i[u].p,i[u+1].p,this.headSide,this.bones[13+u].matrixWorld)}startRagdoll(t,e,i,n,r,o){let{names:a}=this.body,l=oe(0,0,0),c=1/60;for(let h of a){let u=this.joints[h];l.crossVectors(e,re.subVectors(u,i)).clampLength(0,5).add(t),l.addScaledVector(n,.55+(r?.9*Math.exp(-u.distanceToSquared(r)/.12)*Bn(h):.45*ct((u.y-this.joints.pelvis.y)*2+.4,0,1))),l.x+=(Math.random()-.5)*.6,l.z+=(Math.random()-.5)*.6,this.prev[h].copy(u).addScaledVector(l,-c)}this.ragStep=c,this.age=0,this.phase=Math.random()*6,this.slack=r?.35:.15,this.cling=o?{n:`wr${o}`,sh:`sh${o}`,t:.3+Math.random()*.4,at:this.joints[`wr${o}`].clone()}:null}updateRagdoll(t,{ocean:e,terrain:i,world:n,viewTime:r,racers:o},a){let l=Math.max(Math.ceil(t*60-.2),1),c=t/l,h=this.joints,{names:u,links:d}=this.body,f=0,p=0,v=o.filter(x=>x.pos.distanceToSquared(h.pelvis)<16&&(x!==a||this.age>.45)),m=x=>wS.set(Hs.x*(x==="L"?1:-1),Hs.y,Hs.z).add(Zc).applyMatrix4(a.matrix);for(let x=0;x<l&&c>0;x++){let y=c/this.ragStep;this.ragStep=c,this.age+=c,this.clock+=c;let w=e.height(h.chest.x,h.chest.z,r)-h.chest.y>-.05;this.#a(c,w);for(let R of u){let _=h[R],g=this.prev[R],S=Md[R]!==void 0||R[0]==="s",T=e.height(_.x,_.z,r)-_.y,E=(_.x-g.x)*y,I=(_.y-g.y)*y,L=(_.z-g.z)*y,D=-9.81;if(T>0){let O=Math.hypot(E,L)/c,B=Math.hypot(O,I/c),z=Math.exp(-(1.5+B*.15)*c);B>6&&T<.25&&(f=Math.max(f,B)),S&&T<.22&&O>8&&(D+=Math.min(O*O*.3,60)*(1-T/.22)),E*=z,I*=Math.exp(-(3.2+B*.22)*c),L*=z,D+=9.81*(R==="chest"||R==="head"||R[0]==="s"?1.95:S?1.25:1.02)*Math.min(T/.18,1.3)}g.copy(_),_.x+=E,_.y+=I+D*c*c,_.z+=L}let M=this.cling;M&&(M.t-=c,M.at.copy(m(M.n[2])),(M.t<=0||h[M.sh].distanceTo(M.at)>.95)&&(this.cling=null));for(let R=0;R<10;R++){for(let{a:_,b:g,d:S}of d)this.#r(h,_,g,S,Bn(_),Bn(g));for(let{a:_,b:g,d:S}of gS)h[_].distanceToSquared(h[g])<S*S&&this.#r(h,_,g,S,Bn(_),Bn(g));for(let{a:_,b:g,d:S}of xS)h[_].distanceToSquared(h[g])>S*S&&this.#r(h,_,g,S,1,1);this.#s(),this.cling&&h[this.cling.n].copy(this.cling.at)}for(let R of u){let _=h[R],g=this.prev[R];for(let I of v)p=Math.max(p,this.#o(_,g,I,c));let S=i.heightAt(_.x,_.z)+.05,T=n.rampAt(_.x,_.z),E=T&&T.y>S&&_.y>T.y-.6?T.y+.05:S;_.y<E&&(p=Math.max(p,(g.y-_.y)/c),_.y=E,g.y=E,g.x+=(_.x-g.x)*.22,g.z+=(_.z-g.z)*.22)}this.#l(3)}return this.headSide.subVectors(h.shL,h.shR),{splash:f,knock:p}}#o(t,e,i,n){re.subVectors(t,i.pos);let r=re.dot(i.Z);if(Math.abs(r)>1.45)return 0;re.addScaledVector(i.Z,-ct(r,-1.05,1.05));let o=re.length(),a=.5;if(o>a||o<1e-4)return 0;re.divideScalar(o),ni.subVectors(t,e).addScaledVector(i.vel,-n);let l=-ni.dot(re)/n;return t.addScaledVector(re,a-o),l>0?(ni.addScaledVector(re,l*n*1.15).multiplyScalar(.8).addScaledVector(i.vel,n),e.subVectors(t,ni),i.vel.addScaledVector(re,-Math.min(l,8)*.02)):e.addScaledVector(re,a-o),l}#a(t,e){let i=this.joints,n=ct((this.age-this.slack)*2.2,0,1)*(e?30:70);if(yd.subVectors(i.chest,i.pelvis).normalize(),_d.subVectors(i.shL,i.shR).normalize(),Vr.crossVectors(_d,yd),n<=0)return;let r=this.age,o=oe(0,0,0),a=(l,c,h,u,d)=>{let f=TS.copy(i[c]).addScaledVector(_d,h).addScaledVector(yd,u).addScaledVector(Vr,d).sub(i[l]).multiplyScalar(n).clampLength(0,45);i[l].addScaledVector(f,t*t),o.addScaledVector(f,-t*t*.12)};for(let[l,c]of[["L",1],["R",-1]]){let h=r*(e?3.6:10)+this.phase+(c>0?0:2.4),u=Math.sin(h),d=Math.cos(h);e?(a(`wr${l}`,`sh${l}`,c*(.38+.1*d),.02+.08*u,.28),a(`kn${l}`,`hip${l}`,c*.08,-.36,.16+.16*u),a(`an${l}`,`kn${l}`,0,-.38,-.12+.14*d)):(a(`wr${l}`,`sh${l}`,c*.34,.2+.24*u,.22+.2*d),a(`kn${l}`,`hip${l}`,c*.1,-.26+.1*u,.28),a(`an${l}`,`kn${l}`,0,-.28,-.24+.14*d))}i.chest.add(o),i.pelvis.add(o)}#s(){let t=this.joints;for(let e of["L","R"])for(let[i,n,r,o]of[["hip","kn","an",1],["sh","el","wr",-1]]){let a=t[n+e],l=re.copy(t[i+e]).add(t[r+e]).multiplyScalar(.5).sub(a).dot(Vr)*o;l>0&&(a.addScaledVector(Vr,l*o*.3),t[i+e].addScaledVector(Vr,-l*o*.1),t[r+e].addScaledVector(Vr,-l*o*.2))}}#r(t,e,i,n,r,o){let a=t[e],l=t[i],c=r+o;if(c<=0)return;re.subVectors(l,a);let h=re.length()||1e-5;re.multiplyScalar((h-n)/h/c),a.addScaledVector(re,r),l.addScaledVector(re,-o)}#l(t){for(let e=0;e<t;e++)for(let{a:i,b:n,d:r}of this.body.links)this.#r(this.joints,i,n,r,Bn(i),Bn(n))}savePose(){for(let t of this.body.names)this.saved[t].copy(this.joints[t]);this.recover()}blendFromSaved(t){let e=be(0,1,t),i=Math.sin(t*Math.PI)*.35;for(let n of this.body.names)this.joints[n].lerpVectors(this.saved[n],this.joints[n],e),this.joints[n].y+=i;this.#l(8)}#c(t){let e=this.joints,i=_S.subVectors(e.hipL,e.hipR),n=MS.subVectors(e.shL,e.shR),r=(l,c,h,u)=>{let d=yS.crossVectors(v0.subVectors(e[h],e[c]),y0.subVectors(e[u],e[h])),f=this.hint[l]||=oe(0,0,0);return d.lengthSq()<1e-7||(d.normalize(),t&&f.lengthSq()>0?(d.dot(f)<0&&d.negate(),f.lerp(d,.35).normalize()):f.copy(d)),f},o={L:r("aL","shL","elL","wrL"),R:r("aR","shR","elR","wrR")},a={L:r("lL","hipL","knL","anL"),R:r("lR","hipR","knR","anR")};for(let l=0;l<13;l++){let c=Vs[l],h=c.a[c.a.length-1],u=l===0?i:l===1?n:l===2?this.headSide:l<7?o[h]:a[h];vd(e[c.a],e[c.b],u,this.bones[l].matrixWorld)}}get center(){return this.joints.pelvis}set visible(t){this.shown=t,this.setLevel(this.level)}},v0=oe(0,0,0),y0=oe(0,0,0),yS=oe(0,0,0),_S=oe(0,0,0),MS=oe(0,0,0),_0=oe(0,0,0),SS=oe(0,0,0),bS=oe(0,0,0),wS=oe(0,0,0),yd=oe(0,1,0),_d=oe(1,0,0),Vr=oe(0,0,1),TS=oe(0,0,0);var Xe=C,ls=380,kn=new Xe(340,360,95),w0=9.81,T0=5600,AS=T0/961,ha=[];for(let[s,t,e]of[[-1.4,.44,-.24],[-.5,.48,-.3],[.45,.46,-.3],[1.35,.24,-.08]])for(let i of[-1,0,1])ha.push(new Xe(i*t,e+Math.abs(i)*.08,s));var RS=ls*w0/ha.length/.24,M0=.225,CS=.4,S0=.66,zn=new Xe,oi=new Xe,Pe=new Xe,PS=new Xe,Sd=new Xe,qe=new Xe,Gs=new Oe,ca={},b0=new Yt,IS=new Xe,Hn={margin:5,free:1,limit:3,skip:30,shoved:2},eh=class{constructor(t,e,i){this.index=t,this.world=i,this.model=i0(),this.rider=new th(e),e.add(this.model.group),this.pos=new Xe,this.vel=new Xe,this.quat=new Oe,this.omega=new Xe,this.prevPos=new Xe,this.prevQuat=new Oe,this.X=new Xe(1,0,0),this.Y=new Xe(0,1,0),this.Z=new Xe(0,0,1),this.mass=ls,this.inertia=kn,this.stun=0,this.lastVel=new Xe,this.accel=new Xe,this.input={throttle:0,brake:0,steer:0,boost:!1},this.wake={x:0,z:0,px:0,pz:0,hx:0,hz:0,fx:0,fz:1,push:0,foam:0,lift:1},this.matrix=new Yt,this.view=this.model.group.position,this.puppet=null,this.slot=t,this.damp=.4}setPreset(t,e){Object.assign(this,{name:e?"YOU":t.name,color:t.a,isPlayer:e}),this.model.setColors(t.a,t.b,t.flag),this.rider.setBody(t.sex),this.rider.setColors(t.a,t.b,t.skin,t.hair,t.eyes||"#5a3a22")}place(t,e){let{course:i,ocean:n}=this.world,r=i.tangentAt(t);i.at(t,e,this.pos),this.pos.y=n.height(this.pos.x,this.pos.z,this.world.time)+.15,this.quat.setFromAxisAngle(qe.set(0,1,0),Math.atan2(r.x,r.z)),this.vel.set(0,0,0),this.omega.set(0,0,0),this.lastVel.set(0,0,0),this.prevPos.copy(this.pos),this.prevQuat.copy(this.quat),this.courseIndex=i.nearest(this.pos.x,this.pos.z).index,this.syncAxes()}reset(t,e){this.place(t,e),Object.assign(this,{dist:t,lap:1,balance:100,boost:this.isPlayer?25:45,state:"ride",timer:0,kick:null,kickCooldown:0,airTime:0,wet:1,finished:0,offTime:0,stuck:0,protect:0,kos:0,upside:0,slam:0,sore:0,boosting:!1,lateral:0,power:1,invuln:0,stun:0,attack:null,drift:{held:0,side:0},burst:0,out:null,away:0,shoved:0}),this.rider.recover(),this.input.throttle=this.input.brake=this.input.steer=0}syncAxes(){this.X.set(1,0,0).applyQuaternion(this.quat),this.Y.set(0,1,0).applyQuaternion(this.quat),this.Z.set(0,0,1).applyQuaternion(this.quat)}get speed(){return this.vel.dot(this.Z)}get riding(){return this.state==="ride"}toWorld(t){return t.applyMatrix4(this.matrix)}toLocal(t){return t.applyMatrix4(b0.copy(this.matrix).invert())}step(t){let{ocean:e,terrain:i,world:n,time:r}=this.world,o=this.input,a=this.state==="ride";if(this.puppet){this.puppet.step(t,r);return}this.prevPos.copy(this.pos),this.prevQuat.copy(this.quat),this.syncAxes();let l=PS.set(0,-ls*w0,0),c=Sd.set(0,0,0),h=0,u=!1,d=0,f=this.speed,p=ct(Math.abs(f)/26,0,1.2),v=this.omega.clone().applyQuaternion(this.quat),m=!1;for(let z=0;z<ha.length;z++){zn.copy(ha[z]).applyQuaternion(this.quat),oi.copy(this.pos).add(zn),Pe.crossVectors(v,zn).add(this.vel),e.sample(oi.x,oi.z,r,ca);let k=ca.h-oi.y,Y=0,W=0,Z=0;if(k>0){h++,z<3&&(m=!0);let Ft=Pe.y-ca.vy,q=Math.min(k/.12,1),gt=Ft<0?250+55*Math.min(-Ft,12):170,et=RS*Math.min(k,.95)*(1+p*.35);W=Math.max(et-gt*Ft*q,-200),Y=-ca.sx*et*.65,Z=-ca.sz*et*.65,Ft<d&&(d=Ft)}let rt=i.heightAt(oi.x,oi.z)-oi.y;rt>0&&(W+=Math.max(16e3*Math.min(rt,.6)-1300*Pe.y,0),Y-=Pe.x*95,Z-=Pe.z*95,this.grounded=.2);let at=n.rampAt(oi.x,oi.z);if(at){let Ft=at.y-oi.y;if(Ft>0&&Ft<1.1){qe.set(-at.slope*at.tx,1,-at.slope*at.tz).normalize();let q=Math.max(15e3*Ft-1e3*Pe.dot(qe),0);Y+=qe.x*q*.85,W+=qe.y*q,Z+=qe.z*q*.85,u=!0}}l.x+=Y,l.y+=W,l.z+=Z,c.x+=zn.y*Z-zn.z*W,c.y+=zn.z*Y-zn.x*Z,c.z+=zn.x*W-zn.y*Y}let x=ct(h/ha.length*2.2,0,1);this.wet=x,this.grounded=Math.max((this.grounded||0)-t,0),h===0&&!u?this.airTime+=t:(this.airTime>.22&&h&&(this.slam=Math.max(this.slam,ct(-d/8,.15,1.6)),this.landedAir=this.airTime),h&&(this.airTime=0));let y=this.vel.dot(this.X);this.lateral=y;let w=a?o.throttle:0,M=a&&o.boost&&this.boost>0&&w>0;M&&(this.boost=Math.max(this.boost-27*t,0)),this.burst=a?Math.max(this.burst-t,0):0,this.boosting=M||this.burst>0&&w>0;let R=this.drift.held>yn.slide;if(m||u){let z=T0*w*this.power*(this.boosting?M&&this.burst>0?1.95:1.6:1)-(a?o.brake:0)*(f>0?3600:1700);l.addScaledVector(this.Z,z),c.addScaledVector(this.X,-z*.1)}if(x>0){l.addScaledVector(this.Z,-(AS*f*Math.abs(f)+25*f+(a?0:260*f))*x);let z=a?R?1.9:2.9:1.2;l.addScaledVector(this.X,-ls*z*y*x),R&&f>5&&l.addScaledVector(this.Z,ls*z*x*Math.min(y*y/f,7)*.85)}else l.addScaledVector(this.vel,-.35*this.vel.length());Gs.copy(this.quat).conjugate(),c.applyQuaternion(Gs);let _=this.stun*Math.sin(r*13+this.index*2),g=a?ct(o.steer*(1-this.stun*.45)+_*.5,-1,1):0,S=be(.5,9,Math.abs(f))*(.35+.65*Math.max(w,.45))*(f<-.5?-1:1),T=(R?.38:1)*g*en(1.7,1.12,be(8,32,f))*S+g*.35*w;c.y+=(T-this.omega.y)*kn.y*(5.5*x+.35);let E=-g*.5*be(3,20,f),I=qe.set(0,1,0).applyQuaternion(Gs),L=Math.atan2(I.x,I.y);c.z+=(E-L)*kn.z*(24*x+7)-this.omega.z*kn.z*(5*x+2.4);let D=Math.atan2(I.z,I.y),O=x>0?.03:ct(this.vel.y*.035,-.28,.3)+(a?(o.brake-0)*.35:0);c.x+=(D-O)*kn.x*(3*x+6*(1-x))-this.omega.x*kn.x*(2.6*x+2.4),this.vel.addScaledVector(l,t/ls),this.omega.x+=c.x/kn.x*t,this.omega.y+=c.y/kn.y*t,this.omega.z+=c.z/kn.z*t;let B=this.omega.length();B>9&&this.omega.multiplyScalar(9/B),this.pos.addScaledVector(this.vel,t),B>1e-6&&(Gs.setFromAxisAngle(qe.copy(this.omega).divideScalar(this.omega.length()),this.omega.length()*t),this.quat.multiply(Gs).normalize()),this.upside=this.Y.y<.1&&x>0?this.upside+t:0}tryKick(t){return!this.riding||this.kick||this.kickCooldown>0?!1:(this.kick={t:0,side:t,done:!1,force:1},this.kickCooldown=.95,this.isPlayer&&(this.world.net?.kicked(t),this.#t(t)),!0)}attacker(){return this.world.racers.find(t=>t!==this&&!t.puppet&&t.riding&&(t.attack?t.attack.target===this:t.kick?.target===this&&!t.kick.done&&!t.kick.blocked))||null}sideOf(t){return Math.sign(Pe.subVectors(t.pos,this.pos).dot(this.X))||1}#t(t){let{kick:e,world:i}=this,{difficulty:n,racers:r}=i,o=this.attacker();if(o&&this.sideOf(o)===t){o.countered(this),o.attack=null,o.kick&&(o.kick.blocked=!0),e.grade="counter",e.force=rd.counter;return}let a=this.findTarget(r,t,3.2);if(e.grade=a?Oc(Pe.subVectors(a.pos,this.pos).dot(this.Z)):"fair",e.force=Math.max(rd[e.grade],a?.puppet?0:n.forgive),!a||e.grade==="perfect"||(e.grade==="poor"&&e.force<1&&(this.stun=Math.max(this.stun,.4)),a.puppet))return;let l=Math.random();l<n.counter&&a.kickCooldown<=.5?(e.blocked=!0,this.countered(a)):l<n.counter+n.dodge&&(e.blocked=!0,a.vel.addScaledVector(this.X,t*4.5),i.events.push({type:"dodged",racer:a,target:this}))}countered(t){let e=this.sideOf(t);this.balance=Math.max(this.balance-Nm,Math.min(this.balance,5)),this.sore=5,this.stun=Math.max(this.stun,.9),this.rider.shown!==!1&&this.rider.jolt(-e*3,.4,-.6),this.vel.addScaledVector(this.X,-e*2.5),this.world.events.push({type:"counter",racer:t,target:this,at:this.pos.clone().setY(this.pos.y+1)})}showKick(t,e){this.riding&&(this.kick={t:ct(e,0,.2),side:t,done:!1})}findTarget(t,e,i=2.9){let n=null,r=1/0;for(let o of t){if(o===this||!o.riding||o.invuln>0)continue;Pe.subVectors(o.pos,this.pos);let a=Pe.dot(this.X),l=Pe.dot(this.Z);if(Math.abs(Pe.y)>1.6||Math.abs(l)>2.3||Math.abs(a)>i||e&&a*e<.25)continue;let c=Math.abs(a)+Math.abs(l)*.6;c<r&&(r=c,n=o)}return n}update(t,e,i){let{course:n,ocean:r,viewTime:o,events:a}=this.world,l=this.rider;this.kickCooldown=Math.max(this.kickCooldown-t,0),this.invuln=Math.max(this.invuln-t,0),this.riding&&!this.puppet&&(this.sore=Math.max(this.sore-t,0),this.stun=Math.max(this.stun-t*1.1,0),this.sore===0&&(this.balance=Math.min(this.balance+7*t,100)),this.isPlayer||(this.boost=Math.min(this.boost+2.2*t,100)));let c=n.nearest(this.pos.x,this.pos.z,this.courseIndex),h=c.index-this.courseIndex;h>n.count/2?h-=n.count:h<-n.count/2&&(h+=n.count),this.courseIndex=c.index,this.puppet||(this.dist+=h*n.step),this.offset=c.distance;let u=n.tangents[c.index];this.wrongWay=this.speed>5&&this.Z.x*u.x+this.Z.z*u.z<-.3;let d=this.world.racing&&this.riding&&this.vel.length()<2.5;this.stuck=d?this.stuck+t:0,this.offTime=c.distance>80?this.offTime+t:0,!this.puppet&&(this.offTime>2.5||this.stuck>(this.isPlayer?6:3)&&(this.grounded>0||!this.isPlayer))&&this.recover(),this.isPlayer&&this.#n(t,c),this.upside>1.2&&this.riding&&!this.puppet&&this.knockOff(new Xe(0,1.2,0),null);let f=oi.lerpVectors(this.prevPos,this.pos,e),p=Gs.slerpQuaternions(this.prevQuat,this.quat,e);if(this.model.group.position.copy(f),this.model.group.quaternion.copy(p),this.model.group.updateMatrixWorld(),this.matrix.copy(this.model.group.matrixWorld),t>0){let v=p.clone().conjugate();Pe.subVectors(this.vel,this.lastVel).divideScalar(t).clampLength(0,45).applyQuaternion(v),this.accel.lerp(Pe,1-Math.exp(-22*t)),this.lastVel.copy(this.vel)}if(this.isPlayer&&this.#o(t),this.riding||(this.attack=null),this.kick&&this.#l(t,i),this.state==="fallen"){let{splash:v,knock:m}=l.updateRagdoll(t,this.world,this);this.knockWait=Math.max((this.knockWait||0)-t,0),m>4&&this.knockWait===0&&(this.knockWait=.35,a.push({type:"thud",racer:this,at:l.center.clone(),power:m})),this.splashWait=Math.max((this.splashWait||0)-t,0),v>0&&this.splashWait===0&&(this.splashWait=.28,a.push({type:"bodySplash",racer:this,at:l.center.clone(),power:ct(v/24,.2,.9)})),this.puppet?this.puppet.pullRider(t):this.#s(t)}else{let v=this.kick?.target?this.#r(this.kick):null,m=n.at(this.dist+18+this.speed*.5,0,Pe),x=Ec(Math.atan2(m.x-this.pos.x,m.z-this.pos.z)-Math.atan2(this.Z.x,this.Z.z)),y=this.kick?this.kick.side*.9:0;l.updateRide(this.matrix,{steer:this.input.steer,speed:this.speed,air:this.airTime>.12,rise:this.vel.y,accel:this.accel,look:y||ct(x,-.7,.7)*(this.world.racing?1:0),kick:this.kick,kickPoint:v},t),this.state==="mount"&&(this.timer-=t,l.blendFromSaved(1-ct(this.timer/.75,0,1)),this.timer<=0&&(this.state="ride",this.balance=100,this.invuln=2.2,l.recover()))}this.#a(t),l.finish(this.state==="fallen",t,r.height(l.joints.chest.x,l.joints.chest.z,o)),this.model.handle.quaternion.setFromAxisAngle(LS,l.steer*.42),this.#h(t)}#n(t,{index:e,distance:i}){if(this.shoved=this.riding?Math.max(this.shoved-t,0):Hn.shoved,!this.world.racing||this.finished){this.out=null,this.away=0;return}if(this.out&&i<ns){let{dist:n,path:r}=this.out;if(this.dist-n-r>Hn.skip){this.#e(!0);return}this.out=null}if(!this.out&&i>ns+Hn.margin){let{points:n,tangents:r}=this.world.course,o=n[e],a=r[e];this.out={dist:this.dist,path:0,side:Math.sign((this.pos.x-o.x)*a.z-(this.pos.z-o.z)*a.x)||1}}if(!this.out){this.away=Math.max(this.away-t,0);return}this.out.path+=Math.hypot(this.vel.x,this.vel.z)*t,!(this.shoved>0)&&(this.away+=t,this.away>Hn.free+Hn.limit&&this.#e(!1))}#e(t){this.recover(),this.away=0,this.world.events.push({type:"putBack",racer:this,shortcut:t})}#i(){let{points:t,tangents:e}=this.world.course,i=t[this.courseIndex],n=e[this.courseIndex];this.out&&(this.dist=Math.min(this.dist,this.out.dist+this.out.path));let r=ct((this.pos.x-i.x)*n.z-(this.pos.z-i.z)*n.x,-10,10);this.out=null,this.recover(r),this.away=0,this.balance=100,this.isPlayer&&this.world.events.push({type:"putBack",racer:this})}get offCourseLeft(){return this.out&&this.away>Hn.free?ct(1-(this.away-Hn.free)/Hn.limit,0,1):null}#o(t){let e=this.drift,{steer:i,throttle:n}=this.input,r=Math.sign(i);if(!this.riding||!this.world.racing){e.held=0,e.lost=!1;return}let o=Math.abs(i)>.72&&(!e.side||r===e.side);if(o&&this.speed>13&&n>0){this.wet>.1&&!e.lost&&(e.held+=t),e.side=r,e.held>yn.lost&&(e.held=0,e.lost=!0,this.stun=Math.max(this.stun,.45),this.vel.multiplyScalar(.88),this.world.events.push({type:"spill",racer:this}));return}let a=Bc(e.held),l=o?0:Um(a);l&&(this.burst=l,this.world.events.push({type:"drift",racer:this,full:a===1})),e.held=0,e.side=0,e.lost=!1}#a(t){let e=this.state==="fallen"||this.slam>.5,i=e?1:.4+.45*ct(this.speed/28,0,1);this.damp=ct(this.damp+(i-this.damp)*(1-Math.exp(-(e?9:i>this.damp?.6:.07)*t)),0,1),this.model.setDamp(this.damp),this.rider.colors.uDamp.value=this.damp}#s(t){let e=this.rider;this.timer-=t,Pe.subVectors(e.center,this.pos).setY(0);let i=Pe.length();if(i>1.4&&this.vel.addScaledVector(Pe.normalize(),Math.min(i*2.2,16)*t),this.timer<=0){let{course:n,racing:r}=this.world,o=n.tangents[this.courseIndex];if(r&&!this.finished&&(this.offset>ns||this.Z.x*o.x+this.Z.z*o.z<.2)){this.#i();return}this.state="mount",this.timer=.75,i>5&&(this.pos.set(e.center.x,this.pos.y,e.center.z),this.vel.multiplyScalar(.2),this.prevPos.copy(this.pos)),e.savePose()}}setDetail(t){if(this.near===t)return;this.near=t;let e=i=>{!i.isMesh||i.userData.minor||(i.layers.set(t?0:2),i.userData.casts===void 0&&(i.userData.casts=i.castShadow),i.castShadow=t&&i.userData.casts)};this.model.group.traverse(e),this.rider.meshes.forEach(e)}setShown(t){this.rider.shown!==t&&(this.rider.visible=t)}setLevel(t){this.level!==t&&(this.level=t,this.model.setLevel(t),this.rider.setLevel(t))}#r({target:t,high:e}){let i=t.rider.joints;return IS.copy(i.belly).lerp(e?i.head:i.chest,e?1:.55).applyMatrix4(b0.copy(this.matrix).invert())}#l(t,e){let i=this.kick,n=this.rider;if(i.t+=t,this.puppet){!i.target&&i.t<M0&&(i.target=this.findTarget(e,i.side,3)),i.t>=S0&&(this.kick=null);return}i.blocked?i.target=null:!i.target&&!i.done&&i.t<M0&&(i.target=this.findTarget(e,i.side,3),i.high=Math.random()<.28);let r=i.target;if(r&&!i.done){Pe.subVectors(r.pos,this.pos);let o=Pe.dot(this.X)*i.side,a=Pe.dot(this.Z),l=oi.subVectors(this.vel,r.vel),c=ct((o-1.22)*9,-1,6.5),h=ct(a*5,-4,4);if(this.vel.addScaledVector(this.X,i.side*ct(c-l.dot(this.X)*i.side,0,65*t)),this.vel.addScaledVector(this.Z,ct(h-l.dot(this.Z),-26*t,26*t)),i.t>.15){let u=i.side>0?"L":"R",d=Sd.copy(n.joints[`an${u}`]).lerp(n.joints[`to${u}`],.6),f=r.riding&&r.invuln<=0&&r.rider.nearest(d);f&&f.gap<.13&&(i.done=!0,this.#c(r,i.side,f,d))}}!i.done&&i.t>CS&&(i.done=!0,i.target=null,n.jolt(i.side*2.4,-.2,.3),this.omega.z-=i.side*.7,this.balance=Math.max(this.balance-3,5),this.world.events.push({type:"miss",racer:this,side:i.side}),this.isPlayer&&this.world.net?.missed(i.side)),i.t>=S0&&(this.kick=null)}#c(t,e,{zone:i,at:n},r){let o=this.X.clone().multiplyScalar(e).setY(0).normalize(),a=ct(Pe.subVectors(this.vel,t.vel).dot(o),0,8),{force:l,grade:c}=this.kick,h=(1+a*.06+(this.boosting?.2:0))*l,u=Math.min(h,1.7);if(o.y=i==="head"?.12:.22,aa(this,qe.copy(o).multiplyScalar(ls*4.3*u).multiplyScalar(-.34),r,.12),this.rider.jolt(-e*1.6,0,-.3),t.puppet){t.takeHit(this,{zone:i,at:n,push:o,power:u,damage:0,grade:c}),this.world.net.claim(t,e,{zone:i,at:n,push:o,power:h});return}let d=(this.isPlayer?46:t.isPlayer?22*this.world.difficulty.damage:32)*h*zm[i];this.isPlayer||(this.boost=Math.min(this.boost+12,100)),t.takeHit(this,{zone:i,at:n,push:o,power:u,damage:d,grade:c,ko:t.balance-d<=0})}takeHit(t,{zone:e,at:i,push:n,power:r=1,damage:o,ko:a,confirmed:l,seen:c,grade:h}){if(!this.riding)return;this.puppet||(this.balance=a?0:l?Math.max(this.balance-o,1):this.balance-o,this.sore=5,this.shoved=Hn.shoved);let u=1-ct(this.balance/100,0,1),d=ct((o||40)/60*(.75+u*.6),.25,1);if(!c){let f=oi.copy(this.vel);aa(this,qe.copy(n).multiplyScalar(ls*4.3*r),i,.2),this.puppet&&this.puppet.push.add(Pe.subVectors(this.vel,f));let p=Gs.copy(this.quat).conjugate(),v=n.clone().multiplyScalar((5.5+5*d)*(e==="head"?1.15:1)).applyQuaternion(p);this.rider.strike(this.toLocal(Sd.copy(i)),v,d),this.stun=Math.max(this.stun,d*.9)}this.world.events.push({type:o?"hit":"touch",racer:t,target:this,at:i,force:d,zone:e,seen:c,grade:h}),a&&this.knockOff(n.multiplyScalar(3.6+d*2).setY(1.5),t,i,l)}knockOff(t,e,i,n=!1){if(!this.riding||this.puppet&&!n)return;this.state="fallen",this.timer=this.isPlayer?2.4:3,this.kick=this.attack=null,this.balance=0,this.stun=0,this.isPlayer&&!n&&this.world.net?.fell(t,e);let r=t.dot(this.X),o=Math.random()<.75?r>0?"R":"L":null;this.omega.z-=Math.sign(r)*1.6,this.rider.startRagdoll(this.vel,this.omega.clone().applyQuaternion(this.quat),this.pos,t,i,o),e&&(e.isPlayer||(e.boost=Math.min(e.boost+35,100)),e.kos++),this.world.events.push({type:"ko",racer:e,target:this})}recover(t=ct((this.slot-3.5)*2,-8,8)){let e=this.out?this.out.dist:this.dist;this.place(e,this.out?this.out.side*10:t),this.dist=e,this.vel.copy(this.world.course.tangentAt(e)).multiplyScalar(9),Object.assign(this,{state:"ride",offTime:0,stuck:0,upside:0,out:null,kick:null,attack:null,stun:0,balance:Math.max(this.balance,60),invuln:2}),this.rider.recover()}#h(){let t=this.wake,e=this.vel.length(),i=Math.hypot(this.Z.x,this.Z.z)||1;t.x=this.view.x-this.Z.x*1.35,t.z=this.view.z-this.Z.z*1.35,t.hx=this.view.x,t.hz=this.view.z,t.fx=this.Z.x/i,t.fz=this.Z.z/i,t.push=this.wet*(.012+ct(e/28,0,1)*.055),t.foam=this.wet*ct(e/16,0,1)*.26,t.lift=.8+Math.max(this.airTime,0)*3}},LS=new Xe(0,.92,-.39).normalize();function E0(s,t,e,i){let n=s.vel.x*t+s.vel.z*e;if(n>=0)return;let r=Pe.copy(s.vel).clone();pd(s,null,oi.set(s.pos.x-t*.9,s.pos.y+.1,s.pos.z-e*.9),qe.set(-t,0,-e),.25,.35),!(n>=-4)&&(s.balance-=-n*3,s.stun=Math.max(s.stun,ct(-n/20,0,.8)),s.rider.jolt(t*s.X.x*n*-.1,0,0),s.balance<=0&&s.riding&&s.knockOff(r.sub(s.vel).multiplyScalar(.85).setY(2.4),null),i.events.push({type:"bump",racer:s,target:s,at:s.pos.clone(),power:-n}))}function DS(s,t){let{terrain:e}=t,{x:i,z:n}=s.pos,r=e.heightAt(i,n)+2.4;if(r<=0)return;let o=e.heightAt(i+2,n)-e.heightAt(i-2,n),a=e.heightAt(i,n+2)-e.heightAt(i,n-2),l=Math.hypot(o,a);if(l<.2)return;let c=Math.min(r*4/l,.5);s.pos.x-=o/l*c,s.pos.z-=a/l*c,E0(s,-o/l,-a/l,t)}var bd=new Xe;function A0(s,t){let e=[-.95,0,.95],i=.56;for(let n=0;n<s.length;n++)for(let r=n+1;r<s.length;r++){let o=s[n],a=s[r];if(o.pos.distanceToSquared(a.pos)>13)continue;let l=0;for(let h of e)for(let u of e){oi.copy(o.pos).addScaledVector(o.Z,h),Pe.copy(a.pos).addScaledVector(a.Z,u).sub(oi);let d=Pe.length(),f=i*2-d;f<=l||d<1e-4||(l=f,qe.copy(Pe).divideScalar(d),bd.copy(oi).addScaledVector(qe,i-f/2))}if(!l)continue;qe.y*=.5,qe.normalize(),o.pos.addScaledVector(qe,-l*.3),a.pos.addScaledVector(qe,l*.3);let c=pd(o,a,bd,qe,.22,.25);if(!(c<3)){for(let[h,u,d]of[[o,a,-1],[a,o,1]])h.rider.jolt(-qe.dot(h.X)*d*c*.2,c*.04,-qe.dot(h.Z)*d*c*.2),c>6&&(h.balance-=(c-6)*2.4,h.sore=3,h.stun=Math.max(h.stun,ct((c-6)/12,0,.7)),h.balance<=0&&h.riding&&h.knockOff(Pe.copy(qe).multiplyScalar(-d*c*.35).setY(1.2+c*.1).clone(),u));t.events.push({type:"bump",racer:o,target:a,at:bd.clone(),power:c})}}for(let n of s){t.terrain.track.city&&!n.puppet&&DS(n,t);for(let r of t.world.buoys){let o=r.x+r.ox-n.pos.x,a=r.z+r.oz-n.pos.z;if(o*o+a*a>5)continue;let l=ct(o*n.Z.x+a*n.Z.z,-1.3,1.3),c=o-n.Z.x*l,h=a-n.Z.z*l,u=Math.hypot(c,h);if(u>1.15||n.pos.y>2.6)continue;let d=c/(u||1),f=h/(u||1),p=(n.vel.x-r.vx)*d+(n.vel.z-r.vz)*f;r.ox+=d*(1.15-u),r.oz+=f*(1.15-u),p>0&&(r.vx+=d*p*1.3,r.vz+=f*p*1.3,n.vel.x-=d*p*.1,n.vel.z-=f*p*.1,p>3&&t.events.push({type:"buoy",racer:n,at:n.pos.clone(),power:p}))}for(let r of t.world.obstacles){let o=n.pos.x-r.x,a=n.pos.z-r.z,l=Math.hypot(o,a),c=r.r+.9;if(l>c||l<.001)continue;let h=o/l,u=a/l;n.pos.x=r.x+h*c,n.pos.z=r.z+u*c,E0(n,h,u,t)}n.balance<=0&&n.riding&&n.knockOff(n.X.clone().multiplyScalar(Math.random()<.5?2.4:-2.4).setY(1.4),null)}}var R0="surf-rage-settings",wd="surf-rage-auto",C0=2,Ad=[["off","Off"],["low","Low"],["medium","Medium"],["high","High"],["ultra","Ultra"]],ih=[["lowest","Lowest"],...Ad.slice(1)],ua={resolution:{label:"Resolution",values:[[50,"50%"],[65,"65%"],[75,"75%"],[85,"85%"],[100,"100% (native)"],[125,"125%"],[150,"150%"],[200,"200%"]]},antialiasing:{label:"Antialiasing",values:[[0,"Off"],[2,"2x"],[4,"4x"],[8,"8x"]]},reflections:{label:"Water reflections",values:Ad},water:{label:"Wave detail",values:ih},riders:{label:"Bikes and riders",values:ih},shadows:{label:"Shadows",values:Ad},spray:{label:"Spray",values:ih},scenery:{label:"Plants and rocks",values:ih}},P0={bloom:"Glow",droplets:"Water on the lens",rush:"Speed blur",shake:"Camera shake",steady:"Hold frame rate",fps:"FPS counter"},Td={limit:{label:"Frame limit",values:[[0,"No limit"],[60,"60 fps"],[40,"40 fps"],[30,"30 fps"]]}},Ed={steering:{label:"Steering",values:[["buttons","Left and right buttons"],["stick","Joystick"],["tilt","Tilt the phone"]]},speed:{label:"Speed",values:[["hold","Hold Go to ride"],["auto","Rides by itself"]]}},I0={fov:["Field of view",55,95,"\xB0"],volume:["Volume",0,100,"%"],music:["Music",0,100,"%"],tilt:["Tilt for full turn",12,45,"\xB0"]},Vn=(s,t,e,i,n,r,o,a,l=!0)=>({resolution:s,antialiasing:t,reflections:e,water:i,riders:n,shadows:r,spray:o,scenery:a,bloom:l}),Ws={lowest:Vn(50,0,"off","lowest","lowest","off","lowest","lowest",!1),low:Vn(65,0,"low","low","low","low","low","low"),medium:Vn(85,2,"medium","medium","medium","medium","medium","medium"),high:Vn(100,4,"medium","medium","high","medium","medium","medium"),ultra:Vn(100,4,"high","high","high","high","high","high"),extreme:Vn(150,8,"ultra","ultra","ultra","ultra","ultra","ultra")},NS={...Vn(100,0,"off","lowest","low","off","low","low",!1),droplets:!1,rush:!1,lines:240},nh=[Ws.high,Ws.medium,Vn(75,2,"low","medium","low","low","medium","medium"),Ws.low,Vn(50,0,"off","low","low","off","low","low",!1),Ws.lowest],L0=[["auto","Auto"],["lowest","Lowest"],["low","Low"],["medium","Medium"],["high","High"],["ultra","Ultra"],["extreme","Extreme"]],FS={preset:"auto",look:"sunset",language:"en",...Ws.medium,droplets:!0,rush:!0,shake:!0,steady:!0,limit:0,fps:!1,fov:66,volume:70,music:65,steering:"buttons",speed:"hold",tilt:24},sh=class{constructor(t,e){this.onChange=e,this.autoStart=ta()?2:t?1:0;let i=ss(wd).level;Number.isInteger(i)&&i>this.autoStart&&i<nh.length&&(this.autoFound=i),this.values={...FS,limit:ta()?60:0};let n=ss(R0);n.version!==C0&&delete n.steering,n.calm&&(n.limit??=30);for(let[r,{values:o}]of Object.entries({...ua,...Td,...Ed}))o.some(([a])=>a===n[r])&&(this.values[r]=n[r]);for(let r of Object.keys(P0))typeof n[r]=="boolean"&&(this.values[r]=n[r]);for(let[r,[,o,a]]of Object.entries(I0))n[r]>=o&&n[r]<=a&&(this.values[r]=n[r]);Object.hasOwn(Qu,n.language)&&(this.values.language=n.language),Object.hasOwn(Br,n.look)&&(this.values.look=n.look),this.values.preset=n.preset==="custom"||L0.some(([r])=>r===n.preset)?n.preset:"auto",this.#t(),this.#e(),this.#i()}get graphics(){return this.values.look==="n64"?{...this.values,...NS}:this.values}#t(){let{preset:t}=this.values;t==="auto"?(this.autoLevel=this.autoFound??this.autoStart,Object.assign(this.values,nh[this.autoLevel])):Ws[t]&&Object.assign(this.values,Ws[t])}#n(){rs(R0,{...this.values,version:C0}),this.#i(),this.onChange(this.values)}setPreset(t){this.remeasure=!0,this.values.preset=t,this.autoFound=void 0,rs(wd,{}),this.#t(),this.#n()}set(t,e){this.values[t]=e,(t in ua||t==="bloom")&&(this.values.preset="custom"),this.#n()}nextLook(){let t=Object.keys(Br),e=t[(t.indexOf(this.values.look)+1)%t.length];return this.set("look",e),Br[e][0]}stepDown(){return this.values.preset!=="auto"||this.autoLevel>=nh.length-1?!1:(Object.assign(this.values,nh[++this.autoLevel]),this.autoFound=this.autoLevel,rs(wd,{level:this.autoLevel}),this.#i(),this.onChange(this.values),!0)}#e(){let t=(a,l,...c)=>{let h=Object.assign(document.createElement(a),l);return h.append(...c),h};this.inputs={};let e=document.getElementById("presets");for(let[a,l]of L0)e.append(t("button",{type:"button",textContent:l,name:a,onclick:()=>this.setPreset(a)}));this.presetButtons=[...e.children];let i=document.getElementById("looks");for(let[a,[l]]of Object.entries(Br))i.append(t("button",{type:"button",textContent:l,name:a,onclick:()=>this.set("look",a)}));this.lookButtons=[...i.children];let n=document.getElementById("languages");for(let[a,l]of Object.entries(Qu))n.append(t("button",{type:"button",textContent:a.toUpperCase(),ariaLabel:l,lang:a,name:a,onclick:()=>this.set("language",a)}));this.languageButtons=[...n.children];for(let[a,{label:l,values:c}]of Object.entries({...ua,...Td,...Ed})){let h=t("select",{onchange:()=>this.set(a,c[h.selectedIndex][0])},...c.map(([,u])=>t("option",{textContent:u})));this.inputs[a]=()=>{h.selectedIndex=c.findIndex(([u])=>u===this.values[a])},document.getElementById(a in Ed?"touchOptions":a in Td?"display":"graphics").append(t("label",{},l,h))}let r=document.getElementById("toggles");for(let[a,l]of Object.entries(P0)){let c=t("input",{type:"checkbox",onchange:()=>this.set(a,c.checked)});this.inputs[a]=()=>{c.checked=this.values[a]},r.append(t("label",{},c,l))}let o=document.getElementById("ranges");for(let[a,[l,c,h,u]]of Object.entries(I0)){let d=t("output",{}),f=t("input",{type:"range",min:c,max:h,oninput:()=>this.set(a,Number(f.value))});this.inputs[a]=()=>{f.value=this.values[a],d.textContent=this.values[a]+u},(a==="tilt"?document.getElementById("touchOptions"):o).append(t("label",{},l,f,d))}}#i(){for(let t of Object.values(this.inputs))t();for(let t of this.languageButtons)t.ariaPressed=String(t.name===this.values.language);for(let t of this.lookButtons)t.ariaPressed=String(t.name===this.values.look);for(let t of this.presetButtons)t.ariaPressed=String(t.name===this.values.preset)}};var US=`
varying vec3 vDir; uniform vec3 uSun, uHorizon; uniform float uTime, uSunDisc, uCover, uStill; uniform samplerCube tStill;
uniform vec3 uZenith, uGlow, uGlowAmount, uCloudLit, uCloudShade, uCloudEdge, uPuffLit, uPuffShade;
${Si}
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
}`,OS={low:[1024,40],medium:[2048,45],high:[4096,70],ultra:[8192,110]},rh=class{constructor(t,e){this.uniforms={uSun:{value:rn},uHorizon:{value:Un},uTime:{value:0},uSunDisc:{value:1},uStill:{value:0},tStill:{value:null},...as(Di,"uZenith uGlow uGlowAmount uCover uCloudLit uCloudShade uCloudEdge uPuffLit uPuffShade")};let i=new Me({uniforms:this.uniforms,side:ri,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir=(modelMatrix*vec4(position,0.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:US});this.mesh=new te(new Ji(5e3,48,32),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.mesh.layers.set(1);let n=this.bake=new Ss,r=new te(this.mesh.geometry,i);n.add(r),this.renderer=t,this.scene=e;let o=new Us(512,{type:Ne,generateMipmaps:!0,minFilter:Qi});this.cubeCamera=new Qn(1,9e3,o),this.cube=o.texture,this.still=!1,e.fog=new fo(Un,0),e.add(this.mesh),this.sun=new Uo,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:10,far:260}),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.fill=new Oo,e.add(this.sun,this.sun.target,this.fill)}applyLook({fog:t,sunLight:e,fill:i,environment:n}){let{scene:r,renderer:o,uniforms:a}=this;r.fog.color.copy(Un),r.fog.density=t,this.sun.color.set(e[0]),this.sun.intensity=e[1],this.fill.color.set(i[0]),this.fill.intensity=i[1],a.uSunDisc.value=0,a.uStill.value=0,a.tStill.value=null,this.cubeCamera.update(o,this.bake);let l=new Rr(o),c=this.baked;this.baked=l.fromScene(this.bake,0,1,9e3),r.environment=this.baked.texture,r.environmentIntensity=n,c?.dispose(),l.dispose(),a.uSunDisc.value=1,this.setStill(this.still)}setStill(t){this.still=t,this.uniforms.uStill.value=t?1:0,this.uniforms.tStill.value=this.cube}setShadows(t,e){let{shadow:i}=this.sun;if(i.intensity=t==="off"?0:1,t==="off")return;let[n,r]=OS[t],o=i.camera,a=Math.min(n,e);i.mapSize.x!==a&&(i.mapSize.set(a,a),i.map?.dispose(),i.map=null),o.left=o.bottom=-r,o.right=o.top=r,o.updateProjectionMatrix()}update(t,e,i){this.uniforms.uTime.value=t,this.mesh.position.copy(i.position),this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(rn,130)}};function Rd(s,t){let e=new dn(s,t,t,Mi,ui);return e.wrapS=e.wrapT=ur,e.magFilter=je,e.minFilter=Qi,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function D0(s=256){let t=Vi(7),e=[];for(let a=0;a<44;a++){let l=t()*Math.PI*2,c=2+Math.pow(t(),1.5)*22,h=Math.round(Math.cos(l)*c),u=Math.round(Math.sin(l)*c),d=Math.hypot(h,u)||1;e.push([h,u,1/Math.pow(d,1.25),t()*6.28])}let i=new Float32Array(s*s*3),n=0,r=0;for(let a=0,l=0;a<s;a++)for(let c=0;c<s;c++,l+=3){let h=0,u=0,d=0;for(let[f,p,v,m]of e){let x=(f*c+p*a)/s*Math.PI*2+m,y=Math.sin(x),w=Math.cos(x);h+=v*y,u+=v*f*w,d+=v*p*w}i[l]=u,i[l+1]=d,i[l+2]=h,n=Math.max(n,Math.abs(u),Math.abs(d)),r=Math.max(r,Math.abs(h))}let o=new Uint8Array(s*s*4);for(let a=0;a<s*s;a++)o[a*4]=127.5+127*i[a*3]/n,o[a*4+1]=127.5+127*i[a*3+1]/n,o[a*4+2]=127.5+127*i[a*3+2]/r,o[a*4+3]=255;return Rd(o,s)}function N0(s=256){let t=Vi(21),e=[9,19,40].map(r=>{let o=[];for(let a=0;a<r*r;a++)o.push([t(),t()]);return{n:r,pts:o}}),i=({n:r,pts:o},a,l)=>{let c=a*r,h=l*r,u=Math.floor(c),d=Math.floor(h),f=9,p=9;for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++){let x=o[(d+v+r)%r*r+(u+m+r)%r],y=Math.hypot(u+m+x[0]-c,d+v+x[1]-h);y<f?(p=f,f=y):y<p&&(p=y)}return 1-Math.min((p-f)*1.7,1)},n=new Uint8Array(s*s*4);for(let r=0,o=0;r<s;r++)for(let a=0;a<s;a++,o+=4){let l=a/s,c=r/s,h=i(e[0],l,c)*.45+i(e[1],l,c)*.35+i(e[2],l,c)*.2;n[o]=n[o+1]=n[o+2]=h*255,n[o+3]=255}return Rd(n,s)}function da(){let s=document.createElement("canvas");s.width=2048,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,2048,0);[[0,"#ff2d78"],[.35,"#ff7a1a"],[.65,"#ffd21f"],[1,"#00d5c8"]].forEach(([n,r])=>e.addColorStop(n,r)),t.fillStyle=e,t.fillRect(0,0,2048,256);for(let n=0;n<2;n++)for(let r=0;r<8;r++)for(let o=0;o<8;o++)t.fillStyle=(r+o)%2?"#fff":"#101418",t.fillRect(n*1792+r*32,o*32,32,32);t.font='italic 900 190px "Arial Black", Impact, sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=26,t.strokeStyle="#101418",t.lineJoin="round",t.strokeText("SURF RAGE",1024,136),t.fillStyle="#fff",t.fillText("SURF RAGE",1024,136);let i=new vr(s);return i.colorSpace=xi,i.anisotropy=8,i}function F0(s=256){let t=Vi(33),e=a=>a*a*(3-2*a),i=a=>{let l=Array.from({length:a*a},t),c=(h,u)=>l[u%a*a+h%a];return(h,u)=>{let d=h*a,f=u*a,p=Math.floor(d),v=Math.floor(f),m=e(d-p),x=e(f-v);return(c(p,v)*(1-m)+c(p+1,v)*m)*(1-x)+(c(p,v+1)*(1-m)+c(p+1,v+1)*m)*x}},n=i(16),r=i(37),o=new Uint8Array(s*s*4);for(let a=0,l=0;a<s;a++)for(let c=0;c<s;c++,l+=4)o.fill(255*(n(c/s,a/s)*.65+r(c/s,a/s)*.35),l,l+3),o[l+3]=255;return Rd(o,s)}var Cd={size:1024,frond:[8,8,1008,432],cluster:[8,504,504,504],bark:[540,504,476,512]};function U0(){let{size:s,frond:t,cluster:e,bark:i}=Cd,n=Vi(8),r=document.createElement("canvas");r.width=r.height=s;let o=r.getContext("2d"),a=(T,E=255)=>`rgb(${Math.round(T)},${E},0)`;o.fillStyle=a(165,0),o.fillRect(0,0,s,s);let l=(T,E,I,L,D,O,B=0)=>{o.save(),o.translate(T,E),o.rotate(I);for(let[z,k]of[[-1,.86],[1,1.08]])o.fillStyle=a(Math.min(O*k,255)),o.beginPath(),o.moveTo(0,0),o.quadraticCurveTo(L*.35,z*D+B*.3,L,B),o.quadraticCurveTo(L*.5,B*.45,0,0),o.fill();o.restore()},[c,h,u,d]=t,f=h+d/2,p=52;for(let T=0;T<p;T++)for(let E of[-1,1]){let I=.06+T/p*.92,L=(d/2-6)*Math.pow(Math.sin(Math.min(I*.86+.12,1)*Math.PI),.55),D=E*(1.12-I*.62+(n()-.5)*.16),O=Math.min(L/Math.sin(Math.abs(D))*(.86+n()*.14),(c+u-(c+I*u))/Math.cos(D)+6);l(c+I*u,f,D,O,11-I*3,140+n()*85,E*12)}o.strokeStyle=a(235),o.lineCap="round";for(let T=0;T<24;T++)o.lineWidth=11-T*.38,o.beginPath(),o.moveTo(c+T/24*u*.97,f),o.lineTo(c+(T+1)/24*u*.97,f),o.stroke();let[v,m,x]=e,y=v+x/2,w=m+x/2;o.fillStyle=a(70),o.beginPath(),o.arc(y,w,x*.27,0,7),o.fill();for(let T=0;T<300;T++){let E=T*2.39996+n()*.6,I=x*.39*Math.sqrt(n()),L=34+n()*20;l(y+Math.cos(E)*I,w+Math.sin(E)*I,E+(n()-.5)*3.4,L,12+n()*5,75+T/300*110+n()*60,(n()-.5)*10)}let[M,R,_,g]=i;o.fillStyle=a(175),o.fillRect(M-14,R-14,_+28,g+28);for(let T=R;T<R+g;T+=11+n()*5)o.fillStyle=a(100+n()*25),o.fillRect(M-14,T,_+28,3),o.fillStyle=a(215+n()*25),o.fillRect(M-14,T+3,_+28,2.5);for(let T=0;T<700;T++)o.fillStyle=a(115+n()*110),o.fillRect(M-14+n()*(_+20),R+n()*g,1.5+n()*2,4+n()*16);let S=new vr(r);return S.anisotropy=8,S}var Pd=36e3,BS={lowest:.2,low:.4,medium:1,high:2,ultra:4},oh=class{constructor(t){let e=new Bo;e.setAttribute("position",new Bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.a=new fn(new Float32Array(Pd*4).fill(-100),4),this.b=new fn(new Float32Array(Pd*4),4),this.c=new fn(new Float32Array(Pd*2),2),[this.a,this.b,this.c].forEach(n=>n.setUsage(Pu)),e.setAttribute("aStart",this.a),e.setAttribute("aVel",this.b),e.setAttribute("aLook",this.c),this.geometry=e,this.uniforms={uNow:{value:0},uSun:{value:rn},uHorizon:{value:Un},tMist:{value:F0()},...as(Di,"uSprayLow uSprayHigh")};let i=new Me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:Se,vertexShader:`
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
        }`});this.mesh=new te(e,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.layers.set(1),t.add(this.mesh),this.next=0,this.now=0,this.fresh=0,this.setAmount("medium")}setAmount(t){this.amount=BS[t],this.limit=this.geometry.instanceCount=Math.round(9e3*this.amount),this.next=0,this.fresh=this.limit}emit(t,e,i,n,r,o,a,l,c){let h=this.next;this.next=(h+1)%this.limit,this.fresh++,this.a.array.set([t,e,i,this.now],h*4),this.b.array.set([n,r,o,l],h*4),this.c.array.set([a,c],h*2)}burst(t,e,i={x:0,y:0,z:0}){let n=Math.round((50+e*90)*this.amount);for(let r=0;r<n;r++){let o=Math.random()*6.283,a=(1+Math.random()*4)*(.5+e*.6),l=(2+Math.random()*5.5)*(.45+e*.6),c=r%7===0?1:0;this.emit(t.x+Math.cos(o)*.5,t.y,t.z+Math.sin(o)*.5,i.x*.4+Math.cos(o)*a,l,i.z*.4+Math.sin(o)*a,c?.3+Math.random()*.4:.025+Math.random()*.06,.7+Math.random()*.8,c)}}trail(t,e,i){let n=i*this.amount;if(t.wet<=.05)return;let r=t.vel.length(),o=Math.min(r/26,1.3),{X:a,Z:l,view:c,vel:h}=t,u=Math.random,d=t.riding?t.input.throttle:0;for(t.jetDebt=(t.jetDebt||0)+e*n*(5+230*d*(.35+o))*t.wet;t.jetDebt>=1;){t.jetDebt--;let f=u()<.13?1:0,p=1.75+u()*.2,v=(u()-.5)*.35,m=(1.4+u()*3.4)*(.45+o*.75)*(t.boosting?1.35:1),x=3+u()*4,y=-t.input.steer*3;this.emit(c.x-l.x*p+a.x*v,c.y-.05,c.z-l.z*p+a.z*v,h.x*.42-l.x*x+a.x*(v*5+y),m,h.z*.42-l.z*x+a.z*(v*5+y),f?.28+u()*.35:.018+u()*.045,.55+u()*.65,f)}for(t.bowDebt=(t.bowDebt||0)+e*n*190*Math.max(o-.15,0)*t.wet;t.bowDebt>=1;){t.bowDebt--;let f=u()<.5+t.lateral*.05?1:-1,p=u()<.1?1:0,v=-.7+u()*1.3,m=(1.6+u()*3.2)*(.5+o)+Math.max(t.lateral*f,0)*.7;this.emit(c.x+l.x*v+a.x*f*.6,c.y-.12,c.z+l.z*v+a.z*f*.6,h.x*.62+a.x*f*m,.7+u()*2.3*o,h.z*.62+a.z*f*m,p?.18+u()*.3:.015+u()*.04,.35+u()*.5,p)}}update(t){if(this.now+=t,this.uniforms.uNow.value=this.now,!this.fresh)return;let e=Math.min(this.fresh,this.limit),i=(this.next-e+this.limit)%this.limit,n=Math.min(e,this.limit-i);for(let r of[this.a,this.b,this.c])r.addUpdateRange(i*r.itemSize,n*r.itemSize),e>n&&r.addUpdateRange(0,(e-n)*r.itemSize),r.needsUpdate=!0;this.fresh=0}};var cs=s=>document.getElementById(s),O0=1.5,Gr={full:42,dead:4},kS=500,ah=280,lh={touchGo:"go",touchBoost:"boost",touchBrake:"brake",touchKick:"kick"},ch=class{constructor(t,e,i){Object.assign(this,{settings:t,onKick:e,onNotice:i}),this.active=!1,this.thumbs=new Map,this.pad=0,this.roll=null,this.coastUntil=0,this.goUp=-ah;for(let n of Object.keys(lh))this.#n(cs(n));this.#o(cs("touchSteer")),this.#a(cs("touchStick")),cs("touch").addEventListener("contextmenu",n=>n.preventDefault()),ta()?this.#t():addEventListener("pointerdown",n=>{n.pointerType==="touch"&&this.#t()})}#t(){this.active=!0,document.body.classList.add("touch"),this.sync()}#n(t){let e=i=>{let n=this.thumbs.get(i.pointerId),r=performance.now();n&&(this.thumbs.delete(i.pointerId),!this.autoGo&&n.hold!=="kick"&&(this.coastUntil=r+kS,n.over==="go"&&(this.goUp=r)),this.#i())};t.addEventListener("pointerdown",i=>{i.preventDefault(),t.setPointerCapture(i.pointerId);let n=lh[t.id],r=n==="go"&&performance.now()-this.goUp<ah;this.thumbs.set(i.pointerId,{over:n,hold:r?"boost":n}),n==="kick"&&(this.goUp=-ah,this.onKick()),this.#i()}),t.addEventListener("pointermove",i=>{let n=this.thumbs.get(i.pointerId),r=lh[document.elementFromPoint(i.clientX,i.clientY)?.id];!n||n.over===r||(n.over=r,r==="kick"?this.onKick():r&&!(r==="go"&&n.hold==="boost")&&(n.hold=r),this.#i())});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,e)}#e(t){return[...this.thumbs.values()].some(e=>e.hold===t)}boostEmpty(){if(!(this.autoGo||!this.#e("boost"))){for(let t of this.thumbs.values())t.hold==="boost"&&(t.hold="go");this.#i()}}#i(){let t=[...this.thumbs.values()];for(let[e,i]of Object.entries(lh))cs(e).classList.toggle("down",t.some(n=>n.over===i||n.hold===i&&i!=="kick"));cs("touchGo").classList.toggle("boosting",this.#e("boost"))}#o(t){let e=n=>{this.pad=n,t.dataset.side=n>0?"left":n<0?"right":""},i=n=>{let r=t.getBoundingClientRect();e(n.clientX<r.left+r.width/2?1:-1)};t.addEventListener("pointerdown",n=>{n.preventDefault(),t.setPointerCapture(n.pointerId),i(n)}),t.addEventListener("pointermove",n=>{this.pad&&i(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(n,()=>e(0))}#a(t){let e=cs("stickBase"),i=cs("stickKnob"),n=null,r=0,o=a=>{let l=ct(a-r,-Gr.full,Gr.full),c=l<0?ct(r-6,16,Gr.full):Gr.full;i.style.transform=`translateX(${l}px)`,this.pad=-Math.sign(l)*ct((Math.abs(l)-Gr.dead)/(c-Gr.dead),0,1)};this.letGo=()=>{n=null,this.pad=0,e.style.transform=i.style.transform="",t.classList.remove("down")},t.addEventListener("pointerdown",a=>{if(n!==null)return;a.preventDefault(),t.setPointerCapture(a.pointerId);let l=e.getBoundingClientRect();n=a.pointerId,r=a.clientX,e.style.transform=`translate(${r-l.left-l.width/2}px,${Math.min(a.clientY,innerHeight-l.height/2)-l.top-l.height/2}px)`,t.classList.add("down"),o(a.clientX)}),t.addEventListener("pointermove",a=>{a.pointerId===n&&o(a.clientX)});for(let a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,l=>{l.pointerId===n&&this.letGo()})}get sticking(){return this.settings.values.steering==="stick"}get tilting(){return this.settings.values.steering==="tilt"&&!this.noSensor}get autoGo(){return this.settings.values.speed==="auto"}sync(){document.body.classList.toggle("tilt",this.tilting),document.body.classList.toggle("stick",this.sticking),document.body.classList.toggle("autogo",this.autoGo)}release(){this.thumbs.clear(),this.letGo(),this.coastUntil=0,this.goUp=-ah,this.#i()}async start(){if(!this.active)return;this.release();let t=this.settings.values.steering==="tilt",e=t&&!this.listening?this.#s():null;Rm(t),await e,this.sync()}async#s(){let t=window.DeviceOrientationEvent;try{if(!t||t.requestPermission&&await t.requestPermission()!=="granted")throw new Error("No tilt sensor")}catch{this.#r();return}this.listening=!0,addEventListener("deviceorientation",e=>{e.beta===null||e.gamma===null||(this.roll=Em(e.beta,e.gamma,Am()),this.noSensor&&(this.noSensor=!1,this.sync()))}),setTimeout(()=>{this.roll===null&&this.#r()},1500)}#r(){this.noSensor=!0,this.sync(),this.onNotice("Tilt is blocked, use the arrows")}read(){let t=this.pad;if(!t&&this.tilting&&this.roll!==null){let n=Math.max(Math.abs(this.roll)-O0,0)*Math.sign(this.roll);t=ct(n/(this.settings.values.tilt-O0),-1,1)}let e=this.#e("boost"),i=this.#e("brake")&&!e;return{throttle:!i&&(this.autoGo||e||this.#e("go")||performance.now()<this.coastUntil)?1:0,brake:i?1:0,boost:e,steer:t}}};var zS=9.81,HS=[[.5,.5,61,.9],[1.15,.34,37,.9],[-.25,.2,22,.85],[1.9,.1,12.5,.8],[.1,.05,7.1,.7]],fa=HS.map(([s,t,e,i])=>{let n=Math.PI*2/e;return{dx:Math.cos(s),dz:Math.sin(s),amp:t,k:n,w:Math.sqrt(zS*n),q:i}}),hs={uWaveA:{value:fa.map(s=>new Qt(s.dx,s.dz,s.k,s.w))},uWaveB:{value:fa.map(s=>new tt(s.amp,s.q))},uTime:{value:0}},pa=`
#define NW ${fa.length}
uniform vec4 uWaveA[NW]; uniform vec2 uWaveB[NW]; uniform float uTime;
float waveAtt(float depth){ return mix(.12,1.,smoothstep(.3,7.,depth)); }
vec3 waveDisplace(vec2 p,float att){ vec3 d=vec3(0.);
  for(int i=0;i<NW;i++){ float ph=uWaveA[i].z*dot(uWaveA[i].xy,p)-uWaveA[i].w*uTime; float a=uWaveB[i].x*att;
    d.xz+=uWaveA[i].xy*(uWaveB[i].y*a*cos(ph)); d.y+=a*sin(ph); } return d; }
vec3 waveNormal(vec2 p,float att){ vec3 n=vec3(0.,1.,0.);
  for(int i=0;i<NW;i++){ float ph=uWaveA[i].z*dot(uWaveA[i].xy,p)-uWaveA[i].w*uTime; float ka=uWaveA[i].z*uWaveB[i].x*att;
    n.xz-=uWaveA[i].xy*(ka*cos(ph)); n.y-=uWaveB[i].y*ka*sin(ph); } return normalize(n); }
`,hh=class{constructor(t){this.terrain=t}sample(t,e,i,n){let r=.12+.88*be(.3,7,-this.terrain.heightAt(t,e)),o=t,a=e;for(let d=0;d<2;d++){let f=0,p=0;for(let v of fa){let m=Math.cos(v.k*(v.dx*o+v.dz*a)-v.w*i)*v.q*v.amp*r;f+=v.dx*m,p+=v.dz*m}o=t-f,a=e-p}let l=0,c=0,h=0,u=0;for(let d of fa){let f=d.k*(d.dx*o+d.dz*a)-d.w*i,p=d.amp*r,v=Math.cos(f);l+=p*Math.sin(f),c-=p*d.w*v,h+=d.dx*d.k*p*v,u+=d.dz*d.k*p*v}return n.h=l,n.vy=c,n.sx=h,n.sz=u,n}height(t,e,i){return this.sample(t,e,i,this._tmp||={}).h}};var us=128,Ld={lowest:256,low:256,medium:512,high:512,ultra:512},Xs=8,uh=6,ma={off:0,low:.36,medium:.42,high:.7,ultra:1},VS={lowest:.5,low:.7,medium:1,high:1.6,ultra:2.4},Mn=24,Id=30,Dd=class{constructor(){this.res=Ld.medium;let t=()=>new Be(this.res,this.res,{type:Ne,depthBuffer:!1,wrapS:Ai,wrapT:Ai});this.a=t(),this.b=t(),this.texel={value:1/this.res},this.center=new tt,this.uniforms={tPrev:{value:null},uShift:{value:new tt},uCenter:{value:this.center},uSeg:{value:Array.from({length:Xs},()=>new Qt)},uHull:{value:Array.from({length:Xs},()=>new Qt)},uPush:{value:Array.from({length:Xs},()=>new tt)},uSplash:{value:Array.from({length:uh},()=>new Qt)},uSun:{value:rn},uTexel:this.texel,uSpread:{value:1}},this.quad=new os(new Me({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,blending:ji,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
        varying vec2 vUv; uniform sampler2D tPrev; uniform vec2 uShift,uCenter; uniform vec3 uSun; uniform float uTexel,uSpread;
        uniform vec4 uSeg[${Xs}],uHull[${Xs}],uSplash[${uh}]; uniform vec2 uPush[${Xs}];
        void main(){
          vec2 uv=vUv+uShift; float e=uTexel;
          vec4 c=texture2D(tPrev,uv),n=texture2D(tPrev,uv+vec2(0,e)),s=texture2D(tPrev,uv-vec2(0,e)),r=texture2D(tPrev,uv+vec2(e,0)),l=texture2D(tPrev,uv-vec2(e,0));
          float inside=step(max(abs(uv.x-.5),abs(uv.y-.5)),.497);
          float h=(c.r+(c.r-c.g)*.988+.16*uSpread*(n.r+s.r+r.r+l.r-4.*c.r))*.996;
          float foam=mix(c.b,(n.b+s.b+r.b+l.b)*.25,.14*uSpread)*.988;
          vec2 w=uCenter+(vUv-.5)*${us}.; float shade=0.;
          for(int i=0;i<${Xs};i++){
            vec4 g=uSeg[i]; vec2 ba=g.zw-g.xy,pa=w-g.xy; float d=length(pa-ba*clamp(dot(pa,ba)/max(dot(ba,ba),1e-4),0.,1.));
            h-=uPush[i].x*exp(-d*d*1.6);
            foam+=uPush[i].y*exp(-d*d*2.4);
            vec4 k=uHull[i]; vec2 q=w-k.xy;
            vec2 loc=vec2(dot(q,k.zw),dot(q,vec2(k.w,-k.z)));
            shade=max(shade,exp(-pow(dot(loc*loc,vec2(.42,2.6)),1.5)));
          }
          for(int i=0;i<${uh};i++){ vec4 g=uSplash[i]; float d=length(w-g.xy)/max(g.z,.01);
            float k=exp(-d*d); h-=g.w*k*.35; foam+=g.w*k*1.4; }
          float edge=smoothstep(.5,.44,max(abs(vUv.x-.5),abs(vUv.y-.5)))*inside;
          gl_FragColor=vec4(clamp(h,-.7,.7)*edge,c.r*edge,clamp(foam,0.,1.05)*edge,shade);
        }`})),this.queue=[]}setRes(t){this.res!==t&&(this.res=t,this.texel.value=1/t,this.uniforms.uSpread.value=(t/Ld.medium)**2,this.a.setSize(t,t),this.b.setSize(t,t))}splash(t,e,i,n){this.queue.length<uh&&this.queue.push([t,e,i,n])}step(t,e,i){let n=us/this.res,r=this.uniforms,o=Math.round(e.x/n)*n,a=Math.round(e.z/n)*n;r.uShift.value.set((o-this.center.x)/us,(a-this.center.y)/us),this.center.set(o,a),i.forEach((c,h)=>{let u=c.wake;r.uSeg.value[h].set(u.px,u.pz,u.x,u.z),Math.hypot(u.x-u.px,u.z-u.pz)>6&&r.uSeg.value[h].set(u.x,u.z,u.x,u.z),u.px=u.x,u.pz=u.z,r.uHull.value[h].set(u.hx-rn.x*u.lift,u.hz-rn.z*u.lift,u.fx,u.fz),r.uPush.value[h].set(u.push,u.foam)});for(let c=i.length;c<r.uPush.value.length;c++)r.uPush.value[c].set(0,0);r.uSplash.value.forEach(c=>c.set(...this.queue.shift()||[0,0,.01,0])),r.tPrev.value=this.a.texture;let l=t.getRenderTarget();t.setRenderTarget(this.b),this.quad.render(t),t.setRenderTarget(l),[this.a,this.b]=[this.b,this.a]}},Nd=`
${pa}
${Or}
uniform vec2 uOrigin,uSimCenter; uniform sampler2D tSim; uniform mat4 uReflectMatrix;
varying vec2 vGrid; varying vec3 vWorld; varying float vCrest,vPatches; varying vec4 vRefl; uniform sampler2D tDetail;
void main(){
  vec2 g=position.xz+uOrigin; float att=waveAtt(-terrainHeight(g));
  vec3 d=waveDisplace(g,att); vec3 p=vec3(g.x,0.,g.y)+d;
  vec2 su=(p.xz-uSimCenter)/${us}.+.5;
  p.y+=texture2D(tSim,su).r*step(max(abs(su.x-.5),abs(su.y-.5)),.5);
  vPatches=texture2D(tDetail,g*.0035).b;
  vGrid=g; vWorld=p; vCrest=d.y; vRefl=uReflectMatrix*vec4(p.x,d.y*.35,p.z,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,B0=`
${pa}
${Or}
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
  vec2 su=(vWorld.xz-uSimCenter)/${us}.+.5; vec4 sim=vec4(0.);
  if(max(abs(su.x-.5),abs(su.y-.5))<.497){
    float e=uTexel; sim=texture2D(tSim,su);
    // Still water has no slope to work out.
    if(abs(sim.r)+abs(sim.g)+sim.b>.0008){
    #ifdef LIGHT
    vec2 g=2.*vec2(texture2D(tSim,su+vec2(e,0)).r-sim.r,texture2D(tSim,su+vec2(0,e)).r-sim.r);
    #else
    vec2 g=vec2(texture2D(tSim,su+vec2(e,0)).r-texture2D(tSim,su-vec2(e,0)).r,texture2D(tSim,su+vec2(0,e)).r-texture2D(tSim,su-vec2(0,e)).r);
    #endif
    d-=clamp(g/(uTexel*2.*${us}.),-1.1,1.1); }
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
}`,GS=Nd.replace("varying vec4 vRefl;","varying vec4 vRefl; varying float vLight; uniform vec3 uSun;").replace("  gl_Position",`  vLight=clamp(dot(waveNormal(g,att),uSun),0.,1.);
  gl_Position`),WS=`
${Or}
uniform vec2 uSimCenter; uniform float uTime,uFog; uniform sampler2D tSim,tFoam; uniform vec3 uHorizon,uDeep,uMid,uShallow,uFoamCol;
varying vec2 vGrid; varying vec3 vWorld; varying float vCrest,vLight;
void main(){
  vec3 toCam=cameraPosition-vWorld; float dist=length(toCam), depth=max(vWorld.y-terrainHeight(vWorld.xz),0.);
  vec2 su=(vWorld.xz-uSimCenter)/${us}.+.5; vec4 sim=max(abs(su.x-.5),abs(su.y-.5))<.497?texture2D(tSim,su):vec4(0.);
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
}`,dh=class{constructor(t,e,i){this.sim=new Dd,this.simClock=0,this.grids={},this.reflection=new Be(960,540,{type:Ne}),this.mirror=new si,this.uniforms={...hs,...e.uniforms,uOrigin:{value:new tt},uSimCenter:{value:this.sim.center},uTexel:this.sim.texel,tSim:{value:null},uReflectMatrix:{value:new Yt},tReflect:{value:this.reflection.texture},tDetail:{value:D0()},tFoam:{value:N0()},tSky:{value:i.cube},uSun:{value:rn},uHorizon:{value:Un},uFog:{value:0},...as(Di,"uDeep uMid uShallow uThrough uFoamCol uAerated uSparkle uGlow uGlowAmount")},this.mesh=new te(this.grids.medium=this.#t(1),new Me({uniforms:this.uniforms,vertexShader:Nd,fragmentShader:B0,transparent:!0,side:Se})),this.full=this.mesh.material=[this.mesh.material],this.light=[new Me({defines:{LIGHT:1},uniforms:this.uniforms,vertexShader:Nd,fragmentShader:B0,transparent:!0,side:Se})],this.plain=[new Me({uniforms:this.uniforms,vertexShader:GS,fragmentShader:WS,transparent:!0,side:Se})],this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),t.add(this.mesh),this.scene=t}#t(t){let e=Math.round(250*t),i=Math.round(288*t),n=[0,0,0],r=[],o=[],a=.35,l=0;for(let u=0;u<e;u++){for(let d=0;d<i;d++){let f=d/i*Math.PI*2;n.push(Math.cos(f)*a,0,Math.sin(f)*a)}a<Id&&(l=u),a+=Math.max(.35,a*.0385)/t}for(let u=0;u<i;u++)r.push(0,1+(u+1)%i,1+u);let c=(u,d,f,p)=>{for(let v=u;v<d;v++)for(let m=f;m<p;m++){let x=1+v*i+m,y=1+v*i+(m+1)%i;r.push(x,y,x+i,y,y+i,x+i)}};c(0,l,0,i);for(let u=0;u<Mn*2;u++){let d=u%Mn;o.push(r.length),c(l,e-1,Math.round(d*i/Mn),Math.round((d+1)*i/Mn))}o.push(r.length);let h=new me;return h.setAttribute("position",new Bt(n,3)),h.setIndex(r),h.addGroup(0,o[0],0),h.addGroup(o[0],o[Mn]-o[0],0),h.userData.starts=o,h}#n(t,e){let{starts:i}=this.mesh.geometry.userData,n=this.mesh.geometry.groups[1],r=t.getWorldDirection(new C),o=Math.hypot(t.position.x-e.x,t.position.z-e.z),a=0,l=Mn;if(o<Id*.7&&Math.abs(r.y)<.5){let c=Math.atan(Math.tan(t.fov*Math.PI/360)*t.aspect)+Math.asin(o/Id)+.2,h=Math.PI*2/Mn,u=Math.floor((Math.atan2(r.z,r.x)-c)/h),d=Math.ceil((Math.atan2(r.z,r.x)+c)/h);d-u<Mn&&(a=(u+Mn*2)%Mn,l=d-u)}n.start=i[a],n.count=i[a+l]-i[a]}setTerrain(t){this.uniforms.uTerrain.value=t.texture}setQuality(t,e,i){let n=ma[t]<=ma.low,r=n?2:8;this.mesh.material=i?this.plain:n?this.light:this.full;for(let{value:o}of[this.uniforms.tDetail,this.uniforms.tFoam])o.anisotropy!==r&&(o.anisotropy=r,o.needsUpdate=!0);this.mirrorScale=ma[t],t==="ultra"?this.mirror.layers.enable(2):this.mirror.layers.disable(2),this.detail!==e&&(this.detail=e,this.sim.setRes(Ld[e]),this.mesh.geometry=this.grids[e]||=this.#t(VS[e]))}setSize(t,e,i){this.reflection.setSize(Math.max(2,Math.round(e*this.mirrorScale)),Math.max(2,Math.round(i*this.mirrorScale)));let n=t.getRenderTarget();t.setRenderTarget(this.reflection),t.setClearColor(0,0),t.clear(),t.setRenderTarget(n)}update(t,e,i,n,r){for(this.simClock=Math.min(this.simClock+(Math.abs(r-1/60)<.004?1/60:r),.034);this.simClock>=1/60-1e-5;)this.sim.step(t,i,n),this.simClock-=1/60;this.uniforms.tSim.value=this.sim.a.texture,this.uniforms.uOrigin.value.set(i.x,i.z),this.#n(e,i),this.tick=(this.tick||0)+1,(this.mirrorScale>ma.low||this.mirrorScale>0&&this.tick%2)&&this.#e(t,e,n)}#e(t,e,i){let n=this.mirror,r=e.getWorldDirection(new C),o=new C(0,1,0).applyQuaternion(e.quaternion);n.position.set(e.position.x,-e.position.y,e.position.z),n.up.set(o.x,-o.y,o.z).negate(),n.lookAt(n.position.x+r.x,n.position.y-r.y,n.position.z+r.z),n.near=e.near,n.far=1500,n.projectionMatrix.copy(e.projectionMatrix),n.updateMatrixWorld(),this.uniforms.uReflectMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let a=new Ei(new C(0,1,0),.05).applyMatrix4(n.matrixWorldInverse),l=new Qt(a.normal.x,a.normal.y,a.normal.z,a.constant),c=n.projectionMatrix.elements,h=new Qt((Math.sign(l.x)+c[8])/c[0],(Math.sign(l.y)+c[9])/c[5],-1,(1+c[10])/c[14]);l.multiplyScalar(2/l.dot(h)),c[2]=l.x,c[6]=l.y,c[10]=l.z+1,c[14]=l.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let u=t.getRenderTarget();t.setRenderTarget(this.reflection),t.setClearColor(0,0),t.clear();let d=this.mirrorScale<ma.high?i.map(f=>f.level):[];d.forEach((f,p)=>i[p].setLevel(Math.min(i[p].level,0))),t.render(this.scene,n),d.forEach((f,p)=>i[p].setLevel(f)),t.setRenderTarget(u)}};var{size:k0,frond:XS,cluster:qs,bark:z0}=Cd,fh=([s,t,e,i],n,r)=>[(s+n*e)/k0,1-(t+r*i)/k0];function H0(s,t){let e=s.attributes.uv;for(let i=0;i<e.count;i++)e.setXY(i,...fh(t,e.getX(i),e.getY(i)));return s}function qS(s){let t=s.attributes.uv,e=fh(z0,.5,.5);for(let i=0;i<t.count;i++)t.setXY(i,...e);return s}function V0(s,t,e,i,n){let r=new me;return r.setAttribute("position",new Bt(s,3)),r.setAttribute("normal",new Bt(t,3)),r.setAttribute("uv",new Bt(e,2)),r.setAttribute("color",new Bt(i,3)),r.setIndex(n),r}function G0({top:s,fronds:t,segments:e,length:i,width:n,rise:r,bend:o,dead:a=0,seed:l=5}){let c=Vi(l),h=[],u=[],d=[],f=[],p=[],v=new Tt("#7d9a38"),m=new Tt("#3f6420"),x=new Tt("#846842"),y=new Tt,w=new C,M=new C;for(let R=0;R<t;R++){let _=1-R/Math.max(t-1,1),g=R*2.39996+c()*.35,S=R<a,T=new C(Math.cos(g),0,Math.sin(g)),E=new C(-T.z,0,T.x),I=i*(.82+c()*.3)*(S?.8:1),L=r[1]+(r[0]-r[1])*_+(c()-.5)*.25,D=o*(.8+c()*.45),O=(.2+.45*_+c()*.15)*(S?1.6:1),B=(c()-.5)*.5,z=s.clone();for(let k=0;k<=e;k++){let Y=k/e,W=Math.max(L-D*Math.pow(Y,1.25),-1.5);k&&z.addScaledVector(T,Math.cos(W)*I/e).setY(z.y+Math.sin(W)*I/e),w.copy(T).multiplyScalar(-Math.sin(W)).setY(Math.cos(W));let Z=n*(S?.6:1);for(let rt of[-1,0,1]){let at=B*Y*rt;h.push(z.x+E.x*rt*Z-w.x*Math.abs(rt)*Z*O,z.y-Math.abs(rt)*Z*O*w.y+at*Z,z.z+E.z*rt*Z-w.z*Math.abs(rt)*Z*O),M.copy(w).addScaledVector(E,rt*O*.9).addScaledVector(T,.25).normalize(),u.push(M.x,M.y,M.z),d.push(...fh(XS,Y,.5+rt*.5)),S?y.copy(x):y.copy(m).lerp(v,Math.min((1-_)*.55+Y*.45,1)),y.multiplyScalar(.5+.5*Math.min(Y*2.6+(1-_)*.3,1)),f.push(y.r,y.g,y.b)}if(k)for(let rt of[0,1]){let at=h.length/3-6+rt;p.push(at,at+1,at+3,at+1,at+4,at+3)}}}return V0(h,u,d,f,p)}function Wr(s){let t=C,e=new t(1.9,7.8,0),i=s?5:14,n=s?5:9,r=[],o=new Pi([new t(0,-1,0),new t(.25,2,0),new t(.9,5,0),e.clone()]);for(let l=0;l<=i;l++){let c=l/i,h=o.getPoint(c),u=.125+.03*(1-c)+.17*Math.exp(-Math.max(c-.1,0)*13)+.05*Math.max(c-.93,0)/.07,d=[];for(let f=0;f<=n;f++){let p=f/n*Math.PI*2;d.push(new t(h.x+Math.cos(p)*u,h.y,h.z-Math.sin(p)*u))}r.push(d)}let a=[zs(H0(ii(r),z0),"#a08a72")];if(a.push(G0(s?{top:e,fronds:13,segments:4,length:4,width:.72,rise:[-.35,1.25],bend:1.35}:{top:e,fronds:24,segments:7,length:4,width:.62,rise:[-.75,1.35],bend:1.35,dead:3})),!s)for(let l=0;l<5;l++){let c=l*1.26+.4;a.push(zs(qS(new Ji(.13,7,5).scale(1,1.2,1).translate(e.x+Math.cos(c)*.23,e.y-.2-l%2*.1,Math.sin(c)*.23)),l%3?"#6b7a2c":"#7d5a34"))}return we(a)}var Fd=s=>G0({top:new C(0,-.05,0),fronds:s?7:13,segments:s?2:4,length:1.25,width:.24,rise:[.35,1.25],bend:1.3,seed:11});function Ud(s){let t=Vi(21),e=[],i=[],n=[],r=[],o=[],a=s?16:52,l=s?.6:.4,c=new C,h=new C,u=new C,d=new C,f=new C;for(let v=0;v<a;v++){let m=1-(v+.5)/a*1.55,x=v*2.39996,y=Math.sqrt(Math.max(1-m*m,0)),w=.62+t()*.3;c.set(Math.cos(x)*y,m,Math.sin(x)*y),h.copy(c).add(f.set(t()-.5,t()-.3,t()-.5).multiplyScalar(1.5)).normalize(),u.set(t()-.5,t()-.5,t()-.5).cross(h).normalize(),d.crossVectors(h,u);let M=l*(.8+t()*.5),R=.75+t()*.35,_=e.length/3;for(let[g,S]of[[-1,-1],[1,-1],[1,1],[-1,1]]){f.copy(c).multiplyScalar(w).addScaledVector(u,g*M).addScaledVector(d,S*M),f.y*=.8,e.push(f.x,f.y,f.z),h.copy(f).setY(f.y+.25).normalize(),i.push(h.x,h.y,h.z),n.push(...fh(qs,g*.5+.5,S*.5+.5));let T=R*(.4+.6*Math.min(Math.max(f.y+.35,0)/.9,1));r.push(T,T,T*.9)}o.push(_,_+1,_+2,_,_+2,_+3)}let p=new As(.66,s?0:1).scale(1,.8,1);return H0(p,[qs[0]+qs[2]*.32,qs[1]+qs[3]*.32,qs[2]*.36,qs[3]*.36]),p.setIndex([...Array(p.attributes.position.count).keys()]),we([zs(p,"#8f8f86"),V0(e,i,n,r,o)])}var Od=38;function ga(s,t){let e=new As(1,t);e.deleteAttribute("normal"),e.deleteAttribute("uv");let i=Mm(e,1e-4),n=i.attributes.position,r=new C,o=Vi(s),a=Array.from({length:11},()=>({n:new C(o()-.5,o()-.5,o()-.5).normalize(),d:.62+o()*.34}));for(let l=0;l<n.count;l++){r.fromBufferAttribute(n,l).normalize();let c=Math.exp(-Od*1.08);for(let{n:u,d}of a){let f=u.dot(r);f>.05&&(c+=Math.exp(-Od*d/f))}let h=-Math.log(c)/Od+(Nn(r.x*2.6+r.z*1.9+s,r.y*2.6+r.z+5)-.47)*.2+(Nn(r.x*7+r.y*3+s,r.z*7-r.y*4)-.47)*.09;n.setXYZ(l,r.x*h*1.15,r.y*h*.85,r.z*h)}return i.computeVertexNormals(),i}var Ys=2.4,Xr=38,W0=["#c9b79c","#b5654a","#d8d2c6","#8f9aa5","#c98f5e","#a8b8b0","#e0c9a6","#77818f"],ph=["#ff2d78","#ffd21f","#00d5c8","#ff7a1a","#7b4dff"];function X0(s,t,e,[i,n,r]){let o=31+13*jo(s*.011+7,t*.011+3),a=be(o,o+6,e);return a*=be(0,7,Math.hypot(s-i,t-n)-r),a*=1-be(600,608,Math.max(Math.abs(s),Math.abs(t))),en(-6.4-2.5*be(45,110,e),Ys,a)}var q0=()=>pi(new Ee({roughness:.9}),{vertexHead:`varying vec3 vTW; varying vec3 vTN;
`,vertex:{begin_vertex:"vTW=(modelMatrix*vec4(position,1.)).xyz; vTN=normal;"},fragmentHead:`varying vec3 vTW; varying vec3 vTN;
${Si}
`,fragment:{color_fragment:`
      float gpx=length(dFdx(vTW))+length(dFdy(vTW)), top=smoothstep(.75,.95,normalize(vTN).y)*smoothstep(1.6,2.2,vTW.y), grime=fbmN(vTW.xz*.13);
      vec2 lot=abs(mod(vTW.xz+${Xr/2}.,${Xr}.)-${Xr/2}.); float edge=max(lot.x,lot.y), street=smoothstep(14.2,14.5,edge);
      // Paving slabs on the pavement, a dashed line down the middle of the street.
      vec2 slab=abs(fract(vTW.xz*.5)-.5); float joint=smoothstep(.47,.49,max(slab.x,slab.y))*smoothstep(.12,.03,gpx);
      vec3 paving=vec3(.52,.49,.45)*(.8+.35*grime)*(1.-.35*joint);
      float along=lot.x>lot.y?vTW.z:vTW.x, dash=smoothstep(18.8,18.85,edge)*step(.5,fract(along*.2))*step(min(lot.x,lot.y),13.)*smoothstep(.3,.08,gpx);
      vec3 road=mix(vec3(.085,.088,.095)*(.75+.6*grime),vec3(.8,.75,.6),dash);
      // Large stone blocks, dark and green where the water reaches.
      float side=abs(vTN.x)>abs(vTN.z)?vTW.z:vTW.x, row=floor(vTW.y/.7); vec2 st=vec2(side/1.6+.5*mod(row,2.),vTW.y/.7), sj=abs(fract(st)-.5);
      vec3 stoneC=vec3(.40,.37,.33)*(.7+.35*hash21(floor(st))+.3*grime)*(1.-.45*smoothstep(.45,.49,max(sj.x,sj.y))*smoothstep(.2,.05,gpx));
      stoneC=mix(stoneC,vec3(.05,.075,.035),smoothstep(.9,.1,vTW.y+grime*.5));
      diffuseColor.rgb=mix(stoneC,mix(paving,road,street),top);`}}),mi=(s,t,e,i=0,n=0,r=0)=>new _i(s,t,e).translate(i,n+t/2,r),YS=()=>pi(new Ee({roughness:.85}),{vertexHead:`varying vec3 vFP; varying vec3 vFN; varying float vFH;
`,vertex:{begin_vertex:"vFP=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vFN=normal; vFH=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.0713);"},fragmentHead:`varying vec3 vFP; varying vec3 vFN; varying float vFH;
${Si}
`,fragment:{color_fragment:`
      float hpx=length(dFdx(vFP))+length(dFdy(vFP)); vec3 hn=abs(vFN); float roof=step(.6,hn.y), modern=step(.55,vFH), shop=step(vFP.y,4.);
      vec2 hu=hn.x>hn.z?vFP.zy:vFP.xy, hc=mix(mix(vec2(3.3,3.5),vec2(1.7,3.6),modern),vec2(5.,4.),shop);
      vec2 hf=hu/hc, hi=floor(hf), hd=abs(fract(hf)-.5), hl=mix(mix(vec2(.27,.30),vec2(.45,.38),modern),vec2(.43,.33),shop), hs=min(vec2(hpx)/hc*.6+.01,.45);
      float pane=smoothstep(hl.x+hs.x,hl.x-hs.x,hd.x)*smoothstep(hl.y+hs.y,hl.y-hs.y,hd.y)*(1.-roof), blur=smoothstep(.4,1.5,hpx/hc.x);
      float lamp=mix(step(.72,hash21(hi+floor(vFH*97.))),.28,blur);
      vec3 wall=diffuseColor.rgb*(.82+.3*vnoise(hu*vec2(.35,.12)+vFH*40.))*(1.-.14*smoothstep(.46,.49,hd.y)*(1.-blur));
      diffuseColor.rgb=mix(mix(wall,vec3(.20,.20,.21),roof),vec3(.035,.055,.08),pane);`,roughnessmap_fragment:"roughnessFactor=mix(.88,.14,pane);",emissivemap_fragment:`
      vec3 neon=mix(vec3(1.,.70,.36),.55+.45*cos(6.283*(hash21(hi+vFH*31.)+vec3(0.,.33,.67))),shop*.55);
      totalEmissiveRadiance+=neon*pane*mix(lamp*.75,.9,shop);`}});function Bd({course:s,terrain:t},e,i){let n=[];for(let r=0;r<s.length;r+=e)for(let o of[-1,1])for(let a=30;a<62;a++){let l=s.at(r,a*o);if(t.heightAt(l.x,l.z)<Ys-.04)continue;let c=s.at(r,(a+i)*o),h=s.tangentAt(r);c.y=Ys,t.heightAt(c.x,c.z)>Ys-.04&&n.push(Object.assign(c,{turn:Math.atan2(-h.z*o,h.x*o)}));break}return n}function xa(s,t,e,i,n){let r=new Ki(t,e,i.length),o=new Ge,a=new Tt;return i.forEach((l,c)=>{o.rotation.set(0,0,0),o.scale.setScalar(1),a.set("#fff"),n(o,a,l,c),o.updateMatrix(),r.setMatrixAt(c,o.matrix),r.setColorAt(c,a)}),s.add(r),r}function $S({scene:s,course:t,terrain:e,rnd:i,track:n},r){let o=[we([mi(1,1,1),mi(.3,.05,.35,.2,1,-.1)]),we([mi(1,1,1),mi(1.05,.025,1.05,0,.965),mi(.1,.1,.1,-.3,1,.3)]),we([mi(1,.62,1),mi(.78,.26,.78,0,.62),mi(.5,.12,.5,0,.88),mi(.03,.14,.03,0,1)])],a=o.map(()=>[]),l=Math.ceil(580/Xr);for(let h=-l;h<=l;h++)for(let u=-l;u<=l;u++){let d=h*Xr,f=u*Xr,p=t.nearest(d,f).distance,v=10+i()*3.2,m=i(),x=i(),y=Math.floor(i()*W0.length),w=[[-1,-1],[-1,1],[1,-1],[1,1],[0,0]];if(p>330||w.some(([g,S])=>e.heightAt(d+g*(v+3),f+S*(v+3))<Ys-.03)||r.some(g=>Math.hypot(g.x-d,g.z-f)<24)||Math.hypot(n.wheel[0]-d,n.wheel[1]-f)<58)continue;let M=be(.42,.72,Nn(d*.006+3,f*.006+8)),R=be(45,130,p),_=11+x*17+R*(12+M*85*(.4+.6*x));a[_>48?2:m<.5?0:1].push({x:d,z:f,half:v,height:_,color:y})}let c=YS();o.forEach((h,u)=>xa(s,h,c,a[u],(d,f,p)=>{d.position.set(p.x,Ys-.1,p.z),d.scale.set(p.half*2,p.height,p.half*2),f.set(W0[p.color])}))}function ZS({scene:s,course:t,track:e}){let i=new _r;i.moveTo(-62,-7),i.lineTo(-62,12.4),i.quadraticCurveTo(0,17,62,12.4),i.lineTo(62,-7),i.lineTo(50,-7),i.lineTo(50,1.5),i.bezierCurveTo(38,11.5,18,12.6,0,12.6),i.bezierCurveTo(-18,12.6,-38,11.5,-50,1.5),i.lineTo(-50,-7);let n=new Io(i,{depth:9,bevelEnabled:!1,curveSegments:20}).translate(0,0,-4.5),r=new Ee({color:"#b9a88f",roughness:.85}),o=new Ee({color:"#0f7f8c",roughness:.5}),a=new Ts(new C(-62,13.4,0),new C(0,18,0),new C(62,13.4,0)),l=we([-4.2,4.2].map(f=>new In(a,24,.22,6).translate(0,0,f))),c=da(),h=new mn(30,3.75),u=new Ee({map:c,roughness:.6,emissive:16777215,emissiveMap:c,emissiveIntensity:.35}),d=[];for(let f of e.bridges){let p=f*t.length,v=t.tangentAt(p),m=new We;m.add(new te(n,r),new te(l,o));let x=new te(h,u);x.position.set(0,16.4,-4.8),x.rotation.y=Math.PI,m.add(x),m.position.copy(t.at(p)),m.rotation.y=Math.atan2(v.x,v.z),s.add(m);for(let y of[-56,56])d.push(t.at(p,y))}return d}function KS(s){let{scene:t,rnd:e}=s,i=Bd(s,11,3.5),n=Bd(s,27,1.4),r=Bd(s,74,7);s.plant(Wr(!1),s.leafMaterial,i,(h,u)=>{h.scale.setScalar(.75+e()*.45),u.setHSL(.25+e()*.05,.25,.75+e()*.2)},{tall:!0,far:Wr(!0),keep:.4});let o=new Ee({color:"#2b3238",roughness:.6}),a=we([mi(.16,5.2,.16),mi(.12,.12,1.5,0,5.1,.6)]),l=(h,u)=>{h.position.copy(u),h.rotation.y=u.turn};xa(t,a,o,n,(h,u,d)=>l(h,d)),xa(t,mi(.5,.18,.7,0,4.92,1.25),new Ee({color:"#fff",emissive:"#ffc27a",emissiveIntensity:3}),n,(h,u,d)=>l(h,d));let c=da();xa(t,we([mi(.3,6,.3,-6),mi(.3,6,.3,6),mi(17,2.9,.3,0,5.6,-.2)]),new Ee({roughness:.6}),r,(h,u,d,f)=>{l(h,d),u.set(ph[f%ph.length])}),xa(t,new mn(16,2).translate(0,7.05,.02),new Ee({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.6}),r,(h,u,d)=>l(h,d))}function JS({scene:s,track:t}){let n=Ys+32+5,r=new We,o=new We,a=new Ee({color:"#f2f4f5",roughness:.45}),l=[],c=[];for(let d of[-1.6,1.6]){l.push(new Rs(32,.35,6,64).translate(0,0,d).toNonIndexed());for(let f=0;f<16/2;f++)l.push(new _i(64,.16,.16).rotateZ(f/16*Math.PI*2).translate(0,0,d).toNonIndexed());for(let f of[-1,1])c.push(new ki(.5,.8,n+2,8).translate(0,-(n+2)/2,0).rotateZ(f*.32).translate(0,0,d*2))}o.add(new te(we(l),a));let h=new Ki(mi(3,2.8,2.6,0,-3.2),new Ee({roughness:.4,emissive:"#ffb066",emissiveIntensity:.12}),16),u=new Ge;for(let d=0;d<16;d++)h.setColorAt(d,new Tt(ph[d%ph.length]));return h.frustumCulled=!1,r.add(o,h,new te(we(c),a)),r.position.set(t.wheel[0],n,t.wheel[1]),r.rotation.y=Math.PI/2,s.add(r),d=>{o.rotation.z=d*.06;for(let f=0;f<16;f++){let p=d*.06+f/16*Math.PI*2;u.position.set(Math.cos(p)*32,Math.sin(p)*32,0),u.updateMatrix(),h.setMatrixAt(f,u.matrix)}h.instanceMatrix.needsUpdate=!0}}function Y0(s){return $S(s,ZS(s)),KS(s),JS(s)}var va=["#ff2d78","#ffd21f","#00d5c8","#ff7a1a","#7b4dff","#35d04a","#ffffff","#1e8bff"],bi=1400,kd=512,Sn=5,jS={lowest:.09,low:.15,medium:1/3,high:.6,ultra:1},qr=3,mh=class{constructor(t){let e=new Pi(t.points.map(([i,n])=>new C(i,0,n)),!0,"centripetal");e.arcLengthDivisions=2e3,this.count=1024,this.points=e.getSpacedPoints(this.count).slice(0,this.count),this.length=e.getLength(),this.step=this.length/this.count,this.tangents=this.points.map((i,n)=>this.points[(n+1)%this.count].clone().sub(this.points[(n-1+this.count)%this.count]).normalize())}at(t,e=0,i=new C){let n=(t/this.step%this.count+this.count)%this.count,r=Math.floor(n)%this.count,o=(r+1)%this.count;i.lerpVectors(this.points[r],this.points[o],n-Math.floor(n));let a=this.tangents[r];return i.x+=a.z*e,i.z-=a.x*e,i}tangentAt(t){return this.tangents[Math.floor((t/this.step%this.count+this.count)%this.count)]}nearest(t,e,i=-1,n=40){let r=0,o=1/0,a=i<0?0:i-n,l=i<0?this.count-1:i+n;for(let c=a;c<=l;c++){let h=(c+this.count)%this.count,u=this.points[h],d=(u.x-t)**2+(u.z-e)**2;d<o&&(o=d,r=h)}return{index:r,distance:Math.sqrt(o)}}},gh=class{constructor(t,e){this.track=e;let i=kd;this.size=bi,this.data=new Float32Array(i*i);let n=new Uint16Array(i*i);for(let r=0,o=0;r<i;r++)for(let a=0;a<i;a++,o++){let l=((a+.5)/i-.5)*bi,c=((r+.5)/i-.5)*bi;this.data[o]=this.#t(l,c,t),n[o]=zo.toHalfFloat(this.data[o])}this.texture=new dn(n,i,i,Er,Ne),this.texture.minFilter=this.texture.magFilter=je,this.texture.needsUpdate=!0,this.uniforms={uTerrain:{value:this.texture},uTerrainSize:{value:bi}}}#t(t,e,i){let n=1/0;for(let l=0;l<i.count;l+=4){let c=i.points[l];n=Math.min(n,(c.x-t)**2+(c.z-e)**2)}if(this.track.city)return X0(t,e,Math.sqrt(n),this.track.bay);let r=t+(Nn(t*.012,e*.012)-.5)*75,o=e+(Nn(t*.012+50,e*.012+9)-.5)*75,a=-10+(jo(t*.02,e*.02)-.5)*3;for(let[l,c,h,u]of this.track.islands){let d=1-Math.hypot(r-l,o-c)/h;if(d<=0)continue;let f=1-Math.abs(Nn(t*.022+l,e*.022,5)*2-1);a=Math.max(a,-10+13*be(0,.4,d)+u*be(.3,.95,d)*(.25+.95*f))}return Math.min(a,-6+Math.max(Math.sqrt(n)-25,0)*.42+Math.max(Math.sqrt(n)-45,0)*.7)}heightAt(t,e){let i=kd,n=(t/bi+.5)*i-.5,r=(e/bi+.5)*i-.5;if(!(n>=0&&r>=0&&n<i-1&&r<i-1))return-10;let o=Math.floor(n),a=Math.floor(r),l=n-o,c=r-a,h=a*i+o,u=this.data;return(u[h]*(1-l)+u[h+1]*l)*(1-c)+(u[h+i]*(1-l)+u[h+i+1]*l)*c}createMesh(){let t=kd,e=bi/t,i=new Float32Array(t*t*3),n=[],r=Array.from({length:Sn*Sn},()=>[]);for(let h=0,u=0;h<t;h++)for(let d=0;d<t;d++,u++){if(i[u*3]=(d+.5)*e-bi/2,i[u*3+1]=this.data[u],i[u*3+2]=(h+.5)*e-bi/2,d===t-1||h===t-1||Math.max(this.data[u],this.data[u+1],this.data[u+t],this.data[u+t+1])<-6.5)continue;let f=[u,u+t,u+1,u+1,u+t,u+t+1];n.push(...f),r[Math.floor(h/t*Sn)*Sn+Math.floor(d/t*Sn)].push(...f)}let o=new me;o.setAttribute("position",new Je(i,3)),o.setIndex(n),o.computeVertexNormals();let a=this.track.city?q0():pi(new Ee({roughness:.95}),{uniforms:{uTime:hs.uTime},vertexHead:`varying vec3 vTW; varying vec3 vTN;
`,vertex:{begin_vertex:"vTW=(modelMatrix*vec4(position,1.)).xyz; vTN=normal;"},fragmentHead:`varying vec3 vTW; varying vec3 vTN; uniform float uTime;
${Si}${Fn}${dd}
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
            normal=bumpNormal(normal,vViewPosition,mix(lie,rock.a,bare),.6); }`}}),l=new We,c=bi/Sn;return r.forEach((h,u)=>{if(!h.length)return;let d=new me;d.setAttribute("position",o.attributes.position),d.setAttribute("normal",o.attributes.normal),d.setIndex(h),d.boundingSphere=new yi(new C((u%Sn+.5)*c-bi/2,30,(Math.floor(u/Sn)+.5)*c-bi/2),c*.72+45);let f=new te(d,a);f.receiveShadow=!0,l.add(f)}),l}},QS={lowest:0,low:30,medium:80,high:170,ultra:600},tb={lowest:90,low:130,medium:220,high:1/0,ultra:1/0},eb={lowest:240,low:450,medium:1/0,high:1/0,ultra:1/0},xh=class{constructor(t,e,i,n,r){Object.assign(this,{scene:t,course:e,terrain:i,ocean:n,track:r}),this.rnd=Vi(1234),this.obstacles=[],this.floaters=[],this.plants=[],t.add(i.createMesh()),this.#e(),r.city?this.animate=Y0(this):this.#i(),this.#a(),this.#s(),this.#r(),this.#l(),this.#c(),this.#h(),r.city||this.#o()}#t(t,e,i,n=9){let r=[];for(let o=0;r.length<t&&o<t*80;o++){let a=(this.rnd()-.5)*1250,l=(this.rnd()-.5)*1250,c=this.terrain.heightAt(a,l);if(c<e||c>i)continue;Math.hypot(this.terrain.heightAt(a+2,l)-c,this.terrain.heightAt(a,l+2)-c)/2<n&&r.push(new C(a,c,l))}return r}plant(t,e,i,n,r){let o=Map.groupBy(i,a=>`${Math.floor((a.x/bi+.5)*Sn)},${Math.floor((a.z/bi+.5)*Sn)}`);for(let a of o.values())this.#n(t,e,a,n,r)}#n(t,e,i,n,{mirrored:r=!0,tall:o=!1,small:a=!1,far:l=null,keep:c=0}={}){let h=new Ki(t,e,i.length),u=new Ge,d=new Tt;i.forEach((f,p)=>{u.position.copy(f),u.rotation.set(0,this.rnd()*6.28,0),u.scale.setScalar(1),d.set(16777215),n(u,d,p),u.updateMatrix(),h.setMatrixAt(p,u.matrix),h.setColorAt(p,d)}),r||h.layers.set(2),this.plants.push({mesh:h,total:i.length,keep:c,tall:o,small:a,near:t,far:l,box:new Ri().setFromPoints(i)}),this.scene.add(h)}#e(){this.leafMaterial=pi(new Ee({vertexColors:!0,side:Se,roughness:.9,envMapIntensity:.75,alphaMap:U0(),alphaTest:.36,alphaToCoverage:!0}),{uniforms:{uTime:hs.uTime},vertexHead:`uniform float uTime;
`,vertex:{begin_vertex:"float swayP=instanceMatrix[3].x*.7+instanceMatrix[3].z; float swayH=max(position.y,0.)*.1; transformed.xz+=vec2(sin(uTime*1.3+swayP),cos(uTime*1.7+swayP))*swayH*swayH*.35; transformed.y+=sin(uTime*3.1+swayP+position.x*2.+position.z*2.)*.07*swayH;"},fragment:{color_fragment:"diffuseColor.rgb*=.18+1.05*texture2D(alphaMap,vAlphaMapUv).r;",normal_fragment_begin:"normal=normalize(vNormal);",lights_fragment_end:`
        #if NUM_DIR_LIGHTS > 0
          float leafy=1.-step(.52,vAlphaMapUv.x)*step(vAlphaMapUv.y,.51); vec3 sunL=directionalLights[0].direction;
          float through=(.35+.65*pow(max(dot(-sunL,geometryViewDir),0.),2.))*(1.-.6*max(dot(normal,sunL),0.));
          reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.95,.35)*directionalLights[0].color*through*leafy*.22;
        #endif`}})}#i(){let{rnd:t}=this;this.plant(Wr(!1),this.leafMaterial,this.#t(520*qr,1.6,16,.6),(r,o)=>{r.scale.setScalar(.85+t()*.75),r.rotation.x=(t()-.5)*.2,o.setHSL(.24+t()*.06,.25,.75+t()*.2)},{tall:!0,far:Wr(!0)}),this.plant(Ud(!1),this.leafMaterial,this.#t(1500*qr,3.4,60,1.3),(r,o)=>{let a=1.2+t()*3;r.scale.set(a,a*(.7+t()*.6),a),o.setHSL(.23+t()*.07,.6,.15+t()*.12)},{mirrored:!1,far:Ud(!0)}),this.rockMaterial=pi(new Ee({roughness:.9}),{vertexHead:`varying vec3 vRW; varying vec3 vRN;
`,vertex:{begin_vertex:"vRW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz; vRN=mat3(instanceMatrix)*normal;"},fragmentHead:`varying vec3 vRW; varying vec3 vRN;
${Si}${Fn}${dd}
`,fragment:{color_fragment:`
          vec3 rn=normalize(vRN); vec4 rk=stone(vRW*1.7,rn,pixelSize(vViewPosition)); float edge=vnoise(vRW.xz*2.3)*.35, soaked=smoothstep(.75,.35,vRW.y-edge);
          vec3 rc=rk.rgb*1.35; rc=mix(rc,vec3(.55,.45,.33),smoothstep(.6,.95,rn.y)*smoothstep(.35,.7,vnoise(vRW.xz*1.6+3.))*.35*(1.-soaked));
          rc=mix(rc,vec3(.10,.13,.04),soaked*smoothstep(.45,.0,vRW.y-edge)*.6); diffuseColor.rgb*=rc*mix(1.,.5,soaked);`,roughnessmap_fragment:"roughnessFactor=mix(.95,.5,soaked);",normal_fragment_maps:"normal=bumpNormal(normal,vViewPosition,rk.a*.5,.35);"}}),this.rockMaterial.userData.rock=!0;let e=this.#t(260*qr,-1.4,5,2);for(let r of[0,1])this.plant(ga(3+r*4,7),this.rockMaterial,e.filter((o,a)=>a%2===r),(o,a)=>{let l=.5+t()*t()*4.5;o.scale.set(l,l,l*1.2),o.rotation.x=t(),a.setHSL(.07,.1,.72+t()*.28)},{far:ga(3+r*4,2)});let i=zs(new So(1.7,.75,10,1,!0).translate(0,2.4,0),"#ffffff"),n=zs(new ki(.04,.04,3,5,1,!0).translate(0,1,0),"#ffffff");this.plant(we([i,n]),new Ee({side:Se,roughness:.7}),this.#t(170*qr,.9,2.3,.35),(r,o)=>{o.set(va[Math.floor(t()*8)]),r.rotation.z=.18},{mirrored:!1})}#o(){let{rnd:t,terrain:e}=this,i=this.#t(420*qr,2.6,26,.9).flatMap(r=>Array.from({length:2+Math.floor(t()*5)},()=>{let o=r.x+(t()-.5)*6,a=r.z+(t()-.5)*6;return new C(o,e.heightAt(o,a),a)})).filter(r=>r.y>2.2);this.plant(Fd(!1),this.leafMaterial,i,(r,o)=>{r.scale.setScalar(1+t()*t()*1.8),r.rotation.x=(t()-.5)*.3,o.setHSL(.23+t()*.07,.35,.5+t()*.25)},{mirrored:!1,small:!0,far:Fd(!0)});let n=this.#t(300*qr,-.3,2.6,.6).flatMap(r=>Array.from({length:2+Math.floor(t()*6)},()=>{let o=r.x+(t()-.5)*5,a=r.z+(t()-.5)*5;return new C(o,e.heightAt(o,a),a)}));this.plant(ga(12,3),this.rockMaterial,n,(r,o)=>{let a=.07+t()*t()*.4;r.scale.set(a*(1+t()*.5),a*.8,a),r.rotation.x=t(),o.setHSL(.07,.1,.7+t()*.3)},{mirrored:!1,small:!0,far:ga(12,1)})}#a(){let t=[[0,-.55],[.62,-.5],[.78,-.2],[.74,.1],[.6,.6],[.42,1.25],[.25,1.8],[.12,2.05],[0,2.1]].map(([o,a])=>new tt(o,a)),e=(o,a)=>{let l=new Sr(new Zn(t).getPoints(o),a),c=l.attributes.position,h=new Float32Array(c.count*3);for(let u=0;u<c.count;u++)h.fill(c.getY(u)>.75&&c.getY(u)<1.2?3:1,u*3,u*3+3);return l.setAttribute("color",new Je(h,3))},i=e(26,24);this.buoyShapes=[e(13,10),i],this.buoys=[];let n=46,r=Math.floor(this.course.length/n);for(let o=0;o<r;o++)for(let a of[-1,1]){let l=this.course.at(o*n+20,a*ns);this.buoys.push({x:l.x,z:l.z,ox:0,oz:0,vx:0,vz:0,side:a})}this.buoyMesh=new Ki(i,new Ii({vertexColors:!0,roughness:.32,clearcoat:.7,clearcoatRoughness:.2}),this.buoys.length),this.buoys.forEach((o,a)=>this.buoyMesh.setColorAt(a,new Tt(o.side>0?"#ff2a12":"#ffc400"))),this.buoyMesh.castShadow=!0,this.buoyMesh.frustumCulled=!1,this.scene.add(this.buoyMesh)}#s(){let{course:t}=this,e=[],i=[],n=[],r=Math.floor(t.length/2.5);for(let l of[-1,1]){let c=[];for(let d=0;d<r;d++){let f=t.at(d/r*t.length,l*ns);t.nearest(f.x,f.z).distance>ns-.4&&c.push(f)}let h=e.length/3,u=c.length;c.forEach((d,f)=>{let p=h+f*2,v=h+(f+1)%u*2;for(let m of[0,1])e.push(d.x,0,d.z),i.push(m,l);n.push(p,v,p+1,p+1,v,v+1)})}let o=new me;o.setAttribute("position",new Bt(e,3)),o.setAttribute("side",new Bt(i,2)),o.setIndex(n);let a=new te(o,new Me({uniforms:{...hs,...this.terrain.uniforms},transparent:!0,depthWrite:!1,side:Se,vertexShader:`
        ${pa}
        ${Or}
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
        void main(){ gl_FragColor=vec4(vSide.y>0.?vec3(2.4,.2,.16):vec3(2.,1.35,.12),(pow(1.-vSide.x,1.6)*.5+smoothstep(.35,.1,vSide.x)*.35)*mix(.45,1.,smoothstep(8.,70.,vFar))*smoothstep(380.,180.,vFar)); }`}));a.frustumCulled=!1,a.renderOrder=2,a.layers.set(1),this.scene.add(a)}#r(){let r=f=>-.4+2.9*Math.pow(f,1.45),o=C,a=[],l=[],c=[];for(let f=0;f<=14;f++){let p=f/14,v=(p-.5)*11;a.push([new o(-8/2,r(p),v),new o(0,r(p),v),new o(8/2,r(p),v)]);for(let[m,x]of[[l,-1],[c,1]])m.push([new o(x*8/2,r(p),v),new o(x*8/2,-.7,v)])}let h=[[new o(-8/2,r(1),11/2),new o(8/2,r(1),11/2)],[new o(-8/2,-.7,11/2),new o(8/2,-.7,11/2)]],u=we([ii(a),ii(l),ii(c),ii(h)]),d=pi(new Ii({side:Se,roughness:.35,clearcoat:.8}),{vertexHead:`varying vec3 vR;
`,vertex:{begin_vertex:"vR=position;"},fragmentHead:`varying vec3 vR;
`,fragment:{color_fragment:`float ch=fract((vR.z-abs(vR.x)*.8)*.34); vec3 rc=mix(vec3(1.,.09,.32),vec3(1.,.82,.05),step(.5,ch));
          if(abs(vR.x)>3.7) rc=vec3(.95); if(abs(vR.x)>3.98) rc=vec3(0.,.55,.62); diffuseColor.rgb=rc;`}});this.ramps=this.track.ramps.map(([f,p])=>{let v=f*this.course.length,m=this.course.at(v,p),x=this.course.tangentAt(v),y=new te(u,d);return y.castShadow=y.receiveShadow=!0,y.position.copy(m),y.rotation.y=Math.atan2(x.x,x.z),this.scene.add(y),{mesh:y,x:m.x,z:m.z,tx:x.x,tz:x.z,s:v,lane:p,L:11,W:8,y:0,surface:r}})}setTreeRange(t){this.treeRange=QS[t],this.smallRange=tb[t],this.plantRange=eb[t],this.buoyMesh.geometry=this.buoyShapes[t==="low"||t==="lowest"?0:1]}setTreeDetail(t){for(let e of this.plants)e.far&&(e.mesh.geometry=t?e.near:e.far)}setScenery(t,e){for(let{mesh:i,total:n,keep:r,tall:o}of this.plants)i.count=Math.ceil(n*Math.max(jS[t],r)),i.castShadow=o&&e}rampAt(t,e){for(let i of this.ramps){let n=t-i.x,r=e-i.z,o=n*i.tx+r*i.tz,a=n*i.tz-r*i.tx;if(Math.abs(a)>i.W/2||Math.abs(o)>i.L/2)continue;let l=o/i.L+.5,c=(i.surface(Math.min(l+.02,1.02))-i.surface(l))/(.02*i.L);return{y:i.y+i.surface(l),slope:c,tx:i.tx,tz:i.tz}}return null}#l(){let t=C,e=this.course.at(0),i=this.course.tangentAt(0),n=new We,r=new Pi([[-23,-1.5],[-22.5,5],[-19,11],[-11,14.2],[0,15],[11,14.2],[19,11],[22.5,5],[23,-1.5]].map(([l,c])=>new t(l,c,0))),o=new te(new In(r,90,1.5,20),pi(new Ii({roughness:.4,clearcoat:.5}),{vertexHead:`varying vec2 vAU;
`,vertex:{begin_vertex:"vAU=uv;"},fragmentHead:`varying vec2 vAU;
`,fragment:{color_fragment:"float k=floor(vAU.x*18.); vec3 ac=mod(k,3.)<.5?vec3(1.,.06,.28):mod(k,3.)<1.5?vec3(1.,.72,.02):vec3(0.,.68,.62); diffuseColor.rgb=ac*(.75+.25*smoothstep(0.,.08,min(fract(vAU.x*18.),1.-fract(vAU.x*18.))));"}})),a=da();for(let l of[0,Math.PI]){let c=new te(new mn(27,3.4),new Ee({map:a,roughness:.6,emissive:16777215,emissiveMap:a,emissiveIntensity:.25}));c.position.set(0,11.4,l?-.06:.06),c.rotation.y=l,n.add(c)}o.castShadow=!0,n.add(o),n.position.copy(e),n.rotation.y=Math.atan2(i.x,i.z),this.scene.add(n),this.floaters.push({group:n,scale:.3});for(let l of[-23,23]){let c=this.course.at(0,l);this.obstacles.push({x:c.x,z:c.z,r:1.7})}}#c(){let t=C,e=Hr([[-3.6,.9,.75,-.1],[-2,1.3,.75,-.5],[0,1.4,.85,-.6],[2,1,1.05,-.4],[3.6,.35,1.3,.1],[4.2,.03,1.45,1.1]],22),i=ii(e.map(([h,u,d,f])=>[[-u*.8,d],[-u,d],[-u*.9,(d+f)/2-.1],[0,f],[u*.9,(d+f)/2-.1],[u,d],[u*.8,d],[-u*.8,d]].map(([p,v])=>new t(p,v,h)))),n=new Ii({color:"#ffffff",side:Se,roughness:.3,clearcoat:.8}),r=new ki(.06,.08,10,8).translate(0,5.6,.6),o=(h,u,d)=>{let f=[];for(let p=0;p<=12;p++){let v=p/12,m=[];for(let x=0;x<=8;x++){let y=x/8;m.push(new t(Math.sin(y*Math.PI)*.6*(1-v),1.7+v*d,h+(u-h)*y*(1-v)))}f.push(m)}return ii(f)},a=o(.45,-3.4,8.6),l=o(.8,4,7),c=0;for(let h=0;c<9&&h<4e3;h++){let u=(this.rnd()-.5)*1100,d=(this.rnd()-.5)*1100,f=this.course.nearest(u,d).distance;if(f<42||f>150||this.terrain.heightAt(u,d)>-4||this.obstacles.some(v=>Math.hypot(v.x-u,v.z-d)<90))continue;let p=new We;p.add(new te(i,n),new te(r,n)),p.add(new te(a,new Ee({color:va[c%8],side:Se,roughness:.8}))),p.add(new te(l,new Ee({color:va[(c+3)%8],side:Se,roughness:.8}))),p.position.set(u,0,d),p.rotation.y=this.rnd()*6.28,p.scale.setScalar(1.35),this.scene.add(p),this.floaters.push({group:p,scale:.8}),this.obstacles.push({x:u,z:d,r:3.5}),c++}}#h(){let t=[[.5,-5.4],[1.3,-4.6],[3.4,-2],[4.6,1],[4.3,3.6],[2.6,5.4],[0,6]].map(([n,r])=>new tt(n,r)),e=new Sr(new Zn(t).getPoints(30),40),i=new _i(1.2,.9,1.2).translate(0,-7.4,0);this.balloons=this.track.balloons.map(([n,r,o],a)=>{let l=new Tt(va[a%6]),c=new Tt(va[(a+1)%6]),h=pi(new Ee({roughness:.7}),{uniforms:{uA:{value:l},uB:{value:c}},vertexHead:`varying vec2 vBU;
`,vertex:{begin_vertex:"vBU=uv;"},fragmentHead:`varying vec2 vBU; uniform vec3 uA,uB;
`,fragment:{color_fragment:"float g=fract(vBU.x*8.+floor(vBU.y*5.)*.5); diffuseColor.rgb=mix(uA,uB,step(.5,g))*(.8+.2*abs(sin(vBU.x*100.5)));"}}),u=new We;return u.add(new te(e,h),new te(i,new Ee({color:"#6b4423"}))),u.position.set(n,r,o),u.scale.setScalar(1.7),this.scene.add(u),{group:u,y:r,phase:a}})}update(t,e,i){for(let o=0;o<6;o++){let a=this.plants[this.nextPlant=((this.nextPlant||0)+1)%this.plants.length],l=a.box.distanceToPoint(i);a.far&&(a.mesh.geometry=l<this.treeRange?a.near:a.far),a.mesh.visible=a.tall||l<(a.small?this.smallRange:this.plantRange)}let n=this._o||=new Ge,r={};this.buoys.forEach((o,a)=>{o.vx+=(-o.ox*5-o.vx*1.6)*e,o.vz+=(-o.oz*5-o.vz*1.6)*e,o.ox+=o.vx*e,o.oz+=o.vz*e,this.ocean.sample(o.x+o.ox,o.z+o.oz,t,r),n.position.set(o.x+o.ox,r.h,o.z+o.oz),n.rotation.set(r.sz*1.4+o.oz*.25,0,-r.sx*1.4-o.ox*.25),n.updateMatrix(),this.buoyMesh.setMatrixAt(a,n.matrix)}),this.buoyMesh.instanceMatrix.needsUpdate=!0;for(let{group:o,scale:a}of this.floaters)this.ocean.sample(o.position.x,o.position.z,t,r),o.position.y=r.h*a,o.rotation.x=r.sz*.4*a,o.rotation.z=-r.sx*.4*a;for(let o of this.ramps)this.ocean.sample(o.x,o.z,t,r),o.y=Re(o.y,r.h*.55,3,e),o.mesh.position.y=o.y;this.animate?.(t);for(let o of this.balloons)o.group.position.y=o.y+Math.sin(t*.25+o.phase)*3}};var $s=[{name:"Riptide",a:"#ff1f6b",b:"#ffd21f",sex:"woman",skin:"#d9a07c",hair:"#17110f",eyes:"#3f7f8f"},{name:"Marlin",a:"#0a7bff",b:"#e8f6ff",sex:"man",skin:"#b57a52",hair:"#1c1410"},{name:"Mango",a:"#ff7a0f",b:"#12c9c0",sex:"woman",skin:"#e6b594",hair:"#b98546",eyes:"#4f86b8"},{name:"Kelp",a:"#1fc743",b:"#f4ff3a",sex:"man",skin:"#6f4329",hair:"#0f0b09"},{name:"Sunny",a:"#ffc800",b:"#e3202f",sex:"woman",skin:"#8f5a3c",hair:"#120c0a",eyes:"#7a4a20"},{name:"Urchin",a:"#7a35ff",b:"#3df0d0",sex:"man",skin:"#d9a37c",hair:"#6b4526"},{name:"Lagoon",a:"#00c2c7",b:"#ff4fa0",sex:"woman",skin:"#dba882",hair:"#5a2415",eyes:"#4c8a4a"},{name:"Coral",a:"#f0202c",b:"#ffffff",sex:"man",skin:"#a56a45",hair:"#2b1c14"},{name:"Catracho",a:"#00b4e4",b:"#ffffff",flag:!0,sex:"man",skin:"#b07a50",hair:"#17110f"}],ib=8,$0={easy:{speed:.9,damage:.65,aggression:.55,wait:.2,chase:.22,reach:260,aim:0,windup:.6,dodge:0,counter:0,forgive:1},normal:{speed:1,damage:1.15,aggression:1.1,wait:.07,chase:.5,reach:110,aim:0,windup:.5,dodge:.3,counter:0,forgive:0},hard:{speed:1.06,damage:1.45,aggression:1.6,wait:0,chase:.7,reach:100,aim:12,windup:.38,dodge:.25,counter:.35,forgive:0}},Yr=1/120,Z0="surf-rage-rider",K0={off:12,low:12,medium:28,high:75,ultra:120},nb={lowest:[6,0,0],low:[8,0,0],medium:[16,7,0],high:[70,14,0],ultra:[400,400,40]},sb={lowest:18,low:40,medium:70,high:150,ultra:1/0},zd={slow:.13,buttons:1.1,release:2.2},J0=s=>new Promise(t=>{setTimeout(t,s)}),rb=34e6,ds=C,Hd=class{constructor(t){this.refresh=t,this.evened=0,this.fits={},this.view=new pn,this.viewMatrix=new Yt,this.around=new yi(new ds,12);let e=document.getElementById("view");this.renderer=new Sc({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=zi,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ps,this.renderer.shadowMap.autoUpdate=!1,this.renderer.autoClear=!0,this.scene=new Ss,this.camera=new si(68,1,.15,9e3),this.camera.layers.enable(1),this.camera.layers.enable(2),this.time=this.viewTime=20,this.dynamic=1,this.raceTime=0,this.events=[],this.laps=3,this.difficulty=$0.normal,this.racing=!1,this.slow=1,this.shake=0,this.wet=0,this.flash=0,this.accum=0,this.camMode=0,this.selected=0,this.sex=ss(Z0).sex==="man"?"man":"woman",this.ocean=new hh(null),this.stages=[],this.recent=[],this.#n(nd(this.recent)),this.sky=new rh(this.renderer,this.scene),this.water=new dh(this.scene,this.terrain,this.sky),this.spray=new oh(this.scene),this.boosts=new Dc(this),this.everyone=$s.slice(0,ib).map((o,a)=>new eh(a,this.scene,this)),this.racers=this.everyone,this.drivers=this.everyone.map((o,a)=>new Rc(o,a)),this.player=this.racers[0],this.order=[...this.racers],this.post=Jm(this.renderer,this.scene,this.camera),this.sound=new Pc,this.controls=new Gc,this.hud=new kc,this.hud.setTrack(this.course,this.terrain),this.camPos=new ds,this.camLook=new ds,this.camYaw=0,this.focus=new ds;let i=this.renderer.getContext(),n=i.getExtension("WEBGL_debug_renderer_info"),r=/Intel|UHD|Iris|Mali|Adreno|SwiftShader/i.test(n?i.getParameter(n.UNMASKED_RENDERER_WEBGL):"");this.settings=new sh(r,()=>this.#i()),e.addEventListener("webglcontextlost",()=>{this.settings.values.preset!=="auto"&&(this.settings.setPreset("auto"),location.reload())}),addEventListener("resize",()=>this.resize()),this.touch=this.controls.touch=new ch(this.settings,()=>this.controls.pressed.add("Space"),o=>this.hud.say(kt(o),"info")),this.#i(),this.lobby=new Vc(this,$s),this.#r(),this.menu(),this.simulate(0),this.#s(),this.last=performance.now(),this.renderer.setAnimationLoop(o=>{if(o-this.last<this.wait)return;let a=o-this.last,l=ct(a/1e3,0,.1);this.last=o,this.#a(a),this.frame(Math.min(l,this.net?.1:.05)),a>0&&(this.hud.fps(a,this.renderer),this.inSettings&&this.hud.drawing(a,this.settings.graphics.lines?0:this.dynamic,!!this.fitting))})}#t(){let t=this.settings.graphics;this.world.setTreeRange(t.scenery),this.world.setScenery(t.scenery,t.shadows==="ultra")}#n(t){let e=Bs[t],i=new We;if(!this.stages[t]){let r=new mh(e),o=new gh(r,e),a=new xh(i,r,o,this.ocean,e);this.stages[t]={scene:i,course:r,terrain:o,world:a,cells:new Nc(i,r,this.ocean,a.ramps,e.cells)},this.scene.add(i)}let n=this.stages[t];for(let r of this.stages)r&&(r.scene.visible=r===n);this.track=t,this.ocean.terrain=n.terrain,Object.assign(this,{course:n.course,terrain:n.terrain,world:n.world,cells:n.cells})}#e(t){if(this.track===t)return;let e=!this.stages[t];this.#n(t),this.water.setTerrain(this.terrain),this.hud.setTrack(this.course,this.terrain),this.#t(),e&&(this.#h(),this.simulate(0),this.#s(),this.#t())}async prepareTracks(){let{track:t}=this;for(let e=0;e<Bs.length;e++)this.stages[e]||(await J0(80),this.#e(e));this.track!==t&&(this.#e(t),this.#h())}resize(){let t=innerWidth||1280,e=innerHeight||720,i=this.settings.graphics,n=this.renderer.getContext(),r=Math.min(i.antialiasing,this.renderer.capabilities.maxSamples),o=n.getParameter(n.MAX_RENDERBUFFER_SIZE),a=devicePixelRatio*i.resolution*this.dynamic/100;i.preset==="auto"&&(a=Math.min(a,1.5)),i.lines&&(a=devicePixelRatio/Math.max(1,Math.round(Math.min(t,e)*devicePixelRatio/i.lines))),this.drawn=this.dynamic,this.scale=Math.min(a,o/t,o/e,Math.sqrt(rb/(t*e))),this.renderer.setPixelRatio(this.scale),this.renderer.setSize(t,e,!1);for(let l of[this.post.composer.renderTarget1,this.post.composer.renderTarget2])l.samples!==r&&(l.samples=r,l.dispose());this.post.composer.setPixelRatio(this.scale),this.post.composer.setSize(t,e),this.post.uniforms.uAspect.value=t/e,this.water.setSize(this.renderer,t*this.scale,e*this.scale),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}#i(){let t=this.settings.graphics;if(this.look!==t.look){this.look=t.look;let i=Zm(t.look);this.sky.applyLook(i),this.post.applyLook(i),this.water.uniforms.uFog.value=i.fog,document.body.classList.toggle("retro",!!i.uRetro)}this.water.setQuality(t.reflections,t.water,!!t.lines),this.sky.setShadows(t.shadows,this.renderer.capabilities.maxTextureSize),this.#t(),this.spray.setAmount(t.spray),this.touch.sync(),this.sky.setStill(t.scenery==="lowest"||t.scenery==="low"),this.wait=sd(t.limit),this.budget=Math.max(Pm(t.limit,this.refresh),ct(this.refresh,1e3/60,1e3/48))*1.06,this.detailRange=Math.max(K0[t.shadows],K0[t.reflections]),this.post.composer.passes[1].enabled=t.bloom,this.sound.setLevels(t.volume/100,t.music/100),t.language!==this.language&&(this.language=t.language,ed(t.language),this.hud.refresh()),document.body.classList.toggle("show-fps",t.fps),this.settings.remeasure&&(this.settings.remeasure=!1,this.fits={},this.sizeKey=null);let e=[t.preset==="auto",t.look,t.bloom,t.steady,t.limit,...Object.keys(ua).map(i=>t[i])].join();e!==this.sizeKey&&(this.sizeKey=e,this.dynamic=this.fits[e]??1,this.resize(),this.fitting=e in this.fits?null:{time:0,frames:[],tries:0,stalls:0}),this.settle=this.slowWindows=0,this.samples=[],this.trim=null,this.rest=0,this.patience=6}openSettings(t){t&&(this.settingsFrom=document.body.dataset.screen),this.inSettings=t,this.hud.screen(t?"settings":this.settingsFrom)}#o(t){let e=this.fitting,i=this.settings.graphics,n=i.preset==="auto",{budget:r}=this;if(!e)return!1;if(document.hidden||t<=0||t>250&&++e.stalls<6||(e.time+=t,e.time<200)||(e.frames.push(t),e.time<550||e.frames.length<8))return!0;let o=e.frames.sort((a,l)=>a-l)[e.frames.length>>1];if(e.first??=o,o>r&&e.tries<4&&this.dynamic>.5&&(i.steady||n)&&!i.lines){let a=Math.max(this.dynamic*ct(Math.sqrt(r*.9/o),.8,.95),.5);if(n&&(a<.8||!i.steady)&&this.settings.stepDown())return!0;if(i.steady)return this.dynamic=a,e.tries++,e.time=0,e.frames=[],this.resize(),!0}return e.tries&&o>e.first*.95&&(this.dynamic=1,this.resize()),this.fits[this.sizeKey]=this.dynamic,this.fitting=null,this.settle=0,this.samples.length=0,!1}#a(t){let e=this.settings.graphics,i=e.preset==="auto";if(this.#o(t)||document.hidden||this.paused||t<=0||t>250||!e.steady&&!i||e.lines||(this.settle+=t,this.settle<600)||(this.samples.push(t),this.settle<1600))return;let n=this.samples.reduce((f,p)=>f+p,0)/this.samples.length,{budget:r,trim:o}=this,a=this.samples.length,l=this.samples.filter(f=>f>r*1.3).length/a;this.settle=600,this.samples.length=0,this.rest>0&&this.rest--;let c=n>r*1.3,h=e.steady&&n<=r&&l>.05&&this.evened<2;if(this.slowWindows=n>r||h?this.slowWindows+1:0,this.slowWindows<(c?1:2))return;if(this.slowWindows=this.settle=0,h){this.evened++,this.trim=null,this.dynamic=this.fits[this.sizeKey]=Math.max(this.dynamic*.85,.5),this.resize();return}let u=o&&n>o.average*.95;if(u&&!o.again){o.again=!0;return}let d=u;d&&(this.dynamic=o.from,this.rest=this.patience,this.patience=Math.min(this.patience*2,60)),this.trim=null,!(i&&(c||d||!e.steady||this.dynamic<.8)&&this.settings.stepDown())&&(e.steady&&!d&&!this.rest&&this.dynamic>.5&&(this.trim={average:n,from:this.dynamic},this.dynamic=Math.max(this.dynamic*ct(Math.sqrt(r*.9/n),.75,.92),.5)),this.fits[this.sizeKey]=this.dynamic,this.dynamic!==this.drawn&&this.resize())}#s(){let t=[],e=this.settings.graphics;this.scene.traverse(i=>{i.isMesh&&(t.push([i,i.frustumCulled,i.visible]),i.frustumCulled=!1,i.visible=!0)});for(let i of[-1,0,1,2]){for(let n of this.racers)n.setDetail(i===0),n.setLevel(i);this.world.setTreeDetail(i),this.water.setQuality(i?e.reflections:"low",i?e.water:"low",!!e.lines),this.render(1/60)}for(let[i,n,r]of t)i.frustumCulled=n,i.visible=r;for(let i of this.racers)i.level=null}#r(){let t=o=>document.getElementById(o),e=t("bikes");$s.forEach((o,a)=>{let l=document.createElement("button");l.type="button",l.title=o.name,l.ariaLabel=`${o.name} colours`,l.ariaPressed=String(a===0),o.flag?l.className="flag":l.style.background=`linear-gradient(115deg, ${o.a} 0 58%, ${o.b} 58%)`,l.onclick=()=>{this.selected=a,[...e.children].forEach((c,h)=>{c.ariaPressed=String(h===a)}),this.#l()},e.append(l)});let i=[...t("riders").children],n=()=>i.forEach(o=>{o.ariaPressed=String(o.dataset.sex===this.sex)});for(let o of i)o.onclick=()=>{this.sex=o.dataset.sex,rs(Z0,{sex:this.sex}),n(),this.#l()};n();for(let o of t("levels").children)o.onclick=()=>{this.difficulty=$0[o.dataset.level],[...t("levels").children].forEach(a=>{a.ariaPressed=String(a===o)})};t("start").onclick=()=>this.startRace(),t("finaleAgain").onclick=t("again").onclick=()=>{this.net?this.lobby.again():this.startRace()},t("friends").onclick=()=>{this.sound.start(),this.touch.start(),this.lobby.open({bike:this.selected,sex:this.sex})},t("showResults").onclick=()=>this.hud.screen("results"),t("finaleMenu").onclick=t("toMenu").onclick=t("quit").onclick=()=>this.menu(),t("openSettings").onclick=t("pauseSettings").onclick=()=>this.openSettings(!0),t("closeSettings").onclick=()=>this.openSettings(!1),t("resume").onclick=()=>{this.touch.start(),this.pause(!1)},t("touchPause").onclick=()=>this.pause(!0);let r=()=>{this.state==="race"&&!this.paused&&!this.net&&this.pause(!0)};document.addEventListener("visibilitychange",()=>{document.hidden&&r()}),matchMedia("(orientation: portrait)").addEventListener("change",()=>{this.touch.active&&r()}),addEventListener("blur",r)}get net(){return this.lobby?.link||null}#l(){this.everyone.forEach((t,e)=>{let i=$s[(this.selected+e)%$s.length];t.setPreset(e?i:{...i,sex:this.sex},e===0)})}#c(t){this.racers=t;for(let e of this.everyone)e.model.group.visible=e.rider.visible=t.includes(e)}#h(){this.#c(this.everyone),this.hud.setTags([]),this.everyone.forEach(t=>{t.slot=t.index}),this.#l(),this.racers.forEach((t,e)=>{let i=e===0?7:e-1;t.reset(-9-Math.floor(i/2)*7,i%2?4.2:-4.2)}),this.drivers.forEach(t=>{t.lane=t.want=(t.seed-3.5)*2.4}),this.#u()}#u(){this.racing=!1,this.away=!1,this.raceTime=0,this.order=[...this.racers],this.finishers=[],this.wet=0,this.slow=this.slowTo=1,this.camBack=5.4,this.camHigh=2.25,this.camBoost=this.camSide=this.camSpeed=0,this.boosts.reset(),this.cells.reset()}menu(){this.lobby.leave(),this.#h(),this.state="menu",this.paused=!1,this.hud.screen("menu"),this.menuAngle=2.5}async startRace(t=this.recent.length?nd(this.recent):this.track){this.sound.start(),this.touch.start(),this.lobby.leave(),this.recent=[...this.recent,t].slice(-2),this.stages[t]||(document.getElementById("loading").textContent=kt("Next stop: {0}\u2026",kt(Bs[t].name)),this.hud.screen("loading"),await J0(80)),this.#e(t),this.#h(),this.#d()}startOnline(t,e,i){this.#e(Bs[i]?i:0);let{net:n}=this,r=t.find(l=>l.id===e),o=t.filter(l=>l!==r);n.endRace(),n.racing=!0,this.time=this.viewTime=n.worldTime,this.accum=0,this.#c(this.everyone.slice(0,t.length));let a=[];[r,...o].forEach((l,c)=>{let h=this.racers[c],u=l.name||$s[l.bike].name;h.setPreset({...$s[l.bike],sex:l.sex,name:u},c===0),a.push({racer:h,name:u}),h.slot=3+l.slot,h.puppet=null,h.reset(-9,((t.length-1)/2-l.slot)*5.2),c&&n.addPuppet(h,l.id)}),this.hud.setTags(a),this.#u(),this.#d()}#d(){this.state="countdown",this.timer=4.2,this.count=4,this.paused=!1,this.sound.songs.newRace(),this.hud.screen("race"),this.hud.count(""),this.hud.say(kt(Bs[this.track].name),"info"),this.camYaw=Math.atan2(this.player.Z.x,this.player.Z.z),document.activeElement?.blur()}pause(t){this.state!=="race"&&this.state!=="countdown"||(this.away=t,this.paused=t&&!this.net,this.touch.release(),this.hud.screen(t?"pause":"race"),this.sound.ctx&&!this.net&&(t?this.sound.ctx.suspend():this.sound.ctx.resume()))}frame(t){this.inSettings?this.controls.hit("Escape")&&this.openSettings(!1):this.controls.hit("Escape","KeyP")&&this.pause(!this.away),this.controls.hit("KeyF")&&this.settings.set("fps",!this.settings.values.fps),this.controls.hit("KeyM")&&this.sound.setMuted(!this.sound.muted),this.controls.hit("KeyN")&&(this.sound.musicOn=!this.sound.musicOn),this.controls.hit("KeyV")&&this.hud.say(kt(this.settings.nextLook()),"info"),this.controls.hit("KeyC")&&(this.camMode=(this.camMode+1)%3),this.state==="menu"&&document.body.dataset.screen==="menu"&&this.controls.hit("Enter")&&this.startRace(),this.paused?this.controls.pressed.clear():this.simulate(t),this.sound.songs.play(this.state!=="menu"&&!this.paused&&this.sound.musicOn),this.render(this.paused?0:t*this.slow)}simulate(t){this.state==="finished"&&this.#x(t),this.slowTo=Math.min(this.slowTo+t*(this.state==="finished"?.3:.9),1),this.slow=Re(this.slow,this.slowTo,14,t);let{net:e}=this,i=t*this.slow;if(e?.racing){this.slow=1;let a=e.worldTime-this.time-this.accum-t;Math.abs(a)>.3&&(this.time+=a),i=Math.max(t+(Math.abs(a)>.3?0:ct(a*.1,-.003,.003)),0),this.state==="countdown"?this.timer=-e.raceClock:this.raceTime=e.raceClock-i}this.#p(i);let n=this.player,r=this.controls.read(t);if(this.state==="race"){if(Object.assign(n.input,this.away?{throttle:0,brake:0,steer:0,boost:!1}:r),this.controls.hit("KeyQ","KeyJ")&&this.#f(1),this.controls.hit("KeyE","KeyL")&&this.#f(-1),this.controls.hit("Space","KeyK")){let a=n.attacker()||n.findTarget(this.racers,0,3.6);this.#f(a?n.sideOf(a):1)}this.controls.hit("KeyR")&&n.riding&&n.recover()}for(this.controls.pressed.clear(),this.racing&&this.drivers.forEach(a=>{!this.racers.includes(a.racer)||a.racer.puppet||(a.racer!==n||this.state==="finished")&&a.update(i,this.racers,n,this)}),this.accum+=i;this.accum>=Yr;){this.accum-=Yr,this.time+=Yr;for(let a of this.racers)a.step(Yr);if(A0(this.racers,this),e)for(let a of e.puppets.values())a.afterCollisions()}this.viewTime=this.time-Yr+this.accum,hs.uTime.value=this.viewTime,this.world.update(this.viewTime,i,this.focus),n.boost<=0&&this.touch.boostEmpty(),this.cells.update(this.viewTime,i,n,a=>{this.state==="race"&&(this.boosts.earn(a.lift?"skyCell":"cell"),this.sound.pickup())}),this.boosts.update(i);for(let a of this.racers)a.update(i,this.accum/Yr,this.racers);this.#m(),e?.update(t),this.#v(i),this.hud.update(this);let o=n.attacker();o&&o!==this.threat&&this.sound.warn(),this.threat=o,this.sound.ctx&&(this.sound.engine(n.speed*(this.state==="finished"?this.slow:1),n.riding?this.state==="countdown"?r.throttle*.7:n.input.throttle:0,n.wet,n.boosting),this.sound.music(this.state!=="menu")),this.#y(t,i),this.hud.follow(this)}#f(t){this.player.tryKick(t)&&this.sound.whoosh()}#p(t){if(this.state==="countdown"){this.timer-=t;let e=Math.ceil(this.timer);e<this.count&&(this.count=e,e>0?(this.hud.count(String(e)),this.sound.beep(!1)):(this.hud.count(kt("GO!")),this.sound.beep(!0),this.state="race",this.racing=!0));for(let i of this.racers)i.vel.x*=.9,i.vel.z*=.9}else if(this.state==="race")this.raceTime+=t;else if(this.state==="finished")this.raceTime+=t;else for(let e of this.racers)e.vel.x*=.92,e.vel.z*=.92}#m(){if(!this.racing){this.order=[...this.racers].sort((i,n)=>n.dist-i.dist);return}for(let i of this.racers){let n=Math.max(Math.floor(i.dist/this.course.length)+1,1);n>i.lap&&(i.lap=n,n>this.laps&&!i.finished&&!i.puppet?(i.finished=this.raceTime,this.addFinisher(i),i.isPlayer&&(this.net?.finished(i.finished),this.#g())):i.isPlayer&&n<=this.laps&&this.hud.say(n===this.laps?kt("Final lap"):kt("Lap {0}",n),"info"))}let t=this.racers.filter(i=>!i.finished).sort((i,n)=>n.dist-i.dist),e=this.order.indexOf(this.player);this.order=[...this.finishers,...t],this.state==="race"&&this.raceTime>6&&e>0&&this.order[0]===this.player&&this.hud.say(kt("You take the lead"),"info"),this.state==="finished"&&(this.resultClock=(this.resultClock||0)+1,this.resultClock%30===0&&this.hud.results(this))}addFinisher(t){this.finishers.push(t),this.finishers.sort((e,i)=>e.finished-i.finished)}#g(){this.order=[...this.finishers,...this.racers.filter(t=>!t.finished).sort((t,e)=>e.dist-t.dist)],this.state="finished",this.menuAngle=.55,this.sound.finish(),this.finale={clock:0,step:0,slam:this.sound.songs.finish()},this.camera.fov=48,this.slow=.4,navigator.vibrate?.(60),this.hud.results(this),this.hud.finale(0),this.hud.screen("finished")}#x(t){let e=this.finale;e.clock+=t,e.clock<e.slam+zd.release&&(this.slowTo=zd.slow),e.step===0&&e.clock>=e.slam&&(e.step=1,this.hud.finale(1),this.sound.slam(),this.shake=.7,navigator.vibrate?.(120)),e.step===1&&e.clock>=e.slam+zd.buttons&&(e.step=2,this.hud.finale(2))}#v(t){let e=this.player,i=this.camera.position;for(let o of this.events){this.boosts.onEvent(o);let a=o.at?ct(1-o.at.distanceTo(i)/60,0,1):1;if(o.type==="hit"||o.type==="touch"){if(o.seen)continue;this.spray.burst(o.at,.2+o.force*.3,o.target.vel),a>0&&this.sound.hit(a),o.racer===e&&(this.shake=Math.max(this.shake,.2+o.force*.3),navigator.vibrate?.(35),o.grade==="perfect"&&this.hud.say(kt("Perfect"),"hit")),o.target===e&&(this.shake=Math.max(this.shake,.6),this.flash=.22,navigator.vibrate?.(90))}else o.type==="ko"?o.racer===e?(this.slowTo=.4,this.hud.say(kt("{0} is in the water",o.target.name),"ko"),this.sound.ko()):o.target===e&&(this.slowTo=.45,this.hud.say(o.racer?kt("{0} got you. Get even for extra boost",o.racer.name):kt("Wipeout"),"bad")):o.type==="counter"?(a>0&&this.sound.hit(a),o.racer===e&&(this.slowTo=.55,this.shake=Math.max(this.shake,.3),this.hud.say(kt("Countered!"),"ko"),navigator.vibrate?.(35)),o.target===e&&(this.shake=Math.max(this.shake,.5),this.hud.say(kt("{0} countered you",o.racer.name),"bad"),navigator.vibrate?.(90))):o.type==="dodged"?this.hud.say(kt("{0} dodged. Kick when level",o.racer.name),"bad"):o.type==="drift"?this.sound.release(o.full):o.type==="putBack"?(o.shortcut&&this.hud.say(kt("Shortcut. Back to where you left"),"info"),this.flash=.5,this.camYaw=Math.atan2(e.Z.x,e.Z.z),navigator.vibrate?.(60)):o.type==="spill"?this.hud.say(kt("Held too long"),"bad"):o.type==="bodySplash"?(this.spray.burst(o.at,o.power,o.racer.vel),this.water.sim.splash(o.at.x,o.at.z,1,.5),a>0&&this.sound.splash(o.power*a)):o.type==="thud"?(a>0&&this.sound.hit(a*ct(o.power/12,.25,1)),o.racer===e&&(this.shake=Math.max(this.shake,ct(o.power/20,.15,.6)),navigator.vibrate?.(50))):(o.type==="bump"||o.type==="buoy")&&(this.spray.burst(o.at,.2,o.racer.vel),a>0&&this.sound.bump(ct(o.power/9,.2,1)*a),(o.racer===e||o.target===e)&&(this.shake=Math.max(this.shake,ct(o.power/22,0,.5))))}this.events.length=0;let n=this.settings.graphics.riders,r=n==="lowest"||n==="low";this.view.setFromProjectionMatrix(this.viewMatrix.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));for(let o of this.racers){let a=o.view.distanceTo(i);this.around.center.copy(o.view),o.setShown(o===e||this.view.intersectsSphere(this.around));let l=o===e?r&&this.state!=="menu"&&this.state!=="finished"?1:2:a>sb[n]+(o.level===-1?-1.5:0)?-1:0;if(nb[n].forEach((c,h)=>{c&&a<c+(o.level>h?1.5:0)&&(l=Math.max(l,h+1))}),o.setLevel(l),o.setDetail(a<this.detailRange+(o.near?3:-3)),o.slam>0&&(a<160&&(this.spray.burst(o.pos,o.slam,o.vel),this.water.sim.splash(o.pos.x,o.pos.z,1.9,o.slam*.8)),o===e&&(this.sound.splash(ct(o.slam,.2,1.2)),this.shake=Math.max(this.shake,o.slam*.3),this.wet=Math.min(this.wet+o.slam*.5,1),o.landedAir>.9&&this.state==="race"&&this.boosts.earn("air",Math.round(o.landedAir*13))),o.slam=0),a<190&&this.spray.trail(o,t,o===e?1:a<45?.75:.35),o!==e&&o.speed>12){let c=o.pos.clone().sub(e.pos),h=c.dot(e.Z);h>2&&h<11&&Math.abs(c.dot(e.X))<2&&(this.wet=Math.min(this.wet+t*1.6,1))}}this.wet=Math.max(this.wet-t*.42,0),this.flash=Math.max(this.flash-t*1.4,0),this.shake=Re(this.shake,0,5,t),this.spray.update(t)}#y(t,e){let i=this.player,n=i.model.group.position,r=this.camera,o=new ds,a=new ds,l=wm(r.aspect),c=66;if(this.state==="menu"||this.state==="finished"){this.menuAngle+=t*.14;let f=this.state==="finished"?1-Math.exp(-this.finale.clock*.35):0,p=this.menuAngle+Math.atan2(i.Z.x,i.Z.z),v=(this.state==="menu"?4.3:3.7+f*2)*(1+.45*l);if(a.set(n.x+Math.sin(p)*v,n.y+(this.state==="menu"?1.5:.75+f*.75),n.z+Math.cos(p)*v),o.set(n.x,n.y+.75,n.z),this.state==="menu"?innerWidth>900:r.aspect>1.2){let m=new ds().subVectors(o,a).setY(0).normalize();o.x+=m.z*1.15,o.z-=m.x*1.15}this.state==="menu"&&(o.y-=.7*l),c=48,this.camPos.copy(a),this.camLook.copy(o)}else{let f=i.state==="fallen",p=f?i.rider.center:n,v=new ds().setFromMatrixColumn(i.model.group.matrixWorld,2),m=(S,T,E)=>(this[S]=Re(this[S]||0,T,E,e),this[S]),x=m("camSpeed",ct(i.speed/30,0,1.4),6),y=Math.atan2(en(v.x,i.vel.x/30,.25*x),en(v.z,i.vel.z/30,.25*x));f||(this.camYaw+=Math.atan2(Math.sin(y-this.camYaw),Math.cos(y-this.camYaw))*(1-Math.exp(-5.2*e)));let w=Math.sin(this.camYaw),M=Math.cos(this.camYaw),R=[[5.4,2.25,1.15],[3.3,1.75,1.2],[8.5,3.6,1]][this.camMode],_=m("camBack",R[0]*(1+.18*l),7)+x*.7+m("camBoost",i.boosting?.7:0,3.5),g=m("camSide",i.kick?-i.kick.side*.4:0,5);a.set(p.x-w*_+M*g,p.y+m("camHigh",R[1]*(1+.25*l),7),p.z-M*_-w*g),o.set(p.x+w*5,p.y+R[2]-.25-.3*l,p.z+M*5),f&&o.set(p.x,p.y+.4,p.z),this.camPos.x=a.x,this.camPos.z=a.z,this.camPos.y=Re(this.camPos.y,a.y,6,e),this.camLook.x=f?Re(this.camLook.x,o.x,8,e):o.x,this.camLook.z=f?Re(this.camLook.z,o.z,8,e):o.z,this.camLook.y=Re(this.camLook.y,o.y,7,e),c=this.settings.values.fov+x*9+(i.boosting?10:0)}let h=Math.max(this.ocean.height(this.camPos.x,this.camPos.z,this.viewTime)+.6,this.terrain.heightAt(this.camPos.x,this.camPos.z)+.8);r.position.copy(this.camPos),r.position.y=Math.max(r.position.y,h);let u=this.settings.values.shake?this.shake*.22:0,d=this.viewTime*38;r.position.x+=Math.sin(d)*u,r.position.y+=Math.sin(d*1.3+1)*u,r.position.z+=Math.sin(d*.9+2)*u,r.up.set(0,1,0),r.lookAt(this.camLook),this.state==="race"&&r.rotateZ(i.input.steer*.045*ct(i.speed/20,0,1)),r.fov=Re(r.fov,Tm(c,l),this.state==="menu"?50:4,t),r.updateProjectionMatrix(),r.updateMatrixWorld(),this.focus.copy(i.state==="fallen"?i.rider.center:n)}render(t){this.lobby?.placeVoices(t),kr.value=this.viewTime%1e3,this.sky.update(this.viewTime,this.focus,this.camera),this.renderer.shadowMap.needsUpdate=this.settings.graphics.shadows!=="off"||!this.sky.sun.shadow.map,this.water.update(this.renderer,this.camera,this.focus,this.racers,t);let e=this.post.uniforms,i=this.player;e.uWet.value=this.state==="race"&&this.settings.graphics.droplets?this.wet:0,e.uRush.value=this.state==="race"&&this.settings.graphics.rush?Re(e.uRush.value,i.boosting?1:ct((i.speed-24)/40,0,.3),5,t):0,e.uFlash.value=this.flash,e.uTime.value=this.viewTime,this.post.composer.render(t)}};ed(ss("surf-rage-settings").language||"en");Cm().then(s=>{try{window.game=new Hd(s)}catch(t){console.error(t),document.body.dataset.screen="error"}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
