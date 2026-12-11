(()=>{var dp=Object.defineProperty;var up=(i,t,e)=>t in i?dp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var le=(i,t,e)=>up(i,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qd=0,Kc=1,Yd=2;var Ji=1,Zd=2,Ur=3,Ms=0,Cn=1,Pi=2,Ii=0,Fr=1,Jc=2,jc=3,Qc=4,$d=5;var Ys=100,Kd=101,Jd=102,jd=103,Qd=104,tu=200,eu=201,nu=202,iu=203,th=204,eh=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,du=213,uu=214,Eo=0,wo=1,To=2,Er=3,Ao=4,Ro=5,Co=6,Po=7,nh=0,fu=1,pu=2,fi=0,ih=1,sh=2,rh=3,Zs=4,ah=5,oh=6,lh=7;var ch=300,Ss=301,$s=302,tl=303,el=304,Pa=306,Ti=1e3,wi=1001,Io=1002,cn=1003,mu=1004;var Ia=1005;var yn=1006,nl=1007;var Es=1008;var On=1009,hh=1010,dh=1011,Or=1012,il=1013,pi=1014,Jn=1015,mi=1016,sl=1017,rl=1018,Br=1020,uh=35902,fh=35899,ph=1021,mh=1022,jn=1023,Ai=1026,ws=1027,al=1028,ol=1029,Ts=1030,ll=1031;var cl=1033,La=33776,za=33777,Da=33778,Na=33779,hl=35840,dl=35841,ul=35842,fl=35843,pl=36196,ml=37492,gl=37496,xl=37488,_l=37489,Ua=37490,yl=37491,vl=37808,bl=37809,Ml=37810,Sl=37811,El=37812,wl=37813,Tl=37814,Al=37815,Rl=37816,Cl=37817,Pl=37818,Il=37819,Ll=37820,zl=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,Fa=36285,Bl=36286;var ua=2300,Lo=2301,Mo=2302,Hc=2303,Vc=2400,Gc=2401,Wc=2402;var gu=3200;var kl=0,xu=1,ji="",Ye="srgb",fa="srgb-linear",pa="linear",Ce="srgb";var So=7680;var _u=519,yu=512,vu=513,bu=514,Hl=515,Mu=516,Su=517,Vl=518,Eu=519,wu=35044;var gh="300 es",hi=2e3,wr=2001;function fp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){let i=ma("canvas");return i.style.display="block",i}var vd={},Tr=null;function xh(...i){let t="THREE."+i.shift();Tr?Tr("log",t,...i):console.log(t,...i)}function Au(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Au(i);let t="THREE."+i.shift();if(Tr)Tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Au(i);let t="THREE."+i.shift();if(Tr)Tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ks(...i){let t=i.join(" ");t in vd||(vd[t]=!0,Kt(...i))}function Ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cu={[Eo]:wo,[To]:Co,[Ao]:Po,[Er]:Ro,[wo]:Eo,[Co]:To,[Po]:Ao,[Ro]:Er},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,ha=Math.PI/180,Ar=180/Math.PI;function kr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function _h(i,t){return(i%t+t)%t}function mp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gp(i,t,e){return i!==t?(e-i)/(t-i):0}function da(i,t,e){return(1-e)*i+e*t}function xp(i,t,e,n){return da(i,t,1-Math.exp(-e*n))}function _p(i,t=1){return t-Math.abs(_h(i,t*2)-t)}function yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mp(i,t){return i+Math.random()*(t-i)}function Sp(i){return i*(.5-Math.random())}function Ep(i){i!==void 0&&(bd=i);let t=bd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wp(i){return i*ha}function Tp(i){return i*Ar}function Ap(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pp(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(l*h,o*u,o*d,l*c);break;case"YZY":i.set(o*d,l*h,o*u,l*c);break;case"ZXZ":i.set(o*u,o*d,l*h,l*c);break;case"XZX":i.set(l*h,o*g,o*p,l*c);break;case"YXY":i.set(o*p,l*h,o*g,l*c);break;case"ZYZ":i.set(o*g,o*p,l*h,l*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var dn={DEG2RAD:ha,RAD2DEG:Ar,generateUUID:kr,clamp:me,euclideanModulo:_h,mapLinear:mp,inverseLerp:gp,lerp:da,damp:xp,pingpong:_p,smoothstep:yp,smootherstep:vp,randInt:bp,randFloat:Mp,randFloatSpread:Sp,seededRandom:Ep,degToRad:wp,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Rp,floorPowerOfTwo:Cp,setQuaternionFromProperEuler:Pp,normalize:An,denormalize:Mr},Sh=class Sh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sh.prototype.isVector2=!0;var qt=Sh,Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||o!==d||c!==p||h!==g){let m=o*d+c*p+h*g+u*M;m<0&&(d=-d,p=-p,g=-g,M=-M,m=-m);let f=1-l;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);f=Math.sin(f*v)/A,l=Math.sin(l*v)/A,o=o*f+d*l,c=c*f+p*l,h=h*f+g*l,u=u*f+M*l}else{o=o*f+d*l,c=c*f+p*l,h=h*f+g*l,u=u*f+M*l;let v=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=v,c*=v,h*=v,u*=v}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=l*g+h*u+o*p-c*d,t[e+1]=o*g+h*d+c*u-l*p,t[e+2]=c*g+h*p+l*d-o*u,t[e+3]=h*g-l*u-o*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),d=o(n/2),p=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],u=e[10],d=n+l+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Eh=class Eh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eh.prototype.isVector3=!0;var F=Eh,vc=new F,Md=new Je,wh=class wh{constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],M=s[0],m=s[3],f=s[6],v=s[1],A=s[4],b=s[7],S=s[2],E=s[5],R=s[8];return r[0]=a*M+l*v+o*S,r[3]=a*m+l*A+o*E,r[6]=a*f+l*b+o*R,r[1]=c*M+h*v+u*S,r[4]=c*m+h*A+u*E,r[7]=c*f+h*b+u*R,r[2]=d*M+p*v+g*S,r[5]=d*m+p*A+g*E,r[8]=d*f+p*b+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=h*a-l*c,d=l*o-h*r,p=c*r-a*o,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(l*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*o)*M,t[5]=(s*r-l*e)*M,t[6]=p*M,t[7]=(n*o-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(t,e)),this}rotate(t){return ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wh.prototype.isMatrix3=!0;var ee=wh,bc=new ee,Sd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let i={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ks("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ks("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fa]:{primaries:t,whitePoint:n,transfer:pa,toXYZ:Sd,fromXYZ:Ed,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Sd,fromXYZ:Ed,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var _e=Ip();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=ma("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var zp=0,Sc=new F,Rn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=yn,a=Es,l=jn,o=On,c=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=kr(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=ch;Rn.DEFAULT_ANISOTROPY=1;var Th=class Th{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],u=o[8],d=o[1],p=o[5],g=o[9],M=o[2],m=o[6],f=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(p+1)/2,S=(f+1)/2,E=(h+d)/4,R=(u+M)/4,x=(g+m)/4;return A>b&&A>S?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=R/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=x/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=x/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Th.prototype.isVector4=!0;var Ve=Th,Do=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Rn(s),a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Do{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qo=class Qo{constructor(t,e,n,s,r,a,l,o,c,h,u,d,p,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,u,d,p,g,M,m)}set(t,e,n,s,r,a,l,o,c,h,u,d,p,g,M,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=o,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=M,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=l*h,M=l*u;e[0]=o*h,e[4]=-o*u,e[8]=c,e[1]=p+g*c,e[5]=d-M*c,e[9]=-l*o,e[2]=M-d*c,e[6]=g+p*c,e[10]=a*o}else if(t.order==="YXZ"){let d=o*h,p=o*u,g=c*h,M=c*u;e[0]=d+M*l,e[4]=g*l-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=p*l-g,e[6]=M+d*l,e[10]=a*o}else if(t.order==="ZXY"){let d=o*h,p=o*u,g=c*h,M=c*u;e[0]=d-M*l,e[4]=-a*u,e[8]=g+p*l,e[1]=p+g*l,e[5]=a*h,e[9]=M-d*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=l*h,M=l*u;e[0]=o*h,e[4]=g*c-p,e[8]=d*c+M,e[1]=o*u,e[5]=M*c+d,e[9]=p*c-g,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,p=a*c,g=l*o,M=l*c;e[0]=o*h,e[4]=M-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-M*u}else if(t.order==="XZY"){let d=a*o,p=a*c,g=l*o,M=l*c;e[0]=o*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=l*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dp,t,Np)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ls.crossVectors(n,Vn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ls.crossVectors(n,Vn)),ls.normalize(),eo.crossVectors(Vn,ls),s[0]=ls.x,s[4]=eo.x,s[8]=Vn.x,s[1]=ls.y,s[5]=eo.y,s[9]=Vn.y,s[2]=ls.z,s[6]=eo.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],M=n[6],m=n[10],f=n[14],v=n[3],A=n[7],b=n[11],S=n[15],E=s[0],R=s[4],x=s[8],w=s[12],T=s[1],P=s[5],D=s[9],G=s[13],U=s[2],z=s[6],X=s[10],$=s[14],nt=s[3],N=s[7],B=s[11],J=s[15];return r[0]=a*E+l*T+o*U+c*nt,r[4]=a*R+l*P+o*z+c*N,r[8]=a*x+l*D+o*X+c*B,r[12]=a*w+l*G+o*$+c*J,r[1]=h*E+u*T+d*U+p*nt,r[5]=h*R+u*P+d*z+p*N,r[9]=h*x+u*D+d*X+p*B,r[13]=h*w+u*G+d*$+p*J,r[2]=g*E+M*T+m*U+f*nt,r[6]=g*R+M*P+m*z+f*N,r[10]=g*x+M*D+m*X+f*B,r[14]=g*w+M*G+m*$+f*J,r[3]=v*E+A*T+b*U+S*nt,r[7]=v*R+A*P+b*z+S*N,r[11]=v*x+A*D+b*X+S*B,r[15]=v*w+A*G+b*$+S*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],M=t[7],m=t[11],f=t[15],v=o*p-c*d,A=l*p-c*u,b=l*d-o*u,S=a*p-c*h,E=a*d-o*h,R=a*u-l*h;return e*(M*v-m*A+f*b)-n*(g*v-m*S+f*E)+s*(g*A-M*S+f*R)-r*(g*b-M*E+m*R)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],M=t[13],m=t[14],f=t[15],v=e*l-n*a,A=e*o-s*a,b=e*c-r*a,S=n*o-s*l,E=n*c-r*l,R=s*c-r*o,x=h*M-u*g,w=h*m-d*g,T=h*f-p*g,P=u*m-d*M,D=u*f-p*M,G=d*f-p*m,U=v*G-A*D+b*P+S*T-E*w+R*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(l*G-o*D+c*P)*z,t[1]=(s*D-n*G-r*P)*z,t[2]=(M*R-m*E+f*S)*z,t[3]=(d*E-u*R-p*S)*z,t[4]=(o*T-a*G-c*w)*z,t[5]=(e*G-s*T+r*w)*z,t[6]=(m*b-g*R-f*A)*z,t[7]=(h*R-d*b+p*A)*z,t[8]=(a*D-l*T+c*x)*z,t[9]=(n*T-e*D-r*x)*z,t[10]=(g*E-M*b+f*v)*z,t[11]=(u*b-h*E-p*v)*z,t[12]=(l*w-a*P-o*x)*z,t[13]=(e*P-n*w+s*x)*z,t[14]=(M*A-g*S-m*v)*z,t[15]=(h*S-u*A+d*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,u=l+l,d=r*c,p=r*h,g=r*u,M=a*h,m=a*u,f=l*u,v=o*c,A=o*h,b=o*u,S=n.x,E=n.y,R=n.z;return s[0]=(1-(M+f))*S,s[1]=(p+b)*S,s[2]=(g-A)*S,s[3]=0,s[4]=(p-b)*E,s[5]=(1-(d+f))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+A)*R,s[9]=(m-v)*R,s[10]=(1-(d+M))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),l=cr.set(s[4],s[5],s[6]).length(),o=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let c=1/a,h=1/l,u=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=hi,o=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,M;if(o)g=r/(a-r),M=a*r/(a-r);else if(l===hi)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===wr)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=hi,o=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,M;if(o)g=1/(a-r),M=a/(a-r);else if(l===hi)g=-2/(a-r),M=-(a+r)/(a-r);else if(l===wr)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qo.prototype.isMatrix4=!0;var ye=Qo,cr=new F,oi=new ye,Dp=new F(0,0,0),Np=new F(1,1,1),ls=new F,eo=new F,Vn=new F,wd=new ye,Td=new Je,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Td.setFromEuler(this),this.setFromQuaternion(Td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,Ad=new F,hr=new Je,Gi=new ye,no=new F,sa=new F,Fp=new F,Op=new Je,Rd=new F(1,0,0),Cd=new F(0,1,0),Pd=new F(0,0,1),Id={type:"added"},Bp={type:"removed"},dr={type:"childadded",child:null},Ec={type:"childremoved",child:null},hn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Un,n=new Je,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ee}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Rd,t)}rotateY(t){return this.rotateOnAxis(Cd,t)}rotateZ(t){return this.rotateOnAxis(Pd,t)}translateOnAxis(t,e){return Ad.copy(t).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rd,t)}translateY(t){return this.translateOnAxis(Cd,t)}translateZ(t){return this.translateOnAxis(Pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(sa,no,this.up):Gi.lookAt(no,sa,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Gi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Id),dr.child=t,this.dispatchEvent(dr),dr.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Id),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new F(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ae=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),f=this._getHandJoint(c,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},io={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=_h(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return _e.workingToColorSpace(bn.copy(this),t),Math.round(me(bn.r*255,0,255))*65536+Math.round(me(bn.g*255,0,255))*256+Math.round(me(bn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Ye){_e.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(io);let n=da(cs.h,io.h,e),s=da(cs.s,io.s,e),r=da(cs.l,io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Jt;Jt.NAMES=Pu;var Hs=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new F,Wi=new F,Tc=new F,Xi=new F,ur=new F,fr=new F,Ld=new F,Ac=new F,Rc=new F,Cc=new F,Pc=new Ve,Ic=new Ve,Lc=new Ve,fs=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Wi.subVectors(n,e),Tc.subVectors(t,e);let a=li.dot(li),l=li.dot(Wi),o=li.dot(Tc),c=Wi.dot(Wi),h=Wi.dot(Tc),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*o-l*h)*d,g=(a*h-l*o)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Xi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Xi.x),o.addScaledVector(a,Xi.y),o.addScaledVector(l,Xi.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Pc.setScalar(0),Ic.setScalar(0),Lc.setScalar(0),Pc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,n),Lc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Pc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Wi.subVectors(t,e),li.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),li.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;ur.subVectors(s,n),fr.subVectors(r,n),Ac.subVectors(t,n);let o=ur.dot(Ac),c=fr.dot(Ac);if(o<=0&&c<=0)return e.copy(n);Rc.subVectors(t,s);let h=ur.dot(Rc),u=fr.dot(Rc);if(h>=0&&u<=h)return e.copy(s);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0)return a=o/(o-h),e.copy(n).addScaledVector(ur,a);Cc.subVectors(t,r);let p=ur.dot(Cc),g=fr.dot(Cc);if(g>=0&&p<=g)return e.copy(r);let M=p*c-o*g;if(M<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(fr,l);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ld.subVectors(r,s),l=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Ld,l);let f=1/(m+M+d);return a=M*f,l=d*f,e.copy(n).addScaledVector(ur,a).addScaledVector(fr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),ro.subVectors(this.max,ra),pr.subVectors(t.a,ra),mr.subVectors(t.b,ra),gr.subVectors(t.c,ra),hs.subVectors(mr,pr),ds.subVectors(gr,mr),Us.subVectors(pr,gr);let e=[0,-hs.z,hs.y,0,-ds.z,ds.y,0,-Us.z,Us.y,hs.z,0,-hs.x,ds.z,0,-ds.x,Us.z,0,-Us.x,-hs.y,hs.x,0,-ds.y,ds.x,0,-Us.y,Us.x,0];return!zc(e,pr,mr,gr,ro)||(e=[1,0,0,0,1,0,0,0,1],!zc(e,pr,mr,gr,ro))?!1:(ao.crossVectors(hs,ds),e=[ao.x,ao.y,ao.z],zc(e,pr,mr,gr,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new F,new F,new F,new F,new F,new F,new F,new F],ci=new F,so=new Ri,pr=new F,mr=new F,gr=new F,hs=new F,ds=new F,Us=new F,ra=new F,ro=new F,ao=new F,Fs=new F;function zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fs.fromArray(i,r);let l=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),o=t.dot(Fs),c=e.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var je=new F,oo=new qt,Hp=0,_n=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=An(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),s=An(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),s=An(s,this.array),r=An(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var xa=class extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _a=class extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vp=new Ri,aa=new F,Dc=new F,ps=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Dc)),this.expandByPoint(aa.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gp=0,Kn=new ye,Nc=new hn,xr=new F,Gn=new Ri,oa=new Ri,ln=new F,en=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fp(t)?_a:xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];oa.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(Gn.min,oa.min),Gn.expandByPoint(ln),ln.addVectors(Gn.max,oa.max),Gn.expandByPoint(ln)):(Gn.expandByPoint(oa.min),Gn.expandByPoint(oa.max))}Gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ln.fromBufferAttribute(l,c),o&&(xr.fromBufferAttribute(t,c),ln.add(xr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[];for(let x=0;x<n.count;x++)l[x]=new F,o[x]=new F;let c=new F,h=new F,u=new F,d=new qt,p=new qt,g=new qt,M=new F,m=new F;function f(x,w,T){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),d.fromBufferAttribute(r,x),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,T),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),l[x].add(M),l[w].add(M),l[T].add(M),o[x].add(m),o[w].add(m),o[T].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let x=0,w=v.length;x<w;++x){let T=v[x],P=T.start,D=T.count;for(let G=P,U=P+D;G<U;G+=3)f(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let A=new F,b=new F,S=new F,E=new F;function R(x){S.fromBufferAttribute(s,x),E.copy(S);let w=l[x];A.copy(w),A.sub(S.multiplyScalar(S.dot(w))).normalize(),b.crossVectors(E,w);let P=b.dot(o[x])<0?-1:1;a.setXYZW(x,A.x,A.y,A.z,P)}for(let x=0,w=v.length;x<w;++x){let T=v[x],P=T.start,D=T.count;for(let G=P,U=P+D;G<U;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,l=new F,o=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),p=0,g=0;for(let M=0,m=o.length;M<m;M++){l.isInterleavedBufferAttribute?p=o[M]*l.data.stride+l.offset:p=o[M]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new _n(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);o.push(p)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new F,Wp=new F,Xp=new ee,Wn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross(Wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xp.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,ms=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Fr,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yi=new F,Fc=new F,lo=new F,co=new F,Vs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),l=co.dot(this.direction),o=-co.dot(lo),c=co.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*o-l,d=a*l-o,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,p=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=r,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*o)+c;else d=-r,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*o)+c;else d<=-g?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),p=-u*u+d*(d+2*o)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-o),r),p=d*(d+2*o)+c):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),p=-u*u+d*(d+2*o)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fc).addScaledVector(lo,d),p}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-d.z)*u,o=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,o=(t.min.z-d.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,g=e.x-a.x,M=e.y-a.y,m=e.z-a.z,f=n.x-a.x,v=n.y-a.y,A=n.z-a.z,b=Math.abs(o),S=Math.abs(c),E=Math.abs(h),R,x,w,T,P,D,G,U,z,X,$,nt;if(b>=S&&b>=E?(w=o,D=u,z=g,nt=f,o>=0?(R=c,x=h,T=d,P=p,G=M,U=m,X=v,$=A):(R=h,x=c,T=p,P=d,G=m,U=M,X=A,$=v)):S>=E?(w=c,D=d,z=M,nt=v,c>=0?(R=h,x=o,T=p,P=u,G=m,U=g,X=A,$=f):(R=o,x=h,T=u,P=p,G=g,U=m,X=f,$=A)):(w=h,D=p,z=m,nt=A,h>=0?(R=o,x=c,T=u,P=d,G=g,U=M,X=f,$=v):(R=c,x=o,T=d,P=u,G=M,U=g,X=v,$=f)),w===0)return null;let N=R/w,B=x/w,J=1/w,tt=T-N*D,lt=P-B*D,St=G-N*z,wt=U-B*z,xt=X-N*nt,K=$-B*nt,et=xt*wt-K*St,mt=tt*K-lt*xt,It=St*lt-wt*tt;if(s){if(et<0||mt<0||It<0)return null}else if((et<0||mt<0||It<0)&&(et>0||mt>0||It>0))return null;let Tt=et+mt+It;if(Tt===0)return null;let Yt=J*(et*D+mt*z+It*nt);return(Tt>0?Yt<0:Yt>0)?null:this.at(Yt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zd=new ye,Os=new Vs,ho=new ps,Dd=new F,uo=new F,fo=new F,po=new F,Oc=new F,mo=new F,Nd=new F,go=new F,kt=class extends hn{constructor(t=new en,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){mo.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],u=r[o];h!==0&&(Oc.fromBufferAttribute(u,t),a?mo.addScaledVector(Oc,h):mo.addScaledVector(Oc.sub(e),h))}e.add(mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(ho.containsPoint(Os.origin)===!1&&(Os.intersectSphere(ho,Dd)===null||Os.origin.distanceToSquared(Dd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),Os.copy(t.ray).applyMatrix4(zd),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,S=A;b<S;b+=3){let E=l.getX(b),R=l.getX(b+1),x=l.getX(b+2);s=xo(this,f,t,n,c,h,u,E,R,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){let v=l.getX(m),A=l.getX(m+1),b=l.getX(m+2);s=xo(this,a,t,n,c,h,u,v,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,S=A;b<S;b+=3){let E=b,R=b+1,x=b+2;s=xo(this,f,t,n,c,h,u,E,R,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){let v=m,A=m+1,b=m+2;s=xo(this,a,t,n,c,h,u,v,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Yp(i,t,e,n,s,r,a,l){let o;if(t.side===Cn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Ms,l),o===null)return null;go.copy(l),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,a,l,o,c){i.getVertexPosition(l,uo),i.getVertexPosition(o,fo),i.getVertexPosition(c,po);let h=Yp(i,t,e,n,uo,fo,po,Nd);if(h){let u=new F;fs.getBarycoord(Nd,uo,fo,po,u),s&&(h.uv=fs.getInterpolatedAttribute(s,l,o,c,u,new qt)),r&&(h.uv1=fs.getInterpolatedAttribute(r,l,o,c,u,new qt)),a&&(h.normal=fs.getInterpolatedAttribute(a,l,o,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new F,materialIndex:0};fs.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}var ya=class extends Rn{constructor(t=null,e=1,n=1,s,r,a,l,o,c=cn,h=cn,u,d){super(null,a,l,o,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends _n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new ye,Ud=new ye,_o=[],Fd=new Ri,Zp=new ye,la=new kt,ca=new ps,ui=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),Fd.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),ca.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Ud.multiplyMatrices(n,_r),la.matrixWorld=Ud,la.raycast(t,_o);for(let a=0,l=_o.length;a<l;a++){let o=_o[a];o.instanceId=r,o.object=this,e.push(o)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,al,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new ps,$p=new qt(.5,.5),yo=new F,Lr=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],M=r[9],m=r[10],f=r[11],v=r[12],A=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,f-g,S-v).normalize(),s[1].setComponents(c+a,p+h,f+g,S+v).normalize(),s[2].setComponents(c+l,p+u,f+M,S+A).normalize(),s[3].setComponents(c-l,p-u,f-M,S-A).normalize(),n)s[4].setComponents(o,d,m,b).normalize(),s[5].setComponents(c-o,p-d,f-m,S-b).normalize();else if(s[4].setComponents(c-o,p-d,f-m,S-b).normalize(),e===hi)s[5].setComponents(c+o,p+d,f+m,S+b).normalize();else if(e===wr)s[5].setComponents(o,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=$p.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var va=class extends Rn{constructor(t=[],e=Ss,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$i=class extends Rn{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Rn{constructor(t,e,n=pi,s,r,a,l=cn,o=cn,c,h=Ai,u=1){if(h!==Ai&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Uo=class extends gs{constructor(t,e=pi,n=Ss,s,r,a=cn,l=cn,o,c=Ai){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ba=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ue=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2));function g(M,m,f,v,A,b,S,E,R,x,w){let T=b/R,P=S/x,D=b/2,G=S/2,U=E/2,z=R+1,X=x+1,$=0,nt=0,N=new F;for(let B=0;B<X;B++){let J=B*P-G;for(let tt=0;tt<z;tt++){let lt=tt*T-D;N[M]=lt*v,N[m]=J*A,N[f]=U,c.push(N.x,N.y,N.z),N[M]=0,N[m]=0,N[f]=E>0?1:-1,h.push(N.x,N.y,N.z),u.push(tt/R),u.push(1-B/x),$+=1}}for(let B=0;B<x;B++)for(let J=0;J<R;J++){let tt=d+J+z*B,lt=d+J+z*(B+1),St=d+(J+1)+z*(B+1),wt=d+(J+1)+z*B;o.push(tt,lt,wt),o.push(lt,St,wt),nt+=6}l.addGroup(p,nt,w),p+=nt,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ma=class i extends en{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],o=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=n*2+r,M=s+1,m=new F,f=new F;for(let v=0;v<=g;v++){let A=0,b=0,S=0,E=0;if(v<=n){let w=v/n,T=w*Math.PI/2;b=-h-t*Math.cos(T),S=t*Math.sin(T),E=-t*Math.cos(T),A=w*u}else if(v<=n+r){let w=(v-n)/r;b=-h+w*e,S=t,E=0,A=u+w*d}else{let w=(v-n-r)/n,T=w*Math.PI/2;b=h+t*Math.sin(T),S=t*Math.cos(T),E=t*Math.sin(T),A=u+d+w*u}let R=Math.max(0,Math.min(1,A/p)),x=0;v===0?x=.5/s:v===g&&(x=-.5/s);for(let w=0;w<=s;w++){let T=w/s,P=T*Math.PI*2,D=Math.sin(P),G=Math.cos(P);f.x=-S*G,f.y=b,f.z=S*D,l.push(f.x,f.y,f.z),m.set(-S*G,E,S*D),m.normalize(),o.push(m.x,m.y,m.z),c.push(T+x,R)}if(v>0){let w=(v-1)*M;for(let T=0;T<s;T++){let P=w+T,D=w+T+1,G=v*M+T,U=v*M+T+1;a.push(P,D,G),a.push(D,U,G)}}}this.setIndex(a),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var zr=class i extends en{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,M=[],m=n/2,f=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2));function v(){let b=new F,S=new F,E=0,R=(e-t)/n;for(let x=0;x<=r;x++){let w=[],T=x/r,P=T*(e-t)+t;for(let D=0;D<=s;D++){let G=D/s,U=G*o+l,z=Math.sin(U),X=Math.cos(U);S.x=P*z,S.y=-T*n+m,S.z=P*X,u.push(S.x,S.y,S.z),b.set(z,R,X).normalize(),d.push(b.x,b.y,b.z),p.push(G,1-T),w.push(g++)}M.push(w)}for(let x=0;x<s;x++)for(let w=0;w<r;w++){let T=M[w][x],P=M[w+1][x],D=M[w+1][x+1],G=M[w][x+1];(t>0||w!==0)&&(h.push(T,P,G),E+=3),(e>0||w!==r-1)&&(h.push(P,D,G),E+=3)}c.addGroup(f,E,0),f+=E}function A(b){let S=g,E=new qt,R=new F,x=0,w=b===!0?t:e,T=b===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*T,0),d.push(0,T,0),p.push(.5,.5),g++;let P=g;for(let D=0;D<=s;D++){let U=D/s*o+l,z=Math.cos(U),X=Math.sin(U);R.x=w*X,R.y=m*T,R.z=w*z,u.push(R.x,R.y,R.z),d.push(0,T,0),E.x=z*.5+.5,E.y=X*.5*T+.5,p.push(E.x,E.y),g++}for(let D=0;D<s;D++){let G=S+D,U=P+D;b===!0?h.push(U,U+1,G):h.push(U+1,U,G),x+=3}c.addGroup(f,x,b===!0?1:2),f+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sa=class i extends zr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fo=class i extends en{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let A=new F,b=new F,S=new F;for(let E=0;E<e.length;E+=3)p(e[E+0],A),p(e[E+1],b),p(e[E+2],S),o(A,b,S,v)}function o(v,A,b,S){let E=S+1,R=[];for(let x=0;x<=E;x++){R[x]=[];let w=v.clone().lerp(b,x/E),T=A.clone().lerp(b,x/E),P=E-x;for(let D=0;D<=P;D++)D===0&&x===E?R[x][D]=w:R[x][D]=w.clone().lerp(T,D/P)}for(let x=0;x<E;x++)for(let w=0;w<2*(E-x)-1;w++){let T=Math.floor(w/2);w%2===0?(d(R[x][T+1]),d(R[x+1][T]),d(R[x][T])):(d(R[x][T+1]),d(R[x+1][T+1]),d(R[x+1][T]))}}function c(v){let A=new F;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(v),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function h(){let v=new F;for(let A=0;A<r.length;A+=3){v.x=r[A+0],v.y=r[A+1],v.z=r[A+2];let b=m(v)/2/Math.PI+.5,S=f(v)/Math.PI+.5;a.push(b,1-S)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let A=a[v+0],b=a[v+2],S=a[v+4],E=Math.max(A,b,S),R=Math.min(A,b,S);E>.9&&R<.1&&(A<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,A){let b=v*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function g(){let v=new F,A=new F,b=new F,S=new F,E=new qt,R=new qt,x=new qt;for(let w=0,T=0;w<r.length;w+=9,T+=6){v.set(r[w+0],r[w+1],r[w+2]),A.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),E.set(a[T+0],a[T+1]),R.set(a[T+2],a[T+3]),x.set(a[T+4],a[T+5]),S.copy(v).add(A).add(b).divideScalar(3);let P=m(S);M(E,T+0,v,P),M(R,T+2,A,P),M(x,T+4,b,P)}}function M(v,A,b,S){S<0&&v.x===1&&(a[A]=v.x-1),b.x===0&&b.z===0&&(a[A]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Ea=class i extends Fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gs=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,u=t/l,d=e/o,p=[],g=[],M=[],m=[];for(let f=0;f<h;f++){let v=f*d-a;for(let A=0;A<c;A++){let b=A*u-r;g.push(b,-v,0),M.push(0,0,1),m.push(A/l),m.push(1-f/o)}}for(let f=0;f<o;f++)for(let v=0;v<l;v++){let A=v+c*f,b=v+c*(f+1),S=v+1+c*(f+1),E=v+1+c*f;p.push(A,b,E),p.push(b,S,E)}this.setIndex(p),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(M,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ws=class i extends en{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new F,d=new F,p=[],g=[],M=[],m=[];for(let f=0;f<=n;f++){let v=[],A=f/n,b=a+A*l,S=t*Math.cos(b),E=Math.sqrt(t*t-S*S),R=0;f===0&&a===0?R=.5/e:f===n&&o===Math.PI&&(R=-.5/e);for(let x=0;x<=e;x++){let w=x/e,T=s+w*r;u.x=-E*Math.cos(T),u.y=S,u.z=E*Math.sin(T),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),m.push(w+R,1-A),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let A=h[f][v+1],b=h[f][v],S=h[f+1][v],E=h[f+1][v+1];(f!==0||a>0)&&p.push(A,b,E),(f!==n-1||o<Math.PI)&&p.push(b,S,E)}this.setIndex(p),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(M,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wa=class i extends en{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],u=[],d=new F,p=new F,g=new F;for(let M=0;M<=n;M++){let m=a+M/n*l;for(let f=0;f<=s;f++){let v=f/s*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(p,d).normalize(),h.push(g.x,g.y,g.z),u.push(f/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let f=(s+1)*M+m-1,v=(s+1)*(M-1)+m-1,A=(s+1)*(M-1)+m,b=(s+1)*M+m;o.push(f,v,b),o.push(v,A,b)}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Od(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Od(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Iu={clone:Ks,merge:Mn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},we=class extends ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bo=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ko=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,l=2*e-n;break;case Wc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Gc:a=t,o=2*n-e;break;case Wc:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),M=g*g,m=M*g,f=-d*m+2*d*M-d*g,v=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*g+1,A=(-1-p)*m+(1.5+p)*M+.5*g,b=p*m-p*M;for(let S=0;S!==l;++S)r[S]=f*a[h+S]+v*a[c+S]+A*a[o+S]+b*a[u+S];return r}},Vo=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*u+a[o+d]*h;return r}},Go=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wo=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),M=1-g;for(let m=0;m!==l;++m)r[m]=a[c+m]*M+a[o+m]*g;return r}let d=l*2,p=t-1;for(let g=0;g!==l;++g){let M=a[c+g],m=a[o+g],f=p*d+g*2,v=u[f],A=u[f+1],b=t*d+g*2,S=h[b],E=h[b+1],R=t0(n,e,v,S,s);r[g]=Lu(R,M,A,E,m)}return r}};function Lu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function t0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Lu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Qp(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bc(t.settings)&&(n.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case Mo:e=this.InterpolantFactoryMethodSmooth;break;case Hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bc(this.settings)&&(Bd(this.settings.inTangents,t),Bd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){jt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){jt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&pp(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mo,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let u=l*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let M=e[u+g];if(M!==e[d+g]||M!==e[p+g]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let u=l*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Lo;var _s=class extends qn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ua;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="color";var qo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="number";var Yo=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Je.slerpFlat(r,0,a,c-l,a,c,o);return r}},Ta=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends qn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ua;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="vector";var $o=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new $o,Ko=class{constructor(t){this.manager=t!==void 0?t:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xs=class extends Dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kc=new ye,kd=new F,Hd=new F,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(kd),Hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(kc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vo=new F,bo=new Je,Ei=new F,Ra=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,bo,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(vo,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,bo,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new F,Vd=new qt,Gd=new qt,tn=class extends Ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Gd),e.subVectors(Gd,Vd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xc=class extends Aa{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},Ci=class extends Dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Nr=class extends Ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qc=class extends Aa{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends Dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vr=-90,br=1,Jo=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(vr,br,t,e);s.layers=this.layers,this.add(s);let r=new tn(vr,br,t,e);r.layers=this.layers,this.add(r);let a=new tn(vr,br,t,e);a.layers=this.layers,this.add(a);let l=new tn(vr,br,t,e);l.layers=this.layers,this.add(l);let o=new tn(vr,br,t,e);o.layers=this.layers,this.add(o);let c=new tn(vr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jo=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var vh="\\[\\]\\.:\\/",e0=new RegExp("["+vh+"]","g"),bh="[^"+vh+"]",n0="[^"+vh.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",bh),s0=/(WCOD+)?/.source.replace("WCOD",n0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),o0=new RegExp("^"+i0+s0+r0+a0+"$"),l0=["material","materials","bones","map"],Yc=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(t){let e=o0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Yc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Wd=new ye,qs=class{constructor(t,e,n=0,s=1/0){this.ray=new Vs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wd),this}intersectObject(t,e=!0,n=[]){return Zc(t,this,n,e),n.sort(Xd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zc(t[s],this,n,e);return n.sort(Xd),n}};function Xd(i,t){return i.distance-t.distance}function Zc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Zc(r[a],t,e,!0)}}var Fn=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ah=class Ah{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ah.prototype.isMatrix2=!0;var $c=Ah;var Ca=class extends di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Mh(i,t,e,n){let s=c0(n);switch(e){case ph:return i*t;case al:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case Ts:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case mh:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case La:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case fl:return Math.max(i,16)*Math.max(t,8)/4;case hl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case pl:case ml:case xl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case Ua:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fa:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c0(i){switch(i){case On:case hh:return{byteLength:1,components:1};case Or:case dh:case mi:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case pi:case il:case Jn:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ef(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function g0(i){let t=new WeakMap;function e(l,o){let c=l.array,h=l.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,o,c){let h=o.array,u=o.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],M=u[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let M=u[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=t.get(l);o&&(i.deleteBuffer(o.buffer),t.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,kg=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,Gg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:x0,alphahash_pars_fragment:_0,alphamap_fragment:y0,alphamap_pars_fragment:v0,alphatest_fragment:b0,alphatest_pars_fragment:M0,aomap_fragment:S0,aomap_pars_fragment:E0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:N0,color_fragment:U0,color_pars_fragment:F0,color_pars_vertex:O0,color_vertex:B0,common:k0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:V0,displacementmap_pars_vertex:G0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:$0,envmap_common_pars_fragment:K0,envmap_pars_fragment:J0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:cm,envmap_vertex:Q0,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:dm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:_m,lightprobes_pars_fragment:ym,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:Sm,map_fragment:Em,map_pars_fragment:wm,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:zm,morphtarget_vertex:Dm,normal_fragment_begin:Nm,normal_fragment_maps:Um,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:$m,dithering_pars_fragment:Km,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:ag,specularmap_fragment:og,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:dg,transmission_pars_fragment:ug,uv_pars_fragment:fg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:_g,backgroundCube_vert:yg,backgroundCube_frag:vg,cube_vert:bg,cube_frag:Mg,depth_vert:Sg,depth_frag:Eg,distance_vert:wg,distance_frag:Tg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Pg,meshbasic_vert:Ig,meshbasic_frag:Lg,meshlambert_vert:zg,meshlambert_frag:Dg,meshmatcap_vert:Ng,meshmatcap_frag:Ug,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:kg,meshphysical_vert:Hg,meshphysical_frag:Vg,meshtoon_vert:Gg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Zg,sprite_vert:$g,sprite_frag:Kg},Nt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},zi={basic:{uniforms:Mn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Mn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Mn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Mn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Mn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Mn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Mn([Nt.points,Nt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Mn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Mn([Nt.common,Nt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Mn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Mn([Nt.sprite,Nt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Mn([Nt.common,Nt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Mn([Nt.lights,Nt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};zi.physical={uniforms:Mn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Gl={r:0,b:0,g:0},Jg=new ye,nf=new ee;nf.set(-1,0,0,0,1,0,0,0,1);function jg(i,t,e,n,s,r){let a=new Jt(0),l=s===!0?0:1,o,c,h=null,u=0,d=null;function p(v){let A=v.isScene===!0?v.background:null;if(A&&A.isTexture){let b=v.backgroundBlurriness>0;A=t.get(A,b)}return A}function g(v){let A=!1,b=p(v);b===null?m(a,l):b&&b.isColor&&(m(b,1),A=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(v,A){let b=p(A);b&&(b.isCubeTexture||b.mapping===Pa)?(c===void 0&&(c=new kt(new ue(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Ks(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nf),c.material.toneMapped=_e.getTransfer(b.colorSpace)!==Ce,(h!==b||u!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(o===void 0&&(o=new kt(new Gs(2,2),new Xn({name:"BackgroundMaterial",uniforms:Ks(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=b,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.toneMapped=_e.getTransfer(b.colorSpace)!==Ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),o.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))}function m(v,A){v.getRGB(Gl,yh(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,A,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,A=1){a.set(v),l=A,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:g,addToRenderList:M,dispose:f}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(P,D,G,U,z){let X=!1,$=u(P,U,G,D);r!==$&&(r=$,c(r.object)),X=p(P,U,G,z),X&&g(P,U,G,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(P,D,G,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,D,G,U){let z=U.wireframe===!0,X=n[D.id];X===void 0&&(X={},n[D.id]=X);let $=P.isInstancedMesh===!0?P.id:0,nt=X[$];nt===void 0&&(nt={},X[$]=nt);let N=nt[G.id];N===void 0&&(N={},nt[G.id]=N);let B=N[z];return B===void 0&&(B=d(o()),N[z]=B),B}function d(P){let D=[],G=[],U=[];for(let z=0;z<e;z++)D[z]=0,G[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:U,object:P,attributes:{},index:null}}function p(P,D,G,U){let z=r.attributes,X=D.attributes,$=0,nt=G.getAttributes();for(let N in nt)if(nt[N].location>=0){let J=z[N],tt=X[N];if(tt===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),J===void 0||J.attribute!==tt||tt&&J.data!==tt.data)return!0;$++}return r.attributesNum!==$||r.index!==U}function g(P,D,G,U){let z={},X=D.attributes,$=0,nt=G.getAttributes();for(let N in nt)if(nt[N].location>=0){let J=X[N];J===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let tt={};tt.attribute=J,J&&J.data&&(tt.data=J.data),z[N]=tt,$++}r.attributes=z,r.attributesNum=$,r.index=U}function M(){let P=r.newAttributes;for(let D=0,G=P.length;D<G;D++)P[D]=0}function m(P){f(P,0)}function f(P,D){let G=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;G[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),z[P]!==D&&(i.vertexAttribDivisor(P,D),z[P]=D)}function v(){let P=r.newAttributes,D=r.enabledAttributes;for(let G=0,U=D.length;G<U;G++)D[G]!==P[G]&&(i.disableVertexAttribArray(G),D[G]=0)}function A(P,D,G,U,z,X,$){$===!0?i.vertexAttribIPointer(P,D,G,z,X):i.vertexAttribPointer(P,D,G,U,z,X)}function b(P,D,G,U){M();let z=U.attributes,X=G.getAttributes(),$=D.defaultAttributeValues;for(let nt in X){let N=X[nt];if(N.location>=0){let B=z[nt];if(B===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&(B=P.instanceColor)),B!==void 0){let J=B.normalized,tt=B.itemSize,lt=t.get(B);if(lt===void 0)continue;let St=lt.buffer,wt=lt.type,xt=lt.bytesPerElement,K=wt===i.INT||wt===i.UNSIGNED_INT||B.gpuType===il;if(B.isInterleavedBufferAttribute){let et=B.data,mt=et.stride,It=B.offset;if(et.isInstancedInterleavedBuffer){for(let Tt=0;Tt<N.locationSize;Tt++)f(N.location+Tt,et.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Tt=0;Tt<N.locationSize;Tt++)m(N.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let Tt=0;Tt<N.locationSize;Tt++)A(N.location+Tt,tt/N.locationSize,wt,J,mt*xt,(It+tt/N.locationSize*Tt)*xt,K)}else{if(B.isInstancedBufferAttribute){for(let et=0;et<N.locationSize;et++)f(N.location+et,B.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let et=0;et<N.locationSize;et++)m(N.location+et);i.bindBuffer(i.ARRAY_BUFFER,St);for(let et=0;et<N.locationSize;et++)A(N.location+et,tt/N.locationSize,wt,J,tt*xt,tt/N.locationSize*et*xt,K)}}else if($!==void 0){let J=$[nt];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(N.location,J);break;case 3:i.vertexAttrib3fv(N.location,J);break;case 4:i.vertexAttrib4fv(N.location,J);break;default:i.vertexAttrib1fv(N.location,J)}}}}v()}function S(){w();for(let P in n){let D=n[P];for(let G in D){let U=D[G];for(let z in U){let X=U[z];for(let $ in X)h(X[$].object),delete X[$];delete U[z]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let G in D){let U=D[G];for(let z in U){let X=U[z];for(let $ in X)h(X[$].object),delete X[$];delete U[z]}}delete n[P.id]}function R(P){for(let D in n){let G=n[D];for(let U in G){let z=G[U];if(z[P.id]===void 0)continue;let X=z[P.id];for(let $ in X)h(X[$].object),delete X[$];delete z[P.id]}}}function x(P){for(let D in n){let G=n[D],U=P.isInstancedMesh===!0?P.id:0,z=G[U];if(z!==void 0){for(let X in z){let $=z[X];for(let nt in $)h($[nt].object),delete $[nt];delete z[X]}delete G[U],Object.keys(G).length===0&&delete n[D]}}}function w(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:m,disableUnusedAttributes:v}}function tx(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ex(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){let x=R===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==On&&R!==Jn&&!x&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:b,maxSamples:S,samples:E}}function nx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,l=new ee,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,A=v*4,b=f.clippingState||null;o.value=b,b=h(g,d,A,p);for(let S=0;S!==A;++S)b[S]=e[S];f.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=o.value,g!==!0||m===null){let f=p+M*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,b=p;A!==M;++A,b+=4)a.copy(u[A]).applyMatrix4(v,l),a.normal.toArray(m,b),m[b+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Vr=4,ix=6,sx=20,rx=256,Oa=new Nr,Du=new Jt,Rh=null,Ch=0,Ph=0,Ih=!1,ax=new F,Js=new F,Xl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=ax}=r;Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o,l),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Rh,Ch,Ph),this._renderer.xr.enabled=Ih,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:mi,format:jn,colorSpace:fa,depthBuffer:!1},s=Nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ox(r)),this._blurMaterial=cx(r,t,e),this._ggxMaterial=lx(r,t,e)}return s}_compileMaterial(t){let e=new kt(new en,t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,s,r){let o=new tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Du),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new kt(new ue,new Ee({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,m=M.material,f=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,f=!0):(m.color.copy(Du),f=!0);for(let A=0;A<6;A++){let b=A%3;b===0?(o.up.set(0,c[A],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x+h[A],r.y,r.z)):b===1?(o.up.set(0,0,c[A]),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y+h[A],r.z)):(o.up.set(0,c[A],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y,r.z+h[A]));let S=this._cubeSize;Hr(s,b*S,A>2?S:0,S,S),u.setRenderTarget(s),f&&u.render(M,o),u.render(t,o)}u.toneMapping=p,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let l=r.uniforms;l.envMap.value=t;let o=this._cubeSize;Hr(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,Oa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[n];l.material=a;let o=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,p=u*d,{_lodMax:g}=this,M=this._sizeLods[n],m=3*M*(n>g-Vr?n-g+Vr:0),f=4*(this._cubeSize-M);o.envMap.value=t.texture,o.roughness.value=p,o.mipInt.value=g-e,Hr(r,m,f,3*M,2*M),s.setRenderTarget(r),s.render(l,Oa),o.envMap.value=r.texture,o.roughness.value=0,o.mipInt.value=g-n,Hr(t,m,f,3*M,2*M),s.setRenderTarget(t),s.render(l,Oa)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,l=this._blurMaterial,o=this._lodMeshes[s];o.material=l;let c=l.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-Vr?s-this._lodMax+Vr:0),d=4*(this._cubeSize-h);Hr(e,u,d,3*h,2*h),a.setRenderTarget(e),a.render(o,Oa)}};function ox(i){let t=[],e=[],n=i,s=i-Vr+1+ix;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let l=1/(a-2),o=-l,c=1+l,h=[o,o,c,o,c,c,o,o,c,c,o,c],u=6,d=6,p=3,g=new Float32Array(p*d*u),M=new Float32Array(p*d*u);for(let f=0;f<u;f++){let v=f%3*2/3-1,A=f>2?0:-1,b=[v,A,0,v+2/3,A,0,v+2/3,A+1,0,v,A,0,v+2/3,A+1,0,v,A+1,0];g.set(b,p*d*f);for(let S=0;S<d;S++){let E=h[S*2]*2-1,R=h[S*2+1]*2-1;f===0?Js.set(1,R,E):f===1?Js.set(-E,1,-R):f===2?Js.set(-E,R,1):f===3?Js.set(-1,R,-E):f===4?Js.set(-E,-1,R):Js.set(E,R,-1),Js.toArray(M,(f*d+S)*p)}}let m=new en;m.setAttribute("position",new _n(g,p)),m.setAttribute("outputDirection",new _n(M,p)),e.push(new kt(m,null)),n>Vr&&n--}return{lodMeshes:e,sizeLods:t}}function Nu(i,t,e){let n=new Nn(i,t,e);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lx(i,t,e){return new Xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function cx(i,t,e){return new Xn({name:"SphericalGaussianBlur",defines:{SAMPLES:sx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Yl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Uu(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Fu(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Yl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ql=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ue(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Ii});r.uniforms.tEquirect.value=e;let a=new kt(s,r),l=e.minFilter;return e.minFilter===Es&&(e.minFilter=yn),new Jo(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function hx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===tl||p===el)if(t.has(d)){let g=t.get(d).texture;return l(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let M=new ql(g.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),l(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let p=d.mapping,g=p===tl||p===el,M=p===Ss||p===$s;if(g||M){let m=e.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new Xl(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||M&&v&&o(v)?(n===null&&(n=new Xl(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function l(d,p){return p===tl?d.mapping=Ss:p===el&&(d.mapping=$s),d}function o(d){let p=0,g=6;for(let M=0;M<g;M++)d[M]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function dx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ks("WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function o(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,M=0;if(g===void 0)return;if(p!==null){let v=p.array;M=p.version;for(let A=0,b=v.length;A<b;A+=3){let S=v[A+0],E=v[A+1],R=v[A+2];d.push(S,E,E,R,R,S)}}else{let v=g.array;M=g.version;for(let A=0,b=v.length/3-1;A<b;A+=3){let S=A+0,E=A+1,R=A+2;d.push(S,E,E,R,R,S)}}let m=new(g.count>=65535?_a:xa)(d,1);m.version=M;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:o,getWireframeAttribute:h}}function fx(i,t,e){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let M=0;for(let m=0;m<p;m++)M+=d[m];e.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function px(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mx(i,t,e){let n=new WeakMap,s=new Ve;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let w=function(){R.dispose(),n.delete(l),l.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],A=0;p===!0&&(A=1),g===!0&&(A=2),M===!0&&(A=3);let b=l.attributes.position.count*A,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*S*4*u),R=new ga(E,b,S,u);R.type=Jn,R.needsUpdate=!0;let x=A*4;for(let T=0;T<u;T++){let P=m[T],D=f[T],G=v[T],U=b*S*4*T;for(let z=0;z<P.count;z++){let X=z*x;p===!0&&(s.fromBufferAttribute(P,z),E[U+X+0]=s.x,E[U+X+1]=s.y,E[U+X+2]=s.z,E[U+X+3]=0),g===!0&&(s.fromBufferAttribute(D,z),E[U+X+4]=s.x,E[U+X+5]=s.y,E[U+X+6]=s.z,E[U+X+7]=0),M===!0&&(s.fromBufferAttribute(G,z),E[U+X+8]=s.x,E[U+X+9]=s.y,E[U+X+10]=s.z,E[U+X+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new qt(b,S)},n.set(l,d),l.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let g=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var xx={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[Zs]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function _x(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=new en;c.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let h=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new kt(c,h),d=new Nr(-1,1,1,-1,0,1),p=null,g=null,M=!1,m,f=null,v=[],A=!1;this.setSize=function(b,S){a.setSize(b,S),l!==null&&l.setSize(b,S),o!==null&&o.setSize(b,S);for(let E=0;E<v.length;E++){let R=v[E];R.setSize&&R.setSize(b,S)}},this.setEffects=function(b){v=b,A=v.length>0&&v[0].isRenderPass===!0;let S=a.width,E=a.height;v.length>0&&l===null&&(l=new Nn(S,E,{type:mi,depthBuffer:!1,stencilBuffer:!1}),o=new Nn(S,E,{type:mi,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<v.length;R++){let x=v[R];x.setSize&&x.setSize(S,E)}},this.begin=function(b,S){if(M||b.toneMapping===fi&&v.length===0)return!1;if(f=S,S!==null){let E=S.width,R=S.height;(a.width!==E||a.height!==R)&&this.setSize(E,R)}return A===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=fi,!0},this.hasRenderPass=function(){return A},this.end=function(b,S){b.toneMapping=m,M=!0;let E=a,R=l;for(let x=0;x<v.length;x++){let w=v[x];w.enabled!==!1&&(w.render(b,R,E,S),w.needsSwap!==!1&&(E=R,R=R===l?o:l))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,h.defines={},_e.getTransfer(p)===Ce&&(h.defines.SRGB_TRANSFER="");let x=xx[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(f),b.render(u,d),f=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c.dispose(),h.dispose()}}var sf=new Rn,Dh=new gs(1,1),rf=new ga,af=new No,of=new va,Ou=[],Bu=[],ku=new Float32Array(16),Hu=new Float32Array(9),Vu=new Float32Array(4);function Xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ou[s];if(r===void 0&&(r=new Float32Array(s),Ou[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=Bu[t];e===void 0&&(e=new Int32Array(t),Bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),sn(e,n)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),sn(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),sn(e,n)}}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dh.compareFunction=e.isReversedDepthBuffer()?Vl:Hl,r=Dh):r=sf,e.setTexture2D(t||r,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||af,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||of,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rf,s)}function Ox(i){switch(i){case 5126:return yx;case 35664:return vx;case 35665:return bx;case 35666:return Mx;case 35674:return Sx;case 35675:return Ex;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}function Bx(i,t){i.uniform1fv(this.addr,t)}function kx(i,t){let e=Xr(t,this.size,2);i.uniform2fv(this.addr,e)}function Hx(i,t){let e=Xr(t,this.size,3);i.uniform3fv(this.addr,e)}function Vx(i,t){let e=Xr(t,this.size,4);i.uniform4fv(this.addr,e)}function Gx(i,t){let e=Xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wx(i,t){let e=Xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xx(i,t){let e=Xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qx(i,t){i.uniform1iv(this.addr,t)}function Yx(i,t){i.uniform2iv(this.addr,t)}function Zx(i,t){i.uniform3iv(this.addr,t)}function $x(i,t){i.uniform4iv(this.addr,t)}function Kx(i,t){i.uniform1uiv(this.addr,t)}function Jx(i,t){i.uniform2uiv(this.addr,t)}function jx(i,t){i.uniform3uiv(this.addr,t)}function Qx(i,t){i.uniform4uiv(this.addr,t)}function t_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Dh:a=sf;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function e_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||af,r[a])}function n_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||of,r[a])}function i_(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rf,r[a])}function s_(i){switch(i){case 5126:return Bx;case 35664:return kx;case 35665:return Hx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return $x;case 5125:return Kx;case 36294:return Jx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}var Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ox(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s_(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Gu(i,t){i.seq.push(t),i.map[t.id]=t}function r_(i,t,e){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),a=Lh.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Gu(e,c===void 0?new Nh(l,i,t):new Uh(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Fh(l),Gu(e,u)),e=u}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);r_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var a_=37297,o_=0;function l_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Xu=new ee;function c_(i){_e._getMatrix(Xu,_e.workingColorSpace,i);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case pa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+l_(i.getShaderSource(t),l)}else return r}function h_(i,t){let e=c_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var d_={[ih]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[Zs]:"ACESFilmic",[oh]:"AgX",[lh]:"Neutral",[ah]:"Custom"};function u_(i,t){let e=d_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wl=new F;function f_(){_e.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),t=Wl.y.toFixed(4),e=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function m_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function ka(i){return i!==""}function Yu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(x_,y_)}var __=new Map;function y_(i,t){let e=he[t];if(e===void 0){let n=__.get(t);if(n!==void 0)e=he[n],Kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Oh(e)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(v_,b_)}function b_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ku(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var M_={[Ji]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function S_(i){return M_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[Ss]:"ENVMAP_TYPE_CUBE",[$s]:"ENVMAP_TYPE_CUBE",[Pa]:"ENVMAP_TYPE_CUBE_UV"};function w_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":E_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var T_={[$s]:"ENVMAP_MODE_REFRACTION"};function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[nh]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function C_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function P_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function I_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=S_(e),c=w_(e),h=A_(e),u=C_(e),d=P_(e),p=p_(e),g=m_(r),M=s.createProgram(),m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ka).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ka).join(`
`),f.length>0&&(f+=`
`)):(m=[Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),f=[Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?he.tonemapping_pars_fragment:"",e.toneMapping!==fi?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,h_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),a=Oh(a),a=Yu(a,e),a=Zu(a,e),l=Oh(l),l=Yu(l,e),l=Zu(l,e),a=$u(a),l=$u(l),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=v+m+a,b=v+f+l,S=Wu(s,s.VERTEX_SHADER,A),E=Wu(s,s.FRAGMENT_SHADER,b);s.attachShader(M,S),s.attachShader(M,E),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function R(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(M)||"",G=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(E)||"",z=D.trim(),X=G.trim(),$=U.trim(),nt=!0,N=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,S,E);else{let B=qu(s,S,"vertex"),J=qu(s,E,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+B+`
`+J)}else z!==""?Kt("WebGLProgram: Program Info Log:",z):(X===""||$==="")&&(N=!1);N&&(P.diagnostics={runnable:nt,programLog:z,vertexShader:{log:X,prefix:m},fragmentShader:{log:$,prefix:f}})}s.deleteShader(S),s.deleteShader(E),x=new Gr(s,M),w=g_(s,M)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(M,a_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=E,this}var L_=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function z_(i){return i===Ts||i===Ua||i===Fa}function D_(i,t,e,n,s,r){let a=new Cr,l=new Bh,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return o.add(x),x===0?"uv":`uv${x}`}function M(x,w,T,P,D,G){let U=P.fog,z=D.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,nt=t.get(x.envMap||X,$),N=nt&&nt.mapping===Pa?nt.image.height:null,B=p[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,tt=J!==void 0?J.length:0,lt=0;z.morphAttributes.position!==void 0&&(lt=1),z.morphAttributes.normal!==void 0&&(lt=2),z.morphAttributes.color!==void 0&&(lt=3);let St,wt,xt,K;if(B){let gt=zi[B];St=gt.vertexShader,wt=gt.fragmentShader}else{St=x.vertexShader,wt=x.fragmentShader;let gt=l.getVertexShaderStage(x),bt=l.getFragmentShaderStage(x);l.update(x,gt,bt),xt=gt.id,K=bt.id}let et=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,Tt=D.isBatchedMesh===!0,Yt=!!x.map,Se=!!x.matcap,Qt=!!nt,ne=!!x.aoMap,se=!!x.lightMap,te=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Ne=!!x.displacementMap,ze=!!x.emissiveMap,xe=!!x.metalnessMap,be=!!x.roughnessMap,q=x.anisotropy>0,$e=x.clearcoat>0,Me=x.dispersion>0,L=x.retroreflectivity>0,y=x.iridescence>0,Z=x.sheen>0,Q=x.transmission>0,st=q&&!!x.anisotropyMap,_t=$e&&!!x.clearcoatMap,Ct=$e&&!!x.clearcoatNormalMap,at=$e&&!!x.clearcoatRoughnessMap,ct=y&&!!x.iridescenceMap,At=y&&!!x.iridescenceThicknessMap,Bt=Z&&!!x.sheenColorMap,zt=Z&&!!x.sheenRoughnessMap,Rt=!!x.specularMap,Ht=!!x.specularColorMap,Vt=!!x.specularIntensityMap,Xt=Q&&!!x.transmissionMap,W=Q&&!!x.thicknessMap,Lt=!!x.gradientMap,dt=!!x.alphaMap,Pt=x.alphaTest>0,Dt=!!x.alphaHash,k=!!x.extensions,ot=fi;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ot=i.toneMapping);let ut={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:St,fragmentShader:wt,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Yt,matcap:Se,envMap:Qt,envMapMode:Qt&&nt.mapping,envMapCubeUVHeight:N,aoMap:ne,lightMap:se,bumpMap:te,normalMap:ve,displacementMap:Ne,emissiveMap:ze,normalMapObjectSpace:ve&&x.normalMapType===xu,normalMapTangentSpace:ve&&x.normalMapType===kl,packedNormalMap:ve&&x.normalMapType===kl&&z_(x.normalMap.format),metalnessMap:xe,roughnessMap:be,anisotropy:q,anisotropyMap:st,clearcoat:$e,clearcoatMap:_t,clearcoatNormalMap:Ct,clearcoatRoughnessMap:at,dispersion:Me,retroreflection:L,iridescence:y,iridescenceMap:ct,iridescenceThicknessMap:At,sheen:Z,sheenColorMap:Bt,sheenRoughnessMap:zt,specularMap:Rt,specularColorMap:Ht,specularIntensityMap:Vt,transmission:Q,transmissionMap:Xt,thicknessMap:W,gradientMap:Lt,opaque:x.transparent===!1&&x.blending===Fr&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:Pt,alphaHash:Dt,combine:x.combine,mapUv:Yt&&g(x.map.channel),aoMapUv:ne&&g(x.aoMap.channel),lightMapUv:se&&g(x.lightMap.channel),bumpMapUv:te&&g(x.bumpMap.channel),normalMapUv:ve&&g(x.normalMap.channel),displacementMapUv:Ne&&g(x.displacementMap.channel),emissiveMapUv:ze&&g(x.emissiveMap.channel),metalnessMapUv:xe&&g(x.metalnessMap.channel),roughnessMapUv:be&&g(x.roughnessMap.channel),anisotropyMapUv:st&&g(x.anisotropyMap.channel),clearcoatMapUv:_t&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:At&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:zt&&g(x.sheenRoughnessMap.channel),specularMapUv:Rt&&g(x.specularMap.channel),specularColorMapUv:Ht&&g(x.specularColorMap.channel),specularIntensityMapUv:Vt&&g(x.specularIntensityMap.channel),transmissionMapUv:Xt&&g(x.transmissionMap.channel),thicknessMapUv:W&&g(x.thicknessMap.channel),alphaMapUv:dt&&g(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ve||q),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Yt||dt),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:lt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Yt&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pi,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:k&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&x.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ut.vertexUv1s=o.has(1),ut.vertexUv2s=o.has(2),ut.vertexUv3s=o.has(3),o.clear(),ut}function m(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)w.push(T),w.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(f(w,x),v(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function f(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function v(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function A(x){let w=p[x.type],T;if(w){let P=zi[w];T=Iu.clone(P.uniforms)}else T=x.uniforms;return T}function b(x,w){let T=h.get(w);return T!==void 0?++T.usedTimes:(T=new I_(i,w,x,s),c.push(T),h.set(w,T)),T}function S(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){l.remove(x)}function R(){l.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:A,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:R}}function N_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ju(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,g,M,m,f){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:f},i[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=a(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=m,v.group=f),t++,v}function o(d,p,g,M,m,f,v){v.reversedDepth===!0&&(m=-m);let A=l(d,p,g,M,m,f);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(d,p,g,M,m,f){let v=l(d,p,g,M,m,f);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||U_),n.length>1&&n.sort(p||Ju),s.length>1&&s.sort(p||Ju)}function u(){for(let d=t,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function F_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ju,i.set(n,[a])):s>=r.length?(a=new ju,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function O_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Jt};break;case"SpotLight":e={position:new F,direction:new F,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function B_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var k_=0;function H_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function V_(i){let t=new O_,e=B_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new ye,a=new ye;function l(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,M=0,m=0,f=0,v=0,A=0,b=0,S=0,E=0,R=0,x=0,w=0,T=0;c.sort(H_);for(let D=0,G=c.length;D<G;D++){let U=c[D],z=U.color,X=U.intensity,$=U.distance,nt=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ts?nt=U.shadow.map.texture:nt=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*X,u+=z.g*X,d+=z.b*X;else if(U.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(U.sh.coefficients[N],X);T++}else if(U.isSunLight){let N=t.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let B=U.shadow,J=e.get(U);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=nt;let tt=B.getViewportCount();for(let lt=0;lt<tt;lt++)n.sunShadowMatrix[M+lt]=B.getMatrix(lt),n.sunShadowCascade[M+lt]=B._cascadeData[lt];M+=tt,g++}n.sun[p]=N,p++}else if(U.isDirectionalLight){let N=t.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let B=U.shadow,J=e.get(U);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=U.shadow.matrix,S++}n.directional[m]=N,m++}else if(U.isSpotLight){let N=t.get(U);N.position.setFromMatrixPosition(U.matrixWorld),N.color.copy(z).multiplyScalar(X),N.distance=$,N.coneCos=Math.cos(U.angle),N.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),N.decay=U.decay,n.spot[v]=N;let B=U.shadow;if(U.map&&(n.spotLightMap[x]=U.map,x++,B.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[v]=B.matrix,U.castShadow){let J=e.get(U);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=nt,R++}v++}else if(U.isRectAreaLight){let N=t.get(U);N.color.copy(z).multiplyScalar(X),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),n.rectArea[A]=N,A++}else if(U.isPointLight){let N=t.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),N.distance=U.distance,N.decay=U.decay,U.castShadow){let B=U.shadow,J=e.get(U);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,J.shadowCameraNear=B.camera.near,J.shadowCameraFar=B.camera.far,n.pointShadow[f]=J,n.pointShadowMap[f]=nt,n.pointShadowMatrix[f]=U.shadow.matrix,E++}n.point[f]=N,f++}else if(U.isHemisphereLight){let N=t.get(U);N.skyColor.copy(U.color).multiplyScalar(X),N.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[b]=N,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==f||P.spotLength!==v||P.rectAreaLength!==A||P.hemiLength!==b||P.numSunShadows!==g||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==R||P.numSpotMaps!==x||P.numLightProbes!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=f,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+x-w,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,P.sunLength=p,P.directionalLength=m,P.pointLength=f,P.spotLength=v,P.rectAreaLength=A,P.hemiLength=b,P.numSunShadows=g,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=R,P.numSpotMaps=x,P.numLightProbes=T,n.version=k_++)}function o(c,h){let u=0,d=0,p=0,g=0,M=0,m=0,f=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let b=c[v];if(b.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(f),u++}else if(b.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),d++}else if(b.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let S=n.rectArea[M];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(f),m++}}}return{setup:l,setupView:o,state:n}}function Qu(i){let t=new V_(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){e.push(d)}function l(d){n.push(d)}function o(d){s.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l,pushLightProbeGrid:o}}function G_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Qu(i),t.set(s,[l])):r>=a.length?(l=new Qu(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,q_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Y_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],tf=new ye,Ba=new F,zh=new F;function Z_(i,t,e){let n=new Lr,s=new qt,r=new qt,a=new Ve,l=new Bo,o=new ko,c={},h=e.maxTextureSize,u={[Ms]:Cn,[Cn]:Ms,[Pi]:Pi},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new en;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new kt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let f=this.type;this.render=function(E,R,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Zd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ii),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=f!==this.type;G&&R.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=E.length;U<z;U++){let X=E[U],$=X.shadow;if($===void 0){Kt("WebGLShadowMap:",X,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let nt=$.getFrameExtents();s.multiply(nt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,$.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=N,$.map===null||G===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ur){if(X.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Nn(s.x,s.y,{format:Ts,type:mi,minFilter:yn,magFilter:yn,generateMipmaps:!1}),$.map.texture.name=X.name+".shadowMap",$.map.depthTexture=new gs(s.x,s.y,Jn),$.map.depthTexture.name=X.name+".shadowMapDepth",$.map.depthTexture.format=Ai,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=cn,$.map.depthTexture.magFilter=cn}else X.isPointLight?($.map=new ql(s.x),$.map.depthTexture=new Uo(s.x,pi)):($.map=new Nn(s.x,s.y),$.map.depthTexture=new gs(s.x,s.y,pi)),$.map.depthTexture.name=X.name+".shadowMap",$.map.depthTexture.format=Ai,this.type===Ji?($.map.depthTexture.compareFunction=N?Vl:Hl,$.map.depthTexture.minFilter=yn,$.map.depthTexture.magFilter=yn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=cn,$.map.depthTexture.magFilter=cn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let B=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();X.isPointLight!==!0&&$.updateMatrices(X,x);for(let J=0;J<B;J++){let tt=$.getCamera(J);if(X.isPointLight){let lt=$.camera,St=$.matrix,wt=X.distance||lt.far;wt!==lt.far&&(lt.far=wt,lt.updateProjectionMatrix()),Ba.setFromMatrixPosition(X.matrixWorld),lt.position.copy(Ba),zh.copy(lt.position),zh.add(q_[J]),lt.up.copy(Y_[J]),lt.lookAt(zh),lt.updateMatrixWorld(),St.makeTranslation(-Ba.x,-Ba.y,-Ba.z),tf.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(tf,lt.coordinateSystem,lt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,J),i.clear();else{J===0&&(i.setRenderTarget($.map),i.clear());let lt=$.getViewport(J);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),D.viewport(a)}n=$.getFrustum(J),b(R,x,tt,X,this.type)}$.isPointLightShadow!==!0&&this.type===Ur&&v($,x),$.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,P)};function v(E,R){let x=t.update(M);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Nn(s.x,s.y,{format:Ts,type:mi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,x,d,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,x,p,M,null)}function A(E,R,x,w){let T=null,P=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)T=P;else if(T=x.isPointLight===!0?o:l,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=T.uuid,G=R.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let z=U[G];z===void 0&&(z=T.clone(),U[G]=z,R.addEventListener("dispose",S)),T=z}if(T.visible=R.visible,T.wireframe=R.wireframe,w===Ur?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:u[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=x}return T}function b(E,R,x,w,T){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Ur)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let G=t.update(E),U=E.material;if(Array.isArray(U)){let z=G.groups;for(let X=0,$=z.length;X<$;X++){let nt=z[X],N=U[nt.materialIndex];if(N&&N.visible){let B=A(E,N,w,T);E.onBeforeShadow(i,E,R,x,G,B,nt),i.renderBufferDirect(x,null,G,B,E,nt),E.onAfterShadow(i,E,R,x,G,B,nt)}}}else if(U.visible){let z=A(E,U,w,T);E.onBeforeShadow(i,E,R,x,G,z,null),i.renderBufferDirect(x,null,G,z,E,null),E.onAfterShadow(i,E,R,x,G,z,null)}}let D=E.children;for(let G=0,U=D.length;G<U;G++)b(D[G],R,x,w,T)}function S(E){E.target.removeEventListener("dispose",S);for(let x in c){let w=c[x],T=E.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function $_(i,t){function e(){let W=!1,Lt=new Ve,dt=null,Pt=new Ve(0,0,0,0);return{setMask:function(Dt){dt!==Dt&&!W&&(i.colorMask(Dt,Dt,Dt,Dt),dt=Dt)},setLocked:function(Dt){W=Dt},setClear:function(Dt,k,ot,ut,gt){gt===!0&&(Dt*=ut,k*=ut,ot*=ut),Lt.set(Dt,k,ot,ut),Pt.equals(Lt)===!1&&(i.clearColor(Dt,k,ot,ut),Pt.copy(Lt))},reset:function(){W=!1,dt=null,Pt.set(-1,0,0,0)}}}function n(){let W=!1,Lt=!1,dt=null,Pt=null,Dt=null;return{setReversed:function(k){if(Lt!==k){let ot=t.get("EXT_clip_control");k?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),Lt=k;let ut=Dt;Dt=null,this.setClear(ut)}},getReversed:function(){return Lt},setTest:function(k){k?et(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(k){dt!==k&&!W&&(i.depthMask(k),dt=k)},setFunc:function(k){if(Lt&&(k=Cu[k]),Pt!==k){switch(k){case Eo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=k}},setLocked:function(k){W=k},setClear:function(k){Dt!==k&&(Dt=k,Lt&&(k=1-k),i.clearDepth(k))},reset:function(){W=!1,dt=null,Pt=null,Dt=null,Lt=!1}}}function s(){let W=!1,Lt=null,dt=null,Pt=null,Dt=null,k=null,ot=null,ut=null,gt=null;return{setTest:function(bt){W||(bt?et(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(bt){Lt!==bt&&!W&&(i.stencilMask(bt),Lt=bt)},setFunc:function(bt,oe,Ot){(dt!==bt||Pt!==oe||Dt!==Ot)&&(i.stencilFunc(bt,oe,Ot),dt=bt,Pt=oe,Dt=Ot)},setOp:function(bt,oe,Ot){(k!==bt||ot!==oe||ut!==Ot)&&(i.stencilOp(bt,oe,Ot),k=bt,ot=oe,ut=Ot)},setLocked:function(bt){W=bt},setClear:function(bt){gt!==bt&&(i.clearStencil(bt),gt=bt)},reset:function(){W=!1,Lt=null,dt=null,Pt=null,Dt=null,k=null,ot=null,ut=null,gt=null}}}let r=new e,a=new n,l=new s,o=new WeakMap,c=new WeakMap,h={},u={},d={},p=new WeakMap,g=[],M=null,m=!1,f=null,v=null,A=null,b=null,S=null,E=null,R=null,x=new Jt(0,0,0),w=0,T=!1,P=null,D=null,G=null,U=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,nt=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(N)[1]),$=nt>=1):N.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),$=nt>=2);let B=null,J={},tt=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),St=new Ve().fromArray(tt),wt=new Ve().fromArray(lt);function xt(W,Lt,dt,Pt){let Dt=new Uint8Array(4),k=i.createTexture();i.bindTexture(W,k),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<dt;ot++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(Lt+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return k}let K={};K[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),et(i.DEPTH_TEST),a.setFunc(Er),te(!1),ve(Kc),et(i.CULL_FACE),ne(Ii);function et(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function mt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function It(W,Lt){return d[W]!==Lt?(i.bindFramebuffer(W,Lt),d[W]=Lt,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Tt(W,Lt){let dt=g,Pt=!1;if(W){dt=p.get(Lt),dt===void 0&&(dt=[],p.set(Lt,dt));let Dt=W.textures;if(dt.length!==Dt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let k=0,ot=Dt.length;k<ot;k++)dt[k]=i.COLOR_ATTACHMENT0+k;dt.length=Dt.length,Pt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(dt)}function Yt(W){return M!==W?(i.useProgram(W),M=W,!0):!1}let Se={[Ys]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};Se[jd]=i.MIN,Se[Qd]=i.MAX;let Qt={[tu]:i.ZERO,[eu]:i.ONE,[nu]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[du]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(W,Lt,dt,Pt,Dt,k,ot,ut,gt,bt){if(W===Ii){m===!0&&(mt(i.BLEND),m=!1);return}if(m===!1&&(et(i.BLEND),m=!0),W!==$d){if(W!==f||bt!==T){if((v!==Ys||S!==Ys)&&(i.blendEquation(i.FUNC_ADD),v=Ys,S=Ys),bt)switch(W){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jc:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",W);break}else switch(W){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",W);break}A=null,b=null,E=null,R=null,x.set(0,0,0),w=0,f=W,T=bt}return}Dt=Dt||Lt,k=k||dt,ot=ot||Pt,(Lt!==v||Dt!==S)&&(i.blendEquationSeparate(Se[Lt],Se[Dt]),v=Lt,S=Dt),(dt!==A||Pt!==b||k!==E||ot!==R)&&(i.blendFuncSeparate(Qt[dt],Qt[Pt],Qt[k],Qt[ot]),A=dt,b=Pt,E=k,R=ot),(ut.equals(x)===!1||gt!==w)&&(i.blendColor(ut.r,ut.g,ut.b,gt),x.copy(ut),w=gt),f=W,T=!1}function se(W,Lt){W.side===Pi?mt(i.CULL_FACE):et(i.CULL_FACE);let dt=W.side===Cn;Lt&&(dt=!dt),te(dt),W.blending===Fr&&W.transparent===!1?ne(Ii):ne(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Pt=W.stencilWrite;l.setTest(Pt),Pt&&(l.setMask(W.stencilWriteMask),l.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),l.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ze(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(W){P!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),P=W)}function ve(W){W!==qd?(et(i.CULL_FACE),W!==D&&(W===Kc?i.cullFace(i.BACK):W===Yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),D=W}function Ne(W){W!==G&&($&&i.lineWidth(W),G=W)}function ze(W,Lt,dt){W?(et(i.POLYGON_OFFSET_FILL),(U!==Lt||z!==dt)&&(U=Lt,z=dt,a.getReversed()&&(Lt=-Lt),i.polygonOffset(Lt,dt))):mt(i.POLYGON_OFFSET_FILL)}function xe(W){W?et(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function be(W){W===void 0&&(W=i.TEXTURE0+X-1),B!==W&&(i.activeTexture(W),B=W)}function q(W,Lt,dt){dt===void 0&&(B===null?dt=i.TEXTURE0+X-1:dt=B);let Pt=J[dt];Pt===void 0&&(Pt={type:void 0,texture:void 0},J[dt]=Pt),(Pt.type!==W||Pt.texture!==Lt)&&(B!==dt&&(i.activeTexture(dt),B=dt),i.bindTexture(W,Lt||K[W]),Pt.type=W,Pt.texture=Lt)}function $e(){let W=J[B];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function y(){try{i.texSubImage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function Z(){try{i.texSubImage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function _t(){try{i.texStorage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function Ct(){try{i.texStorage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function at(){try{i.texImage2D(...arguments)}catch(W){jt("WebGLState:",W)}}function ct(){try{i.texImage3D(...arguments)}catch(W){jt("WebGLState:",W)}}function At(W){return u[W]!==void 0?u[W]:i.getParameter(W)}function Bt(W,Lt){u[W]!==Lt&&(i.pixelStorei(W,Lt),u[W]=Lt)}function zt(W){St.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),St.copy(W))}function Rt(W){wt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),wt.copy(W))}function Ht(W,Lt){let dt=c.get(Lt);dt===void 0&&(dt=new WeakMap,c.set(Lt,dt));let Pt=dt.get(W);Pt===void 0&&(Pt=i.getUniformBlockIndex(Lt,W.name),dt.set(W,Pt))}function Vt(W,Lt){let Pt=c.get(Lt).get(W);o.get(Lt)!==Pt&&(i.uniformBlockBinding(Lt,Pt,W.__bindingPointIndex),o.set(Lt,Pt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,J={},d={},p=new WeakMap,g=[],M=null,m=!1,f=null,v=null,A=null,b=null,S=null,E=null,R=null,x=new Jt(0,0,0),w=0,T=!1,P=null,D=null,G=null,U=null,z=null,St.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:et,disable:mt,bindFramebuffer:It,drawBuffers:Tt,useProgram:Yt,setBlending:ne,setMaterial:se,setFlipSided:te,setCullFace:ve,setLineWidth:Ne,setPolygonOffset:ze,setScissorTest:xe,activeTexture:be,bindTexture:q,unbindTexture:$e,compressedTexImage2D:Me,compressedTexImage3D:L,texImage2D:at,texImage3D:ct,pixelStorei:Bt,getParameter:At,updateUBOMapping:Ht,uniformBlockBinding:Vt,texStorage2D:_t,texStorage3D:Ct,texSubImage2D:y,texSubImage3D:Z,compressedTexSubImage2D:Q,compressedTexSubImage3D:st,scissor:zt,viewport:Rt,reset:Xt}}function K_(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,u=new Set,d,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,y){return g?new OffscreenCanvas(L,y):ma("canvas")}function m(L,y,Z){let Q=1,st=Me(L);if((st.width>Z||st.height>Z)&&(Q=Z/Math.max(st.width,st.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _t=Math.floor(Q*st.width),Ct=Math.floor(Q*st.height);d===void 0&&(d=M(_t,Ct));let at=y?M(_t,Ct):d;return at.width=_t,at.height=Ct,at.getContext("2d").drawImage(L,0,0,_t,Ct),Kt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+_t+"x"+Ct+")."),at}else return"data"in L&&Kt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function f(L){return L.generateMipmaps}function v(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,y,Z,Q,st,_t=!1){if(L!==null){if(i[L]!==void 0)return i[L];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ct;Q&&(Ct=t.get("EXT_texture_norm16"),Ct||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=y;if(y===i.RED&&(Z===i.FLOAT&&(at=i.R32F),Z===i.HALF_FLOAT&&(at=i.R16F),Z===i.UNSIGNED_BYTE&&(at=i.R8),Z===i.UNSIGNED_SHORT&&Ct&&(at=Ct.R16_EXT),Z===i.SHORT&&Ct&&(at=Ct.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.R8UI),Z===i.UNSIGNED_SHORT&&(at=i.R16UI),Z===i.UNSIGNED_INT&&(at=i.R32UI),Z===i.BYTE&&(at=i.R8I),Z===i.SHORT&&(at=i.R16I),Z===i.INT&&(at=i.R32I)),y===i.RG&&(Z===i.FLOAT&&(at=i.RG32F),Z===i.HALF_FLOAT&&(at=i.RG16F),Z===i.UNSIGNED_BYTE&&(at=i.RG8),Z===i.UNSIGNED_SHORT&&Ct&&(at=Ct.RG16_EXT),Z===i.SHORT&&Ct&&(at=Ct.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RG8UI),Z===i.UNSIGNED_SHORT&&(at=i.RG16UI),Z===i.UNSIGNED_INT&&(at=i.RG32UI),Z===i.BYTE&&(at=i.RG8I),Z===i.SHORT&&(at=i.RG16I),Z===i.INT&&(at=i.RG32I)),y===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Z===i.UNSIGNED_INT&&(at=i.RGB32UI),Z===i.BYTE&&(at=i.RGB8I),Z===i.SHORT&&(at=i.RGB16I),Z===i.INT&&(at=i.RGB32I)),y===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Z===i.UNSIGNED_INT&&(at=i.RGBA32UI),Z===i.BYTE&&(at=i.RGBA8I),Z===i.SHORT&&(at=i.RGBA16I),Z===i.INT&&(at=i.RGBA32I)),y===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ct&&(at=Ct.RGB16_EXT),Z===i.SHORT&&Ct&&(at=Ct.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),y===i.RGBA){let ct=_t?pa:_e.getTransfer(st);Z===i.FLOAT&&(at=i.RGBA32F),Z===i.HALF_FLOAT&&(at=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(at=ct===Ce?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ct&&(at=Ct.RGBA16_EXT),Z===i.SHORT&&Ct&&(at=Ct.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function S(L,y){let Z;return L?y===null||y===pi||y===Br?Z=i.DEPTH24_STENCIL8:y===Jn?Z=i.DEPTH32F_STENCIL8:y===Or&&(Z=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===pi||y===Br?Z=i.DEPTH_COMPONENT24:y===Jn?Z=i.DEPTH_COMPONENT32F:y===Or&&(Z=i.DEPTH_COMPONENT16),Z}function E(L,y){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==cn&&L.minFilter!==yn?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function R(L){let y=L.target;y.removeEventListener("dispose",R),w(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&u.delete(y)}function x(L){let y=L.target;y.removeEventListener("dispose",x),P(y)}function w(L){let y=n.get(L);if(y.__webglInit===void 0)return;let Z=L.source,Q=p.get(Z);if(Q){let st=Q[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&T(L),Object.keys(Q).length===0&&p.delete(Z)}n.remove(L)}function T(L){let y=n.get(L);i.deleteTexture(y.__webglTexture);let Z=L.source,Q=p.get(Z);delete Q[y.__cacheKey],a.memory.textures--}function P(L){let y=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let st=0;st<y.__webglFramebuffer[Q].length;st++)i.deleteFramebuffer(y.__webglFramebuffer[Q][st]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Z=L.textures;for(let Q=0,st=Z.length;Q<st;Q++){let _t=n.get(Z[Q]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(Z[Q])}n.remove(L)}let D=0;function G(){D=0}function U(){return D}function z(L){D=L}function X(){let L=D;return L>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function $(L){let y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function nt(L,y){let Z=n.get(L);if(L.isVideoTexture&&q(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let Q=L.image;if(Q===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Z,L,y);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+y)}function N(L,y){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,y);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+y)}function B(L,y){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,y);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+y)}function J(L,y){let Z=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&Z.__version!==L.version){It(Z,L,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+y)}let tt={[Ti]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},lt={[cn]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},St={[yu]:i.NEVER,[Eu]:i.ALWAYS,[vu]:i.LESS,[Hl]:i.LEQUAL,[bu]:i.EQUAL,[Vl]:i.GEQUAL,[Mu]:i.GREATER,[Su]:i.NOTEQUAL};function wt(L,y){if(y.type===Jn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===yn||y.magFilter===nl||y.magFilter===Ia||y.magFilter===Es||y.minFilter===yn||y.minFilter===nl||y.minFilter===Ia||y.minFilter===Es)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,tt[y.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,tt[y.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,tt[y.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,lt[y.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,lt[y.minFilter]),y.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,St[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===cn||y.minFilter!==Ia&&y.minFilter!==Es||y.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xt(L,y){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",R));let Q=y.source,st=p.get(Q);st===void 0&&(st={},p.set(Q,st));let _t=$(y);if(_t!==L.__cacheKey){st[_t]===void 0&&(st[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),st[_t].usedTimes++;let Ct=st[L.__cacheKey];Ct!==void 0&&(st[L.__cacheKey].usedTimes--,Ct.usedTimes===0&&T(y)),L.__cacheKey=_t,L.__webglTexture=st[_t].texture}return Z}function K(L,y,Z){return Math.floor(Math.floor(L/Z)/y)}function et(L,y,Z,Q){let _t=L.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Z,Q,y.data);else{_t.sort((Bt,zt)=>Bt.start-zt.start);let Ct=0;for(let Bt=1;Bt<_t.length;Bt++){let zt=_t[Ct],Rt=_t[Bt],Ht=zt.start+zt.count,Vt=K(Rt.start,y.width,4),Xt=K(zt.start,y.width,4);Rt.start<=Ht+1&&Vt===Xt&&K(Rt.start+Rt.count-1,y.width,4)===Vt?zt.count=Math.max(zt.count,Rt.start+Rt.count-zt.start):(++Ct,_t[Ct]=Rt)}_t.length=Ct+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Bt=0,zt=_t.length;Bt<zt;Bt++){let Rt=_t[Bt],Ht=Math.floor(Rt.start/4),Vt=Math.ceil(Rt.count/4),Xt=Ht%y.width,W=Math.floor(Ht/y.width),Lt=Vt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Xt,W,Lt,dt,Z,Q,y.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function mt(L,y,Z){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let st=xt(L,y),_t=y.source;e.bindTexture(Q,L.__webglTexture,i.TEXTURE0+Z);let Ct=n.get(_t);if(_t.version!==Ct.__version||st===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let dt=_e.getPrimaries(_e.workingColorSpace),Pt=y.colorSpace===ji?null:_e.getPrimaries(y.colorSpace),Dt=y.colorSpace===ji||dt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ct=m(y.image,!1,s.maxTextureSize);ct=$e(y,ct);let At=r.convert(y.format,y.colorSpace),Bt=r.convert(y.type),zt=b(y.internalFormat,At,Bt,y.normalized,y.colorSpace,y.isVideoTexture);wt(Q,y);let Rt,Ht=y.mipmaps,Vt=y.isVideoTexture!==!0,Xt=Ct.__version===void 0||st===!0,W=_t.dataReady,Lt=E(y,ct);if(y.isDepthTexture)zt=S(y.format===ws,y.type),Xt&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,zt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,zt,ct.width,ct.height,0,At,Bt,null));else if(y.isDataTexture)if(Ht.length>0){Vt&&Xt&&e.texStorage2D(i.TEXTURE_2D,Lt,zt,Ht[0].width,Ht[0].height);for(let dt=0,Pt=Ht.length;dt<Pt;dt++)Rt=Ht[dt],Vt?W&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Rt.width,Rt.height,At,Bt,Rt.data):e.texImage2D(i.TEXTURE_2D,dt,zt,Rt.width,Rt.height,0,At,Bt,Rt.data);y.generateMipmaps=!1}else Vt?(Xt&&e.texStorage2D(i.TEXTURE_2D,Lt,zt,ct.width,ct.height),W&&et(y,ct,At,Bt)):e.texImage2D(i.TEXTURE_2D,0,zt,ct.width,ct.height,0,At,Bt,ct.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Vt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,zt,Ht[0].width,Ht[0].height,ct.depth);for(let dt=0,Pt=Ht.length;dt<Pt;dt++)if(Rt=Ht[dt],y.format!==jn)if(At!==null)if(Vt){if(W)if(y.layerUpdates.size>0){let Dt=Mh(Rt.width,Rt.height,y.format,y.type);for(let k of y.layerUpdates){let ot=Rt.data.subarray(k*Dt/Rt.data.BYTES_PER_ELEMENT,(k+1)*Dt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,k,Rt.width,Rt.height,1,At,ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Rt.width,Rt.height,ct.depth,At,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,zt,Rt.width,Rt.height,ct.depth,0,Rt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Rt.width,Rt.height,ct.depth,At,Bt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,zt,Rt.width,Rt.height,ct.depth,0,At,Bt,Rt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Vt&&Xt&&e.texStorage2D(i.TEXTURE_2D,Lt,zt,Ht[0].width,Ht[0].height);for(let dt=0,Pt=Ht.length;dt<Pt;dt++)Rt=Ht[dt],y.format!==jn?At!==null?Vt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,zt,Rt.width,Rt.height,0,Rt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?W&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Rt.width,Rt.height,At,Bt,Rt.data):e.texImage2D(i.TEXTURE_2D,dt,zt,Rt.width,Rt.height,0,At,Bt,Rt.data)}else if(y.isDataArrayTexture)if(Vt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,zt,ct.width,ct.height,ct.depth),W)if(y.layerUpdates.size>0){let dt=Mh(ct.width,ct.height,y.format,y.type);for(let Pt of y.layerUpdates){let Dt=ct.data.subarray(Pt*dt/ct.data.BYTES_PER_ELEMENT,(Pt+1)*dt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,ct.width,ct.height,1,At,Bt,Dt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,Bt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,ct.width,ct.height,ct.depth,0,At,Bt,ct.data);else if(y.isData3DTexture)Vt?(Xt&&e.texStorage3D(i.TEXTURE_3D,Lt,zt,ct.width,ct.height,ct.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,Bt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,zt,ct.width,ct.height,ct.depth,0,At,Bt,ct.data);else if(y.isFramebufferTexture){if(Xt)if(Vt)e.texStorage2D(i.TEXTURE_2D,Lt,zt,ct.width,ct.height);else{let dt=ct.width,Pt=ct.height;for(let Dt=0;Dt<Lt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,zt,dt,Pt,0,At,Bt,null),dt>>=1,Pt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),ct.parentNode!==dt){dt.appendChild(ct),u.add(y),dt.onpaint=Pt=>{let Dt=Pt.changedElements;for(let k of u)Dt.includes(k.image)&&(k.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ct);else{let Dt=i.RGBA,k=i.RGBA,ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Dt,k,ot,ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Vt&&Xt){let dt=Me(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Lt,zt,dt.width,dt.height)}for(let dt=0,Pt=Ht.length;dt<Pt;dt++)Rt=Ht[dt],Vt?W&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,At,Bt,Rt):e.texImage2D(i.TEXTURE_2D,dt,zt,At,Bt,Rt);y.generateMipmaps=!1}else if(Vt){if(Xt){let dt=Me(ct);e.texStorage2D(i.TEXTURE_2D,Lt,zt,dt.width,dt.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Bt,ct)}else e.texImage2D(i.TEXTURE_2D,0,zt,At,Bt,ct);f(y)&&v(Q),Ct.__version=_t.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function It(L,y,Z){if(y.image.length!==6)return;let Q=xt(L,y),st=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let _t=n.get(st);if(st.version!==_t.__version||Q===!0){e.activeTexture(i.TEXTURE0+Z);let Ct=_e.getPrimaries(_e.workingColorSpace),at=y.colorSpace===ji?null:_e.getPrimaries(y.colorSpace),ct=y.colorSpace===ji||Ct===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let At=y.isCompressedTexture||y.image[0].isCompressedTexture,Bt=y.image[0]&&y.image[0].isDataTexture,zt=[];for(let k=0;k<6;k++)!At&&!Bt?zt[k]=m(y.image[k],!0,s.maxCubemapSize):zt[k]=Bt?y.image[k].image:y.image[k],zt[k]=$e(y,zt[k]);let Rt=zt[0],Ht=r.convert(y.format,y.colorSpace),Vt=r.convert(y.type),Xt=b(y.internalFormat,Ht,Vt,y.normalized,y.colorSpace),W=y.isVideoTexture!==!0,Lt=_t.__version===void 0||Q===!0,dt=st.dataReady,Pt=E(y,Rt);wt(i.TEXTURE_CUBE_MAP,y);let Dt;if(At){W&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Xt,Rt.width,Rt.height);for(let k=0;k<6;k++){Dt=zt[k].mipmaps;for(let ot=0;ot<Dt.length;ot++){let ut=Dt[ot];y.format!==jn?Ht!==null?W?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ot,0,0,ut.width,ut.height,Ht,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ot,Xt,ut.width,ut.height,0,ut.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ot,0,0,ut.width,ut.height,Ht,Vt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ot,Xt,ut.width,ut.height,0,Ht,Vt,ut.data)}}}else{if(Dt=y.mipmaps,W&&Lt){Dt.length>0&&Pt++;let k=Me(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Xt,k.width,k.height)}for(let k=0;k<6;k++)if(Bt){W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,zt[k].width,zt[k].height,Ht,Vt,zt[k].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Xt,zt[k].width,zt[k].height,0,Ht,Vt,zt[k].data);for(let ot=0;ot<Dt.length;ot++){let gt=Dt[ot].image[k].image;W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ot+1,0,0,gt.width,gt.height,Ht,Vt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ot+1,Xt,gt.width,gt.height,0,Ht,Vt,gt.data)}}else{W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Ht,Vt,zt[k]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Xt,Ht,Vt,zt[k]);for(let ot=0;ot<Dt.length;ot++){let ut=Dt[ot];W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ot+1,0,0,Ht,Vt,ut.image[k]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ot+1,Xt,Ht,Vt,ut.image[k])}}}f(y)&&v(i.TEXTURE_CUBE_MAP),_t.__version=st.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function Tt(L,y,Z,Q,st,_t){let Ct=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),ct=b(Z.internalFormat,Ct,at,Z.normalized,Z.colorSpace),At=n.get(y),Bt=n.get(Z);if(Bt.__renderTarget=y,!At.__hasExternalTextures){let zt=Math.max(1,y.width>>_t),Rt=Math.max(1,y.height>>_t);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,_t,ct,zt,Rt,y.depth,0,Ct,at,null):e.texImage2D(st,_t,ct,zt,Rt,0,Ct,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),be(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,st,Bt.__webglTexture,0,xe(y)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,st,Bt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(L,y,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),y.depthBuffer){let Q=y.depthTexture,st=Q&&Q.isDepthTexture?Q.type:null,_t=S(y.stencilBuffer,st),Ct=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(y),_t,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(y),_t,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_t,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,L)}else{let Q=y.textures;for(let st=0;st<Q.length;st++){let _t=Q[st],Ct=r.convert(_t.format,_t.colorSpace),at=r.convert(_t.type),ct=b(_t.internalFormat,Ct,at,_t.normalized,_t.colorSpace);be(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(y),ct,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(y),ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ct,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(L,y,Z){let Q=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(y.depthTexture);if(st.__renderTarget=y,(!st.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q){if(st.__webglInit===void 0&&(st.__webglInit=!0,y.depthTexture.addEventListener("dispose",R)),st.__webglTexture===void 0){st.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),wt(i.TEXTURE_CUBE_MAP,y.depthTexture);let At=r.convert(y.depthTexture.format),Bt=r.convert(y.depthTexture.type),zt;y.depthTexture.format===Ai?zt=i.DEPTH_COMPONENT24:y.depthTexture.format===ws&&(zt=i.DEPTH24_STENCIL8);for(let Rt=0;Rt<6;Rt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,zt,y.width,y.height,0,At,Bt,null)}}else nt(y.depthTexture,0);let _t=st.__webglTexture,Ct=xe(y),at=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,ct=y.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ai)be(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,_t,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,_t,0);else if(y.depthTexture.format===ws)be(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,_t,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(L){let y=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",st)};Q.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=Q}if(L.depthTexture&&!y.__autoAllocateDepthBuffer)if(Z)for(let Q=0;Q<6;Q++)Se(y.__webglFramebuffer[Q],L,Q);else{let Q=L.texture.mipmaps;Q&&Q.length>0?Se(y.__webglFramebuffer[0],L,0):Se(y.__webglFramebuffer,L,0)}else if(Z){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),Yt(y.__webglDepthbuffer[Q],L,!1);else{let st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,_t)}}else{let Q=L.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Yt(y.__webglDepthbuffer,L,!1);else{let st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,_t)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(L,y,Z){let Q=n.get(L);y!==void 0&&Tt(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Qt(L)}function se(L){let y=L.texture,Z=n.get(L),Q=n.get(y);L.addEventListener("dispose",x);let st=L.textures,_t=L.isWebGLCubeRenderTarget===!0,Ct=st.length>1;if(Ct||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,a.memory.textures++),_t){Z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer[at]=[];for(let ct=0;ct<y.mipmaps.length;ct++)Z.__webglFramebuffer[at][ct]=i.createFramebuffer()}else Z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let at=0;at<y.mipmaps.length;at++)Z.__webglFramebuffer[at]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let at=0,ct=st.length;at<ct;at++){let At=n.get(st[at]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&be(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let at=0;at<st.length;at++){let ct=st[at];Z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let At=r.convert(ct.format,ct.colorSpace),Bt=r.convert(ct.type),zt=b(ct.internalFormat,At,Bt,ct.normalized,ct.colorSpace,L.isXRRenderTarget===!0),Rt=xe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,zt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),wt(i.TEXTURE_CUBE_MAP,y);for(let at=0;at<6;at++)if(y.mipmaps&&y.mipmaps.length>0)for(let ct=0;ct<y.mipmaps.length;ct++)Tt(Z.__webglFramebuffer[at][ct],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ct);else Tt(Z.__webglFramebuffer[at],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);f(y)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let at=0,ct=st.length;at<ct;at++){let At=st[at],Bt=n.get(At),zt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(zt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,Bt.__webglTexture),wt(zt,At),Tt(Z.__webglFramebuffer,L,At,i.COLOR_ATTACHMENT0+at,zt,0),f(At)&&v(zt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(at=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Q.__webglTexture),wt(at,y),y.mipmaps&&y.mipmaps.length>0)for(let ct=0;ct<y.mipmaps.length;ct++)Tt(Z.__webglFramebuffer[ct],L,y,i.COLOR_ATTACHMENT0,at,ct);else Tt(Z.__webglFramebuffer,L,y,i.COLOR_ATTACHMENT0,at,0);f(y)&&v(at),e.unbindTexture()}L.depthBuffer&&Qt(L)}function te(L){let y=L.textures;for(let Z=0,Q=y.length;Z<Q;Z++){let st=y[Z];if(f(st)){let _t=A(L),Ct=n.get(st).__webglTexture;e.bindTexture(_t,Ct),v(_t),e.unbindTexture()}}}let ve=[],Ne=[];function ze(L){if(L.samples>0){if(be(L)===!1){let y=L.textures,Z=L.width,Q=L.height,st=i.COLOR_BUFFER_BIT,_t=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(L),at=y.length>1;if(at)for(let At=0;At<y.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let ct=L.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let At=0;At<y.length;At++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let Bt=n.get(y[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,Z,Q,0,0,Z,Q,st,i.NEAREST),o===!0&&(ve.length=0,Ne.length=0,ve.push(i.COLOR_ATTACHMENT0+At),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(ve.push(_t),Ne.push(_t),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<y.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let Bt=n.get(y[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&o){let y=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function xe(L){return Math.min(s.maxSamples,L.samples)}function be(L){let y=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function q(L){let y=a.render.frame;h.get(L)!==y&&(h.set(L,y),L.update())}function $e(L,y){let Z=L.colorSpace,Q=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==fa&&Z!==ji&&(_e.getTransfer(Z)===Ce?(Q!==jn||st!==On)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",Z)),y}function Me(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=G,this.getTextureUnits=U,this.setTextureUnits=z,this.setTexture2D=nt,this.setTexture2DArray=N,this.setTexture3D=B,this.setTextureCube=J,this.rebindTextures=ne,this.setupRenderTarget=se,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=be,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function J_(i,t){function e(n,s=ji){let r,a=_e.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===dh)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===jn)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===La||n===za||n===Da||n===Na)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===dl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===Ua||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===bl||n===Ml||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===Fa||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:j_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,p=null,g=null,M=typeof XRWebGLBinding<"u",m=new Hh,f={},v=e.getContextAttributes(),A=null,b=null,S=[],E=[],R=new qt,x=null,w=null,T=new tn;T.viewport=new Ve;let P=new tn;P.viewport=new Ve;let D=[T,P],G=new jo,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=S[K];return et===void 0&&(et=new Pr,S[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=S[K];return et===void 0&&(et=new Pr,S[K]=et),et.getGripSpace()},this.getHand=function(K){let et=S[K];return et===void 0&&(et=new Pr,S[K]=et),et.getHandSpace()};function X(K){let et=E.indexOf(K.inputSource);if(et===-1)return;let mt=S[et];mt!==void 0&&(mt.update(K.inputSource,K.frame,c||a),mt.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",nt);for(let K=0;K<S.length;K++){let et=E[K];et!==null&&(E[K]=null,S[K].disconnect(et))}U=null,z=null,m.reset();for(let K in f)delete f[K];if(t.setRenderTarget(A),p=null,d=null,u=null,s=null,b=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(R.width,R.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",$),s.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(R),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,It=null,Tt=null;v.depth&&(Tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?ws:Ai,It=v.stencil?Br:pi);let Yt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Nn(d.textureWidth,d.textureHeight,{format:jn,type:On,depthTexture:new gs(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Nn(p.framebufferWidth,p.framebufferHeight,{format:jn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(K){for(let et=0;et<K.removed.length;et++){let mt=K.removed[et],It=E.indexOf(mt);It>=0&&(E[It]=null,S[It].disconnect(mt))}for(let et=0;et<K.added.length;et++){let mt=K.added[et],It=E.indexOf(mt);if(It===-1){for(let Yt=0;Yt<S.length;Yt++)if(Yt>=E.length){E.push(mt),It=Yt;break}else if(E[Yt]===null){E[Yt]=mt,It=Yt;break}if(It===-1)break}let Tt=S[It];Tt&&Tt.connect(mt)}}let N=new F,B=new F;function J(K,et,mt){N.setFromMatrixPosition(et.matrixWorld),B.setFromMatrixPosition(mt.matrixWorld);let It=N.distanceTo(B),Tt=et.projectionMatrix.elements,Yt=mt.projectionMatrix.elements,Se=Tt[14]/(Tt[10]-1),Qt=Tt[14]/(Tt[10]+1),ne=(Tt[9]+1)/Tt[5],se=(Tt[9]-1)/Tt[5],te=(Tt[8]-1)/Tt[0],ve=(Yt[8]+1)/Yt[0],Ne=Se*te,ze=Se*ve,xe=It/(-te+ve),be=xe*-te;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(be),K.translateZ(xe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Tt[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let q=Se+xe,$e=Qt+xe,Me=Ne-be,L=ze+(It-be),y=ne*Qt/$e*q,Z=se*Qt/$e*q;K.projectionMatrix.makePerspective(Me,L,y,Z,q,$e),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function tt(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let et=K.near,mt=K.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),G.near=P.near=T.near=et,G.far=P.far=T.far=mt,(U!==G.near||z!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),U=G.near,z=G.far),G.layers.mask=K.layers.mask|6,T.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;let It=K.parent,Tt=G.cameras;tt(G,It);for(let Yt=0;Yt<Tt.length;Yt++)tt(Tt[Yt],It);Tt.length===2?J(G,T,P):G.projectionMatrix.copy(T.projectionMatrix),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),lt(K,G,It)};function lt(K,et,mt){mt===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ar*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&p===null))return o},this.setFoveation=function(K){o=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(K){return f[K]};let St=null;function wt(K,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let It=!1;mt.length!==G.cameras.length&&(G.cameras.length=0,It=!0);for(let Qt=0;Qt<mt.length;Qt++){let ne=mt[Qt],se=null;if(p!==null)se=p.getViewport(ne);else{let ve=u.getViewSubImage(d,ne);se=ve.viewport,Qt===0&&(t.setRenderTargetTextures(b,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(b))}let te=D[Qt];te===void 0&&(te=new tn,te.layers.enable(Qt),te.viewport=new Ve,D[Qt]=te),te.matrix.fromArray(ne.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ne.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(se.x,se.y,se.width,se.height),Qt===0&&(G.matrix.copy(te.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),It===!0&&G.cameras.push(te)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Qt=u.getDepthInformation(mt[0]);Qt&&Qt.isValid&&Qt.texture&&m.init(Qt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Qt=0;Qt<mt.length;Qt++){let ne=mt[Qt].camera;if(ne){let se=f[ne];se||(se=new ba,f[ne]=se);let te=u.getCameraImage(ne);se.sourceTexture=te}}}}for(let mt=0;mt<S.length;mt++){let It=E[mt],Tt=S[mt];It!==null&&Tt!==void 0&&Tt.update(It,et,c||a)}St&&St(K,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let xt=new ef;xt.setAnimationLoop(wt),this.setAnimationLoop=function(K){St=K},this.dispose=function(){}}},ty=new ye,lf=new ee;lf.set(-1,0,0,0,1,0,0,0,1);function ey(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,yh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,A,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),M(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?o(m,f,v,A):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),A=v.envMap,b=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function o(m,f,v,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=A*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ny(i,t,e,n){let s={},r={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(b,S){let E=S.program;n.uniformBlockBinding(b,E)}function c(b,S){let E=s[b.id];E===void 0&&(m(b),E=h(b),s[b.id]=E,b.addEventListener("dispose",v));let R=S.program;n.updateUBOMapping(b,R);let x=t.render.frame;r[b.id]!==x&&(d(b),r[b.id]=x)}function h(b){let S=u();b.__bindingPointIndex=S;let E=i.createBuffer(),R=b.__size,x=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,R,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,E),E}function u(){for(let b=0;b<l;b++)if(a.indexOf(b)===-1)return a.push(b),b;return jt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let S=s[b.id],E=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let x=0,w=E.length;x<w;x++){let T=E[x];if(Array.isArray(T))for(let P=0,D=T.length;P<D;P++)p(T[P],x,P,R);else p(T,x,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,S,E,R){if(M(b,S,E,R)===!0){let x=b.__offset,w=b.value;if(Array.isArray(w)){let T=0;for(let P=0;P<w.length;P++){let D=w[P],G=f(D);g(D,b.__data,T),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(T+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,b.__data)}}function g(b,S,E){typeof b=="number"||typeof b=="boolean"?S[0]=b:b.isMatrix3?(S[0]=b.elements[0],S[1]=b.elements[1],S[2]=b.elements[2],S[3]=0,S[4]=b.elements[3],S[5]=b.elements[4],S[6]=b.elements[5],S[7]=0,S[8]=b.elements[6],S[9]=b.elements[7],S[10]=b.elements[8],S[11]=0):ArrayBuffer.isView(b)?S.set(new b.constructor(b.buffer,b.byteOffset,S.length)):b.toArray(S,E)}function M(b,S,E,R){let x=b.value,w=S+"_"+E;if(R[w]===void 0)return typeof x=="number"||typeof x=="boolean"?R[w]=x:ArrayBuffer.isView(x)?R[w]=x.slice():R[w]=x.clone(),!0;{let T=R[w];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return R[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function m(b){let S=b.uniforms,E=0,R=16;for(let w=0,T=S.length;w<T;w++){let P=Array.isArray(S[w])?S[w]:[S[w]];for(let D=0,G=P.length;D<G;D++){let U=P[D],z=Array.isArray(U.value)?U.value:[U.value];for(let X=0,$=z.length;X<$;X++){let nt=z[X],N=f(nt),B=E%R,J=B%N.boundary,tt=B+J;E+=J,tt!==0&&R-tt<N.storage&&(E+=R-tt),U.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=N.storage}}}let x=E%R;return x>0&&(E+=R-x),b.__size=E,b.__cache={},this}function f(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",b),S}function v(b){let S=b.target;S.removeEventListener("dispose",v);let E=a.indexOf(S.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function A(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:o,update:c,dispose:A}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function sy(){return Li===null&&(Li=new ya(iy,16,16,Ts,mi),Li.name="DFG_LUT",Li.minFilter=yn,Li.magFilter=yn,Li.wrapS=wi,Li.wrapT=wi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Wr=class{constructor(t={}){let{canvas:e=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=On}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=p,m=new Set([cl,ll,ol]),f=new Set([On,pi,Or,Br,sl,rl]),v=new Uint32Array(4),A=new Int32Array(4),b=new F,S=null,E=null,R=[],x=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,D=null,G=null,U=null,z=null;this._outputColorSpace=Ye;let X=0,$=0,nt=null,N=-1,B=null,J=new Ve,tt=new Ve,lt=null,St=new Jt(0),wt=0,xt=e.width,K=e.height,et=1,mt=null,It=null,Tt=new Ve(0,0,xt,K),Yt=new Ve(0,0,xt,K),Se=!1,Qt=new Lr,ne=!1,se=!1,te=new ye,ve=new F,Ne=new Ve,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function be(){return nt===null?et:1}let q=n;function $e(_,I){return e.getContext(_,I)}let Me,L,y,Z,Q,st,_t,Ct,at,ct,At,Bt,zt,Rt,Ht,Vt,Xt,W,Lt,dt,Pt,Dt,k;try{let _={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",oe,!1),q===null){let I="webgl2";if(q=$e(I,_),q===null)throw $e(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(_){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",oe,!1),jt("WebGLRenderer: "+_.message),_}function ot(){Me=new dx(q),Me.init(),Pt=new J_(q,Me),L=new ex(q,Me,t,Pt),y=new $_(q,Me),L.reversedDepthBuffer&&d&&y.buffers.depth.setReversed(!0),G=q.createFramebuffer(),U=q.createFramebuffer(),z=q.createFramebuffer(),Z=new px(q),Q=new N_,st=new K_(q,Me,y,Q,L,Pt,Z),_t=new hx(T),Ct=new g0(q),Dt=new Qg(q,Ct),at=new ux(q,Ct,Z,Dt),ct=new gx(q,at,Ct,Dt,Z),W=new mx(q,L,st),Ht=new nx(Q),At=new D_(T,_t,Me,L,Dt,Ht),Bt=new ey(T,Q),zt=new F_,Rt=new G_(Me),Xt=new jg(T,_t,y,ct,g,o),Vt=new Z_(T,ct,L),k=new ny(q,Z,L,y),Lt=new tx(q,Me,Z),dt=new fx(q,Me,Z),Z.programs=At.programs,T.capabilities=L,T.extensions=Me,T.properties=Q,T.renderLists=zt,T.shadowMap=Vt,T.state=y,T.info=Z}M!==On&&(w=new _x(M,e.width,e.height,l,s,r));let ut=new Vh(T,q);this.xr=ut,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let _=Me.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Me.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(_){_!==void 0&&(et=_,this.setSize(xt,K,!1))},this.getSize=function(_){return _.set(xt,K)},this.setSize=function(_,I,V=!0){if(ut.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=_,K=I,e.width=Math.floor(_*et),e.height=Math.floor(I*et),V===!0&&(e.style.width=_+"px",e.style.height=I+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,_,I)},this.getDrawingBufferSize=function(_){return _.set(xt*et,K*et).floor()},this.setDrawingBufferSize=function(_,I,V){xt=_,K=I,et=V,e.width=Math.floor(_*V),e.height=Math.floor(I*V),this.setViewport(0,0,_,I)},this.setEffects=function(_){if(M===On){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let I=0;I<_.length;I++)if(_[I].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(J)},this.getViewport=function(_){return _.copy(Tt)},this.setViewport=function(_,I,V,O){_.isVector4?Tt.set(_.x,_.y,_.z,_.w):Tt.set(_,I,V,O),y.viewport(J.copy(Tt).multiplyScalar(et).round())},this.getScissor=function(_){return _.copy(Yt)},this.setScissor=function(_,I,V,O){_.isVector4?Yt.set(_.x,_.y,_.z,_.w):Yt.set(_,I,V,O),y.scissor(tt.copy(Yt).multiplyScalar(et).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(_){y.setScissorTest(Se=_)},this.setOpaqueSort=function(_){mt=_},this.setTransparentSort=function(_){It=_},this.getClearColor=function(_){return _.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(_=!0,I=!0,V=!0){let O=0;if(_){let H=!1;if(nt!==null){let rt=nt.texture.format;H=m.has(rt)}if(H){let rt=nt.texture.type,ht=f.has(rt),yt=Xt.getClearColor(),vt=Xt.getClearAlpha(),Ut=yt.r,$t=yt.g,re=yt.b;ht?(v[0]=Ut,v[1]=$t,v[2]=re,v[3]=vt,q.clearBufferuiv(q.COLOR,0,v)):(A[0]=Ut,A[1]=$t,A[2]=re,A[3]=vt,q.clearBufferiv(q.COLOR,0,A))}else O|=q.COLOR_BUFFER_BIT}I&&(O|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&q.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),D=_},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",oe,!1),Xt.dispose(),zt.dispose(),Rt.dispose(),Q.dispose(),_t.dispose(),ct.dispose(),Dt.dispose(),k.dispose(),At.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",ss),ut.removeEventListener("sessionend",rr),Dn.stop()};function gt(_){_.preventDefault(),xh("WebGLRenderer: Context Lost."),P=!0}function bt(){xh("WebGLRenderer: Context Restored."),P=!1;let _=Z.autoReset,I=Vt.enabled,V=Vt.autoUpdate,O=Vt.needsUpdate,H=Vt.type;ot(),Z.autoReset=_,Vt.enabled=I,Vt.autoUpdate=V,Vt.needsUpdate=O,Vt.type=H}function oe(_){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ot(_){let I=_.target;I.removeEventListener("dispose",Ot),Ie(I)}function Ie(_){Ue(_),Q.remove(_)}function Ue(_){let I=Q.get(_).programs;I!==void 0&&(I.forEach(function(V){At.releaseProgram(V)}),_.isShaderMaterial&&At.releaseShaderCache(_))}this.renderBufferDirect=function(_,I,V,O,H,rt){I===null&&(I=ze);let ht=H.isMesh&&H.matrixWorld.determinantAffine()<0,yt=Y(_,I,V,O,H);y.setMaterial(O,ht);let vt=V.index,Ut=1;if(O.wireframe===!0){if(vt=at.getWireframeAttribute(V),vt===void 0)return;Ut=2}let $t=V.drawRange,re=V.attributes.position,Ft=$t.start*Ut,pe=($t.start+$t.count)*Ut;rt!==null&&(Ft=Math.max(Ft,rt.start*Ut),pe=Math.min(pe,(rt.start+rt.count)*Ut)),vt!==null?(Ft=Math.max(Ft,0),pe=Math.min(pe,vt.count)):re!=null&&(Ft=Math.max(Ft,0),pe=Math.min(pe,re.count));let ke=pe-Ft;if(ke<0||ke===1/0)return;Dt.setup(H,O,yt,V,vt);let Re,Te=Lt;if(vt!==null&&(Re=Ct.get(vt),Te=dt,Te.setIndex(Re)),H.isMesh)O.wireframe===!0?(y.setLineWidth(O.wireframeLinewidth*be()),Te.setMode(q.LINES)):Te.setMode(q.TRIANGLES);else if(H.isLine){let Xe=O.linewidth;Xe===void 0&&(Xe=1),y.setLineWidth(Xe*be()),H.isLineSegments?Te.setMode(q.LINES):H.isLineLoop?Te.setMode(q.LINE_LOOP):Te.setMode(q.LINE_STRIP)}else H.isPoints?Te.setMode(q.POINTS):H.isSprite&&Te.setMode(q.TRIANGLES);if(H.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Xe=H._multiDrawStarts,pt=H._multiDrawCounts,He=H._multiDrawCount,ce=vt?Ct.get(vt).bytesPerElement:1,xn=Q.get(O).currentProgram.getUniforms();for(let kn=0;kn<He;kn++)xn.setValue(q,"_gl_DrawID",kn),Te.render(Xe[kn]/ce,pt[kn])}else if(H.isInstancedMesh)Te.renderInstances(Ft,ke,H.count);else if(V.isInstancedBufferGeometry){let Xe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,pt=Math.min(V.instanceCount,Xe);Te.renderInstances(Ft,ke,pt)}else Te.render(Ft,ke)};function Qe(_,I,V,O){D!==null&&_.isNodeMaterial&&D.setObject(O,_),ne===!0&&Ht.setState(_,V,!1),_.transparent===!0&&_.side===Pi&&_.forceSinglePass===!1?(_.side=Cn,_.needsUpdate=!0,Ds(_,I,O),_.side=Ms,_.needsUpdate=!0,Ds(_,I,O),_.side=Pi):Ds(_,I,O)}this.compile=function(_,I,V=null){V===null&&(V=_),D!==null&&D.renderStart(_,I,V),E=Rt.get(V),E.init(I),x.push(E),V.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),_!==V&&_.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),se=this.localClippingEnabled,ne=Ht.init(this.clippingPlanes,se),ne===!0&&Ht.setGlobalState(this.clippingPlanes,I),D!==null&&Vt.render(E.state.shadowsArray,V,I);let O=new Set;return _.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let rt=H.material;if(rt)if(Array.isArray(rt))for(let ht=0;ht<rt.length;ht++){let yt=rt[ht];Qe(yt,V,I,H),O.add(yt)}else Qe(rt,V,I,H),O.add(rt)}),E=x.pop(),D!==null&&D.renderEnd(),O},this.compileAsync=function(_,I,V=null){let O=this.compile(_,I,V);return new Promise(H=>{function rt(){if(O.forEach(function(ht){let vt=Q.get(ht).currentProgram;(vt===void 0||vt.isReady())&&O.delete(ht)}),O.size===0){H(_);return}setTimeout(rt,10)}Me.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let on=null;function wn(_){on&&on(_)}function ss(){Dn.stop()}function rr(){Dn.start()}let Dn=new ef;Dn.setAnimationLoop(wn),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(_){on=_,ut.setAnimationLoop(_),_===null?Dn.stop():Dn.start()},ut.addEventListener("sessionstart",ss),ut.addEventListener("sessionend",rr),this.render=function(_,I){if(I!==void 0&&I.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(_,I);let V=ut.enabled===!0&&ut.isPresenting===!0,O=w!==null&&(nt===null||V)&&w.begin(T,nt);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(I),I=ut.getCamera()),_.isScene===!0&&_.onBeforeRender(T,_,I,nt),E=Rt.get(_,x.length),E.init(I),E.state.textureUnits=st.getTextureUnits(),x.push(E),te.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Qt.setFromProjectionMatrix(te,hi,I.reversedDepth),se=this.localClippingEnabled,ne=Ht.init(this.clippingPlanes,se),S=zt.get(_,R.length),S.init(),R.push(S),ut.enabled===!0&&ut.isPresenting===!0){let ht=T.xr.getDepthSensingMesh();ht!==null&&Si(ht,I,-1/0,T.sortObjects)}Si(_,I,0,T.sortObjects),S.finish(),D!==null&&D.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(mt,It),xe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,xe&&Xt.addToRenderList(S,_),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ne===!0&&Ht.beginShadows();let H=E.state.shadowsArray;if(Vt.render(H,_,I),ne===!0&&Ht.endShadows(),(O&&w.hasRenderPass())===!1){let ht=S.opaque,yt=S.transmissive;if(E.setupLights(),I.isArrayCamera){let vt=I.cameras;if(yt.length>0)for(let Ut=0,$t=vt.length;Ut<$t;Ut++){let re=vt[Ut];Qa(ht,yt,_,re)}xe&&Xt.render(_);for(let Ut=0,$t=vt.length;Ut<$t;Ut++){let re=vt[Ut];rs(S,_,re,re.viewport)}}else yt.length>0&&Qa(ht,yt,_,I),xe&&Xt.render(_),rs(S,_,I)}nt!==null&&$===0&&(st.updateMultisampleRenderTarget(nt),st.updateRenderTargetMipmap(nt)),O&&w.end(T),_.isScene===!0&&_.onAfterRender(T,_,I),Dt.resetDefaultState(),N=-1,B=null,x.pop(),x.length>0?(E=x[x.length-1],st.setTextureUnits(E.state.textureUnits),ne===!0&&Ht.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,R.pop(),R.length>0?S=R[R.length-1]:S=null,D!==null&&D.renderEnd()};function Si(_,I,V,O){if(_.visible===!1)return;if(_.layers.test(I.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(I);else if(_.isLightProbeGrid)E.pushLightProbeGrid(_);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||_.intersectsFrustum(Qt)){O&&Ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(te);let ht=ct.update(_),yt=_.material;yt.visible&&S.push(_,ht,yt,V,Ne.z,null,I)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||_.intersectsFrustum(Qt))){let ht=ct.update(_),yt=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ne.copy(_.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ne.copy(ht.boundingSphere.center)),Ne.applyMatrix4(_.matrixWorld).applyMatrix4(te)),Array.isArray(yt)){let vt=ht.groups;for(let Ut=0,$t=vt.length;Ut<$t;Ut++){let re=vt[Ut],Ft=yt[re.materialIndex];Ft&&Ft.visible&&S.push(_,ht,Ft,V,Ne.z,re,I)}}else yt.visible&&S.push(_,ht,yt,V,Ne.z,null,I)}}let rt=_.children;for(let ht=0,yt=rt.length;ht<yt;ht++)Si(rt[ht],I,V,O)}function rs(_,I,V,O){let{opaque:H,transmissive:rt,transparent:ht}=_;E.setupLightsView(V),ne===!0&&Ht.setGlobalState(T.clippingPlanes,V),O&&y.viewport(J.copy(O)),H.length>0&&zs(H,I,V),rt.length>0&&zs(rt,I,V),ht.length>0&&zs(ht,I,V),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function Qa(_,I,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let Ft=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new Nn(1,1,{generateMipmaps:!0,type:Ft?mi:On,minFilter:Es,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let rt=E.state.transmissionRenderTarget[O.id],ht=O.viewport||J;rt.setSize(ht.z*T.transmissionResolutionScale,ht.w*T.transmissionResolutionScale);let yt=T.getRenderTarget(),vt=T.getActiveCubeFace(),Ut=T.getActiveMipmapLevel();T.setRenderTarget(rt),T.getClearColor(St),wt=T.getClearAlpha(),wt<1&&T.setClearColor(16777215,.5),T.clear(),xe&&Xt.render(V);let $t=T.toneMapping;T.toneMapping=fi;let re=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),ne===!0&&Ht.setGlobalState(T.clippingPlanes,O),zs(_,V,O),st.updateMultisampleRenderTarget(rt),st.updateRenderTargetMipmap(rt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let pe=0,ke=I.length;pe<ke;pe++){let Re=I[pe],{object:Te,geometry:Xe,material:pt,group:He}=Re;if(pt.side===Pi&&Te.layers.test(O.layers)){let ce=pt.side;pt.side=Cn,pt.needsUpdate=!0,Tn(Te,V,O,Xe,pt,He),pt.side=ce,pt.needsUpdate=!0,Ft=!0}}Ft===!0&&(st.updateMultisampleRenderTarget(rt),st.updateRenderTargetMipmap(rt))}T.setRenderTarget(yt,vt,Ut),T.setClearColor(St,wt),re!==void 0&&(O.viewport=re),T.toneMapping=$t}function zs(_,I,V){let O=I.isScene===!0?I.overrideMaterial:null;for(let H=0,rt=_.length;H<rt;H++){let ht=_[H],{object:yt,geometry:vt,group:Ut}=ht,$t=ht.material;$t.allowOverride===!0&&O!==null&&($t=O),yt.layers.test(V.layers)&&Tn(yt,I,V,vt,$t,Ut)}}function Tn(_,I,V,O,H,rt){D!==null&&H.isNodeMaterial&&D.setObject(_,H),_.onBeforeRender(T,I,V,O,H,rt),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),H.onBeforeRender(T,I,V,O,_,rt),H.transparent===!0&&H.side===Pi&&H.forceSinglePass===!1?(H.side=Cn,H.needsUpdate=!0,T.renderBufferDirect(V,I,O,H,_,rt),H.side=Ms,H.needsUpdate=!0,T.renderBufferDirect(V,I,O,H,_,rt),H.side=Pi):T.renderBufferDirect(V,I,O,H,_,rt),_.onAfterRender(T,I,V,O,H,rt)}function Ds(_,I,V){I.isScene!==!0&&(I=ze);let O=Q.get(_),H=E.state.lights,rt=E.state.shadowsArray,ht=H.state.version,yt=At.getParameters(_,H.state,rt,I,V,E.state.lightProbeGridArray),vt=At.getProgramCacheKey(yt),Ut=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let $t=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=_t.get(_.envMap||O.environment,$t),O.envMapRotation=O.environment!==null&&_.envMap===null?I.environmentRotation:_.envMapRotation,Ut===void 0&&(_.addEventListener("dispose",Ot),Ut=new Map,O.programs=Ut);let re=Ut.get(vt);if(re!==void 0){if(O.currentProgram===re&&O.lightsStateVersion===ht)return Ns(_,yt),re}else yt.uniforms=At.getUniforms(_),D!==null&&_.isNodeMaterial&&D.build(_,V,yt),_.onBeforeCompile(yt,T),re=At.acquireProgram(yt,vt),Ut.set(vt,re),O.uniforms=yt.uniforms;let Ft=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ft.clippingPlanes=Ht.uniform),Ns(_,yt),O.needsLights=ft(_),O.lightsStateVersion=ht,O.needsLights&&(Ft.ambientLightColor.value=H.state.ambient,Ft.lightProbe.value=H.state.probe,Ft.sunLights.value=H.state.sun,Ft.sunLightShadows.value=H.state.sunShadow,Ft.directionalLights.value=H.state.directional,Ft.directionalLightShadows.value=H.state.directionalShadow,Ft.spotLights.value=H.state.spot,Ft.spotLightShadows.value=H.state.spotShadow,Ft.rectAreaLights.value=H.state.rectArea,Ft.ltc_1.value=H.state.rectAreaLTC1,Ft.ltc_2.value=H.state.rectAreaLTC2,Ft.pointLights.value=H.state.point,Ft.pointLightShadows.value=H.state.pointShadow,Ft.hemisphereLights.value=H.state.hemi,Ft.sunShadowMatrix.value=H.state.sunShadowMatrix,Ft.sunShadowCascade.value=H.state.sunShadowCascade,Ft.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ft.spotLightMatrix.value=H.state.spotLightMatrix,Ft.spotLightMap.value=H.state.spotLightMap,Ft.pointShadowMatrix.value=H.state.pointShadowMatrix),O.lightProbeGrid=E.state.lightProbeGridArray.length>0,O.currentProgram=re,O.uniformsList=null,re}function ia(_){if(_.uniformsList===null){let I=_.currentProgram.getUniforms();_.uniformsList=Gr.seqWithValue(I.seq,_.uniforms)}return _.uniformsList}function Ns(_,I){let V=Q.get(_);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function to(_,I){if(_.length===0)return null;if(_.length===1)return _[0].texture!==null?_[0]:null;b.setFromMatrixPosition(I.matrixWorld);for(let V=0,O=_.length;V<O;V++){let H=_[V];if(H.texture!==null&&H.boundingBox.containsPoint(b))return H}return null}function Y(_,I,V,O,H){I.isScene!==!0&&(I=ze),st.resetTextureUnits();let rt=I.fog,ht=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,yt=nt===null?T.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:_e.workingColorSpace,vt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ut=_t.get(O.envMap||ht,vt),$t=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,re=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ft=!!V.morphAttributes.position,pe=!!V.morphAttributes.normal,ke=!!V.morphAttributes.color,Re=fi;O.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Re=T.toneMapping);let Te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Xe=Te!==void 0?Te.length:0,pt=Q.get(O),He=E.state.lights;if(ne===!0&&(se===!0||_!==B)){let Fe=_===B&&O.id===N;Ht.setState(O,_,Fe)}let ce=!1;O.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==He.state.version||pt.outputColorSpace!==yt||H.isBatchedMesh&&pt.batching===!1||!H.isBatchedMesh&&pt.batching===!0||H.isBatchedMesh&&pt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&pt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&pt.instancing===!1||!H.isInstancedMesh&&pt.instancing===!0||H.isSkinnedMesh&&pt.skinning===!1||!H.isSkinnedMesh&&pt.skinning===!0||H.isInstancedMesh&&pt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&pt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&pt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&pt.instancingMorph===!1&&H.morphTexture!==null||pt.envMap!==Ut||O.fog===!0&&pt.fog!==rt||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Ht.numPlanes||pt.numIntersection!==Ht.numIntersection)||pt.vertexAlphas!==$t||pt.vertexTangents!==re||pt.morphTargets!==Ft||pt.morphNormals!==pe||pt.morphColors!==ke||pt.toneMapping!==Re||pt.morphTargetsCount!==Xe||!!pt.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(ce=!0):(ce=!0,pt.__version=O.version);let xn=pt.currentProgram;ce===!0&&(xn=Ds(O,I,H),D&&O.isNodeMaterial&&D.onUpdateProgram(O,xn,pt));let kn=!1,Hn=!1,ar=!1,Le=xn.getUniforms(),Ke=pt.uniforms;if(y.useProgram(xn.program)&&(kn=!0,Hn=!0,ar=!0),O.id!==N&&(N=O.id,Hn=!0),pt.needsLights){let Fe=to(E.state.lightProbeGridArray,H);pt.lightProbeGrid!==Fe&&(pt.lightProbeGrid=Fe,Hn=!0)}if(kn||B!==_){y.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Le.setValue(q,"projectionMatrix",_.projectionMatrix),Le.setValue(q,"viewMatrix",_.matrixWorldInverse);let os=Le.map.cameraPosition;os!==void 0&&os.setValue(q,ve.setFromMatrixPosition(_.matrixWorld)),L.logarithmicDepthBuffer&&Le.setValue(q,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Le.setValue(q,"isOrthographic",_.isOrthographicCamera===!0),B!==_&&(B=_,Hn=!0,ar=!0)}if(pt.needsLights&&(He.state.sunShadowMap.length>0&&Le.setValue(q,"sunShadowMap",He.state.sunShadowMap,st),He.state.directionalShadowMap.length>0&&Le.setValue(q,"directionalShadowMap",He.state.directionalShadowMap,st),He.state.spotShadowMap.length>0&&Le.setValue(q,"spotShadowMap",He.state.spotShadowMap,st),He.state.pointShadowMap.length>0&&Le.setValue(q,"pointShadowMap",He.state.pointShadowMap,st)),H.isSkinnedMesh){Le.setOptional(q,H,"bindMatrix"),Le.setOptional(q,H,"bindMatrixInverse");let Fe=H.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Le.setValue(q,"boneTexture",Fe.boneTexture,st))}H.isBatchedMesh&&(Le.setOptional(q,H,"batchingTexture"),Le.setValue(q,"batchingTexture",H._matricesTexture,st),Le.setOptional(q,H,"batchingIdTexture"),Le.setValue(q,"batchingIdTexture",H._indirectTexture,st),Le.setOptional(q,H,"batchingColorTexture"),H._colorsTexture!==null&&Le.setValue(q,"batchingColorTexture",H._colorsTexture,st));let as=V.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&W.update(H,V,xn),(Hn||pt.receiveShadow!==H.receiveShadow)&&(pt.receiveShadow=H.receiveShadow,Le.setValue(q,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(Ke.envMapIntensity.value=I.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=sy()),Hn){if(Le.setValue(q,"toneMappingExposure",T.toneMappingExposure),pt.needsLights&&j(Ke,ar),rt&&O.fog===!0&&Bt.refreshFogUniforms(Ke,rt),Bt.refreshMaterialUniforms(Ke,O,et,K,E.state.transmissionRenderTarget[_.id]),pt.needsLights&&pt.lightProbeGrid){let Fe=pt.lightProbeGrid;Ke.probesSH.value=Fe.texture,Ke.probesMin.value.copy(Fe.boundingBox.min),Ke.probesMax.value.copy(Fe.boundingBox.max),Ke.probesResolution.value.copy(Fe.resolution)}Gr.upload(q,ia(pt),Ke,st)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Gr.upload(q,ia(pt),Ke,st),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Le.setValue(q,"center",H.center),Le.setValue(q,"modelViewMatrix",H.modelViewMatrix),Le.setValue(q,"normalMatrix",H.normalMatrix),Le.setValue(q,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){let Fe=O.uniformsGroups;for(let os=0,or=Fe.length;os<or;os++){let yd=Fe[os];k.update(yd,xn),k.bind(yd,xn)}}return xn}function j(_,I){_.ambientLightColor.needsUpdate=I,_.lightProbe.needsUpdate=I,_.sunLights.needsUpdate=I,_.sunLightShadows.needsUpdate=I,_.directionalLights.needsUpdate=I,_.directionalLightShadows.needsUpdate=I,_.pointLights.needsUpdate=I,_.pointLightShadows.needsUpdate=I,_.spotLights.needsUpdate=I,_.spotLightShadows.needsUpdate=I,_.rectAreaLights.needsUpdate=I,_.hemisphereLights.needsUpdate=I}function ft(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(_,I,V){let O=Q.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Q.get(_.texture).__webglTexture=I,Q.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,I){let V=Q.get(_);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(_,I=0,V=0){nt=_,X=I,$=V;let O=null,H=!1,rt=!1;if(_){let yt=Q.get(_);if(yt.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(q.FRAMEBUFFER,yt.__webglFramebuffer),J.copy(_.viewport),tt.copy(_.scissor),lt=_.scissorTest,y.viewport(J),y.scissor(tt),y.setScissorTest(lt),N=-1;return}else if(yt.__webglFramebuffer===void 0)st.setupRenderTarget(_);else if(yt.__hasExternalTextures)st.rebindTextures(_,Q.get(_.texture).__webglTexture,Q.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let $t=_.depthTexture;if(yt.__boundDepthTexture!==$t){if($t!==null&&Q.has($t)&&(_.width!==$t.image.width||_.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(_)}}let vt=_.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(rt=!0);let Ut=Q.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ut[I])?O=Ut[I][V]:O=Ut[I],H=!0):_.samples>0&&st.useMultisampledRTT(_)===!1?O=Q.get(_).__webglMultisampledFramebuffer:Array.isArray(Ut)?O=Ut[V]:O=Ut,J.copy(_.viewport),tt.copy(_.scissor),lt=_.scissorTest}else J.copy(Tt).multiplyScalar(et).floor(),tt.copy(Yt).multiplyScalar(et).floor(),lt=Se;if(V!==0&&(O=G),y.bindFramebuffer(q.FRAMEBUFFER,O)&&y.drawBuffers(_,O),y.viewport(J),y.scissor(tt),y.setScissorTest(lt),H){let yt=Q.get(_.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+I,yt.__webglTexture,V)}else if(rt){let yt=I;for(let vt=0;vt<_.textures.length;vt++){let Ut=Q.get(_.textures[vt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+vt,Ut.__webglTexture,V,yt)}}else if(_!==null&&V!==0){let yt=Q.get(_.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,yt.__webglTexture,V)}N=-1};function Et(_){let I=Q.get(_);return(I.__readFormat!==_.format||I.__readType!==_.type)&&(I.__readFormat=_.format,I.__readType=_.type,I.__formatReadable=L.textureFormatReadable(_.format),I.__typeReadable=L.textureTypeReadable(_.type)),I}this.readRenderTargetPixels=function(_,I,V,O,H,rt,ht,yt=0){if(!(_&&_.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Q.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt){y.bindFramebuffer(q.FRAMEBUFFER,vt);try{let Ut=_.textures[yt],$t=Ut.format,re=Ut.type;_.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+yt);let Ft=Et(Ut);if(Ft.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=_.width-O&&V>=0&&V<=_.height-H&&q.readPixels(I,V,O,H,Pt.convert($t),Pt.convert(re),rt)}finally{let Ut=nt!==null?Q.get(nt).__webglFramebuffer:null;y.bindFramebuffer(q.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(_,I,V,O,H,rt,ht,yt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Q.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt)if(I>=0&&I<=_.width-O&&V>=0&&V<=_.height-H){y.bindFramebuffer(q.FRAMEBUFFER,vt);let Ut=_.textures[yt],$t=Ut.format,re=Ut.type;_.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+yt);let Ft=Et(Ut);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,pe),q.bufferData(q.PIXEL_PACK_BUFFER,rt.byteLength,q.STREAM_READ),q.readPixels(I,V,O,H,Pt.convert($t),Pt.convert(re),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let ke=nt!==null?Q.get(nt).__webglFramebuffer:null;y.bindFramebuffer(q.FRAMEBUFFER,ke);let Re=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Ru(q,Re,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,pe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,rt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(pe),q.deleteSync(Re),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,I=null,V=0){let O=Math.pow(2,-V),H=Math.floor(_.image.width*O),rt=Math.floor(_.image.height*O),ht=I!==null?I.x:0,yt=I!==null?I.y:0;st.setTexture2D(_,0),q.copyTexSubImage2D(q.TEXTURE_2D,V,0,0,ht,yt,H,rt),y.unbindTexture()},this.copyTextureToTexture=function(_,I,V=null,O=null,H=0,rt=0){let ht,yt,vt,Ut,$t,re,Ft,pe,ke,Re=_.isCompressedTexture?_.mipmaps[rt]:_.image;if(V!==null)ht=V.max.x-V.min.x,yt=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Ut=V.min.x,$t=V.min.y,re=V.isBox3?V.min.z:0;else{let Ke=Math.pow(2,-H);ht=Math.floor(Re.width*Ke),yt=Math.floor(Re.height*Ke),_.isDataArrayTexture?vt=Re.depth:_.isData3DTexture?vt=Math.floor(Re.depth*Ke):vt=1,Ut=0,$t=0,re=0}O!==null?(Ft=O.x,pe=O.y,ke=O.z):(Ft=0,pe=0,ke=0);let Te=Pt.convert(I.format),Xe=Pt.convert(I.type),pt;I.isData3DTexture?(st.setTexture3D(I,0),pt=q.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(st.setTexture2DArray(I,0),pt=q.TEXTURE_2D_ARRAY):(st.setTexture2D(I,0),pt=q.TEXTURE_2D),y.activeTexture(q.TEXTURE0),y.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,I.flipY),y.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),y.pixelStorei(q.UNPACK_ALIGNMENT,I.unpackAlignment);let He=y.getParameter(q.UNPACK_ROW_LENGTH),ce=y.getParameter(q.UNPACK_IMAGE_HEIGHT),xn=y.getParameter(q.UNPACK_SKIP_PIXELS),kn=y.getParameter(q.UNPACK_SKIP_ROWS),Hn=y.getParameter(q.UNPACK_SKIP_IMAGES);y.pixelStorei(q.UNPACK_ROW_LENGTH,Re.width),y.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Re.height),y.pixelStorei(q.UNPACK_SKIP_PIXELS,Ut),y.pixelStorei(q.UNPACK_SKIP_ROWS,$t),y.pixelStorei(q.UNPACK_SKIP_IMAGES,re);let ar=_.isDataArrayTexture||_.isData3DTexture,Le=I.isDataArrayTexture||I.isData3DTexture;if(_.isDepthTexture){let Ke=Q.get(_),as=Q.get(I),Fe=Q.get(Ke.__renderTarget),os=Q.get(as.__renderTarget);y.bindFramebuffer(q.READ_FRAMEBUFFER,Fe.__webglFramebuffer),y.bindFramebuffer(q.DRAW_FRAMEBUFFER,os.__webglFramebuffer);for(let or=0;or<vt;or++)ar&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Q.get(_).__webglTexture,H,re+or),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Q.get(I).__webglTexture,rt,ke+or)),q.blitFramebuffer(Ut,$t,ht,yt,Ft,pe,ht,yt,q.DEPTH_BUFFER_BIT,q.NEAREST);y.bindFramebuffer(q.READ_FRAMEBUFFER,null),y.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(H!==0||_.isRenderTargetTexture||Q.has(_)){let Ke=Q.get(_),as=Q.get(I);y.bindFramebuffer(q.READ_FRAMEBUFFER,U),y.bindFramebuffer(q.DRAW_FRAMEBUFFER,z);for(let Fe=0;Fe<vt;Fe++)ar?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ke.__webglTexture,H,re+Fe):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ke.__webglTexture,H),Le?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,as.__webglTexture,rt,ke+Fe):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,as.__webglTexture,rt),H!==0?q.blitFramebuffer(Ut,$t,ht,yt,Ft,pe,ht,yt,q.COLOR_BUFFER_BIT,q.NEAREST):Le?q.copyTexSubImage3D(pt,rt,Ft,pe,ke+Fe,Ut,$t,ht,yt):q.copyTexSubImage2D(pt,rt,Ft,pe,Ut,$t,ht,yt);y.bindFramebuffer(q.READ_FRAMEBUFFER,null),y.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Le?_.isDataTexture||_.isData3DTexture?q.texSubImage3D(pt,rt,Ft,pe,ke,ht,yt,vt,Te,Xe,Re.data):I.isCompressedArrayTexture?q.compressedTexSubImage3D(pt,rt,Ft,pe,ke,ht,yt,vt,Te,Re.data):q.texSubImage3D(pt,rt,Ft,pe,ke,ht,yt,vt,Te,Xe,Re):_.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,rt,Ft,pe,ht,yt,Te,Xe,Re.data):_.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,rt,Ft,pe,Re.width,Re.height,Te,Re.data):q.texSubImage2D(q.TEXTURE_2D,rt,Ft,pe,ht,yt,Te,Xe,Re);y.pixelStorei(q.UNPACK_ROW_LENGTH,He),y.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ce),y.pixelStorei(q.UNPACK_SKIP_PIXELS,xn),y.pixelStorei(q.UNPACK_SKIP_ROWS,kn),y.pixelStorei(q.UNPACK_SKIP_IMAGES,Hn),rt===0&&I.generateMipmaps&&q.generateMipmap(pt),y.unbindTexture()},this.initRenderTarget=function(_){Q.get(_).__webglFramebuffer===void 0&&st.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?st.setTextureCube(_,0):_.isData3DTexture?st.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?st.setTexture2DArray(_,0):st.setTexture2D(_,0),y.unbindTexture()},this.resetState=function(){X=0,$=0,nt=null,y.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Ha=new F;function ti(i,t,e,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;Ha.copy(t),Ha[n]=0,Ha.normalize();let c=.5*a/(a+l),h=1-Ha.angleTo(i)/o;return Math.sign(Ha[e])===1?h*c:l/(a+l)+c+c*(1-h)}var $l=class i extends ue{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,M=new F,m=.5/a;for(let f=0,v=0;f<u.length;f+=3,v+=2)switch(o.fromArray(u,f),c.copy(o),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(o.x)+c.x*r,u[f+1]=h.y*Math.sign(o.y)+c.y*r,u[f+2]=h.z*Math.sign(o.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/g)){case 0:M.set(1,0,0),p[v+0]=ti(M,c,"z","y",r,n),p[v+1]=1-ti(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),p[v+0]=1-ti(M,c,"z","y",r,n),p[v+1]=1-ti(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),p[v+0]=1-ti(M,c,"x","z",r,t),p[v+1]=ti(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),p[v+0]=1-ti(M,c,"x","z",r,t),p[v+1]=1-ti(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),p[v+0]=1-ti(M,c,"x","y",r,t),p[v+1]=1-ti(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),p[v+0]=ti(M,c,"x","y",r,t),p[v+1]=1-ti(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Kl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new en,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}o.setIndex(u)}for(let h in r){let u=cf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let M=0;M<a[h].length;++M)p.push(a[h][M][d]);let g=cf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(g)}}}return o}function cf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new _n(a,e,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=o/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){let M=h.getComponent(d,g);l.setComponent(d+u,g,M)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}function jl(){return{matte:new we({vertexColors:!0,roughness:.84,metalness:0}),satin:new we({vertexColors:!0,roughness:.42,metalness:.05}),metal:new we({vertexColors:!0,roughness:.38,metalness:.55}),glass:new we({vertexColors:!0,roughness:.08,metalness:.1,transparent:!0,opacity:.55,depthWrite:!1}),glow:new Ee({vertexColors:!0,toneMapped:!1})}}function Ql(i){for(let t of Object.values(i))t.dispose()}var hf=new Map;function js(i,t){let e=hf.get(i);return e||(e=t(),hf.set(i,e)),e}var ry=.02;function C(i,t,e,n=0){let s=Math.min(n,i/2,t/2,e/2);return js(`box:${i}:${t}:${e}:${s}`,()=>s>=ry?new $l(i,t,e,1,s):new ue(i,t,e))}function Mt(i,t,e,n=16){return js(`cyl:${i}:${t}:${e}:${n}`,()=>new zr(i,t,e,n))}function Zt(i,t=12,e=8){return js(`sph:${i}:${t}:${e}`,()=>new Ws(i,t,e))}function Pn(i,t,e=8){return js(`cone:${i}:${t}:${e}`,()=>new Sa(i,t,e))}function Ge(i,t,e=Math.PI*2,n=8,s=24){return js(`torus:${i}:${t}:${e}:${n}:${s}`,()=>new wa(i,t,n,s,e))}function pf(i,t,e=16){return js(`capsule:${i}:${t}:${e}`,()=>new Ma(i,t,6,e))}function qe(i){return js(`dodeca:${i}`,()=>new Ea(i,0))}var ay=new ye,df=new Je,oy=new Un,uf=new F,ff=new F,Jl=new Jt;function ly(i,t,e){let n=i.index?i.toNonIndexed():i.clone();n.deleteAttribute("uv"),uf.set(t.x??0,t.y??0,t.z??0),df.setFromEuler(oy.set(t.rx??0,t.ry??0,t.rz??0)),ff.set(t.sx??1,t.sy??1,t.sz??1),n.applyMatrix4(ay.compose(uf,df,ff)),Jl.set(e);let s=n.getAttribute("position").count,r=new Float32Array(s*3);for(let a=0;a<s;a+=1)r[a*3]=Jl.r,r[a*3+1]=Jl.g,r[a*3+2]=Jl.b;return n.setAttribute("color",new _n(r,3)),n}var ie=class{constructor(){le(this,"groups",new Map);le(this,"frame",null)}add(t,e,n={},s="matte",r=!0){let a=`${s}|${r?1:0}`,l=this.groups.get(a);l||(l=[],this.groups.set(a,l));let o=ly(t,n,e);this.frame&&o.applyMatrix4(this.frame),l.push(o)}within(t,e){let n=this.frame,s=new ye().compose(new F(t.x??0,t.y??0,t.z??0),new Je().setFromEuler(new Un(t.rx??0,t.ry??0,t.rz??0)),new F(t.sx??1,t.sy??1,t.sz??1));this.frame=n?n.clone().multiply(s):s;try{e()}finally{this.frame=n}}build(){let t=[];for(let[e,n]of this.groups){let[s,r]=e.split("|"),a=Kl(n,!1);for(let l of n)l.dispose();a&&(a.computeBoundingSphere(),t.push({geometry:a,finish:s,shadow:r==="1"}))}return this.groups.clear(),t}};function Di(i,t,e=!0){return i.map(({geometry:n,finish:s,shadow:r})=>{let a=new kt(n,t[s]);return a.castShadow=r&&s!=="glass"&&s!=="glow",a.receiveShadow=e&&s!=="glow",a.matrixAutoUpdate=!1,a.updateMatrix(),a})}var Gt={x0:-6,x1:6,z0:-4.5,z1:4.5},Va=2.6,ei=.18;function Yn(i){return i?{wall:"#4d5466",wallLow:"#434a5b",trim:"#262a33",skirt:"#2b2f38",sky:"#1d2e5c",frame:"#2c303a",wood:"#4e3b2c",woodLight:"#5f4836",deskTop:"#6b5a4a",deskFrame:"#3a3f4b",chair:"#2f3442",seat:"#3d4456",pot:"#8a5a44",soil:"#3a2a20",leaf:"#4f8a5b",leafLight:"#6aa86f",metal:"#5d6470",dim:"#203048"}:{wall:"#f1ece4",wallLow:"#e6ddd0",trim:"#d9cfc1",skirt:"#e9e4dc",sky:"#bfe3ff",frame:"#e8e2d8",wood:"#a5784f",woodLight:"#bf9468",deskTop:"#e8dccb",deskFrame:"#9aa1ab",chair:"#4c5566",seat:"#5c677c",pot:"#c1785a",soil:"#5a4030",leaf:"#4f8a5b",leafLight:"#6aa86f",metal:"#9aa1ab",dim:"#203048"}}function Ga(i,t){let e=document.createElement("canvas");e.width=i,e.height=i,t(e.getContext("2d"));let n=new $i(e);return n.wrapS=Ti,n.wrapT=Ti,n.colorSpace=Ye,n.anisotropy=4,n}function cy(i,t){if(i==="wood")return Ga(512,n=>{n.fillStyle=t?"#76604b":"#c9a37c",n.fillRect(0,0,512,512);for(let s=0;s<8;s+=1){let r=s%2*128;for(let a=-1;a<3;a+=1){let l=(s*7+a*3)%5/5;n.fillStyle=t?`rgba(0,0,0,${.08+l*.08})`:`rgba(90,55,25,${.05+l*.07})`,n.fillRect(a*256+r+2,s*64+2,252,60)}}});if(i==="raised")return Ga(512,n=>{n.fillStyle=t?"#5a606c":"#c9ced6",n.fillRect(0,0,512,512);for(let s=0;s<4;s+=1)for(let r=0;r<4;r+=1)if(n.fillStyle=t?"#646b78":"#d6dbe2",n.fillRect(r*128+3,s*128+3,122,122),(s+r)%3===0){n.fillStyle=t?"#3e434d":"#9aa1ab";for(let a=0;a<8;a+=1)for(let l=0;l<8;l+=1)n.fillRect(r*128+14+l*13,s*128+14+a*13,5,5)}});if(i==="tile"||i==="stone")return Ga(512,n=>{n.fillStyle=i==="stone"?t?"#6d6a66":"#e4ded4":t?"#5d6470":"#dfe2e6",n.fillRect(0,0,512,512);let s=i==="stone"?256:128;for(let r=0;r<512/s;r+=1)for(let a=0;a<512/s;a+=1){let l=(r*5+a*3)%4/4;n.fillStyle=t?`rgba(255,255,255,${.02+l*.03})`:`rgba(0,0,0,${.02+l*.03})`,n.fillRect(a*s+2,r*s+2,s-4,s-4),i==="stone"&&(n.strokeStyle=t?"rgba(255,255,255,0.05)":"rgba(120,110,95,0.12)",n.beginPath(),n.moveTo(a*s+s*.2,r*s+s*(.3+l*.4)),n.bezierCurveTo(a*s+s*.5,r*s+s*.1,a*s+s*.6,r*s+s*.9,a*s+s*.9,r*s+s*.6),n.stroke())}});if(i==="carpet")return Ga(256,n=>{n.fillStyle=t?"#3c4456":"#c8cfdb",n.fillRect(0,0,256,256);for(let s=0;s<900;s+=1)n.fillStyle=t?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.04)",n.fillRect(s*97%256,s*61%256,2,2)});let e=i==="lawn";return Ga(256,n=>{n.fillStyle=e?t?"#2f4a3a":"#9cc49a":t?"#5a4a3a":"#c8b08a",n.fillRect(0,0,256,256);for(let s=0;s<700;s+=1){let r=s*13%3===0;n.fillStyle=r?t?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.18)":t?"rgba(0,0,0,0.12)":"rgba(80,60,30,0.1)",n.fillRect(s*89%256,s*47%256,2+s%3,2)}})}function Ni(i,t,e,n=4){let s=e.x1-e.x0,r=e.z1-e.z0,a=cy(i,t);a.repeat.set(s/n,r/n);let l=new ue(s,.24,r);l.translate((e.x0+e.x1)/2,-.12,(e.z0+e.z1)/2);let o=new we({map:a,roughness:i==="stone"||i==="tile"?.55:.85}),c=new kt(l,o);return c.receiveShadow=!0,c.matrixAutoUpdate=!1,{mesh:c,dispose(){l.dispose(),o.dispose(),a.dispose()}}}function qr(i,t,e={},n){let s=Yn(t),r=Gt,a=r.x1-r.x0,l=r.z1-r.z0,o=e.wall??s.wall,c=e.low??s.wallLow,h=.95;i.add(C(a+.1,.12,l+.1),s.skirt,{y:-.3},"matte",!1),i.add(C(a,h,ei+.02),c,{y:h/2,z:r.z0-ei/2}),i.add(C(a,Va-h,ei),o,{y:h+(Va-h)/2,z:r.z0-ei/2}),i.add(C(ei+.02,h,l+ei),c,{x:r.x0-ei/2,y:h/2,z:-ei/2}),i.add(C(ei,Va-h,l+ei),o,{x:r.x0-ei/2,y:h+(Va-h)/2,z:-ei/2});for(let[u,d]of[[.06,.12],[h,.04],[Va-.02,.05]])i.add(C(a,d,.04),s.trim,{y:u,z:r.z0+.02},"satin",!1),i.add(C(.04,d,l),s.trim,{x:r.x0+.02,y:u},"satin",!1);if(n){i.add(C(n.width+.2,1.36,.06,.02),s.frame,{x:n.x,y:1.62,z:r.z0+.03},"satin",!1),i.add(C(n.width,1.14,.02),s.sky,{x:n.x,y:1.62,z:r.z0+.065},"glow",!1);let u=Math.max(2,Math.round(n.width/1.1));for(let d=1;d<u;d+=1)i.add(C(.06,1.16,.05),s.frame,{x:n.x-n.width/2+n.width/u*d,y:1.62,z:r.z0+.08},"satin",!1);i.add(C(n.width+.3,.05,.16,.015),s.trim,{x:n.x,y:.92,z:r.z0+.08},"satin",!1)}}function Qi(i,t,e,n,s=!1){let r=Yn(t);i.add(Mt(.21,.15,.38,18),r.pot,{x:e,y:.19,z:n},"satin"),i.add(Ge(.205,.02,Math.PI*2,6,18),r.pot,{x:e,y:.38,z:n,rx:Math.PI/2},"satin",!1),i.add(Mt(.19,.19,.02,16),r.soil,{x:e,y:.36,z:n},"matte",!1),s&&i.add(Mt(.02,.025,.7,6),"#5b4636",{x:e,y:.7,z:n},"matte");let a=s?1.05:.58;for(let[l,o,c,h,u]of[[0,0,0,.3,!1],[.14,.12,.05,.2,!0],[-.12,.16,-.06,.18,!0],[.02,.3,.02,.17,!1]])i.add(qe(h*(s?.9:1)),u?r.leafLight:r.leaf,{x:e+l,y:a+o,z:n+c,ry:l*7},"matte")}function tc(i,t,e,n,s=1.2){let r=Yn(t),a=.7,l=n-.75;i.add(C(s,.045,a,.015),r.deskTop,{x:e,y:.645,z:n},"satin");for(let o of[-1,1])i.add(C(.04,.62,a-.06,.01),r.deskFrame,{x:e+o*(s/2-.05),y:.31,z:n},"metal");return i.add(C(.22,.014,.14,.006),"#2a2d35",{x:e,y:.674,z:n+.2},"metal"),i.add(C(.04,.2,.03),"#5d6470",{x:e,y:.77,z:n+.22},"metal"),i.add(C(.64,.4,.035,.014),"#1d2027",{x:e,y:1,z:n+.2},"satin"),i.add(C(.38,.018,.13,.006),"#2a2d35",{x:e,y:.676,z:n-.12},"satin"),i.add(C(.46,.07,.44,.03),r.seat,{x:e,y:.29,z:l},"matte"),i.add(C(.44,.46,.06,.03),r.chair,{x:e,y:.62,z:l-.23,rx:-.08},"matte"),i.add(Mt(.025,.025,.2,10),"#5d6470",{x:e,y:.16,z:l},"metal"),i.add(Mt(.2,.22,.03,12),"#3a3f4b",{x:e,y:.03,z:l},"metal",!1),new F(e,1,n+.18)}var lS=C(.58,.34,.008);function un(i,t){let e=new ae;for(let n of Di(i.build(),t))e.add(n);return e}function In(i){i.traverse(t=>{t instanceof kt&&!t.userData.shared&&t.geometry.dispose()})}function Gh(i,t=0){let e=2166136261^t;for(let n of i)e=Math.imul(e^n.codePointAt(0),16777619);return(e>>>0)%10007/10007}var hy={x0:-14,x1:14,z0:-10,z1:11},gi={studio:{x:0,z:-5.5,top:0},library:{x:-9,z:-4.5,top:3.3},site:{x:9,z:-4.5,top:2.6},duty:{x:9,z:4.5,top:4.4},desk:{x:0,z:7.5,top:2.9}},ts=1.15,mf=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Yn(r),l=Ni("lawn",r,hy,6);t.add(l.mesh);let o=new ie,c=r?"#5d5a56":"#e4ded4";o.add(Mt(3.2,3.2,.04,40),c,{y:.02},"matte",!1);for(let T of Object.values(gi)){let P=Math.hypot(T.x,T.z);o.add(C(1.1,.035,P),c,{x:T.x/2,y:.018,z:T.z/2,ry:Math.atan2(T.x,T.z)},"matte",!1)}o.add(Mt(.9,1,.3,24),r?"#6f6b66":"#cfc8bc",{y:.15},"satin"),o.add(Mt(.75,.75,.04,24),r?"#2d4f73":"#7fb6d6",{y:.3},"glass",!1);for(let[T,P]of[[-3.5,-2.5],[3.5,-2.5],[-3.5,3],[3.5,3]])o.add(Mt(.05,.07,2.5,8),a.metal,{x:T,y:1.25,z:P},"metal"),o.add(Zt(.16,10,8),"#ffe2a8",{x:T,y:2.6,z:P},r?"glow":"satin",!1);for(let[T,P,D]of[[-13,-8.5,1],[-5,-9,.8],[5,-9,.9],[13,-8.5,1],[-13,0,.9],[13,0,1],[-12.5,9.5,1],[-5,10,.8],[5,10,.9],[12.5,9.5,1],[-4.5,2.2,.7],[4.5,2.2,.7],[-10,3.6,1.1],[-7.8,5.4,.85],[-10.6,6.2,.9]])o.add(Mt(.08*D,.11*D,.9*D,8),"#5b4636",{x:T,y:.45*D,z:P},"matte"),o.add(qe(.6*D),a.leaf,{x:T,y:1.15*D,z:P},"matte"),o.add(qe(.42*D),a.leafLight,{x:T+.25*D,y:1.45*D,z:P-.1},"matte");let h=r?"#5a6274":"#efe9df",u=r?"#3a3f4b":"#b8b2a8",d=r?"#1d2e5c":"#9fc9e6";{let{x:T,z:P}=gi.library;o.add(C(5.2,.3,3.6,.03),c,{x:T,y:.15,z:P},"matte"),o.add(C(4.6,2.2,2.8,.03),h,{x:T,y:1.4,z:P-.2},"satin");for(let D=0;D<6;D+=1)o.add(Mt(.13,.15,2.2,12),c,{x:T-2+D*.8,y:1.4,z:P+1.45},"satin");o.add(C(5,.25,3.3,.02),c,{x:T,y:2.62,z:P},"satin"),o.add(Pn(2.9,.75,4),u,{x:T,y:3.1,z:P,ry:Math.PI/4,sz:.62},"satin")}{let{x:T,z:P}=gi.site;o.add(C(5,.03,4.2),r?"#5a4a3a":"#c8b08a",{x:T,y:.02,z:P},"matte",!1);for(let[D,G,U,z]of[[0,-2.1,5,.04],[0,2.1,5,.04],[-2.5,0,.04,4.2],[2.5,0,.04,4.2]])o.add(C(U,.8,z),r?"#3c4c5e":"#7d97b0",{x:T+D,y:.4,z:P+G},"glass",!1);for(let[D,G,U,z]of[[-1.5,-.8,1.2,"#5b7db1"],[-.7,-.9,.8,"#4f8a5b"],[-1.4,.6,.6,"#e3dccb"],[-.5,.5,1.5,"#5b7db1"],[.4,.9,.5,"#9aa1ab"]])o.add(C(.6,U,.6,.02),z,{x:T+D,y:U/2,z:P+G},"satin");o.add(C(.14,3.6,.14),"#e0a13a",{x:T+1.6,y:1.8,z:P-1.2},"metal"),o.add(C(4,.12,.14),"#e0a13a",{x:T+.4,y:3.6,z:P-1.2},"metal"),o.add(Mt(.01,.01,1.4,4),"#2a2d35",{x:T-1.2,y:2.9,z:P-1.2},"metal",!1)}{let{x:T,z:P}=gi.duty;o.add(C(3.8,1.8,3,.04),h,{x:T,y:.9,z:P},"satin"),o.add(Pn(2.8,1,4),u,{x:T,y:2.3,z:P,ry:Math.PI/4,sz:.8},"satin"),o.add(C(1,3.6,1,.03),h,{x:T+1.2,y:1.8,z:P+.6},"satin"),o.add(Pn(.8,.8,4),u,{x:T+1.2,y:4,z:P+.6,ry:Math.PI/4},"satin"),o.add(Mt(.38,.38,.04,24),"#fbfaf7",{x:T+1.2,y:3,z:P+1.11,rx:Math.PI/2},"satin",!1),o.add(Ge(.38,.03,Math.PI*2,6,24),"#3b3b40",{x:T+1.2,y:3,z:P+1.13},"metal",!1),o.add(C(.6,1.2,.04),a.wood,{x:T-.5,y:.6,z:P+1.51},"satin",!1)}{let{x:T,z:P}=gi.desk;o.add(C(4,1.7,2.4,.04),h,{x:T,y:.85,z:P},"satin"),o.add(C(4.4,.14,2.8,.03),u,{x:T,y:1.77,z:P+.1},"satin"),o.add(C(1.6,1.3,.04),d,{x:T+.8,y:.75,z:P+1.21},"glass",!1),o.add(Mt(.04,.06,1.8,8),a.metal,{x:T-1.5,y:2.7,z:P},"metal")}o.add(C(4.8,.35,4.8,.04),c,{x:gi.studio.x,y:.17,z:gi.studio.z},"matte"),t.add(un(o,e));let p=new ae;t.add(p);let g=new Map,M=(T,P)=>{let D=new Ee({color:a.dim,toneMapped:!1});g.set(T,D);let G=new ue(1,1,1);for(let[U,z,X,$,nt,N]of P){let B=new kt(G,D);B.position.set(U,z,X),B.scale.set($,nt,N),t.add(B)}},m=gi;M("library",[[m.library.x-1.2,1.5,m.library.z+1.21,.7,1,.03],[m.library.x,1.5,m.library.z+1.21,.7,1,.03],[m.library.x+1.2,1.5,m.library.z+1.21,.7,1,.03]]),M("site",[[m.site.x+.4,3.75,m.site.z-1.2,.18,.18,.18]]),M("duty",[[m.duty.x-.5,1.2,m.duty.z+1.52,.9,.6,.03],[m.duty.x+.9,1,m.duty.z-1.52,.9,.6,.03]]),M("desk",[[m.desk.x-1,1,m.desk.z+1.22,1,.6,.03],[m.desk.x-1.5,3.65,m.desk.z,.12,.12,.12]]);let f=new Ee({color:a.dim,toneMapped:!1});g.set("studio",f);let v=new we({color:"#25252a",roughness:.5}),A=new kt(new ue(.04,.22,.01).translate(0,.1,0),v),b=new kt(new ue(.03,.32,.01).translate(0,.15,0),v);A.position.set(m.duty.x+1.2,3,m.duty.z+1.16),b.position.set(m.duty.x+1.2,3,m.duty.z+1.17),t.add(A,b);let S=new Ee({visible:!1});for(let[T,P]of Object.entries(gi)){let D=new kt(new ue(5.2,T==="studio"?8:P.top+.4,4.2),S);D.position.set(P.x,(T==="studio"?8:P.top+.4)/2,P.z),t.add(D),i.pickable(D,`place:${T}`)}let E=0,R=null,x=T=>{if(T===E)return;E=T;for(let z of[...p.children])z.removeFromParent(),z instanceof kt&&z.material===f?z.geometry.dispose():In(z);let P=new ie,{x:D,z:G}=m.studio;for(let z=0;z<T;z+=1){let X=.35+z*ts;P.add(C(4,ts-.08,4,.03),h,{x:D,y:X+ts/2,z:G},"satin"),P.add(C(4.1,.08,4.1,.02),a.trim,{x:D,y:X+ts-.04,z:G},"satin",!1)}P.add(C(4.3,.2,4.3,.03),u,{x:D,y:.35+T*ts+.1,z:G},"satin"),P.add(Mt(.04,.05,1.2,8),a.metal,{x:D+1.5,y:.35+T*ts+.8,z:G-1.5},"metal"),p.add(un(P,e));let U=new ue(1,1,1);for(let z=0;z<T;z+=1){let X=.35+z*ts+ts/2;for(let[$,nt,N,B]of[[D,G+2.01,3.4,.03],[D+2.01,G,.03,3.4]]){let J=new kt(U,f);J.position.set($,X,nt),J.scale.set(N,.45,B),J.userData.level=z,p.add(J)}}};x(1);let w=T=>T==="studio"?.35+E*ts+1:m[T].top+.5;return{frame:{min:{x:-12.5,y:0,z:-8.5},max:{x:12.5,y:4,z:9.5},polar:.95,azimuth:.55},lamps:[{x:-3.5,y:2.6,z:-2.5},{x:3.5,y:2.6,z:-2.5},{x:-3.5,y:2.6,z:3},{x:3.5,y:2.6,z:3}],update({model:T,t:P}){R=T,x(Math.max(1,Math.min(6,T.floors)));let D={};for(let G of Object.keys(gi)){let U=T.spots[G];D[G]={at:{x:m[G].x,y:w(G),z:m[G].z},title:P(`places.${G}.title`),detail:U.detail,...U.alert?{tone:"alert"}:U.busy?{tone:"busy"}:{},pick:`place:${G}`}}return{people:[],labels:D}},tick(T){let P=new Date;b.rotation.z=-((P.getMinutes()+P.getSeconds()/60)/60)*Math.PI*2,A.rotation.z=-((P.getHours()%12+P.getMinutes()/60)/12)*Math.PI*2;for(let[D,G]of g){let U=R?.spots[D],z=s?1:.85+Math.sin(T*(D==="site"||D==="desk"?5:1.5))*.15;U?.alert?G.color.set("#f2b33d").multiplyScalar(z):U?.busy?G.color.set(r?"#ffd27a":"#ffcf6a").multiplyScalar(z):G.color.set(r?"#2a3550":"#7d8ea3")}return!1},target(T){let P=T.startsWith("place:")?T.slice(6):null;return!P||!(P in gi)?null:{x:m[P].x,y:P==="studio"?1.6:1,z:m[P].z}},dispose(){l.dispose();for(let T of[...t.children])In(T);for(let T of g.values())T.dispose();v.dispose(),S.dispose()}}};var dy={lead:{shirt:"#2f5d9e",pants:"#2b3140",skin:"#f1c7a5",hair:"#2b211c",hairStyle:"short",accessory:"badge"},legal:{shirt:"#3e3f55",pants:"#22232c",skin:"#efc6a6",hair:"#1e1a18",hairStyle:"bun",accessory:"tie"},teacher:{shirt:"#8a8d3b",pants:"#3b3a30",skin:"#d39b78",hair:"#4a4a4a",hairStyle:"short",accessory:"glasses"}},gf=["#3f88c5","#d1495b","#66a182","#edae49","#8f6593","#00798c","#e76f51"],xf=["#2b211c","#6b3e26","#a0522d","#1b1b1b","#c19a6b"],_f=["short","long","bun","spiky"],yf=["none","glasses","scarf","cap"];function uy(i){let t=2166136261;for(let e of i)t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0}function Ui(i){let t=dy[i];if(t)return t;let e=uy(i);return{shirt:gf[e%gf.length],pants:"#30343e",skin:["#f1c7a5","#d8a483","#c99272","#e9b896"][(e>>3)%4],hair:xf[(e>>5)%xf.length],hairStyle:_f[(e>>7)%_f.length],accessory:yf[(e>>9)%yf.length]}}var it={x0:-6,x1:6,z0:-4.5,z1:4.5,height:2.6},ec=[0,-1.8,1.8,-3.6,3.6],Wh=ec.length,vf=-2.2,es={width:1.2,depth:.7},Fi=-2.95;function Yr(i){return{x:ec[i%ec.length],z:vf}}function Wa(i){let{x:t}=Yr(i);return{x:t,z:Fi,face:{x:t,z:vf+2},sit:!0}}var fn={x0:-6,x1:-5.6,z0:-2,z1:-.2},bf=[-1.6,-1.1,-.6].map(i=>({x:-5.15,z:i,face:{x:-7,z:i},sit:!1})),ni={x:-5.92,z0:.4,z1:1.9},Mf={x:-5,z:1.15,face:{x:-7,z:1.15},sit:!1},pn={x0:5.25,x1:5.9,z0:-4.3,z1:-3.3},mn={x0:5.35,x1:5.9,z0:-3.1,z1:-1.7},Sf=[{x:4.95,z:-2.05,face:{x:7,z:-2.05},sit:!1}],fe={x:4.4,z:-2.4,door:{x0:4.55,x1:5.2}},Ef=[{x:4.95,z:-2.75,face:{x:7,z:-2.75},sit:!1},{x:4.75,z:-3.65,face:{x:7,z:-3.65},sit:!1}],wf={x:4.85,z:-1.9,face:{x:3.2,z:1.5},sit:!1},Wt={x:1.6,z:1.5,radius:.85},Zr=Array.from({length:6},(i,t)=>{let e=t/6*Math.PI*2+Math.PI/6;return{x:Wt.x+Math.cos(e)*1.4,z:Wt.z+Math.sin(e)*1.4,face:{x:Wt.x,z:Wt.z},sit:!0}}),De={x0:-5.75,x1:-5.05,z0:2.3,z1:4.1},fy=[2.8,3.6].map(i=>({x:-4.8,z:i,face:{x:0,z:i},sit:!0})),gn={x0:-3.3,x1:-1.9,z0:3.95,z1:4.45},py={x:-2.6,z:3.35,face:{x:-2.6,z:6},sit:!1},Zn={x:5.1,z:3.3},my={x:4.5,z:3.3,face:{x:7,z:3.3},sit:!1},Xh=[{x:-5.5,z:-4},{x:5.45,z:4.05},{x:-.6,z:4.1},{x:4.05,z:-4.05}],Oi={x0:.7,x1:2.3,z0:3.9,z1:4.42},nc=[-.9,.9].map(i=>({x:i,z:-3.85,face:{x:i,z:-7},sit:!1})),Sn={x0:-5.1,x1:-4.4,z0:-4.4,z1:-3.85},qh={x:-4.75,z:-3.25,face:{x:-4.75,z:-6},sit:!1},de={x:it.x1,z0:.6,z1:1.8},$r={x:it.x1+.9,z:(de.z0+de.z1)/2,face:{x:it.x1+4,z:(de.z0+de.z1)/2},sit:!1},Xa=[py,my,...fy,nc[1]];function Tf(){let i=ec.map((e,n)=>{let{x:s,z:r}=Yr(n);return{x0:s-es.width/2,x1:s+es.width/2,z0:r-es.depth/2,z1:r+es.depth/2}}),t=Xh.map(({x:e,z:n})=>({x0:e-.25,x1:e+.25,z0:n-.25,z1:n+.25}));return[...i,fn,pn,mn,{x0:fe.x-.04,x1:fe.x+.04,z0:it.z0,z1:fe.z},{x0:fe.x-.04,x1:fe.door.x0,z0:fe.z-.04,z1:fe.z+.04},{x0:Wt.x-Wt.radius,x1:Wt.x+Wt.radius,z0:Wt.z-Wt.radius,z1:Wt.z+Wt.radius},De,gn,Sn,{x0:Zn.x-.2,x1:Zn.x+.2,z0:Zn.z-.2,z1:Zn.z+.2},Oi,...t]}var Qs=.2,ic=.18,ii=class{constructor(t,e=it){le(this,"columns");le(this,"rows");le(this,"blocked");le(this,"bounds");this.bounds={x0:e.x0,x1:e.x1,z0:e.z0,z1:e.z1},this.columns=Math.round((e.x1-e.x0)/Qs),this.rows=Math.round((e.z1-e.z0)/Qs),this.blocked=new Uint8Array(this.columns*this.rows);for(let n=0;n<this.rows;n+=1)for(let s=0;s<this.columns;s+=1){let{x:r,z:a}=this.center(s,n),l=r<e.x0+.25||r>e.x1-.15||a<e.z0+.25||a>e.z1-.15,o=t.some(c=>r>c.x0-ic&&r<c.x1+ic&&a>c.z0-ic&&a<c.z1+ic);this.blocked[n*this.columns+s]=l||o?1:0}}center(t,e){return{x:this.bounds.x0+(t+.5)*Qs,z:this.bounds.z0+(e+.5)*Qs}}cell(t){let e=Math.min(this.columns-1,Math.max(0,Math.floor((t.x-this.bounds.x0)/Qs))),n=Math.min(this.rows-1,Math.max(0,Math.floor((t.z-this.bounds.z0)/Qs)));return[e,n]}isBlocked(t,e){return t<0||e<0||t>=this.columns||e>=this.rows?!0:this.blocked[e*this.columns+t]===1}nearestFree(t){let[e,n]=this.cell(t);if(!this.isBlocked(e,n))return[e,n];for(let s=1;s<12;s+=1){let r=null,a=1/0;for(let l=-s;l<=s;l+=1)for(let o=-s;o<=s;o+=1){if(Math.max(Math.abs(o),Math.abs(l))!==s||this.isBlocked(e+o,n+l))continue;let c=this.center(e+o,n+l),h=(c.x-t.x)**2+(c.z-t.z)**2;h<a&&(a=h,r=[e+o,n+l])}if(r)return r}return[e,n]}clear(t,e){let n=Math.ceil(Math.hypot(e.x-t.x,e.z-t.z)/(Qs/2));for(let s=1;s<n;s+=1){let r=s/n,[a,l]=this.cell({x:t.x+(e.x-t.x)*r,z:t.z+(e.z-t.z)*r});if(this.isBlocked(a,l))return!1}return!0}path(t,e){if(this.clear(t,e))return[e];let[n,s]=this.nearestFree(t),[r,a]=this.nearestFree(e),l=this.columns*this.rows,o=s*this.columns+n,c=a*this.columns+r,h=new Float32Array(l).fill(1/0),u=new Int32Array(l).fill(-1),d=new Uint8Array(l),p=[o],g=new Float32Array(l).fill(1/0),M=S=>{let E=Math.abs(S%this.columns-r),R=Math.abs(Math.floor(S/this.columns)-a);return Math.max(E,R)+(Math.SQRT2-1)*Math.min(E,R)};for(h[o]=0,g[o]=M(o);p.length>0;){let S=0;for(let w=1;w<p.length;w+=1)g[p[w]]<g[p[S]]&&(S=w);let E=p[S];if(p[S]=p[p.length-1],p.pop(),E===c)break;if(d[E])continue;d[E]=1;let R=E%this.columns,x=Math.floor(E/this.columns);for(let w=-1;w<=1;w+=1)for(let T=-1;T<=1;T+=1){if(!T&&!w)continue;let P=R+T,D=x+w;if(this.isBlocked(P,D)||T&&w&&(this.isBlocked(R+T,x)||this.isBlocked(R,x+w)))continue;let G=D*this.columns+P,U=h[E]+(T&&w?Math.SQRT2:1);U<h[G]&&(h[G]=U,u[G]=E,g[G]=U+M(G),p.push(G))}}if(u[c]===-1&&c!==o)return[e];let m=[];for(let S=c;S!==-1&&S!==o;S=u[S])m.push(this.center(S%this.columns,Math.floor(S/this.columns)));m.reverse();let f=[...m,e],v=[],A=t,b=0;for(;b<f.length;){let S=b;for(let E=f.length-1;E>b;E-=1)if(this.clear(A,f[E])){S=E;break}A=f[S],v.push(A),b=S+1}return v}};var ge={x:0,z:-2.3,width:3.4},$n={x:-3.6,z:2.6},As={z:-1,length:3.2},Rs={x:4.6,z:4.4},tr={x:ge.x,z:ge.z-.75,face:{x:ge.x,z:6},sit:!0},gy=i=>({x:ge.x-1+i*1,z:ge.z+.85,face:{x:ge.x-1+i*1,z:-9},sit:!1}),xy=i=>({x:$n.x-1.1+i*.75,z:$n.z-.1,face:{x:$n.x-1.1+i*.75,z:-9},sit:!0}),Af=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Yn(r),l=Ni("stone",r,Gt,2.4);t.add(l.mesh);let o=new ie;qr(o,r,{wall:r?"#4b5163":"#f3efe8",low:r?"#40465a":"#e5ddd0"},{x:3.2,width:3.2}),o.add(C(ge.width,1.05,.5,.04),a.wood,{x:ge.x,y:.525,z:ge.z+.1},"satin"),o.add(C(ge.width+.1,.05,.62,.015),a.deskTop,{x:ge.x,y:1.07,z:ge.z+.1},"satin"),o.add(C(ge.width-.2,.7,.04),a.woodLight,{x:ge.x,y:.45,z:ge.z+.37},"satin",!1),o.add(C(.64,.4,.035,.014),"#1d2027",{x:ge.x+.6,y:1.32,z:ge.z},"satin"),o.add(C(.5,.04,.35,.01),a.metal,{x:ge.x-1.2,y:1.11,z:ge.z+.1},"metal"),o.add(C(.46,.07,.44,.03),a.seat,{x:tr.x,y:.29,z:tr.z},"matte"),o.add(C(.44,.46,.06,.03),a.chair,{x:tr.x,y:.62,z:tr.z-.23},"matte"),o.add(Mt(.025,.025,.2,10),"#5d6470",{x:tr.x,y:.16,z:tr.z},"metal"),o.add(C(2,.5,.05,.02),r?"#2b2f38":"#e9e4dc",{x:ge.x-.4,y:1.95,z:Gt.z0+.03},"satin",!1),o.add(C(1.8,.08,.02),n.accent,{x:ge.x-.4,y:1.95,z:Gt.z0+.06},"glow",!1),o.add(C(.04,1.3,As.length+.08,.012),"#aeb5bf",{x:Gt.x0+.04,y:1.55,z:As.z},"metal",!1),o.add(C(.02,1.2,As.length),r?"#26303a":"#fcfcfa",{x:Gt.x0+.07,y:1.55,z:As.z},"satin",!1),o.add(C(3.2,.08,.5,.03),a.seat,{x:$n.x,y:.45,z:$n.z},"matte"),o.add(C(3.2,.5,.08,.03),a.seat,{x:$n.x,y:.72,z:$n.z+.24},"matte");for(let f of[-1.45,0,1.45])o.add(C(.06,.45,.4),a.metal,{x:$n.x+f,y:.22,z:$n.z},"metal",!1);o.add(C(.08,2.3,.08),a.metal,{x:Rs.x-.8,y:1.15,z:Rs.z},"metal"),o.add(C(.08,2.3,.08),a.metal,{x:Rs.x+.8,y:1.15,z:Rs.z},"metal"),o.add(C(1.68,.1,.1),a.metal,{x:Rs.x,y:2.3,z:Rs.z},"metal"),Qi(o,r,-5.4,4,!0),Qi(o,r,1.9,-3.9),t.add(un(o,e));let c=new we({color:"#0e1420",emissive:a.dim,emissiveIntensity:.35,roughness:.3}),h=new kt(C(.58,.34,.008),c);h.userData.shared=!0,h.position.set(ge.x+.6,1.32,ge.z-.02),h.rotation.y=Math.PI,t.add(h);let u=new ae;t.add(u);let d=new kt(new ue(ge.width,1.1,.6),new Ee({visible:!1}));d.position.set(ge.x,.55,ge.z+.1),t.add(d),i.pickable(d,"route:settings");let p=new kt(new ue(.1,1.3,As.length),new Ee({visible:!1}));p.position.set(Gt.x0+.06,1.55,As.z),t.add(p),i.pickable(p,"route:settings");let g=-1,M=!1,m=!1;return{frame:{min:{x:Gt.x0,y:0,z:Gt.z0},max:{x:Gt.x1,y:2.5,z:Gt.z1},polar:.98,azimuth:.62},lamps:[{x:0,y:2.2,z:-1.6},{x:-3.6,y:2.2,z:2.2},{x:3.2,y:2.2,z:2}],floor:{grid:new ii([{x0:ge.x-ge.width/2,x1:ge.x+ge.width/2,z0:ge.z-.2,z1:ge.z+.4},{x0:$n.x-1.6,x1:$n.x+1.6,z0:$n.z,z1:$n.z+.3}]),door:{x:Rs.x,z:Rs.z-.2}},update({model:f,t:v}){M=f.enabled,m=f.error;let A=[];f.enabled&&A.push({id:"reception",name:v("places.desk.receptionist"),state:f.error?"failed":f.pairing?"waiting":f.outgoing>0?"working":"idle",stateLabel:f.error?v("places.desk.error"):f.pairing?v("places.desk.pairing"):f.outgoing>0?v("places.desk.sending",{count:f.outgoing}):f.running?v("places.desk.open"):v("places.desk.starting"),look:Ui("legal"),place:tr,action:f.error?"slump":f.pairing?"raise":f.outgoing>0?"talk":"rest",...f.pairing?{bubble:"\u2026"}:f.error?{bubble:"!"}:{},pick:"route:settings"});let b=0,S=0;for(let R of f.phones){if(!R.online&&!R.recent)continue;let x=R.recent!==null&&b<3;A.push({id:`phone-${R.id}`,name:R.name,state:x?"working":"idle",stateLabel:v(x?`places.desk.action.${R.recent}`:"places.desk.waiting"),look:Ui(`phone:${R.id}`),place:x?gy(b++):xy(S++%4),action:x?"talk":"rest",pick:"route:settings"})}if(g!==Math.min(4,f.outgoing)){g=Math.min(4,f.outgoing);for(let x of[...u.children])x.removeFromParent(),In(x);let R=new ie;for(let x=0;x<g;x+=1)R.add(C(.3,.14,.22,.015),"#c9a47a",{x:ge.x-1.2+x%2*.05,y:1.2+x*.15,z:ge.z+.1,ry:x*.3},"matte"),R.add(C(.31,.02,.05),n.accent,{x:ge.x-1.2+x%2*.05,y:1.2+x*.15+.07,z:ge.z+.1,ry:x*.3},"satin",!1);g>0&&u.add(un(R,e))}let E={};return f.phones.slice(0,6).forEach((R,x)=>{E[`badge-${R.id}`]={at:{x:Gt.x0+.1,y:2.05-x*.2,z:As.z},title:R.name,detail:R.online?v("places.desk.online"):v("places.desk.offline"),...R.online?{tone:"busy"}:{},pick:"route:settings"}}),f.phones.length===0&&(E.none={at:{x:Gt.x0+.1,y:1.7,z:As.z},title:v("places.desk.noPhones"),pick:"route:settings"}),f.enabled||(E.closed={at:{x:ge.x,y:1.5,z:ge.z},title:v("places.desk.closed"),detail:v("places.desk.closedHint"),pick:"route:settings"}),{people:A,labels:E}},tick(f){return c.emissive.set(m?"#8a2b24":M?r?"#3d7bd9":"#4b8fe6":a.dim),c.emissiveIntensity=M?.75+(s?0:Math.sin(f*2)*.05):.2,!1},dispose(){l.dispose();for(let f of[...t.children])In(f);c.dispose();for(let f of[d,p])f.material.dispose()}}};var si=i=>({x:-4.2+i%4*2.8,z:i<4?-1.5:1.6}),xi={x:-2.4,y:1.75},qa={x:2.2,width:3.2},_y=i=>{let{x:t,z:e}=si(i);return{x:t,z:e-.75,face:{x:t,z:e+2},sit:!0}},yy=i=>{let{x:t,z:e}=si(i);return{x:t+.85,z:e-.6,face:{x:xi.x,z:-9},sit:!1}},vy={running:"type",soon:"rest",idle:"rest",failed:"slump",done:"rest",off:"rest"},Rf=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Yn(r),l=Ni("carpet",r,Gt,2);t.add(l.mesh);let o=new ie;qr(o,r),o.add(Mt(.55,.55,.05,40),"#fbfaf7",{x:xi.x,y:xi.y,z:Gt.z0+.05,rx:Math.PI/2},"satin",!1),o.add(Ge(.55,.04,Math.PI*2,6,40),"#3b3b40",{x:xi.x,y:xi.y,z:Gt.z0+.07},"metal",!1);for(let f=0;f<12;f+=1){let v=f/12*Math.PI*2;o.add(C(.03,f%3===0?.1:.06,.01),"#3b3b40",{x:xi.x+Math.sin(v)*.44,y:xi.y+Math.cos(v)*.44,z:Gt.z0+.08,rz:-v},"matte",!1)}o.add(C(qa.width+.08,1.3,.04,.012),"#aeb5bf",{x:qa.x,y:1.65,z:Gt.z0+.03},"metal",!1),o.add(C(qa.width,1.2,.02),r?"#26303a":"#fcfcfa",{x:qa.x,y:1.65,z:Gt.z0+.055},"satin",!1);let c=Array.from({length:8},(f,v)=>tc(o,r,si(v).x,si(v).z));o.add(C(1.2,.85,.5,.02),a.wood,{x:-5,y:.42,z:3.9},"satin"),o.add(C(.3,.36,.26,.03),"#2b2e36",{x:-5.2,y:1.03,z:3.9},"metal");for(let f of[.1,.25])o.add(Mt(.045,.04,.1,14),"#fbfaf7",{x:-5+f,y:.9,z:3.9},"satin",!1);Qi(o,r,5.4,3.9,!0),Qi(o,r,5.5,-4),t.add(un(o,e));let h=new we({color:"#25252a",roughness:.5}),u=new ue(.05,.3,.015).translate(0,.13,0),d=new ue(.035,.45,.015).translate(0,.2,0),p=new kt(u,h),g=new kt(d,h);p.position.set(xi.x,xi.y,Gt.z0+.1),g.position.set(xi.x,xi.y,Gt.z0+.11),t.add(p,g);let M=c.map(f=>{let v=new we({color:"#0e1420",emissive:a.dim,emissiveIntensity:.3,roughness:.3}),A=new kt(C(.58,.34,.008),v);return A.userData.shared=!0,A.position.copy(f),t.add(A),v});for(let f=0;f<8;f+=1){let v=new kt(new ue(1.2,1.1,1.5),new Ee({visible:!1}));v.position.set(si(f).x,.55,si(f).z-.35),t.add(v),i.pickable(v,"route:schedules")}let m=[];return{frame:{min:{x:Gt.x0,y:0,z:Gt.z0},max:{x:Gt.x1,y:2.4,z:Gt.z1},polar:.98,azimuth:.62},lamps:[{x:-2.8,y:2.2,z:-1.6},{x:2.8,y:2.2,z:-1.6},{x:-2.8,y:2.2,z:1.6},{x:2.8,y:2.2,z:1.6}],floor:{grid:new ii([...Array.from({length:8},(f,v)=>({x0:si(v).x-.6,x1:si(v).x+.6,z0:si(v).z-.35,z1:si(v).z+.35})),{x0:-5.6,x1:-4.4,z0:3.65,z1:4.15}]),door:{x:5.2,z:4.2}},update({model:f,t:v}){m=f.officers;let A=m.flatMap((S,E)=>S.state==="off"?[]:[{id:S.id,name:S.title||v("places.duty.untitled"),state:S.state==="running"?"working":S.state==="failed"?"failed":S.state==="done"?"done":S.state==="soon"?"waiting":"idle",stateLabel:v(`places.duty.state.${S.state}`),look:Ui(`schedule:${S.id}`),place:S.state==="soon"?yy(E):_y(E),action:vy[S.state],...S.state==="failed"?{bubble:"!"}:S.state==="done"?{bubble:"\u2713"}:{},pick:"route:schedules"}]),b={};return m.forEach((S,E)=>{S.state==="off"&&(b[`off-${S.id}`]={at:{x:si(E).x,y:1.3,z:si(E).z},title:S.title||v("places.duty.untitled"),detail:v("places.duty.state.off"),pick:"route:schedules"})}),f.upcoming.slice(0,4).forEach((S,E)=>{let R=new Date(S.at),x=Number.isNaN(R.getTime())?S.at:R.toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});b[`next-${S.id}`]={at:{x:qa.x,y:2.15-E*.28,z:Gt.z0+.1},title:x,detail:S.title,pick:"route:schedules"}}),m.length===0&&(b.empty={at:{x:0,y:1.3,z:0},title:v("places.duty.empty"),pick:"route:schedules"}),f.more>0&&(b.more={at:{x:4.6,y:1,z:3.2},title:v("places.duty.more",{count:f.more})}),{people:A,labels:b}},tick(f){let v=new Date;return g.rotation.z=-((v.getMinutes()+v.getSeconds()/60)/60)*Math.PI*2,p.rotation.z=-((v.getHours()%12+v.getMinutes()/60)/12)*Math.PI*2,M.forEach((A,b)=>{let S=m[b],E=S?.state==="running";A.emissive.set(E?r?"#3d7bd9":"#4b8fe6":S?.state==="failed"?"#8a2b24":a.dim),A.emissiveIntensity=E?.9+(s?0:Math.sin(f*7+b)*.08):S&&S.state!=="off"?.45:.15}),!1},dispose(){l.dispose();for(let f of[...t.children])In(f);h.dispose();for(let f of M)f.dispose();t.traverse(f=>{f instanceof kt&&f.material instanceof Ee&&!f.material.visible&&f.material.dispose()})}}};var Bi=1.9,Ln=2.2,er=.42,Zh=4,sc=.52,$h=[2,1,3,0],ki=i=>-4.6+i*2.3,_i=Gt.z0+er/2+.04,Oe={x:Gt.x0+.24,z0:-2.6,z1:.6},ri=[{x:-1.3,z:.9},{x:2.1,z:.9}],yi={x:3.9,z:3.3},rn={x:1.9,z:3.5},vi={x:5.3,z:1.6},Kh={pdf:"#b5523b",word:"#3d6fa5",sheet:"#4f8a5b",slides:"#e0a13a",web:"#7b5ea7",text:"#c06c84",image:"#2f4858",other:"#8a8d3b"},Pf=i=>({x:ki(i),z:_i+.85,face:{x:ki(i),z:-9},sit:!1}),If={x:Oe.x+.75,z:(Oe.z0+Oe.z1)/2,face:{x:-9,z:(Oe.z0+Oe.z1)/2},sit:!1},by={x:ri[0].x-.5,z:ri[0].z-.72,face:{x:ri[0].x-.5,z:5},sit:!0},My={x:yi.x,z:yi.z-.75,face:{x:yi.x,z:6},sit:!0},Sy={x:rn.x,z:rn.z-.65,face:{x:rn.x,z:6},sit:!1},Ey={x:vi.x-.7,z:vi.z,face:{x:9,z:vi.z},sit:!1},Lf=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Yn(r),l=Ni("wood",r,Gt,3);t.add(l.mesh);let o=new ie;qr(o,r,{wall:r?"#4a4f5f":"#efe6d8",low:r?"#3f4454":"#e2d5c2"});for(let z=0;z<5;z+=1){let X=ki(z);for(let $ of[-1,1])o.add(C(.05,Ln,er,.01),a.wood,{x:X+$*(Bi/2),y:Ln/2,z:_i},"satin");o.add(C(Bi,Ln,.03),a.woodLight,{x:X,y:Ln/2,z:_i-er/2+.015},"matte",!1);for(let $=0;$<=Zh;$+=1)o.add(C(Bi,.035,er,.008),a.wood,{x:X,y:.06+$*sc,z:_i},"satin");o.add(C(Bi+.1,.08,er+.06,.02),a.wood,{x:X,y:Ln+.04,z:_i},"satin")}let c=Oe.z1-Oe.z0;for(let z of[Oe.z0,Oe.z1])o.add(C(.42,Ln,.05,.01),a.wood,{x:Oe.x,y:Ln/2,z},"satin");for(let z=0;z<=Zh;z+=1)o.add(C(.42,.035,c,.008),a.wood,{x:Oe.x,y:.06+z*sc,z:(Oe.z0+Oe.z1)/2},"satin");for(let z of ri){o.add(C(2.4,.06,.95,.02),a.wood,{x:z.x,y:.72,z:z.z},"satin");for(let[X,$]of[[-1.1,-.38],[1.1,-.38],[-1.1,.38],[1.1,.38]])o.add(C(.07,.7,.07),a.woodLight,{x:z.x+X,y:.35,z:z.z+$},"satin");for(let X of[-.5,.5]){for(let $ of[-1,1]){let nt=z.z+$*.72;o.add(C(.42,.06,.4,.02),a.seat,{x:z.x+X,y:.46,z:nt},"matte"),o.add(C(.42,.42,.05,.02),a.wood,{x:z.x+X,y:.7,z:nt+$*.2},"satin");for(let[N,B]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]])o.add(C(.035,.44,.035),a.woodLight,{x:z.x+X+N,y:.22,z:nt+B},"satin",!1)}o.add(Mt(.06,.07,.02,12),"#b08d3c",{x:z.x+X,y:.76,z:z.z},"metal",!1),o.add(Mt(.012,.012,.26,6),"#b08d3c",{x:z.x+X,y:.88,z:z.z},"metal",!1),o.add(C(.3,.07,.12,.03),"#2f6b48",{x:z.x+X,y:1.02,z:z.z},r?"glow":"satin",!1)}}let h=tc(o,r,yi.x,yi.z,1.8);o.add(C(.9,.05,.5,.01),a.metal,{x:rn.x,y:.75,z:rn.z},"metal"),o.add(C(.9,.05,.5,.01),a.metal,{x:rn.x,y:.35,z:rn.z},"metal");for(let[z,X]of[[-.42,-.22],[.42,-.22],[-.42,.22],[.42,.22]])o.add(C(.03,.75,.03),a.metal,{x:rn.x+z,y:.42,z:rn.z+X},"metal",!1),o.add(Mt(.04,.04,.03,10),"#2a2d35",{x:rn.x+z,y:.04,z:rn.z+X,rz:Math.PI/2},"satin",!1);o.add(C(.7,.9,.6,.03),r?"#c9ccd2":"#eef0f3",{x:vi.x,y:.45,z:vi.z},"satin"),o.add(C(.62,.04,.5,.01),"#3a3f4b",{x:vi.x,y:.92,z:vi.z},"satin",!1),Qi(o,r,-5.4,4,!0),Qi(o,r,5.5,-2.9),t.add(un(o,e));let u=430,d=new we({roughness:.8}),p=new ui(new ue(1,1,1),d,u);p.castShadow=!0,p.count=0,t.add(p);let g=new Ee({color:n.accent,toneMapped:!1}),M=new ui(new ue(1,1,1),g,360);M.count=0,t.add(M);let m=new ae;t.add(m);let f=new Ci("#ffd9a0",0,3,1.6);f.position.set(ri[0].x-.5,1.2,ri[0].z),t.add(f);let v=new we({color:"#0e1420",emissive:a.dim,emissiveIntensity:.4,roughness:.3}),A=new kt(C(.58,.34,.008),v);A.userData.shared=!0,A.position.copy(h),t.add(A);for(let z=0;z<5;z+=1){let X=new kt(new ue(Bi,Ln,er),new Ee({visible:!1}));X.position.set(ki(z),Ln/2,_i),t.add(X),i.pickable(X,"route:knowledge")}let b=new kt(new ue(.42,Ln,c),new Ee({visible:!1}));b.position.set(Oe.x,Ln/2,(Oe.z0+Oe.z1)/2),t.add(b),i.pickable(b,"route:workspace");let S=new ye,E=new Jt,R=new Je,x=new Un,w=(z,X,$,nt,N,B,J,tt,lt=0)=>{R.setFromEuler(x.set(0,0,lt)),S.compose(new F(X,$,nt),R,new F(N,B,J)),p.setMatrixAt(z,S),p.setColorAt(z,E.set(tt))},T=z=>.045+Math.min(.06,Math.log2(1+z.size)*.008),P=z=>{let X=0,$=0;z.cases.forEach((B,J)=>{let tt=0,lt=$h[0],St=ki(J)-Bi/2+.08;for(let wt of B.books){let xt=T(wt);if(St+xt>ki(J)+Bi/2-.06){if(tt+=1,tt>=$h.length)break;lt=$h[tt],St=ki(J)-Bi/2+.08}let K=.36+Gh(wt.id)*.1,et=.08+lt*sc+K/2,mt=wt.cited?.08:0;w(X++,St+xt/2,et,_i+.02+mt,xt,K,.24,Kh[wt.kind]),wt.cited&&(S.compose(new F(St+xt/2,et+K/2+.03,_i+.14+mt),R.identity(),new F(Math.max(.012,xt*.4),.08,.01)),M.setMatrixAt($++,S)),St+=xt+.006}});let nt=Zh-1,N=Oe.z0+.06;for(let B of z.papers.books){if(N+.03>Oe.z1-.06&&(nt-=1,N=Oe.z0+.06,nt<0))break;w(X++,Oe.x+.04,.08+nt*sc+.15,N+.012,.25,.3,.024,Gh(B.id)>.5?"#e8e2d2":"#d9cdb4"),N+=.03}return z.cart.forEach((B,J)=>{let tt=B.state==="failed",lt=rn.x-.36+J%5*.17,St=J<5?.79:.39;w(X++,lt,St+(tt?.02:.13),rn.z,tt?.24:.05,tt?.04:.26,tt?.18:.2,tt?"#8a8f98":new Jt(Kh[B.kind]).lerp(new Jt("#ffffff"),.35).getStyle())}),p.count=X,M.count=$,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),M.instanceMatrix.needsUpdate=!0,$},D=!1,G=!1,U=0;return{frame:{min:{x:Gt.x0,y:0,z:Gt.z0},max:{x:Gt.x1,y:Ln+.2,z:Gt.z1},polar:.98,azimuth:.62},lamps:[{x:-2.3,y:2.2,z:-2.6},{x:2.3,y:2.2,z:-2.6},{x:.4,y:2,z:1},{x:3.9,y:1.9,z:3}],floor:{grid:new ii([...Array.from({length:5},(z,X)=>({x0:ki(X)-Bi/2,x1:ki(X)+Bi/2,z0:Gt.z0,z1:_i+er/2})),{x0:Gt.x0,x1:Oe.x+.21,z0:Oe.z0,z1:Oe.z1},...ri.map(z=>({x0:z.x-1.2,x1:z.x+1.2,z0:z.z-.48,z1:z.z+.48})),{x0:yi.x-.9,x1:yi.x+.9,z0:yi.z-.35,z1:yi.z+.35},{x0:rn.x-.45,x1:rn.x+.45,z0:rn.z-.25,z1:rn.z+.25},{x0:vi.x-.35,x1:vi.x+.35,z0:vi.z-.3,z1:vi.z+.3}]),door:{x:5.4,z:4.2}},update({model:z,t:X,lead:$,visitors:nt=[]}){P(z);let N=[],{librarian:B}=z,J=z.cases.findIndex(xt=>xt.id===B.caseId),tt=B.state==="searching"?Pf(Math.max(0,J)):B.state==="papers"?If:B.state==="reading"?by:B.state==="adding"?Sy:My;N.push({id:"librarian",name:$,state:B.state==="idle"?"idle":"working",stateLabel:X(`places.library.librarian.${B.state}`),look:Ui("lead"),place:tt,action:B.state==="searching"||B.state==="papers"?"read":B.state==="reading"?"paper":B.state==="adding"?"operate":"rest",pick:"agent"}),z.clerk&&N.push({id:"clerk",name:X("places.library.clerk"),state:"working",stateLabel:X("places.library.reading",{count:z.cart.filter(xt=>xt.state!=="failed").length}),look:Ui("teacher"),place:Ey,action:"operate",pick:"route:knowledge"});let St=[...Array.from({length:5},(xt,K)=>[Pf(K),"read"]),[If,"read"],...[-.5,.5].map(xt=>[{x:ri[1].x+xt,z:ri[1].z-.72,face:{x:ri[1].x+xt,z:5},sit:!0},"paper"])].filter(([xt])=>xt.x!==tt.x||xt.z!==tt.z);if(nt.slice(0,St.length).forEach((xt,K)=>{let[et,mt]=St[K];N.push({id:xt.id,name:xt.name,state:"working",stateLabel:xt.stateLabel,look:xt.look,place:et,action:mt,pick:xt.pick})}),D=B.state==="reading",G=B.state!=="idle",U!==(D?Math.min(6,B.cited):0)){U=D?Math.min(6,B.cited):0;for(let K of[...m.children])K.removeFromParent(),In(K);let xt=new ie;for(let K=0;K<U;K+=1)xt.add(C(.24,.05,.3,.008),Object.values(Kh)[K%8],{x:ri[0].x-.05,y:.775+K*.052,z:ri[0].z-.1,ry:K%3*.12},"matte");U>0&&m.add(un(xt,e))}let wt={};if(z.cases.forEach((xt,K)=>{wt[`case-${xt.id}`]={at:{x:ki(K),y:Ln+.25,z:_i},title:xt.name,detail:X("places.library.documents",{count:xt.total}),...B.caseId===xt.id&&B.state!=="idle"?{tone:"busy"}:{},pick:"route:knowledge"}}),z.cases.length===0&&(wt.empty={at:{x:0,y:Ln+.25,z:_i},title:X("places.library.empty"),pick:"route:knowledge"}),z.papers.total>0&&(wt.papers={at:{x:Oe.x,y:Ln+.25,z:(Oe.z0+Oe.z1)/2},title:X("places.library.papers"),detail:X("places.library.paperCount",{count:z.papers.total}),pick:"route:workspace"}),z.cart.length>0){let xt=z.cart.filter(K=>K.state==="failed").length;wt.cart={at:{x:rn.x,y:1.1,z:rn.z},title:X("places.library.cart"),detail:xt>0?X("places.library.failed",{count:xt}):X("places.library.reading",{count:z.cart.length}),tone:xt>0?"alert":"busy",pick:"route:knowledge"}}return z.enabled||(wt.off={at:{x:yi.x,y:1.4,z:yi.z},title:X("places.library.off"),tone:"alert",pick:"route:knowledge"}),{people:N,labels:wt}},tick(z){return f.intensity+=((D?r?5:2:0)-f.intensity)*(s?1:.08),v.emissive.set(G?r?"#3d7bd9":"#4b8fe6":a.dim),v.emissiveIntensity=G?.9+(s?0:Math.sin(z*5)*.08):.35,!1},dispose(){l.dispose();for(let z of[...t.children])z!==p&&z!==M&&In(z);p.geometry.dispose(),M.geometry.dispose(),d.dispose(),g.dispose(),v.dispose(),f.dispose(),t.traverse(z=>{z instanceof kt&&z.material instanceof Ee&&!z.material.visible&&z.material.dispose()})}}};var Jr={x0:-3.5,x1:4.1,z0:-2.7,z1:3.9},rc=4,ac=.24,Ps=.36,Ya=.26,We={x:-4.85,z:-3.55},En={x:4.9,z:-3.55},Cs={x:5.2,z:4.2},Jh=4.6,Ty={code:"#5b7db1",web:"#7b5ea7",doc:"#e3dccb",data:"#4f8a5b",config:"#9aa1ab",asset:"#c06c84",other:"#b8a48c"},jh={x:We.x+1.35,z:We.z+.5,face:{x:0,z:2},sit:!1};function Ay(i){let t=i>rc?2:1,e=Math.min(rc,Math.max(1,i)),n=(Jr.x1-Jr.x0-ac*(e-1))/e,s=(Jr.z1-Jr.z0-ac*(t-1))/t;return Array.from({length:i},(r,a)=>{let l=a%rc,o=Math.floor(a/rc),c=Jr.x0+l*(n+ac),h=Jr.z0+o*(s+ac);return{x0:c,x1:c+n,z0:h,z1:h+s,columns:Math.max(1,Math.floor((n-.1)/Ps))}})}var zf=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Yn(r),l=Ni("dirt",r,Gt,3);t.add(l.mesh);let o=new ie;o.add(C(Gt.x1-Gt.x0+.1,.12,Gt.z1-Gt.z0+.1),a.skirt,{y:-.3},"matte",!1);let c=r?"#8a93a3":"#9aa1ab";for(let tt=Gt.x0;tt<=Gt.x1+.01;tt+=1.2)o.add(Mt(.04,.04,1.3,8),c,{x:tt,y:.65,z:Gt.z0+.05},"metal");for(let tt=Gt.z0;tt<=Gt.z1+.01;tt+=1.2)o.add(Mt(.04,.04,1.3,8),c,{x:Gt.x0+.05,y:.65,z:tt},"metal");o.add(C(Gt.x1-Gt.x0,1.1,.02),r?"#3c4c5e":"#7d97b0",{y:.65,z:Gt.z0+.05},"glass",!1),o.add(C(.02,1.1,Gt.z1-Gt.z0),r?"#3c4c5e":"#7d97b0",{x:Gt.x0+.05,y:.65},"glass",!1);let h=r?"#c9a43a":"#e8c547";o.add(C(2.1,1.25,1.2,.03),h,{x:We.x,y:.8,z:We.z},"satin"),o.add(C(2.2,.08,1.3,.02),a.trim,{x:We.x,y:1.46,z:We.z},"satin");for(let tt of[-.85,.85])o.add(C(.3,.18,1),"#7a7a7a",{x:We.x+tt,y:.09,z:We.z},"matte");o.add(C(.7,.45,.02),a.sky,{x:We.x-.35,y:.95,z:We.z+.61},"glow",!1),o.add(C(.4,.95,.02),"#5d6470",{x:We.x+.6,y:.66,z:We.z+.61},"satin",!1),o.add(C(.5,.08,.3),"#7a7a7a",{x:We.x+.6,y:.1,z:We.z+.78},"matte"),o.add(C(.9,.3,.9,.02),"#7a7a7a",{x:En.x,y:.15,z:En.z},"matte");for(let tt=.3;tt<Jh;tt+=.45){for(let[lt,St]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])o.add(C(.04,.46,.04),"#e0a13a",{x:En.x+lt,y:tt+.22,z:En.z+St},"metal",!1);o.add(C(.4,.03,.4),"#e0a13a",{x:En.x,y:tt,z:En.z},"metal",!1)}t.add(un(o,e));let u=new ae;u.position.set(En.x,Jh,En.z);let d=new ie;d.add(C(7.2,.18,.22),"#e0a13a",{x:-2.8},"metal"),d.add(C(1.4,.3,.5,.03),"#6b7280",{x:1.2,y:-.1},"metal"),d.add(C(.7,.55,.55,.03),r?"#c9ccd2":"#eef0f3",{x:.2,y:-.4},"satin"),u.add(un(d,e));let p=new ae,g=new ie;g.add(Mt(.008,.008,1,4),"#2a2d35",{y:-.5},"metal",!1),p.add(un(g,e)),u.add(p);let M=new ae,m=new ie;m.add(C(.1,.12,.1,.02),"#2a2d35",{},"metal"),M.add(un(m,e)),u.add(M),t.add(u);let f=240,v=new we({roughness:.7}),A=new ui(new ue(1,1,1).translate(0,.5,0),v,f);A.castShadow=!0,A.receiveShadow=!0,A.count=0,t.add(A);let b=new we({color:"#f08a24",transparent:!0,opacity:.38,roughness:.6,depthWrite:!1}),S=new ui(new ue(1,1,1).translate(0,.5,0),b,f);S.count=0,t.add(S);let E=new ae;t.add(E);let R=new ae;t.add(R);let x=new Ee({color:"#ff3b30",toneMapped:!1}),w=new kt(C(.12,.12,.12,.03),x);w.userData.shared=!0,w.position.set(We.x-.85,1.6,We.z+.4),t.add(w);let T=[];i.pickable(A,tt=>T[tt]?`file:${T[tt].path}`:void 0);let P=new kt(new ue(2.1,1.5,1.2),new Ee({visible:!1}));P.position.set(We.x,.8,We.z),t.add(P),i.pickable(P,"route:changes");let D=new ye,G=new Jt,U=new Map,z=null,X=.4,$=!1,nt="",N="",B=tt=>{let lt=Ay(Math.min(8,tt.districts.length)),St=lt.map(et=>`${et.x0.toFixed(2)},${et.z0.toFixed(2)}`).join("|");if(St!==nt){nt=St;for(let mt of[...E.children])mt.removeFromParent(),In(mt);let et=new ie;for(let mt of lt)et.add(C(mt.x1-mt.x0,.04,mt.z1-mt.z0,.01),r?"#4a4f5a":"#d6d2c8",{x:(mt.x0+mt.x1)/2,y:.02,z:(mt.z0+mt.z1)/2},"matte",!1);lt.length>0&&E.add(un(et,e))}let wt=0,xt=0;T=[],U.clear(),z=null;let K={};return tt.districts.forEach((et,mt)=>{let It=lt[mt];if(!It)return;let Tt=Math.max(1,Math.floor((It.z1-It.z0-.1)/Ps)),Yt=Math.min(It.columns,Math.max(1,Math.ceil(et.buildings.length/Tt),Math.ceil(Math.sqrt(et.buildings.length*(It.x1-It.x0)/(It.z1-It.z0))))),Se=Math.min(Tt,Math.ceil(et.buildings.length/Yt)),Qt=It.x0+(It.x1-It.x0-Yt*Ps)/2,ne=It.z0+(It.z1-It.z0-Se*Ps)/2;et.buildings.forEach((se,te)=>{let ve=te%Yt,Ne=Math.floor(te/Yt),ze=Qt+Ps/2+ve*Ps,xe=ne+Ps/2+Ne*Ps;if(xe+Ya/2>It.z1||wt>=f)return;let be=.12+se.height*1.5;D.compose(new F(ze,.04,xe),new Je,new F(Ya,be,Ya)),A.setMatrixAt(wt,D),A.setColorAt(wt,G.set(se.editing?n.accent:Ty[se.kind])),T[wt]=se,wt+=1,U.set(se.path,new F(ze,be,xe)),se.editing&&(z=new F(ze,be,xe)),(se.changed||se.conflict||se.editing)&&(D.compose(new F(ze,.04,xe),new Je,new F(Ya+.07,be+.12,Ya+.07)),S.setMatrixAt(xt,D),S.setColorAt(xt,G.set(se.conflict?"#e5534b":"#ffffff")),xt+=1)}),K[`district-${et.name}`]={at:{x:(It.x0+It.x1)/2,y:.5,z:It.z1},title:et.name==="."?tt.folder??".":et.name,detail:String(et.total)}}),A.count=wt,S.count=xt,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),K},J=tt=>{if(R.children.length===tt)return;for(let St of[...R.children])St.removeFromParent(),In(St);let lt=new ie;for(let St=0;St<tt;St+=1){let wt=Cs.z-.9-St*1.25;lt.add(C(.75,.6,1,.04),"#f2f2f2",{x:Cs.x,y:.45,z:wt},"satin"),lt.add(C(.7,.5,.42,.05),"#3f88c5",{x:Cs.x,y:.4,z:wt+.72},"satin"),lt.add(C(.6,.18,.02),a.sky,{x:Cs.x,y:.52,z:wt+.94},"glow",!1);for(let[xt,K]of[[-.38,-.3],[.38,-.3],[-.38,.7],[.38,.7]])lt.add(Mt(.12,.12,.08,12),"#1d2027",{x:Cs.x+xt,y:.12,z:wt+K,rz:Math.PI/2},"satin")}tt>0&&R.add(un(lt,e))};return{frame:{min:{x:Gt.x0,y:0,z:Gt.z0},max:{x:Gt.x1,y:2.2,z:Gt.z1},polar:.92,azimuth:.62},lamps:[{x:-4.5,y:3,z:-3,colour:"#fff1d6"},{x:2,y:3,z:-3.6,colour:"#fff1d6"},{x:.5,y:3,z:2.5,colour:"#fff1d6"}],floor:{grid:new ii([{x0:We.x-1.05,x1:We.x+1.05,z0:We.z-.6,z1:We.z+.6},{x0:En.x-.45,x1:En.x+.45,z0:En.z-.45,z1:En.z+.45}]),door:Cs},update({model:tt,t:lt,lead:St,visitors:wt=[]}){N=lt("places.site.uncommitted");let xt=B(tt);J(Math.min(3,tt.ahead)),$=tt.checks.failed.length>0;let K=z,et=K&&tt.worker.state==="editing"?{x:K.x-.32,z:K.z+.32,face:{x:K.x,z:K.z},sit:!1}:jh,mt=[{id:"worker",name:St,state:tt.worker.state==="idle"?"idle":"working",stateLabel:lt(`places.site.worker.${tt.worker.state}`),look:{...Ui("lead"),accessory:"helmet"},place:et,action:tt.worker.state==="editing"||tt.worker.state==="testing"?"operate":tt.worker.state==="reading"?"paper":tt.worker.state==="thinking"?"think":"rest",pick:"agent"}],It=[...U.values()];return wt.forEach((Tt,Yt)=>{let Se=It.length>0?It[(Yt*7+3)%It.length]:new F(jh.x+.6*(Yt+1),0,jh.z+.4);mt.push({id:Tt.id,name:Tt.name,state:"working",stateLabel:Tt.stateLabel,look:{...Tt.look,accessory:"helmet"},place:{x:Se.x+.3,z:Se.z+.3,face:{x:Se.x,z:Se.z},sit:!1},action:"operate",pick:Tt.pick})}),xt.office={at:{x:We.x,y:1.75,z:We.z},title:tt.branch??lt("places.site.noGit"),detail:tt.checks.running?lt("places.site.checking"):tt.checks.failed.length>0?lt("places.site.checksFailed",{names:tt.checks.failed.slice(0,3).join(", ")}):tt.changed>0?lt("places.site.changed",{count:tt.changed}):lt("places.site.clean"),...tt.checks.failed.length>0?{tone:"alert"}:tt.checks.running||tt.worker.state!=="idle"?{tone:"busy"}:{},pick:"route:changes"},tt.ahead>0&&(xt.gate={at:{x:Cs.x,y:1,z:Cs.z-1.2},title:lt("places.site.unpushed",{count:tt.ahead}),pick:"route:changes"}),tt.files===0&&(xt.empty={at:{x:.3,y:.6,z:.6},title:lt("places.site.empty")}),{people:mt,labels:xt}},tick(tt,lt){let St=z,xt=(St?Math.atan2(-(St.z-En.z),St.x-En.x)+Math.PI:.4)-X;xt=Math.atan2(Math.sin(xt),Math.cos(xt));let K=Math.abs(xt)>.002;X+=s?xt:xt*Math.min(1,lt*1.5),u.rotation.y=X;let et=St?Math.min(6.5,Math.hypot(St.x-En.x,St.z-En.z)):3,mt=Math.max(.3,St?Jh-St.y-.4:1.8);return p.position.set(-et,0,0),p.scale.set(1,mt,1),M.position.set(-et,-mt-.06,0),x.color.set($?s||Math.sin(tt*6)>0?"#ff3b30":"#5a1a16":"#3a3f4b"),K},hover(tt){if(!tt.startsWith("file:"))return null;let lt=tt.slice(5),St=U.get(lt),wt=T.find(xt=>xt.path===lt);return St&&wt?{at:{x:St.x,y:St.y+.15,z:St.z},title:lt,...wt.changed?{detail:N,tone:"busy"}:{}}:null},dispose(){l.dispose();for(let tt of[...t.children])tt!==A&&tt!==S&&In(tt);A.geometry.dispose(),S.geometry.dispose(),v.dispose(),b.dispose(),x.dispose(),P.material.dispose()}}};var Df={type:"change"},td={type:"start"},Uf={type:"end"},oc=new Vs,Nf=new Wn,Ry=Math.cos(70*dn.DEG2RAD),an=new F,Bn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,jr=class extends Ca{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Je,this._lastTargetPosition=new F,this._quat=new Je().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fn,this._sphericalDelta=new Fn,this._scale=1,this._panOffset=new F,this._rotateStart=new qt,this._rotateEnd=new qt,this._rotateDelta=new qt,this._panStart=new qt,this._panEnd=new qt,this._panDelta=new qt,this._dollyStart=new qt,this._dollyEnd=new qt,this._dollyDelta=new qt,this._dollyDirection=new F,this._mouse=new qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Py.bind(this),this._onPointerDown=Cy.bind(this),this._onPointerUp=Iy.bind(this),this._onContextMenu=Oy.bind(this),this._onMouseWheel=Dy.bind(this),this._onKeyDown=Ny.bind(this),this._onTouchStart=Uy.bind(this),this._onTouchMove=Fy.bind(this),this._onMouseDown=Ly.bind(this),this._onMouseMove=zy.bind(this),this._interceptControlDown=By.bind(this),this._interceptControlUp=ky.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Df),this.update(),this.state=Pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;an.copy(e).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Bn:n>Math.PI&&(n-=Bn),s<-Math.PI?s+=Bn:s>Math.PI&&(s-=Bn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),e.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=an.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(oc.origin.copy(this.object.position),oc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oc.direction))<Ry?this.object.lookAt(this.target):(Nf.setFromNormalAndCoplanarPoint(this.object.up,this.target),oc.intersectPlane(Nf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(Df),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Bn/60*this.autoRotateSpeed*t:Bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){an.setFromMatrixColumn(e,0),an.multiplyScalar(-t),this._panOffset.add(an)}_panUp(t,e){this.screenSpacePanning===!0?an.setFromMatrixColumn(e,1):(an.setFromMatrixColumn(e,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(t),this._panOffset.add(an)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Cy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Py(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Iy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Uf),this.state=Pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ly(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(td)}function zy(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(td),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Uf))}function Ny(i){this.enabled!==!1&&this._handleKeyDown(i)}function Uy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(td)}function Fy(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function Oy(i){this.enabled!==!1&&i.preventDefault()}function By(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ky(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Hy=1.35,Vy=8,zn=.5,Ff=.2;function Za(i,t){return`#${new Jt(i).offsetHSL(0,0,t).getHexString()}`}var Qr=class{constructor(t,e,n,s,r){le(this,"root",new ae);le(this,"id");le(this,"position");le(this,"heading",0);le(this,"path",[]);le(this,"place",null);le(this,"doing","rest");le(this,"changedAt",0);le(this,"settledAt",0);le(this,"sit",0);le(this,"stride",0);le(this,"moving",!1);le(this,"blinkAt");le(this,"cheerUntil",0);le(this,"body",new ae);le(this,"head",new ae);le(this,"eyes");le(this,"legs");le(this,"arms");le(this,"book");le(this,"cup");le(this,"marker");le(this,"paper");le(this,"pages");le(this,"geometries",[]);le(this,"finishes");le(this,"phase");this.id=t,this.finishes=r,this.position={...n},this.phase=t.length*1.7%(Math.PI*2),this.blinkAt=1+Math.random()*3;let a="#2a2a2e";this.legs=[-.085,.085].map(M=>{let m=this.limb(.24,.2,f=>f.add(C(.13,.25,.13,.035),e.pants,{y:-.12}),f=>{f.add(C(.12,.2,.12,.03),e.pants,{y:-.1}),f.add(C(.135,.065,.21,.03),a,{y:-.225,z:.035}),f.add(C(.13,.015,.2,.006),"#e8e4dc",{y:-.255,z:.035})});return m.upper.position.set(M,zn,0),this.body.add(m.upper),m});let l=new ie;l.add(C(.36,.42,.22,.06),e.shirt,{y:zn+.21}),l.add(C(.37,.05,.23,.02),Za(e.pants,-.08),{y:zn+.02}),l.add(C(.05,.035,.01),"#c9a24a",{y:zn+.02,z:.116}),l.add(C(.2,.05,.16,.02),Za(e.shirt,.08),{y:zn+.41}),l.add(Mt(.055,.06,.06,10),e.skin,{y:zn+.45}),e.accessory==="tie"?(l.add(C(.07,.04,.02),"#9e2b25",{y:zn+.37,z:.115}),l.add(C(.06,.22,.02,.008),"#9e2b25",{y:zn+.24,z:.115})):e.accessory==="scarf"?(l.add(Ge(.15,.045,Math.PI*2,8,16),"#e8c547",{y:zn+.43,rx:Math.PI/2}),l.add(C(.07,.16,.03,.012),"#e8c547",{y:zn+.33,z:.12,x:.07})):e.accessory==="badge"&&(l.add(C(.08,.09,.02,.008),s,{y:zn+.32,z:.115,x:-.09}),l.add(C(.05,.012,.022),"#ffffff",{y:zn+.33,z:.116,x:-.09})),this.body.add(this.meshOf(l)),this.arms=[-.235,.235].map(M=>{let m=this.limb(.19,.16,f=>f.add(C(.1,.2,.1,.03),e.shirt,{y:-.095}),f=>{f.add(C(.092,.16,.092,.028),e.shirt,{y:-.08}),f.add(C(.096,.025,.096,.01),Za(e.shirt,-.06),{y:-.15}),f.add(C(.095,.09,.095,.035),e.skin,{y:-.205})});return m.end.position.y=-.205,m.upper.position.set(M,zn+.38,0),this.body.add(m.upper),m}),this.head.position.y=zn+.42+.2;let o=new ie;o.add(C(.38,.36,.36,.08),e.skin);for(let M of[-1,1])o.add(C(.04,.08,.07,.02),e.skin,{x:M*.195,y:-.01});o.add(C(.05,.05,.04,.018),Za(e.skin,-.06),{y:-.03,z:.18}),o.add(C(.09,.022,.02,.008),"#a5574b",{y:-.1,z:.175});for(let M of[-1,1])o.add(C(.055,.03,.01,.01),"#f08f8f",{x:M*.12,y:-.06,z:.181});this.addHair(o,e),this.addHeadwear(o,e),this.head.add(this.meshOf(o));let c=new ie;for(let M of[-1,1])c.add(C(.05,.07,.02,.012),"#1d1d22",{x:M*.08}),c.add(C(.016,.018,.005),"#ffffff",{x:M*.08+.01,y:.016,z:.011});this.eyes=this.meshOf(c,!1),this.eyes.position.set(0,.02,.18),this.head.add(this.eyes),this.body.add(this.head);let h=new ie;h.add(C(.22,.28,.05,.01),"#b5523b"),h.add(C(.2,.26,.052),"#f3efe7",{x:.012}),this.book=this.meshOf(h),this.book.position.set(0,.62,.24),this.book.visible=!1,this.body.add(this.book);let u=new ie;u.add(Mt(.038,.034,.09,12),"#ffffff"),u.add(Ge(.024,.007,Math.PI*2,6,10),"#ffffff",{x:.04}),this.cup=this.meshOf(u),this.cup.position.set(0,-.06,.06),this.cup.visible=!1,this.arms[1].end.add(this.cup);let d=new ie;d.add(Mt(.014,.014,.15,8),s,{rx:Math.PI/2}),d.add(Pn(.014,.03,8),"#1d1d22",{z:.09,rx:Math.PI/2}),this.marker=this.meshOf(d),this.marker.position.set(0,-.05,.08),this.marker.visible=!1,this.arms[1].end.add(this.marker);let p=new ie;p.add(C(.21,.29,.006),"#fbfaf6");for(let M=0;M<6;M+=1)p.add(C(.15-M%3*.02,.012,.002),"#9aa1ab",{y:.1-M*.035,z:.004});this.paper=this.meshOf(p,!1),this.paper.position.set(0,.64,.25),this.paper.rotation.x=-.35,this.paper.visible=!1,this.body.add(this.paper);let g=new ie;for(let M=0;M<4;M+=1)g.add(C(.21,.007,.29),"#fbfaf6",{y:M*.008,ry:M%2*.05});this.pages=this.meshOf(g),this.pages.position.set(0,.6,.27),this.pages.visible=!1,this.body.add(this.pages),this.root.add(this.body),this.root.position.set(n.x,0,n.z),this.root.userData.personId=t,this.root.traverse(M=>{M.userData.personId=t})}meshOf(t,e=!0){let[n]=t.build(),s=n.geometry;this.geometries.push(s);let r=new kt(s,this.finishes.matte);return r.castShadow=e,r}limb(t,e,n,s){let r=new ae,a=new ie;n(a),r.add(this.meshOf(a));let l=new ae;l.position.y=-t;let o=new ie;s(o),l.add(this.meshOf(o));let c=new ae;return c.position.y=-e,l.add(c),r.add(l),{upper:r,lower:l,end:c}}addHair(t,e){let n=e.hair;if(e.hairStyle==="bald"){for(let s of[-1,1])t.add(C(.03,.12,.26,.012),n,{x:s*.19,y:.02,z:-.04});return}t.add(C(.4,.11,.38,.05),n,{y:.17}),t.add(C(.4,.22,.07,.03),n,{y:.07,z:-.165});for(let s of[-1,1])t.add(C(.03,.12,.2,.012),n,{x:s*.195,y:.1,z:-.05});if(e.hairStyle==="short"&&t.add(C(.3,.06,.05,.02),n,{y:.15,z:.17,rx:.3}),e.hairStyle==="long"&&(t.add(C(.42,.44,.09,.03),n,{y:-.03,z:-.175}),t.add(C(.36,.06,.05,.02),n,{y:.15,z:.17,rx:.2})),e.hairStyle==="bun"&&t.add(Zt(.09,12,10),n,{y:.27,z:-.12}),e.hairStyle==="spiky")for(let[s,r,a]of[[-.11,.06,-.3],[.02,-.06,0],[.12,.08,.3],[-.02,.14,.15],[.08,-.12,.2]])t.add(Pn(.065,.14,5),n,{x:s,y:.28,z:r,rz:a})}addHeadwear(t,e){let n="#1d1d22",s=e.accessory;if(s==="glasses"){for(let r of[-1,1])t.add(Ge(.042,.009,Math.PI*2,6,16),n,{x:r*.08,y:.02,z:.19});t.add(C(.05,.012,.012),n,{y:.03,z:.19})}else if(s==="headset"){t.add(Ge(.21,.018,Math.PI,6,16),n,{y:.06});for(let r of[-1,1])t.add(C(.05,.11,.11,.025),n,{x:r*.2});t.add(C(.02,.02,.15,.008),n,{x:.2,y:-.08,z:.08,ry:.4}),t.add(Zt(.022,8,6),"#38c98f",{x:.17,y:-.09,z:.15})}else s==="cap"?(t.add(C(.41,.11,.39,.05),e.shirt,{y:.21}),t.add(C(.36,.025,.17,.01),e.shirt,{y:.17,z:.24}),t.add(Zt(.025,8,6),Za(e.shirt,.15),{y:.27})):s==="helmet"&&(t.add(Zt(.245,16,10),"#f2c230",{y:.12,sy:.75}),t.add(C(.5,.025,.5,.01),"#f2c230",{y:.1}))}get action(){return this.doing}set action(t){t!==this.doing&&(this.doing=t,this.changedAt=performance.now()/1e3)}goTo(t,e){this.place=t,this.path=e}get walking(){return this.moving}get seated(){return this.sit>.5}cheer(t){this.cheerUntil=t+1.4}get top(){return zn+.84+.12-this.sit*Ff}update(t,e,n){let s=this.moving;if(this.moving=!1,this.path.length>0){let o=this.path[0],c=o.x-this.position.x,h=o.z-this.position.z,u=Math.hypot(c,h),d=n?u:Hy*t;u<=d||u<.01?(this.position.x=o.x,this.position.z=o.z,this.path.shift()):(this.position.x+=c/u*d,this.position.z+=h/u*d,this.turnToward(Math.atan2(c,h),t,n)),this.moving=this.path.length>0||u>d}s&&!this.moving&&(this.settledAt=e);let r=!this.moving&&this.place!==null;r&&this.place&&this.turnToward(Math.atan2(this.place.face.x-this.position.x,this.place.face.z-this.position.z),t,n);let a=r&&!!this.place?.sit&&!this.moving,l=n?1:1-Math.exp(-t*8);this.sit+=((a?1:0)-this.sit)*l,this.root.position.set(this.position.x,0,this.position.z),this.root.rotation.y=this.heading,this.pose(t,e,n)}turnToward(t,e,n){let s=t-this.heading;s=Math.atan2(Math.sin(s),Math.cos(s)),this.heading+=n?s:s*Math.min(1,e*Vy)}pose(t,e,n){let[s,r]=this.legs,[a,l]=this.arms,o=e+this.phase;this.moving&&!n&&(this.stride+=t*9);let c=this.moving&&!n?Math.sin(this.stride):0,h=this.sit;s.upper.rotation.x=c*.55*(1-h)-Math.PI/2*h,r.upper.rotation.x=-c*.55*(1-h)-Math.PI/2*h,s.lower.rotation.x=Math.max(0,-c)*.6*(1-h)+Math.PI/2*h,r.lower.rotation.x=Math.max(0,c)*.6*(1-h)+Math.PI/2*h;let u=n||this.moving?0:Math.sin(o*1.6)*.004;this.body.position.y=-Ff*h+(this.moving&&!n?Math.abs(Math.cos(this.stride))*.03:u),this.body.rotation.x=0;let d={x:-c*.5,z:-.06,elbow:-.15},p={x:c*.5,z:.06,elbow:-.15},g=0,M=0;this.book.visible=!1,this.cup.visible=!1,this.marker.visible=!1,this.paper.visible=!1,this.pages.visible=!1;let m=this.moving&&this.action!=="carry"?"walk":this.action,f=e-Math.max(this.settledAt,this.changedAt);if(e<this.cheerUntil&&!n){let b=Math.sin((this.cheerUntil-e)/1.4*Math.PI);d={x:0,z:-2.6,elbow:-.2},p={x:0,z:2.6,elbow:-.2},this.body.position.y+=b*.12}else if(m==="type"){let b=n?0:Math.sin(o*18)*.08;d={x:-1.05+b,z:.1,elbow:-.55},p={x:-1.05-b,z:-.1,elbow:-.55},g=.12+(n?0:Math.sin(o*2.1)*.03)}else if(m==="read"&&h<.5&&f<1.3&&!n){let b=Math.sin(Math.min(1,f/1.3)*Math.PI);p={x:-2.4*b,z:-.12,elbow:-.25},d={x:-.2,z:.08,elbow:-.3},g=-.18*b}else if(m==="read")d={x:-.95,z:.2,elbow:-.9},p={x:-.95,z:-.2,elbow:-.9},g=.3,this.book.visible=!0;else if(m==="browse"){let b=n?0:Math.max(0,Math.sin(o*.7))**8*.12;p={x:-1-b,z:-.2,elbow:-.55+b},d={x:-.8,z:.16,elbow:-.75},g=.1+(n?0:Math.sin(o*.45)*.04),M=n?0:Math.sin(o*.6)*.12}else if(m==="paper")d={x:-1,z:.16,elbow:-.85},p={x:-1,z:-.16,elbow:-.85},g=.26+(n?0:Math.sin(o*.5)*.04),this.paper.visible=!0;else if(m==="gaze")d={x:.45,z:.12,elbow:-.6},p={x:.45,z:-.12,elbow:-.6},g=-.1,M=n?0:Math.sin(o*.35)*.22;else if(m==="carry")d={x:-.75,z:.12,elbow:-.75},p={x:-.75,z:-.12,elbow:-.75},g=.12,this.pages.visible=!0;else if(m==="think")p={x:-1.6,z:-.35,elbow:-1.9},d={x:-.3,z:.25,elbow:-1.2},g=-.12,M=n?0:Math.sin(o*.9)*.15;else if(m==="write")p={x:-2.3+(n?0:Math.sin(o*3)*.15),z:-.2+(n?0:Math.cos(o*2.3)*.2),elbow:-.3},this.marker.visible=!0,M=n?0:Math.sin(o*1.1)*.12;else if(m==="talk")p={x:-.9+(n?0:Math.sin(o*2.6)*.25),z:-.15,elbow:-.9},d={x:-.4,z:.1,elbow:-.6},g=n?0:Math.sin(o*3.2)*.07,M=n?0:Math.sin(o*.7)*.25;else if(m==="raise")p={x:0,z:2.75+(n?0:Math.sin(o*6)*.18),elbow:-.25},g=-.1;else if(m==="slump")g=.45,d={x:.05,z:.04,elbow:0},p={x:.05,z:-.04,elbow:0};else if(m==="sip"){let b=n?0:Math.max(0,Math.sin(o*.8));p={x:-.5-b*1.2,z:-.15,elbow:-.6-b*1.4},this.cup.visible=!0}else if(m==="operate"){let b=n?0:Math.sin(o*12)*.1;d={x:-1.2+b,z:.12,elbow:-.4},p={x:-1.2-b,z:-.12,elbow:-.4},g=.05}else m==="rest"&&h>.5&&(d={x:-.5,z:.1,elbow:-.6},p={x:-.5,z:-.1,elbow:-.6});let A=n?1:1-Math.exp(-t*10);for(let[b,S]of[[a,d],[l,p]])b.upper.rotation.x+=(S.x-b.upper.rotation.x)*A,b.upper.rotation.z+=(S.z-b.upper.rotation.z)*A,b.lower.rotation.x+=(S.elbow-b.lower.rotation.x)*A;this.head.rotation.x+=(g-this.head.rotation.x)*A,this.head.rotation.y+=(M-this.head.rotation.y)*A,!n&&e>this.blinkAt&&(this.blinkAt=e+2.5+Math.random()*3.5),this.eyes.scale.y=!n&&e>this.blinkAt-.12?.15:1}dispose(){this.root.removeFromParent();for(let t of this.geometries)t.dispose()}};function kf(i){return i&&/deepseek/i.test(i)?"whale":"small"}var Is={x:(Oi.x0+Oi.x1)/2,z:(Oi.z0+Oi.z1)/2},Hi=Oi.x1-Oi.x0,bi=Oi.z1-Oi.z0,ns=.5,nr=.62,Hf=1.4,Vf=ns+.04,hc=ns+nr-.04,Of={whale:hc-.165*Hf,small:ns+.28},Bf=6.5,Gy=1.9,ed=30,Wy=2.3;function Gf(i,t){let e=t?"#4e3b2c":"#a5784f";i.within({x:Is.x,z:Is.z},()=>{i.add(C(Hi,ns,bi,.02),e,{y:ns/2},"satin");for(let r of[-1,0,1])i.add(C(Hi/3-.05,ns-.12,.01,.004),t?"#5f4836":"#bf9468",{x:r*Hi/3,y:ns/2,z:bi/2+.003},"satin",!1),i.add(C(.1,.012,.018,.005),"#c3c9d2",{x:r*Hi/3,y:ns-.1,z:bi/2+.014},"metal",!1);let n=ns,s={w:Hi-.06,d:bi-.06};i.add(C(Hi-.02,.024,bi-.02,.006),"#1d2027",{y:n+.012},"satin",!1);for(let r of[-1,1]){i.add(C(Hi-.02,.02,.02),"#1d2027",{y:n+nr-.01,z:r*(bi/2-.02)},"satin",!1),i.add(C(.02,.02,bi-.02),"#1d2027",{x:r*(Hi/2-.02),y:n+nr-.01},"satin",!1);for(let a of[-1,1])i.add(C(.018,nr,.018),"#1d2027",{x:r*(Hi/2-.02),y:n+nr/2,z:a*(bi/2-.02)},"satin",!1)}i.add(C(s.w-.1,.024,.06,.008),"#24272e",{y:n+nr+.012,z:-bi/2+.06},"satin",!1),i.add(C(s.w-.16,.006,.04),"#e6f8ff",{y:n+nr-.002,z:-bi/2+.06},"glow",!1),i.add(C(s.w,.04,s.d),t?"#b8a27a":"#d9c7a0",{y:n+.045},"matte",!1);for(let[r,a,l,o]of[[-.55,-.08,.1,"#7d7a74"],[-.44,.08,.065,"#8f8b83"],[.5,.1,.08,"#86827a"]])i.add(Zt(l,10,8),o,{x:r,y:n+.075,z:a,sx:1.3,sy:.65},"matte",!1);for(let[r,a,l,o]of[[-.68,-.12,.34,.1],[-.62,.02,.26,-.15],[-.5,-.14,.2,.12],[.6,-.12,.36,-.08],[.66,.04,.28,.12],[.55,.14,.2,.2]])i.add(pf(.012,l,8),t?"#3f7a52":"#4f9a63",{x:r,y:n+.065+l/2,z:a,rz:o},"matte",!1);for(let[r,a,l]of[[.62,.18,-.02],[.65,.28,-.03],[.63,.37,-.01]])i.add(Zt(.01,8,6),"#e6fbff",{x:r,y:n+a,z:l},"glow",!1)})}var is={length:.48,radius:.11,tall:1.05,wide:.86,rise:.1},Wf=i=>i<.35?is.radius*Math.sqrt(Math.max(0,1-(1-i/.35)**2.2)):is.radius*(1-.86*((i-.35)/.65)**1.6),id=i=>[is.length/2-i*is.length,i>.55?is.rise*((i-.55)/.45)**2:0];function cc(i,t,e){let[n,s]=id(i),r=Wf(i);return new F(n,s+t*r*is.tall,e*Math.sqrt(Math.max(0,1-t*t))*r*is.wide)}var nd=cc(.22,1,0);function Xy(i,t){if(i>.62)return!1;let e=.12-.82*i,n=e-(.07+.3*(1-i/.62)**.6);return t<=e&&t>=n}function qy(i,t){let s=[],r=[],a=new Jt(i),l=new Jt(t);for(let u=0;u<=72;u+=1){let d=u/72,[p,g]=id(d),M=Wf(d);for(let m=0;m<=48;m+=1){let f=m/48*Math.PI*2,v=Math.cos(f);s.push(p,g+v*M*is.tall,Math.sin(f)*M*is.wide);let A=Xy(d,v)?l:a;r.push(A.r,A.g,A.b)}}let o=[];for(let u=0;u<72;u+=1)for(let d=0;d<48;d+=1){let p=u*49+d,g=p+48+1;o.push(p,g,p+1,p+1,g,g+1)}let c=new en;c.setAttribute("position",new Ae(s,3)),c.setAttribute("color",new Ae(r,3)),c.setIndex(o),c.computeVertexNormals();let h=c.toNonIndexed();return c.dispose(),h}function lc(i){let t=new ie;i(t);let[e]=t.build();return e.geometry}function Xf(){let i="#4d6bfe",t="#f6f8ff",e=lc(h=>{for(let d of[-1,1]){let p=cc(.33,.14,d);h.add(Zt(.017,16,12),t,{x:p.x,y:p.y,z:p.z,sz:.45}),h.add(Zt(.0095,12,8),"#14171f",{x:p.x+.004,y:p.y+.001,z:p.z+d*.006,sz:.5});let g=cc(.42,-.55,d);h.add(Zt(1,20,12),i,{x:g.x-.045,y:g.y-.025,z:g.z+d*.03,ry:d*.5,rz:.45,sx:.075,sy:.011,sz:.026})}let u=cc(.74,1,0);h.add(Zt(1,14,10),i,{x:u.x,y:u.y+.008,rz:.6,sx:.032,sy:.022,sz:.007}),h.add(Zt(1,10,8),"#26338a",{x:nd.x,y:nd.y,sx:.012,sy:.004,sz:.008})}),n=Kl([qy(i,t),e],!1);e.dispose();let[s,r]=id(1),a={body:n,tail:lc(h=>{h.add(Zt(1,16,12),i,{sx:.028,sy:.02,sz:.02});for(let u of[-1,1])h.add(Zt(1,24,14),i,{x:-.045,y:.014,z:u*.062,ry:u*.55,rz:.55,sx:.05,sy:.008,sz:.085})}),tailAt:[s,r]},l={body:lc(h=>{h.add(Zt(1,16,12),"#ff8a3d",{sx:.05,sy:.034,sz:.022}),h.add(Zt(1,12,10),"#fbfaf6",{x:.012,sx:.01,sy:.035,sz:.0235}),h.add(Zt(1,10,8),"#ff7a2a",{y:.032,x:-.005,sx:.02,sy:.012,sz:.004});for(let u of[-1,1])h.add(Zt(.006,8,6),"#14171f",{x:.033,y:.008,z:u*.016})}),tail:lc(h=>{h.add(Zt(1,12,8),"#ff9a55",{x:-.02,sx:.024,sy:.026,sz:.004})}),tailAt:[-.045,0]},o=new ue(Hi-.05,hc-Vf,bi-.05),c=new Ws(.018,10,8);return{whale:a,small:l,water:o,drop:c,dispose(){for(let h of[a,l])h.body.dispose(),h.tail.dispose();o.dispose(),c.dispose()}}}function qf(i,t,e,n){let s=new we({color:n?"#4a9fd0":"#8fd6f2",transparent:!0,opacity:.2,roughness:.05,metalness:0,depthWrite:!1}),r=new kt(i.water,s);r.position.set(Is.x,(Vf+hc)/2,Is.z),r.renderOrder=1,e.add(r);let a=(m,f,v)=>{let A=new ae;A.add(new kt(m.body,t.matte));let b=new ae;return b.position.set(m.tailAt[0],m.tailAt[1],0),b.add(new kt(m.tail,t.matte)),A.add(b),A.scale.setScalar(v.scale??1),A.position.set(Is.x,Of[f],Is.z),e.add(A),{root:A,tail:b,...v,heading:0}},l={whale:[a(i.whale,"whale",{phase:0,speed:.18,reach:.36,depth:.02,bob:.008,scale:Hf})],small:[a(i.small,"small",{phase:.3,speed:.55,reach:.55,depth:.1,bob:.06}),a(i.small,"small",{phase:2.1,speed:.47,reach:.5,depth:.08,bob:.06,scale:.85}),a(i.small,"small",{phase:4,speed:.6,reach:.52,depth:.12,bob:.06,scale:.9})]},o=new Ee({color:"#e8f7ff",toneMapped:!1,transparent:!0,opacity:.9}),c=new ui(i.drop,o,ed);c.frustumCulled=!1,c.visible=!1,e.add(c);let h=Array.from({length:ed},(m,f)=>{let v=f%2===0?1:-1;return{delay:f/ed*.6,up:1.3+f*37%7*.05,side:(f*53%11/11-.5)*.16,across:v*(.12+f*29%5*.025),size:.8+f*17%5*.12}}),u=new F,d=new ye,p=-1,g="small",M=m=>{g=m;for(let[f,v]of Object.entries(l))for(let A of v)A.root.visible=f===m;c.visible=!1};return M(g),{setFish(m){m!==g&&M(m)},tick(m,f,v){let A=g==="whale";for(let[R,x]of l[g].entries()){let w=v?x.phase:m*x.speed+x.phase,T=Math.sin(w)*x.reach,P=Math.cos(w)>=0?0:Math.PI;if(x.heading+=(P-x.heading)*(v?1:Math.min(1,f*2.5)),x.root.position.set(Is.x+T,Of[g]+Math.sin(w*2.3+R)*x.bob,Is.z+Math.sin(w*1.3+R*2)*x.depth),x.root.rotation.y=-x.heading,A){let D=v?0:Math.sin(m*2.2);x.tail.rotation.z=D*.14,x.root.rotation.z=D*.03}else x.tail.rotation.y=v?0:Math.sin(m*11+R)*.4}if(!A||v){c.visible=!1;return}let b=m%Bf;if(b>Gy){c.visible=!1,p=-1;return}let S=l.whale[0].root,E=Math.floor(m/Bf);p!==E&&(p=E,u.copy(nd).multiplyScalar(S.scale.x).applyAxisAngle(hn.DEFAULT_UP,S.rotation.y).add(S.position)),c.visible=!0;for(let[R,x]of h.entries()){let w=b-x.delay,T=u.y+x.up*w-Wy/2*w*w,P=w>0&&T>hc?x.size:0;d.makeScale(P,P,P),d.setPosition(u.x+x.side*w,T,u.z+x.across*w),c.setMatrixAt(R,d)}c.instanceMatrix.needsUpdate=!0},dispose(){s.dispose(),o.dispose(),c.dispose()}}}var Yy=new Set(["forest","sakura","spring","midautumn","halloween","christmas"]);function $f(i){return i&&Yy.has(i)?i:null}var Zy={forest:{light:{wall:"#f1f3e6",wallLow:"#a9bf8b",trim:"#8a6a48",skirt:"#e3e0cf",sky:"#bfe1f2",frame:"#7b5b3d",deskTop:"#cfa57a",deskFrame:"#73825f",chair:"#3f6a4a",seat:"#d29a3e",wood:"#8a5f3c",woodLight:"#a97a4e",sofa:"#3f6e4c",cushion:"#e2a93f",rug:"#dccda4",rugEdge:"#a8743a",rugLounge:"#c4744a",pot:"#b9643f",leaf:"#2f6e3e",leafLight:"#7fb35a",counter:"#7b5b3d",top:"#ece0c4",lampShade:"#ffe6a8"},dark:{wall:"#334038",wallLow:"#3f5643",trim:"#5c4632",skirt:"#2a2620",sky:"#15233c",frame:"#4d3a28",deskTop:"#7d5d40",deskFrame:"#2e3a2c",chair:"#2f4d37",seat:"#93692c",wood:"#5a3e28",woodLight:"#6f4e33",sofa:"#2f5239",cushion:"#a87a2c",rug:"#4c4532",rugEdge:"#6a5228",rugLounge:"#6e3e28",pot:"#8a4a30",leaf:"#3f7d4a",leafLight:"#62a05a",counter:"#4d3a28",top:"#6b5c46",lampShade:"#ffd68a"}},sakura:{light:{wall:"#fcf4ee",wallLow:"#f3c3d2",trim:"#b7845d",skirt:"#efe2d8",sky:"#c4e4fb",frame:"#a9744e",deskTop:"#ecd8bc",deskFrame:"#7c86a6",chair:"#3b4c7e",seat:"#5b6fa6",wood:"#a9744e",woodLight:"#c99a70",sofa:"#93b36e",cushion:"#f4b3c8",rug:"#f6d5df",rugEdge:"#e58fae",rugLounge:"#dcd2a0",pot:"#34507e",leaf:"#f19aba",leafLight:"#8cc06a",counter:"#a9744e",top:"#f8ede4",lampShade:"#ffe2ea"},dark:{wall:"#41363f",wallLow:"#6b4459",trim:"#6e4a34",skirt:"#2c2428",sky:"#1c2452",frame:"#5c3d2b",deskTop:"#7d6450",deskFrame:"#3c4260",chair:"#2b3766",seat:"#3d4c80",wood:"#5c3d2b",woodLight:"#6e4a34",sofa:"#4f6c3f",cushion:"#a8607f",rug:"#523845",rugEdge:"#8a4f68",rugLounge:"#4c4832",pot:"#2a3a64",leaf:"#e08aab",leafLight:"#5f904a",counter:"#5c3d2b",top:"#6e5c50",lampShade:"#ffc8da"}},spring:{light:{wallLow:"#c9473c",rugLounge:"#d4473d",cushion:"#e3b24f",rug:"#f0d2c4"},dark:{wallLow:"#6e2622",rugLounge:"#7a2a24",cushion:"#a9802f",rug:"#4a2a26"}},midautumn:{light:{sky:"#26315f",wallLow:"#d9d5ea",rugLounge:"#d8d3ea"},dark:{sky:"#121a3a",wallLow:"#3b3a56",rugLounge:"#33324c"}},halloween:{light:{sky:"#4a3270",wallLow:"#ddd0e6",rugLounge:"#e7c49a",cushion:"#e8892f"},dark:{sky:"#22163a",wallLow:"#3a2d47",rugLounge:"#5a3a24",cushion:"#a85a22"}},christmas:{light:{wallLow:"#3d7553",rugLounge:"#c23b3e",cushion:"#c23b3e",sky:"#d6e4ef"},dark:{wallLow:"#24452f",rugLounge:"#6e2426",cushion:"#7c2a2c"}}};function Kf(i,t,e){return t?{...i,...Zy[t][e?"dark":"light"]}:i}function ld(i){return i==="midautumn"||i==="halloween"}function Ze(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}var ta="#d9a935",pc=[-2.9,2.9],Mi=.636,Ka=it.z0+.078,Ja=1.06,Yf=.945,rd=(De.z0+De.z1)/2;function cd(i,t,e,n,s=ta,r=n?ta:"#c81e1e"){let a=it.z0+.34;i.add(C(.03,.03,.36),"#5b4636",{x:t,y:2.42,z:it.z0+.18},"satin",!1),i.add(Mt(.006,.006,.2,5),"#3b2f26",{x:t,y:2.31,z:a},"matte",!1),n?i.add(Zt(.15,14,10),e,{x:t,y:2.05,z:a},"glow",!1):i.add(Zt(.17,14,10),e,{x:t,y:2.03,z:a,sx:1.05,sy:.82,sz:1.05},"glow",!1);for(let l of[2.19,1.88])i.add(Mt(.07,.07,.035,14),s,{x:t,y:l,z:a},"metal",!1);i.add(Mt(.008,.03,.18,6),r,{x:t,y:1.77,z:a},"matte",!1)}function Jf(i,t){let e=0,n=(s,r,a)=>{let l=Math.max(1,Math.round((r-s)/1.6)),o=(r-s)/l;for(let c=0;c<l;c+=1)for(let h=c===0?0:1;h<=7;h+=1){let u=h/7;i.add(Zt(.028,8,6),t[e%t.length],a(s+(c+u)*o,Math.sin(u*Math.PI)*.16),"glow",!1),e+=1}};n(it.x0+.2,it.x1-.2,(s,r)=>({x:s,y:2.47-r,z:it.z0+.06})),n(it.z0+.3,it.z1-.2,(s,r)=>({x:it.x0+.06,y:2.47-r,z:s}))}function jf(i,t,e){let n=it.z0+.072;i.add(Mt(.26,.26,.01,32),t,{x:1.55,y:1.9,z:n,rx:Math.PI/2},"glow",!1);for(let[s,r,a]of[[-.08,.06,.06],[.09,-.05,.045],[.02,-.12,.03]])i.add(Mt(a,a,.01,14),e,{x:1.55+s,y:1.9+r,z:n+.004,rx:Math.PI/2},"glow",!1)}function hd(i){i.add(Mt(.2,.17,.02,24),"#fbfaf6",{x:Wt.x,y:Mi+.01,z:Wt.z},"satin",!1)}function ad(i,t,e,n,s,r,a,l){i.add(Zt(.048,10,8),s,{x:t,y:e+.05,z:n,sx:1.35,sy:.9,sz:.9},"satin",!1),i.add(Zt(.04,10,8),r,{x:t+a*.018,y:e+.04,z:n+.012,sx:1.1},"satin",!1),i.add(Zt(.032,10,8),s,{x:t+a*.052,y:e+.092,z:n},"satin",!1),i.add(Pn(.009,.028,6),"#3a2f28",{x:t+a*.092,y:e+.09,z:n,rz:-a*Math.PI/2},"matte",!1),i.add(C(.07,.012,.034),s,{x:t-a*.075,y:e+.062,z:n,rz:a*.45},"satin",!1),l&&i.add(Zt(.011,8,6),l,{x:t+a*.066,y:e+.1,z:n+.024},"matte",!1),i.add(Zt(.006,6,4),"#1a1614",{x:t+a*.068,y:e+.1,z:n+.03},"matte",!1)}function Qf(i,t){i.add(C(4.3,.07,.001),t,{y:Ja+.035,z:Ka-5e-4},"glow",!1)}function od(i,t,e,n,s){i.add(Pn(e,n,16),s,{x:t,y:Ja+.04+n/2,z:Ka-.0015,sz:.001/e},"glow",!1)}var $a=["#3f7d4a","#6aa865","#4f8a5b","#86b96f","#356f42"],dc=["#f6f1e4","#f2c94c","#a07ad6","#e8735a"],$y=["#e0913a","#c8553a"];function Ky(i,t,e,n,s,r){if(i.add(Mt(n*.32,n*.42,n*1.1,8),"#efe6d2",{x:t,y:n*.55,z:e},"matte",!1),i.add(Zt(n,12,8),s,{x:t,y:n*1.12,z:e,sy:.6},"satin",!1),!!r){for(let a=0;a<5;a+=1){let l=a/5*Math.PI*2+.4;i.add(Zt(n*.16,6,4),"#fbf6ee",{x:t+Math.cos(l)*n*.62,y:n*1.36,z:e+Math.sin(l)*n*.62},"matte",!1)}i.add(Zt(n*.18,6,4),"#fbf6ee",{x:t,y:n*1.7,z:e},"matte",!1)}}function Jy(i,t){let e=0,n=(o,c,h,u)=>{for(let d=0;d<=c;d+=.13){let p=1.1-d/Math.max(c,.01)*.4,g=Ze(e,13)>.9?$y[e%2]:$a[e%$a.length],M=u(d);i.add(qe(.07),g,{...M,sx:p,sy:p,sz:p*.6,ry:o},"matte",!1),e%4===2&&i.add(qe(.034),dc[(e>>2)%dc.length],{x:M.x+h.x,y:M.y-.03,z:M.z+h.z},"matte",!1),e+=1}},s=0;for(let o=it.x0+.25;o<it.x1-.1;o+=.42,s+=1){let c=.14+Ze(s,1)*(Math.abs(o)>4.7?.7:.34);n(s,c,{x:0,z:.05},h=>({x:o+Math.sin(h*9+s)*.03,y:2.5-h,z:it.z0+.07}))}for(let o=it.z0+.4;o<it.z1-.2;o+=.48,s+=1){let c=.14+Ze(s,1)*.34;n(s,c,{x:.05,z:0},h=>({x:it.x0+.07,y:2.5-h,z:o+Math.sin(h*9+s)*.03}))}for(let[o,c]of[[-2.75,it.z0+.28],[2.75,it.z0+.28],[it.x0+.3,2.12]]){for(let h=0;h<6;h+=1){let u=h/6*Math.PI*2;i.add(qe(.07),$a[h%$a.length],{x:o+Math.cos(u)*.13,y:.1+h%2*.06,z:c+Math.sin(u)*.1,sx:1.6,sy:.7,sz:1.2,ry:u},"matte",!1)}i.add(qe(.07),$a[1],{x:o,y:.2,z:c,sx:1.3,sy:1.1,sz:1.3},"matte",!1)}let r=t?"#b8392f":"#d6453b",a=t?"#7d5230":"#a0673a";for(let[o,c,h,u,d]of[[-2.42,it.z0+.3,.075,r,!0],[-2.3,it.z0+.42,.05,r,!0],[3.05,it.z0+.32,.065,a,!1],[3.15,it.z0+.22,.045,a,!1],[it.x0+.32,1.85,.06,r,!0],[5.6,-.7,.07,a,!1],[5.5,-.55,.05,r,!0],[-1.15,4.32,.05,a,!1]])Ky(i,o,c,h,u,d);for(let[o,c,h]of[[-1.35,4.28,1],[-1.62,4.36,.7]])i.add(Zt(.13*h,10,8),t?"#5d6560":"#a3aaa2",{x:o,y:.05*h,z:c,sy:.55},"satin",!1),i.add(Zt(.11*h,10,8),t?"#3f6a3e":"#7fae5c",{x:o+.01,y:.085*h,z:c,sx:.95,sy:.32,sz:.9},"matte",!1);let l={x:-4.85,z:4.3};i.add(Mt(.17,.2,.32,14),t?"#4e3826":"#6b4a30",{x:l.x,y:.16,z:l.z},"matte"),i.add(Mt(.165,.165,.012,14),t?"#9a7a52":"#d8b07a",{x:l.x,y:.326,z:l.z},"matte",!1);for(let o of[.11,.06])i.add(Ge(o,.006,Math.PI*2,4,20),t?"#7a5c3a":"#b98a55",{x:l.x,y:.333,z:l.z,rx:Math.PI/2},"matte",!1);i.add(Mt(.04,.035,.08,12),"#fbfaf7",{x:l.x+.03,y:.37,z:l.z-.02},"satin",!1);for(let[o,c]of[[1.08,t?"#3f5c38":"#7d9f62"],[.96,t?"#6e3a26":"#b5603e"]])i.add(Ge(o,.03,Math.PI*2,4,48),c,{x:Wt.x,y:.014,z:Wt.z,rx:Math.PI/2,sz:.4},"matte",!1);tp(i,t?"#8a6a30":"#e2b45a"),i.add(C(.1,.22,.22,.05),t?"#7a3a24":"#c0603a",{x:De.x0+.36,y:.45,z:De.z0+.32,rz:-.25,ry:-.3},"matte"),i.add(Mt(.065,.055,.15,14),t?"#7fb6d6":"#cfe8f4",{x:Wt.x,y:Mi+.075,z:Wt.z},"glass",!1);for(let o=0;o<7;o+=1){let c=o/7*Math.PI*2,h=.18+Ze(o,14)*.15,u=.2+Ze(o,15)*.08,d=Wt.x+Math.cos(c)*Math.sin(h)*u,p=Wt.z+Math.sin(c)*Math.sin(h)*u;i.add(Mt(.004,.004,u,4),"#4f8a4a",{x:(Wt.x+d)/2,y:Mi+.08+u/2,z:(Wt.z+p)/2,rx:Math.sin(c)*h,rz:-Math.cos(c)*h},"matte",!1),i.add(qe(.032),dc[o%dc.length],{x:d,y:Mi+.08+u,z:p},"matte",!1)}od(i,-1,1,.3,t?"#1f3a35":"#a9d2c0"),od(i,1.1,.95,.24,t?"#1f3a35":"#a9d2c0"),Qf(i,t?"#1b2e22":"#8fc07f");for(let o=0;o<11;o+=1){let c=-1.9+o*.38+(Ze(o,16)-.5)*.12,h=.28+Ze(o,17)*.32,u=o%3!==1,d=t?u?"#1d3627":"#24402f":u?"#4f8f5a":"#79ad74",p=h*.34;i.add(Pn(p,h,6),d,{x:c,y:Ja+.05+h/2,z:Ka+(u?.003:.0015),sz:.002/p},"glow",!1)}if(ad(i,-.3,Yf,it.z0+.1,"#3f7fcf","#f2c84b",1),ad(i,.32,Yf,it.z0+.1,"#8a6a4a","#e2643a",-1),t)for(let o=0;o<20;o+=1){let c=it.x0+.5+Ze(o,18)*(it.x1-it.x0-1.2),h=it.z0+.4+Ze(o,19)*(it.z1-it.z0-.9);i.add(Zt(.018,6,4),o%3?"#e8f58a":"#ffd86b",{x:c,y:1.35+Ze(o,20)*.95,z:h},"glow",!1)}}function tp(i,t){let[n,s,r]=[1.9,2.5,.09];for(let a of[-1,1])i.add(C(n-r*2,.004,.05),t,{x:-4.6,y:.0145,z:rd+a*(s/2-r)},"matte",!1),i.add(C(.05,.004,s-r*2),t,{x:-4.6+a*(n/2-r),y:.0145,z:rd},"matte",!1)}var uc=["#f6b3c8","#fde3ec","#ec8fb0","#f9cddb","#fff7fa","#e0789f"],Zf=["#c9b2ec","#a98ad8","#e2d4f6"],sd="#d8423a";function jy(i,t){let e=[[-2.65,2.42],[-1.75,2.35],[-.85,2.45],[.15,2.37],[1.05,2.47],[1.95,2.39],[2.7,2.45]],n=it.z0+.13,s=0,r=(h,u,d)=>{for(let p=0;p<d;p+=1){let g=Ze(s,2)*Math.PI*2,M=.04+Ze(s,3)*.08,m={x:h+Math.cos(g)*M,y:u+Math.sin(g)*M,z:n+(Ze(s,4)-.5)*.06};s%6===5?i.add(qe(.05),"#8cc06a",{...m,sx:1.3,sy:.7,sz:.5,rz:g},"matte",!1):i.add(qe(.06),uc[s%uc.length],m,"matte",!1),s+=1}};for(let h=0;h+1<e.length;h+=1){let[u,d]=e[h],[p,g]=e[h+1],M=Math.hypot(p-u,g-d);i.add(Mt(.02,.028,M,6),"#6b4a3a",{x:(u+p)/2,y:(d+g)/2,z:n,rz:Math.atan2(g-d,p-u)-Math.PI/2},"matte",!1);let m=.18+Ze(h,5)*.16;i.add(Mt(.008,.012,m,5),"#6b4a3a",{x:u+.04,y:d-m/2,z:n,rz:.25},"matte",!1),r(u+.04-Math.sin(.25)*m/2,d-m,4),r(u,d,5),r((u+p)/2,(d+g)/2,4)}r(e[e.length-1][0],e[e.length-1][1],5),ad(i,.42,2.41,n+.02,"#9aa23a","#d9d27a",-1,"#ffffff");for(let h=0;h<64;h+=1){let u=it.x0+.3+Ze(h,6)*(it.x1-it.x0-.6),d=it.z0+.3+Ze(h,7)*(it.z1-it.z0-.6);i.add(C(.08,.004,.055),uc[h%uc.length],{x:u,y:.02,z:d,ry:Ze(h,8)*Math.PI},"matte",!1)}for(let[h,u,d,p]of[[-.9,.9,.36,!1],[.55,1.1,.46,!0],[1.7,.42,.24,!1]])od(i,h,u,d,t?p?"#262d5c":"#2c3466":p?"#c3cdf0":"#a9b8e6");Qf(i,t?"#24331f":"#b5d993");for(let[h,u]of[[-1.75,1],[1.6,.8],[-.15,.55]]){i.add(C(.05*u,.32*u,.001),t?"#3a2a24":"#7a5240",{x:h,y:Ja+.06+.16*u,z:Ka+.0015},"glow",!1);for(let[d,p,g,M]of[[0,.42,.2,!1],[-.17,.34,.14,!0],[.18,.33,.15,!0],[.05,.55,.13,!1]]){let m=t?M?"#8f4f6c":"#b86a8c":M?"#f2a3c0":"#f8c6d7";i.add(Zt(g*u,12,8),m,{x:h+d*u,y:Ja+.06+p*u,z:Ka+(M?.003:.004),sz:.0015/(g*u)},"glow",!1)}}for(let h=it.z0+.45,u=0;h<it.z1-.3;h+=.5,u+=1){if(Math.abs(h+1.65)<.3)continue;let d=it.x0+.1;for(let g of[-1,1])i.add(qe(.05),u%2?"#7fae5c":"#94c06f",{x:d,y:2.5,z:h+g*.07,sx:.6,sy:.6,sz:1.4},"matte",!1);let p=4+Math.floor(Ze(u,21)*3);for(let g=0;g<p;g+=1){let M=.055*(1-g*.11);i.add(qe(M),Zf[(g+u)%Zf.length],{x:d+g%2*.012,y:2.43-g*.07,z:h+Math.sin(g*1.7+u)*.015},"matte",!1)}}for(let h of pc)cd(i,h,"#fff3ea",!0,"#2e2622",sd),i.add(Mt(.152,.152,.035,16),sd,{x:h,y:2.05,z:it.z0+.34},"satin",!1);let a={y:1.6,z:rd};i.add(Pn(.44,.13,20),sd,{x:it.x0+.085,y:a.y,z:a.z,rz:-Math.PI/2},"satin",!1),i.add(Ge(.27,.012,Math.PI*2,6,36),"#fbf3ea",{x:it.x0+.075,y:a.y,z:a.z,ry:Math.PI/2},"matte",!1),i.add(Ge(.43,.01,Math.PI*2,6,40),"#2e2622",{x:it.x0+.03,y:a.y,z:a.z,ry:Math.PI/2},"matte",!1);let l=Math.hypot(.44,.13);for(let h=0;h<10;h+=1){let u=h/10*Math.PI*2;i.add(C(.006,l,.006),"#8a2a22",{x:it.x0+.089,y:a.y+Math.cos(u)*.22,z:a.z+Math.sin(u)*.22,rx:u,rz:Math.asin(.13/l)},"matte",!1)}i.add(Zt(.03,10,8),"#2e2622",{x:it.x0+.155,y:a.y,z:a.z},"satin",!1),tp(i,t?"#2b3766":"#34477a"),i.add(C(.1,.22,.22,.05),t?"#2b3766":"#34477a",{x:De.x0+.36,y:.45,z:De.z0+.32,rz:-.25,ry:-.3},"matte");for(let[h,u]of[[1.08,t?"#6e5560":"#fbf1e6"],[.96,t?"#8a4f68":"#ec9ab6"]])i.add(Ge(h,.03,Math.PI*2,4,48),u,{x:Wt.x,y:.014,z:Wt.z,rx:Math.PI/2,sz:.4},"matte",!1);let o=de.x+.118,c=de.z1-de.z0-.1;i.add(C(.02,.02,c+.06),"#7a5240",{x:o,y:2.155,z:(de.z0+de.z1)/2},"satin",!1);for(let h=0;h<3;h+=1){let u=de.z0+.05+c/3*(h+.5);i.add(C(.01,.34,c/3-.03),t?"#26386a":"#2f4a7a",{x:o,y:1.97,z:u},"matte",!1)}i.add(Mt(.07,.07,.006,5),"#f4b6c9",{x:o+.008,y:1.95,z:(de.z0+de.z1)/2,rz:Math.PI/2},"matte",!1),i.add(Mt(.022,.022,.007,10),"#fbe6a0",{x:o+.01,y:1.95,z:(de.z0+de.z1)/2,rz:Math.PI/2},"matte",!1),hd(i);for(let[h,u]of[[-.04,.2],[.05,-.15]])i.add(Mt(.005,.005,.26,5),"#d9b98a",{x:Wt.x,y:Mi+.045,z:Wt.z+h,rz:Math.PI/2,ry:u},"matte",!1),["#f4a6c0","#fbf6ee","#9cc472"].forEach((d,p)=>{let g=(p-1)*.07;i.add(Zt(.032,10,8),d,{x:Wt.x+g*Math.cos(u),y:Mi+.048,z:Wt.z+h-g*Math.sin(u)},"satin",!1)});for(let[h,u]of[[-.42,.28],[.38,-.32]])i.add(Mt(.055,.038,.06,16),"#efe6d6",{x:Wt.x+h,y:Mi+.03,z:Wt.z+u},"satin",!1),i.add(Mt(.048,.048,.004,14),"#7fa650",{x:Wt.x+h,y:Mi+.056,z:Wt.z+u},"matte",!1)}function Qy(i){for(let n of pc)cd(i,n,"#e3302a",!1);let t=it.z0+.1;i.add(C(.42,.42,.01),ta,{y:1.62,z:t,rz:Math.PI/4},"matte",!1),i.add(C(.36,.36,.01),"#c81e1e",{y:1.62,z:t+.004,rz:Math.PI/4},"matte",!1),i.add(C(.1,.1,.01),ta,{y:1.62,z:t+.008,rz:Math.PI/4},"matte",!1);for(let n of[-1.65,1.65])i.add(Mt(.13,.13,.008,12),"#c81e1e",{x:n,y:1.98,z:t,rx:Math.PI/2},"matte",!1),i.add(Mt(.06,.06,.008,6),ta,{x:n,y:1.98,z:t+.004,rx:Math.PI/2},"matte",!1);let e=de.x+.118;for(let n of[de.z0,de.z1]){i.add(C(.01,1.4,.09),"#c81e1e",{x:e,y:1.2,z:n},"matte",!1);for(let s=0;s<5;s+=1)i.add(C(.004,.05,.05),ta,{x:e+.007,y:1.7-s*.25,z:n},"matte",!1)}i.add(C(.01,.1,de.z1-de.z0-.1),"#c81e1e",{x:e+.012,y:2.2,z:(de.z0+de.z1)/2},"matte",!1),hd(i);for(let[n,s]of[[-.06,-.04],[.06,-.03],[0,.07],[.01,0]])i.add(Zt(.05,12,8),"#f08a24",{x:Wt.x+n,y:Mi+.06+(n===.01?.06:0),z:Wt.z+s},"satin",!1)}function tv(i){jf(i,"#fff3c8","#f0dca0"),pc.forEach((t,e)=>cd(i,t,e===0?"#ffd27a":"#ff9f5a",!0)),hd(i);for(let[t,e]of[[-.06,-.05],[.07,-.03],[0,.07]])i.add(Mt(.055,.055,.035,16),"#c98a3e",{x:Wt.x+t,y:Mi+.038,z:Wt.z+e},"satin",!1),i.add(Mt(.04,.04,.004,12),"#a86a2a",{x:Wt.x+t,y:Mi+.057,z:Wt.z+e},"matte",!1)}function fc(i,t,e,n,s){let r=e+s*.78;i.add(Zt(s,14,10),"#e8771e",{x:t,y:r,z:n,sy:.78},"satin");for(let l of[0,Math.PI/3,2*Math.PI/3])i.add(Zt(s*.98,14,10),"#d8691a",{x:t,y:r,z:n,sx:.32,sy:.8,ry:l},"satin",!1);i.add(Mt(s*.12,s*.18,s*.3,6),"#4a6b2a",{x:t,y:r+s*.85,z:n,rz:.2},"matte",!1);let a=n+s*.9;for(let l of[-1,1])i.add(C(s*.2,s*.16,.01),"#ffd36b",{x:t+l*s*.32,y:r+s*.2,z:a,rz:l*.4},"glow",!1);i.add(C(s*.55,s*.1,.01),"#ffd36b",{x:t,y:r-s*.22,z:a},"glow",!1)}function ev(i){jf(i,"#ffb15c","#f09a40");for(let[t,e,n]of[[-1.7,1.95,1],[-.45,2.05,.8],[.6,1.8,.9]]){let s=it.z0+.075;i.add(Zt(.03*n,8,6),"#1a1420",{x:t,y:e,z:s,sz:.4},"matte",!1);for(let r of[-1,1])i.add(C(.13*n,.035*n,.006),"#1a1420",{x:t+r*.07*n,y:e+.01*n,z:s,rz:r*.35},"matte",!1)}Jf(i,["#ff8a2a","#a66bff","#ffb347"]),fc(i,5.5,0,.3,.17),fc(i,5.55,0,2.1,.13),fc(i,-4.75,0,4.2,.15),fc(i,gn.x1-.15,.88,(gn.z0+gn.z1)/2,.08)}function nv(i){Jf(i,["#ff4d4d","#ffd166","#5ad17a","#5aa9ff"]);let t=3.45,e=3.95;i.add(Mt(.07,.09,.3,8),"#6b4a3a",{x:t,y:.15,z:e},"matte");let n=[[.62,.75,.62],[.5,.62,1.05],[.36,.5,1.42],[.22,.36,1.72]];n.forEach(([o,c,h],u)=>i.add(Pn(o,c,12),u%2?"#3b7d52":"#2f6b45",{x:t,y:h,z:e},"satin")),i.add(qe(.075),"#ffd54a",{x:t,y:1.95,z:e},"glow",!1);let s=["#e53935","#ffd166","#5aa9ff","#f5f5f5"],r=0;n.forEach(([o,c,h])=>{for(let u=0;u<5;u+=1){let d=u/5*Math.PI*2+Ze(r,9),p=.15+Ze(r,10)*.35,g=o*(1-p)*.98+.02;i.add(Zt(.032,8,6),s[r%s.length],{x:t+Math.cos(d)*g,y:h-c/2+p*c,z:e+Math.sin(d)*g},"glow",!1),r+=1}});for(let[o,c,h,u,d,p,g]of[[t-.5,4.2,.28,.22,.24,"#c23b3e","#ffd166"],[t+.45,4.25,.24,.18,.24,"#2f7d4f","#f5f5f5"],[t-.05,4.38,.22,.14,.18,"#ffd166","#c23b3e"]])i.add(C(h,u,d,.01),p,{x:o,y:u/2,z:c},"satin"),i.add(C(h+.006,u+.006,.035),g,{x:o,y:u/2,z:c},"satin",!1),i.add(C(.035,u+.006,d+.006),g,{x:o,y:u/2,z:c},"satin",!1);let a=pc[0];i.add(Ge(.2,.06,Math.PI*2,8,24),"#2f6b45",{x:a,y:1.75,z:it.z0+.08},"matte",!1);for(let o=0;o<8;o+=1){let c=o/8*Math.PI*2;i.add(Zt(.025,8,6),"#e53935",{x:a+Math.cos(c)*.2,y:1.75+Math.sin(c)*.2,z:it.z0+.14},"satin",!1)}for(let o of[-1,1])i.add(C(.1,.06,.02),"#c62828",{x:a+o*.05,y:1.53,z:it.z0+.15,rz:o*.5},"satin",!1);let l=it.z0+.072;for(let o of[-1.65,-.55,.55,1.65])i.add(C(1,.07,.012),"#ffffff",{x:o,y:1.09,z:l},"glow",!1);for(let o=0;o<16;o+=1)i.add(C(.022,.022,.006),"#ffffff",{x:-2.15+Ze(o,11)*4.3,y:1.15+Ze(o,12)*1,z:l+.004,rz:Math.PI/4},"glow",!1)}function ep(i,t,e=!1){t==="forest"?Jy(i,e):t==="sakura"?jy(i,e):t==="spring"?Qy(i):t==="midautumn"?tv(i):t==="halloween"?ev(i):t==="christmas"&&nv(i)}var ai=.18,iv=C(.58,.34,.008),sv=Ge(.42,.025,Math.PI*2,8,40);function rv(i){let t=document.createElement("canvas");t.width=512,t.height=512;let e=t.getContext("2d");e.fillStyle=i?"#76604b":"#c9a37c",e.fillRect(0,0,512,512);for(let s=0;s<8;s+=1){let r=s%2*128;for(let a=-1;a<3;a+=1){let l=(s*7+a*3)%5/5;e.fillStyle=i?`rgba(0,0,0,${.08+l*.08})`:`rgba(90,55,25,${.05+l*.07})`,e.fillRect(a*256+r+2,s*64+2,252,60),e.fillStyle=i?"rgba(255,255,255,0.03)":"rgba(255,255,255,0.12)",e.fillRect(a*256+r+10,s*64+20+l*20,236,2)}}let n=new $i(t);return n.wrapS=Ti,n.wrapT=Ti,n.repeat.set(3,2.2),n.colorSpace=Ye,n.anisotropy=4,n}function av(i){return i?{wall:"#4d5466",wallLow:"#434a5b",trim:"#262a33",skirt:"#2b2f38",sky:"#1d2e5c",frame:"#2c303a",deskTop:"#6b5a4a",deskFrame:"#3a3f4b",chair:"#2f3442",seat:"#3d4456",wood:"#4e3b2c",woodLight:"#5f4836",sofa:"#5a4b72",cushion:"#6d5d88",rug:"#3c3346",rugEdge:"#4a4057",rugLounge:"#2f3a4a",pot:"#8a5a44",soil:"#3a2a20",leaf:"#4f8a5b",leafLight:"#6aa86f",counter:"#4e3b2c",top:"#6b5a4a",cooler:"#b9bfc8",lampShade:"#ffd9a0"}:{wall:"#f1ece4",wallLow:"#e6ddd0",trim:"#d9cfc1",skirt:"#e9e4dc",sky:"#bfe3ff",frame:"#e8e2d8",deskTop:"#e8dccb",deskFrame:"#9aa1ab",chair:"#4c5566",seat:"#5c677c",wood:"#a5784f",woodLight:"#bf9468",sofa:"#7f9cc0",cushion:"#9bb4d4",rug:"#d9cbe0",rugEdge:"#c9b8d3",rugLounge:"#c9d6e3",pot:"#c1785a",soil:"#5a4030",leaf:"#4f8a5b",leafLight:"#6aa86f",counter:"#a5784f",top:"#e8dccb",cooler:"#d9dde3",lampShade:"#fff1d6"}}function ov(i){let t=new ie,e=$f(i.dressing),n=Kf(av(i.dark),e,i.dark),s=i.dark||ld(e),r=it.x1-it.x0,a=it.z1-it.z0;t.add(C(r+.1,.12,a+.1),n.skirt,{y:-.3},"matte",!1),t.add(C(r+.12,.05,.05),n.trim,{y:-.21,z:it.z1+.06},"satin",!1),t.add(C(.05,.05,a+.12),n.trim,{x:it.x1+.06,y:-.21},"satin",!1);let l=.95;t.add(C(r,l,ai+.02),n.wallLow,{y:l/2,z:it.z0-ai/2}),t.add(C(r,it.height-l,ai),n.wall,{y:l+(it.height-l)/2,z:it.z0-ai/2}),t.add(C(ai+.02,l,a+ai),n.wallLow,{x:it.x0-ai/2,y:l/2,z:-ai/2}),t.add(C(ai,it.height-l,a+ai),n.wall,{x:it.x0-ai/2,y:l+(it.height-l)/2,z:-ai/2});for(let[N,B]of[[.06,.12],[l,.04],[it.height-.02,.05]])t.add(C(r,B,.04),n.trim,{y:N,z:it.z0+.02},"satin",!1),t.add(C(.04,B,a),n.trim,{x:it.x0+.02,y:N},"satin",!1);t.add(C(4.7,1.36,.06,.02),n.frame,{y:1.62,z:it.z0+.03},"satin",!1);for(let N of[-1.65,-.55,.55,1.65])t.add(C(1.04,1.14,.02),n.sky,{x:N,y:1.62,z:it.z0+.065},"glow",!1);for(let N of[-1.1,0,1.1])t.add(C(.06,1.16,.05),n.frame,{x:N,y:1.62,z:it.z0+.08},"satin",!1);if(t.add(C(4.6,.04,.05),n.frame,{y:1.62,z:it.z0+.08},"satin",!1),t.add(C(4.9,.05,.16,.015),n.trim,{y:.92,z:it.z0+.08},"satin",!1),s){for(let[N,B]of[[-1.8,1.95],[-.6,1.8],[.5,2],[1.6,1.75],[-1.3,1.45],[.9,1.4],[1.9,2.05],[-.2,2.1]])t.add(C(.03,.03,.01),"#ffffff",{x:N,y:B,z:it.z0+.08},"glow",!1);ld(e)||t.add(Mt(.13,.13,.01,20),"#fff1c4",{x:1.55,y:1.95,z:it.z0+.08,rx:Math.PI/2},"glow",!1)}else for(let[N,B,J]of[[-1.5,1.95,1],[.9,1.75,.8]])for(let[tt,lt,St]of[[0,0,.12],[.13,.02,.09],[-.12,-.01,.08]])t.add(Zt(St*J,10,6),"#ffffff",{x:N+tt*J,y:B+lt*J,z:it.z0+.075,sz:.2},"glow",!1);t.add(C(1,.76,.05,.015),n.woodLight,{x:-4.05,y:1.62,z:it.z0+.03},"satin",!1),t.add(C(.88,.64,.02),"#f3efe7",{x:-4.05,y:1.62,z:it.z0+.06},"matte",!1);for(let[N,B,J,tt,lt]of[[-4.25,1.7,.3,.36,"#e07a5f"],[-3.9,1.52,.4,.22,"#3d405b"],[-3.8,1.78,.18,.18,"#f2cc8f"]])t.add(C(J,tt,.01),lt,{x:N,y:B,z:it.z0+.075},"matte",!1);t.add(Mt(.27,.27,.04,32),"#fbfaf7",{x:3.6,y:1.85,z:it.z0+.04,rx:Math.PI/2},"satin",!1),t.add(Ge(.27,.025,Math.PI*2,6,32),"#3b3b40",{x:3.6,y:1.85,z:it.z0+.06},"metal",!1);for(let N=0;N<12;N+=1){let B=N/12*Math.PI*2;t.add(C(.018,N%3===0?.05:.03,.01),"#3b3b40",{x:3.6+Math.sin(B)*.21,y:1.85+Math.cos(B)*.21,z:it.z0+.065,rz:-B},"matte",!1)}for(let N=0;N<Wh;N+=1){let{x:B,z:J}=Yr(N),tt=es.width+(N===0?.2:0);t.add(C(tt,.045,es.depth,.015),n.deskTop,{x:B,y:.645,z:J},"satin");for(let St of[-1,1])t.add(C(.04,.62,es.depth-.06,.01),n.deskFrame,{x:B+St*(tt/2-.05),y:.31,z:J},"metal");t.add(C(tt-.14,.28,.02),n.deskFrame,{x:B,y:.46,z:J+es.depth/2-.06},"metal"),t.add(C(.22,.014,.14,.006),"#2a2d35",{x:B,y:.674,z:J+.2},"metal"),t.add(C(.04,.2,.03),"#5d6470",{x:B,y:.77,z:J+.22},"metal"),t.add(C(.64,.4,.035,.014),"#1d2027",{x:B,y:1,z:J+.2},"satin"),t.add(C(.38,.018,.13,.006),"#2a2d35",{x:B,y:.676,z:J-.12},"satin"),t.add(C(.34,.006,.1),"#3d414b",{x:B,y:.687,z:J-.12},"matte",!1),t.add(C(.06,.024,.09,.011),"#2a2d35",{x:B+.29,y:.68,z:J-.12},"satin",!1);let lt=N%3;N===0?(t.add(Mt(.07,.08,.02,16),"#2a2d35",{x:B-.55,y:.678,z:J+.15},"metal"),t.add(C(.02,.36,.02),"#5d6470",{x:B-.55,y:.85,z:J+.1,rx:-.35},"metal"),t.add(Pn(.09,.12,16),n.lampShade,{x:B-.55,y:1.02,z:J-.02,rx:Math.PI*.85},i.dark?"glow":"satin",!1)):lt===0?(t.add(Mt(.045,.04,.1,14),"#fbfaf7",{x:B-.38,y:.72,z:J-.05},"satin",!1),t.add(Ge(.03,.008,Math.PI*2,6,12),"#fbfaf7",{x:B-.33,y:.72,z:J-.05},"satin",!1)):lt===1?(t.add(Mt(.06,.05,.09,12),n.pot,{x:B-.4,y:.71,z:J+.05},"matte",!1),t.add(qe(.08),n.leafLight,{x:B-.4,y:.81,z:J+.05},"matte",!1)):(t.add(C(.22,.02,.28,.005),["#3d6fa5","#c06c84","#e0a13a"][N%3],{x:B-.36,y:.678,z:J-.05,ry:.2},"matte",!1),t.add(Mt(.008,.008,.16,6),"#1d2027",{x:B-.3,y:.692,z:J-.06,rz:Math.PI/2,ry:.5},"satin",!1)),t.add(C(.46,.07,.44,.03),n.seat,{x:B,y:.29,z:Fi},"matte"),t.add(C(.44,.46,.06,.03),n.chair,{x:B,y:.62,z:Fi-.23,rx:-.08},"matte"),t.add(C(.05,.2,.03),"#3a3f4b",{x:B,y:.4,z:Fi-.22},"metal");for(let St of[-1,1])t.add(C(.04,.12,.04),"#3a3f4b",{x:B+St*.24,y:.37,z:Fi-.02},"metal"),t.add(C(.06,.025,.24,.01),n.chair,{x:B+St*.24,y:.44,z:Fi-.02},"matte");t.add(Mt(.025,.025,.2,10),"#5d6470",{x:B,y:.16,z:Fi},"metal");for(let St=0;St<5;St+=1){let wt=St/5*Math.PI*2;t.add(C(.04,.025,.24),"#3a3f4b",{x:B+Math.sin(wt)*.12,y:.05,z:Fi+Math.cos(wt)*.12,ry:wt},"metal",!1),t.add(Zt(.025,8,6),"#1d2027",{x:B+Math.sin(wt)*.24,y:.025,z:Fi+Math.cos(wt)*.24},"satin",!1)}}let o=2,c=(fn.x0+fn.x1)/2,h=(fn.z0+fn.z1)/2,u=fn.x1-fn.x0,d=fn.z1-fn.z0;for(let N of[fn.z0,fn.z1])t.add(C(u,o,.05,.01),n.wood,{x:c,y:o/2,z:N},"satin");t.add(C(.03,o,d),n.woodLight,{x:fn.x0+.02,y:o/2,z:h},"matte",!1);let p=["#b5523b","#3d6fa5","#e0a13a","#4f8a5b","#7b5ea7","#c06c84","#2f4858","#d9c5a0"];for(let N=0;N<5;N+=1){let B=.04+N*.48;if(t.add(C(u,.035,d,.008),n.wood,{x:c,y:B,z:h},"satin"),N===4)break;let J=fn.z0+.08,tt=N*3;for(;J<fn.z1-.14;){let lt=.06+tt*37%5*.012,St=.26+tt*13%4*.035,wt=tt%9===4?.22:0;t.add(C(.22,St,lt,.006),p[tt%p.length],{x:fn.x0+.17,y:B+.02+St/2,z:J+lt/2+wt*.3,rx:wt},"matte",!1),J+=lt+.01+wt*.4,tt+=1}}t.add(Mt(.06,.08,.2,14),"#e8e2d8",{x:c,y:o+.12,z:fn.z0+.35},"satin",!1),t.add(qe(.09),n.leaf,{x:c,y:o+.27,z:fn.z0+.35},"matte",!1);let g=(ni.z0+ni.z1)/2,M=ni.z1-ni.z0;t.add(C(.04,1.08,M+.08,.012),"#aeb5bf",{x:ni.x,y:1.45,z:g},"metal"),t.add(C(.02,1,M),"#fcfcfa",{x:ni.x+.025,y:1.45,z:g},"satin",!1),t.add(C(.08,.025,M,.008),"#aeb5bf",{x:ni.x+.06,y:.93,z:g},"metal",!1);for(let[N,B]of[[-.3,"#d1495b"],[-.18,"#3f88c5"],[.1,"#2a9d8f"]])t.add(Mt(.012,.012,.12,8),B,{x:ni.x+.07,y:.955,z:g+N,rx:Math.PI/2},"satin",!1);t.add(Mt(1.32,1.32,.015,48),n.rug,{x:Wt.x,y:.008,z:Wt.z},"matte",!1),t.add(Ge(1.25,.02,Math.PI*2,4,48),n.rugEdge,{x:Wt.x,y:.016,z:Wt.z,rx:Math.PI/2},"matte",!1),t.add(Mt(Wt.radius,Wt.radius,.05,40),n.deskTop,{x:Wt.x,y:.61,z:Wt.z},"satin"),t.add(Mt(Wt.radius-.02,Wt.radius-.08,.04,40),n.deskFrame,{x:Wt.x,y:.57,z:Wt.z},"metal",!1),t.add(Mt(.06,.06,.52,14),"#5d6470",{x:Wt.x,y:.31,z:Wt.z},"metal"),t.add(Mt(.32,.36,.04,28),"#3a3f4b",{x:Wt.x,y:.03,z:Wt.z},"metal");for(let N of Zr)t.add(Mt(.2,.2,.07,20),n.seat,{x:N.x,y:.29,z:N.z},"matte"),t.add(Mt(.025,.025,.24,8),"#5d6470",{x:N.x,y:.14,z:N.z},"metal",!1),t.add(Mt(.15,.17,.025,18),"#3a3f4b",{x:N.x,y:.013,z:N.z},"metal",!1);let m=(pn.x0+pn.x1)/2,f=(pn.z0+pn.z1)/2;t.add(C(pn.x1-pn.x0,2,pn.z1-pn.z0,.02),"#23262e",{x:m,y:1,z:f},"satin"),t.add(C(.02,1.86,pn.z1-pn.z0-.08),"#30343e",{x:pn.x0-.002,y:1,z:f},"satin",!1);for(let N=0;N<7;N+=1)t.add(C(.012,.012,pn.z1-pn.z0-.16),"#16181d",{x:pn.x0-.012,y:.3+N*.22,z:f},"matte",!1);let v=(mn.x0+mn.x1)/2,A=(mn.z0+mn.z1)/2;t.add(C(mn.x1-mn.x0,.05,mn.z1-mn.z0,.012),"#5d6470",{x:v,y:.9,z:A},"metal"),t.add(C(.06,.88,.06),"#3a3f4b",{x:v,y:.44,z:A},"metal"),t.add(C(.4,.03,.5,.01),"#3a3f4b",{x:v,y:.015,z:A},"metal",!1);for(let N of[-2.75,-2.05]){t.add(C(.04,.42,.62,.012),"#1d2027",{x:mn.x1-.12,y:1.2,z:N},"satin"),t.add(C(.01,.34,.54),i.dark?"#1f6f5a":"#2f8f74",{x:mn.x1-.145,y:1.2,z:N},"glow",!1);for(let B=0;B<4;B+=1)t.add(C(.004,.02,.18+B%2*.14),"#8af0c8",{x:mn.x1-.152,y:1.3-B*.07,z:N-.12+B%2*.07},"glow",!1)}let b=(De.x0+De.x1)/2,S=(De.z0+De.z1)/2,E=De.z1-De.z0;t.add(C(1.9,.012,2.5,.004),n.rugLounge,{x:-4.6,y:.007,z:S},"matte",!1),t.add(C(De.x1-De.x0,.2,E,.05),n.sofa,{x:b,y:.14,z:S}),t.add(C(.2,.55,E,.06),n.sofa,{x:De.x0+.1,y:.42,z:S});for(let N of[De.z0+.08,De.z1-.08])t.add(C(De.x1-De.x0,.36,.16,.06),n.sofa,{x:b,y:.3,z:N});for(let N of[S-E/4+.04,S+E/4-.04])t.add(C(De.x1-De.x0-.24,.09,E/2-.14,.04),n.cushion,{x:b+.1,y:.29,z:N}),t.add(C(.14,.34,E/2-.16,.05),n.cushion,{x:De.x0+.26,y:.52,z:N,rz:-.18});t.add(C(.1,.22,.22,.05),i.accent,{x:De.x0+.36,y:.45,z:De.z1-.32,rz:-.25,ry:.3},"matte"),t.add(Mt(.14,.16,.025,18),"#2a2d35",{x:-5.62,y:.013,z:4.28},"metal",!1),t.add(Mt(.015,.015,1.5,8),"#5d6470",{x:-5.62,y:.76,z:4.28},"metal"),t.add(Mt(.14,.2,.26,20),n.lampShade,{x:-5.62,y:1.58,z:4.28},i.dark?"glow":"satin",!1);let R=(gn.x0+gn.x1)/2,x=(gn.z0+gn.z1)/2,w=gn.x1-gn.x0;t.add(C(w,.84,gn.z1-gn.z0,.02),n.counter,{x:R,y:.42,z:x});for(let N of[-w/4,w/4])t.add(C(w/2-.06,.72,.01),n.woodLight,{x:R+N,y:.44,z:gn.z0-.003},"satin",!1),t.add(C(.1,.015,.02),"#aeb5bf",{x:R+N,y:.7,z:gn.z0-.015},"metal",!1);t.add(C(w+.06,.04,gn.z1-gn.z0+.06,.012),n.top,{x:R,y:.86,z:x},"satin"),t.add(C(.3,.36,.26,.03),"#2b2e36",{x:R-.25,y:1.06,z:x},"metal"),t.add(C(.22,.02,.12,.006),"#5d6470",{x:R-.25,y:.89,z:x-.08},"metal",!1),t.add(C(.04,.04,.01),"#ff6b4a",{x:R-.25,y:1.16,z:x-.135},"glow",!1);for(let N of[.18,.32])t.add(Mt(.045,.04,.1,14),"#fbfaf7",{x:R+N,y:.93,z:x},"satin",!1);t.add(C(.36,.8,.36,.04),n.cooler,{x:Zn.x,y:.4,z:Zn.z},"satin"),t.add(C(.08,.05,.05),"#3f88c5",{x:Zn.x-.19,y:.62,z:Zn.z},"satin",!1),t.add(Mt(.15,.15,.4,20),"#8fc9ff",{x:Zn.x,y:1,z:Zn.z},"glass",!1),t.add(Mt(.05,.05,.05,12),"#3f88c5",{x:Zn.x,y:1.22,z:Zn.z},"satin",!1);let T=(de.z0+de.z1)/2;for(let N of[de.z0,de.z1])t.add(C(.14,2.2,.1,.02),n.woodLight,{x:de.x+.04,y:1.1,z:N},"satin");t.add(C(.16,.14,de.z1-de.z0+.1,.02),n.woodLight,{x:de.x+.04,y:2.2,z:T},"satin"),t.add(C(.55,.012,.95,.004),n.rugLounge,{x:de.x-.4,y:.007,z:T},"matte",!1);let P=2.2,D=i.dark?"#7fb6d6":"#cfe8f4",G=i.dark?"#8a93a3":"#aeb5bf",U=fe.z-it.z0;t.add(C(.025,P,U),D,{x:fe.x,y:P/2,z:it.z0+U/2},"glass",!1);for(let[N,B]of[[fe.x,fe.door.x0],[fe.door.x1,mn.x0]])t.add(C(B-N,P,.025),D,{x:(N+B)/2,y:P/2,z:fe.z},"glass",!1);for(let N of[.02,P])t.add(C(.05,.04,U),G,{x:fe.x,y:N,z:it.z0+U/2},"metal",!1),t.add(C(mn.x0-fe.x,.04,.05),G,{x:(fe.x+mn.x0)/2,y:N,z:fe.z},"metal",!1);for(let N of[it.z0+.7,it.z0+1.4,fe.z])t.add(C(.05,P,.05),G,{x:fe.x,y:P/2,z:N},"metal",!1);for(let N of[fe.door.x0,fe.door.x1])t.add(C(.04,P,.05),G,{x:N,y:P/2,z:fe.z},"metal",!1);let z=(Sn.x0+Sn.x1)/2,X=(Sn.z0+Sn.z1)/2,$=Sn.x1-Sn.x0,nt=Sn.z1-Sn.z0;t.add(C($,.55,nt,.02),n.wood,{x:z,y:.275,z:X},"satin"),t.add(C($-.08,.004,.01),n.woodLight,{x:z,y:.3,z:Sn.z1+.002},"matte",!1),t.add(C($-.1,.24,nt-.06,.03),i.dark?"#c9ccd2":"#eef0f3",{x:z,y:.67,z:X-.02},"satin"),t.add(C($-.16,.04,nt-.14,.012),"#3a3f4b",{x:z,y:.81,z:X-.04},"satin",!1),t.add(C(.3,.012,.16,.004),"#5d6470",{x:z,y:.6,z:Sn.z1+.04,rx:.12},"satin",!1),t.add(C(.03,.03,.01),"#38d39f",{x:z+.22,y:.74,z:Sn.z1-.03},"glow",!1),Gf(t,i.dark);for(let[N,B]of Xh.entries()){t.add(Mt(.21,.15,.38,18),n.pot,{x:B.x,y:.19,z:B.z},"satin"),t.add(Ge(.205,.02,Math.PI*2,6,18),n.pot,{x:B.x,y:.38,z:B.z,rx:Math.PI/2},"satin",!1),t.add(Mt(.19,.19,.02,16),n.soil,{x:B.x,y:.36,z:B.z},"matte",!1);let J=N%2===1;J&&t.add(Mt(.02,.025,.7,6),"#5b4636",{x:B.x,y:.7,z:B.z},"matte");let tt=J?1.05:.58,lt=[[0,0,0,.3,n.leaf],[.14,.12,.05,.2,n.leafLight],[-.12,.16,-.06,.18,n.leafLight],[.02,.3,.02,.17,n.leaf],[-.05,.06,.15,.16,n.leafLight]];for(let[St,wt,xt,K,et]of lt)t.add(qe(K*(J?.9:1)),et,{x:B.x+St,y:tt+wt,z:B.z+xt,ry:St*7},"matte")}return ep(t,e,i.dark),t}function np(i,t){let e=ov(i).build(),n=rv(i.dark),s=it.x1-it.x0,r=it.z1-it.z0,a=new ue(s,.24,r);a.translate(0,-.12,0);let l=new we({map:n,roughness:.82}),o=["#38d39f","#4aa3ff","#f2c230"],c=[new ie,new ie];for(let x=0;x<7;x+=1)for(let w=0;w<3;w+=1)c[(x+w)%2].add(C(.012,.035,.06),o[w],{x:pn.x0-.016,y:.36+x*.22,z:pn.z0+.2+w*.25},"glow",!1);let h=c.map(x=>x.build()[0].geometry),u=C(.03,.14,.01).clone().translate(0,.06,0),d=C(.02,.21,.01).clone().translate(0,.095,0),p=new we({color:"#25252a",roughness:.5}),g=new ie;for(let x=0;x<3;x+=1)g.add(C(.21,.006,.28),"#fbfaf6",{y:x*.007,ry:(x-1)*.07});let M=g.build()[0].geometry,m=fe.door.x1-fe.door.x0,f=new ie;f.add(C(m-.04,2.1,.02),i.dark?"#7fb6d6":"#cfe8f4",{y:1.07},"glass",!1);for(let x of[-m/2+.02,m/2-.02])f.add(C(.035,2.12,.035),i.dark?"#8a93a3":"#aeb5bf",{x,y:1.07},"metal",!1);f.add(C(.02,.32,.04,.008),"#5d6470",{x:m/2-.09,y:1.05,z:.03},"metal",!1);let v=f.build(),A=new ue(mn.x0-fe.x,.025,.03),b=de.z1-de.z0-.12,S=new ie;S.add(C(.05,2.06,b,.015),i.dark?"#5f4836":"#bf9468",{y:1.04,z:b/2},"satin"),S.add(C(.06,.6,b-.3,.01),i.dark?"#4e3b2c":"#a5784f",{y:1.5,z:b/2},"satin",!1),S.add(C(.1,.03,.12,.01),"#aeb5bf",{y:1,z:b-.12},"metal",!1);let E=S.build(),R=Xf();return{theme:i,finishes:t,furniture:e,floor:{geometry:a,material:l,texture:n},leds:h,hands:{hour:u,minute:d,material:p},printout:M,sandbox:{door:v,strip:A},entrance:E,aquarium:R,dispose(){R.dispose();for(let x of e)x.geometry.dispose();for(let x of E)x.geometry.dispose();for(let x of v)x.geometry.dispose();A.dispose(),a.dispose(),l.dispose(),n.dispose();for(let x of h)x.dispose();u.dispose(),d.dispose(),p.dispose(),M.dispose()}}}function ip(i){let{theme:t,finishes:e}=i,n=new ae;for(let E of Di(i.furniture,e))n.add(E);let s=new kt(i.floor.geometry,i.floor.material);s.receiveShadow=!0,s.matrixAutoUpdate=!1,n.add(s);let r=[],a=[];for(let E=0;E<Wh;E+=1){let{x:R,z:x}=Yr(E),w=new we({color:"#0e1420",emissive:"#203048",emissiveIntensity:.35,roughness:.3});a.push(w),r.push(w);let T=new kt(iv,w);T.position.set(R,1,x+.18),n.add(T)}let l=new ae;l.position.set(ni.x+.04,1.45,(ni.z0+ni.z1)/2),n.add(l);let o=new we({color:t.accent,emissive:t.accent,emissiveIntensity:1.4,transparent:!0,opacity:.85});r.push(o);let c=new kt(sv,o);c.position.set(Wt.x,.95,Wt.z),c.rotation.x=Math.PI/2,c.visible=!1,n.add(c);let h=i.leds.map(E=>{let R=new Ee({vertexColors:!0,toneMapped:!1});return r.push(R),n.add(new kt(E,R)),R}),u=new kt(i.hands.hour,i.hands.material),d=new kt(i.hands.minute,i.hands.material);u.position.set(3.6,1.85,it.z0+.08),d.position.set(3.6,1.85,it.z0+.09),n.add(u,d);let p=Yr(0),g=new Ci("#ffc978",0,3.2,1.6);g.position.set(p.x-.5,.98,p.z-.05),g.visible=!1,n.add(g);let M=new kt(i.printout,e.matte);M.position.set((Sn.x0+Sn.x1)/2,.615,Sn.z1+.05),M.rotation.x=.12,M.visible=!1,n.add(M);let m=new ae;for(let E of Di(i.sandbox.door,e))m.add(E);m.position.set((fe.door.x0+fe.door.x1)/2,0,fe.z+.045),n.add(m);let f=new Ee({color:t.dark?"#3a4558":"#c4ccd6",toneMapped:!1});r.push(f);let v=new kt(i.sandbox.strip,f);v.position.set((fe.x+mn.x0)/2,2.25,fe.z),n.add(v);let A=new ae;for(let E of Di(i.entrance,e))A.add(E);A.position.set(de.x+.04,0,de.z0+.06),n.add(A);let b=[];if(t.dark)for(let[E,R,x]of[[0,2.1,-1.8],[-5.3,1.6,4],[1.6,2,1.5]]){let w=new Ci("#ffcf8a",9,9,1.4);w.position.set(E,R,x),n.add(w),b.push(w)}let S=qf(i.aquarium,e,n,t.dark);return{group:n,screens:a,notes:l,ring:c,leds:h,clock:{hour:u,minute:d},lamps:b,deskLamp:g,printout:M,sandbox:{door:m,strip:f},entrance:A,aquarium:S,dispose(){n.removeFromParent(),S.dispose();for(let E of l.children)E.material.dispose();for(let E of r)E.dispose();for(let E of b)E.dispose();g.dispose()}}}function md(i,t,e){let n=[...i.querySelectorAll(".studio-tag, .studio-floor-sign")];for(let s=n.length-1;s>=0;s--){let r=n[s],a=r.getBoundingClientRect();if(!a.width||t<a.left||t>a.right||e<a.top||e>a.bottom)continue;let l=getComputedStyle(r);if(l.visibility!=="hidden"&&Number(l.opacity)>=.1)return r}return null}var ir=new F(-.3,.5,.2),mc={polar:.98,azimuth:.62},ja={polar:1.16,azimuth:.72},gc=7.1,Vi=it.height+.4,ea=1.2,dd=-.87,lv=1.75,xc=16,cv=7,_c=1.35,sp=1e3/30,rp=20,ud={x:$r.x,z:$r.z},fd={x:de.x,z:(de.z0+de.z1)/2},hv=1.5,dv=1.35,pd=new F(-5,11,8),uv=C(.01,.2,.22,.004),ap={x:(fe.door.x0+fe.door.x1)/2,z:fe.z},fv=14,pv=1.6,mv=1e3/12,gv=4e3,xv=.75,_v=1e3/30,yv=1e3,yc={polar:1.02,azimuth:.5},na=class{constructor(t){le(this,"from");le(this,"to");le(this,"start",0);le(this,"seconds",0);this.from=t,this.to=t}get target(){return this.to}set(t,e,n){t!==this.to&&(this.from=this.value(e),this.to=t,this.start=e,this.seconds=n)}value(t){return this.seconds<=0?this.to:this.from+(this.to-this.from)*op(Math.min(1,(t-this.start)/this.seconds))}done(t){return this.seconds<=0||t-this.start>=this.seconds}};function op(i){return i<.5?4*i*i*i:1-(-2*i+2)**3/2}function Ls(i){return`${i.x.toFixed(2)},${i.z.toFixed(2)}`}function vv(i,t){let{actor:e}=i;return i.errand?i.errand.phase==="carry"?"carry":"operate":e.state==="waiting"?"raise":e.state==="failed"?"slump":e.state==="answering"?"type":e.state==="working"?e.spot==="shelf"?"read":e.spot==="terminal"||e.spot==="sandbox"?"operate":e.spot==="board"?"write":e.spot==="table"?"talk":e.spot==="window"?"gaze":e.activity==="search"?"browse":e.activity==="read"?"paper":e.activity==="thinking"?"think":"type":nc.includes(t)?"gaze":t===Xa[0]||t.x===Xa[1].x&&t.z===Xa[1].z?"sip":"rest"}function lp(i,t,e,n,s="room"){let r=s,a=()=>e.pixelRatio??(r==="backdrop"?xv:Math.min(window.devicePixelRatio||1,1.25)),l=Math.min(Math.max(e.speed??1,.25),4),o=new Wr({antialias:!0,alpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:e.requireGpu===!0});o.setPixelRatio(a()),o.shadowMap.enabled=!0,o.shadowMap.type=Ji,o.shadowMap.autoUpdate=!1,o.outputColorSpace=Ye,o.toneMapping=Zs,o.toneMappingExposure=e.dark?1.05:1,o.domElement.classList.add("studio-canvas"),o.domElement.setAttribute("aria-hidden","true"),i.prepend(o.domElement);let c=new Hs,h=new tn(30,1,.5,160),u=new jr(h,o.domElement);u.target.copy(ir),u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.6,u.zoomSpeed=.8,u.enabled=r==="room",i.dataset.mode=r,c.add(new Xs(e.dark?"#9fb0e0":"#fff6ea",e.dark?"#3a3040":"#b8a48c",e.dark?1.35:1.5));let d=new Ki(e.dark?"#b9c8ff":"#fff1dc",e.dark?1.5:2.2);d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.camera.near=1,d.shadow.bias=-6e-4,d.shadow.radius=3,c.add(d,d.target);let p=new Ki(e.dark?"#5b4b8a":"#cfe3ff",e.dark?.35:.6);p.position.set(9,5,-3),c.add(p);let g=jl(),M=np({dark:e.dark,accent:e.accent,dressing:e.dressing},g),m="small",f=e.dark?"#3b4252":"#d8d2c8",v=it.x1-it.x0,A=it.z1-it.z0,b=new ie;for(let[Y,j]of[[it.x1+.13,it.z1+.13],[it.x1+.13,it.z0-.05],[it.x0-.05,it.z1+.13]])b.add(C(.26,it.height,.26,.03),f,{x:Y,y:it.height/2,z:j},"satin"),b.add(C(.3,.06,.3,.01),e.dark?"#4a5263":"#e6e0d6",{x:Y,y:it.height-.03,z:j},"satin",!1);let S=b.build(),E=new ie;E.add(C(v+.5,.36,A+.5),e.dark?"#2b2f38":"#e9e4dc",{y:-.18},"matte",!1),E.add(C(v+.3,.02,A+.3),e.dark?"#353a45":"#d9d3c8",{y:.01},"matte",!1);for(let[Y,j,ft,Et]of[[v+.5,.14,0,it.z0-.18],[v+.5,.14,0,it.z1+.18],[.14,A+.5,it.x0-.18,0],[.14,A+.5,it.x1+.18,0]])E.add(C(Y,.42,j,.02),f,{x:ft,y:.21,z:Et},"satin");E.add(C(1.6,.6,1.1,.04),e.dark?"#4d5466":"#c9c3b8",{x:-3.2,y:.3,z:-2.6},"satin");for(let Y of[-.45,0,.45])E.add(Mt(.17,.17,.04,16),"#2a2d35",{x:-3.2+Y,y:.62,z:-2.6},"metal",!1);for(let Y=0;Y<2;Y+=1)for(let j=0;j<3;j+=1){let ft=.4+j*1.25,Et=.6+Y*1.15;E.add(C(1.1,.04,.9,.01),e.dark?"#1c2a4a":"#2c4a7a",{x:ft,y:.42,z:Et,rx:-.3},"satin"),E.add(C(.04,.32,.04),"#8a919c",{x:ft,y:.18,z:Et-.3},"metal",!1)}E.add(Mt(.04,.05,1.6,8),f,{x:4.2,y:.8,z:-3.4},"metal"),E.add(Zt(.09,10,8),"#ff3b30",{x:4.2,y:1.65,z:-3.4},"glow",!1);let R=new ae;for(let Y of Di(E.build(),g))R.add(Y);let x=new na(0),w=!1,T=new ie;T.add(C(v+2*ea,.5,A+2*ea,.04),e.dark?"#262a33":"#cfc8bc",{y:dd+.25},"matte",!1),T.add(C(v+2.2,.03,A+2.2),e.dark?"#2f4a3a":"#9cc49a",{y:-.36},"matte",!1),T.add(C(1.6,.035,1.1),e.dark?"#3a3f4b":"#e6e0d6",{x:4.4,y:-.355,z:it.z1+.7},"matte",!1);for(let[Y,j]of[[-6.6,5.2],[6.6,5.2],[-6.6,-5],[6.7,-1]])T.add(qe(.4),"#4f8a5b",{x:Y,y:-.1,z:j},"matte"),T.add(qe(.26),"#6aa86f",{x:Y+.2,y:.1,z:j-.1},"matte");let P=new ae;for(let Y of Di(T.build(),g))P.add(Y);c.add(R,P);let D=document.createElement("canvas");D.width=D.height=128;let G=D.getContext("2d");if(G){let Y=G.createRadialGradient(64,64,0,64,64,64);Y.addColorStop(0,e.dark?"rgba(0, 0, 0, 0.55)":"rgba(38, 48, 78, 0.28)"),Y.addColorStop(.5,e.dark?"rgba(0, 0, 0, 0.25)":"rgba(38, 48, 78, 0.12)"),Y.addColorStop(1,"rgba(0, 0, 0, 0)"),G.fillStyle=Y,G.fillRect(0,0,128,128)}let U=new $i(D);U.colorSpace=Ye;let z=new kt(new Gs(v+9,A+9),new Ee({map:U,transparent:!0,depthWrite:!1,toneMapped:!1}));z.rotation.x=-Math.PI/2,z.position.y=-.26,z.renderOrder=-1,c.add(z);let X=new ii(Tf()),$=new Map,nt=[],N=e.reducedMotion,B=!1,J=!1,tt=null,lt=null,St="",wt="",xt="",K=!1,et=null,mt=()=>nt.length>=2,It=()=>tt===null?void 0:$.get(tt),Tt=()=>mt()&&tt===null,Yt=Y=>{let j=dn.degToRad(h.fov)/2,ft=Math.atan(Math.tan(j)*h.aspect);return Y/Math.sin(Math.min(j,ft))},Se=(Y,j,ft,Et,_)=>{let I=new F().setFromSpherical(new Fn(1,j,ft)),V=new F(0,1,0).cross(I).normalize(),O=I.clone().cross(V),H=Math.tan(dn.degToRad(h.fov)/2),rt=H*h.aspect,ht=new F,yt=0;for(let vt=0;vt<8;vt+=1){ht.set(vt&1?_.x:Et.x,vt&2?_.y:Et.y,vt&4?_.z:Et.z).sub(Y);let Ut=ht.dot(I);yt=Math.max(yt,Ut+Math.abs(ht.dot(V))/rt,Ut+Math.abs(ht.dot(O))/H)}return yt},Qt=()=>nt.length*Vi+.6,ne=()=>{let Y=nt[0],j=Y?.members.get("lead"),ft=j?.person.position??Wa(0),Et=j!==void 0&&j.actor.state!=="idle"&&j.actor.state!=="done"&&j.actor.state!=="stopped",_=new F(Math.cos(yc.azimuth),0,-Math.sin(yc.azimuth)),I=h.aspect<1,V=Y!==void 0&&[...Y.members.values()].some(ht=>!ht.actor.lead&&(ht.actor.state==="working"||ht.actor.state==="arriving"||ht.actor.state==="waiting")),O=(ht,yt)=>{if(!I)return ht;let vt=ht.radius*Math.tan(dn.degToRad(h.fov)/2);return{...ht,target:ht.target.clone().setY(ht.target.y-2*yt*vt/Math.sin(ht.polar))}};if(V)return O({target:ir.clone().addScaledVector(_,I?0:-.9),radius:Yt(gc)*.52,...yc},.08);let H=e.centered===!0,rt=ir.clone().lerp(new F(ft.x,.75,ft.z),H?1:I?.85:.7).addScaledVector(_,H||I?0:-1.1);return O({target:rt,radius:Yt(gc)*(Et?.31:.38)*(H&&I?.85:1),...yc},H?.06:.18)},se=()=>{if(r==="backdrop")return ne();if(Tt()){let ft=Qt(),Et=new F(Math.cos(ja.azimuth),0,-Math.sin(ja.azimuth)).multiplyScalar(gc*.3),_=new F(ir.x,ft/2-.5,ir.z).add(Et),I=new F(it.x0-ea,dd,it.z0-ea),V=new F(it.x1+ea,nt.length*Vi+lv,it.z1+ea);return{target:_,radius:Se(_,ja.polar,ja.azimuth,I,V)*1.04,...ja}}let Y=It()?.index??0,j=ir.clone().setY(ir.y+Y*Vi);if(h.aspect<1){let ft=Y*Vi,Et=new F(it.x0,ft,it.z0),_=new F(it.x1,ft+it.height,it.z1);return{target:j,radius:Se(j,mc.polar,mc.azimuth,Et,_)*1.02,...mc}}return{target:j,radius:Yt(gc),...mc}},te=()=>{let Y=new Fn().setFromVector3(h.position.clone().sub(u.target));return{target:u.target.clone(),radius:Y.radius,polar:Y.phi,azimuth:Y.theta}},ve=Y=>{u.target.copy(Y.target),h.position.setFromSpherical(new Fn(Y.radius,Y.polar,Y.azimuth)).add(Y.target),h.lookAt(Y.target)},Ne=()=>{let Y=se();u.minDistance=Y.radius*.45,u.maxDistance=Y.radius*1.5,u.minPolarAngle=.35,u.maxPolarAngle=Tt()?1.45:1.28,u.minAzimuthAngle=-.4,u.maxAzimuthAngle=1.5},ze=Y=>{let j=se();if(!Y||N||!K){lt=null,u.enabled=r==="room",ve(j),Ne(),u.update();return}lt={from:te(),to:j,start:performance.now()/1e3},u.enabled=!1},xe=Y=>{if(!lt)return;let j=op(Math.min(1,(Y-lt.start)/_c)),{from:ft,to:Et}=lt,_=Math.sin(j*Math.PI)*(Tt()?.04:.08);ve({target:ft.target.clone().lerp(Et.target,j),radius:dn.lerp(ft.radius,Et.radius,j)*(1+_),polar:dn.lerp(ft.polar,Et.polar,j),azimuth:dn.lerp(ft.azimuth,Et.azimuth,j)}),Y-lt.start>=_c&&(lt=null,u.enabled=r==="room",ve(Et),Ne(),u.update())},be=(Y,j=!1)=>{let ft=N||j?0:_c,Et=It();for(let V of nt){let O=mt()&&Et!==void 0&&V.index>Et.index;V.y.set(V.index*Vi+(O?xc:0),Y,ft)}let _=nt.length*Vi;mt()?w||(w=!0,x=new na(_+xc)):w=!1,x.set(_+(mt()&&Et!==void 0?xc:0),Y,ft);let I=Tt()?`building|${nt.length}`:`floor|${Et?.index??0}`;I!==wt&&(wt=I,ze(!j))},q=Y=>{let{actor:j,tag:ft,bubble:Et}=Y;ft.dataset.state=j.state,ft.dataset.lead=j.lead?"true":"false",ft.querySelector(".studio-tag-name").textContent=j.name,ft.querySelector(".studio-tag-state").textContent=j.stateLabel,ft.setAttribute("aria-label",`${j.name}: ${j.stateLabel}`),Y.tagSize=null,Et.textContent=j.bubble??"",Et.hidden=!j.bubble,Et.dataset.state=j.state},$e=Y=>{let{view:j}=Y;Y.sign.dataset.busy=j.busy?"true":"false",Y.sign.querySelector(".studio-floor-number").textContent=j.number,Y.sign.querySelector(".studio-floor-title").textContent=j.title,Y.sign.querySelector(".studio-floor-summary").textContent=j.summary,Y.sign.setAttribute("aria-label",`${j.number} ${j.title}: ${j.summary}`),Y.signWidth=Y.sign.offsetWidth},Me=(Y,j,ft,Et)=>{let _=Wa(ft),I=!!j.leaves&&j.state!=="working"&&j.state!=="arriving"&&j.state!=="waiting"&&j.state!=="answering",V=new Qr(j.id,j.look,Y.first&&!I?_:ud,e.accent,g);Y.first&&!I&&(V.heading=Math.atan2(_.face.x-_.x,_.face.z-_.z)),V.root.visible=!I,Y.group.add(V.root);let O=document.createElement("button");O.type="button",O.className="studio-tag",O.tabIndex=-1;let H=document.createElement("span");H.className="studio-tag-dot";let rt=document.createElement("span");rt.className="studio-tag-name";let ht=document.createElement("span");ht.className="studio-tag-state",O.append(H,rt,ht),O.addEventListener("click",()=>n.pick(Y.id,j.id));let yt=document.createElement("div");yt.className="studio-bubble",t.append(yt,O);let vt={person:V,actor:j,desk:ft,tag:O,bubble:yt,since:Et,idleNext:Et+4+Math.random()*6,idlePlace:null,spotSince:Et,errands:new Set(j.errand?[j.errand]:[]),errand:null,gone:I,enters:0,key:I?Ls($r):"",tagSize:null};return q(vt),vt},L=Y=>{Y.person.dispose(),Y.tag.remove(),Y.bubble.remove()},y=(Y,j)=>{let ft=new ae;ft.userData.floorId=Y.id;let Et=ip(M);Et.aquarium.setFish(m),ft.add(Et.group);let _=new ae;for(let O of Di(S,g))_.add(O);ft.add(_);let I=document.createElement("button");I.type="button",I.className="studio-floor-sign",I.tabIndex=-1;for(let O of["studio-floor-number","studio-floor-title","studio-floor-summary"]){let H=document.createElement("span");H.className=O,I.append(H)}I.addEventListener("click",()=>n.pickFloor(Y.id)),I.style.visibility="hidden",t.append(I);let V={id:Y.id,index:j,view:Y,group:ft,room:Et,posts:_,members:new Map,first:!0,notesSignature:"",y:new na(j*Vi),sign:I,signWidth:0};return ft.position.y=j*Vi,c.add(ft),V},Z=Y=>{for(let j of Y.members.values())L(j);Y.members.clear(),Y.room.dispose(),Y.group.removeFromParent(),Y.sign.remove()},Q=(Y,j,ft)=>{let Et=new Set(j.map(V=>V.id));for(let[V,O]of Y.members)Et.has(V)||(L(O),Y.members.delete(V));let _=1,I=0;for(let V of j){let O=V.lead?0:_++,H=Y.members.get(V.id);if(!H){let rt=Me(Y,V,O,ft);!Y.first&&!rt.gone&&(rt.enters=ft+hv*I++),Y.members.set(V.id,rt);continue}H.actor.state!==V.state&&(H.since=ft,V.state==="done"&&H.person.cheer(ft)),H.actor.spot!==V.spot&&(H.spotSince=ft),H.actor=V,H.desk=O,q(H)}Y.first=!1},st=Y=>{let j=performance.now()/1e3,ft=$.size===0,Et=new Set(Y.map(H=>H.id));for(let[H,rt]of $)Et.has(H)||(Z(rt),$.delete(H));let _=[],I=[];Y.forEach((H,rt)=>{let ht=$.get(H.id);ht||(ht=y(H,rt),$.set(H.id,ht),I.push(ht)),ht.index=rt,ht.view=H,$e(ht),Q(ht,H.cast,j),_.push(ht)});let V=mt();nt=_,mt()?(!V||tt!==null&&!$.has(tt))&&(tt=null):tt=nt[0]?.id??null;let O=It();for(let H of I){let rt=mt()&&O!==void 0&&H.index>O.index,ht=H.index*Vi+(rt?xc:0);H.y=new na(ht+(Tt()&&!ft&&!N?cv:0)),H.y.set(ht,j,_c),H.group.position.y=H.y.value(j)}be(j,ft)},_t=(Y,j)=>{let ft=new Map,Et=(_,I)=>{for(let V of _){let O=Ls(V);if(!ft.has(O))return ft.set(O,1),V}return I};for(let _ of Y.members.values()){let{actor:I,person:V}=_,O=Wa(_.desk),H=I.state==="idle"||I.state==="stopped"||I.state==="done"&&j-_.since>rp;I.errand&&!_.errands.has(I.errand)&&(_.errands.add(I.errand),N||(_.errand={phase:"fetch",at:null})),_.errand&&(H||I.state==="waiting"||I.state==="failed")&&(_.errand=null);let rt=!!I.leaves&&(H||I.state==="failed"&&j-_.since>rp);!rt&&_.gone&&(_.gone=!1,V.root.visible=!0);let ht;if(rt)ht=$r,_.key===Ls($r)&&!V.walking&&!_.gone&&(_.gone=!0,V.root.visible=!1);else if(_.errand){let vt=_.errand,Ut=$t=>_.key===Ls($t)&&!V.walking;vt.phase==="fetch"&&Ut(qh)?(vt.at??(vt.at=j),j-vt.at>pv&&(vt.phase="carry")):vt.phase==="carry"&&Ut(O)&&(_.errand=null),ht=_.errand?.phase==="fetch"?qh:O}else if(H){if(!N&&r==="room"&&j>_.idleNext&&!V.walking){let vt=[O,...Xa].filter(Ut=>Ut===O||!ft.has(Ls(Ut)));_.idlePlace=vt[Math.floor(Math.random()*vt.length)]??O,_.idleNext=j+(I.lead?22:12)+Math.random()*16}ht=_.idlePlace??O}else _.idlePlace=null,_.idleNext=j+6,ht=I.spot==="shelf"?Et(bf,O):I.spot==="terminal"?Et(Sf,O):I.spot==="sandbox"?Et(Ef,O):I.spot==="door"?Et([wf],O):I.spot==="table"?Et(I.lead?[Zr[3],...Zr]:Zr,O):I.spot==="board"?Et([Mf],O):I.spot==="window"?nc[j-_.spotSince>fv&&!N?Math.floor((j-_.spotSince)/7)%2:0]:O;j<_.enters&&(ht={x:ud.x,z:ud.z,face:fd,sit:!1}),ft.set(Ls(ht),1);let yt=Ls(ht);yt!==_.key&&(_.key=yt,V.goTo(ht,X.path(V.position,ht))),V.action=vv(_,ht)}},Ct=(Y,j)=>{let{room:ft,members:Et}=Y,_=new Map;for(let pt of Et.values())pt.person.seated&&pt.key===Ls(Wa(pt.desk))&&_.set(pt.desk,pt);ft.screens.forEach((pt,He)=>{let ce=_.get(He),xn=ce?.person.action,kn=xn==="type"||xn==="think"||xn==="browse",Hn=xn==="browse";pt.emissive.set(Hn?e.dark?"#8ab4ea":"#9cc3f2":kn?e.dark?"#3d7bd9":"#4b8fe6":"#203048"),pt.emissiveIntensity=kn?(Hn?1:.9)+(N?0:Math.sin(j*(Hn?3:7)+He)*(Hn?.14:.08)):ce?.45:.25});let I=[...Et.values()].filter(pt=>!pt.actor.lead&&(pt.actor.state==="working"||pt.actor.state==="arriving")),V=I.map(pt=>pt.actor.look.shirt).join();if(V!==Y.notesSignature){Y.notesSignature=V;for(let pt of[...ft.notes.children])ft.notes.remove(pt),pt.material.dispose();I.forEach((pt,He)=>{let ce=new kt(uv,new we({color:pt.actor.look.shirt,roughness:.9}));ce.position.set(0,.22-Math.floor(He/2)*.28,-.45+He%2*.32),ce.rotation.x=(He%2?-1:1)*.06,ft.notes.add(ce)})}let O=Et.get("lead"),ht=[...Et.values()].every(pt=>pt.actor.lead)&&O!==void 0&&(O.actor.state==="working"||O.actor.state==="answering"||O.actor.state==="waiting"||O.errand!==null)?e.dark?6:2.5:0;ft.deskLamp.intensity+=(ht-ft.deskLamp.intensity)*(N?1:.08),ft.printout.visible=[...Et.values()].some(pt=>pt.errand?.phase==="fetch");let yt=[...Et.values()].some(pt=>Math.hypot(pt.person.position.x-ap.x,pt.person.position.z-ap.z)<1),vt=ft.sandbox.door,$t=(fe.door.x0+fe.door.x1)/2-(yt?(fe.door.x1-fe.door.x0)*.9:0);vt.position.x+=($t-vt.position.x)*(N?1:.12);let re=[...Et.values()].some(pt=>pt.actor.spot==="sandbox"&&pt.person.action==="operate"&&!pt.person.walking),Ft=[...Et.values()].some(pt=>pt.actor.spot==="door"&&pt.actor.state==="waiting"),pe=N?1:.75+Math.sin(j*3)*.25;ft.sandbox.strip.color.set(re?"#38d39f":Ft?"#f2b33d":e.dark?"#3a4558":"#c4ccd6"),(re||Ft)&&ft.sandbox.strip.color.multiplyScalar(pe*1.4);let ke=[...Et.values()].some(pt=>!pt.gone&&Math.hypot(pt.person.position.x-fd.x,pt.person.position.z-fd.z)<1.3);ft.entrance.rotation.y+=((ke?dv:0)-ft.entrance.rotation.y)*(N?1:.14);let Re=[...Et.values()].some(pt=>pt.actor.state==="working"&&pt.actor.spot==="table");ft.ring.visible=Re,Re&&!N&&(ft.ring.rotation.z=j*.8,ft.ring.position.y=.95+Math.sin(j*2)*.03);let Te=[...Et.values()].some(pt=>pt.person.action==="operate"&&!pt.person.walking);ft.leds.forEach((pt,He)=>{pt.color.setScalar(Te&&!N?Math.sin(j*9+He*Math.PI)>0?1.6:.25:.7)});let Xe=new Date;ft.clock.minute.rotation.z=-((Xe.getMinutes()+Xe.getSeconds()/60)/60)*Math.PI*2,ft.clock.hour.rotation.z=-((Xe.getHours()%12+Xe.getMinutes()/60)/12)*Math.PI*2},at=Y=>{let j=lt===null&&x.done(Y);for(let rt of nt)rt.group.position.y=rt.y.value(Y),j&&(j=rt.y.done(Y));R.position.y=x.value(Y);let ft=It(),Et=mt()&&(ft===void 0||!j);R.visible=Et,P.visible=Et,z.position.y=Et?dd-.01:(ft?.group.position.y??0)-.26;for(let rt of nt){let ht=!mt()||rt===ft;rt.group.visible=Et||ht,rt.posts.visible=Et,rt.room.lamps.forEach((yt,vt)=>{yt.visible=ht&&j||Et&&vt===0}),rt.room.deskLamp.visible=ht&&j}let _=Et?Qt():it.height,I=Et?_/2-.5:(ft?.index??0)*Vi+1,V=Et?Math.max(9,(15+.66*_)/2+1):9,O=`${I.toFixed(2)}|${V.toFixed(2)}`;if(O!==St){St=O,d.target.position.set(0,I,0),d.position.copy(pd).multiplyScalar(1+V/pd.length()).add(d.target.position);let rt=d.shadow.camera;rt.left=-V,rt.right=V,rt.top=V,rt.bottom=-V,rt.far=2*(pd.length()+V)+10,rt.updateProjectionMatrix()}let H=`${ft===void 0&&mt()?"building":"floor"}|${j}`;return H!==xt&&(xt=H,t.dataset.view=ft===void 0&&mt()?"building":"floor",t.dataset.moving=j?"false":"true"),j},ct=new F,At=(Y,j,ft)=>(ct.set(Y,j,ft).project(h),{x:(ct.x*.5+.5)*i.clientWidth,y:(-ct.y*.5+.5)*i.clientHeight,z:ct.z,visible:ct.z<1&&Math.abs(ct.x)<1.2&&Math.abs(ct.y)<1.2}),Bt=Y=>{let j=te(),ft=ne(),Et=N?1:1-Math.exp(-Y*1.4);return j.target.distanceTo(ft.target)+Math.abs(j.radius-ft.radius)*.2+Math.abs(j.polar-ft.polar)+Math.abs(j.azimuth-ft.azimuth)<.01?!1:(ve({target:j.target.lerp(ft.target,Et),radius:dn.lerp(j.radius,ft.radius,Et),polar:dn.lerp(j.polar,ft.polar,Et),azimuth:dn.lerp(j.azimuth,ft.azimuth,Et)}),!0)},zt=()=>{let Y=It(),j=Tt()&&lt===null;for(let ft of nt){let Et=ft.group.position.y,_=(!mt()||ft===Y)&&lt===null,I=[...ft.members.values()].map(rt=>({member:rt,point:At(rt.person.position.x,Et+rt.person.top+.12,rt.person.position.z)})).sort((rt,ht)=>rt.point.z-ht.point.z),V=[];for(let{member:rt,point:ht}of I){let yt=_&&ht.visible&&!rt.gone,vt=!1;if(yt){let $t=rt.tagSize;$t||(rt.tag.dataset.compact="false",$t=[rt.tag.offsetWidth,rt.tag.offsetHeight],$t[0]>0&&(rt.tagSize=$t));let[re,Ft]=$t,pe=[ht.x-re/2,ht.y-Ft,ht.x+re/2,ht.y];vt=V.some(([ke,Re,Te,Xe])=>pe[0]<Te+2&&pe[2]>ke-2&&pe[1]<Xe+2&&pe[3]>Re-2),vt||V.push(pe)}rt.tag.dataset.compact!==String(vt)&&(rt.tag.dataset.compact=String(vt)),rt.tag.style.transform=`translate(${ht.x.toFixed(1)}px, ${ht.y.toFixed(1)}px) translate(-50%, -100%)`,rt.bubble.style.transform=`translate(${ht.x.toFixed(1)}px, ${(ht.y-30).toFixed(1)}px) translate(-50%, -100%)`,rt.tag.style.visibility=yt?"visible":"hidden",rt.bubble.style.visibility=yt?"visible":"hidden";let Ut=String(Math.round((1-ht.z)*1e4));rt.tag.style.zIndex=Ut,rt.bubble.style.zIndex=Ut}let O=At(it.x1+.4,Et+it.height*.5,it.z0+.6),H=Math.max(8,Math.min(O.x+12,i.clientWidth-ft.signWidth-8));ft.sign.style.transform=`translate(${H.toFixed(1)}px, ${O.y.toFixed(1)}px) translate(0, -50%)`,ft.sign.style.visibility=j&&O.visible?"visible":"hidden",ft.sign.dataset.hover=et===ft.id?"true":"false"}},Rt=()=>{o.setPixelRatio(a());let Y=Math.max(1,i.clientWidth),j=Math.max(1,i.clientHeight);o.setSize(Y,j,!1),h.aspect=Y/j,h.updateProjectionMatrix(),!K&&i.clientWidth>0&&(K=!0,ze(!1))},Ht=new ResizeObserver(()=>{Rt(),Tn()});Ht.observe(i),Rt();let Vt=new qs,Xt=new qt,W=null,Lt=Y=>{for(let j=Y;j;j=j.parent)if(typeof j.userData.floorId=="string")return j.userData.floorId;return null},dt=Y=>{if(lt)return null;let j=o.domElement.getBoundingClientRect();if(Xt.set((Y.clientX-j.left)/j.width*2-1,-((Y.clientY-j.top)/j.height)*2+1),Vt.setFromCamera(Xt,h),Tt()){let I=Vt.intersectObjects(nt.map(O=>O.group),!0)[0],V=I?Lt(I.object):null;return V?{floor:V,person:null}:null}let ft=It()??nt[0];if(!ft)return null;let Et=Vt.intersectObjects([...ft.members.values()].filter(I=>!I.gone).map(I=>I.person.root),!0)[0],_=Et?Et.object.userData.personId??null:null;return _?{floor:ft.id,person:_}:null},Pt=0,Dt=()=>{Pt=performance.now()+1500,Tn()},k=Y=>{W={x:Y.clientX,y:Y.clientY},Dt()},ot=Y=>{if(W&&Math.hypot(Y.clientX-W.x,Y.clientY-W.y)<5){let j=md(t,Y.clientX,Y.clientY),ft=j?null:dt(Y);j?j.click():ft?.person?n.pick(ft.floor,ft.person):ft&&n.pickFloor(ft.floor)}W=null},ut=Y=>{if(Y.buttons){Dt();return}let j=dt(Y);et=j&&!j.person?j.floor:null,o.domElement.style.cursor=j?"pointer":"grab"},gt=()=>{et=null};o.domElement.addEventListener("pointerdown",k),o.domElement.addEventListener("pointerup",ot),o.domElement.addEventListener("pointermove",ut),o.domElement.addEventListener("pointerleave",gt),o.domElement.addEventListener("wheel",Dt,{passive:!0});let bt=Y=>Y.preventDefault();o.domElement.addEventListener("webglcontextlost",bt);let oe=()=>Tn();o.domElement.addEventListener("webglcontextrestored",oe);let Ot=0,Ie=performance.now(),Ue=0,Qe=0,on=0,wn=!0,ss=performance.now(),rr=!0,Dn=!0,Si=0,rs=0,Qa=()=>nt.some(Y=>[...Y.members.values()].some(j=>j.actor.state==="working"||j.actor.state==="answering"||j.actor.state==="arriving"||j.actor.state==="waiting")),zs=()=>{cancelAnimationFrame(Ot),window.clearTimeout(Si),Ot=0,Si=0};function Tn(){ss=performance.now(),rr=!0,i.dataset.sleeping="false",Ot===0&&Dn&&!J&&!document.hidden&&(window.clearTimeout(Si),Si=0,Ie=performance.now(),Ot=requestAnimationFrame(Ns))}let Ds=Y=>{if(Y<=50){Ot=requestAnimationFrame(Ns);return}Si=window.setTimeout(()=>{Si=0,Ot===0&&Dn&&!J&&!document.hidden&&(Ot=requestAnimationFrame(Ns))},Y-16)},ia=Y=>lt?sp:r==="backdrop"?wn||Y<rs?_v:yv:wn||Y<Pt||Y<rs?sp:mv,Ns=Y=>{if(Ot=0,J||!Dn||document.hidden)return;let j=ia(Y);if(Y-Ue<j-2){Ds(j-(Y-Ue));return}Ue=Y;let ft=performance.now(),Et=Math.min(.05,(Y-Ie)/1e3)*l;Ie=Y;let _=Y/1e3,I=!1;if(!B)for(let O of nt){_t(O,_);for(let H of O.members.values())H.person.update(Et,_,N),I||(I=H.person.walking);Ct(O,_),O.room.aquarium.tick(_,Et,N)}wn=at(_)===!1||I||lt!==null,lt?xe(_):r==="backdrop"?wn=Bt(Et)||wn:u.update(),(wn||rr||Y<rs)&&(o.shadowMap.needsUpdate=!0,rr=!1),o.render(c,h),r==="room"&&zt(),on+=performance.now()-ft,Qe+=1,Qe>=60&&(i.dataset.drawCalls=String(o.info.render.calls),i.dataset.triangles=String(o.info.render.triangles),i.dataset.frameMs=(on/Qe).toFixed(2),Qe=0,on=0);let V=performance.now();(wn||V<Pt||V<rs||Qa()&&!B)&&(ss=V),V-ss<gv?Ds(ia(V)):i.dataset.sleeping="true"},to=()=>{document.hidden||Tn()};return document.addEventListener("visibilitychange",to),Ot=requestAnimationFrame(Ns),{update(Y){J||(st(Y),Tn())},focus(Y){J||!mt()||(tt=Y!==null&&$.has(Y)?Y:null,be(performance.now()/1e3),Tn())},setPaused(Y){B=Y,Tn()},setModel(Y){let j=kf(Y);if(j!==m){m=j;for(let ft of $.values())ft.room.aquarium.setFish(m);Tn()}},setMode(Y){J||Y===r||(r=Y,i.dataset.mode=Y,u.enabled=!1,Rt(),ze(!0),Tn())},setActive(Y){J||Y===Dn||(Dn=Y,i.dataset.active=String(Y),Dn?Tn():zs())},resetView(){ze(!0),Tn()},exercise(Y){J||(rs=performance.now()+Y,Tn())},frame(){return o.shadowMap.needsUpdate=!0,o.render(c,h),o.domElement},calm(){return!wn},dispose(){J=!0,zs(),document.removeEventListener("visibilitychange",to),Ht.disconnect(),o.domElement.removeEventListener("pointerdown",k),o.domElement.removeEventListener("pointerup",ot),o.domElement.removeEventListener("pointermove",ut),o.domElement.removeEventListener("pointerleave",gt),o.domElement.removeEventListener("wheel",Dt),o.domElement.removeEventListener("webglcontextlost",bt),o.domElement.removeEventListener("webglcontextrestored",oe),u.dispose();for(let Y of $.values())Z(Y);$.clear(),nt=[],R.removeFromParent(),P.removeFromParent();for(let Y of[R,P])Y.traverse(j=>{j instanceof kt&&j.geometry.dispose()});for(let Y of S)Y.geometry.dispose();z.removeFromParent(),z.geometry.dispose(),z.material.dispose(),U.dispose(),M.dispose(),Ql(g),o.dispose(),o.forceContextLoss(),o.domElement.remove()}}}var bv=1e3/30,Mv=1e3/12,Sv=4e3,Ev=1.1,wv=.7,gd=new F(-5,11,8),xd="__hover",Tv=6e4,sr=null,cp=0;function _d({renderer:i,finishes:t}){Ql(t),i.dispose(),i.forceContextLoss()}function Av(){window.clearTimeout(cp);let i=sr;if(sr=null,i&&!i.renderer.getContext().isContextLost())return i;i&&_d(i);let t=new Wr({antialias:!0,alpha:!0,powerPreference:"low-power"});return t.shadowMap.enabled=!0,t.shadowMap.type=Ji,t.shadowMap.autoUpdate=!1,t.outputColorSpace=Ye,t.toneMapping=Zs,t.domElement.classList.add("studio-canvas"),t.domElement.setAttribute("aria-hidden","true"),{renderer:t,finishes:jl()}}function Rv(i){i.renderer.domElement.remove(),sr&&_d(sr),sr=i,cp=window.setTimeout(()=>{sr===i&&(sr=null,_d(i))},Tv)}function Cv(i){return i<.5?4*i*i*i:1-(-2*i+2)**3/2}function Pv(i){return 1-(1-i)**3}function Iv(i){return i*i*(2-i)}function hp(i,t,e,n,s){let r=performance.now(),a=Av(),{renderer:l}=a;l.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),l.toneMappingExposure=e.dark?1.05:1,l.domElement.style.cursor="",delete i.dataset.drawn,delete i.dataset.leaving,i.prepend(l.domElement);let o=new Hs,c=new tn(30,1,.5,260),h=new jr(c,l.domElement);h.enableDamping=!0,h.dampingFactor=.08,h.enablePan=!1,h.rotateSpeed=.6,h.zoomSpeed=.8,o.add(new Xs(e.dark?"#9fb0e0":"#fff6ea",e.dark?"#3a3040":"#b8a48c",e.dark?1.35:1.5));let u=new Ki(e.dark?"#b9c8ff":"#fff1dc",e.dark?1.5:2.2);u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.camera.near=1,u.shadow.bias=-6e-4,u.shadow.radius=3,o.add(u,u.target);let d=new Ki(e.dark?"#5b4b8a":"#cfe3ff",e.dark?.35:.6);d.position.set(9,5,-3),o.add(d);let{finishes:p}=a,g=new ae;o.add(g);let M=e.reducedMotion,m=[],f=n({root:g,finishes:p,options:e,still:M,pickable(k,ot){k.traverse(ut=>{typeof ot=="function"?ut.userData.pickInstance=ot:ut.userData.pick=ot}),m.push(k)}}),{min:v,max:A}=f.frame,b=new F((v.x+A.x)/2,(v.y+A.y)/2,(v.z+A.z)/2),S=Math.max(A.x-v.x,A.z-v.z)/2+2;u.target.position.copy(b),u.position.copy(gd).multiplyScalar(1+S/gd.length()).add(b),Object.assign(u.shadow.camera,{left:-S,right:S,top:S,bottom:-S,far:2*(gd.length()+S)+10}),u.shadow.camera.updateProjectionMatrix();let E=(f.lamps??[]).map(k=>{let ot=new Ci(k.colour??"#ffcf8a",e.dark?9:2.5,9,1.4);return ot.position.set(k.x,k.y,k.z),o.add(ot),ot}),R=(k,ot,ut)=>{let gt=new F().setFromSpherical(new Fn(1,ot,ut)),bt=new F(0,1,0).cross(gt).normalize(),oe=gt.clone().cross(bt),Ot=Math.tan(dn.degToRad(c.fov)/2),Ie=Ot*c.aspect,Ue=new F,Qe=0;for(let on=0;on<8;on+=1){Ue.set(on&1?A.x:v.x,on&2?A.y:v.y,on&4?A.z:v.z).sub(k);let wn=Ue.dot(gt);Qe=Math.max(Qe,wn+Math.abs(Ue.dot(bt))/Ie,wn+Math.abs(Ue.dot(oe))/Ot)}return Qe},x=()=>{let k=c.aspect<1,ot=k?Math.max(.45,f.frame.polar-.25):f.frame.polar;return{target:b.clone(),radius:R(b,ot,f.frame.azimuth)*(k?.9:1.03),polar:ot,azimuth:f.frame.azimuth}},w=()=>{let k=new Fn().setFromVector3(c.position.clone().sub(h.target));return{target:h.target.clone(),radius:k.radius,polar:k.phi,azimuth:k.theta}},T=k=>{h.target.copy(k.target),c.position.setFromSpherical(new Fn(k.radius,k.polar,k.azimuth)).add(k.target),c.lookAt(k.target)},P=()=>{let k=x();h.minDistance=k.radius*.4,h.maxDistance=k.radius*1.5,h.minPolarAngle=.3,h.maxPolarAngle=1.4,h.minAzimuthAngle=k.azimuth-1.1,h.maxAzimuthAngle=k.azimuth+1},D=null,G=!1,U=(k,ot,ut,gt=Cv,bt=!1)=>{if(M||ot<=0){T(k),h.update(),ut?.();return}D={from:w(),to:k,start:performance.now()/1e3,seconds:ot,easing:gt,...bt?{arriving:bt}:{},...ut?{done:ut}:{}},h.enabled=!1},z=k=>{if(!D)return;let ot=D.easing(Math.min(1,(k-D.start)/D.seconds)),{from:ut,to:gt}=D;if(T({target:ut.target.clone().lerp(gt.target,ot),radius:dn.lerp(ut.radius,gt.radius,ot),polar:dn.lerp(ut.polar,gt.polar,ot),azimuth:dn.lerp(ut.azimuth,gt.azimuth,ot)}),k-D.start>=D.seconds){let bt=D.done;D=null,h.enabled=!0,h.update(),bt?.()}},X=new Map,$=!0,nt=performance.now(),N=4e3,B=k=>{let{actor:ot,tag:ut,bubble:gt}=k;ut.dataset.state=ot.state,ut.querySelector(".studio-tag-name").textContent=ot.name,ut.querySelector(".studio-tag-state").textContent=ot.stateLabel,ut.setAttribute("aria-label",`${ot.name}: ${ot.stateLabel}`),gt.textContent=ot.bubble??"",gt.hidden=!ot.bubble,gt.dataset.state=ot.state},J=k=>{let ot=$||performance.now()-nt<N,ut=ot||!f.floor?k.place:f.floor.door,gt=new Qr(k.id,k.look,ut,e.accent,p);ot&&(gt.heading=Math.atan2(k.place.face.x-k.place.x,k.place.face.z-k.place.z)),g.add(gt.root);let bt=document.createElement("button");bt.type="button",bt.className="studio-tag",bt.tabIndex=-1;for(let Ie of["studio-tag-dot","studio-tag-name","studio-tag-state"]){let Ue=document.createElement("span");Ue.className=Ie,bt.append(Ue)}bt.addEventListener("click",()=>{Ot.actor.pick&&s.pick(Ot.actor.pick)});let oe=document.createElement("div");oe.className="studio-bubble",t.append(oe,bt);let Ot={person:gt,actor:k,tag:bt,bubble:oe,key:""};return B(Ot),Ot},tt=k=>{k.person.dispose(),k.tag.remove(),k.bubble.remove()},lt=new Map,St={},wt=null,xt=k=>{for(let[ot,ut]of lt)k[ot]||(ut.element.remove(),lt.delete(ot));for(let[ot,ut]of Object.entries(k)){let gt=lt.get(ot);if(!gt){let Ot=document.createElement("button");Ot.type="button",Ot.className="studio-floor-sign place-sign",Ot.tabIndex=-1;for(let Ie of["studio-floor-title","studio-floor-summary"]){let Ue=document.createElement("span");Ue.className=Ie,Ot.append(Ue)}Ot.addEventListener("click",()=>{let Ie=lt.get(ot)?.label.pick;Ie&&s.pick(Ie)}),t.append(Ot),gt={element:Ot,label:ut,width:0,height:0},lt.set(ot,gt)}gt.label=ut;let{element:bt}=gt;bt.dataset.busy=ut.tone==="busy"?"true":"false",bt.dataset.tone=ut.tone??"",bt.dataset.pick=ut.pick?"true":"false",bt.querySelector(".studio-floor-title").textContent=ut.title;let oe=bt.querySelector(".studio-floor-summary");oe.textContent=ut.detail??"",oe.hidden=!ut.detail,bt.setAttribute("aria-label",ut.detail?`${ut.title}: ${ut.detail}`:ut.title),gt.width=bt.offsetWidth,gt.height=bt.offsetHeight}},K=!1,et=!1,mt=k=>{let ot=performance.now()/1e3,{people:ut,labels:gt}=f.update(k,ot),bt=new Set(ut.map(Ot=>Ot.id));for(let[Ot,Ie]of X)bt.has(Ot)||(tt(Ie),X.delete(Ot));for(let Ot of ut){let Ie=X.get(Ot.id);Ie?(Ie.actor.state!==Ot.state&&Ot.state==="done"&&Ie.person.cheer(ot),Ie.actor=Ot,B(Ie)):X.set(Ot.id,J(Ot))}$=!1,St=gt;let oe=wt?f.hover?.(wt)??null:null;xt(oe?{...gt,[xd]:oe}:gt)},It=new F,Tt=(k,ot,ut)=>(It.set(k,ot,ut).project(c),{x:(It.x*.5+.5)*i.clientWidth,y:(-It.y*.5+.5)*i.clientHeight,z:It.z,visible:It.z<1&&Math.abs(It.x)<1.15&&Math.abs(It.y)<1.15}),Yt=()=>{for(let gt of X.values()){let bt=Tt(gt.person.position.x,gt.person.top+.12,gt.person.position.z),oe=bt.visible;gt.tag.style.transform=`translate(${bt.x.toFixed(1)}px, ${bt.y.toFixed(1)}px) translate(-50%, -100%)`,gt.bubble.style.transform=`translate(${bt.x.toFixed(1)}px, ${(bt.y-30).toFixed(1)}px) translate(-50%, -100%)`,gt.tag.style.visibility=oe?"visible":"hidden",gt.bubble.style.visibility=oe?"visible":"hidden";let Ot=String(Math.round((1-bt.z)*1e4));gt.tag.style.zIndex=Ot,gt.bubble.style.zIndex=Ot}let k=(gt,bt)=>gt===xd?0:bt.label.tone==="alert"?1:bt.label.tone==="busy"?2:3,ot=[...lt.entries()].map(([gt,bt])=>({id:gt,sign:bt,point:Tt(bt.label.at.x,bt.label.at.y,bt.label.at.z)})).sort((gt,bt)=>k(gt.id,gt.sign)-k(bt.id,bt.sign)||gt.point.z-bt.point.z),ut=[];for(let{sign:gt,point:bt}of ot){let oe=Math.max(8,Math.min(bt.x-gt.width/2,i.clientWidth-gt.width-8)),Ot=[oe,bt.y-gt.height,oe+gt.width,bt.y],Ie=!ut.some(([Qe,on,wn,ss])=>Ot[0]<wn+3&&Ot[2]>Qe-3&&Ot[1]<ss+3&&Ot[3]>on-3),Ue=bt.visible&&Ie;Ue&&ut.push(Ot),gt.element.style.transform=`translate(${oe.toFixed(1)}px, ${bt.y.toFixed(1)}px) translate(0, -100%)`,gt.element.style.visibility=Ue?"visible":"hidden",gt.element.style.zIndex=String(Math.round((1-bt.z)*1e4))}t.dataset.moving=D?"true":"false"},Se=!1,Qt=!1,ne=null,se=()=>{!ne||!Qt||(U(ne,Ev,void 0,Pv,!0),ne=null)},te=()=>{let k=Math.max(1,i.clientWidth),ot=Math.max(1,i.clientHeight);if(l.setSize(k,ot,!1),c.aspect=k/ot,c.updateProjectionMatrix(),!Se&&i.clientWidth>0){Se=!0;let ut=x();T({...ut,radius:ut.radius*1.25,polar:Math.max(.35,ut.polar-.12),azimuth:ut.azimuth+.22}),P(),ne=ut,se()}else Se&&!G&&(P(),D?.arriving?D.to=x():ne?ne=x():D||(T(x()),h.update()))},ve=new ResizeObserver(()=>{te(),Xt()});ve.observe(i),te();let Ne=new qs,ze=new qt,xe=null,be=0,q=k=>{if(D)return null;let ot=l.domElement.getBoundingClientRect();ze.set((k.clientX-ot.left)/ot.width*2-1,-((k.clientY-ot.top)/ot.height)*2+1),Ne.setFromCamera(ze,c);let ut=[...X.values()].map(gt=>gt.person.root);for(let gt of Ne.intersectObjects([...ut,...m],!0)){let bt=gt.object.userData.personId,oe=gt.object.userData.pickInstance,Ot=bt?X.get(bt)?.actor.pick:oe&&gt.instanceId!==void 0?oe(gt.instanceId):gt.object.userData.pick;if(Ot)return Ot}return null},$e=k=>{xe={x:k.clientX,y:k.clientY},be=performance.now()+1500,G=!0,Xt()},Me=k=>{if(xe&&Math.hypot(k.clientX-xe.x,k.clientY-xe.y)<5){let ot=md(t,k.clientX,k.clientY),ut=ot?null:q(k);ot?ot.click():ut&&s.pick(ut)}xe=null},L=k=>{if(k.buttons){be=performance.now()+1500,Xt();return}let ot=q(k);if(l.domElement.style.cursor=ot?"pointer":"grab",ot!==wt){wt=ot;let ut=ot?f.hover?.(ot)??null:null;xt(ut?{...St,[xd]:ut}:St)}},y=()=>{wt!==null&&(wt=null,xt(St))},Z=()=>{be=performance.now()+1500,G=!0,Xt()},Q=k=>k.preventDefault();l.domElement.addEventListener("pointerdown",$e),l.domElement.addEventListener("pointerup",Me),l.domElement.addEventListener("pointermove",L),l.domElement.addEventListener("pointerleave",y),l.domElement.addEventListener("wheel",Z,{passive:!0}),l.domElement.addEventListener("webglcontextlost",Q);let st=()=>Xt();l.domElement.addEventListener("webglcontextrestored",st);let _t=0,Ct=0,at=performance.now(),ct=!0,At=0,Bt=0,zt=performance.now(),Rt=!0,Ht=()=>[...X.values()].some(k=>k.actor.state==="working"||k.actor.state==="waiting"),Vt=0;function Xt(){zt=performance.now(),Rt=!0,i.dataset.sleeping="false",_t===0&&!et&&!document.hidden&&Qt&&(window.clearTimeout(Vt),Vt=0,at=performance.now(),_t=requestAnimationFrame(dt))}let W=k=>{if(k<=50){_t=requestAnimationFrame(dt);return}Vt=window.setTimeout(()=>{Vt=0,_t===0&&!et&&!document.hidden&&(_t=requestAnimationFrame(dt))},k-16)},Lt=k=>ct||k<be||D?bv:Mv,dt=k=>{if(_t=0,et||document.hidden)return;let ot=Lt(k);if(k-Ct<ot-2){W(ot-(k-Ct));return}Ct=k;let ut=performance.now(),gt=Math.min(.05,(k-at)/1e3);at=k;let bt=k/1e3,oe=!1;if(!K){for(let Ie of X.values()){let{actor:Ue,person:Qe}=Ie,on=`${Ue.place.x.toFixed(2)},${Ue.place.z.toFixed(2)}`;on!==Ie.key&&(Ie.key=on,Qe.goTo(Ue.place,f.floor?f.floor.grid.path(Qe.position,Ue.place):[Ue.place])),Qe.action=Ue.action,Qe.update(gt,bt,M),oe||(oe=Qe.walking)}oe=f.tick(bt,gt)||oe}ct=oe||D!==null,D?z(bt):h.update(),(ct||Rt)&&(l.shadowMap.needsUpdate=!0,Rt=!1),l.render(o,c),Yt(),i.dataset.drawn!=="true"&&(i.dataset.drawn="true",i.dataset.firstFrameMs=String(Math.round(performance.now()-r))),Bt+=performance.now()-ut,At+=1,At>=60&&(i.dataset.drawCalls=String(l.info.render.calls),i.dataset.triangles=String(l.info.render.triangles),i.dataset.frameMs=(Bt/At).toFixed(2),At=0,Bt=0);let Ot=performance.now();(ct||Ot<be||Ht()&&!K)&&(zt=Ot),Ot-zt<Sv?W(Lt(Ot)):i.dataset.sleeping="true"},Pt=()=>{document.hidden||Xt()};document.addEventListener("visibilitychange",Pt);let Dt=()=>{et||Qt||(Qt=!0,se(),Xt())};return typeof l.compileAsync=="function"?l.compileAsync(o,c).then(Dt,Dt):Dt(),{update(k){et||(mt(k),Xt())},setPaused(k){K=k,Xt()},resetView(){U(x(),.9),Xt()},approach(k){let ot=f.target?.(k);if(!ot||et)return Promise.resolve();let ut=w();return Xt(),i.dataset.leaving="true",new Promise(gt=>U({target:new F(ot.x,ot.y,ot.z),radius:ut.radius*.35,polar:Math.min(ut.polar+.15,1.3),azimuth:ut.azimuth},wv,gt,Iv))},dispose(){et=!0,cancelAnimationFrame(_t),window.clearTimeout(Vt),document.removeEventListener("visibilitychange",Pt),ve.disconnect(),l.domElement.removeEventListener("pointerdown",$e),l.domElement.removeEventListener("pointerup",Me),l.domElement.removeEventListener("pointermove",L),l.domElement.removeEventListener("pointerleave",y),l.domElement.removeEventListener("wheel",Z),l.domElement.removeEventListener("webglcontextlost",Q),l.domElement.removeEventListener("webglcontextrestored",st),h.dispose();for(let k of X.values())tt(k);X.clear();for(let k of lt.values())k.element.remove();lt.clear(),f.dispose();for(let k of E)k.dispose();u.dispose(),d.dispose(),g.removeFromParent(),Rv(a)}}}var Lv={campus:mf,library:Lf,site:zf,duty:Rf,desk:Af};window.AgentStudio={createStudioScene:lp,createPlaceScene:hp,places:Lv};})();
