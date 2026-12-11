(()=>{var jf=Object.defineProperty;var Qf=(i,t,e)=>t in i?jf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ae=(i,t,e)=>Qf(i,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ys={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nu=0,Wc=1,Uu=2;var Ki=1,Fu=2,Nr=3,bs=0,Rn=1,Ci=2,Pi=0,Ur=1,Xc=2,qc=3,Yc=4,Ou=5;var qs=100,Bu=101,ku=102,Hu=103,Vu=104,Gu=200,Wu=201,Xu=202,qu=203,Zc=204,$c=205,Yu=206,Zu=207,$u=208,Ku=209,Ju=210,ju=211,Qu=212,td=213,ed=214,vo=0,bo=1,Mo=2,Sr=3,So=4,Eo=5,wo=6,To=7,Kc=0,nd=1,id=2,di=0,Jc=1,jc=2,Qc=3,Ys=4,th=5,eh=6,nh=7;var ih=300,Ms=301,Zs=302,Ko=303,Jo=304,Ca=306,wi=1e3,Ei=1001,Ao=1002,on=1003,sd=1004;var Pa=1005;var _n=1006,jo=1007;var Ss=1008;var Un=1009,sh=1010,rh=1011,Fr=1012,Qo=1013,fi=1014,Kn=1015,pi=1016,tl=1017,el=1018,Or=1020,ah=35902,oh=35899,lh=1021,ch=1022,Jn=1023,Ti=1026,Es=1027,nl=1028,il=1029,ws=1030,sl=1031;var rl=1033,Ia=33776,La=33777,za=33778,Da=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,dl=37496,fl=37488,pl=37489,Na=37490,ml=37491,gl=37808,xl=37809,_l=37810,yl=37811,vl=37812,bl=37813,Ml=37814,Sl=37815,El=37816,wl=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Il=36494,Ll=36495,zl=36283,Dl=36284,Ua=36285,Nl=36286;var ua=2300,Ro=2301,_o=2302,Nc=2303,Uc=2400,Fc=2401,Oc=2402;var rd=3200;var Ul=0,ad=1,Ji="",We="srgb",da="srgb-linear",fa="linear",Re="srgb";var yo=7680;var od=519,ld=512,cd=513,hd=514,Fl=515,ud=516,dd=517,Ol=518,fd=519,pd=35044;var hh="300 es",ci=2e3,Er=2001;function tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=pa("canvas");return i.style.display="block",i}var cu={},wr=null;function uh(...i){let t="THREE."+i.shift();wr?wr("log",t,...i):console.log(t,...i)}function gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=gd(i);let t="THREE."+i.shift();if(wr)wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=gd(i);let t="THREE."+i.shift();if(wr)wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bs(...i){let t=i.join(" ");t in cu||(cu[t]=!0,Zt(...i))}function xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _d={[vo]:bo,[Mo]:wo,[So]:To,[Sr]:Eo,[bo]:vo,[wo]:Mo,[To]:So,[Eo]:Sr},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=1234567,ca=Math.PI/180,Tr=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function np(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ip(i,t,e){return i!==t?(e-i)/(t-i):0}function ha(i,t,e){return(1-e)*i+e*t}function sp(i,t,e,n){return ha(i,t,1-Math.exp(-e*n))}function rp(i,t=1){return t-Math.abs(dh(i,t*2)-t)}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cp(i,t){return i+Math.random()*(t-i)}function hp(i){return i*(.5-Math.random())}function up(i){i!==void 0&&(hu=i);let t=hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dp(i){return i*ca}function fp(i){return i*Tr}function pp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xp(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(l*h,o*f,o*u,l*c);break;case"YZY":i.set(o*u,l*h,o*f,l*c);break;case"ZXZ":i.set(o*f,o*u,l*h,l*c);break;case"XZX":i.set(l*h,o*x,o*p,l*c);break;case"YXY":i.set(o*p,l*h,o*x,l*c);break;case"ZYZ":i.set(o*x,o*p,l*h,l*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function br(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var cn={DEG2RAD:ca,RAD2DEG:Tr,generateUUID:Br,clamp:fe,euclideanModulo:dh,mapLinear:np,inverseLerp:ip,lerp:ha,damp:sp,pingpong:rp,smoothstep:ap,smootherstep:op,randInt:lp,randFloat:cp,randFloatSpread:hp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:gp,setQuaternionFromProperEuler:xp,normalize:Tn,denormalize:br},xh=class xh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xh.prototype.isVector2=!0;var Xt=xh,Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],M=r[a+3];if(f!==M||o!==u||c!==p||h!==x){let m=o*u+c*p+h*x+f*M;m<0&&(u=-u,p=-p,x=-x,M=-M,m=-m);let d=1-l;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);d=Math.sin(d*v)/A,l=Math.sin(l*v)/A,o=o*d+u*l,c=c*d+p*l,h=h*d+x*l,f=f*d+M*l}else{o=o*d+u*l,c=c*d+p*l,h=h*d+x*l,f=f*d+M*l;let v=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=v,c*=v,h*=v,f*=v}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=l*x+h*f+o*p-c*u,t[e+1]=o*x+h*u+c*f-l*p,t[e+2]=c*x+h*p+l*u-o*f,t[e+3]=h*x-l*f-o*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),u=o(n/2),p=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"YXZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"ZXY":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"ZYX":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"YZX":this._x=u*h*f+c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f-u*p*x;break;case"XZY":this._x=u*h*f-c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f+u*p*x;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_h=class _h{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),f=2*(r*n-a*e);return this.x=e+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_h.prototype.isVector3=!0;var F=_h,pc=new F,uu=new Ye,yh=class yh{constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],x=n[8],M=s[0],m=s[3],d=s[6],v=s[1],A=s[4],b=s[7],S=s[2],E=s[5],R=s[8];return r[0]=a*M+l*v+o*S,r[3]=a*m+l*A+o*E,r[6]=a*d+l*b+o*R,r[1]=c*M+h*v+f*S,r[4]=c*m+h*A+f*E,r[7]=c*d+h*b+f*R,r[2]=u*M+p*v+x*S,r[5]=u*m+p*A+x*E,r[8]=u*d+p*b+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,p=c*r-a*o,x=e*f+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(l*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*o)*M,t[5]=(s*r-l*e)*M,t[6]=p*M,t[7]=(n*o-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(t,e)),this}rotate(t){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yh.prototype.isMatrix3=!0;var Qt=yh,mc=new Qt,du=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let i={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[da]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var xe=_p();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,Co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{or===void 0&&(or=pa("canvas")),or.width=t.width,or.height=t.height;let s=or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yp=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(gc(s[a].image)):r.push(gc(s[a]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var vp=0,xc=new F,An=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=_n,a=Ss,l=Jn,o=Un,c=i.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Br(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ih;An.DEFAULT_ANISOTROPY=1;var vh=class vh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],p=o[5],x=o[9],M=o[2],m=o[6],d=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(p+1)/2,S=(d+1)/2,E=(h+u)/4,R=(f+M)/4,g=(x+m)/4;return A>b&&A>S?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=R/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=g/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=g/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(f-M)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vh.prototype.isVector4=!0;var He=vh,Po=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new An(s),a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $o=class $o{constructor(t,e,n,s,r,a,l,o,c,h,f,u,p,x,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,f,u,p,x,M,m)}set(t,e,n,s,r,a,l,o,c,h,f,u,p,x,M,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=o,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=x,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),a=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,x=l*h,M=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=p+x*c,e[5]=u-M*c,e[9]=-l*o,e[2]=M-u*c,e[6]=x+p*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,p=o*f,x=c*h,M=c*f;e[0]=u+M*l,e[4]=x*l-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=p*l-x,e[6]=M+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,p=o*f,x=c*h,M=c*f;e[0]=u-M*l,e[4]=-a*f,e[8]=x+p*l,e[1]=p+x*l,e[5]=a*h,e[9]=M-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,p=a*f,x=l*h,M=l*f;e[0]=o*h,e[4]=x*c-p,e[8]=u*c+M,e[1]=o*f,e[5]=M*c+u,e[9]=p*c-x,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,p=a*c,x=l*o,M=l*c;e[0]=o*h,e[4]=M-u*f,e[8]=x*f+p,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*f+x,e[10]=u-M*f}else if(t.order==="XZY"){let u=a*o,p=a*c,x=l*o,M=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+M,e[5]=a*h,e[9]=p*f-x,e[2]=x*f-p,e[6]=l*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Mp)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),os.crossVectors(n,kn),os.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),os.crossVectors(n,kn)),os.normalize(),Ja.crossVectors(kn,os),s[0]=os.x,s[4]=Ja.x,s[8]=kn.x,s[1]=os.y,s[5]=Ja.y,s[9]=kn.y,s[2]=os.z,s[6]=Ja.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],x=n[2],M=n[6],m=n[10],d=n[14],v=n[3],A=n[7],b=n[11],S=n[15],E=s[0],R=s[4],g=s[8],w=s[12],T=s[1],P=s[5],D=s[9],G=s[13],U=s[2],z=s[6],X=s[10],$=s[14],nt=s[3],N=s[7],B=s[11],J=s[15];return r[0]=a*E+l*T+o*U+c*nt,r[4]=a*R+l*P+o*z+c*N,r[8]=a*g+l*D+o*X+c*B,r[12]=a*w+l*G+o*$+c*J,r[1]=h*E+f*T+u*U+p*nt,r[5]=h*R+f*P+u*z+p*N,r[9]=h*g+f*D+u*X+p*B,r[13]=h*w+f*G+u*$+p*J,r[2]=x*E+M*T+m*U+d*nt,r[6]=x*R+M*P+m*z+d*N,r[10]=x*g+M*D+m*X+d*B,r[14]=x*w+M*G+m*$+d*J,r[3]=v*E+A*T+b*U+S*nt,r[7]=v*R+A*P+b*z+S*N,r[11]=v*g+A*D+b*X+S*B,r[15]=v*w+A*G+b*$+S*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],x=t[3],M=t[7],m=t[11],d=t[15],v=o*p-c*u,A=l*p-c*f,b=l*u-o*f,S=a*p-c*h,E=a*u-o*h,R=a*f-l*h;return e*(M*v-m*A+d*b)-n*(x*v-m*S+d*E)+s*(x*A-M*S+d*R)-r*(x*b-M*E+m*R)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],x=t[12],M=t[13],m=t[14],d=t[15],v=e*l-n*a,A=e*o-s*a,b=e*c-r*a,S=n*o-s*l,E=n*c-r*l,R=s*c-r*o,g=h*M-f*x,w=h*m-u*x,T=h*d-p*x,P=f*m-u*M,D=f*d-p*M,G=u*d-p*m,U=v*G-A*D+b*P+S*T-E*w+R*g;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(l*G-o*D+c*P)*z,t[1]=(s*D-n*G-r*P)*z,t[2]=(M*R-m*E+d*S)*z,t[3]=(u*E-f*R-p*S)*z,t[4]=(o*T-a*G-c*w)*z,t[5]=(e*G-s*T+r*w)*z,t[6]=(m*b-x*R-d*A)*z,t[7]=(h*R-u*b+p*A)*z,t[8]=(a*D-l*T+c*g)*z,t[9]=(n*T-e*D-r*g)*z,t[10]=(x*E-M*b+d*v)*z,t[11]=(f*b-h*E-p*v)*z,t[12]=(l*w-a*P-o*g)*z,t[13]=(e*P-n*w+s*g)*z,t[14]=(M*A-x*S-m*v)*z,t[15]=(h*S-f*A+u*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,p=r*h,x=r*f,M=a*h,m=a*f,d=l*f,v=o*c,A=o*h,b=o*f,S=n.x,E=n.y,R=n.z;return s[0]=(1-(M+d))*S,s[1]=(p+b)*S,s[2]=(x-A)*S,s[3]=0,s[4]=(p-b)*E,s[5]=(1-(u+d))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(x+A)*R,s[9]=(m-v)*R,s[10]=(1-(u+M))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=lr.set(s[0],s[1],s[2]).length(),l=lr.set(s[4],s[5],s[6]).length(),o=lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let c=1/a,h=1/l,f=1/o;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=ci,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),x,M;if(o)x=r/(a-r),M=a*r/(a-r);else if(l===ci)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===Er)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=ci,o=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),x,M;if(o)x=1/(a-r),M=a/(a-r);else if(l===ci)x=-2/(a-r),M=-(a+r)/(a-r);else if(l===Er)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$o.prototype.isMatrix4=!0;var _e=$o,lr=new F,ai=new _e,bp=new F(0,0,0),Mp=new F(1,1,1),os=new F,Ja=new F,kn=new F,pu=new _e,mu=new Ye,Dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,gu=new F,cr=new Ye,Vi=new _e,ja=new F,ia=new F,Ep=new F,wp=new Ye,xu=new F(1,0,0),_u=new F(0,1,0),yu=new F(0,0,1),vu={type:"added"},Tp={type:"removed"},hr={type:"childadded",child:null},_c={type:"childremoved",child:null},ln=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Dn,n=new Ye,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Qt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ja.copy(t):ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ia,ja,this.up):Vi.lookAt(ja,ia,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Vi),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),hr.child=t,this.dispatchEvent(hr),hr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,Ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new F(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var se=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ap={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),d=this._getHandJoint(c,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=dh(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yc(a,r,t+1/3),this.g=yc(a,r,t),this.b=yc(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return xe.workingToColorSpace(vn.copy(this),t),Math.round(fe(vn.r*255,0,255))*65536+Math.round(fe(vn.g*255,0,255))*256+Math.round(fe(vn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=We){xe.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(Qa);let n=ha(ls.h,Qa.h,e),s=ha(ls.s,Qa.s,e),r=ha(ls.l,Qa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new $t;$t.NAMES=yd;var ks=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},oi=new F,Gi=new F,vc=new F,Wi=new F,ur=new F,dr=new F,bu=new F,bc=new F,Mc=new F,Sc=new F,Ec=new He,wc=new He,Tc=new He,ds=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Gi.subVectors(n,e),vc.subVectors(t,e);let a=oi.dot(oi),l=oi.dot(Gi),o=oi.dot(vc),c=Gi.dot(Gi),h=Gi.dot(vc),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*o-l*h)*u,x=(a*h-l*o)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Wi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Wi.x),o.addScaledVector(a,Wi.y),o.addScaledVector(l,Wi.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ec.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Ec.fromBufferAttribute(t,e),wc.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ec,r.x),a.addScaledVector(wc,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Gi.subVectors(t,e),oi.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),oi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;ur.subVectors(s,n),dr.subVectors(r,n),bc.subVectors(t,n);let o=ur.dot(bc),c=dr.dot(bc);if(o<=0&&c<=0)return e.copy(n);Mc.subVectors(t,s);let h=ur.dot(Mc),f=dr.dot(Mc);if(h>=0&&f<=h)return e.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0)return a=o/(o-h),e.copy(n).addScaledVector(ur,a);Sc.subVectors(t,r);let p=ur.dot(Sc),x=dr.dot(Sc);if(x>=0&&p<=x)return e.copy(r);let M=p*c-o*x;if(M<=0&&c>=0&&x<=0)return l=c/(c-x),e.copy(n).addScaledVector(dr,l);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return bu.subVectors(r,s),l=(f-h)/(f-h+(p-x)),e.copy(s).addScaledVector(bu,l);let d=1/(m+M+u);return a=M*d,l=u*d,e.copy(n).addScaledVector(ur,a).addScaledVector(dr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sa),eo.subVectors(this.max,sa),fr.subVectors(t.a,sa),pr.subVectors(t.b,sa),mr.subVectors(t.c,sa),cs.subVectors(pr,fr),hs.subVectors(mr,pr),Ns.subVectors(fr,mr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Ns.z,Ns.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Ns.z,0,-Ns.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Ns.y,Ns.x,0];return!Ac(e,fr,pr,mr,eo)||(e=[1,0,0,0,1,0,0,0,1],!Ac(e,fr,pr,mr,eo))?!1:(no.crossVectors(cs,hs),e=[no.x,no.y,no.z],Ac(e,fr,pr,mr,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new F,new F,new F,new F,new F,new F,new F,new F],li=new F,to=new Ai,fr=new F,pr=new F,mr=new F,cs=new F,hs=new F,Ns=new F,sa=new F,eo=new F,no=new F,Us=new F;function Ac(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let l=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),o=t.dot(Us),c=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Ze=new F,io=new Xt,Rp=0,xn=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pd,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=br(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=br(e,this.array)),e}setX(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=br(e,this.array)),e}setY(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=br(e,this.array)),e}setW(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array),r=Tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ga=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xa=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cp=new Ai,ra=new F,Rc=new F,fs=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ra.subVectors(t,this.center);let e=ra.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ra,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ra.copy(t.center).add(Rc)),this.expandByPoint(ra.copy(t.center).sub(Rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pp=0,$n=new _e,Cc=new ln,gr=new F,Hn=new Ai,aa=new Ai,an=new F,je=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?xa:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];aa.setFromBufferAttribute(l),this.morphTargetsRelative?(an.addVectors(Hn.min,aa.min),Hn.expandByPoint(an),an.addVectors(Hn.max,aa.max),Hn.expandByPoint(an)):(Hn.expandByPoint(aa.min),Hn.expandByPoint(aa.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)an.fromBufferAttribute(l,c),o&&(gr.fromBufferAttribute(t,c),an.add(gr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[];for(let g=0;g<n.count;g++)l[g]=new F,o[g]=new F;let c=new F,h=new F,f=new F,u=new Xt,p=new Xt,x=new Xt,M=new F,m=new F;function d(g,w,T){c.fromBufferAttribute(n,g),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,T),u.fromBufferAttribute(r,g),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,T),h.sub(c),f.sub(c),p.sub(u),x.sub(u);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(M.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),l[g].add(M),l[w].add(M),l[T].add(M),o[g].add(m),o[w].add(m),o[T].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let g=0,w=v.length;g<w;++g){let T=v[g],P=T.start,D=T.count;for(let G=P,U=P+D;G<U;G+=3)d(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let A=new F,b=new F,S=new F,E=new F;function R(g){S.fromBufferAttribute(s,g),E.copy(S);let w=l[g];A.copy(w),A.sub(S.multiplyScalar(S.dot(w))).normalize(),b.crossVectors(E,w);let P=b.dot(o[g])<0?-1:1;a.setXYZW(g,A.x,A.y,A.z,P)}for(let g=0,w=v.length;g<w;++g){let T=v[g],P=T.start,D=T.count;for(let G=P,U=P+D;G<U;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,l=new F,o=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,x),o.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),p=0,x=0;for(let M=0,m=o.length;M<m;M++){l.isInterleavedBufferAttribute?p=o[M]*l.data.stride+l.offset:p=o[M]*h;for(let d=0;d<h;d++)u[x++]=c[p++]}return new xn(u,h,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);o.push(p)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pc=new F,Ip=new F,Lp=new Qt,Vn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pc.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lp.getNormalMatrix(t),s=this.coplanarPoint(Pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zp=0,ps=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Ur,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=$c,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qi=new F,Ic=new F,so=new F,ro=new F,Hs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(Ic);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),l=ro.dot(this.direction),o=-ro.dot(so),c=ro.lengthSq(),h=Math.abs(1-a*a),f,u,p,x;if(h>0)if(f=a*o-l,u=a*l-o,x=r*h,f>=0)if(u>=-x)if(u<=x){let M=1/h;f*=M,u*=M,p=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u<=-x?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ic).addScaledVector(so,u),p}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,x=e.x-a.x,M=e.y-a.y,m=e.z-a.z,d=n.x-a.x,v=n.y-a.y,A=n.z-a.z,b=Math.abs(o),S=Math.abs(c),E=Math.abs(h),R,g,w,T,P,D,G,U,z,X,$,nt;if(b>=S&&b>=E?(w=o,D=f,z=x,nt=d,o>=0?(R=c,g=h,T=u,P=p,G=M,U=m,X=v,$=A):(R=h,g=c,T=p,P=u,G=m,U=M,X=A,$=v)):S>=E?(w=c,D=u,z=M,nt=v,c>=0?(R=h,g=o,T=p,P=f,G=m,U=x,X=A,$=d):(R=o,g=h,T=f,P=p,G=x,U=m,X=d,$=A)):(w=h,D=p,z=m,nt=A,h>=0?(R=o,g=c,T=f,P=u,G=x,U=M,X=d,$=v):(R=c,g=o,T=u,P=f,G=M,U=x,X=v,$=d)),w===0)return null;let N=R/w,B=g/w,J=1/w,tt=T-N*D,ot=P-B*D,Mt=G-N*z,Et=U-B*z,xt=X-N*nt,K=$-B*nt,et=xt*Et-K*Mt,mt=tt*K-ot*xt,Pt=Mt*ot-Et*tt;if(s){if(et<0||mt<0||Pt<0)return null}else if((et<0||mt<0||Pt<0)&&(et>0||mt>0||Pt>0))return null;let wt=et+mt+Pt;if(wt===0)return null;let qt=J*(et*D+mt*z+Pt*nt);return(wt>0?qt<0:qt>0)?null:this.at(qt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mu=new _e,Fs=new Hs,ao=new fs,Su=new F,oo=new F,lo=new F,co=new F,Lc=new F,ho=new F,Eu=new F,uo=new F,kt=class extends ln{constructor(t=new je,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){ho.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],f=r[o];h!==0&&(Lc.fromBufferAttribute(f,t),a?ho.addScaledVector(Lc,h):ho.addScaledVector(Lc.sub(e),h))}e.add(ho)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(ao.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(ao,Su)===null||Fs.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(Mu.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let m=u[x],d=a[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,S=A;b<S;b+=3){let E=l.getX(b),R=l.getX(b+1),g=l.getX(b+2);s=fo(this,d,t,n,c,h,f,E,R,g),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){let v=l.getX(m),A=l.getX(m+1),b=l.getX(m+2);s=fo(this,a,t,n,c,h,f,v,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let m=u[x],d=a[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,S=A;b<S;b+=3){let E=b,R=b+1,g=b+2;s=fo(this,d,t,n,c,h,f,E,R,g),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){let v=m,A=m+1,b=m+2;s=fo(this,a,t,n,c,h,f,v,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Dp(i,t,e,n,s,r,a,l){let o;if(t.side===Rn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===bs,l),o===null)return null;uo.copy(l),uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,t,e,n,s,r,a,l,o,c){i.getVertexPosition(l,oo),i.getVertexPosition(o,lo),i.getVertexPosition(c,co);let h=Dp(i,t,e,n,oo,lo,co,Eu);if(h){let f=new F;ds.getBarycoord(Eu,oo,lo,co,f),s&&(h.uv=ds.getInterpolatedAttribute(s,l,o,c,f,new Xt)),r&&(h.uv1=ds.getInterpolatedAttribute(r,l,o,c,f,new Xt)),a&&(h.normal=ds.getInterpolatedAttribute(a,l,o,c,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new F,materialIndex:0};ds.getNormal(oo,lo,co,u.normal),h.face=u,h.barycoord=f}return h}var _a=class extends An{constructor(t=null,e=1,n=1,s,r,a,l,o,c=on,h=on,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pr=class extends xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new _e,wu=new _e,po=[],Tu=new Ai,Np=new _e,oa=new kt,la=new fs,ui=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Tu.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),la.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(la)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),t.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),wu.multiplyMatrices(n,xr),oa.matrixWorld=wu,oa.raycast(t,po);for(let a=0,l=po.length;a<l;a++){let o=po[a];o.instanceId=r,o.object=this,e.push(o)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _a(new Float32Array(s*this.count),s,this.count,nl,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Os=new fs,Up=new Xt(.5,.5),mo=new F,Ir=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],x=r[8],M=r[9],m=r[10],d=r[11],v=r[12],A=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,d-x,S-v).normalize(),s[1].setComponents(c+a,p+h,d+x,S+v).normalize(),s[2].setComponents(c+l,p+f,d+M,S+A).normalize(),s[3].setComponents(c-l,p-f,d-M,S-A).normalize(),n)s[4].setComponents(o,u,m,b).normalize(),s[5].setComponents(c-o,p-u,d-m,S-b).normalize();else if(s[4].setComponents(c-o,p-u,d-m,S-b).normalize(),e===ci)s[5].setComponents(c+o,p+u,d+m,S+b).normalize();else if(e===Er)s[5].setComponents(o,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=Up.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ya=class extends An{constructor(t=[],e=Ms,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zi=class extends An{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends An{constructor(t,e,n=fi,s,r,a,l=on,o=on,c,h=Ti,f=1){if(h!==Ti&&h!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Lo=class extends ms{constructor(t,e=fi,n=Ms,s,r,a=on,l=on,o,c=Ti){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},va=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},he=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2));function x(M,m,d,v,A,b,S,E,R,g,w){let T=b/R,P=S/g,D=b/2,G=S/2,U=E/2,z=R+1,X=g+1,$=0,nt=0,N=new F;for(let B=0;B<X;B++){let J=B*P-G;for(let tt=0;tt<z;tt++){let ot=tt*T-D;N[M]=ot*v,N[m]=J*A,N[d]=U,c.push(N.x,N.y,N.z),N[M]=0,N[m]=0,N[d]=E>0?1:-1,h.push(N.x,N.y,N.z),f.push(tt/R),f.push(1-B/g),$+=1}}for(let B=0;B<g;B++)for(let J=0;J<R;J++){let tt=u+J+z*B,ot=u+J+z*(B+1),Mt=u+(J+1)+z*(B+1),Et=u+(J+1)+z*B;o.push(tt,ot,Et),o.push(ot,Mt,Et),nt+=6}l.addGroup(p,nt,w),p+=nt,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ba=class i extends je{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],o=[],c=[],h=e/2,f=Math.PI/2*t,u=e,p=2*f+u,x=n*2+r,M=s+1,m=new F,d=new F;for(let v=0;v<=x;v++){let A=0,b=0,S=0,E=0;if(v<=n){let w=v/n,T=w*Math.PI/2;b=-h-t*Math.cos(T),S=t*Math.sin(T),E=-t*Math.cos(T),A=w*f}else if(v<=n+r){let w=(v-n)/r;b=-h+w*e,S=t,E=0,A=f+w*u}else{let w=(v-n-r)/n,T=w*Math.PI/2;b=h+t*Math.sin(T),S=t*Math.cos(T),E=t*Math.sin(T),A=f+u+w*f}let R=Math.max(0,Math.min(1,A/p)),g=0;v===0?g=.5/s:v===x&&(g=-.5/s);for(let w=0;w<=s;w++){let T=w/s,P=T*Math.PI*2,D=Math.sin(P),G=Math.cos(P);d.x=-S*G,d.y=b,d.z=S*D,l.push(d.x,d.y,d.z),m.set(-S*G,E,S*D),m.normalize(),o.push(m.x,m.y,m.z),c.push(T+g,R)}if(v>0){let w=(v-1)*M;for(let T=0;T<s;T++){let P=w+T,D=w+T+1,G=v*M+T,U=v*M+T+1;a.push(P,D,G),a.push(D,U,G)}}}this.setIndex(a),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Lr=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],x=0,M=[],m=n/2,d=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(p,2));function v(){let b=new F,S=new F,E=0,R=(e-t)/n;for(let g=0;g<=r;g++){let w=[],T=g/r,P=T*(e-t)+t;for(let D=0;D<=s;D++){let G=D/s,U=G*o+l,z=Math.sin(U),X=Math.cos(U);S.x=P*z,S.y=-T*n+m,S.z=P*X,f.push(S.x,S.y,S.z),b.set(z,R,X).normalize(),u.push(b.x,b.y,b.z),p.push(G,1-T),w.push(x++)}M.push(w)}for(let g=0;g<s;g++)for(let w=0;w<r;w++){let T=M[w][g],P=M[w+1][g],D=M[w+1][g+1],G=M[w][g+1];(t>0||w!==0)&&(h.push(T,P,G),E+=3),(e>0||w!==r-1)&&(h.push(P,D,G),E+=3)}c.addGroup(d,E,0),d+=E}function A(b){let S=x,E=new Xt,R=new F,g=0,w=b===!0?t:e,T=b===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*T,0),u.push(0,T,0),p.push(.5,.5),x++;let P=x;for(let D=0;D<=s;D++){let U=D/s*o+l,z=Math.cos(U),X=Math.sin(U);R.x=w*X,R.y=m*T,R.z=w*z,f.push(R.x,R.y,R.z),u.push(0,T,0),E.x=z*.5+.5,E.y=X*.5*T+.5,p.push(E.x,E.y),x++}for(let D=0;D<s;D++){let G=S+D,U=P+D;b===!0?h.push(U,U+1,G):h.push(U+1,U,G),g+=3}c.addGroup(d,g,b===!0?1:2),d+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ma=class i extends Lr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class i extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let A=new F,b=new F,S=new F;for(let E=0;E<e.length;E+=3)p(e[E+0],A),p(e[E+1],b),p(e[E+2],S),o(A,b,S,v)}function o(v,A,b,S){let E=S+1,R=[];for(let g=0;g<=E;g++){R[g]=[];let w=v.clone().lerp(b,g/E),T=A.clone().lerp(b,g/E),P=E-g;for(let D=0;D<=P;D++)D===0&&g===E?R[g][D]=w:R[g][D]=w.clone().lerp(T,D/P)}for(let g=0;g<E;g++)for(let w=0;w<2*(E-g)-1;w++){let T=Math.floor(w/2);w%2===0?(u(R[g][T+1]),u(R[g+1][T]),u(R[g][T])):(u(R[g][T+1]),u(R[g+1][T+1]),u(R[g+1][T]))}}function c(v){let A=new F;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(v),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function h(){let v=new F;for(let A=0;A<r.length;A+=3){v.x=r[A+0],v.y=r[A+1],v.z=r[A+2];let b=m(v)/2/Math.PI+.5,S=d(v)/Math.PI+.5;a.push(b,1-S)}x(),f()}function f(){for(let v=0;v<a.length;v+=6){let A=a[v+0],b=a[v+2],S=a[v+4],E=Math.max(A,b,S),R=Math.min(A,b,S);E>.9&&R<.1&&(A<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,A){let b=v*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function x(){let v=new F,A=new F,b=new F,S=new F,E=new Xt,R=new Xt,g=new Xt;for(let w=0,T=0;w<r.length;w+=9,T+=6){v.set(r[w+0],r[w+1],r[w+2]),A.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),E.set(a[T+0],a[T+1]),R.set(a[T+2],a[T+3]),g.set(a[T+4],a[T+5]),S.copy(v).add(A).add(b).divideScalar(3);let P=m(S);M(E,T+0,v,P),M(R,T+2,A,P),M(g,T+4,b,P)}}function M(v,A,b,S){S<0&&v.x===1&&(a[A]=v.x-1),b.x===0&&b.z===0&&(a[A]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Sa=class i extends zo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vs=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,f=t/l,u=e/o,p=[],x=[],M=[],m=[];for(let d=0;d<h;d++){let v=d*u-a;for(let A=0;A<c;A++){let b=A*f-r;x.push(b,-v,0),M.push(0,0,1),m.push(A/l),m.push(1-d/o)}}for(let d=0;d<o;d++)for(let v=0;v<l;v++){let A=v+c*d,b=v+c*(d+1),S=v+1+c*(d+1),E=v+1+c*d;p.push(A,b,E),p.push(b,S,E)}this.setIndex(p),this.setAttribute("position",new Te(x,3)),this.setAttribute("normal",new Te(M,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gs=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new F,u=new F,p=[],x=[],M=[],m=[];for(let d=0;d<=n;d++){let v=[],A=d/n,b=a+A*l,S=t*Math.cos(b),E=Math.sqrt(t*t-S*S),R=0;d===0&&a===0?R=.5/e:d===n&&o===Math.PI&&(R=-.5/e);for(let g=0;g<=e;g++){let w=g/e,T=s+w*r;f.x=-E*Math.cos(T),f.y=S,f.z=E*Math.sin(T),x.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),m.push(w+R,1-A),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let A=h[d][v+1],b=h[d][v],S=h[d+1][v],E=h[d+1][v+1];(d!==0||a>0)&&p.push(A,b,E),(d!==n-1||o<Math.PI)&&p.push(b,S,E)}this.setIndex(p),this.setAttribute("position",new Te(x,3)),this.setAttribute("normal",new Te(M,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ea=class i extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],f=[],u=new F,p=new F,x=new F;for(let M=0;M<=n;M++){let m=a+M/n*l;for(let d=0;d<=s;d++){let v=d/s*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),f.push(d/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let d=(s+1)*M+m-1,v=(s+1)*(M-1)+m-1,A=(s+1)*(M-1)+m,b=(s+1)*M+m;o.push(d,v,b),o.push(v,A,b)}this.setIndex(o),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function $s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Au(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Au(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=$s(i[e]);for(let s in n)t[s]=n[s]}return t}function Au(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var vd={clone:$s,merge:bn},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var No=class extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,l=2*e-n;break;case Oc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,o=2*n-e;break;case Oc:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),M=x*x,m=M*x,d=-u*m+2*u*M-u*x,v=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*x+1,A=(-1-p)*m+(1.5+p)*M+.5*x,b=p*m-p*M;for(let S=0;S!==l;++S)r[S]=d*a[h+S]+v*a[c+S]+A*a[o+S]+b*a[f+S];return r}},Oo=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},Bo=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ko=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),M=1-x;for(let m=0;m!==l;++m)r[m]=a[c+m]*M+a[o+m]*x;return r}let u=l*2,p=t-1;for(let x=0;x!==l;++x){let M=a[c+x],m=a[o+x],d=p*u+x*2,v=f[d],A=f[d+1],b=t*u+x*2,S=h[b],E=h[b+1],R=Hp(n,e,v,S,s);r[x]=bd(R,M,A,E,m)}return r}};function bd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=bd(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=kp(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zc(t.settings)&&(n.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break;case Nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zc(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Kt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Kt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&ep(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let f=l*n,u=f-n,p=f+n;for(let x=0;x!==n;++x){let M=e[f+x];if(M!==e[u+x]||M!==e[p+x]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ro;var xs=class extends Wn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ua;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="color";var Vo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="number";var Go=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ye.slerpFlat(r,0,a,c-l,a,c,o);return r}},wa=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Wn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ua;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new Xo,qo=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ws=class extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dc=new _e,Cu=new F,Pu=new F,Ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Er||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new F,xo=new Ye,Si=new F,Aa=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,xo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(go,xo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new F,Iu=new Xt,Lu=new Xt,Je=class extends Aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Lu),e.subVectors(Lu,Iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bc=class extends Ta{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0}},Ri=class extends zr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Dr=class extends Aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kc=class extends Ta{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yr=-90,vr=1,Yo=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(yr,vr,t,e);s.layers=this.layers,this.add(s);let r=new Je(yr,vr,t,e);r.layers=this.layers,this.add(r);let a=new Je(yr,vr,t,e);a.layers=this.layers,this.add(a);let l=new Je(yr,vr,t,e);l.layers=this.layers,this.add(l);let o=new Je(yr,vr,t,e);o.layers=this.layers,this.add(o);let c=new Je(yr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Zo=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ph="\\[\\]\\.:\\/",Vp=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Gp="[^"+ph.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",mh),Xp=/(WCOD+)?/.source.replace("WCOD",Gp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Zp=new RegExp("^"+Wp+Xp+qp+Yp+"$"),$p=["material","materials","bones","map"],Hc=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vp,"")}static parseTrackName(t){let e=Zp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Hc;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var zu=new _e,Xs=class{constructor(t,e,n=0,s=1/0){this.ray=new Hs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(t,e=!0,n=[]){return Vc(t,this,n,e),n.sort(Du),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vc(t[s],this,n,e);return n.sort(Du),n}};function Du(i,t){return i.distance-t.distance}function Vc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Vc(r[a],t,e,!0)}}var Nn=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bh=class bh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};bh.prototype.isMatrix2=!0;var Gc=bh;var Ra=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function gh(i,t,e,n){let s=Kp(n);switch(e){case lh:return i*t;case nl:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case ws:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(t,8)/4;case al:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:case fl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case Na:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kp(i){switch(i){case Un:case sh:return{byteLength:1,components:1};case Fr:case rh:case pi:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case fi:case Qo:case Kn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function im(i){let t=new WeakMap;function e(l,o){let c=l.array,h=l.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(o,u),i.bufferData(o,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,o,c){let h=o.array,f=o.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<f.length;p++){let x=f[u],M=f[p];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++u,f[u]=M)}f.length=u+1;for(let p=0,x=f.length;p<x;p++){let M=f[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=t.get(l);o&&(i.deleteBuffer(o.buffer),t.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
}`,i0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:am,alphamap_pars_fragment:om,alphatest_fragment:lm,alphatest_pars_fragment:cm,aomap_fragment:hm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:xm,bumpmap_pars_fragment:_m,clipping_planes_fragment:ym,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Mm,color_fragment:Sm,color_pars_fragment:Em,color_pars_vertex:wm,color_vertex:Tm,common:Am,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Pm,displacementmap_vertex:Im,emissivemap_fragment:Lm,emissivemap_pars_fragment:zm,colorspace_fragment:Dm,colorspace_pars_fragment:Nm,envmap_fragment:Um,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Km,envmap_vertex:km,fog_vertex:Hm,fog_pars_vertex:Vm,fog_fragment:Gm,fog_pars_fragment:Wm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:qm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Zm,lights_pars_begin:$m,lights_toon_fragment:Jm,lights_toon_pars_fragment:jm,lights_phong_fragment:Qm,lights_phong_pars_fragment:t0,lights_physical_fragment:e0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:r0,lightprobes_pars_fragment:a0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:d0,map_particle_fragment:f0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:x0,morphcolor_vertex:_0,morphnormal_vertex:y0,morphtarget_pars_vertex:v0,morphtarget_vertex:b0,normal_fragment_begin:M0,normal_fragment_maps:S0,normal_pars_fragment:E0,normal_pars_vertex:w0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:I0,opaque_fragment:L0,packing:z0,premultiplied_alpha_fragment:D0,project_vertex:N0,dithering_fragment:U0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:H0,shadowmap_vertex:V0,shadowmask_pars_fragment:G0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:Y0,specularmap_fragment:Z0,specularmap_pars_fragment:$0,tonemapping_fragment:K0,tonemapping_pars_fragment:J0,transmission_fragment:j0,transmission_pars_fragment:Q0,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distance_vert:dg,distance_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:xg,meshbasic_vert:_g,meshbasic_frag:yg,meshlambert_vert:vg,meshlambert_frag:bg,meshmatcap_vert:Mg,meshmatcap_frag:Sg,meshnormal_vert:Eg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Pg,meshtoon_frag:Ig,points_vert:Lg,points_frag:zg,shadow_vert:Dg,shadow_frag:Ng,sprite_vert:Ug,sprite_frag:Fg},Nt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Li={basic:{uniforms:bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:bn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:bn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:bn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:bn([Nt.points,Nt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:bn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:bn([Nt.common,Nt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:bn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:bn([Nt.sprite,Nt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:bn([Nt.common,Nt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:bn([Nt.lights,Nt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Li.physical={uniforms:bn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Bl={r:0,b:0,g:0},Og=new _e,Xd=new Qt;Xd.set(-1,0,0,0,1,0,0,0,1);function Bg(i,t,e,n,s,r){let a=new $t(0),l=s===!0?0:1,o,c,h=null,f=0,u=null;function p(v){let A=v.isScene===!0?v.background:null;if(A&&A.isTexture){let b=v.backgroundBlurriness>0;A=t.get(A,b)}return A}function x(v){let A=!1,b=p(v);b===null?m(a,l):b&&b.isColor&&(m(b,1),A=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(v,A){let b=p(A);b&&(b.isCubeTexture||b.mapping===Ca)?(c===void 0&&(c=new kt(new he(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:$s(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xd),c.material.toneMapped=xe.getTransfer(b.colorSpace)!==Re,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(o===void 0&&(o=new kt(new Vs(2,2),new Gn({name:"BackgroundMaterial",uniforms:$s(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=b,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.toneMapped=xe.getTransfer(b.colorSpace)!==Re,b.matrixAutoUpdate===!0&&b.updateMatrix(),o.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))}function m(v,A){v.getRGB(Bl,fh(i)),e.buffers.color.setClear(Bl.r,Bl.g,Bl.b,A,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,A=1){a.set(v),l=A,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:x,addToRenderList:M,dispose:d}}function kg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(P,D,G,U,z){let X=!1,$=f(P,U,G,D);r!==$&&(r=$,c(r.object)),X=p(P,U,G,z),X&&x(P,U,G,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(P,D,G,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,D,G,U){let z=U.wireframe===!0,X=n[D.id];X===void 0&&(X={},n[D.id]=X);let $=P.isInstancedMesh===!0?P.id:0,nt=X[$];nt===void 0&&(nt={},X[$]=nt);let N=nt[G.id];N===void 0&&(N={},nt[G.id]=N);let B=N[z];return B===void 0&&(B=u(o()),N[z]=B),B}function u(P){let D=[],G=[],U=[];for(let z=0;z<e;z++)D[z]=0,G[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:U,object:P,attributes:{},index:null}}function p(P,D,G,U){let z=r.attributes,X=D.attributes,$=0,nt=G.getAttributes();for(let N in nt)if(nt[N].location>=0){let J=z[N],tt=X[N];if(tt===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),J===void 0||J.attribute!==tt||tt&&J.data!==tt.data)return!0;$++}return r.attributesNum!==$||r.index!==U}function x(P,D,G,U){let z={},X=D.attributes,$=0,nt=G.getAttributes();for(let N in nt)if(nt[N].location>=0){let J=X[N];J===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let tt={};tt.attribute=J,J&&J.data&&(tt.data=J.data),z[N]=tt,$++}r.attributes=z,r.attributesNum=$,r.index=U}function M(){let P=r.newAttributes;for(let D=0,G=P.length;D<G;D++)P[D]=0}function m(P){d(P,0)}function d(P,D){let G=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;G[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),z[P]!==D&&(i.vertexAttribDivisor(P,D),z[P]=D)}function v(){let P=r.newAttributes,D=r.enabledAttributes;for(let G=0,U=D.length;G<U;G++)D[G]!==P[G]&&(i.disableVertexAttribArray(G),D[G]=0)}function A(P,D,G,U,z,X,$){$===!0?i.vertexAttribIPointer(P,D,G,z,X):i.vertexAttribPointer(P,D,G,U,z,X)}function b(P,D,G,U){M();let z=U.attributes,X=G.getAttributes(),$=D.defaultAttributeValues;for(let nt in X){let N=X[nt];if(N.location>=0){let B=z[nt];if(B===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&(B=P.instanceColor)),B!==void 0){let J=B.normalized,tt=B.itemSize,ot=t.get(B);if(ot===void 0)continue;let Mt=ot.buffer,Et=ot.type,xt=ot.bytesPerElement,K=Et===i.INT||Et===i.UNSIGNED_INT||B.gpuType===Qo;if(B.isInterleavedBufferAttribute){let et=B.data,mt=et.stride,Pt=B.offset;if(et.isInstancedInterleavedBuffer){for(let wt=0;wt<N.locationSize;wt++)d(N.location+wt,et.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let wt=0;wt<N.locationSize;wt++)m(N.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let wt=0;wt<N.locationSize;wt++)A(N.location+wt,tt/N.locationSize,Et,J,mt*xt,(Pt+tt/N.locationSize*wt)*xt,K)}else{if(B.isInstancedBufferAttribute){for(let et=0;et<N.locationSize;et++)d(N.location+et,B.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let et=0;et<N.locationSize;et++)m(N.location+et);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let et=0;et<N.locationSize;et++)A(N.location+et,tt/N.locationSize,Et,J,tt*xt,tt/N.locationSize*et*xt,K)}}else if($!==void 0){let J=$[nt];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(N.location,J);break;case 3:i.vertexAttrib3fv(N.location,J);break;case 4:i.vertexAttrib4fv(N.location,J);break;default:i.vertexAttrib1fv(N.location,J)}}}}v()}function S(){w();for(let P in n){let D=n[P];for(let G in D){let U=D[G];for(let z in U){let X=U[z];for(let $ in X)h(X[$].object),delete X[$];delete U[z]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let G in D){let U=D[G];for(let z in U){let X=U[z];for(let $ in X)h(X[$].object),delete X[$];delete U[z]}}delete n[P.id]}function R(P){for(let D in n){let G=n[D];for(let U in G){let z=G[U];if(z[P.id]===void 0)continue;let X=z[P.id];for(let $ in X)h(X[$].object),delete X[$];delete z[P.id]}}}function g(P){for(let D in n){let G=n[D],U=P.isInstancedMesh===!0?P.id:0,z=G[U];if(z!==void 0){for(let X in z){let $=z[X];for(let nt in $)h($[nt].object),delete $[nt];delete z[X]}delete G[U],Object.keys(G).length===0&&delete n[D]}}}function w(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:g,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:m,disableUnusedAttributes:v}}function Hg(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Vg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){let g=R===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Un&&R!==Kn&&!g&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:b,maxSamples:S,samples:E}}function Gg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vn,l=new Qt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,A=v*4,b=d.clippingState||null;o.value=b,b=h(x,u,A,p);for(let S=0;S!==A;++S)b[S]=e[S];d.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,x){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=o.value,x!==!0||m===null){let d=p+M*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,b=p;A!==M;++A,b+=4)a.copy(f[A]).applyMatrix4(v,l),a.normal.toArray(m,b),m[b+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Hr=4,Wg=6,Xg=20,qg=256,Fa=new Dr,Sd=new $t,Mh=null,Sh=0,Eh=0,wh=!1,Yg=new F,Ks=new F,Hl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Yg}=r;Mh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o,l),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Mh,Sh,Eh),this._renderer.xr.enabled=wh,t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:pi,format:Jn,colorSpace:da,depthBuffer:!1},s=Ed(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ed(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Zg(r)),this._blurMaterial=Kg(r,t,e),this._ggxMaterial=$g(r,t,e)}return s}_compileMaterial(t){let e=new kt(new je,t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s,r){let o=new Je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Sd),f.toneMapping=di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new kt(new he,new Se({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,m=M.material,d=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,d=!0):(m.color.copy(Sd),d=!0);for(let A=0;A<6;A++){let b=A%3;b===0?(o.up.set(0,c[A],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x+h[A],r.y,r.z)):b===1?(o.up.set(0,0,c[A]),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y+h[A],r.z)):(o.up.set(0,c[A],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y,r.z+h[A]));let S=this._cubeSize;kr(s,b*S,A>2?S:0,S,S),f.setRenderTarget(s),d&&f.render(M,o),f.render(t,o)}f.toneMapping=p,f.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let l=r.uniforms;l.envMap.value=t;let o=this._cubeSize;kr(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,Fa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[n];l.material=a;let o=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,p=f*u,{_lodMax:x}=this,M=this._sizeLods[n],m=3*M*(n>x-Hr?n-x+Hr:0),d=4*(this._cubeSize-M);o.envMap.value=t.texture,o.roughness.value=p,o.mipInt.value=x-e,kr(r,m,d,3*M,2*M),s.setRenderTarget(r),s.render(l,Fa),o.envMap.value=r.texture,o.roughness.value=0,o.mipInt.value=x-n,kr(t,m,d,3*M,2*M),s.setRenderTarget(t),s.render(l,Fa)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,l=this._blurMaterial,o=this._lodMeshes[s];o.material=l;let c=l.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-Hr?s-this._lodMax+Hr:0),u=4*(this._cubeSize-h);kr(e,f,u,3*h,2*h),a.setRenderTarget(e),a.render(o,Fa)}};function Zg(i){let t=[],e=[],n=i,s=i-Hr+1+Wg;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let l=1/(a-2),o=-l,c=1+l,h=[o,o,c,o,c,c,o,o,c,c,o,c],f=6,u=6,p=3,x=new Float32Array(p*u*f),M=new Float32Array(p*u*f);for(let d=0;d<f;d++){let v=d%3*2/3-1,A=d>2?0:-1,b=[v,A,0,v+2/3,A,0,v+2/3,A+1,0,v,A,0,v+2/3,A+1,0,v,A+1,0];x.set(b,p*u*d);for(let S=0;S<u;S++){let E=h[S*2]*2-1,R=h[S*2+1]*2-1;d===0?Ks.set(1,R,E):d===1?Ks.set(-E,1,-R):d===2?Ks.set(-E,R,1):d===3?Ks.set(-1,R,-E):d===4?Ks.set(-E,-1,R):Ks.set(E,R,-1),Ks.toArray(M,(d*u+S)*p)}}let m=new je;m.setAttribute("position",new xn(x,p)),m.setAttribute("outputDirection",new xn(M,p)),e.push(new kt(m,null)),n>Hr&&n--}return{lodMeshes:e,sizeLods:t}}function Ed(i,t,e){let n=new zn(i,t,e);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $g(i,t,e){return new Gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:qg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Kg(i,t,e){return new Gn({name:"SphericalGaussianBlur",defines:{SAMPLES:Xg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function wd(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Td(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Gl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Vl=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new he(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Pi});r.uniforms.tEquirect.value=e;let a=new kt(s,r),l=e.minFilter;return e.minFilter===Ss&&(e.minFilter=_n),new Yo(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Jg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ko||p===Jo)if(t.has(u)){let x=t.get(u).texture;return l(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let M=new Vl(x.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),l(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,x=p===Ko||p===Jo,M=p===Ms||p===Zs;if(x||M){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Hl(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return x&&v&&v.height>0||M&&v&&o(v)?(n===null&&(n=new Hl(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,p){return p===Ko?u.mapping=Ms:p===Jo&&(u.mapping=Zs),u}function o(u){let p=0,x=6;for(let M=0;M<x;M++)u[M]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function jg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function l(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function o(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER)}function c(f){let u=[],p=f.index,x=f.attributes.position,M=0;if(x===void 0)return;if(p!==null){let v=p.array;M=p.version;for(let A=0,b=v.length;A<b;A+=3){let S=v[A+0],E=v[A+1],R=v[A+2];u.push(S,E,E,R,R,S)}}else{let v=x.array;M=x.version;for(let A=0,b=v.length/3-1;A<b;A+=3){let S=A+0,E=A+1,R=A+2;u.push(S,E,E,R,R,S)}}let m=new(x.count>=65535?xa:ga)(u,1);m.version=M;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:l,update:o,getWireframeAttribute:h}}function tx(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let M=0;for(let m=0;m<p;m++)M+=u[m];e.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,t,e){let n=new WeakMap,s=new He;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let w=function(){R.dispose(),n.delete(l),l.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),M===!0&&(A=3);let b=l.attributes.position.count*A,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*S*4*f),R=new ma(E,b,S,f);R.type=Kn,R.needsUpdate=!0;let g=A*4;for(let T=0;T<f;T++){let P=m[T],D=d[T],G=v[T],U=b*S*4*T;for(let z=0;z<P.count;z++){let X=z*g;p===!0&&(s.fromBufferAttribute(P,z),E[U+X+0]=s.x,E[U+X+1]=s.y,E[U+X+2]=s.z,E[U+X+3]=0),x===!0&&(s.fromBufferAttribute(D,z),E[U+X+4]=s.x,E[U+X+5]=s.y,E[U+X+6]=s.z,E[U+X+7]=0),M===!0&&(s.fromBufferAttribute(G,z),E[U+X+8]=s.x,E[U+X+9]=s.y,E[U+X+10]=s.z,E[U+X+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Xt(b,S)},n.set(l,u),l.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let x=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ix(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var sx={[Jc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[Ys]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function rx(i,t,e,n,s,r){let a=new zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=new je;c.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Te([0,2,0,0,2,0],2));let h=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new kt(c,h),u=new Dr(-1,1,1,-1,0,1),p=null,x=null,M=!1,m,d=null,v=[],A=!1;this.setSize=function(b,S){a.setSize(b,S),l!==null&&l.setSize(b,S),o!==null&&o.setSize(b,S);for(let E=0;E<v.length;E++){let R=v[E];R.setSize&&R.setSize(b,S)}},this.setEffects=function(b){v=b,A=v.length>0&&v[0].isRenderPass===!0;let S=a.width,E=a.height;v.length>0&&l===null&&(l=new zn(S,E,{type:pi,depthBuffer:!1,stencilBuffer:!1}),o=new zn(S,E,{type:pi,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<v.length;R++){let g=v[R];g.setSize&&g.setSize(S,E)}},this.begin=function(b,S){if(M||b.toneMapping===di&&v.length===0)return!1;if(d=S,S!==null){let E=S.width,R=S.height;(a.width!==E||a.height!==R)&&this.setSize(E,R)}return A===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=di,!0},this.hasRenderPass=function(){return A},this.end=function(b,S){b.toneMapping=m,M=!0;let E=a,R=l;for(let g=0;g<v.length;g++){let w=v[g];w.enabled!==!1&&(w.render(b,R,E,S),w.needsSwap!==!1&&(E=R,R=R===l?o:l))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,h.defines={},xe.getTransfer(p)===Re&&(h.defines.SRGB_TRANSFER="");let g=sx[x];g&&(h.defines[g]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(d),b.render(f,u),d=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c.dispose(),h.dispose()}}var qd=new An,Rh=new ms(1,1),Yd=new ma,Zd=new Io,$d=new ya,Ad=[],Rd=[],Cd=new Float32Array(16),Pd=new Float32Array(9),Id=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wl(i,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),tn(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),tn(e,n)}}function dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),tn(e,n)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rh.compareFunction=e.isReversedDepthBuffer()?Ol:Fl,r=Rh):r=qd,e.setTexture2D(t||r,s)}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zd,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$d,s)}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yd,s)}function wx(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return yx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Tx(i,t){i.uniform1fv(this.addr,t)}function Ax(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function Rx(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Cx(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Px(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ix(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lx(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zx(i,t){i.uniform1iv(this.addr,t)}function Dx(i,t){i.uniform2iv(this.addr,t)}function Nx(i,t){i.uniform3iv(this.addr,t)}function Ux(i,t){i.uniform4iv(this.addr,t)}function Fx(i,t){i.uniform1uiv(this.addr,t)}function Ox(i,t){i.uniform2uiv(this.addr,t)}function Bx(i,t){i.uniform3uiv(this.addr,t)}function kx(i,t){i.uniform4uiv(this.addr,t)}function Hx(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rh:a=qd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Vx(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zd,r[a])}function Gx(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||$d,r[a])}function Wx(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yd,r[a])}function Xx(i){switch(i){case 5126:return Tx;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return zx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Ld(i,t){i.seq.push(t),i.map[t.id]=t}function qx(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),a=Th.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Ld(e,c===void 0?new Ch(l,i,t):new Ph(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new Ih(l),Ld(e,f)),e=f}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);qx(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yx=37297,Zx=0;function $x(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Dd=new Qt;function Kx(i){xe._getMatrix(Dd,xe.workingColorSpace,i);let t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$x(i.getShaderSource(t),l)}else return r}function Jx(i,t){let e=Kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var jx={[Jc]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[Ys]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function Qx(i,t){let e=jx[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kl=new F;function t_(){xe.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),t=kl.y.toFixed(4),e=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function n_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ba(i){return i!==""}function Ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(s_,a_)}var r_=new Map;function a_(i,t){let e=le[t];if(e===void 0){let n=r_.get(t);if(n!==void 0)e=le[n],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Lh(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(o_,l_)}function l_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var c_={[Ki]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function h_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u_={[Ms]:"ENVMAP_TYPE_CUBE",[Zs]:"ENVMAP_TYPE_CUBE",[Ca]:"ENVMAP_TYPE_CUBE_UV"};function d_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":u_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var f_={[Zs]:"ENVMAP_MODE_REFRACTION"};function p_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m_={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function g_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m_[i.combine]||"ENVMAP_BLENDING_NONE"}function x_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function __(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=h_(e),c=d_(e),h=p_(e),f=g_(e),u=x_(e),p=e_(e),x=n_(r),M=s.createProgram(),m,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ba).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ba).join(`
`),d.length>0&&(d+=`
`)):(m=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),d=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?le.tonemapping_pars_fragment:"",e.toneMapping!==di?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),t_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),a=Lh(a),a=Ud(a,e),a=Fd(a,e),l=Lh(l),l=Ud(l,e),l=Fd(l,e),a=Od(a),l=Od(l),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=v+m+a,b=v+d+l,S=zd(s,s.VERTEX_SHADER,A),E=zd(s,s.FRAGMENT_SHADER,b);s.attachShader(M,S),s.attachShader(M,E),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function R(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(M)||"",G=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(E)||"",z=D.trim(),X=G.trim(),$=U.trim(),nt=!0,N=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,S,E);else{let B=Nd(s,S,"vertex"),J=Nd(s,E,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+B+`
`+J)}else z!==""?Zt("WebGLProgram: Program Info Log:",z):(X===""||$==="")&&(N=!1);N&&(P.diagnostics={runnable:nt,programLog:z,vertexShader:{log:X,prefix:m},fragmentShader:{log:$,prefix:d}})}s.deleteShader(S),s.deleteShader(E),g=new Vr(s,M),w=i_(s,M)}let g;this.getUniforms=function(){return g===void 0&&R(this),g};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(M,Yx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=E,this}var y_=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}};function v_(i){return i===ws||i===Na||i===Ua}function b_(i,t,e,n,s,r){let a=new Rr,l=new zh,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return o.add(g),g===0?"uv":`uv${g}`}function M(g,w,T,P,D,G){let U=P.fog,z=D.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,nt=t.get(g.envMap||X,$),N=nt&&nt.mapping===Ca?nt.image.height:null,B=p[g.type];g.precision!==null&&(u=n.getMaxPrecision(g.precision),u!==g.precision&&Zt("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,tt=J!==void 0?J.length:0,ot=0;z.morphAttributes.position!==void 0&&(ot=1),z.morphAttributes.normal!==void 0&&(ot=2),z.morphAttributes.color!==void 0&&(ot=3);let Mt,Et,xt,K;if(B){let gt=Li[B];Mt=gt.vertexShader,Et=gt.fragmentShader}else{Mt=g.vertexShader,Et=g.fragmentShader;let gt=l.getVertexShaderStage(g),bt=l.getFragmentShaderStage(g);l.update(g,gt,bt),xt=gt.id,K=bt.id}let et=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,wt=D.isBatchedMesh===!0,qt=!!g.map,Me=!!g.matcap,Jt=!!nt,te=!!g.aoMap,ne=!!g.lightMap,jt=!!g.bumpMap&&g.wireframe===!1,ye=!!g.normalMap,De=!!g.displacementMap,ze=!!g.emissiveMap,me=!!g.metalnessMap,ve=!!g.roughnessMap,q=g.anisotropy>0,Xe=g.clearcoat>0,be=g.dispersion>0,L=g.retroreflectivity>0,y=g.iridescence>0,Z=g.sheen>0,Q=g.transmission>0,it=q&&!!g.anisotropyMap,_t=Xe&&!!g.clearcoatMap,Rt=Xe&&!!g.clearcoatNormalMap,rt=Xe&&!!g.clearcoatRoughnessMap,lt=y&&!!g.iridescenceMap,Tt=y&&!!g.iridescenceThicknessMap,Bt=Z&&!!g.sheenColorMap,Lt=Z&&!!g.sheenRoughnessMap,At=!!g.specularMap,Ht=!!g.specularColorMap,Vt=!!g.specularIntensityMap,Wt=Q&&!!g.transmissionMap,W=Q&&!!g.thicknessMap,It=!!g.gradientMap,ht=!!g.alphaMap,Ct=g.alphaTest>0,zt=!!g.alphaHash,k=!!g.extensions,at=di;g.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(at=i.toneMapping);let ut={shaderID:B,shaderType:g.type,shaderName:g.name,vertexShader:Mt,fragmentShader:Et,defines:g.defines,customVertexShaderID:xt,customFragmentShaderID:K,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:wt,batchingColor:wt&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qt,matcap:Me,envMap:Jt,envMapMode:Jt&&nt.mapping,envMapCubeUVHeight:N,aoMap:te,lightMap:ne,bumpMap:jt,normalMap:ye,displacementMap:De,emissiveMap:ze,normalMapObjectSpace:ye&&g.normalMapType===ad,normalMapTangentSpace:ye&&g.normalMapType===Ul,packedNormalMap:ye&&g.normalMapType===Ul&&v_(g.normalMap.format),metalnessMap:me,roughnessMap:ve,anisotropy:q,anisotropyMap:it,clearcoat:Xe,clearcoatMap:_t,clearcoatNormalMap:Rt,clearcoatRoughnessMap:rt,dispersion:be,retroreflection:L,iridescence:y,iridescenceMap:lt,iridescenceThicknessMap:Tt,sheen:Z,sheenColorMap:Bt,sheenRoughnessMap:Lt,specularMap:At,specularColorMap:Ht,specularIntensityMap:Vt,transmission:Q,transmissionMap:Wt,thicknessMap:W,gradientMap:It,opaque:g.transparent===!1&&g.blending===Ur&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ct,alphaHash:zt,combine:g.combine,mapUv:qt&&x(g.map.channel),aoMapUv:te&&x(g.aoMap.channel),lightMapUv:ne&&x(g.lightMap.channel),bumpMapUv:jt&&x(g.bumpMap.channel),normalMapUv:ye&&x(g.normalMap.channel),displacementMapUv:De&&x(g.displacementMap.channel),emissiveMapUv:ze&&x(g.emissiveMap.channel),metalnessMapUv:me&&x(g.metalnessMap.channel),roughnessMapUv:ve&&x(g.roughnessMap.channel),anisotropyMapUv:it&&x(g.anisotropyMap.channel),clearcoatMapUv:_t&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(g.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(g.sheenRoughnessMap.channel),specularMapUv:At&&x(g.specularMap.channel),specularColorMapUv:Ht&&x(g.specularColorMap.channel),specularIntensityMapUv:Vt&&x(g.specularIntensityMap.channel),transmissionMapUv:Wt&&x(g.transmissionMap.channel),thicknessMapUv:W&&x(g.thicknessMap.channel),alphaMapUv:ht&&x(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ye||q),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(qt||ht),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&ye===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ot,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:qt&&g.map.isVideoTexture===!0&&xe.getTransfer(g.map.colorSpace)===Re,decodeVideoTextureEmissive:ze&&g.emissiveMap.isVideoTexture===!0&&xe.getTransfer(g.emissiveMap.colorSpace)===Re,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ci,flipSided:g.side===Rn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:k&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&g.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ut.vertexUv1s=o.has(1),ut.vertexUv2s=o.has(2),ut.vertexUv3s=o.has(3),o.clear(),ut}function m(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let T in g.defines)w.push(T),w.push(g.defines[T]);return g.isRawShaderMaterial===!1&&(d(w,g),v(w,g),w.push(i.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function d(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapCubeUVHeight),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.morphAttributeCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function v(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function A(g){let w=p[g.type],T;if(w){let P=Li[w];T=vd.clone(P.uniforms)}else T=g.uniforms;return T}function b(g,w){let T=h.get(w);return T!==void 0?++T.usedTimes:(T=new __(i,w,g,s),c.push(T),h.set(w,T)),T}function S(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){l.remove(g)}function R(){l.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:A,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:R}}function M_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function S_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,x,M,m,d){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:d},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=x,v.materialVariant=a(u),v.groupOrder=M,v.renderOrder=u.renderOrder,v.z=m,v.group=d),t++,v}function o(u,p,x,M,m,d,v){v.reversedDepth===!0&&(m=-m);let A=l(u,p,x,M,m,d);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):e.push(A)}function c(u,p,x,M,m,d){let v=l(u,p,x,M,m,d);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||S_),n.length>1&&n.sort(p||kd),s.length>1&&s.sort(p||kd)}function f(){for(let u=t,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function E_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hd,i.set(n,[a])):s>=r.length?(a=new Hd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function w_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new $t};break;case"SpotLight":e={position:new F,direction:new F,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var A_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C_(i){let t=new w_,e=T_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new _e,a=new _e;function l(c){let h=0,f=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,x=0,M=0,m=0,d=0,v=0,A=0,b=0,S=0,E=0,R=0,g=0,w=0,T=0;c.sort(R_);for(let D=0,G=c.length;D<G;D++){let U=c[D],z=U.color,X=U.intensity,$=U.distance,nt=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ws?nt=U.shadow.map.texture:nt=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*X,f+=z.g*X,u+=z.b*X;else if(U.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(U.sh.coefficients[N],X);T++}else if(U.isSunLight){let N=t.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let B=U.shadow,J=e.get(U);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[x]=J,n.sunShadowMap[x]=nt;let tt=B.getViewportCount();for(let ot=0;ot<tt;ot++)n.sunShadowMatrix[M+ot]=B.getMatrix(ot),n.sunShadowCascade[M+ot]=B._cascadeData[ot];M+=tt,x++}n.sun[p]=N,p++}else if(U.isDirectionalLight){let N=t.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let B=U.shadow,J=e.get(U);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=U.shadow.matrix,S++}n.directional[m]=N,m++}else if(U.isSpotLight){let N=t.get(U);N.position.setFromMatrixPosition(U.matrixWorld),N.color.copy(z).multiplyScalar(X),N.distance=$,N.coneCos=Math.cos(U.angle),N.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),N.decay=U.decay,n.spot[v]=N;let B=U.shadow;if(U.map&&(n.spotLightMap[g]=U.map,g++,B.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[v]=B.matrix,U.castShadow){let J=e.get(U);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=nt,R++}v++}else if(U.isRectAreaLight){let N=t.get(U);N.color.copy(z).multiplyScalar(X),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),n.rectArea[A]=N,A++}else if(U.isPointLight){let N=t.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),N.distance=U.distance,N.decay=U.decay,U.castShadow){let B=U.shadow,J=e.get(U);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,J.shadowCameraNear=B.camera.near,J.shadowCameraFar=B.camera.far,n.pointShadow[d]=J,n.pointShadowMap[d]=nt,n.pointShadowMatrix[d]=U.shadow.matrix,E++}n.point[d]=N,d++}else if(U.isHemisphereLight){let N=t.get(U);N.skyColor.copy(U.color).multiplyScalar(X),N.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[b]=N,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==d||P.spotLength!==v||P.rectAreaLength!==A||P.hemiLength!==b||P.numSunShadows!==x||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==R||P.numSpotMaps!==g||P.numLightProbes!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=d,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+g-w,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,P.sunLength=p,P.directionalLength=m,P.pointLength=d,P.spotLength=v,P.rectAreaLength=A,P.hemiLength=b,P.numSunShadows=x,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=R,P.numSpotMaps=g,P.numLightProbes=T,n.version=A_++)}function o(c,h){let f=0,u=0,p=0,x=0,M=0,m=0,d=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let b=c[v];if(b.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),u++}else if(b.isSpotLight){let S=n.spot[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),x++}else if(b.isRectAreaLight){let S=n.rectArea[M];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:l,setupView:o,state:n}}function Vd(i){let t=new C_(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function a(u){e.push(u)}function l(u){n.push(u)}function o(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l,pushLightProbeGrid:o}}function P_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Vd(i),t.set(s,[l])):r>=a.length?(l=new Vd(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`,z_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],D_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Gd=new _e,Oa=new F,Ah=new F;function N_(i,t,e){let n=new Ir,s=new Xt,r=new Xt,a=new He,l=new No,o=new Uo,c={},h=e.maxTextureSize,f={[bs]:Rn,[Rn]:bs,[Ci]:Ci},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:I_,fragmentShader:L_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new je;x.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new kt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ki;let d=this.type;this.render=function(E,R,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Fu&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ki);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=d!==this.type;G&&R.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=E.length;U<z;U++){let X=E[U],$=X.shadow;if($===void 0){Zt("WebGLShadowMap:",X,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let nt=$.getFrameExtents();s.multiply(nt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,$.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=N,$.map===null||G===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Nr){if(X.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new zn(s.x,s.y,{format:ws,type:pi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),$.map.texture.name=X.name+".shadowMap",$.map.depthTexture=new ms(s.x,s.y,Kn),$.map.depthTexture.name=X.name+".shadowMapDepth",$.map.depthTexture.format=Ti,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=on,$.map.depthTexture.magFilter=on}else X.isPointLight?($.map=new Vl(s.x),$.map.depthTexture=new Lo(s.x,fi)):($.map=new zn(s.x,s.y),$.map.depthTexture=new ms(s.x,s.y,fi)),$.map.depthTexture.name=X.name+".shadowMap",$.map.depthTexture.format=Ti,this.type===Ki?($.map.depthTexture.compareFunction=N?Ol:Fl,$.map.depthTexture.minFilter=_n,$.map.depthTexture.magFilter=_n):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=on,$.map.depthTexture.magFilter=on);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let B=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();X.isPointLight!==!0&&$.updateMatrices(X,g);for(let J=0;J<B;J++){let tt=$.getCamera(J);if(X.isPointLight){let ot=$.camera,Mt=$.matrix,Et=X.distance||ot.far;Et!==ot.far&&(ot.far=Et,ot.updateProjectionMatrix()),Oa.setFromMatrixPosition(X.matrixWorld),ot.position.copy(Oa),Ah.copy(ot.position),Ah.add(z_[J]),ot.up.copy(D_[J]),ot.lookAt(Ah),ot.updateMatrixWorld(),Mt.makeTranslation(-Oa.x,-Oa.y,-Oa.z),Gd.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Gd,ot.coordinateSystem,ot.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,J),i.clear();else{J===0&&(i.setRenderTarget($.map),i.clear());let ot=$.getViewport(J);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),D.viewport(a)}n=$.getFrustum(J),b(R,g,tt,X,this.type)}$.isPointLightShadow!==!0&&this.type===Nr&&v($,g),$.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,P)};function v(E,R){let g=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new zn(s.x,s.y,{format:ws,type:pi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,g,u,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,g,p,M,null)}function A(E,R,g,w){let T=null,P=g.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)T=P;else if(T=g.isPointLight===!0?o:l,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=T.uuid,G=R.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let z=U[G];z===void 0&&(z=T.clone(),U[G]=z,R.addEventListener("dispose",S)),T=z}if(T.visible=R.visible,T.wireframe=R.wireframe,w===Nr?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:f[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,g.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=g}return T}function b(E,R,g,w,T){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Nr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,E.matrixWorld);let G=t.update(E),U=E.material;if(Array.isArray(U)){let z=G.groups;for(let X=0,$=z.length;X<$;X++){let nt=z[X],N=U[nt.materialIndex];if(N&&N.visible){let B=A(E,N,w,T);E.onBeforeShadow(i,E,R,g,G,B,nt),i.renderBufferDirect(g,null,G,B,E,nt),E.onAfterShadow(i,E,R,g,G,B,nt)}}}else if(U.visible){let z=A(E,U,w,T);E.onBeforeShadow(i,E,R,g,G,z,null),i.renderBufferDirect(g,null,G,z,E,null),E.onAfterShadow(i,E,R,g,G,z,null)}}let D=E.children;for(let G=0,U=D.length;G<U;G++)b(D[G],R,g,w,T)}function S(E){E.target.removeEventListener("dispose",S);for(let g in c){let w=c[g],T=E.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function U_(i,t){function e(){let W=!1,It=new He,ht=null,Ct=new He(0,0,0,0);return{setMask:function(zt){ht!==zt&&!W&&(i.colorMask(zt,zt,zt,zt),ht=zt)},setLocked:function(zt){W=zt},setClear:function(zt,k,at,ut,gt){gt===!0&&(zt*=ut,k*=ut,at*=ut),It.set(zt,k,at,ut),Ct.equals(It)===!1&&(i.clearColor(zt,k,at,ut),Ct.copy(It))},reset:function(){W=!1,ht=null,Ct.set(-1,0,0,0)}}}function n(){let W=!1,It=!1,ht=null,Ct=null,zt=null;return{setReversed:function(k){if(It!==k){let at=t.get("EXT_clip_control");k?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),It=k;let ut=zt;zt=null,this.setClear(ut)}},getReversed:function(){return It},setTest:function(k){k?et(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(k){ht!==k&&!W&&(i.depthMask(k),ht=k)},setFunc:function(k){if(It&&(k=_d[k]),Ct!==k){switch(k){case vo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=k}},setLocked:function(k){W=k},setClear:function(k){zt!==k&&(zt=k,It&&(k=1-k),i.clearDepth(k))},reset:function(){W=!1,ht=null,Ct=null,zt=null,It=!1}}}function s(){let W=!1,It=null,ht=null,Ct=null,zt=null,k=null,at=null,ut=null,gt=null;return{setTest:function(bt){W||(bt?et(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(bt){It!==bt&&!W&&(i.stencilMask(bt),It=bt)},setFunc:function(bt,re,Ot){(ht!==bt||Ct!==re||zt!==Ot)&&(i.stencilFunc(bt,re,Ot),ht=bt,Ct=re,zt=Ot)},setOp:function(bt,re,Ot){(k!==bt||at!==re||ut!==Ot)&&(i.stencilOp(bt,re,Ot),k=bt,at=re,ut=Ot)},setLocked:function(bt){W=bt},setClear:function(bt){gt!==bt&&(i.clearStencil(bt),gt=bt)},reset:function(){W=!1,It=null,ht=null,Ct=null,zt=null,k=null,at=null,ut=null,gt=null}}}let r=new e,a=new n,l=new s,o=new WeakMap,c=new WeakMap,h={},f={},u={},p=new WeakMap,x=[],M=null,m=!1,d=null,v=null,A=null,b=null,S=null,E=null,R=null,g=new $t(0,0,0),w=0,T=!1,P=null,D=null,G=null,U=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,nt=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(N)[1]),$=nt>=1):N.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),$=nt>=2);let B=null,J={},tt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),Mt=new He().fromArray(tt),Et=new He().fromArray(ot);function xt(W,It,ht,Ct){let zt=new Uint8Array(4),k=i.createTexture();i.bindTexture(W,k),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<ht;at++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(It+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return k}let K={};K[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),et(i.DEPTH_TEST),a.setFunc(Sr),jt(!1),ye(Wc),et(i.CULL_FACE),te(Pi);function et(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function mt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function Pt(W,It){return u[W]!==It?(i.bindFramebuffer(W,It),u[W]=It,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=It),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=It),!0):!1}function wt(W,It){let ht=x,Ct=!1;if(W){ht=p.get(It),ht===void 0&&(ht=[],p.set(It,ht));let zt=W.textures;if(ht.length!==zt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let k=0,at=zt.length;k<at;k++)ht[k]=i.COLOR_ATTACHMENT0+k;ht.length=zt.length,Ct=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(ht)}function qt(W){return M!==W?(i.useProgram(W),M=W,!0):!1}let Me={[qs]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};Me[Hu]=i.MIN,Me[Vu]=i.MAX;let Jt={[Gu]:i.ZERO,[Wu]:i.ONE,[Xu]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[$u]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function te(W,It,ht,Ct,zt,k,at,ut,gt,bt){if(W===Pi){m===!0&&(mt(i.BLEND),m=!1);return}if(m===!1&&(et(i.BLEND),m=!0),W!==Ou){if(W!==d||bt!==T){if((v!==qs||S!==qs)&&(i.blendEquation(i.FUNC_ADD),v=qs,S=qs),bt)switch(W){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xc:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",W);break}else switch(W){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",W);break}A=null,b=null,E=null,R=null,g.set(0,0,0),w=0,d=W,T=bt}return}zt=zt||It,k=k||ht,at=at||Ct,(It!==v||zt!==S)&&(i.blendEquationSeparate(Me[It],Me[zt]),v=It,S=zt),(ht!==A||Ct!==b||k!==E||at!==R)&&(i.blendFuncSeparate(Jt[ht],Jt[Ct],Jt[k],Jt[at]),A=ht,b=Ct,E=k,R=at),(ut.equals(g)===!1||gt!==w)&&(i.blendColor(ut.r,ut.g,ut.b,gt),g.copy(ut),w=gt),d=W,T=!1}function ne(W,It){W.side===Ci?mt(i.CULL_FACE):et(i.CULL_FACE);let ht=W.side===Rn;It&&(ht=!ht),jt(ht),W.blending===Ur&&W.transparent===!1?te(Pi):te(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Ct=W.stencilWrite;l.setTest(Ct),Ct&&(l.setMask(W.stencilWriteMask),l.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),l.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ze(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(W){P!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),P=W)}function ye(W){W!==Nu?(et(i.CULL_FACE),W!==D&&(W===Wc?i.cullFace(i.BACK):W===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),D=W}function De(W){W!==G&&($&&i.lineWidth(W),G=W)}function ze(W,It,ht){W?(et(i.POLYGON_OFFSET_FILL),(U!==It||z!==ht)&&(U=It,z=ht,a.getReversed()&&(It=-It),i.polygonOffset(It,ht))):mt(i.POLYGON_OFFSET_FILL)}function me(W){W?et(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function ve(W){W===void 0&&(W=i.TEXTURE0+X-1),B!==W&&(i.activeTexture(W),B=W)}function q(W,It,ht){ht===void 0&&(B===null?ht=i.TEXTURE0+X-1:ht=B);let Ct=J[ht];Ct===void 0&&(Ct={type:void 0,texture:void 0},J[ht]=Ct),(Ct.type!==W||Ct.texture!==It)&&(B!==ht&&(i.activeTexture(ht),B=ht),i.bindTexture(W,It||K[W]),Ct.type=W,Ct.texture=It)}function Xe(){let W=J[B];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function y(){try{i.texSubImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Z(){try{i.texSubImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function _t(){try{i.texStorage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Rt(){try{i.texStorage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function rt(){try{i.texImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function lt(){try{i.texImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Tt(W){return f[W]!==void 0?f[W]:i.getParameter(W)}function Bt(W,It){f[W]!==It&&(i.pixelStorei(W,It),f[W]=It)}function Lt(W){Mt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Mt.copy(W))}function At(W){Et.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Et.copy(W))}function Ht(W,It){let ht=c.get(It);ht===void 0&&(ht=new WeakMap,c.set(It,ht));let Ct=ht.get(W);Ct===void 0&&(Ct=i.getUniformBlockIndex(It,W.name),ht.set(W,Ct))}function Vt(W,It){let Ct=c.get(It).get(W);o.get(It)!==Ct&&(i.uniformBlockBinding(It,Ct,W.__bindingPointIndex),o.set(It,Ct))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,J={},u={},p=new WeakMap,x=[],M=null,m=!1,d=null,v=null,A=null,b=null,S=null,E=null,R=null,g=new $t(0,0,0),w=0,T=!1,P=null,D=null,G=null,U=null,z=null,Mt.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:et,disable:mt,bindFramebuffer:Pt,drawBuffers:wt,useProgram:qt,setBlending:te,setMaterial:ne,setFlipSided:jt,setCullFace:ye,setLineWidth:De,setPolygonOffset:ze,setScissorTest:me,activeTexture:ve,bindTexture:q,unbindTexture:Xe,compressedTexImage2D:be,compressedTexImage3D:L,texImage2D:rt,texImage3D:lt,pixelStorei:Bt,getParameter:Tt,updateUBOMapping:Ht,uniformBlockBinding:Vt,texStorage2D:_t,texStorage3D:Rt,texSubImage2D:y,texSubImage3D:Z,compressedTexSubImage2D:Q,compressedTexSubImage3D:it,scissor:Lt,viewport:At,reset:Wt}}function F_(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,f=new Set,u,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,y){return x?new OffscreenCanvas(L,y):pa("canvas")}function m(L,y,Z){let Q=1,it=be(L);if((it.width>Z||it.height>Z)&&(Q=Z/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _t=Math.floor(Q*it.width),Rt=Math.floor(Q*it.height);u===void 0&&(u=M(_t,Rt));let rt=y?M(_t,Rt):u;return rt.width=_t,rt.height=Rt,rt.getContext("2d").drawImage(L,0,0,_t,Rt),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+_t+"x"+Rt+")."),rt}else return"data"in L&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function d(L){return L.generateMipmaps}function v(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,y,Z,Q,it,_t=!1){if(L!==null){if(i[L]!==void 0)return i[L];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Rt;Q&&(Rt=t.get("EXT_texture_norm16"),Rt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=y;if(y===i.RED&&(Z===i.FLOAT&&(rt=i.R32F),Z===i.HALF_FLOAT&&(rt=i.R16F),Z===i.UNSIGNED_BYTE&&(rt=i.R8),Z===i.UNSIGNED_SHORT&&Rt&&(rt=Rt.R16_EXT),Z===i.SHORT&&Rt&&(rt=Rt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.R8UI),Z===i.UNSIGNED_SHORT&&(rt=i.R16UI),Z===i.UNSIGNED_INT&&(rt=i.R32UI),Z===i.BYTE&&(rt=i.R8I),Z===i.SHORT&&(rt=i.R16I),Z===i.INT&&(rt=i.R32I)),y===i.RG&&(Z===i.FLOAT&&(rt=i.RG32F),Z===i.HALF_FLOAT&&(rt=i.RG16F),Z===i.UNSIGNED_BYTE&&(rt=i.RG8),Z===i.UNSIGNED_SHORT&&Rt&&(rt=Rt.RG16_EXT),Z===i.SHORT&&Rt&&(rt=Rt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Z===i.UNSIGNED_INT&&(rt=i.RG32UI),Z===i.BYTE&&(rt=i.RG8I),Z===i.SHORT&&(rt=i.RG16I),Z===i.INT&&(rt=i.RG32I)),y===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Z===i.UNSIGNED_INT&&(rt=i.RGB32UI),Z===i.BYTE&&(rt=i.RGB8I),Z===i.SHORT&&(rt=i.RGB16I),Z===i.INT&&(rt=i.RGB32I)),y===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Z===i.BYTE&&(rt=i.RGBA8I),Z===i.SHORT&&(rt=i.RGBA16I),Z===i.INT&&(rt=i.RGBA32I)),y===i.RGB&&(Z===i.UNSIGNED_SHORT&&Rt&&(rt=Rt.RGB16_EXT),Z===i.SHORT&&Rt&&(rt=Rt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),y===i.RGBA){let lt=_t?fa:xe.getTransfer(it);Z===i.FLOAT&&(rt=i.RGBA32F),Z===i.HALF_FLOAT&&(rt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(rt=lt===Re?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Rt&&(rt=Rt.RGBA16_EXT),Z===i.SHORT&&Rt&&(rt=Rt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function S(L,y){let Z;return L?y===null||y===fi||y===Or?Z=i.DEPTH24_STENCIL8:y===Kn?Z=i.DEPTH32F_STENCIL8:y===Fr&&(Z=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===fi||y===Or?Z=i.DEPTH_COMPONENT24:y===Kn?Z=i.DEPTH_COMPONENT32F:y===Fr&&(Z=i.DEPTH_COMPONENT16),Z}function E(L,y){return d(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==_n?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function R(L){let y=L.target;y.removeEventListener("dispose",R),w(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&f.delete(y)}function g(L){let y=L.target;y.removeEventListener("dispose",g),P(y)}function w(L){let y=n.get(L);if(y.__webglInit===void 0)return;let Z=L.source,Q=p.get(Z);if(Q){let it=Q[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&T(L),Object.keys(Q).length===0&&p.delete(Z)}n.remove(L)}function T(L){let y=n.get(L);i.deleteTexture(y.__webglTexture);let Z=L.source,Q=p.get(Z);delete Q[y.__cacheKey],a.memory.textures--}function P(L){let y=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let it=0;it<y.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(y.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Z=L.textures;for(let Q=0,it=Z.length;Q<it;Q++){let _t=n.get(Z[Q]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(Z[Q])}n.remove(L)}let D=0;function G(){D=0}function U(){return D}function z(L){D=L}function X(){let L=D;return L>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function $(L){let y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function nt(L,y){let Z=n.get(L);if(L.isVideoTexture&&q(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let Q=L.image;if(Q===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Z,L,y);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+y)}function N(L,y){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,y);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+y)}function B(L,y){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,y);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+y)}function J(L,y){let Z=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&Z.__version!==L.version){Pt(Z,L,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+y)}let tt={[wi]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},ot={[on]:i.NEAREST,[sd]:i.NEAREST_MIPMAP_NEAREST,[Pa]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},Mt={[ld]:i.NEVER,[fd]:i.ALWAYS,[cd]:i.LESS,[Fl]:i.LEQUAL,[hd]:i.EQUAL,[Ol]:i.GEQUAL,[ud]:i.GREATER,[dd]:i.NOTEQUAL};function Et(L,y){if(y.type===Kn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===_n||y.magFilter===jo||y.magFilter===Pa||y.magFilter===Ss||y.minFilter===_n||y.minFilter===jo||y.minFilter===Pa||y.minFilter===Ss)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,tt[y.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,tt[y.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,tt[y.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ot[y.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ot[y.minFilter]),y.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Mt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===on||y.minFilter!==Pa&&y.minFilter!==Ss||y.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xt(L,y){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",R));let Q=y.source,it=p.get(Q);it===void 0&&(it={},p.set(Q,it));let _t=$(y);if(_t!==L.__cacheKey){it[_t]===void 0&&(it[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),it[_t].usedTimes++;let Rt=it[L.__cacheKey];Rt!==void 0&&(it[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&T(y)),L.__cacheKey=_t,L.__webglTexture=it[_t].texture}return Z}function K(L,y,Z){return Math.floor(Math.floor(L/Z)/y)}function et(L,y,Z,Q){let _t=L.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Z,Q,y.data);else{_t.sort((Bt,Lt)=>Bt.start-Lt.start);let Rt=0;for(let Bt=1;Bt<_t.length;Bt++){let Lt=_t[Rt],At=_t[Bt],Ht=Lt.start+Lt.count,Vt=K(At.start,y.width,4),Wt=K(Lt.start,y.width,4);At.start<=Ht+1&&Vt===Wt&&K(At.start+At.count-1,y.width,4)===Vt?Lt.count=Math.max(Lt.count,At.start+At.count-Lt.start):(++Rt,_t[Rt]=At)}_t.length=Rt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Bt=0,Lt=_t.length;Bt<Lt;Bt++){let At=_t[Bt],Ht=Math.floor(At.start/4),Vt=Math.ceil(At.count/4),Wt=Ht%y.width,W=Math.floor(Ht/y.width),It=Vt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Wt,W,It,ht,Z,Q,y.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function mt(L,y,Z){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let it=xt(L,y),_t=y.source;e.bindTexture(Q,L.__webglTexture,i.TEXTURE0+Z);let Rt=n.get(_t);if(_t.version!==Rt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ht=xe.getPrimaries(xe.workingColorSpace),Ct=y.colorSpace===Ji?null:xe.getPrimaries(y.colorSpace),zt=y.colorSpace===Ji||ht===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let lt=m(y.image,!1,s.maxTextureSize);lt=Xe(y,lt);let Tt=r.convert(y.format,y.colorSpace),Bt=r.convert(y.type),Lt=b(y.internalFormat,Tt,Bt,y.normalized,y.colorSpace,y.isVideoTexture);Et(Q,y);let At,Ht=y.mipmaps,Vt=y.isVideoTexture!==!0,Wt=Rt.__version===void 0||it===!0,W=_t.dataReady,It=E(y,lt);if(y.isDepthTexture)Lt=S(y.format===Es,y.type),Wt&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Lt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Lt,lt.width,lt.height,0,Tt,Bt,null));else if(y.isDataTexture)if(Ht.length>0){Vt&&Wt&&e.texStorage2D(i.TEXTURE_2D,It,Lt,Ht[0].width,Ht[0].height);for(let ht=0,Ct=Ht.length;ht<Ct;ht++)At=Ht[ht],Vt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,At.width,At.height,Tt,Bt,At.data):e.texImage2D(i.TEXTURE_2D,ht,Lt,At.width,At.height,0,Tt,Bt,At.data);y.generateMipmaps=!1}else Vt?(Wt&&e.texStorage2D(i.TEXTURE_2D,It,Lt,lt.width,lt.height),W&&et(y,lt,Tt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Lt,lt.width,lt.height,0,Tt,Bt,lt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Vt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Lt,Ht[0].width,Ht[0].height,lt.depth);for(let ht=0,Ct=Ht.length;ht<Ct;ht++)if(At=Ht[ht],y.format!==Jn)if(Tt!==null)if(Vt){if(W)if(y.layerUpdates.size>0){let zt=gh(At.width,At.height,y.format,y.type);for(let k of y.layerUpdates){let at=At.data.subarray(k*zt/At.data.BYTES_PER_ELEMENT,(k+1)*zt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,k,At.width,At.height,1,Tt,at)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,At.width,At.height,lt.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Lt,At.width,At.height,lt.depth,0,At.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,At.width,At.height,lt.depth,Tt,Bt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Lt,At.width,At.height,lt.depth,0,Tt,Bt,At.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Vt&&Wt&&e.texStorage2D(i.TEXTURE_2D,It,Lt,Ht[0].width,Ht[0].height);for(let ht=0,Ct=Ht.length;ht<Ct;ht++)At=Ht[ht],y.format!==Jn?Tt!==null?Vt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Lt,At.width,At.height,0,At.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,At.width,At.height,Tt,Bt,At.data):e.texImage2D(i.TEXTURE_2D,ht,Lt,At.width,At.height,0,Tt,Bt,At.data)}else if(y.isDataArrayTexture)if(Vt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Lt,lt.width,lt.height,lt.depth),W)if(y.layerUpdates.size>0){let ht=gh(lt.width,lt.height,y.format,y.type);for(let Ct of y.layerUpdates){let zt=lt.data.subarray(Ct*ht/lt.data.BYTES_PER_ELEMENT,(Ct+1)*ht/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,lt.width,lt.height,1,Tt,Bt,zt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Bt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,lt.width,lt.height,lt.depth,0,Tt,Bt,lt.data);else if(y.isData3DTexture)Vt?(Wt&&e.texStorage3D(i.TEXTURE_3D,It,Lt,lt.width,lt.height,lt.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Bt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,lt.width,lt.height,lt.depth,0,Tt,Bt,lt.data);else if(y.isFramebufferTexture){if(Wt)if(Vt)e.texStorage2D(i.TEXTURE_2D,It,Lt,lt.width,lt.height);else{let ht=lt.width,Ct=lt.height;for(let zt=0;zt<It;zt++)e.texImage2D(i.TEXTURE_2D,zt,Lt,ht,Ct,0,Tt,Bt,null),ht>>=1,Ct>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),lt.parentNode!==ht){ht.appendChild(lt),f.add(y),ht.onpaint=Ct=>{let zt=Ct.changedElements;for(let k of f)zt.includes(k.image)&&(k.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,lt);else{let zt=i.RGBA,k=i.RGBA,at=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,zt,k,at,lt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Vt&&Wt){let ht=be(Ht[0]);e.texStorage2D(i.TEXTURE_2D,It,Lt,ht.width,ht.height)}for(let ht=0,Ct=Ht.length;ht<Ct;ht++)At=Ht[ht],Vt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Tt,Bt,At):e.texImage2D(i.TEXTURE_2D,ht,Lt,Tt,Bt,At);y.generateMipmaps=!1}else if(Vt){if(Wt){let ht=be(lt);e.texStorage2D(i.TEXTURE_2D,It,Lt,ht.width,ht.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Bt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Lt,Tt,Bt,lt);d(y)&&v(Q),Rt.__version=_t.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function Pt(L,y,Z){if(y.image.length!==6)return;let Q=xt(L,y),it=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let _t=n.get(it);if(it.version!==_t.__version||Q===!0){e.activeTexture(i.TEXTURE0+Z);let Rt=xe.getPrimaries(xe.workingColorSpace),rt=y.colorSpace===Ji?null:xe.getPrimaries(y.colorSpace),lt=y.colorSpace===Ji||Rt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Tt=y.isCompressedTexture||y.image[0].isCompressedTexture,Bt=y.image[0]&&y.image[0].isDataTexture,Lt=[];for(let k=0;k<6;k++)!Tt&&!Bt?Lt[k]=m(y.image[k],!0,s.maxCubemapSize):Lt[k]=Bt?y.image[k].image:y.image[k],Lt[k]=Xe(y,Lt[k]);let At=Lt[0],Ht=r.convert(y.format,y.colorSpace),Vt=r.convert(y.type),Wt=b(y.internalFormat,Ht,Vt,y.normalized,y.colorSpace),W=y.isVideoTexture!==!0,It=_t.__version===void 0||Q===!0,ht=it.dataReady,Ct=E(y,At);Et(i.TEXTURE_CUBE_MAP,y);let zt;if(Tt){W&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Wt,At.width,At.height);for(let k=0;k<6;k++){zt=Lt[k].mipmaps;for(let at=0;at<zt.length;at++){let ut=zt[at];y.format!==Jn?Ht!==null?W?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,at,0,0,ut.width,ut.height,Ht,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,at,Wt,ut.width,ut.height,0,ut.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,at,0,0,ut.width,ut.height,Ht,Vt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,at,Wt,ut.width,ut.height,0,Ht,Vt,ut.data)}}}else{if(zt=y.mipmaps,W&&It){zt.length>0&&Ct++;let k=be(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Wt,k.width,k.height)}for(let k=0;k<6;k++)if(Bt){W?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Lt[k].width,Lt[k].height,Ht,Vt,Lt[k].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Wt,Lt[k].width,Lt[k].height,0,Ht,Vt,Lt[k].data);for(let at=0;at<zt.length;at++){let gt=zt[at].image[k].image;W?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,at+1,0,0,gt.width,gt.height,Ht,Vt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,at+1,Wt,gt.width,gt.height,0,Ht,Vt,gt.data)}}else{W?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Ht,Vt,Lt[k]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Wt,Ht,Vt,Lt[k]);for(let at=0;at<zt.length;at++){let ut=zt[at];W?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,at+1,0,0,Ht,Vt,ut.image[k]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,at+1,Wt,Ht,Vt,ut.image[k])}}}d(y)&&v(i.TEXTURE_CUBE_MAP),_t.__version=it.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function wt(L,y,Z,Q,it,_t){let Rt=r.convert(Z.format,Z.colorSpace),rt=r.convert(Z.type),lt=b(Z.internalFormat,Rt,rt,Z.normalized,Z.colorSpace),Tt=n.get(y),Bt=n.get(Z);if(Bt.__renderTarget=y,!Tt.__hasExternalTextures){let Lt=Math.max(1,y.width>>_t),At=Math.max(1,y.height>>_t);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,_t,lt,Lt,At,y.depth,0,Rt,rt,null):e.texImage2D(it,_t,lt,Lt,At,0,Rt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ve(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,it,Bt.__webglTexture,0,me(y)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,it,Bt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(L,y,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),y.depthBuffer){let Q=y.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,_t=S(y.stencilBuffer,it),Rt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(y),_t,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(y),_t,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_t,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{let Q=y.textures;for(let it=0;it<Q.length;it++){let _t=Q[it],Rt=r.convert(_t.format,_t.colorSpace),rt=r.convert(_t.type),lt=b(_t.internalFormat,Rt,rt,_t.normalized,_t.colorSpace);ve(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(y),lt,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(y),lt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,lt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(L,y,Z){let Q=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(y.depthTexture);if(it.__renderTarget=y,(!it.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q){if(it.__webglInit===void 0&&(it.__webglInit=!0,y.depthTexture.addEventListener("dispose",R)),it.__webglTexture===void 0){it.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Et(i.TEXTURE_CUBE_MAP,y.depthTexture);let Tt=r.convert(y.depthTexture.format),Bt=r.convert(y.depthTexture.type),Lt;y.depthTexture.format===Ti?Lt=i.DEPTH_COMPONENT24:y.depthTexture.format===Es&&(Lt=i.DEPTH24_STENCIL8);for(let At=0;At<6;At++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Lt,y.width,y.height,0,Tt,Bt,null)}}else nt(y.depthTexture,0);let _t=it.__webglTexture,Rt=me(y),rt=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,lt=y.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ti)ve(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,rt,_t,0,Rt):i.framebufferTexture2D(i.FRAMEBUFFER,lt,rt,_t,0);else if(y.depthTexture.format===Es)ve(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,rt,_t,0,Rt):i.framebufferTexture2D(i.FRAMEBUFFER,lt,rt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(L){let y=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=Q}if(L.depthTexture&&!y.__autoAllocateDepthBuffer)if(Z)for(let Q=0;Q<6;Q++)Me(y.__webglFramebuffer[Q],L,Q);else{let Q=L.texture.mipmaps;Q&&Q.length>0?Me(y.__webglFramebuffer[0],L,0):Me(y.__webglFramebuffer,L,0)}else if(Z){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),qt(y.__webglDepthbuffer[Q],L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,_t)}}else{let Q=L.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),qt(y.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,_t)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(L,y,Z){let Q=n.get(L);y!==void 0&&wt(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Jt(L)}function ne(L){let y=L.texture,Z=n.get(L),Q=n.get(y);L.addEventListener("dispose",g);let it=L.textures,_t=L.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,a.memory.textures++),_t){Z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer[rt]=[];for(let lt=0;lt<y.mipmaps.length;lt++)Z.__webglFramebuffer[rt][lt]=i.createFramebuffer()}else Z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let rt=0;rt<y.mipmaps.length;rt++)Z.__webglFramebuffer[rt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let rt=0,lt=it.length;rt<lt;rt++){let Tt=n.get(it[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ve(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let rt=0;rt<it.length;rt++){let lt=it[rt];Z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt]);let Tt=r.convert(lt.format,lt.colorSpace),Bt=r.convert(lt.type),Lt=b(lt.internalFormat,Tt,Bt,lt.normalized,lt.colorSpace,L.isXRRenderTarget===!0),At=me(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,Lt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Et(i.TEXTURE_CUBE_MAP,y);for(let rt=0;rt<6;rt++)if(y.mipmaps&&y.mipmaps.length>0)for(let lt=0;lt<y.mipmaps.length;lt++)wt(Z.__webglFramebuffer[rt][lt],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,lt);else wt(Z.__webglFramebuffer[rt],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);d(y)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let rt=0,lt=it.length;rt<lt;rt++){let Tt=it[rt],Bt=n.get(Tt),Lt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Lt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,Bt.__webglTexture),Et(Lt,Tt),wt(Z.__webglFramebuffer,L,Tt,i.COLOR_ATTACHMENT0+rt,Lt,0),d(Tt)&&v(Lt)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Q.__webglTexture),Et(rt,y),y.mipmaps&&y.mipmaps.length>0)for(let lt=0;lt<y.mipmaps.length;lt++)wt(Z.__webglFramebuffer[lt],L,y,i.COLOR_ATTACHMENT0,rt,lt);else wt(Z.__webglFramebuffer,L,y,i.COLOR_ATTACHMENT0,rt,0);d(y)&&v(rt),e.unbindTexture()}L.depthBuffer&&Jt(L)}function jt(L){let y=L.textures;for(let Z=0,Q=y.length;Z<Q;Z++){let it=y[Z];if(d(it)){let _t=A(L),Rt=n.get(it).__webglTexture;e.bindTexture(_t,Rt),v(_t),e.unbindTexture()}}}let ye=[],De=[];function ze(L){if(L.samples>0){if(ve(L)===!1){let y=L.textures,Z=L.width,Q=L.height,it=i.COLOR_BUFFER_BIT,_t=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),rt=y.length>1;if(rt)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let lt=L.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Bt=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,Z,Q,0,0,Z,Q,it,i.NEAREST),o===!0&&(ye.length=0,De.length=0,ye.push(i.COLOR_ATTACHMENT0+Tt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(ye.push(_t),De.push(_t),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Bt=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&o){let y=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function me(L){return Math.min(s.maxSamples,L.samples)}function ve(L){let y=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function q(L){let y=a.render.frame;h.get(L)!==y&&(h.set(L,y),L.update())}function Xe(L,y){let Z=L.colorSpace,Q=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==da&&Z!==Ji&&(xe.getTransfer(Z)===Re?(Q!==Jn||it!==Un)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",Z)),y}function be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=G,this.getTextureUnits=U,this.setTextureUnits=z,this.setTexture2D=nt,this.setTexture2DArray=N,this.setTexture3D=B,this.setTextureCube=J,this.rebindTextures=te,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ve,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function O_(i,t){function e(n,s=Ji){let r,a=xe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Jn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===Ia||n===La||n===za||n===Da)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===Na||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===xl||n===_l||n===yl||n===vl||n===bl||n===Ml||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Il||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Dl||n===Ua||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Gn({vertexShader:B_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,p=null,x=null,M=typeof XRWebGLBinding<"u",m=new Nh,d={},v=e.getContextAttributes(),A=null,b=null,S=[],E=[],R=new Xt,g=null,w=null,T=new Je;T.viewport=new He;let P=new Je;P.viewport=new He;let D=[T,P],G=new Zo,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=S[K];return et===void 0&&(et=new Cr,S[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=S[K];return et===void 0&&(et=new Cr,S[K]=et),et.getGripSpace()},this.getHand=function(K){let et=S[K];return et===void 0&&(et=new Cr,S[K]=et),et.getHandSpace()};function X(K){let et=E.indexOf(K.inputSource);if(et===-1)return;let mt=S[et];mt!==void 0&&(mt.update(K.inputSource,K.frame,c||a),mt.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",nt);for(let K=0;K<S.length;K++){let et=E[K];et!==null&&(E[K]=null,S[K].disconnect(et))}U=null,z=null,m.reset();for(let K in d)delete d[K];if(t.setRenderTarget(A),p=null,u=null,f=null,s=null,b=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(R.width,R.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",$),s.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(R),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Pt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?Es:Ti,Pt=v.stencil?Or:fi);let qt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new zn(u.textureWidth,u.textureHeight,{format:Jn,type:Un,depthTexture:new ms(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new zn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(K){for(let et=0;et<K.removed.length;et++){let mt=K.removed[et],Pt=E.indexOf(mt);Pt>=0&&(E[Pt]=null,S[Pt].disconnect(mt))}for(let et=0;et<K.added.length;et++){let mt=K.added[et],Pt=E.indexOf(mt);if(Pt===-1){for(let qt=0;qt<S.length;qt++)if(qt>=E.length){E.push(mt),Pt=qt;break}else if(E[qt]===null){E[qt]=mt,Pt=qt;break}if(Pt===-1)break}let wt=S[Pt];wt&&wt.connect(mt)}}let N=new F,B=new F;function J(K,et,mt){N.setFromMatrixPosition(et.matrixWorld),B.setFromMatrixPosition(mt.matrixWorld);let Pt=N.distanceTo(B),wt=et.projectionMatrix.elements,qt=mt.projectionMatrix.elements,Me=wt[14]/(wt[10]-1),Jt=wt[14]/(wt[10]+1),te=(wt[9]+1)/wt[5],ne=(wt[9]-1)/wt[5],jt=(wt[8]-1)/wt[0],ye=(qt[8]+1)/qt[0],De=Me*jt,ze=Me*ye,me=Pt/(-jt+ye),ve=me*-jt;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ve),K.translateZ(me),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),wt[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let q=Me+me,Xe=Jt+me,be=De-ve,L=ze+(Pt-ve),y=te*Jt/Xe*q,Z=ne*Jt/Xe*q;K.projectionMatrix.makePerspective(be,L,y,Z,q,Xe),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function tt(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let et=K.near,mt=K.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),G.near=P.near=T.near=et,G.far=P.far=T.far=mt,(U!==G.near||z!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),U=G.near,z=G.far),G.layers.mask=K.layers.mask|6,T.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;let Pt=K.parent,wt=G.cameras;tt(G,Pt);for(let qt=0;qt<wt.length;qt++)tt(wt[qt],Pt);wt.length===2?J(G,T,P):G.projectionMatrix.copy(T.projectionMatrix),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),ot(K,G,Pt)};function ot(K,et,mt){mt===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Tr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(K){o=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(K){return d[K]};let Mt=null;function Et(K,et){if(h=et.getViewerPose(c||a),x=et,h!==null){let mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Pt=!1;mt.length!==G.cameras.length&&(G.cameras.length=0,Pt=!0);for(let Jt=0;Jt<mt.length;Jt++){let te=mt[Jt],ne=null;if(p!==null)ne=p.getViewport(te);else{let ye=f.getViewSubImage(u,te);ne=ye.viewport,Jt===0&&(t.setRenderTargetTextures(b,ye.colorTexture,ye.depthStencilTexture),t.setRenderTarget(b))}let jt=D[Jt];jt===void 0&&(jt=new Je,jt.layers.enable(Jt),jt.viewport=new He,D[Jt]=jt),jt.matrix.fromArray(te.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(te.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ne.x,ne.y,ne.width,ne.height),Jt===0&&(G.matrix.copy(jt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pt===!0&&G.cameras.push(jt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Jt=f.getDepthInformation(mt[0]);Jt&&Jt.isValid&&Jt.texture&&m.init(Jt,s.renderState)}if(wt&&wt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Jt=0;Jt<mt.length;Jt++){let te=mt[Jt].camera;if(te){let ne=d[te];ne||(ne=new va,d[te]=ne);let jt=f.getCameraImage(te);ne.sourceTexture=jt}}}}for(let mt=0;mt<S.length;mt++){let Pt=E[mt],wt=S[mt];Pt!==null&&wt!==void 0&&wt.update(Pt,et,c||a)}Mt&&Mt(K,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),x=null}let xt=new Wd;xt.setAnimationLoop(Et),this.setAnimationLoop=function(K){Mt=K},this.dispose=function(){}}},H_=new _e,Kd=new Qt;Kd.set(-1,0,0,0,1,0,0,0,1);function V_(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,fh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,A,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&l(m,d)):d.isPointsMaterial?o(m,d,v,A):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Rn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Rn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),A=v.envMap,b=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function l(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function o(m,d,v,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=A*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G_(i,t,e,n){let s={},r={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(b,S){let E=S.program;n.uniformBlockBinding(b,E)}function c(b,S){let E=s[b.id];E===void 0&&(m(b),E=h(b),s[b.id]=E,b.addEventListener("dispose",v));let R=S.program;n.updateUBOMapping(b,R);let g=t.render.frame;r[b.id]!==g&&(u(b),r[b.id]=g)}function h(b){let S=f();b.__bindingPointIndex=S;let E=i.createBuffer(),R=b.__size,g=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,R,g),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,E),E}function f(){for(let b=0;b<l;b++)if(a.indexOf(b)===-1)return a.push(b),b;return Kt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let S=s[b.id],E=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let g=0,w=E.length;g<w;g++){let T=E[g];if(Array.isArray(T))for(let P=0,D=T.length;P<D;P++)p(T[P],g,P,R);else p(T,g,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,S,E,R){if(M(b,S,E,R)===!0){let g=b.__offset,w=b.value;if(Array.isArray(w)){let T=0;for(let P=0;P<w.length;P++){let D=w[P],G=d(D);x(D,b.__data,T),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(T+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(w,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,b.__data)}}function x(b,S,E){typeof b=="number"||typeof b=="boolean"?S[0]=b:b.isMatrix3?(S[0]=b.elements[0],S[1]=b.elements[1],S[2]=b.elements[2],S[3]=0,S[4]=b.elements[3],S[5]=b.elements[4],S[6]=b.elements[5],S[7]=0,S[8]=b.elements[6],S[9]=b.elements[7],S[10]=b.elements[8],S[11]=0):ArrayBuffer.isView(b)?S.set(new b.constructor(b.buffer,b.byteOffset,S.length)):b.toArray(S,E)}function M(b,S,E,R){let g=b.value,w=S+"_"+E;if(R[w]===void 0)return typeof g=="number"||typeof g=="boolean"?R[w]=g:ArrayBuffer.isView(g)?R[w]=g.slice():R[w]=g.clone(),!0;{let T=R[w];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return R[w]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function m(b){let S=b.uniforms,E=0,R=16;for(let w=0,T=S.length;w<T;w++){let P=Array.isArray(S[w])?S[w]:[S[w]];for(let D=0,G=P.length;D<G;D++){let U=P[D],z=Array.isArray(U.value)?U.value:[U.value];for(let X=0,$=z.length;X<$;X++){let nt=z[X],N=d(nt),B=E%R,J=B%N.boundary,tt=B+J;E+=J,tt!==0&&R-tt<N.storage&&(E+=R-tt),U.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=N.storage}}}let g=E%R;return g>0&&(E+=R-g),b.__size=E,b.__cache={},this}function d(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",b),S}function v(b){let S=b.target;S.removeEventListener("dispose",v);let E=a.indexOf(S.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function A(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:o,update:c,dispose:A}}var W_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function X_(){return Ii===null&&(Ii=new _a(W_,16,16,ws,pi),Ii.name="DFG_LUT",Ii.minFilter=_n,Ii.magFilter=_n,Ii.wrapS=Ei,Ii.wrapT=Ei,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Gr=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Un}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=p,m=new Set([rl,sl,il]),d=new Set([Un,fi,Fr,Or,tl,el]),v=new Uint32Array(4),A=new Int32Array(4),b=new F,S=null,E=null,R=[],g=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,D=null,G=null,U=null,z=null;this._outputColorSpace=We;let X=0,$=0,nt=null,N=-1,B=null,J=new He,tt=new He,ot=null,Mt=new $t(0),Et=0,xt=e.width,K=e.height,et=1,mt=null,Pt=null,wt=new He(0,0,xt,K),qt=new He(0,0,xt,K),Me=!1,Jt=new Ir,te=!1,ne=!1,jt=new _e,ye=new F,De=new He,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function ve(){return nt===null?et:1}let q=n;function Xe(_,I){return e.getContext(_,I)}let be,L,y,Z,Q,it,_t,Rt,rt,lt,Tt,Bt,Lt,At,Ht,Vt,Wt,W,It,ht,Ct,zt,k;try{let _={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",re,!1),q===null){let I="webgl2";if(q=Xe(I,_),q===null)throw Xe(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(_){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",re,!1),Kt("WebGLRenderer: "+_.message),_}function at(){be=new jg(q),be.init(),Ct=new O_(q,be),L=new Vg(q,be,t,Ct),y=new U_(q,be),L.reversedDepthBuffer&&u&&y.buffers.depth.setReversed(!0),G=q.createFramebuffer(),U=q.createFramebuffer(),z=q.createFramebuffer(),Z=new ex(q),Q=new M_,it=new F_(q,be,y,Q,L,Ct,Z),_t=new Jg(T),Rt=new im(q),zt=new kg(q,Rt),rt=new Qg(q,Rt,Z,zt),lt=new ix(q,rt,Rt,zt,Z),W=new nx(q,L,it),Ht=new Gg(Q),Tt=new b_(T,_t,be,L,zt,Ht),Bt=new V_(T,Q),Lt=new E_,At=new P_(be),Wt=new Bg(T,_t,y,lt,x,o),Vt=new N_(T,lt,L),k=new G_(q,Z,L,y),It=new Hg(q,be,Z),ht=new tx(q,be,Z),Z.programs=Tt.programs,T.capabilities=L,T.extensions=be,T.properties=Q,T.renderLists=Lt,T.shadowMap=Vt,T.state=y,T.info=Z}M!==Un&&(w=new rx(M,e.width,e.height,l,s,r));let ut=new Uh(T,q);this.xr=ut,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let _=be.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=be.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(_){_!==void 0&&(et=_,this.setSize(xt,K,!1))},this.getSize=function(_){return _.set(xt,K)},this.setSize=function(_,I,V=!0){if(ut.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=_,K=I,e.width=Math.floor(_*et),e.height=Math.floor(I*et),V===!0&&(e.style.width=_+"px",e.style.height=I+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,_,I)},this.getDrawingBufferSize=function(_){return _.set(xt*et,K*et).floor()},this.setDrawingBufferSize=function(_,I,V){xt=_,K=I,et=V,e.width=Math.floor(_*V),e.height=Math.floor(I*V),this.setViewport(0,0,_,I)},this.setEffects=function(_){if(M===Un){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let I=0;I<_.length;I++)if(_[I].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(J)},this.getViewport=function(_){return _.copy(wt)},this.setViewport=function(_,I,V,O){_.isVector4?wt.set(_.x,_.y,_.z,_.w):wt.set(_,I,V,O),y.viewport(J.copy(wt).multiplyScalar(et).round())},this.getScissor=function(_){return _.copy(qt)},this.setScissor=function(_,I,V,O){_.isVector4?qt.set(_.x,_.y,_.z,_.w):qt.set(_,I,V,O),y.scissor(tt.copy(qt).multiplyScalar(et).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(_){y.setScissorTest(Me=_)},this.setOpaqueSort=function(_){mt=_},this.setTransparentSort=function(_){Pt=_},this.getClearColor=function(_){return _.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(_=!0,I=!0,V=!0){let O=0;if(_){let H=!1;if(nt!==null){let st=nt.texture.format;H=m.has(st)}if(H){let st=nt.texture.type,ct=d.has(st),yt=Wt.getClearColor(),vt=Wt.getClearAlpha(),Ut=yt.r,Yt=yt.g,ie=yt.b;ct?(v[0]=Ut,v[1]=Yt,v[2]=ie,v[3]=vt,q.clearBufferuiv(q.COLOR,0,v)):(A[0]=Ut,A[1]=Yt,A[2]=ie,A[3]=vt,q.clearBufferiv(q.COLOR,0,A))}else O|=q.COLOR_BUFFER_BIT}I&&(O|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&q.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),D=_},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",re,!1),Wt.dispose(),Lt.dispose(),At.dispose(),Q.dispose(),_t.dispose(),lt.dispose(),zt.dispose(),k.dispose(),Tt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",is),ut.removeEventListener("sessionend",sr),Ln.stop()};function gt(_){_.preventDefault(),uh("WebGLRenderer: Context Lost."),P=!0}function bt(){uh("WebGLRenderer: Context Restored."),P=!1;let _=Z.autoReset,I=Vt.enabled,V=Vt.autoUpdate,O=Vt.needsUpdate,H=Vt.type;at(),Z.autoReset=_,Vt.enabled=I,Vt.autoUpdate=V,Vt.needsUpdate=O,Vt.type=H}function re(_){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ot(_){let I=_.target;I.removeEventListener("dispose",Ot),Ie(I)}function Ie(_){Ne(_),Q.remove(_)}function Ne(_){let I=Q.get(_).programs;I!==void 0&&(I.forEach(function(V){Tt.releaseProgram(V)}),_.isShaderMaterial&&Tt.releaseShaderCache(_))}this.renderBufferDirect=function(_,I,V,O,H,st){I===null&&(I=ze);let ct=H.isMesh&&H.matrixWorld.determinantAffine()<0,yt=Y(_,I,V,O,H);y.setMaterial(O,ct);let vt=V.index,Ut=1;if(O.wireframe===!0){if(vt=rt.getWireframeAttribute(V),vt===void 0)return;Ut=2}let Yt=V.drawRange,ie=V.attributes.position,Ft=Yt.start*Ut,de=(Yt.start+Yt.count)*Ut;st!==null&&(Ft=Math.max(Ft,st.start*Ut),de=Math.min(de,(st.start+st.count)*Ut)),vt!==null?(Ft=Math.max(Ft,0),de=Math.min(de,vt.count)):ie!=null&&(Ft=Math.max(Ft,0),de=Math.min(de,ie.count));let Be=de-Ft;if(Be<0||Be===1/0)return;zt.setup(H,O,yt,V,vt);let Ae,we=It;if(vt!==null&&(Ae=Rt.get(vt),we=ht,we.setIndex(Ae)),H.isMesh)O.wireframe===!0?(y.setLineWidth(O.wireframeLinewidth*ve()),we.setMode(q.LINES)):we.setMode(q.TRIANGLES);else if(H.isLine){let Ge=O.linewidth;Ge===void 0&&(Ge=1),y.setLineWidth(Ge*ve()),H.isLineSegments?we.setMode(q.LINES):H.isLineLoop?we.setMode(q.LINE_LOOP):we.setMode(q.LINE_STRIP)}else H.isPoints?we.setMode(q.POINTS):H.isSprite&&we.setMode(q.TRIANGLES);if(H.isBatchedMesh)if(be.get("WEBGL_multi_draw"))we.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ge=H._multiDrawStarts,pt=H._multiDrawCounts,ke=H._multiDrawCount,oe=vt?Rt.get(vt).bytesPerElement:1,gn=Q.get(O).currentProgram.getUniforms();for(let On=0;On<ke;On++)gn.setValue(q,"_gl_DrawID",On),we.render(Ge[On]/oe,pt[On])}else if(H.isInstancedMesh)we.renderInstances(Ft,Be,H.count);else if(V.isInstancedBufferGeometry){let Ge=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,pt=Math.min(V.instanceCount,Ge);we.renderInstances(Ft,Be,pt)}else we.render(Ft,Be)};function Ke(_,I,V,O){D!==null&&_.isNodeMaterial&&D.setObject(O,_),te===!0&&Ht.setState(_,V,!1),_.transparent===!0&&_.side===Ci&&_.forceSinglePass===!1?(_.side=Rn,_.needsUpdate=!0,zs(_,I,O),_.side=bs,_.needsUpdate=!0,zs(_,I,O),_.side=Ci):zs(_,I,O)}this.compile=function(_,I,V=null){V===null&&(V=_),D!==null&&D.renderStart(_,I,V),E=At.get(V),E.init(I),g.push(E),V.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),_!==V&&_.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),ne=this.localClippingEnabled,te=Ht.init(this.clippingPlanes,ne),te===!0&&Ht.setGlobalState(this.clippingPlanes,I),D!==null&&Vt.render(E.state.shadowsArray,V,I);let O=new Set;return _.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let st=H.material;if(st)if(Array.isArray(st))for(let ct=0;ct<st.length;ct++){let yt=st[ct];Ke(yt,V,I,H),O.add(yt)}else Ke(st,V,I,H),O.add(st)}),E=g.pop(),D!==null&&D.renderEnd(),O},this.compileAsync=function(_,I,V=null){let O=this.compile(_,I,V);return new Promise(H=>{function st(){if(O.forEach(function(ct){let vt=Q.get(ct).currentProgram;(vt===void 0||vt.isReady())&&O.delete(ct)}),O.size===0){H(_);return}setTimeout(st,10)}be.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let rn=null;function En(_){rn&&rn(_)}function is(){Ln.stop()}function sr(){Ln.start()}let Ln=new Wd;Ln.setAnimationLoop(En),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(_){rn=_,ut.setAnimationLoop(_),_===null?Ln.stop():Ln.start()},ut.addEventListener("sessionstart",is),ut.addEventListener("sessionend",sr),this.render=function(_,I){if(I!==void 0&&I.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(_,I);let V=ut.enabled===!0&&ut.isPresenting===!0,O=w!==null&&(nt===null||V)&&w.begin(T,nt);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(I),I=ut.getCamera()),_.isScene===!0&&_.onBeforeRender(T,_,I,nt),E=At.get(_,g.length),E.init(I),E.state.textureUnits=it.getTextureUnits(),g.push(E),jt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Jt.setFromProjectionMatrix(jt,ci,I.reversedDepth),ne=this.localClippingEnabled,te=Ht.init(this.clippingPlanes,ne),S=Lt.get(_,R.length),S.init(),R.push(S),ut.enabled===!0&&ut.isPresenting===!0){let ct=T.xr.getDepthSensingMesh();ct!==null&&Mi(ct,I,-1/0,T.sortObjects)}Mi(_,I,0,T.sortObjects),S.finish(),D!==null&&D.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(mt,Pt),me=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,me&&Wt.addToRenderList(S,_),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),te===!0&&Ht.beginShadows();let H=E.state.shadowsArray;if(Vt.render(H,_,I),te===!0&&Ht.endShadows(),(O&&w.hasRenderPass())===!1){let ct=S.opaque,yt=S.transmissive;if(E.setupLights(),I.isArrayCamera){let vt=I.cameras;if(yt.length>0)for(let Ut=0,Yt=vt.length;Ut<Yt;Ut++){let ie=vt[Ut];$a(ct,yt,_,ie)}me&&Wt.render(_);for(let Ut=0,Yt=vt.length;Ut<Yt;Ut++){let ie=vt[Ut];ss(S,_,ie,ie.viewport)}}else yt.length>0&&$a(ct,yt,_,I),me&&Wt.render(_),ss(S,_,I)}nt!==null&&$===0&&(it.updateMultisampleRenderTarget(nt),it.updateRenderTargetMipmap(nt)),O&&w.end(T),_.isScene===!0&&_.onAfterRender(T,_,I),zt.resetDefaultState(),N=-1,B=null,g.pop(),g.length>0?(E=g[g.length-1],it.setTextureUnits(E.state.textureUnits),te===!0&&Ht.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,R.pop(),R.length>0?S=R[R.length-1]:S=null,D!==null&&D.renderEnd()};function Mi(_,I,V,O){if(_.visible===!1)return;if(_.layers.test(I.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(I);else if(_.isLightProbeGrid)E.pushLightProbeGrid(_);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||_.intersectsFrustum(Jt)){O&&De.setFromMatrixPosition(_.matrixWorld).applyMatrix4(jt);let ct=lt.update(_),yt=_.material;yt.visible&&S.push(_,ct,yt,V,De.z,null,I)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||_.intersectsFrustum(Jt))){let ct=lt.update(_),yt=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),De.copy(_.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),De.copy(ct.boundingSphere.center)),De.applyMatrix4(_.matrixWorld).applyMatrix4(jt)),Array.isArray(yt)){let vt=ct.groups;for(let Ut=0,Yt=vt.length;Ut<Yt;Ut++){let ie=vt[Ut],Ft=yt[ie.materialIndex];Ft&&Ft.visible&&S.push(_,ct,Ft,V,De.z,ie,I)}}else yt.visible&&S.push(_,ct,yt,V,De.z,null,I)}}let st=_.children;for(let ct=0,yt=st.length;ct<yt;ct++)Mi(st[ct],I,V,O)}function ss(_,I,V,O){let{opaque:H,transmissive:st,transparent:ct}=_;E.setupLightsView(V),te===!0&&Ht.setGlobalState(T.clippingPlanes,V),O&&y.viewport(J.copy(O)),H.length>0&&Ls(H,I,V),st.length>0&&Ls(st,I,V),ct.length>0&&Ls(ct,I,V),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function $a(_,I,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let Ft=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new zn(1,1,{generateMipmaps:!0,type:Ft?pi:Un,minFilter:Ss,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let st=E.state.transmissionRenderTarget[O.id],ct=O.viewport||J;st.setSize(ct.z*T.transmissionResolutionScale,ct.w*T.transmissionResolutionScale);let yt=T.getRenderTarget(),vt=T.getActiveCubeFace(),Ut=T.getActiveMipmapLevel();T.setRenderTarget(st),T.getClearColor(Mt),Et=T.getClearAlpha(),Et<1&&T.setClearColor(16777215,.5),T.clear(),me&&Wt.render(V);let Yt=T.toneMapping;T.toneMapping=di;let ie=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),te===!0&&Ht.setGlobalState(T.clippingPlanes,O),Ls(_,V,O),it.updateMultisampleRenderTarget(st),it.updateRenderTargetMipmap(st),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let de=0,Be=I.length;de<Be;de++){let Ae=I[de],{object:we,geometry:Ge,material:pt,group:ke}=Ae;if(pt.side===Ci&&we.layers.test(O.layers)){let oe=pt.side;pt.side=Rn,pt.needsUpdate=!0,wn(we,V,O,Ge,pt,ke),pt.side=oe,pt.needsUpdate=!0,Ft=!0}}Ft===!0&&(it.updateMultisampleRenderTarget(st),it.updateRenderTargetMipmap(st))}T.setRenderTarget(yt,vt,Ut),T.setClearColor(Mt,Et),ie!==void 0&&(O.viewport=ie),T.toneMapping=Yt}function Ls(_,I,V){let O=I.isScene===!0?I.overrideMaterial:null;for(let H=0,st=_.length;H<st;H++){let ct=_[H],{object:yt,geometry:vt,group:Ut}=ct,Yt=ct.material;Yt.allowOverride===!0&&O!==null&&(Yt=O),yt.layers.test(V.layers)&&wn(yt,I,V,vt,Yt,Ut)}}function wn(_,I,V,O,H,st){D!==null&&H.isNodeMaterial&&D.setObject(_,H),_.onBeforeRender(T,I,V,O,H,st),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),H.onBeforeRender(T,I,V,O,_,st),H.transparent===!0&&H.side===Ci&&H.forceSinglePass===!1?(H.side=Rn,H.needsUpdate=!0,T.renderBufferDirect(V,I,O,H,_,st),H.side=bs,H.needsUpdate=!0,T.renderBufferDirect(V,I,O,H,_,st),H.side=Ci):T.renderBufferDirect(V,I,O,H,_,st),_.onAfterRender(T,I,V,O,H,st)}function zs(_,I,V){I.isScene!==!0&&(I=ze);let O=Q.get(_),H=E.state.lights,st=E.state.shadowsArray,ct=H.state.version,yt=Tt.getParameters(_,H.state,st,I,V,E.state.lightProbeGridArray),vt=Tt.getProgramCacheKey(yt),Ut=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Yt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=_t.get(_.envMap||O.environment,Yt),O.envMapRotation=O.environment!==null&&_.envMap===null?I.environmentRotation:_.envMapRotation,Ut===void 0&&(_.addEventListener("dispose",Ot),Ut=new Map,O.programs=Ut);let ie=Ut.get(vt);if(ie!==void 0){if(O.currentProgram===ie&&O.lightsStateVersion===ct)return Ds(_,yt),ie}else yt.uniforms=Tt.getUniforms(_),D!==null&&_.isNodeMaterial&&D.build(_,V,yt),_.onBeforeCompile(yt,T),ie=Tt.acquireProgram(yt,vt),Ut.set(vt,ie),O.uniforms=yt.uniforms;let Ft=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ft.clippingPlanes=Ht.uniform),Ds(_,yt),O.needsLights=dt(_),O.lightsStateVersion=ct,O.needsLights&&(Ft.ambientLightColor.value=H.state.ambient,Ft.lightProbe.value=H.state.probe,Ft.sunLights.value=H.state.sun,Ft.sunLightShadows.value=H.state.sunShadow,Ft.directionalLights.value=H.state.directional,Ft.directionalLightShadows.value=H.state.directionalShadow,Ft.spotLights.value=H.state.spot,Ft.spotLightShadows.value=H.state.spotShadow,Ft.rectAreaLights.value=H.state.rectArea,Ft.ltc_1.value=H.state.rectAreaLTC1,Ft.ltc_2.value=H.state.rectAreaLTC2,Ft.pointLights.value=H.state.point,Ft.pointLightShadows.value=H.state.pointShadow,Ft.hemisphereLights.value=H.state.hemi,Ft.sunShadowMatrix.value=H.state.sunShadowMatrix,Ft.sunShadowCascade.value=H.state.sunShadowCascade,Ft.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ft.spotLightMatrix.value=H.state.spotLightMatrix,Ft.spotLightMap.value=H.state.spotLightMap,Ft.pointShadowMatrix.value=H.state.pointShadowMatrix),O.lightProbeGrid=E.state.lightProbeGridArray.length>0,O.currentProgram=ie,O.uniformsList=null,ie}function na(_){if(_.uniformsList===null){let I=_.currentProgram.getUniforms();_.uniformsList=Vr.seqWithValue(I.seq,_.uniforms)}return _.uniformsList}function Ds(_,I){let V=Q.get(_);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function Ka(_,I){if(_.length===0)return null;if(_.length===1)return _[0].texture!==null?_[0]:null;b.setFromMatrixPosition(I.matrixWorld);for(let V=0,O=_.length;V<O;V++){let H=_[V];if(H.texture!==null&&H.boundingBox.containsPoint(b))return H}return null}function Y(_,I,V,O,H){I.isScene!==!0&&(I=ze),it.resetTextureUnits();let st=I.fog,ct=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,yt=nt===null?T.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:xe.workingColorSpace,vt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ut=_t.get(O.envMap||ct,vt),Yt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ie=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ft=!!V.morphAttributes.position,de=!!V.morphAttributes.normal,Be=!!V.morphAttributes.color,Ae=di;O.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ae=T.toneMapping);let we=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ge=we!==void 0?we.length:0,pt=Q.get(O),ke=E.state.lights;if(te===!0&&(ne===!0||_!==B)){let Ue=_===B&&O.id===N;Ht.setState(O,_,Ue)}let oe=!1;O.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==ke.state.version||pt.outputColorSpace!==yt||H.isBatchedMesh&&pt.batching===!1||!H.isBatchedMesh&&pt.batching===!0||H.isBatchedMesh&&pt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&pt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&pt.instancing===!1||!H.isInstancedMesh&&pt.instancing===!0||H.isSkinnedMesh&&pt.skinning===!1||!H.isSkinnedMesh&&pt.skinning===!0||H.isInstancedMesh&&pt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&pt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&pt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&pt.instancingMorph===!1&&H.morphTexture!==null||pt.envMap!==Ut||O.fog===!0&&pt.fog!==st||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Ht.numPlanes||pt.numIntersection!==Ht.numIntersection)||pt.vertexAlphas!==Yt||pt.vertexTangents!==ie||pt.morphTargets!==Ft||pt.morphNormals!==de||pt.morphColors!==Be||pt.toneMapping!==Ae||pt.morphTargetsCount!==Ge||!!pt.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(oe=!0):(oe=!0,pt.__version=O.version);let gn=pt.currentProgram;oe===!0&&(gn=zs(O,I,H),D&&O.isNodeMaterial&&D.onUpdateProgram(O,gn,pt));let On=!1,Bn=!1,rr=!1,Le=gn.getUniforms(),qe=pt.uniforms;if(y.useProgram(gn.program)&&(On=!0,Bn=!0,rr=!0),O.id!==N&&(N=O.id,Bn=!0),pt.needsLights){let Ue=Ka(E.state.lightProbeGridArray,H);pt.lightProbeGrid!==Ue&&(pt.lightProbeGrid=Ue,Bn=!0)}if(On||B!==_){y.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Le.setValue(q,"projectionMatrix",_.projectionMatrix),Le.setValue(q,"viewMatrix",_.matrixWorldInverse);let as=Le.map.cameraPosition;as!==void 0&&as.setValue(q,ye.setFromMatrixPosition(_.matrixWorld)),L.logarithmicDepthBuffer&&Le.setValue(q,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Le.setValue(q,"isOrthographic",_.isOrthographicCamera===!0),B!==_&&(B=_,Bn=!0,rr=!0)}if(pt.needsLights&&(ke.state.sunShadowMap.length>0&&Le.setValue(q,"sunShadowMap",ke.state.sunShadowMap,it),ke.state.directionalShadowMap.length>0&&Le.setValue(q,"directionalShadowMap",ke.state.directionalShadowMap,it),ke.state.spotShadowMap.length>0&&Le.setValue(q,"spotShadowMap",ke.state.spotShadowMap,it),ke.state.pointShadowMap.length>0&&Le.setValue(q,"pointShadowMap",ke.state.pointShadowMap,it)),H.isSkinnedMesh){Le.setOptional(q,H,"bindMatrix"),Le.setOptional(q,H,"bindMatrixInverse");let Ue=H.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Le.setValue(q,"boneTexture",Ue.boneTexture,it))}H.isBatchedMesh&&(Le.setOptional(q,H,"batchingTexture"),Le.setValue(q,"batchingTexture",H._matricesTexture,it),Le.setOptional(q,H,"batchingIdTexture"),Le.setValue(q,"batchingIdTexture",H._indirectTexture,it),Le.setOptional(q,H,"batchingColorTexture"),H._colorsTexture!==null&&Le.setValue(q,"batchingColorTexture",H._colorsTexture,it));let rs=V.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&W.update(H,V,gn),(Bn||pt.receiveShadow!==H.receiveShadow)&&(pt.receiveShadow=H.receiveShadow,Le.setValue(q,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(qe.envMapIntensity.value=I.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=X_()),Bn){if(Le.setValue(q,"toneMappingExposure",T.toneMappingExposure),pt.needsLights&&j(qe,rr),st&&O.fog===!0&&Bt.refreshFogUniforms(qe,st),Bt.refreshMaterialUniforms(qe,O,et,K,E.state.transmissionRenderTarget[_.id]),pt.needsLights&&pt.lightProbeGrid){let Ue=pt.lightProbeGrid;qe.probesSH.value=Ue.texture,qe.probesMin.value.copy(Ue.boundingBox.min),qe.probesMax.value.copy(Ue.boundingBox.max),qe.probesResolution.value.copy(Ue.resolution)}Vr.upload(q,na(pt),qe,it)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Vr.upload(q,na(pt),qe,it),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Le.setValue(q,"center",H.center),Le.setValue(q,"modelViewMatrix",H.modelViewMatrix),Le.setValue(q,"normalMatrix",H.normalMatrix),Le.setValue(q,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){let Ue=O.uniformsGroups;for(let as=0,ar=Ue.length;as<ar;as++){let lu=Ue[as];k.update(lu,gn),k.bind(lu,gn)}}return gn}function j(_,I){_.ambientLightColor.needsUpdate=I,_.lightProbe.needsUpdate=I,_.sunLights.needsUpdate=I,_.sunLightShadows.needsUpdate=I,_.directionalLights.needsUpdate=I,_.directionalLightShadows.needsUpdate=I,_.pointLights.needsUpdate=I,_.pointLightShadows.needsUpdate=I,_.spotLights.needsUpdate=I,_.spotLightShadows.needsUpdate=I,_.rectAreaLights.needsUpdate=I,_.hemisphereLights.needsUpdate=I}function dt(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(_,I,V){let O=Q.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Q.get(_.texture).__webglTexture=I,Q.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,I){let V=Q.get(_);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(_,I=0,V=0){nt=_,X=I,$=V;let O=null,H=!1,st=!1;if(_){let yt=Q.get(_);if(yt.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(q.FRAMEBUFFER,yt.__webglFramebuffer),J.copy(_.viewport),tt.copy(_.scissor),ot=_.scissorTest,y.viewport(J),y.scissor(tt),y.setScissorTest(ot),N=-1;return}else if(yt.__webglFramebuffer===void 0)it.setupRenderTarget(_);else if(yt.__hasExternalTextures)it.rebindTextures(_,Q.get(_.texture).__webglTexture,Q.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Yt=_.depthTexture;if(yt.__boundDepthTexture!==Yt){if(Yt!==null&&Q.has(Yt)&&(_.width!==Yt.image.width||_.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(_)}}let vt=_.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(st=!0);let Ut=Q.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ut[I])?O=Ut[I][V]:O=Ut[I],H=!0):_.samples>0&&it.useMultisampledRTT(_)===!1?O=Q.get(_).__webglMultisampledFramebuffer:Array.isArray(Ut)?O=Ut[V]:O=Ut,J.copy(_.viewport),tt.copy(_.scissor),ot=_.scissorTest}else J.copy(wt).multiplyScalar(et).floor(),tt.copy(qt).multiplyScalar(et).floor(),ot=Me;if(V!==0&&(O=G),y.bindFramebuffer(q.FRAMEBUFFER,O)&&y.drawBuffers(_,O),y.viewport(J),y.scissor(tt),y.setScissorTest(ot),H){let yt=Q.get(_.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+I,yt.__webglTexture,V)}else if(st){let yt=I;for(let vt=0;vt<_.textures.length;vt++){let Ut=Q.get(_.textures[vt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+vt,Ut.__webglTexture,V,yt)}}else if(_!==null&&V!==0){let yt=Q.get(_.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,yt.__webglTexture,V)}N=-1};function St(_){let I=Q.get(_);return(I.__readFormat!==_.format||I.__readType!==_.type)&&(I.__readFormat=_.format,I.__readType=_.type,I.__formatReadable=L.textureFormatReadable(_.format),I.__typeReadable=L.textureTypeReadable(_.type)),I}this.readRenderTargetPixels=function(_,I,V,O,H,st,ct,yt=0){if(!(_&&_.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Q.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ct!==void 0&&(vt=vt[ct]),vt){y.bindFramebuffer(q.FRAMEBUFFER,vt);try{let Ut=_.textures[yt],Yt=Ut.format,ie=Ut.type;_.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+yt);let Ft=St(Ut);if(Ft.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=_.width-O&&V>=0&&V<=_.height-H&&q.readPixels(I,V,O,H,Ct.convert(Yt),Ct.convert(ie),st)}finally{let Ut=nt!==null?Q.get(nt).__webglFramebuffer:null;y.bindFramebuffer(q.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(_,I,V,O,H,st,ct,yt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Q.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ct!==void 0&&(vt=vt[ct]),vt)if(I>=0&&I<=_.width-O&&V>=0&&V<=_.height-H){y.bindFramebuffer(q.FRAMEBUFFER,vt);let Ut=_.textures[yt],Yt=Ut.format,ie=Ut.type;_.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+yt);let Ft=St(Ut);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,de),q.bufferData(q.PIXEL_PACK_BUFFER,st.byteLength,q.STREAM_READ),q.readPixels(I,V,O,H,Ct.convert(Yt),Ct.convert(ie),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Be=nt!==null?Q.get(nt).__webglFramebuffer:null;y.bindFramebuffer(q.FRAMEBUFFER,Be);let Ae=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await xd(q,Ae,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,de),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,st),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(de),q.deleteSync(Ae),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,I=null,V=0){let O=Math.pow(2,-V),H=Math.floor(_.image.width*O),st=Math.floor(_.image.height*O),ct=I!==null?I.x:0,yt=I!==null?I.y:0;it.setTexture2D(_,0),q.copyTexSubImage2D(q.TEXTURE_2D,V,0,0,ct,yt,H,st),y.unbindTexture()},this.copyTextureToTexture=function(_,I,V=null,O=null,H=0,st=0){let ct,yt,vt,Ut,Yt,ie,Ft,de,Be,Ae=_.isCompressedTexture?_.mipmaps[st]:_.image;if(V!==null)ct=V.max.x-V.min.x,yt=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Ut=V.min.x,Yt=V.min.y,ie=V.isBox3?V.min.z:0;else{let qe=Math.pow(2,-H);ct=Math.floor(Ae.width*qe),yt=Math.floor(Ae.height*qe),_.isDataArrayTexture?vt=Ae.depth:_.isData3DTexture?vt=Math.floor(Ae.depth*qe):vt=1,Ut=0,Yt=0,ie=0}O!==null?(Ft=O.x,de=O.y,Be=O.z):(Ft=0,de=0,Be=0);let we=Ct.convert(I.format),Ge=Ct.convert(I.type),pt;I.isData3DTexture?(it.setTexture3D(I,0),pt=q.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(it.setTexture2DArray(I,0),pt=q.TEXTURE_2D_ARRAY):(it.setTexture2D(I,0),pt=q.TEXTURE_2D),y.activeTexture(q.TEXTURE0),y.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,I.flipY),y.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),y.pixelStorei(q.UNPACK_ALIGNMENT,I.unpackAlignment);let ke=y.getParameter(q.UNPACK_ROW_LENGTH),oe=y.getParameter(q.UNPACK_IMAGE_HEIGHT),gn=y.getParameter(q.UNPACK_SKIP_PIXELS),On=y.getParameter(q.UNPACK_SKIP_ROWS),Bn=y.getParameter(q.UNPACK_SKIP_IMAGES);y.pixelStorei(q.UNPACK_ROW_LENGTH,Ae.width),y.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ae.height),y.pixelStorei(q.UNPACK_SKIP_PIXELS,Ut),y.pixelStorei(q.UNPACK_SKIP_ROWS,Yt),y.pixelStorei(q.UNPACK_SKIP_IMAGES,ie);let rr=_.isDataArrayTexture||_.isData3DTexture,Le=I.isDataArrayTexture||I.isData3DTexture;if(_.isDepthTexture){let qe=Q.get(_),rs=Q.get(I),Ue=Q.get(qe.__renderTarget),as=Q.get(rs.__renderTarget);y.bindFramebuffer(q.READ_FRAMEBUFFER,Ue.__webglFramebuffer),y.bindFramebuffer(q.DRAW_FRAMEBUFFER,as.__webglFramebuffer);for(let ar=0;ar<vt;ar++)rr&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Q.get(_).__webglTexture,H,ie+ar),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Q.get(I).__webglTexture,st,Be+ar)),q.blitFramebuffer(Ut,Yt,ct,yt,Ft,de,ct,yt,q.DEPTH_BUFFER_BIT,q.NEAREST);y.bindFramebuffer(q.READ_FRAMEBUFFER,null),y.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(H!==0||_.isRenderTargetTexture||Q.has(_)){let qe=Q.get(_),rs=Q.get(I);y.bindFramebuffer(q.READ_FRAMEBUFFER,U),y.bindFramebuffer(q.DRAW_FRAMEBUFFER,z);for(let Ue=0;Ue<vt;Ue++)rr?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qe.__webglTexture,H,ie+Ue):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,qe.__webglTexture,H),Le?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,rs.__webglTexture,st,Be+Ue):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,rs.__webglTexture,st),H!==0?q.blitFramebuffer(Ut,Yt,ct,yt,Ft,de,ct,yt,q.COLOR_BUFFER_BIT,q.NEAREST):Le?q.copyTexSubImage3D(pt,st,Ft,de,Be+Ue,Ut,Yt,ct,yt):q.copyTexSubImage2D(pt,st,Ft,de,Ut,Yt,ct,yt);y.bindFramebuffer(q.READ_FRAMEBUFFER,null),y.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Le?_.isDataTexture||_.isData3DTexture?q.texSubImage3D(pt,st,Ft,de,Be,ct,yt,vt,we,Ge,Ae.data):I.isCompressedArrayTexture?q.compressedTexSubImage3D(pt,st,Ft,de,Be,ct,yt,vt,we,Ae.data):q.texSubImage3D(pt,st,Ft,de,Be,ct,yt,vt,we,Ge,Ae):_.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,st,Ft,de,ct,yt,we,Ge,Ae.data):_.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,st,Ft,de,Ae.width,Ae.height,we,Ae.data):q.texSubImage2D(q.TEXTURE_2D,st,Ft,de,ct,yt,we,Ge,Ae);y.pixelStorei(q.UNPACK_ROW_LENGTH,ke),y.pixelStorei(q.UNPACK_IMAGE_HEIGHT,oe),y.pixelStorei(q.UNPACK_SKIP_PIXELS,gn),y.pixelStorei(q.UNPACK_SKIP_ROWS,On),y.pixelStorei(q.UNPACK_SKIP_IMAGES,Bn),st===0&&I.generateMipmaps&&q.generateMipmap(pt),y.unbindTexture()},this.initRenderTarget=function(_){Q.get(_).__webglFramebuffer===void 0&&it.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?it.setTextureCube(_,0):_.isData3DTexture?it.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?it.setTexture2DArray(_,0):it.setTexture2D(_,0),y.unbindTexture()},this.resetState=function(){X=0,$=0,nt=null,y.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ka=new F;function Qn(i,t,e,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;ka.copy(t),ka[n]=0,ka.normalize();let c=.5*a/(a+l),h=1-ka.angleTo(i)/o;return Math.sign(ka[e])===1?h*c:l/(a+l)+c+c*(1-h)}var Xl=class i extends he{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,x=f.length/6,M=new F,m=.5/a;for(let d=0,v=0;d<f.length;d+=3,v+=2)switch(o.fromArray(f,d),c.copy(o),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[d+0]=h.x*Math.sign(o.x)+c.x*r,f[d+1]=h.y*Math.sign(o.y)+c.y*r,f[d+2]=h.z*Math.sign(o.z)+c.z*r,u[d+0]=c.x,u[d+1]=c.y,u[d+2]=c.z,Math.floor(d/x)){case 0:M.set(1,0,0),p[v+0]=Qn(M,c,"z","y",r,n),p[v+1]=1-Qn(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),p[v+0]=1-Qn(M,c,"z","y",r,n),p[v+1]=1-Qn(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),p[v+0]=1-Qn(M,c,"x","z",r,t),p[v+1]=Qn(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),p[v+0]=1-Qn(M,c,"x","z",r,t),p[v+1]=1-Qn(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),p[v+0]=1-Qn(M,c,"x","y",r,t),p[v+1]=1-Qn(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),p[v+0]=Qn(M,c,"x","y",r,t),p[v+1]=1-Qn(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function ql(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new je,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+h);h+=i[u].attributes.position.count}o.setIndex(f)}for(let h in r){let f=Jd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let M=0;M<a[h].length;++M)p.push(a[h][M][u]);let x=Jd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(x)}}}return o}function Jd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new xn(a,e,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=o/e;for(let u=0,p=h.count;u<p;u++)for(let x=0;x<e;x++){let M=h.getComponent(u,x);l.setComponent(u+f,x,M)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}function Zl(){return{matte:new Ee({vertexColors:!0,roughness:.84,metalness:0}),satin:new Ee({vertexColors:!0,roughness:.42,metalness:.05}),metal:new Ee({vertexColors:!0,roughness:.38,metalness:.55}),glass:new Ee({vertexColors:!0,roughness:.08,metalness:.1,transparent:!0,opacity:.55,depthWrite:!1}),glow:new Se({vertexColors:!0,toneMapped:!1})}}function $l(i){for(let t of Object.values(i))t.dispose()}var jd=new Map;function Js(i,t){let e=jd.get(i);return e||(e=t(),jd.set(i,e)),e}var q_=.02;function C(i,t,e,n=0){let s=Math.min(n,i/2,t/2,e/2);return Js(`box:${i}:${t}:${e}:${s}`,()=>s>=q_?new Xl(i,t,e,1,s):new he(i,t,e))}function Dt(i,t,e,n=16){return Js(`cyl:${i}:${t}:${e}:${n}`,()=>new Lr(i,t,e,n))}function ge(i,t=12,e=8){return Js(`sph:${i}:${t}:${e}`,()=>new Gs(i,t,e))}function mi(i,t,e=8){return Js(`cone:${i}:${t}:${e}`,()=>new Ma(i,t,e))}function en(i,t,e=Math.PI*2,n=8,s=24){return Js(`torus:${i}:${t}:${e}:${n}:${s}`,()=>new Ea(i,t,n,s,e))}function nf(i,t,e=16){return Js(`capsule:${i}:${t}:${e}`,()=>new ba(i,t,6,e))}function hn(i){return Js(`dodeca:${i}`,()=>new Sa(i,0))}var Y_=new _e,Qd=new Ye,Z_=new Dn,tf=new F,ef=new F,Yl=new $t;function $_(i,t,e){let n=i.index?i.toNonIndexed():i.clone();n.deleteAttribute("uv"),tf.set(t.x??0,t.y??0,t.z??0),Qd.setFromEuler(Z_.set(t.rx??0,t.ry??0,t.rz??0)),ef.set(t.sx??1,t.sy??1,t.sz??1),n.applyMatrix4(Y_.compose(tf,Qd,ef)),Yl.set(e);let s=n.getAttribute("position").count,r=new Float32Array(s*3);for(let a=0;a<s;a+=1)r[a*3]=Yl.r,r[a*3+1]=Yl.g,r[a*3+2]=Yl.b;return n.setAttribute("color",new xn(r,3)),n}var ee=class{constructor(){ae(this,"groups",new Map);ae(this,"frame",null)}add(t,e,n={},s="matte",r=!0){let a=`${s}|${r?1:0}`,l=this.groups.get(a);l||(l=[],this.groups.set(a,l));let o=$_(t,n,e);this.frame&&o.applyMatrix4(this.frame),l.push(o)}within(t,e){let n=this.frame,s=new _e().compose(new F(t.x??0,t.y??0,t.z??0),new Ye().setFromEuler(new Dn(t.rx??0,t.ry??0,t.rz??0)),new F(t.sx??1,t.sy??1,t.sz??1));this.frame=n?n.clone().multiply(s):s;try{e()}finally{this.frame=n}}build(){let t=[];for(let[e,n]of this.groups){let[s,r]=e.split("|"),a=ql(n,!1);for(let l of n)l.dispose();a&&(a.computeBoundingSphere(),t.push({geometry:a,finish:s,shadow:r==="1"}))}return this.groups.clear(),t}};function zi(i,t,e=!0){return i.map(({geometry:n,finish:s,shadow:r})=>{let a=new kt(n,t[s]);return a.castShadow=r&&s!=="glass"&&s!=="glow",a.receiveShadow=e&&s!=="glow",a.matrixAutoUpdate=!1,a.updateMatrix(),a})}var Gt={x0:-6,x1:6,z0:-4.5,z1:4.5},Ha=2.6,ti=.18;function Xn(i){return i?{wall:"#4d5466",wallLow:"#434a5b",trim:"#262a33",skirt:"#2b2f38",sky:"#1d2e5c",frame:"#2c303a",wood:"#4e3b2c",woodLight:"#5f4836",deskTop:"#6b5a4a",deskFrame:"#3a3f4b",chair:"#2f3442",seat:"#3d4456",pot:"#8a5a44",soil:"#3a2a20",leaf:"#4f8a5b",leafLight:"#6aa86f",metal:"#5d6470",dim:"#203048"}:{wall:"#f1ece4",wallLow:"#e6ddd0",trim:"#d9cfc1",skirt:"#e9e4dc",sky:"#bfe3ff",frame:"#e8e2d8",wood:"#a5784f",woodLight:"#bf9468",deskTop:"#e8dccb",deskFrame:"#9aa1ab",chair:"#4c5566",seat:"#5c677c",pot:"#c1785a",soil:"#5a4030",leaf:"#4f8a5b",leafLight:"#6aa86f",metal:"#9aa1ab",dim:"#203048"}}function Va(i,t){let e=document.createElement("canvas");e.width=i,e.height=i,t(e.getContext("2d"));let n=new Zi(e);return n.wrapS=wi,n.wrapT=wi,n.colorSpace=We,n.anisotropy=4,n}function K_(i,t){if(i==="wood")return Va(512,n=>{n.fillStyle=t?"#76604b":"#c9a37c",n.fillRect(0,0,512,512);for(let s=0;s<8;s+=1){let r=s%2*128;for(let a=-1;a<3;a+=1){let l=(s*7+a*3)%5/5;n.fillStyle=t?`rgba(0,0,0,${.08+l*.08})`:`rgba(90,55,25,${.05+l*.07})`,n.fillRect(a*256+r+2,s*64+2,252,60)}}});if(i==="raised")return Va(512,n=>{n.fillStyle=t?"#5a606c":"#c9ced6",n.fillRect(0,0,512,512);for(let s=0;s<4;s+=1)for(let r=0;r<4;r+=1)if(n.fillStyle=t?"#646b78":"#d6dbe2",n.fillRect(r*128+3,s*128+3,122,122),(s+r)%3===0){n.fillStyle=t?"#3e434d":"#9aa1ab";for(let a=0;a<8;a+=1)for(let l=0;l<8;l+=1)n.fillRect(r*128+14+l*13,s*128+14+a*13,5,5)}});if(i==="tile"||i==="stone")return Va(512,n=>{n.fillStyle=i==="stone"?t?"#6d6a66":"#e4ded4":t?"#5d6470":"#dfe2e6",n.fillRect(0,0,512,512);let s=i==="stone"?256:128;for(let r=0;r<512/s;r+=1)for(let a=0;a<512/s;a+=1){let l=(r*5+a*3)%4/4;n.fillStyle=t?`rgba(255,255,255,${.02+l*.03})`:`rgba(0,0,0,${.02+l*.03})`,n.fillRect(a*s+2,r*s+2,s-4,s-4),i==="stone"&&(n.strokeStyle=t?"rgba(255,255,255,0.05)":"rgba(120,110,95,0.12)",n.beginPath(),n.moveTo(a*s+s*.2,r*s+s*(.3+l*.4)),n.bezierCurveTo(a*s+s*.5,r*s+s*.1,a*s+s*.6,r*s+s*.9,a*s+s*.9,r*s+s*.6),n.stroke())}});if(i==="carpet")return Va(256,n=>{n.fillStyle=t?"#3c4456":"#c8cfdb",n.fillRect(0,0,256,256);for(let s=0;s<900;s+=1)n.fillStyle=t?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.04)",n.fillRect(s*97%256,s*61%256,2,2)});let e=i==="lawn";return Va(256,n=>{n.fillStyle=e?t?"#2f4a3a":"#9cc49a":t?"#5a4a3a":"#c8b08a",n.fillRect(0,0,256,256);for(let s=0;s<700;s+=1){let r=s*13%3===0;n.fillStyle=r?t?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.18)":t?"rgba(0,0,0,0.12)":"rgba(80,60,30,0.1)",n.fillRect(s*89%256,s*47%256,2+s%3,2)}})}function Di(i,t,e,n=4){let s=e.x1-e.x0,r=e.z1-e.z0,a=K_(i,t);a.repeat.set(s/n,r/n);let l=new he(s,.24,r);l.translate((e.x0+e.x1)/2,-.12,(e.z0+e.z1)/2);let o=new Ee({map:a,roughness:i==="stone"||i==="tile"?.55:.85}),c=new kt(l,o);return c.receiveShadow=!0,c.matrixAutoUpdate=!1,{mesh:c,dispose(){l.dispose(),o.dispose(),a.dispose()}}}function Xr(i,t,e={},n){let s=Xn(t),r=Gt,a=r.x1-r.x0,l=r.z1-r.z0,o=e.wall??s.wall,c=e.low??s.wallLow,h=.95;i.add(C(a+.1,.12,l+.1),s.skirt,{y:-.3},"matte",!1),i.add(C(a,h,ti+.02),c,{y:h/2,z:r.z0-ti/2}),i.add(C(a,Ha-h,ti),o,{y:h+(Ha-h)/2,z:r.z0-ti/2}),i.add(C(ti+.02,h,l+ti),c,{x:r.x0-ti/2,y:h/2,z:-ti/2}),i.add(C(ti,Ha-h,l+ti),o,{x:r.x0-ti/2,y:h+(Ha-h)/2,z:-ti/2});for(let[f,u]of[[.06,.12],[h,.04],[Ha-.02,.05]])i.add(C(a,u,.04),s.trim,{y:f,z:r.z0+.02},"satin",!1),i.add(C(.04,u,l),s.trim,{x:r.x0+.02,y:f},"satin",!1);if(n){i.add(C(n.width+.2,1.36,.06,.02),s.frame,{x:n.x,y:1.62,z:r.z0+.03},"satin",!1),i.add(C(n.width,1.14,.02),s.sky,{x:n.x,y:1.62,z:r.z0+.065},"glow",!1);let f=Math.max(2,Math.round(n.width/1.1));for(let u=1;u<f;u+=1)i.add(C(.06,1.16,.05),s.frame,{x:n.x-n.width/2+n.width/f*u,y:1.62,z:r.z0+.08},"satin",!1);i.add(C(n.width+.3,.05,.16,.015),s.trim,{x:n.x,y:.92,z:r.z0+.08},"satin",!1)}}function ji(i,t,e,n,s=!1){let r=Xn(t);i.add(Dt(.21,.15,.38,18),r.pot,{x:e,y:.19,z:n},"satin"),i.add(en(.205,.02,Math.PI*2,6,18),r.pot,{x:e,y:.38,z:n,rx:Math.PI/2},"satin",!1),i.add(Dt(.19,.19,.02,16),r.soil,{x:e,y:.36,z:n},"matte",!1),s&&i.add(Dt(.02,.025,.7,6),"#5b4636",{x:e,y:.7,z:n},"matte");let a=s?1.05:.58;for(let[l,o,c,h,f]of[[0,0,0,.3,!1],[.14,.12,.05,.2,!0],[-.12,.16,-.06,.18,!0],[.02,.3,.02,.17,!1]])i.add(hn(h*(s?.9:1)),f?r.leafLight:r.leaf,{x:e+l,y:a+o,z:n+c,ry:l*7},"matte")}function Kl(i,t,e,n,s=1.2){let r=Xn(t),a=.7,l=n-.75;i.add(C(s,.045,a,.015),r.deskTop,{x:e,y:.645,z:n},"satin");for(let o of[-1,1])i.add(C(.04,.62,a-.06,.01),r.deskFrame,{x:e+o*(s/2-.05),y:.31,z:n},"metal");return i.add(C(.22,.014,.14,.006),"#2a2d35",{x:e,y:.674,z:n+.2},"metal"),i.add(C(.04,.2,.03),"#5d6470",{x:e,y:.77,z:n+.22},"metal"),i.add(C(.64,.4,.035,.014),"#1d2027",{x:e,y:1,z:n+.2},"satin"),i.add(C(.38,.018,.13,.006),"#2a2d35",{x:e,y:.676,z:n-.12},"satin"),i.add(C(.46,.07,.44,.03),r.seat,{x:e,y:.29,z:l},"matte"),i.add(C(.44,.46,.06,.03),r.chair,{x:e,y:.62,z:l-.23,rx:-.08},"matte"),i.add(Dt(.025,.025,.2,10),"#5d6470",{x:e,y:.16,z:l},"metal"),i.add(Dt(.2,.22,.03,12),"#3a3f4b",{x:e,y:.03,z:l},"metal",!1),new F(e,1,n+.18)}var Y1=C(.58,.34,.008);function un(i,t){let e=new se;for(let n of zi(i.build(),t))e.add(n);return e}function Cn(i){i.traverse(t=>{t instanceof kt&&!t.userData.shared&&t.geometry.dispose()})}function Fh(i,t=0){let e=2166136261^t;for(let n of i)e=Math.imul(e^n.codePointAt(0),16777619);return(e>>>0)%10007/10007}var J_={x0:-14,x1:14,z0:-10,z1:11},gi={studio:{x:0,z:-5.5,top:0},library:{x:-9,z:-4.5,top:3.3},site:{x:9,z:-4.5,top:2.6},duty:{x:9,z:4.5,top:4.4},desk:{x:0,z:7.5,top:2.9}},Qi=1.15,sf=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Xn(r),l=Di("lawn",r,J_,6);t.add(l.mesh);let o=new ee,c=r?"#5d5a56":"#e4ded4";o.add(Dt(3.2,3.2,.04,40),c,{y:.02},"matte",!1);for(let T of Object.values(gi)){let P=Math.hypot(T.x,T.z);o.add(C(1.1,.035,P),c,{x:T.x/2,y:.018,z:T.z/2,ry:Math.atan2(T.x,T.z)},"matte",!1)}o.add(Dt(.9,1,.3,24),r?"#6f6b66":"#cfc8bc",{y:.15},"satin"),o.add(Dt(.75,.75,.04,24),r?"#2d4f73":"#7fb6d6",{y:.3},"glass",!1);for(let[T,P]of[[-3.5,-2.5],[3.5,-2.5],[-3.5,3],[3.5,3]])o.add(Dt(.05,.07,2.5,8),a.metal,{x:T,y:1.25,z:P},"metal"),o.add(ge(.16,10,8),"#ffe2a8",{x:T,y:2.6,z:P},r?"glow":"satin",!1);for(let[T,P,D]of[[-13,-8.5,1],[-5,-9,.8],[5,-9,.9],[13,-8.5,1],[-13,0,.9],[13,0,1],[-12.5,9.5,1],[-5,10,.8],[5,10,.9],[12.5,9.5,1],[-4.5,2.2,.7],[4.5,2.2,.7],[-10,3.6,1.1],[-7.8,5.4,.85],[-10.6,6.2,.9]])o.add(Dt(.08*D,.11*D,.9*D,8),"#5b4636",{x:T,y:.45*D,z:P},"matte"),o.add(hn(.6*D),a.leaf,{x:T,y:1.15*D,z:P},"matte"),o.add(hn(.42*D),a.leafLight,{x:T+.25*D,y:1.45*D,z:P-.1},"matte");let h=r?"#5a6274":"#efe9df",f=r?"#3a3f4b":"#b8b2a8",u=r?"#1d2e5c":"#9fc9e6";{let{x:T,z:P}=gi.library;o.add(C(5.2,.3,3.6,.03),c,{x:T,y:.15,z:P},"matte"),o.add(C(4.6,2.2,2.8,.03),h,{x:T,y:1.4,z:P-.2},"satin");for(let D=0;D<6;D+=1)o.add(Dt(.13,.15,2.2,12),c,{x:T-2+D*.8,y:1.4,z:P+1.45},"satin");o.add(C(5,.25,3.3,.02),c,{x:T,y:2.62,z:P},"satin"),o.add(mi(2.9,.75,4),f,{x:T,y:3.1,z:P,ry:Math.PI/4,sz:.62},"satin")}{let{x:T,z:P}=gi.site;o.add(C(5,.03,4.2),r?"#5a4a3a":"#c8b08a",{x:T,y:.02,z:P},"matte",!1);for(let[D,G,U,z]of[[0,-2.1,5,.04],[0,2.1,5,.04],[-2.5,0,.04,4.2],[2.5,0,.04,4.2]])o.add(C(U,.8,z),r?"#3c4c5e":"#7d97b0",{x:T+D,y:.4,z:P+G},"glass",!1);for(let[D,G,U,z]of[[-1.5,-.8,1.2,"#5b7db1"],[-.7,-.9,.8,"#4f8a5b"],[-1.4,.6,.6,"#e3dccb"],[-.5,.5,1.5,"#5b7db1"],[.4,.9,.5,"#9aa1ab"]])o.add(C(.6,U,.6,.02),z,{x:T+D,y:U/2,z:P+G},"satin");o.add(C(.14,3.6,.14),"#e0a13a",{x:T+1.6,y:1.8,z:P-1.2},"metal"),o.add(C(4,.12,.14),"#e0a13a",{x:T+.4,y:3.6,z:P-1.2},"metal"),o.add(Dt(.01,.01,1.4,4),"#2a2d35",{x:T-1.2,y:2.9,z:P-1.2},"metal",!1)}{let{x:T,z:P}=gi.duty;o.add(C(3.8,1.8,3,.04),h,{x:T,y:.9,z:P},"satin"),o.add(mi(2.8,1,4),f,{x:T,y:2.3,z:P,ry:Math.PI/4,sz:.8},"satin"),o.add(C(1,3.6,1,.03),h,{x:T+1.2,y:1.8,z:P+.6},"satin"),o.add(mi(.8,.8,4),f,{x:T+1.2,y:4,z:P+.6,ry:Math.PI/4},"satin"),o.add(Dt(.38,.38,.04,24),"#fbfaf7",{x:T+1.2,y:3,z:P+1.11,rx:Math.PI/2},"satin",!1),o.add(en(.38,.03,Math.PI*2,6,24),"#3b3b40",{x:T+1.2,y:3,z:P+1.13},"metal",!1),o.add(C(.6,1.2,.04),a.wood,{x:T-.5,y:.6,z:P+1.51},"satin",!1)}{let{x:T,z:P}=gi.desk;o.add(C(4,1.7,2.4,.04),h,{x:T,y:.85,z:P},"satin"),o.add(C(4.4,.14,2.8,.03),f,{x:T,y:1.77,z:P+.1},"satin"),o.add(C(1.6,1.3,.04),u,{x:T+.8,y:.75,z:P+1.21},"glass",!1),o.add(Dt(.04,.06,1.8,8),a.metal,{x:T-1.5,y:2.7,z:P},"metal")}o.add(C(4.8,.35,4.8,.04),c,{x:gi.studio.x,y:.17,z:gi.studio.z},"matte"),t.add(un(o,e));let p=new se;t.add(p);let x=new Map,M=(T,P)=>{let D=new Se({color:a.dim,toneMapped:!1});x.set(T,D);let G=new he(1,1,1);for(let[U,z,X,$,nt,N]of P){let B=new kt(G,D);B.position.set(U,z,X),B.scale.set($,nt,N),t.add(B)}},m=gi;M("library",[[m.library.x-1.2,1.5,m.library.z+1.21,.7,1,.03],[m.library.x,1.5,m.library.z+1.21,.7,1,.03],[m.library.x+1.2,1.5,m.library.z+1.21,.7,1,.03]]),M("site",[[m.site.x+.4,3.75,m.site.z-1.2,.18,.18,.18]]),M("duty",[[m.duty.x-.5,1.2,m.duty.z+1.52,.9,.6,.03],[m.duty.x+.9,1,m.duty.z-1.52,.9,.6,.03]]),M("desk",[[m.desk.x-1,1,m.desk.z+1.22,1,.6,.03],[m.desk.x-1.5,3.65,m.desk.z,.12,.12,.12]]);let d=new Se({color:a.dim,toneMapped:!1});x.set("studio",d);let v=new Ee({color:"#25252a",roughness:.5}),A=new kt(new he(.04,.22,.01).translate(0,.1,0),v),b=new kt(new he(.03,.32,.01).translate(0,.15,0),v);A.position.set(m.duty.x+1.2,3,m.duty.z+1.16),b.position.set(m.duty.x+1.2,3,m.duty.z+1.17),t.add(A,b);let S=new Se({visible:!1});for(let[T,P]of Object.entries(gi)){let D=new kt(new he(5.2,T==="studio"?8:P.top+.4,4.2),S);D.position.set(P.x,(T==="studio"?8:P.top+.4)/2,P.z),t.add(D),i.pickable(D,`place:${T}`)}let E=0,R=null,g=T=>{if(T===E)return;E=T;for(let z of[...p.children])z.removeFromParent(),z instanceof kt&&z.material===d?z.geometry.dispose():Cn(z);let P=new ee,{x:D,z:G}=m.studio;for(let z=0;z<T;z+=1){let X=.35+z*Qi;P.add(C(4,Qi-.08,4,.03),h,{x:D,y:X+Qi/2,z:G},"satin"),P.add(C(4.1,.08,4.1,.02),a.trim,{x:D,y:X+Qi-.04,z:G},"satin",!1)}P.add(C(4.3,.2,4.3,.03),f,{x:D,y:.35+T*Qi+.1,z:G},"satin"),P.add(Dt(.04,.05,1.2,8),a.metal,{x:D+1.5,y:.35+T*Qi+.8,z:G-1.5},"metal"),p.add(un(P,e));let U=new he(1,1,1);for(let z=0;z<T;z+=1){let X=.35+z*Qi+Qi/2;for(let[$,nt,N,B]of[[D,G+2.01,3.4,.03],[D+2.01,G,.03,3.4]]){let J=new kt(U,d);J.position.set($,X,nt),J.scale.set(N,.45,B),J.userData.level=z,p.add(J)}}};g(1);let w=T=>T==="studio"?.35+E*Qi+1:m[T].top+.5;return{frame:{min:{x:-12.5,y:0,z:-8.5},max:{x:12.5,y:4,z:9.5},polar:.95,azimuth:.55},lamps:[{x:-3.5,y:2.6,z:-2.5},{x:3.5,y:2.6,z:-2.5},{x:-3.5,y:2.6,z:3},{x:3.5,y:2.6,z:3}],update({model:T,t:P}){R=T,g(Math.max(1,Math.min(6,T.floors)));let D={};for(let G of Object.keys(gi)){let U=T.spots[G];D[G]={at:{x:m[G].x,y:w(G),z:m[G].z},title:P(`places.${G}.title`),detail:U.detail,...U.alert?{tone:"alert"}:U.busy?{tone:"busy"}:{},pick:`place:${G}`}}return{people:[],labels:D}},tick(T){let P=new Date;b.rotation.z=-((P.getMinutes()+P.getSeconds()/60)/60)*Math.PI*2,A.rotation.z=-((P.getHours()%12+P.getMinutes()/60)/12)*Math.PI*2;for(let[D,G]of x){let U=R?.spots[D],z=s?1:.85+Math.sin(T*(D==="site"||D==="desk"?5:1.5))*.15;U?.alert?G.color.set("#f2b33d").multiplyScalar(z):U?.busy?G.color.set(r?"#ffd27a":"#ffcf6a").multiplyScalar(z):G.color.set(r?"#2a3550":"#7d8ea3")}return!1},target(T){let P=T.startsWith("place:")?T.slice(6):null;return!P||!(P in gi)?null:{x:m[P].x,y:P==="studio"?1.6:1,z:m[P].z}},dispose(){l.dispose();for(let T of[...t.children])Cn(T);for(let T of x.values())T.dispose();v.dispose(),S.dispose()}}};var j_={lead:{shirt:"#2f5d9e",pants:"#2b3140",skin:"#f1c7a5",hair:"#2b211c",hairStyle:"short",accessory:"badge"},legal:{shirt:"#3e3f55",pants:"#22232c",skin:"#efc6a6",hair:"#1e1a18",hairStyle:"bun",accessory:"tie"},teacher:{shirt:"#8a8d3b",pants:"#3b3a30",skin:"#d39b78",hair:"#4a4a4a",hairStyle:"short",accessory:"glasses"}},rf=["#3f88c5","#d1495b","#66a182","#edae49","#8f6593","#00798c","#e76f51"],af=["#2b211c","#6b3e26","#a0522d","#1b1b1b","#c19a6b"],of=["short","long","bun","spiky"],lf=["none","glasses","scarf","cap"];function Q_(i){let t=2166136261;for(let e of i)t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0}function Ni(i){let t=j_[i];if(t)return t;let e=Q_(i);return{shirt:rf[e%rf.length],pants:"#30343e",skin:["#f1c7a5","#d8a483","#c99272","#e9b896"][(e>>3)%4],hair:af[(e>>5)%af.length],hairStyle:of[(e>>7)%of.length],accessory:lf[(e>>9)%lf.length]}}var ft={x0:-6,x1:6,z0:-4.5,z1:4.5,height:2.6},Jl=[0,-1.8,1.8,-3.6,3.6],Oh=Jl.length,cf=-2.2,ts={width:1.2,depth:.7},Ui=-2.95;function qr(i){return{x:Jl[i%Jl.length],z:cf}}function Ga(i){let{x:t}=qr(i);return{x:t,z:Ui,face:{x:t,z:cf+2},sit:!0}}var dn={x0:-6,x1:-5.6,z0:-2,z1:-.2},hf=[-1.6,-1.1,-.6].map(i=>({x:-5.15,z:i,face:{x:-7,z:i},sit:!1})),ei={x:-5.92,z0:.4,z1:1.9},uf={x:-5,z:1.15,face:{x:-7,z:1.15},sit:!1},fn={x0:5.25,x1:5.9,z0:-4.3,z1:-3.3},pn={x0:5.35,x1:5.9,z0:-3.1,z1:-1.7},df=[{x:4.95,z:-2.05,face:{x:7,z:-2.05},sit:!1}],ue={x:4.4,z:-2.4,door:{x0:4.55,x1:5.2}},ff=[{x:4.95,z:-2.75,face:{x:7,z:-2.75},sit:!1},{x:4.75,z:-3.65,face:{x:7,z:-3.65},sit:!1}],pf={x:4.85,z:-1.9,face:{x:3.2,z:1.5},sit:!1},ce={x:1.6,z:1.5,radius:.85},Yr=Array.from({length:6},(i,t)=>{let e=t/6*Math.PI*2+Math.PI/6;return{x:ce.x+Math.cos(e)*1.4,z:ce.z+Math.sin(e)*1.4,face:{x:ce.x,z:ce.z},sit:!0}}),$e={x0:-5.75,x1:-5.05,z0:2.3,z1:4.1},ty=[2.8,3.6].map(i=>({x:-4.8,z:i,face:{x:0,z:i},sit:!0})),mn={x0:-3.3,x1:-1.9,z0:3.95,z1:4.45},ey={x:-2.6,z:3.35,face:{x:-2.6,z:6},sit:!1},qn={x:5.1,z:3.3},ny={x:4.5,z:3.3,face:{x:7,z:3.3},sit:!1},Bh=[{x:-5.5,z:-4},{x:5.45,z:4.05},{x:-.6,z:4.1},{x:4.05,z:-4.05}],Fi={x0:.7,x1:2.3,z0:3.9,z1:4.42},jl=[-.9,.9].map(i=>({x:i,z:-3.85,face:{x:i,z:-7},sit:!1})),Mn={x0:-5.1,x1:-4.4,z0:-4.4,z1:-3.85},kh={x:-4.75,z:-3.25,face:{x:-4.75,z:-6},sit:!1},Ce={x:ft.x1,z0:.6,z1:1.8},Zr={x:ft.x1+.9,z:(Ce.z0+Ce.z1)/2,face:{x:ft.x1+4,z:(Ce.z0+Ce.z1)/2},sit:!1},Wa=[ey,ny,...ty,jl[1]];function mf(){let i=Jl.map((e,n)=>{let{x:s,z:r}=qr(n);return{x0:s-ts.width/2,x1:s+ts.width/2,z0:r-ts.depth/2,z1:r+ts.depth/2}}),t=Bh.map(({x:e,z:n})=>({x0:e-.25,x1:e+.25,z0:n-.25,z1:n+.25}));return[...i,dn,fn,pn,{x0:ue.x-.04,x1:ue.x+.04,z0:ft.z0,z1:ue.z},{x0:ue.x-.04,x1:ue.door.x0,z0:ue.z-.04,z1:ue.z+.04},{x0:ce.x-ce.radius,x1:ce.x+ce.radius,z0:ce.z-ce.radius,z1:ce.z+ce.radius},$e,mn,Mn,{x0:qn.x-.2,x1:qn.x+.2,z0:qn.z-.2,z1:qn.z+.2},Fi,...t]}var js=.2,Ql=.18,ni=class{constructor(t,e=ft){ae(this,"columns");ae(this,"rows");ae(this,"blocked");ae(this,"bounds");this.bounds={x0:e.x0,x1:e.x1,z0:e.z0,z1:e.z1},this.columns=Math.round((e.x1-e.x0)/js),this.rows=Math.round((e.z1-e.z0)/js),this.blocked=new Uint8Array(this.columns*this.rows);for(let n=0;n<this.rows;n+=1)for(let s=0;s<this.columns;s+=1){let{x:r,z:a}=this.center(s,n),l=r<e.x0+.25||r>e.x1-.15||a<e.z0+.25||a>e.z1-.15,o=t.some(c=>r>c.x0-Ql&&r<c.x1+Ql&&a>c.z0-Ql&&a<c.z1+Ql);this.blocked[n*this.columns+s]=l||o?1:0}}center(t,e){return{x:this.bounds.x0+(t+.5)*js,z:this.bounds.z0+(e+.5)*js}}cell(t){let e=Math.min(this.columns-1,Math.max(0,Math.floor((t.x-this.bounds.x0)/js))),n=Math.min(this.rows-1,Math.max(0,Math.floor((t.z-this.bounds.z0)/js)));return[e,n]}isBlocked(t,e){return t<0||e<0||t>=this.columns||e>=this.rows?!0:this.blocked[e*this.columns+t]===1}nearestFree(t){let[e,n]=this.cell(t);if(!this.isBlocked(e,n))return[e,n];for(let s=1;s<12;s+=1){let r=null,a=1/0;for(let l=-s;l<=s;l+=1)for(let o=-s;o<=s;o+=1){if(Math.max(Math.abs(o),Math.abs(l))!==s||this.isBlocked(e+o,n+l))continue;let c=this.center(e+o,n+l),h=(c.x-t.x)**2+(c.z-t.z)**2;h<a&&(a=h,r=[e+o,n+l])}if(r)return r}return[e,n]}clear(t,e){let n=Math.ceil(Math.hypot(e.x-t.x,e.z-t.z)/(js/2));for(let s=1;s<n;s+=1){let r=s/n,[a,l]=this.cell({x:t.x+(e.x-t.x)*r,z:t.z+(e.z-t.z)*r});if(this.isBlocked(a,l))return!1}return!0}path(t,e){if(this.clear(t,e))return[e];let[n,s]=this.nearestFree(t),[r,a]=this.nearestFree(e),l=this.columns*this.rows,o=s*this.columns+n,c=a*this.columns+r,h=new Float32Array(l).fill(1/0),f=new Int32Array(l).fill(-1),u=new Uint8Array(l),p=[o],x=new Float32Array(l).fill(1/0),M=S=>{let E=Math.abs(S%this.columns-r),R=Math.abs(Math.floor(S/this.columns)-a);return Math.max(E,R)+(Math.SQRT2-1)*Math.min(E,R)};for(h[o]=0,x[o]=M(o);p.length>0;){let S=0;for(let w=1;w<p.length;w+=1)x[p[w]]<x[p[S]]&&(S=w);let E=p[S];if(p[S]=p[p.length-1],p.pop(),E===c)break;if(u[E])continue;u[E]=1;let R=E%this.columns,g=Math.floor(E/this.columns);for(let w=-1;w<=1;w+=1)for(let T=-1;T<=1;T+=1){if(!T&&!w)continue;let P=R+T,D=g+w;if(this.isBlocked(P,D)||T&&w&&(this.isBlocked(R+T,g)||this.isBlocked(R,g+w)))continue;let G=D*this.columns+P,U=h[E]+(T&&w?Math.SQRT2:1);U<h[G]&&(h[G]=U,f[G]=E,x[G]=U+M(G),p.push(G))}}if(f[c]===-1&&c!==o)return[e];let m=[];for(let S=c;S!==-1&&S!==o;S=f[S])m.push(this.center(S%this.columns,Math.floor(S/this.columns)));m.reverse();let d=[...m,e],v=[],A=t,b=0;for(;b<d.length;){let S=b;for(let E=d.length-1;E>b;E-=1)if(this.clear(A,d[E])){S=E;break}A=d[S],v.push(A),b=S+1}return v}};var pe={x:0,z:-2.3,width:3.4},Yn={x:-3.6,z:2.6},Ts={z:-1,length:3.2},As={x:4.6,z:4.4},Qs={x:pe.x,z:pe.z-.75,face:{x:pe.x,z:6},sit:!0},iy=i=>({x:pe.x-1+i*1,z:pe.z+.85,face:{x:pe.x-1+i*1,z:-9},sit:!1}),sy=i=>({x:Yn.x-1.1+i*.75,z:Yn.z-.1,face:{x:Yn.x-1.1+i*.75,z:-9},sit:!0}),gf=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Xn(r),l=Di("stone",r,Gt,2.4);t.add(l.mesh);let o=new ee;Xr(o,r,{wall:r?"#4b5163":"#f3efe8",low:r?"#40465a":"#e5ddd0"},{x:3.2,width:3.2}),o.add(C(pe.width,1.05,.5,.04),a.wood,{x:pe.x,y:.525,z:pe.z+.1},"satin"),o.add(C(pe.width+.1,.05,.62,.015),a.deskTop,{x:pe.x,y:1.07,z:pe.z+.1},"satin"),o.add(C(pe.width-.2,.7,.04),a.woodLight,{x:pe.x,y:.45,z:pe.z+.37},"satin",!1),o.add(C(.64,.4,.035,.014),"#1d2027",{x:pe.x+.6,y:1.32,z:pe.z},"satin"),o.add(C(.5,.04,.35,.01),a.metal,{x:pe.x-1.2,y:1.11,z:pe.z+.1},"metal"),o.add(C(.46,.07,.44,.03),a.seat,{x:Qs.x,y:.29,z:Qs.z},"matte"),o.add(C(.44,.46,.06,.03),a.chair,{x:Qs.x,y:.62,z:Qs.z-.23},"matte"),o.add(Dt(.025,.025,.2,10),"#5d6470",{x:Qs.x,y:.16,z:Qs.z},"metal"),o.add(C(2,.5,.05,.02),r?"#2b2f38":"#e9e4dc",{x:pe.x-.4,y:1.95,z:Gt.z0+.03},"satin",!1),o.add(C(1.8,.08,.02),n.accent,{x:pe.x-.4,y:1.95,z:Gt.z0+.06},"glow",!1),o.add(C(.04,1.3,Ts.length+.08,.012),"#aeb5bf",{x:Gt.x0+.04,y:1.55,z:Ts.z},"metal",!1),o.add(C(.02,1.2,Ts.length),r?"#26303a":"#fcfcfa",{x:Gt.x0+.07,y:1.55,z:Ts.z},"satin",!1),o.add(C(3.2,.08,.5,.03),a.seat,{x:Yn.x,y:.45,z:Yn.z},"matte"),o.add(C(3.2,.5,.08,.03),a.seat,{x:Yn.x,y:.72,z:Yn.z+.24},"matte");for(let d of[-1.45,0,1.45])o.add(C(.06,.45,.4),a.metal,{x:Yn.x+d,y:.22,z:Yn.z},"metal",!1);o.add(C(.08,2.3,.08),a.metal,{x:As.x-.8,y:1.15,z:As.z},"metal"),o.add(C(.08,2.3,.08),a.metal,{x:As.x+.8,y:1.15,z:As.z},"metal"),o.add(C(1.68,.1,.1),a.metal,{x:As.x,y:2.3,z:As.z},"metal"),ji(o,r,-5.4,4,!0),ji(o,r,1.9,-3.9),t.add(un(o,e));let c=new Ee({color:"#0e1420",emissive:a.dim,emissiveIntensity:.35,roughness:.3}),h=new kt(C(.58,.34,.008),c);h.userData.shared=!0,h.position.set(pe.x+.6,1.32,pe.z-.02),h.rotation.y=Math.PI,t.add(h);let f=new se;t.add(f);let u=new kt(new he(pe.width,1.1,.6),new Se({visible:!1}));u.position.set(pe.x,.55,pe.z+.1),t.add(u),i.pickable(u,"route:settings");let p=new kt(new he(.1,1.3,Ts.length),new Se({visible:!1}));p.position.set(Gt.x0+.06,1.55,Ts.z),t.add(p),i.pickable(p,"route:settings");let x=-1,M=!1,m=!1;return{frame:{min:{x:Gt.x0,y:0,z:Gt.z0},max:{x:Gt.x1,y:2.5,z:Gt.z1},polar:.98,azimuth:.62},lamps:[{x:0,y:2.2,z:-1.6},{x:-3.6,y:2.2,z:2.2},{x:3.2,y:2.2,z:2}],floor:{grid:new ni([{x0:pe.x-pe.width/2,x1:pe.x+pe.width/2,z0:pe.z-.2,z1:pe.z+.4},{x0:Yn.x-1.6,x1:Yn.x+1.6,z0:Yn.z,z1:Yn.z+.3}]),door:{x:As.x,z:As.z-.2}},update({model:d,t:v}){M=d.enabled,m=d.error;let A=[];d.enabled&&A.push({id:"reception",name:v("places.desk.receptionist"),state:d.error?"failed":d.pairing?"waiting":d.outgoing>0?"working":"idle",stateLabel:d.error?v("places.desk.error"):d.pairing?v("places.desk.pairing"):d.outgoing>0?v("places.desk.sending",{count:d.outgoing}):d.running?v("places.desk.open"):v("places.desk.starting"),look:Ni("legal"),place:Qs,action:d.error?"slump":d.pairing?"raise":d.outgoing>0?"talk":"rest",...d.pairing?{bubble:"\u2026"}:d.error?{bubble:"!"}:{},pick:"route:settings"});let b=0,S=0;for(let R of d.phones){if(!R.online&&!R.recent)continue;let g=R.recent!==null&&b<3;A.push({id:`phone-${R.id}`,name:R.name,state:g?"working":"idle",stateLabel:v(g?`places.desk.action.${R.recent}`:"places.desk.waiting"),look:Ni(`phone:${R.id}`),place:g?iy(b++):sy(S++%4),action:g?"talk":"rest",pick:"route:settings"})}if(x!==Math.min(4,d.outgoing)){x=Math.min(4,d.outgoing);for(let g of[...f.children])g.removeFromParent(),Cn(g);let R=new ee;for(let g=0;g<x;g+=1)R.add(C(.3,.14,.22,.015),"#c9a47a",{x:pe.x-1.2+g%2*.05,y:1.2+g*.15,z:pe.z+.1,ry:g*.3},"matte"),R.add(C(.31,.02,.05),n.accent,{x:pe.x-1.2+g%2*.05,y:1.2+g*.15+.07,z:pe.z+.1,ry:g*.3},"satin",!1);x>0&&f.add(un(R,e))}let E={};return d.phones.slice(0,6).forEach((R,g)=>{E[`badge-${R.id}`]={at:{x:Gt.x0+.1,y:2.05-g*.2,z:Ts.z},title:R.name,detail:R.online?v("places.desk.online"):v("places.desk.offline"),...R.online?{tone:"busy"}:{},pick:"route:settings"}}),d.phones.length===0&&(E.none={at:{x:Gt.x0+.1,y:1.7,z:Ts.z},title:v("places.desk.noPhones"),pick:"route:settings"}),d.enabled||(E.closed={at:{x:pe.x,y:1.5,z:pe.z},title:v("places.desk.closed"),detail:v("places.desk.closedHint"),pick:"route:settings"}),{people:A,labels:E}},tick(d){return c.emissive.set(m?"#8a2b24":M?r?"#3d7bd9":"#4b8fe6":a.dim),c.emissiveIntensity=M?.75+(s?0:Math.sin(d*2)*.05):.2,!1},dispose(){l.dispose();for(let d of[...t.children])Cn(d);c.dispose();for(let d of[u,p])d.material.dispose()}}};var ii=i=>({x:-4.2+i%4*2.8,z:i<4?-1.5:1.6}),xi={x:-2.4,y:1.75},Xa={x:2.2,width:3.2},ry=i=>{let{x:t,z:e}=ii(i);return{x:t,z:e-.75,face:{x:t,z:e+2},sit:!0}},ay=i=>{let{x:t,z:e}=ii(i);return{x:t+.85,z:e-.6,face:{x:xi.x,z:-9},sit:!1}},oy={running:"type",soon:"rest",idle:"rest",failed:"slump",done:"rest",off:"rest"},xf=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Xn(r),l=Di("carpet",r,Gt,2);t.add(l.mesh);let o=new ee;Xr(o,r),o.add(Dt(.55,.55,.05,40),"#fbfaf7",{x:xi.x,y:xi.y,z:Gt.z0+.05,rx:Math.PI/2},"satin",!1),o.add(en(.55,.04,Math.PI*2,6,40),"#3b3b40",{x:xi.x,y:xi.y,z:Gt.z0+.07},"metal",!1);for(let d=0;d<12;d+=1){let v=d/12*Math.PI*2;o.add(C(.03,d%3===0?.1:.06,.01),"#3b3b40",{x:xi.x+Math.sin(v)*.44,y:xi.y+Math.cos(v)*.44,z:Gt.z0+.08,rz:-v},"matte",!1)}o.add(C(Xa.width+.08,1.3,.04,.012),"#aeb5bf",{x:Xa.x,y:1.65,z:Gt.z0+.03},"metal",!1),o.add(C(Xa.width,1.2,.02),r?"#26303a":"#fcfcfa",{x:Xa.x,y:1.65,z:Gt.z0+.055},"satin",!1);let c=Array.from({length:8},(d,v)=>Kl(o,r,ii(v).x,ii(v).z));o.add(C(1.2,.85,.5,.02),a.wood,{x:-5,y:.42,z:3.9},"satin"),o.add(C(.3,.36,.26,.03),"#2b2e36",{x:-5.2,y:1.03,z:3.9},"metal");for(let d of[.1,.25])o.add(Dt(.045,.04,.1,14),"#fbfaf7",{x:-5+d,y:.9,z:3.9},"satin",!1);ji(o,r,5.4,3.9,!0),ji(o,r,5.5,-4),t.add(un(o,e));let h=new Ee({color:"#25252a",roughness:.5}),f=new he(.05,.3,.015).translate(0,.13,0),u=new he(.035,.45,.015).translate(0,.2,0),p=new kt(f,h),x=new kt(u,h);p.position.set(xi.x,xi.y,Gt.z0+.1),x.position.set(xi.x,xi.y,Gt.z0+.11),t.add(p,x);let M=c.map(d=>{let v=new Ee({color:"#0e1420",emissive:a.dim,emissiveIntensity:.3,roughness:.3}),A=new kt(C(.58,.34,.008),v);return A.userData.shared=!0,A.position.copy(d),t.add(A),v});for(let d=0;d<8;d+=1){let v=new kt(new he(1.2,1.1,1.5),new Se({visible:!1}));v.position.set(ii(d).x,.55,ii(d).z-.35),t.add(v),i.pickable(v,"route:schedules")}let m=[];return{frame:{min:{x:Gt.x0,y:0,z:Gt.z0},max:{x:Gt.x1,y:2.4,z:Gt.z1},polar:.98,azimuth:.62},lamps:[{x:-2.8,y:2.2,z:-1.6},{x:2.8,y:2.2,z:-1.6},{x:-2.8,y:2.2,z:1.6},{x:2.8,y:2.2,z:1.6}],floor:{grid:new ni([...Array.from({length:8},(d,v)=>({x0:ii(v).x-.6,x1:ii(v).x+.6,z0:ii(v).z-.35,z1:ii(v).z+.35})),{x0:-5.6,x1:-4.4,z0:3.65,z1:4.15}]),door:{x:5.2,z:4.2}},update({model:d,t:v}){m=d.officers;let A=m.flatMap((S,E)=>S.state==="off"?[]:[{id:S.id,name:S.title||v("places.duty.untitled"),state:S.state==="running"?"working":S.state==="failed"?"failed":S.state==="done"?"done":S.state==="soon"?"waiting":"idle",stateLabel:v(`places.duty.state.${S.state}`),look:Ni(`schedule:${S.id}`),place:S.state==="soon"?ay(E):ry(E),action:oy[S.state],...S.state==="failed"?{bubble:"!"}:S.state==="done"?{bubble:"\u2713"}:{},pick:"route:schedules"}]),b={};return m.forEach((S,E)=>{S.state==="off"&&(b[`off-${S.id}`]={at:{x:ii(E).x,y:1.3,z:ii(E).z},title:S.title||v("places.duty.untitled"),detail:v("places.duty.state.off"),pick:"route:schedules"})}),d.upcoming.slice(0,4).forEach((S,E)=>{let R=new Date(S.at),g=Number.isNaN(R.getTime())?S.at:R.toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});b[`next-${S.id}`]={at:{x:Xa.x,y:2.15-E*.28,z:Gt.z0+.1},title:g,detail:S.title,pick:"route:schedules"}}),m.length===0&&(b.empty={at:{x:0,y:1.3,z:0},title:v("places.duty.empty"),pick:"route:schedules"}),d.more>0&&(b.more={at:{x:4.6,y:1,z:3.2},title:v("places.duty.more",{count:d.more})}),{people:A,labels:b}},tick(d){let v=new Date;return x.rotation.z=-((v.getMinutes()+v.getSeconds()/60)/60)*Math.PI*2,p.rotation.z=-((v.getHours()%12+v.getMinutes()/60)/12)*Math.PI*2,M.forEach((A,b)=>{let S=m[b],E=S?.state==="running";A.emissive.set(E?r?"#3d7bd9":"#4b8fe6":S?.state==="failed"?"#8a2b24":a.dim),A.emissiveIntensity=E?.9+(s?0:Math.sin(d*7+b)*.08):S&&S.state!=="off"?.45:.15}),!1},dispose(){l.dispose();for(let d of[...t.children])Cn(d);h.dispose();for(let d of M)d.dispose();t.traverse(d=>{d instanceof kt&&d.material instanceof Se&&!d.material.visible&&d.material.dispose()})}}};var Oi=1.9,Pn=2.2,tr=.42,Vh=4,tc=.52,Gh=[2,1,3,0],Bi=i=>-4.6+i*2.3,_i=Gt.z0+tr/2+.04,Fe={x:Gt.x0+.24,z0:-2.6,z1:.6},si=[{x:-1.3,z:.9},{x:2.1,z:.9}],yi={x:3.9,z:3.3},nn={x:1.9,z:3.5},vi={x:5.3,z:1.6},Wh={pdf:"#b5523b",word:"#3d6fa5",sheet:"#4f8a5b",slides:"#e0a13a",web:"#7b5ea7",text:"#c06c84",image:"#2f4858",other:"#8a8d3b"},yf=i=>({x:Bi(i),z:_i+.85,face:{x:Bi(i),z:-9},sit:!1}),vf={x:Fe.x+.75,z:(Fe.z0+Fe.z1)/2,face:{x:-9,z:(Fe.z0+Fe.z1)/2},sit:!1},ly={x:si[0].x-.5,z:si[0].z-.72,face:{x:si[0].x-.5,z:5},sit:!0},cy={x:yi.x,z:yi.z-.75,face:{x:yi.x,z:6},sit:!0},hy={x:nn.x,z:nn.z-.65,face:{x:nn.x,z:6},sit:!1},uy={x:vi.x-.7,z:vi.z,face:{x:9,z:vi.z},sit:!1},bf=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Xn(r),l=Di("wood",r,Gt,3);t.add(l.mesh);let o=new ee;Xr(o,r,{wall:r?"#4a4f5f":"#efe6d8",low:r?"#3f4454":"#e2d5c2"});for(let z=0;z<5;z+=1){let X=Bi(z);for(let $ of[-1,1])o.add(C(.05,Pn,tr,.01),a.wood,{x:X+$*(Oi/2),y:Pn/2,z:_i},"satin");o.add(C(Oi,Pn,.03),a.woodLight,{x:X,y:Pn/2,z:_i-tr/2+.015},"matte",!1);for(let $=0;$<=Vh;$+=1)o.add(C(Oi,.035,tr,.008),a.wood,{x:X,y:.06+$*tc,z:_i},"satin");o.add(C(Oi+.1,.08,tr+.06,.02),a.wood,{x:X,y:Pn+.04,z:_i},"satin")}let c=Fe.z1-Fe.z0;for(let z of[Fe.z0,Fe.z1])o.add(C(.42,Pn,.05,.01),a.wood,{x:Fe.x,y:Pn/2,z},"satin");for(let z=0;z<=Vh;z+=1)o.add(C(.42,.035,c,.008),a.wood,{x:Fe.x,y:.06+z*tc,z:(Fe.z0+Fe.z1)/2},"satin");for(let z of si){o.add(C(2.4,.06,.95,.02),a.wood,{x:z.x,y:.72,z:z.z},"satin");for(let[X,$]of[[-1.1,-.38],[1.1,-.38],[-1.1,.38],[1.1,.38]])o.add(C(.07,.7,.07),a.woodLight,{x:z.x+X,y:.35,z:z.z+$},"satin");for(let X of[-.5,.5]){for(let $ of[-1,1]){let nt=z.z+$*.72;o.add(C(.42,.06,.4,.02),a.seat,{x:z.x+X,y:.46,z:nt},"matte"),o.add(C(.42,.42,.05,.02),a.wood,{x:z.x+X,y:.7,z:nt+$*.2},"satin");for(let[N,B]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]])o.add(C(.035,.44,.035),a.woodLight,{x:z.x+X+N,y:.22,z:nt+B},"satin",!1)}o.add(Dt(.06,.07,.02,12),"#b08d3c",{x:z.x+X,y:.76,z:z.z},"metal",!1),o.add(Dt(.012,.012,.26,6),"#b08d3c",{x:z.x+X,y:.88,z:z.z},"metal",!1),o.add(C(.3,.07,.12,.03),"#2f6b48",{x:z.x+X,y:1.02,z:z.z},r?"glow":"satin",!1)}}let h=Kl(o,r,yi.x,yi.z,1.8);o.add(C(.9,.05,.5,.01),a.metal,{x:nn.x,y:.75,z:nn.z},"metal"),o.add(C(.9,.05,.5,.01),a.metal,{x:nn.x,y:.35,z:nn.z},"metal");for(let[z,X]of[[-.42,-.22],[.42,-.22],[-.42,.22],[.42,.22]])o.add(C(.03,.75,.03),a.metal,{x:nn.x+z,y:.42,z:nn.z+X},"metal",!1),o.add(Dt(.04,.04,.03,10),"#2a2d35",{x:nn.x+z,y:.04,z:nn.z+X,rz:Math.PI/2},"satin",!1);o.add(C(.7,.9,.6,.03),r?"#c9ccd2":"#eef0f3",{x:vi.x,y:.45,z:vi.z},"satin"),o.add(C(.62,.04,.5,.01),"#3a3f4b",{x:vi.x,y:.92,z:vi.z},"satin",!1),ji(o,r,-5.4,4,!0),ji(o,r,5.5,-2.9),t.add(un(o,e));let f=430,u=new Ee({roughness:.8}),p=new ui(new he(1,1,1),u,f);p.castShadow=!0,p.count=0,t.add(p);let x=new Se({color:n.accent,toneMapped:!1}),M=new ui(new he(1,1,1),x,360);M.count=0,t.add(M);let m=new se;t.add(m);let d=new Ri("#ffd9a0",0,3,1.6);d.position.set(si[0].x-.5,1.2,si[0].z),t.add(d);let v=new Ee({color:"#0e1420",emissive:a.dim,emissiveIntensity:.4,roughness:.3}),A=new kt(C(.58,.34,.008),v);A.userData.shared=!0,A.position.copy(h),t.add(A);for(let z=0;z<5;z+=1){let X=new kt(new he(Oi,Pn,tr),new Se({visible:!1}));X.position.set(Bi(z),Pn/2,_i),t.add(X),i.pickable(X,"route:knowledge")}let b=new kt(new he(.42,Pn,c),new Se({visible:!1}));b.position.set(Fe.x,Pn/2,(Fe.z0+Fe.z1)/2),t.add(b),i.pickable(b,"route:workspace");let S=new _e,E=new $t,R=new Ye,g=new Dn,w=(z,X,$,nt,N,B,J,tt,ot=0)=>{R.setFromEuler(g.set(0,0,ot)),S.compose(new F(X,$,nt),R,new F(N,B,J)),p.setMatrixAt(z,S),p.setColorAt(z,E.set(tt))},T=z=>.045+Math.min(.06,Math.log2(1+z.size)*.008),P=z=>{let X=0,$=0;z.cases.forEach((B,J)=>{let tt=0,ot=Gh[0],Mt=Bi(J)-Oi/2+.08;for(let Et of B.books){let xt=T(Et);if(Mt+xt>Bi(J)+Oi/2-.06){if(tt+=1,tt>=Gh.length)break;ot=Gh[tt],Mt=Bi(J)-Oi/2+.08}let K=.36+Fh(Et.id)*.1,et=.08+ot*tc+K/2,mt=Et.cited?.08:0;w(X++,Mt+xt/2,et,_i+.02+mt,xt,K,.24,Wh[Et.kind]),Et.cited&&(S.compose(new F(Mt+xt/2,et+K/2+.03,_i+.14+mt),R.identity(),new F(Math.max(.012,xt*.4),.08,.01)),M.setMatrixAt($++,S)),Mt+=xt+.006}});let nt=Vh-1,N=Fe.z0+.06;for(let B of z.papers.books){if(N+.03>Fe.z1-.06&&(nt-=1,N=Fe.z0+.06,nt<0))break;w(X++,Fe.x+.04,.08+nt*tc+.15,N+.012,.25,.3,.024,Fh(B.id)>.5?"#e8e2d2":"#d9cdb4"),N+=.03}return z.cart.forEach((B,J)=>{let tt=B.state==="failed",ot=nn.x-.36+J%5*.17,Mt=J<5?.79:.39;w(X++,ot,Mt+(tt?.02:.13),nn.z,tt?.24:.05,tt?.04:.26,tt?.18:.2,tt?"#8a8f98":new $t(Wh[B.kind]).lerp(new $t("#ffffff"),.35).getStyle())}),p.count=X,M.count=$,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),M.instanceMatrix.needsUpdate=!0,$},D=!1,G=!1,U=0;return{frame:{min:{x:Gt.x0,y:0,z:Gt.z0},max:{x:Gt.x1,y:Pn+.2,z:Gt.z1},polar:.98,azimuth:.62},lamps:[{x:-2.3,y:2.2,z:-2.6},{x:2.3,y:2.2,z:-2.6},{x:.4,y:2,z:1},{x:3.9,y:1.9,z:3}],floor:{grid:new ni([...Array.from({length:5},(z,X)=>({x0:Bi(X)-Oi/2,x1:Bi(X)+Oi/2,z0:Gt.z0,z1:_i+tr/2})),{x0:Gt.x0,x1:Fe.x+.21,z0:Fe.z0,z1:Fe.z1},...si.map(z=>({x0:z.x-1.2,x1:z.x+1.2,z0:z.z-.48,z1:z.z+.48})),{x0:yi.x-.9,x1:yi.x+.9,z0:yi.z-.35,z1:yi.z+.35},{x0:nn.x-.45,x1:nn.x+.45,z0:nn.z-.25,z1:nn.z+.25},{x0:vi.x-.35,x1:vi.x+.35,z0:vi.z-.3,z1:vi.z+.3}]),door:{x:5.4,z:4.2}},update({model:z,t:X,lead:$,visitors:nt=[]}){P(z);let N=[],{librarian:B}=z,J=z.cases.findIndex(xt=>xt.id===B.caseId),tt=B.state==="searching"?yf(Math.max(0,J)):B.state==="papers"?vf:B.state==="reading"?ly:B.state==="adding"?hy:cy;N.push({id:"librarian",name:$,state:B.state==="idle"?"idle":"working",stateLabel:X(`places.library.librarian.${B.state}`),look:Ni("lead"),place:tt,action:B.state==="searching"||B.state==="papers"?"read":B.state==="reading"?"paper":B.state==="adding"?"operate":"rest",pick:"agent"}),z.clerk&&N.push({id:"clerk",name:X("places.library.clerk"),state:"working",stateLabel:X("places.library.reading",{count:z.cart.filter(xt=>xt.state!=="failed").length}),look:Ni("teacher"),place:uy,action:"operate",pick:"route:knowledge"});let Mt=[...Array.from({length:5},(xt,K)=>[yf(K),"read"]),[vf,"read"],...[-.5,.5].map(xt=>[{x:si[1].x+xt,z:si[1].z-.72,face:{x:si[1].x+xt,z:5},sit:!0},"paper"])].filter(([xt])=>xt.x!==tt.x||xt.z!==tt.z);if(nt.slice(0,Mt.length).forEach((xt,K)=>{let[et,mt]=Mt[K];N.push({id:xt.id,name:xt.name,state:"working",stateLabel:xt.stateLabel,look:xt.look,place:et,action:mt,pick:xt.pick})}),D=B.state==="reading",G=B.state!=="idle",U!==(D?Math.min(6,B.cited):0)){U=D?Math.min(6,B.cited):0;for(let K of[...m.children])K.removeFromParent(),Cn(K);let xt=new ee;for(let K=0;K<U;K+=1)xt.add(C(.24,.05,.3,.008),Object.values(Wh)[K%8],{x:si[0].x-.05,y:.775+K*.052,z:si[0].z-.1,ry:K%3*.12},"matte");U>0&&m.add(un(xt,e))}let Et={};if(z.cases.forEach((xt,K)=>{Et[`case-${xt.id}`]={at:{x:Bi(K),y:Pn+.25,z:_i},title:xt.name,detail:X("places.library.documents",{count:xt.total}),...B.caseId===xt.id&&B.state!=="idle"?{tone:"busy"}:{},pick:"route:knowledge"}}),z.cases.length===0&&(Et.empty={at:{x:0,y:Pn+.25,z:_i},title:X("places.library.empty"),pick:"route:knowledge"}),z.papers.total>0&&(Et.papers={at:{x:Fe.x,y:Pn+.25,z:(Fe.z0+Fe.z1)/2},title:X("places.library.papers"),detail:X("places.library.paperCount",{count:z.papers.total}),pick:"route:workspace"}),z.cart.length>0){let xt=z.cart.filter(K=>K.state==="failed").length;Et.cart={at:{x:nn.x,y:1.1,z:nn.z},title:X("places.library.cart"),detail:xt>0?X("places.library.failed",{count:xt}):X("places.library.reading",{count:z.cart.length}),tone:xt>0?"alert":"busy",pick:"route:knowledge"}}return z.enabled||(Et.off={at:{x:yi.x,y:1.4,z:yi.z},title:X("places.library.off"),tone:"alert",pick:"route:knowledge"}),{people:N,labels:Et}},tick(z){return d.intensity+=((D?r?5:2:0)-d.intensity)*(s?1:.08),v.emissive.set(G?r?"#3d7bd9":"#4b8fe6":a.dim),v.emissiveIntensity=G?.9+(s?0:Math.sin(z*5)*.08):.35,!1},dispose(){l.dispose();for(let z of[...t.children])z!==p&&z!==M&&Cn(z);p.geometry.dispose(),M.geometry.dispose(),u.dispose(),x.dispose(),v.dispose(),d.dispose(),t.traverse(z=>{z instanceof kt&&z.material instanceof Se&&!z.material.visible&&z.material.dispose()})}}};var Kr={x0:-3.5,x1:4.1,z0:-2.7,z1:3.9},ec=4,nc=.24,Cs=.36,qa=.26,Ve={x:-4.85,z:-3.55},Sn={x:4.9,z:-3.55},Rs={x:5.2,z:4.2},Xh=4.6,fy={code:"#5b7db1",web:"#7b5ea7",doc:"#e3dccb",data:"#4f8a5b",config:"#9aa1ab",asset:"#c06c84",other:"#b8a48c"},qh={x:Ve.x+1.35,z:Ve.z+.5,face:{x:0,z:2},sit:!1};function py(i){let t=i>ec?2:1,e=Math.min(ec,Math.max(1,i)),n=(Kr.x1-Kr.x0-nc*(e-1))/e,s=(Kr.z1-Kr.z0-nc*(t-1))/t;return Array.from({length:i},(r,a)=>{let l=a%ec,o=Math.floor(a/ec),c=Kr.x0+l*(n+nc),h=Kr.z0+o*(s+nc);return{x0:c,x1:c+n,z0:h,z1:h+s,columns:Math.max(1,Math.floor((n-.1)/Cs))}})}var Mf=i=>{let{root:t,finishes:e,options:n,still:s}=i,r=n.dark,a=Xn(r),l=Di("dirt",r,Gt,3);t.add(l.mesh);let o=new ee;o.add(C(Gt.x1-Gt.x0+.1,.12,Gt.z1-Gt.z0+.1),a.skirt,{y:-.3},"matte",!1);let c=r?"#8a93a3":"#9aa1ab";for(let tt=Gt.x0;tt<=Gt.x1+.01;tt+=1.2)o.add(Dt(.04,.04,1.3,8),c,{x:tt,y:.65,z:Gt.z0+.05},"metal");for(let tt=Gt.z0;tt<=Gt.z1+.01;tt+=1.2)o.add(Dt(.04,.04,1.3,8),c,{x:Gt.x0+.05,y:.65,z:tt},"metal");o.add(C(Gt.x1-Gt.x0,1.1,.02),r?"#3c4c5e":"#7d97b0",{y:.65,z:Gt.z0+.05},"glass",!1),o.add(C(.02,1.1,Gt.z1-Gt.z0),r?"#3c4c5e":"#7d97b0",{x:Gt.x0+.05,y:.65},"glass",!1);let h=r?"#c9a43a":"#e8c547";o.add(C(2.1,1.25,1.2,.03),h,{x:Ve.x,y:.8,z:Ve.z},"satin"),o.add(C(2.2,.08,1.3,.02),a.trim,{x:Ve.x,y:1.46,z:Ve.z},"satin");for(let tt of[-.85,.85])o.add(C(.3,.18,1),"#7a7a7a",{x:Ve.x+tt,y:.09,z:Ve.z},"matte");o.add(C(.7,.45,.02),a.sky,{x:Ve.x-.35,y:.95,z:Ve.z+.61},"glow",!1),o.add(C(.4,.95,.02),"#5d6470",{x:Ve.x+.6,y:.66,z:Ve.z+.61},"satin",!1),o.add(C(.5,.08,.3),"#7a7a7a",{x:Ve.x+.6,y:.1,z:Ve.z+.78},"matte"),o.add(C(.9,.3,.9,.02),"#7a7a7a",{x:Sn.x,y:.15,z:Sn.z},"matte");for(let tt=.3;tt<Xh;tt+=.45){for(let[ot,Mt]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])o.add(C(.04,.46,.04),"#e0a13a",{x:Sn.x+ot,y:tt+.22,z:Sn.z+Mt},"metal",!1);o.add(C(.4,.03,.4),"#e0a13a",{x:Sn.x,y:tt,z:Sn.z},"metal",!1)}t.add(un(o,e));let f=new se;f.position.set(Sn.x,Xh,Sn.z);let u=new ee;u.add(C(7.2,.18,.22),"#e0a13a",{x:-2.8},"metal"),u.add(C(1.4,.3,.5,.03),"#6b7280",{x:1.2,y:-.1},"metal"),u.add(C(.7,.55,.55,.03),r?"#c9ccd2":"#eef0f3",{x:.2,y:-.4},"satin"),f.add(un(u,e));let p=new se,x=new ee;x.add(Dt(.008,.008,1,4),"#2a2d35",{y:-.5},"metal",!1),p.add(un(x,e)),f.add(p);let M=new se,m=new ee;m.add(C(.1,.12,.1,.02),"#2a2d35",{},"metal"),M.add(un(m,e)),f.add(M),t.add(f);let d=240,v=new Ee({roughness:.7}),A=new ui(new he(1,1,1).translate(0,.5,0),v,d);A.castShadow=!0,A.receiveShadow=!0,A.count=0,t.add(A);let b=new Ee({color:"#f08a24",transparent:!0,opacity:.38,roughness:.6,depthWrite:!1}),S=new ui(new he(1,1,1).translate(0,.5,0),b,d);S.count=0,t.add(S);let E=new se;t.add(E);let R=new se;t.add(R);let g=new Se({color:"#ff3b30",toneMapped:!1}),w=new kt(C(.12,.12,.12,.03),g);w.userData.shared=!0,w.position.set(Ve.x-.85,1.6,Ve.z+.4),t.add(w);let T=[];i.pickable(A,tt=>T[tt]?`file:${T[tt].path}`:void 0);let P=new kt(new he(2.1,1.5,1.2),new Se({visible:!1}));P.position.set(Ve.x,.8,Ve.z),t.add(P),i.pickable(P,"route:changes");let D=new _e,G=new $t,U=new Map,z=null,X=.4,$=!1,nt="",N="",B=tt=>{let ot=py(Math.min(8,tt.districts.length)),Mt=ot.map(et=>`${et.x0.toFixed(2)},${et.z0.toFixed(2)}`).join("|");if(Mt!==nt){nt=Mt;for(let mt of[...E.children])mt.removeFromParent(),Cn(mt);let et=new ee;for(let mt of ot)et.add(C(mt.x1-mt.x0,.04,mt.z1-mt.z0,.01),r?"#4a4f5a":"#d6d2c8",{x:(mt.x0+mt.x1)/2,y:.02,z:(mt.z0+mt.z1)/2},"matte",!1);ot.length>0&&E.add(un(et,e))}let Et=0,xt=0;T=[],U.clear(),z=null;let K={};return tt.districts.forEach((et,mt)=>{let Pt=ot[mt];if(!Pt)return;let wt=Math.max(1,Math.floor((Pt.z1-Pt.z0-.1)/Cs)),qt=Math.min(Pt.columns,Math.max(1,Math.ceil(et.buildings.length/wt),Math.ceil(Math.sqrt(et.buildings.length*(Pt.x1-Pt.x0)/(Pt.z1-Pt.z0))))),Me=Math.min(wt,Math.ceil(et.buildings.length/qt)),Jt=Pt.x0+(Pt.x1-Pt.x0-qt*Cs)/2,te=Pt.z0+(Pt.z1-Pt.z0-Me*Cs)/2;et.buildings.forEach((ne,jt)=>{let ye=jt%qt,De=Math.floor(jt/qt),ze=Jt+Cs/2+ye*Cs,me=te+Cs/2+De*Cs;if(me+qa/2>Pt.z1||Et>=d)return;let ve=.12+ne.height*1.5;D.compose(new F(ze,.04,me),new Ye,new F(qa,ve,qa)),A.setMatrixAt(Et,D),A.setColorAt(Et,G.set(ne.editing?n.accent:fy[ne.kind])),T[Et]=ne,Et+=1,U.set(ne.path,new F(ze,ve,me)),ne.editing&&(z=new F(ze,ve,me)),(ne.changed||ne.conflict||ne.editing)&&(D.compose(new F(ze,.04,me),new Ye,new F(qa+.07,ve+.12,qa+.07)),S.setMatrixAt(xt,D),S.setColorAt(xt,G.set(ne.conflict?"#e5534b":"#ffffff")),xt+=1)}),K[`district-${et.name}`]={at:{x:(Pt.x0+Pt.x1)/2,y:.5,z:Pt.z1},title:et.name==="."?tt.folder??".":et.name,detail:String(et.total)}}),A.count=Et,S.count=xt,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),K},J=tt=>{if(R.children.length===tt)return;for(let Mt of[...R.children])Mt.removeFromParent(),Cn(Mt);let ot=new ee;for(let Mt=0;Mt<tt;Mt+=1){let Et=Rs.z-.9-Mt*1.25;ot.add(C(.75,.6,1,.04),"#f2f2f2",{x:Rs.x,y:.45,z:Et},"satin"),ot.add(C(.7,.5,.42,.05),"#3f88c5",{x:Rs.x,y:.4,z:Et+.72},"satin"),ot.add(C(.6,.18,.02),a.sky,{x:Rs.x,y:.52,z:Et+.94},"glow",!1);for(let[xt,K]of[[-.38,-.3],[.38,-.3],[-.38,.7],[.38,.7]])ot.add(Dt(.12,.12,.08,12),"#1d2027",{x:Rs.x+xt,y:.12,z:Et+K,rz:Math.PI/2},"satin")}tt>0&&R.add(un(ot,e))};return{frame:{min:{x:Gt.x0,y:0,z:Gt.z0},max:{x:Gt.x1,y:2.2,z:Gt.z1},polar:.92,azimuth:.62},lamps:[{x:-4.5,y:3,z:-3,colour:"#fff1d6"},{x:2,y:3,z:-3.6,colour:"#fff1d6"},{x:.5,y:3,z:2.5,colour:"#fff1d6"}],floor:{grid:new ni([{x0:Ve.x-1.05,x1:Ve.x+1.05,z0:Ve.z-.6,z1:Ve.z+.6},{x0:Sn.x-.45,x1:Sn.x+.45,z0:Sn.z-.45,z1:Sn.z+.45}]),door:Rs},update({model:tt,t:ot,lead:Mt,visitors:Et=[]}){N=ot("places.site.uncommitted");let xt=B(tt);J(Math.min(3,tt.ahead)),$=tt.checks.failed.length>0;let K=z,et=K&&tt.worker.state==="editing"?{x:K.x-.32,z:K.z+.32,face:{x:K.x,z:K.z},sit:!1}:qh,mt=[{id:"worker",name:Mt,state:tt.worker.state==="idle"?"idle":"working",stateLabel:ot(`places.site.worker.${tt.worker.state}`),look:{...Ni("lead"),accessory:"helmet"},place:et,action:tt.worker.state==="editing"||tt.worker.state==="testing"?"operate":tt.worker.state==="reading"?"paper":tt.worker.state==="thinking"?"think":"rest",pick:"agent"}],Pt=[...U.values()];return Et.forEach((wt,qt)=>{let Me=Pt.length>0?Pt[(qt*7+3)%Pt.length]:new F(qh.x+.6*(qt+1),0,qh.z+.4);mt.push({id:wt.id,name:wt.name,state:"working",stateLabel:wt.stateLabel,look:{...wt.look,accessory:"helmet"},place:{x:Me.x+.3,z:Me.z+.3,face:{x:Me.x,z:Me.z},sit:!1},action:"operate",pick:wt.pick})}),xt.office={at:{x:Ve.x,y:1.75,z:Ve.z},title:tt.branch??ot("places.site.noGit"),detail:tt.checks.running?ot("places.site.checking"):tt.checks.failed.length>0?ot("places.site.checksFailed",{names:tt.checks.failed.slice(0,3).join(", ")}):tt.changed>0?ot("places.site.changed",{count:tt.changed}):ot("places.site.clean"),...tt.checks.failed.length>0?{tone:"alert"}:tt.checks.running||tt.worker.state!=="idle"?{tone:"busy"}:{},pick:"route:changes"},tt.ahead>0&&(xt.gate={at:{x:Rs.x,y:1,z:Rs.z-1.2},title:ot("places.site.unpushed",{count:tt.ahead}),pick:"route:changes"}),tt.files===0&&(xt.empty={at:{x:.3,y:.6,z:.6},title:ot("places.site.empty")}),{people:mt,labels:xt}},tick(tt,ot){let Mt=z,xt=(Mt?Math.atan2(-(Mt.z-Sn.z),Mt.x-Sn.x)+Math.PI:.4)-X;xt=Math.atan2(Math.sin(xt),Math.cos(xt));let K=Math.abs(xt)>.002;X+=s?xt:xt*Math.min(1,ot*1.5),f.rotation.y=X;let et=Mt?Math.min(6.5,Math.hypot(Mt.x-Sn.x,Mt.z-Sn.z)):3,mt=Math.max(.3,Mt?Xh-Mt.y-.4:1.8);return p.position.set(-et,0,0),p.scale.set(1,mt,1),M.position.set(-et,-mt-.06,0),g.color.set($?s||Math.sin(tt*6)>0?"#ff3b30":"#5a1a16":"#3a3f4b"),K},hover(tt){if(!tt.startsWith("file:"))return null;let ot=tt.slice(5),Mt=U.get(ot),Et=T.find(xt=>xt.path===ot);return Mt&&Et?{at:{x:Mt.x,y:Mt.y+.15,z:Mt.z},title:ot,...Et.changed?{detail:N,tone:"busy"}:{}}:null},dispose(){l.dispose();for(let tt of[...t.children])tt!==A&&tt!==S&&Cn(tt);A.geometry.dispose(),S.geometry.dispose(),v.dispose(),b.dispose(),g.dispose(),P.material.dispose()}}};var Sf={type:"change"},Zh={type:"start"},wf={type:"end"},ic=new Hs,Ef=new Vn,my=Math.cos(70*cn.DEG2RAD),sn=new F,Fn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yh=1e-6,Jr=class extends Ra{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ys.ROTATE,MIDDLE:ys.DOLLY,RIGHT:ys.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Ye,this._lastTargetPosition=new F,this._quat=new Ye().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nn,this._sphericalDelta=new Nn,this._scale=1,this._panOffset=new F,this._rotateStart=new Xt,this._rotateEnd=new Xt,this._rotateDelta=new Xt,this._panStart=new Xt,this._panEnd=new Xt,this._panDelta=new Xt,this._dollyStart=new Xt,this._dollyEnd=new Xt,this._dollyDelta=new Xt,this._dollyDirection=new F,this._mouse=new Xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xy.bind(this),this._onPointerDown=gy.bind(this),this._onPointerUp=_y.bind(this),this._onContextMenu=wy.bind(this),this._onMouseWheel=by.bind(this),this._onKeyDown=My.bind(this),this._onTouchStart=Sy.bind(this),this._onTouchMove=Ey.bind(this),this._onMouseDown=yy.bind(this),this._onMouseMove=vy.bind(this),this._interceptControlDown=Ty.bind(this),this._interceptControlUp=Ay.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Sf),this.update(),this.state=Pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;sn.copy(e).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Fn:n>Math.PI&&(n-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=sn.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ic.origin.copy(this.object.position),ic.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ic.direction))<my?this.object.lookAt(this.target):(Ef.setFromNormalAndCoplanarPoint(this.object.up,this.target),ic.intersectPlane(Ef,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yh||this._lastTargetPosition.distanceToSquared(this.target)>Yh?(this.dispatchEvent(Sf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fn/60*this.autoRotateSpeed*t:Fn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){sn.setFromMatrixColumn(e,0),sn.multiplyScalar(-t),this._panOffset.add(sn)}_panUp(t,e){this.screenSpacePanning===!0?sn.setFromMatrixColumn(e,1):(sn.setFromMatrixColumn(e,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(t),this._panOffset.add(sn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function gy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function xy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _y(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wf),this.state=Pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function yy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case ys.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case ys.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Zh)}function vy(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function by(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(Zh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(wf))}function My(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Zh)}function Ey(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function wy(i){this.enabled!==!1&&i.preventDefault()}function Ty(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ay(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ry=1.35,Cy=8,In=.5,Tf=.2;function Ya(i,t){return`#${new $t(i).offsetHSL(0,0,t).getHexString()}`}var jr=class{constructor(t,e,n,s,r){ae(this,"root",new se);ae(this,"id");ae(this,"position");ae(this,"heading",0);ae(this,"path",[]);ae(this,"place",null);ae(this,"doing","rest");ae(this,"changedAt",0);ae(this,"settledAt",0);ae(this,"sit",0);ae(this,"stride",0);ae(this,"moving",!1);ae(this,"blinkAt");ae(this,"cheerUntil",0);ae(this,"body",new se);ae(this,"head",new se);ae(this,"eyes");ae(this,"legs");ae(this,"arms");ae(this,"book");ae(this,"cup");ae(this,"marker");ae(this,"paper");ae(this,"pages");ae(this,"geometries",[]);ae(this,"finishes");ae(this,"phase");this.id=t,this.finishes=r,this.position={...n},this.phase=t.length*1.7%(Math.PI*2),this.blinkAt=1+Math.random()*3;let a="#2a2a2e";this.legs=[-.085,.085].map(M=>{let m=this.limb(.24,.2,d=>d.add(C(.13,.25,.13,.035),e.pants,{y:-.12}),d=>{d.add(C(.12,.2,.12,.03),e.pants,{y:-.1}),d.add(C(.135,.065,.21,.03),a,{y:-.225,z:.035}),d.add(C(.13,.015,.2,.006),"#e8e4dc",{y:-.255,z:.035})});return m.upper.position.set(M,In,0),this.body.add(m.upper),m});let l=new ee;l.add(C(.36,.42,.22,.06),e.shirt,{y:In+.21}),l.add(C(.37,.05,.23,.02),Ya(e.pants,-.08),{y:In+.02}),l.add(C(.05,.035,.01),"#c9a24a",{y:In+.02,z:.116}),l.add(C(.2,.05,.16,.02),Ya(e.shirt,.08),{y:In+.41}),l.add(Dt(.055,.06,.06,10),e.skin,{y:In+.45}),e.accessory==="tie"?(l.add(C(.07,.04,.02),"#9e2b25",{y:In+.37,z:.115}),l.add(C(.06,.22,.02,.008),"#9e2b25",{y:In+.24,z:.115})):e.accessory==="scarf"?(l.add(en(.15,.045,Math.PI*2,8,16),"#e8c547",{y:In+.43,rx:Math.PI/2}),l.add(C(.07,.16,.03,.012),"#e8c547",{y:In+.33,z:.12,x:.07})):e.accessory==="badge"&&(l.add(C(.08,.09,.02,.008),s,{y:In+.32,z:.115,x:-.09}),l.add(C(.05,.012,.022),"#ffffff",{y:In+.33,z:.116,x:-.09})),this.body.add(this.meshOf(l)),this.arms=[-.235,.235].map(M=>{let m=this.limb(.19,.16,d=>d.add(C(.1,.2,.1,.03),e.shirt,{y:-.095}),d=>{d.add(C(.092,.16,.092,.028),e.shirt,{y:-.08}),d.add(C(.096,.025,.096,.01),Ya(e.shirt,-.06),{y:-.15}),d.add(C(.095,.09,.095,.035),e.skin,{y:-.205})});return m.end.position.y=-.205,m.upper.position.set(M,In+.38,0),this.body.add(m.upper),m}),this.head.position.y=In+.42+.2;let o=new ee;o.add(C(.38,.36,.36,.08),e.skin);for(let M of[-1,1])o.add(C(.04,.08,.07,.02),e.skin,{x:M*.195,y:-.01});o.add(C(.05,.05,.04,.018),Ya(e.skin,-.06),{y:-.03,z:.18}),o.add(C(.09,.022,.02,.008),"#a5574b",{y:-.1,z:.175});for(let M of[-1,1])o.add(C(.055,.03,.01,.01),"#f08f8f",{x:M*.12,y:-.06,z:.181});this.addHair(o,e),this.addHeadwear(o,e),this.head.add(this.meshOf(o));let c=new ee;for(let M of[-1,1])c.add(C(.05,.07,.02,.012),"#1d1d22",{x:M*.08}),c.add(C(.016,.018,.005),"#ffffff",{x:M*.08+.01,y:.016,z:.011});this.eyes=this.meshOf(c,!1),this.eyes.position.set(0,.02,.18),this.head.add(this.eyes),this.body.add(this.head);let h=new ee;h.add(C(.22,.28,.05,.01),"#b5523b"),h.add(C(.2,.26,.052),"#f3efe7",{x:.012}),this.book=this.meshOf(h),this.book.position.set(0,.62,.24),this.book.visible=!1,this.body.add(this.book);let f=new ee;f.add(Dt(.038,.034,.09,12),"#ffffff"),f.add(en(.024,.007,Math.PI*2,6,10),"#ffffff",{x:.04}),this.cup=this.meshOf(f),this.cup.position.set(0,-.06,.06),this.cup.visible=!1,this.arms[1].end.add(this.cup);let u=new ee;u.add(Dt(.014,.014,.15,8),s,{rx:Math.PI/2}),u.add(mi(.014,.03,8),"#1d1d22",{z:.09,rx:Math.PI/2}),this.marker=this.meshOf(u),this.marker.position.set(0,-.05,.08),this.marker.visible=!1,this.arms[1].end.add(this.marker);let p=new ee;p.add(C(.21,.29,.006),"#fbfaf6");for(let M=0;M<6;M+=1)p.add(C(.15-M%3*.02,.012,.002),"#9aa1ab",{y:.1-M*.035,z:.004});this.paper=this.meshOf(p,!1),this.paper.position.set(0,.64,.25),this.paper.rotation.x=-.35,this.paper.visible=!1,this.body.add(this.paper);let x=new ee;for(let M=0;M<4;M+=1)x.add(C(.21,.007,.29),"#fbfaf6",{y:M*.008,ry:M%2*.05});this.pages=this.meshOf(x),this.pages.position.set(0,.6,.27),this.pages.visible=!1,this.body.add(this.pages),this.root.add(this.body),this.root.position.set(n.x,0,n.z),this.root.userData.personId=t,this.root.traverse(M=>{M.userData.personId=t})}meshOf(t,e=!0){let[n]=t.build(),s=n.geometry;this.geometries.push(s);let r=new kt(s,this.finishes.matte);return r.castShadow=e,r}limb(t,e,n,s){let r=new se,a=new ee;n(a),r.add(this.meshOf(a));let l=new se;l.position.y=-t;let o=new ee;s(o),l.add(this.meshOf(o));let c=new se;return c.position.y=-e,l.add(c),r.add(l),{upper:r,lower:l,end:c}}addHair(t,e){let n=e.hair;if(e.hairStyle==="bald"){for(let s of[-1,1])t.add(C(.03,.12,.26,.012),n,{x:s*.19,y:.02,z:-.04});return}t.add(C(.4,.11,.38,.05),n,{y:.17}),t.add(C(.4,.22,.07,.03),n,{y:.07,z:-.165});for(let s of[-1,1])t.add(C(.03,.12,.2,.012),n,{x:s*.195,y:.1,z:-.05});if(e.hairStyle==="short"&&t.add(C(.3,.06,.05,.02),n,{y:.15,z:.17,rx:.3}),e.hairStyle==="long"&&(t.add(C(.42,.44,.09,.03),n,{y:-.03,z:-.175}),t.add(C(.36,.06,.05,.02),n,{y:.15,z:.17,rx:.2})),e.hairStyle==="bun"&&t.add(ge(.09,12,10),n,{y:.27,z:-.12}),e.hairStyle==="spiky")for(let[s,r,a]of[[-.11,.06,-.3],[.02,-.06,0],[.12,.08,.3],[-.02,.14,.15],[.08,-.12,.2]])t.add(mi(.065,.14,5),n,{x:s,y:.28,z:r,rz:a})}addHeadwear(t,e){let n="#1d1d22",s=e.accessory;if(s==="glasses"){for(let r of[-1,1])t.add(en(.042,.009,Math.PI*2,6,16),n,{x:r*.08,y:.02,z:.19});t.add(C(.05,.012,.012),n,{y:.03,z:.19})}else if(s==="headset"){t.add(en(.21,.018,Math.PI,6,16),n,{y:.06});for(let r of[-1,1])t.add(C(.05,.11,.11,.025),n,{x:r*.2});t.add(C(.02,.02,.15,.008),n,{x:.2,y:-.08,z:.08,ry:.4}),t.add(ge(.022,8,6),"#38c98f",{x:.17,y:-.09,z:.15})}else s==="cap"?(t.add(C(.41,.11,.39,.05),e.shirt,{y:.21}),t.add(C(.36,.025,.17,.01),e.shirt,{y:.17,z:.24}),t.add(ge(.025,8,6),Ya(e.shirt,.15),{y:.27})):s==="helmet"&&(t.add(ge(.245,16,10),"#f2c230",{y:.12,sy:.75}),t.add(C(.5,.025,.5,.01),"#f2c230",{y:.1}))}get action(){return this.doing}set action(t){t!==this.doing&&(this.doing=t,this.changedAt=performance.now()/1e3)}goTo(t,e){this.place=t,this.path=e}get walking(){return this.moving}get seated(){return this.sit>.5}cheer(t){this.cheerUntil=t+1.4}get top(){return In+.84+.12-this.sit*Tf}update(t,e,n){let s=this.moving;if(this.moving=!1,this.path.length>0){let o=this.path[0],c=o.x-this.position.x,h=o.z-this.position.z,f=Math.hypot(c,h),u=n?f:Ry*t;f<=u||f<.01?(this.position.x=o.x,this.position.z=o.z,this.path.shift()):(this.position.x+=c/f*u,this.position.z+=h/f*u,this.turnToward(Math.atan2(c,h),t,n)),this.moving=this.path.length>0||f>u}s&&!this.moving&&(this.settledAt=e);let r=!this.moving&&this.place!==null;r&&this.place&&this.turnToward(Math.atan2(this.place.face.x-this.position.x,this.place.face.z-this.position.z),t,n);let a=r&&!!this.place?.sit&&!this.moving,l=n?1:1-Math.exp(-t*8);this.sit+=((a?1:0)-this.sit)*l,this.root.position.set(this.position.x,0,this.position.z),this.root.rotation.y=this.heading,this.pose(t,e,n)}turnToward(t,e,n){let s=t-this.heading;s=Math.atan2(Math.sin(s),Math.cos(s)),this.heading+=n?s:s*Math.min(1,e*Cy)}pose(t,e,n){let[s,r]=this.legs,[a,l]=this.arms,o=e+this.phase;this.moving&&!n&&(this.stride+=t*9);let c=this.moving&&!n?Math.sin(this.stride):0,h=this.sit;s.upper.rotation.x=c*.55*(1-h)-Math.PI/2*h,r.upper.rotation.x=-c*.55*(1-h)-Math.PI/2*h,s.lower.rotation.x=Math.max(0,-c)*.6*(1-h)+Math.PI/2*h,r.lower.rotation.x=Math.max(0,c)*.6*(1-h)+Math.PI/2*h;let f=n||this.moving?0:Math.sin(o*1.6)*.004;this.body.position.y=-Tf*h+(this.moving&&!n?Math.abs(Math.cos(this.stride))*.03:f),this.body.rotation.x=0;let u={x:-c*.5,z:-.06,elbow:-.15},p={x:c*.5,z:.06,elbow:-.15},x=0,M=0;this.book.visible=!1,this.cup.visible=!1,this.marker.visible=!1,this.paper.visible=!1,this.pages.visible=!1;let m=this.moving&&this.action!=="carry"?"walk":this.action,d=e-Math.max(this.settledAt,this.changedAt);if(e<this.cheerUntil&&!n){let b=Math.sin((this.cheerUntil-e)/1.4*Math.PI);u={x:0,z:-2.6,elbow:-.2},p={x:0,z:2.6,elbow:-.2},this.body.position.y+=b*.12}else if(m==="type"){let b=n?0:Math.sin(o*18)*.08;u={x:-1.05+b,z:.1,elbow:-.55},p={x:-1.05-b,z:-.1,elbow:-.55},x=.12+(n?0:Math.sin(o*2.1)*.03)}else if(m==="read"&&h<.5&&d<1.3&&!n){let b=Math.sin(Math.min(1,d/1.3)*Math.PI);p={x:-2.4*b,z:-.12,elbow:-.25},u={x:-.2,z:.08,elbow:-.3},x=-.18*b}else if(m==="read")u={x:-.95,z:.2,elbow:-.9},p={x:-.95,z:-.2,elbow:-.9},x=.3,this.book.visible=!0;else if(m==="browse"){let b=n?0:Math.max(0,Math.sin(o*.7))**8*.12;p={x:-1-b,z:-.2,elbow:-.55+b},u={x:-.8,z:.16,elbow:-.75},x=.1+(n?0:Math.sin(o*.45)*.04),M=n?0:Math.sin(o*.6)*.12}else if(m==="paper")u={x:-1,z:.16,elbow:-.85},p={x:-1,z:-.16,elbow:-.85},x=.26+(n?0:Math.sin(o*.5)*.04),this.paper.visible=!0;else if(m==="gaze")u={x:.45,z:.12,elbow:-.6},p={x:.45,z:-.12,elbow:-.6},x=-.1,M=n?0:Math.sin(o*.35)*.22;else if(m==="carry")u={x:-.75,z:.12,elbow:-.75},p={x:-.75,z:-.12,elbow:-.75},x=.12,this.pages.visible=!0;else if(m==="think")p={x:-1.6,z:-.35,elbow:-1.9},u={x:-.3,z:.25,elbow:-1.2},x=-.12,M=n?0:Math.sin(o*.9)*.15;else if(m==="write")p={x:-2.3+(n?0:Math.sin(o*3)*.15),z:-.2+(n?0:Math.cos(o*2.3)*.2),elbow:-.3},this.marker.visible=!0,M=n?0:Math.sin(o*1.1)*.12;else if(m==="talk")p={x:-.9+(n?0:Math.sin(o*2.6)*.25),z:-.15,elbow:-.9},u={x:-.4,z:.1,elbow:-.6},x=n?0:Math.sin(o*3.2)*.07,M=n?0:Math.sin(o*.7)*.25;else if(m==="raise")p={x:0,z:2.75+(n?0:Math.sin(o*6)*.18),elbow:-.25},x=-.1;else if(m==="slump")x=.45,u={x:.05,z:.04,elbow:0},p={x:.05,z:-.04,elbow:0};else if(m==="sip"){let b=n?0:Math.max(0,Math.sin(o*.8));p={x:-.5-b*1.2,z:-.15,elbow:-.6-b*1.4},this.cup.visible=!0}else if(m==="operate"){let b=n?0:Math.sin(o*12)*.1;u={x:-1.2+b,z:.12,elbow:-.4},p={x:-1.2-b,z:-.12,elbow:-.4},x=.05}else m==="rest"&&h>.5&&(u={x:-.5,z:.1,elbow:-.6},p={x:-.5,z:-.1,elbow:-.6});let A=n?1:1-Math.exp(-t*10);for(let[b,S]of[[a,u],[l,p]])b.upper.rotation.x+=(S.x-b.upper.rotation.x)*A,b.upper.rotation.z+=(S.z-b.upper.rotation.z)*A,b.lower.rotation.x+=(S.elbow-b.lower.rotation.x)*A;this.head.rotation.x+=(x-this.head.rotation.x)*A,this.head.rotation.y+=(M-this.head.rotation.y)*A,!n&&e>this.blinkAt&&(this.blinkAt=e+2.5+Math.random()*3.5),this.eyes.scale.y=!n&&e>this.blinkAt-.12?.15:1}dispose(){this.root.removeFromParent();for(let t of this.geometries)t.dispose()}};function Cf(i){return i&&/deepseek/i.test(i)?"whale":"small"}var Ps={x:(Fi.x0+Fi.x1)/2,z:(Fi.z0+Fi.z1)/2},ki=Fi.x1-Fi.x0,bi=Fi.z1-Fi.z0,es=.5,er=.62,Pf=1.4,If=es+.04,ac=es+er-.04,Af={whale:ac-.165*Pf,small:es+.28},Rf=6.5,Py=1.9,$h=30,Iy=2.3;function Lf(i,t){let e=t?"#4e3b2c":"#a5784f";i.within({x:Ps.x,z:Ps.z},()=>{i.add(C(ki,es,bi,.02),e,{y:es/2},"satin");for(let r of[-1,0,1])i.add(C(ki/3-.05,es-.12,.01,.004),t?"#5f4836":"#bf9468",{x:r*ki/3,y:es/2,z:bi/2+.003},"satin",!1),i.add(C(.1,.012,.018,.005),"#c3c9d2",{x:r*ki/3,y:es-.1,z:bi/2+.014},"metal",!1);let n=es,s={w:ki-.06,d:bi-.06};i.add(C(ki-.02,.024,bi-.02,.006),"#1d2027",{y:n+.012},"satin",!1);for(let r of[-1,1]){i.add(C(ki-.02,.02,.02),"#1d2027",{y:n+er-.01,z:r*(bi/2-.02)},"satin",!1),i.add(C(.02,.02,bi-.02),"#1d2027",{x:r*(ki/2-.02),y:n+er-.01},"satin",!1);for(let a of[-1,1])i.add(C(.018,er,.018),"#1d2027",{x:r*(ki/2-.02),y:n+er/2,z:a*(bi/2-.02)},"satin",!1)}i.add(C(s.w-.1,.024,.06,.008),"#24272e",{y:n+er+.012,z:-bi/2+.06},"satin",!1),i.add(C(s.w-.16,.006,.04),"#e6f8ff",{y:n+er-.002,z:-bi/2+.06},"glow",!1),i.add(C(s.w,.04,s.d),t?"#b8a27a":"#d9c7a0",{y:n+.045},"matte",!1);for(let[r,a,l,o]of[[-.55,-.08,.1,"#7d7a74"],[-.44,.08,.065,"#8f8b83"],[.5,.1,.08,"#86827a"]])i.add(ge(l,10,8),o,{x:r,y:n+.075,z:a,sx:1.3,sy:.65},"matte",!1);for(let[r,a,l,o]of[[-.68,-.12,.34,.1],[-.62,.02,.26,-.15],[-.5,-.14,.2,.12],[.6,-.12,.36,-.08],[.66,.04,.28,.12],[.55,.14,.2,.2]])i.add(nf(.012,l,8),t?"#3f7a52":"#4f9a63",{x:r,y:n+.065+l/2,z:a,rz:o},"matte",!1);for(let[r,a,l]of[[.62,.18,-.02],[.65,.28,-.03],[.63,.37,-.01]])i.add(ge(.01,8,6),"#e6fbff",{x:r,y:n+a,z:l},"glow",!1)})}var ns={length:.48,radius:.11,tall:1.05,wide:.86,rise:.1},zf=i=>i<.35?ns.radius*Math.sqrt(Math.max(0,1-(1-i/.35)**2.2)):ns.radius*(1-.86*((i-.35)/.65)**1.6),Jh=i=>[ns.length/2-i*ns.length,i>.55?ns.rise*((i-.55)/.45)**2:0];function rc(i,t,e){let[n,s]=Jh(i),r=zf(i);return new F(n,s+t*r*ns.tall,e*Math.sqrt(Math.max(0,1-t*t))*r*ns.wide)}var Kh=rc(.22,1,0);function Ly(i,t){if(i>.62)return!1;let e=.12-.82*i,n=e-(.07+.3*(1-i/.62)**.6);return t<=e&&t>=n}function zy(i,t){let s=[],r=[],a=new $t(i),l=new $t(t);for(let f=0;f<=72;f+=1){let u=f/72,[p,x]=Jh(u),M=zf(u);for(let m=0;m<=48;m+=1){let d=m/48*Math.PI*2,v=Math.cos(d);s.push(p,x+v*M*ns.tall,Math.sin(d)*M*ns.wide);let A=Ly(u,v)?l:a;r.push(A.r,A.g,A.b)}}let o=[];for(let f=0;f<72;f+=1)for(let u=0;u<48;u+=1){let p=f*49+u,x=p+48+1;o.push(p,x,p+1,p+1,x,x+1)}let c=new je;c.setAttribute("position",new Te(s,3)),c.setAttribute("color",new Te(r,3)),c.setIndex(o),c.computeVertexNormals();let h=c.toNonIndexed();return c.dispose(),h}function sc(i){let t=new ee;i(t);let[e]=t.build();return e.geometry}function Df(){let i="#4d6bfe",t="#f6f8ff",e=sc(h=>{for(let u of[-1,1]){let p=rc(.33,.14,u);h.add(ge(.017,16,12),t,{x:p.x,y:p.y,z:p.z,sz:.45}),h.add(ge(.0095,12,8),"#14171f",{x:p.x+.004,y:p.y+.001,z:p.z+u*.006,sz:.5});let x=rc(.42,-.55,u);h.add(ge(1,20,12),i,{x:x.x-.045,y:x.y-.025,z:x.z+u*.03,ry:u*.5,rz:.45,sx:.075,sy:.011,sz:.026})}let f=rc(.74,1,0);h.add(ge(1,14,10),i,{x:f.x,y:f.y+.008,rz:.6,sx:.032,sy:.022,sz:.007}),h.add(ge(1,10,8),"#26338a",{x:Kh.x,y:Kh.y,sx:.012,sy:.004,sz:.008})}),n=ql([zy(i,t),e],!1);e.dispose();let[s,r]=Jh(1),a={body:n,tail:sc(h=>{h.add(ge(1,16,12),i,{sx:.028,sy:.02,sz:.02});for(let f of[-1,1])h.add(ge(1,24,14),i,{x:-.045,y:.014,z:f*.062,ry:f*.55,rz:.55,sx:.05,sy:.008,sz:.085})}),tailAt:[s,r]},l={body:sc(h=>{h.add(ge(1,16,12),"#ff8a3d",{sx:.05,sy:.034,sz:.022}),h.add(ge(1,12,10),"#fbfaf6",{x:.012,sx:.01,sy:.035,sz:.0235}),h.add(ge(1,10,8),"#ff7a2a",{y:.032,x:-.005,sx:.02,sy:.012,sz:.004});for(let f of[-1,1])h.add(ge(.006,8,6),"#14171f",{x:.033,y:.008,z:f*.016})}),tail:sc(h=>{h.add(ge(1,12,8),"#ff9a55",{x:-.02,sx:.024,sy:.026,sz:.004})}),tailAt:[-.045,0]},o=new he(ki-.05,ac-If,bi-.05),c=new Gs(.018,10,8);return{whale:a,small:l,water:o,drop:c,dispose(){for(let h of[a,l])h.body.dispose(),h.tail.dispose();o.dispose(),c.dispose()}}}function Nf(i,t,e,n){let s=new Ee({color:n?"#4a9fd0":"#8fd6f2",transparent:!0,opacity:.2,roughness:.05,metalness:0,depthWrite:!1}),r=new kt(i.water,s);r.position.set(Ps.x,(If+ac)/2,Ps.z),r.renderOrder=1,e.add(r);let a=(m,d,v)=>{let A=new se;A.add(new kt(m.body,t.matte));let b=new se;return b.position.set(m.tailAt[0],m.tailAt[1],0),b.add(new kt(m.tail,t.matte)),A.add(b),A.scale.setScalar(v.scale??1),A.position.set(Ps.x,Af[d],Ps.z),e.add(A),{root:A,tail:b,...v,heading:0}},l={whale:[a(i.whale,"whale",{phase:0,speed:.18,reach:.36,depth:.02,bob:.008,scale:Pf})],small:[a(i.small,"small",{phase:.3,speed:.55,reach:.55,depth:.1,bob:.06}),a(i.small,"small",{phase:2.1,speed:.47,reach:.5,depth:.08,bob:.06,scale:.85}),a(i.small,"small",{phase:4,speed:.6,reach:.52,depth:.12,bob:.06,scale:.9})]},o=new Se({color:"#e8f7ff",toneMapped:!1,transparent:!0,opacity:.9}),c=new ui(i.drop,o,$h);c.frustumCulled=!1,c.visible=!1,e.add(c);let h=Array.from({length:$h},(m,d)=>{let v=d%2===0?1:-1;return{delay:d/$h*.6,up:1.3+d*37%7*.05,side:(d*53%11/11-.5)*.16,across:v*(.12+d*29%5*.025),size:.8+d*17%5*.12}}),f=new F,u=new _e,p=-1,x="small",M=m=>{x=m;for(let[d,v]of Object.entries(l))for(let A of v)A.root.visible=d===m;c.visible=!1};return M(x),{setFish(m){m!==x&&M(m)},tick(m,d,v){let A=x==="whale";for(let[R,g]of l[x].entries()){let w=v?g.phase:m*g.speed+g.phase,T=Math.sin(w)*g.reach,P=Math.cos(w)>=0?0:Math.PI;if(g.heading+=(P-g.heading)*(v?1:Math.min(1,d*2.5)),g.root.position.set(Ps.x+T,Af[x]+Math.sin(w*2.3+R)*g.bob,Ps.z+Math.sin(w*1.3+R*2)*g.depth),g.root.rotation.y=-g.heading,A){let D=v?0:Math.sin(m*2.2);g.tail.rotation.z=D*.14,g.root.rotation.z=D*.03}else g.tail.rotation.y=v?0:Math.sin(m*11+R)*.4}if(!A||v){c.visible=!1;return}let b=m%Rf;if(b>Py){c.visible=!1,p=-1;return}let S=l.whale[0].root,E=Math.floor(m/Rf);p!==E&&(p=E,f.copy(Kh).multiplyScalar(S.scale.x).applyAxisAngle(ln.DEFAULT_UP,S.rotation.y).add(S.position)),c.visible=!0;for(let[R,g]of h.entries()){let w=b-g.delay,T=f.y+g.up*w-Iy/2*w*w,P=w>0&&T>ac?g.size:0;u.makeScale(P,P,P),u.setPosition(f.x+g.side*w,T,f.z+g.across*w),c.setMatrixAt(R,u)}c.instanceMatrix.needsUpdate=!0},dispose(){s.dispose(),o.dispose(),c.dispose()}}}var Dy=new Set(["forest","sakura","spring","midautumn","halloween","christmas"]);function Uf(i){return i&&Dy.has(i)?i:null}var Ny={forest:{light:{wall:"#ecf1e6",wallLow:"#d5e2cb",rug:"#cfe0c2",rugLounge:"#d9e6cf",sofa:"#7f9f72",cushion:"#a3c193",leaf:"#3f7d4a",leafLight:"#6aa865",sky:"#cdebd8"},dark:{wall:"#3f4d45",wallLow:"#34433a",rug:"#2f4034",rugLounge:"#2b3a30",sofa:"#4f6a4a",cushion:"#62805b",leaf:"#3f7d4a",leafLight:"#5f9a5c"}},sakura:{light:{wall:"#f6ebee",wallLow:"#efd9e0",rug:"#f2d6df",rugLounge:"#f5e0e7",sofa:"#d79bb1",cushion:"#eebdcd",leaf:"#ee9fbb",leafLight:"#f8cbd9",sky:"#cfe6fb"},dark:{wall:"#564651",wallLow:"#4a3b45",rug:"#4a3440",rugLounge:"#3e2e37",sofa:"#7a5267",cushion:"#906279",leaf:"#d987a6",leafLight:"#efb3c8"}},spring:{light:{wallLow:"#c9473c",rugLounge:"#d4473d",cushion:"#e3b24f",rug:"#f0d2c4"},dark:{wallLow:"#6e2622",rugLounge:"#7a2a24",cushion:"#a9802f",rug:"#4a2a26"}},midautumn:{light:{sky:"#26315f",wallLow:"#d9d5ea",rugLounge:"#d8d3ea"},dark:{sky:"#121a3a",wallLow:"#3b3a56",rugLounge:"#33324c"}},halloween:{light:{sky:"#4a3270",wallLow:"#ddd0e6",rugLounge:"#e7c49a",cushion:"#e8892f"},dark:{sky:"#22163a",wallLow:"#3a2d47",rugLounge:"#5a3a24",cushion:"#a85a22"}},christmas:{light:{wallLow:"#3d7553",rugLounge:"#c23b3e",cushion:"#c23b3e",sky:"#d6e4ef"},dark:{wallLow:"#24452f",rugLounge:"#6e2426",cushion:"#7c2a2c"}}};function Ff(i,t,e){return t?{...i,...Ny[t][e?"dark":"light"]}:i}function jh(i){return i==="midautumn"||i==="halloween"}function Zn(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}var Qr="#d9a935",Qh=[-2.9,2.9],lc=.636;function Of(i,t,e,n){let s=ft.z0+.34;i.add(C(.03,.03,.36),"#5b4636",{x:t,y:2.42,z:ft.z0+.18},"satin",!1),i.add(Dt(.006,.006,.2,5),"#3b2f26",{x:t,y:2.31,z:s},"matte",!1),n?i.add(ge(.15,14,10),e,{x:t,y:2.05,z:s},"glow",!1):i.add(ge(.17,14,10),e,{x:t,y:2.03,z:s,sx:1.05,sy:.82,sz:1.05},"glow",!1);for(let r of[2.19,1.88])i.add(Dt(.07,.07,.035,14),Qr,{x:t,y:r,z:s},"metal",!1);i.add(Dt(.008,.03,.18,6),n?Qr:"#c81e1e",{x:t,y:1.77,z:s},"matte",!1)}function Bf(i,t){let e=0,n=(s,r,a)=>{let l=Math.max(1,Math.round((r-s)/1.6)),o=(r-s)/l;for(let c=0;c<l;c+=1)for(let h=c===0?0:1;h<=7;h+=1){let f=h/7;i.add(ge(.028,8,6),t[e%t.length],a(s+(c+f)*o,Math.sin(f*Math.PI)*.16),"glow",!1),e+=1}};n(ft.x0+.2,ft.x1-.2,(s,r)=>({x:s,y:2.47-r,z:ft.z0+.06})),n(ft.z0+.3,ft.z1-.2,(s,r)=>({x:ft.x0+.06,y:2.47-r,z:s}))}function kf(i,t,e){let n=ft.z0+.072;i.add(Dt(.26,.26,.01,32),t,{x:1.55,y:1.9,z:n,rx:Math.PI/2},"glow",!1);for(let[s,r,a]of[[-.08,.06,.06],[.09,-.05,.045],[.02,-.12,.03]])i.add(Dt(a,a,.01,14),e,{x:1.55+s,y:1.9+r,z:n+.004,rx:Math.PI/2},"glow",!1)}function Hf(i){i.add(Dt(.2,.17,.02,24),"#fbfaf6",{x:ce.x,y:lc+.01,z:ce.z},"satin",!1)}function Uy(i){let t=["#3f7d4a","#6aa865","#4f8a5b","#86b96f","#356f42"],e=0,n=(r,a,l)=>{for(let o=0;o<=a;o+=.13){let c=1.1-o/Math.max(a,.01)*.4;i.add(hn(.07),t[e%t.length],{...l(o),sx:c,sy:c,sz:c*.6,ry:r},"matte",!1),e+=1}},s=0;for(let r=ft.x0+.25;r<ft.x1-.1;r+=.42,s+=1){let a=.14+Zn(s,1)*(Math.abs(r)>4.7?.7:.34);n(s,a,l=>({x:r+Math.sin(l*9+s)*.03,y:2.5-l,z:ft.z0+.07}))}for(let r=ft.z0+.4;r<ft.z1-.2;r+=.48,s+=1){let a=.14+Zn(s,1)*.34;n(s,a,l=>({x:ft.x0+.07,y:2.5-l,z:r+Math.sin(l*9+s)*.03}))}for(let[r,a]of[[-2.75,ft.z0+.28],[2.75,ft.z0+.28],[ft.x0+.3,2.12]]){for(let l=0;l<6;l+=1){let o=l/6*Math.PI*2;i.add(hn(.07),t[l%t.length],{x:r+Math.cos(o)*.13,y:.1+l%2*.06,z:a+Math.sin(o)*.1,sx:1.6,sy:.7,sz:1.2,ry:o},"matte",!1)}i.add(hn(.07),t[1],{x:r,y:.2,z:a,sx:1.3,sy:1.1,sz:1.3},"matte",!1)}}function Fy(i){let t=[[-2.65,2.42],[-1.75,2.35],[-.85,2.45],[.15,2.37],[1.05,2.47],[1.95,2.39],[2.7,2.45]],e=ft.z0+.13,n=["#f6b3c8","#fde3ec","#ec8fb0","#f9cddb"],s=0,r=(a,l,o)=>{for(let c=0;c<o;c+=1){let h=Zn(s,2)*Math.PI*2,f=.04+Zn(s,3)*.08;i.add(hn(.06),n[s%n.length],{x:a+Math.cos(h)*f,y:l+Math.sin(h)*f,z:e+(Zn(s,4)-.5)*.06},"matte",!1),s+=1}};for(let a=0;a+1<t.length;a+=1){let[l,o]=t[a],[c,h]=t[a+1],f=Math.hypot(c-l,h-o);i.add(Dt(.02,.028,f,6),"#6b4a3a",{x:(l+c)/2,y:(o+h)/2,z:e,rz:Math.atan2(h-o,c-l)-Math.PI/2},"matte",!1);let u=.18+Zn(a,5)*.16;i.add(Dt(.008,.012,u,5),"#6b4a3a",{x:l+.04,y:o-u/2,z:e,rz:.25},"matte",!1),r(l+.04-Math.sin(.25)*u/2,o-u,4),r(l,o,5),r((l+c)/2,(o+h)/2,4)}r(t[t.length-1][0],t[t.length-1][1],5);for(let a=0;a<56;a+=1){let l=ft.x0+.3+Zn(a,6)*(ft.x1-ft.x0-.6),o=ft.z0+.3+Zn(a,7)*(ft.z1-ft.z0-.6);i.add(C(.08,.004,.055),n[a%n.length],{x:l,y:.02,z:o,ry:Zn(a,8)*Math.PI},"matte",!1)}}function Oy(i){for(let n of Qh)Of(i,n,"#e3302a",!1);let t=ft.z0+.1;i.add(C(.42,.42,.01),Qr,{y:1.62,z:t,rz:Math.PI/4},"matte",!1),i.add(C(.36,.36,.01),"#c81e1e",{y:1.62,z:t+.004,rz:Math.PI/4},"matte",!1),i.add(C(.1,.1,.01),Qr,{y:1.62,z:t+.008,rz:Math.PI/4},"matte",!1);for(let n of[-1.65,1.65])i.add(Dt(.13,.13,.008,12),"#c81e1e",{x:n,y:1.98,z:t,rx:Math.PI/2},"matte",!1),i.add(Dt(.06,.06,.008,6),Qr,{x:n,y:1.98,z:t+.004,rx:Math.PI/2},"matte",!1);let e=Ce.x+.118;for(let n of[Ce.z0,Ce.z1]){i.add(C(.01,1.4,.09),"#c81e1e",{x:e,y:1.2,z:n},"matte",!1);for(let s=0;s<5;s+=1)i.add(C(.004,.05,.05),Qr,{x:e+.007,y:1.7-s*.25,z:n},"matte",!1)}i.add(C(.01,.1,Ce.z1-Ce.z0-.1),"#c81e1e",{x:e+.012,y:2.2,z:(Ce.z0+Ce.z1)/2},"matte",!1),Hf(i);for(let[n,s]of[[-.06,-.04],[.06,-.03],[0,.07],[.01,0]])i.add(ge(.05,12,8),"#f08a24",{x:ce.x+n,y:lc+.06+(n===.01?.06:0),z:ce.z+s},"satin",!1)}function By(i){kf(i,"#fff3c8","#f0dca0"),Qh.forEach((t,e)=>Of(i,t,e===0?"#ffd27a":"#ff9f5a",!0)),Hf(i);for(let[t,e]of[[-.06,-.05],[.07,-.03],[0,.07]])i.add(Dt(.055,.055,.035,16),"#c98a3e",{x:ce.x+t,y:lc+.038,z:ce.z+e},"satin",!1),i.add(Dt(.04,.04,.004,12),"#a86a2a",{x:ce.x+t,y:lc+.057,z:ce.z+e},"matte",!1)}function oc(i,t,e,n,s){let r=e+s*.78;i.add(ge(s,14,10),"#e8771e",{x:t,y:r,z:n,sy:.78},"satin");for(let l of[0,Math.PI/3,2*Math.PI/3])i.add(ge(s*.98,14,10),"#d8691a",{x:t,y:r,z:n,sx:.32,sy:.8,ry:l},"satin",!1);i.add(Dt(s*.12,s*.18,s*.3,6),"#4a6b2a",{x:t,y:r+s*.85,z:n,rz:.2},"matte",!1);let a=n+s*.9;for(let l of[-1,1])i.add(C(s*.2,s*.16,.01),"#ffd36b",{x:t+l*s*.32,y:r+s*.2,z:a,rz:l*.4},"glow",!1);i.add(C(s*.55,s*.1,.01),"#ffd36b",{x:t,y:r-s*.22,z:a},"glow",!1)}function ky(i){kf(i,"#ffb15c","#f09a40");for(let[t,e,n]of[[-1.7,1.95,1],[-.45,2.05,.8],[.6,1.8,.9]]){let s=ft.z0+.075;i.add(ge(.03*n,8,6),"#1a1420",{x:t,y:e,z:s,sz:.4},"matte",!1);for(let r of[-1,1])i.add(C(.13*n,.035*n,.006),"#1a1420",{x:t+r*.07*n,y:e+.01*n,z:s,rz:r*.35},"matte",!1)}Bf(i,["#ff8a2a","#a66bff","#ffb347"]),oc(i,5.5,0,.3,.17),oc(i,5.55,0,2.1,.13),oc(i,-4.75,0,4.2,.15),oc(i,mn.x1-.15,.88,(mn.z0+mn.z1)/2,.08)}function Hy(i){Bf(i,["#ff4d4d","#ffd166","#5ad17a","#5aa9ff"]);let t=3.45,e=3.95;i.add(Dt(.07,.09,.3,8),"#6b4a3a",{x:t,y:.15,z:e},"matte");let n=[[.62,.75,.62],[.5,.62,1.05],[.36,.5,1.42],[.22,.36,1.72]];n.forEach(([o,c,h],f)=>i.add(mi(o,c,12),f%2?"#3b7d52":"#2f6b45",{x:t,y:h,z:e},"satin")),i.add(hn(.075),"#ffd54a",{x:t,y:1.95,z:e},"glow",!1);let s=["#e53935","#ffd166","#5aa9ff","#f5f5f5"],r=0;n.forEach(([o,c,h])=>{for(let f=0;f<5;f+=1){let u=f/5*Math.PI*2+Zn(r,9),p=.15+Zn(r,10)*.35,x=o*(1-p)*.98+.02;i.add(ge(.032,8,6),s[r%s.length],{x:t+Math.cos(u)*x,y:h-c/2+p*c,z:e+Math.sin(u)*x},"glow",!1),r+=1}});for(let[o,c,h,f,u,p,x]of[[t-.5,4.2,.28,.22,.24,"#c23b3e","#ffd166"],[t+.45,4.25,.24,.18,.24,"#2f7d4f","#f5f5f5"],[t-.05,4.38,.22,.14,.18,"#ffd166","#c23b3e"]])i.add(C(h,f,u,.01),p,{x:o,y:f/2,z:c},"satin"),i.add(C(h+.006,f+.006,.035),x,{x:o,y:f/2,z:c},"satin",!1),i.add(C(.035,f+.006,u+.006),x,{x:o,y:f/2,z:c},"satin",!1);let a=Qh[0];i.add(en(.2,.06,Math.PI*2,8,24),"#2f6b45",{x:a,y:1.75,z:ft.z0+.08},"matte",!1);for(let o=0;o<8;o+=1){let c=o/8*Math.PI*2;i.add(ge(.025,8,6),"#e53935",{x:a+Math.cos(c)*.2,y:1.75+Math.sin(c)*.2,z:ft.z0+.14},"satin",!1)}for(let o of[-1,1])i.add(C(.1,.06,.02),"#c62828",{x:a+o*.05,y:1.53,z:ft.z0+.15,rz:o*.5},"satin",!1);let l=ft.z0+.072;for(let o of[-1.65,-.55,.55,1.65])i.add(C(1,.07,.012),"#ffffff",{x:o,y:1.09,z:l},"glow",!1);for(let o=0;o<16;o+=1)i.add(C(.022,.022,.006),"#ffffff",{x:-2.15+Zn(o,11)*4.3,y:1.15+Zn(o,12)*1,z:l+.004,rz:Math.PI/4},"glow",!1)}function Vf(i,t){t==="forest"?Uy(i):t==="sakura"?Fy(i):t==="spring"?Oy(i):t==="midautumn"?By(i):t==="halloween"?ky(i):t==="christmas"&&Hy(i)}var ri=.18,Vy=C(.58,.34,.008),Gy=en(.42,.025,Math.PI*2,8,40);function Wy(i){let t=document.createElement("canvas");t.width=512,t.height=512;let e=t.getContext("2d");e.fillStyle=i?"#76604b":"#c9a37c",e.fillRect(0,0,512,512);for(let s=0;s<8;s+=1){let r=s%2*128;for(let a=-1;a<3;a+=1){let l=(s*7+a*3)%5/5;e.fillStyle=i?`rgba(0,0,0,${.08+l*.08})`:`rgba(90,55,25,${.05+l*.07})`,e.fillRect(a*256+r+2,s*64+2,252,60),e.fillStyle=i?"rgba(255,255,255,0.03)":"rgba(255,255,255,0.12)",e.fillRect(a*256+r+10,s*64+20+l*20,236,2)}}let n=new Zi(t);return n.wrapS=wi,n.wrapT=wi,n.repeat.set(3,2.2),n.colorSpace=We,n.anisotropy=4,n}function Xy(i){return i?{wall:"#4d5466",wallLow:"#434a5b",trim:"#262a33",skirt:"#2b2f38",sky:"#1d2e5c",frame:"#2c303a",deskTop:"#6b5a4a",deskFrame:"#3a3f4b",chair:"#2f3442",seat:"#3d4456",wood:"#4e3b2c",woodLight:"#5f4836",sofa:"#5a4b72",cushion:"#6d5d88",rug:"#3c3346",rugLounge:"#2f3a4a",pot:"#8a5a44",soil:"#3a2a20",leaf:"#4f8a5b",leafLight:"#6aa86f",counter:"#4e3b2c",top:"#6b5a4a",cooler:"#b9bfc8",lampShade:"#ffd9a0"}:{wall:"#f1ece4",wallLow:"#e6ddd0",trim:"#d9cfc1",skirt:"#e9e4dc",sky:"#bfe3ff",frame:"#e8e2d8",deskTop:"#e8dccb",deskFrame:"#9aa1ab",chair:"#4c5566",seat:"#5c677c",wood:"#a5784f",woodLight:"#bf9468",sofa:"#7f9cc0",cushion:"#9bb4d4",rug:"#d9cbe0",rugLounge:"#c9d6e3",pot:"#c1785a",soil:"#5a4030",leaf:"#4f8a5b",leafLight:"#6aa86f",counter:"#a5784f",top:"#e8dccb",cooler:"#d9dde3",lampShade:"#fff1d6"}}function qy(i){let t=new ee,e=Uf(i.dressing),n=Ff(Xy(i.dark),e,i.dark),s=i.dark||jh(e),r=ft.x1-ft.x0,a=ft.z1-ft.z0;t.add(C(r+.1,.12,a+.1),n.skirt,{y:-.3},"matte",!1),t.add(C(r+.12,.05,.05),n.trim,{y:-.21,z:ft.z1+.06},"satin",!1),t.add(C(.05,.05,a+.12),n.trim,{x:ft.x1+.06,y:-.21},"satin",!1);let l=.95;t.add(C(r,l,ri+.02),n.wallLow,{y:l/2,z:ft.z0-ri/2}),t.add(C(r,ft.height-l,ri),n.wall,{y:l+(ft.height-l)/2,z:ft.z0-ri/2}),t.add(C(ri+.02,l,a+ri),n.wallLow,{x:ft.x0-ri/2,y:l/2,z:-ri/2}),t.add(C(ri,ft.height-l,a+ri),n.wall,{x:ft.x0-ri/2,y:l+(ft.height-l)/2,z:-ri/2});for(let[N,B]of[[.06,.12],[l,.04],[ft.height-.02,.05]])t.add(C(r,B,.04),n.trim,{y:N,z:ft.z0+.02},"satin",!1),t.add(C(.04,B,a),n.trim,{x:ft.x0+.02,y:N},"satin",!1);t.add(C(4.7,1.36,.06,.02),n.frame,{y:1.62,z:ft.z0+.03},"satin",!1);for(let N of[-1.65,-.55,.55,1.65])t.add(C(1.04,1.14,.02),n.sky,{x:N,y:1.62,z:ft.z0+.065},"glow",!1);for(let N of[-1.1,0,1.1])t.add(C(.06,1.16,.05),n.frame,{x:N,y:1.62,z:ft.z0+.08},"satin",!1);if(t.add(C(4.6,.04,.05),n.frame,{y:1.62,z:ft.z0+.08},"satin",!1),t.add(C(4.9,.05,.16,.015),n.trim,{y:.92,z:ft.z0+.08},"satin",!1),s){for(let[N,B]of[[-1.8,1.95],[-.6,1.8],[.5,2],[1.6,1.75],[-1.3,1.45],[.9,1.4],[1.9,2.05],[-.2,2.1]])t.add(C(.03,.03,.01),"#ffffff",{x:N,y:B,z:ft.z0+.08},"glow",!1);jh(e)||t.add(Dt(.13,.13,.01,20),"#fff1c4",{x:1.55,y:1.95,z:ft.z0+.08,rx:Math.PI/2},"glow",!1)}else for(let[N,B,J]of[[-1.5,1.95,1],[.9,1.75,.8]])for(let[tt,ot,Mt]of[[0,0,.12],[.13,.02,.09],[-.12,-.01,.08]])t.add(ge(Mt*J,10,6),"#ffffff",{x:N+tt*J,y:B+ot*J,z:ft.z0+.075,sz:.2},"glow",!1);t.add(C(1,.76,.05,.015),n.woodLight,{x:-4.05,y:1.62,z:ft.z0+.03},"satin",!1),t.add(C(.88,.64,.02),"#f3efe7",{x:-4.05,y:1.62,z:ft.z0+.06},"matte",!1);for(let[N,B,J,tt,ot]of[[-4.25,1.7,.3,.36,"#e07a5f"],[-3.9,1.52,.4,.22,"#3d405b"],[-3.8,1.78,.18,.18,"#f2cc8f"]])t.add(C(J,tt,.01),ot,{x:N,y:B,z:ft.z0+.075},"matte",!1);t.add(Dt(.27,.27,.04,32),"#fbfaf7",{x:3.6,y:1.85,z:ft.z0+.04,rx:Math.PI/2},"satin",!1),t.add(en(.27,.025,Math.PI*2,6,32),"#3b3b40",{x:3.6,y:1.85,z:ft.z0+.06},"metal",!1);for(let N=0;N<12;N+=1){let B=N/12*Math.PI*2;t.add(C(.018,N%3===0?.05:.03,.01),"#3b3b40",{x:3.6+Math.sin(B)*.21,y:1.85+Math.cos(B)*.21,z:ft.z0+.065,rz:-B},"matte",!1)}for(let N=0;N<Oh;N+=1){let{x:B,z:J}=qr(N),tt=ts.width+(N===0?.2:0);t.add(C(tt,.045,ts.depth,.015),n.deskTop,{x:B,y:.645,z:J},"satin");for(let Mt of[-1,1])t.add(C(.04,.62,ts.depth-.06,.01),n.deskFrame,{x:B+Mt*(tt/2-.05),y:.31,z:J},"metal");t.add(C(tt-.14,.28,.02),n.deskFrame,{x:B,y:.46,z:J+ts.depth/2-.06},"metal"),t.add(C(.22,.014,.14,.006),"#2a2d35",{x:B,y:.674,z:J+.2},"metal"),t.add(C(.04,.2,.03),"#5d6470",{x:B,y:.77,z:J+.22},"metal"),t.add(C(.64,.4,.035,.014),"#1d2027",{x:B,y:1,z:J+.2},"satin"),t.add(C(.38,.018,.13,.006),"#2a2d35",{x:B,y:.676,z:J-.12},"satin"),t.add(C(.34,.006,.1),"#3d414b",{x:B,y:.687,z:J-.12},"matte",!1),t.add(C(.06,.024,.09,.011),"#2a2d35",{x:B+.29,y:.68,z:J-.12},"satin",!1);let ot=N%3;N===0?(t.add(Dt(.07,.08,.02,16),"#2a2d35",{x:B-.55,y:.678,z:J+.15},"metal"),t.add(C(.02,.36,.02),"#5d6470",{x:B-.55,y:.85,z:J+.1,rx:-.35},"metal"),t.add(mi(.09,.12,16),n.lampShade,{x:B-.55,y:1.02,z:J-.02,rx:Math.PI*.85},i.dark?"glow":"satin",!1)):ot===0?(t.add(Dt(.045,.04,.1,14),"#fbfaf7",{x:B-.38,y:.72,z:J-.05},"satin",!1),t.add(en(.03,.008,Math.PI*2,6,12),"#fbfaf7",{x:B-.33,y:.72,z:J-.05},"satin",!1)):ot===1?(t.add(Dt(.06,.05,.09,12),n.pot,{x:B-.4,y:.71,z:J+.05},"matte",!1),t.add(hn(.08),n.leafLight,{x:B-.4,y:.81,z:J+.05},"matte",!1)):(t.add(C(.22,.02,.28,.005),["#3d6fa5","#c06c84","#e0a13a"][N%3],{x:B-.36,y:.678,z:J-.05,ry:.2},"matte",!1),t.add(Dt(.008,.008,.16,6),"#1d2027",{x:B-.3,y:.692,z:J-.06,rz:Math.PI/2,ry:.5},"satin",!1)),t.add(C(.46,.07,.44,.03),n.seat,{x:B,y:.29,z:Ui},"matte"),t.add(C(.44,.46,.06,.03),n.chair,{x:B,y:.62,z:Ui-.23,rx:-.08},"matte"),t.add(C(.05,.2,.03),"#3a3f4b",{x:B,y:.4,z:Ui-.22},"metal");for(let Mt of[-1,1])t.add(C(.04,.12,.04),"#3a3f4b",{x:B+Mt*.24,y:.37,z:Ui-.02},"metal"),t.add(C(.06,.025,.24,.01),n.chair,{x:B+Mt*.24,y:.44,z:Ui-.02},"matte");t.add(Dt(.025,.025,.2,10),"#5d6470",{x:B,y:.16,z:Ui},"metal");for(let Mt=0;Mt<5;Mt+=1){let Et=Mt/5*Math.PI*2;t.add(C(.04,.025,.24),"#3a3f4b",{x:B+Math.sin(Et)*.12,y:.05,z:Ui+Math.cos(Et)*.12,ry:Et},"metal",!1),t.add(ge(.025,8,6),"#1d2027",{x:B+Math.sin(Et)*.24,y:.025,z:Ui+Math.cos(Et)*.24},"satin",!1)}}let o=2,c=(dn.x0+dn.x1)/2,h=(dn.z0+dn.z1)/2,f=dn.x1-dn.x0,u=dn.z1-dn.z0;for(let N of[dn.z0,dn.z1])t.add(C(f,o,.05,.01),n.wood,{x:c,y:o/2,z:N},"satin");t.add(C(.03,o,u),n.woodLight,{x:dn.x0+.02,y:o/2,z:h},"matte",!1);let p=["#b5523b","#3d6fa5","#e0a13a","#4f8a5b","#7b5ea7","#c06c84","#2f4858","#d9c5a0"];for(let N=0;N<5;N+=1){let B=.04+N*.48;if(t.add(C(f,.035,u,.008),n.wood,{x:c,y:B,z:h},"satin"),N===4)break;let J=dn.z0+.08,tt=N*3;for(;J<dn.z1-.14;){let ot=.06+tt*37%5*.012,Mt=.26+tt*13%4*.035,Et=tt%9===4?.22:0;t.add(C(.22,Mt,ot,.006),p[tt%p.length],{x:dn.x0+.17,y:B+.02+Mt/2,z:J+ot/2+Et*.3,rx:Et},"matte",!1),J+=ot+.01+Et*.4,tt+=1}}t.add(Dt(.06,.08,.2,14),"#e8e2d8",{x:c,y:o+.12,z:dn.z0+.35},"satin",!1),t.add(hn(.09),n.leaf,{x:c,y:o+.27,z:dn.z0+.35},"matte",!1);let x=(ei.z0+ei.z1)/2,M=ei.z1-ei.z0;t.add(C(.04,1.08,M+.08,.012),"#aeb5bf",{x:ei.x,y:1.45,z:x},"metal"),t.add(C(.02,1,M),"#fcfcfa",{x:ei.x+.025,y:1.45,z:x},"satin",!1),t.add(C(.08,.025,M,.008),"#aeb5bf",{x:ei.x+.06,y:.93,z:x},"metal",!1);for(let[N,B]of[[-.3,"#d1495b"],[-.18,"#3f88c5"],[.1,"#2a9d8f"]])t.add(Dt(.012,.012,.12,8),B,{x:ei.x+.07,y:.955,z:x+N,rx:Math.PI/2},"satin",!1);t.add(Dt(1.32,1.32,.015,48),n.rug,{x:ce.x,y:.008,z:ce.z},"matte",!1),t.add(en(1.25,.02,Math.PI*2,4,48),i.dark?"#4a4057":"#c9b8d3",{x:ce.x,y:.016,z:ce.z,rx:Math.PI/2},"matte",!1),t.add(Dt(ce.radius,ce.radius,.05,40),n.deskTop,{x:ce.x,y:.61,z:ce.z},"satin"),t.add(Dt(ce.radius-.02,ce.radius-.08,.04,40),n.deskFrame,{x:ce.x,y:.57,z:ce.z},"metal",!1),t.add(Dt(.06,.06,.52,14),"#5d6470",{x:ce.x,y:.31,z:ce.z},"metal"),t.add(Dt(.32,.36,.04,28),"#3a3f4b",{x:ce.x,y:.03,z:ce.z},"metal");for(let N of Yr)t.add(Dt(.2,.2,.07,20),n.seat,{x:N.x,y:.29,z:N.z},"matte"),t.add(Dt(.025,.025,.24,8),"#5d6470",{x:N.x,y:.14,z:N.z},"metal",!1),t.add(Dt(.15,.17,.025,18),"#3a3f4b",{x:N.x,y:.013,z:N.z},"metal",!1);let m=(fn.x0+fn.x1)/2,d=(fn.z0+fn.z1)/2;t.add(C(fn.x1-fn.x0,2,fn.z1-fn.z0,.02),"#23262e",{x:m,y:1,z:d},"satin"),t.add(C(.02,1.86,fn.z1-fn.z0-.08),"#30343e",{x:fn.x0-.002,y:1,z:d},"satin",!1);for(let N=0;N<7;N+=1)t.add(C(.012,.012,fn.z1-fn.z0-.16),"#16181d",{x:fn.x0-.012,y:.3+N*.22,z:d},"matte",!1);let v=(pn.x0+pn.x1)/2,A=(pn.z0+pn.z1)/2;t.add(C(pn.x1-pn.x0,.05,pn.z1-pn.z0,.012),"#5d6470",{x:v,y:.9,z:A},"metal"),t.add(C(.06,.88,.06),"#3a3f4b",{x:v,y:.44,z:A},"metal"),t.add(C(.4,.03,.5,.01),"#3a3f4b",{x:v,y:.015,z:A},"metal",!1);for(let N of[-2.75,-2.05]){t.add(C(.04,.42,.62,.012),"#1d2027",{x:pn.x1-.12,y:1.2,z:N},"satin"),t.add(C(.01,.34,.54),i.dark?"#1f6f5a":"#2f8f74",{x:pn.x1-.145,y:1.2,z:N},"glow",!1);for(let B=0;B<4;B+=1)t.add(C(.004,.02,.18+B%2*.14),"#8af0c8",{x:pn.x1-.152,y:1.3-B*.07,z:N-.12+B%2*.07},"glow",!1)}let b=($e.x0+$e.x1)/2,S=($e.z0+$e.z1)/2,E=$e.z1-$e.z0;t.add(C(1.9,.012,2.5,.004),n.rugLounge,{x:-4.6,y:.007,z:S},"matte",!1),t.add(C($e.x1-$e.x0,.2,E,.05),n.sofa,{x:b,y:.14,z:S}),t.add(C(.2,.55,E,.06),n.sofa,{x:$e.x0+.1,y:.42,z:S});for(let N of[$e.z0+.08,$e.z1-.08])t.add(C($e.x1-$e.x0,.36,.16,.06),n.sofa,{x:b,y:.3,z:N});for(let N of[S-E/4+.04,S+E/4-.04])t.add(C($e.x1-$e.x0-.24,.09,E/2-.14,.04),n.cushion,{x:b+.1,y:.29,z:N}),t.add(C(.14,.34,E/2-.16,.05),n.cushion,{x:$e.x0+.26,y:.52,z:N,rz:-.18});t.add(C(.1,.22,.22,.05),i.accent,{x:$e.x0+.36,y:.45,z:$e.z1-.32,rz:-.25,ry:.3},"matte"),t.add(Dt(.14,.16,.025,18),"#2a2d35",{x:-5.62,y:.013,z:4.28},"metal",!1),t.add(Dt(.015,.015,1.5,8),"#5d6470",{x:-5.62,y:.76,z:4.28},"metal"),t.add(Dt(.14,.2,.26,20),n.lampShade,{x:-5.62,y:1.58,z:4.28},i.dark?"glow":"satin",!1);let R=(mn.x0+mn.x1)/2,g=(mn.z0+mn.z1)/2,w=mn.x1-mn.x0;t.add(C(w,.84,mn.z1-mn.z0,.02),n.counter,{x:R,y:.42,z:g});for(let N of[-w/4,w/4])t.add(C(w/2-.06,.72,.01),n.woodLight,{x:R+N,y:.44,z:mn.z0-.003},"satin",!1),t.add(C(.1,.015,.02),"#aeb5bf",{x:R+N,y:.7,z:mn.z0-.015},"metal",!1);t.add(C(w+.06,.04,mn.z1-mn.z0+.06,.012),n.top,{x:R,y:.86,z:g},"satin"),t.add(C(.3,.36,.26,.03),"#2b2e36",{x:R-.25,y:1.06,z:g},"metal"),t.add(C(.22,.02,.12,.006),"#5d6470",{x:R-.25,y:.89,z:g-.08},"metal",!1),t.add(C(.04,.04,.01),"#ff6b4a",{x:R-.25,y:1.16,z:g-.135},"glow",!1);for(let N of[.18,.32])t.add(Dt(.045,.04,.1,14),"#fbfaf7",{x:R+N,y:.93,z:g},"satin",!1);t.add(C(.36,.8,.36,.04),n.cooler,{x:qn.x,y:.4,z:qn.z},"satin"),t.add(C(.08,.05,.05),"#3f88c5",{x:qn.x-.19,y:.62,z:qn.z},"satin",!1),t.add(Dt(.15,.15,.4,20),"#8fc9ff",{x:qn.x,y:1,z:qn.z},"glass",!1),t.add(Dt(.05,.05,.05,12),"#3f88c5",{x:qn.x,y:1.22,z:qn.z},"satin",!1);let T=(Ce.z0+Ce.z1)/2;for(let N of[Ce.z0,Ce.z1])t.add(C(.14,2.2,.1,.02),n.woodLight,{x:Ce.x+.04,y:1.1,z:N},"satin");t.add(C(.16,.14,Ce.z1-Ce.z0+.1,.02),n.woodLight,{x:Ce.x+.04,y:2.2,z:T},"satin"),t.add(C(.55,.012,.95,.004),n.rugLounge,{x:Ce.x-.4,y:.007,z:T},"matte",!1);let P=2.2,D=i.dark?"#7fb6d6":"#cfe8f4",G=i.dark?"#8a93a3":"#aeb5bf",U=ue.z-ft.z0;t.add(C(.025,P,U),D,{x:ue.x,y:P/2,z:ft.z0+U/2},"glass",!1);for(let[N,B]of[[ue.x,ue.door.x0],[ue.door.x1,pn.x0]])t.add(C(B-N,P,.025),D,{x:(N+B)/2,y:P/2,z:ue.z},"glass",!1);for(let N of[.02,P])t.add(C(.05,.04,U),G,{x:ue.x,y:N,z:ft.z0+U/2},"metal",!1),t.add(C(pn.x0-ue.x,.04,.05),G,{x:(ue.x+pn.x0)/2,y:N,z:ue.z},"metal",!1);for(let N of[ft.z0+.7,ft.z0+1.4,ue.z])t.add(C(.05,P,.05),G,{x:ue.x,y:P/2,z:N},"metal",!1);for(let N of[ue.door.x0,ue.door.x1])t.add(C(.04,P,.05),G,{x:N,y:P/2,z:ue.z},"metal",!1);let z=(Mn.x0+Mn.x1)/2,X=(Mn.z0+Mn.z1)/2,$=Mn.x1-Mn.x0,nt=Mn.z1-Mn.z0;t.add(C($,.55,nt,.02),n.wood,{x:z,y:.275,z:X},"satin"),t.add(C($-.08,.004,.01),n.woodLight,{x:z,y:.3,z:Mn.z1+.002},"matte",!1),t.add(C($-.1,.24,nt-.06,.03),i.dark?"#c9ccd2":"#eef0f3",{x:z,y:.67,z:X-.02},"satin"),t.add(C($-.16,.04,nt-.14,.012),"#3a3f4b",{x:z,y:.81,z:X-.04},"satin",!1),t.add(C(.3,.012,.16,.004),"#5d6470",{x:z,y:.6,z:Mn.z1+.04,rx:.12},"satin",!1),t.add(C(.03,.03,.01),"#38d39f",{x:z+.22,y:.74,z:Mn.z1-.03},"glow",!1),Lf(t,i.dark);for(let[N,B]of Bh.entries()){t.add(Dt(.21,.15,.38,18),n.pot,{x:B.x,y:.19,z:B.z},"satin"),t.add(en(.205,.02,Math.PI*2,6,18),n.pot,{x:B.x,y:.38,z:B.z,rx:Math.PI/2},"satin",!1),t.add(Dt(.19,.19,.02,16),n.soil,{x:B.x,y:.36,z:B.z},"matte",!1);let J=N%2===1;J&&t.add(Dt(.02,.025,.7,6),"#5b4636",{x:B.x,y:.7,z:B.z},"matte");let tt=J?1.05:.58,ot=[[0,0,0,.3,n.leaf],[.14,.12,.05,.2,n.leafLight],[-.12,.16,-.06,.18,n.leafLight],[.02,.3,.02,.17,n.leaf],[-.05,.06,.15,.16,n.leafLight]];for(let[Mt,Et,xt,K,et]of ot)t.add(hn(K*(J?.9:1)),et,{x:B.x+Mt,y:tt+Et,z:B.z+xt,ry:Mt*7},"matte")}return Vf(t,e),t}function Gf(i,t){let e=qy(i).build(),n=Wy(i.dark),s=ft.x1-ft.x0,r=ft.z1-ft.z0,a=new he(s,.24,r);a.translate(0,-.12,0);let l=new Ee({map:n,roughness:.82}),o=["#38d39f","#4aa3ff","#f2c230"],c=[new ee,new ee];for(let g=0;g<7;g+=1)for(let w=0;w<3;w+=1)c[(g+w)%2].add(C(.012,.035,.06),o[w],{x:fn.x0-.016,y:.36+g*.22,z:fn.z0+.2+w*.25},"glow",!1);let h=c.map(g=>g.build()[0].geometry),f=C(.03,.14,.01).clone().translate(0,.06,0),u=C(.02,.21,.01).clone().translate(0,.095,0),p=new Ee({color:"#25252a",roughness:.5}),x=new ee;for(let g=0;g<3;g+=1)x.add(C(.21,.006,.28),"#fbfaf6",{y:g*.007,ry:(g-1)*.07});let M=x.build()[0].geometry,m=ue.door.x1-ue.door.x0,d=new ee;d.add(C(m-.04,2.1,.02),i.dark?"#7fb6d6":"#cfe8f4",{y:1.07},"glass",!1);for(let g of[-m/2+.02,m/2-.02])d.add(C(.035,2.12,.035),i.dark?"#8a93a3":"#aeb5bf",{x:g,y:1.07},"metal",!1);d.add(C(.02,.32,.04,.008),"#5d6470",{x:m/2-.09,y:1.05,z:.03},"metal",!1);let v=d.build(),A=new he(pn.x0-ue.x,.025,.03),b=Ce.z1-Ce.z0-.12,S=new ee;S.add(C(.05,2.06,b,.015),i.dark?"#5f4836":"#bf9468",{y:1.04,z:b/2},"satin"),S.add(C(.06,.6,b-.3,.01),i.dark?"#4e3b2c":"#a5784f",{y:1.5,z:b/2},"satin",!1),S.add(C(.1,.03,.12,.01),"#aeb5bf",{y:1,z:b-.12},"metal",!1);let E=S.build(),R=Df();return{theme:i,finishes:t,furniture:e,floor:{geometry:a,material:l,texture:n},leds:h,hands:{hour:f,minute:u,material:p},printout:M,sandbox:{door:v,strip:A},entrance:E,aquarium:R,dispose(){R.dispose();for(let g of e)g.geometry.dispose();for(let g of E)g.geometry.dispose();for(let g of v)g.geometry.dispose();A.dispose(),a.dispose(),l.dispose(),n.dispose();for(let g of h)g.dispose();f.dispose(),u.dispose(),p.dispose(),M.dispose()}}}function Wf(i){let{theme:t,finishes:e}=i,n=new se;for(let E of zi(i.furniture,e))n.add(E);let s=new kt(i.floor.geometry,i.floor.material);s.receiveShadow=!0,s.matrixAutoUpdate=!1,n.add(s);let r=[],a=[];for(let E=0;E<Oh;E+=1){let{x:R,z:g}=qr(E),w=new Ee({color:"#0e1420",emissive:"#203048",emissiveIntensity:.35,roughness:.3});a.push(w),r.push(w);let T=new kt(Vy,w);T.position.set(R,1,g+.18),n.add(T)}let l=new se;l.position.set(ei.x+.04,1.45,(ei.z0+ei.z1)/2),n.add(l);let o=new Ee({color:t.accent,emissive:t.accent,emissiveIntensity:1.4,transparent:!0,opacity:.85});r.push(o);let c=new kt(Gy,o);c.position.set(ce.x,.95,ce.z),c.rotation.x=Math.PI/2,c.visible=!1,n.add(c);let h=i.leds.map(E=>{let R=new Se({vertexColors:!0,toneMapped:!1});return r.push(R),n.add(new kt(E,R)),R}),f=new kt(i.hands.hour,i.hands.material),u=new kt(i.hands.minute,i.hands.material);f.position.set(3.6,1.85,ft.z0+.08),u.position.set(3.6,1.85,ft.z0+.09),n.add(f,u);let p=qr(0),x=new Ri("#ffc978",0,3.2,1.6);x.position.set(p.x-.5,.98,p.z-.05),x.visible=!1,n.add(x);let M=new kt(i.printout,e.matte);M.position.set((Mn.x0+Mn.x1)/2,.615,Mn.z1+.05),M.rotation.x=.12,M.visible=!1,n.add(M);let m=new se;for(let E of zi(i.sandbox.door,e))m.add(E);m.position.set((ue.door.x0+ue.door.x1)/2,0,ue.z+.045),n.add(m);let d=new Se({color:t.dark?"#3a4558":"#c4ccd6",toneMapped:!1});r.push(d);let v=new kt(i.sandbox.strip,d);v.position.set((ue.x+pn.x0)/2,2.25,ue.z),n.add(v);let A=new se;for(let E of zi(i.entrance,e))A.add(E);A.position.set(Ce.x+.04,0,Ce.z0+.06),n.add(A);let b=[];if(t.dark)for(let[E,R,g]of[[0,2.1,-1.8],[-5.3,1.6,4],[1.6,2,1.5]]){let w=new Ri("#ffcf8a",9,9,1.4);w.position.set(E,R,g),n.add(w),b.push(w)}let S=Nf(i.aquarium,e,n,t.dark);return{group:n,screens:a,notes:l,ring:c,leds:h,clock:{hour:f,minute:u},lamps:b,deskLamp:x,printout:M,sandbox:{door:m,strip:d},entrance:A,aquarium:S,dispose(){n.removeFromParent(),S.dispose();for(let E of l.children)E.material.dispose();for(let E of r)E.dispose();for(let E of b)E.dispose();x.dispose()}}}function su(i,t,e){let n=[...i.querySelectorAll(".studio-tag, .studio-floor-sign")];for(let s=n.length-1;s>=0;s--){let r=n[s],a=r.getBoundingClientRect();if(!a.width||t<a.left||t>a.right||e<a.top||e>a.bottom)continue;let l=getComputedStyle(r);if(l.visibility!=="hidden"&&Number(l.opacity)>=.1)return r}return null}var nr=new F(-.3,.5,.2),cc={polar:.98,azimuth:.62},Za={polar:1.16,azimuth:.72},hc=7.1,Hi=ft.height+.4,ta=1.2,tu=-.87,Yy=1.75,uc=16,Zy=7,dc=1.35,Xf=1e3/30,qf=20,eu={x:Zr.x,z:Zr.z},nu={x:Ce.x,z:(Ce.z0+Ce.z1)/2},$y=1.5,Ky=1.35,iu=new F(-5,11,8),Jy=C(.01,.2,.22,.004),Yf={x:(ue.door.x0+ue.door.x1)/2,z:ue.z},jy=14,Qy=1.6,tv=1e3/12,ev=4e3,nv=.75,iv=1e3/30,sv=1e3,fc={polar:1.02,azimuth:.5},ea=class{constructor(t){ae(this,"from");ae(this,"to");ae(this,"start",0);ae(this,"seconds",0);this.from=t,this.to=t}get target(){return this.to}set(t,e,n){t!==this.to&&(this.from=this.value(e),this.to=t,this.start=e,this.seconds=n)}value(t){return this.seconds<=0?this.to:this.from+(this.to-this.from)*Zf(Math.min(1,(t-this.start)/this.seconds))}done(t){return this.seconds<=0||t-this.start>=this.seconds}};function Zf(i){return i<.5?4*i*i*i:1-(-2*i+2)**3/2}function Is(i){return`${i.x.toFixed(2)},${i.z.toFixed(2)}`}function rv(i,t){let{actor:e}=i;return i.errand?i.errand.phase==="carry"?"carry":"operate":e.state==="waiting"?"raise":e.state==="failed"?"slump":e.state==="answering"?"type":e.state==="working"?e.spot==="shelf"?"read":e.spot==="terminal"||e.spot==="sandbox"?"operate":e.spot==="board"?"write":e.spot==="table"?"talk":e.spot==="window"?"gaze":e.activity==="search"?"browse":e.activity==="read"?"paper":e.activity==="thinking"?"think":"type":jl.includes(t)?"gaze":t===Wa[0]||t.x===Wa[1].x&&t.z===Wa[1].z?"sip":"rest"}function $f(i,t,e,n,s="room"){let r=s,a=()=>e.pixelRatio??(r==="backdrop"?nv:Math.min(window.devicePixelRatio||1,1.25)),l=Math.min(Math.max(e.speed??1,.25),4),o=new Gr({antialias:!0,alpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:e.requireGpu===!0});o.setPixelRatio(a()),o.shadowMap.enabled=!0,o.shadowMap.type=Ki,o.shadowMap.autoUpdate=!1,o.outputColorSpace=We,o.toneMapping=Ys,o.toneMappingExposure=e.dark?1.05:1,o.domElement.classList.add("studio-canvas"),o.domElement.setAttribute("aria-hidden","true"),i.prepend(o.domElement);let c=new ks,h=new Je(30,1,.5,160),f=new Jr(h,o.domElement);f.target.copy(nr),f.enableDamping=!0,f.dampingFactor=.08,f.enablePan=!1,f.rotateSpeed=.6,f.zoomSpeed=.8,f.enabled=r==="room",i.dataset.mode=r,c.add(new Ws(e.dark?"#9fb0e0":"#fff6ea",e.dark?"#3a3040":"#b8a48c",e.dark?1.35:1.5));let u=new $i(e.dark?"#b9c8ff":"#fff1dc",e.dark?1.5:2.2);u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.camera.near=1,u.shadow.bias=-6e-4,u.shadow.radius=3,c.add(u,u.target);let p=new $i(e.dark?"#5b4b8a":"#cfe3ff",e.dark?.35:.6);p.position.set(9,5,-3),c.add(p);let x=Zl(),M=Gf({dark:e.dark,accent:e.accent,dressing:e.dressing},x),m="small",d=e.dark?"#3b4252":"#d8d2c8",v=ft.x1-ft.x0,A=ft.z1-ft.z0,b=new ee;for(let[Y,j]of[[ft.x1+.13,ft.z1+.13],[ft.x1+.13,ft.z0-.05],[ft.x0-.05,ft.z1+.13]])b.add(C(.26,ft.height,.26,.03),d,{x:Y,y:ft.height/2,z:j},"satin"),b.add(C(.3,.06,.3,.01),e.dark?"#4a5263":"#e6e0d6",{x:Y,y:ft.height-.03,z:j},"satin",!1);let S=b.build(),E=new ee;E.add(C(v+.5,.36,A+.5),e.dark?"#2b2f38":"#e9e4dc",{y:-.18},"matte",!1),E.add(C(v+.3,.02,A+.3),e.dark?"#353a45":"#d9d3c8",{y:.01},"matte",!1);for(let[Y,j,dt,St]of[[v+.5,.14,0,ft.z0-.18],[v+.5,.14,0,ft.z1+.18],[.14,A+.5,ft.x0-.18,0],[.14,A+.5,ft.x1+.18,0]])E.add(C(Y,.42,j,.02),d,{x:dt,y:.21,z:St},"satin");E.add(C(1.6,.6,1.1,.04),e.dark?"#4d5466":"#c9c3b8",{x:-3.2,y:.3,z:-2.6},"satin");for(let Y of[-.45,0,.45])E.add(Dt(.17,.17,.04,16),"#2a2d35",{x:-3.2+Y,y:.62,z:-2.6},"metal",!1);for(let Y=0;Y<2;Y+=1)for(let j=0;j<3;j+=1){let dt=.4+j*1.25,St=.6+Y*1.15;E.add(C(1.1,.04,.9,.01),e.dark?"#1c2a4a":"#2c4a7a",{x:dt,y:.42,z:St,rx:-.3},"satin"),E.add(C(.04,.32,.04),"#8a919c",{x:dt,y:.18,z:St-.3},"metal",!1)}E.add(Dt(.04,.05,1.6,8),d,{x:4.2,y:.8,z:-3.4},"metal"),E.add(ge(.09,10,8),"#ff3b30",{x:4.2,y:1.65,z:-3.4},"glow",!1);let R=new se;for(let Y of zi(E.build(),x))R.add(Y);let g=new ea(0),w=!1,T=new ee;T.add(C(v+2*ta,.5,A+2*ta,.04),e.dark?"#262a33":"#cfc8bc",{y:tu+.25},"matte",!1),T.add(C(v+2.2,.03,A+2.2),e.dark?"#2f4a3a":"#9cc49a",{y:-.36},"matte",!1),T.add(C(1.6,.035,1.1),e.dark?"#3a3f4b":"#e6e0d6",{x:4.4,y:-.355,z:ft.z1+.7},"matte",!1);for(let[Y,j]of[[-6.6,5.2],[6.6,5.2],[-6.6,-5],[6.7,-1]])T.add(hn(.4),"#4f8a5b",{x:Y,y:-.1,z:j},"matte"),T.add(hn(.26),"#6aa86f",{x:Y+.2,y:.1,z:j-.1},"matte");let P=new se;for(let Y of zi(T.build(),x))P.add(Y);c.add(R,P);let D=document.createElement("canvas");D.width=D.height=128;let G=D.getContext("2d");if(G){let Y=G.createRadialGradient(64,64,0,64,64,64);Y.addColorStop(0,e.dark?"rgba(0, 0, 0, 0.55)":"rgba(38, 48, 78, 0.28)"),Y.addColorStop(.5,e.dark?"rgba(0, 0, 0, 0.25)":"rgba(38, 48, 78, 0.12)"),Y.addColorStop(1,"rgba(0, 0, 0, 0)"),G.fillStyle=Y,G.fillRect(0,0,128,128)}let U=new Zi(D);U.colorSpace=We;let z=new kt(new Vs(v+9,A+9),new Se({map:U,transparent:!0,depthWrite:!1,toneMapped:!1}));z.rotation.x=-Math.PI/2,z.position.y=-.26,z.renderOrder=-1,c.add(z);let X=new ni(mf()),$=new Map,nt=[],N=e.reducedMotion,B=!1,J=!1,tt=null,ot=null,Mt="",Et="",xt="",K=!1,et=null,mt=()=>nt.length>=2,Pt=()=>tt===null?void 0:$.get(tt),wt=()=>mt()&&tt===null,qt=Y=>{let j=cn.degToRad(h.fov)/2,dt=Math.atan(Math.tan(j)*h.aspect);return Y/Math.sin(Math.min(j,dt))},Me=(Y,j,dt,St,_)=>{let I=new F().setFromSpherical(new Nn(1,j,dt)),V=new F(0,1,0).cross(I).normalize(),O=I.clone().cross(V),H=Math.tan(cn.degToRad(h.fov)/2),st=H*h.aspect,ct=new F,yt=0;for(let vt=0;vt<8;vt+=1){ct.set(vt&1?_.x:St.x,vt&2?_.y:St.y,vt&4?_.z:St.z).sub(Y);let Ut=ct.dot(I);yt=Math.max(yt,Ut+Math.abs(ct.dot(V))/st,Ut+Math.abs(ct.dot(O))/H)}return yt},Jt=()=>nt.length*Hi+.6,te=()=>{let Y=nt[0],j=Y?.members.get("lead"),dt=j?.person.position??Ga(0),St=j!==void 0&&j.actor.state!=="idle"&&j.actor.state!=="done"&&j.actor.state!=="stopped",_=new F(Math.cos(fc.azimuth),0,-Math.sin(fc.azimuth)),I=h.aspect<1,V=Y!==void 0&&[...Y.members.values()].some(ct=>!ct.actor.lead&&(ct.actor.state==="working"||ct.actor.state==="arriving"||ct.actor.state==="waiting")),O=(ct,yt)=>{if(!I)return ct;let vt=ct.radius*Math.tan(cn.degToRad(h.fov)/2);return{...ct,target:ct.target.clone().setY(ct.target.y-2*yt*vt/Math.sin(ct.polar))}};if(V)return O({target:nr.clone().addScaledVector(_,I?0:-.9),radius:qt(hc)*.52,...fc},.08);let H=e.centered===!0,st=nr.clone().lerp(new F(dt.x,.75,dt.z),H?1:I?.85:.7).addScaledVector(_,H||I?0:-1.1);return O({target:st,radius:qt(hc)*(St?.31:.38)*(H&&I?.85:1),...fc},H?.06:.18)},ne=()=>{if(r==="backdrop")return te();if(wt()){let dt=Jt(),St=new F(Math.cos(Za.azimuth),0,-Math.sin(Za.azimuth)).multiplyScalar(hc*.3),_=new F(nr.x,dt/2-.5,nr.z).add(St),I=new F(ft.x0-ta,tu,ft.z0-ta),V=new F(ft.x1+ta,nt.length*Hi+Yy,ft.z1+ta);return{target:_,radius:Me(_,Za.polar,Za.azimuth,I,V)*1.04,...Za}}let Y=Pt()?.index??0,j=nr.clone().setY(nr.y+Y*Hi);if(h.aspect<1){let dt=Y*Hi,St=new F(ft.x0,dt,ft.z0),_=new F(ft.x1,dt+ft.height,ft.z1);return{target:j,radius:Me(j,cc.polar,cc.azimuth,St,_)*1.02,...cc}}return{target:j,radius:qt(hc),...cc}},jt=()=>{let Y=new Nn().setFromVector3(h.position.clone().sub(f.target));return{target:f.target.clone(),radius:Y.radius,polar:Y.phi,azimuth:Y.theta}},ye=Y=>{f.target.copy(Y.target),h.position.setFromSpherical(new Nn(Y.radius,Y.polar,Y.azimuth)).add(Y.target),h.lookAt(Y.target)},De=()=>{let Y=ne();f.minDistance=Y.radius*.45,f.maxDistance=Y.radius*1.5,f.minPolarAngle=.35,f.maxPolarAngle=wt()?1.45:1.28,f.minAzimuthAngle=-.4,f.maxAzimuthAngle=1.5},ze=Y=>{let j=ne();if(!Y||N||!K){ot=null,f.enabled=r==="room",ye(j),De(),f.update();return}ot={from:jt(),to:j,start:performance.now()/1e3},f.enabled=!1},me=Y=>{if(!ot)return;let j=Zf(Math.min(1,(Y-ot.start)/dc)),{from:dt,to:St}=ot,_=Math.sin(j*Math.PI)*(wt()?.04:.08);ye({target:dt.target.clone().lerp(St.target,j),radius:cn.lerp(dt.radius,St.radius,j)*(1+_),polar:cn.lerp(dt.polar,St.polar,j),azimuth:cn.lerp(dt.azimuth,St.azimuth,j)}),Y-ot.start>=dc&&(ot=null,f.enabled=r==="room",ye(St),De(),f.update())},ve=(Y,j=!1)=>{let dt=N||j?0:dc,St=Pt();for(let V of nt){let O=mt()&&St!==void 0&&V.index>St.index;V.y.set(V.index*Hi+(O?uc:0),Y,dt)}let _=nt.length*Hi;mt()?w||(w=!0,g=new ea(_+uc)):w=!1,g.set(_+(mt()&&St!==void 0?uc:0),Y,dt);let I=wt()?`building|${nt.length}`:`floor|${St?.index??0}`;I!==Et&&(Et=I,ze(!j))},q=Y=>{let{actor:j,tag:dt,bubble:St}=Y;dt.dataset.state=j.state,dt.dataset.lead=j.lead?"true":"false",dt.querySelector(".studio-tag-name").textContent=j.name,dt.querySelector(".studio-tag-state").textContent=j.stateLabel,dt.setAttribute("aria-label",`${j.name}: ${j.stateLabel}`),Y.tagSize=null,St.textContent=j.bubble??"",St.hidden=!j.bubble,St.dataset.state=j.state},Xe=Y=>{let{view:j}=Y;Y.sign.dataset.busy=j.busy?"true":"false",Y.sign.querySelector(".studio-floor-number").textContent=j.number,Y.sign.querySelector(".studio-floor-title").textContent=j.title,Y.sign.querySelector(".studio-floor-summary").textContent=j.summary,Y.sign.setAttribute("aria-label",`${j.number} ${j.title}: ${j.summary}`),Y.signWidth=Y.sign.offsetWidth},be=(Y,j,dt,St)=>{let _=Ga(dt),I=!!j.leaves&&j.state!=="working"&&j.state!=="arriving"&&j.state!=="waiting"&&j.state!=="answering",V=new jr(j.id,j.look,Y.first&&!I?_:eu,e.accent,x);Y.first&&!I&&(V.heading=Math.atan2(_.face.x-_.x,_.face.z-_.z)),V.root.visible=!I,Y.group.add(V.root);let O=document.createElement("button");O.type="button",O.className="studio-tag",O.tabIndex=-1;let H=document.createElement("span");H.className="studio-tag-dot";let st=document.createElement("span");st.className="studio-tag-name";let ct=document.createElement("span");ct.className="studio-tag-state",O.append(H,st,ct),O.addEventListener("click",()=>n.pick(Y.id,j.id));let yt=document.createElement("div");yt.className="studio-bubble",t.append(yt,O);let vt={person:V,actor:j,desk:dt,tag:O,bubble:yt,since:St,idleNext:St+4+Math.random()*6,idlePlace:null,spotSince:St,errands:new Set(j.errand?[j.errand]:[]),errand:null,gone:I,enters:0,key:I?Is(Zr):"",tagSize:null};return q(vt),vt},L=Y=>{Y.person.dispose(),Y.tag.remove(),Y.bubble.remove()},y=(Y,j)=>{let dt=new se;dt.userData.floorId=Y.id;let St=Wf(M);St.aquarium.setFish(m),dt.add(St.group);let _=new se;for(let O of zi(S,x))_.add(O);dt.add(_);let I=document.createElement("button");I.type="button",I.className="studio-floor-sign",I.tabIndex=-1;for(let O of["studio-floor-number","studio-floor-title","studio-floor-summary"]){let H=document.createElement("span");H.className=O,I.append(H)}I.addEventListener("click",()=>n.pickFloor(Y.id)),I.style.visibility="hidden",t.append(I);let V={id:Y.id,index:j,view:Y,group:dt,room:St,posts:_,members:new Map,first:!0,notesSignature:"",y:new ea(j*Hi),sign:I,signWidth:0};return dt.position.y=j*Hi,c.add(dt),V},Z=Y=>{for(let j of Y.members.values())L(j);Y.members.clear(),Y.room.dispose(),Y.group.removeFromParent(),Y.sign.remove()},Q=(Y,j,dt)=>{let St=new Set(j.map(V=>V.id));for(let[V,O]of Y.members)St.has(V)||(L(O),Y.members.delete(V));let _=1,I=0;for(let V of j){let O=V.lead?0:_++,H=Y.members.get(V.id);if(!H){let st=be(Y,V,O,dt);!Y.first&&!st.gone&&(st.enters=dt+$y*I++),Y.members.set(V.id,st);continue}H.actor.state!==V.state&&(H.since=dt,V.state==="done"&&H.person.cheer(dt)),H.actor.spot!==V.spot&&(H.spotSince=dt),H.actor=V,H.desk=O,q(H)}Y.first=!1},it=Y=>{let j=performance.now()/1e3,dt=$.size===0,St=new Set(Y.map(H=>H.id));for(let[H,st]of $)St.has(H)||(Z(st),$.delete(H));let _=[],I=[];Y.forEach((H,st)=>{let ct=$.get(H.id);ct||(ct=y(H,st),$.set(H.id,ct),I.push(ct)),ct.index=st,ct.view=H,Xe(ct),Q(ct,H.cast,j),_.push(ct)});let V=mt();nt=_,mt()?(!V||tt!==null&&!$.has(tt))&&(tt=null):tt=nt[0]?.id??null;let O=Pt();for(let H of I){let st=mt()&&O!==void 0&&H.index>O.index,ct=H.index*Hi+(st?uc:0);H.y=new ea(ct+(wt()&&!dt&&!N?Zy:0)),H.y.set(ct,j,dc),H.group.position.y=H.y.value(j)}ve(j,dt)},_t=(Y,j)=>{let dt=new Map,St=(_,I)=>{for(let V of _){let O=Is(V);if(!dt.has(O))return dt.set(O,1),V}return I};for(let _ of Y.members.values()){let{actor:I,person:V}=_,O=Ga(_.desk),H=I.state==="idle"||I.state==="stopped"||I.state==="done"&&j-_.since>qf;I.errand&&!_.errands.has(I.errand)&&(_.errands.add(I.errand),N||(_.errand={phase:"fetch",at:null})),_.errand&&(H||I.state==="waiting"||I.state==="failed")&&(_.errand=null);let st=!!I.leaves&&(H||I.state==="failed"&&j-_.since>qf);!st&&_.gone&&(_.gone=!1,V.root.visible=!0);let ct;if(st)ct=Zr,_.key===Is(Zr)&&!V.walking&&!_.gone&&(_.gone=!0,V.root.visible=!1);else if(_.errand){let vt=_.errand,Ut=Yt=>_.key===Is(Yt)&&!V.walking;vt.phase==="fetch"&&Ut(kh)?(vt.at??(vt.at=j),j-vt.at>Qy&&(vt.phase="carry")):vt.phase==="carry"&&Ut(O)&&(_.errand=null),ct=_.errand?.phase==="fetch"?kh:O}else if(H){if(!N&&r==="room"&&j>_.idleNext&&!V.walking){let vt=[O,...Wa].filter(Ut=>Ut===O||!dt.has(Is(Ut)));_.idlePlace=vt[Math.floor(Math.random()*vt.length)]??O,_.idleNext=j+(I.lead?22:12)+Math.random()*16}ct=_.idlePlace??O}else _.idlePlace=null,_.idleNext=j+6,ct=I.spot==="shelf"?St(hf,O):I.spot==="terminal"?St(df,O):I.spot==="sandbox"?St(ff,O):I.spot==="door"?St([pf],O):I.spot==="table"?St(I.lead?[Yr[3],...Yr]:Yr,O):I.spot==="board"?St([uf],O):I.spot==="window"?jl[j-_.spotSince>jy&&!N?Math.floor((j-_.spotSince)/7)%2:0]:O;j<_.enters&&(ct={x:eu.x,z:eu.z,face:nu,sit:!1}),dt.set(Is(ct),1);let yt=Is(ct);yt!==_.key&&(_.key=yt,V.goTo(ct,X.path(V.position,ct))),V.action=rv(_,ct)}},Rt=(Y,j)=>{let{room:dt,members:St}=Y,_=new Map;for(let pt of St.values())pt.person.seated&&pt.key===Is(Ga(pt.desk))&&_.set(pt.desk,pt);dt.screens.forEach((pt,ke)=>{let oe=_.get(ke),gn=oe?.person.action,On=gn==="type"||gn==="think"||gn==="browse",Bn=gn==="browse";pt.emissive.set(Bn?e.dark?"#8ab4ea":"#9cc3f2":On?e.dark?"#3d7bd9":"#4b8fe6":"#203048"),pt.emissiveIntensity=On?(Bn?1:.9)+(N?0:Math.sin(j*(Bn?3:7)+ke)*(Bn?.14:.08)):oe?.45:.25});let I=[...St.values()].filter(pt=>!pt.actor.lead&&(pt.actor.state==="working"||pt.actor.state==="arriving")),V=I.map(pt=>pt.actor.look.shirt).join();if(V!==Y.notesSignature){Y.notesSignature=V;for(let pt of[...dt.notes.children])dt.notes.remove(pt),pt.material.dispose();I.forEach((pt,ke)=>{let oe=new kt(Jy,new Ee({color:pt.actor.look.shirt,roughness:.9}));oe.position.set(0,.22-Math.floor(ke/2)*.28,-.45+ke%2*.32),oe.rotation.x=(ke%2?-1:1)*.06,dt.notes.add(oe)})}let O=St.get("lead"),ct=[...St.values()].every(pt=>pt.actor.lead)&&O!==void 0&&(O.actor.state==="working"||O.actor.state==="answering"||O.actor.state==="waiting"||O.errand!==null)?e.dark?6:2.5:0;dt.deskLamp.intensity+=(ct-dt.deskLamp.intensity)*(N?1:.08),dt.printout.visible=[...St.values()].some(pt=>pt.errand?.phase==="fetch");let yt=[...St.values()].some(pt=>Math.hypot(pt.person.position.x-Yf.x,pt.person.position.z-Yf.z)<1),vt=dt.sandbox.door,Yt=(ue.door.x0+ue.door.x1)/2-(yt?(ue.door.x1-ue.door.x0)*.9:0);vt.position.x+=(Yt-vt.position.x)*(N?1:.12);let ie=[...St.values()].some(pt=>pt.actor.spot==="sandbox"&&pt.person.action==="operate"&&!pt.person.walking),Ft=[...St.values()].some(pt=>pt.actor.spot==="door"&&pt.actor.state==="waiting"),de=N?1:.75+Math.sin(j*3)*.25;dt.sandbox.strip.color.set(ie?"#38d39f":Ft?"#f2b33d":e.dark?"#3a4558":"#c4ccd6"),(ie||Ft)&&dt.sandbox.strip.color.multiplyScalar(de*1.4);let Be=[...St.values()].some(pt=>!pt.gone&&Math.hypot(pt.person.position.x-nu.x,pt.person.position.z-nu.z)<1.3);dt.entrance.rotation.y+=((Be?Ky:0)-dt.entrance.rotation.y)*(N?1:.14);let Ae=[...St.values()].some(pt=>pt.actor.state==="working"&&pt.actor.spot==="table");dt.ring.visible=Ae,Ae&&!N&&(dt.ring.rotation.z=j*.8,dt.ring.position.y=.95+Math.sin(j*2)*.03);let we=[...St.values()].some(pt=>pt.person.action==="operate"&&!pt.person.walking);dt.leds.forEach((pt,ke)=>{pt.color.setScalar(we&&!N?Math.sin(j*9+ke*Math.PI)>0?1.6:.25:.7)});let Ge=new Date;dt.clock.minute.rotation.z=-((Ge.getMinutes()+Ge.getSeconds()/60)/60)*Math.PI*2,dt.clock.hour.rotation.z=-((Ge.getHours()%12+Ge.getMinutes()/60)/12)*Math.PI*2},rt=Y=>{let j=ot===null&&g.done(Y);for(let st of nt)st.group.position.y=st.y.value(Y),j&&(j=st.y.done(Y));R.position.y=g.value(Y);let dt=Pt(),St=mt()&&(dt===void 0||!j);R.visible=St,P.visible=St,z.position.y=St?tu-.01:(dt?.group.position.y??0)-.26;for(let st of nt){let ct=!mt()||st===dt;st.group.visible=St||ct,st.posts.visible=St,st.room.lamps.forEach((yt,vt)=>{yt.visible=ct&&j||St&&vt===0}),st.room.deskLamp.visible=ct&&j}let _=St?Jt():ft.height,I=St?_/2-.5:(dt?.index??0)*Hi+1,V=St?Math.max(9,(15+.66*_)/2+1):9,O=`${I.toFixed(2)}|${V.toFixed(2)}`;if(O!==Mt){Mt=O,u.target.position.set(0,I,0),u.position.copy(iu).multiplyScalar(1+V/iu.length()).add(u.target.position);let st=u.shadow.camera;st.left=-V,st.right=V,st.top=V,st.bottom=-V,st.far=2*(iu.length()+V)+10,st.updateProjectionMatrix()}let H=`${dt===void 0&&mt()?"building":"floor"}|${j}`;return H!==xt&&(xt=H,t.dataset.view=dt===void 0&&mt()?"building":"floor",t.dataset.moving=j?"false":"true"),j},lt=new F,Tt=(Y,j,dt)=>(lt.set(Y,j,dt).project(h),{x:(lt.x*.5+.5)*i.clientWidth,y:(-lt.y*.5+.5)*i.clientHeight,z:lt.z,visible:lt.z<1&&Math.abs(lt.x)<1.2&&Math.abs(lt.y)<1.2}),Bt=Y=>{let j=jt(),dt=te(),St=N?1:1-Math.exp(-Y*1.4);return j.target.distanceTo(dt.target)+Math.abs(j.radius-dt.radius)*.2+Math.abs(j.polar-dt.polar)+Math.abs(j.azimuth-dt.azimuth)<.01?!1:(ye({target:j.target.lerp(dt.target,St),radius:cn.lerp(j.radius,dt.radius,St),polar:cn.lerp(j.polar,dt.polar,St),azimuth:cn.lerp(j.azimuth,dt.azimuth,St)}),!0)},Lt=()=>{let Y=Pt(),j=wt()&&ot===null;for(let dt of nt){let St=dt.group.position.y,_=(!mt()||dt===Y)&&ot===null,I=[...dt.members.values()].map(st=>({member:st,point:Tt(st.person.position.x,St+st.person.top+.12,st.person.position.z)})).sort((st,ct)=>st.point.z-ct.point.z),V=[];for(let{member:st,point:ct}of I){let yt=_&&ct.visible&&!st.gone,vt=!1;if(yt){let Yt=st.tagSize;Yt||(st.tag.dataset.compact="false",Yt=[st.tag.offsetWidth,st.tag.offsetHeight],Yt[0]>0&&(st.tagSize=Yt));let[ie,Ft]=Yt,de=[ct.x-ie/2,ct.y-Ft,ct.x+ie/2,ct.y];vt=V.some(([Be,Ae,we,Ge])=>de[0]<we+2&&de[2]>Be-2&&de[1]<Ge+2&&de[3]>Ae-2),vt||V.push(de)}st.tag.dataset.compact!==String(vt)&&(st.tag.dataset.compact=String(vt)),st.tag.style.transform=`translate(${ct.x.toFixed(1)}px, ${ct.y.toFixed(1)}px) translate(-50%, -100%)`,st.bubble.style.transform=`translate(${ct.x.toFixed(1)}px, ${(ct.y-30).toFixed(1)}px) translate(-50%, -100%)`,st.tag.style.visibility=yt?"visible":"hidden",st.bubble.style.visibility=yt?"visible":"hidden";let Ut=String(Math.round((1-ct.z)*1e4));st.tag.style.zIndex=Ut,st.bubble.style.zIndex=Ut}let O=Tt(ft.x1+.4,St+ft.height*.5,ft.z0+.6),H=Math.max(8,Math.min(O.x+12,i.clientWidth-dt.signWidth-8));dt.sign.style.transform=`translate(${H.toFixed(1)}px, ${O.y.toFixed(1)}px) translate(0, -50%)`,dt.sign.style.visibility=j&&O.visible?"visible":"hidden",dt.sign.dataset.hover=et===dt.id?"true":"false"}},At=()=>{o.setPixelRatio(a());let Y=Math.max(1,i.clientWidth),j=Math.max(1,i.clientHeight);o.setSize(Y,j,!1),h.aspect=Y/j,h.updateProjectionMatrix(),!K&&i.clientWidth>0&&(K=!0,ze(!1))},Ht=new ResizeObserver(()=>{At(),wn()});Ht.observe(i),At();let Vt=new Xs,Wt=new Xt,W=null,It=Y=>{for(let j=Y;j;j=j.parent)if(typeof j.userData.floorId=="string")return j.userData.floorId;return null},ht=Y=>{if(ot)return null;let j=o.domElement.getBoundingClientRect();if(Wt.set((Y.clientX-j.left)/j.width*2-1,-((Y.clientY-j.top)/j.height)*2+1),Vt.setFromCamera(Wt,h),wt()){let I=Vt.intersectObjects(nt.map(O=>O.group),!0)[0],V=I?It(I.object):null;return V?{floor:V,person:null}:null}let dt=Pt()??nt[0];if(!dt)return null;let St=Vt.intersectObjects([...dt.members.values()].filter(I=>!I.gone).map(I=>I.person.root),!0)[0],_=St?St.object.userData.personId??null:null;return _?{floor:dt.id,person:_}:null},Ct=0,zt=()=>{Ct=performance.now()+1500,wn()},k=Y=>{W={x:Y.clientX,y:Y.clientY},zt()},at=Y=>{if(W&&Math.hypot(Y.clientX-W.x,Y.clientY-W.y)<5){let j=su(t,Y.clientX,Y.clientY),dt=j?null:ht(Y);j?j.click():dt?.person?n.pick(dt.floor,dt.person):dt&&n.pickFloor(dt.floor)}W=null},ut=Y=>{if(Y.buttons){zt();return}let j=ht(Y);et=j&&!j.person?j.floor:null,o.domElement.style.cursor=j?"pointer":"grab"},gt=()=>{et=null};o.domElement.addEventListener("pointerdown",k),o.domElement.addEventListener("pointerup",at),o.domElement.addEventListener("pointermove",ut),o.domElement.addEventListener("pointerleave",gt),o.domElement.addEventListener("wheel",zt,{passive:!0});let bt=Y=>Y.preventDefault();o.domElement.addEventListener("webglcontextlost",bt);let re=()=>wn();o.domElement.addEventListener("webglcontextrestored",re);let Ot=0,Ie=performance.now(),Ne=0,Ke=0,rn=0,En=!0,is=performance.now(),sr=!0,Ln=!0,Mi=0,ss=0,$a=()=>nt.some(Y=>[...Y.members.values()].some(j=>j.actor.state==="working"||j.actor.state==="answering"||j.actor.state==="arriving"||j.actor.state==="waiting")),Ls=()=>{cancelAnimationFrame(Ot),window.clearTimeout(Mi),Ot=0,Mi=0};function wn(){is=performance.now(),sr=!0,i.dataset.sleeping="false",Ot===0&&Ln&&!J&&!document.hidden&&(window.clearTimeout(Mi),Mi=0,Ie=performance.now(),Ot=requestAnimationFrame(Ds))}let zs=Y=>{if(Y<=50){Ot=requestAnimationFrame(Ds);return}Mi=window.setTimeout(()=>{Mi=0,Ot===0&&Ln&&!J&&!document.hidden&&(Ot=requestAnimationFrame(Ds))},Y-16)},na=Y=>ot?Xf:r==="backdrop"?En||Y<ss?iv:sv:En||Y<Ct||Y<ss?Xf:tv,Ds=Y=>{if(Ot=0,J||!Ln||document.hidden)return;let j=na(Y);if(Y-Ne<j-2){zs(j-(Y-Ne));return}Ne=Y;let dt=performance.now(),St=Math.min(.05,(Y-Ie)/1e3)*l;Ie=Y;let _=Y/1e3,I=!1;if(!B)for(let O of nt){_t(O,_);for(let H of O.members.values())H.person.update(St,_,N),I||(I=H.person.walking);Rt(O,_),O.room.aquarium.tick(_,St,N)}En=rt(_)===!1||I||ot!==null,ot?me(_):r==="backdrop"?En=Bt(St)||En:f.update(),(En||sr||Y<ss)&&(o.shadowMap.needsUpdate=!0,sr=!1),o.render(c,h),r==="room"&&Lt(),rn+=performance.now()-dt,Ke+=1,Ke>=60&&(i.dataset.drawCalls=String(o.info.render.calls),i.dataset.triangles=String(o.info.render.triangles),i.dataset.frameMs=(rn/Ke).toFixed(2),Ke=0,rn=0);let V=performance.now();(En||V<Ct||V<ss||$a()&&!B)&&(is=V),V-is<ev?zs(na(V)):i.dataset.sleeping="true"},Ka=()=>{document.hidden||wn()};return document.addEventListener("visibilitychange",Ka),Ot=requestAnimationFrame(Ds),{update(Y){J||(it(Y),wn())},focus(Y){J||!mt()||(tt=Y!==null&&$.has(Y)?Y:null,ve(performance.now()/1e3),wn())},setPaused(Y){B=Y,wn()},setModel(Y){let j=Cf(Y);if(j!==m){m=j;for(let dt of $.values())dt.room.aquarium.setFish(m);wn()}},setMode(Y){J||Y===r||(r=Y,i.dataset.mode=Y,f.enabled=!1,At(),ze(!0),wn())},setActive(Y){J||Y===Ln||(Ln=Y,i.dataset.active=String(Y),Ln?wn():Ls())},resetView(){ze(!0),wn()},exercise(Y){J||(ss=performance.now()+Y,wn())},frame(){return o.shadowMap.needsUpdate=!0,o.render(c,h),o.domElement},calm(){return!En},dispose(){J=!0,Ls(),document.removeEventListener("visibilitychange",Ka),Ht.disconnect(),o.domElement.removeEventListener("pointerdown",k),o.domElement.removeEventListener("pointerup",at),o.domElement.removeEventListener("pointermove",ut),o.domElement.removeEventListener("pointerleave",gt),o.domElement.removeEventListener("wheel",zt),o.domElement.removeEventListener("webglcontextlost",bt),o.domElement.removeEventListener("webglcontextrestored",re),f.dispose();for(let Y of $.values())Z(Y);$.clear(),nt=[],R.removeFromParent(),P.removeFromParent();for(let Y of[R,P])Y.traverse(j=>{j instanceof kt&&j.geometry.dispose()});for(let Y of S)Y.geometry.dispose();z.removeFromParent(),z.geometry.dispose(),z.material.dispose(),U.dispose(),M.dispose(),$l(x),o.dispose(),o.forceContextLoss(),o.domElement.remove()}}}var av=1e3/30,ov=1e3/12,lv=4e3,cv=1.1,hv=.7,ru=new F(-5,11,8),au="__hover",uv=6e4,ir=null,Kf=0;function ou({renderer:i,finishes:t}){$l(t),i.dispose(),i.forceContextLoss()}function dv(){window.clearTimeout(Kf);let i=ir;if(ir=null,i&&!i.renderer.getContext().isContextLost())return i;i&&ou(i);let t=new Gr({antialias:!0,alpha:!0,powerPreference:"low-power"});return t.shadowMap.enabled=!0,t.shadowMap.type=Ki,t.shadowMap.autoUpdate=!1,t.outputColorSpace=We,t.toneMapping=Ys,t.domElement.classList.add("studio-canvas"),t.domElement.setAttribute("aria-hidden","true"),{renderer:t,finishes:Zl()}}function fv(i){i.renderer.domElement.remove(),ir&&ou(ir),ir=i,Kf=window.setTimeout(()=>{ir===i&&(ir=null,ou(i))},uv)}function pv(i){return i<.5?4*i*i*i:1-(-2*i+2)**3/2}function mv(i){return 1-(1-i)**3}function gv(i){return i*i*(2-i)}function Jf(i,t,e,n,s){let r=performance.now(),a=dv(),{renderer:l}=a;l.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),l.toneMappingExposure=e.dark?1.05:1,l.domElement.style.cursor="",delete i.dataset.drawn,delete i.dataset.leaving,i.prepend(l.domElement);let o=new ks,c=new Je(30,1,.5,260),h=new Jr(c,l.domElement);h.enableDamping=!0,h.dampingFactor=.08,h.enablePan=!1,h.rotateSpeed=.6,h.zoomSpeed=.8,o.add(new Ws(e.dark?"#9fb0e0":"#fff6ea",e.dark?"#3a3040":"#b8a48c",e.dark?1.35:1.5));let f=new $i(e.dark?"#b9c8ff":"#fff1dc",e.dark?1.5:2.2);f.castShadow=!0,f.shadow.mapSize.set(1024,1024),f.shadow.camera.near=1,f.shadow.bias=-6e-4,f.shadow.radius=3,o.add(f,f.target);let u=new $i(e.dark?"#5b4b8a":"#cfe3ff",e.dark?.35:.6);u.position.set(9,5,-3),o.add(u);let{finishes:p}=a,x=new se;o.add(x);let M=e.reducedMotion,m=[],d=n({root:x,finishes:p,options:e,still:M,pickable(k,at){k.traverse(ut=>{typeof at=="function"?ut.userData.pickInstance=at:ut.userData.pick=at}),m.push(k)}}),{min:v,max:A}=d.frame,b=new F((v.x+A.x)/2,(v.y+A.y)/2,(v.z+A.z)/2),S=Math.max(A.x-v.x,A.z-v.z)/2+2;f.target.position.copy(b),f.position.copy(ru).multiplyScalar(1+S/ru.length()).add(b),Object.assign(f.shadow.camera,{left:-S,right:S,top:S,bottom:-S,far:2*(ru.length()+S)+10}),f.shadow.camera.updateProjectionMatrix();let E=(d.lamps??[]).map(k=>{let at=new Ri(k.colour??"#ffcf8a",e.dark?9:2.5,9,1.4);return at.position.set(k.x,k.y,k.z),o.add(at),at}),R=(k,at,ut)=>{let gt=new F().setFromSpherical(new Nn(1,at,ut)),bt=new F(0,1,0).cross(gt).normalize(),re=gt.clone().cross(bt),Ot=Math.tan(cn.degToRad(c.fov)/2),Ie=Ot*c.aspect,Ne=new F,Ke=0;for(let rn=0;rn<8;rn+=1){Ne.set(rn&1?A.x:v.x,rn&2?A.y:v.y,rn&4?A.z:v.z).sub(k);let En=Ne.dot(gt);Ke=Math.max(Ke,En+Math.abs(Ne.dot(bt))/Ie,En+Math.abs(Ne.dot(re))/Ot)}return Ke},g=()=>{let k=c.aspect<1,at=k?Math.max(.45,d.frame.polar-.25):d.frame.polar;return{target:b.clone(),radius:R(b,at,d.frame.azimuth)*(k?.9:1.03),polar:at,azimuth:d.frame.azimuth}},w=()=>{let k=new Nn().setFromVector3(c.position.clone().sub(h.target));return{target:h.target.clone(),radius:k.radius,polar:k.phi,azimuth:k.theta}},T=k=>{h.target.copy(k.target),c.position.setFromSpherical(new Nn(k.radius,k.polar,k.azimuth)).add(k.target),c.lookAt(k.target)},P=()=>{let k=g();h.minDistance=k.radius*.4,h.maxDistance=k.radius*1.5,h.minPolarAngle=.3,h.maxPolarAngle=1.4,h.minAzimuthAngle=k.azimuth-1.1,h.maxAzimuthAngle=k.azimuth+1},D=null,G=!1,U=(k,at,ut,gt=pv,bt=!1)=>{if(M||at<=0){T(k),h.update(),ut?.();return}D={from:w(),to:k,start:performance.now()/1e3,seconds:at,easing:gt,...bt?{arriving:bt}:{},...ut?{done:ut}:{}},h.enabled=!1},z=k=>{if(!D)return;let at=D.easing(Math.min(1,(k-D.start)/D.seconds)),{from:ut,to:gt}=D;if(T({target:ut.target.clone().lerp(gt.target,at),radius:cn.lerp(ut.radius,gt.radius,at),polar:cn.lerp(ut.polar,gt.polar,at),azimuth:cn.lerp(ut.azimuth,gt.azimuth,at)}),k-D.start>=D.seconds){let bt=D.done;D=null,h.enabled=!0,h.update(),bt?.()}},X=new Map,$=!0,nt=performance.now(),N=4e3,B=k=>{let{actor:at,tag:ut,bubble:gt}=k;ut.dataset.state=at.state,ut.querySelector(".studio-tag-name").textContent=at.name,ut.querySelector(".studio-tag-state").textContent=at.stateLabel,ut.setAttribute("aria-label",`${at.name}: ${at.stateLabel}`),gt.textContent=at.bubble??"",gt.hidden=!at.bubble,gt.dataset.state=at.state},J=k=>{let at=$||performance.now()-nt<N,ut=at||!d.floor?k.place:d.floor.door,gt=new jr(k.id,k.look,ut,e.accent,p);at&&(gt.heading=Math.atan2(k.place.face.x-k.place.x,k.place.face.z-k.place.z)),x.add(gt.root);let bt=document.createElement("button");bt.type="button",bt.className="studio-tag",bt.tabIndex=-1;for(let Ie of["studio-tag-dot","studio-tag-name","studio-tag-state"]){let Ne=document.createElement("span");Ne.className=Ie,bt.append(Ne)}bt.addEventListener("click",()=>{Ot.actor.pick&&s.pick(Ot.actor.pick)});let re=document.createElement("div");re.className="studio-bubble",t.append(re,bt);let Ot={person:gt,actor:k,tag:bt,bubble:re,key:""};return B(Ot),Ot},tt=k=>{k.person.dispose(),k.tag.remove(),k.bubble.remove()},ot=new Map,Mt={},Et=null,xt=k=>{for(let[at,ut]of ot)k[at]||(ut.element.remove(),ot.delete(at));for(let[at,ut]of Object.entries(k)){let gt=ot.get(at);if(!gt){let Ot=document.createElement("button");Ot.type="button",Ot.className="studio-floor-sign place-sign",Ot.tabIndex=-1;for(let Ie of["studio-floor-title","studio-floor-summary"]){let Ne=document.createElement("span");Ne.className=Ie,Ot.append(Ne)}Ot.addEventListener("click",()=>{let Ie=ot.get(at)?.label.pick;Ie&&s.pick(Ie)}),t.append(Ot),gt={element:Ot,label:ut,width:0,height:0},ot.set(at,gt)}gt.label=ut;let{element:bt}=gt;bt.dataset.busy=ut.tone==="busy"?"true":"false",bt.dataset.tone=ut.tone??"",bt.dataset.pick=ut.pick?"true":"false",bt.querySelector(".studio-floor-title").textContent=ut.title;let re=bt.querySelector(".studio-floor-summary");re.textContent=ut.detail??"",re.hidden=!ut.detail,bt.setAttribute("aria-label",ut.detail?`${ut.title}: ${ut.detail}`:ut.title),gt.width=bt.offsetWidth,gt.height=bt.offsetHeight}},K=!1,et=!1,mt=k=>{let at=performance.now()/1e3,{people:ut,labels:gt}=d.update(k,at),bt=new Set(ut.map(Ot=>Ot.id));for(let[Ot,Ie]of X)bt.has(Ot)||(tt(Ie),X.delete(Ot));for(let Ot of ut){let Ie=X.get(Ot.id);Ie?(Ie.actor.state!==Ot.state&&Ot.state==="done"&&Ie.person.cheer(at),Ie.actor=Ot,B(Ie)):X.set(Ot.id,J(Ot))}$=!1,Mt=gt;let re=Et?d.hover?.(Et)??null:null;xt(re?{...gt,[au]:re}:gt)},Pt=new F,wt=(k,at,ut)=>(Pt.set(k,at,ut).project(c),{x:(Pt.x*.5+.5)*i.clientWidth,y:(-Pt.y*.5+.5)*i.clientHeight,z:Pt.z,visible:Pt.z<1&&Math.abs(Pt.x)<1.15&&Math.abs(Pt.y)<1.15}),qt=()=>{for(let gt of X.values()){let bt=wt(gt.person.position.x,gt.person.top+.12,gt.person.position.z),re=bt.visible;gt.tag.style.transform=`translate(${bt.x.toFixed(1)}px, ${bt.y.toFixed(1)}px) translate(-50%, -100%)`,gt.bubble.style.transform=`translate(${bt.x.toFixed(1)}px, ${(bt.y-30).toFixed(1)}px) translate(-50%, -100%)`,gt.tag.style.visibility=re?"visible":"hidden",gt.bubble.style.visibility=re?"visible":"hidden";let Ot=String(Math.round((1-bt.z)*1e4));gt.tag.style.zIndex=Ot,gt.bubble.style.zIndex=Ot}let k=(gt,bt)=>gt===au?0:bt.label.tone==="alert"?1:bt.label.tone==="busy"?2:3,at=[...ot.entries()].map(([gt,bt])=>({id:gt,sign:bt,point:wt(bt.label.at.x,bt.label.at.y,bt.label.at.z)})).sort((gt,bt)=>k(gt.id,gt.sign)-k(bt.id,bt.sign)||gt.point.z-bt.point.z),ut=[];for(let{sign:gt,point:bt}of at){let re=Math.max(8,Math.min(bt.x-gt.width/2,i.clientWidth-gt.width-8)),Ot=[re,bt.y-gt.height,re+gt.width,bt.y],Ie=!ut.some(([Ke,rn,En,is])=>Ot[0]<En+3&&Ot[2]>Ke-3&&Ot[1]<is+3&&Ot[3]>rn-3),Ne=bt.visible&&Ie;Ne&&ut.push(Ot),gt.element.style.transform=`translate(${re.toFixed(1)}px, ${bt.y.toFixed(1)}px) translate(0, -100%)`,gt.element.style.visibility=Ne?"visible":"hidden",gt.element.style.zIndex=String(Math.round((1-bt.z)*1e4))}t.dataset.moving=D?"true":"false"},Me=!1,Jt=!1,te=null,ne=()=>{!te||!Jt||(U(te,cv,void 0,mv,!0),te=null)},jt=()=>{let k=Math.max(1,i.clientWidth),at=Math.max(1,i.clientHeight);if(l.setSize(k,at,!1),c.aspect=k/at,c.updateProjectionMatrix(),!Me&&i.clientWidth>0){Me=!0;let ut=g();T({...ut,radius:ut.radius*1.25,polar:Math.max(.35,ut.polar-.12),azimuth:ut.azimuth+.22}),P(),te=ut,ne()}else Me&&!G&&(P(),D?.arriving?D.to=g():te?te=g():D||(T(g()),h.update()))},ye=new ResizeObserver(()=>{jt(),Wt()});ye.observe(i),jt();let De=new Xs,ze=new Xt,me=null,ve=0,q=k=>{if(D)return null;let at=l.domElement.getBoundingClientRect();ze.set((k.clientX-at.left)/at.width*2-1,-((k.clientY-at.top)/at.height)*2+1),De.setFromCamera(ze,c);let ut=[...X.values()].map(gt=>gt.person.root);for(let gt of De.intersectObjects([...ut,...m],!0)){let bt=gt.object.userData.personId,re=gt.object.userData.pickInstance,Ot=bt?X.get(bt)?.actor.pick:re&&gt.instanceId!==void 0?re(gt.instanceId):gt.object.userData.pick;if(Ot)return Ot}return null},Xe=k=>{me={x:k.clientX,y:k.clientY},ve=performance.now()+1500,G=!0,Wt()},be=k=>{if(me&&Math.hypot(k.clientX-me.x,k.clientY-me.y)<5){let at=su(t,k.clientX,k.clientY),ut=at?null:q(k);at?at.click():ut&&s.pick(ut)}me=null},L=k=>{if(k.buttons){ve=performance.now()+1500,Wt();return}let at=q(k);if(l.domElement.style.cursor=at?"pointer":"grab",at!==Et){Et=at;let ut=at?d.hover?.(at)??null:null;xt(ut?{...Mt,[au]:ut}:Mt)}},y=()=>{Et!==null&&(Et=null,xt(Mt))},Z=()=>{ve=performance.now()+1500,G=!0,Wt()},Q=k=>k.preventDefault();l.domElement.addEventListener("pointerdown",Xe),l.domElement.addEventListener("pointerup",be),l.domElement.addEventListener("pointermove",L),l.domElement.addEventListener("pointerleave",y),l.domElement.addEventListener("wheel",Z,{passive:!0}),l.domElement.addEventListener("webglcontextlost",Q);let it=()=>Wt();l.domElement.addEventListener("webglcontextrestored",it);let _t=0,Rt=0,rt=performance.now(),lt=!0,Tt=0,Bt=0,Lt=performance.now(),At=!0,Ht=()=>[...X.values()].some(k=>k.actor.state==="working"||k.actor.state==="waiting"),Vt=0;function Wt(){Lt=performance.now(),At=!0,i.dataset.sleeping="false",_t===0&&!et&&!document.hidden&&Jt&&(window.clearTimeout(Vt),Vt=0,rt=performance.now(),_t=requestAnimationFrame(ht))}let W=k=>{if(k<=50){_t=requestAnimationFrame(ht);return}Vt=window.setTimeout(()=>{Vt=0,_t===0&&!et&&!document.hidden&&(_t=requestAnimationFrame(ht))},k-16)},It=k=>lt||k<ve||D?av:ov,ht=k=>{if(_t=0,et||document.hidden)return;let at=It(k);if(k-Rt<at-2){W(at-(k-Rt));return}Rt=k;let ut=performance.now(),gt=Math.min(.05,(k-rt)/1e3);rt=k;let bt=k/1e3,re=!1;if(!K){for(let Ie of X.values()){let{actor:Ne,person:Ke}=Ie,rn=`${Ne.place.x.toFixed(2)},${Ne.place.z.toFixed(2)}`;rn!==Ie.key&&(Ie.key=rn,Ke.goTo(Ne.place,d.floor?d.floor.grid.path(Ke.position,Ne.place):[Ne.place])),Ke.action=Ne.action,Ke.update(gt,bt,M),re||(re=Ke.walking)}re=d.tick(bt,gt)||re}lt=re||D!==null,D?z(bt):h.update(),(lt||At)&&(l.shadowMap.needsUpdate=!0,At=!1),l.render(o,c),qt(),i.dataset.drawn!=="true"&&(i.dataset.drawn="true",i.dataset.firstFrameMs=String(Math.round(performance.now()-r))),Bt+=performance.now()-ut,Tt+=1,Tt>=60&&(i.dataset.drawCalls=String(l.info.render.calls),i.dataset.triangles=String(l.info.render.triangles),i.dataset.frameMs=(Bt/Tt).toFixed(2),Tt=0,Bt=0);let Ot=performance.now();(lt||Ot<ve||Ht()&&!K)&&(Lt=Ot),Ot-Lt<lv?W(It(Ot)):i.dataset.sleeping="true"},Ct=()=>{document.hidden||Wt()};document.addEventListener("visibilitychange",Ct);let zt=()=>{et||Jt||(Jt=!0,ne(),Wt())};return typeof l.compileAsync=="function"?l.compileAsync(o,c).then(zt,zt):zt(),{update(k){et||(mt(k),Wt())},setPaused(k){K=k,Wt()},resetView(){U(g(),.9),Wt()},approach(k){let at=d.target?.(k);if(!at||et)return Promise.resolve();let ut=w();return Wt(),i.dataset.leaving="true",new Promise(gt=>U({target:new F(at.x,at.y,at.z),radius:ut.radius*.35,polar:Math.min(ut.polar+.15,1.3),azimuth:ut.azimuth},hv,gt,gv))},dispose(){et=!0,cancelAnimationFrame(_t),window.clearTimeout(Vt),document.removeEventListener("visibilitychange",Ct),ye.disconnect(),l.domElement.removeEventListener("pointerdown",Xe),l.domElement.removeEventListener("pointerup",be),l.domElement.removeEventListener("pointermove",L),l.domElement.removeEventListener("pointerleave",y),l.domElement.removeEventListener("wheel",Z),l.domElement.removeEventListener("webglcontextlost",Q),l.domElement.removeEventListener("webglcontextrestored",it),h.dispose();for(let k of X.values())tt(k);X.clear();for(let k of ot.values())k.element.remove();ot.clear(),d.dispose();for(let k of E)k.dispose();f.dispose(),u.dispose(),x.removeFromParent(),fv(a)}}}var xv={campus:sf,library:bf,site:Mf,duty:xf,desk:gf};window.AgentStudio={createStudioScene:$f,createPlaceScene:Jf,places:xv};})();
