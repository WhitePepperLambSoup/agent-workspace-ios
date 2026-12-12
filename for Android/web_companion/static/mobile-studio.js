(()=>{var gp=Object.defineProperty;var xp=(n,e,t)=>e in n?gp(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var pt=(n,e,t)=>xp(n,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wu=0,Ed=1,Tu=2;var ls=1,Au=2,jr=3,Ls=0,Bn=1,Hi=2,Vi=0,Qr=1,wd=2,Td=3,Ad=4,Ru=5;var or=100,Cu=101,Pu=102,zu=103,Iu=104,Lu=200,Du=201,Nu=202,Uu=203,Rd=204,Cd=205,Fu=206,Ou=207,Bu=208,ku=209,Hu=210,Vu=211,Gu=212,Wu=213,Xu=214,Xo=0,qo=1,Yo=2,kr=3,Zo=4,$o=5,Ko=6,Jo=7,Pd=0,qu=1,Yu=2,Ei=0,zd=1,Id=2,Ld=3,lr=4,Dd=5,Nd=6,Ud=7;var Fd=300,Ds=301,cr=302,Ml=303,bl=304,$a=306,Fi=1e3,Ui=1001,jo=1002,_n=1003,Zu=1004;var Ka=1005;var Rn=1006,Sl=1007;var Ns=1008;var Yn=1009,Od=1010,Bd=1011,ea=1012,El=1013,wi=1014,ci=1015,Ti=1016,wl=1017,Tl=1018,ta=1020,kd=35902,Hd=35899,Vd=1021,Gd=1022,di=1023,Oi=1026,Us=1027,Al=1028,Rl=1029,Fs=1030,Cl=1031;var Pl=1033,Ja=33776,ja=33777,Qa=33778,eo=33779,zl=35840,Il=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Fl=37496,Ol=37488,Bl=37489,to=37490,kl=37491,Hl=37808,Vl=37809,Gl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,Zl=37815,$l=37816,Kl=37817,Jl=37818,jl=37819,Ql=37820,ec=37821,tc=36492,nc=36494,ic=36495,sc=36283,rc=36284,no=36285,ac=36286;var za=2300,Qo=2301,Go=2302,md=2303,gd=2400,xd=2401,yd=2402;var $u=3200;var oc=0,Ku=1,cs="",sn="srgb",Ia="srgb-linear",La="linear",Ft="srgb";var Wo=7680;var Ju=519,ju=512,Qu=513,ef=514,lc=515,tf=516,nf=517,cc=518,sf=519,rf=35044;var Wd="300 es",Mi=2e3,Hr=2001;function yp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _p(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function af(){let n=Da("canvas");return n.style.display="block",n}var Qh={},Vr=null;function Xd(...n){let e="THREE."+n.shift();Vr?Vr("log",e,...n):console.log(e,...n)}function of(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=of(n);let e="THREE."+n.shift();if(Vr)Vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=of(n);let e="THREE."+n.shift();if(Vr)Vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function er(...n){let e=n.join(" ");e in Qh||(Qh[e]=!0,Je(...n))}function lf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var cf={[Xo]:qo,[Yo]:Ko,[Zo]:Jo,[kr]:$o,[qo]:Xo,[Ko]:Yo,[Jo]:Zo,[$o]:kr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Ca=Math.PI/180,Gr=180/Math.PI;function na(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function qd(n,e){return(n%e+e)%e}function vp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Mp(n,e,t){return n!==e?(t-n)/(e-n):0}function Pa(n,e,t){return(1-t)*n+t*e}function bp(n,e,t,i){return Pa(n,e,1-Math.exp(-t*i))}function Sp(n,e=1){return e-Math.abs(qd(n,e*2)-e)}function Ep(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Tp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ap(n,e){return n+Math.random()*(e-n)}function Rp(n){return n*(.5-Math.random())}function Cp(n){n!==void 0&&(eu=n);let e=eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pp(n){return n*Ca}function zp(n){return n*Gr}function Ip(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Lp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Np(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),u=r((e-i)/2),h=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*u,l*h,o*c);break;case"YZY":n.set(l*h,o*d,l*u,o*c);break;case"ZXZ":n.set(l*u,l*h,o*d,o*c);break;case"XZX":n.set(o*d,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*d,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*d,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Or(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Mn={DEG2RAD:Ca,RAD2DEG:Gr,generateUUID:na,clamp:Mt,euclideanModulo:qd,mapLinear:vp,inverseLerp:Mp,lerp:Pa,damp:bp,pingpong:Sp,smoothstep:Ep,smootherstep:wp,randInt:Tp,randFloat:Ap,randFloatSpread:Rp,seededRandom:Cp,degToRad:Pp,radToDeg:zp,isPowerOfTwo:Ip,ceilPowerOfTwo:Lp,floorPowerOfTwo:Dp,setQuaternionFromProperEuler:Np,normalize:Fn,denormalize:Or},Jd=class Jd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jd.prototype.isVector2=!0;var Ye=Jd,ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3],h=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==h||c!==p||d!==g){let m=l*h+c*p+d*g+u*x;m<0&&(h=-h,p=-p,g=-g,x=-x,m=-m);let f=1-o;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);f=Math.sin(f*v)/A,o=Math.sin(o*v)/A,l=l*f+h*o,c=c*f+p*o,d=d*f+g*o,u=u*f+x*o}else{l=l*f+h*o,c=c*f+p*o,d=d*f+g*o,u=u*f+x*o;let v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*u+l*p-c*h,e[t+1]=l*g+d*h+c*u-o*p,e[t+2]=c*g+d*p+o*h-l*u,e[t+3]=d*g-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),u=o(r/2),h=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"YXZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"ZXY":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"ZYX":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"YZX":this._x=h*d*u+c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u-h*p*g;break;case"XZY":this._x=h*d*u-c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u+h*p*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jd=class jd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jd.prototype.isVector3=!0;var F=jd,Zc=new F,tu=new ln,Qd=class Qd{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],v=s[1],A=s[4],S=s[7],E=s[2],w=s[5],C=s[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*A+l*w,r[6]=a*f+o*S+l*C,r[1]=c*x+d*v+u*E,r[4]=c*m+d*A+u*w,r[7]=c*f+d*S+u*C,r[2]=h*x+p*v+g*E,r[5]=h*m+p*A+g*w,r[8]=h*f+p*S+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,p=c*r-a*l,g=t*u+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-d*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(d*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qd.prototype.isMatrix3=!0;var st=Qd,$c=new st,nu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){let n={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ia]:{primaries:e,whitePoint:i,transfer:La,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var Et=Up();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Er,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Er===void 0&&(Er=Da("canvas")),Er.width=e.width,Er.height=e.height;let s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Er}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rs(t[i]/255)*255):t[i]=rs(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fp=0,Wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kc(s[a].image)):r.push(Kc(s[a]))}else r=Kc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Op=0,Jc=new F,On=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=Rn,a=Ns,o=di,l=Yn,c=n.DEFAULT_ANISOTROPY,d=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=na(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Fd;On.DEFAULT_ANISOTROPY=1;var eh=class eh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(p+1)/2,E=(f+1)/2,w=(d+h)/4,C=(u+x)/4,y=(g+m)/4;return A>S&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=w/i,r=C/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=C/r,s=y/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(h-d)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eh.prototype.isVector4=!0;var Qt=eh,tl=class extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new On(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Na=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vl=class vl{constructor(e,t,i,s,r,a,o,l,c,d,u,h,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,u,h,p,g,x,m)}set(e,t,i,s,r,a,o,l,c,d,u,h,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*d,p=a*u,g=o*d,x=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*d,p=l*u,g=c*d,x=c*u;t[0]=h+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*d,p=l*u,g=c*d,x=c*u;t[0]=h-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*d,p=a*u,g=o*d,x=o*u;t[0]=l*d,t[4]=g*c-p,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=x-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+g,t[10]=h-x*u}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bp,e,kp)}lookAt(e,t,i){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),_s.crossVectors(i,Qn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),_s.crossVectors(i,Qn)),_s.normalize(),So.crossVectors(Qn,_s),s[0]=_s.x,s[4]=So.x,s[8]=Qn.x,s[1]=_s.y,s[5]=So.y,s[9]=Qn.y,s[2]=_s.z,s[6]=So.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],v=i[3],A=i[7],S=i[11],E=i[15],w=s[0],C=s[4],y=s[8],T=s[12],R=s[1],z=s[5],D=s[9],W=s[13],U=s[2],N=s[6],q=s[10],Q=s[14],se=s[3],J=s[7],O=s[11],Y=s[15];return r[0]=a*w+o*R+l*U+c*se,r[4]=a*C+o*z+l*N+c*J,r[8]=a*y+o*D+l*q+c*O,r[12]=a*T+o*W+l*Q+c*Y,r[1]=d*w+u*R+h*U+p*se,r[5]=d*C+u*z+h*N+p*J,r[9]=d*y+u*D+h*q+p*O,r[13]=d*T+u*W+h*Q+p*Y,r[2]=g*w+x*R+m*U+f*se,r[6]=g*C+x*z+m*N+f*J,r[10]=g*y+x*D+m*q+f*O,r[14]=g*T+x*W+m*Q+f*Y,r[3]=v*w+A*R+S*U+E*se,r[7]=v*C+A*z+S*N+E*J,r[11]=v*y+A*D+S*q+E*O,r[15]=v*T+A*W+S*Q+E*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15],v=l*p-c*h,A=o*p-c*u,S=o*h-l*u,E=a*p-c*d,w=a*h-l*d,C=a*u-o*d;return t*(x*v-m*A+f*S)-i*(g*v-m*E+f*w)+s*(g*A-x*E+f*C)-r*(g*S-x*w+m*C)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],v=t*o-i*a,A=t*l-s*a,S=t*c-r*a,E=i*l-s*o,w=i*c-r*o,C=s*c-r*l,y=d*x-u*g,T=d*m-h*g,R=d*f-p*g,z=u*m-h*x,D=u*f-p*x,W=h*f-p*m,U=v*W-A*D+S*z+E*R-w*T+C*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/U;return e[0]=(o*W-l*D+c*z)*N,e[1]=(s*D-i*W-r*z)*N,e[2]=(x*C-m*w+f*E)*N,e[3]=(h*w-u*C-p*E)*N,e[4]=(l*R-a*W-c*T)*N,e[5]=(t*W-s*R+r*T)*N,e[6]=(m*S-g*C-f*A)*N,e[7]=(d*C-h*S+p*A)*N,e[8]=(a*D-o*R+c*y)*N,e[9]=(i*R-t*D-r*y)*N,e[10]=(g*w-x*S+f*v)*N,e[11]=(u*S-d*w-p*v)*N,e[12]=(o*T-a*z-l*y)*N,e[13]=(t*z-i*T+s*y)*N,e[14]=(x*A-g*E-m*v)*N,e[15]=(d*E-u*A+h*v)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,p=r*d,g=r*u,x=a*d,m=a*u,f=o*u,v=l*c,A=l*d,S=l*u,E=i.x,w=i.y,C=i.z;return s[0]=(1-(x+f))*E,s[1]=(p+S)*E,s[2]=(g-A)*E,s[3]=0,s[4]=(p-S)*w,s[5]=(1-(h+f))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+A)*C,s[9]=(m-v)*C,s[10]=(1-(h+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let c=1/a,d=1/o,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=d,yi.elements[5]*=d,yi.elements[6]*=d,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Mi,l=!1){let c=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Mi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mi,l=!1){let c=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Mi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};vl.prototype.isMatrix4=!0;var wt=vl,wr=new F,yi=new wt,Bp=new F(0,0,0),kp=new F(1,1,1),_s=new F,So=new F,Qn=new F,su=new wt,ru=new ln,Xn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hp=0,au=new F,Tr=new ln,es=new wt,Eo=new F,Sa=new F,Vp=new F,Gp=new ln,ou=new F(1,0,0),lu=new F(0,1,0),cu=new F(0,0,1),du={type:"added"},Wp={type:"removed"},Ar={type:"childadded",child:null},jc={type:"childremoved",child:null},vn=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Xn,i=new ln,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new st}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(cu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Eo.copy(e):Eo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Sa,Eo,this.up):es.lookAt(Eo,Sa,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(es),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wp),jc.child=e,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new F(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Qc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Et.workingColorSpace){if(e=qd(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Qc(a,r,e+1/3),this.g=Qc(a,r,e),this.b=Qc(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let i=df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Et.workingToColorSpace(Pn.copy(this),e),Math.round(Mt(Pn.r*255,0,255))*65536+Math.round(Mt(Pn.g*255,0,255))*256+Math.round(Mt(Pn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Pn.copy(this),t);let i=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=sn){Et.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,i=Pn.g,s=Pn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(wo);let i=Pa(vs.h,wo.h,t),s=Pa(vs.s,wo.s,t),r=Pa(vs.l,wo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new je;je.NAMES=df;var tr=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new F,ts=new F,ed=new F,ns=new F,Rr=new F,Cr=new F,hu=new F,td=new F,nd=new F,id=new F,sd=new Qt,rd=new Qt,ad=new Qt,Es=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),ts.subVectors(i,t),ed.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(ts),l=_i.dot(ed),c=ts.dot(ts),d=ts.dot(ed),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,p=(c*l-o*d)*h,g=(a*d-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return sd.setScalar(0),rd.setScalar(0),ad.setScalar(0),sd.fromBufferAttribute(e,t),rd.fromBufferAttribute(e,i),ad.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sd,r.x),a.addScaledVector(rd,r.y),a.addScaledVector(ad,r.z),a}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),ts.subVectors(e,t),_i.cross(ts).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),_i.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Rr.subVectors(s,i),Cr.subVectors(r,i),td.subVectors(e,i);let l=Rr.dot(td),c=Cr.dot(td);if(l<=0&&c<=0)return t.copy(i);nd.subVectors(e,s);let d=Rr.dot(nd),u=Cr.dot(nd);if(d>=0&&u<=d)return t.copy(s);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(Rr,a);id.subVectors(e,r);let p=Rr.dot(id),g=Cr.dot(id);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Cr,o);let m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return hu.subVectors(r,s),o=(u-d)/(u-d+(p-g)),t.copy(s).addScaledVector(hu,o);let f=1/(m+x+h);return a=x*f,o=h*f,t.copy(i).addScaledVector(Rr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),Ao.subVectors(this.max,Ea),Pr.subVectors(e.a,Ea),zr.subVectors(e.b,Ea),Ir.subVectors(e.c,Ea),Ms.subVectors(zr,Pr),bs.subVectors(Ir,zr),Ks.subVectors(Pr,Ir);let t=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Ks.z,Ks.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Ks.z,0,-Ks.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Ks.y,Ks.x,0];return!od(t,Pr,zr,Ir,Ao)||(t=[1,0,0,0,1,0,0,0,1],!od(t,Pr,zr,Ir,Ao))?!1:(Ro.crossVectors(Ms,bs),t=[Ro.x,Ro.y,Ro.z],od(t,Pr,zr,Ir,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new F,new F,new F,new F,new F,new F,new F,new F],vi=new F,To=new Bi,Pr=new F,zr=new F,Ir=new F,Ms=new F,bs=new F,Ks=new F,Ea=new F,Ao=new F,Ro=new F,Js=new F;function od(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Js.fromArray(n,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),d=i.dot(Js);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var cn=new F,Co=new Ye,qp=0,An=class extends bi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Or(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Or(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Or(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Or(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array),s=Fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array),s=Fn(s,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ua=class extends An{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fa=class extends An{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Nt=class extends An{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yp=new Bi,wa=new F,ld=new F,ws=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(ld)),this.expandByPoint(wa.copy(e.center).sub(ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zp=0,li=new wt,cd=new vn,Lr=new F,ei=new Bi,Ta=new Bi,yn=new F,un=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?Fa:Ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return cd.lookAt(e),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(ei.min,Ta.min),ei.expandByPoint(yn),yn.addVectors(ei.max,Ta.max),ei.expandByPoint(yn)):(ei.expandByPoint(Ta.min),ei.expandByPoint(Ta.max))}ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)yn.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),yn.add(Lr)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new An(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new F,l[y]=new F;let c=new F,d=new F,u=new F,h=new Ye,p=new Ye,g=new Ye,x=new F,m=new F;function f(y,T,R){c.fromBufferAttribute(i,y),d.fromBufferAttribute(i,T),u.fromBufferAttribute(i,R),h.fromBufferAttribute(r,y),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,R),d.sub(c),u.sub(c),p.sub(h),g.sub(h);let z=1/(p.x*g.y-g.x*p.y);isFinite(z)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(z),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(z),o[y].add(x),o[T].add(x),o[R].add(x),l[y].add(m),l[T].add(m),l[R].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,T=v.length;y<T;++y){let R=v[y],z=R.start,D=R.count;for(let W=z,U=z+D;W<U;W+=3)f(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let A=new F,S=new F,E=new F,w=new F;function C(y){E.fromBufferAttribute(s,y),w.copy(E);let T=o[y];A.copy(T),A.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(w,T);let z=S.dot(l[y])<0?-1:1;a.setXYZW(y,A.x,A.y,A.z,z)}for(let y=0,T=v.length;y<T;++y){let R=v[y],z=R.start,D=R.count;for(let W=z,U=z+D;W<U;W+=3)C(e.getX(W+0)),C(e.getX(W+1)),C(e.getX(W+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,d=new F,u=new F;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*d;for(let f=0;f<d;f++)h[g++]=c[p++]}return new An(h,d,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){let h=c[d],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dd=new F,$p=new F,Kp=new st,ti=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=dd.subVectors(i,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(dd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Kp.getNormalMatrix(e),s=this.coplanarPoint(dd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jp=0,Ts=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=na(),this.name="",this.type="Material",this.blending=Qr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Cd,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ti().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ss=new F,hd=new F,Po=new F,zo=new F,nr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hd.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(hd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Po),o=zo.dot(this.direction),l=-zo.dot(Po),c=zo.lengthSq(),d=Math.abs(1-a*a),u,h,p,g;if(d>0)if(u=a*l-o,h=a*o-l,g=r*d,u>=0)if(h>=-g)if(h<=g){let x=1/d;u*=x,h*=x,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hd).addScaledVector(Po,h),p}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,f=i.x-a.x,v=i.y-a.y,A=i.z-a.z,S=Math.abs(l),E=Math.abs(c),w=Math.abs(d),C,y,T,R,z,D,W,U,N,q,Q,se;if(S>=E&&S>=w?(T=l,D=u,N=g,se=f,l>=0?(C=c,y=d,R=h,z=p,W=x,U=m,q=v,Q=A):(C=d,y=c,R=p,z=h,W=m,U=x,q=A,Q=v)):E>=w?(T=c,D=h,N=x,se=v,c>=0?(C=d,y=l,R=p,z=u,W=m,U=g,q=A,Q=f):(C=l,y=d,R=u,z=p,W=g,U=m,q=f,Q=A)):(T=d,D=p,N=m,se=A,d>=0?(C=l,y=c,R=u,z=h,W=g,U=x,q=f,Q=v):(C=c,y=l,R=h,z=u,W=x,U=g,q=v,Q=f)),T===0)return null;let J=C/T,O=y/T,Y=1/T,j=R-J*D,oe=z-O*D,Ae=W-J*N,we=U-O*N,ye=q-J*se,ee=Q-O*se,ie=ye*we-ee*Ae,_e=j*ee-oe*ye,Le=Ae*oe-we*j;if(s){if(ie<0||_e<0||Le<0)return null}else if((ie<0||_e<0||Le<0)&&(ie>0||_e>0||Le>0))return null;let Re=ie+_e+Le;if(Re===0)return null;let $e=Y*(ie*D+_e*N+Le*se);return(Re>0?$e<0:$e>0)?null:this.at($e/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uu=new wt,js=new nr,Io=new ws,fu=new F,Lo=new F,Do=new F,No=new F,ud=new F,Uo=new F,pu=new F,Fo=new F,Ve=class extends vn{constructor(e=new un,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],u=r[l];d!==0&&(ud.fromBufferAttribute(u,e),a?Uo.addScaledVector(ud,d):Uo.addScaledVector(ud.sub(t),d))}t.add(Uo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(Io.containsPoint(js.origin)===!1&&(js.intersectSphere(Io,fu)===null||js.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(uu.copy(r).invert(),js.copy(e.ray).applyMatrix4(uu),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,E=A;S<E;S+=3){let w=o.getX(S),C=o.getX(S+1),y=o.getX(S+2);s=Oo(this,f,e,i,c,d,u,w,C,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);s=Oo(this,a,e,i,c,d,u,v,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,E=A;S<E;S+=3){let w=S,C=S+1,y=S+2;s=Oo(this,f,e,i,c,d,u,w,C,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=m,A=m+1,S=m+2;s=Oo(this,a,e,i,c,d,u,v,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function jp(n,e,t,i,s,r,a,o){let l;if(e.side===Bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ls,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fo);return c<t.near||c>t.far?null:{distance:c,point:Fo.clone(),object:n}}function Oo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Lo),n.getVertexPosition(l,Do),n.getVertexPosition(c,No);let d=jp(n,e,t,i,Lo,Do,No,pu);if(d){let u=new F;Es.getBarycoord(pu,Lo,Do,No,u),s&&(d.uv=Es.getInterpolatedAttribute(s,o,l,c,u,new Ye)),r&&(d.uv1=Es.getInterpolatedAttribute(r,o,l,c,u,new Ye)),a&&(d.normal=Es.getInterpolatedAttribute(a,o,l,c,u,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};Es.getNormal(Lo,Do,No,h.normal),d.face=h,d.barycoord=u}return d}var Oa=class extends On{constructor(e=null,t=1,i=1,s,r,a,o,l,c=_n,d=_n,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends An{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new wt,mu=new wt,Bo=[],gu=new Bi,Qp=new wt,Aa=new Ve,Ra=new ws,Si=class extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),gu.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Ra.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(i),e.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),mu.multiplyMatrices(i,Dr),Aa.matrixWorld=mu,Aa.raycast(e,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=r,l.object=this,t.push(l)}Bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,Al,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qs=new ws,em=new Ye(.5,.5),ko=new F,Zr=class{constructor(e=new ti,t=new ti,i=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],v=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,p-d,f-g,E-v).normalize(),s[1].setComponents(c+a,p+d,f+g,E+v).normalize(),s[2].setComponents(c+o,p+u,f+x,E+A).normalize(),s[3].setComponents(c-o,p-u,f-x,E-A).normalize(),i)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,p-h,f-m,E-S).normalize();else if(s[4].setComponents(c-l,p-h,f-m,E-S).normalize(),t===Mi)s[5].setComponents(c+l,p+h,f+m,E+S).normalize();else if(t===Hr)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=em.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ba=class extends On{constructor(e=[],t=Ds,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},as=class extends On{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var As=class extends On{constructor(e,t,i=wi,s,r,a,o=_n,l=_n,c,d=Oi,u=1){if(d!==Oi&&d!==Us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},il=class extends As{constructor(e,t=wi,i=Ds,s,r,a=_n,o=_n,l,c=Oi){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yt=class n extends un{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],u=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(u,2));function g(x,m,f,v,A,S,E,w,C,y,T){let R=S/C,z=E/y,D=S/2,W=E/2,U=w/2,N=C+1,q=y+1,Q=0,se=0,J=new F;for(let O=0;O<q;O++){let Y=O*z-W;for(let j=0;j<N;j++){let oe=j*R-D;J[x]=oe*v,J[m]=Y*A,J[f]=U,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[f]=w>0?1:-1,d.push(J.x,J.y,J.z),u.push(j/C),u.push(1-O/y),Q+=1}}for(let O=0;O<y;O++)for(let Y=0;Y<C;Y++){let j=h+Y+N*O,oe=h+Y+N*(O+1),Ae=h+(Y+1)+N*(O+1),we=h+(Y+1)+N*O;l.push(j,oe,we),l.push(oe,Ae,we),se+=6}o.addGroup(p,se,T),p+=se,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ha=class n extends un{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,h=t,p=2*u+h,g=i*2+r,x=s+1,m=new F,f=new F;for(let v=0;v<=g;v++){let A=0,S=0,E=0,w=0;if(v<=i){let T=v/i,R=T*Math.PI/2;S=-d-e*Math.cos(R),E=e*Math.sin(R),w=-e*Math.cos(R),A=T*u}else if(v<=i+r){let T=(v-i)/r;S=-d+T*t,E=e,w=0,A=u+T*h}else{let T=(v-i-r)/i,R=T*Math.PI/2;S=d+e*Math.sin(R),E=e*Math.cos(R),w=e*Math.sin(R),A=u+h+T*u}let C=Math.max(0,Math.min(1,A/p)),y=0;v===0?y=.5/s:v===g&&(y=-.5/s);for(let T=0;T<=s;T++){let R=T/s,z=R*Math.PI*2,D=Math.sin(z),W=Math.cos(z);f.x=-E*W,f.y=S,f.z=E*D,o.push(f.x,f.y,f.z),m.set(-E*W,w,E*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+y,C)}if(v>0){let T=(v-1)*x;for(let R=0;R<s;R++){let z=T+R,D=T+R+1,W=v*x+R,U=v*x+R+1;a.push(z,D,W),a.push(D,U,W)}}}this.setIndex(a),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var $r=class n extends un{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],h=[],p=[],g=0,x=[],m=i/2,f=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(p,2));function v(){let S=new F,E=new F,w=0,C=(t-e)/i;for(let y=0;y<=r;y++){let T=[],R=y/r,z=R*(t-e)+e;for(let D=0;D<=s;D++){let W=D/s,U=W*l+o,N=Math.sin(U),q=Math.cos(U);E.x=z*N,E.y=-R*i+m,E.z=z*q,u.push(E.x,E.y,E.z),S.set(N,C,q).normalize(),h.push(S.x,S.y,S.z),p.push(W,1-R),T.push(g++)}x.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let R=x[T][y],z=x[T+1][y],D=x[T+1][y+1],W=x[T][y+1];(e>0||T!==0)&&(d.push(R,z,W),w+=3),(t>0||T!==r-1)&&(d.push(z,D,W),w+=3)}c.addGroup(f,w,0),f+=w}function A(S){let E=g,w=new Ye,C=new F,y=0,T=S===!0?e:t,R=S===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*R,0),h.push(0,R,0),p.push(.5,.5),g++;let z=g;for(let D=0;D<=s;D++){let U=D/s*l+o,N=Math.cos(U),q=Math.sin(U);C.x=T*q,C.y=m*R,C.z=T*N,u.push(C.x,C.y,C.z),h.push(0,R,0),w.x=N*.5+.5,w.y=q*.5*R+.5,p.push(w.x,w.y),g++}for(let D=0;D<s;D++){let W=E+D,U=z+D;S===!0?d.push(U,U+1,W):d.push(U+1,U,W),y+=3}c.addGroup(f,y,S===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Va=class n extends $r{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sl=class n extends un{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),d(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let A=new F,S=new F,E=new F;for(let w=0;w<t.length;w+=3)p(t[w+0],A),p(t[w+1],S),p(t[w+2],E),l(A,S,E,v)}function l(v,A,S,E){let w=E+1,C=[];for(let y=0;y<=w;y++){C[y]=[];let T=v.clone().lerp(S,y/w),R=A.clone().lerp(S,y/w),z=w-y;for(let D=0;D<=z;D++)D===0&&y===w?C[y][D]=T:C[y][D]=T.clone().lerp(R,D/z)}for(let y=0;y<w;y++)for(let T=0;T<2*(w-y)-1;T++){let R=Math.floor(T/2);T%2===0?(h(C[y][R+1]),h(C[y+1][R]),h(C[y][R])):(h(C[y][R+1]),h(C[y+1][R+1]),h(C[y+1][R]))}}function c(v){let A=new F;for(let S=0;S<r.length;S+=3)A.x=r[S+0],A.y=r[S+1],A.z=r[S+2],A.normalize().multiplyScalar(v),r[S+0]=A.x,r[S+1]=A.y,r[S+2]=A.z}function d(){let v=new F;for(let A=0;A<r.length;A+=3){v.x=r[A+0],v.y=r[A+1],v.z=r[A+2];let S=m(v)/2/Math.PI+.5,E=f(v)/Math.PI+.5;a.push(S,1-E)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let A=a[v+0],S=a[v+2],E=a[v+4],w=Math.max(A,S,E),C=Math.min(A,S,E);w>.9&&C<.1&&(A<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function p(v,A){let S=v*3;A.x=e[S+0],A.y=e[S+1],A.z=e[S+2]}function g(){let v=new F,A=new F,S=new F,E=new F,w=new Ye,C=new Ye,y=new Ye;for(let T=0,R=0;T<r.length;T+=9,R+=6){v.set(r[T+0],r[T+1],r[T+2]),A.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),w.set(a[R+0],a[R+1]),C.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),E.copy(v).add(A).add(S).divideScalar(3);let z=m(E);x(w,R+0,v,z),x(C,R+2,A,z),x(y,R+4,S,z)}}function x(v,A,S,E){E<0&&v.x===1&&(a[A]=v.x-1),S.x===0&&S.z===0&&(a[A]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ga=class n extends sl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ir=class n extends un{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<d;f++){let v=f*h-a;for(let A=0;A<c;A++){let S=A*u-r;g.push(S,-v,0),x.push(0,0,1),m.push(A/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let A=v+c*f,S=v+c*(f+1),E=v+1+c*(f+1),w=v+1+c*f;p.push(A,S,w),p.push(S,E,w)}this.setIndex(p),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var sr=class n extends un{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],u=new F,h=new F,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){let v=[],A=f/i,S=a+A*o,E=e*Math.cos(S),w=Math.sqrt(e*e-E*E),C=0;f===0&&a===0?C=.5/t:f===i&&l===Math.PI&&(C=-.5/t);for(let y=0;y<=t;y++){let T=y/t,R=s+T*r;u.x=-w*Math.cos(R),u.y=E,u.z=w*Math.sin(R),g.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(T+C,1-A),v.push(c++)}d.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){let A=d[f][v+1],S=d[f][v],E=d[f+1][v],w=d[f+1][v+1];(f!==0||a>0)&&p.push(A,S,w),(f!==i-1||l<Math.PI)&&p.push(S,E,w)}this.setIndex(p),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wa=class n extends un{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],d=[],u=[],h=new F,p=new F,g=new F;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let f=0;f<=s;f++){let v=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(p,h).normalize(),d.push(g.x,g.y,g.z),u.push(f/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let f=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,A=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(f,v,S),l.push(v,A,S)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function dr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(xu(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(xu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function zn(n){let e={};for(let t=0;t<n.length;t++){let i=dr(n[t]);for(let s in i)e[s]=i[s]}return e}function xu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function tm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var hf={clone:dr,merge:zn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},It=class extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var al=class extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends Rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xd:r=e,o=2*t-i;break;case yd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:a=e,l=2*i-t;break;case yd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,f=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,A=(-1-p)*m+(1.5+p)*x+.5*g,S=p*m-p*x;for(let E=0;E!==o;++E)r[E]=f*a[d+E]+v*a[c+E]+A*a[l+E]+S*a[u+E];return r}},cl=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),u=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*d;return r}},dl=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends Rs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let g=(i-t)/(s-t),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let h=o*2,p=e-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],f=p*h+g*2,v=u[f],A=u[f+1],S=e*h+g*2,E=d[S],w=d[S+1],C=rm(i,t,v,E,s);r[g]=uf(C,x,A,w,m)}return r}};function uf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function sm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function rm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=uf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=sm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),fd(e.settings)&&(i.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case za:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break;case md:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return md}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;fd(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Go,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,h=u-i,p=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[h+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let p=0;p!==i;++p)t[h+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,fd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Qo;var Cs=class extends ii{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=za;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};ul.prototype.ValueTypeName="color";var fl=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};fl.prototype.ValueTypeName="number";var pl=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xa=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ii{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=za;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};ml.prototype.ValueTypeName="vector";var gl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new gl,xl=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rr=class extends Kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pd=new wt,_u=new F,vu=new F,qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){pd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(pd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ho=new F,Vo=new ln,Ni=new F,Ya=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Vo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ho,Vo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ss=new F,Mu=new Ye,bu=new Ye,hn=class extends Ya{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Mu,bu),t.subVectors(bu,Mu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _d=class extends qa{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},ki=class extends Kr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _d}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Jr=class extends Ya{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vd=class extends qa{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new vd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ur=-90,Fr=1,yl=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ur,Fr,e,t);s.layers=this.layers,this.add(s);let r=new hn(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let a=new hn(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let o=new hn(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let l=new hn(Ur,Fr,e,t);l.layers=this.layers,this.add(l);let c=new hn(Ur,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_l=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zd="\\[\\]\\.:\\/",am=new RegExp("["+Zd+"]","g"),$d="[^"+Zd+"]",om="[^"+Zd.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",$d),cm=/(WCOD+)?/.source.replace("WCOD",om),dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$d),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$d),um=new RegExp("^"+lm+cm+dm+hm+"$"),fm=["material","materials","bones","map"],Md=class{constructor(e,t,i){let s=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(am,"")}static parseTrackName(e){let t=um.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Md;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C2=new Float32Array(1);var Su=new wt,ar=class{constructor(e,t,i=0,s=1/0){this.ray=new nr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Su.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(e,t=!0,i=[]){return bd(e,this,i,t),i.sort(Eu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bd(e[s],this,i,t);return i.sort(Eu),i}};function Eu(n,e){return n.distance-e.distance}function bd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)bd(r[a],e,t,!0)}}var qn=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Mt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Mt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var th=class th{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};th.prototype.isMatrix2=!0;var Sd=th;var Za=class extends bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Kd(n,e,t,i){let s=pm(i);switch(t){case Vd:return n*e;case Al:return n*e/s.components*s.byteLength;case Rl:return n*e/s.components*s.byteLength;case Fs:return n*e*2/s.components*s.byteLength;case Cl:return n*e*2/s.components*s.byteLength;case Gd:return n*e*3/s.components*s.byteLength;case di:return n*e*4/s.components*s.byteLength;case Pl:return n*e*4/s.components*s.byteLength;case Ja:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:case Dl:return Math.max(n,16)*Math.max(e,8)/4;case zl:case Ll:return Math.max(n,8)*Math.max(e,8)/2;case Nl:case Ul:case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fl:case to:case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case no:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pm(n){switch(n){case Yn:case Od:return{byteLength:1,components:1};case ea:case Bd:case Ti:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case wi:case El:case ci:return{byteLength:4,components:1};case kd:case Hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Mm(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let d=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<u.length;p++){let g=u[h],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,vg=`uniform sampler2D dfgLUT;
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
}`,Mg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,zx=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,kx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Vx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,$x=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:Em,alphamap_pars_fragment:wm,alphatest_fragment:Tm,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Cm,batching_pars_vertex:Pm,batching_vertex:zm,begin_vertex:Im,beginnormal_vertex:Lm,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:km,color_fragment:Hm,color_pars_fragment:Vm,color_pars_vertex:Gm,color_vertex:Wm,common:Xm,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:$m,emissivemap_fragment:Km,emissivemap_pars_fragment:Jm,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:eg,envmap_common_pars_fragment:tg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:ag,fog_fragment:og,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:dg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:fg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:yg,lights_physical_fragment:_g,lights_physical_pars_fragment:vg,lights_fragment_begin:Mg,lights_fragment_maps:bg,lights_fragment_end:Sg,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:zg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Ug,morphnormal_vertex:Fg,morphtarget_pars_vertex:Og,morphtarget_vertex:Bg,normal_fragment_begin:kg,normal_fragment_maps:Hg,normal_pars_fragment:Vg,normal_pars_vertex:Gg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:$g,opaque_fragment:Kg,packing:Jg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:ex,dithering_pars_fragment:tx,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ax,shadowmask_pars_fragment:ox,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:dx,skinnormal_vertex:hx,specularmap_fragment:ux,specularmap_pars_fragment:fx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:xx,uv_pars_fragment:yx,uv_pars_vertex:_x,uv_vertex:vx,worldpos_vertex:Mx,background_vert:bx,background_frag:Sx,backgroundCube_vert:Ex,backgroundCube_frag:wx,cube_vert:Tx,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distance_vert:Px,distance_frag:zx,equirect_vert:Ix,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Nx,meshbasic_vert:Ux,meshbasic_frag:Fx,meshlambert_vert:Ox,meshlambert_frag:Bx,meshmatcap_vert:kx,meshmatcap_frag:Hx,meshnormal_vert:Vx,meshnormal_frag:Gx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:qx,meshphysical_frag:Yx,meshtoon_vert:Zx,meshtoon_frag:$x,points_vert:Kx,points_frag:Jx,shadow_vert:jx,shadow_frag:Qx,sprite_vert:ey,sprite_frag:ty},Fe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Wi={basic:{uniforms:zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:zn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:zn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:zn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:zn([Fe.points,Fe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:zn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:zn([Fe.common,Fe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:zn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:zn([Fe.sprite,Fe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:zn([Fe.common,Fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:zn([Fe.lights,Fe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Wi.physical={uniforms:zn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var dc={r:0,b:0,g:0},ny=new wt,Uf=new st;Uf.set(-1,0,0,0,1,0,0,0,1);function iy(n,e,t,i,s,r){let a=new je(0),o=s===!0?0:1,l,c,d=null,u=0,h=null;function p(v){let A=v.isScene===!0?v.background:null;if(A&&A.isTexture){let S=v.backgroundBlurriness>0;A=e.get(A,S)}return A}function g(v){let A=!1,S=p(v);S===null?m(a,o):S&&S.isColor&&(m(S,1),A=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,A){let S=p(A);S&&(S.isCubeTexture||S.mapping===$a)?(c===void 0&&(c=new Ve(new yt(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:dr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uf),c.material.toneMapped=Et.getTransfer(S.colorSpace)!==Ft,(d!==S||u!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=S,u=S.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ve(new ir(2,2),new ni({name:"BackgroundMaterial",uniforms:dr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Et.getTransfer(S.colorSpace)!==Ft,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=S,u=S.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,A){v.getRGB(dc,Yd(n)),t.buffers.color.setClear(dc.r,dc.g,dc.b,A,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,A=1){a.set(v),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:x,dispose:f}}function sy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(z,D,W,U,N){let q=!1,Q=u(z,U,W,D);r!==Q&&(r=Q,c(r.object)),q=p(z,U,W,N),q&&g(z,U,W,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(z,D,W,U),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(z){return n.bindVertexArray(z)}function d(z){return n.deleteVertexArray(z)}function u(z,D,W,U){let N=U.wireframe===!0,q=i[D.id];q===void 0&&(q={},i[D.id]=q);let Q=z.isInstancedMesh===!0?z.id:0,se=q[Q];se===void 0&&(se={},q[Q]=se);let J=se[W.id];J===void 0&&(J={},se[W.id]=J);let O=J[N];return O===void 0&&(O=h(l()),J[N]=O),O}function h(z){let D=[],W=[],U=[];for(let N=0;N<t;N++)D[N]=0,W[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:U,object:z,attributes:{},index:null}}function p(z,D,W,U){let N=r.attributes,q=D.attributes,Q=0,se=W.getAttributes();for(let J in se)if(se[J].location>=0){let Y=N[J],j=q[J];if(j===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(j=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(j=z.instanceColor)),Y===void 0||Y.attribute!==j||j&&Y.data!==j.data)return!0;Q++}return r.attributesNum!==Q||r.index!==U}function g(z,D,W,U){let N={},q=D.attributes,Q=0,se=W.getAttributes();for(let J in se)if(se[J].location>=0){let Y=q[J];Y===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(Y=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(Y=z.instanceColor));let j={};j.attribute=Y,Y&&Y.data&&(j.data=Y.data),N[J]=j,Q++}r.attributes=N,r.attributesNum=Q,r.index=U}function x(){let z=r.newAttributes;for(let D=0,W=z.length;D<W;D++)z[D]=0}function m(z){f(z,0)}function f(z,D){let W=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;W[z]=1,U[z]===0&&(n.enableVertexAttribArray(z),U[z]=1),N[z]!==D&&(n.vertexAttribDivisor(z,D),N[z]=D)}function v(){let z=r.newAttributes,D=r.enabledAttributes;for(let W=0,U=D.length;W<U;W++)D[W]!==z[W]&&(n.disableVertexAttribArray(W),D[W]=0)}function A(z,D,W,U,N,q,Q){Q===!0?n.vertexAttribIPointer(z,D,W,N,q):n.vertexAttribPointer(z,D,W,U,N,q)}function S(z,D,W,U){x();let N=U.attributes,q=W.getAttributes(),Q=D.defaultAttributeValues;for(let se in q){let J=q[se];if(J.location>=0){let O=N[se];if(O===void 0&&(se==="instanceMatrix"&&z.instanceMatrix&&(O=z.instanceMatrix),se==="instanceColor"&&z.instanceColor&&(O=z.instanceColor)),O!==void 0){let Y=O.normalized,j=O.itemSize,oe=e.get(O);if(oe===void 0)continue;let Ae=oe.buffer,we=oe.type,ye=oe.bytesPerElement,ee=we===n.INT||we===n.UNSIGNED_INT||O.gpuType===El;if(O.isInterleavedBufferAttribute){let ie=O.data,_e=ie.stride,Le=O.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<J.locationSize;Re++)f(J.location+Re,ie.meshPerAttribute);z.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<J.locationSize;Re++)m(J.location+Re);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let Re=0;Re<J.locationSize;Re++)A(J.location+Re,j/J.locationSize,we,Y,_e*ye,(Le+j/J.locationSize*Re)*ye,ee)}else{if(O.isInstancedBufferAttribute){for(let ie=0;ie<J.locationSize;ie++)f(J.location+ie,O.meshPerAttribute);z.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ie=0;ie<J.locationSize;ie++)m(J.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let ie=0;ie<J.locationSize;ie++)A(J.location+ie,j/J.locationSize,we,Y,j*ye,j/J.locationSize*ie*ye,ee)}}else if(Q!==void 0){let Y=Q[se];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(J.location,Y);break;case 3:n.vertexAttrib3fv(J.location,Y);break;case 4:n.vertexAttrib4fv(J.location,Y);break;default:n.vertexAttrib1fv(J.location,Y)}}}}v()}function E(){T();for(let z in i){let D=i[z];for(let W in D){let U=D[W];for(let N in U){let q=U[N];for(let Q in q)d(q[Q].object),delete q[Q];delete U[N]}}delete i[z]}}function w(z){if(i[z.id]===void 0)return;let D=i[z.id];for(let W in D){let U=D[W];for(let N in U){let q=U[N];for(let Q in q)d(q[Q].object),delete q[Q];delete U[N]}}delete i[z.id]}function C(z){for(let D in i){let W=i[D];for(let U in W){let N=W[U];if(N[z.id]===void 0)continue;let q=N[z.id];for(let Q in q)d(q[Q].object),delete q[Q];delete N[z.id]}}}function y(z){for(let D in i){let W=i[D],U=z.isInstancedMesh===!0?z.id:0,N=W[U];if(N!==void 0){for(let q in N){let Q=N[q];for(let se in Q)d(Q[se].object),delete Q[se];delete N[q]}delete W[U],Object.keys(W).length===0&&delete i[D]}}}function T(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function ry(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let p=0;p<d;p++)h+=c[p];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ay(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==di&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let y=C===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Yn&&C!==ci&&!y&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Je("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:w}}function oy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ti,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||i!==0||s;return s=h,i=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{let v=r?0:i,A=v*4,S=f.clippingState||null;l.value=S,S=d(g,h,A,p);for(let E=0;E!==A;++E)S[E]=t[E];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,S=p;A!==x;++A,S+=4)a.copy(u[A]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var sa=4,ly=6,cy=20,dy=256,io=new Jr,pf=new je,nh=null,ih=0,sh=0,rh=!1,hy=new F,hr=new F,uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=hy}=r;nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(nh,ih,sh),this._renderer.xr.enabled=rh,e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Ti,format:di,colorSpace:Ia,depthBuffer:!1},s=mf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=uy(r)),this._blurMaterial=py(r,e,t),this._ggxMaterial=fy(r,e,t)}return s}_compileMaterial(e){let t=new Ve(new un,e);this._renderer.compile(t,io)}_sceneToCubeUV(e,t,i,s,r){let l=new hn(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(pf),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ve(new yt,new zt({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,f=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,f=!0):(m.color.copy(pf),f=!0);for(let A=0;A<6;A++){let S=A%3;S===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[A],r.y,r.z)):S===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[A]));let E=this._cubeSize;ia(s,S*E,A>2?E:0,E,E),u.setRenderTarget(s),f&&u.render(x,l),u.render(e,l)}u.toneMapping=p,u.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ds||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ia(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,io)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-d*d),h=c*1.25,p=u*h,{_lodMax:g}=this,x=this._sizeLods[i],m=3*x*(i>g-sa?i-g+sa:0),f=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,ia(r,m,f,3*x,2*x),s.setRenderTarget(r),s.render(o,io),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,ia(e,m,f,3*x,2*x),s.setRenderTarget(e),s.render(o,io)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],u=3*d*(s>this._lodMax-sa?s-this._lodMax+sa:0),h=4*(this._cubeSize-d);ia(t,u,h,3*d,2*d),a.setRenderTarget(t),a.render(l,io)}};function uy(n){let e=[],t=[],i=n,s=n-sa+1+ly;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,h=6,p=3,g=new Float32Array(p*h*u),x=new Float32Array(p*h*u);for(let f=0;f<u;f++){let v=f%3*2/3-1,A=f>2?0:-1,S=[v,A,0,v+2/3,A,0,v+2/3,A+1,0,v,A,0,v+2/3,A+1,0,v,A+1,0];g.set(S,p*h*f);for(let E=0;E<h;E++){let w=d[E*2]*2-1,C=d[E*2+1]*2-1;f===0?hr.set(1,C,w):f===1?hr.set(-w,1,-C):f===2?hr.set(-w,C,1):f===3?hr.set(-1,C,-w):f===4?hr.set(-w,-1,C):hr.set(w,C,-1),hr.toArray(x,(f*h+E)*p)}}let m=new un;m.setAttribute("position",new An(g,p)),m.setAttribute("outputDirection",new An(x,p)),t.push(new Ve(m,null)),i>sa&&i--}return{lodMeshes:t,sizeLods:e}}function mf(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function fy(n,e,t){return new ni({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function py(n,e,t){return new ni({name:"SphericalGaussianBlur",defines:{SAMPLES:cy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function gf(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function xf(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function pc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var fc=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yt(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Vi});r.uniforms.tEquirect.value=t;let a=new Ve(s,r),o=t.minFilter;return t.minFilter===Ns&&(t.minFilter=Rn),new yl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function my(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Ml||p===bl)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new fc(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,g=p===Ml||p===bl,x=p===Ds||p===cr;if(g||x){let m=t.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new uc(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new uc(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,p){return p===Ml?h.mapping=Ds:p===bl&&(h.mapping=cr),h}function l(h){let p=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(h){let p=h.target;p.removeEventListener("dispose",d);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function gy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&er("WebGLRenderer: "+i+" extension not supported."),s}}}function xy(n,e,t,i){let s={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(u){let h=[],p=u.index,g=u.attributes.position,x=0;if(g===void 0)return;if(p!==null){let v=p.array;x=p.version;for(let A=0,S=v.length;A<S;A+=3){let E=v[A+0],w=v[A+1],C=v[A+2];h.push(E,w,w,C,C,E)}}else{let v=g.array;x=g.version;for(let A=0,S=v.length/3-1;A<S;A+=3){let E=A+0,w=A+1,C=A+2;h.push(E,w,w,C,C,E)}}let m=new(g.count>=65535?Fa:Ua)(h,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function d(u){let h=r.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function yy(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*a),t.update(h,i,1)}function c(u,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,u*a,p),t.update(h,i,p))}function d(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=h[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function _y(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vy(n,e,t){let i=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(o);if(h===void 0||h.count!==u){let T=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;p===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*E*4*u),C=new Na(w,S,E,u);C.type=ci,C.needsUpdate=!0;let y=A*4;for(let R=0;R<u;R++){let z=m[R],D=f[R],W=v[R],U=S*E*4*R;for(let N=0;N<z.count;N++){let q=N*y;p===!0&&(s.fromBufferAttribute(z,N),w[U+q+0]=s.x,w[U+q+1]=s.y,w[U+q+2]=s.z,w[U+q+3]=0),g===!0&&(s.fromBufferAttribute(D,N),w[U+q+4]=s.x,w[U+q+5]=s.y,w[U+q+6]=s.z,w[U+q+7]=0),x===!0&&(s.fromBufferAttribute(W,N),w[U+q+8]=s.x,w[U+q+9]=s.y,w[U+q+10]=s.z,w[U+q+11]=W.itemSize===4?s.w:1)}}h={count:u,texture:C,size:new Ye(S,E)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function My(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var by={[zd]:"LINEAR_TONE_MAPPING",[Id]:"REINHARD_TONE_MAPPING",[Ld]:"CINEON_TONE_MAPPING",[lr]:"ACES_FILMIC_TONE_MAPPING",[Nd]:"AGX_TONE_MAPPING",[Ud]:"NEUTRAL_TONE_MAPPING",[Dd]:"CUSTOM_TONE_MAPPING"};function Sy(n,e,t,i,s,r){let a=new Wn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new un;c.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let d=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(c,d),h=new Jr(-1,1,1,-1,0,1),p=null,g=null,x=!1,m,f=null,v=[],A=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),l!==null&&l.setSize(S,E);for(let w=0;w<v.length;w++){let C=v[w];C.setSize&&C.setSize(S,E)}},this.setEffects=function(S){v=S,A=v.length>0&&v[0].isRenderPass===!0;let E=a.width,w=a.height;v.length>0&&o===null&&(o=new Wn(E,w,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(E,w,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<v.length;C++){let y=v[C];y.setSize&&y.setSize(E,w)}},this.begin=function(S,E){if(x||S.toneMapping===Ei&&v.length===0)return!1;if(f=E,E!==null){let w=E.width,C=E.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return A===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Ei,!0},this.hasRenderPass=function(){return A},this.end=function(S,E){S.toneMapping=m,x=!0;let w=a,C=o;for(let y=0;y<v.length;y++){let T=v[y];T.enabled!==!1&&(T.render(S,C,w,E),T.needsSwap!==!1&&(w=C,C=C===o?l:o))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,d.defines={},Et.getTransfer(p)===Ft&&(d.defines.SRGB_TRANSFER="");let y=by[g];y&&(d.defines[y]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(f),S.render(u,h),f=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var Ff=new On,lh=new As(1,1),Of=new Na,Bf=new nl,kf=new Ba,yf=[],_f=[],vf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function oa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mc(n,e){let t=_f[e];t===void 0&&(t=new Int32Array(e),_f[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function Ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function Ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),pn(t,i)}}function Cy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,i))return;Mf.set(i),n.uniformMatrix3fv(this.addr,!1,Mf),pn(t,i)}}function Py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,i))return;vf.set(i),n.uniformMatrix4fv(this.addr,!1,vf),pn(t,i)}}function zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function Ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function By(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(lh.compareFunction=t.isReversedDepthBuffer()?cc:lc,r=lh):r=Ff,t.setTexture2D(e||r,s)}function ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Bf,s)}function Hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||kf,s)}function Vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Of,s)}function Gy(n){switch(n){case 5126:return Ey;case 35664:return wy;case 35665:return Ty;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return zy;case 35667:case 35671:return Iy;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Ny;case 36294:return Uy;case 36295:return Fy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Vy}}function Wy(n,e){n.uniform1fv(this.addr,e)}function Xy(n,e){let t=oa(e,this.size,2);n.uniform2fv(this.addr,t)}function qy(n,e){let t=oa(e,this.size,3);n.uniform3fv(this.addr,t)}function Yy(n,e){let t=oa(e,this.size,4);n.uniform4fv(this.addr,t)}function Zy(n,e){let t=oa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $y(n,e){let t=oa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ky(n,e){let t=oa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jy(n,e){n.uniform1iv(this.addr,e)}function jy(n,e){n.uniform2iv(this.addr,e)}function Qy(n,e){n.uniform3iv(this.addr,e)}function e1(n,e){n.uniform4iv(this.addr,e)}function t1(n,e){n.uniform1uiv(this.addr,e)}function n1(n,e){n.uniform2uiv(this.addr,e)}function i1(n,e){n.uniform3uiv(this.addr,e)}function s1(n,e){n.uniform4uiv(this.addr,e)}function r1(n,e,t){let i=this.cache,s=e.length,r=mc(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=lh:a=Ff;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function a1(n,e,t){let i=this.cache,s=e.length,r=mc(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bf,r[a])}function o1(n,e,t){let i=this.cache,s=e.length,r=mc(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kf,r[a])}function l1(n,e,t){let i=this.cache,s=e.length,r=mc(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Of,r[a])}function c1(n){switch(n){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return Yy;case 35674:return Zy;case 35675:return $y;case 35676:return Ky;case 5124:case 35670:return Jy;case 35667:case 35671:return jy;case 35668:case 35672:return Qy;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return l1}}var ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gy(t.type)}},dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c1(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ah=/(\w+)(\])?(\[|\.)?/g;function Sf(n,e){n.seq.push(e),n.map[e.id]=e}function d1(n,e,t){let i=n.name,s=i.length;for(ah.lastIndex=0;;){let r=ah.exec(i),a=ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sf(t,c===void 0?new ch(o,n,e):new dh(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new hh(o),Sf(t,u)),t=u}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);d1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Ef(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var h1=37297,u1=0;function f1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var wf=new st;function p1(n){Et._getMatrix(wf,Et.workingColorSpace,n);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case La:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+f1(n.getShaderSource(e),o)}else return r}function m1(n,e){let t=p1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var g1={[zd]:"Linear",[Id]:"Reinhard",[Ld]:"Cineon",[lr]:"ACESFilmic",[Nd]:"AgX",[Ud]:"Neutral",[Dd]:"Custom"};function x1(n,e){let t=g1[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new F;function y1(){Et.getLuminanceCoefficients(hc);let n=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function v1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function M1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ro(n){return n!==""}function Af(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(n){return n.replace(b1,E1)}var S1=new Map;function E1(n,e){let t=gt[e];if(t===void 0){let i=S1.get(e);if(i!==void 0)t=gt[i],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return uh(t)}var w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(n){return n.replace(w1,T1)}function T1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var A1={[ls]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function R1(n){return A1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C1={[Ds]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE",[$a]:"ENVMAP_TYPE_CUBE_UV"};function P1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":C1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var z1={[cr]:"ENVMAP_MODE_REFRACTION"};function I1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":z1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L1={[Pd]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function D1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":L1[n.combine]||"ENVMAP_BLENDING_NONE"}function N1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function U1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=R1(t),c=P1(t),d=I1(t),u=D1(t),h=N1(t),p=_1(t),g=v1(r),x=s.createProgram(),m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),f.length>0&&(f+=`
`)):(m=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),f=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?gt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?x1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,m1("linearToOutputTexel",t.outputColorSpace),y1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=uh(a),a=Af(a,t),a=Rf(a,t),o=uh(o),o=Af(o,t),o=Rf(o,t),a=Cf(a),o=Cf(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=v+m+a,S=v+f+o,E=Ef(s,s.VERTEX_SHADER,A),w=Ef(s,s.FRAGMENT_SHADER,S);s.attachShader(x,E),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(z){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(w)||"",N=D.trim(),q=W.trim(),Q=U.trim(),se=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,w);else{let O=Tf(s,E,"vertex"),Y=Tf(s,w,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+O+`
`+Y)}else N!==""?Je("WebGLProgram: Program Info Log:",N):(q===""||Q==="")&&(J=!1);J&&(z.diagnostics={runnable:se,programLog:N,vertexShader:{log:q,prefix:m},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(E),s.deleteShader(w),y=new ra(s,x),T=M1(s,x)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,h1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var F1=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ph(e),t.set(e,i)),i}},ph=class{constructor(e){this.id=F1++,this.code=e,this.usedTimes=0}};function O1(n){return n===Fs||n===to||n===no}function B1(n,e,t,i,s,r){let a=new Xr,o=new fh,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer,h=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,T,R,z,D,W){let U=z.fog,N=D.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?z.environment:null,Q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,se=e.get(y.envMap||q,Q),J=se&&se.mapping===$a?se.image.height:null,O=p[y.type];y.precision!==null&&(h=i.getMaxPrecision(y.precision),h!==y.precision&&Je("WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));let Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=Y!==void 0?Y.length:0,oe=0;N.morphAttributes.position!==void 0&&(oe=1),N.morphAttributes.normal!==void 0&&(oe=2),N.morphAttributes.color!==void 0&&(oe=3);let Ae,we,ye,ee;if(O){let ve=Wi[O];Ae=ve.vertexShader,we=ve.fragmentShader}else{Ae=y.vertexShader,we=y.fragmentShader;let ve=o.getVertexShaderStage(y),Ee=o.getFragmentShaderStage(y);o.update(y,ve,Ee),ye=ve.id,ee=Ee.id}let ie=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Le=D.isInstancedMesh===!0,Re=D.isBatchedMesh===!0,$e=!!y.map,Pt=!!y.matcap,et=!!se,ot=!!y.aoMap,dt=!!y.lightMap,it=!!y.bumpMap&&y.wireframe===!1,At=!!y.normalMap,Xt=!!y.displacementMap,Wt=!!y.emissiveMap,St=!!y.metalnessMap,Rt=!!y.roughnessMap,Z=y.anisotropy>0,an=y.clearcoat>0,Ct=y.dispersion>0,L=y.retroreflectivity>0,b=y.iridescence>0,K=y.sheen>0,ne=y.transmission>0,re=Z&&!!y.anisotropyMap,Me=an&&!!y.clearcoatMap,ze=an&&!!y.clearcoatNormalMap,le=an&&!!y.clearcoatRoughnessMap,de=b&&!!y.iridescenceMap,Ce=b&&!!y.iridescenceThicknessMap,He=K&&!!y.sheenColorMap,Ne=K&&!!y.sheenRoughnessMap,Pe=!!y.specularMap,Ge=!!y.specularColorMap,We=!!y.specularIntensityMap,qe=ne&&!!y.transmissionMap,X=ne&&!!y.thicknessMap,De=!!y.gradientMap,fe=!!y.alphaMap,Ie=y.alphaTest>0,Ue=!!y.alphaHash,H=!!y.extensions,ce=Ei;y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ce=n.toneMapping);let pe={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:Ae,fragmentShader:we,defines:y.defines,customVertexShaderID:ye,customFragmentShaderID:ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:Re,batchingColor:Re&&D._colorsTexture!==null,instancing:Le,instancingColor:Le&&D.instanceColor!==null,instancingMorph:Le&&D.morphTexture!==null,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:$e,matcap:Pt,envMap:et,envMapMode:et&&se.mapping,envMapCubeUVHeight:J,aoMap:ot,lightMap:dt,bumpMap:it,normalMap:At,displacementMap:Xt,emissiveMap:Wt,normalMapObjectSpace:At&&y.normalMapType===Ku,normalMapTangentSpace:At&&y.normalMapType===oc,packedNormalMap:At&&y.normalMapType===oc&&O1(y.normalMap.format),metalnessMap:St,roughnessMap:Rt,anisotropy:Z,anisotropyMap:re,clearcoat:an,clearcoatMap:Me,clearcoatNormalMap:ze,clearcoatRoughnessMap:le,dispersion:Ct,retroreflection:L,iridescence:b,iridescenceMap:de,iridescenceThicknessMap:Ce,sheen:K,sheenColorMap:He,sheenRoughnessMap:Ne,specularMap:Pe,specularColorMap:Ge,specularIntensityMap:We,transmission:ne,transmissionMap:qe,thicknessMap:X,gradientMap:De,opaque:y.transparent===!1&&y.blending===Qr&&y.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ie,alphaHash:Ue,combine:y.combine,mapUv:$e&&g(y.map.channel),aoMapUv:ot&&g(y.aoMap.channel),lightMapUv:dt&&g(y.lightMap.channel),bumpMapUv:it&&g(y.bumpMap.channel),normalMapUv:At&&g(y.normalMap.channel),displacementMapUv:Xt&&g(y.displacementMap.channel),emissiveMapUv:Wt&&g(y.emissiveMap.channel),metalnessMapUv:St&&g(y.metalnessMap.channel),roughnessMapUv:Rt&&g(y.roughnessMap.channel),anisotropyMapUv:re&&g(y.anisotropyMap.channel),clearcoatMapUv:Me&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ze&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&g(y.sheenRoughnessMap.channel),specularMapUv:Pe&&g(y.specularMap.channel),specularColorMapUv:Ge&&g(y.specularColorMap.channel),specularIntensityMapUv:We&&g(y.specularIntensityMap.channel),transmissionMapUv:qe&&g(y.transmissionMap.channel),thicknessMapUv:X&&g(y.thicknessMap.channel),alphaMapUv:fe&&g(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(At||Z),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&($e||fe),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&At===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:oe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:$e&&y.map.isVideoTexture===!0&&Et.getTransfer(y.map.colorSpace)===Ft,decodeVideoTextureEmissive:Wt&&y.emissiveMap.isVideoTexture===!0&&Et.getTransfer(y.emissiveMap.colorSpace)===Ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Hi,flipSided:y.side===Bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:H&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&y.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function m(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)T.push(R),T.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(f(T,y),v(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function f(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function v(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function A(y){let T=p[y.type],R;if(T){let z=Wi[T];R=hf.clone(z.uniforms)}else R=y.uniforms;return R}function S(y,T){let R=d.get(T);return R!==void 0?++R.usedTimes:(R=new U1(n,T,y,s),c.push(R),d.set(T,R)),R}function E(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function C(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:A,acquireProgram:S,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:C}}function k1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function H1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function If(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,x,m,f){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:f},n[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=g,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=f),e++,v}function l(h,p,g,x,m,f,v){v.reversedDepth===!0&&(m=-m);let A=o(h,p,g,x,m,f);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(h,p,g,x,m,f){let v=o(h,p,g,x,m,f);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function d(h,p){t.length>1&&t.sort(h||H1),i.length>1&&i.sort(p||zf),s.length>1&&s.sort(p||zf)}function u(){for(let h=e,p=n.length;h<p;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function V1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new If,n.set(i,[a])):s>=r.length?(a=new If,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function G1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new je};break;case"SpotLight":t={position:new F,direction:new F,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function W1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var X1=0;function q1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y1(n){let e=new G1,t=W1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new wt,a=new wt;function o(c){let d=0,u=0,h=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,v=0,A=0,S=0,E=0,w=0,C=0,y=0,T=0,R=0;c.sort(q1);for(let D=0,W=c.length;D<W;D++){let U=c[D],N=U.color,q=U.intensity,Q=U.distance,se=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Fs?se=U.shadow.map.texture:se=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)d+=N.r*q,u+=N.g*q,h+=N.b*q;else if(U.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(U.sh.coefficients[J],q);R++}else if(U.isSunLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,Y=t.get(U);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=se;let j=O.getViewportCount();for(let oe=0;oe<j;oe++)i.sunShadowMatrix[x+oe]=O.getMatrix(oe),i.sunShadowCascade[x+oe]=O._cascadeData[oe];x+=j,g++}i.sun[p]=J,p++}else if(U.isDirectionalLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,Y=t.get(U);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=U.shadow.matrix,E++}i.directional[m]=J,m++}else if(U.isSpotLight){let J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(N).multiplyScalar(q),J.distance=Q,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,i.spot[v]=J;let O=U.shadow;if(U.map&&(i.spotLightMap[y]=U.map,y++,O.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[v]=O.matrix,U.castShadow){let Y=t.get(U);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=se,C++}v++}else if(U.isRectAreaLight){let J=e.get(U);J.color.copy(N).multiplyScalar(q),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),i.rectArea[A]=J,A++}else if(U.isPointLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let O=U.shadow,Y=t.get(U);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,i.pointShadow[f]=Y,i.pointShadowMap[f]=se,i.pointShadowMatrix[f]=U.shadow.matrix,w++}i.point[f]=J,f++}else if(U.isHemisphereLight){let J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(q),J.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[S]=J,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let z=i.hash;(z.sunLength!==p||z.directionalLength!==m||z.pointLength!==f||z.spotLength!==v||z.rectAreaLength!==A||z.hemiLength!==S||z.numSunShadows!==g||z.numDirectionalShadows!==E||z.numPointShadows!==w||z.numSpotShadows!==C||z.numSpotMaps!==y||z.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=A,i.point.length=f,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,z.sunLength=p,z.directionalLength=m,z.pointLength=f,z.spotLength=v,z.rectAreaLength=A,z.hemiLength=S,z.numSunShadows=g,z.numDirectionalShadows=E,z.numPointShadows=w,z.numSpotShadows=C,z.numSpotMaps=y,z.numLightProbes=R,i.version=X1++)}function l(c,d){let u=0,h=0,p=0,g=0,x=0,m=0,f=d.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let S=c[v];if(S.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),u++}else if(S.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),h++}else if(S.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),g++}else if(S.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function Lf(n){let e=new Y1(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function d(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Z1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lf(n),e.set(s,[o])):r>=a.length?(o=new Lf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var $1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`,J1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],j1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Df=new wt,so=new F,oh=new F;function Q1(n,e,t){let i=new Zr,s=new Ye,r=new Ye,a=new Qt,o=new al,l=new ol,c={},d=t.maxTextureSize,u={[Ls]:Bn,[Bn]:Ls,[Hi]:Hi},h=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:$1,fragmentShader:K1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let f=this.type;this.render=function(w,C,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Au&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let T=n.getRenderTarget(),R=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Vi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let W=f!==this.type;W&&C.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(N=>N.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,N=w.length;U<N;U++){let q=w[U],Q=q.shadow;if(Q===void 0){Je("WebGLShadowMap:",q,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let se=Q.getFrameExtents();s.multiply(se),r.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/se.x),s.x=r.x*se.x,Q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/se.y),s.y=r.y*se.y,Q.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=J,Q.map===null||W===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===jr){if(q.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Wn(s.x,s.y,{format:Fs,type:Ti,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),Q.map.texture.name=q.name+".shadowMap",Q.map.depthTexture=new As(s.x,s.y,ci),Q.map.depthTexture.name=q.name+".shadowMapDepth",Q.map.depthTexture.format=Oi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=_n,Q.map.depthTexture.magFilter=_n}else q.isPointLight?(Q.map=new fc(s.x),Q.map.depthTexture=new il(s.x,wi)):(Q.map=new Wn(s.x,s.y),Q.map.depthTexture=new As(s.x,s.y,wi)),Q.map.depthTexture.name=q.name+".shadowMap",Q.map.depthTexture.format=Oi,this.type===ls?(Q.map.depthTexture.compareFunction=J?cc:lc,Q.map.depthTexture.minFilter=Rn,Q.map.depthTexture.magFilter=Rn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=_n,Q.map.depthTexture.magFilter=_n);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let O=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();q.isPointLight!==!0&&Q.updateMatrices(q,y);for(let Y=0;Y<O;Y++){let j=Q.getCamera(Y);if(q.isPointLight){let oe=Q.camera,Ae=Q.matrix,we=q.distance||oe.far;we!==oe.far&&(oe.far=we,oe.updateProjectionMatrix()),so.setFromMatrixPosition(q.matrixWorld),oe.position.copy(so),oh.copy(oe.position),oh.add(J1[Y]),oe.up.copy(j1[Y]),oe.lookAt(oh),oe.updateMatrixWorld(),Ae.makeTranslation(-so.x,-so.y,-so.z),Df.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Df,oe.coordinateSystem,oe.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(Q.map),n.clear());let oe=Q.getViewport(Y);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),D.viewport(a)}i=Q.getFrustum(Y),S(C,y,j,q,this.type)}Q.isPointLightShadow!==!0&&this.type===jr&&v(Q,y),Q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(T,R,z)};function v(w,C){let y=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wn(s.x,s.y,{format:Fs,type:Ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,y,h,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,y,p,x,null)}function A(w,C,y,T){let R=null,z=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)R=z;else if(R=y.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=R.uuid,W=C.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let N=U[W];N===void 0&&(N=R.clone(),U[W]=N,C.addEventListener("dispose",E)),R=N}if(R.visible=C.visible,R.wireframe=C.wireframe,T===jr?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:u[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=y}return R}function S(w,C,y,T,R){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===jr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let W=e.update(w),U=w.material;if(Array.isArray(U)){let N=W.groups;for(let q=0,Q=N.length;q<Q;q++){let se=N[q],J=U[se.materialIndex];if(J&&J.visible){let O=A(w,J,T,R);w.onBeforeShadow(n,w,C,y,W,O,se),n.renderBufferDirect(y,null,W,O,w,se),w.onAfterShadow(n,w,C,y,W,O,se)}}}else if(U.visible){let N=A(w,U,T,R);w.onBeforeShadow(n,w,C,y,W,N,null),n.renderBufferDirect(y,null,W,N,w,null),w.onAfterShadow(n,w,C,y,W,N,null)}}let D=w.children;for(let W=0,U=D.length;W<U;W++)S(D[W],C,y,T,R)}function E(w){w.target.removeEventListener("dispose",E);for(let y in c){let T=c[y],R=w.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function e_(n,e){function t(){let X=!1,De=new Qt,fe=null,Ie=new Qt(0,0,0,0);return{setMask:function(Ue){fe!==Ue&&!X&&(n.colorMask(Ue,Ue,Ue,Ue),fe=Ue)},setLocked:function(Ue){X=Ue},setClear:function(Ue,H,ce,pe,ve){ve===!0&&(Ue*=pe,H*=pe,ce*=pe),De.set(Ue,H,ce,pe),Ie.equals(De)===!1&&(n.clearColor(Ue,H,ce,pe),Ie.copy(De))},reset:function(){X=!1,fe=null,Ie.set(-1,0,0,0)}}}function i(){let X=!1,De=!1,fe=null,Ie=null,Ue=null;return{setReversed:function(H){if(De!==H){let ce=e.get("EXT_clip_control");H?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),De=H;let pe=Ue;Ue=null,this.setClear(pe)}},getReversed:function(){return De},setTest:function(H){H?ie(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(H){fe!==H&&!X&&(n.depthMask(H),fe=H)},setFunc:function(H){if(De&&(H=cf[H]),Ie!==H){switch(H){case Xo:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case Yo:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case Ko:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=H}},setLocked:function(H){X=H},setClear:function(H){Ue!==H&&(Ue=H,De&&(H=1-H),n.clearDepth(H))},reset:function(){X=!1,fe=null,Ie=null,Ue=null,De=!1}}}function s(){let X=!1,De=null,fe=null,Ie=null,Ue=null,H=null,ce=null,pe=null,ve=null;return{setTest:function(Ee){X||(Ee?ie(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(Ee){De!==Ee&&!X&&(n.stencilMask(Ee),De=Ee)},setFunc:function(Ee,ft,ke){(fe!==Ee||Ie!==ft||Ue!==ke)&&(n.stencilFunc(Ee,ft,ke),fe=Ee,Ie=ft,Ue=ke)},setOp:function(Ee,ft,ke){(H!==Ee||ce!==ft||pe!==ke)&&(n.stencilOp(Ee,ft,ke),H=Ee,ce=ft,pe=ke)},setLocked:function(Ee){X=Ee},setClear:function(Ee){ve!==Ee&&(n.clearStencil(Ee),ve=Ee)},reset:function(){X=!1,De=null,fe=null,Ie=null,Ue=null,H=null,ce=null,pe=null,ve=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,d={},u={},h={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,A=null,S=null,E=null,w=null,C=null,y=new je(0,0,0),T=0,R=!1,z=null,D=null,W=null,U=null,N=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,se=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=se>=1):J.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=se>=2);let O=null,Y={},j=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),Ae=new Qt().fromArray(j),we=new Qt().fromArray(oe);function ye(X,De,fe,Ie){let Ue=new Uint8Array(4),H=n.createTexture();n.bindTexture(X,H),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<fe;ce++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(De,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(De+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return H}let ee={};ee[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(kr),it(!1),At(Ed),ie(n.CULL_FACE),ot(Vi);function ie(X){d[X]!==!0&&(n.enable(X),d[X]=!0)}function _e(X){d[X]!==!1&&(n.disable(X),d[X]=!1)}function Le(X,De){return h[X]!==De?(n.bindFramebuffer(X,De),h[X]=De,X===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=De),X===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=De),!0):!1}function Re(X,De){let fe=g,Ie=!1;if(X){fe=p.get(De),fe===void 0&&(fe=[],p.set(De,fe));let Ue=X.textures;if(fe.length!==Ue.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let H=0,ce=Ue.length;H<ce;H++)fe[H]=n.COLOR_ATTACHMENT0+H;fe.length=Ue.length,Ie=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(fe)}function $e(X){return x!==X?(n.useProgram(X),x=X,!0):!1}let Pt={[or]:n.FUNC_ADD,[Cu]:n.FUNC_SUBTRACT,[Pu]:n.FUNC_REVERSE_SUBTRACT};Pt[zu]=n.MIN,Pt[Iu]=n.MAX;let et={[Lu]:n.ZERO,[Du]:n.ONE,[Nu]:n.SRC_COLOR,[Rd]:n.SRC_ALPHA,[Hu]:n.SRC_ALPHA_SATURATE,[Bu]:n.DST_COLOR,[Fu]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[Cd]:n.ONE_MINUS_SRC_ALPHA,[ku]:n.ONE_MINUS_DST_COLOR,[Ou]:n.ONE_MINUS_DST_ALPHA,[Vu]:n.CONSTANT_COLOR,[Gu]:n.ONE_MINUS_CONSTANT_COLOR,[Wu]:n.CONSTANT_ALPHA,[Xu]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(X,De,fe,Ie,Ue,H,ce,pe,ve,Ee){if(X===Vi){m===!0&&(_e(n.BLEND),m=!1);return}if(m===!1&&(ie(n.BLEND),m=!0),X!==Ru){if(X!==f||Ee!==R){if((v!==or||E!==or)&&(n.blendEquation(n.FUNC_ADD),v=or,E=or),Ee)switch(X){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wd:n.blendFunc(n.ONE,n.ONE);break;case Td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",X);break}else switch(X){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Td:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ad:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",X);break}A=null,S=null,w=null,C=null,y.set(0,0,0),T=0,f=X,R=Ee}return}Ue=Ue||De,H=H||fe,ce=ce||Ie,(De!==v||Ue!==E)&&(n.blendEquationSeparate(Pt[De],Pt[Ue]),v=De,E=Ue),(fe!==A||Ie!==S||H!==w||ce!==C)&&(n.blendFuncSeparate(et[fe],et[Ie],et[H],et[ce]),A=fe,S=Ie,w=H,C=ce),(pe.equals(y)===!1||ve!==T)&&(n.blendColor(pe.r,pe.g,pe.b,ve),y.copy(pe),T=ve),f=X,R=!1}function dt(X,De){X.side===Hi?_e(n.CULL_FACE):ie(n.CULL_FACE);let fe=X.side===Bn;De&&(fe=!fe),it(fe),X.blending===Qr&&X.transparent===!1?ot(Vi):ot(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ie=X.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Wt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(X){z!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),z=X)}function At(X){X!==wu?(ie(n.CULL_FACE),X!==D&&(X===Ed?n.cullFace(n.BACK):X===Tu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),D=X}function Xt(X){X!==W&&(Q&&n.lineWidth(X),W=X)}function Wt(X,De,fe){X?(ie(n.POLYGON_OFFSET_FILL),(U!==De||N!==fe)&&(U=De,N=fe,a.getReversed()&&(De=-De),n.polygonOffset(De,fe))):_e(n.POLYGON_OFFSET_FILL)}function St(X){X?ie(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function Rt(X){X===void 0&&(X=n.TEXTURE0+q-1),O!==X&&(n.activeTexture(X),O=X)}function Z(X,De,fe){fe===void 0&&(O===null?fe=n.TEXTURE0+q-1:fe=O);let Ie=Y[fe];Ie===void 0&&(Ie={type:void 0,texture:void 0},Y[fe]=Ie),(Ie.type!==X||Ie.texture!==De)&&(O!==fe&&(n.activeTexture(fe),O=fe),n.bindTexture(X,De||ee[X]),Ie.type=X,Ie.texture=De)}function an(){let X=Y[O];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(X){Qe("WebGLState:",X)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(X){Qe("WebGLState:",X)}}function b(){try{n.texSubImage2D(...arguments)}catch(X){Qe("WebGLState:",X)}}function K(){try{n.texSubImage3D(...arguments)}catch(X){Qe("WebGLState:",X)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(X){Qe("WebGLState:",X)}}function re(){try{n.compressedTexSubImage3D(...arguments)}catch(X){Qe("WebGLState:",X)}}function Me(){try{n.texStorage2D(...arguments)}catch(X){Qe("WebGLState:",X)}}function ze(){try{n.texStorage3D(...arguments)}catch(X){Qe("WebGLState:",X)}}function le(){try{n.texImage2D(...arguments)}catch(X){Qe("WebGLState:",X)}}function de(){try{n.texImage3D(...arguments)}catch(X){Qe("WebGLState:",X)}}function Ce(X){return u[X]!==void 0?u[X]:n.getParameter(X)}function He(X,De){u[X]!==De&&(n.pixelStorei(X,De),u[X]=De)}function Ne(X){Ae.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Ae.copy(X))}function Pe(X){we.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),we.copy(X))}function Ge(X,De){let fe=c.get(De);fe===void 0&&(fe=new WeakMap,c.set(De,fe));let Ie=fe.get(X);Ie===void 0&&(Ie=n.getUniformBlockIndex(De,X.name),fe.set(X,Ie))}function We(X,De){let Ie=c.get(De).get(X);l.get(De)!==Ie&&(n.uniformBlockBinding(De,Ie,X.__bindingPointIndex),l.set(De,Ie))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},O=null,Y={},h={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,A=null,S=null,E=null,w=null,C=null,y=new je(0,0,0),T=0,R=!1,z=null,D=null,W=null,U=null,N=null,Ae.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:_e,bindFramebuffer:Le,drawBuffers:Re,useProgram:$e,setBlending:ot,setMaterial:dt,setFlipSided:it,setCullFace:At,setLineWidth:Xt,setPolygonOffset:Wt,setScissorTest:St,activeTexture:Rt,bindTexture:Z,unbindTexture:an,compressedTexImage2D:Ct,compressedTexImage3D:L,texImage2D:le,texImage3D:de,pixelStorei:He,getParameter:Ce,updateUBOMapping:Ge,uniformBlockBinding:We,texStorage2D:Me,texStorage3D:ze,texSubImage2D:b,texSubImage3D:K,compressedTexSubImage2D:ne,compressedTexSubImage3D:re,scissor:Ne,viewport:Pe,reset:qe}}function t_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,d=new WeakMap,u=new Set,h,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,b){return g?new OffscreenCanvas(L,b):Da("canvas")}function m(L,b,K){let ne=1,re=Ct(L);if((re.width>K||re.height>K)&&(ne=K/Math.max(re.width,re.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Me=Math.floor(ne*re.width),ze=Math.floor(ne*re.height);h===void 0&&(h=x(Me,ze));let le=b?x(Me,ze):h;return le.width=Me,le.height=ze,le.getContext("2d").drawImage(L,0,0,Me,ze),Je("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Me+"x"+ze+")."),le}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function f(L){return L.generateMipmaps}function v(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,b,K,ne,re,Me=!1){if(L!==null){if(n[L]!==void 0)return n[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ze;ne&&(ze=e.get("EXT_texture_norm16"),ze||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=b;if(b===n.RED&&(K===n.FLOAT&&(le=n.R32F),K===n.HALF_FLOAT&&(le=n.R16F),K===n.UNSIGNED_BYTE&&(le=n.R8),K===n.UNSIGNED_SHORT&&ze&&(le=ze.R16_EXT),K===n.SHORT&&ze&&(le=ze.R16_SNORM_EXT)),b===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(le=n.R8UI),K===n.UNSIGNED_SHORT&&(le=n.R16UI),K===n.UNSIGNED_INT&&(le=n.R32UI),K===n.BYTE&&(le=n.R8I),K===n.SHORT&&(le=n.R16I),K===n.INT&&(le=n.R32I)),b===n.RG&&(K===n.FLOAT&&(le=n.RG32F),K===n.HALF_FLOAT&&(le=n.RG16F),K===n.UNSIGNED_BYTE&&(le=n.RG8),K===n.UNSIGNED_SHORT&&ze&&(le=ze.RG16_EXT),K===n.SHORT&&ze&&(le=ze.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(le=n.RG8UI),K===n.UNSIGNED_SHORT&&(le=n.RG16UI),K===n.UNSIGNED_INT&&(le=n.RG32UI),K===n.BYTE&&(le=n.RG8I),K===n.SHORT&&(le=n.RG16I),K===n.INT&&(le=n.RG32I)),b===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(le=n.RGB8UI),K===n.UNSIGNED_SHORT&&(le=n.RGB16UI),K===n.UNSIGNED_INT&&(le=n.RGB32UI),K===n.BYTE&&(le=n.RGB8I),K===n.SHORT&&(le=n.RGB16I),K===n.INT&&(le=n.RGB32I)),b===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),K===n.UNSIGNED_INT&&(le=n.RGBA32UI),K===n.BYTE&&(le=n.RGBA8I),K===n.SHORT&&(le=n.RGBA16I),K===n.INT&&(le=n.RGBA32I)),b===n.RGB&&(K===n.UNSIGNED_SHORT&&ze&&(le=ze.RGB16_EXT),K===n.SHORT&&ze&&(le=ze.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),b===n.RGBA){let de=Me?La:Et.getTransfer(re);K===n.FLOAT&&(le=n.RGBA32F),K===n.HALF_FLOAT&&(le=n.RGBA16F),K===n.UNSIGNED_BYTE&&(le=de===Ft?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&ze&&(le=ze.RGBA16_EXT),K===n.SHORT&&ze&&(le=ze.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function E(L,b){let K;return L?b===null||b===wi||b===ta?K=n.DEPTH24_STENCIL8:b===ci?K=n.DEPTH32F_STENCIL8:b===ea&&(K=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wi||b===ta?K=n.DEPTH_COMPONENT24:b===ci?K=n.DEPTH_COMPONENT32F:b===ea&&(K=n.DEPTH_COMPONENT16),K}function w(L,b){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==_n&&L.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function C(L){let b=L.target;b.removeEventListener("dispose",C),T(b),b.isVideoTexture&&d.delete(b),b.isHTMLTexture&&u.delete(b)}function y(L){let b=L.target;b.removeEventListener("dispose",y),z(b)}function T(L){let b=i.get(L);if(b.__webglInit===void 0)return;let K=L.source,ne=p.get(K);if(ne){let re=ne[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&R(L),Object.keys(ne).length===0&&p.delete(K)}i.remove(L)}function R(L){let b=i.get(L);n.deleteTexture(b.__webglTexture);let K=L.source,ne=p.get(K);delete ne[b.__cacheKey],a.memory.textures--}function z(L){let b=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let re=0;re<b.__webglFramebuffer[ne].length;re++)n.deleteFramebuffer(b.__webglFramebuffer[ne][re]);else n.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)n.deleteFramebuffer(b.__webglFramebuffer[ne]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let K=L.textures;for(let ne=0,re=K.length;ne<re;ne++){let Me=i.get(K[ne]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(K[ne])}i.remove(L)}let D=0;function W(){D=0}function U(){return D}function N(L){D=L}function q(){let L=D;return L>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function Q(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function se(L,b){let K=i.get(L);if(L.isVideoTexture&&Z(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let ne=L.image;if(ne===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(K,L,b);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+b)}function J(L,b){let K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){_e(K,L,b);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+b)}function O(L,b){let K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){_e(K,L,b);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+b)}function Y(L,b){let K=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&K.__version!==L.version){Le(K,L,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+b)}let j={[Fi]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},oe={[_n]:n.NEAREST,[Zu]:n.NEAREST_MIPMAP_NEAREST,[Ka]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[Sl]:n.LINEAR_MIPMAP_NEAREST,[Ns]:n.LINEAR_MIPMAP_LINEAR},Ae={[ju]:n.NEVER,[sf]:n.ALWAYS,[Qu]:n.LESS,[lc]:n.LEQUAL,[ef]:n.EQUAL,[cc]:n.GEQUAL,[tf]:n.GREATER,[nf]:n.NOTEQUAL};function we(L,b){if(b.type===ci&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Rn||b.magFilter===Sl||b.magFilter===Ka||b.magFilter===Ns||b.minFilter===Rn||b.minFilter===Sl||b.minFilter===Ka||b.minFilter===Ns)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,j[b.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,j[b.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,j[b.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,oe[b.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,oe[b.minFilter]),b.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_n||b.minFilter!==Ka&&b.minFilter!==Ns||b.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ye(L,b){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",C));let ne=b.source,re=p.get(ne);re===void 0&&(re={},p.set(ne,re));let Me=Q(b);if(Me!==L.__cacheKey){re[Me]===void 0&&(re[Me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),re[Me].usedTimes++;let ze=re[L.__cacheKey];ze!==void 0&&(re[L.__cacheKey].usedTimes--,ze.usedTimes===0&&R(b)),L.__cacheKey=Me,L.__webglTexture=re[Me].texture}return K}function ee(L,b,K){return Math.floor(Math.floor(L/K)/b)}function ie(L,b,K,ne){let Me=L.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,K,ne,b.data);else{Me.sort((He,Ne)=>He.start-Ne.start);let ze=0;for(let He=1;He<Me.length;He++){let Ne=Me[ze],Pe=Me[He],Ge=Ne.start+Ne.count,We=ee(Pe.start,b.width,4),qe=ee(Ne.start,b.width,4);Pe.start<=Ge+1&&We===qe&&ee(Pe.start+Pe.count-1,b.width,4)===We?Ne.count=Math.max(Ne.count,Pe.start+Pe.count-Ne.start):(++ze,Me[ze]=Pe)}Me.length=ze+1;let le=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let He=0,Ne=Me.length;He<Ne;He++){let Pe=Me[He],Ge=Math.floor(Pe.start/4),We=Math.ceil(Pe.count/4),qe=Ge%b.width,X=Math.floor(Ge/b.width),De=We,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,X),t.texSubImage2D(n.TEXTURE_2D,0,qe,X,De,fe,K,ne,b.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function _e(L,b,K){let ne=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=n.TEXTURE_3D);let re=ye(L,b),Me=b.source;t.bindTexture(ne,L.__webglTexture,n.TEXTURE0+K);let ze=i.get(Me);if(Me.version!==ze.__version||re===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let fe=Et.getPrimaries(Et.workingColorSpace),Ie=b.colorSpace===cs?null:Et.getPrimaries(b.colorSpace),Ue=b.colorSpace===cs||fe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let de=m(b.image,!1,s.maxTextureSize);de=an(b,de);let Ce=r.convert(b.format,b.colorSpace),He=r.convert(b.type),Ne=S(b.internalFormat,Ce,He,b.normalized,b.colorSpace,b.isVideoTexture);we(ne,b);let Pe,Ge=b.mipmaps,We=b.isVideoTexture!==!0,qe=ze.__version===void 0||re===!0,X=Me.dataReady,De=w(b,de);if(b.isDepthTexture)Ne=E(b.format===Us,b.type),qe&&(We?t.texStorage2D(n.TEXTURE_2D,1,Ne,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ne,de.width,de.height,0,Ce,He,null));else if(b.isDataTexture)if(Ge.length>0){We&&qe&&t.texStorage2D(n.TEXTURE_2D,De,Ne,Ge[0].width,Ge[0].height);for(let fe=0,Ie=Ge.length;fe<Ie;fe++)Pe=Ge[fe],We?X&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Pe.width,Pe.height,Ce,He,Pe.data):t.texImage2D(n.TEXTURE_2D,fe,Ne,Pe.width,Pe.height,0,Ce,He,Pe.data);b.generateMipmaps=!1}else We?(qe&&t.texStorage2D(n.TEXTURE_2D,De,Ne,de.width,de.height),X&&ie(b,de,Ce,He)):t.texImage2D(n.TEXTURE_2D,0,Ne,de.width,de.height,0,Ce,He,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){We&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ne,Ge[0].width,Ge[0].height,de.depth);for(let fe=0,Ie=Ge.length;fe<Ie;fe++)if(Pe=Ge[fe],b.format!==di)if(Ce!==null)if(We){if(X)if(b.layerUpdates.size>0){let Ue=Kd(Pe.width,Pe.height,b.format,b.type);for(let H of b.layerUpdates){let ce=Pe.data.subarray(H*Ue/Pe.data.BYTES_PER_ELEMENT,(H+1)*Ue/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,H,Pe.width,Pe.height,1,Ce,ce)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Pe.width,Pe.height,de.depth,Ce,Pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Ne,Pe.width,Pe.height,de.depth,0,Pe.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Pe.width,Pe.height,de.depth,Ce,He,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Ne,Pe.width,Pe.height,de.depth,0,Ce,He,Pe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{We&&qe&&t.texStorage2D(n.TEXTURE_2D,De,Ne,Ge[0].width,Ge[0].height);for(let fe=0,Ie=Ge.length;fe<Ie;fe++)Pe=Ge[fe],b.format!==di?Ce!==null?We?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Pe.width,Pe.height,Ce,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Ne,Pe.width,Pe.height,0,Pe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?X&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Pe.width,Pe.height,Ce,He,Pe.data):t.texImage2D(n.TEXTURE_2D,fe,Ne,Pe.width,Pe.height,0,Ce,He,Pe.data)}else if(b.isDataArrayTexture)if(We){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ne,de.width,de.height,de.depth),X)if(b.layerUpdates.size>0){let fe=Kd(de.width,de.height,b.format,b.type);for(let Ie of b.layerUpdates){let Ue=de.data.subarray(Ie*fe/de.data.BYTES_PER_ELEMENT,(Ie+1)*fe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,de.width,de.height,1,Ce,He,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ce,He,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,de.width,de.height,de.depth,0,Ce,He,de.data);else if(b.isData3DTexture)We?(qe&&t.texStorage3D(n.TEXTURE_3D,De,Ne,de.width,de.height,de.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ce,He,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,de.width,de.height,de.depth,0,Ce,He,de.data);else if(b.isFramebufferTexture){if(qe)if(We)t.texStorage2D(n.TEXTURE_2D,De,Ne,de.width,de.height);else{let fe=de.width,Ie=de.height;for(let Ue=0;Ue<De;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Ne,fe,Ie,0,Ce,He,null),fe>>=1,Ie>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),de.parentNode!==fe){fe.appendChild(de),u.add(b),fe.onpaint=Ie=>{let Ue=Ie.changedElements;for(let H of u)Ue.includes(H.image)&&(H.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,de);else{let Ue=n.RGBA,H=n.RGBA,ce=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ue,H,ce,de)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(We&&qe){let fe=Ct(Ge[0]);t.texStorage2D(n.TEXTURE_2D,De,Ne,fe.width,fe.height)}for(let fe=0,Ie=Ge.length;fe<Ie;fe++)Pe=Ge[fe],We?X&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ce,He,Pe):t.texImage2D(n.TEXTURE_2D,fe,Ne,Ce,He,Pe);b.generateMipmaps=!1}else if(We){if(qe){let fe=Ct(de);t.texStorage2D(n.TEXTURE_2D,De,Ne,fe.width,fe.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,He,de)}else t.texImage2D(n.TEXTURE_2D,0,Ne,Ce,He,de);f(b)&&v(ne),ze.__version=Me.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Le(L,b,K){if(b.image.length!==6)return;let ne=ye(L,b),re=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+K);let Me=i.get(re);if(re.version!==Me.__version||ne===!0){t.activeTexture(n.TEXTURE0+K);let ze=Et.getPrimaries(Et.workingColorSpace),le=b.colorSpace===cs?null:Et.getPrimaries(b.colorSpace),de=b.colorSpace===cs||ze===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ce=b.isCompressedTexture||b.image[0].isCompressedTexture,He=b.image[0]&&b.image[0].isDataTexture,Ne=[];for(let H=0;H<6;H++)!Ce&&!He?Ne[H]=m(b.image[H],!0,s.maxCubemapSize):Ne[H]=He?b.image[H].image:b.image[H],Ne[H]=an(b,Ne[H]);let Pe=Ne[0],Ge=r.convert(b.format,b.colorSpace),We=r.convert(b.type),qe=S(b.internalFormat,Ge,We,b.normalized,b.colorSpace),X=b.isVideoTexture!==!0,De=Me.__version===void 0||ne===!0,fe=re.dataReady,Ie=w(b,Pe);we(n.TEXTURE_CUBE_MAP,b);let Ue;if(Ce){X&&De&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,qe,Pe.width,Pe.height);for(let H=0;H<6;H++){Ue=Ne[H].mipmaps;for(let ce=0;ce<Ue.length;ce++){let pe=Ue[ce];b.format!==di?Ge!==null?X?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ce,0,0,pe.width,pe.height,Ge,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ce,qe,pe.width,pe.height,0,pe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ce,0,0,pe.width,pe.height,Ge,We,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ce,qe,pe.width,pe.height,0,Ge,We,pe.data)}}}else{if(Ue=b.mipmaps,X&&De){Ue.length>0&&Ie++;let H=Ct(Ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,qe,H.width,H.height)}for(let H=0;H<6;H++)if(He){X?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,Ne[H].width,Ne[H].height,Ge,We,Ne[H].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,qe,Ne[H].width,Ne[H].height,0,Ge,We,Ne[H].data);for(let ce=0;ce<Ue.length;ce++){let ve=Ue[ce].image[H].image;X?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ce+1,0,0,ve.width,ve.height,Ge,We,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ce+1,qe,ve.width,ve.height,0,Ge,We,ve.data)}}else{X?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,Ge,We,Ne[H]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,qe,Ge,We,Ne[H]);for(let ce=0;ce<Ue.length;ce++){let pe=Ue[ce];X?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ce+1,0,0,Ge,We,pe.image[H]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ce+1,qe,Ge,We,pe.image[H])}}}f(b)&&v(n.TEXTURE_CUBE_MAP),Me.__version=re.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Re(L,b,K,ne,re,Me){let ze=r.convert(K.format,K.colorSpace),le=r.convert(K.type),de=S(K.internalFormat,ze,le,K.normalized,K.colorSpace),Ce=i.get(b),He=i.get(K);if(He.__renderTarget=b,!Ce.__hasExternalTextures){let Ne=Math.max(1,b.width>>Me),Pe=Math.max(1,b.height>>Me);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,Me,de,Ne,Pe,b.depth,0,ze,le,null):t.texImage2D(re,Me,de,Ne,Pe,0,ze,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Rt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,re,He.__webglTexture,0,St(b)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,re,He.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(L,b,K){if(n.bindRenderbuffer(n.RENDERBUFFER,L),b.depthBuffer){let ne=b.depthTexture,re=ne&&ne.isDepthTexture?ne.type:null,Me=E(b.stencilBuffer,re),ze=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(b),Me,b.width,b.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(b),Me,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Me,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,L)}else{let ne=b.textures;for(let re=0;re<ne.length;re++){let Me=ne[re],ze=r.convert(Me.format,Me.colorSpace),le=r.convert(Me.type),de=S(Me.internalFormat,ze,le,Me.normalized,Me.colorSpace);Rt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(b),de,b.width,b.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(b),de,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,de,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(L,b,K){let ne=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(b.depthTexture);if(re.__renderTarget=b,(!re.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ne){if(re.__webglInit===void 0&&(re.__webglInit=!0,b.depthTexture.addEventListener("dispose",C)),re.__webglTexture===void 0){re.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),we(n.TEXTURE_CUBE_MAP,b.depthTexture);let Ce=r.convert(b.depthTexture.format),He=r.convert(b.depthTexture.type),Ne;b.depthTexture.format===Oi?Ne=n.DEPTH_COMPONENT24:b.depthTexture.format===Us&&(Ne=n.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ne,b.width,b.height,0,Ce,He,null)}}else se(b.depthTexture,0);let Me=re.__webglTexture,ze=St(b),le=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,de=b.depthTexture.format===Us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Oi)Rt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,le,Me,0,ze):n.framebufferTexture2D(n.FRAMEBUFFER,de,le,Me,0);else if(b.depthTexture.format===Us)Rt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,le,Me,0,ze):n.framebufferTexture2D(n.FRAMEBUFFER,de,le,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(L){let b=i.get(L),K=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){let re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",re)};ne.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=ne}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(K)for(let ne=0;ne<6;ne++)Pt(b.__webglFramebuffer[ne],L,ne);else{let ne=L.texture.mipmaps;ne&&ne.length>0?Pt(b.__webglFramebuffer[0],L,0):Pt(b.__webglFramebuffer,L,0)}else if(K){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=n.createRenderbuffer(),$e(b.__webglDepthbuffer[ne],L,!1);else{let re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=b.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Me)}}else{let ne=L.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),$e(b.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(L,b,K){let ne=i.get(L);b!==void 0&&Re(ne.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&et(L)}function dt(L){let b=L.texture,K=i.get(L),ne=i.get(b);L.addEventListener("dispose",y);let re=L.textures,Me=L.isWebGLCubeRenderTarget===!0,ze=re.length>1;if(ze||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=b.version,a.memory.textures++),Me){K.__webglFramebuffer=[];for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[le]=[];for(let de=0;de<b.mipmaps.length;de++)K.__webglFramebuffer[le][de]=n.createFramebuffer()}else K.__webglFramebuffer[le]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)K.__webglFramebuffer[le]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(ze)for(let le=0,de=re.length;le<de;le++){let Ce=i.get(re[le]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Rt(L)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let le=0;le<re.length;le++){let de=re[le];K.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[le]);let Ce=r.convert(de.format,de.colorSpace),He=r.convert(de.type),Ne=S(de.internalFormat,Ce,He,de.normalized,de.colorSpace,L.isXRRenderTarget===!0),Pe=St(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ne,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,K.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),we(n.TEXTURE_CUBE_MAP,b);for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Re(K.__webglFramebuffer[le][de],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,de);else Re(K.__webglFramebuffer[le],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);f(b)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let le=0,de=re.length;le<de;le++){let Ce=re[le],He=i.get(Ce),Ne=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ne=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,He.__webglTexture),we(Ne,Ce),Re(K.__webglFramebuffer,L,Ce,n.COLOR_ATTACHMENT0+le,Ne,0),f(Ce)&&v(Ne)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,ne.__webglTexture),we(le,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Re(K.__webglFramebuffer[de],L,b,n.COLOR_ATTACHMENT0,le,de);else Re(K.__webglFramebuffer,L,b,n.COLOR_ATTACHMENT0,le,0);f(b)&&v(le),t.unbindTexture()}L.depthBuffer&&et(L)}function it(L){let b=L.textures;for(let K=0,ne=b.length;K<ne;K++){let re=b[K];if(f(re)){let Me=A(L),ze=i.get(re).__webglTexture;t.bindTexture(Me,ze),v(Me),t.unbindTexture()}}}let At=[],Xt=[];function Wt(L){if(L.samples>0){if(Rt(L)===!1){let b=L.textures,K=L.width,ne=L.height,re=n.COLOR_BUFFER_BIT,Me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(L),le=b.length>1;if(le)for(let Ce=0;Ce<b.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let de=L.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ce=0;Ce<b.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Ce]);let He=i.get(b[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,He,0)}n.blitFramebuffer(0,0,K,ne,0,0,K,ne,re,n.NEAREST),l===!0&&(At.length=0,Xt.length=0,At.push(n.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(At.push(Me),Xt.push(Me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Xt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Ce=0;Ce<b.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Ce]);let He=i.get(b[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function St(L){return Math.min(s.maxSamples,L.samples)}function Rt(L){let b=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Z(L){let b=a.render.frame;d.get(L)!==b&&(d.set(L,b),L.update())}function an(L,b){let K=L.colorSpace,ne=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Ia&&K!==cs&&(Et.getTransfer(K)===Ft?(ne!==di||re!==Yn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",K)),b}function Ct(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=W,this.getTextureUnits=U,this.setTextureUnits=N,this.setTexture2D=se,this.setTexture2DArray=J,this.setTexture3D=O,this.setTextureCube=Y,this.rebindTextures=ot,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function n_(n,e){function t(i,s=cs){let r,a=Et.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Od)return n.BYTE;if(i===Bd)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===Vd)return n.ALPHA;if(i===Gd)return n.RGB;if(i===di)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===Al)return n.RED;if(i===Rl)return n.RED_INTEGER;if(i===Fs)return n.RG;if(i===Cl)return n.RG_INTEGER;if(i===Pl)return n.RGBA_INTEGER;if(i===Ja||i===ja||i===Qa||i===eo)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===Il||i===Ll||i===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===to||i===kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nl||i===Ul)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ol)return r.COMPRESSED_R11_EAC;if(i===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===to)return r.COMPRESSED_RG11_EAC;if(i===kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===$l||i===Kl||i===Jl||i===jl||i===Ql||i===ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ql)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tc||i===nc||i===ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===tc)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sc||i===rc||i===no||i===ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s_=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ni({vertexShader:i_,fragmentShader:s_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new ir(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new mh,f={},v=t.getContextAttributes(),A=null,S=null,E=[],w=[],C=new Ye,y=null,T=null,R=new hn;R.viewport=new Qt;let z=new hn;z.viewport=new Qt;let D=[R,z],W=new _l,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ie=E[ee];return ie===void 0&&(ie=new qr,E[ee]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(ee){let ie=E[ee];return ie===void 0&&(ie=new qr,E[ee]=ie),ie.getGripSpace()},this.getHand=function(ee){let ie=E[ee];return ie===void 0&&(ie=new qr,E[ee]=ie),ie.getHandSpace()};function q(ee){let ie=w.indexOf(ee.inputSource);if(ie===-1)return;let _e=E[ie];_e!==void 0&&(_e.update(ee.inputSource,ee.frame,c||a),_e.dispatchEvent({type:ee.type,data:ee.inputSource}))}function Q(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",se);for(let ee=0;ee<E.length;ee++){let ie=w[ee];ie!==null&&(w[ee]=null,E[ee].disconnect(ie))}U=null,N=null,m.reset();for(let ee in f)delete f[ee];if(e.setRenderTarget(A),p=null,h=null,u=null,s=null,S=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(C.width,C.height,!1),T!==null){let ee=T.camera;ee.fov=T.fov,ee.zoom=T.zoom,ee.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",se),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,Re=null;v.depth&&(Re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=v.stencil?Us:Oi,Le=v.stencil?ta:wi);let $e={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer($e),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Wn(h.textureWidth,h.textureHeight,{format:di,type:Yn,depthTexture:new As(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let _e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Wn(p.framebufferWidth,p.framebufferHeight,{format:di,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(ee){for(let ie=0;ie<ee.removed.length;ie++){let _e=ee.removed[ie],Le=w.indexOf(_e);Le>=0&&(w[Le]=null,E[Le].disconnect(_e))}for(let ie=0;ie<ee.added.length;ie++){let _e=ee.added[ie],Le=w.indexOf(_e);if(Le===-1){for(let $e=0;$e<E.length;$e++)if($e>=w.length){w.push(_e),Le=$e;break}else if(w[$e]===null){w[$e]=_e,Le=$e;break}if(Le===-1)break}let Re=E[Le];Re&&Re.connect(_e)}}let J=new F,O=new F;function Y(ee,ie,_e){J.setFromMatrixPosition(ie.matrixWorld),O.setFromMatrixPosition(_e.matrixWorld);let Le=J.distanceTo(O),Re=ie.projectionMatrix.elements,$e=_e.projectionMatrix.elements,Pt=Re[14]/(Re[10]-1),et=Re[14]/(Re[10]+1),ot=(Re[9]+1)/Re[5],dt=(Re[9]-1)/Re[5],it=(Re[8]-1)/Re[0],At=($e[8]+1)/$e[0],Xt=Pt*it,Wt=Pt*At,St=Le/(-it+At),Rt=St*-it;if(ie.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Rt),ee.translateZ(St),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Re[10]===-1)ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Z=Pt+St,an=et+St,Ct=Xt-Rt,L=Wt+(Le-Rt),b=ot*et/an*Z,K=dt*et/an*Z;ee.projectionMatrix.makePerspective(Ct,L,b,K,Z,an),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function j(ee,ie){ie===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ie.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ie=ee.near,_e=ee.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),W.near=z.near=R.near=ie,W.far=z.far=R.far=_e,(U!==W.near||N!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),U=W.near,N=W.far),W.layers.mask=ee.layers.mask|6,R.layers.mask=W.layers.mask&-5,z.layers.mask=W.layers.mask&-3;let Le=ee.parent,Re=W.cameras;j(W,Le);for(let $e=0;$e<Re.length;$e++)j(Re[$e],Le);Re.length===2?Y(W,R,z):W.projectionMatrix.copy(R.projectionMatrix),T===null&&ee.isPerspectiveCamera&&(T={camera:ee,fov:ee.fov,zoom:ee.zoom}),oe(ee,W,Le)};function oe(ee,ie,_e){_e===null?ee.matrix.copy(ie.matrixWorld):(ee.matrix.copy(_e.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ie.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Gr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(ee){return f[ee]};let Ae=null;function we(ee,ie){if(d=ie.getViewerPose(c||a),g=ie,d!==null){let _e=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Le=!1;_e.length!==W.cameras.length&&(W.cameras.length=0,Le=!0);for(let et=0;et<_e.length;et++){let ot=_e[et],dt=null;if(p!==null)dt=p.getViewport(ot);else{let At=u.getViewSubImage(h,ot);dt=At.viewport,et===0&&(e.setRenderTargetTextures(S,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(S))}let it=D[et];it===void 0&&(it=new hn,it.layers.enable(et),it.viewport=new Qt,D[et]=it),it.matrix.fromArray(ot.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ot.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(dt.x,dt.y,dt.width,dt.height),et===0&&(W.matrix.copy(it.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Le===!0&&W.cameras.push(it)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let et=u.getDepthInformation(_e[0]);et&&et.isValid&&et.texture&&m.init(et,s.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let et=0;et<_e.length;et++){let ot=_e[et].camera;if(ot){let dt=f[ot];dt||(dt=new ka,f[ot]=dt);let it=u.getCameraImage(ot);dt.sourceTexture=it}}}}for(let _e=0;_e<E.length;_e++){let Le=w[_e],Re=E[_e];Le!==null&&Re!==void 0&&Re.update(Le,ie,c||a)}Ae&&Ae(ee,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let ye=new Nf;ye.setAnimationLoop(we),this.setAnimationLoop=function(ee){Ae=ee},this.dispose=function(){}}},r_=new wt,Hf=new st;Hf.set(-1,0,0,0,1,0,0,0,1);function a_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Yd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,A,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,v,A):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Bn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Bn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),A=v.envMap,S=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=A*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function o_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,E){let w=E.program;i.uniformBlockBinding(S,w)}function c(S,E){let w=s[S.id];w===void 0&&(m(S),w=d(S),s[S.id]=w,S.addEventListener("dispose",v));let C=E.program;i.updateUBOMapping(S,C);let y=e.render.frame;r[S.id]!==y&&(h(S),r[S.id]=y)}function d(S){let E=u();S.__bindingPointIndex=E;let w=n.createBuffer(),C=S.__size,y=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,C,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,w),w}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let E=s[S.id],w=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,T=w.length;y<T;y++){let R=w[y];if(Array.isArray(R))for(let z=0,D=R.length;z<D;z++)p(R[z],y,z,C);else p(R,y,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,E,w,C){if(x(S,E,w,C)===!0){let y=S.__offset,T=S.value;if(Array.isArray(T)){let R=0;for(let z=0;z<T.length;z++){let D=T[z],W=f(D);g(D,S.__data,R),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(R+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,S.__data)}}function g(S,E,w){typeof S=="number"||typeof S=="boolean"?E[0]=S:S.isMatrix3?(E[0]=S.elements[0],E[1]=S.elements[1],E[2]=S.elements[2],E[3]=0,E[4]=S.elements[3],E[5]=S.elements[4],E[6]=S.elements[5],E[7]=0,E[8]=S.elements[6],E[9]=S.elements[7],E[10]=S.elements[8],E[11]=0):ArrayBuffer.isView(S)?E.set(new S.constructor(S.buffer,S.byteOffset,E.length)):S.toArray(E,w)}function x(S,E,w,C){let y=S.value,T=E+"_"+w;if(C[T]===void 0)return typeof y=="number"||typeof y=="boolean"?C[T]=y:ArrayBuffer.isView(y)?C[T]=y.slice():C[T]=y.clone(),!0;{let R=C[T];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return C[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(S){let E=S.uniforms,w=0,C=16;for(let T=0,R=E.length;T<R;T++){let z=Array.isArray(E[T])?E[T]:[E[T]];for(let D=0,W=z.length;D<W;D++){let U=z[D],N=Array.isArray(U.value)?U.value:[U.value];for(let q=0,Q=N.length;q<Q;q++){let se=N[q],J=f(se),O=w%C,Y=O%J.boundary,j=O+Y;w+=Y,j!==0&&C-j<J.storage&&(w+=C-j),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=w,w+=J.storage}}}let y=w%C;return y>0&&(w+=C-y),S.__size=w,S.__cache={},this}function f(S){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",S),E}function v(S){let E=S.target;E.removeEventListener("dispose",v);let w=a.indexOf(E.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function A(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:A}}var l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function c_(){return Gi===null&&(Gi=new Oa(l_,16,16,Fs,Ti),Gi.name="DFG_LUT",Gi.minFilter=Rn,Gi.magFilter=Rn,Gi.wrapS=Ui,Gi.wrapT=Ui,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var aa=class{constructor(e={}){let{canvas:t=af(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Yn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=p,m=new Set([Pl,Cl,Rl]),f=new Set([Yn,wi,ea,ta,wl,Tl]),v=new Uint32Array(4),A=new Int32Array(4),S=new F,E=null,w=null,C=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,D=null,W=null,U=null,N=null;this._outputColorSpace=sn;let q=0,Q=0,se=null,J=-1,O=null,Y=new Qt,j=new Qt,oe=null,Ae=new je(0),we=0,ye=t.width,ee=t.height,ie=1,_e=null,Le=null,Re=new Qt(0,0,ye,ee),$e=new Qt(0,0,ye,ee),Pt=!1,et=new Zr,ot=!1,dt=!1,it=new wt,At=new F,Xt=new Qt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Rt(){return se===null?ie:1}let Z=i;function an(M,I){return t.getContext(M,I)}let Ct,L,b,K,ne,re,Me,ze,le,de,Ce,He,Ne,Pe,Ge,We,qe,X,De,fe,Ie,Ue,H;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ft,!1),Z===null){let I="webgl2";if(Z=an(I,M),Z===null)throw an(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(M){throw t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),Qe("WebGLRenderer: "+M.message),M}function ce(){Ct=new gy(Z),Ct.init(),Ie=new n_(Z,Ct),L=new ay(Z,Ct,e,Ie),b=new e_(Z,Ct),L.reversedDepthBuffer&&h&&b.buffers.depth.setReversed(!0),W=Z.createFramebuffer(),U=Z.createFramebuffer(),N=Z.createFramebuffer(),K=new _y(Z),ne=new k1,re=new t_(Z,Ct,b,ne,L,Ie,K),Me=new my(R),ze=new Mm(Z),Ue=new sy(Z,ze),le=new xy(Z,ze,K,Ue),de=new My(Z,le,ze,Ue,K),X=new vy(Z,L,re),Ge=new oy(ne),Ce=new B1(R,Me,Ct,L,Ue,Ge),He=new a_(R,ne),Ne=new V1,Pe=new Z1(Ct),qe=new iy(R,Me,b,de,g,l),We=new Q1(R,de,L),H=new o_(Z,K,L,b),De=new ry(Z,Ct,K),fe=new yy(Z,Ct,K),K.programs=Ce.programs,R.capabilities=L,R.extensions=Ct,R.properties=ne,R.renderLists=Ne,R.shadowMap=We,R.state=b,R.info=K}x!==Yn&&(T=new Sy(x,t.width,t.height,o,s,r));let pe=new gh(R,Z);this.xr=pe,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let M=Ct.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ct.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(M){M!==void 0&&(ie=M,this.setSize(ye,ee,!1))},this.getSize=function(M){return M.set(ye,ee)},this.setSize=function(M,I,G=!0){if(pe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=M,ee=I,t.width=Math.floor(M*ie),t.height=Math.floor(I*ie),G===!0&&(t.style.width=M+"px",t.style.height=I+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(ye*ie,ee*ie).floor()},this.setDrawingBufferSize=function(M,I,G){ye=M,ee=I,ie=G,t.width=Math.floor(M*G),t.height=Math.floor(I*G),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(x===Yn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Y)},this.getViewport=function(M){return M.copy(Re)},this.setViewport=function(M,I,G,B){M.isVector4?Re.set(M.x,M.y,M.z,M.w):Re.set(M,I,G,B),b.viewport(Y.copy(Re).multiplyScalar(ie).round())},this.getScissor=function(M){return M.copy($e)},this.setScissor=function(M,I,G,B){M.isVector4?$e.set(M.x,M.y,M.z,M.w):$e.set(M,I,G,B),b.scissor(j.copy($e).multiplyScalar(ie).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(M){b.setScissorTest(Pt=M)},this.setOpaqueSort=function(M){_e=M},this.setTransparentSort=function(M){Le=M},this.getClearColor=function(M){return M.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,G=!0){let B=0;if(M){let V=!1;if(se!==null){let ae=se.texture.format;V=m.has(ae)}if(V){let ae=se.texture.type,ue=f.has(ae),be=qe.getClearColor(),Se=qe.getClearAlpha(),Oe=be.r,Ke=be.g,ht=be.b;ue?(v[0]=Oe,v[1]=Ke,v[2]=ht,v[3]=Se,Z.clearBufferuiv(Z.COLOR,0,v)):(A[0]=Oe,A[1]=Ke,A[2]=ht,A[3]=Se,Z.clearBufferiv(Z.COLOR,0,A))}else B|=Z.COLOR_BUFFER_BIT}I&&(B|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&Z.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),D=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),qe.dispose(),Ne.dispose(),Pe.dispose(),ne.dispose(),Me.dispose(),de.dispose(),Ue.dispose(),H.dispose(),Ce.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",ms),pe.removeEventListener("sessionend",Mr),Gn.stop()};function ve(M){M.preventDefault(),Xd("WebGLRenderer: Context Lost."),z=!0}function Ee(){Xd("WebGLRenderer: Context Restored."),z=!1;let M=K.autoReset,I=We.enabled,G=We.autoUpdate,B=We.needsUpdate,V=We.type;ce(),K.autoReset=M,We.enabled=I,We.autoUpdate=G,We.needsUpdate=B,We.type=V}function ft(M){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ke(M){let I=M.target;I.removeEventListener("dispose",ke),Vt(I)}function Vt(M){qt(M),ne.remove(M)}function qt(M){let I=ne.get(M).programs;I!==void 0&&(I.forEach(function(G){Ce.releaseProgram(G)}),M.isShaderMaterial&&Ce.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,G,B,V,ae){I===null&&(I=Wt);let ue=V.isMesh&&V.matrixWorld.determinantAffine()<0,be=$(M,I,G,B,V);b.setMaterial(B,ue);let Se=G.index,Oe=1;if(B.wireframe===!0){if(Se=le.getWireframeAttribute(G),Se===void 0)return;Oe=2}let Ke=G.drawRange,ht=G.attributes.position,Be=Ke.start*Oe,vt=(Ke.start+Ke.count)*Oe;ae!==null&&(Be=Math.max(Be,ae.start*Oe),vt=Math.min(vt,(ae.start+ae.count)*Oe)),Se!==null?(Be=Math.max(Be,0),vt=Math.min(vt,Se.count)):ht!=null&&(Be=Math.max(Be,0),vt=Math.min(vt,ht.count));let Jt=vt-Be;if(Jt<0||Jt===1/0)return;Ue.setup(V,B,be,G,Se);let Ut,Dt=De;if(Se!==null&&(Ut=ze.get(Se),Dt=fe,Dt.setIndex(Ut)),V.isMesh)B.wireframe===!0?(b.setLineWidth(B.wireframeLinewidth*Rt()),Dt.setMode(Z.LINES)):Dt.setMode(Z.TRIANGLES);else if(V.isLine){let tn=B.linewidth;tn===void 0&&(tn=1),b.setLineWidth(tn*Rt()),V.isLineSegments?Dt.setMode(Z.LINES):V.isLineLoop?Dt.setMode(Z.LINE_LOOP):Dt.setMode(Z.LINE_STRIP)}else V.isPoints?Dt.setMode(Z.POINTS):V.isSprite&&Dt.setMode(Z.TRIANGLES);if(V.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let tn=V._multiDrawStarts,xe=V._multiDrawCounts,jt=V._multiDrawCount,mt=Se?ze.get(Se).bytesPerElement:1,Tn=ne.get(B).currentProgram.getUniforms();for(let Jn=0;Jn<jt;Jn++)Tn.setValue(Z,"_gl_DrawID",Jn),Dt.render(tn[Jn]/mt,xe[Jn])}else if(V.isInstancedMesh)Dt.renderInstances(Be,Jt,V.count);else if(G.isInstancedBufferGeometry){let tn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xe=Math.min(G.instanceCount,tn);Dt.renderInstances(Be,Jt,xe)}else Dt.render(Be,Jt)};function dn(M,I,G,B){D!==null&&M.isNodeMaterial&&D.setObject(B,M),ot===!0&&Ge.setState(M,G,!1),M.transparent===!0&&M.side===Hi&&M.forceSinglePass===!1?(M.side=Bn,M.needsUpdate=!0,Zs(M,I,B),M.side=Ls,M.needsUpdate=!0,Zs(M,I,B),M.side=Hi):Zs(M,I,B)}this.compile=function(M,I,G=null){G===null&&(G=M),D!==null&&D.renderStart(M,I,G),w=Pe.get(G),w.init(I),y.push(w),G.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),M!==G&&M.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),dt=this.localClippingEnabled,ot=Ge.init(this.clippingPlanes,dt),ot===!0&&Ge.setGlobalState(this.clippingPlanes,I),D!==null&&We.render(w.state.shadowsArray,G,I);let B=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ae=V.material;if(ae)if(Array.isArray(ae))for(let ue=0;ue<ae.length;ue++){let be=ae[ue];dn(be,G,I,V),B.add(be)}else dn(ae,G,I,V),B.add(ae)}),w=y.pop(),D!==null&&D.renderEnd(),B},this.compileAsync=function(M,I,G=null){let B=this.compile(M,I,G);return new Promise(V=>{function ae(){if(B.forEach(function(ue){let Se=ne.get(ue).currentProgram;(Se===void 0||Se.isReady())&&B.delete(ue)}),B.size===0){V(M);return}setTimeout(ae,10)}Ct.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let xn=null;function Nn(M){xn&&xn(M)}function ms(){Gn.stop()}function Mr(){Gn.start()}let Gn=new Nf;Gn.setAnimationLoop(Nn),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(M){xn=M,pe.setAnimationLoop(M),M===null?Gn.stop():Gn.start()},pe.addEventListener("sessionstart",ms),pe.addEventListener("sessionend",Mr),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;D!==null&&D.renderStart(M,I);let G=pe.enabled===!0&&pe.isPresenting===!0,B=T!==null&&(se===null||G)&&T.begin(R,se);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(I),I=pe.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,I,se),w=Pe.get(M,y.length),w.init(I),w.state.textureUnits=re.getTextureUnits(),y.push(w),it.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),et.setFromProjectionMatrix(it,Mi,I.reversedDepth),dt=this.localClippingEnabled,ot=Ge.init(this.clippingPlanes,dt),E=Ne.get(M,C.length),E.init(),C.push(E),pe.enabled===!0&&pe.isPresenting===!0){let ue=R.xr.getDepthSensingMesh();ue!==null&&Di(ue,I,-1/0,R.sortObjects)}Di(M,I,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(_e,Le),St=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,St&&qe.addToRenderList(E,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ot===!0&&Ge.beginShadows();let V=w.state.shadowsArray;if(We.render(V,M,I),ot===!0&&Ge.endShadows(),(B&&T.hasRenderPass())===!1){let ue=E.opaque,be=E.transmissive;if(w.setupLights(),I.isArrayCamera){let Se=I.cameras;if(be.length>0)for(let Oe=0,Ke=Se.length;Oe<Ke;Oe++){let ht=Se[Oe];Mo(ue,be,M,ht)}St&&qe.render(M);for(let Oe=0,Ke=Se.length;Oe<Ke;Oe++){let ht=Se[Oe];gs(E,M,ht,ht.viewport)}}else be.length>0&&Mo(ue,be,M,I),St&&qe.render(M),gs(E,M,I)}se!==null&&Q===0&&(re.updateMultisampleRenderTarget(se),re.updateRenderTargetMipmap(se)),B&&T.end(R),M.isScene===!0&&M.onAfterRender(R,M,I),Ue.resetDefaultState(),J=-1,O=null,y.pop(),y.length>0?(w=y[y.length-1],re.setTextureUnits(w.state.textureUnits),ot===!0&&Ge.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,C.pop(),C.length>0?E=C[C.length-1]:E=null,D!==null&&D.renderEnd()};function Di(M,I,G,B){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLightProbeGrid)w.pushLightProbeGrid(M);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(et)){B&&Xt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(it);let ue=de.update(M),be=M.material;be.visible&&E.push(M,ue,be,G,Xt.z,null,I)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(et))){let ue=de.update(M),be=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Xt.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Xt.copy(ue.boundingSphere.center)),Xt.applyMatrix4(M.matrixWorld).applyMatrix4(it)),Array.isArray(be)){let Se=ue.groups;for(let Oe=0,Ke=Se.length;Oe<Ke;Oe++){let ht=Se[Oe],Be=be[ht.materialIndex];Be&&Be.visible&&E.push(M,ue,Be,G,Xt.z,ht,I)}}else be.visible&&E.push(M,ue,be,G,Xt.z,null,I)}}let ae=M.children;for(let ue=0,be=ae.length;ue<be;ue++)Di(ae[ue],I,G,B)}function gs(M,I,G,B){let{opaque:V,transmissive:ae,transparent:ue}=M;w.setupLightsView(G),ot===!0&&Ge.setGlobalState(R.clippingPlanes,G),B&&b.viewport(Y.copy(B)),V.length>0&&Ys(V,I,G),ae.length>0&&Ys(ae,I,G),ue.length>0&&Ys(ue,I,G),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Mo(M,I,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Be=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Wn(1,1,{generateMipmaps:!0,type:Be?Ti:Yn,minFilter:Ns,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let ae=w.state.transmissionRenderTarget[B.id],ue=B.viewport||Y;ae.setSize(ue.z*R.transmissionResolutionScale,ue.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Se=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(ae),R.getClearColor(Ae),we=R.getClearAlpha(),we<1&&R.setClearColor(16777215,.5),R.clear(),St&&qe.render(G);let Ke=R.toneMapping;R.toneMapping=Ei;let ht=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ot===!0&&Ge.setGlobalState(R.clippingPlanes,B),Ys(M,G,B),re.updateMultisampleRenderTarget(ae),re.updateRenderTargetMipmap(ae),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let vt=0,Jt=I.length;vt<Jt;vt++){let Ut=I[vt],{object:Dt,geometry:tn,material:xe,group:jt}=Ut;if(xe.side===Hi&&Dt.layers.test(B.layers)){let mt=xe.side;xe.side=Bn,xe.needsUpdate=!0,Un(Dt,G,B,tn,xe,jt),xe.side=mt,xe.needsUpdate=!0,Be=!0}}Be===!0&&(re.updateMultisampleRenderTarget(ae),re.updateRenderTargetMipmap(ae))}R.setRenderTarget(be,Se,Oe),R.setClearColor(Ae,we),ht!==void 0&&(B.viewport=ht),R.toneMapping=Ke}function Ys(M,I,G){let B=I.isScene===!0?I.overrideMaterial:null;for(let V=0,ae=M.length;V<ae;V++){let ue=M[V],{object:be,geometry:Se,group:Oe}=ue,Ke=ue.material;Ke.allowOverride===!0&&B!==null&&(Ke=B),be.layers.test(G.layers)&&Un(be,I,G,Se,Ke,Oe)}}function Un(M,I,G,B,V,ae){D!==null&&V.isNodeMaterial&&D.setObject(M,V),M.onBeforeRender(R,I,G,B,V,ae),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(R,I,G,B,M,ae),V.transparent===!0&&V.side===Hi&&V.forceSinglePass===!1?(V.side=Bn,V.needsUpdate=!0,R.renderBufferDirect(G,I,B,V,M,ae),V.side=Ls,V.needsUpdate=!0,R.renderBufferDirect(G,I,B,V,M,ae),V.side=Hi):R.renderBufferDirect(G,I,B,V,M,ae),M.onAfterRender(R,I,G,B,V,ae)}function Zs(M,I,G){I.isScene!==!0&&(I=Wt);let B=ne.get(M),V=w.state.lights,ae=w.state.shadowsArray,ue=V.state.version,be=Ce.getParameters(M,V.state,ae,I,G,w.state.lightProbeGridArray),Se=Ce.getProgramCacheKey(be),Oe=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=Me.get(M.envMap||B.environment,Ke),B.envMapRotation=B.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Oe===void 0&&(M.addEventListener("dispose",ke),Oe=new Map,B.programs=Oe);let ht=Oe.get(Se);if(ht!==void 0){if(B.currentProgram===ht&&B.lightsStateVersion===ue)return $s(M,be),ht}else be.uniforms=Ce.getUniforms(M),D!==null&&M.isNodeMaterial&&D.build(M,G,be),M.onBeforeCompile(be,R),ht=Ce.acquireProgram(be,Se),Oe.set(Se,ht),B.uniforms=be.uniforms;let Be=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=Ge.uniform),$s(M,be),B.needsLights=ge(M),B.lightsStateVersion=ue,B.needsLights&&(Be.ambientLightColor.value=V.state.ambient,Be.lightProbe.value=V.state.probe,Be.sunLights.value=V.state.sun,Be.sunLightShadows.value=V.state.sunShadow,Be.directionalLights.value=V.state.directional,Be.directionalLightShadows.value=V.state.directionalShadow,Be.spotLights.value=V.state.spot,Be.spotLightShadows.value=V.state.spotShadow,Be.rectAreaLights.value=V.state.rectArea,Be.ltc_1.value=V.state.rectAreaLTC1,Be.ltc_2.value=V.state.rectAreaLTC2,Be.pointLights.value=V.state.point,Be.pointLightShadows.value=V.state.pointShadow,Be.hemisphereLights.value=V.state.hemi,Be.sunShadowMatrix.value=V.state.sunShadowMatrix,Be.sunShadowCascade.value=V.state.sunShadowCascade,Be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Be.spotLightMatrix.value=V.state.spotLightMatrix,Be.spotLightMap.value=V.state.spotLightMap,Be.pointShadowMatrix.value=V.state.pointShadowMatrix),B.lightProbeGrid=w.state.lightProbeGridArray.length>0,B.currentProgram=ht,B.uniformsList=null,ht}function ba(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=ra.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function $s(M,I){let G=ne.get(M);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function bo(M,I){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;S.setFromMatrixPosition(I.matrixWorld);for(let G=0,B=M.length;G<B;G++){let V=M[G];if(V.texture!==null&&V.boundingBox.containsPoint(S))return V}return null}function $(M,I,G,B,V){I.isScene!==!0&&(I=Wt),re.resetTextureUnits();let ae=I.fog,ue=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,be=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Et.workingColorSpace,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Oe=Me.get(B.envMap||ue,Se),Ke=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ht=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Be=!!G.morphAttributes.position,vt=!!G.morphAttributes.normal,Jt=!!G.morphAttributes.color,Ut=Ei;B.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ut=R.toneMapping);let Dt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tn=Dt!==void 0?Dt.length:0,xe=ne.get(B),jt=w.state.lights;if(ot===!0&&(dt===!0||M!==O)){let Yt=M===O&&B.id===J;Ge.setState(B,M,Yt)}let mt=!1;B.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==jt.state.version||xe.outputColorSpace!==be||V.isBatchedMesh&&xe.batching===!1||!V.isBatchedMesh&&xe.batching===!0||V.isBatchedMesh&&xe.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&xe.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&xe.instancing===!1||!V.isInstancedMesh&&xe.instancing===!0||V.isSkinnedMesh&&xe.skinning===!1||!V.isSkinnedMesh&&xe.skinning===!0||V.isInstancedMesh&&xe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&xe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&xe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&xe.instancingMorph===!1&&V.morphTexture!==null||xe.envMap!==Oe||B.fog===!0&&xe.fog!==ae||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Ge.numPlanes||xe.numIntersection!==Ge.numIntersection)||xe.vertexAlphas!==Ke||xe.vertexTangents!==ht||xe.morphTargets!==Be||xe.morphNormals!==vt||xe.morphColors!==Jt||xe.toneMapping!==Ut||xe.morphTargetsCount!==tn||!!xe.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,xe.__version=B.version);let Tn=xe.currentProgram;mt===!0&&(Tn=Zs(B,I,V),D&&B.isNodeMaterial&&D.onUpdateProgram(B,Tn,xe));let Jn=!1,jn=!1,br=!1,Gt=Tn.getUniforms(),on=xe.uniforms;if(b.useProgram(Tn.program)&&(Jn=!0,jn=!0,br=!0),B.id!==J&&(J=B.id,jn=!0),xe.needsLights){let Yt=bo(w.state.lightProbeGridArray,V);xe.lightProbeGrid!==Yt&&(xe.lightProbeGrid=Yt,jn=!0)}if(Jn||O!==M){b.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Gt.setValue(Z,"projectionMatrix",M.projectionMatrix),Gt.setValue(Z,"viewMatrix",M.matrixWorldInverse);let ys=Gt.map.cameraPosition;ys!==void 0&&ys.setValue(Z,At.setFromMatrixPosition(M.matrixWorld)),L.logarithmicDepthBuffer&&Gt.setValue(Z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Gt.setValue(Z,"isOrthographic",M.isOrthographicCamera===!0),O!==M&&(O=M,jn=!0,br=!0)}if(xe.needsLights&&(jt.state.sunShadowMap.length>0&&Gt.setValue(Z,"sunShadowMap",jt.state.sunShadowMap,re),jt.state.directionalShadowMap.length>0&&Gt.setValue(Z,"directionalShadowMap",jt.state.directionalShadowMap,re),jt.state.spotShadowMap.length>0&&Gt.setValue(Z,"spotShadowMap",jt.state.spotShadowMap,re),jt.state.pointShadowMap.length>0&&Gt.setValue(Z,"pointShadowMap",jt.state.pointShadowMap,re)),V.isSkinnedMesh){Gt.setOptional(Z,V,"bindMatrix"),Gt.setOptional(Z,V,"bindMatrixInverse");let Yt=V.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Gt.setValue(Z,"boneTexture",Yt.boneTexture,re))}V.isBatchedMesh&&(Gt.setOptional(Z,V,"batchingTexture"),Gt.setValue(Z,"batchingTexture",V._matricesTexture,re),Gt.setOptional(Z,V,"batchingIdTexture"),Gt.setValue(Z,"batchingIdTexture",V._indirectTexture,re),Gt.setOptional(Z,V,"batchingColorTexture"),V._colorsTexture!==null&&Gt.setValue(Z,"batchingColorTexture",V._colorsTexture,re));let xs=G.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&X.update(V,G,Tn),(jn||xe.receiveShadow!==V.receiveShadow)&&(xe.receiveShadow=V.receiveShadow,Gt.setValue(Z,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(on.envMapIntensity.value=I.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=c_()),jn){if(Gt.setValue(Z,"toneMappingExposure",R.toneMappingExposure),xe.needsLights&&te(on,br),ae&&B.fog===!0&&He.refreshFogUniforms(on,ae),He.refreshMaterialUniforms(on,B,ie,ee,w.state.transmissionRenderTarget[M.id]),xe.needsLights&&xe.lightProbeGrid){let Yt=xe.lightProbeGrid;on.probesSH.value=Yt.texture,on.probesMin.value.copy(Yt.boundingBox.min),on.probesMax.value.copy(Yt.boundingBox.max),on.probesResolution.value.copy(Yt.resolution)}ra.upload(Z,ba(xe),on,re)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ra.upload(Z,ba(xe),on,re),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Gt.setValue(Z,"center",V.center),Gt.setValue(Z,"modelViewMatrix",V.modelViewMatrix),Gt.setValue(Z,"normalMatrix",V.normalMatrix),Gt.setValue(Z,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){let Yt=B.uniformsGroups;for(let ys=0,Sr=Yt.length;ys<Sr;ys++){let jh=Yt[ys];H.update(jh,Tn),H.bind(jh,Tn)}}return Tn}function te(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function ge(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(M,I,G){let B=ne.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ne.get(M.texture).__webglTexture=I,ne.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let G=ne.get(M);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,G=0){se=M,q=I,Q=G;let B=null,V=!1,ae=!1;if(M){let be=ne.get(M);if(be.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(Z.FRAMEBUFFER,be.__webglFramebuffer),Y.copy(M.viewport),j.copy(M.scissor),oe=M.scissorTest,b.viewport(Y),b.scissor(j),b.setScissorTest(oe),J=-1;return}else if(be.__webglFramebuffer===void 0)re.setupRenderTarget(M);else if(be.__hasExternalTextures)re.rebindTextures(M,ne.get(M.texture).__webglTexture,ne.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ke=M.depthTexture;if(be.__boundDepthTexture!==Ke){if(Ke!==null&&ne.has(Ke)&&(M.width!==Ke.image.width||M.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(M)}}let Se=M.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ae=!0);let Oe=ne.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Oe[I])?B=Oe[I][G]:B=Oe[I],V=!0):M.samples>0&&re.useMultisampledRTT(M)===!1?B=ne.get(M).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[G]:B=Oe,Y.copy(M.viewport),j.copy(M.scissor),oe=M.scissorTest}else Y.copy(Re).multiplyScalar(ie).floor(),j.copy($e).multiplyScalar(ie).floor(),oe=Pt;if(G!==0&&(B=W),b.bindFramebuffer(Z.FRAMEBUFFER,B)&&b.drawBuffers(M,B),b.viewport(Y),b.scissor(j),b.setScissorTest(oe),V){let be=ne.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+I,be.__webglTexture,G)}else if(ae){let be=I;for(let Se=0;Se<M.textures.length;Se++){let Oe=ne.get(M.textures[Se]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Se,Oe.__webglTexture,G,be)}}else if(M!==null&&G!==0){let be=ne.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,be.__webglTexture,G)}J=-1};function Te(M){let I=ne.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=L.textureFormatReadable(M.format),I.__typeReadable=L.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,G,B,V,ae,ue,be=0){if(!(M&&M.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(Se=Se[ue]),Se){b.bindFramebuffer(Z.FRAMEBUFFER,Se);try{let Oe=M.textures[be],Ke=Oe.format,ht=Oe.type;M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+be);let Be=Te(Oe);if(Be.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-B&&G>=0&&G<=M.height-V&&Z.readPixels(I,G,B,V,Ie.convert(Ke),Ie.convert(ht),ae)}finally{let Oe=se!==null?ne.get(se).__webglFramebuffer:null;b.bindFramebuffer(Z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(M,I,G,B,V,ae,ue,be=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(Se=Se[ue]),Se)if(I>=0&&I<=M.width-B&&G>=0&&G<=M.height-V){b.bindFramebuffer(Z.FRAMEBUFFER,Se);let Oe=M.textures[be],Ke=Oe.format,ht=Oe.type;M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+be);let Be=Te(Oe);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,vt),Z.bufferData(Z.PIXEL_PACK_BUFFER,ae.byteLength,Z.STREAM_READ),Z.readPixels(I,G,B,V,Ie.convert(Ke),Ie.convert(ht),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Jt=se!==null?ne.get(se).__webglFramebuffer:null;b.bindFramebuffer(Z.FRAMEBUFFER,Jt);let Ut=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await lf(Z,Ut,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,vt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,ae),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(vt),Z.deleteSync(Ut),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,G=0){let B=Math.pow(2,-G),V=Math.floor(M.image.width*B),ae=Math.floor(M.image.height*B),ue=I!==null?I.x:0,be=I!==null?I.y:0;re.setTexture2D(M,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,G,0,0,ue,be,V,ae),b.unbindTexture()},this.copyTextureToTexture=function(M,I,G=null,B=null,V=0,ae=0){let ue,be,Se,Oe,Ke,ht,Be,vt,Jt,Ut=M.isCompressedTexture?M.mipmaps[ae]:M.image;if(G!==null)ue=G.max.x-G.min.x,be=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,Oe=G.min.x,Ke=G.min.y,ht=G.isBox3?G.min.z:0;else{let on=Math.pow(2,-V);ue=Math.floor(Ut.width*on),be=Math.floor(Ut.height*on),M.isDataArrayTexture?Se=Ut.depth:M.isData3DTexture?Se=Math.floor(Ut.depth*on):Se=1,Oe=0,Ke=0,ht=0}B!==null?(Be=B.x,vt=B.y,Jt=B.z):(Be=0,vt=0,Jt=0);let Dt=Ie.convert(I.format),tn=Ie.convert(I.type),xe;I.isData3DTexture?(re.setTexture3D(I,0),xe=Z.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(re.setTexture2DArray(I,0),xe=Z.TEXTURE_2D_ARRAY):(re.setTexture2D(I,0),xe=Z.TEXTURE_2D),b.activeTexture(Z.TEXTURE0),b.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,I.flipY),b.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),b.pixelStorei(Z.UNPACK_ALIGNMENT,I.unpackAlignment);let jt=b.getParameter(Z.UNPACK_ROW_LENGTH),mt=b.getParameter(Z.UNPACK_IMAGE_HEIGHT),Tn=b.getParameter(Z.UNPACK_SKIP_PIXELS),Jn=b.getParameter(Z.UNPACK_SKIP_ROWS),jn=b.getParameter(Z.UNPACK_SKIP_IMAGES);b.pixelStorei(Z.UNPACK_ROW_LENGTH,Ut.width),b.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ut.height),b.pixelStorei(Z.UNPACK_SKIP_PIXELS,Oe),b.pixelStorei(Z.UNPACK_SKIP_ROWS,Ke),b.pixelStorei(Z.UNPACK_SKIP_IMAGES,ht);let br=M.isDataArrayTexture||M.isData3DTexture,Gt=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let on=ne.get(M),xs=ne.get(I),Yt=ne.get(on.__renderTarget),ys=ne.get(xs.__renderTarget);b.bindFramebuffer(Z.READ_FRAMEBUFFER,Yt.__webglFramebuffer),b.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let Sr=0;Sr<Se;Sr++)br&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ne.get(M).__webglTexture,V,ht+Sr),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ne.get(I).__webglTexture,ae,Jt+Sr)),Z.blitFramebuffer(Oe,Ke,ue,be,Be,vt,ue,be,Z.DEPTH_BUFFER_BIT,Z.NEAREST);b.bindFramebuffer(Z.READ_FRAMEBUFFER,null),b.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||ne.has(M)){let on=ne.get(M),xs=ne.get(I);b.bindFramebuffer(Z.READ_FRAMEBUFFER,U),b.bindFramebuffer(Z.DRAW_FRAMEBUFFER,N);for(let Yt=0;Yt<Se;Yt++)br?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,on.__webglTexture,V,ht+Yt):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,on.__webglTexture,V),Gt?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,xs.__webglTexture,ae,Jt+Yt):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,xs.__webglTexture,ae),V!==0?Z.blitFramebuffer(Oe,Ke,ue,be,Be,vt,ue,be,Z.COLOR_BUFFER_BIT,Z.NEAREST):Gt?Z.copyTexSubImage3D(xe,ae,Be,vt,Jt+Yt,Oe,Ke,ue,be):Z.copyTexSubImage2D(xe,ae,Be,vt,Oe,Ke,ue,be);b.bindFramebuffer(Z.READ_FRAMEBUFFER,null),b.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Gt?M.isDataTexture||M.isData3DTexture?Z.texSubImage3D(xe,ae,Be,vt,Jt,ue,be,Se,Dt,tn,Ut.data):I.isCompressedArrayTexture?Z.compressedTexSubImage3D(xe,ae,Be,vt,Jt,ue,be,Se,Dt,Ut.data):Z.texSubImage3D(xe,ae,Be,vt,Jt,ue,be,Se,Dt,tn,Ut):M.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ae,Be,vt,ue,be,Dt,tn,Ut.data):M.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ae,Be,vt,Ut.width,Ut.height,Dt,Ut.data):Z.texSubImage2D(Z.TEXTURE_2D,ae,Be,vt,ue,be,Dt,tn,Ut);b.pixelStorei(Z.UNPACK_ROW_LENGTH,jt),b.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,mt),b.pixelStorei(Z.UNPACK_SKIP_PIXELS,Tn),b.pixelStorei(Z.UNPACK_SKIP_ROWS,Jn),b.pixelStorei(Z.UNPACK_SKIP_IMAGES,jn),ae===0&&I.generateMipmaps&&Z.generateMipmap(xe),b.unbindTexture()},this.initRenderTarget=function(M){ne.get(M).__webglFramebuffer===void 0&&re.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?re.setTextureCube(M,0):M.isData3DTexture?re.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?re.setTexture2DArray(M,0):re.setTexture2D(M,0),b.unbindTexture()},this.resetState=function(){q=0,Q=0,se=null,b.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var ao=new F;function ui(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ao.copy(e),ao[i]=0,ao.normalize();let c=.5*a/(a+o),d=1-ao.angleTo(n)/l;return Math.sign(ao[t])===1?d*c:o/(a+o)+c+c*(1-d)}var gc=class n extends yt{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,d=new F(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,x=new F,m=.5/a;for(let f=0,v=0;f<u.length;f+=3,v+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=d.x*Math.sign(l.x)+c.x*r,u[f+1]=d.y*Math.sign(l.y)+c.y*r,u[f+2]=d.z*Math.sign(l.z)+c.z*r,h[f+0]=c.x,h[f+1]=c.y,h[f+2]=c.z,Math.floor(f/g)){case 0:x.set(1,0,0),p[v+0]=ui(x,c,"z","y",r,i),p[v+1]=1-ui(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[v+0]=1-ui(x,c,"z","y",r,i),p[v+1]=1-ui(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[v+0]=1-ui(x,c,"x","z",r,e),p[v+1]=ui(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),p[v+0]=1-ui(x,c,"x","z",r,e),p[v+1]=1-ui(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),p[v+0]=1-ui(x,c,"x","y",r,e),p[v+1]=1-ui(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[v+0]=ui(x,c,"x","y",r,e),p[v+1]=1-ui(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function xc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new un,c=0;for(let d=0;d<n.length;++d){let u=n[d],h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,d),c+=p}}if(t){let d=0,u=[];for(let h=0;h<n.length;++h){let p=n[h].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(let d in r){let u=Vf(r[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in a){let u=a[d][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){let p=[];for(let x=0;x<a[d].length;++x)p.push(a[d][x][h]);let g=Vf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function Vf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let a=new e(r),o=new An(a,t,i),l=0;for(let c=0;c<n.length;++c){let d=n[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let h=0,p=d.count;h<p;h++)for(let g=0;g<t;g++){let x=d.getComponent(h,g);o.setComponent(h+u,g,x)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}function _c(){return{matte:new It({vertexColors:!0,roughness:.84,metalness:0}),satin:new It({vertexColors:!0,roughness:.42,metalness:.05}),metal:new It({vertexColors:!0,roughness:.38,metalness:.55}),glass:new It({vertexColors:!0,roughness:.08,metalness:.1,transparent:!0,opacity:.55,depthWrite:!1}),glow:new zt({vertexColors:!0,toneMapped:!1})}}function vc(n){for(let e of Object.values(n))e.dispose()}var Gf=new Map;function ur(n,e){let t=Gf.get(n);return t||(t=e(),Gf.set(n,t)),t}var d_=.02;function _(n,e,t,i=0){let s=Math.min(i,n/2,e/2,t/2);return ur(`box:${n}:${e}:${t}:${s}`,()=>s>=d_?new gc(n,e,t,1,s):new yt(n,e,t))}function k(n,e,t,i=16){return ur(`cyl:${n}:${e}:${t}:${i}`,()=>new $r(n,e,t,i))}function he(n,e=12,t=8){return ur(`sph:${n}:${e}:${t}`,()=>new sr(n,e,t))}function Bt(n,e,t=8){return ur(`cone:${n}:${e}:${t}`,()=>new Va(n,e,t))}function tt(n,e,t=Math.PI*2,i=8,s=24){return ur(`torus:${n}:${e}:${t}:${i}:${s}`,()=>new Wa(n,e,i,s,t))}function la(n,e,t=16){return ur(`capsule:${n}:${e}:${t}`,()=>new Ha(n,e,6,t))}function Ze(n){return ur(`dodeca:${n}`,()=>new Ga(n,0))}var h_=new wt,Wf=new ln,u_=new Xn,Xf=new F,qf=new F,yc=new je;function f_(n,e,t){let i=n.index?n.toNonIndexed():n.clone();i.deleteAttribute("uv"),Xf.set(e.x??0,e.y??0,e.z??0),Wf.setFromEuler(u_.set(e.rx??0,e.ry??0,e.rz??0)),qf.set(e.sx??1,e.sy??1,e.sz??1),i.applyMatrix4(h_.compose(Xf,Wf,qf)),yc.set(t);let s=i.getAttribute("position").count,r=new Float32Array(s*3);for(let a=0;a<s;a+=1)r[a*3]=yc.r,r[a*3+1]=yc.g,r[a*3+2]=yc.b;return i.setAttribute("color",new An(r,3)),i}var lt=class{constructor(){pt(this,"groups",new Map);pt(this,"frame",null)}add(e,t,i={},s="matte",r=!0){let a=`${s}|${r?1:0}`,o=this.groups.get(a);o||(o=[],this.groups.set(a,o));let l=f_(e,i,t);this.frame&&l.applyMatrix4(this.frame),o.push(l)}within(e,t){let i=this.frame,s=new wt().compose(new F(e.x??0,e.y??0,e.z??0),new ln().setFromEuler(new Xn(e.rx??0,e.ry??0,e.rz??0)),new F(e.sx??1,e.sy??1,e.sz??1));this.frame=i?i.clone().multiply(s):s;try{t()}finally{this.frame=i}}build(){let e=[];for(let[t,i]of this.groups){let[s,r]=t.split("|"),a=xc(i,!1);for(let o of i)o.dispose();a&&(a.computeBoundingSphere(),e.push({geometry:a,finish:s,shadow:r==="1"}))}return this.groups.clear(),e}};function Xi(n,e,t=!0){return n.map(({geometry:i,finish:s,shadow:r})=>{let a=new Ve(i,e[s]);return a.castShadow=r&&s!=="glass"&&s!=="glow",a.receiveShadow=t&&s!=="glow",a.matrixAutoUpdate=!1,a.updateMatrix(),a})}var Xe={x0:-6,x1:6,z0:-4.5,z1:4.5},oo=2.6,fi=.18;function si(n){return n?{wall:"#4d5466",wallLow:"#434a5b",trim:"#262a33",skirt:"#2b2f38",sky:"#1d2e5c",frame:"#2c303a",wood:"#4e3b2c",woodLight:"#5f4836",deskTop:"#6b5a4a",deskFrame:"#3a3f4b",chair:"#2f3442",seat:"#3d4456",pot:"#8a5a44",soil:"#3a2a20",leaf:"#4f8a5b",leafLight:"#6aa86f",metal:"#5d6470",dim:"#203048"}:{wall:"#f1ece4",wallLow:"#e6ddd0",trim:"#d9cfc1",skirt:"#e9e4dc",sky:"#bfe3ff",frame:"#e8e2d8",wood:"#a5784f",woodLight:"#bf9468",deskTop:"#e8dccb",deskFrame:"#9aa1ab",chair:"#4c5566",seat:"#5c677c",pot:"#c1785a",soil:"#5a4030",leaf:"#4f8a5b",leafLight:"#6aa86f",metal:"#9aa1ab",dim:"#203048"}}function lo(n,e){let t=document.createElement("canvas");t.width=n,t.height=n,e(t.getContext("2d"));let i=new as(t);return i.wrapS=Fi,i.wrapT=Fi,i.colorSpace=sn,i.anisotropy=4,i}function p_(n,e){if(n==="wood")return lo(512,i=>{i.fillStyle=e?"#76604b":"#c9a37c",i.fillRect(0,0,512,512);for(let s=0;s<8;s+=1){let r=s%2*128;for(let a=-1;a<3;a+=1){let o=(s*7+a*3)%5/5;i.fillStyle=e?`rgba(0,0,0,${.08+o*.08})`:`rgba(90,55,25,${.05+o*.07})`,i.fillRect(a*256+r+2,s*64+2,252,60)}}});if(n==="raised")return lo(512,i=>{i.fillStyle=e?"#5a606c":"#c9ced6",i.fillRect(0,0,512,512);for(let s=0;s<4;s+=1)for(let r=0;r<4;r+=1)if(i.fillStyle=e?"#646b78":"#d6dbe2",i.fillRect(r*128+3,s*128+3,122,122),(s+r)%3===0){i.fillStyle=e?"#3e434d":"#9aa1ab";for(let a=0;a<8;a+=1)for(let o=0;o<8;o+=1)i.fillRect(r*128+14+o*13,s*128+14+a*13,5,5)}});if(n==="tile"||n==="stone")return lo(512,i=>{i.fillStyle=n==="stone"?e?"#6d6a66":"#e4ded4":e?"#5d6470":"#dfe2e6",i.fillRect(0,0,512,512);let s=n==="stone"?256:128;for(let r=0;r<512/s;r+=1)for(let a=0;a<512/s;a+=1){let o=(r*5+a*3)%4/4;i.fillStyle=e?`rgba(255,255,255,${.02+o*.03})`:`rgba(0,0,0,${.02+o*.03})`,i.fillRect(a*s+2,r*s+2,s-4,s-4),n==="stone"&&(i.strokeStyle=e?"rgba(255,255,255,0.05)":"rgba(120,110,95,0.12)",i.beginPath(),i.moveTo(a*s+s*.2,r*s+s*(.3+o*.4)),i.bezierCurveTo(a*s+s*.5,r*s+s*.1,a*s+s*.6,r*s+s*.9,a*s+s*.9,r*s+s*.6),i.stroke())}});if(n==="carpet")return lo(256,i=>{i.fillStyle=e?"#3c4456":"#c8cfdb",i.fillRect(0,0,256,256);for(let s=0;s<900;s+=1)i.fillStyle=e?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.04)",i.fillRect(s*97%256,s*61%256,2,2)});let t=n==="lawn";return lo(256,i=>{i.fillStyle=t?e?"#2f4a3a":"#9cc49a":e?"#5a4a3a":"#c8b08a",i.fillRect(0,0,256,256);for(let s=0;s<700;s+=1){let r=s*13%3===0;i.fillStyle=r?e?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.18)":e?"rgba(0,0,0,0.12)":"rgba(80,60,30,0.1)",i.fillRect(s*89%256,s*47%256,2+s%3,2)}})}function qi(n,e,t,i=4){let s=t.x1-t.x0,r=t.z1-t.z0,a=p_(n,e);a.repeat.set(s/i,r/i);let o=new yt(s,.24,r);o.translate((t.x0+t.x1)/2,-.12,(t.z0+t.z1)/2);let l=new It({map:a,roughness:n==="stone"||n==="tile"?.55:.85}),c=new Ve(o,l);return c.receiveShadow=!0,c.matrixAutoUpdate=!1,{mesh:c,dispose(){o.dispose(),l.dispose(),a.dispose()}}}function ca(n,e,t={},i){let s=si(e),r=Xe,a=r.x1-r.x0,o=r.z1-r.z0,l=t.wall??s.wall,c=t.low??s.wallLow,d=.95;n.add(_(a+.1,.12,o+.1),s.skirt,{y:-.3},"matte",!1),n.add(_(a,d,fi+.02),c,{y:d/2,z:r.z0-fi/2}),n.add(_(a,oo-d,fi),l,{y:d+(oo-d)/2,z:r.z0-fi/2}),n.add(_(fi+.02,d,o+fi),c,{x:r.x0-fi/2,y:d/2,z:-fi/2}),n.add(_(fi,oo-d,o+fi),l,{x:r.x0-fi/2,y:d+(oo-d)/2,z:-fi/2});for(let[u,h]of[[.06,.12],[d,.04],[oo-.02,.05]])n.add(_(a,h,.04),s.trim,{y:u,z:r.z0+.02},"satin",!1),n.add(_(.04,h,o),s.trim,{x:r.x0+.02,y:u},"satin",!1);if(i){n.add(_(i.width+.2,1.36,.06,.02),s.frame,{x:i.x,y:1.62,z:r.z0+.03},"satin",!1),n.add(_(i.width,1.14,.02),s.sky,{x:i.x,y:1.62,z:r.z0+.065},"glow",!1);let u=Math.max(2,Math.round(i.width/1.1));for(let h=1;h<u;h+=1)n.add(_(.06,1.16,.05),s.frame,{x:i.x-i.width/2+i.width/u*h,y:1.62,z:r.z0+.08},"satin",!1);n.add(_(i.width+.3,.05,.16,.015),s.trim,{x:i.x,y:.92,z:r.z0+.08},"satin",!1)}}function ds(n,e,t,i,s=!1){let r=si(e);n.add(k(.21,.15,.38,18),r.pot,{x:t,y:.19,z:i},"satin"),n.add(tt(.205,.02,Math.PI*2,6,18),r.pot,{x:t,y:.38,z:i,rx:Math.PI/2},"satin",!1),n.add(k(.19,.19,.02,16),r.soil,{x:t,y:.36,z:i},"matte",!1),s&&n.add(k(.02,.025,.7,6),"#5b4636",{x:t,y:.7,z:i},"matte");let a=s?1.05:.58;for(let[o,l,c,d,u]of[[0,0,0,.3,!1],[.14,.12,.05,.2,!0],[-.12,.16,-.06,.18,!0],[.02,.3,.02,.17,!1]])n.add(Ze(d*(s?.9:1)),u?r.leafLight:r.leaf,{x:t+o,y:a+l,z:i+c,ry:o*7},"matte")}function Mc(n,e,t,i,s=1.2){let r=si(e),a=.7,o=i-.75;n.add(_(s,.045,a,.015),r.deskTop,{x:t,y:.645,z:i},"satin");for(let l of[-1,1])n.add(_(.04,.62,a-.06,.01),r.deskFrame,{x:t+l*(s/2-.05),y:.31,z:i},"metal");return n.add(_(.22,.014,.14,.006),"#2a2d35",{x:t,y:.674,z:i+.2},"metal"),n.add(_(.04,.2,.03),"#5d6470",{x:t,y:.77,z:i+.22},"metal"),n.add(_(.64,.4,.035,.014),"#1d2027",{x:t,y:1,z:i+.2},"satin"),n.add(_(.38,.018,.13,.006),"#2a2d35",{x:t,y:.676,z:i-.12},"satin"),n.add(_(.46,.07,.44,.03),r.seat,{x:t,y:.29,z:o},"matte"),n.add(_(.44,.46,.06,.03),r.chair,{x:t,y:.62,z:o-.23,rx:-.08},"matte"),n.add(k(.025,.025,.2,10),"#5d6470",{x:t,y:.16,z:o},"metal"),n.add(k(.2,.22,.03,12),"#3a3f4b",{x:t,y:.03,z:o},"metal",!1),new F(t,1,i+.18)}var iE=_(.58,.34,.008);function bn(n,e){let t=new ut;for(let i of Xi(n.build(),e))t.add(i);return t}function kn(n){n.traverse(e=>{e instanceof Ve&&!e.userData.shared&&e.geometry.dispose()})}function xh(n,e=0){let t=2166136261^e;for(let i of n)t=Math.imul(t^i.codePointAt(0),16777619);return(t>>>0)%10007/10007}var m_={x0:-14,x1:14,z0:-10,z1:11},Ai={studio:{x:0,z:-5.5,top:0},library:{x:-9,z:-4.5,top:3.3},site:{x:9,z:-4.5,top:2.6},duty:{x:9,z:4.5,top:4.4},desk:{x:0,z:7.5,top:2.9}},hs=1.15,Yf=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=si(r),o=qi("lawn",r,m_,6);e.add(o.mesh);let l=new lt,c=r?"#5d5a56":"#e4ded4";l.add(k(3.2,3.2,.04,40),c,{y:.02},"matte",!1);for(let R of Object.values(Ai)){let z=Math.hypot(R.x,R.z);l.add(_(1.1,.035,z),c,{x:R.x/2,y:.018,z:R.z/2,ry:Math.atan2(R.x,R.z)},"matte",!1)}l.add(k(.9,1,.3,24),r?"#6f6b66":"#cfc8bc",{y:.15},"satin"),l.add(k(.75,.75,.04,24),r?"#2d4f73":"#7fb6d6",{y:.3},"glass",!1);for(let[R,z]of[[-3.5,-2.5],[3.5,-2.5],[-3.5,3],[3.5,3]])l.add(k(.05,.07,2.5,8),a.metal,{x:R,y:1.25,z},"metal"),l.add(he(.16,10,8),"#ffe2a8",{x:R,y:2.6,z},r?"glow":"satin",!1);for(let[R,z,D]of[[-13,-8.5,1],[-5,-9,.8],[5,-9,.9],[13,-8.5,1],[-13,0,.9],[13,0,1],[-12.5,9.5,1],[-5,10,.8],[5,10,.9],[12.5,9.5,1],[-4.5,2.2,.7],[4.5,2.2,.7],[-10,3.6,1.1],[-7.8,5.4,.85],[-10.6,6.2,.9]])l.add(k(.08*D,.11*D,.9*D,8),"#5b4636",{x:R,y:.45*D,z},"matte"),l.add(Ze(.6*D),a.leaf,{x:R,y:1.15*D,z},"matte"),l.add(Ze(.42*D),a.leafLight,{x:R+.25*D,y:1.45*D,z:z-.1},"matte");let d=r?"#5a6274":"#efe9df",u=r?"#3a3f4b":"#b8b2a8",h=r?"#1d2e5c":"#9fc9e6";{let{x:R,z}=Ai.library;l.add(_(5.2,.3,3.6,.03),c,{x:R,y:.15,z},"matte"),l.add(_(4.6,2.2,2.8,.03),d,{x:R,y:1.4,z:z-.2},"satin");for(let D=0;D<6;D+=1)l.add(k(.13,.15,2.2,12),c,{x:R-2+D*.8,y:1.4,z:z+1.45},"satin");l.add(_(5,.25,3.3,.02),c,{x:R,y:2.62,z},"satin"),l.add(Bt(2.9,.75,4),u,{x:R,y:3.1,z,ry:Math.PI/4,sz:.62},"satin")}{let{x:R,z}=Ai.site;l.add(_(5,.03,4.2),r?"#5a4a3a":"#c8b08a",{x:R,y:.02,z},"matte",!1);for(let[D,W,U,N]of[[0,-2.1,5,.04],[0,2.1,5,.04],[-2.5,0,.04,4.2],[2.5,0,.04,4.2]])l.add(_(U,.8,N),r?"#3c4c5e":"#7d97b0",{x:R+D,y:.4,z:z+W},"glass",!1);for(let[D,W,U,N]of[[-1.5,-.8,1.2,"#5b7db1"],[-.7,-.9,.8,"#4f8a5b"],[-1.4,.6,.6,"#e3dccb"],[-.5,.5,1.5,"#5b7db1"],[.4,.9,.5,"#9aa1ab"]])l.add(_(.6,U,.6,.02),N,{x:R+D,y:U/2,z:z+W},"satin");l.add(_(.14,3.6,.14),"#e0a13a",{x:R+1.6,y:1.8,z:z-1.2},"metal"),l.add(_(4,.12,.14),"#e0a13a",{x:R+.4,y:3.6,z:z-1.2},"metal"),l.add(k(.01,.01,1.4,4),"#2a2d35",{x:R-1.2,y:2.9,z:z-1.2},"metal",!1)}{let{x:R,z}=Ai.duty;l.add(_(3.8,1.8,3,.04),d,{x:R,y:.9,z},"satin"),l.add(Bt(2.8,1,4),u,{x:R,y:2.3,z,ry:Math.PI/4,sz:.8},"satin"),l.add(_(1,3.6,1,.03),d,{x:R+1.2,y:1.8,z:z+.6},"satin"),l.add(Bt(.8,.8,4),u,{x:R+1.2,y:4,z:z+.6,ry:Math.PI/4},"satin"),l.add(k(.38,.38,.04,24),"#fbfaf7",{x:R+1.2,y:3,z:z+1.11,rx:Math.PI/2},"satin",!1),l.add(tt(.38,.03,Math.PI*2,6,24),"#3b3b40",{x:R+1.2,y:3,z:z+1.13},"metal",!1),l.add(_(.6,1.2,.04),a.wood,{x:R-.5,y:.6,z:z+1.51},"satin",!1)}{let{x:R,z}=Ai.desk;l.add(_(4,1.7,2.4,.04),d,{x:R,y:.85,z},"satin"),l.add(_(4.4,.14,2.8,.03),u,{x:R,y:1.77,z:z+.1},"satin"),l.add(_(1.6,1.3,.04),h,{x:R+.8,y:.75,z:z+1.21},"glass",!1),l.add(k(.04,.06,1.8,8),a.metal,{x:R-1.5,y:2.7,z},"metal")}l.add(_(4.8,.35,4.8,.04),c,{x:Ai.studio.x,y:.17,z:Ai.studio.z},"matte"),e.add(bn(l,t));let p=new ut;e.add(p);let g=new Map,x=(R,z)=>{let D=new zt({color:a.dim,toneMapped:!1});g.set(R,D);let W=new yt(1,1,1);for(let[U,N,q,Q,se,J]of z){let O=new Ve(W,D);O.position.set(U,N,q),O.scale.set(Q,se,J),e.add(O)}},m=Ai;x("library",[[m.library.x-1.2,1.5,m.library.z+1.21,.7,1,.03],[m.library.x,1.5,m.library.z+1.21,.7,1,.03],[m.library.x+1.2,1.5,m.library.z+1.21,.7,1,.03]]),x("site",[[m.site.x+.4,3.75,m.site.z-1.2,.18,.18,.18]]),x("duty",[[m.duty.x-.5,1.2,m.duty.z+1.52,.9,.6,.03],[m.duty.x+.9,1,m.duty.z-1.52,.9,.6,.03]]),x("desk",[[m.desk.x-1,1,m.desk.z+1.22,1,.6,.03],[m.desk.x-1.5,3.65,m.desk.z,.12,.12,.12]]);let f=new zt({color:a.dim,toneMapped:!1});g.set("studio",f);let v=new It({color:"#25252a",roughness:.5}),A=new Ve(new yt(.04,.22,.01).translate(0,.1,0),v),S=new Ve(new yt(.03,.32,.01).translate(0,.15,0),v);A.position.set(m.duty.x+1.2,3,m.duty.z+1.16),S.position.set(m.duty.x+1.2,3,m.duty.z+1.17),e.add(A,S);let E=new zt({visible:!1});for(let[R,z]of Object.entries(Ai)){let D=new Ve(new yt(5.2,R==="studio"?8:z.top+.4,4.2),E);D.position.set(z.x,(R==="studio"?8:z.top+.4)/2,z.z),e.add(D),n.pickable(D,`place:${R}`)}let w=0,C=null,y=R=>{if(R===w)return;w=R;for(let N of[...p.children])N.removeFromParent(),N instanceof Ve&&N.material===f?N.geometry.dispose():kn(N);let z=new lt,{x:D,z:W}=m.studio;for(let N=0;N<R;N+=1){let q=.35+N*hs;z.add(_(4,hs-.08,4,.03),d,{x:D,y:q+hs/2,z:W},"satin"),z.add(_(4.1,.08,4.1,.02),a.trim,{x:D,y:q+hs-.04,z:W},"satin",!1)}z.add(_(4.3,.2,4.3,.03),u,{x:D,y:.35+R*hs+.1,z:W},"satin"),z.add(k(.04,.05,1.2,8),a.metal,{x:D+1.5,y:.35+R*hs+.8,z:W-1.5},"metal"),p.add(bn(z,t));let U=new yt(1,1,1);for(let N=0;N<R;N+=1){let q=.35+N*hs+hs/2;for(let[Q,se,J,O]of[[D,W+2.01,3.4,.03],[D+2.01,W,.03,3.4]]){let Y=new Ve(U,f);Y.position.set(Q,q,se),Y.scale.set(J,.45,O),Y.userData.level=N,p.add(Y)}}};y(1);let T=R=>R==="studio"?.35+w*hs+1:m[R].top+.5;return{frame:{min:{x:-12.5,y:0,z:-8.5},max:{x:12.5,y:4,z:9.5},polar:.95,azimuth:.55},lamps:[{x:-3.5,y:2.6,z:-2.5},{x:3.5,y:2.6,z:-2.5},{x:-3.5,y:2.6,z:3},{x:3.5,y:2.6,z:3}],update({model:R,t:z}){C=R,y(Math.max(1,Math.min(6,R.floors)));let D={};for(let W of Object.keys(Ai)){let U=R.spots[W];D[W]={at:{x:m[W].x,y:T(W),z:m[W].z},title:z(`places.${W}.title`),detail:U.detail,...U.alert?{tone:"alert"}:U.busy?{tone:"busy"}:{},pick:`place:${W}`}}return{people:[],labels:D}},tick(R){let z=new Date;S.rotation.z=-((z.getMinutes()+z.getSeconds()/60)/60)*Math.PI*2,A.rotation.z=-((z.getHours()%12+z.getMinutes()/60)/12)*Math.PI*2;for(let[D,W]of g){let U=C?.spots[D],N=s?1:.85+Math.sin(R*(D==="site"||D==="desk"?5:1.5))*.15;U?.alert?W.color.set("#f2b33d").multiplyScalar(N):U?.busy?W.color.set(r?"#ffd27a":"#ffcf6a").multiplyScalar(N):W.color.set(r?"#2a3550":"#7d8ea3")}return!1},target(R){let z=R.startsWith("place:")?R.slice(6):null;return!z||!(z in Ai)?null:{x:m[z].x,y:z==="studio"?1.6:1,z:m[z].z}},dispose(){o.dispose();for(let R of[...e.children])kn(R);for(let R of g.values())R.dispose();v.dispose(),E.dispose()}}};var g_={lead:{shirt:"#2f5d9e",pants:"#2b3140",skin:"#f1c7a5",hair:"#2b211c",hairStyle:"short",accessory:"badge"},legal:{shirt:"#3e3f55",pants:"#22232c",skin:"#efc6a6",hair:"#1e1a18",hairStyle:"bun",accessory:"tie"},teacher:{shirt:"#8a8d3b",pants:"#3b3a30",skin:"#d39b78",hair:"#4a4a4a",hairStyle:"short",accessory:"glasses"}},Zf=["#3f88c5","#d1495b","#66a182","#edae49","#8f6593","#00798c","#e76f51"],$f=["#2b211c","#6b3e26","#a0522d","#1b1b1b","#c19a6b"],Kf=["short","long","bun","spiky"],Jf=["none","glasses","scarf","cap"];function x_(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.codePointAt(0),16777619);return e>>>0}function Yi(n){let e=g_[n];if(e)return e;let t=x_(n);return{shirt:Zf[t%Zf.length],pants:"#30343e",skin:["#f1c7a5","#d8a483","#c99272","#e9b896"][(t>>3)%4],hair:$f[(t>>5)%$f.length],hairStyle:Kf[(t>>7)%Kf.length],accessory:Jf[(t>>9)%Jf.length]}}var P={x0:-6,x1:6,z0:-4.5,z1:4.5,height:2.6},bc=[0,-1.8,1.8,-3.6,3.6],Zi=bc.length,jf=-2.2,Zn={width:1.2,depth:.7},ri=-2.95;function ai(n){return{x:bc[n%bc.length],z:jf}}function co(n){let{x:e}=ai(n);return{x:e,z:ri,face:{x:e,z:jf+2},sit:!0}}var Sn={x0:-6,x1:-5.6,z0:-2,z1:-.2},Qf=[-1.6,-1.1,-.6].map(n=>({x:-5.15,z:n,face:{x:-7,z:n},sit:!1})),rt={x:-5.92,z0:.4,z1:1.9},e0={x:-5,z:1.15,face:{x:-7,z:1.15},sit:!1},En={x0:5.25,x1:5.9,z0:-4.3,z1:-3.3},wn={x0:5.35,x1:5.9,z0:-3.1,z1:-1.7},t0=[{x:4.95,z:-2.05,face:{x:7,z:-2.05},sit:!1}],_t={x:4.4,z:-2.4,door:{x0:4.55,x1:5.2}},n0=[{x:4.95,z:-2.75,face:{x:7,z:-2.75},sit:!1},{x:4.75,z:-3.65,face:{x:7,z:-3.65},sit:!1}],i0={x:4.85,z:-1.9,face:{x:3.2,z:1.5},sit:!1},me={x:1.6,z:1.5,radius:.85},us=Array.from({length:6},(n,e)=>{let t=e/6*Math.PI*2+Math.PI/6;return{x:me.x+Math.cos(t)*1.4,z:me.z+Math.sin(t)*1.4,face:{x:me.x,z:me.z},sit:!0}}),nn={x0:-5.75,x1:-5.05,z0:2.3,z1:4.1},yh=[2.8,3.6].map(n=>({x:-4.8,z:n,face:{x:0,z:n},sit:!0})),ct={x0:-3.3,x1:-1.9,z0:3.95,z1:4.45},y_={x:-2.6,z:3.35,face:{x:-2.6,z:6},sit:!1},In={x:5.1,z:3.3},__={x:4.5,z:3.3,face:{x:7,z:3.3},sit:!1},da=[{x:-5.5,z:-4},{x:5.45,z:4.05},{x:-.6,z:4.1},{x:4.05,z:-4.05}],$i={x0:.7,x1:2.3,z0:3.9,z1:4.42},Sc=[-.9,.9].map(n=>({x:n,z:-3.85,face:{x:n,z:-7},sit:!1})),Ln={x0:-5.1,x1:-4.4,z0:-4.4,z1:-3.85},_h={x:-4.75,z:-3.25,face:{x:-4.75,z:-6},sit:!1},nt={x:P.x1,z0:.6,z1:1.8},ha={x:P.x1+.9,z:(nt.z0+nt.z1)/2,face:{x:P.x1+4,z:(nt.z0+nt.z1)/2},sit:!1},ho=[y_,__,...yh,Sc[1]];function s0(){let n=bc.map((t,i)=>{let{x:s,z:r}=ai(i);return{x0:s-Zn.width/2,x1:s+Zn.width/2,z0:r-Zn.depth/2,z1:r+Zn.depth/2}}),e=da.map(({x:t,z:i})=>({x0:t-.25,x1:t+.25,z0:i-.25,z1:i+.25}));return[...n,Sn,En,wn,{x0:_t.x-.04,x1:_t.x+.04,z0:P.z0,z1:_t.z},{x0:_t.x-.04,x1:_t.door.x0,z0:_t.z-.04,z1:_t.z+.04},{x0:me.x-me.radius,x1:me.x+me.radius,z0:me.z-me.radius,z1:me.z+me.radius},nn,ct,Ln,{x0:In.x-.2,x1:In.x+.2,z0:In.z-.2,z1:In.z+.2},$i,...e]}var fr=.2,Ec=.18,pi=class{constructor(e,t=P){pt(this,"columns");pt(this,"rows");pt(this,"blocked");pt(this,"bounds");this.bounds={x0:t.x0,x1:t.x1,z0:t.z0,z1:t.z1},this.columns=Math.round((t.x1-t.x0)/fr),this.rows=Math.round((t.z1-t.z0)/fr),this.blocked=new Uint8Array(this.columns*this.rows);for(let i=0;i<this.rows;i+=1)for(let s=0;s<this.columns;s+=1){let{x:r,z:a}=this.center(s,i),o=r<t.x0+.25||r>t.x1-.15||a<t.z0+.25||a>t.z1-.15,l=e.some(c=>r>c.x0-Ec&&r<c.x1+Ec&&a>c.z0-Ec&&a<c.z1+Ec);this.blocked[i*this.columns+s]=o||l?1:0}}center(e,t){return{x:this.bounds.x0+(e+.5)*fr,z:this.bounds.z0+(t+.5)*fr}}cell(e){let t=Math.min(this.columns-1,Math.max(0,Math.floor((e.x-this.bounds.x0)/fr))),i=Math.min(this.rows-1,Math.max(0,Math.floor((e.z-this.bounds.z0)/fr)));return[t,i]}isBlocked(e,t){return e<0||t<0||e>=this.columns||t>=this.rows?!0:this.blocked[t*this.columns+e]===1}nearestFree(e){let[t,i]=this.cell(e);if(!this.isBlocked(t,i))return[t,i];for(let s=1;s<12;s+=1){let r=null,a=1/0;for(let o=-s;o<=s;o+=1)for(let l=-s;l<=s;l+=1){if(Math.max(Math.abs(l),Math.abs(o))!==s||this.isBlocked(t+l,i+o))continue;let c=this.center(t+l,i+o),d=(c.x-e.x)**2+(c.z-e.z)**2;d<a&&(a=d,r=[t+l,i+o])}if(r)return r}return[t,i]}clear(e,t){let i=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/(fr/2));for(let s=1;s<i;s+=1){let r=s/i,[a,o]=this.cell({x:e.x+(t.x-e.x)*r,z:e.z+(t.z-e.z)*r});if(this.isBlocked(a,o))return!1}return!0}path(e,t){if(this.clear(e,t))return[t];let[i,s]=this.nearestFree(e),[r,a]=this.nearestFree(t),o=this.columns*this.rows,l=s*this.columns+i,c=a*this.columns+r,d=new Float32Array(o).fill(1/0),u=new Int32Array(o).fill(-1),h=new Uint8Array(o),p=[l],g=new Float32Array(o).fill(1/0),x=E=>{let w=Math.abs(E%this.columns-r),C=Math.abs(Math.floor(E/this.columns)-a);return Math.max(w,C)+(Math.SQRT2-1)*Math.min(w,C)};for(d[l]=0,g[l]=x(l);p.length>0;){let E=0;for(let T=1;T<p.length;T+=1)g[p[T]]<g[p[E]]&&(E=T);let w=p[E];if(p[E]=p[p.length-1],p.pop(),w===c)break;if(h[w])continue;h[w]=1;let C=w%this.columns,y=Math.floor(w/this.columns);for(let T=-1;T<=1;T+=1)for(let R=-1;R<=1;R+=1){if(!R&&!T)continue;let z=C+R,D=y+T;if(this.isBlocked(z,D)||R&&T&&(this.isBlocked(C+R,y)||this.isBlocked(C,y+T)))continue;let W=D*this.columns+z,U=d[w]+(R&&T?Math.SQRT2:1);U<d[W]&&(d[W]=U,u[W]=w,g[W]=U+x(W),p.push(W))}}if(u[c]===-1&&c!==l)return[t];let m=[];for(let E=c;E!==-1&&E!==l;E=u[E])m.push(this.center(E%this.columns,Math.floor(E/this.columns)));m.reverse();let f=[...m,t],v=[],A=e,S=0;for(;S<f.length;){let E=S;for(let w=f.length-1;w>S;w-=1)if(this.clear(A,f[w])){E=w;break}A=f[E],v.push(A),S=E+1}return v}};var bt={x:0,z:-2.3,width:3.4},oi={x:-3.6,z:2.6},Os={z:-1,length:3.2},Bs={x:4.6,z:4.4},pr={x:bt.x,z:bt.z-.75,face:{x:bt.x,z:6},sit:!0},v_=n=>({x:bt.x-1+n*1,z:bt.z+.85,face:{x:bt.x-1+n*1,z:-9},sit:!1}),M_=n=>({x:oi.x-1.1+n*.75,z:oi.z-.1,face:{x:oi.x-1.1+n*.75,z:-9},sit:!0}),r0=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=si(r),o=qi("stone",r,Xe,2.4);e.add(o.mesh);let l=new lt;ca(l,r,{wall:r?"#4b5163":"#f3efe8",low:r?"#40465a":"#e5ddd0"},{x:3.2,width:3.2}),l.add(_(bt.width,1.05,.5,.04),a.wood,{x:bt.x,y:.525,z:bt.z+.1},"satin"),l.add(_(bt.width+.1,.05,.62,.015),a.deskTop,{x:bt.x,y:1.07,z:bt.z+.1},"satin"),l.add(_(bt.width-.2,.7,.04),a.woodLight,{x:bt.x,y:.45,z:bt.z+.37},"satin",!1),l.add(_(.64,.4,.035,.014),"#1d2027",{x:bt.x+.6,y:1.32,z:bt.z},"satin"),l.add(_(.5,.04,.35,.01),a.metal,{x:bt.x-1.2,y:1.11,z:bt.z+.1},"metal"),l.add(_(.46,.07,.44,.03),a.seat,{x:pr.x,y:.29,z:pr.z},"matte"),l.add(_(.44,.46,.06,.03),a.chair,{x:pr.x,y:.62,z:pr.z-.23},"matte"),l.add(k(.025,.025,.2,10),"#5d6470",{x:pr.x,y:.16,z:pr.z},"metal"),l.add(_(2,.5,.05,.02),r?"#2b2f38":"#e9e4dc",{x:bt.x-.4,y:1.95,z:Xe.z0+.03},"satin",!1),l.add(_(1.8,.08,.02),i.accent,{x:bt.x-.4,y:1.95,z:Xe.z0+.06},"glow",!1),l.add(_(.04,1.3,Os.length+.08,.012),"#aeb5bf",{x:Xe.x0+.04,y:1.55,z:Os.z},"metal",!1),l.add(_(.02,1.2,Os.length),r?"#26303a":"#fcfcfa",{x:Xe.x0+.07,y:1.55,z:Os.z},"satin",!1),l.add(_(3.2,.08,.5,.03),a.seat,{x:oi.x,y:.45,z:oi.z},"matte"),l.add(_(3.2,.5,.08,.03),a.seat,{x:oi.x,y:.72,z:oi.z+.24},"matte");for(let f of[-1.45,0,1.45])l.add(_(.06,.45,.4),a.metal,{x:oi.x+f,y:.22,z:oi.z},"metal",!1);l.add(_(.08,2.3,.08),a.metal,{x:Bs.x-.8,y:1.15,z:Bs.z},"metal"),l.add(_(.08,2.3,.08),a.metal,{x:Bs.x+.8,y:1.15,z:Bs.z},"metal"),l.add(_(1.68,.1,.1),a.metal,{x:Bs.x,y:2.3,z:Bs.z},"metal"),ds(l,r,-5.4,4,!0),ds(l,r,1.9,-3.9),e.add(bn(l,t));let c=new It({color:"#0e1420",emissive:a.dim,emissiveIntensity:.35,roughness:.3}),d=new Ve(_(.58,.34,.008),c);d.userData.shared=!0,d.position.set(bt.x+.6,1.32,bt.z-.02),d.rotation.y=Math.PI,e.add(d);let u=new ut;e.add(u);let h=new Ve(new yt(bt.width,1.1,.6),new zt({visible:!1}));h.position.set(bt.x,.55,bt.z+.1),e.add(h),n.pickable(h,"route:settings");let p=new Ve(new yt(.1,1.3,Os.length),new zt({visible:!1}));p.position.set(Xe.x0+.06,1.55,Os.z),e.add(p),n.pickable(p,"route:settings");let g=-1,x=!1,m=!1;return{frame:{min:{x:Xe.x0,y:0,z:Xe.z0},max:{x:Xe.x1,y:2.5,z:Xe.z1},polar:.98,azimuth:.62},lamps:[{x:0,y:2.2,z:-1.6},{x:-3.6,y:2.2,z:2.2},{x:3.2,y:2.2,z:2}],floor:{grid:new pi([{x0:bt.x-bt.width/2,x1:bt.x+bt.width/2,z0:bt.z-.2,z1:bt.z+.4},{x0:oi.x-1.6,x1:oi.x+1.6,z0:oi.z,z1:oi.z+.3}]),door:{x:Bs.x,z:Bs.z-.2}},update({model:f,t:v}){x=f.enabled,m=f.error;let A=[];f.enabled&&A.push({id:"reception",name:v("places.desk.receptionist"),state:f.error?"failed":f.pairing?"waiting":f.outgoing>0?"working":"idle",stateLabel:f.error?v("places.desk.error"):f.pairing?v("places.desk.pairing"):f.outgoing>0?v("places.desk.sending",{count:f.outgoing}):f.running?v("places.desk.open"):v("places.desk.starting"),look:Yi("legal"),place:pr,action:f.error?"slump":f.pairing?"raise":f.outgoing>0?"talk":"rest",...f.pairing?{bubble:"\u2026"}:f.error?{bubble:"!"}:{},pick:"route:settings"});let S=0,E=0;for(let C of f.phones){if(!C.online&&!C.recent)continue;let y=C.recent!==null&&S<3;A.push({id:`phone-${C.id}`,name:C.name,state:y?"working":"idle",stateLabel:v(y?`places.desk.action.${C.recent}`:"places.desk.waiting"),look:Yi(`phone:${C.id}`),place:y?v_(S++):M_(E++%4),action:y?"talk":"rest",pick:"route:settings"})}if(g!==Math.min(4,f.outgoing)){g=Math.min(4,f.outgoing);for(let y of[...u.children])y.removeFromParent(),kn(y);let C=new lt;for(let y=0;y<g;y+=1)C.add(_(.3,.14,.22,.015),"#c9a47a",{x:bt.x-1.2+y%2*.05,y:1.2+y*.15,z:bt.z+.1,ry:y*.3},"matte"),C.add(_(.31,.02,.05),i.accent,{x:bt.x-1.2+y%2*.05,y:1.2+y*.15+.07,z:bt.z+.1,ry:y*.3},"satin",!1);g>0&&u.add(bn(C,t))}let w={};return f.phones.slice(0,6).forEach((C,y)=>{w[`badge-${C.id}`]={at:{x:Xe.x0+.1,y:2.05-y*.2,z:Os.z},title:C.name,detail:C.online?v("places.desk.online"):v("places.desk.offline"),...C.online?{tone:"busy"}:{},pick:"route:settings"}}),f.phones.length===0&&(w.none={at:{x:Xe.x0+.1,y:1.7,z:Os.z},title:v("places.desk.noPhones"),pick:"route:settings"}),f.enabled||(w.closed={at:{x:bt.x,y:1.5,z:bt.z},title:v("places.desk.closed"),detail:v("places.desk.closedHint"),pick:"route:settings"}),{people:A,labels:w}},tick(f){return c.emissive.set(m?"#8a2b24":x?r?"#3d7bd9":"#4b8fe6":a.dim),c.emissiveIntensity=x?.75+(s?0:Math.sin(f*2)*.05):.2,!1},dispose(){o.dispose();for(let f of[...e.children])kn(f);c.dispose();for(let f of[h,p])f.material.dispose()}}};var mi=n=>({x:-4.2+n%4*2.8,z:n<4?-1.5:1.6}),Ri={x:-2.4,y:1.75},uo={x:2.2,width:3.2},b_=n=>{let{x:e,z:t}=mi(n);return{x:e,z:t-.75,face:{x:e,z:t+2},sit:!0}},S_=n=>{let{x:e,z:t}=mi(n);return{x:e+.85,z:t-.6,face:{x:Ri.x,z:-9},sit:!1}},E_={running:"type",soon:"rest",idle:"rest",failed:"slump",done:"rest",off:"rest"},a0=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=si(r),o=qi("carpet",r,Xe,2);e.add(o.mesh);let l=new lt;ca(l,r),l.add(k(.55,.55,.05,40),"#fbfaf7",{x:Ri.x,y:Ri.y,z:Xe.z0+.05,rx:Math.PI/2},"satin",!1),l.add(tt(.55,.04,Math.PI*2,6,40),"#3b3b40",{x:Ri.x,y:Ri.y,z:Xe.z0+.07},"metal",!1);for(let f=0;f<12;f+=1){let v=f/12*Math.PI*2;l.add(_(.03,f%3===0?.1:.06,.01),"#3b3b40",{x:Ri.x+Math.sin(v)*.44,y:Ri.y+Math.cos(v)*.44,z:Xe.z0+.08,rz:-v},"matte",!1)}l.add(_(uo.width+.08,1.3,.04,.012),"#aeb5bf",{x:uo.x,y:1.65,z:Xe.z0+.03},"metal",!1),l.add(_(uo.width,1.2,.02),r?"#26303a":"#fcfcfa",{x:uo.x,y:1.65,z:Xe.z0+.055},"satin",!1);let c=Array.from({length:8},(f,v)=>Mc(l,r,mi(v).x,mi(v).z));l.add(_(1.2,.85,.5,.02),a.wood,{x:-5,y:.42,z:3.9},"satin"),l.add(_(.3,.36,.26,.03),"#2b2e36",{x:-5.2,y:1.03,z:3.9},"metal");for(let f of[.1,.25])l.add(k(.045,.04,.1,14),"#fbfaf7",{x:-5+f,y:.9,z:3.9},"satin",!1);ds(l,r,5.4,3.9,!0),ds(l,r,5.5,-4),e.add(bn(l,t));let d=new It({color:"#25252a",roughness:.5}),u=new yt(.05,.3,.015).translate(0,.13,0),h=new yt(.035,.45,.015).translate(0,.2,0),p=new Ve(u,d),g=new Ve(h,d);p.position.set(Ri.x,Ri.y,Xe.z0+.1),g.position.set(Ri.x,Ri.y,Xe.z0+.11),e.add(p,g);let x=c.map(f=>{let v=new It({color:"#0e1420",emissive:a.dim,emissiveIntensity:.3,roughness:.3}),A=new Ve(_(.58,.34,.008),v);return A.userData.shared=!0,A.position.copy(f),e.add(A),v});for(let f=0;f<8;f+=1){let v=new Ve(new yt(1.2,1.1,1.5),new zt({visible:!1}));v.position.set(mi(f).x,.55,mi(f).z-.35),e.add(v),n.pickable(v,"route:schedules")}let m=[];return{frame:{min:{x:Xe.x0,y:0,z:Xe.z0},max:{x:Xe.x1,y:2.4,z:Xe.z1},polar:.98,azimuth:.62},lamps:[{x:-2.8,y:2.2,z:-1.6},{x:2.8,y:2.2,z:-1.6},{x:-2.8,y:2.2,z:1.6},{x:2.8,y:2.2,z:1.6}],floor:{grid:new pi([...Array.from({length:8},(f,v)=>({x0:mi(v).x-.6,x1:mi(v).x+.6,z0:mi(v).z-.35,z1:mi(v).z+.35})),{x0:-5.6,x1:-4.4,z0:3.65,z1:4.15}]),door:{x:5.2,z:4.2}},update({model:f,t:v}){m=f.officers;let A=m.flatMap((E,w)=>E.state==="off"?[]:[{id:E.id,name:E.title||v("places.duty.untitled"),state:E.state==="running"?"working":E.state==="failed"?"failed":E.state==="done"?"done":E.state==="soon"?"waiting":"idle",stateLabel:v(`places.duty.state.${E.state}`),look:Yi(`schedule:${E.id}`),place:E.state==="soon"?S_(w):b_(w),action:E_[E.state],...E.state==="failed"?{bubble:"!"}:E.state==="done"?{bubble:"\u2713"}:{},pick:"route:schedules"}]),S={};return m.forEach((E,w)=>{E.state==="off"&&(S[`off-${E.id}`]={at:{x:mi(w).x,y:1.3,z:mi(w).z},title:E.title||v("places.duty.untitled"),detail:v("places.duty.state.off"),pick:"route:schedules"})}),f.upcoming.slice(0,4).forEach((E,w)=>{let C=new Date(E.at),y=Number.isNaN(C.getTime())?E.at:C.toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});S[`next-${E.id}`]={at:{x:uo.x,y:2.15-w*.28,z:Xe.z0+.1},title:y,detail:E.title,pick:"route:schedules"}}),m.length===0&&(S.empty={at:{x:0,y:1.3,z:0},title:v("places.duty.empty"),pick:"route:schedules"}),f.more>0&&(S.more={at:{x:4.6,y:1,z:3.2},title:v("places.duty.more",{count:f.more})}),{people:A,labels:S}},tick(f){let v=new Date;return g.rotation.z=-((v.getMinutes()+v.getSeconds()/60)/60)*Math.PI*2,p.rotation.z=-((v.getHours()%12+v.getMinutes()/60)/12)*Math.PI*2,x.forEach((A,S)=>{let E=m[S],w=E?.state==="running";A.emissive.set(w?r?"#3d7bd9":"#4b8fe6":E?.state==="failed"?"#8a2b24":a.dim),A.emissiveIntensity=w?.9+(s?0:Math.sin(f*7+S)*.08):E&&E.state!=="off"?.45:.15}),!1},dispose(){o.dispose();for(let f of[...e.children])kn(f);d.dispose();for(let f of x)f.dispose();e.traverse(f=>{f instanceof Ve&&f.material instanceof zt&&!f.material.visible&&f.material.dispose()})}}};var Ki=1.9,Hn=2.2,mr=.42,Mh=4,wc=.52,bh=[2,1,3,0],Ji=n=>-4.6+n*2.3,Ci=Xe.z0+mr/2+.04,Zt={x:Xe.x0+.24,z0:-2.6,z1:.6},gi=[{x:-1.3,z:.9},{x:2.1,z:.9}],Pi={x:3.9,z:3.3},mn={x:1.9,z:3.5},zi={x:5.3,z:1.6},Sh={pdf:"#b5523b",word:"#3d6fa5",sheet:"#4f8a5b",slides:"#e0a13a",web:"#7b5ea7",text:"#c06c84",image:"#2f4858",other:"#8a8d3b"},l0=n=>({x:Ji(n),z:Ci+.85,face:{x:Ji(n),z:-9},sit:!1}),c0={x:Zt.x+.75,z:(Zt.z0+Zt.z1)/2,face:{x:-9,z:(Zt.z0+Zt.z1)/2},sit:!1},w_={x:gi[0].x-.5,z:gi[0].z-.72,face:{x:gi[0].x-.5,z:5},sit:!0},T_={x:Pi.x,z:Pi.z-.75,face:{x:Pi.x,z:6},sit:!0},A_={x:mn.x,z:mn.z-.65,face:{x:mn.x,z:6},sit:!1},R_={x:zi.x-.7,z:zi.z,face:{x:9,z:zi.z},sit:!1},d0=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=si(r),o=qi("wood",r,Xe,3);e.add(o.mesh);let l=new lt;ca(l,r,{wall:r?"#4a4f5f":"#efe6d8",low:r?"#3f4454":"#e2d5c2"});for(let N=0;N<5;N+=1){let q=Ji(N);for(let Q of[-1,1])l.add(_(.05,Hn,mr,.01),a.wood,{x:q+Q*(Ki/2),y:Hn/2,z:Ci},"satin");l.add(_(Ki,Hn,.03),a.woodLight,{x:q,y:Hn/2,z:Ci-mr/2+.015},"matte",!1);for(let Q=0;Q<=Mh;Q+=1)l.add(_(Ki,.035,mr,.008),a.wood,{x:q,y:.06+Q*wc,z:Ci},"satin");l.add(_(Ki+.1,.08,mr+.06,.02),a.wood,{x:q,y:Hn+.04,z:Ci},"satin")}let c=Zt.z1-Zt.z0;for(let N of[Zt.z0,Zt.z1])l.add(_(.42,Hn,.05,.01),a.wood,{x:Zt.x,y:Hn/2,z:N},"satin");for(let N=0;N<=Mh;N+=1)l.add(_(.42,.035,c,.008),a.wood,{x:Zt.x,y:.06+N*wc,z:(Zt.z0+Zt.z1)/2},"satin");for(let N of gi){l.add(_(2.4,.06,.95,.02),a.wood,{x:N.x,y:.72,z:N.z},"satin");for(let[q,Q]of[[-1.1,-.38],[1.1,-.38],[-1.1,.38],[1.1,.38]])l.add(_(.07,.7,.07),a.woodLight,{x:N.x+q,y:.35,z:N.z+Q},"satin");for(let q of[-.5,.5]){for(let Q of[-1,1]){let se=N.z+Q*.72;l.add(_(.42,.06,.4,.02),a.seat,{x:N.x+q,y:.46,z:se},"matte"),l.add(_(.42,.42,.05,.02),a.wood,{x:N.x+q,y:.7,z:se+Q*.2},"satin");for(let[J,O]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]])l.add(_(.035,.44,.035),a.woodLight,{x:N.x+q+J,y:.22,z:se+O},"satin",!1)}l.add(k(.06,.07,.02,12),"#b08d3c",{x:N.x+q,y:.76,z:N.z},"metal",!1),l.add(k(.012,.012,.26,6),"#b08d3c",{x:N.x+q,y:.88,z:N.z},"metal",!1),l.add(_(.3,.07,.12,.03),"#2f6b48",{x:N.x+q,y:1.02,z:N.z},r?"glow":"satin",!1)}}let d=Mc(l,r,Pi.x,Pi.z,1.8);l.add(_(.9,.05,.5,.01),a.metal,{x:mn.x,y:.75,z:mn.z},"metal"),l.add(_(.9,.05,.5,.01),a.metal,{x:mn.x,y:.35,z:mn.z},"metal");for(let[N,q]of[[-.42,-.22],[.42,-.22],[-.42,.22],[.42,.22]])l.add(_(.03,.75,.03),a.metal,{x:mn.x+N,y:.42,z:mn.z+q},"metal",!1),l.add(k(.04,.04,.03,10),"#2a2d35",{x:mn.x+N,y:.04,z:mn.z+q,rz:Math.PI/2},"satin",!1);l.add(_(.7,.9,.6,.03),r?"#c9ccd2":"#eef0f3",{x:zi.x,y:.45,z:zi.z},"satin"),l.add(_(.62,.04,.5,.01),"#3a3f4b",{x:zi.x,y:.92,z:zi.z},"satin",!1),ds(l,r,-5.4,4,!0),ds(l,r,5.5,-2.9),e.add(bn(l,t));let u=430,h=new It({roughness:.8}),p=new Si(new yt(1,1,1),h,u);p.castShadow=!0,p.count=0,e.add(p);let g=new zt({color:i.accent,toneMapped:!1}),x=new Si(new yt(1,1,1),g,360);x.count=0,e.add(x);let m=new ut;e.add(m);let f=new ki("#ffd9a0",0,3,1.6);f.position.set(gi[0].x-.5,1.2,gi[0].z),e.add(f);let v=new It({color:"#0e1420",emissive:a.dim,emissiveIntensity:.4,roughness:.3}),A=new Ve(_(.58,.34,.008),v);A.userData.shared=!0,A.position.copy(d),e.add(A);for(let N=0;N<5;N+=1){let q=new Ve(new yt(Ki,Hn,mr),new zt({visible:!1}));q.position.set(Ji(N),Hn/2,Ci),e.add(q),n.pickable(q,"route:knowledge")}let S=new Ve(new yt(.42,Hn,c),new zt({visible:!1}));S.position.set(Zt.x,Hn/2,(Zt.z0+Zt.z1)/2),e.add(S),n.pickable(S,"route:workspace");let E=new wt,w=new je,C=new ln,y=new Xn,T=(N,q,Q,se,J,O,Y,j,oe=0)=>{C.setFromEuler(y.set(0,0,oe)),E.compose(new F(q,Q,se),C,new F(J,O,Y)),p.setMatrixAt(N,E),p.setColorAt(N,w.set(j))},R=N=>.045+Math.min(.06,Math.log2(1+N.size)*.008),z=N=>{let q=0,Q=0;N.cases.forEach((O,Y)=>{let j=0,oe=bh[0],Ae=Ji(Y)-Ki/2+.08;for(let we of O.books){let ye=R(we);if(Ae+ye>Ji(Y)+Ki/2-.06){if(j+=1,j>=bh.length)break;oe=bh[j],Ae=Ji(Y)-Ki/2+.08}let ee=.36+xh(we.id)*.1,ie=.08+oe*wc+ee/2,_e=we.cited?.08:0;T(q++,Ae+ye/2,ie,Ci+.02+_e,ye,ee,.24,Sh[we.kind]),we.cited&&(E.compose(new F(Ae+ye/2,ie+ee/2+.03,Ci+.14+_e),C.identity(),new F(Math.max(.012,ye*.4),.08,.01)),x.setMatrixAt(Q++,E)),Ae+=ye+.006}});let se=Mh-1,J=Zt.z0+.06;for(let O of N.papers.books){if(J+.03>Zt.z1-.06&&(se-=1,J=Zt.z0+.06,se<0))break;T(q++,Zt.x+.04,.08+se*wc+.15,J+.012,.25,.3,.024,xh(O.id)>.5?"#e8e2d2":"#d9cdb4"),J+=.03}return N.cart.forEach((O,Y)=>{let j=O.state==="failed",oe=mn.x-.36+Y%5*.17,Ae=Y<5?.79:.39;T(q++,oe,Ae+(j?.02:.13),mn.z,j?.24:.05,j?.04:.26,j?.18:.2,j?"#8a8f98":new je(Sh[O.kind]).lerp(new je("#ffffff"),.35).getStyle())}),p.count=q,x.count=Q,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),x.instanceMatrix.needsUpdate=!0,Q},D=!1,W=!1,U=0;return{frame:{min:{x:Xe.x0,y:0,z:Xe.z0},max:{x:Xe.x1,y:Hn+.2,z:Xe.z1},polar:.98,azimuth:.62},lamps:[{x:-2.3,y:2.2,z:-2.6},{x:2.3,y:2.2,z:-2.6},{x:.4,y:2,z:1},{x:3.9,y:1.9,z:3}],floor:{grid:new pi([...Array.from({length:5},(N,q)=>({x0:Ji(q)-Ki/2,x1:Ji(q)+Ki/2,z0:Xe.z0,z1:Ci+mr/2})),{x0:Xe.x0,x1:Zt.x+.21,z0:Zt.z0,z1:Zt.z1},...gi.map(N=>({x0:N.x-1.2,x1:N.x+1.2,z0:N.z-.48,z1:N.z+.48})),{x0:Pi.x-.9,x1:Pi.x+.9,z0:Pi.z-.35,z1:Pi.z+.35},{x0:mn.x-.45,x1:mn.x+.45,z0:mn.z-.25,z1:mn.z+.25},{x0:zi.x-.35,x1:zi.x+.35,z0:zi.z-.3,z1:zi.z+.3}]),door:{x:5.4,z:4.2}},update({model:N,t:q,lead:Q,visitors:se=[]}){z(N);let J=[],{librarian:O}=N,Y=N.cases.findIndex(ye=>ye.id===O.caseId),j=O.state==="searching"?l0(Math.max(0,Y)):O.state==="papers"?c0:O.state==="reading"?w_:O.state==="adding"?A_:T_;J.push({id:"librarian",name:Q,state:O.state==="idle"?"idle":"working",stateLabel:q(`places.library.librarian.${O.state}`),look:Yi("lead"),place:j,action:O.state==="searching"||O.state==="papers"?"read":O.state==="reading"?"paper":O.state==="adding"?"operate":"rest",pick:"agent"}),N.clerk&&J.push({id:"clerk",name:q("places.library.clerk"),state:"working",stateLabel:q("places.library.reading",{count:N.cart.filter(ye=>ye.state!=="failed").length}),look:Yi("teacher"),place:R_,action:"operate",pick:"route:knowledge"});let Ae=[...Array.from({length:5},(ye,ee)=>[l0(ee),"read"]),[c0,"read"],...[-.5,.5].map(ye=>[{x:gi[1].x+ye,z:gi[1].z-.72,face:{x:gi[1].x+ye,z:5},sit:!0},"paper"])].filter(([ye])=>ye.x!==j.x||ye.z!==j.z);if(se.slice(0,Ae.length).forEach((ye,ee)=>{let[ie,_e]=Ae[ee];J.push({id:ye.id,name:ye.name,state:"working",stateLabel:ye.stateLabel,look:ye.look,place:ie,action:_e,pick:ye.pick})}),D=O.state==="reading",W=O.state!=="idle",U!==(D?Math.min(6,O.cited):0)){U=D?Math.min(6,O.cited):0;for(let ee of[...m.children])ee.removeFromParent(),kn(ee);let ye=new lt;for(let ee=0;ee<U;ee+=1)ye.add(_(.24,.05,.3,.008),Object.values(Sh)[ee%8],{x:gi[0].x-.05,y:.775+ee*.052,z:gi[0].z-.1,ry:ee%3*.12},"matte");U>0&&m.add(bn(ye,t))}let we={};if(N.cases.forEach((ye,ee)=>{we[`case-${ye.id}`]={at:{x:Ji(ee),y:Hn+.25,z:Ci},title:ye.name,detail:q("places.library.documents",{count:ye.total}),...O.caseId===ye.id&&O.state!=="idle"?{tone:"busy"}:{},pick:"route:knowledge"}}),N.cases.length===0&&(we.empty={at:{x:0,y:Hn+.25,z:Ci},title:q("places.library.empty"),pick:"route:knowledge"}),N.papers.total>0&&(we.papers={at:{x:Zt.x,y:Hn+.25,z:(Zt.z0+Zt.z1)/2},title:q("places.library.papers"),detail:q("places.library.paperCount",{count:N.papers.total}),pick:"route:workspace"}),N.cart.length>0){let ye=N.cart.filter(ee=>ee.state==="failed").length;we.cart={at:{x:mn.x,y:1.1,z:mn.z},title:q("places.library.cart"),detail:ye>0?q("places.library.failed",{count:ye}):q("places.library.reading",{count:N.cart.length}),tone:ye>0?"alert":"busy",pick:"route:knowledge"}}return N.enabled||(we.off={at:{x:Pi.x,y:1.4,z:Pi.z},title:q("places.library.off"),tone:"alert",pick:"route:knowledge"}),{people:J,labels:we}},tick(N){return f.intensity+=((D?r?5:2:0)-f.intensity)*(s?1:.08),v.emissive.set(W?r?"#3d7bd9":"#4b8fe6":a.dim),v.emissiveIntensity=W?.9+(s?0:Math.sin(N*5)*.08):.35,!1},dispose(){o.dispose();for(let N of[...e.children])N!==p&&N!==x&&kn(N);p.geometry.dispose(),x.geometry.dispose(),h.dispose(),g.dispose(),v.dispose(),f.dispose(),e.traverse(N=>{N instanceof Ve&&N.material instanceof zt&&!N.material.visible&&N.material.dispose()})}}};var fa={x0:-3.5,x1:4.1,z0:-2.7,z1:3.9},Tc=4,Ac=.24,Hs=.36,fo=.26,en={x:-4.85,z:-3.55},Dn={x:4.9,z:-3.55},ks={x:5.2,z:4.2},Eh=4.6,P_={code:"#5b7db1",web:"#7b5ea7",doc:"#e3dccb",data:"#4f8a5b",config:"#9aa1ab",asset:"#c06c84",other:"#b8a48c"},wh={x:en.x+1.35,z:en.z+.5,face:{x:0,z:2},sit:!1};function z_(n){let e=n>Tc?2:1,t=Math.min(Tc,Math.max(1,n)),i=(fa.x1-fa.x0-Ac*(t-1))/t,s=(fa.z1-fa.z0-Ac*(e-1))/e;return Array.from({length:n},(r,a)=>{let o=a%Tc,l=Math.floor(a/Tc),c=fa.x0+o*(i+Ac),d=fa.z0+l*(s+Ac);return{x0:c,x1:c+i,z0:d,z1:d+s,columns:Math.max(1,Math.floor((i-.1)/Hs))}})}var h0=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=si(r),o=qi("dirt",r,Xe,3);e.add(o.mesh);let l=new lt;l.add(_(Xe.x1-Xe.x0+.1,.12,Xe.z1-Xe.z0+.1),a.skirt,{y:-.3},"matte",!1);let c=r?"#8a93a3":"#9aa1ab";for(let j=Xe.x0;j<=Xe.x1+.01;j+=1.2)l.add(k(.04,.04,1.3,8),c,{x:j,y:.65,z:Xe.z0+.05},"metal");for(let j=Xe.z0;j<=Xe.z1+.01;j+=1.2)l.add(k(.04,.04,1.3,8),c,{x:Xe.x0+.05,y:.65,z:j},"metal");l.add(_(Xe.x1-Xe.x0,1.1,.02),r?"#3c4c5e":"#7d97b0",{y:.65,z:Xe.z0+.05},"glass",!1),l.add(_(.02,1.1,Xe.z1-Xe.z0),r?"#3c4c5e":"#7d97b0",{x:Xe.x0+.05,y:.65},"glass",!1);let d=r?"#c9a43a":"#e8c547";l.add(_(2.1,1.25,1.2,.03),d,{x:en.x,y:.8,z:en.z},"satin"),l.add(_(2.2,.08,1.3,.02),a.trim,{x:en.x,y:1.46,z:en.z},"satin");for(let j of[-.85,.85])l.add(_(.3,.18,1),"#7a7a7a",{x:en.x+j,y:.09,z:en.z},"matte");l.add(_(.7,.45,.02),a.sky,{x:en.x-.35,y:.95,z:en.z+.61},"glow",!1),l.add(_(.4,.95,.02),"#5d6470",{x:en.x+.6,y:.66,z:en.z+.61},"satin",!1),l.add(_(.5,.08,.3),"#7a7a7a",{x:en.x+.6,y:.1,z:en.z+.78},"matte"),l.add(_(.9,.3,.9,.02),"#7a7a7a",{x:Dn.x,y:.15,z:Dn.z},"matte");for(let j=.3;j<Eh;j+=.45){for(let[oe,Ae]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])l.add(_(.04,.46,.04),"#e0a13a",{x:Dn.x+oe,y:j+.22,z:Dn.z+Ae},"metal",!1);l.add(_(.4,.03,.4),"#e0a13a",{x:Dn.x,y:j,z:Dn.z},"metal",!1)}e.add(bn(l,t));let u=new ut;u.position.set(Dn.x,Eh,Dn.z);let h=new lt;h.add(_(7.2,.18,.22),"#e0a13a",{x:-2.8},"metal"),h.add(_(1.4,.3,.5,.03),"#6b7280",{x:1.2,y:-.1},"metal"),h.add(_(.7,.55,.55,.03),r?"#c9ccd2":"#eef0f3",{x:.2,y:-.4},"satin"),u.add(bn(h,t));let p=new ut,g=new lt;g.add(k(.008,.008,1,4),"#2a2d35",{y:-.5},"metal",!1),p.add(bn(g,t)),u.add(p);let x=new ut,m=new lt;m.add(_(.1,.12,.1,.02),"#2a2d35",{},"metal"),x.add(bn(m,t)),u.add(x),e.add(u);let f=240,v=new It({roughness:.7}),A=new Si(new yt(1,1,1).translate(0,.5,0),v,f);A.castShadow=!0,A.receiveShadow=!0,A.count=0,e.add(A);let S=new It({color:"#f08a24",transparent:!0,opacity:.38,roughness:.6,depthWrite:!1}),E=new Si(new yt(1,1,1).translate(0,.5,0),S,f);E.count=0,e.add(E);let w=new ut;e.add(w);let C=new ut;e.add(C);let y=new zt({color:"#ff3b30",toneMapped:!1}),T=new Ve(_(.12,.12,.12,.03),y);T.userData.shared=!0,T.position.set(en.x-.85,1.6,en.z+.4),e.add(T);let R=[];n.pickable(A,j=>R[j]?`file:${R[j].path}`:void 0);let z=new Ve(new yt(2.1,1.5,1.2),new zt({visible:!1}));z.position.set(en.x,.8,en.z),e.add(z),n.pickable(z,"route:changes");let D=new wt,W=new je,U=new Map,N=null,q=.4,Q=!1,se="",J="",O=j=>{let oe=z_(Math.min(8,j.districts.length)),Ae=oe.map(ie=>`${ie.x0.toFixed(2)},${ie.z0.toFixed(2)}`).join("|");if(Ae!==se){se=Ae;for(let _e of[...w.children])_e.removeFromParent(),kn(_e);let ie=new lt;for(let _e of oe)ie.add(_(_e.x1-_e.x0,.04,_e.z1-_e.z0,.01),r?"#4a4f5a":"#d6d2c8",{x:(_e.x0+_e.x1)/2,y:.02,z:(_e.z0+_e.z1)/2},"matte",!1);oe.length>0&&w.add(bn(ie,t))}let we=0,ye=0;R=[],U.clear(),N=null;let ee={};return j.districts.forEach((ie,_e)=>{let Le=oe[_e];if(!Le)return;let Re=Math.max(1,Math.floor((Le.z1-Le.z0-.1)/Hs)),$e=Math.min(Le.columns,Math.max(1,Math.ceil(ie.buildings.length/Re),Math.ceil(Math.sqrt(ie.buildings.length*(Le.x1-Le.x0)/(Le.z1-Le.z0))))),Pt=Math.min(Re,Math.ceil(ie.buildings.length/$e)),et=Le.x0+(Le.x1-Le.x0-$e*Hs)/2,ot=Le.z0+(Le.z1-Le.z0-Pt*Hs)/2;ie.buildings.forEach((dt,it)=>{let At=it%$e,Xt=Math.floor(it/$e),Wt=et+Hs/2+At*Hs,St=ot+Hs/2+Xt*Hs;if(St+fo/2>Le.z1||we>=f)return;let Rt=.12+dt.height*1.5;D.compose(new F(Wt,.04,St),new ln,new F(fo,Rt,fo)),A.setMatrixAt(we,D),A.setColorAt(we,W.set(dt.editing?i.accent:P_[dt.kind])),R[we]=dt,we+=1,U.set(dt.path,new F(Wt,Rt,St)),dt.editing&&(N=new F(Wt,Rt,St)),(dt.changed||dt.conflict||dt.editing)&&(D.compose(new F(Wt,.04,St),new ln,new F(fo+.07,Rt+.12,fo+.07)),E.setMatrixAt(ye,D),E.setColorAt(ye,W.set(dt.conflict?"#e5534b":"#ffffff")),ye+=1)}),ee[`district-${ie.name}`]={at:{x:(Le.x0+Le.x1)/2,y:.5,z:Le.z1},title:ie.name==="."?j.folder??".":ie.name,detail:String(ie.total)}}),A.count=we,E.count=ye,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),ee},Y=j=>{if(C.children.length===j)return;for(let Ae of[...C.children])Ae.removeFromParent(),kn(Ae);let oe=new lt;for(let Ae=0;Ae<j;Ae+=1){let we=ks.z-.9-Ae*1.25;oe.add(_(.75,.6,1,.04),"#f2f2f2",{x:ks.x,y:.45,z:we},"satin"),oe.add(_(.7,.5,.42,.05),"#3f88c5",{x:ks.x,y:.4,z:we+.72},"satin"),oe.add(_(.6,.18,.02),a.sky,{x:ks.x,y:.52,z:we+.94},"glow",!1);for(let[ye,ee]of[[-.38,-.3],[.38,-.3],[-.38,.7],[.38,.7]])oe.add(k(.12,.12,.08,12),"#1d2027",{x:ks.x+ye,y:.12,z:we+ee,rz:Math.PI/2},"satin")}j>0&&C.add(bn(oe,t))};return{frame:{min:{x:Xe.x0,y:0,z:Xe.z0},max:{x:Xe.x1,y:2.2,z:Xe.z1},polar:.92,azimuth:.62},lamps:[{x:-4.5,y:3,z:-3,colour:"#fff1d6"},{x:2,y:3,z:-3.6,colour:"#fff1d6"},{x:.5,y:3,z:2.5,colour:"#fff1d6"}],floor:{grid:new pi([{x0:en.x-1.05,x1:en.x+1.05,z0:en.z-.6,z1:en.z+.6},{x0:Dn.x-.45,x1:Dn.x+.45,z0:Dn.z-.45,z1:Dn.z+.45}]),door:ks},update({model:j,t:oe,lead:Ae,visitors:we=[]}){J=oe("places.site.uncommitted");let ye=O(j);Y(Math.min(3,j.ahead)),Q=j.checks.failed.length>0;let ee=N,ie=ee&&j.worker.state==="editing"?{x:ee.x-.32,z:ee.z+.32,face:{x:ee.x,z:ee.z},sit:!1}:wh,_e=[{id:"worker",name:Ae,state:j.worker.state==="idle"?"idle":"working",stateLabel:oe(`places.site.worker.${j.worker.state}`),look:{...Yi("lead"),accessory:"helmet"},place:ie,action:j.worker.state==="editing"||j.worker.state==="testing"?"operate":j.worker.state==="reading"?"paper":j.worker.state==="thinking"?"think":"rest",pick:"agent"}],Le=[...U.values()];return we.forEach((Re,$e)=>{let Pt=Le.length>0?Le[($e*7+3)%Le.length]:new F(wh.x+.6*($e+1),0,wh.z+.4);_e.push({id:Re.id,name:Re.name,state:"working",stateLabel:Re.stateLabel,look:{...Re.look,accessory:"helmet"},place:{x:Pt.x+.3,z:Pt.z+.3,face:{x:Pt.x,z:Pt.z},sit:!1},action:"operate",pick:Re.pick})}),ye.office={at:{x:en.x,y:1.75,z:en.z},title:j.branch??oe("places.site.noGit"),detail:j.checks.running?oe("places.site.checking"):j.checks.failed.length>0?oe("places.site.checksFailed",{names:j.checks.failed.slice(0,3).join(", ")}):j.changed>0?oe("places.site.changed",{count:j.changed}):oe("places.site.clean"),...j.checks.failed.length>0?{tone:"alert"}:j.checks.running||j.worker.state!=="idle"?{tone:"busy"}:{},pick:"route:changes"},j.ahead>0&&(ye.gate={at:{x:ks.x,y:1,z:ks.z-1.2},title:oe("places.site.unpushed",{count:j.ahead}),pick:"route:changes"}),j.files===0&&(ye.empty={at:{x:.3,y:.6,z:.6},title:oe("places.site.empty")}),{people:_e,labels:ye}},tick(j,oe){let Ae=N,ye=(Ae?Math.atan2(-(Ae.z-Dn.z),Ae.x-Dn.x)+Math.PI:.4)-q;ye=Math.atan2(Math.sin(ye),Math.cos(ye));let ee=Math.abs(ye)>.002;q+=s?ye:ye*Math.min(1,oe*1.5),u.rotation.y=q;let ie=Ae?Math.min(6.5,Math.hypot(Ae.x-Dn.x,Ae.z-Dn.z)):3,_e=Math.max(.3,Ae?Eh-Ae.y-.4:1.8);return p.position.set(-ie,0,0),p.scale.set(1,_e,1),x.position.set(-ie,-_e-.06,0),y.color.set(Q?s||Math.sin(j*6)>0?"#ff3b30":"#5a1a16":"#3a3f4b"),ee},hover(j){if(!j.startsWith("file:"))return null;let oe=j.slice(5),Ae=U.get(oe),we=R.find(ye=>ye.path===oe);return Ae&&we?{at:{x:Ae.x,y:Ae.y+.15,z:Ae.z},title:oe,...we.changed?{detail:J,tone:"busy"}:{}}:null},dispose(){o.dispose();for(let j of[...e.children])j!==A&&j!==E&&kn(j);A.geometry.dispose(),E.geometry.dispose(),v.dispose(),S.dispose(),y.dispose(),z.material.dispose()}}};var u0={type:"change"},Ah={type:"start"},p0={type:"end"},Rc=new nr,f0=new ti,I_=Math.cos(70*Mn.DEG2RAD),gn=new F,$n=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Th=1e-6,pa=class extends Za{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zs.ROTATE,MIDDLE:zs.DOLLY,RIGHT:zs.PAN},this.touches={ONE:Is.ROTATE,TWO:Is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new ln,this._lastTargetPosition=new F,this._quat=new ln().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qn,this._sphericalDelta=new qn,this._scale=1,this._panOffset=new F,this._rotateStart=new Ye,this._rotateEnd=new Ye,this._rotateDelta=new Ye,this._panStart=new Ye,this._panEnd=new Ye,this._panDelta=new Ye,this._dollyStart=new Ye,this._dollyEnd=new Ye,this._dollyDelta=new Ye,this._dollyDirection=new F,this._mouse=new Ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=D_.bind(this),this._onPointerDown=L_.bind(this),this._onPointerUp=N_.bind(this),this._onContextMenu=V_.bind(this),this._onMouseWheel=O_.bind(this),this._onKeyDown=B_.bind(this),this._onTouchStart=k_.bind(this),this._onTouchMove=H_.bind(this),this._onMouseDown=U_.bind(this),this._onMouseMove=F_.bind(this),this._interceptControlDown=G_.bind(this),this._interceptControlUp=W_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=kt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(u0),this.update(),this.state=kt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;gn.copy(t).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$n:i>Math.PI&&(i-=$n),s<-Math.PI?s+=$n:s>Math.PI&&(s-=$n),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),t.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=gn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Rc.origin.copy(this.object.position),Rc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rc.direction))<I_?this.object.lookAt(this.target):(f0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rc.intersectPlane(f0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Th||this._lastTargetPosition.distanceToSquared(this.target)>Th?(this.dispatchEvent(u0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){gn.setFromMatrixColumn(t,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,t){this.screenSpacePanning===!0?gn.setFromMatrixColumn(t,1):(gn.setFromMatrixColumn(t,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;gn.copy(s).sub(this.target);let r=gn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function L_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function D_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function N_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(p0),this.state=kt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function U_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=kt.DOLLY;break;case zs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=kt.ROTATE}break;case zs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Ah)}function F_(n){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function O_(n){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(n.preventDefault(),this.dispatchEvent(Ah),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(p0))}function B_(n){this.enabled!==!1&&this._handleKeyDown(n)}function k_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Is.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=kt.TOUCH_ROTATE;break;case Is.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case Is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=kt.TOUCH_DOLLY_PAN;break;case Is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Ah)}function H_(n){switch(this._trackPointer(n),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=kt.NONE}}function V_(n){this.enabled!==!1&&n.preventDefault()}function G_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function W_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var X_=1.35,q_=8,Vn=.5,m0=.2;function po(n,e){return`#${new je(n).offsetHSL(0,0,e).getHexString()}`}var ma=class{constructor(e,t,i,s,r){pt(this,"root",new ut);pt(this,"id");pt(this,"position");pt(this,"heading",0);pt(this,"path",[]);pt(this,"place",null);pt(this,"doing","rest");pt(this,"changedAt",0);pt(this,"settledAt",0);pt(this,"sit",0);pt(this,"stride",0);pt(this,"moving",!1);pt(this,"blinkAt");pt(this,"cheerUntil",0);pt(this,"body",new ut);pt(this,"head",new ut);pt(this,"eyes");pt(this,"legs");pt(this,"arms");pt(this,"book");pt(this,"cup");pt(this,"marker");pt(this,"paper");pt(this,"pages");pt(this,"geometries",[]);pt(this,"finishes");pt(this,"phase");this.id=e,this.finishes=r,this.position={...i},this.phase=e.length*1.7%(Math.PI*2),this.blinkAt=1+Math.random()*3;let a="#2a2a2e";this.legs=[-.085,.085].map(x=>{let m=this.limb(.24,.2,f=>f.add(_(.13,.25,.13,.035),t.pants,{y:-.12}),f=>{f.add(_(.12,.2,.12,.03),t.pants,{y:-.1}),f.add(_(.135,.065,.21,.03),a,{y:-.225,z:.035}),f.add(_(.13,.015,.2,.006),"#e8e4dc",{y:-.255,z:.035})});return m.upper.position.set(x,Vn,0),this.body.add(m.upper),m});let o=new lt;o.add(_(.36,.42,.22,.06),t.shirt,{y:Vn+.21}),o.add(_(.37,.05,.23,.02),po(t.pants,-.08),{y:Vn+.02}),o.add(_(.05,.035,.01),"#c9a24a",{y:Vn+.02,z:.116}),o.add(_(.2,.05,.16,.02),po(t.shirt,.08),{y:Vn+.41}),o.add(k(.055,.06,.06,10),t.skin,{y:Vn+.45}),t.accessory==="tie"?(o.add(_(.07,.04,.02),"#9e2b25",{y:Vn+.37,z:.115}),o.add(_(.06,.22,.02,.008),"#9e2b25",{y:Vn+.24,z:.115})):t.accessory==="scarf"?(o.add(tt(.15,.045,Math.PI*2,8,16),"#e8c547",{y:Vn+.43,rx:Math.PI/2}),o.add(_(.07,.16,.03,.012),"#e8c547",{y:Vn+.33,z:.12,x:.07})):t.accessory==="badge"&&(o.add(_(.08,.09,.02,.008),s,{y:Vn+.32,z:.115,x:-.09}),o.add(_(.05,.012,.022),"#ffffff",{y:Vn+.33,z:.116,x:-.09})),this.body.add(this.meshOf(o)),this.arms=[-.235,.235].map(x=>{let m=this.limb(.19,.16,f=>f.add(_(.1,.2,.1,.03),t.shirt,{y:-.095}),f=>{f.add(_(.092,.16,.092,.028),t.shirt,{y:-.08}),f.add(_(.096,.025,.096,.01),po(t.shirt,-.06),{y:-.15}),f.add(_(.095,.09,.095,.035),t.skin,{y:-.205})});return m.end.position.y=-.205,m.upper.position.set(x,Vn+.38,0),this.body.add(m.upper),m}),this.head.position.y=Vn+.42+.2;let l=new lt;l.add(_(.38,.36,.36,.08),t.skin);for(let x of[-1,1])l.add(_(.04,.08,.07,.02),t.skin,{x:x*.195,y:-.01});l.add(_(.05,.05,.04,.018),po(t.skin,-.06),{y:-.03,z:.18}),l.add(_(.09,.022,.02,.008),"#a5574b",{y:-.1,z:.175});for(let x of[-1,1])l.add(_(.055,.03,.01,.01),"#f08f8f",{x:x*.12,y:-.06,z:.181});this.addHair(l,t),this.addHeadwear(l,t),this.head.add(this.meshOf(l));let c=new lt;for(let x of[-1,1])c.add(_(.05,.07,.02,.012),"#1d1d22",{x:x*.08}),c.add(_(.016,.018,.005),"#ffffff",{x:x*.08+.01,y:.016,z:.011});this.eyes=this.meshOf(c,!1),this.eyes.position.set(0,.02,.18),this.head.add(this.eyes),this.body.add(this.head);let d=new lt;d.add(_(.22,.28,.05,.01),"#b5523b"),d.add(_(.2,.26,.052),"#f3efe7",{x:.012}),this.book=this.meshOf(d),this.book.position.set(0,.62,.24),this.book.visible=!1,this.body.add(this.book);let u=new lt;u.add(k(.038,.034,.09,12),"#ffffff"),u.add(tt(.024,.007,Math.PI*2,6,10),"#ffffff",{x:.04}),this.cup=this.meshOf(u),this.cup.position.set(0,-.06,.06),this.cup.visible=!1,this.arms[1].end.add(this.cup);let h=new lt;h.add(k(.014,.014,.15,8),s,{rx:Math.PI/2}),h.add(Bt(.014,.03,8),"#1d1d22",{z:.09,rx:Math.PI/2}),this.marker=this.meshOf(h),this.marker.position.set(0,-.05,.08),this.marker.visible=!1,this.arms[1].end.add(this.marker);let p=new lt;p.add(_(.21,.29,.006),"#fbfaf6");for(let x=0;x<6;x+=1)p.add(_(.15-x%3*.02,.012,.002),"#9aa1ab",{y:.1-x*.035,z:.004});this.paper=this.meshOf(p,!1),this.paper.position.set(0,.64,.25),this.paper.rotation.x=-.35,this.paper.visible=!1,this.body.add(this.paper);let g=new lt;for(let x=0;x<4;x+=1)g.add(_(.21,.007,.29),"#fbfaf6",{y:x*.008,ry:x%2*.05});this.pages=this.meshOf(g),this.pages.position.set(0,.6,.27),this.pages.visible=!1,this.body.add(this.pages),this.root.add(this.body),this.root.position.set(i.x,0,i.z),this.root.userData.personId=e,this.root.traverse(x=>{x.userData.personId=e})}meshOf(e,t=!0){let[i]=e.build(),s=i.geometry;this.geometries.push(s);let r=new Ve(s,this.finishes.matte);return r.castShadow=t,r}limb(e,t,i,s){let r=new ut,a=new lt;i(a),r.add(this.meshOf(a));let o=new ut;o.position.y=-e;let l=new lt;s(l),o.add(this.meshOf(l));let c=new ut;return c.position.y=-t,o.add(c),r.add(o),{upper:r,lower:o,end:c}}addHair(e,t){let i=t.hair;if(t.hairStyle==="bald"){for(let s of[-1,1])e.add(_(.03,.12,.26,.012),i,{x:s*.19,y:.02,z:-.04});return}e.add(_(.4,.11,.38,.05),i,{y:.17}),e.add(_(.4,.22,.07,.03),i,{y:.07,z:-.165});for(let s of[-1,1])e.add(_(.03,.12,.2,.012),i,{x:s*.195,y:.1,z:-.05});if(t.hairStyle==="short"&&e.add(_(.3,.06,.05,.02),i,{y:.15,z:.17,rx:.3}),t.hairStyle==="long"&&(e.add(_(.42,.44,.09,.03),i,{y:-.03,z:-.175}),e.add(_(.36,.06,.05,.02),i,{y:.15,z:.17,rx:.2})),t.hairStyle==="bun"&&e.add(he(.09,12,10),i,{y:.27,z:-.12}),t.hairStyle==="spiky")for(let[s,r,a]of[[-.11,.06,-.3],[.02,-.06,0],[.12,.08,.3],[-.02,.14,.15],[.08,-.12,.2]])e.add(Bt(.065,.14,5),i,{x:s,y:.28,z:r,rz:a})}addHeadwear(e,t){let i="#1d1d22",s=t.accessory;if(s==="glasses"){for(let r of[-1,1])e.add(tt(.042,.009,Math.PI*2,6,16),i,{x:r*.08,y:.02,z:.19});e.add(_(.05,.012,.012),i,{y:.03,z:.19})}else if(s==="headset"){e.add(tt(.21,.018,Math.PI,6,16),i,{y:.06});for(let r of[-1,1])e.add(_(.05,.11,.11,.025),i,{x:r*.2});e.add(_(.02,.02,.15,.008),i,{x:.2,y:-.08,z:.08,ry:.4}),e.add(he(.022,8,6),"#38c98f",{x:.17,y:-.09,z:.15})}else s==="cap"?(e.add(_(.41,.11,.39,.05),t.shirt,{y:.21}),e.add(_(.36,.025,.17,.01),t.shirt,{y:.17,z:.24}),e.add(he(.025,8,6),po(t.shirt,.15),{y:.27})):s==="helmet"&&(e.add(he(.245,16,10),"#f2c230",{y:.12,sy:.75}),e.add(_(.5,.025,.5,.01),"#f2c230",{y:.1}))}get action(){return this.doing}set action(e){e!==this.doing&&(this.doing=e,this.changedAt=performance.now()/1e3)}goTo(e,t){this.place=e,this.path=t}get walking(){return this.moving}get seated(){return this.sit>.5}cheer(e){this.cheerUntil=e+1.4}get top(){return Vn+.84+.12-this.sit*m0}update(e,t,i){let s=this.moving;if(this.moving=!1,this.path.length>0){let l=this.path[0],c=l.x-this.position.x,d=l.z-this.position.z,u=Math.hypot(c,d),h=i?u:X_*e;u<=h||u<.01?(this.position.x=l.x,this.position.z=l.z,this.path.shift()):(this.position.x+=c/u*h,this.position.z+=d/u*h,this.turnToward(Math.atan2(c,d),e,i)),this.moving=this.path.length>0||u>h}s&&!this.moving&&(this.settledAt=t);let r=!this.moving&&this.place!==null;r&&this.place&&this.turnToward(Math.atan2(this.place.face.x-this.position.x,this.place.face.z-this.position.z),e,i);let a=r&&!!this.place?.sit&&!this.moving,o=i?1:1-Math.exp(-e*8);this.sit+=((a?1:0)-this.sit)*o,this.root.position.set(this.position.x,0,this.position.z),this.root.rotation.y=this.heading,this.pose(e,t,i)}turnToward(e,t,i){let s=e-this.heading;s=Math.atan2(Math.sin(s),Math.cos(s)),this.heading+=i?s:s*Math.min(1,t*q_)}pose(e,t,i){let[s,r]=this.legs,[a,o]=this.arms,l=t+this.phase;this.moving&&!i&&(this.stride+=e*9);let c=this.moving&&!i?Math.sin(this.stride):0,d=this.sit;s.upper.rotation.x=c*.55*(1-d)-Math.PI/2*d,r.upper.rotation.x=-c*.55*(1-d)-Math.PI/2*d,s.lower.rotation.x=Math.max(0,-c)*.6*(1-d)+Math.PI/2*d,r.lower.rotation.x=Math.max(0,c)*.6*(1-d)+Math.PI/2*d;let u=i||this.moving?0:Math.sin(l*1.6)*.004;this.body.position.y=-m0*d+(this.moving&&!i?Math.abs(Math.cos(this.stride))*.03:u),this.body.rotation.x=0;let h={x:-c*.5,z:-.06,elbow:-.15},p={x:c*.5,z:.06,elbow:-.15},g=0,x=0;this.book.visible=!1,this.cup.visible=!1,this.marker.visible=!1,this.paper.visible=!1,this.pages.visible=!1;let m=this.moving&&this.action!=="carry"?"walk":this.action,f=t-Math.max(this.settledAt,this.changedAt);if(t<this.cheerUntil&&!i){let S=Math.sin((this.cheerUntil-t)/1.4*Math.PI);h={x:0,z:-2.6,elbow:-.2},p={x:0,z:2.6,elbow:-.2},this.body.position.y+=S*.12}else if(m==="type"){let S=i?0:Math.sin(l*18)*.08;h={x:-1.05+S,z:.1,elbow:-.55},p={x:-1.05-S,z:-.1,elbow:-.55},g=.12+(i?0:Math.sin(l*2.1)*.03)}else if(m==="read"&&d<.5&&f<1.3&&!i){let S=Math.sin(Math.min(1,f/1.3)*Math.PI);p={x:-2.4*S,z:-.12,elbow:-.25},h={x:-.2,z:.08,elbow:-.3},g=-.18*S}else if(m==="read")h={x:-.95,z:.2,elbow:-.9},p={x:-.95,z:-.2,elbow:-.9},g=.3,this.book.visible=!0;else if(m==="browse"){let S=i?0:Math.max(0,Math.sin(l*.7))**8*.12;p={x:-1-S,z:-.2,elbow:-.55+S},h={x:-.8,z:.16,elbow:-.75},g=.1+(i?0:Math.sin(l*.45)*.04),x=i?0:Math.sin(l*.6)*.12}else if(m==="paper")h={x:-1,z:.16,elbow:-.85},p={x:-1,z:-.16,elbow:-.85},g=.26+(i?0:Math.sin(l*.5)*.04),this.paper.visible=!0;else if(m==="gaze")h={x:.45,z:.12,elbow:-.6},p={x:.45,z:-.12,elbow:-.6},g=-.1,x=i?0:Math.sin(l*.35)*.22;else if(m==="carry")h={x:-.75,z:.12,elbow:-.75},p={x:-.75,z:-.12,elbow:-.75},g=.12,this.pages.visible=!0;else if(m==="think")p={x:-1.6,z:-.35,elbow:-1.9},h={x:-.3,z:.25,elbow:-1.2},g=-.12,x=i?0:Math.sin(l*.9)*.15;else if(m==="write")p={x:-2.3+(i?0:Math.sin(l*3)*.15),z:-.2+(i?0:Math.cos(l*2.3)*.2),elbow:-.3},this.marker.visible=!0,x=i?0:Math.sin(l*1.1)*.12;else if(m==="talk")p={x:-.9+(i?0:Math.sin(l*2.6)*.25),z:-.15,elbow:-.9},h={x:-.4,z:.1,elbow:-.6},g=i?0:Math.sin(l*3.2)*.07,x=i?0:Math.sin(l*.7)*.25;else if(m==="raise")p={x:0,z:2.75+(i?0:Math.sin(l*6)*.18),elbow:-.25},g=-.1;else if(m==="slump")g=.45,h={x:.05,z:.04,elbow:0},p={x:.05,z:-.04,elbow:0};else if(m==="sip"){let S=i?0:Math.max(0,Math.sin(l*.8));p={x:-.5-S*1.2,z:-.15,elbow:-.6-S*1.4},this.cup.visible=!0}else if(m==="operate"){let S=i?0:Math.sin(l*12)*.1;h={x:-1.2+S,z:.12,elbow:-.4},p={x:-1.2-S,z:-.12,elbow:-.4},g=.05}else m==="rest"&&d>.5&&(h={x:-.5,z:.1,elbow:-.6},p={x:-.5,z:-.1,elbow:-.6});let A=i?1:1-Math.exp(-e*10);for(let[S,E]of[[a,h],[o,p]])S.upper.rotation.x+=(E.x-S.upper.rotation.x)*A,S.upper.rotation.z+=(E.z-S.upper.rotation.z)*A,S.lower.rotation.x+=(E.elbow-S.lower.rotation.x)*A;this.head.rotation.x+=(g-this.head.rotation.x)*A,this.head.rotation.y+=(x-this.head.rotation.y)*A,!i&&t>this.blinkAt&&(this.blinkAt=t+2.5+Math.random()*3.5),this.eyes.scale.y=!i&&t>this.blinkAt-.12?.15:1}dispose(){this.root.removeFromParent();for(let e of this.geometries)e.dispose()}};function y0(n){return n&&/deepseek/i.test(n)?"whale":"small"}var Vs={x:($i.x0+$i.x1)/2,z:($i.z0+$i.z1)/2},ji=$i.x1-$i.x0,Ii=$i.z1-$i.z0,fs=.5,gr=.62,_0=1.4,v0=fs+.04,zc=fs+gr-.04,g0={whale:zc-.165*_0,small:fs+.28},x0=6.5,Y_=1.9,Rh=30,Z_=2.3;function M0(n,e){let t=e?"#4e3b2c":"#a5784f";n.within({x:Vs.x,z:Vs.z},()=>{n.add(_(ji,fs,Ii,.02),t,{y:fs/2},"satin");for(let r of[-1,0,1])n.add(_(ji/3-.05,fs-.12,.01,.004),e?"#5f4836":"#bf9468",{x:r*ji/3,y:fs/2,z:Ii/2+.003},"satin",!1),n.add(_(.1,.012,.018,.005),"#c3c9d2",{x:r*ji/3,y:fs-.1,z:Ii/2+.014},"metal",!1);let i=fs,s={w:ji-.06,d:Ii-.06};n.add(_(ji-.02,.024,Ii-.02,.006),"#1d2027",{y:i+.012},"satin",!1);for(let r of[-1,1]){n.add(_(ji-.02,.02,.02),"#1d2027",{y:i+gr-.01,z:r*(Ii/2-.02)},"satin",!1),n.add(_(.02,.02,Ii-.02),"#1d2027",{x:r*(ji/2-.02),y:i+gr-.01},"satin",!1);for(let a of[-1,1])n.add(_(.018,gr,.018),"#1d2027",{x:r*(ji/2-.02),y:i+gr/2,z:a*(Ii/2-.02)},"satin",!1)}n.add(_(s.w-.1,.024,.06,.008),"#24272e",{y:i+gr+.012,z:-Ii/2+.06},"satin",!1),n.add(_(s.w-.16,.006,.04),"#e6f8ff",{y:i+gr-.002,z:-Ii/2+.06},"glow",!1),n.add(_(s.w,.04,s.d),e?"#b8a27a":"#d9c7a0",{y:i+.045},"matte",!1);for(let[r,a,o,l]of[[-.55,-.08,.1,"#7d7a74"],[-.44,.08,.065,"#8f8b83"],[.5,.1,.08,"#86827a"]])n.add(he(o,10,8),l,{x:r,y:i+.075,z:a,sx:1.3,sy:.65},"matte",!1);for(let[r,a,o,l]of[[-.68,-.12,.34,.1],[-.62,.02,.26,-.15],[-.5,-.14,.2,.12],[.6,-.12,.36,-.08],[.66,.04,.28,.12],[.55,.14,.2,.2]])n.add(la(.012,o,8),e?"#3f7a52":"#4f9a63",{x:r,y:i+.065+o/2,z:a,rz:l},"matte",!1);for(let[r,a,o]of[[.62,.18,-.02],[.65,.28,-.03],[.63,.37,-.01]])n.add(he(.01,8,6),"#e6fbff",{x:r,y:i+a,z:o},"glow",!1)})}var ps={length:.48,radius:.11,tall:1.05,wide:.86,rise:.1},b0=n=>n<.35?ps.radius*Math.sqrt(Math.max(0,1-(1-n/.35)**2.2)):ps.radius*(1-.86*((n-.35)/.65)**1.6),Ph=n=>[ps.length/2-n*ps.length,n>.55?ps.rise*((n-.55)/.45)**2:0];function Pc(n,e,t){let[i,s]=Ph(n),r=b0(n);return new F(i,s+e*r*ps.tall,t*Math.sqrt(Math.max(0,1-e*e))*r*ps.wide)}var Ch=Pc(.22,1,0);function $_(n,e){if(n>.62)return!1;let t=.12-.82*n,i=t-(.07+.3*(1-n/.62)**.6);return e<=t&&e>=i}function K_(n,e){let s=[],r=[],a=new je(n),o=new je(e);for(let u=0;u<=72;u+=1){let h=u/72,[p,g]=Ph(h),x=b0(h);for(let m=0;m<=48;m+=1){let f=m/48*Math.PI*2,v=Math.cos(f);s.push(p,g+v*x*ps.tall,Math.sin(f)*x*ps.wide);let A=$_(h,v)?o:a;r.push(A.r,A.g,A.b)}}let l=[];for(let u=0;u<72;u+=1)for(let h=0;h<48;h+=1){let p=u*49+h,g=p+48+1;l.push(p,g,p+1,p+1,g,g+1)}let c=new un;c.setAttribute("position",new Nt(s,3)),c.setAttribute("color",new Nt(r,3)),c.setIndex(l),c.computeVertexNormals();let d=c.toNonIndexed();return c.dispose(),d}function Cc(n){let e=new lt;n(e);let[t]=e.build();return t.geometry}function S0(){let n="#4d6bfe",e="#f6f8ff",t=Cc(d=>{for(let h of[-1,1]){let p=Pc(.33,.14,h);d.add(he(.017,16,12),e,{x:p.x,y:p.y,z:p.z,sz:.45}),d.add(he(.0095,12,8),"#14171f",{x:p.x+.004,y:p.y+.001,z:p.z+h*.006,sz:.5});let g=Pc(.42,-.55,h);d.add(he(1,20,12),n,{x:g.x-.045,y:g.y-.025,z:g.z+h*.03,ry:h*.5,rz:.45,sx:.075,sy:.011,sz:.026})}let u=Pc(.74,1,0);d.add(he(1,14,10),n,{x:u.x,y:u.y+.008,rz:.6,sx:.032,sy:.022,sz:.007}),d.add(he(1,10,8),"#26338a",{x:Ch.x,y:Ch.y,sx:.012,sy:.004,sz:.008})}),i=xc([K_(n,e),t],!1);t.dispose();let[s,r]=Ph(1),a={body:i,tail:Cc(d=>{d.add(he(1,16,12),n,{sx:.028,sy:.02,sz:.02});for(let u of[-1,1])d.add(he(1,24,14),n,{x:-.045,y:.014,z:u*.062,ry:u*.55,rz:.55,sx:.05,sy:.008,sz:.085})}),tailAt:[s,r]},o={body:Cc(d=>{d.add(he(1,16,12),"#ff8a3d",{sx:.05,sy:.034,sz:.022}),d.add(he(1,12,10),"#fbfaf6",{x:.012,sx:.01,sy:.035,sz:.0235}),d.add(he(1,10,8),"#ff7a2a",{y:.032,x:-.005,sx:.02,sy:.012,sz:.004});for(let u of[-1,1])d.add(he(.006,8,6),"#14171f",{x:.033,y:.008,z:u*.016})}),tail:Cc(d=>{d.add(he(1,12,8),"#ff9a55",{x:-.02,sx:.024,sy:.026,sz:.004})}),tailAt:[-.045,0]},l=new yt(ji-.05,zc-v0,Ii-.05),c=new sr(.018,10,8);return{whale:a,small:o,water:l,drop:c,dispose(){for(let d of[a,o])d.body.dispose(),d.tail.dispose();l.dispose(),c.dispose()}}}function E0(n,e,t,i){let s=new It({color:i?"#4a9fd0":"#8fd6f2",transparent:!0,opacity:.2,roughness:.05,metalness:0,depthWrite:!1}),r=new Ve(n.water,s);r.position.set(Vs.x,(v0+zc)/2,Vs.z),r.renderOrder=1,t.add(r);let a=(m,f,v)=>{let A=new ut;A.add(new Ve(m.body,e.matte));let S=new ut;return S.position.set(m.tailAt[0],m.tailAt[1],0),S.add(new Ve(m.tail,e.matte)),A.add(S),A.scale.setScalar(v.scale??1),A.position.set(Vs.x,g0[f],Vs.z),t.add(A),{root:A,tail:S,...v,heading:0}},o={whale:[a(n.whale,"whale",{phase:0,speed:.18,reach:.36,depth:.02,bob:.008,scale:_0})],small:[a(n.small,"small",{phase:.3,speed:.55,reach:.55,depth:.1,bob:.06}),a(n.small,"small",{phase:2.1,speed:.47,reach:.5,depth:.08,bob:.06,scale:.85}),a(n.small,"small",{phase:4,speed:.6,reach:.52,depth:.12,bob:.06,scale:.9})]},l=new zt({color:"#e8f7ff",toneMapped:!1,transparent:!0,opacity:.9}),c=new Si(n.drop,l,Rh);c.frustumCulled=!1,c.visible=!1,t.add(c);let d=Array.from({length:Rh},(m,f)=>{let v=f%2===0?1:-1;return{delay:f/Rh*.6,up:1.3+f*37%7*.05,side:(f*53%11/11-.5)*.16,across:v*(.12+f*29%5*.025),size:.8+f*17%5*.12}}),u=new F,h=new wt,p=-1,g="small",x=m=>{g=m;for(let[f,v]of Object.entries(o))for(let A of v)A.root.visible=f===m;c.visible=!1};return x(g),{setFish(m){m!==g&&x(m)},tick(m,f,v){let A=g==="whale";for(let[C,y]of o[g].entries()){let T=v?y.phase:m*y.speed+y.phase,R=Math.sin(T)*y.reach,z=Math.cos(T)>=0?0:Math.PI;if(y.heading+=(z-y.heading)*(v?1:Math.min(1,f*2.5)),y.root.position.set(Vs.x+R,g0[g]+Math.sin(T*2.3+C)*y.bob,Vs.z+Math.sin(T*1.3+C*2)*y.depth),y.root.rotation.y=-y.heading,A){let D=v?0:Math.sin(m*2.2);y.tail.rotation.z=D*.14,y.root.rotation.z=D*.03}else y.tail.rotation.y=v?0:Math.sin(m*11+C)*.4}if(!A||v){c.visible=!1;return}let S=m%x0;if(S>Y_){c.visible=!1,p=-1;return}let E=o.whale[0].root,w=Math.floor(m/x0);p!==w&&(p=w,u.copy(Ch).multiplyScalar(E.scale.x).applyAxisAngle(vn.DEFAULT_UP,E.rotation.y).add(E.position)),c.visible=!0;for(let[C,y]of d.entries()){let T=S-y.delay,R=u.y+y.up*T-Z_/2*T*T,z=T>0&&R>zc?y.size:0;h.makeScale(z,z,z),h.setPosition(u.x+y.side*T,R,u.z+y.across*T),c.setMatrixAt(C,h)}c.instanceMatrix.needsUpdate=!0},dispose(){s.dispose(),l.dispose(),c.dispose()}}}var z0=new Set(["walls","picture","desks","board","table","lounge","counter","cooler","plants"]),Ht=Math.PI/2,Lt=Math.PI*2,Tt=.667,Ws=.636,J_=.5;function w0(n){let e=Number.parseInt(n.slice(1),16),t=i=>Math.round((e>>i&255)*J_);return`#${(t(16)<<16|t(8)<<8|t(0)).toString(16).padStart(6,"0")}`}function I0(n,e){return e?Object.fromEntries(Object.entries(n).map(([t,i])=>[t,typeof i=="string"?w0(i):i.map(w0)])):n}function at(n,e){let t=Math.sin(n*91.7+e*57.3)*43758.5453;return t-Math.floor(t)}function Kn(n,e,t,i,s,r,a="matte",o=!0,l=8){let c=t[0]-e[0],d=t[1]-e[1],u=t[2]-e[2],h=Math.hypot(c,d,u);n.add(k(s,i,h,l),r,{x:(e[0]+t[0])/2,y:(e[1]+t[1])/2,z:(e[2]+t[2])/2,rz:-Math.asin(c/h),rx:Math.atan2(u,d)},a,o)}function Li(n,e,t,i,s,r,a,o,l="matte",c=!1,d=10){let u=(t+i)/2,h=k(a,a,i-t,d);e==="x"?n.add(h,o,{x:u,y:s,z:r,rz:Ht},l,c):n.add(h,o,{x:r,y:s,z:u,rx:Ht},l,c)}function rn(n,e,t,i,s,r,a,o="matte",l=.3){n.add(tt(s,r,Lt,4,Math.max(16,Math.round(s*60))),a,{x:e,y:t,z:i,rx:Ht,sz:l},o,!1)}var j_={logs:["#a8744a","#96663f","#b4825a"],chink:"#efe4cc",end:"#e4c08e",endRing:"#b88a58",slab:"#bf8c5a",slabDark:"#8a5e3c",bezel:"#6b4a32",keyWood:"#d4b083",keys:"#f3ead8",paint:"#4f7a55",paintAlt:"#6f8f4a",seatWood:"#c99a66",pads:["#7d9f62","#a8c66c","#d9a23e","#5f8f52","#c9b458"],bark:"#5e4430",slice:"#ddb47c",sliceRing:"#b58652",rug:["#e6e3c0","#7d9f62","#4f8a55","#a8c66c","#d9a23e","#5f8f52","#c9c46a","#3f6a3e"],wool:["#4f7a55","#a8c66c","#2f5e3e","#d9a23e","#7d9f62"],woolBase:"#e6e8cc",seat:"#557d4c",back:"#8fb35a",back2:"#d9a23e",blanket:"#2f5e3e",blanketLine:"#1e2a22",blanketGold:"#e2b45a",iron:"#2e2c2d",enamel:"#3f8a62",enamelRed:"#c0503a",white:"#f4f1ea",glass:"#cfe8f4",steel:"#b9bfc8",coffee:"#4a2e1c",barrel:"#a8743f",hoop:"#3a3634",birch:"#efebe2",birchMark:"#2e2a26",needle:"#2f5e3e",needleLight:"#4f8a55",leaf:"#8cc06a",leafDeep:"#4f8a4a",leafGold:"#d9c04a",moss:"#6f9a4a",terracotta:"#b9643f",slate:"#2c4537",chalk:"#efeadf",chalkYellow:"#f2d36b",chalkPink:"#f2a7b8",notebook:"#3f6a4a",pencil:"#e8b83a",stone:"#9aa09a",paddles:["#3f8a8a","#5f8f52"],oar:"#c99a66",stripe:"#f2e6c8",cap:"#d6453b",ivy:["#3f7d4a","#4f8a3f","#2f6a3e","#6aa055","#5a9a4a"],pothos:["#5f9a3a","#8cbf4a","#4a8a3a","#a8cf5a","#6fae48"],mosses:["#6f9a4a","#5a8a3f","#8fb35a","#4f7a3a"],grass:["#6f9a4a","#8fb35a","#5a8a3f","#a3c46a"],vine:"#4a5a32",cord:"#d8c8a4",soil:"#4a3424",succulent:"#8fb59a",potGlaze:"#4f7a62",potWhite:"#ece6da",rock:"#9aa39a"},Q_="#ffcf6b",ev="#ff8a2a",Gs=.1,Ih=.22,T0=12,Dc=2.36,tv=.9,nv=2.34;function Lh(n,e,t,i,s,r,a){e==="x"?(n.add(k(r*.93,r*.93,.01,10),a.end,{x:t,y:i,z:s,rz:Ht},"matte",!1),n.add(tt(r*.5,r*.06,Lt,3,14),a.endRing,{x:t+.006,y:i,z:s,ry:Ht},"matte",!1)):(n.add(k(r*.93,r*.93,.01,10),a.end,{x:t,y:i,z:s,rx:Ht},"matte",!1),n.add(tt(r*.5,r*.06,Lt,3,14),a.endRing,{x:t,y:i,z:s+.006},"matte",!1))}function iv(n,e){let t=P.z0-.07,i=P.x0-.07,s=P.x1+.22,r=P.z1+.22;n.add(_(s-P.x0+.1,P.height,.1),e.chink,{x:(P.x0-.1+s)/2,y:P.height/2,z:P.z0-.11}),n.add(_(.1,P.height,r-P.z0+.1),e.chink,{x:P.x0-.11,y:P.height/2,z:(P.z0-.1+r)/2});let a=(o,l,c,d)=>l>tv&&o<nv?[[c,-Dc],[Dc,d]]:[[c,d]];for(let o=0;o<T0;o+=1){let l=Gs+.01+o*Ih;for(let[d,u]of a(l-Gs,l+Gs,P.x0-.1,s))Li(n,"x",d,u,l,t,Gs,e.logs[o%e.logs.length]);if(Li(n,"z",P.z0-.1,r,l,i,Gs,e.logs[(o+1)%e.logs.length]),Lh(n,"x",s+.003,l,t,Gs,e),Lh(n,"z",i,l,r+.003,Gs,e),o===T0-1)break;let c=l+Ih/2;for(let[d,u]of a(c,c,P.x0,s-.02))n.add(_(u-d,.05,.05),e.chink,{x:(d+u)/2,y:c,z:P.z0-.04},"matte",!1);n.add(_(.05,.05,r-.02-P.z0),e.chink,{x:P.x0-.04,y:c,z:(P.z0+r-.02)/2},"matte",!1)}n.add(_(2*Dc+.3,.12,.14,.02),e.slabDark,{y:2.37,z:P.z0},"satin",!1)}function L0(n,e,t,i,s,r=1){n.within({x:e,y:t,z:i,sx:r,sy:r,sz:r},()=>{n.add(k(.07,.075,.05,14),s.iron,{y:.025},"metal"),n.add(he(.065,14,10),s.glass,{y:.12,sy:1.25},"glass",!1),n.add(he(.022,8,6),Q_,{y:.11,sy:1.6},"glow",!1),n.add(k(.05,.065,.04,14),s.iron,{y:.215},"metal",!1);for(let a of[-1,1])n.add(k(.004,.004,.2,4),s.iron,{x:a*.068,y:.13},"metal",!1);n.add(tt(.07,.005,Math.PI,4,12),s.iron,{y:.235},"metal",!1)})}function D0(n,e,t,i,s,r){n.within({x:e,y:t,z:i},()=>{n.add(k(.07,.09,.11,16),s,{y:.055},"satin"),n.add(he(.07,14,8),s,{y:.11,sy:.45},"satin",!1),n.add(he(.016,8,6),r,{y:.15},"satin",!1),n.add(k(.01,.016,.11,8),s,{x:-.1,y:.09,rz:.9},"satin",!1),n.add(tt(.06,.008,Math.PI,6,12),r,{y:.13,ry:Ht},"satin",!1)})}function Dh(n,e,t,i,s,r){n.add(k(.042,.038,.085,14),s,{x:e,y:t+.0425,z:i},"satin",!1),n.add(tt(.041,.005,Lt,4,16),r,{x:e,y:t+.085,z:i,rx:Ht},"satin",!1),n.add(tt(.026,.006,Lt,4,12),s,{x:e+.045,y:t+.045,z:i},"satin",!1)}function Xs(n,e,t,i,s,r,a){for(let o=0;o<r;o+=1){let l=o/r*Lt+at(o,3)*.4;n.within({x:e,y:t,z:i,ry:l},()=>{n.add(Ze(.06*s),a[o%a.length],{x:.13*s,y:.07*s,sx:2.6,sy:.35,sz:.9,rz:.55},"matte",!1),n.add(Ze(.05*s),a[(o+1)%a.length],{x:.3*s,y:.1*s,sx:2.2,sy:.3,sz:.75,rz:-.25},"matte",!1)})}}function Nc(n,e,t,i,s,r,a){n.add(k(s*.3,s*.4,s,8),"#efe6d2",{x:e,y:t+s/2,z:i},"matte",!1),n.add(he(s,12,8),r,{x:e,y:t+s,z:i,sy:.6},"satin",!1);for(let o=0;o<4;o+=1){let l=o/4*Lt+.5;n.add(he(s*.15,6,4),a,{x:e+Math.cos(l)*s*.6,y:t+s*1.25,z:i+Math.sin(l)*s*.6},"matte",!1)}}function Uc(n,e,t,i,s,r){n.add(k(i,i*.86,s,16),r.barrel,{x:e,y:s/2,z:t},"satin");for(let a of[s*.22,s*.8])rn(n,e,a,t,i*(.89+a/s*.11)+.004,.012,r.hoop,"metal",1);n.add(k(i-.02,i-.02,.02,14),"#4a3424",{x:e,y:s-.02,z:t},"matte",!1)}function sv(n,e){let t=P.z0+.075;for(let[i,s]of[-1,1].entries())n.within({x:-4.05,y:1.6,z:t+i*.012,rz:s*.62},()=>{n.add(k(.016,.016,.8,8),e.oar,{y:.1},"satin",!1),n.add(_(.1,.03,.03,.012),e.oar,{y:.51},"satin",!1),n.add(he(.13,14,10),e.paddles[i],{y:-.42,sx:.62,sy:1.6,sz:.12},"satin",!1),n.add(_(.15,.03,.01),e.stripe,{y:-.27,z:.012},"matte",!1)});for(let i of[-1,1])n.add(k(.012,.012,.09,6),e.iron,{x:-4.05+i*.24,y:1.92,z:P.z0+.06,rx:Ht},"metal",!1)}function rv(n,e,t,i){let s=ri,r=t%2?i.paintAlt:i.paint;n.add(_(.46,.045,.44,.02),i.seatWood,{x:e,y:.28,z:s},"satin"),n.add(_(.4,.028,.38,.014),i.pads[t%i.pads.length],{x:e,y:.3165,z:s+.01},"matte");for(let a of[-1,1]){for(let o of[-1,1])n.add(k(.02,.024,.27,8),r,{x:e+a*.19,y:.135,z:s+o*.17,rx:-o*.06,rz:a*.06},"satin");n.add(k(.018,.02,.6,8),r,{x:e+a*.19,y:.6,z:s-.2,rx:-.08},"satin")}for(let a of[-1,1])Li(n,"x",e-.19,e+.19,.1,s+a*.17,.012,r,"satin",!1,6);for(let a of[-.12,-.04,.04,.12])n.add(k(.01,.01,.5,6),r,{x:e+a,y:.56,z:s-.205,rx:-.08},"satin",!1);n.add(_(.46,.08,.04,.02),r,{x:e,y:.86,z:s-.225,rx:-.08},"satin")}function av(n,e){for(let t=0;t<Zi;t+=1){let{x:i,z:s}=ai(t),r=Zn.width+(t===0?.2:0),a=Zn.depth;n.add(_(r,.06,a,.02),e.slab,{x:i,y:Tt-.03,z:s},"satin"),n.add(_(r-.02,.004,.008),e.slabDark,{x:i,y:Tt+.001,z:s},"matte",!1);for(let l of[-1,1]){let c=i+l*(r/2-.13);for(let d of[-1,1])n.add(_(.05,.8,.07,.015),e.slabDark,{x:c,y:.305,z:s,rx:d*.74});n.add(_(.07,.05,a-.08,.015),e.slabDark,{x:c,y:.582,z:s},"satin",!1),n.add(_(.07,.04,a-.04,.015),e.slabDark,{x:c,y:.02,z:s},"satin",!1)}n.add(_(r-.3,.05,.05),e.slabDark,{x:i,y:.3,z:s+.16},"satin",!1),n.add(_(.22,.014,.14,.006),e.bezel,{x:i,y:Tt+.007,z:s+.2},"satin"),n.add(_(.05,.16,.03),e.bezel,{x:i,y:.76,z:s+.22},"satin"),n.add(_(.66,.42,.035,.012),e.bezel,{x:i,y:1,z:s+.2},"satin"),n.add(_(.38,.018,.13,.006),e.keyWood,{x:i,y:Tt+.009,z:s-.12},"satin"),n.add(_(.34,.006,.1),e.keys,{x:i,y:Tt+.02,z:s-.12},"matte",!1),n.add(_(.06,.024,.09,.011),e.keyWood,{x:i+.29,y:Tt+.012,z:s-.12},"satin",!1);let o=t%3;t===0?L0(n,i-.55,Tt,s+.12,e):o===0?(Dh(n,i-.38,Tt,s-.05,e.white,e.enamel),n.add(Ze(.03),"#7a5232",{x:i-.5,y:Tt+.03,z:s+.1,sy:1.4},"matte",!1)):o===1?(n.add(k(.06,.045,.09,12),e.terracotta,{x:i-.4,y:Tt+.045,z:s+.05},"matte",!1),Xs(n,i-.4,Tt+.09,s+.05,.45,7,[e.leafDeep,e.leaf])):(n.add(_(.16,.014,.22,.004),e.notebook,{x:i-.36,y:Tt+.007,z:s-.05,ry:.2},"matte",!1),n.add(_(.15,.004,.21),e.keys,{x:i-.355,y:Tt+.016,z:s-.05,ry:.2},"matte",!1),n.add(k(.005,.005,.15,6),e.pencil,{x:i-.3,y:Tt+.024,z:s-.06,rz:Ht,ry:.5},"satin",!1),n.add(he(.035,8,6),e.stone,{x:i-.52,y:Tt+.015,z:s+.12,sy:.5},"satin",!1)),rv(n,i,t,e)}}function ov(n,e){n.add(k(1.32,1.32,.012,48),e.rug[0],{x:me.x,y:.006,z:me.z},"matte",!1);for(let t=0;t<8;t+=1)rn(n,me.x,.014,me.z,1.26-t*.15,.03,e.rug[1+t%(e.rug.length-1)],"matte",.35);n.add(k(.8,.8,.07,48),e.slice,{x:me.x,y:Ws-.035,z:me.z},"satin"),n.add(tt(.81,.04,Lt,6,48),e.bark,{x:me.x,y:Ws-.036,z:me.z,rx:Ht,sz:.95},"matte");for(let t of[.14,.27,.4,.52,.63,.72])rn(n,me.x,Ws+.001,me.z,t,.005,e.sliceRing);n.add(_(.3,.003,.008),e.sliceRing,{x:me.x+.55,y:Ws+.002,z:me.z+.1,ry:.4},"matte",!1),n.add(k(.24,.3,.56,14),e.bark,{x:me.x,y:.29,z:me.z},"matte");for(let t=0;t<5;t+=1){let i=t/5*Lt+.3;n.within({x:me.x+Math.cos(i)*.34,y:.07,z:me.z+Math.sin(i)*.34,ry:-i},()=>{n.add(la(.07,.22,8),e.bark,{rz:Ht-.35,sz:.8},"matte")})}for(let[t,i]of us.entries()){n.add(k(.18,.21,.31,12),e.bark,{x:i.x,y:.155,z:i.z,ry:t},"matte"),n.add(k(.175,.175,.014,14),e.slice,{x:i.x,y:.315,z:i.z},"satin",!1);for(let s of[.06,.12])rn(n,i.x,.322,i.z,s,.004,e.sliceRing)}}function lv(n,e){let{x0:t,x1:i,z0:s,z1:r}=nn,a=(t+i)/2,o=(s+r)/2,l=r-s,c=i-t;n.add(_(1.9,.012,2.5,.004),e.woolBase,{x:-4.6,y:.007,z:o},"matte",!1);for(let h=0;h<9;h+=1)n.add(_(1.78,.004,h%3===1?.1:.05),e.wool[h%e.wool.length],{x:-4.6,y:.0145,z:o-1.1+h*.275},"matte",!1);for(let h=0;h<22;h+=1)n.add(_(.06,.004,.014),e.woolBase,{x:-3.62,y:.006,z:o-1.18+h*.112},"matte",!1);Li(n,"z",s,r,.12,i-.07,.07,e.logs[0],"matte",!0),Li(n,"z",s,r,.12,t+.07,.07,e.logs[1],"matte",!0),n.add(_(c-.04,.05,l-.12,.015),e.slabDark,{x:a,y:.2,z:o},"satin");for(let h of[s+.06,r-.06])n.add(k(.055,.06,.56,10),e.logs[2],{x:i-.07,y:.28,z:h}),n.add(k(.055,.06,.86,10),e.logs[2],{x:t+.07,y:.43,z:h}),Li(n,"x",t+.02,i+.02,.55,h,.055,e.logs[0],"matte",!0),Lh(n,"x",i+.023,.55,h,.055,e);for(let[h,p]of[.5,.79].entries())Li(n,"z",s+.02,r-.02,p,t+.07,.055,e.logs[h],"matte",!0);for(let[h,p]of[o-l/4+.03,o+l/4-.03].entries())n.add(_(c-.2,.11,l/2-.14,.045),e.seat,{x:a+.05,y:.28,z:p}),n.add(_(.14,.36,l/2-.17,.06),h?e.back2:e.back,{x:t+.21,y:.53,z:p,rz:-.18});n.within({x:a+.02,y:.615,z:r-.06},()=>{n.add(_(c+.04,.02,.2,.008),e.blanket,{},"matte",!1),n.add(_(c+.04,.32,.02,.008),e.blanket,{y:-.16,z:.1},"matte",!1);for(let h of[-.22,0,.22])n.add(_(.035,.004,.2),e.blanketLine,{x:h,y:.011},"matte",!1),n.add(_(.035,.32,.004),e.blanketLine,{x:h,y:-.16,z:.111},"matte",!1);for(let h of[-.06,-.2])n.add(_(c+.04,.03,.004),e.blanketLine,{y:h,z:.112},"matte",!1);n.add(_(c+.04,.008,.004),e.blanketGold,{y:-.13,z:.113},"matte",!1)});let d={x:-5.64,z:4.3};for(let h of[-1,1])for(let p of[-1,1])n.add(k(.015,.02,.1,6),e.iron,{x:d.x+h*.14,y:.05,z:d.z+p*.13},"metal",!1);n.add(_(.36,.4,.34,.025),e.iron,{x:d.x,y:.3,z:d.z},"metal"),n.add(_(.4,.03,.38,.01),e.iron,{x:d.x,y:.515,z:d.z},"metal"),n.add(_(.012,.17,.22,.004),"#4a4644",{x:d.x+.182,y:.3,z:d.z},"metal",!1),n.add(_(.01,.12,.16),ev,{x:d.x+.188,y:.3,z:d.z},"glow",!1);for(let h of[-.05,0,.05])n.add(_(.008,.12,.01),e.iron,{x:d.x+.194,y:.3,z:d.z+h},"metal",!1);n.add(k(.055,.055,2.08,12),e.iron,{x:d.x-.05,y:1.57,z:d.z},"metal"),rn(n,d.x-.05,1.4,d.z,.062,.012,e.iron,"metal",1),D0(n,d.x+.07,.53,d.z,e.enamelRed,e.iron);let u=[[4.23,.05],[4.33,.05],[4.43,.05],[4.28,.135],[4.38,.135],[4.33,.22]];for(let[h,[p,g]]of u.entries())Li(n,"x",-5.31,-4.93,g,p,.048,e.logs[h%e.logs.length],"matte",!0,8),n.add(k(.044,.044,.006,8),e.end,{x:-4.928,y:g,z:p,rz:Ht},"matte",!1)}function cv(n,e){let t=(ct.x0+ct.x1)/2,i=(ct.z0+ct.z1)/2,s=ct.x1-ct.x0,r=ct.z1-ct.z0,a=ct.z0;n.add(_(s,.82,r,.02),e.slabDark,{x:t,y:.41,z:i});for(let c=1;c<10;c+=1)n.add(_(.006,.72,.004),e.bark,{x:ct.x0+c*.14,y:.42,z:a-.002},"matte",!1);for(let c of[-1,1]){let d=c*(s/4);for(let u of[.2,.64])n.add(_(s/2-.08,.05,.012),e.slab,{x:t+d,y:u,z:a-.006},"satin",!1);n.add(_(.025,.09,.02),e.iron,{x:t-c*.06,y:.42,z:a-.014},"metal",!1)}n.add(_(s+.06,.06,r+.06,.015),e.slab,{x:t,y:.85,z:i},"satin");for(let c=0;c<6;c+=1)n.add(_(s+.05,.002,.004),e.slabDark,{x:t,y:.881,z:a-.02+c*.1},"matte",!1);let o=.88;D0(n,t-.42,o,i,e.enamel,e.white);let l=t-.12;n.add(k(.05,.05,.012,16),e.steel,{x:l,y:o+.006,z:i},"metal",!1),n.add(k(.045,.045,.17,16),e.glass,{x:l,y:o+.095,z:i},"glass",!1),n.add(k(.04,.04,.1,14),e.coffee,{x:l,y:o+.062,z:i},"matte",!1),n.add(k(.05,.05,.015,16),e.steel,{x:l,y:o+.187,z:i},"metal",!1),n.add(k(.006,.006,.06,6),e.steel,{x:l,y:o+.225,z:i},"metal",!1),n.add(he(.013,8,6),e.iron,{x:l,y:o+.258,z:i},"satin",!1),n.add(_(.015,.12,.02,.006),e.iron,{x:l+.06,y:o+.1,z:i},"satin",!1),Dh(n,t+.12,o,i-.06,e.white,e.enamel),n.add(k(.05,.04,.08,12),e.terracotta,{x:t+.27,y:o+.04,z:i+.02},"matte",!1);for(let c=0;c<8;c+=1){let d=c/8*Lt,u=c%2?.035:.015;n.add(Ze(.03),c%3?e.leaf:e.leafDeep,{x:t+.27+Math.cos(d)*u,y:o+.1+at(c,61)*.05,z:i+.02+Math.sin(d)*u},"matte",!1)}n.add(k(.05,.05,.14,14),e.glass,{x:t+.45,y:o+.07,z:i+.05},"glass",!1),n.add(k(.045,.045,.1,12),"#5a3420",{x:t+.45,y:o+.05,z:i+.05},"matte",!1),n.add(k(.053,.053,.03,14),e.slab,{x:t+.45,y:o+.155,z:i+.05},"satin",!1)}function dv(n,e){let{x:t,z:i}=In;n.add(_(.42,.24,.42,.02),e.slabDark,{x:t,y:.12,z:i},"satin"),n.add(k(.2,.17,.3,16),e.barrel,{x:t,y:.39,z:i},"satin"),n.add(k(.17,.2,.3,16),e.barrel,{x:t,y:.69,z:i},"satin");for(let s=0;s<12;s+=1){let r=s/12*Lt;for(let[a,o]of[[.39,-1],[.69,1]])n.add(_(.004,.3,.006),e.bark,{x:t+Math.cos(r)*.186,y:a,z:i+Math.sin(r)*.186,ry:-r,rz:o*.1},"matte",!1)}for(let[s,r]of[[.29,.18],[.54,.205],[.79,.18]])rn(n,t,s,i,r,.012,e.hoop,"metal",1);n.add(k(.172,.172,.02,18),e.slab,{x:t,y:.85,z:i},"satin",!1),n.add(k(.014,.014,.08,8),"#c99a3a",{x:t-.22,y:.36,z:i,rz:Ht},"metal",!1),n.add(k(.01,.01,.04,8),"#c99a3a",{x:t-.25,y:.335,z:i},"metal",!1),n.add(_(.012,.04,.012),"#c99a3a",{x:t-.235,y:.39,z:i},"metal",!1),Dh(n,t+.05,.86,i-.04,e.white,e.enamel)}function hv(n,e){let[t,i,s,r]=da;if(t){let{x:a,z:o}=t;Uc(n,a,o,.22,.3,e),Kn(n,[a,.28,o],[a+.05,2.15,o+.03],.05,.03,e.birch,"satin",!0,10);for(let l=0;l<10;l+=1){let c=.08+l*.09,d=at(l,1)*Math.PI+.2,u=.05-c*.02;n.add(he(.02,6,4),e.birchMark,{x:a+c*.05+Math.cos(d)*u,y:.28+c*1.87,z:o+c*.03+Math.sin(d)*u,ry:-d,sx:.5,sy:.35,sz:1.4},"matte",!1)}for(let[l,c,d]of[[1.35,.6,.35],[1.62,2.6,.3],[1.86,4.4,.28]])Kn(n,[a+.03,l,o+.02],[a+Math.cos(c)*d,l+.26,o+Math.sin(c)*d],.016,.008,e.birch,"satin",!1,6);for(let l=0;l<12;l+=1){let c=at(l,2)*Lt,d=.08+at(l,3)*.26,u=[e.leaf,e.leafDeep,e.leafGold,e.leaf][l%4];n.add(Ze(.12+at(l,4)*.07),u,{x:a+.04+Math.cos(c)*d,y:1.62+at(l,5)*.75,z:o+.03+Math.sin(c)*d,ry:c},"matte")}}if(i){let{x:a,z:o}=i;Uc(n,a,o,.2,.3,e),Xs(n,a,.3,o,1,9,[e.leafDeep,e.leaf,e.needleLight]),n.add(Ze(.08),e.leafDeep,{x:a,y:.38,z:o,sy:.8},"matte",!1)}if(s){let{x:a,z:o}=s;n.add(k(.21,.24,.34,12),e.bark,{x:a,y:.17,z:o},"matte"),n.add(he(.2,12,8),e.moss,{x:a,y:.345,z:o,sy:.32},"matte",!1),Xs(n,a-.05,.37,o-.03,.55,6,[e.leafDeep,e.leaf]),Nc(n,a+.1,.36,o+.06,.05,e.cap,e.white),Nc(n,a+.02,.37,o+.12,.035,e.cap,e.white),Nc(n,a-.12,.36,o+.08,.04,"#a0673a","#d9b98a")}if(r){let{x:a,z:o}=r;Uc(n,a,o,.2,.28,e),n.add(k(.025,.035,.6,8),"#5b4636",{x:a,y:.58,z:o},"matte"),[[.27,.5,.72],[.22,.45,1],[.16,.4,1.27],[.1,.3,1.5]].forEach(([c,d,u],h)=>n.add(Bt(c,d,9),h%2?e.needleLight:e.needle,{x:a,y:u,z:o,ry:h},"satin"))}}function uv(n,e){let t=(rt.z0+rt.z1)/2,i=rt.z1-rt.z0,s=rt.x+.0365;n.add(_(.03,1.06,i+.06),e.slabDark,{x:rt.x+.005,y:1.45,z:t},"satin",!1),n.add(_(.02,1,i),e.slate,{x:rt.x+.025,y:1.45,z:t},"matte",!1);for(let r of[1.97,.935])Li(n,"z",rt.z0-.1,rt.z1+.1,r,rt.x+.03,.028,e.bark,"matte",!1,8);for(let r of[rt.z0-.04,rt.z1+.04])n.add(k(.028,.03,1.16,8),e.bark,{x:rt.x+.03,y:1.45,z:r},"matte",!1);n.add(_(.09,.025,i,.008),e.slab,{x:rt.x+.075,y:.905,z:t},"satin",!1);for(let[r,a]of[[-.42,e.chalk],[-.33,e.chalkYellow],[-.27,e.chalkPink]])n.add(k(.008,.008,.07,6),a,{x:rt.x+.08,y:.926,z:t+r,rx:Ht},"matte",!1);n.add(_(.05,.025,.12,.008),"#8a8f94",{x:rt.x+.08,y:.93,z:t+.38},"matte",!1),n.add(_(.05,.02,.12,.008),e.slab,{x:rt.x+.08,y:.95,z:t+.38},"satin",!1);for(let[r,a,o]of[[.42,1.86,.7],[.5,1.86,-.7],[.56,1.84,.7],[.62,1.84,-.7]])n.add(_(.002,.004,.11),e.chalk,{x:s,y:a,z:t+r,rx:o},"matte",!1);n.add(tt(.035,.003,Lt,3,16),e.chalkYellow,{x:s,y:1.9,z:t+.66,ry:Ht},"matte",!1);for(let[r,a]of[[1.78,.3],[1.74,.22]])n.add(_(.002,.004,a),e.chalk,{x:s,y:r,z:t-.6+a/2},"matte",!1)}function Fc(n,e,t,i){return n==="back"?[e,t,P.z0+i]:[P.x0+i,t,e]}function fv(n,e,t,i,s,r,a,o){let[l,,c]=Fc(e,t,i,s);e==="back"?n.add(Ze(.04),a,{x:l,y:i,z:c,sx:1.3*r,sy:.9*r,sz:.4*r,rz:o},"matte",!1):n.add(Ze(.04),a,{x:l,y:i,z:c,sx:.4*r,sy:.9*r,sz:1.3*r,rx:o},"matte",!1)}function Ic(n,e,t,i,s,r=.045){let a=s*37;for(let o=0;o+1<t.length;o+=1){let[l,c]=t[o],[d,u]=t[o+1],h=Math.hypot(d-l,u-c),p=-(u-c)/h,g=(d-l)/h,x=Math.max(2,Math.round(h/.075)),m=Fc(e,l,c,r);for(let f=1;f<=x;f+=1){let v=f/x,A=Math.sin((a+f)*.9)*.025,S=l+(d-l)*v+p*A,E=c+(u-c)*v+g*A,w=Fc(e,S,E,r);Kn(n,m,w,.007,.006,i.vine,"matte",!1,4),m=w;let C=(a%2?1:-1)*(.035+at(a,7)*.025);fv(n,e,S+p*C,E+g*C,r+.005,.8+at(a,8)*.6,i.ivy[a%i.ivy.length],at(a,9)*Lt),a+=1}}}function pv(n,e){let t=0;for(let i of["back","left"]){let s=i==="back"?P.x0:P.z0,r=i==="back"?P.x1+.1:P.z1+.1;for(let a=s+.1,o=0;a<r;a+=.17,o+=1){let l=Math.max(0,1-(a-s)/1.6);for(let c=0;c<8;c+=1){if(i==="back"&&c>=4&&Math.abs(a)<Dc+.05)continue;let d=(c===0?.6:c===1?.28:.03)+l*Math.max(0,.75-c*.09);if(at(o*8+c+(i==="back"?0:4e3),22)>=d)continue;let u=1+Math.floor(at(t,23)*2.6);for(let h=0;h<u;h+=1){let p=(.6+at(t,21)*.6)*(h?.7:1),g=Gs+.01+c*Ih+.065+(h?.012:0),[x,,m]=Fc(i,a+(h===1?.07:h===2?-.06:0),g,-.01),f=i==="back"?{sx:1.25*p,sy:.6*p,sz:.85*p}:{sx:.85*p,sy:.6*p,sz:1.25*p};n.add(he(.075,7,5),e.mosses[(t+h)%e.mosses.length],{x,y:g,z:m,...f},"matte",!1)}t+=1}}}}function N0(n,e,t,i,s,r,a){for(let o=0,l=0;o<=s;o+=.055,l+=1){let c=1-o/s*.4,d=Math.sin(o*8+a*1.7)*.018;n.add(Ze(.03),r[(a+l)%r.length],{x:e+d,y:t-o,z:i+d*.6,sx:1.25*c,sy:.85*c,sz:.85*c,ry:a+l},"matte",!1)}}function zh(n,e,t,i,s,r,a){for(let o=0;o<i;o+=1){let l=i===1?.5:o/(i-1),c=s*(.45+at(a+o,5)*.55);N0(n,e[0]+(t[0]-e[0])*l,e[1]+(t[1]-e[1])*l,e[2]+(t[2]-e[2])*l,c,r,a+o*7)}}function go(n,e,t,i,s,r,a,o,l,c,d=6){n.add(k(s,s*.75,r,14),a,{x:e,y:t+r/2,z:i},"satin"),n.add(k(s*.9,s*.9,.01,12),l.soil,{x:e,y:t+r-.008,z:i},"matte",!1);for(let u=0;u<8;u+=1){let h=u/8*Lt+at(c+u,6),p=s*(.3+at(c+u,7)*.6);n.add(Ze(.04),l.pothos[(c+u)%l.pothos.length],{x:e+Math.cos(h)*p,y:t+r+.02+at(c+u,8)*.04,z:i+Math.sin(h)*p,sx:1.3,sy:.7,sz:1,ry:h},"matte",!1)}for(let u=0;u<d;u+=1){let h=u/d*Lt+.4,p=o*(.5+at(c+u,9)*.5);N0(n,e+Math.cos(h)*(s+.015),t+r,i+Math.sin(h)*(s+.015),p,l.pothos,c+u*5)}}function A0(n,e,t,i,s,r,a,o,l){let c=t-s;for(let d=0;d<3;d+=1){let u=d/3*Lt+.5;Kn(n,[e,t,i],[e+Math.cos(u)*.095,c,i+Math.sin(u)*.095],.004,.004,o.cord,"matte",!1,4)}n.add(tt(.018,.004,Lt,4,10),o.iron,{x:e,y:t+.016,z:i},"metal",!1),go(n,e,c-.12,i,.1,.12,a,r,o,l)}function R0(n,e,t,i,s,r){for(let a=0;a<5;a+=1){let o=a/5*Lt+at(r+a,51),l=i*(.8+at(r+a,52)*.6);n.add(Bt(.012,.1,3),s.grass[(r+a)%s.grass.length],{x:e+Math.cos(o)*.02*i,y:.045*l,z:t+Math.sin(o)*.02*i,sx:i,sy:l,sz:i,rx:Math.sin(o)*.35,rz:-Math.cos(o)*.35},"matte",!1)}}function mo(n,e,t,i,s,r,a=0){n.add(he(.08,7,5),r,{x:e,y:t,z:i,sx:1.6*s,sy:.25*s,sz:1.1*s,ry:a},"matte",!1)}function mv(n,e,t,i,s){let r=Tt;if(i===0)n.add(k(.06,.065,.016,14),s.slab,{x:e,y:r+.008,z:t},"satin",!1),n.add(he(.05,8,5),s.moss,{x:e,y:r+.02,z:t,sy:.4},"matte",!1),Xs(n,e-.01,r+.03,t,.2,5,[s.leafDeep,s.leaf]),Nc(n,e+.025,r+.03,t+.015,.014,s.cap,s.white),n.add(he(.058,12,8),s.glass,{x:e,y:r+.07,z:t,sy:1.15},"glass",!1);else if(i===1){n.add(k(.045,.035,.06,12),s.terracotta,{x:e,y:r+.03,z:t},"matte",!1),n.add(he(.018,8,5),s.succulent,{x:e,y:r+.075,z:t},"matte",!1);for(let a=0;a<8;a+=1)n.within({x:e,y:r+.065,z:t,ry:a/8*Lt},()=>{n.add(Bt(.014,.05,5),a%2?s.succulent:s.leaf,{x:.022,y:.008,rz:-1.05},"matte",!1)})}else if(i===2)n.add(k(.055,.045,.014,14),s.slabDark,{x:e,y:r+.007,z:t},"satin",!1),n.add(he(.045,10,7),s.moss,{x:e,y:r+.058,z:t},"matte",!1),rn(n,e,r+.058,t,.046,.003,s.cord,"matte",1),Xs(n,e,r+.095,t,.3,6,[s.leafDeep,s.leaf,s.needleLight]);else if(i===3)n.add(k(.04,.032,.055,12),s.potWhite,{x:e,y:r+.0275,z:t},"satin",!1),n.add(la(.024,.07,8),s.needleLight,{x:e,y:r+.11,z:t},"matte",!1),n.add(la(.012,.03,6),s.needleLight,{x:e+.03,y:r+.12,z:t,rz:-.5},"matte",!1),n.add(Ze(.014),s.chalkPink,{x:e,y:r+.17,z:t},"matte",!1);else{n.add(k(.042,.042,.07,12),s.steel,{x:e,y:r+.035,z:t},"metal",!1);for(let a=0;a<7;a+=1){let o=a/7*Lt;n.add(Ze(.026),s.grass[a%s.grass.length],{x:e+Math.cos(o)*.022,y:r+.09+at(a,62)*.04,z:t+Math.sin(o)*.022},"matte",!1)}}}function gv(n,e,t,i){Uc(n,e,t,.21,.3,i);for(let s=0;s<9;s+=1){let r=s/9*Lt+at(s,71)*.5,a=.12+at(s,72)*.22,o=.55+at(s,73)*.6,l=[e+Math.cos(r)*a,o,t+Math.sin(r)*a];Kn(n,[e,.29,t],l,.011,.008,i.leafDeep,"matte",!1,5),n.within({x:l[0],y:l[1],z:l[2],ry:-r},()=>{n.add(he(.16,10,6),s%3?i.leafDeep:i.needleLight,{x:.12,y:-.05,sy:.1,sz:.75,rz:-.45},"satin"),n.add(_(.26,.012,.008),i.leaf,{x:.12,y:-.04,rz:-.45},"matte",!1)})}}function xv(n,e){let t=P.x0+.15,i=1.42,s=2.45,r=3.95;n.add(_(.26,.045,r-s,.012),e.slab,{x:t,y:i,z:(s+r)/2},"satin");for(let o of[s+.15,r-.15])n.add(_(.03,.16,.025),e.iron,{x:P.x0+.045,y:i-.1,z:o},"metal",!1),n.add(_(.2,.02,.025),e.iron,{x:P.x0+.12,y:i-.1,z:o,rz:.7},"metal",!1);let a=i+.0225;go(n,t+.02,a,2.62,.07,.1,e.potGlaze,.55,e,11,5),n.add(k(.06,.05,.11,12),e.potWhite,{x:t,y:a+.055,z:2.97},"satin");for(let o=0;o<7;o+=1){let l=.22+at(o,31)*.14;n.within({x:t,y:a+.1,z:2.97,ry:o/7*Lt},()=>{n.add(_(.008,l,.035),o%2?e.leafDeep:e.needleLight,{x:.02,y:l/2,rz:-.12},"matte",!1)})}n.add(k(.1,.07,.05,14),e.terracotta,{x:t,y:a+.025,z:3.3},"matte");for(let[o,l,c]of[[-.03,-.03,1],[.035,.01,.8],[-.02,.045,.7]])for(let d=0;d<7;d+=1)n.within({x:t+o,y:a+.055,z:3.3+l,ry:d/7*Lt,sx:c,sy:c,sz:c},()=>{n.add(Bt(.014,.05,5),d%2?e.succulent:e.leaf,{x:.02,y:.008,rz:-1.05},"matte",!1)});n.add(k(.055,.055,.09,12),e.steel,{x:t,y:a+.045,z:3.62},"metal"),Xs(n,t,a+.09,3.62,.5,7,[e.leafDeep,e.leaf,e.needleLight]),go(n,t+.02,a,3.87,.06,.09,e.terracotta,.45,e,23,4)}function yv(n,e){pv(n,e);for(let r of[-1,1])Ic(n,"back",[[r*2.62,.02],[r*2.5,.8],[r*2.46,1.6],[r*2.5,2.2],[r*2.3,2.48],[r*1.5,2.5],[r*.8,2.47]],e,r>0?1:2);Ic(n,"left",[[-3.3,.02],[-3.1,.9],[-3.3,1.7],[-3,2.5]],e,3),Ic(n,"left",[[-3.1,.9],[-2.6,1.4],[-2.25,2.1]],e,4),Ic(n,"back",[[4.25,.02],[4.15,1],[4.3,1.8],[4.1,2.5]],e,5);for(let r of[-1,1]){let a=r*2.12;n.add(_(.02,.02,.17),e.iron,{x:a,y:2.37,z:P.z0+.15},"metal",!1),A0(n,a,2.34,P.z0+.225,.3,.6,r>0?e.potWhite:e.terracotta,e,r>0?31:37)}n.add(_(.21,.02,.02),e.iron,{x:P.x0+.135,y:2.2,z:.1},"metal",!1),A0(n,P.x0+.23,2.18,.1,.28,.5,e.potGlaze,e,41),xv(n,e),go(n,-5.84,1.98,-.8,.08,.11,e.potWhite,0,e,47,0),zh(n,[-5.585,1.99,-1.15],[-5.585,1.99,-.42],5,.6,e.pothos,51),go(n,5.62,2,-3.62,.09,.11,e.terracotta,0,e,53,0),zh(n,[5.3,2,-3.285],[5.85,2,-3.285],5,.75,e.pothos,57),zh(n,[5.235,2,-4.2],[5.235,2,-3.4],5,.6,e.pothos,61);for(let r=0;r<Zi;r+=1){let{x:a,z:o}=ai(r);mv(n,a+.45,o+.15,r,e)}let t=.945;for(let[r,a]of[-1.62,1.62].entries()){let o=P.z0+.125;n.add(_(.6,.08,.085,.01),e.slab,{x:a,y:t+.04,z:o},"satin",!1),n.add(_(.56,.01,.065),e.soil,{x:a,y:t+.076,z:o},"matte",!1);for(let l=0;l<9;l+=1){let c=r*20+l,d=a-.24+l*.06,u=.03+at(c,41)*.05;n.add(Ze(.03),e.grass[c%e.grass.length],{x:d,y:t+.09+u,z:o+(at(c,42)-.5)*.03,sy:1.3},"matte",!1),l%3===1&&n.add(Ze(.012),r?"#b9a0e0":"#f6f1e4",{x:d,y:t+.135+u,z:o},"matte",!1)}}let i=0,s=(r,a)=>{let o=.7+at(i,53)*.7;i%3===2?mo(n,r,.004,a,o,e.mosses[i%e.mosses.length],i):R0(n,r,a,o,e,i),i+=1};for(let r=-4.25;r<4.25;r+=.36)s(r+(at(i,54)-.5)*.2,P.z0+.12+at(i,55)*.1);for(let[r,a]of[[-3.9,-2.1],[-.15,2.2]])for(let o=r;o<a;o+=.36)s(P.x0+.12+at(i,55)*.1,o+(at(i,54)-.5)*.2);n.add(he(.15,10,7),e.rock,{x:2.68,y:.06,z:4.22,sx:1.2,sy:.6},"satin"),mo(n,2.67,.12,4.22,1.15,e.moss),Xs(n,2.88,.02,4.32,.7,8,[e.leafDeep,e.leaf,e.needleLight]),R0(n,2.48,4.32,1.2,e,90),gv(n,3.5,4.12,e),Xs(n,5.38,.02,3.64,.6,7,[e.leafDeep,e.leaf]);for(let r=4;r<5.1;r+=.3)s(r+(at(i,54)-.5)*.12,4.36);for(let[r,a]of[[-1.6,.35],[2.05,2.9]])for(let o=r;o<a;o+=.32)s(5.82,o+(at(i,54)-.5)*.12);mo(n,-5.1,.262,4.33,1.1,e.moss),mo(n,-5.25,.18,4.2,.7,e.mosses[1]);for(let r=0;r<5;r+=1){let a=r/5*Lt+.3;mo(n,me.x+Math.cos(a)*.4,.12,me.z+Math.sin(a)*.4,.6,e.mosses[r%e.mosses.length],-a)}}function U0(n,e){let t=I0(j_,e);iv(n,t);for(let i of[-2.9,2.9])n.add(_(.03,.08,.012),t.iron,{x:i,y:2.1,z:P.z0+.04},"metal",!1),n.add(_(.025,.025,.18),t.iron,{x:i,y:2.12,z:P.z0+.13},"metal",!1),n.add(k(.004,.004,.08,4),t.iron,{x:i,y:2.07,z:P.z0+.21},"metal",!1),L0(n,i,1.66,P.z0+.21,t,1.3);sv(n,t),av(n,t),uv(n,t),ov(n,t),lv(n,t),cv(n,t),dv(n,t),hv(n,t),yv(n,t)}function F0(n,e){let t=e?["#5a4330","#634a35","#4f3a29","#6a4f38","#574032"]:["#b8875a","#c69566","#ab7a4e","#cf9f6e","#b48354"];n.fillStyle=e?"#2a1f16":"#6e4a2c",n.fillRect(0,0,512,512);let i=[[192,128,192],[256,256],[160,192,160],[128,224,160],[224,160,128],[96,256,160]];for(let s=0;s<16;s+=1){let r=s*32,a=s*173%512;i[s*5%i.length].forEach((o,l)=>{let c=t[(s*3+l*2)%t.length];for(let d of[a,a-512]){n.fillStyle=c,n.fillRect(d+1,r+1,o-2,30),n.fillStyle=e?"rgba(0,0,0,0.14)":"rgba(90,50,20,0.16)";for(let u=0;u<3;u+=1)n.fillRect(d+8,r+7+u*8+(l+u+s)%3,o-16,1);n.fillStyle=e?"rgba(255,255,255,0.04)":"rgba(255,240,210,0.18)",n.fillRect(d+4,r+3,o-8,2),(s+l*3)%4===1&&(n.fillStyle=e?"rgba(20,12,6,0.5)":"rgba(80,45,20,0.45)",n.beginPath(),n.ellipse(d+o*.35+s*17%40,r+16,6,3.5,0,0,Lt),n.fill()),n.fillStyle=e?"rgba(10,10,10,0.6)":"rgba(40,30,25,0.55)";for(let u of[6,o-8])for(let h of[8,22])n.fillRect(d+u,r+h,2,2)}a+=o})}}var _v={post:"#9c6b45",rail:"#8a5a3a",plaster:"#efe2c8",alcove:"#e4d2ae",paper:"#fbf7ee",lattice:"#a87a52",hinoki:"#ecd6ac",hinokiEdge:"#5a3b2a",leg:"#7a5236",chairWood:"#c9a072",bezel:"#efe9df",keys:"#f1ece4",keyPlate:"#c9c2b6",zabuton:["#34477a","#f4b3c8","#93b36e","#e58fae","#5b6fa6"],tuft:"#fbe6a0",rush:"#ddd3a0",rushLine:"#c2b67c",indigo:"#2f4a7a",pink:"#f4b3c8",deepPink:"#e58fae",matcha:"#93b36e",vermilion:"#d8423a",felt:"#c8323a",black:"#2a2224",gold:"#d9a935",cherry:"#c88d64",barrelWood:"#c4925e",engawa:"#b98a5e",engawaLine:"#8a6040",bamboo:"#8fb35a",bambooNode:"#6f8f42",bambooLeaf:"#5f9a44",pebbles:"#e8e2d6",ceramic:"#f1e9da",celadon:"#a9c9b0",iron:"#3a3432",pole:"#d9c38a",stone:"#9a958a",mount:"#7d8f86",scroll:"#f5eddb",ink:"#2a2624",trunk:"#6b4a3a",iris:"#7a5ec4",blossoms:["#f6b3c8","#fde3ec","#ec8fb0","#f9cddb","#e0789f"],pine:"#3f6a3e"},vv="#fff1d8",ga=.06,Lc=1.86;function Mv(n,e,t){let s=Lc-.035,r=ga+.22+.045;n.add(_(e-.06,s-r+.02,.01),t.paper,{y:(s+r)/2,z:.02},"matte",!1),n.add(_(e-.06,.22,.02),t.lattice,{y:ga+.03+.22/2,z:.02},"satin",!1);for(let a of[-1,1])n.add(_(.035,Lc-ga,.035),t.lattice,{x:a*(e/2-.0175),y:(ga+Lc)/2,z:.025},"satin",!1);for(let a of[ga+.0175,ga+.22+.03,Lc-.0175])n.add(_(e,.035,.035),t.lattice,{y:a,z:.025},"satin",!1);for(let a=1;a<3;a+=1)n.add(_(.012,s-r,.012),t.lattice,{x:-e/2+e*a/3,y:(s+r)/2,z:.03},"matte",!1);for(let a=1;a<6;a+=1)n.add(_(e-.07,.012,.012),t.lattice,{y:r+(s-r)*a/6,z:.03},"matte",!1)}function C0(n,e,t,i,s){let r=Math.max(1,Math.round((t-e)/.8)),a=(t-e)/r;for(let o=0;o<r;o+=1){let l=i(e+a*(o+.5));n.within({x:l.x,z:l.z,ry:l.ry},()=>Mv(n,a,s))}}function bv(n,e){let t=P.x1+.06,i=P.z1+.06;n.add(_(t-P.x0+.2,P.height,.12),e.plaster,{x:(P.x0-.2+t)/2,y:P.height/2,z:P.z0-.06}),n.add(_(.12,P.height,i-P.z0+.2),e.plaster,{x:P.x0-.06,y:P.height/2,z:(P.z0-.2+i)/2});let s=[P.x0+.05,-4.75,-2.5,2.5,4.4,P.x1-.05],r=[-2.1,-.1,2.2,P.z1-.05];for(let c of s)n.add(_(.1,P.height,.07),e.post,{x:c,y:P.height/2,z:P.z0+.035},"satin");for(let c of r)n.add(_(.07,P.height,.1),e.post,{x:P.x0+.035,y:P.height/2,z:c},"satin");n.add(k(.05,.056,P.height,12),e.trunk,{x:-3.35,y:P.height/2,z:P.z0+.05},"satin");let a=(c,d,u,h)=>{for(let[p,g]of h)n.add(_(g-p,d,u),e.rail,{x:(p+g)/2,y:c,z:P.z0+u/2},"satin",!1)};a(.025,.05,.06,[[P.x0,t]]),a(1.895,.07,.05,[[P.x0,-4.8],[-3.3,-2.45],[2.45,t]]),a(2.57,.06,.05,[[P.x0,t]]);for(let[c,d]of[[.025,.05],[1.895,.07],[2.57,.06]])n.add(_(.05,d,i-P.z0),e.rail,{x:P.x0+.025,y:c,z:(P.z0+i)/2},"satin",!1);let o=c=>({x:c,z:P.z0,ry:0}),l=c=>({x:P.x0,z:c,ry:Ht});for(let[c,d]of[[P.x0+.1,-4.8],[-3.3,-2.55],[2.55,4.35],[4.45,P.x1-.1]])C0(n,c,d,o,e);for(let[c,d]of[[P.z0+.1,-2.15],[-2.05,-.15],[-.05,2.15],[2.25,P.z1-.1]])C0(n,c,d,l,e);for(let c of[2.335,2.525])n.add(_(4.7,.03,.04),e.rail,{y:c,z:P.z0+.03},"satin",!1);for(let c=0;c<=30;c+=1)n.add(_(.014,.17,.02),e.lattice,{x:-2.3+c*(4.6/30),y:2.43,z:P.z0+.03},"matte",!1);for(let[c,d,u,h]of[[0,P.z1-.16,P.x1-P.x0,.32],[P.x1-.16,-.16,.32,P.z1-P.z0-.32]]){n.add(_(u,.008,h),e.engawa,{x:c,y:.004,z:d},"satin",!1);let p=3;for(let g=1;g<=p;g+=1){let x=-.16+.32*g/(p+1);u>h?n.add(_(u,.002,.004),e.engawaLine,{x:c,y:.0085,z:d+x},"matte",!1):n.add(_(.004,.002,h),e.engawaLine,{x:c+x,y:.0085,z:d},"matte",!1)}}n.add(_(P.x1-P.x0-.32,.012,.03),e.hinokiEdge,{x:-.16,y:.006,z:P.z1-.335},"satin",!1),n.add(_(.03,.012,P.z1-P.z0-.32),e.hinokiEdge,{x:P.x1-.335,y:.006,z:-.16},"satin",!1)}function Sv(n,e){n.add(_(1.3,2.12,.01),e.alcove,{x:-4.05,y:1.16,z:P.z0+.006},"matte",!1),n.add(_(1.4,.08,.06),e.post,{x:-4.05,y:2.22,z:P.z0+.03},"satin",!1),n.add(k(.003,.003,.08,4),e.ink,{x:-4.05,y:2.13,z:P.z0+.016},"matte",!1),Li(n,"x",-4.05-.25,-4.05+.25,2.08,P.z0+.02,.012,e.leg,"satin",!1,8),n.add(_(.44,1.05,.006),e.mount,{x:-4.05,y:1.55,z:P.z0+.016},"matte",!1),n.add(_(.34,.8,.006),e.scroll,{x:-4.05,y:1.56,z:P.z0+.02},"matte",!1);let i=P.z0+.024;for(let[s,r,a,o]of[[.03,1.5,.5,.35],[-.06,1.68,.22,-.7],[.08,1.36,.18,1],[-.02,1.78,.16,.2]])n.add(_(.012,a,.002),e.ink,{x:-4.05+s,y:r,z:i,rz:o},"matte",!1);for(let s=0;s<9;s+=1)n.add(k(.014,.014,.002,5),e.blossoms[s%e.blossoms.length],{x:-4.05-.1+at(s,7)*.22,y:1.4+at(s,8)*.45,z:i+.001,rx:Ht},"matte",!1);n.add(_(.03,.03,.002),e.vermilion,{x:-4.05+.12,y:1.26,z:i},"matte",!1),Li(n,"x",-4.05-.25,-4.05+.25,1.02,P.z0+.022,.016,e.black,"satin",!1,8);for(let s of[-1,1])n.add(k(.02,.02,.02,8),e.gold,{x:-4.05+s*.26,y:1.02,z:P.z0+.022,rz:Ht},"metal",!1);n.add(_(.5,.02,.3,.006),e.leg,{x:-4.05,y:.01,z:P.z0+.22},"satin",!1),n.add(k(.07,.085,.22,16),e.celadon,{x:-4.05,y:.13,z:P.z0+.22},"satin"),O0(n,-4.05,.24,P.z0+.22,.8,e)}function O0(n,e,t,i,s,r){let a=[[e,t,i],[e-.08*s,t+.4*s,i-.02],[e-.22*s,t+.62*s,i+.03]];for(let l=0;l+1<a.length;l+=1)Kn(n,a[l],a[l+1],.012*s,.008*s,r.trunk,"matte",!1,6);Kn(n,[e,t,i],[e+.16*s,t+.24*s,i+.04],.009*s,.006*s,r.trunk,"matte",!1,6);let o=0;for(let[l,c]of[[a[0],a[1]],[a[1],a[2]]])for(let d=1;d<=4;d+=1){let u=d/4.5,h=[l[0]+(c[0]-l[0])*u,l[1]+(c[1]-l[1])*u,l[2]+(c[2]-l[2])*u];n.add(Ze(.035*s),r.blossoms[o%r.blossoms.length],{x:h[0]+(at(o,9)-.5)*.06,y:h[1],z:h[2]+(at(o,10)-.5)*.06},"matte",!1),o+=1}n.add(Ze(.035*s),r.blossoms[2],{x:e+.16*s,y:t+.25*s,z:i+.04},"matte",!1),Kn(n,[e+.03,t,i+.02],[e+.05,t+.3*s,i+.03],.005,.004,r.bambooLeaf,"matte",!1,5);for(let l=0;l<3;l+=1){let c=l/3*Lt;n.add(Ze(.022*s),r.iris,{x:e+.05+Math.cos(c)*.02,y:t+.32*s,z:i+.03+Math.sin(c)*.02,sy:1.4},"matte",!1)}for(let[l,c]of[[.01,.12],[.06,-.18]])n.add(_(.012,.32*s,.026),r.bambooLeaf,{x:e+l,y:t+.15*s,z:i-.02,rz:c},"matte",!1)}function B0(n,e,t,i,s,r){n.within({x:e,y:t,z:i,sx:s,sy:s,sz:s},()=>{for(let a of[-1,1])for(let o of[-1,1])n.add(_(.025,.72,.025),r.leg,{x:a*.12,y:.36,z:o*.12},"satin",!1);n.add(_(.22,.46,.22),vv,{y:.45},"glow",!1);for(let a of[.22,.45,.68])for(let o of[-1,1])n.add(_(.25,.018,.018),r.leg,{y:a,z:o*.115},"satin",!1),n.add(_(.018,.018,.25),r.leg,{x:o*.115,y:a},"satin",!1)})}function Ev(n,e,t,i){let s=ri;n.add(_(.46,.045,.44,.015),i.chairWood,{x:e,y:.28,z:s},"satin"),n.add(_(.42,.03,.42,.015),i.zabuton[t%i.zabuton.length],{x:e,y:.3175,z:s+.01},"matte"),n.add(he(.012,6,4),i.tuft,{x:e,y:.334,z:s+.01},"matte",!1);for(let o of[-1,1]){for(let l of[-1,1])n.add(_(.04,.26,.04),i.chairWood,{x:e+o*.19,y:.13,z:s+l*.17},"satin");n.add(_(.02,.02,.34),i.chairWood,{x:e+o*.19,y:.08,z:s},"satin",!1),n.add(_(.04,.6,.04),i.chairWood,{x:e+o*.2,y:.6,z:s-.2,rx:-.06},"satin")}n.add(_(.12,.46,.016),i.chairWood,{x:e,y:.6,z:s-.215,rx:-.06},"satin",!1),n.add(k(.025,.025,.004,5),i.deepPink,{x:e,y:.7,z:s-.205,rx:Ht-.06},"matte",!1);let r=.5,a=Math.asin(.2/r);n.within({x:e,y:.86,z:s-.214+r*Math.cos(a)},()=>{n.add(tt(r,.022,a*2,6,12),i.chairWood,{rz:Ht-a,rx:-Ht},"satin")})}function wv(n,e){for(let t=0;t<Zi;t+=1){let{x:i,z:s}=ai(t),r=Zn.width+(t===0?.2:0),a=Zn.depth;n.add(_(r,.04,a,.012),e.hinoki,{x:i,y:Tt-.02,z:s},"satin"),n.add(_(r-.04,.03,a-.04),e.hinokiEdge,{x:i,y:Tt-.055,z:s},"satin",!1);for(let d of[-1,1]){for(let u of[-1,1])n.add(_(.05,.6,.05),e.leg,{x:i+d*(r/2-.07),y:.3,z:s+u*(a/2-.07)},"satin");n.add(_(.03,.03,a-.14),e.leg,{x:i+d*(r/2-.07),y:.12,z:s},"satin",!1)}let o=s+a/2-.07,l=r-.19;n.add(_(l,.22,.008),e.paper,{x:i,y:.46,z:o},"matte",!1);for(let d=0;d<=6;d+=1)n.add(_(.012,.22,.014),e.leg,{x:i-l/2+l*d/6,y:.46,z:o+.006},"matte",!1);for(let d of[.355,.46,.565])n.add(_(l,.012,.014),e.leg,{x:i,y:d,z:o+.006},"matte",!1);n.add(_(.22,.014,.14,.006),e.chairWood,{x:i,y:Tt+.007,z:s+.2},"satin"),n.add(_(.04,.16,.03),e.chairWood,{x:i,y:.76,z:s+.22},"satin"),n.add(_(.64,.4,.035,.014),e.bezel,{x:i,y:1,z:s+.2},"satin"),n.add(_(.38,.018,.13,.006),e.keys,{x:i,y:Tt+.009,z:s-.12},"satin"),n.add(_(.34,.006,.1),e.keyPlate,{x:i,y:Tt+.02,z:s-.12},"matte",!1),n.add(_(.06,.024,.09,.011),e.keys,{x:i+.29,y:Tt+.012,z:s-.12},"satin",!1);let c=t%3;if(t===0)B0(n,i-.55,Tt,s+.12,.42,e);else if(c===0)n.add(k(.06,.06,.01,16),e.leg,{x:i-.38,y:Tt+.005,z:s-.05},"satin",!1),n.add(k(.035,.03,.08,14),e.celadon,{x:i-.38,y:Tt+.05,z:s-.05},"satin",!1);else if(c===1){n.add(_(.18,.05,.11,.01),e.indigo,{x:i-.4,y:Tt+.025,z:s+.05},"satin",!1),Kn(n,[i-.42,Tt+.05,s+.05],[i-.36,Tt+.13,s+.04],.012,.008,e.trunk,"matte",!1,6),Kn(n,[i-.36,Tt+.13,s+.04],[i-.45,Tt+.18,s+.06],.008,.006,e.trunk,"matte",!1,6);for(let[d,u,h]of[[-.45,.19,.045],[-.35,.15,.04],[-.41,.23,.035]])n.add(Ze(h),e.pine,{x:i+d,y:Tt+u,z:s+.05,sy:.45},"matte",!1)}else{n.add(_(.2,.002,.28),e.scroll,{x:i-.36,y:Tt+.001,z:s-.05,ry:.15},"matte",!1);for(let[d,u]of[[-.06,.12],[.02,.16],[.08,.08]])n.add(_(.012,.002,u),e.ink,{x:i-.36+d*.4,y:Tt+.0025,z:s-.05+d,ry:.15},"matte",!1);n.add(_(.08,.02,.13,.006),e.black,{x:i-.54,y:Tt+.01,z:s+.08},"satin",!1),n.add(k(.005,.005,.16,6),e.pole,{x:i-.22,y:Tt+.008,z:s+.1,rz:Ht,ry:.4},"satin",!1)}Ev(n,i,t,e)}}function Tv(n,e){n.add(k(1.3,1.3,.01,48),e.rush,{x:me.x,y:.005,z:me.z},"matte",!1);for(let t=0;t<8;t+=1)rn(n,me.x,.0105,me.z,.25+t*.12,.003,e.rushLine,"matte",.4);rn(n,me.x,.011,me.z,1.25,.035,e.indigo),rn(n,me.x,.012,me.z,1.16,.012,e.pink),n.add(k(.82,.82,.04,48),e.cherry,{x:me.x,y:Ws-.02,z:me.z},"satin"),n.add(tt(.82,.022,Lt,8,48),e.black,{x:me.x,y:Ws-.02,z:me.z,rx:Ht},"satin"),rn(n,me.x,Ws+.001,me.z,.7,.004,e.gold,"metal",.4),rn(n,me.x,Ws-.07,me.z,.5,.03,e.black,"satin",1);for(let t=0;t<4;t+=1){let i=t/4*Lt+Math.PI/4;n.within({x:me.x+Math.cos(i)*.52,y:.3,z:me.z+Math.sin(i)*.52,ry:-i},()=>{n.add(_(.05,.6,.05,.01),e.black,{rz:.1},"satin")})}for(let[t,i]of us.entries()){let s=Math.atan2(i.z-me.z,i.x-me.x);n.add(k(.17,.17,.27,16),e.barrelWood,{x:i.x,y:.135,z:i.z},"satin");for(let r of[.03,.24])rn(n,i.x,r,i.z,.172,.01,e.black,"satin",1);n.add(_(.38,.05,.38,.022),e.zabuton[t%e.zabuton.length],{x:i.x,y:.295,z:i.z,ry:-s},"matte"),n.add(he(.012,6,4),e.tuft,{x:i.x,y:.321,z:i.z},"matte",!1)}}function Av(n,e){let{x0:t,x1:i,z0:s,z1:r}=nn,a=(t+i)/2,o=(s+r)/2,l=i-t,c=r-s;for(let g of[t+.07,i-.07])for(let x of[s+.08,r-.08])n.add(_(.05,.27,.05),e.leg,{x:g,y:.135,z:x},"satin");for(let g of[s+.08,r-.08])n.add(_(l-.14,.03,.03),e.leg,{x:a,y:.08,z:g},"satin",!1);n.add(_(l,.035,c,.012),e.chairWood,{x:a,y:.287,z:o},"satin"),n.add(_(l+.02,.012,c+.02),e.felt,{x:a,y:.31,z:o},"matte"),n.add(_(.012,.15,c+.02),e.felt,{x:i+.016,y:.24,z:o},"matte",!1);for(let g of[s-.016,r+.016])n.add(_(l+.02,.15,.012),e.felt,{x:a,y:.24,z:g},"matte",!1);for(let[g,x]of yh.entries())n.add(_(.42,.03,.42,.015),g?e.pink:e.matcha,{x:i-.25,y:.331,z:x.z},"matte"),n.add(he(.012,6,4),e.tuft,{x:i-.25,y:.347,z:x.z},"matte",!1);let d={x:-5.4,z:4.3},u={radius:.58,height:.2,base:1.96};n.add(_(.18,.1,.18,.02),e.stone,{x:d.x,y:.05,z:d.z},"matte"),n.add(k(.016,.016,2.1,8),e.pole,{x:d.x,y:1.1,z:d.z},"satin"),n.add(Bt(u.radius,u.height,24),e.vermilion,{x:d.x,y:u.base+u.height/2,z:d.z},"satin"),rn(n,d.x,u.base,d.z,u.radius,.008,e.black,"satin",1),rn(n,d.x,u.base+u.height*(1-.3/u.radius)+.004,d.z,.3,.01,"#fbf3ea","matte",1);let h=Math.hypot(u.radius,u.height),p=Math.atan2(u.height,u.radius);for(let g=0;g<16;g+=1){let x=g/16*Lt;n.within({x:d.x,z:d.z,ry:-x},()=>{n.add(_(h,.006,.006),"#8a2a22",{x:u.radius/2,y:u.base+u.height/2+.004,rz:-p},"matte",!1)})}n.add(he(.03,10,8),e.black,{x:d.x,y:u.base+u.height+.01,z:d.z},"satin",!1),B0(n,-5.64,0,2.1,1,e)}function Rv(n,e){let t=(ct.x0+ct.x1)/2,i=(ct.z0+ct.z1)/2,s=ct.x1-ct.x0,r=ct.z1-ct.z0,a=ct.z0-.004;n.add(_(s,.82,r,.012),e.leg,{x:t,y:.41,z:i});for(let c=0;c<3;c+=1){let d=(c-1)*(s/3);n.add(_(s/3-.04,.17,.012),e.chairWood,{x:t+d,y:.7,z:a},"satin",!1),n.add(_(.1,.016,.016),e.iron,{x:t+d,y:.7,z:a-.01},"metal",!1)}for(let c of[-1,1]){let d=c*(s/4),u=s/2-.04;n.add(_(u,.5,.01),e.paper,{x:t+d,y:.33,z:a},"matte",!1);for(let h of[.085,.33,.575])n.add(_(u,.016,.014),e.chairWood,{x:t+d,y:h,z:a-.006},"satin",!1);for(let h=0;h<=4;h+=1)n.add(_(.014,.5,.014),e.chairWood,{x:t+d-u/2+u*h/4,y:.33,z:a-.006},"satin",!1);n.add(k(.016,.016,.006,10),e.black,{x:t+d-c*(u/2-.06),y:.33,z:a-.014,rx:Ht},"satin",!1)}n.add(_(s+.06,.04,r+.06,.012),e.hinoki,{x:t,y:.84,z:i},"satin");let o=.86,l=t-.42;rn(n,l,o+.01,i,.07,.008,e.iron,"metal",1),n.add(he(.1,16,10),e.iron,{x:l,y:o+.09,z:i,sy:.8},"metal"),n.add(k(.04,.045,.02,14),e.iron,{x:l,y:o+.17,z:i},"metal",!1),n.add(he(.014,8,6),e.iron,{x:l,y:o+.188,z:i},"metal",!1),n.add(k(.011,.018,.09,8),e.iron,{x:l-.11,y:o+.11,z:i,rz:.9},"metal",!1),n.add(tt(.085,.008,Math.PI,6,14),e.iron,{x:l,y:o+.13,z:i,ry:Ht},"metal",!1),n.add(k(.04,.04,.06,16),e.black,{x:t-.17,y:o+.03,z:i-.04},"satin",!1),n.add(he(.04,14,8),e.black,{x:t-.17,y:o+.06,z:i-.04,sy:.35},"satin",!1),rn(n,t-.17,o+.04,i-.04,.041,.003,e.gold,"metal",1),n.add(k(.012,.012,.045,8),e.pole,{x:t-.05,y:o+.0225,z:i+.08},"satin",!1),n.add(k(.03,.012,.055,12),e.pole,{x:t-.05,y:o+.072,z:i+.08},"matte",!1);for(let[c,d]of[[.1,e.celadon],[.22,e.pink]])n.add(k(.035,.03,.08,14),d,{x:t+c,y:o+.04,z:i-.05},"satin",!1);n.add(k(.11,.09,.015,20),e.ceramic,{x:t+.43,y:o+.008,z:i+.02},"satin",!1);for(let[c,d,u]of[[-.04,-.02,e.pink],[.04,-.01,"#fbf6ee"],[0,.05,e.deepPink]])n.add(he(.032,10,8),u,{x:t+.43+c,y:o+.04,z:i+.02+d,sy:.8},"satin",!1)}function Cv(n,e){let{x:t,z:i}=In;n.add(_(.42,.18,.42,.015),e.leg,{x:t,y:.09,z:i},"satin"),n.add(he(.2,18,12),e.indigo,{x:t,y:.41,z:i,sy:1.15},"satin"),rn(n,t,.43,i,.2,.012,e.ceramic,"satin",1),rn(n,t,.33,i,.19,.006,e.ceramic,"satin",1),n.add(k(.13,.15,.08,18),e.indigo,{x:t,y:.66,z:i},"satin",!1),n.add(k(.16,.16,.02,20),e.black,{x:t,y:.705,z:i},"satin",!1),rn(n,t,.718,i,.03,.006,e.gold,"metal",1),n.add(k(.007,.007,.4,6),e.pole,{x:t+.02,y:.725,z:i+.05,rz:Ht,ry:.15},"satin",!1),n.add(k(.035,.035,.05,12),e.pole,{x:t-.2,y:.74,z:i+.08},"satin",!1)}function P0(n,e,t,i,s){n.add(_(.42,.3,.42,.015),s.leg,{x:e,y:.15,z:t},"satin"),n.add(_(.44,.03,.44,.01),s.black,{x:e,y:.3,z:t},"satin",!1),n.add(_(.37,.012,.37),s.pebbles,{x:e,y:.31,z:t},"matte",!1),[[-.08,-.06],[.07,-.09],[.1,.06],[-.05,.09],[0,0]].forEach(([a,o],l)=>{let c=(i?1.9:1.3)+at(l,11)*.45,d=(at(l,12)-.5)*.08,u=[e+a,.31,t+o],h=[e+a+d*c,.31+c,t+o+d*.5*c];Kn(n,u,h,.024,.018,s.bamboo,"satin",!0,8);for(let p=.32;p<c-.05;p+=.32){let g=p/c;rn(n,u[0]+(h[0]-u[0])*g,u[1]+p,u[2]+(h[2]-u[2])*g,.022,.005,s.bambooNode,"satin",1)}for(let p=0;p<5;p+=1){let g=.62+p*.08,x=at(l*5+p,13)*Lt;n.add(Ze(.05),s.bambooLeaf,{x:u[0]+(h[0]-u[0])*g+Math.cos(x)*.09,y:u[1]+c*g,z:u[2]+(h[2]-u[2])*g+Math.sin(x)*.09,ry:-x,sx:2.6,sy:.25,sz:.7,rz:-.3},"matte",!1)}})}function Pv(n,e){let[t,i,s,r]=da;if(t&&P0(n,t.x,t.z,!0,e),r&&P0(n,r.x,r.z,!1,e),i){let{x:a,z:o}=i;n.add(k(.22,.17,.34,18),e.indigo,{x:a,y:.17,z:o},"satin"),rn(n,a,.34,o,.215,.018,e.ceramic,"satin",1),n.add(k(.2,.2,.02,16),"#4a3424",{x:a,y:.32,z:o},"matte",!1);let l=[[a,.32,o],[a-.06,.85,o+.02],[a+.05,1.22,o-.02]];Kn(n,l[0],l[1],.05,.035,e.trunk,"matte",!0,8),Kn(n,l[1],l[2],.035,.025,e.trunk,"matte",!0,8);for(let[c,d]of[[.4,.32],[2.4,.3],[4.3,.28]])Kn(n,[a-.02,1,o],[a+Math.cos(c)*d,1.25,o+Math.sin(c)*d],.016,.008,e.trunk,"matte",!1,6);for(let c=0;c<18;c+=1){let d=at(c,14)*Lt,u=at(c,15)*.3;n.add(Ze(.08+at(c,16)*.05),e.blossoms[c%e.blossoms.length],{x:a+Math.cos(d)*u,y:1.16+at(c,17)*.32,z:o+Math.sin(d)*u,ry:d},"matte")}}if(s){let{x:a,z:o}=s;n.add(_(.46,.1,.32,.015),e.black,{x:a,y:.05,z:o},"satin"),n.add(k(.17,.14,.07,20),e.celadon,{x:a,y:.135,z:o},"satin"),n.add(k(.155,.155,.004,18),"#9fc6d6",{x:a,y:.166,z:o},"glass",!1),O0(n,a,.17,o,1.1,e)}}function zv(n,e){let t=(rt.z0+rt.z1)/2,i=rt.z1-rt.z0,s=rt.x+.0365;n.add(_(.03,1.06,i+.06),e.post,{x:rt.x+.005,y:1.45,z:t},"satin",!1),n.add(_(.02,1,i),e.paper,{x:rt.x+.025,y:1.45,z:t},"matte",!1);for(let r of[1.97,.93])n.add(_(.045,.04,i+.08),e.post,{x:rt.x+.035,y:r,z:t},"satin",!1);for(let r of[rt.z0-.02,rt.z1+.02])n.add(_(.045,1.08,.04),e.post,{x:rt.x+.035,y:1.45,z:r},"satin",!1);for(let[r,a,o,l]of[[.62,1.84,.12,.1],[.58,1.8,.08,1.2],[.66,1.76,.1,-.5],[.5,1.83,.14,.05],[.47,1.78,.07,1.3]])n.add(_(.002,o,.014),e.ink,{x:s,y:a,z:t+r,rx:l},"matte",!1);n.add(_(.002,.04,.04),e.vermilion,{x:s,y:1.66,z:t+.6},"matte",!1),n.add(_(.08,.025,i,.008),e.post,{x:rt.x+.075,y:.905,z:t},"satin",!1);for(let r of[-.4,-.3])n.add(k(.006,.006,.14,6),e.pole,{x:rt.x+.08,y:.925,z:t+r,rx:Ht},"satin",!1),n.add(Bt(.008,.03,6),e.ink,{x:rt.x+.08,y:.925,z:t+r-.085,rx:-Ht},"matte",!1);n.add(_(.06,.02,.1,.006),e.black,{x:rt.x+.08,y:.928,z:t+.35},"satin",!1)}function k0(n,e){let t=I0(_v,e);bv(n,t),Sv(n,t),wv(n,t),zv(n,t),Tv(n,t),Av(n,t),Rv(n,t),Cv(n,t),Pv(n,t)}function H0(n,e){let t=e?["#5e5a3a","#56522f"]:["#d8d09a","#ccc387"];n.fillStyle=e?"#2a281a":"#8a8050",n.fillRect(0,0,512,512);let i=(s,r,a,o,l)=>{let c=a>o;n.fillStyle=t[l],n.fillRect(s+1,r+1,a-2,o-2);let d=c?o:a;for(let u=10;u<d-10;u+=4)n.fillStyle=u%12===2?e?"rgba(255,255,255,0.035)":"rgba(255,255,230,0.22)":e?"rgba(0,0,0,0.12)":"rgba(110,100,40,0.13)",c?n.fillRect(s+2,r+u,a-4,1):n.fillRect(s+u,r+2,1,o-4);for(let u of[1,d-8])n.fillStyle=e?"#1e2338":"#34416a",c?n.fillRect(s+1,r+u,a-2,7):n.fillRect(s+u,r+1,7,o-2),n.fillStyle=e?"#3a4466":"#7484b0",c?n.fillRect(s+1,r+u+3,a-2,1):n.fillRect(s+u+3,r+1,1,o-2)};for(let s=0;s<2;s+=1)for(let r=0;r<2;r+=1){let a=r*256,o=s*256;(s+r)%2===0?(i(a,o,256,128,0),i(a,o+128,256,128,1)):(i(a,o,128,256,1),i(a+128,o,128,256,0))}}var Iv=new Set(["forest","sakura","spring","midautumn","halloween","christmas"]);function Bh(n){return n&&Iv.has(n)?n:null}var Lv={forest:{light:{wall:"#f1f3e6",wallLow:"#a9bf8b",trim:"#8a6a48",skirt:"#e3e0cf",sky:"#bfe1f2",frame:"#7b5b3d",deskTop:"#cfa57a",deskFrame:"#73825f",chair:"#3f6a4a",seat:"#d29a3e",wood:"#8a5f3c",woodLight:"#a97a4e",sofa:"#3f6e4c",cushion:"#e2a93f",rug:"#dccda4",rugEdge:"#a8743a",rugLounge:"#7d9f62",pot:"#b9643f",leaf:"#2f6e3e",leafLight:"#7fb35a",counter:"#7b5b3d",top:"#ece0c4",lampShade:"#ffe6a8"},dark:{wall:"#334038",wallLow:"#3f5643",trim:"#5c4632",skirt:"#2a2620",sky:"#15233c",frame:"#4d3a28",deskTop:"#7d5d40",deskFrame:"#2e3a2c",chair:"#2f4d37",seat:"#93692c",wood:"#5a3e28",woodLight:"#6f4e33",sofa:"#2f5239",cushion:"#a87a2c",rug:"#4c4532",rugEdge:"#6a5228",rugLounge:"#3f5636",pot:"#8a4a30",leaf:"#3f7d4a",leafLight:"#62a05a",counter:"#4d3a28",top:"#6b5c46",lampShade:"#ffd68a"}},sakura:{light:{wall:"#fcf4ee",wallLow:"#f3c3d2",trim:"#b7845d",skirt:"#efe2d8",sky:"#c4e4fb",frame:"#a9744e",deskTop:"#ecd8bc",deskFrame:"#7c86a6",chair:"#3b4c7e",seat:"#5b6fa6",wood:"#a9744e",woodLight:"#c99a70",sofa:"#93b36e",cushion:"#f4b3c8",rug:"#f6d5df",rugEdge:"#e58fae",rugLounge:"#dcd2a0",pot:"#34507e",leaf:"#f19aba",leafLight:"#8cc06a",counter:"#a9744e",top:"#f8ede4",lampShade:"#ffe2ea"},dark:{wall:"#41363f",wallLow:"#6b4459",trim:"#6e4a34",skirt:"#2c2428",sky:"#1c2452",frame:"#5c3d2b",deskTop:"#7d6450",deskFrame:"#3c4260",chair:"#2b3766",seat:"#3d4c80",wood:"#5c3d2b",woodLight:"#6e4a34",sofa:"#4f6c3f",cushion:"#a8607f",rug:"#523845",rugEdge:"#8a4f68",rugLounge:"#4c4832",pot:"#2a3a64",leaf:"#e08aab",leafLight:"#5f904a",counter:"#5c3d2b",top:"#6e5c50",lampShade:"#ffc8da"}},spring:{light:{wallLow:"#c9473c",rugLounge:"#d4473d",cushion:"#e3b24f",rug:"#f0d2c4"},dark:{wallLow:"#6e2622",rugLounge:"#7a2a24",cushion:"#a9802f",rug:"#4a2a26"}},midautumn:{light:{sky:"#26315f",wallLow:"#d9d5ea",rugLounge:"#d8d3ea"},dark:{sky:"#121a3a",wallLow:"#3b3a56",rugLounge:"#33324c"}},halloween:{light:{sky:"#4a3270",wallLow:"#ddd0e6",rugLounge:"#e7c49a",cushion:"#e8892f"},dark:{sky:"#22163a",wallLow:"#3a2d47",rugLounge:"#5a3a24",cushion:"#a85a22"}},christmas:{light:{wallLow:"#3d7553",rugLounge:"#c23b3e",cushion:"#c23b3e",sky:"#d6e4ef"},dark:{wallLow:"#24452f",rugLounge:"#6e2426",cushion:"#7c2a2c"}}};function K0(n,e,t){return e?{...n,...Lv[e][t?"dark":"light"]}:n}var Dv=new Set;function J0(n){return n==="forest"||n==="sakura"?z0:Dv}function j0(n,e,t){if(e==="forest")F0(n,t);else if(e==="sakura")H0(n,t);else return!1;return!0}function kh(n){return n==="midautumn"||n==="halloween"}function Ot(n,e){let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}var Kt="#d9a935",_o=[-2.9,2.9],xt=.636,xr=P.z0+.078,ya=1.06,Uh=.945;function Hh(n,e,t,i,s=Kt,r=i?Kt:"#c81e1e"){let a=P.z0+.34;n.add(_(.03,.03,.36),"#5b4636",{x:e,y:2.42,z:P.z0+.18},"satin",!1),n.add(k(.006,.006,.2,5),"#3b2f26",{x:e,y:2.31,z:a},"matte",!1),i?n.add(he(.15,14,10),t,{x:e,y:2.05,z:a},"glow",!1):n.add(he(.17,14,10),t,{x:e,y:2.03,z:a,sx:1.05,sy:.82,sz:1.05},"glow",!1);for(let o of[2.19,1.88])n.add(k(.07,.07,.035,14),s,{x:e,y:o,z:a},"metal",!1);n.add(k(.008,.03,.18,6),r,{x:e,y:1.77,z:a},"matte",!1)}function Q0(n,e){let t=0,i=(s,r,a)=>{let o=Math.max(1,Math.round((r-s)/1.6)),l=(r-s)/o;for(let c=0;c<o;c+=1)for(let d=c===0?0:1;d<=7;d+=1){let u=d/7;n.add(he(.028,8,6),e[t%e.length],a(s+(c+u)*l,Math.sin(u*Math.PI)*.16),"glow",!1),t+=1}};i(P.x0+.2,P.x1-.2,(s,r)=>({x:s,y:2.47-r,z:P.z0+.06})),i(P.z0+.3,P.z1-.2,(s,r)=>({x:P.x0+.06,y:2.47-r,z:s}))}function ep(n,e,t){let i=P.z0+.072;n.add(k(.26,.26,.01,32),e,{x:1.55,y:1.9,z:i,rx:Math.PI/2},"glow",!1);for(let[s,r,a]of[[-.08,.06,.06],[.09,-.05,.045],[.02,-.12,.03]])n.add(k(a,a,.01,14),t,{x:1.55+s,y:1.9+r,z:i+.004,rx:Math.PI/2},"glow",!1)}function Vc(n){n.add(k(.2,.17,.02,24),"#fbfaf6",{x:me.x,y:xt+.01,z:me.z},"satin",!1)}function Fh(n,e,t,i,s,r,a,o){n.add(he(.048,10,8),s,{x:e,y:t+.05,z:i,sx:1.35,sy:.9,sz:.9},"satin",!1),n.add(he(.04,10,8),r,{x:e+a*.018,y:t+.04,z:i+.012,sx:1.1},"satin",!1),n.add(he(.032,10,8),s,{x:e+a*.052,y:t+.092,z:i},"satin",!1),n.add(Bt(.009,.028,6),"#3a2f28",{x:e+a*.092,y:t+.09,z:i,rz:-a*Math.PI/2},"matte",!1),n.add(_(.07,.012,.034),s,{x:e-a*.075,y:t+.062,z:i,rz:a*.45},"satin",!1),o&&n.add(he(.011,8,6),o,{x:e+a*.066,y:t+.1,z:i+.024},"matte",!1),n.add(he(.006,6,4),"#1a1614",{x:e+a*.068,y:t+.1,z:i+.03},"matte",!1)}function Vh(n,e){n.add(_(4.3,.07,.001),e,{y:ya+.035,z:xr-5e-4},"glow",!1)}function yr(n,e,t,i,s){n.add(Bt(t,i,16),s,{x:e,y:ya+.04+i/2,z:xr-.0015,sz:.001/t},"glow",!1)}var xo=["#3f7d4a","#6aa865","#4f8a5b","#86b96f","#356f42"],Oc=["#f6f1e4","#f2c94c","#a07ad6","#e8735a"],Nv=["#e0913a","#c8553a"];function Uv(n,e,t,i,s,r){if(n.add(k(i*.32,i*.42,i*1.1,8),"#efe6d2",{x:e,y:i*.55,z:t},"matte",!1),n.add(he(i,12,8),s,{x:e,y:i*1.12,z:t,sy:.6},"satin",!1),!!r){for(let a=0;a<5;a+=1){let o=a/5*Math.PI*2+.4;n.add(he(i*.16,6,4),"#fbf6ee",{x:e+Math.cos(o)*i*.62,y:i*1.36,z:t+Math.sin(o)*i*.62},"matte",!1)}n.add(he(i*.18,6,4),"#fbf6ee",{x:e,y:i*1.7,z:t},"matte",!1)}}function Fv(n,e){let t=0,i=(o,l,c,d)=>{for(let u=0;u<=l;u+=.11){let h=1.1-u/Math.max(l,.01)*.4,p=Ot(t,13)>.9?Nv[t%2]:xo[t%xo.length],g=d(u);n.add(Ze(.07),p,{...g,sx:h,sy:h,sz:h*.6,ry:o},"matte",!1),t%4===2&&n.add(Ze(.034),Oc[(t>>2)%Oc.length],{x:g.x+c.x,y:g.y-.03,z:g.z+c.z},"matte",!1),t+=1}},s=0;for(let o=P.x0+.25;o<P.x1-.1;o+=.3,s+=1){let l=Math.abs(o)<2.6,c=.18+Ot(s,1)*(l?.14:Math.abs(o)>4.7?.9:.5),d=P.z0+(l?.11:.07);i(s,c,{x:0,z:.05},u=>({x:o+Math.sin(u*9+s)*.03,y:2.5-u,z:d}))}for(let o=P.z0+.4;o<P.z1-.2;o+=.34,s+=1){let l=o>-2.1&&o<-.1||o>.25&&o<2.05,c=.18+Ot(s,1)*(l?.24:.5);i(s,c,{x:.05,z:0},d=>({x:P.x0+.07,y:2.5-d,z:o+Math.sin(d*9+s)*.03}))}for(let[o,l]of[[-2.75,P.z0+.28],[2.75,P.z0+.28],[P.x0+.3,2.12]]){for(let c=0;c<6;c+=1){let d=c/6*Math.PI*2;n.add(Ze(.07),xo[c%xo.length],{x:o+Math.cos(d)*.13,y:.1+c%2*.06,z:l+Math.sin(d)*.1,sx:1.6,sy:.7,sz:1.2,ry:d},"matte",!1)}n.add(Ze(.07),xo[1],{x:o,y:.2,z:l,sx:1.3,sy:1.1,sz:1.3},"matte",!1)}let r=e?"#b8392f":"#d6453b",a=e?"#7d5230":"#a0673a";for(let[o,l,c,d,u]of[[-2.42,P.z0+.3,.075,r,!0],[-2.3,P.z0+.42,.05,r,!0],[3.05,P.z0+.32,.065,a,!1],[3.15,P.z0+.22,.045,a,!1],[P.x0+.32,1.85,.06,r,!0],[5.6,-.7,.07,a,!1],[5.5,-.55,.05,r,!0],[-1.15,4.32,.05,a,!1]])Uv(n,o,l,c,d,u);for(let[o,l,c]of[[-1.35,4.28,1],[-1.62,4.36,.7]])n.add(he(.13*c,10,8),e?"#5d6560":"#a3aaa2",{x:o,y:.05*c,z:l,sy:.55},"satin",!1),n.add(he(.11*c,10,8),e?"#3f6a3e":"#7fae5c",{x:o+.01,y:.085*c,z:l,sx:.95,sy:.32,sz:.9},"matte",!1);n.add(k(.065,.055,.15,14),e?"#7fb6d6":"#cfe8f4",{x:me.x,y:xt+.075,z:me.z},"glass",!1);for(let o=0;o<7;o+=1){let l=o/7*Math.PI*2,c=.18+Ot(o,14)*.15,d=.2+Ot(o,15)*.08,u=me.x+Math.cos(l)*Math.sin(c)*d,h=me.z+Math.sin(l)*Math.sin(c)*d;n.add(k(.004,.004,d,4),"#4f8a4a",{x:(me.x+u)/2,y:xt+.08+d/2,z:(me.z+h)/2,rx:Math.sin(l)*c,rz:-Math.cos(l)*c},"matte",!1),n.add(Ze(.032),Oc[o%Oc.length],{x:u,y:xt+.08+d,z:h},"matte",!1)}yr(n,-1,1,.3,e?"#1f3a35":"#a9d2c0"),yr(n,1.1,.95,.24,e?"#1f3a35":"#a9d2c0"),Vh(n,e?"#1b2e22":"#8fc07f");for(let o=0;o<11;o+=1){let l=-1.9+o*.38+(Ot(o,16)-.5)*.12,c=.28+Ot(o,17)*.32,d=o%3!==1,u=e?d?"#1d3627":"#24402f":d?"#4f8f5a":"#79ad74",h=c*.34;n.add(Bt(h,c,6),u,{x:l,y:ya+.05+c/2,z:xr+(d?.003:.0015),sz:.002/h},"glow",!1)}if(Fh(n,-.3,Uh,P.z0+.1,"#3f7fcf","#f2c84b",1),Fh(n,.32,Uh,P.z0+.1,"#8a6a4a","#e2643a",-1),e)for(let o=0;o<20;o+=1){let l=P.x0+.5+Ot(o,18)*(P.x1-P.x0-1.2),c=P.z0+.4+Ot(o,19)*(P.z1-P.z0-.9);n.add(he(.018,6,4),o%3?"#e8f58a":"#ffd86b",{x:l,y:1.35+Ot(o,20)*.95,z:c},"glow",!1)}}var Bc=["#f6b3c8","#fde3ec","#ec8fb0","#f9cddb","#fff7fa","#e0789f"],V0=["#c9b2ec","#a98ad8","#e2d4f6"],G0="#d8423a";function Ov(n,e){let t=[[-2.65,2.42],[-1.75,2.35],[-.85,2.45],[.15,2.37],[1.05,2.47],[1.95,2.39],[2.7,2.45]],i=P.z0+.13,s=0,r=(l,c,d)=>{for(let u=0;u<d;u+=1){let h=Ot(s,2)*Math.PI*2,p=.04+Ot(s,3)*.08,g={x:l+Math.cos(h)*p,y:c+Math.sin(h)*p,z:i+(Ot(s,4)-.5)*.06};s%6===5?n.add(Ze(.05),"#8cc06a",{...g,sx:1.3,sy:.7,sz:.5,rz:h},"matte",!1):n.add(Ze(.06),Bc[s%Bc.length],g,"matte",!1),s+=1}};for(let l=0;l+1<t.length;l+=1){let[c,d]=t[l],[u,h]=t[l+1],p=Math.hypot(u-c,h-d);n.add(k(.02,.028,p,6),"#6b4a3a",{x:(c+u)/2,y:(d+h)/2,z:i,rz:Math.atan2(h-d,u-c)-Math.PI/2},"matte",!1);let g=.18+Ot(l,5)*.16;n.add(k(.008,.012,g,5),"#6b4a3a",{x:c+.04,y:d-g/2,z:i,rz:.25},"matte",!1),r(c+.04-Math.sin(.25)*g/2,d-g,4),r(c,d,5),r((c+u)/2,(d+h)/2,4)}r(t[t.length-1][0],t[t.length-1][1],5),Fh(n,.42,2.41,i+.02,"#9aa23a","#d9d27a",-1,"#ffffff");for(let l=0;l<64;l+=1){let c=P.x0+.3+Ot(l,6)*(P.x1-P.x0-.6),d=P.z0+.3+Ot(l,7)*(P.z1-P.z0-.6);n.add(_(.08,.004,.055),Bc[l%Bc.length],{x:c,y:.02,z:d,ry:Ot(l,8)*Math.PI},"matte",!1)}for(let[l,c,d,u]of[[-.9,.9,.36,!1],[.55,1.1,.46,!0],[1.7,.42,.24,!1]])yr(n,l,c,d,e?u?"#262d5c":"#2c3466":u?"#c3cdf0":"#a9b8e6");Vh(n,e?"#24331f":"#b5d993");for(let[l,c]of[[-1.75,1],[1.6,.8],[-.15,.55]]){n.add(_(.05*c,.32*c,.001),e?"#3a2a24":"#7a5240",{x:l,y:ya+.06+.16*c,z:xr+.0015},"glow",!1);for(let[d,u,h,p]of[[0,.42,.2,!1],[-.17,.34,.14,!0],[.18,.33,.15,!0],[.05,.55,.13,!1]]){let g=e?p?"#8f4f6c":"#b86a8c":p?"#f2a3c0":"#f8c6d7";n.add(he(h*c,12,8),g,{x:l+d*c,y:ya+.06+u*c,z:xr+(p?.003:.004),sz:.0015/(h*c)},"glow",!1)}}for(let l=P.z0+.45,c=0;l<P.z1-.3;l+=.5,c+=1){if(Math.abs(l+1.65)<.3)continue;let d=P.x0+.1;for(let h of[-1,1])n.add(Ze(.05),c%2?"#7fae5c":"#94c06f",{x:d,y:2.5,z:l+h*.07,sx:.6,sy:.6,sz:1.4},"matte",!1);let u=4+Math.floor(Ot(c,21)*3);for(let h=0;h<u;h+=1){let p=.055*(1-h*.11);n.add(Ze(p),V0[(h+c)%V0.length],{x:d+h%2*.012,y:2.43-h*.07,z:l+Math.sin(h*1.7+c)*.015},"matte",!1)}}for(let l of _o)Hh(n,l,"#fff3ea",!0,"#2e2622",G0),n.add(k(.152,.152,.035,16),G0,{x:l,y:2.05,z:P.z0+.34},"satin",!1);let a=nt.x+.118,o=nt.z1-nt.z0-.1;n.add(_(.02,.02,o+.06),"#7a5240",{x:a,y:2.155,z:(nt.z0+nt.z1)/2},"satin",!1);for(let l=0;l<3;l+=1){let c=nt.z0+.05+o/3*(l+.5);n.add(_(.01,.34,o/3-.03),e?"#26386a":"#2f4a7a",{x:a,y:1.97,z:c},"matte",!1)}n.add(k(.07,.07,.006,5),"#f4b6c9",{x:a+.008,y:1.95,z:(nt.z0+nt.z1)/2,rz:Math.PI/2},"matte",!1),n.add(k(.022,.022,.007,10),"#fbe6a0",{x:a+.01,y:1.95,z:(nt.z0+nt.z1)/2,rz:Math.PI/2},"matte",!1),Vc(n);for(let[l,c]of[[-.04,.2],[.05,-.15]])n.add(k(.005,.005,.26,5),"#d9b98a",{x:me.x,y:xt+.045,z:me.z+l,rz:Math.PI/2,ry:c},"matte",!1),["#f4a6c0","#fbf6ee","#9cc472"].forEach((d,u)=>{let h=(u-1)*.07;n.add(he(.032,10,8),d,{x:me.x+h*Math.cos(c),y:xt+.048,z:me.z+l-h*Math.sin(c)},"satin",!1)});for(let[l,c]of[[-.42,.28],[.38,-.32]])n.add(k(.055,.038,.06,16),"#efe6d6",{x:me.x+l,y:xt+.03,z:me.z+c},"satin",!1),n.add(k(.048,.048,.004,14),"#7fa650",{x:me.x+l,y:xt+.056,z:me.z+c},"matte",!1)}var xa=.667,_a=2.53;function Hc(n,e,t,i,s,r,a="matte",o=5){let l=t[0]-e[0],c=t[1]-e[1],d=t[2]-e[2],u=Math.hypot(l,c,d);n.add(k(s,i,u,o),r,{x:(e[0]+t[0])/2,y:(e[1]+t[1])/2,z:(e[2]+t[2])/2,rz:-Math.asin(l/u),rx:Math.atan2(d,c)},a,!1)}function Gh(n){for(let e=0;e<Zi;e+=1){let{x:t,z:i}=ai(e);n(t+.42,i+.12,e)}}function tp(n,e,t,i,s){n.add(_(P.x1-P.x0-.1,.008,.008),t,{x:.05,y:_a,z:P.z0+.1},"matte",!1),n.add(_(.008,.008,P.z1-P.z0-.1),t,{x:P.x0+.1,y:_a,z:.05},"matte",!1);let r=0;for(let a=P.x0+.45;a<P.x1-.25;a+=e)s(a,"back")&&i(a,P.z0+.1,"back",r++);for(let a=P.z0+.45;a<P.z1-.25;a+=e)s(a,"left")&&i(P.x0+.1,a,"left",r++)}function np(n,e){return e==="back"?_o.every(t=>Math.abs(n-t)>.4):Math.abs(n+1.65)>.3}function ip(n,e,t,i,s,r,a){n.add(k(.003,.003,_a-t-.06,4),"#3b2f26",{x:e,y:(_a+t+.06)/2,z:i},"matte",!1),r?n.add(he(.07,10,8),s,{x:e,y:t,z:i},"glow",!1):n.add(he(.075,10,8),s,{x:e,y:t,z:i,sy:.82},"glow",!1);for(let o of[.058,-.058])n.add(k(.032,.032,.014,10),Kt,{x:e,y:t+o,z:i},"metal",!1);n.add(k(.004,.016,.08,5),a,{x:e,y:t-.105,z:i},"matte",!1)}function sp(n,e,t,i,s,r,a,o,l){n.add(k(.035,.05,.15,14),o,{x:e,y:t+.075,z:i},"satin"),n.add(k(.025,.035,.04,12),o,{x:e,y:t+.17,z:i},"satin",!1),n.add(tt(.046,.006,Math.PI*2,4,16),l,{x:e,y:t+.1,z:i,rx:Math.PI/2},"satin",!1);let c=[[[0,.17,0],[-.1,.38,-.02],[-.19,.5,.03]],[[0,.17,0],[.07,.36,.04],[.17,.45,.01]],[[0,.17,0],[.02,.44,-.04],[-.03,.58,-.02]]],d=0;for(let u of c)for(let h=0;h+1<u.length;h+=1){let p=u[h],g=u[h+1];Hc(n,[e+p[0],t+p[1],i+p[2]],[e+g[0],t+g[1],i+g[2]],.008,.005,"#4a3428");for(let x=1;x<=5;x+=1){let m=x/5.5,f=d%2?1:-1,v={x:e+p[0]+(g[0]-p[0])*m+f*.02,y:t+p[1]+(g[1]-p[1])*m,z:i+p[2]+(g[2]-p[2])*m+(Ot(d,23)-.5)*.04};a&&d%2===0&&n.add(Ze(.022),a,{...v,x:v.x-f*.035,sx:1.6,sy:.6,sz:.9,rz:f*.5},"matte",!1);for(let A=0;A<(r<.02?3:1);A+=1)n.add(Ze(r),s[(d+A)%s.length],{...v,x:v.x+A*.012,y:v.y+A%2*.012},"matte",!1);d+=1}}}function W0(n,e,t,i){let s=e==="back"?{x:t,y:i,z:P.z0+.02}:{x:P.x0+.02,y:i,z:t,ry:Math.PI/2},r="#d42a1f",a=Math.SQRT1_2;n.within(s,()=>{for(let o of[-.105,-.035,.035,.105])n.add(_(.018,.3,.014),r,{x:a*o,y:a*o,rz:Math.PI/4},"satin",!1),n.add(_(.018,.3,.014),r,{x:a*o,y:-a*o,z:.012,rz:-Math.PI/4},"satin",!1);n.add(_(.07,.07,.014),Kt,{z:.022,rz:Math.PI/4},"metal",!1);for(let[o,l]of[[.2,0],[-.2,0],[0,.2]])n.add(tt(.045,.009,Math.PI*2,4,14),r,{x:o,y:l},"satin",!1);n.add(_(.012,.3,.01),r,{y:.38},"matte",!1),n.add(he(.03,10,8),Kt,{y:-.21},"metal",!1),n.add(k(.012,.045,.3,8),r,{y:-.39},"matte",!1)})}function X0(n,e,t,i){let s=P.x0+.06;n.add(k(.004,.004,_a-t,4),"#8a1a14",{x:s,y:(_a+t)/2,z:e},"matte",!1),n.add(Ze(.03),Kt,{x:s,y:t,z:e},"satin",!1);let r=i*.042;n.add(k(.005,.005,r,4),"#8a1a14",{x:s,y:t-r/2,z:e},"matte",!1);for(let a=0;a<i;a+=1){let o=t-.045-a*.042;for(let l of[-1,1])n.add(k(.013,.013,.07,8),a%5===4?Kt:"#d42a1f",{x:s,y:o,z:e+l*.032,rx:-l*1.2},"satin",!1)}n.add(k(.005,.022,.1,6),"#d42a1f",{x:s,y:t-r-.08,z:e},"matte",!1)}function rp(n,e,t,i,s,r,a,o,l){n.add(k(.16,.12,.25,16),i,{x:e,y:.125,z:t},"satin"),n.add(tt(.155,.012,Math.PI*2,4,20),s,{x:e,y:.2,z:t,rx:Math.PI/2},"metal",!1),n.add(k(.145,.145,.015,14),"#4a3424",{x:e,y:.245,z:t},"matte",!1),n.add(k(.02,.028,.36,6),"#5b4636",{x:e,y:.42,z:t},"matte");let c=.8;for(let[d,u,h,p]of[[0,0,0,.17],[.12,-.04,.05,.12],[-.11,-.02,-.06,.12],[.04,.11,-.05,.12],[-.05,.08,.09,.11],[.06,-.1,-.1,.1],[-.08,-.09,.08,.1]])n.add(Ze(p),u>.05?"#3f7d45":"#2f6b3a",{x:e+d,y:c+u,z:t+h,ry:d*9},"matte");for(let d=0;d<o;d+=1){let u=Ot(d,24)*Math.PI*2,h=-.5+Ot(d,25)*1.2,p=Math.sqrt(1-h*h);n.add(he(a,8,6),r[d%r.length],{x:e+Math.cos(u)*p*.19,y:c+h*.17,z:t+Math.sin(u)*p*.19},"satin",!1)}if(l){n.add(k(.032,.032,.03,10),"#d42a1f",{x:e,y:.5,z:t},"satin",!1);for(let d of[-1,1])n.add(he(.03,8,6),"#d42a1f",{x:e+d*.04,y:.5,z:t+.03,sx:1.4,sy:.8,sz:.5},"satin",!1),n.add(_(.02,.12,.006),"#d42a1f",{x:e+d*.02,y:.43,z:t+.035,rz:d*.2},"matte",!1)}}function q0(n,e,t){rp(n,e,t,"#b8232a",Kt,["#f39a1e","#f39a1e","#f39a1e","#f39a1e","#f7b733"],.026,22,!0)}function Bv(n){for(let a of _o)Hh(n,a,"#e3302a",!1);tp(n,.75,"#8a1a14",(a,o,l,c)=>ip(n,a,2.38,o,c%3===1?"#f0442c":"#e3302a",!1,c%2?Kt:"#c81e1e"),np),X0(n,.1,2.3,24),X0(n,2.12,2.3,24),W0(n,"left",-3,1.6),W0(n,"left",3.2,1.75),Gh((a,o,l)=>{let c=.3-l*.15;n.add(_(.09,.006,.15),"#d42a1f",{x:a,y:xa+.003,z:o,ry:c},"matte",!1),n.add(_(.03,.004,.03),Kt,{x:a,y:xa+.007,z:o,ry:c+Math.PI/4},"metal",!1)}),q0(n,3,4.15),q0(n,-3.85,4.2),sp(n,-2.07,.88,(ct.z0+ct.z1)/2,["#d8243a","#e8506a","#c41c30","#f27a8c"],.022,null,"#f2efe8","#2f5f9e");let e=P.z0+.1;n.add(_(.42,.42,.01),Kt,{y:1.62,z:e,rz:Math.PI/4},"matte",!1),n.add(_(.36,.36,.01),"#c81e1e",{y:1.62,z:e+.004,rz:Math.PI/4},"matte",!1),n.add(_(.1,.1,.01),Kt,{y:1.62,z:e+.008,rz:Math.PI/4},"matte",!1);for(let a of[-1.65,1.65])n.add(k(.13,.13,.008,12),"#c81e1e",{x:a,y:1.98,z:e,rx:Math.PI/2},"matte",!1),n.add(k(.06,.06,.008,6),Kt,{x:a,y:1.98,z:e+.004,rx:Math.PI/2},"matte",!1);let t=nt.x+.118;for(let a of[nt.z0,nt.z1]){n.add(_(.01,1.4,.09),"#c81e1e",{x:t,y:1.2,z:a},"matte",!1);for(let o=0;o<5;o+=1)n.add(_(.004,.05,.05),Kt,{x:t+.007,y:1.7-o*.25,z:a},"matte",!1)}n.add(_(.01,.1,nt.z1-nt.z0-.1),"#c81e1e",{x:t+.012,y:2.2,z:(nt.z0+nt.z1)/2},"matte",!1),n.add(k(.52,.52,.004,40),"#c8202a",{x:me.x,y:xt+.002,z:me.z},"matte",!1),n.add(tt(.52,.008,Math.PI*2,4,40),Kt,{x:me.x,y:xt+.004,z:me.z,rx:Math.PI/2,sz:.4},"metal",!1),Vc(n);for(let[a,o]of[[-.06,-.04],[.06,-.03],[0,.07],[.01,0]])n.add(he(.05,12,8),"#f08a24",{x:me.x+a,y:xt+.06+(a===.01?.06:0),z:me.z+o},"satin",!1);let i=me.x-.36,s=me.z+.24;n.add(k(.15,.13,.04,8),"#b8232a",{x:i,y:xt+.024,z:s,ry:Math.PI/8},"satin",!1),n.add(tt(.15,.008,Math.PI*2,4,8),Kt,{x:i,y:xt+.045,z:s,rx:Math.PI/2},"metal",!1);let r=["#f6d04d","#e84a5f","#5ab0e0","#7ac74f","#f39a1e","#f4f1ea","#c86bd8","#e84a5f"];r.forEach((a,o)=>{let l=o/r.length*Math.PI*2;for(let[c,d]of[[0,0],[.02,.015],[-.015,.02]])n.add(he(.016,8,6),a,{x:i+Math.cos(l)*.095+c,y:xt+.05,z:s+Math.sin(l)*.095+d},"satin",!1)}),n.add(he(.03,10,8),Kt,{x:i,y:xt+.06,z:s,sy:.7},"metal",!1)}function Y0(n,e,t,i){let s="#fff4ec",r="#e8433a";for(let a of[-.09,.09])for(let o of[-.075,.075])n.add(k(.035,.035,.02,10),"#6b4a3a",{x:e+a,y:.035,z:t+o,rx:Math.PI/2},"satin",!1);n.add(he(.13,14,10),s,{x:e,y:.19,z:t,sx:1.35,sy:.9,sz:.85},"glow",!1);for(let a of[-.06,.06])n.add(tt(.107,.007,Math.PI*2,4,20),r,{x:e+a,y:.19,z:t,ry:Math.PI/2,sy:1.05},"satin",!1);n.add(he(.075,12,8),s,{x:e+i*.18,y:.29,z:t},"glow",!1);for(let a of[-1,1])n.add(he(.025,8,6),s,{x:e+i*.16,y:.4,z:t+a*.03,sy:3,rz:i*.25},"glow",!1),n.add(he(.012,6,4),"#ffb3c4",{x:e+i*.168,y:.4,z:t+a*.03,sy:4.5,sz:.6,rz:i*.25},"matte",!1),n.add(he(.011,6,4),r,{x:e+i*.235,y:.305,z:t+a*.035},"matte",!1);n.add(he(.01,6,4),"#ff8fa8",{x:e+i*.255,y:.28,z:t},"matte",!1),n.add(he(.035,8,6),s,{x:e-i*.18,y:.22,z:t},"glow",!1),Hc(n,[e-i*.1,.27,t],[e-i*.32,.62,t],.007,.006,"#c9a86a","satin")}function kv(n,e){ep(n,"#fff3c8","#f0dca0"),_o.forEach((a,o)=>Hh(n,a,o===0?"#ffd27a":"#ff9f5a",!0)),yr(n,-1.1,1.1,.26,e?"#141c3e":"#1c2550"),yr(n,1,.9,.2,e?"#18214a":"#222c5c");for(let[a,o,l]of[[1.28,1.79,.24],[1.86,1.86,.15],[-1.3,2.02,.2],[-.72,1.96,.13],[.3,2.08,.12]])n.add(he(.1,12,6),e?"#3e4677":"#6a72a8",{x:a,y:o,z:P.z0+.079,sx:l/.1,sy:.22,sz:.01},"glow",!1);for(let[a,o]of[[-1.95,1.62],[-.95,1.7],[-.35,1.55],[.7,1.62],[.15,1.85],[2,1.5]])n.add(_(.022,.022,.006),"#ffffff",{x:a,y:o,z:P.z0+.08,rz:Math.PI/4},"glow",!1);let t=["#ffd27a","#ff9f5a","#ff8a7a","#ffe7a0"],i=["#f4a6c0","#9cd3a0","#a8c8f0","#f6e27a"];tp(n,.75,"#5b4636",(a,o,l,c)=>{ip(n,a,2.38,o,t[c%t.length],!0,"#c81e1e"),n.add(l==="back"?_(.035,.13,.003):_(.003,.13,.035),i[c%i.length],{x:a,y:2.15,z:o},"matte",!1)},np),Y0(n,2.95,4.12,-1),Y0(n,-3.9,4.18,1);for(let[a,o,l,c]of[[0,0,.12,"#ffd27a"],[.04,.27,.09,"#ff9f5a"],[-.22,.14,.075,"#ff8a7a"]]){let d=5.55+a,u=2.45+o;n.add(he(l,12,8),c,{x:d,y:l*.85+.02,z:u,sy:.85},"glow",!1);for(let h of[.02,l*1.68])n.add(k(l*.45,l*.45,.02,12),Kt,{x:d,y:h,z:u},"metal",!1);n.add(tt(l*.3,.004,Math.PI,4,10),"#3b2f26",{x:d,y:l*1.69+.01,z:u},"matte",!1)}rp(n,-1.25,4.2,"#dfe6ea","#3f6a9a",["#f2b632","#f6c95a","#e89a2a"],.013,90,!1),sp(n,-2.07,.88,(ct.z0+ct.z1)/2,["#f2b632","#f6c95a","#e89a2a"],.011,"#3f6a3e","#e9e2d4","#8a5a3a"),Gh((a,o)=>{n.add(k(.06,.05,.012,16),"#fbfaf6",{x:a,y:xa+.006,z:o},"satin",!1),n.add(k(.04,.04,.03,14),"#c98a3e",{x:a,y:xa+.027,z:o},"satin",!1),n.add(k(.028,.028,.004,10),"#a86a2a",{x:a,y:xa+.043,z:o},"matte",!1)}),Vc(n);for(let[a,o]of[[-.06,-.05],[.07,-.03],[0,.07]])n.add(k(.055,.055,.035,16),"#c98a3e",{x:me.x+a,y:xt+.038,z:me.z+o},"satin",!1),n.add(k(.04,.04,.004,12),"#a86a2a",{x:me.x+a,y:xt+.057,z:me.z+o},"matte",!1);let s=me.x-.36,r=me.z+.26;n.add(he(.07,12,8),"#7a4a3a",{x:s,y:xt+.056,z:r,sy:.8},"satin",!1),n.add(he(.016,8,6),"#7a4a3a",{x:s,y:xt+.118,z:r},"satin",!1),n.add(k(.008,.014,.08,6),"#7a4a3a",{x:s-.08,y:xt+.075,z:r,rz:.9},"satin",!1),n.add(tt(.035,.007,Math.PI*1.2,4,10),"#7a4a3a",{x:s+.07,y:xt+.06,z:r,rz:-Math.PI*.6},"satin",!1);for(let[a,o]of[[.12,.06],[.05,-.1],[-.1,-.08]])n.add(k(.024,.018,.032,10),"#efe6d6",{x:s+a,y:xt+.016,z:r+o},"satin",!1),n.add(k(.02,.02,.003,10),"#b98a3a",{x:s+a,y:xt+.03,z:r+o},"matte",!1);n.add(he(.08,12,8),"#d8d86a",{x:me.x+.38,y:xt+.074,z:me.z-.3,sy:.92},"satin",!1),n.add(Ze(.022),"#4f8a4a",{x:me.x+.4,y:xt+.155,z:me.z-.3,sx:1.6,sy:.5},"matte",!1)}function yo(n,e,t,i,s){let r=t+s*.78;n.add(he(s,14,10),"#e8771e",{x:e,y:r,z:i,sy:.78},"satin");for(let o of[0,Math.PI/3,2*Math.PI/3])n.add(he(s*.98,14,10),"#d8691a",{x:e,y:r,z:i,sx:.32,sy:.8,ry:o},"satin",!1);n.add(k(s*.12,s*.18,s*.3,6),"#4a6b2a",{x:e,y:r+s*.85,z:i,rz:.2},"matte",!1);let a=i+s*.9;for(let o of[-1,1])n.add(_(s*.2,s*.16,.01),"#ffd36b",{x:e+o*s*.32,y:r+s*.2,z:a,rz:o*.4},"glow",!1);n.add(_(s*.55,s*.1,.01),"#ffd36b",{x:e,y:r-s*.22,z:a},"glow",!1)}function Z0(n,e,t,i,s,r){let a=P.height-.04,o=.046,l=(h,p)=>[t+i*Math.cos(h)*p,a-Math.sin(h)*p],c=(h,p)=>{let g=p[0]-h[0],x=p[1]-h[1],m=Math.hypot(g,x),f=(h[0]+p[0])/2,v=(h[1]+p[1])/2;e==="back"?n.add(_(m,.005,.003),r,{x:f,y:v,z:P.z0+o,rz:Math.atan2(x,g)},"matte",!1):n.add(_(.003,.005,m),r,{x:P.x0+o,y:v,z:f,rx:-Math.atan2(x,g)},"matte",!1)},d=7,u=Array.from({length:d},(h,p)=>.06+p/(d-1)*(Math.PI/2-.12));for(let h of u)c(l(0,0),l(h,s));for(let h of[.22,.42,.62,.82])for(let p=0;p+1<d;p+=1)c(l(u[p],s*h),l(u[p+1],s*(h+.04)))}function Hv(n,e,t,i,s){let r="#1a1420";n.add(k(.0025,.0025,s-t,3),"#b8b4c4",{x:e,y:(s+t)/2,z:i},"matte",!1),n.add(he(.03,8,6),r,{x:e,y:t-.03,z:i},"satin",!1),n.add(he(.018,8,6),r,{x:e,y:t-.064,z:i+.01},"satin",!1);for(let a of[-1,1])for(let o=0;o<4;o+=1)n.add(_(.07,.006,.006),r,{x:e+a*.045,y:t-.02-o*.01,z:i,rz:a*(.6-o*.35)},"matte",!1)}function kc(n,e,t,i,s,r){let a=r?"#dfe3f6":"#f6f4f0",o=r?"glow":"satin";n.within({x:e,y:t,z:i,ry:Math.PI/4,sx:s,sy:s,sz:s},()=>{n.add(he(.09,14,10),a,{y:.06},o,!1),n.add(k(.088,.13,.2,14),a,{y:-.06},o,!1);for(let l=0;l<7;l+=1){let c=l/7*Math.PI*2;n.add(he(.035,8,6),a,{x:Math.cos(c)*.11,y:-.16,z:Math.sin(c)*.11},o,!1)}for(let l of[-1,1])n.add(he(.03,8,6),a,{x:l*.115,y:-.01,z:.02,sx:1.7,sy:.7,rz:l*.4},o,!1),n.add(he(.016,8,6),"#1a1420",{x:l*.032,y:.08,z:.082,sy:1.5},"matte",!1);n.add(he(.02,8,6),"#1a1420",{y:.026,z:.085,sx:.8,sy:1.2,sz:.5},"matte",!1)})}function Vv(n,e,t,i,s,r){let a="#1a1420",o=e==="back",l=o?t:P.x0+.045,c=o?P.z0+.045:t;n.add(he(.026*s,8,6),a,{x:l,y:i,z:c,sx:o?1:.3,sy:1.3,sz:o?.3:1},"matte",!1);for(let d of[-1,1]){for(let[u,h,p,g]of[[.05,.012,.07,.45],[.105,.012,.06,-.3]]){let x=d*(g+r);o?n.add(_(p*s,.028*s,.004),a,{x:l+d*u*s,y:i+h*s,z:c,rz:x},"matte",!1):n.add(_(.004,.028*s,p*s),a,{x:l,y:i+h*s,z:c+d*u*s,rx:-x},"matte",!1)}n.add(Bt(.008*s,.02*s,3),a,o?{x:l+d*.012*s,y:i+.035*s,z:c,sz:.3}:{x:l,y:i+.035*s,z:c+d*.012*s,sx:.3},"matte",!1)}}function Gv(n,e,t,i){let s="#1c1820";n.add(he(.07,12,8),s,{x:e,y:t+.085,z:i,sx:.85,sy:1.3,sz:.85},"satin",!1),n.add(he(.06,12,8),s,{x:e,y:t+.045,z:i+.015,sx:1.15,sy:.75},"satin",!1),n.add(he(.05,12,8),s,{x:e,y:t+.2,z:i+.02},"satin",!1);for(let r of[-1,1])n.add(Bt(.018,.045,4),s,{x:e+r*.028,y:t+.25,z:i+.015,rz:-r*.25},"satin",!1),n.add(he(.009,6,4),"#ffd23a",{x:e+r*.019,y:t+.21,z:i+.064},"glow",!1);n.add(tt(.07,.011,Math.PI*1.1,4,12),s,{x:e,y:t+.012,z:i+.01,rx:Math.PI/2},"satin",!1)}function Nh(n,e,t,i){n.within({x:e,z:t,ry:i},()=>{n.add(_(.22,.2,.05,.01),"#8e909a",{y:.1},"satin"),n.add(k(.11,.11,.05,16),"#8e909a",{y:.2,rx:Math.PI/2},"satin",!1);for(let[s,r]of[[.21,.12],[.16,.1],[.125,.07]])n.add(_(r,.014,.004),"#4a4c56",{y:s,z:.027},"matte",!1);for(let s of[-.09,-.03,.05,.1])n.add(Ze(.025),"#5f8f4a",{x:s,y:.01,z:.035,sy:1.4},"matte",!1)})}function Wv(n,e){ep(n,"#ffb15c","#f09a40");for(let[s,r,a]of[[-1.7,1.95,1],[-.45,2.05,.8],[.6,1.8,.9]]){let o=P.z0+.075;n.add(he(.03*a,8,6),"#1a1420",{x:s,y:r,z:o,sz:.4},"matte",!1);for(let l of[-1,1])n.add(_(.13*a,.035*a,.006),"#1a1420",{x:s+l*.07*a,y:r+.01*a,z:o,rz:l*.35},"matte",!1)}Q0(n,["#ff8a2a","#a66bff","#ffb347"]),yo(n,5.5,0,.3,.17),yo(n,5.55,0,2.1,.13),yo(n,-4.75,0,4.2,.15),yo(n,ct.x1-.15,.88,(ct.z0+ct.z1)/2,.08);let t=e?"#d8d4e4":"#7a7486";Z0(n,"back",P.x0,1,.7,t),Z0(n,"left",P.z1,-1,.6,t),Hv(n,-5.55,1.85,P.z0+.07,2.42),kc(n,-2.9,1.95,P.z0+.35,1,e),kc(n,2.95,2.05,P.z0+.35,.85,e),kc(n,P.x0+.4,1.95,3.15,.9,e),kc(n,P.x0+.6,2.22,-1.2,.7,e);for(let[s,r,a]of[[2.45,2.22,.9],[2.65,1.95,1.1],[2.9,2.18,.8],[3.15,1.86,1.2],[3.42,2.12,.9],[3.72,1.92,1],[3.35,2.36,.7],[.75,2.22,.8],[1.2,2.32,1],[1.62,2.14,.7]])Vv(n,"left",s,r,a,(Ot(Math.round(s*10),26)-.5)*.5);Gv(n,-1.45,Uh,P.z0+.12),Gh((s,r)=>yo(n,s,xa,r,.05)),Nh(n,-1.25,4.25,-.2),Nh(n,-1.6,4.3,.25),Nh(n,5.62,2.55,-.6),n.add(k(.15,.15,.01,18),"#2a2230",{x:-5.8,y:2.005,z:-.75},"satin",!1),n.add(k(.088,.09,.035,14),"#7a4ab0",{x:-5.8,y:2.028,z:-.75},"satin",!1),n.add(Bt(.085,.28,12),"#2a2230",{x:-5.79,y:2.17,z:-.74,rz:-.2},"satin",!1),n.add(_(.035,.03,.006),Kt,{x:-5.8,y:2.028,z:-.66},"metal",!1);for(let s=0;s<3;s+=1){let r=s/3*Math.PI*2;n.add(k(.012,.016,.03,6),"#2a2630",{x:me.x+Math.cos(r)*.08,y:xt+.015,z:me.z+Math.sin(r)*.08},"satin",!1)}n.add(he(.13,14,10),"#2a2630",{x:me.x,y:xt+.13,z:me.z,sy:.85},"satin"),n.add(tt(.1,.014,Math.PI*2,6,20),"#2a2630",{x:me.x,y:xt+.22,z:me.z,rx:Math.PI/2},"satin",!1),n.add(k(.088,.088,.01,18),"#7dff6a",{x:me.x,y:xt+.212,z:me.z},"glow",!1);for(let[s,r,a]of[[.03,.02,.02],[-.04,-.01,.015],[.01,-.04,.012],[-.02,.045,.01]])n.add(he(a,8,6),"#b8ff9a",{x:me.x+s,y:xt+.22,z:me.z+r},"glow",!1);for(let s=0;s<3;s+=1){let r=s/3*Math.PI*2+.9,a=.09+s*.035,o=me.x+Math.cos(r)*.45,l=me.z+Math.sin(r)*.45;n.add(k(.024,.026,a,10),"#efe6cf",{x:o,y:xt+a/2,z:l},"satin",!1),n.add(he(.012,8,6),"#ffcf6b",{x:o,y:xt+a+.018,z:l,sy:1.6},"glow",!1)}let i=["#ff8a2a","#a66bff","#7ac74f","#f6d04d","#e84a5f"];for(let s=0;s<9;s+=1){let r=s/9*Math.PI*2+.3,a=me.x+Math.cos(r)*.25,o=me.z+Math.sin(r)*.25,l=i[s%i.length];n.add(he(.018,8,6),l,{x:a,y:xt+.016,z:o,sx:1.3},"satin",!1);for(let c of[-1,1])n.add(Bt(.012,.022,4),l,{x:a+c*.03*Math.cos(r+1.2),y:xt+.016,z:o+c*.03*Math.sin(r+1.2),rz:c*Math.PI/2,ry:-(r+1.2)},"satin",!1)}}function Oh(n,e,t,i,s){let r="#c8202a",a=s==="back";for(let o of[-1,1]){let l=a?{x:e+o*.04,z:i}:{x:e,z:i+o*.04};n.add(he(.03,8,6),r,{...l,y:t+.008,sx:a?1.4:.5,sy:.8,sz:a?.5:1.4},"satin",!1);let c=a?{x:e+o*.025,z:i,rz:o*.3}:{x:e,z:i+o*.025,rx:-o*.3};n.add(a?_(.022,.09,.006):_(.006,.09,.022),r,{...c,y:t-.05},"matte",!1)}n.add(he(.017,8,6),r,{x:e,y:t,z:i},"satin",!1)}function Xv(n){let e=["#2f6b45","#3b7d52","#285e3c","#467f4f"],t=(i,s,r,a)=>{let o=Math.max(1,Math.round((r-s)/1.6)),l=(r-s)/o;for(let d=0;d<o;d+=1){for(let p=0;p<=20;p+=1){let g=p/20;n.add(Ze(.04),e[(d*21+p)%e.length],{...a(s+(d+g)*l,Math.sin(g*Math.PI)*.13),ry:p,sx:1.3,sy:.9,sz:.9},"matte",!1)}let u=a(s+(d+.5)*l,.13);n.add(k(.002,.002,.05,3),Kt,{...u,y:u.y-.045},"matte",!1),n.add(he(.032,10,8),d%2?Kt:"#d8232a",{...u,y:u.y-.09},"metal",!1);let h=a(s+d*l,0);Oh(n,h.x,h.y,h.z+(i==="back"?.02:0),i)}let c=a(r,0);Oh(n,c.x,c.y,c.z,i)};t("back",P.x0+.2,P.x1-.2,(i,s)=>({x:i,y:2.5-s,z:P.z0+.045})),t("left",P.z0+.3,P.z1-.2,(i,s)=>({x:P.x0+.045,y:2.5-s,z:i}))}function qv(n,e,t,i,s,r){n.add(_(.035,.22,.1,.015),s,{x:e,y:t-.15,z:i},"matte",!1),n.add(_(.035,.08,.16,.03),s,{x:e,y:t-.25,z:i+.035},"matte",!1),n.add(_(.04,.065,.11,.02),r,{x:e,y:t-.04,z:i},"matte",!1),n.add(_(.038,.035,.05,.012),r,{x:e,y:t-.26,z:i+.095},"matte",!1),n.add(tt(.015,.003,Math.PI*2,4,8),r,{x:e,y:t+.008,z:i,ry:Math.PI/2},"matte",!1)}function Yv(n,e,t){let i="#f7f9fc",s="#22201f";n.add(he(.16,14,10),i,{x:e,y:.15,z:t},"satin"),n.add(he(.12,14,10),i,{x:e,y:.38,z:t},"satin"),n.add(he(.085,12,8),i,{x:e,y:.55,z:t},"satin"),n.add(k(.1,.1,.012,16),s,{x:e,y:.625,z:t},"satin",!1),n.add(k(.062,.065,.11,14),s,{x:e,y:.685,z:t},"satin",!1),n.add(k(.066,.066,.025,14),"#c8202a",{x:e,y:.645,z:t},"satin",!1);for(let r of[-1,1])n.add(he(.012,6,4),s,{x:e+r*.03,y:.575,z:t+.074},"matte",!1);n.add(Bt(.014,.08,6),"#f08a24",{x:e,y:.55,z:t+.12,rx:Math.PI/2},"satin",!1);for(let r of[.42,.37,.32])n.add(he(.012,6,4),s,{x:e,y:r,z:t+.11+(.38-Math.abs(r-.38))*.02},"matte",!1);n.add(tt(.078,.022,Math.PI*2,6,16),"#c8202a",{x:e,y:.47,z:t,rx:Math.PI/2},"matte",!1),n.add(_(.045,.14,.02,.008),"#c8202a",{x:e+.05,y:.4,z:t+.08,rz:.15},"matte",!1);for(let r of[-1,1])Hc(n,[e+r*.1,.4,t],[e+r*.3,.52,t],.008,.005,"#5b4636"),Hc(n,[e+r*.24,.485,t],[e+r*.27,.56,t],.005,.004,"#5b4636")}function $0(n,e,t,i,s){n.within({x:e,y:t,z:i,sx:s,sy:s,sz:s},()=>{n.add(k(.07,.055,.09,12),Kt,{y:.045},"metal"),n.add(k(.062,.062,.01,12),"#4a3424",{y:.085},"matte",!1);for(let[r,a,o,l,c]of[[6,.075,.1,1.1,"#2f6b45"],[7,.06,.125,1,"#d8232a"],[5,.03,.145,.75,"#e8343a"]])for(let d=0;d<r;d+=1){let u=d/r*Math.PI*2+o*10;n.within({x:Math.cos(u)*a,y:o,z:Math.sin(u)*a,ry:-u},()=>{n.add(he(.035,8,6),c,{sx:1.7*l,sy:.22,sz:.75*l,rz:-.3},"satin",!1)})}for(let r=0;r<5;r+=1)n.add(he(.007,6,4),"#f2d34a",{x:Math.cos(r*1.26)*.012,y:.158,z:Math.sin(r*1.26)*.012},"matte",!1)})}function Zv(n,e,t,i){n.within({x:e,y:t+.015,z:i,rz:.15},()=>{n.add(tt(.05,.018,Math.PI*2,6,14),"#f7f7f7",{rx:Math.PI/2},"satin",!1),n.add(Bt(.05,.13,10),"#d42a2a",{x:-.015,y:.065,rz:.35},"satin",!1),n.add(he(.022,8,6),"#f7f7f7",{x:-.04,y:.128},"satin",!1)})}function $v(n,e,t,i,s){let r="#b86b32";n.within({x:e,y:t,z:i,ry:s},()=>{n.add(k(.022,.022,.01,12),r,{y:.005,z:-.045},"satin",!1),n.add(_(.04,.01,.05),r,{y:.005},"satin",!1),n.add(_(.08,.01,.018),r,{y:.005,z:-.012},"satin",!1);for(let a of[-1,1])n.add(_(.018,.01,.05),r,{x:a*.016,y:.005,z:.035,ry:a*.35},"satin",!1);for(let[a,o]of[[-.008,-.05],[.008,-.05],[0,-.005],[0,.012]])n.add(he(.004,6,4),"#ffffff",{x:a,y:.011,z:o},"matte",!1)})}function Kv(n,e){Q0(n,["#ff4d4d","#ffd166","#5ad17a","#5aa9ff"]),Xv(n);let t=3.45,i=3.95;n.add(k(.07,.09,.3,8),"#6b4a3a",{x:t,y:.15,z:i},"matte");let s=[[.62,.75,.62],[.5,.62,1.05],[.36,.5,1.42],[.22,.36,1.72]];s.forEach(([x,m,f],v)=>n.add(Bt(x,m,12),v%2?"#3b7d52":"#2f6b45",{x:t,y:f,z:i},"satin")),n.add(Ze(.075),"#ffd54a",{x:t,y:1.95,z:i},"glow",!1);let r=["#e53935","#ffd166","#5aa9ff","#f5f5f5"],a=0;s.forEach(([x,m,f])=>{for(let v=0;v<5;v+=1){let A=v/5*Math.PI*2+Ot(a,9),S=.15+Ot(a,10)*.35,E=x*(1-S)*.98+.02;n.add(he(.032,8,6),r[a%r.length],{x:t+Math.cos(A)*E,y:f-m/2+S*m,z:i+Math.sin(A)*E},"glow",!1),a+=1}});for(let[x,m,f,v,A,S,E]of[[t-.5,4.2,.28,.22,.24,"#c23b3e","#ffd166"],[t+.45,4.25,.24,.18,.24,"#2f7d4f","#f5f5f5"],[t-.05,4.38,.22,.14,.18,"#ffd166","#c23b3e"]])n.add(_(f,v,A,.01),S,{x,y:v/2,z:m},"satin"),n.add(_(f+.006,v+.006,.035),E,{x,y:v/2,z:m},"satin",!1),n.add(_(.035,v+.006,A+.006),E,{x,y:v/2,z:m},"satin",!1);let o=_o[0];n.add(tt(.2,.06,Math.PI*2,8,24),"#2f6b45",{x:o,y:1.75,z:P.z0+.08},"matte",!1);for(let x=0;x<8;x+=1){let m=x/8*Math.PI*2;n.add(he(.025,8,6),"#e53935",{x:o+Math.cos(m)*.2,y:1.75+Math.sin(m)*.2,z:P.z0+.14},"satin",!1)}for(let x of[-1,1])n.add(_(.1,.06,.02),"#c62828",{x:o+x*.05,y:1.53,z:P.z0+.15,rz:x*.5},"satin",!1);let l=P.z0+.072;for(let x of[-1.65,-.55,.55,1.65])n.add(_(1,.07,.012),"#ffffff",{x,y:1.09,z:l},"glow",!1);for(let x=0;x<16;x+=1)n.add(_(.022,.022,.006),"#ffffff",{x:-2.15+Ot(x,11)*4.3,y:1.15+Ot(x,12)*1,z:l+.004,rz:Math.PI/4},"glow",!1);yr(n,-1.2,1,.24,e?"#9fb0c8":"#e3ebf4"),yr(n,.9,1.1,.3,e?"#a9b9d0":"#edf3f9"),Vh(n,e?"#c4d0e2":"#ffffff");for(let x=0;x<8;x+=1){let m=-1.85+x*.52+(Ot(x,27)-.5)*.14,f=.26+Ot(x,28)*.24,v=f*.36,A=ya+.05;n.add(Bt(v,f,6),e?"#1d3a2c":"#3f7d55",{x:m,y:A+f/2,z:xr+.003,sz:.002/v},"glow",!1),n.add(Bt(v*.45,f*.45,6),e?"#c4d0e2":"#ffffff",{x:m,y:A+f*.775,z:xr+.004,sz:.002/v},"glow",!1)}let c=x=>Math.max(0,...s.map(([m,f,v])=>{let A=(x-(v-f/2))/f;return A>=0&&A<=1?m*(1-A):0}));for(let x=0;x<90;x+=1){let m=x/90,f=1.86-m*1.55,v=m*Math.PI*2*3.5,A=c(f)+.012;n.add(he(.014,6,4),Kt,{x:t+Math.cos(v)*A,y:f,z:i+Math.sin(v)*A},"metal",!1)}let d=["#ff4d4d","#ffd166","#5aa9ff","#ff9ad5","#ffffff"];for(let x=0;x<34;x+=1){let m=.35+Ot(x,29)*1.45,f=Ot(x,30)*Math.PI*2,v=c(m)*.96;v<.04||n.add(he(.014,6,4),d[x%d.length],{x:t+Math.cos(f)*v,y:m,z:i+Math.sin(f)*v},"glow",!1)}for(let[x,m,f,v,A,S,E]of[[t+.15,4.42,.16,.12,.14,"#5aa9ff","#f5f5f5"],[t-.62,3.85,.18,.16,.18,"#f5f5f5","#c23b3e"]])n.add(_(f,v,A,.01),S,{x,y:v/2,z:m},"satin"),n.add(_(f+.006,v+.006,.03),E,{x,y:v/2,z:m},"satin",!1),n.add(_(.03,v+.006,A+.006),E,{x,y:v/2,z:m},"satin",!1);let u=1.4;n.add(_(.18,.05,1.5,.012),"#8a5f3c",{x:P.x0+.09,y:u,z:3.2},"satin");for(let x=0;x<16;x+=1)n.add(Ze(.035),["#2f6b45","#3b7d52"][x%2],{x:P.x0+.1,y:u+.04,z:2.5+x*.094,ry:x,sx:1.2,sy:.8},"matte",!1);for(let[x,m]of[[2.75,"#d8232a"],[3.25,Kt],[3.7,"#d8232a"]])n.add(he(.028,8,6),m,{x:P.x0+.14,y:u+.07,z:x},"metal",!1);for(let[x,[m,f]]of[["#c62828","#f7f7f7"],["#2f7d4f","#f7f7f7"],["#f3f1ec","#c62828"],["#c62828",Kt]].entries())qv(n,P.x0+.16,u-.025,2.7+x*.4,m,f);let h=(nt.z0+nt.z1)/2;n.add(_(.008,.11,.02),"#c8202a",{x:nt.x+.02,y:2.075,z:h},"matte",!1);for(let x=0;x<7;x+=1){let m=x/7*Math.PI*2;n.add(Ze(.025),x%2?"#7fae5c":"#5f8f4a",{x:nt.x+.02+Math.cos(m)*.04,y:1.98+Math.sin(m*2)*.01,z:h+Math.sin(m)*.04,sx:1.6,sy:.6,ry:-m},"matte",!1)}for(let x=0;x<5;x+=1)n.add(he(.01,6,4),"#f4f4ee",{x:nt.x+.02+(x-2)*.012,y:1.955,z:h+x%2*.015},"satin",!1);Oh(n,nt.x+.02,2.02,h,"left"),Yv(n,-1.25,4.15),$0(n,-2.07,.88,(ct.z0+ct.z1)/2,1),$0(n,-3.85,0,4.22,1.9);for(let x=0;x<Zi;x+=1){let{x:m,z:f}=ai(x);Zv(n,m-.22,1.2,f+.2)}Vc(n);for(let[x,m,f]of[[-.06,-.03,.3],[.06,.02,-.4],[0,.07,1.2]])$v(n,me.x+x,xt+.02,me.z+m,f);n.add(k(.035,.032,.11,14),e?"#7fb6d6":"#cfe8f4",{x:me.x+.34,y:xt+.055,z:me.z-.2},"glass",!1),n.add(k(.031,.029,.09,14),"#fbfaf6",{x:me.x+.34,y:xt+.047,z:me.z-.2},"satin",!1);let p=me.x-.38,g=me.z+.22;n.add(k(.045,.04,.09,14),"#c62828",{x:p,y:xt+.045,z:g},"satin",!1);for(let[x,m,f]of[[-.015,0,0],[.015,.01,2.2],[0,-.015,4.1]]){for(let v=0;v<6;v+=1)n.add(k(.008,.008,.025,6),v%2?"#d42a2a":"#f7f7f7",{x:p+x,y:xt+.075+v*.025,z:g+m},"satin",!1);n.within({x:p+x,y:xt+.225,z:g+m,ry:f},()=>{n.add(tt(.025,.008,Math.PI,6,10),"#d42a2a",{x:.025},"satin",!1)})}}function ap(n,e,t=!1){e==="forest"?(U0(n,t),Fv(n,t)):e==="sakura"?(k0(n,t),Ov(n,t)):e==="spring"?Bv(n):e==="midautumn"?kv(n,t):e==="halloween"?Wv(n,t):e==="christmas"&&Kv(n,t)}var xi=.18,Jv=_(.58,.34,.008),jv=tt(.42,.025,Math.PI*2,8,40);function Qv(n,e){let t=document.createElement("canvas");t.width=512,t.height=512;let i=t.getContext("2d");j0(i,Bh(e),n)||e2(i,n);let s=new as(t);return s.wrapS=Fi,s.wrapT=Fi,s.repeat.set(3,2.2),s.colorSpace=sn,s.anisotropy=4,s}function e2(n,e){n.fillStyle=e?"#76604b":"#c9a37c",n.fillRect(0,0,512,512);for(let t=0;t<8;t+=1){let i=t%2*128;for(let s=-1;s<3;s+=1){let r=(t*7+s*3)%5/5;n.fillStyle=e?`rgba(0,0,0,${.08+r*.08})`:`rgba(90,55,25,${.05+r*.07})`,n.fillRect(s*256+i+2,t*64+2,252,60),n.fillStyle=e?"rgba(255,255,255,0.03)":"rgba(255,255,255,0.12)",n.fillRect(s*256+i+10,t*64+20+r*20,236,2)}}}function t2(n){return n?{wall:"#4d5466",wallLow:"#434a5b",trim:"#262a33",skirt:"#2b2f38",sky:"#1d2e5c",frame:"#2c303a",deskTop:"#6b5a4a",deskFrame:"#3a3f4b",chair:"#2f3442",seat:"#3d4456",wood:"#4e3b2c",woodLight:"#5f4836",sofa:"#5a4b72",cushion:"#6d5d88",rug:"#3c3346",rugEdge:"#4a4057",rugLounge:"#2f3a4a",pot:"#8a5a44",soil:"#3a2a20",leaf:"#4f8a5b",leafLight:"#6aa86f",counter:"#4e3b2c",top:"#6b5a4a",cooler:"#b9bfc8",lampShade:"#ffd9a0"}:{wall:"#f1ece4",wallLow:"#e6ddd0",trim:"#d9cfc1",skirt:"#e9e4dc",sky:"#bfe3ff",frame:"#e8e2d8",deskTop:"#e8dccb",deskFrame:"#9aa1ab",chair:"#4c5566",seat:"#5c677c",wood:"#a5784f",woodLight:"#bf9468",sofa:"#7f9cc0",cushion:"#9bb4d4",rug:"#d9cbe0",rugEdge:"#c9b8d3",rugLounge:"#c9d6e3",pot:"#c1785a",soil:"#5a4030",leaf:"#4f8a5b",leafLight:"#6aa86f",counter:"#a5784f",top:"#e8dccb",cooler:"#d9dde3",lampShade:"#fff1d6"}}function n2(n){let e=new lt,t=Bh(n.dressing),i=K0(t2(n.dark),t,n.dark),s=n.dark||kh(t),r=J0(t),a=P.x1-P.x0,o=P.z1-P.z0;e.add(_(a+.1,.12,o+.1),i.skirt,{y:-.3},"matte",!1),e.add(_(a+.12,.05,.05),i.trim,{y:-.21,z:P.z1+.06},"satin",!1),e.add(_(.05,.05,o+.12),i.trim,{x:P.x1+.06,y:-.21},"satin",!1);let l=.95;if(!r.has("walls")){e.add(_(a,l,xi+.02),i.wallLow,{y:l/2,z:P.z0-xi/2}),e.add(_(a,P.height-l,xi),i.wall,{y:l+(P.height-l)/2,z:P.z0-xi/2}),e.add(_(xi+.02,l,o+xi),i.wallLow,{x:P.x0-xi/2,y:l/2,z:-xi/2}),e.add(_(xi,P.height-l,o+xi),i.wall,{x:P.x0-xi/2,y:l+(P.height-l)/2,z:-xi/2});for(let[O,Y]of[[.06,.12],[l,.04],[P.height-.02,.05]])e.add(_(a,Y,.04),i.trim,{y:O,z:P.z0+.02},"satin",!1),e.add(_(.04,Y,o),i.trim,{x:P.x0+.02,y:O},"satin",!1)}e.add(_(4.7,1.36,.06,.02),i.frame,{y:1.62,z:P.z0+.03},"satin",!1);for(let O of[-1.65,-.55,.55,1.65])e.add(_(1.04,1.14,.02),i.sky,{x:O,y:1.62,z:P.z0+.065},"glow",!1);for(let O of[-1.1,0,1.1])e.add(_(.06,1.16,.05),i.frame,{x:O,y:1.62,z:P.z0+.08},"satin",!1);if(e.add(_(4.6,.04,.05),i.frame,{y:1.62,z:P.z0+.08},"satin",!1),e.add(_(4.9,.05,.16,.015),i.trim,{y:.92,z:P.z0+.08},"satin",!1),s){for(let[O,Y]of[[-1.8,1.95],[-.6,1.8],[.5,2],[1.6,1.75],[-1.3,1.45],[.9,1.4],[1.9,2.05],[-.2,2.1]])e.add(_(.03,.03,.01),"#ffffff",{x:O,y:Y,z:P.z0+.08},"glow",!1);kh(t)||e.add(k(.13,.13,.01,20),"#fff1c4",{x:1.55,y:1.95,z:P.z0+.08,rx:Math.PI/2},"glow",!1)}else for(let[O,Y,j]of[[-1.5,1.95,1],[.9,1.75,.8]])for(let[oe,Ae,we]of[[0,0,.12],[.13,.02,.09],[-.12,-.01,.08]])e.add(he(we*j,10,6),"#ffffff",{x:O+oe*j,y:Y+Ae*j,z:P.z0+.075,sz:.2},"glow",!1);if(!r.has("picture")){e.add(_(1,.76,.05,.015),i.woodLight,{x:-4.05,y:1.62,z:P.z0+.03},"satin",!1),e.add(_(.88,.64,.02),"#f3efe7",{x:-4.05,y:1.62,z:P.z0+.06},"matte",!1);for(let[O,Y,j,oe,Ae]of[[-4.25,1.7,.3,.36,"#e07a5f"],[-3.9,1.52,.4,.22,"#3d405b"],[-3.8,1.78,.18,.18,"#f2cc8f"]])e.add(_(j,oe,.01),Ae,{x:O,y:Y,z:P.z0+.075},"matte",!1)}e.add(k(.27,.27,.04,32),"#fbfaf7",{x:3.6,y:1.85,z:P.z0+.04,rx:Math.PI/2},"satin",!1),e.add(tt(.27,.025,Math.PI*2,6,32),"#3b3b40",{x:3.6,y:1.85,z:P.z0+.06},"metal",!1);for(let O=0;O<12;O+=1){let Y=O/12*Math.PI*2;e.add(_(.018,O%3===0?.05:.03,.01),"#3b3b40",{x:3.6+Math.sin(Y)*.21,y:1.85+Math.cos(Y)*.21,z:P.z0+.065,rz:-Y},"matte",!1)}for(let O=0;O<(r.has("desks")?0:Zi);O+=1){let{x:Y,z:j}=ai(O),oe=Zn.width+(O===0?.2:0);e.add(_(oe,.045,Zn.depth,.015),i.deskTop,{x:Y,y:.645,z:j},"satin");for(let we of[-1,1])e.add(_(.04,.62,Zn.depth-.06,.01),i.deskFrame,{x:Y+we*(oe/2-.05),y:.31,z:j},"metal");e.add(_(oe-.14,.28,.02),i.deskFrame,{x:Y,y:.46,z:j+Zn.depth/2-.06},"metal"),e.add(_(.22,.014,.14,.006),"#2a2d35",{x:Y,y:.674,z:j+.2},"metal"),e.add(_(.04,.2,.03),"#5d6470",{x:Y,y:.77,z:j+.22},"metal"),e.add(_(.64,.4,.035,.014),"#1d2027",{x:Y,y:1,z:j+.2},"satin"),e.add(_(.38,.018,.13,.006),"#2a2d35",{x:Y,y:.676,z:j-.12},"satin"),e.add(_(.34,.006,.1),"#3d414b",{x:Y,y:.687,z:j-.12},"matte",!1),e.add(_(.06,.024,.09,.011),"#2a2d35",{x:Y+.29,y:.68,z:j-.12},"satin",!1);let Ae=O%3;O===0?(e.add(k(.07,.08,.02,16),"#2a2d35",{x:Y-.55,y:.678,z:j+.15},"metal"),e.add(_(.02,.36,.02),"#5d6470",{x:Y-.55,y:.85,z:j+.1,rx:-.35},"metal"),e.add(Bt(.09,.12,16),i.lampShade,{x:Y-.55,y:1.02,z:j-.02,rx:Math.PI*.85},n.dark?"glow":"satin",!1)):Ae===0?(e.add(k(.045,.04,.1,14),"#fbfaf7",{x:Y-.38,y:.72,z:j-.05},"satin",!1),e.add(tt(.03,.008,Math.PI*2,6,12),"#fbfaf7",{x:Y-.33,y:.72,z:j-.05},"satin",!1)):Ae===1?(e.add(k(.06,.05,.09,12),i.pot,{x:Y-.4,y:.71,z:j+.05},"matte",!1),e.add(Ze(.08),i.leafLight,{x:Y-.4,y:.81,z:j+.05},"matte",!1)):(e.add(_(.22,.02,.28,.005),["#3d6fa5","#c06c84","#e0a13a"][O%3],{x:Y-.36,y:.678,z:j-.05,ry:.2},"matte",!1),e.add(k(.008,.008,.16,6),"#1d2027",{x:Y-.3,y:.692,z:j-.06,rz:Math.PI/2,ry:.5},"satin",!1)),e.add(_(.46,.07,.44,.03),i.seat,{x:Y,y:.29,z:ri},"matte"),e.add(_(.44,.46,.06,.03),i.chair,{x:Y,y:.62,z:ri-.23,rx:-.08},"matte"),e.add(_(.05,.2,.03),"#3a3f4b",{x:Y,y:.4,z:ri-.22},"metal");for(let we of[-1,1])e.add(_(.04,.12,.04),"#3a3f4b",{x:Y+we*.24,y:.37,z:ri-.02},"metal"),e.add(_(.06,.025,.24,.01),i.chair,{x:Y+we*.24,y:.44,z:ri-.02},"matte");e.add(k(.025,.025,.2,10),"#5d6470",{x:Y,y:.16,z:ri},"metal");for(let we=0;we<5;we+=1){let ye=we/5*Math.PI*2;e.add(_(.04,.025,.24),"#3a3f4b",{x:Y+Math.sin(ye)*.12,y:.05,z:ri+Math.cos(ye)*.12,ry:ye},"metal",!1),e.add(he(.025,8,6),"#1d2027",{x:Y+Math.sin(ye)*.24,y:.025,z:ri+Math.cos(ye)*.24},"satin",!1)}}let c=2,d=(Sn.x0+Sn.x1)/2,u=(Sn.z0+Sn.z1)/2,h=Sn.x1-Sn.x0,p=Sn.z1-Sn.z0;for(let O of[Sn.z0,Sn.z1])e.add(_(h,c,.05,.01),i.wood,{x:d,y:c/2,z:O},"satin");e.add(_(.03,c,p),i.woodLight,{x:Sn.x0+.02,y:c/2,z:u},"matte",!1);let g=["#b5523b","#3d6fa5","#e0a13a","#4f8a5b","#7b5ea7","#c06c84","#2f4858","#d9c5a0"];for(let O=0;O<5;O+=1){let Y=.04+O*.48;if(e.add(_(h,.035,p,.008),i.wood,{x:d,y:Y,z:u},"satin"),O===4)break;let j=Sn.z0+.08,oe=O*3;for(;j<Sn.z1-.14;){let Ae=.06+oe*37%5*.012,we=.26+oe*13%4*.035,ye=oe%9===4?.22:0;e.add(_(.22,we,Ae,.006),g[oe%g.length],{x:Sn.x0+.17,y:Y+.02+we/2,z:j+Ae/2+ye*.3,rx:ye},"matte",!1),j+=Ae+.01+ye*.4,oe+=1}}e.add(k(.06,.08,.2,14),"#e8e2d8",{x:d,y:c+.12,z:Sn.z0+.35},"satin",!1),e.add(Ze(.09),i.leaf,{x:d,y:c+.27,z:Sn.z0+.35},"matte",!1);let x=(rt.z0+rt.z1)/2,m=rt.z1-rt.z0;if(!r.has("board")){e.add(_(.04,1.08,m+.08,.012),"#aeb5bf",{x:rt.x,y:1.45,z:x},"metal"),e.add(_(.02,1,m),"#fcfcfa",{x:rt.x+.025,y:1.45,z:x},"satin",!1),e.add(_(.08,.025,m,.008),"#aeb5bf",{x:rt.x+.06,y:.93,z:x},"metal",!1);for(let[O,Y]of[[-.3,"#d1495b"],[-.18,"#3f88c5"],[.1,"#2a9d8f"]])e.add(k(.012,.012,.12,8),Y,{x:rt.x+.07,y:.955,z:x+O,rx:Math.PI/2},"satin",!1)}if(!r.has("table")){e.add(k(1.32,1.32,.015,48),i.rug,{x:me.x,y:.008,z:me.z},"matte",!1),e.add(tt(1.25,.02,Math.PI*2,4,48),i.rugEdge,{x:me.x,y:.016,z:me.z,rx:Math.PI/2},"matte",!1),e.add(k(me.radius,me.radius,.05,40),i.deskTop,{x:me.x,y:.61,z:me.z},"satin"),e.add(k(me.radius-.02,me.radius-.08,.04,40),i.deskFrame,{x:me.x,y:.57,z:me.z},"metal",!1),e.add(k(.06,.06,.52,14),"#5d6470",{x:me.x,y:.31,z:me.z},"metal"),e.add(k(.32,.36,.04,28),"#3a3f4b",{x:me.x,y:.03,z:me.z},"metal");for(let O of us)e.add(k(.2,.2,.07,20),i.seat,{x:O.x,y:.29,z:O.z},"matte"),e.add(k(.025,.025,.24,8),"#5d6470",{x:O.x,y:.14,z:O.z},"metal",!1),e.add(k(.15,.17,.025,18),"#3a3f4b",{x:O.x,y:.013,z:O.z},"metal",!1)}let f=(En.x0+En.x1)/2,v=(En.z0+En.z1)/2;e.add(_(En.x1-En.x0,2,En.z1-En.z0,.02),"#23262e",{x:f,y:1,z:v},"satin"),e.add(_(.02,1.86,En.z1-En.z0-.08),"#30343e",{x:En.x0-.002,y:1,z:v},"satin",!1);for(let O=0;O<7;O+=1)e.add(_(.012,.012,En.z1-En.z0-.16),"#16181d",{x:En.x0-.012,y:.3+O*.22,z:v},"matte",!1);let A=(wn.x0+wn.x1)/2,S=(wn.z0+wn.z1)/2;e.add(_(wn.x1-wn.x0,.05,wn.z1-wn.z0,.012),"#5d6470",{x:A,y:.9,z:S},"metal"),e.add(_(.06,.88,.06),"#3a3f4b",{x:A,y:.44,z:S},"metal"),e.add(_(.4,.03,.5,.01),"#3a3f4b",{x:A,y:.015,z:S},"metal",!1);for(let O of[-2.75,-2.05]){e.add(_(.04,.42,.62,.012),"#1d2027",{x:wn.x1-.12,y:1.2,z:O},"satin"),e.add(_(.01,.34,.54),n.dark?"#1f6f5a":"#2f8f74",{x:wn.x1-.145,y:1.2,z:O},"glow",!1);for(let Y=0;Y<4;Y+=1)e.add(_(.004,.02,.18+Y%2*.14),"#8af0c8",{x:wn.x1-.152,y:1.3-Y*.07,z:O-.12+Y%2*.07},"glow",!1)}let E=(nn.x0+nn.x1)/2,w=(nn.z0+nn.z1)/2,C=nn.z1-nn.z0;if(!r.has("lounge")){e.add(_(1.9,.012,2.5,.004),i.rugLounge,{x:-4.6,y:.007,z:w},"matte",!1),e.add(_(nn.x1-nn.x0,.2,C,.05),i.sofa,{x:E,y:.14,z:w}),e.add(_(.2,.55,C,.06),i.sofa,{x:nn.x0+.1,y:.42,z:w});for(let O of[nn.z0+.08,nn.z1-.08])e.add(_(nn.x1-nn.x0,.36,.16,.06),i.sofa,{x:E,y:.3,z:O});for(let O of[w-C/4+.04,w+C/4-.04])e.add(_(nn.x1-nn.x0-.24,.09,C/2-.14,.04),i.cushion,{x:E+.1,y:.29,z:O}),e.add(_(.14,.34,C/2-.16,.05),i.cushion,{x:nn.x0+.26,y:.52,z:O,rz:-.18});e.add(_(.1,.22,.22,.05),n.accent,{x:nn.x0+.36,y:.45,z:nn.z1-.32,rz:-.25,ry:.3},"matte"),e.add(k(.14,.16,.025,18),"#2a2d35",{x:-5.62,y:.013,z:4.28},"metal",!1),e.add(k(.015,.015,1.5,8),"#5d6470",{x:-5.62,y:.76,z:4.28},"metal"),e.add(k(.14,.2,.26,20),i.lampShade,{x:-5.62,y:1.58,z:4.28},n.dark?"glow":"satin",!1)}let y=(ct.x0+ct.x1)/2,T=(ct.z0+ct.z1)/2,R=ct.x1-ct.x0;if(!r.has("counter")){e.add(_(R,.84,ct.z1-ct.z0,.02),i.counter,{x:y,y:.42,z:T});for(let O of[-R/4,R/4])e.add(_(R/2-.06,.72,.01),i.woodLight,{x:y+O,y:.44,z:ct.z0-.003},"satin",!1),e.add(_(.1,.015,.02),"#aeb5bf",{x:y+O,y:.7,z:ct.z0-.015},"metal",!1);e.add(_(R+.06,.04,ct.z1-ct.z0+.06,.012),i.top,{x:y,y:.86,z:T},"satin"),e.add(_(.3,.36,.26,.03),"#2b2e36",{x:y-.25,y:1.06,z:T},"metal"),e.add(_(.22,.02,.12,.006),"#5d6470",{x:y-.25,y:.89,z:T-.08},"metal",!1),e.add(_(.04,.04,.01),"#ff6b4a",{x:y-.25,y:1.16,z:T-.135},"glow",!1);for(let O of[.18,.32])e.add(k(.045,.04,.1,14),"#fbfaf7",{x:y+O,y:.93,z:T},"satin",!1)}r.has("cooler")||(e.add(_(.36,.8,.36,.04),i.cooler,{x:In.x,y:.4,z:In.z},"satin"),e.add(_(.08,.05,.05),"#3f88c5",{x:In.x-.19,y:.62,z:In.z},"satin",!1),e.add(k(.15,.15,.4,20),"#8fc9ff",{x:In.x,y:1,z:In.z},"glass",!1),e.add(k(.05,.05,.05,12),"#3f88c5",{x:In.x,y:1.22,z:In.z},"satin",!1));let z=(nt.z0+nt.z1)/2;for(let O of[nt.z0,nt.z1])e.add(_(.14,2.2,.1,.02),i.woodLight,{x:nt.x+.04,y:1.1,z:O},"satin");e.add(_(.16,.14,nt.z1-nt.z0+.1,.02),i.woodLight,{x:nt.x+.04,y:2.2,z},"satin"),e.add(_(.55,.012,.95,.004),i.rugLounge,{x:nt.x-.4,y:.007,z},"matte",!1);let D=2.2,W=n.dark?"#7fb6d6":"#cfe8f4",U=n.dark?"#8a93a3":"#aeb5bf",N=_t.z-P.z0;e.add(_(.025,D,N),W,{x:_t.x,y:D/2,z:P.z0+N/2},"glass",!1);for(let[O,Y]of[[_t.x,_t.door.x0],[_t.door.x1,wn.x0]])e.add(_(Y-O,D,.025),W,{x:(O+Y)/2,y:D/2,z:_t.z},"glass",!1);for(let O of[.02,D])e.add(_(.05,.04,N),U,{x:_t.x,y:O,z:P.z0+N/2},"metal",!1),e.add(_(wn.x0-_t.x,.04,.05),U,{x:(_t.x+wn.x0)/2,y:O,z:_t.z},"metal",!1);for(let O of[P.z0+.7,P.z0+1.4,_t.z])e.add(_(.05,D,.05),U,{x:_t.x,y:D/2,z:O},"metal",!1);for(let O of[_t.door.x0,_t.door.x1])e.add(_(.04,D,.05),U,{x:O,y:D/2,z:_t.z},"metal",!1);let q=(Ln.x0+Ln.x1)/2,Q=(Ln.z0+Ln.z1)/2,se=Ln.x1-Ln.x0,J=Ln.z1-Ln.z0;e.add(_(se,.55,J,.02),i.wood,{x:q,y:.275,z:Q},"satin"),e.add(_(se-.08,.004,.01),i.woodLight,{x:q,y:.3,z:Ln.z1+.002},"matte",!1),e.add(_(se-.1,.24,J-.06,.03),n.dark?"#c9ccd2":"#eef0f3",{x:q,y:.67,z:Q-.02},"satin"),e.add(_(se-.16,.04,J-.14,.012),"#3a3f4b",{x:q,y:.81,z:Q-.04},"satin",!1),e.add(_(.3,.012,.16,.004),"#5d6470",{x:q,y:.6,z:Ln.z1+.04,rx:.12},"satin",!1),e.add(_(.03,.03,.01),"#38d39f",{x:q+.22,y:.74,z:Ln.z1-.03},"glow",!1),M0(e,n.dark);for(let[O,Y]of(r.has("plants")?[]:da).entries()){e.add(k(.21,.15,.38,18),i.pot,{x:Y.x,y:.19,z:Y.z},"satin"),e.add(tt(.205,.02,Math.PI*2,6,18),i.pot,{x:Y.x,y:.38,z:Y.z,rx:Math.PI/2},"satin",!1),e.add(k(.19,.19,.02,16),i.soil,{x:Y.x,y:.36,z:Y.z},"matte",!1);let j=O%2===1;j&&e.add(k(.02,.025,.7,6),"#5b4636",{x:Y.x,y:.7,z:Y.z},"matte");let oe=j?1.05:.58,Ae=[[0,0,0,.3,i.leaf],[.14,.12,.05,.2,i.leafLight],[-.12,.16,-.06,.18,i.leafLight],[.02,.3,.02,.17,i.leaf],[-.05,.06,.15,.16,i.leafLight]];for(let[we,ye,ee,ie,_e]of Ae)e.add(Ze(ie*(j?.9:1)),_e,{x:Y.x+we,y:oe+ye,z:Y.z+ee,ry:we*7},"matte")}return ap(e,t,n.dark),e}function op(n,e){let t=n2(n).build(),i=Qv(n.dark,n.dressing),s=P.x1-P.x0,r=P.z1-P.z0,a=new yt(s,.24,r);a.translate(0,-.12,0);let o=new It({map:i,roughness:.82}),l=["#38d39f","#4aa3ff","#f2c230"],c=[new lt,new lt];for(let y=0;y<7;y+=1)for(let T=0;T<3;T+=1)c[(y+T)%2].add(_(.012,.035,.06),l[T],{x:En.x0-.016,y:.36+y*.22,z:En.z0+.2+T*.25},"glow",!1);let d=c.map(y=>y.build()[0].geometry),u=_(.03,.14,.01).clone().translate(0,.06,0),h=_(.02,.21,.01).clone().translate(0,.095,0),p=new It({color:"#25252a",roughness:.5}),g=new lt;for(let y=0;y<3;y+=1)g.add(_(.21,.006,.28),"#fbfaf6",{y:y*.007,ry:(y-1)*.07});let x=g.build()[0].geometry,m=_t.door.x1-_t.door.x0,f=new lt;f.add(_(m-.04,2.1,.02),n.dark?"#7fb6d6":"#cfe8f4",{y:1.07},"glass",!1);for(let y of[-m/2+.02,m/2-.02])f.add(_(.035,2.12,.035),n.dark?"#8a93a3":"#aeb5bf",{x:y,y:1.07},"metal",!1);f.add(_(.02,.32,.04,.008),"#5d6470",{x:m/2-.09,y:1.05,z:.03},"metal",!1);let v=f.build(),A=new yt(wn.x0-_t.x,.025,.03),S=nt.z1-nt.z0-.12,E=new lt;E.add(_(.05,2.06,S,.015),n.dark?"#5f4836":"#bf9468",{y:1.04,z:S/2},"satin"),E.add(_(.06,.6,S-.3,.01),n.dark?"#4e3b2c":"#a5784f",{y:1.5,z:S/2},"satin",!1),E.add(_(.1,.03,.12,.01),"#aeb5bf",{y:1,z:S-.12},"metal",!1);let w=E.build(),C=S0();return{theme:n,finishes:e,furniture:t,floor:{geometry:a,material:o,texture:i},leds:d,hands:{hour:u,minute:h,material:p},printout:x,sandbox:{door:v,strip:A},entrance:w,aquarium:C,dispose(){C.dispose();for(let y of t)y.geometry.dispose();for(let y of w)y.geometry.dispose();for(let y of v)y.geometry.dispose();A.dispose(),a.dispose(),o.dispose(),i.dispose();for(let y of d)y.dispose();u.dispose(),h.dispose(),p.dispose(),x.dispose()}}}function lp(n){let{theme:e,finishes:t}=n,i=new ut;for(let w of Xi(n.furniture,t))i.add(w);let s=new Ve(n.floor.geometry,n.floor.material);s.receiveShadow=!0,s.matrixAutoUpdate=!1,i.add(s);let r=[],a=[];for(let w=0;w<Zi;w+=1){let{x:C,z:y}=ai(w),T=new It({color:"#0e1420",emissive:"#203048",emissiveIntensity:.35,roughness:.3});a.push(T),r.push(T);let R=new Ve(Jv,T);R.position.set(C,1,y+.18),i.add(R)}let o=new ut;o.position.set(rt.x+.04,1.45,(rt.z0+rt.z1)/2),i.add(o);let l=new It({color:e.accent,emissive:e.accent,emissiveIntensity:1.4,transparent:!0,opacity:.85});r.push(l);let c=new Ve(jv,l);c.position.set(me.x,.95,me.z),c.rotation.x=Math.PI/2,c.visible=!1,i.add(c);let d=n.leds.map(w=>{let C=new zt({vertexColors:!0,toneMapped:!1});return r.push(C),i.add(new Ve(w,C)),C}),u=new Ve(n.hands.hour,n.hands.material),h=new Ve(n.hands.minute,n.hands.material);u.position.set(3.6,1.85,P.z0+.08),h.position.set(3.6,1.85,P.z0+.09),i.add(u,h);let p=ai(0),g=new ki("#ffc978",0,3.2,1.6);g.position.set(p.x-.5,.98,p.z-.05),g.visible=!1,i.add(g);let x=new Ve(n.printout,t.matte);x.position.set((Ln.x0+Ln.x1)/2,.615,Ln.z1+.05),x.rotation.x=.12,x.visible=!1,i.add(x);let m=new ut;for(let w of Xi(n.sandbox.door,t))m.add(w);m.position.set((_t.door.x0+_t.door.x1)/2,0,_t.z+.045),i.add(m);let f=new zt({color:e.dark?"#3a4558":"#c4ccd6",toneMapped:!1});r.push(f);let v=new Ve(n.sandbox.strip,f);v.position.set((_t.x+wn.x0)/2,2.25,_t.z),i.add(v);let A=new ut;for(let w of Xi(n.entrance,t))A.add(w);A.position.set(nt.x+.04,0,nt.z0+.06),i.add(A);let S=[];if(e.dark)for(let[w,C,y]of[[0,2.1,-1.8],[-5.3,1.6,4],[1.6,2,1.5]]){let T=new ki("#ffcf8a",9,9,1.4);T.position.set(w,C,y),i.add(T),S.push(T)}let E=E0(n.aquarium,t,i,e.dark);return{group:i,screens:a,notes:o,ring:c,leds:d,clock:{hour:u,minute:h},lamps:S,deskLamp:g,printout:x,sandbox:{door:m,strip:f},entrance:A,aquarium:E,dispose(){i.removeFromParent(),E.dispose();for(let w of o.children)w.material.dispose();for(let w of r)w.dispose();for(let w of S)w.dispose();g.dispose()}}}function Zh(n,e,t){let i=[...n.querySelectorAll(".studio-tag, .studio-floor-sign")];for(let s=i.length-1;s>=0;s--){let r=i[s],a=r.getBoundingClientRect();if(!a.width||e<a.left||e>a.right||t<a.top||t>a.bottom)continue;let o=getComputedStyle(r);if(o.visibility!=="hidden"&&Number(o.opacity)>=.1)return r}return null}var _r=new F(-.3,.5,.2),Gc={polar:.98,azimuth:.62},vo={polar:1.16,azimuth:.72},Wc=7.1,Qi=P.height+.4,va=1.2,Wh=-.87,i2=1.75,Xc=16,s2=7,qc=1.35,cp=1e3/30,dp=20,Xh={x:ha.x,z:ha.z},qh={x:nt.x,z:(nt.z0+nt.z1)/2},r2=1.5,a2=1.35,Yh=new F(-5,11,8),o2=_(.01,.2,.22,.004),hp={x:(_t.door.x0+_t.door.x1)/2,z:_t.z},l2=14,c2=1.6,d2=1e3/12,h2=4e3,u2=.75,f2=1e3/30,p2=1e3,Yc={polar:1.02,azimuth:.5},Ma=class{constructor(e){pt(this,"from");pt(this,"to");pt(this,"start",0);pt(this,"seconds",0);this.from=e,this.to=e}get target(){return this.to}set(e,t,i){e!==this.to&&(this.from=this.value(t),this.to=e,this.start=t,this.seconds=i)}value(e){return this.seconds<=0?this.to:this.from+(this.to-this.from)*up(Math.min(1,(e-this.start)/this.seconds))}done(e){return this.seconds<=0||e-this.start>=this.seconds}};function up(n){return n<.5?4*n*n*n:1-(-2*n+2)**3/2}function qs(n){return`${n.x.toFixed(2)},${n.z.toFixed(2)}`}function m2(n,e){let{actor:t}=n;return n.errand?n.errand.phase==="carry"?"carry":"operate":t.state==="waiting"?"raise":t.state==="failed"?"slump":t.state==="answering"?"type":t.state==="working"?t.spot==="shelf"?"read":t.spot==="terminal"||t.spot==="sandbox"?"operate":t.spot==="board"?"write":t.spot==="table"?"talk":t.spot==="window"?"gaze":t.activity==="search"?"browse":t.activity==="read"?"paper":t.activity==="thinking"?"think":"type":Sc.includes(e)?"gaze":e===ho[0]||e.x===ho[1].x&&e.z===ho[1].z?"sip":"rest"}function fp(n,e,t,i,s="room"){let r=s,a=()=>t.pixelRatio??(r==="backdrop"?u2:Math.min(window.devicePixelRatio||1,1.25)),o=Math.min(Math.max(t.speed??1,.25),4),l=new aa({antialias:!0,alpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:t.requireGpu===!0});l.setPixelRatio(a()),l.shadowMap.enabled=!0,l.shadowMap.type=ls,l.shadowMap.autoUpdate=!1,l.outputColorSpace=sn,l.toneMapping=lr,l.toneMappingExposure=t.dark?1.05:1,l.domElement.classList.add("studio-canvas"),l.domElement.setAttribute("aria-hidden","true"),n.prepend(l.domElement);let c=new tr,d=new hn(30,1,.5,160),u=new pa(d,l.domElement);u.target.copy(_r),u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.6,u.zoomSpeed=.8,u.enabled=r==="room",n.dataset.mode=r,c.add(new rr(t.dark?"#9fb0e0":"#fff6ea",t.dark?"#3a3040":"#b8a48c",t.dark?1.35:1.5));let h=new os(t.dark?"#b9c8ff":"#fff1dc",t.dark?1.5:2.2);h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.camera.near=1,h.shadow.bias=-6e-4,h.shadow.radius=3,c.add(h,h.target);let p=new os(t.dark?"#5b4b8a":"#cfe3ff",t.dark?.35:.6);p.position.set(9,5,-3),c.add(p);let g=_c(),x=op({dark:t.dark,accent:t.accent,dressing:t.dressing},g),m="small",f=t.dark?"#3b4252":"#d8d2c8",v=P.x1-P.x0,A=P.z1-P.z0,S=new lt;for(let[$,te]of[[P.x1+.13,P.z1+.13],[P.x1+.13,P.z0-.05],[P.x0-.05,P.z1+.13]])S.add(_(.26,P.height,.26,.03),f,{x:$,y:P.height/2,z:te},"satin"),S.add(_(.3,.06,.3,.01),t.dark?"#4a5263":"#e6e0d6",{x:$,y:P.height-.03,z:te},"satin",!1);let E=S.build(),w=new lt;w.add(_(v+.5,.36,A+.5),t.dark?"#2b2f38":"#e9e4dc",{y:-.18},"matte",!1),w.add(_(v+.3,.02,A+.3),t.dark?"#353a45":"#d9d3c8",{y:.01},"matte",!1);for(let[$,te,ge,Te]of[[v+.5,.14,0,P.z0-.18],[v+.5,.14,0,P.z1+.18],[.14,A+.5,P.x0-.18,0],[.14,A+.5,P.x1+.18,0]])w.add(_($,.42,te,.02),f,{x:ge,y:.21,z:Te},"satin");w.add(_(1.6,.6,1.1,.04),t.dark?"#4d5466":"#c9c3b8",{x:-3.2,y:.3,z:-2.6},"satin");for(let $ of[-.45,0,.45])w.add(k(.17,.17,.04,16),"#2a2d35",{x:-3.2+$,y:.62,z:-2.6},"metal",!1);for(let $=0;$<2;$+=1)for(let te=0;te<3;te+=1){let ge=.4+te*1.25,Te=.6+$*1.15;w.add(_(1.1,.04,.9,.01),t.dark?"#1c2a4a":"#2c4a7a",{x:ge,y:.42,z:Te,rx:-.3},"satin"),w.add(_(.04,.32,.04),"#8a919c",{x:ge,y:.18,z:Te-.3},"metal",!1)}w.add(k(.04,.05,1.6,8),f,{x:4.2,y:.8,z:-3.4},"metal"),w.add(he(.09,10,8),"#ff3b30",{x:4.2,y:1.65,z:-3.4},"glow",!1);let C=new ut;for(let $ of Xi(w.build(),g))C.add($);let y=new Ma(0),T=!1,R=new lt;R.add(_(v+2*va,.5,A+2*va,.04),t.dark?"#262a33":"#cfc8bc",{y:Wh+.25},"matte",!1),R.add(_(v+2.2,.03,A+2.2),t.dark?"#2f4a3a":"#9cc49a",{y:-.36},"matte",!1),R.add(_(1.6,.035,1.1),t.dark?"#3a3f4b":"#e6e0d6",{x:4.4,y:-.355,z:P.z1+.7},"matte",!1);for(let[$,te]of[[-6.6,5.2],[6.6,5.2],[-6.6,-5],[6.7,-1]])R.add(Ze(.4),"#4f8a5b",{x:$,y:-.1,z:te},"matte"),R.add(Ze(.26),"#6aa86f",{x:$+.2,y:.1,z:te-.1},"matte");let z=new ut;for(let $ of Xi(R.build(),g))z.add($);c.add(C,z);let D=document.createElement("canvas");D.width=D.height=128;let W=D.getContext("2d");if(W){let $=W.createRadialGradient(64,64,0,64,64,64);$.addColorStop(0,t.dark?"rgba(0, 0, 0, 0.55)":"rgba(38, 48, 78, 0.28)"),$.addColorStop(.5,t.dark?"rgba(0, 0, 0, 0.25)":"rgba(38, 48, 78, 0.12)"),$.addColorStop(1,"rgba(0, 0, 0, 0)"),W.fillStyle=$,W.fillRect(0,0,128,128)}let U=new as(D);U.colorSpace=sn;let N=new Ve(new ir(v+9,A+9),new zt({map:U,transparent:!0,depthWrite:!1,toneMapped:!1}));N.rotation.x=-Math.PI/2,N.position.y=-.26,N.renderOrder=-1,c.add(N);let q=new pi(s0()),Q=new Map,se=[],J=t.reducedMotion,O=!1,Y=!1,j=null,oe=null,Ae="",we="",ye="",ee=!1,ie=null,_e=()=>se.length>=2,Le=()=>j===null?void 0:Q.get(j),Re=()=>_e()&&j===null,$e=$=>{let te=Mn.degToRad(d.fov)/2,ge=Math.atan(Math.tan(te)*d.aspect);return $/Math.sin(Math.min(te,ge))},Pt=($,te,ge,Te,M)=>{let I=new F().setFromSpherical(new qn(1,te,ge)),G=new F(0,1,0).cross(I).normalize(),B=I.clone().cross(G),V=Math.tan(Mn.degToRad(d.fov)/2),ae=V*d.aspect,ue=new F,be=0;for(let Se=0;Se<8;Se+=1){ue.set(Se&1?M.x:Te.x,Se&2?M.y:Te.y,Se&4?M.z:Te.z).sub($);let Oe=ue.dot(I);be=Math.max(be,Oe+Math.abs(ue.dot(G))/ae,Oe+Math.abs(ue.dot(B))/V)}return be},et=()=>se.length*Qi+.6,ot=()=>{let $=se[0],te=$?.members.get("lead"),ge=te?.person.position??co(0),Te=te!==void 0&&te.actor.state!=="idle"&&te.actor.state!=="done"&&te.actor.state!=="stopped",M=new F(Math.cos(Yc.azimuth),0,-Math.sin(Yc.azimuth)),I=d.aspect<1,G=$!==void 0&&[...$.members.values()].some(ue=>!ue.actor.lead&&(ue.actor.state==="working"||ue.actor.state==="arriving"||ue.actor.state==="waiting")),B=(ue,be)=>{if(!I)return ue;let Se=ue.radius*Math.tan(Mn.degToRad(d.fov)/2);return{...ue,target:ue.target.clone().setY(ue.target.y-2*be*Se/Math.sin(ue.polar))}};if(G)return B({target:_r.clone().addScaledVector(M,I?0:-.9),radius:$e(Wc)*.52,...Yc},.08);let V=t.centered===!0,ae=_r.clone().lerp(new F(ge.x,.75,ge.z),V?1:I?.85:.7).addScaledVector(M,V||I?0:-1.1);return B({target:ae,radius:$e(Wc)*(Te?.31:.38)*(V&&I?.85:1),...Yc},V?.06:.18)},dt=()=>{if(r==="backdrop")return ot();if(Re()){let ge=et(),Te=new F(Math.cos(vo.azimuth),0,-Math.sin(vo.azimuth)).multiplyScalar(Wc*.3),M=new F(_r.x,ge/2-.5,_r.z).add(Te),I=new F(P.x0-va,Wh,P.z0-va),G=new F(P.x1+va,se.length*Qi+i2,P.z1+va);return{target:M,radius:Pt(M,vo.polar,vo.azimuth,I,G)*1.04,...vo}}let $=Le()?.index??0,te=_r.clone().setY(_r.y+$*Qi);if(d.aspect<1){let ge=$*Qi,Te=new F(P.x0,ge,P.z0),M=new F(P.x1,ge+P.height,P.z1);return{target:te,radius:Pt(te,Gc.polar,Gc.azimuth,Te,M)*1.02,...Gc}}return{target:te,radius:$e(Wc),...Gc}},it=()=>{let $=new qn().setFromVector3(d.position.clone().sub(u.target));return{target:u.target.clone(),radius:$.radius,polar:$.phi,azimuth:$.theta}},At=$=>{u.target.copy($.target),d.position.setFromSpherical(new qn($.radius,$.polar,$.azimuth)).add($.target),d.lookAt($.target)},Xt=()=>{let $=dt();u.minDistance=$.radius*.45,u.maxDistance=$.radius*1.5,u.minPolarAngle=.35,u.maxPolarAngle=Re()?1.45:1.28,u.minAzimuthAngle=-.4,u.maxAzimuthAngle=1.5},Wt=$=>{let te=dt();if(!$||J||!ee){oe=null,u.enabled=r==="room",At(te),Xt(),u.update();return}oe={from:it(),to:te,start:performance.now()/1e3},u.enabled=!1},St=$=>{if(!oe)return;let te=up(Math.min(1,($-oe.start)/qc)),{from:ge,to:Te}=oe,M=Math.sin(te*Math.PI)*(Re()?.04:.08);At({target:ge.target.clone().lerp(Te.target,te),radius:Mn.lerp(ge.radius,Te.radius,te)*(1+M),polar:Mn.lerp(ge.polar,Te.polar,te),azimuth:Mn.lerp(ge.azimuth,Te.azimuth,te)}),$-oe.start>=qc&&(oe=null,u.enabled=r==="room",At(Te),Xt(),u.update())},Rt=($,te=!1)=>{let ge=J||te?0:qc,Te=Le();for(let G of se){let B=_e()&&Te!==void 0&&G.index>Te.index;G.y.set(G.index*Qi+(B?Xc:0),$,ge)}let M=se.length*Qi;_e()?T||(T=!0,y=new Ma(M+Xc)):T=!1,y.set(M+(_e()&&Te!==void 0?Xc:0),$,ge);let I=Re()?`building|${se.length}`:`floor|${Te?.index??0}`;I!==we&&(we=I,Wt(!te))},Z=$=>{let{actor:te,tag:ge,bubble:Te}=$;ge.dataset.state=te.state,ge.dataset.lead=te.lead?"true":"false",ge.querySelector(".studio-tag-name").textContent=te.name,ge.querySelector(".studio-tag-state").textContent=te.stateLabel,ge.setAttribute("aria-label",`${te.name}: ${te.stateLabel}`),$.tagSize=null,Te.textContent=te.bubble??"",Te.hidden=!te.bubble,Te.dataset.state=te.state},an=$=>{let{view:te}=$;$.sign.dataset.busy=te.busy?"true":"false",$.sign.querySelector(".studio-floor-number").textContent=te.number,$.sign.querySelector(".studio-floor-title").textContent=te.title,$.sign.querySelector(".studio-floor-summary").textContent=te.summary,$.sign.setAttribute("aria-label",`${te.number} ${te.title}: ${te.summary}`),$.signWidth=$.sign.offsetWidth},Ct=($,te,ge,Te)=>{let M=co(ge),I=!!te.leaves&&te.state!=="working"&&te.state!=="arriving"&&te.state!=="waiting"&&te.state!=="answering",G=new ma(te.id,te.look,$.first&&!I?M:Xh,t.accent,g);$.first&&!I&&(G.heading=Math.atan2(M.face.x-M.x,M.face.z-M.z)),G.root.visible=!I,$.group.add(G.root);let B=document.createElement("button");B.type="button",B.className="studio-tag",B.tabIndex=-1;let V=document.createElement("span");V.className="studio-tag-dot";let ae=document.createElement("span");ae.className="studio-tag-name";let ue=document.createElement("span");ue.className="studio-tag-state",B.append(V,ae,ue),B.addEventListener("click",()=>i.pick($.id,te.id));let be=document.createElement("div");be.className="studio-bubble",e.append(be,B);let Se={person:G,actor:te,desk:ge,tag:B,bubble:be,since:Te,idleNext:Te+4+Math.random()*6,idlePlace:null,spotSince:Te,errands:new Set(te.errand?[te.errand]:[]),errand:null,gone:I,enters:0,key:I?qs(ha):"",tagSize:null};return Z(Se),Se},L=$=>{$.person.dispose(),$.tag.remove(),$.bubble.remove()},b=($,te)=>{let ge=new ut;ge.userData.floorId=$.id;let Te=lp(x);Te.aquarium.setFish(m),ge.add(Te.group);let M=new ut;for(let B of Xi(E,g))M.add(B);ge.add(M);let I=document.createElement("button");I.type="button",I.className="studio-floor-sign",I.tabIndex=-1;for(let B of["studio-floor-number","studio-floor-title","studio-floor-summary"]){let V=document.createElement("span");V.className=B,I.append(V)}I.addEventListener("click",()=>i.pickFloor($.id)),I.style.visibility="hidden",e.append(I);let G={id:$.id,index:te,view:$,group:ge,room:Te,posts:M,members:new Map,first:!0,notesSignature:"",y:new Ma(te*Qi),sign:I,signWidth:0};return ge.position.y=te*Qi,c.add(ge),G},K=$=>{for(let te of $.members.values())L(te);$.members.clear(),$.room.dispose(),$.group.removeFromParent(),$.sign.remove()},ne=($,te,ge)=>{let Te=new Set(te.map(G=>G.id));for(let[G,B]of $.members)Te.has(G)||(L(B),$.members.delete(G));let M=1,I=0;for(let G of te){let B=G.lead?0:M++,V=$.members.get(G.id);if(!V){let ae=Ct($,G,B,ge);!$.first&&!ae.gone&&(ae.enters=ge+r2*I++),$.members.set(G.id,ae);continue}V.actor.state!==G.state&&(V.since=ge,G.state==="done"&&V.person.cheer(ge)),V.actor.spot!==G.spot&&(V.spotSince=ge),V.actor=G,V.desk=B,Z(V)}$.first=!1},re=$=>{let te=performance.now()/1e3,ge=Q.size===0,Te=new Set($.map(V=>V.id));for(let[V,ae]of Q)Te.has(V)||(K(ae),Q.delete(V));let M=[],I=[];$.forEach((V,ae)=>{let ue=Q.get(V.id);ue||(ue=b(V,ae),Q.set(V.id,ue),I.push(ue)),ue.index=ae,ue.view=V,an(ue),ne(ue,V.cast,te),M.push(ue)});let G=_e();se=M,_e()?(!G||j!==null&&!Q.has(j))&&(j=null):j=se[0]?.id??null;let B=Le();for(let V of I){let ae=_e()&&B!==void 0&&V.index>B.index,ue=V.index*Qi+(ae?Xc:0);V.y=new Ma(ue+(Re()&&!ge&&!J?s2:0)),V.y.set(ue,te,qc),V.group.position.y=V.y.value(te)}Rt(te,ge)},Me=($,te)=>{let ge=new Map,Te=(M,I)=>{for(let G of M){let B=qs(G);if(!ge.has(B))return ge.set(B,1),G}return I};for(let M of $.members.values()){let{actor:I,person:G}=M,B=co(M.desk),V=I.state==="idle"||I.state==="stopped"||I.state==="done"&&te-M.since>dp;I.errand&&!M.errands.has(I.errand)&&(M.errands.add(I.errand),J||(M.errand={phase:"fetch",at:null})),M.errand&&(V||I.state==="waiting"||I.state==="failed")&&(M.errand=null);let ae=!!I.leaves&&(V||I.state==="failed"&&te-M.since>dp);!ae&&M.gone&&(M.gone=!1,G.root.visible=!0);let ue;if(ae)ue=ha,M.key===qs(ha)&&!G.walking&&!M.gone&&(M.gone=!0,G.root.visible=!1);else if(M.errand){let Se=M.errand,Oe=Ke=>M.key===qs(Ke)&&!G.walking;Se.phase==="fetch"&&Oe(_h)?(Se.at??(Se.at=te),te-Se.at>c2&&(Se.phase="carry")):Se.phase==="carry"&&Oe(B)&&(M.errand=null),ue=M.errand?.phase==="fetch"?_h:B}else if(V){if(!J&&r==="room"&&te>M.idleNext&&!G.walking){let Se=[B,...ho].filter(Oe=>Oe===B||!ge.has(qs(Oe)));M.idlePlace=Se[Math.floor(Math.random()*Se.length)]??B,M.idleNext=te+(I.lead?22:12)+Math.random()*16}ue=M.idlePlace??B}else M.idlePlace=null,M.idleNext=te+6,ue=I.spot==="shelf"?Te(Qf,B):I.spot==="terminal"?Te(t0,B):I.spot==="sandbox"?Te(n0,B):I.spot==="door"?Te([i0],B):I.spot==="table"?Te(I.lead?[us[3],...us]:us,B):I.spot==="board"?Te([e0],B):I.spot==="window"?Sc[te-M.spotSince>l2&&!J?Math.floor((te-M.spotSince)/7)%2:0]:B;te<M.enters&&(ue={x:Xh.x,z:Xh.z,face:qh,sit:!1}),ge.set(qs(ue),1);let be=qs(ue);be!==M.key&&(M.key=be,G.goTo(ue,q.path(G.position,ue))),G.action=m2(M,ue)}},ze=($,te)=>{let{room:ge,members:Te}=$,M=new Map;for(let xe of Te.values())xe.person.seated&&xe.key===qs(co(xe.desk))&&M.set(xe.desk,xe);ge.screens.forEach((xe,jt)=>{let mt=M.get(jt),Tn=mt?.person.action,Jn=Tn==="type"||Tn==="think"||Tn==="browse",jn=Tn==="browse";xe.emissive.set(jn?t.dark?"#8ab4ea":"#9cc3f2":Jn?t.dark?"#3d7bd9":"#4b8fe6":"#203048"),xe.emissiveIntensity=Jn?(jn?1:.9)+(J?0:Math.sin(te*(jn?3:7)+jt)*(jn?.14:.08)):mt?.45:.25});let I=[...Te.values()].filter(xe=>!xe.actor.lead&&(xe.actor.state==="working"||xe.actor.state==="arriving")),G=I.map(xe=>xe.actor.look.shirt).join();if(G!==$.notesSignature){$.notesSignature=G;for(let xe of[...ge.notes.children])ge.notes.remove(xe),xe.material.dispose();I.forEach((xe,jt)=>{let mt=new Ve(o2,new It({color:xe.actor.look.shirt,roughness:.9}));mt.position.set(0,.22-Math.floor(jt/2)*.28,-.45+jt%2*.32),mt.rotation.x=(jt%2?-1:1)*.06,ge.notes.add(mt)})}let B=Te.get("lead"),ue=[...Te.values()].every(xe=>xe.actor.lead)&&B!==void 0&&(B.actor.state==="working"||B.actor.state==="answering"||B.actor.state==="waiting"||B.errand!==null)?t.dark?6:2.5:0;ge.deskLamp.intensity+=(ue-ge.deskLamp.intensity)*(J?1:.08),ge.printout.visible=[...Te.values()].some(xe=>xe.errand?.phase==="fetch");let be=[...Te.values()].some(xe=>Math.hypot(xe.person.position.x-hp.x,xe.person.position.z-hp.z)<1),Se=ge.sandbox.door,Ke=(_t.door.x0+_t.door.x1)/2-(be?(_t.door.x1-_t.door.x0)*.9:0);Se.position.x+=(Ke-Se.position.x)*(J?1:.12);let ht=[...Te.values()].some(xe=>xe.actor.spot==="sandbox"&&xe.person.action==="operate"&&!xe.person.walking),Be=[...Te.values()].some(xe=>xe.actor.spot==="door"&&xe.actor.state==="waiting"),vt=J?1:.75+Math.sin(te*3)*.25;ge.sandbox.strip.color.set(ht?"#38d39f":Be?"#f2b33d":t.dark?"#3a4558":"#c4ccd6"),(ht||Be)&&ge.sandbox.strip.color.multiplyScalar(vt*1.4);let Jt=[...Te.values()].some(xe=>!xe.gone&&Math.hypot(xe.person.position.x-qh.x,xe.person.position.z-qh.z)<1.3);ge.entrance.rotation.y+=((Jt?a2:0)-ge.entrance.rotation.y)*(J?1:.14);let Ut=[...Te.values()].some(xe=>xe.actor.state==="working"&&xe.actor.spot==="table");ge.ring.visible=Ut,Ut&&!J&&(ge.ring.rotation.z=te*.8,ge.ring.position.y=.95+Math.sin(te*2)*.03);let Dt=[...Te.values()].some(xe=>xe.person.action==="operate"&&!xe.person.walking);ge.leds.forEach((xe,jt)=>{xe.color.setScalar(Dt&&!J?Math.sin(te*9+jt*Math.PI)>0?1.6:.25:.7)});let tn=new Date;ge.clock.minute.rotation.z=-((tn.getMinutes()+tn.getSeconds()/60)/60)*Math.PI*2,ge.clock.hour.rotation.z=-((tn.getHours()%12+tn.getMinutes()/60)/12)*Math.PI*2},le=$=>{let te=oe===null&&y.done($);for(let ae of se)ae.group.position.y=ae.y.value($),te&&(te=ae.y.done($));C.position.y=y.value($);let ge=Le(),Te=_e()&&(ge===void 0||!te);C.visible=Te,z.visible=Te,N.position.y=Te?Wh-.01:(ge?.group.position.y??0)-.26;for(let ae of se){let ue=!_e()||ae===ge;ae.group.visible=Te||ue,ae.posts.visible=Te,ae.room.lamps.forEach((be,Se)=>{be.visible=ue&&te||Te&&Se===0}),ae.room.deskLamp.visible=ue&&te}let M=Te?et():P.height,I=Te?M/2-.5:(ge?.index??0)*Qi+1,G=Te?Math.max(9,(15+.66*M)/2+1):9,B=`${I.toFixed(2)}|${G.toFixed(2)}`;if(B!==Ae){Ae=B,h.target.position.set(0,I,0),h.position.copy(Yh).multiplyScalar(1+G/Yh.length()).add(h.target.position);let ae=h.shadow.camera;ae.left=-G,ae.right=G,ae.top=G,ae.bottom=-G,ae.far=2*(Yh.length()+G)+10,ae.updateProjectionMatrix()}let V=`${ge===void 0&&_e()?"building":"floor"}|${te}`;return V!==ye&&(ye=V,e.dataset.view=ge===void 0&&_e()?"building":"floor",e.dataset.moving=te?"false":"true"),te},de=new F,Ce=($,te,ge)=>(de.set($,te,ge).project(d),{x:(de.x*.5+.5)*n.clientWidth,y:(-de.y*.5+.5)*n.clientHeight,z:de.z,visible:de.z<1&&Math.abs(de.x)<1.2&&Math.abs(de.y)<1.2}),He=$=>{let te=it(),ge=ot(),Te=J?1:1-Math.exp(-$*1.4);return te.target.distanceTo(ge.target)+Math.abs(te.radius-ge.radius)*.2+Math.abs(te.polar-ge.polar)+Math.abs(te.azimuth-ge.azimuth)<.01?!1:(At({target:te.target.lerp(ge.target,Te),radius:Mn.lerp(te.radius,ge.radius,Te),polar:Mn.lerp(te.polar,ge.polar,Te),azimuth:Mn.lerp(te.azimuth,ge.azimuth,Te)}),!0)},Ne=()=>{let $=Le(),te=Re()&&oe===null;for(let ge of se){let Te=ge.group.position.y,M=(!_e()||ge===$)&&oe===null,I=[...ge.members.values()].map(ae=>({member:ae,point:Ce(ae.person.position.x,Te+ae.person.top+.12,ae.person.position.z)})).sort((ae,ue)=>ae.point.z-ue.point.z),G=[];for(let{member:ae,point:ue}of I){let be=M&&ue.visible&&!ae.gone,Se=!1;if(be){let Ke=ae.tagSize;Ke||(ae.tag.dataset.compact="false",Ke=[ae.tag.offsetWidth,ae.tag.offsetHeight],Ke[0]>0&&(ae.tagSize=Ke));let[ht,Be]=Ke,vt=[ue.x-ht/2,ue.y-Be,ue.x+ht/2,ue.y];Se=G.some(([Jt,Ut,Dt,tn])=>vt[0]<Dt+2&&vt[2]>Jt-2&&vt[1]<tn+2&&vt[3]>Ut-2),Se||G.push(vt)}ae.tag.dataset.compact!==String(Se)&&(ae.tag.dataset.compact=String(Se)),ae.tag.style.transform=`translate(${ue.x.toFixed(1)}px, ${ue.y.toFixed(1)}px) translate(-50%, -100%)`,ae.bubble.style.transform=`translate(${ue.x.toFixed(1)}px, ${(ue.y-30).toFixed(1)}px) translate(-50%, -100%)`,ae.tag.style.visibility=be?"visible":"hidden",ae.bubble.style.visibility=be?"visible":"hidden";let Oe=String(Math.round((1-ue.z)*1e4));ae.tag.style.zIndex=Oe,ae.bubble.style.zIndex=Oe}let B=Ce(P.x1+.4,Te+P.height*.5,P.z0+.6),V=Math.max(8,Math.min(B.x+12,n.clientWidth-ge.signWidth-8));ge.sign.style.transform=`translate(${V.toFixed(1)}px, ${B.y.toFixed(1)}px) translate(0, -50%)`,ge.sign.style.visibility=te&&B.visible?"visible":"hidden",ge.sign.dataset.hover=ie===ge.id?"true":"false"}},Pe=()=>{l.setPixelRatio(a());let $=Math.max(1,n.clientWidth),te=Math.max(1,n.clientHeight);l.setSize($,te,!1),d.aspect=$/te,d.updateProjectionMatrix(),!ee&&n.clientWidth>0&&(ee=!0,Wt(!1))},Ge=new ResizeObserver(()=>{Pe(),Un()});Ge.observe(n),Pe();let We=new ar,qe=new Ye,X=null,De=$=>{for(let te=$;te;te=te.parent)if(typeof te.userData.floorId=="string")return te.userData.floorId;return null},fe=$=>{if(oe)return null;let te=l.domElement.getBoundingClientRect();if(qe.set(($.clientX-te.left)/te.width*2-1,-(($.clientY-te.top)/te.height)*2+1),We.setFromCamera(qe,d),Re()){let I=We.intersectObjects(se.map(B=>B.group),!0)[0],G=I?De(I.object):null;return G?{floor:G,person:null}:null}let ge=Le()??se[0];if(!ge)return null;let Te=We.intersectObjects([...ge.members.values()].filter(I=>!I.gone).map(I=>I.person.root),!0)[0],M=Te?Te.object.userData.personId??null:null;return M?{floor:ge.id,person:M}:null},Ie=0,Ue=()=>{Ie=performance.now()+1500,Un()},H=$=>{X={x:$.clientX,y:$.clientY},Ue()},ce=$=>{if(X&&Math.hypot($.clientX-X.x,$.clientY-X.y)<5){let te=Zh(e,$.clientX,$.clientY),ge=te?null:fe($);te?te.click():ge?.person?i.pick(ge.floor,ge.person):ge&&i.pickFloor(ge.floor)}X=null},pe=$=>{if($.buttons){Ue();return}let te=fe($);ie=te&&!te.person?te.floor:null,l.domElement.style.cursor=te?"pointer":"grab"},ve=()=>{ie=null};l.domElement.addEventListener("pointerdown",H),l.domElement.addEventListener("pointerup",ce),l.domElement.addEventListener("pointermove",pe),l.domElement.addEventListener("pointerleave",ve),l.domElement.addEventListener("wheel",Ue,{passive:!0});let Ee=$=>$.preventDefault();l.domElement.addEventListener("webglcontextlost",Ee);let ft=()=>Un();l.domElement.addEventListener("webglcontextrestored",ft);let ke=0,Vt=performance.now(),qt=0,dn=0,xn=0,Nn=!0,ms=performance.now(),Mr=!0,Gn=!0,Di=0,gs=0,Mo=()=>se.some($=>[...$.members.values()].some(te=>te.actor.state==="working"||te.actor.state==="answering"||te.actor.state==="arriving"||te.actor.state==="waiting")),Ys=()=>{cancelAnimationFrame(ke),window.clearTimeout(Di),ke=0,Di=0};function Un(){ms=performance.now(),Mr=!0,n.dataset.sleeping="false",ke===0&&Gn&&!Y&&!document.hidden&&(window.clearTimeout(Di),Di=0,Vt=performance.now(),ke=requestAnimationFrame($s))}let Zs=$=>{if($<=50){ke=requestAnimationFrame($s);return}Di=window.setTimeout(()=>{Di=0,ke===0&&Gn&&!Y&&!document.hidden&&(ke=requestAnimationFrame($s))},$-16)},ba=$=>oe?cp:r==="backdrop"?Nn||$<gs?f2:p2:Nn||$<Ie||$<gs?cp:d2,$s=$=>{if(ke=0,Y||!Gn||document.hidden)return;let te=ba($);if($-qt<te-2){Zs(te-($-qt));return}qt=$;let ge=performance.now(),Te=Math.min(.05,($-Vt)/1e3)*o;Vt=$;let M=$/1e3,I=!1;if(!O)for(let B of se){Me(B,M);for(let V of B.members.values())V.person.update(Te,M,J),I||(I=V.person.walking);ze(B,M),B.room.aquarium.tick(M,Te,J)}Nn=le(M)===!1||I||oe!==null,oe?St(M):r==="backdrop"?Nn=He(Te)||Nn:u.update(),(Nn||Mr||$<gs)&&(l.shadowMap.needsUpdate=!0,Mr=!1),l.render(c,d),r==="room"&&Ne(),xn+=performance.now()-ge,dn+=1,dn>=60&&(n.dataset.drawCalls=String(l.info.render.calls),n.dataset.triangles=String(l.info.render.triangles),n.dataset.frameMs=(xn/dn).toFixed(2),dn=0,xn=0);let G=performance.now();(Nn||G<Ie||G<gs||Mo()&&!O)&&(ms=G),G-ms<h2?Zs(ba(G)):n.dataset.sleeping="true"},bo=()=>{document.hidden||Un()};return document.addEventListener("visibilitychange",bo),ke=requestAnimationFrame($s),{update($){Y||(re($),Un())},focus($){Y||!_e()||(j=$!==null&&Q.has($)?$:null,Rt(performance.now()/1e3),Un())},setPaused($){O=$,Un()},setModel($){let te=y0($);if(te!==m){m=te;for(let ge of Q.values())ge.room.aquarium.setFish(m);Un()}},setMode($){Y||$===r||(r=$,n.dataset.mode=$,u.enabled=!1,Pe(),Wt(!0),Un())},setActive($){Y||$===Gn||(Gn=$,n.dataset.active=String($),Gn?Un():Ys())},resetView(){Wt(!0),Un()},exercise($){Y||(gs=performance.now()+$,Un())},frame(){return l.shadowMap.needsUpdate=!0,l.render(c,d),l.domElement},calm(){return!Nn},dispose(){Y=!0,Ys(),document.removeEventListener("visibilitychange",bo),Ge.disconnect(),l.domElement.removeEventListener("pointerdown",H),l.domElement.removeEventListener("pointerup",ce),l.domElement.removeEventListener("pointermove",pe),l.domElement.removeEventListener("pointerleave",ve),l.domElement.removeEventListener("wheel",Ue),l.domElement.removeEventListener("webglcontextlost",Ee),l.domElement.removeEventListener("webglcontextrestored",ft),u.dispose();for(let $ of Q.values())K($);Q.clear(),se=[],C.removeFromParent(),z.removeFromParent();for(let $ of[C,z])$.traverse(te=>{te instanceof Ve&&te.geometry.dispose()});for(let $ of E)$.geometry.dispose();N.removeFromParent(),N.geometry.dispose(),N.material.dispose(),U.dispose(),x.dispose(),vc(g),l.dispose(),l.forceContextLoss(),l.domElement.remove()}}}var g2=1e3/30,x2=1e3/12,y2=4e3,_2=1.1,v2=.7,$h=new F(-5,11,8),Kh="__hover",M2=6e4,vr=null,pp=0;function Jh({renderer:n,finishes:e}){vc(e),n.dispose(),n.forceContextLoss()}function b2(){window.clearTimeout(pp);let n=vr;if(vr=null,n&&!n.renderer.getContext().isContextLost())return n;n&&Jh(n);let e=new aa({antialias:!0,alpha:!0,powerPreference:"low-power"});return e.shadowMap.enabled=!0,e.shadowMap.type=ls,e.shadowMap.autoUpdate=!1,e.outputColorSpace=sn,e.toneMapping=lr,e.domElement.classList.add("studio-canvas"),e.domElement.setAttribute("aria-hidden","true"),{renderer:e,finishes:_c()}}function S2(n){n.renderer.domElement.remove(),vr&&Jh(vr),vr=n,pp=window.setTimeout(()=>{vr===n&&(vr=null,Jh(n))},M2)}function E2(n){return n<.5?4*n*n*n:1-(-2*n+2)**3/2}function w2(n){return 1-(1-n)**3}function T2(n){return n*n*(2-n)}function mp(n,e,t,i,s){let r=performance.now(),a=b2(),{renderer:o}=a;o.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),o.toneMappingExposure=t.dark?1.05:1,o.domElement.style.cursor="",delete n.dataset.drawn,delete n.dataset.leaving,n.prepend(o.domElement);let l=new tr,c=new hn(30,1,.5,260),d=new pa(c,o.domElement);d.enableDamping=!0,d.dampingFactor=.08,d.enablePan=!1,d.rotateSpeed=.6,d.zoomSpeed=.8,l.add(new rr(t.dark?"#9fb0e0":"#fff6ea",t.dark?"#3a3040":"#b8a48c",t.dark?1.35:1.5));let u=new os(t.dark?"#b9c8ff":"#fff1dc",t.dark?1.5:2.2);u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.camera.near=1,u.shadow.bias=-6e-4,u.shadow.radius=3,l.add(u,u.target);let h=new os(t.dark?"#5b4b8a":"#cfe3ff",t.dark?.35:.6);h.position.set(9,5,-3),l.add(h);let{finishes:p}=a,g=new ut;l.add(g);let x=t.reducedMotion,m=[],f=i({root:g,finishes:p,options:t,still:x,pickable(H,ce){H.traverse(pe=>{typeof ce=="function"?pe.userData.pickInstance=ce:pe.userData.pick=ce}),m.push(H)}}),{min:v,max:A}=f.frame,S=new F((v.x+A.x)/2,(v.y+A.y)/2,(v.z+A.z)/2),E=Math.max(A.x-v.x,A.z-v.z)/2+2;u.target.position.copy(S),u.position.copy($h).multiplyScalar(1+E/$h.length()).add(S),Object.assign(u.shadow.camera,{left:-E,right:E,top:E,bottom:-E,far:2*($h.length()+E)+10}),u.shadow.camera.updateProjectionMatrix();let w=(f.lamps??[]).map(H=>{let ce=new ki(H.colour??"#ffcf8a",t.dark?9:2.5,9,1.4);return ce.position.set(H.x,H.y,H.z),l.add(ce),ce}),C=(H,ce,pe)=>{let ve=new F().setFromSpherical(new qn(1,ce,pe)),Ee=new F(0,1,0).cross(ve).normalize(),ft=ve.clone().cross(Ee),ke=Math.tan(Mn.degToRad(c.fov)/2),Vt=ke*c.aspect,qt=new F,dn=0;for(let xn=0;xn<8;xn+=1){qt.set(xn&1?A.x:v.x,xn&2?A.y:v.y,xn&4?A.z:v.z).sub(H);let Nn=qt.dot(ve);dn=Math.max(dn,Nn+Math.abs(qt.dot(Ee))/Vt,Nn+Math.abs(qt.dot(ft))/ke)}return dn},y=()=>{let H=c.aspect<1,ce=H?Math.max(.45,f.frame.polar-.25):f.frame.polar;return{target:S.clone(),radius:C(S,ce,f.frame.azimuth)*(H?.9:1.03),polar:ce,azimuth:f.frame.azimuth}},T=()=>{let H=new qn().setFromVector3(c.position.clone().sub(d.target));return{target:d.target.clone(),radius:H.radius,polar:H.phi,azimuth:H.theta}},R=H=>{d.target.copy(H.target),c.position.setFromSpherical(new qn(H.radius,H.polar,H.azimuth)).add(H.target),c.lookAt(H.target)},z=()=>{let H=y();d.minDistance=H.radius*.4,d.maxDistance=H.radius*1.5,d.minPolarAngle=.3,d.maxPolarAngle=1.4,d.minAzimuthAngle=H.azimuth-1.1,d.maxAzimuthAngle=H.azimuth+1},D=null,W=!1,U=(H,ce,pe,ve=E2,Ee=!1)=>{if(x||ce<=0){R(H),d.update(),pe?.();return}D={from:T(),to:H,start:performance.now()/1e3,seconds:ce,easing:ve,...Ee?{arriving:Ee}:{},...pe?{done:pe}:{}},d.enabled=!1},N=H=>{if(!D)return;let ce=D.easing(Math.min(1,(H-D.start)/D.seconds)),{from:pe,to:ve}=D;if(R({target:pe.target.clone().lerp(ve.target,ce),radius:Mn.lerp(pe.radius,ve.radius,ce),polar:Mn.lerp(pe.polar,ve.polar,ce),azimuth:Mn.lerp(pe.azimuth,ve.azimuth,ce)}),H-D.start>=D.seconds){let Ee=D.done;D=null,d.enabled=!0,d.update(),Ee?.()}},q=new Map,Q=!0,se=performance.now(),J=4e3,O=H=>{let{actor:ce,tag:pe,bubble:ve}=H;pe.dataset.state=ce.state,pe.querySelector(".studio-tag-name").textContent=ce.name,pe.querySelector(".studio-tag-state").textContent=ce.stateLabel,pe.setAttribute("aria-label",`${ce.name}: ${ce.stateLabel}`),ve.textContent=ce.bubble??"",ve.hidden=!ce.bubble,ve.dataset.state=ce.state},Y=H=>{let ce=Q||performance.now()-se<J,pe=ce||!f.floor?H.place:f.floor.door,ve=new ma(H.id,H.look,pe,t.accent,p);ce&&(ve.heading=Math.atan2(H.place.face.x-H.place.x,H.place.face.z-H.place.z)),g.add(ve.root);let Ee=document.createElement("button");Ee.type="button",Ee.className="studio-tag",Ee.tabIndex=-1;for(let Vt of["studio-tag-dot","studio-tag-name","studio-tag-state"]){let qt=document.createElement("span");qt.className=Vt,Ee.append(qt)}Ee.addEventListener("click",()=>{ke.actor.pick&&s.pick(ke.actor.pick)});let ft=document.createElement("div");ft.className="studio-bubble",e.append(ft,Ee);let ke={person:ve,actor:H,tag:Ee,bubble:ft,key:""};return O(ke),ke},j=H=>{H.person.dispose(),H.tag.remove(),H.bubble.remove()},oe=new Map,Ae={},we=null,ye=H=>{for(let[ce,pe]of oe)H[ce]||(pe.element.remove(),oe.delete(ce));for(let[ce,pe]of Object.entries(H)){let ve=oe.get(ce);if(!ve){let ke=document.createElement("button");ke.type="button",ke.className="studio-floor-sign place-sign",ke.tabIndex=-1;for(let Vt of["studio-floor-title","studio-floor-summary"]){let qt=document.createElement("span");qt.className=Vt,ke.append(qt)}ke.addEventListener("click",()=>{let Vt=oe.get(ce)?.label.pick;Vt&&s.pick(Vt)}),e.append(ke),ve={element:ke,label:pe,width:0,height:0},oe.set(ce,ve)}ve.label=pe;let{element:Ee}=ve;Ee.dataset.busy=pe.tone==="busy"?"true":"false",Ee.dataset.tone=pe.tone??"",Ee.dataset.pick=pe.pick?"true":"false",Ee.querySelector(".studio-floor-title").textContent=pe.title;let ft=Ee.querySelector(".studio-floor-summary");ft.textContent=pe.detail??"",ft.hidden=!pe.detail,Ee.setAttribute("aria-label",pe.detail?`${pe.title}: ${pe.detail}`:pe.title),ve.width=Ee.offsetWidth,ve.height=Ee.offsetHeight}},ee=!1,ie=!1,_e=H=>{let ce=performance.now()/1e3,{people:pe,labels:ve}=f.update(H,ce),Ee=new Set(pe.map(ke=>ke.id));for(let[ke,Vt]of q)Ee.has(ke)||(j(Vt),q.delete(ke));for(let ke of pe){let Vt=q.get(ke.id);Vt?(Vt.actor.state!==ke.state&&ke.state==="done"&&Vt.person.cheer(ce),Vt.actor=ke,O(Vt)):q.set(ke.id,Y(ke))}Q=!1,Ae=ve;let ft=we?f.hover?.(we)??null:null;ye(ft?{...ve,[Kh]:ft}:ve)},Le=new F,Re=(H,ce,pe)=>(Le.set(H,ce,pe).project(c),{x:(Le.x*.5+.5)*n.clientWidth,y:(-Le.y*.5+.5)*n.clientHeight,z:Le.z,visible:Le.z<1&&Math.abs(Le.x)<1.15&&Math.abs(Le.y)<1.15}),$e=()=>{for(let ve of q.values()){let Ee=Re(ve.person.position.x,ve.person.top+.12,ve.person.position.z),ft=Ee.visible;ve.tag.style.transform=`translate(${Ee.x.toFixed(1)}px, ${Ee.y.toFixed(1)}px) translate(-50%, -100%)`,ve.bubble.style.transform=`translate(${Ee.x.toFixed(1)}px, ${(Ee.y-30).toFixed(1)}px) translate(-50%, -100%)`,ve.tag.style.visibility=ft?"visible":"hidden",ve.bubble.style.visibility=ft?"visible":"hidden";let ke=String(Math.round((1-Ee.z)*1e4));ve.tag.style.zIndex=ke,ve.bubble.style.zIndex=ke}let H=(ve,Ee)=>ve===Kh?0:Ee.label.tone==="alert"?1:Ee.label.tone==="busy"?2:3,ce=[...oe.entries()].map(([ve,Ee])=>({id:ve,sign:Ee,point:Re(Ee.label.at.x,Ee.label.at.y,Ee.label.at.z)})).sort((ve,Ee)=>H(ve.id,ve.sign)-H(Ee.id,Ee.sign)||ve.point.z-Ee.point.z),pe=[];for(let{sign:ve,point:Ee}of ce){let ft=Math.max(8,Math.min(Ee.x-ve.width/2,n.clientWidth-ve.width-8)),ke=[ft,Ee.y-ve.height,ft+ve.width,Ee.y],Vt=!pe.some(([dn,xn,Nn,ms])=>ke[0]<Nn+3&&ke[2]>dn-3&&ke[1]<ms+3&&ke[3]>xn-3),qt=Ee.visible&&Vt;qt&&pe.push(ke),ve.element.style.transform=`translate(${ft.toFixed(1)}px, ${Ee.y.toFixed(1)}px) translate(0, -100%)`,ve.element.style.visibility=qt?"visible":"hidden",ve.element.style.zIndex=String(Math.round((1-Ee.z)*1e4))}e.dataset.moving=D?"true":"false"},Pt=!1,et=!1,ot=null,dt=()=>{!ot||!et||(U(ot,_2,void 0,w2,!0),ot=null)},it=()=>{let H=Math.max(1,n.clientWidth),ce=Math.max(1,n.clientHeight);if(o.setSize(H,ce,!1),c.aspect=H/ce,c.updateProjectionMatrix(),!Pt&&n.clientWidth>0){Pt=!0;let pe=y();R({...pe,radius:pe.radius*1.25,polar:Math.max(.35,pe.polar-.12),azimuth:pe.azimuth+.22}),z(),ot=pe,dt()}else Pt&&!W&&(z(),D?.arriving?D.to=y():ot?ot=y():D||(R(y()),d.update()))},At=new ResizeObserver(()=>{it(),qe()});At.observe(n),it();let Xt=new ar,Wt=new Ye,St=null,Rt=0,Z=H=>{if(D)return null;let ce=o.domElement.getBoundingClientRect();Wt.set((H.clientX-ce.left)/ce.width*2-1,-((H.clientY-ce.top)/ce.height)*2+1),Xt.setFromCamera(Wt,c);let pe=[...q.values()].map(ve=>ve.person.root);for(let ve of Xt.intersectObjects([...pe,...m],!0)){let Ee=ve.object.userData.personId,ft=ve.object.userData.pickInstance,ke=Ee?q.get(Ee)?.actor.pick:ft&&ve.instanceId!==void 0?ft(ve.instanceId):ve.object.userData.pick;if(ke)return ke}return null},an=H=>{St={x:H.clientX,y:H.clientY},Rt=performance.now()+1500,W=!0,qe()},Ct=H=>{if(St&&Math.hypot(H.clientX-St.x,H.clientY-St.y)<5){let ce=Zh(e,H.clientX,H.clientY),pe=ce?null:Z(H);ce?ce.click():pe&&s.pick(pe)}St=null},L=H=>{if(H.buttons){Rt=performance.now()+1500,qe();return}let ce=Z(H);if(o.domElement.style.cursor=ce?"pointer":"grab",ce!==we){we=ce;let pe=ce?f.hover?.(ce)??null:null;ye(pe?{...Ae,[Kh]:pe}:Ae)}},b=()=>{we!==null&&(we=null,ye(Ae))},K=()=>{Rt=performance.now()+1500,W=!0,qe()},ne=H=>H.preventDefault();o.domElement.addEventListener("pointerdown",an),o.domElement.addEventListener("pointerup",Ct),o.domElement.addEventListener("pointermove",L),o.domElement.addEventListener("pointerleave",b),o.domElement.addEventListener("wheel",K,{passive:!0}),o.domElement.addEventListener("webglcontextlost",ne);let re=()=>qe();o.domElement.addEventListener("webglcontextrestored",re);let Me=0,ze=0,le=performance.now(),de=!0,Ce=0,He=0,Ne=performance.now(),Pe=!0,Ge=()=>[...q.values()].some(H=>H.actor.state==="working"||H.actor.state==="waiting"),We=0;function qe(){Ne=performance.now(),Pe=!0,n.dataset.sleeping="false",Me===0&&!ie&&!document.hidden&&et&&(window.clearTimeout(We),We=0,le=performance.now(),Me=requestAnimationFrame(fe))}let X=H=>{if(H<=50){Me=requestAnimationFrame(fe);return}We=window.setTimeout(()=>{We=0,Me===0&&!ie&&!document.hidden&&(Me=requestAnimationFrame(fe))},H-16)},De=H=>de||H<Rt||D?g2:x2,fe=H=>{if(Me=0,ie||document.hidden)return;let ce=De(H);if(H-ze<ce-2){X(ce-(H-ze));return}ze=H;let pe=performance.now(),ve=Math.min(.05,(H-le)/1e3);le=H;let Ee=H/1e3,ft=!1;if(!ee){for(let Vt of q.values()){let{actor:qt,person:dn}=Vt,xn=`${qt.place.x.toFixed(2)},${qt.place.z.toFixed(2)}`;xn!==Vt.key&&(Vt.key=xn,dn.goTo(qt.place,f.floor?f.floor.grid.path(dn.position,qt.place):[qt.place])),dn.action=qt.action,dn.update(ve,Ee,x),ft||(ft=dn.walking)}ft=f.tick(Ee,ve)||ft}de=ft||D!==null,D?N(Ee):d.update(),(de||Pe)&&(o.shadowMap.needsUpdate=!0,Pe=!1),o.render(l,c),$e(),n.dataset.drawn!=="true"&&(n.dataset.drawn="true",n.dataset.firstFrameMs=String(Math.round(performance.now()-r))),He+=performance.now()-pe,Ce+=1,Ce>=60&&(n.dataset.drawCalls=String(o.info.render.calls),n.dataset.triangles=String(o.info.render.triangles),n.dataset.frameMs=(He/Ce).toFixed(2),Ce=0,He=0);let ke=performance.now();(de||ke<Rt||Ge()&&!ee)&&(Ne=ke),ke-Ne<y2?X(De(ke)):n.dataset.sleeping="true"},Ie=()=>{document.hidden||qe()};document.addEventListener("visibilitychange",Ie);let Ue=()=>{ie||et||(et=!0,dt(),qe())};return typeof o.compileAsync=="function"?o.compileAsync(l,c).then(Ue,Ue):Ue(),{update(H){ie||(_e(H),qe())},setPaused(H){ee=H,qe()},resetView(){U(y(),.9),qe()},approach(H){let ce=f.target?.(H);if(!ce||ie)return Promise.resolve();let pe=T();return qe(),n.dataset.leaving="true",new Promise(ve=>U({target:new F(ce.x,ce.y,ce.z),radius:pe.radius*.35,polar:Math.min(pe.polar+.15,1.3),azimuth:pe.azimuth},v2,ve,T2))},dispose(){ie=!0,cancelAnimationFrame(Me),window.clearTimeout(We),document.removeEventListener("visibilitychange",Ie),At.disconnect(),o.domElement.removeEventListener("pointerdown",an),o.domElement.removeEventListener("pointerup",Ct),o.domElement.removeEventListener("pointermove",L),o.domElement.removeEventListener("pointerleave",b),o.domElement.removeEventListener("wheel",K),o.domElement.removeEventListener("webglcontextlost",ne),o.domElement.removeEventListener("webglcontextrestored",re),d.dispose();for(let H of q.values())j(H);q.clear();for(let H of oe.values())H.element.remove();oe.clear(),f.dispose();for(let H of w)H.dispose();u.dispose(),h.dispose(),g.removeFromParent(),S2(a)}}}var A2={campus:Yf,library:d0,site:h0,duty:a0,desk:r0};window.AgentStudio={createStudioScene:fp,createPlaceScene:mp,places:A2};})();
