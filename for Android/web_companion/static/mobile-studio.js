(()=>{var W0=Object.defineProperty;var X0=(n,e,t)=>e in n?W0(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ct=(n,e,t)=>X0(n,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},du=0,hd=1,hu=2;var rs=1,uu=2,Yr=3,Is=0,Fn=1,Bi=2,ki=0,Zr=1,ud=2,fd=3,pd=4,fu=5;var ir=100,pu=101,mu=102,gu=103,xu=104,yu=200,_u=201,vu=202,bu=203,md=204,gd=205,Mu=206,Su=207,Eu=208,wu=209,Tu=210,Au=211,Ru=212,Cu=213,Pu=214,Uo=0,Fo=1,Oo=2,Nr=3,Bo=4,ko=5,Ho=6,Vo=7,xd=0,Iu=1,zu=2,vi=0,yd=1,_d=2,vd=3,sr=4,bd=5,Md=6,Sd=7;var Ed=300,zs=301,rr=302,ul=303,fl=304,Va=306,Ni=1e3,Di=1001,Go=1002,mn=1003,Lu=1004;var Ga=1005;var wn=1006,pl=1007;var Ls=1008;var Xn=1009,wd=1010,Td=1011,$r=1012,ml=1013,bi=1014,ri=1015,Mi=1016,gl=1017,xl=1018,Kr=1020,Ad=35902,Rd=35899,Cd=1021,Pd=1022,ai=1023,Ui=1026,Ds=1027,yl=1028,_l=1029,Ns=1030,vl=1031;var bl=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Ml=35840,Sl=35841,El=35842,wl=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Pl=37489,Za=37490,Il=37491,zl=37808,Ll=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,Bl=37815,kl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,Zl=36495,$l=36283,Kl=36284,$a=36285,Jl=36286;var Ea=2300,Wo=2301,Do=2302,nd=2303,id=2400,sd=2401,rd=2402;var Du=3200;var jl=0,Nu=1,as="",Jt="srgb",wa="srgb-linear",Ta="linear",Dt="srgb";var No=7680;var Uu=519,Fu=512,Ou=513,Bu=514,Ql=515,ku=516,Hu=517,ec=518,Vu=519,Gu=35044;var Id="300 es",xi=2e3,Ur=2001;function q0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Y0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wu(){let n=Aa("canvas");return n.style.display="block",n}var Oh={},Fr=null;function zd(...n){let e="THREE."+n.shift();Fr?Fr("log",e,...n):console.log(e,...n)}function Xu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=Xu(n);let e="THREE."+n.shift();if(Fr)Fr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Xu(n);let e="THREE."+n.shift();if(Fr)Fr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ks(...n){let e=n.join(" ");e in Oh||(Oh[e]=!0,Ke(...n))}function qu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Yu={[Uo]:Fo,[Oo]:Ho,[Bo]:Vo,[Nr]:ko,[Fo]:Uo,[Ho]:Oo,[Vo]:Bo,[ko]:Nr},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,Ma=Math.PI/180,Or=180/Math.PI;function Jr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function Ld(n,e){return(n%e+e)%e}function Z0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function $0(n,e,t){return n!==e?(t-n)/(e-n):0}function Sa(n,e,t){return(1-t)*n+t*e}function K0(n,e,t,i){return Sa(n,e,1-Math.exp(-t*i))}function J0(n,e=1){return e-Math.abs(Ld(n,e*2)-e)}function j0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Q0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ep(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tp(n,e){return n+Math.random()*(e-n)}function np(n){return n*(.5-Math.random())}function ip(n){n!==void 0&&(Bh=n);let e=Bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sp(n){return n*Ma}function rp(n){return n*Or}function ap(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function op(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),u=r((e-i)/2),h=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*u,l*h,o*c);break;case"YZY":n.set(l*h,o*d,l*u,o*c);break;case"ZXZ":n.set(l*u,l*h,o*d,o*c);break;case"XZX":n.set(o*d,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*d,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*d,o*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var xn={DEG2RAD:Ma,RAD2DEG:Or,generateUUID:Jr,clamp:gt,euclideanModulo:Ld,mapLinear:Z0,inverseLerp:$0,lerp:Sa,damp:K0,pingpong:J0,smoothstep:j0,smootherstep:Q0,randInt:ep,randFloat:tp,randFloatSpread:np,seededRandom:ip,degToRad:sp,radToDeg:rp,isPowerOfTwo:ap,ceilPowerOfTwo:op,floorPowerOfTwo:lp,setQuaternionFromProperEuler:cp,normalize:Nn,denormalize:Lr},Od=class Od{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Od.prototype.isVector2=!0;var Ye=Od,tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3],h=r[a+0],p=r[a+1],g=r[a+2],S=r[a+3];if(u!==S||l!==h||c!==p||d!==g){let m=l*h+c*p+d*g+u*S;m<0&&(h=-h,p=-p,g=-g,S=-S,m=-m);let f=1-o;if(m<.9995){let b=Math.acos(m),R=Math.sin(b);f=Math.sin(f*b)/R,o=Math.sin(o*b)/R,l=l*f+h*o,c=c*f+p*o,d=d*f+g*o,u=u*f+S*o}else{l=l*f+h*o,c=c*f+p*o,d=d*f+g*o,u=u*f+S*o;let b=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=b,c*=b,d*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*u+l*p-c*h,e[t+1]=l*g+d*h+c*u-o*p,e[t+2]=c*g+d*p+o*h-l*u,e[t+3]=d*g-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),u=o(r/2),h=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"YXZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"ZXY":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"ZYX":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"YZX":this._x=h*d*u+c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u-h*p*g;break;case"XZY":this._x=h*d*u-c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u+h*p*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bd=class Bd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bd.prototype.isVector3=!0;var U=Bd,Nc=new U,kh=new tn,kd=class kd{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],p=i[5],g=i[8],S=s[0],m=s[3],f=s[6],b=s[1],R=s[4],M=s[7],E=s[2],w=s[5],C=s[8];return r[0]=a*S+o*b+l*E,r[3]=a*m+o*R+l*w,r[6]=a*f+o*M+l*C,r[1]=c*S+d*b+u*E,r[4]=c*m+d*R+u*w,r[7]=c*f+d*M+u*C,r[2]=h*S+p*b+g*E,r[5]=h*m+p*R+g*w,r[8]=h*f+p*M+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,p=c*r-a*l,g=t*u+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=u*S,e[1]=(s*c-d*i)*S,e[2]=(o*i-s*a)*S,e[3]=h*S,e[4]=(d*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kd.prototype.isMatrix3=!0;var tt=kd,Uc=new tt,Hh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let n={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ks("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ks("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wa]:{primaries:e,whitePoint:i,transfer:Ta,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var vt=dp();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_r===void 0&&(_r=Aa("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ns(t[i]/255)*255):t[i]=ns(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hp=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fc(s[a].image)):r.push(Fc(s[a]))}else r=Fc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var up=0,Oc=new U,Un=class n extends yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Di,s=Di,r=wn,a=Ls,o=ai,l=Xn,c=n.DEFAULT_ANISOTROPY,d=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Jr(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Ed;Un.DEFAULT_ANISOTROPY=1;var Hd=class Hd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],g=l[9],S=l[2],m=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,M=(p+1)/2,E=(f+1)/2,w=(d+h)/4,C=(u+S)/4,x=(g+m)/4;return R>M&&R>E?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=w/i,r=C/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=x/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=C/r,s=x/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-S)*(u-S)+(h-d)*(h-d));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-S)/b,this.z=(h-d)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hd.prototype.isVector4=!0;var Yt=Hd,qo=class extends yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Un(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends qo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ra=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var hl=class hl{constructor(e,t,i,s,r,a,o,l,c,d,u,h,p,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,u,h,p,g,S,m)}set(e,t,i,s,r,a,o,l,c,d,u,h,p,g,S,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*d,p=a*u,g=o*d,S=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*d,p=l*u,g=c*d,S=c*u;t[0]=h+S*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=S+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*d,p=l*u,g=c*d,S=c*u;t[0]=h-S*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=S-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*d,p=a*u,g=o*d,S=o*u;t[0]=l*d,t[4]=g*c-p,t[8]=h*c+S,t[1]=l*u,t[5]=S*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,S=o*c;t[0]=l*d,t[4]=S-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+g,t[10]=h-S*u}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,S=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+S,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=S*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fp,e,pp)}lookAt(e,t,i){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),xs.crossVectors(i,Kn),xs.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),xs.crossVectors(i,Kn)),xs.normalize(),po.crossVectors(Kn,xs),s[0]=xs.x,s[4]=po.x,s[8]=Kn.x,s[1]=xs.y,s[5]=po.y,s[9]=Kn.y,s[2]=xs.z,s[6]=po.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],p=i[13],g=i[2],S=i[6],m=i[10],f=i[14],b=i[3],R=i[7],M=i[11],E=i[15],w=s[0],C=s[4],x=s[8],T=s[12],A=s[1],P=s[5],L=s[9],G=s[13],N=s[2],D=s[6],X=s[10],j=s[14],se=s[3],K=s[7],F=s[11],q=s[15];return r[0]=a*w+o*A+l*N+c*se,r[4]=a*C+o*P+l*D+c*K,r[8]=a*x+o*L+l*X+c*F,r[12]=a*T+o*G+l*j+c*q,r[1]=d*w+u*A+h*N+p*se,r[5]=d*C+u*P+h*D+p*K,r[9]=d*x+u*L+h*X+p*F,r[13]=d*T+u*G+h*j+p*q,r[2]=g*w+S*A+m*N+f*se,r[6]=g*C+S*P+m*D+f*K,r[10]=g*x+S*L+m*X+f*F,r[14]=g*T+S*G+m*j+f*q,r[3]=b*w+R*A+M*N+E*se,r[7]=b*C+R*P+M*D+E*K,r[11]=b*x+R*L+M*X+E*F,r[15]=b*T+R*G+M*j+E*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],g=e[3],S=e[7],m=e[11],f=e[15],b=l*p-c*h,R=o*p-c*u,M=o*h-l*u,E=a*p-c*d,w=a*h-l*d,C=a*u-o*d;return t*(S*b-m*R+f*M)-i*(g*b-m*E+f*w)+s*(g*R-S*E+f*C)-r*(g*M-S*w+m*C)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],g=e[12],S=e[13],m=e[14],f=e[15],b=t*o-i*a,R=t*l-s*a,M=t*c-r*a,E=i*l-s*o,w=i*c-r*o,C=s*c-r*l,x=d*S-u*g,T=d*m-h*g,A=d*f-p*g,P=u*m-h*S,L=u*f-p*S,G=h*f-p*m,N=b*G-R*L+M*P+E*A-w*T+C*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/N;return e[0]=(o*G-l*L+c*P)*D,e[1]=(s*L-i*G-r*P)*D,e[2]=(S*C-m*w+f*E)*D,e[3]=(h*w-u*C-p*E)*D,e[4]=(l*A-a*G-c*T)*D,e[5]=(t*G-s*A+r*T)*D,e[6]=(m*M-g*C-f*R)*D,e[7]=(d*C-h*M+p*R)*D,e[8]=(a*L-o*A+c*x)*D,e[9]=(i*A-t*L-r*x)*D,e[10]=(g*w-S*M+f*b)*D,e[11]=(u*M-d*w-p*b)*D,e[12]=(o*T-a*P-l*x)*D,e[13]=(t*P-i*T+s*x)*D,e[14]=(S*R-g*E-m*b)*D,e[15]=(d*E-u*R+h*b)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,p=r*d,g=r*u,S=a*d,m=a*u,f=o*u,b=l*c,R=l*d,M=l*u,E=i.x,w=i.y,C=i.z;return s[0]=(1-(S+f))*E,s[1]=(p+M)*E,s[2]=(g-R)*E,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(h+f))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+R)*C,s[9]=(m-b)*C,s[10]=(1-(h+S))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,d=1/o,u=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=d,pi.elements[5]*=d,pi.elements[6]*=d,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=xi,l=!1){let c=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===xi)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ur)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=xi,l=!1){let c=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s),g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===xi)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ur)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};hl.prototype.isMatrix4=!0;var bt=hl,vr=new U,pi=new bt,fp=new U(0,0,0),pp=new U(1,1,1),xs=new U,po=new U,Kn=new U,Gh=new bt,Wh=new tn,Gn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mp=0,Xh=new U,br=new tn,Ji=new bt,mo=new U,ga=new U,gp=new U,xp=new tn,qh=new U(1,0,0),Yh=new U(0,1,0),Zh=new U(0,0,1),$h={type:"added"},yp={type:"removed"},Mr={type:"childadded",child:null},Bc={type:"childremoved",child:null},gn=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Gn,i=new tn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new tt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Zh,e)}translateOnAxis(e,t){return Xh.copy(e).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mo.copy(e):mo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ga,mo,this.up):Ji.lookAt(mo,ga,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Ji),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($h),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($h),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new U(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,i),f=this._getHandJoint(c,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},go={h:0,s:0,l:0};function kc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=Ld(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=kc(a,r,e+1/3),this.g=kc(a,r,e),this.b=kc(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=Zu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return vt.workingToColorSpace(Rn.copy(this),e),Math.round(gt(Rn.r*255,0,255))*65536+Math.round(gt(Rn.g*255,0,255))*256+Math.round(gt(Rn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Rn.copy(this),t);let i=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Jt){vt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,i=Rn.g,s=Rn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(go);let i=Sa(ys.h,go.h,t),s=Sa(ys.s,go.s,t),r=Sa(ys.l,go.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Je;Je.NAMES=Zu;var Js=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new U,ji=new U,Hc=new U,Qi=new U,Sr=new U,Er=new U,Kh=new U,Vc=new U,Gc=new U,Wc=new U,Xc=new Yt,qc=new Yt,Yc=new Yt,Ms=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){mi.subVectors(s,t),ji.subVectors(i,t),Hc.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(ji),l=mi.dot(Hc),c=ji.dot(ji),d=ji.dot(Hc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,p=(c*l-o*d)*h,g=(a*d-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,i),Yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),ji.subVectors(e,t),mi.cross(ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),mi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,i),Er.subVectors(r,i),Vc.subVectors(e,i);let l=Sr.dot(Vc),c=Er.dot(Vc);if(l<=0&&c<=0)return t.copy(i);Gc.subVectors(e,s);let d=Sr.dot(Gc),u=Er.dot(Gc);if(d>=0&&u<=d)return t.copy(s);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(Sr,a);Wc.subVectors(e,r);let p=Sr.dot(Wc),g=Er.dot(Wc);if(g>=0&&p<=g)return t.copy(r);let S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Er,o);let m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return Kh.subVectors(r,s),o=(u-d)/(u-d+(p-g)),t.copy(s).addScaledVector(Kh,o);let f=1/(m+S+h);return a=S*f,o=h*f,t.copy(i).addScaledVector(Sr,a).addScaledVector(Er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),yo.subVectors(this.max,xa),wr.subVectors(e.a,xa),Tr.subVectors(e.b,xa),Ar.subVectors(e.c,xa),_s.subVectors(Tr,wr),vs.subVectors(Ar,Tr),qs.subVectors(wr,Ar);let t=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-qs.z,qs.y,_s.z,0,-_s.x,vs.z,0,-vs.x,qs.z,0,-qs.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-qs.y,qs.x,0];return!Zc(t,wr,Tr,Ar,yo)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,wr,Tr,Ar,yo))?!1:(_o.crossVectors(_s,vs),t=[_o.x,_o.y,_o.z],Zc(t,wr,Tr,Ar,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new U,new U,new U,new U,new U,new U,new U,new U],gi=new U,xo=new Fi,wr=new U,Tr=new U,Ar=new U,_s=new U,vs=new U,qs=new U,xa=new U,yo=new U,_o=new U,Ys=new U;function Zc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ys.fromArray(n,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),d=i.dot(Ys);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var sn=new U,vo=new Ye,vp=0,En=class extends yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gu,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),s=Nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),s=Nn(s,this.array),r=Nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ca=class extends En{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pa=class extends En{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zt=class extends En{constructor(e,t,i){super(new Float32Array(e),t,i)}},bp=new Fi,ya=new U,$c=new U,Ss=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ya,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add($c)),this.expandByPoint(ya.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mp=0,si=new bt,Kc=new gn,Rr=new U,Jn=new Fi,_a=new Fi,pn=new U,on=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(q0(e)?Pa:Ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Jn.min,_a.min),Jn.expandByPoint(pn),pn.addVectors(Jn.max,_a.max),Jn.expandByPoint(pn)):(Jn.expandByPoint(_a.min),Jn.expandByPoint(_a.max))}Jn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)pn.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(e,c),pn.add(Rr)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new U,l[x]=new U;let c=new U,d=new U,u=new U,h=new Ye,p=new Ye,g=new Ye,S=new U,m=new U;function f(x,T,A){c.fromBufferAttribute(i,x),d.fromBufferAttribute(i,T),u.fromBufferAttribute(i,A),h.fromBufferAttribute(r,x),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,A),d.sub(c),u.sub(c),p.sub(h),g.sub(h);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(S.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(P),o[x].add(S),o[T].add(S),o[A].add(S),l[x].add(m),l[T].add(m),l[A].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let x=0,T=b.length;x<T;++x){let A=b[x],P=A.start,L=A.count;for(let G=P,N=P+L;G<N;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let R=new U,M=new U,E=new U,w=new U;function C(x){E.fromBufferAttribute(s,x),w.copy(E);let T=o[x];R.copy(T),R.sub(E.multiplyScalar(E.dot(T))).normalize(),M.crossVectors(w,T);let P=M.dot(l[x])<0?-1:1;a.setXYZW(x,R.x,R.y,R.z,P)}for(let x=0,T=b.length;x<T;++x){let A=b[x],P=A.start,L=A.count;for(let G=P,N=P+L;G<N;G+=3)C(e.getX(G+0)),C(e.getX(G+1)),C(e.getX(G+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,d=new U,u=new U;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),S=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d),p=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*d;for(let f=0;f<d;f++)h[g++]=c[p++]}return new En(h,d,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){let h=c[d],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new U,Sp=new U,Ep=new tt,jn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Jc.subVectors(i,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ep.getNormalMatrix(e),s=this.coplanarPoint(Jc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wp=0,Es=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Zr,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new jn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new U,jc=new U,bo=new U,Mo=new U,js=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jc.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Mo.copy(this.origin).sub(jc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=Mo.dot(this.direction),l=-Mo.dot(bo),c=Mo.lengthSq(),d=Math.abs(1-a*a),u,h,p,g;if(d>0)if(u=a*l-o,h=a*o-l,g=r*d,u>=0)if(h>=-g)if(h<=g){let S=1/d;u*=S,h*=S,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jc).addScaledVector(bo,h),p}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,g=t.x-a.x,S=t.y-a.y,m=t.z-a.z,f=i.x-a.x,b=i.y-a.y,R=i.z-a.z,M=Math.abs(l),E=Math.abs(c),w=Math.abs(d),C,x,T,A,P,L,G,N,D,X,j,se;if(M>=E&&M>=w?(T=l,L=u,D=g,se=f,l>=0?(C=c,x=d,A=h,P=p,G=S,N=m,X=b,j=R):(C=d,x=c,A=p,P=h,G=m,N=S,X=R,j=b)):E>=w?(T=c,L=h,D=S,se=b,c>=0?(C=d,x=l,A=p,P=u,G=m,N=g,X=R,j=f):(C=l,x=d,A=u,P=p,G=g,N=m,X=f,j=R)):(T=d,L=p,D=m,se=R,d>=0?(C=l,x=c,A=u,P=h,G=g,N=S,X=f,j=b):(C=c,x=l,A=h,P=u,G=S,N=g,X=b,j=f)),T===0)return null;let K=C/T,F=x/T,q=1/T,J=A-K*L,oe=P-F*L,Te=G-K*D,Se=N-F*D,ge=X-K*se,Q=j-F*se,ie=ge*Se-Q*Te,xe=J*Q-oe*ge,ze=Te*oe-Se*J;if(s){if(ie<0||xe<0||ze<0)return null}else if((ie<0||xe<0||ze<0)&&(ie>0||xe>0||ze>0))return null;let Ae=ie+xe+ze;if(Ae===0)return null;let Ze=q*(ie*L+xe*D+ze*se);return(Ae>0?Ze<0:Ze>0)?null:this.at(Ze/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jh=new bt,Zs=new js,So=new Ss,jh=new U,Eo=new U,wo=new U,To=new U,Qc=new U,Ao=new U,Qh=new U,Ro=new U,Ve=class extends gn{constructor(e=new on,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],u=r[l];d!==0&&(Qc.fromBufferAttribute(u,e),a?Ao.addScaledVector(Qc,d):Ao.addScaledVector(Qc.sub(t),d))}t.add(Ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(So.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(So,jh)===null||Zs.origin.distanceToSquared(jh)>(e.far-e.near)**2))&&(Jh.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=h.length;g<S;g++){let m=h[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),R=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,E=R;M<E;M+=3){let w=o.getX(M),C=o.getX(M+1),x=o.getX(M+2);s=Co(this,f,e,i,c,d,u,w,C,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=g,f=S;m<f;m+=3){let b=o.getX(m),R=o.getX(m+1),M=o.getX(m+2);s=Co(this,a,e,i,c,d,u,b,R,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=h.length;g<S;g++){let m=h[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),R=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,E=R;M<E;M+=3){let w=M,C=M+1,x=M+2;s=Co(this,f,e,i,c,d,u,w,C,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,f=S;m<f;m+=3){let b=m,R=m+1,M=m+2;s=Co(this,a,e,i,c,d,u,b,R,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Tp(n,e,t,i,s,r,a,o){let l;if(e.side===Fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Is,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:n}}function Co(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Eo),n.getVertexPosition(l,wo),n.getVertexPosition(c,To);let d=Tp(n,e,t,i,Eo,wo,To,Qh);if(d){let u=new U;Ms.getBarycoord(Qh,Eo,wo,To,u),s&&(d.uv=Ms.getInterpolatedAttribute(s,o,l,c,u,new Ye)),r&&(d.uv1=Ms.getInterpolatedAttribute(r,o,l,c,u,new Ye)),a&&(d.normal=Ms.getInterpolatedAttribute(a,o,l,c,u,new U),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};Ms.getNormal(Eo,wo,To,h.normal),d.face=h,d.barycoord=u}return d}var Ia=class extends Un{constructor(e=null,t=1,i=1,s,r,a,o,l,c=mn,d=mn,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends En{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new bt,eu=new bt,Po=[],tu=new Fi,Ap=new bt,va=new Ve,ba=new Ss,_i=class extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),tu.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),ba.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),eu.multiplyMatrices(i,Cr),va.matrixWorld=eu,va.raycast(e,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ia(new Float32Array(s*this.count),s,this.count,yl,ri));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$s=new Ss,Rp=new Ye(.5,.5),Io=new U,Gr=class{constructor(e=new jn,t=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],p=r[7],g=r[8],S=r[9],m=r[10],f=r[11],b=r[12],R=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,p-d,f-g,E-b).normalize(),s[1].setComponents(c+a,p+d,f+g,E+b).normalize(),s[2].setComponents(c+o,p+u,f+S,E+R).normalize(),s[3].setComponents(c-o,p-u,f-S,E-R).normalize(),i)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,p-h,f-m,E-M).normalize();else if(s[4].setComponents(c-l,p-h,f-m,E-M).normalize(),t===xi)s[5].setComponents(c+l,p+h,f+m,E+M).normalize();else if(t===Ur)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=Rp.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Io.x=s.normal.x>0?e.max.x:e.min.x,Io.y=s.normal.y>0?e.max.y:e.min.y,Io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var za=class extends Un{constructor(e=[],t=zs,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},is=class extends Un{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends Un{constructor(e,t,i=bi,s,r,a,o=mn,l=mn,c,d=Ui,u=1){if(d!==Ui&&d!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zo=class extends ws{constructor(e,t=bi,i=zs,s,r,a=mn,o=mn,l,c=Ui){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ft=class n extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],u=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(u,2));function g(S,m,f,b,R,M,E,w,C,x,T){let A=M/C,P=E/x,L=M/2,G=E/2,N=w/2,D=C+1,X=x+1,j=0,se=0,K=new U;for(let F=0;F<X;F++){let q=F*P-G;for(let J=0;J<D;J++){let oe=J*A-L;K[S]=oe*b,K[m]=q*R,K[f]=N,c.push(K.x,K.y,K.z),K[S]=0,K[m]=0,K[f]=w>0?1:-1,d.push(K.x,K.y,K.z),u.push(J/C),u.push(1-F/x),j+=1}}for(let F=0;F<x;F++)for(let q=0;q<C;q++){let J=h+q+D*F,oe=h+q+D*(F+1),Te=h+(q+1)+D*(F+1),Se=h+(q+1)+D*F;l.push(J,oe,Se),l.push(oe,Te,Se),se+=6}o.addGroup(p,se,T),p+=se,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Da=class n extends on{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,h=t,p=2*u+h,g=i*2+r,S=s+1,m=new U,f=new U;for(let b=0;b<=g;b++){let R=0,M=0,E=0,w=0;if(b<=i){let T=b/i,A=T*Math.PI/2;M=-d-e*Math.cos(A),E=e*Math.sin(A),w=-e*Math.cos(A),R=T*u}else if(b<=i+r){let T=(b-i)/r;M=-d+T*t,E=e,w=0,R=u+T*h}else{let T=(b-i-r)/i,A=T*Math.PI/2;M=d+e*Math.sin(A),E=e*Math.cos(A),w=e*Math.sin(A),R=u+h+T*u}let C=Math.max(0,Math.min(1,R/p)),x=0;b===0?x=.5/s:b===g&&(x=-.5/s);for(let T=0;T<=s;T++){let A=T/s,P=A*Math.PI*2,L=Math.sin(P),G=Math.cos(P);f.x=-E*G,f.y=M,f.z=E*L,o.push(f.x,f.y,f.z),m.set(-E*G,w,E*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+x,C)}if(b>0){let T=(b-1)*S;for(let A=0;A<s;A++){let P=T+A,L=T+A+1,G=b*S+A,N=b*S+A+1;a.push(P,L,G),a.push(L,N,G)}}}this.setIndex(a),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Wr=class n extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],h=[],p=[],g=0,S=[],m=i/2,f=0;b(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(d),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(p,2));function b(){let M=new U,E=new U,w=0,C=(t-e)/i;for(let x=0;x<=r;x++){let T=[],A=x/r,P=A*(t-e)+e;for(let L=0;L<=s;L++){let G=L/s,N=G*l+o,D=Math.sin(N),X=Math.cos(N);E.x=P*D,E.y=-A*i+m,E.z=P*X,u.push(E.x,E.y,E.z),M.set(D,C,X).normalize(),h.push(M.x,M.y,M.z),p.push(G,1-A),T.push(g++)}S.push(T)}for(let x=0;x<s;x++)for(let T=0;T<r;T++){let A=S[T][x],P=S[T+1][x],L=S[T+1][x+1],G=S[T][x+1];(e>0||T!==0)&&(d.push(A,P,G),w+=3),(t>0||T!==r-1)&&(d.push(P,L,G),w+=3)}c.addGroup(f,w,0),f+=w}function R(M){let E=g,w=new Ye,C=new U,x=0,T=M===!0?e:t,A=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*A,0),h.push(0,A,0),p.push(.5,.5),g++;let P=g;for(let L=0;L<=s;L++){let N=L/s*l+o,D=Math.cos(N),X=Math.sin(N);C.x=T*X,C.y=m*A,C.z=T*D,u.push(C.x,C.y,C.z),h.push(0,A,0),w.x=D*.5+.5,w.y=X*.5*A+.5,p.push(w.x,w.y),g++}for(let L=0;L<s;L++){let G=E+L,N=P+L;M===!0?d.push(N,N+1,G):d.push(N+1,N,G),x+=3}c.addGroup(f,x,M===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Na=class n extends Wr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$o=class n extends on{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),d(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let R=new U,M=new U,E=new U;for(let w=0;w<t.length;w+=3)p(t[w+0],R),p(t[w+1],M),p(t[w+2],E),l(R,M,E,b)}function l(b,R,M,E){let w=E+1,C=[];for(let x=0;x<=w;x++){C[x]=[];let T=b.clone().lerp(M,x/w),A=R.clone().lerp(M,x/w),P=w-x;for(let L=0;L<=P;L++)L===0&&x===w?C[x][L]=T:C[x][L]=T.clone().lerp(A,L/P)}for(let x=0;x<w;x++)for(let T=0;T<2*(w-x)-1;T++){let A=Math.floor(T/2);T%2===0?(h(C[x][A+1]),h(C[x+1][A]),h(C[x][A])):(h(C[x][A+1]),h(C[x+1][A+1]),h(C[x+1][A]))}}function c(b){let R=new U;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(b),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function d(){let b=new U;for(let R=0;R<r.length;R+=3){b.x=r[R+0],b.y=r[R+1],b.z=r[R+2];let M=m(b)/2/Math.PI+.5,E=f(b)/Math.PI+.5;a.push(M,1-E)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let R=a[b+0],M=a[b+2],E=a[b+4],w=Math.max(R,M,E),C=Math.min(R,M,E);w>.9&&C<.1&&(R<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function p(b,R){let M=b*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function g(){let b=new U,R=new U,M=new U,E=new U,w=new Ye,C=new Ye,x=new Ye;for(let T=0,A=0;T<r.length;T+=9,A+=6){b.set(r[T+0],r[T+1],r[T+2]),R.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),w.set(a[A+0],a[A+1]),C.set(a[A+2],a[A+3]),x.set(a[A+4],a[A+5]),E.copy(b).add(R).add(M).divideScalar(3);let P=m(E);S(w,A+0,b,P),S(C,A+2,R,P),S(x,A+4,M,P)}}function S(b,R,M,E){E<0&&b.x===1&&(a[R]=b.x-1),M.x===0&&M.z===0&&(a[R]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ua=class n extends $o{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Qs=class n extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,p=[],g=[],S=[],m=[];for(let f=0;f<d;f++){let b=f*h-a;for(let R=0;R<c;R++){let M=R*u-r;g.push(M,-b,0),S.push(0,0,1),m.push(R/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let R=b+c*f,M=b+c*(f+1),E=b+1+c*(f+1),w=b+1+c*f;p.push(R,M,w),p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var er=class n extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],u=new U,h=new U,p=[],g=[],S=[],m=[];for(let f=0;f<=i;f++){let b=[],R=f/i,M=a+R*o,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E),C=0;f===0&&a===0?C=.5/t:f===i&&l===Math.PI&&(C=-.5/t);for(let x=0;x<=t;x++){let T=x/t,A=s+T*r;u.x=-w*Math.cos(A),u.y=E,u.z=w*Math.sin(A),g.push(u.x,u.y,u.z),h.copy(u).normalize(),S.push(h.x,h.y,h.z),m.push(T+C,1-R),b.push(c++)}d.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){let R=d[f][b+1],M=d[f][b],E=d[f+1][b],w=d[f+1][b+1];(f!==0||a>0)&&p.push(R,M,w),(f!==i-1||l<Math.PI)&&p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fa=class n extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],d=[],u=[],h=new U,p=new U,g=new U;for(let S=0;S<=i;S++){let m=a+S/i*o;for(let f=0;f<=s;f++){let b=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(b),p.y=(e+t*Math.cos(m))*Math.sin(b),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),g.subVectors(p,h).normalize(),d.push(g.x,g.y,g.z),u.push(f/s),u.push(S/i)}}for(let S=1;S<=i;S++)for(let m=1;m<=s;m++){let f=(s+1)*S+m-1,b=(s+1)*(S-1)+m-1,R=(s+1)*(S-1)+m,M=(s+1)*S+m;l.push(f,b,M),l.push(b,R,M)}this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(nu(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function nu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var $u={clone:ar,merge:Cn},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ko=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ct=class extends Es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jo=class extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jo=class extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ed(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ts=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends Ts{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sd:r=e,o=2*t-i;break;case rd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sd:a=e,l=2*i-t;break;case rd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),S=g*g,m=S*g,f=-h*m+2*h*S-h*g,b=(1+h)*m+(-1.5-2*h)*S+(-.5+h)*g+1,R=(-1-p)*m+(1.5+p)*S+.5*g,M=p*m-p*S;for(let E=0;E!==o;++E)r[E]=f*a[d+E]+b*a[c+E]+R*a[l+E]+M*a[u+E];return r}},el=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),u=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*d;return r}},tl=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends Ts{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let g=(i-t)/(s-t),S=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*g;return r}let h=o*2,p=e-1;for(let g=0;g!==o;++g){let S=a[c+g],m=a[l+g],f=p*h+g*2,b=u[f],R=u[f+1],M=e*h+g*2,E=d[M],w=d[M+1],C=Lp(i,t,b,E,s);r[g]=Ku(C,S,R,w,m)}return r}};function Ku(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function zp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Lp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Ku(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=zp(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pr(t,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pr(e.times,Array),values:Pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ed(e.settings)&&(i.settings={inTangents:Pr(e.settings.inTangents,Array),outTangents:Pr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case nd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return nd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ed(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Y0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,h=u-i,p=u+i;for(let g=0;g!==i;++g){let S=t[u+g];if(S!==t[h+g]||S!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let p=0;p!==i;++p)t[h+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ed(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function iu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Wo;var As=class extends ei{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Ea;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="color";var sl=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};sl.prototype.ValueTypeName="number";var rl=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oa=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ei{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Ea;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};al.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ju=new ol,ll=class{constructor(e){this.manager=e!==void 0?e:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tr=class extends Xr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},td=new bt,su=new U,ru=new U,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(td,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ur||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zo=new U,Lo=new tn,Li=new U,ka=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zo,Lo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Lo,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(zo,Lo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Lo,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new U,au=new Ye,ou=new Ye,an=class extends ka{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,au,ou),t.subVectors(ou,au)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ad=class extends Ba{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Oi=class extends Xr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qr=class extends ka{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},od=class extends Ba{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends Xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new od}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ir=-90,zr=1,cl=class extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Ir,zr,e,t);s.layers=this.layers,this.add(s);let r=new an(Ir,zr,e,t);r.layers=this.layers,this.add(r);let a=new an(Ir,zr,e,t);a.layers=this.layers,this.add(a);let o=new an(Ir,zr,e,t);o.layers=this.layers,this.add(o);let l=new an(Ir,zr,e,t);l.layers=this.layers,this.add(l);let c=new an(Ir,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dl=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Nd="\\[\\]\\.:\\/",Dp=new RegExp("["+Nd+"]","g"),Ud="[^"+Nd+"]",Np="[^"+Nd.replace("\\.","")+"]",Up=/((?:WC+[\/:])*)/.source.replace("WC",Ud),Fp=/(WCOD+)?/.source.replace("WCOD",Np),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ud),Bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ud),kp=new RegExp("^"+Up+Fp+Op+Bp+"$"),Hp=["material","materials","bones","map"],ld=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(e){let t=kp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=ld;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gv=new Float32Array(1);var lu=new bt,nr=class{constructor(e,t,i=0,s=1/0){this.ray=new js(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(e,t=!0,i=[]){return cd(e,this,i,t),i.sort(cu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)cd(e[s],this,i,t);return i.sort(cu),i}};function cu(n,e){return n.distance-e.distance}function cd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)cd(r[a],e,t,!0)}}var Wn=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vd=class Vd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Vd.prototype.isMatrix2=!0;var dd=Vd;var Ha=class extends yi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Fd(n,e,t,i){let s=Vp(i);switch(t){case Cd:return n*e;case yl:return n*e/s.components*s.byteLength;case _l:return n*e/s.components*s.byteLength;case Ns:return n*e*2/s.components*s.byteLength;case vl:return n*e*2/s.components*s.byteLength;case Pd:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case bl:return n*e*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:case wl:return Math.max(n,16)*Math.max(e,8)/4;case Ml:case El:return Math.max(n,8)*Math.max(e,8)/2;case Tl:case Al:case Cl:case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Za:case Il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ql:case Yl:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $l:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $a:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vp(n){switch(n){case Xn:case wd:return{byteLength:1,components:1};case $r:case Td:case Mi:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case bi:case ml:case ri:return{byteLength:4,components:1};case Ad:case Rd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $p(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let d=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<u.length;p++){let g=u[h],S=u[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++h,u[h]=S)}u.length=h+1;for(let p=0,g=u.length;p<g;p++){let S=u[p];n.bufferSubData(c,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,Zm=`uniform sampler2D dfgLUT;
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
}`,$m=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,xx=`#define NORMAL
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
}`,yx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,vx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,Sx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Kp,alphahash_pars_fragment:Jp,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:em,alphatest_pars_fragment:tm,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:am,beginnormal_vertex:om,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:dm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:fm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:ym,common:_m,cube_uv_reflection_fragment:vm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Mm,displacementmap_vertex:Sm,emissivemap_fragment:Em,emissivemap_pars_fragment:wm,colorspace_fragment:Tm,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Pm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Vm,envmap_vertex:zm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Nm,fog_pars_fragment:Um,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:km,lights_pars_begin:Hm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Zm,lights_fragment_begin:$m,lights_fragment_maps:Km,lights_fragment_end:Jm,lightprobes_pars_fragment:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:ag,metalnessmap_fragment:og,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:dg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:xg,normal_vertex:yg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:Sg,opaque_fragment:Eg,packing:wg,premultiplied_alpha_fragment:Tg,project_vertex:Ag,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ng,skinbase_vertex:Ug,skinning_pars_vertex:Fg,skinning_vertex:Og,skinnormal_vertex:Bg,specularmap_fragment:kg,specularmap_pars_fragment:Hg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Gg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:qg,uv_pars_vertex:Yg,uv_vertex:Zg,worldpos_vertex:$g,background_vert:Kg,background_frag:Jg,backgroundCube_vert:jg,backgroundCube_frag:Qg,cube_vert:ex,cube_frag:tx,depth_vert:nx,depth_frag:ix,distance_vert:sx,distance_frag:rx,equirect_vert:ax,equirect_frag:ox,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:dx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:fx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:xx,meshphong_vert:yx,meshphong_frag:_x,meshphysical_vert:vx,meshphysical_frag:bx,meshtoon_vert:Mx,meshtoon_frag:Sx,points_vert:Ex,points_frag:wx,shadow_vert:Tx,shadow_frag:Ax,sprite_vert:Rx,sprite_frag:Cx},Ue={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Vi={basic:{uniforms:Cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Cn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Cn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Je(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Cn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Cn([Ue.points,Ue.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Cn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Cn([Ue.common,Ue.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Cn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Cn([Ue.sprite,Ue.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Cn([Ue.common,Ue.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Cn([Ue.lights,Ue.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Vi.physical={uniforms:Cn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var tc={r:0,b:0,g:0},Px=new bt,bf=new tt;bf.set(-1,0,0,0,1,0,0,0,1);function Ix(n,e,t,i,s,r){let a=new Je(0),o=s===!0?0:1,l,c,d=null,u=0,h=null;function p(b){let R=b.isScene===!0?b.background:null;if(R&&R.isTexture){let M=b.backgroundBlurriness>0;R=e.get(R,M)}return R}function g(b){let R=!1,M=p(b);M===null?m(a,o):M&&M.isColor&&(m(M,1),R=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(b,R){let M=p(R);M&&(M.isCubeTexture||M.mapping===Va)?(c===void 0&&(c=new Ve(new ft(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:ar(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(R.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bf),c.material.toneMapped=vt.getTransfer(M.colorSpace)!==Dt,(d!==M||u!==M.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ve(new Qs(2,2),new Qn({name:"BackgroundMaterial",uniforms:ar(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=vt.getTransfer(M.colorSpace)!==Dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,R){b.getRGB(tc,Dd(n)),t.buffers.color.setClear(tc.r,tc.g,tc.b,R,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,R=1){a.set(b),o=R,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:S,dispose:f}}function zx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(P,L,G,N,D){let X=!1,j=u(P,N,G,L);r!==j&&(r=j,c(r.object)),X=p(P,N,G,D),X&&g(P,N,G,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(P,L,G,N),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function d(P){return n.deleteVertexArray(P)}function u(P,L,G,N){let D=N.wireframe===!0,X=i[L.id];X===void 0&&(X={},i[L.id]=X);let j=P.isInstancedMesh===!0?P.id:0,se=X[j];se===void 0&&(se={},X[j]=se);let K=se[G.id];K===void 0&&(K={},se[G.id]=K);let F=K[D];return F===void 0&&(F=h(l()),K[D]=F),F}function h(P){let L=[],G=[],N=[];for(let D=0;D<t;D++)L[D]=0,G[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:N,object:P,attributes:{},index:null}}function p(P,L,G,N){let D=r.attributes,X=L.attributes,j=0,se=G.getAttributes();for(let K in se)if(se[K].location>=0){let q=D[K],J=X[K];if(J===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;j++}return r.attributesNum!==j||r.index!==N}function g(P,L,G,N){let D={},X=L.attributes,j=0,se=G.getAttributes();for(let K in se)if(se[K].location>=0){let q=X[K];q===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),D[K]=J,j++}r.attributes=D,r.attributesNum=j,r.index=N}function S(){let P=r.newAttributes;for(let L=0,G=P.length;L<G;L++)P[L]=0}function m(P){f(P,0)}function f(P,L){let G=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;G[P]=1,N[P]===0&&(n.enableVertexAttribArray(P),N[P]=1),D[P]!==L&&(n.vertexAttribDivisor(P,L),D[P]=L)}function b(){let P=r.newAttributes,L=r.enabledAttributes;for(let G=0,N=L.length;G<N;G++)L[G]!==P[G]&&(n.disableVertexAttribArray(G),L[G]=0)}function R(P,L,G,N,D,X,j){j===!0?n.vertexAttribIPointer(P,L,G,D,X):n.vertexAttribPointer(P,L,G,N,D,X)}function M(P,L,G,N){S();let D=N.attributes,X=G.getAttributes(),j=L.defaultAttributeValues;for(let se in X){let K=X[se];if(K.location>=0){let F=D[se];if(F===void 0&&(se==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),se==="instanceColor"&&P.instanceColor&&(F=P.instanceColor)),F!==void 0){let q=F.normalized,J=F.itemSize,oe=e.get(F);if(oe===void 0)continue;let Te=oe.buffer,Se=oe.type,ge=oe.bytesPerElement,Q=Se===n.INT||Se===n.UNSIGNED_INT||F.gpuType===ml;if(F.isInterleavedBufferAttribute){let ie=F.data,xe=ie.stride,ze=F.offset;if(ie.isInstancedInterleavedBuffer){for(let Ae=0;Ae<K.locationSize;Ae++)f(K.location+Ae,ie.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ae=0;Ae<K.locationSize;Ae++)m(K.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Ae=0;Ae<K.locationSize;Ae++)R(K.location+Ae,J/K.locationSize,Se,q,xe*ge,(ze+J/K.locationSize*Ae)*ge,Q)}else{if(F.isInstancedBufferAttribute){for(let ie=0;ie<K.locationSize;ie++)f(K.location+ie,F.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ie=0;ie<K.locationSize;ie++)m(K.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ie=0;ie<K.locationSize;ie++)R(K.location+ie,J/K.locationSize,Se,q,J*ge,J/K.locationSize*ie*ge,Q)}}else if(j!==void 0){let q=j[se];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(K.location,q);break;case 3:n.vertexAttrib3fv(K.location,q);break;case 4:n.vertexAttrib4fv(K.location,q);break;default:n.vertexAttrib1fv(K.location,q)}}}}b()}function E(){T();for(let P in i){let L=i[P];for(let G in L){let N=L[G];for(let D in N){let X=N[D];for(let j in X)d(X[j].object),delete X[j];delete N[D]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let L=i[P.id];for(let G in L){let N=L[G];for(let D in N){let X=N[D];for(let j in X)d(X[j].object),delete X[j];delete N[D]}}delete i[P.id]}function C(P){for(let L in i){let G=i[L];for(let N in G){let D=G[N];if(D[P.id]===void 0)continue;let X=D[P.id];for(let j in X)d(X[j].object),delete X[j];delete D[P.id]}}}function x(P){for(let L in i){let G=i[L],N=P.isInstancedMesh===!0?P.id:0,D=G[N];if(D!==void 0){for(let X in D){let j=D[X];for(let se in j)d(j[se].object),delete j[se];delete D[X]}delete G[N],Object.keys(G).length===0&&delete i[L]}}}function T(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:C,initAttributes:S,enableAttribute:m,disableUnusedAttributes:b}}function Lx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let p=0;p<d;p++)h+=c[p];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ai&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let x=C===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Xn&&C!==ri&&!x&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Ke("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:M,maxSamples:E,samples:w}}function Nx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new jn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||i!==0||s;return s=h,i=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{let b=r?0:i,R=b*4,M=f.clippingState||null;l.value=M,M=d(g,h,R,p);for(let E=0;E!==R;++E)M[E]=t[E];f.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,p,g){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let f=p+S*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let R=0,M=p;R!==S;++R,M+=4)a.copy(u[R]).applyMatrix4(b,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Qr=4,Ux=6,Fx=20,Ox=256,Ka=new qr,ju=new Je,Gd=null,Wd=0,Xd=0,qd=!1,Bx=new U,or=new U,ic=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Bx}=r;Gd=this._renderer.getRenderTarget(),Wd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Gd,Wd,Xd),this._renderer.xr.enabled=qd,e.scissorTest=!1,jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gd=this._renderer.getRenderTarget(),Wd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Mi,format:ai,colorSpace:wa,depthBuffer:!1},s=Qu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qu(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=kx(r)),this._blurMaterial=Vx(r,e,t),this._ggxMaterial=Hx(r,e,t)}return s}_compileMaterial(e){let t=new Ve(new on,e);this._renderer.compile(t,Ka)}_sceneToCubeUV(e,t,i,s,r){let l=new an(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(ju),u.toneMapping=vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ve(new ft,new Rt({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,m=S.material,f=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,f=!0):(m.color.copy(ju),f=!0);for(let R=0;R<6;R++){let M=R%3;M===0?(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[R],r.y,r.z)):M===1?(l.up.set(0,0,c[R]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[R],r.z)):(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[R]));let E=this._cubeSize;jr(s,M*E,R>2?E:0,E,E),u.setRenderTarget(s),f&&u.render(S,l),u.render(e,l)}u.toneMapping=p,u.autoClear=h,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===zs||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;jr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ka)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-d*d),h=c*1.25,p=u*h,{_lodMax:g}=this,S=this._sizeLods[i],m=3*S*(i>g-Qr?i-g+Qr:0),f=4*(this._cubeSize-S);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,jr(r,m,f,3*S,2*S),s.setRenderTarget(r),s.render(o,Ka),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,jr(e,m,f,3*S,2*S),s.setRenderTarget(e),s.render(o,Ka)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],u=3*d*(s>this._lodMax-Qr?s-this._lodMax+Qr:0),h=4*(this._cubeSize-d);jr(t,u,h,3*d,2*d),a.setRenderTarget(t),a.render(l,Ka)}};function kx(n){let e=[],t=[],i=n,s=n-Qr+1+Ux;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,h=6,p=3,g=new Float32Array(p*h*u),S=new Float32Array(p*h*u);for(let f=0;f<u;f++){let b=f%3*2/3-1,R=f>2?0:-1,M=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];g.set(M,p*h*f);for(let E=0;E<h;E++){let w=d[E*2]*2-1,C=d[E*2+1]*2-1;f===0?or.set(1,C,w):f===1?or.set(-w,1,-C):f===2?or.set(-w,C,1):f===3?or.set(-1,C,-w):f===4?or.set(-w,-1,C):or.set(w,C,-1),or.toArray(S,(f*h+E)*p)}}let m=new on;m.setAttribute("position",new En(g,p)),m.setAttribute("outputDirection",new En(S,p)),t.push(new Ve(m,null)),i>Qr&&i--}return{lodMeshes:t,sizeLods:e}}function Qu(n,e,t){let i=new Vn(n,e,t);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Hx(n,e,t){return new Qn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ox,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:rc(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Vx(n,e,t){return new Qn({name:"SphericalGaussianBlur",defines:{SAMPLES:Fx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:rc(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function ef(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function tf(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function rc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var sc=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ft(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:ki});r.uniforms.tEquirect.value=t;let a=new Ve(s,r),o=t.minFilter;return t.minFilter===Ls&&(t.minFilter=wn),new cl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function Gx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===ul||p===fl)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let S=new sc(g.height);return S.fromEquirectangularTexture(n,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,g=p===ul||p===fl,S=p===zs||p===rr;if(g||S){let m=t.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new ic(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return g&&b&&b.height>0||S&&b&&l(b)?(i===null&&(i=new ic(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,p){return p===ul?h.mapping=zs:p===fl&&(h.mapping=rr),h}function l(h){let p=0,g=6;for(let S=0;S<g;S++)h[S]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(h){let p=h.target;p.removeEventListener("dispose",d);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Wx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ks("WebGLRenderer: "+i+" extension not supported."),s}}}function Xx(n,e,t,i){let s={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(u){let h=[],p=u.index,g=u.attributes.position,S=0;if(g===void 0)return;if(p!==null){let b=p.array;S=p.version;for(let R=0,M=b.length;R<M;R+=3){let E=b[R+0],w=b[R+1],C=b[R+2];h.push(E,w,w,C,C,E)}}else{let b=g.array;S=g.version;for(let R=0,M=b.length/3-1;R<M;R+=3){let E=R+0,w=R+1,C=R+2;h.push(E,w,w,C,C,E)}}let m=new(g.count>=65535?Pa:Ca)(h,1);m.version=S;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function d(u){let h=r.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function qx(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*a),t.update(h,i,1)}function c(u,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,u*a,p),t.update(h,i,p))}function d(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,p);let S=0;for(let m=0;m<p;m++)S+=h[m];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Yx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zx(n,e,t){let i=new WeakMap,s=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(o);if(h===void 0||h.count!==u){let T=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],R=0;p===!0&&(R=1),g===!0&&(R=2),S===!0&&(R=3);let M=o.attributes.position.count*R,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*E*4*u),C=new Ra(w,M,E,u);C.type=ri,C.needsUpdate=!0;let x=R*4;for(let A=0;A<u;A++){let P=m[A],L=f[A],G=b[A],N=M*E*4*A;for(let D=0;D<P.count;D++){let X=D*x;p===!0&&(s.fromBufferAttribute(P,D),w[N+X+0]=s.x,w[N+X+1]=s.y,w[N+X+2]=s.z,w[N+X+3]=0),g===!0&&(s.fromBufferAttribute(L,D),w[N+X+4]=s.x,w[N+X+5]=s.y,w[N+X+6]=s.z,w[N+X+7]=0),S===!0&&(s.fromBufferAttribute(G,D),w[N+X+8]=s.x,w[N+X+9]=s.y,w[N+X+10]=s.z,w[N+X+11]=G.itemSize===4?s.w:1)}}h={count:u,texture:C,size:new Ye(M,E)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function $x(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Kx={[yd]:"LINEAR_TONE_MAPPING",[_d]:"REINHARD_TONE_MAPPING",[vd]:"CINEON_TONE_MAPPING",[sr]:"ACES_FILMIC_TONE_MAPPING",[Md]:"AGX_TONE_MAPPING",[Sd]:"NEUTRAL_TONE_MAPPING",[bd]:"CUSTOM_TONE_MAPPING"};function Jx(n,e,t,i,s,r){let a=new Vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new on;c.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new zt([0,2,0,0,2,0],2));let d=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(c,d),h=new qr(-1,1,1,-1,0,1),p=null,g=null,S=!1,m,f=null,b=[],R=!1;this.setSize=function(M,E){a.setSize(M,E),o!==null&&o.setSize(M,E),l!==null&&l.setSize(M,E);for(let w=0;w<b.length;w++){let C=b[w];C.setSize&&C.setSize(M,E)}},this.setEffects=function(M){b=M,R=b.length>0&&b[0].isRenderPass===!0;let E=a.width,w=a.height;b.length>0&&o===null&&(o=new Vn(E,w,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(E,w,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<b.length;C++){let x=b[C];x.setSize&&x.setSize(E,w)}},this.begin=function(M,E){if(S||M.toneMapping===vi&&b.length===0)return!1;if(f=E,E!==null){let w=E.width,C=E.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return R===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=vi,!0},this.hasRenderPass=function(){return R},this.end=function(M,E){M.toneMapping=m,S=!0;let w=a,C=o;for(let x=0;x<b.length;x++){let T=b[x];T.enabled!==!1&&(T.render(M,C,w,E),T.needsSwap!==!1&&(w=C,C=C===o?l:o))}if(p!==M.outputColorSpace||g!==M.toneMapping){p=M.outputColorSpace,g=M.toneMapping,d.defines={},vt.getTransfer(p)===Dt&&(d.defines.SRGB_TRANSFER="");let x=Kx[g];x&&(d.defines[x]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(f),M.render(u,h),f=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var Mf=new Un,$d=new ws(1,1),Sf=new Ra,Ef=new Yo,wf=new za,nf=[],sf=[],rf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function na(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ac(n,e){let t=sf[e];t===void 0&&(t=new Int32Array(e),sf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;of.set(i),n.uniformMatrix2fv(this.addr,!1,of),cn(t,i)}}function iy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;af.set(i),n.uniformMatrix3fv(this.addr,!1,af),cn(t,i)}}function sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;rf.set(i),n.uniformMatrix4fv(this.addr,!1,rf),cn(t,i)}}function ry(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function cy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($d.compareFunction=t.isReversedDepthBuffer()?ec:Ql,r=$d):r=Mf,t.setTexture2D(e||r,s)}function py(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ef,s)}function my(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||wf,s)}function gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Sf,s)}function xy(n){switch(n){case 5126:return jx;case 35664:return Qx;case 35665:return ey;case 35666:return ty;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return ay;case 35668:case 35672:return oy;case 35669:case 35673:return ly;case 5125:return cy;case 36294:return dy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}function yy(n,e){n.uniform1fv(this.addr,e)}function _y(n,e){let t=na(e,this.size,2);n.uniform2fv(this.addr,t)}function vy(n,e){let t=na(e,this.size,3);n.uniform3fv(this.addr,t)}function by(n,e){let t=na(e,this.size,4);n.uniform4fv(this.addr,t)}function My(n,e){let t=na(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sy(n,e){let t=na(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ey(n,e){let t=na(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wy(n,e){n.uniform1iv(this.addr,e)}function Ty(n,e){n.uniform2iv(this.addr,e)}function Ay(n,e){n.uniform3iv(this.addr,e)}function Ry(n,e){n.uniform4iv(this.addr,e)}function Cy(n,e){n.uniform1uiv(this.addr,e)}function Py(n,e){n.uniform2uiv(this.addr,e)}function Iy(n,e){n.uniform3uiv(this.addr,e)}function zy(n,e){n.uniform4uiv(this.addr,e)}function Ly(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=$d:a=Mf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Dy(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ef,r[a])}function Ny(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||wf,r[a])}function Uy(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sf,r[a])}function Fy(n){switch(n){case 5126:return yy;case 35664:return _y;case 35665:return vy;case 35666:return by;case 35674:return My;case 35675:return Sy;case 35676:return Ey;case 5124:case 35670:return wy;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Uy}}var Kd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xy(t.type)}},Jd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fy(t.type)}},jd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Yd=/(\w+)(\])?(\[|\.)?/g;function lf(n,e){n.seq.push(e),n.map[e.id]=e}function Oy(n,e,t){let i=n.name,s=i.length;for(Yd.lastIndex=0;;){let r=Yd.exec(i),a=Yd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lf(t,c===void 0?new Kd(o,n,e):new Jd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new jd(o),lf(t,u)),t=u}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Oy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function cf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var By=37297,ky=0;function Hy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var df=new tt;function Vy(n){vt._getMatrix(df,vt.workingColorSpace,n);let e=`mat3( ${df.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Ta:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hy(n.getShaderSource(e),o)}else return r}function Gy(n,e){let t=Vy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Wy={[yd]:"Linear",[_d]:"Reinhard",[vd]:"Cineon",[sr]:"ACESFilmic",[Md]:"AgX",[Sd]:"Neutral",[bd]:"Custom"};function Xy(n,e){let t=Wy[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nc=new U;function qy(){vt.getLuminanceCoefficients(nc);let n=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Zy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $y(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ja(n){return n!==""}function uf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ff(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(n){return n.replace(Ky,jy)}var Jy=new Map;function jy(n,e){let t=ht[e];if(t===void 0){let i=Jy.get(e);if(i!==void 0)t=ht[i],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Qd(t)}var Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(n){return n.replace(Qy,e_)}function e_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var t_={[rs]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function n_(n){return t_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i_={[zs]:"ENVMAP_TYPE_CUBE",[rr]:"ENVMAP_TYPE_CUBE",[Va]:"ENVMAP_TYPE_CUBE_UV"};function s_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":i_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var r_={[rr]:"ENVMAP_MODE_REFRACTION"};function a_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":r_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o_={[xd]:"ENVMAP_BLENDING_MULTIPLY",[Iu]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function l_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":o_[n.combine]||"ENVMAP_BLENDING_NONE"}function c_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function d_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=n_(t),c=s_(t),d=a_(t),u=l_(t),h=c_(t),p=Yy(t),g=Zy(r),S=s.createProgram(),m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ja).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ja).join(`
`),f.length>0&&(f+=`
`)):(m=[mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),f=[mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ht.tonemapping_pars_fragment:"",t.toneMapping!==vi?Xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Gy("linearToOutputTexel",t.outputColorSpace),qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),a=Qd(a),a=uf(a,t),a=ff(a,t),o=Qd(o),o=uf(o,t),o=ff(o,t),a=pf(a),o=pf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let R=b+m+a,M=b+f+o,E=cf(s,s.VERTEX_SHADER,R),w=cf(s,s.FRAGMENT_SHADER,M);s.attachShader(S,E),s.attachShader(S,w),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function C(P){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(S)||"",G=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(w)||"",D=L.trim(),X=G.trim(),j=N.trim(),se=!0,K=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,S,E,w);else{let F=hf(s,E,"vertex"),q=hf(s,w,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+F+`
`+q)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):(X===""||j==="")&&(K=!1);K&&(P.diagnostics={runnable:se,programLog:D,vertexShader:{log:X,prefix:m},fragmentShader:{log:j,prefix:f}})}s.deleteShader(E),s.deleteShader(w),x=new ea(s,S),T=$y(s,S)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(S,By)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ky++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=E,this.fragmentShader=w,this}var h_=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new th(e),t.set(e,i)),i}},th=class{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}};function u_(n){return n===Ns||n===Za||n===$a}function f_(n,e,t,i,s,r){let a=new kr,o=new eh,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer,h=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function S(x,T,A,P,L,G){let N=P.fog,D=L.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,se=e.get(x.envMap||X,j),K=se&&se.mapping===Va?se.image.height:null,F=p[x.type];x.precision!==null&&(h=i.getMaxPrecision(x.precision),h!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=q!==void 0?q.length:0,oe=0;D.morphAttributes.position!==void 0&&(oe=1),D.morphAttributes.normal!==void 0&&(oe=2),D.morphAttributes.color!==void 0&&(oe=3);let Te,Se,ge,Q;if(F){let ye=Vi[F];Te=ye.vertexShader,Se=ye.fragmentShader}else{Te=x.vertexShader,Se=x.fragmentShader;let ye=o.getVertexShaderStage(x),Me=o.getFragmentShaderStage(x);o.update(x,ye,Me),ge=ye.id,Q=Me.id}let ie=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),ze=L.isInstancedMesh===!0,Ae=L.isBatchedMesh===!0,Ze=!!x.map,At=!!x.matcap,Qe=!!se,it=!!x.aoMap,rt=!!x.lightMap,et=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,kt=!!x.displacementMap,Bt=!!x.emissiveMap,_t=!!x.metalnessMap,Et=!!x.roughnessMap,Y=x.anisotropy>0,Qt=x.clearcoat>0,wt=x.dispersion>0,z=x.retroreflectivity>0,v=x.iridescence>0,$=x.sheen>0,ne=x.transmission>0,re=Y&&!!x.anisotropyMap,_e=Qt&&!!x.clearcoatMap,Pe=Qt&&!!x.clearcoatNormalMap,le=Qt&&!!x.clearcoatRoughnessMap,de=v&&!!x.iridescenceMap,Re=v&&!!x.iridescenceThicknessMap,He=$&&!!x.sheenColorMap,De=$&&!!x.sheenRoughnessMap,Ce=!!x.specularMap,Ge=!!x.specularColorMap,We=!!x.specularIntensityMap,qe=ne&&!!x.transmissionMap,W=ne&&!!x.thicknessMap,Le=!!x.gradientMap,ue=!!x.alphaMap,Ie=x.alphaTest>0,Ne=!!x.alphaHash,k=!!x.extensions,ce=vi;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ce=n.toneMapping);let fe={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:Se,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Ae,batchingColor:Ae&&L._colorsTexture!==null,instancing:ze,instancingColor:ze&&L.instanceColor!==null,instancingMorph:ze&&L.morphTexture!==null,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ze,matcap:At,envMap:Qe,envMapMode:Qe&&se.mapping,envMapCubeUVHeight:K,aoMap:it,lightMap:rt,bumpMap:et,normalMap:St,displacementMap:kt,emissiveMap:Bt,normalMapObjectSpace:St&&x.normalMapType===Nu,normalMapTangentSpace:St&&x.normalMapType===jl,packedNormalMap:St&&x.normalMapType===jl&&u_(x.normalMap.format),metalnessMap:_t,roughnessMap:Et,anisotropy:Y,anisotropyMap:re,clearcoat:Qt,clearcoatMap:_e,clearcoatNormalMap:Pe,clearcoatRoughnessMap:le,dispersion:wt,retroreflection:z,iridescence:v,iridescenceMap:de,iridescenceThicknessMap:Re,sheen:$,sheenColorMap:He,sheenRoughnessMap:De,specularMap:Ce,specularColorMap:Ge,specularIntensityMap:We,transmission:ne,transmissionMap:qe,thicknessMap:W,gradientMap:Le,opaque:x.transparent===!1&&x.blending===Zr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ie,alphaHash:Ne,combine:x.combine,mapUv:Ze&&g(x.map.channel),aoMapUv:it&&g(x.aoMap.channel),lightMapUv:rt&&g(x.lightMap.channel),bumpMapUv:et&&g(x.bumpMap.channel),normalMapUv:St&&g(x.normalMap.channel),displacementMapUv:kt&&g(x.displacementMap.channel),emissiveMapUv:Bt&&g(x.emissiveMap.channel),metalnessMapUv:_t&&g(x.metalnessMap.channel),roughnessMapUv:Et&&g(x.roughnessMap.channel),anisotropyMapUv:re&&g(x.anisotropyMap.channel),clearcoatMapUv:_e&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:De&&g(x.sheenRoughnessMap.channel),specularMapUv:Ce&&g(x.specularMap.channel),specularColorMapUv:Ge&&g(x.specularColorMap.channel),specularIntensityMapUv:We&&g(x.specularIntensityMap.channel),transmissionMapUv:qe&&g(x.transmissionMap.channel),thicknessMapUv:W&&g(x.thicknessMap.channel),alphaMapUv:ue&&g(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(St||Y),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Ze||ue),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:oe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ze&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:Bt&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Bi,flipSided:x.side===Fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:k&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&x.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function m(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)T.push(A),T.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(f(T,x),b(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function f(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function b(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function R(x){let T=p[x.type],A;if(T){let P=Vi[T];A=$u.clone(P.uniforms)}else A=x.uniforms;return A}function M(x,T){let A=d.get(T);return A!==void 0?++A.usedTimes:(A=new d_(n,T,x,s),c.push(A),d.set(T,A)),A}function E(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function C(){o.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:R,acquireProgram:M,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:C}}function p_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function m_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,S,m,f){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:f},n[e]=b):(b.id=h.id,b.object=h,b.geometry=p,b.material=g,b.materialVariant=a(h),b.groupOrder=S,b.renderOrder=h.renderOrder,b.z=m,b.group=f),e++,b}function l(h,p,g,S,m,f,b){b.reversedDepth===!0&&(m=-m);let R=o(h,p,g,S,m,f);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):t.push(R)}function c(h,p,g,S,m,f){let b=o(h,p,g,S,m,f);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function d(h,p){t.length>1&&t.sort(h||m_),i.length>1&&i.sort(p||gf),s.length>1&&s.sort(p||gf)}function u(){for(let h=e,p=n.length;h<p;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function g_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new xf,n.set(i,[a])):s>=r.length?(a=new xf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function x_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Je};break;case"SpotLight":t={position:new U,direction:new U,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function y_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var __=0;function v_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function b_(n){let e=new x_,t=y_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new bt,a=new bt;function o(c){let d=0,u=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,g=0,S=0,m=0,f=0,b=0,R=0,M=0,E=0,w=0,C=0,x=0,T=0,A=0;c.sort(v_);for(let L=0,G=c.length;L<G;L++){let N=c[L],D=N.color,X=N.intensity,j=N.distance,se=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ns?se=N.shadow.map.texture:se=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=D.r*X,u+=D.g*X,h+=D.b*X;else if(N.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(N.sh.coefficients[K],X);A++}else if(N.isSunLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,q=t.get(N);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=se;let J=F.getViewportCount();for(let oe=0;oe<J;oe++)i.sunShadowMatrix[S+oe]=F.getMatrix(oe),i.sunShadowCascade[S+oe]=F._cascadeData[oe];S+=J,g++}i.sun[p]=K,p++}else if(N.isDirectionalLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,q=t.get(N);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=N.shadow.matrix,E++}i.directional[m]=K,m++}else if(N.isSpotLight){let K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(D).multiplyScalar(X),K.distance=j,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[b]=K;let F=N.shadow;if(N.map&&(i.spotLightMap[x]=N.map,x++,F.updateMatrices(N),N.castShadow&&T++),i.spotLightMatrix[b]=F.matrix,N.castShadow){let q=t.get(N);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,i.spotShadow[b]=q,i.spotShadowMap[b]=se,C++}b++}else if(N.isRectAreaLight){let K=e.get(N);K.color.copy(D).multiplyScalar(X),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[R]=K,R++}else if(N.isPointLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let F=N.shadow,q=t.get(N);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,q.shadowCameraNear=F.camera.near,q.shadowCameraFar=F.camera.far,i.pointShadow[f]=q,i.pointShadowMap[f]=se,i.pointShadowMatrix[f]=N.shadow.matrix,w++}i.point[f]=K,f++}else if(N.isHemisphereLight){let K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(X),K.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[M]=K,M++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let P=i.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==f||P.spotLength!==b||P.rectAreaLength!==R||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==C||P.numSpotMaps!==x||P.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=R,i.point.length=f,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.sunLength=p,P.directionalLength=m,P.pointLength=f,P.spotLength=b,P.rectAreaLength=R,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=C,P.numSpotMaps=x,P.numLightProbes=A,i.version=__++)}function l(c,d){let u=0,h=0,p=0,g=0,S=0,m=0,f=d.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let M=c[b];if(M.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),u++}else if(M.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),h++}else if(M.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let E=i.rectArea[S];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function yf(n){let e=new b_(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function d(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function M_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yf(n),e.set(s,[o])):r>=a.length?(o=new yf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,w_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],T_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],_f=new bt,Ja=new U,Zd=new U;function A_(n,e,t){let i=new Gr,s=new Ye,r=new Ye,a=new Yt,o=new Jo,l=new jo,c={},d=t.maxTextureSize,u={[Is]:Fn,[Fn]:Is,[Bi]:Bi},h=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:S_,fragmentShader:E_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new on;g.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ve(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let f=this.type;this.render=function(w,C,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===uu&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let T=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ki),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let G=f!==this.type;G&&C.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(D=>D.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,D=w.length;N<D;N++){let X=w[N],j=X.shadow;if(j===void 0){Ke("WebGLShadowMap:",X,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let se=j.getFrameExtents();s.multiply(se),r.copy(j.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/se.x),s.x=r.x*se.x,j.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/se.y),s.y=r.y*se.y,j.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=K,j.map===null||G===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Yr){if(X.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Vn(s.x,s.y,{format:Ns,type:Mi,minFilter:wn,magFilter:wn,generateMipmaps:!1}),j.map.texture.name=X.name+".shadowMap",j.map.depthTexture=new ws(s.x,s.y,ri),j.map.depthTexture.name=X.name+".shadowMapDepth",j.map.depthTexture.format=Ui,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=mn,j.map.depthTexture.magFilter=mn}else X.isPointLight?(j.map=new sc(s.x),j.map.depthTexture=new Zo(s.x,bi)):(j.map=new Vn(s.x,s.y),j.map.depthTexture=new ws(s.x,s.y,bi)),j.map.depthTexture.name=X.name+".shadowMap",j.map.depthTexture.format=Ui,this.type===rs?(j.map.depthTexture.compareFunction=K?ec:Ql,j.map.depthTexture.minFilter=wn,j.map.depthTexture.magFilter=wn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=mn,j.map.depthTexture.magFilter=mn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let F=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();X.isPointLight!==!0&&j.updateMatrices(X,x);for(let q=0;q<F;q++){let J=j.getCamera(q);if(X.isPointLight){let oe=j.camera,Te=j.matrix,Se=X.distance||oe.far;Se!==oe.far&&(oe.far=Se,oe.updateProjectionMatrix()),Ja.setFromMatrixPosition(X.matrixWorld),oe.position.copy(Ja),Zd.copy(oe.position),Zd.add(w_[q]),oe.up.copy(T_[q]),oe.lookAt(Zd),oe.updateMatrixWorld(),Te.makeTranslation(-Ja.x,-Ja.y,-Ja.z),_f.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),j._frustum.setFromProjectionMatrix(_f,oe.coordinateSystem,oe.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,q),n.clear();else{q===0&&(n.setRenderTarget(j.map),n.clear());let oe=j.getViewport(q);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),L.viewport(a)}i=j.getFrustum(q),M(C,x,J,X,this.type)}j.isPointLightShadow!==!0&&this.type===Yr&&b(j,x),j.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(T,A,P)};function b(w,C){let x=e.update(S);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vn(s.x,s.y,{format:Ns,type:Mi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,x,h,S,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,x,p,S,null)}function R(w,C,x,T){let A=null,P=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)A=P;else if(A=x.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=A.uuid,G=C.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let D=N[G];D===void 0&&(D=A.clone(),N[G]=D,C.addEventListener("dispose",E)),A=D}if(A.visible=C.visible,A.wireframe=C.wireframe,T===Yr?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:u[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=n.properties.get(A);L.light=x}return A}function M(w,C,x,T,A){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Yr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let G=e.update(w),N=w.material;if(Array.isArray(N)){let D=G.groups;for(let X=0,j=D.length;X<j;X++){let se=D[X],K=N[se.materialIndex];if(K&&K.visible){let F=R(w,K,T,A);w.onBeforeShadow(n,w,C,x,G,F,se),n.renderBufferDirect(x,null,G,F,w,se),w.onAfterShadow(n,w,C,x,G,F,se)}}}else if(N.visible){let D=R(w,N,T,A);w.onBeforeShadow(n,w,C,x,G,D,null),n.renderBufferDirect(x,null,G,D,w,null),w.onAfterShadow(n,w,C,x,G,D,null)}}let L=w.children;for(let G=0,N=L.length;G<N;G++)M(L[G],C,x,T,A)}function E(w){w.target.removeEventListener("dispose",E);for(let x in c){let T=c[x],A=w.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function R_(n,e){function t(){let W=!1,Le=new Yt,ue=null,Ie=new Yt(0,0,0,0);return{setMask:function(Ne){ue!==Ne&&!W&&(n.colorMask(Ne,Ne,Ne,Ne),ue=Ne)},setLocked:function(Ne){W=Ne},setClear:function(Ne,k,ce,fe,ye){ye===!0&&(Ne*=fe,k*=fe,ce*=fe),Le.set(Ne,k,ce,fe),Ie.equals(Le)===!1&&(n.clearColor(Ne,k,ce,fe),Ie.copy(Le))},reset:function(){W=!1,ue=null,Ie.set(-1,0,0,0)}}}function i(){let W=!1,Le=!1,ue=null,Ie=null,Ne=null;return{setReversed:function(k){if(Le!==k){let ce=e.get("EXT_clip_control");k?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),Le=k;let fe=Ne;Ne=null,this.setClear(fe)}},getReversed:function(){return Le},setTest:function(k){k?ie(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(k){ue!==k&&!W&&(n.depthMask(k),ue=k)},setFunc:function(k){if(Le&&(k=Yu[k]),Ie!==k){switch(k){case Uo:n.depthFunc(n.NEVER);break;case Fo:n.depthFunc(n.ALWAYS);break;case Oo:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case Bo:n.depthFunc(n.EQUAL);break;case ko:n.depthFunc(n.GEQUAL);break;case Ho:n.depthFunc(n.GREATER);break;case Vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=k}},setLocked:function(k){W=k},setClear:function(k){Ne!==k&&(Ne=k,Le&&(k=1-k),n.clearDepth(k))},reset:function(){W=!1,ue=null,Ie=null,Ne=null,Le=!1}}}function s(){let W=!1,Le=null,ue=null,Ie=null,Ne=null,k=null,ce=null,fe=null,ye=null;return{setTest:function(Me){W||(Me?ie(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(Me){Le!==Me&&!W&&(n.stencilMask(Me),Le=Me)},setFunc:function(Me,lt,ke){(ue!==Me||Ie!==lt||Ne!==ke)&&(n.stencilFunc(Me,lt,ke),ue=Me,Ie=lt,Ne=ke)},setOp:function(Me,lt,ke){(k!==Me||ce!==lt||fe!==ke)&&(n.stencilOp(Me,lt,ke),k=Me,ce=lt,fe=ke)},setLocked:function(Me){W=Me},setClear:function(Me){ye!==Me&&(n.clearStencil(Me),ye=Me)},reset:function(){W=!1,Le=null,ue=null,Ie=null,Ne=null,k=null,ce=null,fe=null,ye=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,d={},u={},h={},p=new WeakMap,g=[],S=null,m=!1,f=null,b=null,R=null,M=null,E=null,w=null,C=null,x=new Je(0,0,0),T=0,A=!1,P=null,L=null,G=null,N=null,D=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,se=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=se>=1):K.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=se>=2);let F=null,q={},J=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),Te=new Yt().fromArray(J),Se=new Yt().fromArray(oe);function ge(W,Le,ue,Ie){let Ne=new Uint8Array(4),k=n.createTexture();n.bindTexture(W,k),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<ue;ce++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Le,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(Le+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return k}let Q={};Q[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(Nr),et(!1),St(hd),ie(n.CULL_FACE),it(ki);function ie(W){d[W]!==!0&&(n.enable(W),d[W]=!0)}function xe(W){d[W]!==!1&&(n.disable(W),d[W]=!1)}function ze(W,Le){return h[W]!==Le?(n.bindFramebuffer(W,Le),h[W]=Le,W===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Le),W===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Le),!0):!1}function Ae(W,Le){let ue=g,Ie=!1;if(W){ue=p.get(Le),ue===void 0&&(ue=[],p.set(Le,ue));let Ne=W.textures;if(ue.length!==Ne.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let k=0,ce=Ne.length;k<ce;k++)ue[k]=n.COLOR_ATTACHMENT0+k;ue.length=Ne.length,Ie=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(ue)}function Ze(W){return S!==W?(n.useProgram(W),S=W,!0):!1}let At={[ir]:n.FUNC_ADD,[pu]:n.FUNC_SUBTRACT,[mu]:n.FUNC_REVERSE_SUBTRACT};At[gu]=n.MIN,At[xu]=n.MAX;let Qe={[yu]:n.ZERO,[_u]:n.ONE,[vu]:n.SRC_COLOR,[md]:n.SRC_ALPHA,[Tu]:n.SRC_ALPHA_SATURATE,[Eu]:n.DST_COLOR,[Mu]:n.DST_ALPHA,[bu]:n.ONE_MINUS_SRC_COLOR,[gd]:n.ONE_MINUS_SRC_ALPHA,[wu]:n.ONE_MINUS_DST_COLOR,[Su]:n.ONE_MINUS_DST_ALPHA,[Au]:n.CONSTANT_COLOR,[Ru]:n.ONE_MINUS_CONSTANT_COLOR,[Cu]:n.CONSTANT_ALPHA,[Pu]:n.ONE_MINUS_CONSTANT_ALPHA};function it(W,Le,ue,Ie,Ne,k,ce,fe,ye,Me){if(W===ki){m===!0&&(xe(n.BLEND),m=!1);return}if(m===!1&&(ie(n.BLEND),m=!0),W!==fu){if(W!==f||Me!==A){if((b!==ir||E!==ir)&&(n.blendEquation(n.FUNC_ADD),b=ir,E=ir),Me)switch(W){case Zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ud:n.blendFunc(n.ONE,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",W);break}else switch(W){case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ud:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fd:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pd:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",W);break}R=null,M=null,w=null,C=null,x.set(0,0,0),T=0,f=W,A=Me}return}Ne=Ne||Le,k=k||ue,ce=ce||Ie,(Le!==b||Ne!==E)&&(n.blendEquationSeparate(At[Le],At[Ne]),b=Le,E=Ne),(ue!==R||Ie!==M||k!==w||ce!==C)&&(n.blendFuncSeparate(Qe[ue],Qe[Ie],Qe[k],Qe[ce]),R=ue,M=Ie,w=k,C=ce),(fe.equals(x)===!1||ye!==T)&&(n.blendColor(fe.r,fe.g,fe.b,ye),x.copy(fe),T=ye),f=W,A=!1}function rt(W,Le){W.side===Bi?xe(n.CULL_FACE):ie(n.CULL_FACE);let ue=W.side===Fn;Le&&(ue=!ue),et(ue),W.blending===Zr&&W.transparent===!1?it(ki):it(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Ie=W.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Bt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(W){P!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),P=W)}function St(W){W!==du?(ie(n.CULL_FACE),W!==L&&(W===hd?n.cullFace(n.BACK):W===hu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),L=W}function kt(W){W!==G&&(j&&n.lineWidth(W),G=W)}function Bt(W,Le,ue){W?(ie(n.POLYGON_OFFSET_FILL),(N!==Le||D!==ue)&&(N=Le,D=ue,a.getReversed()&&(Le=-Le),n.polygonOffset(Le,ue))):xe(n.POLYGON_OFFSET_FILL)}function _t(W){W?ie(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function Et(W){W===void 0&&(W=n.TEXTURE0+X-1),F!==W&&(n.activeTexture(W),F=W)}function Y(W,Le,ue){ue===void 0&&(F===null?ue=n.TEXTURE0+X-1:ue=F);let Ie=q[ue];Ie===void 0&&(Ie={type:void 0,texture:void 0},q[ue]=Ie),(Ie.type!==W||Ie.texture!==Le)&&(F!==ue&&(n.activeTexture(ue),F=ue),n.bindTexture(W,Le||Q[W]),Ie.type=W,Ie.texture=Le)}function Qt(){let W=q[F];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function wt(){try{n.compressedTexImage2D(...arguments)}catch(W){je("WebGLState:",W)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(W){je("WebGLState:",W)}}function v(){try{n.texSubImage2D(...arguments)}catch(W){je("WebGLState:",W)}}function $(){try{n.texSubImage3D(...arguments)}catch(W){je("WebGLState:",W)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(W){je("WebGLState:",W)}}function re(){try{n.compressedTexSubImage3D(...arguments)}catch(W){je("WebGLState:",W)}}function _e(){try{n.texStorage2D(...arguments)}catch(W){je("WebGLState:",W)}}function Pe(){try{n.texStorage3D(...arguments)}catch(W){je("WebGLState:",W)}}function le(){try{n.texImage2D(...arguments)}catch(W){je("WebGLState:",W)}}function de(){try{n.texImage3D(...arguments)}catch(W){je("WebGLState:",W)}}function Re(W){return u[W]!==void 0?u[W]:n.getParameter(W)}function He(W,Le){u[W]!==Le&&(n.pixelStorei(W,Le),u[W]=Le)}function De(W){Te.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Te.copy(W))}function Ce(W){Se.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Se.copy(W))}function Ge(W,Le){let ue=c.get(Le);ue===void 0&&(ue=new WeakMap,c.set(Le,ue));let Ie=ue.get(W);Ie===void 0&&(Ie=n.getUniformBlockIndex(Le,W.name),ue.set(W,Ie))}function We(W,Le){let Ie=c.get(Le).get(W);l.get(Le)!==Ie&&(n.uniformBlockBinding(Le,Ie,W.__bindingPointIndex),l.set(Le,Ie))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},F=null,q={},h={},p=new WeakMap,g=[],S=null,m=!1,f=null,b=null,R=null,M=null,E=null,w=null,C=null,x=new Je(0,0,0),T=0,A=!1,P=null,L=null,G=null,N=null,D=null,Te.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:xe,bindFramebuffer:ze,drawBuffers:Ae,useProgram:Ze,setBlending:it,setMaterial:rt,setFlipSided:et,setCullFace:St,setLineWidth:kt,setPolygonOffset:Bt,setScissorTest:_t,activeTexture:Et,bindTexture:Y,unbindTexture:Qt,compressedTexImage2D:wt,compressedTexImage3D:z,texImage2D:le,texImage3D:de,pixelStorei:He,getParameter:Re,updateUBOMapping:Ge,uniformBlockBinding:We,texStorage2D:_e,texStorage3D:Pe,texSubImage2D:v,texSubImage3D:$,compressedTexSubImage2D:ne,compressedTexSubImage3D:re,scissor:De,viewport:Ce,reset:qe}}function C_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,d=new WeakMap,u=new Set,h,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(z,v){return g?new OffscreenCanvas(z,v):Aa("canvas")}function m(z,v,$){let ne=1,re=wt(z);if((re.width>$||re.height>$)&&(ne=$/Math.max(re.width,re.height)),ne<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let _e=Math.floor(ne*re.width),Pe=Math.floor(ne*re.height);h===void 0&&(h=S(_e,Pe));let le=v?S(_e,Pe):h;return le.width=_e,le.height=Pe,le.getContext("2d").drawImage(z,0,0,_e,Pe),Ke("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+_e+"x"+Pe+")."),le}else return"data"in z&&Ke("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),z;return z}function f(z){return z.generateMipmaps}function b(z){n.generateMipmap(z)}function R(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(z,v,$,ne,re,_e=!1){if(z!==null){if(n[z]!==void 0)return n[z];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Pe;ne&&(Pe=e.get("EXT_texture_norm16"),Pe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=v;if(v===n.RED&&($===n.FLOAT&&(le=n.R32F),$===n.HALF_FLOAT&&(le=n.R16F),$===n.UNSIGNED_BYTE&&(le=n.R8),$===n.UNSIGNED_SHORT&&Pe&&(le=Pe.R16_EXT),$===n.SHORT&&Pe&&(le=Pe.R16_SNORM_EXT)),v===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(le=n.R8UI),$===n.UNSIGNED_SHORT&&(le=n.R16UI),$===n.UNSIGNED_INT&&(le=n.R32UI),$===n.BYTE&&(le=n.R8I),$===n.SHORT&&(le=n.R16I),$===n.INT&&(le=n.R32I)),v===n.RG&&($===n.FLOAT&&(le=n.RG32F),$===n.HALF_FLOAT&&(le=n.RG16F),$===n.UNSIGNED_BYTE&&(le=n.RG8),$===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RG16_EXT),$===n.SHORT&&Pe&&(le=Pe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(le=n.RG8UI),$===n.UNSIGNED_SHORT&&(le=n.RG16UI),$===n.UNSIGNED_INT&&(le=n.RG32UI),$===n.BYTE&&(le=n.RG8I),$===n.SHORT&&(le=n.RG16I),$===n.INT&&(le=n.RG32I)),v===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(le=n.RGB8UI),$===n.UNSIGNED_SHORT&&(le=n.RGB16UI),$===n.UNSIGNED_INT&&(le=n.RGB32UI),$===n.BYTE&&(le=n.RGB8I),$===n.SHORT&&(le=n.RGB16I),$===n.INT&&(le=n.RGB32I)),v===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),$===n.UNSIGNED_INT&&(le=n.RGBA32UI),$===n.BYTE&&(le=n.RGBA8I),$===n.SHORT&&(le=n.RGBA16I),$===n.INT&&(le=n.RGBA32I)),v===n.RGB&&($===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RGB16_EXT),$===n.SHORT&&Pe&&(le=Pe.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),v===n.RGBA){let de=_e?Ta:vt.getTransfer(re);$===n.FLOAT&&(le=n.RGBA32F),$===n.HALF_FLOAT&&(le=n.RGBA16F),$===n.UNSIGNED_BYTE&&(le=de===Dt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RGBA16_EXT),$===n.SHORT&&Pe&&(le=Pe.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function E(z,v){let $;return z?v===null||v===bi||v===Kr?$=n.DEPTH24_STENCIL8:v===ri?$=n.DEPTH32F_STENCIL8:v===$r&&($=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===bi||v===Kr?$=n.DEPTH_COMPONENT24:v===ri?$=n.DEPTH_COMPONENT32F:v===$r&&($=n.DEPTH_COMPONENT16),$}function w(z,v){return f(z)===!0||z.isFramebufferTexture&&z.minFilter!==mn&&z.minFilter!==wn?Math.log2(Math.max(v.width,v.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?v.mipmaps.length:1}function C(z){let v=z.target;v.removeEventListener("dispose",C),T(v),v.isVideoTexture&&d.delete(v),v.isHTMLTexture&&u.delete(v)}function x(z){let v=z.target;v.removeEventListener("dispose",x),P(v)}function T(z){let v=i.get(z);if(v.__webglInit===void 0)return;let $=z.source,ne=p.get($);if(ne){let re=ne[v.__cacheKey];re.usedTimes--,re.usedTimes===0&&A(z),Object.keys(ne).length===0&&p.delete($)}i.remove(z)}function A(z){let v=i.get(z);n.deleteTexture(v.__webglTexture);let $=z.source,ne=p.get($);delete ne[v.__cacheKey],a.memory.textures--}function P(z){let v=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let re=0;re<v.__webglFramebuffer[ne].length;re++)n.deleteFramebuffer(v.__webglFramebuffer[ne][re]);else n.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[ne]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let $=z.textures;for(let ne=0,re=$.length;ne<re;ne++){let _e=i.get($[ne]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove($[ne])}i.remove(z)}let L=0;function G(){L=0}function N(){return L}function D(z){L=z}function X(){let z=L;return z>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,z}function j(z){let v=[];return v.push(z.wrapS),v.push(z.wrapT),v.push(z.wrapR||0),v.push(z.magFilter),v.push(z.minFilter),v.push(z.anisotropy),v.push(z.internalFormat),v.push(z.format),v.push(z.type),v.push(z.generateMipmaps),v.push(z.premultiplyAlpha),v.push(z.flipY),v.push(z.unpackAlignment),v.push(z.colorSpace),v.join()}function se(z,v){let $=i.get(z);if(z.isVideoTexture&&Y(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&$.__version!==z.version){let ne=z.image;if(ne===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{xe($,z,v);return}}else z.isExternalTexture&&($.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+v)}function K(z,v){let $=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&$.__version!==z.version){xe($,z,v);return}else z.isExternalTexture&&($.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+v)}function F(z,v){let $=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&$.__version!==z.version){xe($,z,v);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+v)}function q(z,v){let $=i.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&$.__version!==z.version){ze($,z,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+v)}let J={[Ni]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Go]:n.MIRRORED_REPEAT},oe={[mn]:n.NEAREST,[Lu]:n.NEAREST_MIPMAP_NEAREST,[Ga]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},Te={[Fu]:n.NEVER,[Vu]:n.ALWAYS,[Ou]:n.LESS,[Ql]:n.LEQUAL,[Bu]:n.EQUAL,[ec]:n.GEQUAL,[ku]:n.GREATER,[Hu]:n.NOTEQUAL};function Se(z,v){if(v.type===ri&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===wn||v.magFilter===pl||v.magFilter===Ga||v.magFilter===Ls||v.minFilter===wn||v.minFilter===pl||v.minFilter===Ga||v.minFilter===Ls)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,J[v.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,J[v.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,J[v.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,oe[v.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,oe[v.minFilter]),v.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,Te[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===mn||v.minFilter!==Ga&&v.minFilter!==Ls||v.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(z,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ge(z,v){let $=!1;z.__webglInit===void 0&&(z.__webglInit=!0,v.addEventListener("dispose",C));let ne=v.source,re=p.get(ne);re===void 0&&(re={},p.set(ne,re));let _e=j(v);if(_e!==z.__cacheKey){re[_e]===void 0&&(re[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),re[_e].usedTimes++;let Pe=re[z.__cacheKey];Pe!==void 0&&(re[z.__cacheKey].usedTimes--,Pe.usedTimes===0&&A(v)),z.__cacheKey=_e,z.__webglTexture=re[_e].texture}return $}function Q(z,v,$){return Math.floor(Math.floor(z/$)/v)}function ie(z,v,$,ne){let _e=z.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,$,ne,v.data);else{_e.sort((He,De)=>He.start-De.start);let Pe=0;for(let He=1;He<_e.length;He++){let De=_e[Pe],Ce=_e[He],Ge=De.start+De.count,We=Q(Ce.start,v.width,4),qe=Q(De.start,v.width,4);Ce.start<=Ge+1&&We===qe&&Q(Ce.start+Ce.count-1,v.width,4)===We?De.count=Math.max(De.count,Ce.start+Ce.count-De.start):(++Pe,_e[Pe]=Ce)}_e.length=Pe+1;let le=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let He=0,De=_e.length;He<De;He++){let Ce=_e[He],Ge=Math.floor(Ce.start/4),We=Math.ceil(Ce.count/4),qe=Ge%v.width,W=Math.floor(Ge/v.width),Le=We,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,qe,W,Le,ue,$,ne,v.data)}z.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function xe(z,v,$){let ne=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=n.TEXTURE_3D);let re=ge(z,v),_e=v.source;t.bindTexture(ne,z.__webglTexture,n.TEXTURE0+$);let Pe=i.get(_e);if(_e.version!==Pe.__version||re===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ue=vt.getPrimaries(vt.workingColorSpace),Ie=v.colorSpace===as?null:vt.getPrimaries(v.colorSpace),Ne=v.colorSpace===as||ue===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let de=m(v.image,!1,s.maxTextureSize);de=Qt(v,de);let Re=r.convert(v.format,v.colorSpace),He=r.convert(v.type),De=M(v.internalFormat,Re,He,v.normalized,v.colorSpace,v.isVideoTexture);Se(ne,v);let Ce,Ge=v.mipmaps,We=v.isVideoTexture!==!0,qe=Pe.__version===void 0||re===!0,W=_e.dataReady,Le=w(v,de);if(v.isDepthTexture)De=E(v.format===Ds,v.type),qe&&(We?t.texStorage2D(n.TEXTURE_2D,1,De,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,De,de.width,de.height,0,Re,He,null));else if(v.isDataTexture)if(Ge.length>0){We&&qe&&t.texStorage2D(n.TEXTURE_2D,Le,De,Ge[0].width,Ge[0].height);for(let ue=0,Ie=Ge.length;ue<Ie;ue++)Ce=Ge[ue],We?W&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,Re,He,Ce.data):t.texImage2D(n.TEXTURE_2D,ue,De,Ce.width,Ce.height,0,Re,He,Ce.data);v.generateMipmaps=!1}else We?(qe&&t.texStorage2D(n.TEXTURE_2D,Le,De,de.width,de.height),W&&ie(v,de,Re,He)):t.texImage2D(n.TEXTURE_2D,0,De,de.width,de.height,0,Re,He,de.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){We&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,De,Ge[0].width,Ge[0].height,de.depth);for(let ue=0,Ie=Ge.length;ue<Ie;ue++)if(Ce=Ge[ue],v.format!==ai)if(Re!==null)if(We){if(W)if(v.layerUpdates.size>0){let Ne=Fd(Ce.width,Ce.height,v.format,v.type);for(let k of v.layerUpdates){let ce=Ce.data.subarray(k*Ne/Ce.data.BYTES_PER_ELEMENT,(k+1)*Ne/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,k,Ce.width,Ce.height,1,Re,ce)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Ce.width,Ce.height,de.depth,Re,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,De,Ce.width,Ce.height,de.depth,0,Ce.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Ce.width,Ce.height,de.depth,Re,He,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,De,Ce.width,Ce.height,de.depth,0,Re,He,Ce.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{We&&qe&&t.texStorage2D(n.TEXTURE_2D,Le,De,Ge[0].width,Ge[0].height);for(let ue=0,Ie=Ge.length;ue<Ie;ue++)Ce=Ge[ue],v.format!==ai?Re!==null?We?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,De,Ce.width,Ce.height,0,Ce.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?W&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,Re,He,Ce.data):t.texImage2D(n.TEXTURE_2D,ue,De,Ce.width,Ce.height,0,Re,He,Ce.data)}else if(v.isDataArrayTexture)if(We){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,De,de.width,de.height,de.depth),W)if(v.layerUpdates.size>0){let ue=Fd(de.width,de.height,v.format,v.type);for(let Ie of v.layerUpdates){let Ne=de.data.subarray(Ie*ue/de.data.BYTES_PER_ELEMENT,(Ie+1)*ue/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,de.width,de.height,1,Re,He,Ne)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Re,He,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,de.width,de.height,de.depth,0,Re,He,de.data);else if(v.isData3DTexture)We?(qe&&t.texStorage3D(n.TEXTURE_3D,Le,De,de.width,de.height,de.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Re,He,de.data)):t.texImage3D(n.TEXTURE_3D,0,De,de.width,de.height,de.depth,0,Re,He,de.data);else if(v.isFramebufferTexture){if(qe)if(We)t.texStorage2D(n.TEXTURE_2D,Le,De,de.width,de.height);else{let ue=de.width,Ie=de.height;for(let Ne=0;Ne<Le;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,De,ue,Ie,0,Re,He,null),ue>>=1,Ie>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),de.parentNode!==ue){ue.appendChild(de),u.add(v),ue.onpaint=Ie=>{let Ne=Ie.changedElements;for(let k of u)Ne.includes(k.image)&&(k.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,de);else{let Ne=n.RGBA,k=n.RGBA,ce=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ne,k,ce,de)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(We&&qe){let ue=wt(Ge[0]);t.texStorage2D(n.TEXTURE_2D,Le,De,ue.width,ue.height)}for(let ue=0,Ie=Ge.length;ue<Ie;ue++)Ce=Ge[ue],We?W&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Re,He,Ce):t.texImage2D(n.TEXTURE_2D,ue,De,Re,He,Ce);v.generateMipmaps=!1}else if(We){if(qe){let ue=wt(de);t.texStorage2D(n.TEXTURE_2D,Le,De,ue.width,ue.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,He,de)}else t.texImage2D(n.TEXTURE_2D,0,De,Re,He,de);f(v)&&b(ne),Pe.__version=_e.version,v.onUpdate&&v.onUpdate(v)}z.__version=v.version}function ze(z,v,$){if(v.image.length!==6)return;let ne=ge(z,v),re=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+$);let _e=i.get(re);if(re.version!==_e.__version||ne===!0){t.activeTexture(n.TEXTURE0+$);let Pe=vt.getPrimaries(vt.workingColorSpace),le=v.colorSpace===as?null:vt.getPrimaries(v.colorSpace),de=v.colorSpace===as||Pe===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Re=v.isCompressedTexture||v.image[0].isCompressedTexture,He=v.image[0]&&v.image[0].isDataTexture,De=[];for(let k=0;k<6;k++)!Re&&!He?De[k]=m(v.image[k],!0,s.maxCubemapSize):De[k]=He?v.image[k].image:v.image[k],De[k]=Qt(v,De[k]);let Ce=De[0],Ge=r.convert(v.format,v.colorSpace),We=r.convert(v.type),qe=M(v.internalFormat,Ge,We,v.normalized,v.colorSpace),W=v.isVideoTexture!==!0,Le=_e.__version===void 0||ne===!0,ue=re.dataReady,Ie=w(v,Ce);Se(n.TEXTURE_CUBE_MAP,v);let Ne;if(Re){W&&Le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,qe,Ce.width,Ce.height);for(let k=0;k<6;k++){Ne=De[k].mipmaps;for(let ce=0;ce<Ne.length;ce++){let fe=Ne[ce];v.format!==ai?Ge!==null?W?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ce,0,0,fe.width,fe.height,Ge,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ce,qe,fe.width,fe.height,0,fe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ce,0,0,fe.width,fe.height,Ge,We,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ce,qe,fe.width,fe.height,0,Ge,We,fe.data)}}}else{if(Ne=v.mipmaps,W&&Le){Ne.length>0&&Ie++;let k=wt(De[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,qe,k.width,k.height)}for(let k=0;k<6;k++)if(He){W?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,De[k].width,De[k].height,Ge,We,De[k].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,qe,De[k].width,De[k].height,0,Ge,We,De[k].data);for(let ce=0;ce<Ne.length;ce++){let ye=Ne[ce].image[k].image;W?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ce+1,0,0,ye.width,ye.height,Ge,We,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ce+1,qe,ye.width,ye.height,0,Ge,We,ye.data)}}else{W?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Ge,We,De[k]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,qe,Ge,We,De[k]);for(let ce=0;ce<Ne.length;ce++){let fe=Ne[ce];W?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ce+1,0,0,Ge,We,fe.image[k]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ce+1,qe,Ge,We,fe.image[k])}}}f(v)&&b(n.TEXTURE_CUBE_MAP),_e.__version=re.version,v.onUpdate&&v.onUpdate(v)}z.__version=v.version}function Ae(z,v,$,ne,re,_e){let Pe=r.convert($.format,$.colorSpace),le=r.convert($.type),de=M($.internalFormat,Pe,le,$.normalized,$.colorSpace),Re=i.get(v),He=i.get($);if(He.__renderTarget=v,!Re.__hasExternalTextures){let De=Math.max(1,v.width>>_e),Ce=Math.max(1,v.height>>_e);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,_e,de,De,Ce,v.depth,0,Pe,le,null):t.texImage2D(re,_e,de,De,Ce,0,Pe,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,z),Et(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,re,He.__webglTexture,0,_t(v)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,re,He.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(z,v,$){if(n.bindRenderbuffer(n.RENDERBUFFER,z),v.depthBuffer){let ne=v.depthTexture,re=ne&&ne.isDepthTexture?ne.type:null,_e=E(v.stencilBuffer,re),Pe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(v),_e,v.width,v.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(v),_e,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,_e,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,z)}else{let ne=v.textures;for(let re=0;re<ne.length;re++){let _e=ne[re],Pe=r.convert(_e.format,_e.colorSpace),le=r.convert(_e.type),de=M(_e.internalFormat,Pe,le,_e.normalized,_e.colorSpace);Et(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(v),de,v.width,v.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(v),de,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,de,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(z,v,$){let ne=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,z),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(v.depthTexture);if(re.__renderTarget=v,(!re.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ne){if(re.__webglInit===void 0&&(re.__webglInit=!0,v.depthTexture.addEventListener("dispose",C)),re.__webglTexture===void 0){re.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Se(n.TEXTURE_CUBE_MAP,v.depthTexture);let Re=r.convert(v.depthTexture.format),He=r.convert(v.depthTexture.type),De;v.depthTexture.format===Ui?De=n.DEPTH_COMPONENT24:v.depthTexture.format===Ds&&(De=n.DEPTH24_STENCIL8);for(let Ce=0;Ce<6;Ce++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,De,v.width,v.height,0,Re,He,null)}}else se(v.depthTexture,0);let _e=re.__webglTexture,Pe=_t(v),le=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,de=v.depthTexture.format===Ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ui)Et(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,le,_e,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,de,le,_e,0);else if(v.depthTexture.format===Ds)Et(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,le,_e,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,de,le,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(z){let v=i.get(z),$=z.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==z.depthTexture){let ne=z.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){let re=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",re)};ne.addEventListener("dispose",re),v.__depthDisposeCallback=re}v.__boundDepthTexture=ne}if(z.depthTexture&&!v.__autoAllocateDepthBuffer)if($)for(let ne=0;ne<6;ne++)At(v.__webglFramebuffer[ne],z,ne);else{let ne=z.texture.mipmaps;ne&&ne.length>0?At(v.__webglFramebuffer[0],z,0):At(v.__webglFramebuffer,z,0)}else if($){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=n.createRenderbuffer(),Ze(v.__webglDepthbuffer[ne],z,!1);else{let re=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,_e)}}else{let ne=z.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ze(v.__webglDepthbuffer,z,!1);else{let re=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,_e)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(z,v,$){let ne=i.get(z);v!==void 0&&Ae(ne.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Qe(z)}function rt(z){let v=z.texture,$=i.get(z),ne=i.get(v);z.addEventListener("dispose",x);let re=z.textures,_e=z.isWebGLCubeRenderTarget===!0,Pe=re.length>1;if(Pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=v.version,a.memory.textures++),_e){$.__webglFramebuffer=[];for(let le=0;le<6;le++)if(v.mipmaps&&v.mipmaps.length>0){$.__webglFramebuffer[le]=[];for(let de=0;de<v.mipmaps.length;de++)$.__webglFramebuffer[le][de]=n.createFramebuffer()}else $.__webglFramebuffer[le]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){$.__webglFramebuffer=[];for(let le=0;le<v.mipmaps.length;le++)$.__webglFramebuffer[le]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let le=0,de=re.length;le<de;le++){let Re=i.get(re[le]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),a.memory.textures++)}if(z.samples>0&&Et(z)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let le=0;le<re.length;le++){let de=re[le];$.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[le]);let Re=r.convert(de.format,de.colorSpace),He=r.convert(de.type),De=M(de.internalFormat,Re,He,de.normalized,de.colorSpace,z.isXRRenderTarget===!0),Ce=_t(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,De,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,$.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze($.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Se(n.TEXTURE_CUBE_MAP,v);for(let le=0;le<6;le++)if(v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)Ae($.__webglFramebuffer[le][de],z,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,de);else Ae($.__webglFramebuffer[le],z,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);f(v)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let le=0,de=re.length;le<de;le++){let Re=re[le],He=i.get(Re),De=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(De=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(De,He.__webglTexture),Se(De,Re),Ae($.__webglFramebuffer,z,Re,n.COLOR_ATTACHMENT0+le,De,0),f(Re)&&b(De)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(le=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,ne.__webglTexture),Se(le,v),v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)Ae($.__webglFramebuffer[de],z,v,n.COLOR_ATTACHMENT0,le,de);else Ae($.__webglFramebuffer,z,v,n.COLOR_ATTACHMENT0,le,0);f(v)&&b(le),t.unbindTexture()}z.depthBuffer&&Qe(z)}function et(z){let v=z.textures;for(let $=0,ne=v.length;$<ne;$++){let re=v[$];if(f(re)){let _e=R(z),Pe=i.get(re).__webglTexture;t.bindTexture(_e,Pe),b(_e),t.unbindTexture()}}}let St=[],kt=[];function Bt(z){if(z.samples>0){if(Et(z)===!1){let v=z.textures,$=z.width,ne=z.height,re=n.COLOR_BUFFER_BIT,_e=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(z),le=v.length>1;if(le)for(let Re=0;Re<v.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let de=z.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<v.length;Re++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let He=i.get(v[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,He,0)}n.blitFramebuffer(0,0,$,ne,0,0,$,ne,re,n.NEAREST),l===!0&&(St.length=0,kt.length=0,St.push(n.COLOR_ATTACHMENT0+Re),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&(St.push(_e),kt.push(_e),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,kt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Re=0;Re<v.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let He=i.get(v[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let v=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function _t(z){return Math.min(s.maxSamples,z.samples)}function Et(z){let v=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Y(z){let v=a.render.frame;d.get(z)!==v&&(d.set(z,v),z.update())}function Qt(z,v){let $=z.colorSpace,ne=z.format,re=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||$!==wa&&$!==as&&(vt.getTransfer($)===Dt?(ne!==ai||re!==Xn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",$)),v}function wt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=G,this.getTextureUnits=N,this.setTextureUnits=D,this.setTexture2D=se,this.setTexture2DArray=K,this.setTexture3D=F,this.setTextureCube=q,this.rebindTextures=it,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Et,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function P_(n,e){function t(i,s=as){let r,a=vt.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ad)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wd)return n.BYTE;if(i===Td)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===Cd)return n.ALPHA;if(i===Pd)return n.RGB;if(i===ai)return n.RGBA;if(i===Ui)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===yl)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===Ns)return n.RG;if(i===vl)return n.RG_INTEGER;if(i===bl)return n.RGBA_INTEGER;if(i===Wa||i===Xa||i===qa||i===Ya)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ml||i===Sl||i===El||i===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Za||i===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tl||i===Al)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cl)return r.COMPRESSED_R11_EAC;if(i===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Za)return r.COMPRESSED_RG11_EAC;if(i===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ol)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ql||i===Yl||i===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ql)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Kl||i===$a||i===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qn({vertexShader:I_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Qs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends yi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,g=null,S=typeof XRWebGLBinding<"u",m=new nh,f={},b=t.getContextAttributes(),R=null,M=null,E=[],w=[],C=new Ye,x=null,T=null,A=new an;A.viewport=new Yt;let P=new an;P.viewport=new Yt;let L=[A,P],G=new dl,N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ie=E[Q];return ie===void 0&&(ie=new Hr,E[Q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Q){let ie=E[Q];return ie===void 0&&(ie=new Hr,E[Q]=ie),ie.getGripSpace()},this.getHand=function(Q){let ie=E[Q];return ie===void 0&&(ie=new Hr,E[Q]=ie),ie.getHandSpace()};function X(Q){let ie=w.indexOf(Q.inputSource);if(ie===-1)return;let xe=E[ie];xe!==void 0&&(xe.update(Q.inputSource,Q.frame,c||a),xe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function j(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",se);for(let Q=0;Q<E.length;Q++){let ie=w[Q];ie!==null&&(w[Q]=null,E[Q].disconnect(ie))}N=null,D=null,m.reset();for(let Q in f)delete f[Q];if(e.setRenderTarget(R),p=null,h=null,u=null,s=null,M=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(C.width,C.height,!1),T!==null){let Q=T.camera;Q.fov=T.fov,Q.zoom=T.zoom,Q.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",j),s.addEventListener("inputsourceschange",se),b.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(C),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ze=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?Ds:Ui,ze=b.stencil?Kr:bi);let Ze={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Vn(h.textureWidth,h.textureHeight,{format:ai,type:Xn,depthTexture:new ws(h.textureWidth,h.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Vn(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(Q){for(let ie=0;ie<Q.removed.length;ie++){let xe=Q.removed[ie],ze=w.indexOf(xe);ze>=0&&(w[ze]=null,E[ze].disconnect(xe))}for(let ie=0;ie<Q.added.length;ie++){let xe=Q.added[ie],ze=w.indexOf(xe);if(ze===-1){for(let Ze=0;Ze<E.length;Ze++)if(Ze>=w.length){w.push(xe),ze=Ze;break}else if(w[Ze]===null){w[Ze]=xe,ze=Ze;break}if(ze===-1)break}let Ae=E[ze];Ae&&Ae.connect(xe)}}let K=new U,F=new U;function q(Q,ie,xe){K.setFromMatrixPosition(ie.matrixWorld),F.setFromMatrixPosition(xe.matrixWorld);let ze=K.distanceTo(F),Ae=ie.projectionMatrix.elements,Ze=xe.projectionMatrix.elements,At=Ae[14]/(Ae[10]-1),Qe=Ae[14]/(Ae[10]+1),it=(Ae[9]+1)/Ae[5],rt=(Ae[9]-1)/Ae[5],et=(Ae[8]-1)/Ae[0],St=(Ze[8]+1)/Ze[0],kt=At*et,Bt=At*St,_t=ze/(-et+St),Et=_t*-et;if(ie.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Et),Q.translateZ(_t),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ae[10]===-1)Q.projectionMatrix.copy(ie.projectionMatrix),Q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Y=At+_t,Qt=Qe+_t,wt=kt-Et,z=Bt+(ze-Et),v=it*Qe/Qt*Y,$=rt*Qe/Qt*Y;Q.projectionMatrix.makePerspective(wt,z,v,$,Y,Qt),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function J(Q,ie){ie===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ie.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ie=Q.near,xe=Q.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),G.near=P.near=A.near=ie,G.far=P.far=A.far=xe,(N!==G.near||D!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),N=G.near,D=G.far),G.layers.mask=Q.layers.mask|6,A.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;let ze=Q.parent,Ae=G.cameras;J(G,ze);for(let Ze=0;Ze<Ae.length;Ze++)J(Ae[Ze],ze);Ae.length===2?q(G,A,P):G.projectionMatrix.copy(A.projectionMatrix),T===null&&Q.isPerspectiveCamera&&(T={camera:Q,fov:Q.fov,zoom:Q.zoom}),oe(Q,G,ze)};function oe(Q,ie,xe){xe===null?Q.matrix.copy(ie.matrixWorld):(Q.matrix.copy(xe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ie.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ie.projectionMatrix),Q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Or*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(Q){return f[Q]};let Te=null;function Se(Q,ie){if(d=ie.getViewerPose(c||a),g=ie,d!==null){let xe=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ze=!1;xe.length!==G.cameras.length&&(G.cameras.length=0,ze=!0);for(let Qe=0;Qe<xe.length;Qe++){let it=xe[Qe],rt=null;if(p!==null)rt=p.getViewport(it);else{let St=u.getViewSubImage(h,it);rt=St.viewport,Qe===0&&(e.setRenderTargetTextures(M,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(M))}let et=L[Qe];et===void 0&&(et=new an,et.layers.enable(Qe),et.viewport=new Yt,L[Qe]=et),et.matrix.fromArray(it.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(it.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(rt.x,rt.y,rt.width,rt.height),Qe===0&&(G.matrix.copy(et.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ze===!0&&G.cameras.push(et)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=i.getBinding();let Qe=u.getDepthInformation(xe[0]);Qe&&Qe.isValid&&Qe.texture&&m.init(Qe,s.renderState)}if(Ae&&Ae.includes("camera-access")&&S){e.state.unbindTexture(),u=i.getBinding();for(let Qe=0;Qe<xe.length;Qe++){let it=xe[Qe].camera;if(it){let rt=f[it];rt||(rt=new La,f[it]=rt);let et=u.getCameraImage(it);rt.sourceTexture=et}}}}for(let xe=0;xe<E.length;xe++){let ze=w[xe],Ae=E[xe];ze!==null&&Ae!==void 0&&Ae.update(ze,ie,c||a)}Te&&Te(Q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let ge=new vf;ge.setAnimationLoop(Se),this.setAnimationLoop=function(Q){Te=Q},this.dispose=function(){}}},L_=new bt,Tf=new tt;Tf.set(-1,0,0,0,1,0,0,0,1);function D_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Dd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,R,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),S(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,R):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Fn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Fn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=e.get(f),R=b.envMap,M=b.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Tf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,R){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=R*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,E){let w=E.program;i.uniformBlockBinding(M,w)}function c(M,E){let w=s[M.id];w===void 0&&(m(M),w=d(M),s[M.id]=w,M.addEventListener("dispose",b));let C=E.program;i.updateUBOMapping(M,C);let x=e.render.frame;r[M.id]!==x&&(h(M),r[M.id]=x)}function d(M){let E=u();M.__bindingPointIndex=E;let w=n.createBuffer(),C=M.__size,x=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,C,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,w),w}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let E=s[M.id],w=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let x=0,T=w.length;x<T;x++){let A=w[x];if(Array.isArray(A))for(let P=0,L=A.length;P<L;P++)p(A[P],x,P,C);else p(A,x,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,E,w,C){if(S(M,E,w,C)===!0){let x=M.__offset,T=M.value;if(Array.isArray(T)){let A=0;for(let P=0;P<T.length;P++){let L=T[P],G=f(L);g(L,M.__data,A),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(A+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,M.__data)}}function g(M,E,w){typeof M=="number"||typeof M=="boolean"?E[0]=M:M.isMatrix3?(E[0]=M.elements[0],E[1]=M.elements[1],E[2]=M.elements[2],E[3]=0,E[4]=M.elements[3],E[5]=M.elements[4],E[6]=M.elements[5],E[7]=0,E[8]=M.elements[6],E[9]=M.elements[7],E[10]=M.elements[8],E[11]=0):ArrayBuffer.isView(M)?E.set(new M.constructor(M.buffer,M.byteOffset,E.length)):M.toArray(E,w)}function S(M,E,w,C){let x=M.value,T=E+"_"+w;if(C[T]===void 0)return typeof x=="number"||typeof x=="boolean"?C[T]=x:ArrayBuffer.isView(x)?C[T]=x.slice():C[T]=x.clone(),!0;{let A=C[T];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return C[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(M){let E=M.uniforms,w=0,C=16;for(let T=0,A=E.length;T<A;T++){let P=Array.isArray(E[T])?E[T]:[E[T]];for(let L=0,G=P.length;L<G;L++){let N=P[L],D=Array.isArray(N.value)?N.value:[N.value];for(let X=0,j=D.length;X<j;X++){let se=D[X],K=f(se),F=w%C,q=F%K.boundary,J=F+q;w+=q,J!==0&&C-J<K.storage&&(w+=C-J),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=K.storage}}}let x=w%C;return x>0&&(w+=C-x),M.__size=w,M.__cache={},this}function f(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",M),E}function b(M){let E=M.target;E.removeEventListener("dispose",b);let w=a.indexOf(E.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function R(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:R}}var U_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function F_(){return Hi===null&&(Hi=new Ia(U_,16,16,Ns,Mi),Hi.name="DFG_LUT",Hi.minFilter=wn,Hi.magFilter=wn,Hi.wrapS=Di,Hi.wrapT=Di,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var ta=class{constructor(e={}){let{canvas:t=Wu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Xn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let S=p,m=new Set([bl,vl,_l]),f=new Set([Xn,bi,$r,Kr,gl,xl]),b=new Uint32Array(4),R=new Int32Array(4),M=new U,E=null,w=null,C=[],x=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,L=null,G=null,N=null,D=null;this._outputColorSpace=Jt;let X=0,j=0,se=null,K=-1,F=null,q=new Yt,J=new Yt,oe=null,Te=new Je(0),Se=0,ge=t.width,Q=t.height,ie=1,xe=null,ze=null,Ae=new Yt(0,0,ge,Q),Ze=new Yt(0,0,ge,Q),At=!1,Qe=new Gr,it=!1,rt=!1,et=new bt,St=new U,kt=new Yt,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Et(){return se===null?ie:1}let Y=i;function Qt(y,I){return t.getContext(y,I)}let wt,z,v,$,ne,re,_e,Pe,le,de,Re,He,De,Ce,Ge,We,qe,W,Le,ue,Ie,Ne,k;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",lt,!1),Y===null){let I="webgl2";if(Y=Qt(I,y),Y===null)throw Qt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(y){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),je("WebGLRenderer: "+y.message),y}function ce(){wt=new Wx(Y),wt.init(),Ie=new P_(Y,wt),z=new Dx(Y,wt,e,Ie),v=new R_(Y,wt),z.reversedDepthBuffer&&h&&v.buffers.depth.setReversed(!0),G=Y.createFramebuffer(),N=Y.createFramebuffer(),D=Y.createFramebuffer(),$=new Yx(Y),ne=new p_,re=new C_(Y,wt,v,ne,z,Ie,$),_e=new Gx(A),Pe=new $p(Y),Ne=new zx(Y,Pe),le=new Xx(Y,Pe,$,Ne),de=new $x(Y,le,Pe,Ne,$),W=new Zx(Y,z,re),Ge=new Nx(ne),Re=new f_(A,_e,wt,z,Ne,Ge),He=new D_(A,ne),De=new g_,Ce=new M_(wt),qe=new Ix(A,_e,v,de,g,l),We=new A_(A,de,z),k=new N_(Y,$,z,v),Le=new Lx(Y,wt,$),ue=new qx(Y,wt,$),$.programs=Re.programs,A.capabilities=z,A.extensions=wt,A.properties=ne,A.renderLists=De,A.shadowMap=We,A.state=v,A.info=$}S!==Xn&&(T=new Jx(S,t.width,t.height,o,s,r));let fe=new ih(A,Y);this.xr=fe,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let y=wt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=wt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(y){y!==void 0&&(ie=y,this.setSize(ge,Q,!1))},this.getSize=function(y){return y.set(ge,Q)},this.setSize=function(y,I,V=!0){if(fe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=y,Q=I,t.width=Math.floor(y*ie),t.height=Math.floor(I*ie),V===!0&&(t.style.width=y+"px",t.style.height=I+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(ge*ie,Q*ie).floor()},this.setDrawingBufferSize=function(y,I,V){ge=y,Q=I,ie=V,t.width=Math.floor(y*V),t.height=Math.floor(I*V),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(S===Xn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(q)},this.getViewport=function(y){return y.copy(Ae)},this.setViewport=function(y,I,V,O){y.isVector4?Ae.set(y.x,y.y,y.z,y.w):Ae.set(y,I,V,O),v.viewport(q.copy(Ae).multiplyScalar(ie).round())},this.getScissor=function(y){return y.copy(Ze)},this.setScissor=function(y,I,V,O){y.isVector4?Ze.set(y.x,y.y,y.z,y.w):Ze.set(y,I,V,O),v.scissor(J.copy(Ze).multiplyScalar(ie).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(y){v.setScissorTest(At=y)},this.setOpaqueSort=function(y){xe=y},this.setTransparentSort=function(y){ze=y},this.getClearColor=function(y){return y.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,V=!0){let O=0;if(y){let H=!1;if(se!==null){let ae=se.texture.format;H=m.has(ae)}if(H){let ae=se.texture.type,he=f.has(ae),ve=qe.getClearColor(),be=qe.getClearAlpha(),Fe=ve.r,$e=ve.g,at=ve.b;he?(b[0]=Fe,b[1]=$e,b[2]=at,b[3]=be,Y.clearBufferuiv(Y.COLOR,0,b)):(R[0]=Fe,R[1]=$e,R[2]=at,R[3]=be,Y.clearBufferiv(Y.COLOR,0,R))}else O|=Y.COLOR_BUFFER_BIT}I&&(O|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&Y.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),L=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),qe.dispose(),De.dispose(),Ce.dispose(),ne.dispose(),_e.dispose(),de.dispose(),Ne.dispose(),k.dispose(),Re.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",fs),fe.removeEventListener("sessionend",gr),Hn.stop()};function ye(y){y.preventDefault(),zd("WebGLRenderer: Context Lost."),P=!0}function Me(){zd("WebGLRenderer: Context Restored."),P=!1;let y=$.autoReset,I=We.enabled,V=We.autoUpdate,O=We.needsUpdate,H=We.type;ce(),$.autoReset=y,We.enabled=I,We.autoUpdate=V,We.needsUpdate=O,We.type=H}function lt(y){je("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ke(y){let I=y.target;I.removeEventListener("dispose",ke),Ft(I)}function Ft(y){Ht(y),ne.remove(y)}function Ht(y){let I=ne.get(y).programs;I!==void 0&&(I.forEach(function(V){Re.releaseProgram(V)}),y.isShaderMaterial&&Re.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,V,O,H,ae){I===null&&(I=Bt);let he=H.isMesh&&H.matrixWorld.determinantAffine()<0,ve=Z(y,I,V,O,H);v.setMaterial(O,he);let be=V.index,Fe=1;if(O.wireframe===!0){if(be=le.getWireframeAttribute(V),be===void 0)return;Fe=2}let $e=V.drawRange,at=V.attributes.position,Be=$e.start*Fe,mt=($e.start+$e.count)*Fe;ae!==null&&(Be=Math.max(Be,ae.start*Fe),mt=Math.min(mt,(ae.start+ae.count)*Fe)),be!==null?(Be=Math.max(Be,0),mt=Math.min(mt,be.count)):at!=null&&(Be=Math.max(Be,0),mt=Math.min(mt,at.count));let Xt=mt-Be;if(Xt<0||Xt===1/0)return;Ne.setup(H,O,ve,V,be);let Lt,It=Le;if(be!==null&&(Lt=Pe.get(be),It=ue,It.setIndex(Lt)),H.isMesh)O.wireframe===!0?(v.setLineWidth(O.wireframeLinewidth*Et()),It.setMode(Y.LINES)):It.setMode(Y.TRIANGLES);else if(H.isLine){let $t=O.linewidth;$t===void 0&&($t=1),v.setLineWidth($t*Et()),H.isLineSegments?It.setMode(Y.LINES):H.isLineLoop?It.setMode(Y.LINE_LOOP):It.setMode(Y.LINE_STRIP)}else H.isPoints?It.setMode(Y.POINTS):H.isSprite&&It.setMode(Y.TRIANGLES);if(H.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))It.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let $t=H._multiDrawStarts,me=H._multiDrawCounts,qt=H._multiDrawCount,dt=be?Pe.get(be).bytesPerElement:1,Sn=ne.get(O).currentProgram.getUniforms();for(let Zn=0;Zn<qt;Zn++)Sn.setValue(Y,"_gl_DrawID",Zn),It.render($t[Zn]/dt,me[Zn])}else if(H.isInstancedMesh)It.renderInstances(Be,Xt,H.count);else if(V.isInstancedBufferGeometry){let $t=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,me=Math.min(V.instanceCount,$t);It.renderInstances(Be,Xt,me)}else It.render(Be,Xt)};function rn(y,I,V,O){L!==null&&y.isNodeMaterial&&L.setObject(O,y),it===!0&&Ge.setState(y,V,!1),y.transparent===!0&&y.side===Bi&&y.forceSinglePass===!1?(y.side=Fn,y.needsUpdate=!0,Ws(y,I,O),y.side=Is,y.needsUpdate=!0,Ws(y,I,O),y.side=Bi):Ws(y,I,O)}this.compile=function(y,I,V=null){V===null&&(V=y),L!==null&&L.renderStart(y,I,V),w=Ce.get(V),w.init(I),x.push(w),V.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),y!==V&&y.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),rt=this.localClippingEnabled,it=Ge.init(this.clippingPlanes,rt),it===!0&&Ge.setGlobalState(this.clippingPlanes,I),L!==null&&We.render(w.state.shadowsArray,V,I);let O=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ae=H.material;if(ae)if(Array.isArray(ae))for(let he=0;he<ae.length;he++){let ve=ae[he];rn(ve,V,I,H),O.add(ve)}else rn(ae,V,I,H),O.add(ae)}),w=x.pop(),L!==null&&L.renderEnd(),O},this.compileAsync=function(y,I,V=null){let O=this.compile(y,I,V);return new Promise(H=>{function ae(){if(O.forEach(function(he){let be=ne.get(he).currentProgram;(be===void 0||be.isReady())&&O.delete(he)}),O.size===0){H(y);return}setTimeout(ae,10)}wt.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let fn=null;function Ln(y){fn&&fn(y)}function fs(){Hn.stop()}function gr(){Hn.start()}let Hn=new vf;Hn.setAnimationLoop(Ln),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(y){fn=y,fe.setAnimationLoop(y),y===null?Hn.stop():Hn.start()},fe.addEventListener("sessionstart",fs),fe.addEventListener("sessionend",gr),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(y,I);let V=fe.enabled===!0&&fe.isPresenting===!0,O=T!==null&&(se===null||V)&&T.begin(A,se);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(I),I=fe.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,I,se),w=Ce.get(y,x.length),w.init(I),w.state.textureUnits=re.getTextureUnits(),x.push(w),et.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Qe.setFromProjectionMatrix(et,xi,I.reversedDepth),rt=this.localClippingEnabled,it=Ge.init(this.clippingPlanes,rt),E=De.get(y,C.length),E.init(),C.push(E),fe.enabled===!0&&fe.isPresenting===!0){let he=A.xr.getDepthSensingMesh();he!==null&&zi(he,I,-1/0,A.sortObjects)}zi(y,I,0,A.sortObjects),E.finish(),L!==null&&L.updateLights(w.state.lightsArray),A.sortObjects===!0&&E.sort(xe,ze),_t=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,_t&&qe.addToRenderList(E,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),it===!0&&Ge.beginShadows();let H=w.state.shadowsArray;if(We.render(H,y,I),it===!0&&Ge.endShadows(),(O&&T.hasRenderPass())===!1){let he=E.opaque,ve=E.transmissive;if(w.setupLights(),I.isArrayCamera){let be=I.cameras;if(ve.length>0)for(let Fe=0,$e=be.length;Fe<$e;Fe++){let at=be[Fe];uo(he,ve,y,at)}_t&&qe.render(y);for(let Fe=0,$e=be.length;Fe<$e;Fe++){let at=be[Fe];ps(E,y,at,at.viewport)}}else ve.length>0&&uo(he,ve,y,I),_t&&qe.render(y),ps(E,y,I)}se!==null&&j===0&&(re.updateMultisampleRenderTarget(se),re.updateRenderTargetMipmap(se)),O&&T.end(A),y.isScene===!0&&y.onAfterRender(A,y,I),Ne.resetDefaultState(),K=-1,F=null,x.pop(),x.length>0?(w=x[x.length-1],re.setTextureUnits(w.state.textureUnits),it===!0&&Ge.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,C.pop(),C.length>0?E=C[C.length-1]:E=null,L!==null&&L.renderEnd()};function zi(y,I,V,O){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLightProbeGrid)w.pushLightProbeGrid(y);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Qe)){O&&kt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(et);let he=de.update(y),ve=y.material;ve.visible&&E.push(y,he,ve,V,kt.z,null,I)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Qe))){let he=de.update(y),ve=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),kt.copy(y.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),kt.copy(he.boundingSphere.center)),kt.applyMatrix4(y.matrixWorld).applyMatrix4(et)),Array.isArray(ve)){let be=he.groups;for(let Fe=0,$e=be.length;Fe<$e;Fe++){let at=be[Fe],Be=ve[at.materialIndex];Be&&Be.visible&&E.push(y,he,Be,V,kt.z,at,I)}}else ve.visible&&E.push(y,he,ve,V,kt.z,null,I)}}let ae=y.children;for(let he=0,ve=ae.length;he<ve;he++)zi(ae[he],I,V,O)}function ps(y,I,V,O){let{opaque:H,transmissive:ae,transparent:he}=y;w.setupLightsView(V),it===!0&&Ge.setGlobalState(A.clippingPlanes,V),O&&v.viewport(q.copy(O)),H.length>0&&Gs(H,I,V),ae.length>0&&Gs(ae,I,V),he.length>0&&Gs(he,I,V),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function uo(y,I,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){let Be=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new Vn(1,1,{generateMipmaps:!0,type:Be?Mi:Xn,minFilter:Ls,samples:Math.max(4,z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let ae=w.state.transmissionRenderTarget[O.id],he=O.viewport||q;ae.setSize(he.z*A.transmissionResolutionScale,he.w*A.transmissionResolutionScale);let ve=A.getRenderTarget(),be=A.getActiveCubeFace(),Fe=A.getActiveMipmapLevel();A.setRenderTarget(ae),A.getClearColor(Te),Se=A.getClearAlpha(),Se<1&&A.setClearColor(16777215,.5),A.clear(),_t&&qe.render(V);let $e=A.toneMapping;A.toneMapping=vi;let at=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),it===!0&&Ge.setGlobalState(A.clippingPlanes,O),Gs(y,V,O),re.updateMultisampleRenderTarget(ae),re.updateRenderTargetMipmap(ae),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let mt=0,Xt=I.length;mt<Xt;mt++){let Lt=I[mt],{object:It,geometry:$t,material:me,group:qt}=Lt;if(me.side===Bi&&It.layers.test(O.layers)){let dt=me.side;me.side=Fn,me.needsUpdate=!0,Dn(It,V,O,$t,me,qt),me.side=dt,me.needsUpdate=!0,Be=!0}}Be===!0&&(re.updateMultisampleRenderTarget(ae),re.updateRenderTargetMipmap(ae))}A.setRenderTarget(ve,be,Fe),A.setClearColor(Te,Se),at!==void 0&&(O.viewport=at),A.toneMapping=$e}function Gs(y,I,V){let O=I.isScene===!0?I.overrideMaterial:null;for(let H=0,ae=y.length;H<ae;H++){let he=y[H],{object:ve,geometry:be,group:Fe}=he,$e=he.material;$e.allowOverride===!0&&O!==null&&($e=O),ve.layers.test(V.layers)&&Dn(ve,I,V,be,$e,Fe)}}function Dn(y,I,V,O,H,ae){L!==null&&H.isNodeMaterial&&L.setObject(y,H),y.onBeforeRender(A,I,V,O,H,ae),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(A,I,V,O,y,ae),H.transparent===!0&&H.side===Bi&&H.forceSinglePass===!1?(H.side=Fn,H.needsUpdate=!0,A.renderBufferDirect(V,I,O,H,y,ae),H.side=Is,H.needsUpdate=!0,A.renderBufferDirect(V,I,O,H,y,ae),H.side=Bi):A.renderBufferDirect(V,I,O,H,y,ae),y.onAfterRender(A,I,V,O,H,ae)}function Ws(y,I,V){I.isScene!==!0&&(I=Bt);let O=ne.get(y),H=w.state.lights,ae=w.state.shadowsArray,he=H.state.version,ve=Re.getParameters(y,H.state,ae,I,V,w.state.lightProbeGridArray),be=Re.getProgramCacheKey(ve),Fe=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let $e=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=_e.get(y.envMap||O.environment,$e),O.envMapRotation=O.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Fe===void 0&&(y.addEventListener("dispose",ke),Fe=new Map,O.programs=Fe);let at=Fe.get(be);if(at!==void 0){if(O.currentProgram===at&&O.lightsStateVersion===he)return Xs(y,ve),at}else ve.uniforms=Re.getUniforms(y),L!==null&&y.isNodeMaterial&&L.build(y,V,ve),y.onBeforeCompile(ve,A),at=Re.acquireProgram(ve,be),Fe.set(be,at),O.uniforms=ve.uniforms;let Be=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Be.clippingPlanes=Ge.uniform),Xs(y,ve),O.needsLights=pe(y),O.lightsStateVersion=he,O.needsLights&&(Be.ambientLightColor.value=H.state.ambient,Be.lightProbe.value=H.state.probe,Be.sunLights.value=H.state.sun,Be.sunLightShadows.value=H.state.sunShadow,Be.directionalLights.value=H.state.directional,Be.directionalLightShadows.value=H.state.directionalShadow,Be.spotLights.value=H.state.spot,Be.spotLightShadows.value=H.state.spotShadow,Be.rectAreaLights.value=H.state.rectArea,Be.ltc_1.value=H.state.rectAreaLTC1,Be.ltc_2.value=H.state.rectAreaLTC2,Be.pointLights.value=H.state.point,Be.pointLightShadows.value=H.state.pointShadow,Be.hemisphereLights.value=H.state.hemi,Be.sunShadowMatrix.value=H.state.sunShadowMatrix,Be.sunShadowCascade.value=H.state.sunShadowCascade,Be.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Be.spotLightMatrix.value=H.state.spotLightMatrix,Be.spotLightMap.value=H.state.spotLightMap,Be.pointShadowMatrix.value=H.state.pointShadowMatrix),O.lightProbeGrid=w.state.lightProbeGridArray.length>0,O.currentProgram=at,O.uniformsList=null,at}function ma(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=ea.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Xs(y,I){let V=ne.get(y);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function fo(y,I){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;M.setFromMatrixPosition(I.matrixWorld);for(let V=0,O=y.length;V<O;V++){let H=y[V];if(H.texture!==null&&H.boundingBox.containsPoint(M))return H}return null}function Z(y,I,V,O,H){I.isScene!==!0&&(I=Bt),re.resetTextureUnits();let ae=I.fog,he=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,ve=se===null?A.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:vt.workingColorSpace,be=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Fe=_e.get(O.envMap||he,be),$e=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,at=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Be=!!V.morphAttributes.position,mt=!!V.morphAttributes.normal,Xt=!!V.morphAttributes.color,Lt=vi;O.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Lt=A.toneMapping);let It=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,$t=It!==void 0?It.length:0,me=ne.get(O),qt=w.state.lights;if(it===!0&&(rt===!0||y!==F)){let Vt=y===F&&O.id===K;Ge.setState(O,y,Vt)}let dt=!1;O.version===me.__version?(me.needsLights&&me.lightsStateVersion!==qt.state.version||me.outputColorSpace!==ve||H.isBatchedMesh&&me.batching===!1||!H.isBatchedMesh&&me.batching===!0||H.isBatchedMesh&&me.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&me.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&me.instancing===!1||!H.isInstancedMesh&&me.instancing===!0||H.isSkinnedMesh&&me.skinning===!1||!H.isSkinnedMesh&&me.skinning===!0||H.isInstancedMesh&&me.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&me.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&me.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&me.instancingMorph===!1&&H.morphTexture!==null||me.envMap!==Fe||O.fog===!0&&me.fog!==ae||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==Ge.numPlanes||me.numIntersection!==Ge.numIntersection)||me.vertexAlphas!==$e||me.vertexTangents!==at||me.morphTargets!==Be||me.morphNormals!==mt||me.morphColors!==Xt||me.toneMapping!==Lt||me.morphTargetsCount!==$t||!!me.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,me.__version=O.version);let Sn=me.currentProgram;dt===!0&&(Sn=Ws(O,I,H),L&&O.isNodeMaterial&&L.onUpdateProgram(O,Sn,me));let Zn=!1,$n=!1,xr=!1,Ot=Sn.getUniforms(),en=me.uniforms;if(v.useProgram(Sn.program)&&(Zn=!0,$n=!0,xr=!0),O.id!==K&&(K=O.id,$n=!0),me.needsLights){let Vt=fo(w.state.lightProbeGridArray,H);me.lightProbeGrid!==Vt&&(me.lightProbeGrid=Vt,$n=!0)}if(Zn||F!==y){v.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ot.setValue(Y,"projectionMatrix",y.projectionMatrix),Ot.setValue(Y,"viewMatrix",y.matrixWorldInverse);let gs=Ot.map.cameraPosition;gs!==void 0&&gs.setValue(Y,St.setFromMatrixPosition(y.matrixWorld)),z.logarithmicDepthBuffer&&Ot.setValue(Y,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Ot.setValue(Y,"isOrthographic",y.isOrthographicCamera===!0),F!==y&&(F=y,$n=!0,xr=!0)}if(me.needsLights&&(qt.state.sunShadowMap.length>0&&Ot.setValue(Y,"sunShadowMap",qt.state.sunShadowMap,re),qt.state.directionalShadowMap.length>0&&Ot.setValue(Y,"directionalShadowMap",qt.state.directionalShadowMap,re),qt.state.spotShadowMap.length>0&&Ot.setValue(Y,"spotShadowMap",qt.state.spotShadowMap,re),qt.state.pointShadowMap.length>0&&Ot.setValue(Y,"pointShadowMap",qt.state.pointShadowMap,re)),H.isSkinnedMesh){Ot.setOptional(Y,H,"bindMatrix"),Ot.setOptional(Y,H,"bindMatrixInverse");let Vt=H.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Ot.setValue(Y,"boneTexture",Vt.boneTexture,re))}H.isBatchedMesh&&(Ot.setOptional(Y,H,"batchingTexture"),Ot.setValue(Y,"batchingTexture",H._matricesTexture,re),Ot.setOptional(Y,H,"batchingIdTexture"),Ot.setValue(Y,"batchingIdTexture",H._indirectTexture,re),Ot.setOptional(Y,H,"batchingColorTexture"),H._colorsTexture!==null&&Ot.setValue(Y,"batchingColorTexture",H._colorsTexture,re));let ms=V.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&W.update(H,V,Sn),($n||me.receiveShadow!==H.receiveShadow)&&(me.receiveShadow=H.receiveShadow,Ot.setValue(Y,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(en.envMapIntensity.value=I.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=F_()),$n){if(Ot.setValue(Y,"toneMappingExposure",A.toneMappingExposure),me.needsLights&&te(en,xr),ae&&O.fog===!0&&He.refreshFogUniforms(en,ae),He.refreshMaterialUniforms(en,O,ie,Q,w.state.transmissionRenderTarget[y.id]),me.needsLights&&me.lightProbeGrid){let Vt=me.lightProbeGrid;en.probesSH.value=Vt.texture,en.probesMin.value.copy(Vt.boundingBox.min),en.probesMax.value.copy(Vt.boundingBox.max),en.probesResolution.value.copy(Vt.resolution)}ea.upload(Y,ma(me),en,re)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ea.upload(Y,ma(me),en,re),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Ot.setValue(Y,"center",H.center),Ot.setValue(Y,"modelViewMatrix",H.modelViewMatrix),Ot.setValue(Y,"normalMatrix",H.normalMatrix),Ot.setValue(Y,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){let Vt=O.uniformsGroups;for(let gs=0,yr=Vt.length;gs<yr;gs++){let Fh=Vt[gs];k.update(Fh,Sn),k.bind(Fh,Sn)}}return Sn}function te(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function pe(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(y,I,V){let O=ne.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),ne.get(y.texture).__webglTexture=I,ne.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let V=ne.get(y);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,V=0){se=y,X=I,j=V;let O=null,H=!1,ae=!1;if(y){let ve=ne.get(y);if(ve.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(Y.FRAMEBUFFER,ve.__webglFramebuffer),q.copy(y.viewport),J.copy(y.scissor),oe=y.scissorTest,v.viewport(q),v.scissor(J),v.setScissorTest(oe),K=-1;return}else if(ve.__webglFramebuffer===void 0)re.setupRenderTarget(y);else if(ve.__hasExternalTextures)re.rebindTextures(y,ne.get(y.texture).__webglTexture,ne.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let $e=y.depthTexture;if(ve.__boundDepthTexture!==$e){if($e!==null&&ne.has($e)&&(y.width!==$e.image.width||y.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(y)}}let be=y.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ae=!0);let Fe=ne.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Fe[I])?O=Fe[I][V]:O=Fe[I],H=!0):y.samples>0&&re.useMultisampledRTT(y)===!1?O=ne.get(y).__webglMultisampledFramebuffer:Array.isArray(Fe)?O=Fe[V]:O=Fe,q.copy(y.viewport),J.copy(y.scissor),oe=y.scissorTest}else q.copy(Ae).multiplyScalar(ie).floor(),J.copy(Ze).multiplyScalar(ie).floor(),oe=At;if(V!==0&&(O=G),v.bindFramebuffer(Y.FRAMEBUFFER,O)&&v.drawBuffers(y,O),v.viewport(q),v.scissor(J),v.setScissorTest(oe),H){let ve=ne.get(y.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+I,ve.__webglTexture,V)}else if(ae){let ve=I;for(let be=0;be<y.textures.length;be++){let Fe=ne.get(y.textures[be]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+be,Fe.__webglTexture,V,ve)}}else if(y!==null&&V!==0){let ve=ne.get(y.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ve.__webglTexture,V)}K=-1};function we(y){let I=ne.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=z.textureFormatReadable(y.format),I.__typeReadable=z.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,V,O,H,ae,he,ve=0){if(!(y&&y.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ne.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&he!==void 0&&(be=be[he]),be){v.bindFramebuffer(Y.FRAMEBUFFER,be);try{let Fe=y.textures[ve],$e=Fe.format,at=Fe.type;y.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ve);let Be=we(Fe);if(Be.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-O&&V>=0&&V<=y.height-H&&Y.readPixels(I,V,O,H,Ie.convert($e),Ie.convert(at),ae)}finally{let Fe=se!==null?ne.get(se).__webglFramebuffer:null;v.bindFramebuffer(Y.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(y,I,V,O,H,ae,he,ve=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ne.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&he!==void 0&&(be=be[he]),be)if(I>=0&&I<=y.width-O&&V>=0&&V<=y.height-H){v.bindFramebuffer(Y.FRAMEBUFFER,be);let Fe=y.textures[ve],$e=Fe.format,at=Fe.type;y.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ve);let Be=we(Fe);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,mt),Y.bufferData(Y.PIXEL_PACK_BUFFER,ae.byteLength,Y.STREAM_READ),Y.readPixels(I,V,O,H,Ie.convert($e),Ie.convert(at),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Xt=se!==null?ne.get(se).__webglFramebuffer:null;v.bindFramebuffer(Y.FRAMEBUFFER,Xt);let Lt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await qu(Y,Lt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,mt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ae),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(mt),Y.deleteSync(Lt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,V=0){let O=Math.pow(2,-V),H=Math.floor(y.image.width*O),ae=Math.floor(y.image.height*O),he=I!==null?I.x:0,ve=I!==null?I.y:0;re.setTexture2D(y,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,V,0,0,he,ve,H,ae),v.unbindTexture()},this.copyTextureToTexture=function(y,I,V=null,O=null,H=0,ae=0){let he,ve,be,Fe,$e,at,Be,mt,Xt,Lt=y.isCompressedTexture?y.mipmaps[ae]:y.image;if(V!==null)he=V.max.x-V.min.x,ve=V.max.y-V.min.y,be=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,$e=V.min.y,at=V.isBox3?V.min.z:0;else{let en=Math.pow(2,-H);he=Math.floor(Lt.width*en),ve=Math.floor(Lt.height*en),y.isDataArrayTexture?be=Lt.depth:y.isData3DTexture?be=Math.floor(Lt.depth*en):be=1,Fe=0,$e=0,at=0}O!==null?(Be=O.x,mt=O.y,Xt=O.z):(Be=0,mt=0,Xt=0);let It=Ie.convert(I.format),$t=Ie.convert(I.type),me;I.isData3DTexture?(re.setTexture3D(I,0),me=Y.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(re.setTexture2DArray(I,0),me=Y.TEXTURE_2D_ARRAY):(re.setTexture2D(I,0),me=Y.TEXTURE_2D),v.activeTexture(Y.TEXTURE0),v.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,I.flipY),v.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),v.pixelStorei(Y.UNPACK_ALIGNMENT,I.unpackAlignment);let qt=v.getParameter(Y.UNPACK_ROW_LENGTH),dt=v.getParameter(Y.UNPACK_IMAGE_HEIGHT),Sn=v.getParameter(Y.UNPACK_SKIP_PIXELS),Zn=v.getParameter(Y.UNPACK_SKIP_ROWS),$n=v.getParameter(Y.UNPACK_SKIP_IMAGES);v.pixelStorei(Y.UNPACK_ROW_LENGTH,Lt.width),v.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Lt.height),v.pixelStorei(Y.UNPACK_SKIP_PIXELS,Fe),v.pixelStorei(Y.UNPACK_SKIP_ROWS,$e),v.pixelStorei(Y.UNPACK_SKIP_IMAGES,at);let xr=y.isDataArrayTexture||y.isData3DTexture,Ot=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let en=ne.get(y),ms=ne.get(I),Vt=ne.get(en.__renderTarget),gs=ne.get(ms.__renderTarget);v.bindFramebuffer(Y.READ_FRAMEBUFFER,Vt.__webglFramebuffer),v.bindFramebuffer(Y.DRAW_FRAMEBUFFER,gs.__webglFramebuffer);for(let yr=0;yr<be;yr++)xr&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ne.get(y).__webglTexture,H,at+yr),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ne.get(I).__webglTexture,ae,Xt+yr)),Y.blitFramebuffer(Fe,$e,he,ve,Be,mt,he,ve,Y.DEPTH_BUFFER_BIT,Y.NEAREST);v.bindFramebuffer(Y.READ_FRAMEBUFFER,null),v.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||ne.has(y)){let en=ne.get(y),ms=ne.get(I);v.bindFramebuffer(Y.READ_FRAMEBUFFER,N),v.bindFramebuffer(Y.DRAW_FRAMEBUFFER,D);for(let Vt=0;Vt<be;Vt++)xr?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,en.__webglTexture,H,at+Vt):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,en.__webglTexture,H),Ot?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ms.__webglTexture,ae,Xt+Vt):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ms.__webglTexture,ae),H!==0?Y.blitFramebuffer(Fe,$e,he,ve,Be,mt,he,ve,Y.COLOR_BUFFER_BIT,Y.NEAREST):Ot?Y.copyTexSubImage3D(me,ae,Be,mt,Xt+Vt,Fe,$e,he,ve):Y.copyTexSubImage2D(me,ae,Be,mt,Fe,$e,he,ve);v.bindFramebuffer(Y.READ_FRAMEBUFFER,null),v.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ot?y.isDataTexture||y.isData3DTexture?Y.texSubImage3D(me,ae,Be,mt,Xt,he,ve,be,It,$t,Lt.data):I.isCompressedArrayTexture?Y.compressedTexSubImage3D(me,ae,Be,mt,Xt,he,ve,be,It,Lt.data):Y.texSubImage3D(me,ae,Be,mt,Xt,he,ve,be,It,$t,Lt):y.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ae,Be,mt,he,ve,It,$t,Lt.data):y.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ae,Be,mt,Lt.width,Lt.height,It,Lt.data):Y.texSubImage2D(Y.TEXTURE_2D,ae,Be,mt,he,ve,It,$t,Lt);v.pixelStorei(Y.UNPACK_ROW_LENGTH,qt),v.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,dt),v.pixelStorei(Y.UNPACK_SKIP_PIXELS,Sn),v.pixelStorei(Y.UNPACK_SKIP_ROWS,Zn),v.pixelStorei(Y.UNPACK_SKIP_IMAGES,$n),ae===0&&I.generateMipmaps&&Y.generateMipmap(me),v.unbindTexture()},this.initRenderTarget=function(y){ne.get(y).__webglFramebuffer===void 0&&re.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?re.setTextureCube(y,0):y.isData3DTexture?re.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?re.setTexture2DArray(y,0):re.setTexture2D(y,0),v.unbindTexture()},this.resetState=function(){X=0,j=0,se=null,v.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Qa=new U;function li(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qa.copy(e),Qa[i]=0,Qa.normalize();let c=.5*a/(a+o),d=1-Qa.angleTo(n)/l;return Math.sign(Qa[t])===1?d*c:o/(a+o)+c+c*(1-d)}var oc=class n extends ft{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,d=new U(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,S=new U,m=.5/a;for(let f=0,b=0;f<u.length;f+=3,b+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=d.x*Math.sign(l.x)+c.x*r,u[f+1]=d.y*Math.sign(l.y)+c.y*r,u[f+2]=d.z*Math.sign(l.z)+c.z*r,h[f+0]=c.x,h[f+1]=c.y,h[f+2]=c.z,Math.floor(f/g)){case 0:S.set(1,0,0),p[b+0]=li(S,c,"z","y",r,i),p[b+1]=1-li(S,c,"y","z",r,t);break;case 1:S.set(-1,0,0),p[b+0]=1-li(S,c,"z","y",r,i),p[b+1]=1-li(S,c,"y","z",r,t);break;case 2:S.set(0,1,0),p[b+0]=1-li(S,c,"x","z",r,e),p[b+1]=li(S,c,"z","x",r,i);break;case 3:S.set(0,-1,0),p[b+0]=1-li(S,c,"x","z",r,e),p[b+1]=1-li(S,c,"z","x",r,i);break;case 4:S.set(0,0,1),p[b+0]=1-li(S,c,"x","y",r,e),p[b+1]=1-li(S,c,"y","x",r,t);break;case 5:S.set(0,0,-1),p[b+0]=li(S,c,"x","y",r,e),p[b+1]=1-li(S,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function lc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new on,c=0;for(let d=0;d<n.length;++d){let u=n[d],h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,d),c+=p}}if(t){let d=0,u=[];for(let h=0;h<n.length;++h){let p=n[h].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(let d in r){let u=Af(r[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in a){let u=a[d][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){let p=[];for(let S=0;S<a[d].length;++S)p.push(a[d][S][h]);let g=Af(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function Af(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let a=new e(r),o=new En(a,t,i),l=0;for(let c=0;c<n.length;++c){let d=n[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let h=0,p=d.count;h<p;h++)for(let g=0;g<t;g++){let S=d.getComponent(h,g);o.setComponent(h+u,g,S)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}function dc(){return{matte:new Ct({vertexColors:!0,roughness:.84,metalness:0}),satin:new Ct({vertexColors:!0,roughness:.42,metalness:.05}),metal:new Ct({vertexColors:!0,roughness:.38,metalness:.55}),glass:new Ct({vertexColors:!0,roughness:.08,metalness:.1,transparent:!0,opacity:.55,depthWrite:!1}),glow:new Rt({vertexColors:!0,toneMapped:!1})}}function hc(n){for(let e of Object.values(n))e.dispose()}var Rf=new Map;function lr(n,e){let t=Rf.get(n);return t||(t=e(),Rf.set(n,t)),t}var O_=.02;function _(n,e,t,i=0){let s=Math.min(i,n/2,e/2,t/2);return lr(`box:${n}:${e}:${t}:${s}`,()=>s>=O_?new oc(n,e,t,1,s):new ft(n,e,t))}function ee(n,e,t,i=16){return lr(`cyl:${n}:${e}:${t}:${i}`,()=>new Wr(n,e,t,i))}function Oe(n,e=12,t=8){return lr(`sph:${n}:${e}:${t}`,()=>new er(n,e,t))}function yn(n,e,t=8){return lr(`cone:${n}:${e}:${t}`,()=>new Na(n,e,t))}function Pt(n,e,t=Math.PI*2,i=8,s=24){return lr(`torus:${n}:${e}:${t}:${i}:${s}`,()=>new Fa(n,e,i,s,t))}function uc(n,e,t=16){return lr(`capsule:${n}:${e}:${t}`,()=>new Da(n,e,6,t))}function Mt(n){return lr(`dodeca:${n}`,()=>new Ua(n,0))}var B_=new bt,Cf=new tn,k_=new Gn,Pf=new U,If=new U,cc=new Je;function H_(n,e,t){let i=n.index?n.toNonIndexed():n.clone();i.deleteAttribute("uv"),Pf.set(e.x??0,e.y??0,e.z??0),Cf.setFromEuler(k_.set(e.rx??0,e.ry??0,e.rz??0)),If.set(e.sx??1,e.sy??1,e.sz??1),i.applyMatrix4(B_.compose(Pf,Cf,If)),cc.set(t);let s=i.getAttribute("position").count,r=new Float32Array(s*3);for(let a=0;a<s;a+=1)r[a*3]=cc.r,r[a*3+1]=cc.g,r[a*3+2]=cc.b;return i.setAttribute("color",new En(r,3)),i}var st=class{constructor(){ct(this,"groups",new Map);ct(this,"frame",null)}add(e,t,i={},s="matte",r=!0){let a=`${s}|${r?1:0}`,o=this.groups.get(a);o||(o=[],this.groups.set(a,o));let l=H_(e,i,t);this.frame&&l.applyMatrix4(this.frame),o.push(l)}within(e,t){let i=this.frame,s=new bt().compose(new U(e.x??0,e.y??0,e.z??0),new tn().setFromEuler(new Gn(e.rx??0,e.ry??0,e.rz??0)),new U(e.sx??1,e.sy??1,e.sz??1));this.frame=i?i.clone().multiply(s):s;try{t()}finally{this.frame=i}}build(){let e=[];for(let[t,i]of this.groups){let[s,r]=t.split("|"),a=lc(i,!1);for(let o of i)o.dispose();a&&(a.computeBoundingSphere(),e.push({geometry:a,finish:s,shadow:r==="1"}))}return this.groups.clear(),e}};function Gi(n,e,t=!0){return n.map(({geometry:i,finish:s,shadow:r})=>{let a=new Ve(i,e[s]);return a.castShadow=r&&s!=="glass"&&s!=="glow",a.receiveShadow=t&&s!=="glow",a.matrixAutoUpdate=!1,a.updateMatrix(),a})}var Xe={x0:-6,x1:6,z0:-4.5,z1:4.5},eo=2.6,ci=.18;function ti(n){return n?{wall:"#4d5466",wallLow:"#434a5b",trim:"#262a33",skirt:"#2b2f38",sky:"#1d2e5c",frame:"#2c303a",wood:"#4e3b2c",woodLight:"#5f4836",deskTop:"#6b5a4a",deskFrame:"#3a3f4b",chair:"#2f3442",seat:"#3d4456",pot:"#8a5a44",soil:"#3a2a20",leaf:"#4f8a5b",leafLight:"#6aa86f",metal:"#5d6470",dim:"#203048"}:{wall:"#f1ece4",wallLow:"#e6ddd0",trim:"#d9cfc1",skirt:"#e9e4dc",sky:"#bfe3ff",frame:"#e8e2d8",wood:"#a5784f",woodLight:"#bf9468",deskTop:"#e8dccb",deskFrame:"#9aa1ab",chair:"#4c5566",seat:"#5c677c",pot:"#c1785a",soil:"#5a4030",leaf:"#4f8a5b",leafLight:"#6aa86f",metal:"#9aa1ab",dim:"#203048"}}function to(n,e){let t=document.createElement("canvas");t.width=n,t.height=n,e(t.getContext("2d"));let i=new is(t);return i.wrapS=Ni,i.wrapT=Ni,i.colorSpace=Jt,i.anisotropy=4,i}function V_(n,e){if(n==="wood")return to(512,i=>{i.fillStyle=e?"#76604b":"#c9a37c",i.fillRect(0,0,512,512);for(let s=0;s<8;s+=1){let r=s%2*128;for(let a=-1;a<3;a+=1){let o=(s*7+a*3)%5/5;i.fillStyle=e?`rgba(0,0,0,${.08+o*.08})`:`rgba(90,55,25,${.05+o*.07})`,i.fillRect(a*256+r+2,s*64+2,252,60)}}});if(n==="raised")return to(512,i=>{i.fillStyle=e?"#5a606c":"#c9ced6",i.fillRect(0,0,512,512);for(let s=0;s<4;s+=1)for(let r=0;r<4;r+=1)if(i.fillStyle=e?"#646b78":"#d6dbe2",i.fillRect(r*128+3,s*128+3,122,122),(s+r)%3===0){i.fillStyle=e?"#3e434d":"#9aa1ab";for(let a=0;a<8;a+=1)for(let o=0;o<8;o+=1)i.fillRect(r*128+14+o*13,s*128+14+a*13,5,5)}});if(n==="tile"||n==="stone")return to(512,i=>{i.fillStyle=n==="stone"?e?"#6d6a66":"#e4ded4":e?"#5d6470":"#dfe2e6",i.fillRect(0,0,512,512);let s=n==="stone"?256:128;for(let r=0;r<512/s;r+=1)for(let a=0;a<512/s;a+=1){let o=(r*5+a*3)%4/4;i.fillStyle=e?`rgba(255,255,255,${.02+o*.03})`:`rgba(0,0,0,${.02+o*.03})`,i.fillRect(a*s+2,r*s+2,s-4,s-4),n==="stone"&&(i.strokeStyle=e?"rgba(255,255,255,0.05)":"rgba(120,110,95,0.12)",i.beginPath(),i.moveTo(a*s+s*.2,r*s+s*(.3+o*.4)),i.bezierCurveTo(a*s+s*.5,r*s+s*.1,a*s+s*.6,r*s+s*.9,a*s+s*.9,r*s+s*.6),i.stroke())}});if(n==="carpet")return to(256,i=>{i.fillStyle=e?"#3c4456":"#c8cfdb",i.fillRect(0,0,256,256);for(let s=0;s<900;s+=1)i.fillStyle=e?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.04)",i.fillRect(s*97%256,s*61%256,2,2)});let t=n==="lawn";return to(256,i=>{i.fillStyle=t?e?"#2f4a3a":"#9cc49a":e?"#5a4a3a":"#c8b08a",i.fillRect(0,0,256,256);for(let s=0;s<700;s+=1){let r=s*13%3===0;i.fillStyle=r?e?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.18)":e?"rgba(0,0,0,0.12)":"rgba(80,60,30,0.1)",i.fillRect(s*89%256,s*47%256,2+s%3,2)}})}function Wi(n,e,t,i=4){let s=t.x1-t.x0,r=t.z1-t.z0,a=V_(n,e);a.repeat.set(s/i,r/i);let o=new ft(s,.24,r);o.translate((t.x0+t.x1)/2,-.12,(t.z0+t.z1)/2);let l=new Ct({map:a,roughness:n==="stone"||n==="tile"?.55:.85}),c=new Ve(o,l);return c.receiveShadow=!0,c.matrixAutoUpdate=!1,{mesh:c,dispose(){o.dispose(),l.dispose(),a.dispose()}}}function ia(n,e,t={},i){let s=ti(e),r=Xe,a=r.x1-r.x0,o=r.z1-r.z0,l=t.wall??s.wall,c=t.low??s.wallLow,d=.95;n.add(_(a+.1,.12,o+.1),s.skirt,{y:-.3},"matte",!1),n.add(_(a,d,ci+.02),c,{y:d/2,z:r.z0-ci/2}),n.add(_(a,eo-d,ci),l,{y:d+(eo-d)/2,z:r.z0-ci/2}),n.add(_(ci+.02,d,o+ci),c,{x:r.x0-ci/2,y:d/2,z:-ci/2}),n.add(_(ci,eo-d,o+ci),l,{x:r.x0-ci/2,y:d+(eo-d)/2,z:-ci/2});for(let[u,h]of[[.06,.12],[d,.04],[eo-.02,.05]])n.add(_(a,h,.04),s.trim,{y:u,z:r.z0+.02},"satin",!1),n.add(_(.04,h,o),s.trim,{x:r.x0+.02,y:u},"satin",!1);if(i){n.add(_(i.width+.2,1.36,.06,.02),s.frame,{x:i.x,y:1.62,z:r.z0+.03},"satin",!1),n.add(_(i.width,1.14,.02),s.sky,{x:i.x,y:1.62,z:r.z0+.065},"glow",!1);let u=Math.max(2,Math.round(i.width/1.1));for(let h=1;h<u;h+=1)n.add(_(.06,1.16,.05),s.frame,{x:i.x-i.width/2+i.width/u*h,y:1.62,z:r.z0+.08},"satin",!1);n.add(_(i.width+.3,.05,.16,.015),s.trim,{x:i.x,y:.92,z:r.z0+.08},"satin",!1)}}function os(n,e,t,i,s=!1){let r=ti(e);n.add(ee(.21,.15,.38,18),r.pot,{x:t,y:.19,z:i},"satin"),n.add(Pt(.205,.02,Math.PI*2,6,18),r.pot,{x:t,y:.38,z:i,rx:Math.PI/2},"satin",!1),n.add(ee(.19,.19,.02,16),r.soil,{x:t,y:.36,z:i},"matte",!1),s&&n.add(ee(.02,.025,.7,6),"#5b4636",{x:t,y:.7,z:i},"matte");let a=s?1.05:.58;for(let[o,l,c,d,u]of[[0,0,0,.3,!1],[.14,.12,.05,.2,!0],[-.12,.16,-.06,.18,!0],[.02,.3,.02,.17,!1]])n.add(Mt(d*(s?.9:1)),u?r.leafLight:r.leaf,{x:t+o,y:a+l,z:i+c,ry:o*7},"matte")}function fc(n,e,t,i,s=1.2){let r=ti(e),a=.7,o=i-.75;n.add(_(s,.045,a,.015),r.deskTop,{x:t,y:.645,z:i},"satin");for(let l of[-1,1])n.add(_(.04,.62,a-.06,.01),r.deskFrame,{x:t+l*(s/2-.05),y:.31,z:i},"metal");return n.add(_(.22,.014,.14,.006),"#2a2d35",{x:t,y:.674,z:i+.2},"metal"),n.add(_(.04,.2,.03),"#5d6470",{x:t,y:.77,z:i+.22},"metal"),n.add(_(.64,.4,.035,.014),"#1d2027",{x:t,y:1,z:i+.2},"satin"),n.add(_(.38,.018,.13,.006),"#2a2d35",{x:t,y:.676,z:i-.12},"satin"),n.add(_(.46,.07,.44,.03),r.seat,{x:t,y:.29,z:o},"matte"),n.add(_(.44,.46,.06,.03),r.chair,{x:t,y:.62,z:o-.23,rx:-.08},"matte"),n.add(ee(.025,.025,.2,10),"#5d6470",{x:t,y:.16,z:o},"metal"),n.add(ee(.2,.22,.03,12),"#3a3f4b",{x:t,y:.03,z:o},"metal",!1),new U(t,1,i+.18)}var x2=_(.58,.34,.008);function _n(n,e){let t=new ot;for(let i of Gi(n.build(),e))t.add(i);return t}function On(n){n.traverse(e=>{e instanceof Ve&&!e.userData.shared&&e.geometry.dispose()})}function sh(n,e=0){let t=2166136261^e;for(let i of n)t=Math.imul(t^i.codePointAt(0),16777619);return(t>>>0)%10007/10007}var G_={x0:-14,x1:14,z0:-10,z1:11},Si={studio:{x:0,z:-5.5,top:0},library:{x:-9,z:-4.5,top:3.3},site:{x:9,z:-4.5,top:2.6},duty:{x:9,z:4.5,top:4.4},desk:{x:0,z:7.5,top:2.9}},ls=1.15,zf=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=ti(r),o=Wi("lawn",r,G_,6);e.add(o.mesh);let l=new st,c=r?"#5d5a56":"#e4ded4";l.add(ee(3.2,3.2,.04,40),c,{y:.02},"matte",!1);for(let A of Object.values(Si)){let P=Math.hypot(A.x,A.z);l.add(_(1.1,.035,P),c,{x:A.x/2,y:.018,z:A.z/2,ry:Math.atan2(A.x,A.z)},"matte",!1)}l.add(ee(.9,1,.3,24),r?"#6f6b66":"#cfc8bc",{y:.15},"satin"),l.add(ee(.75,.75,.04,24),r?"#2d4f73":"#7fb6d6",{y:.3},"glass",!1);for(let[A,P]of[[-3.5,-2.5],[3.5,-2.5],[-3.5,3],[3.5,3]])l.add(ee(.05,.07,2.5,8),a.metal,{x:A,y:1.25,z:P},"metal"),l.add(Oe(.16,10,8),"#ffe2a8",{x:A,y:2.6,z:P},r?"glow":"satin",!1);for(let[A,P,L]of[[-13,-8.5,1],[-5,-9,.8],[5,-9,.9],[13,-8.5,1],[-13,0,.9],[13,0,1],[-12.5,9.5,1],[-5,10,.8],[5,10,.9],[12.5,9.5,1],[-4.5,2.2,.7],[4.5,2.2,.7],[-10,3.6,1.1],[-7.8,5.4,.85],[-10.6,6.2,.9]])l.add(ee(.08*L,.11*L,.9*L,8),"#5b4636",{x:A,y:.45*L,z:P},"matte"),l.add(Mt(.6*L),a.leaf,{x:A,y:1.15*L,z:P},"matte"),l.add(Mt(.42*L),a.leafLight,{x:A+.25*L,y:1.45*L,z:P-.1},"matte");let d=r?"#5a6274":"#efe9df",u=r?"#3a3f4b":"#b8b2a8",h=r?"#1d2e5c":"#9fc9e6";{let{x:A,z:P}=Si.library;l.add(_(5.2,.3,3.6,.03),c,{x:A,y:.15,z:P},"matte"),l.add(_(4.6,2.2,2.8,.03),d,{x:A,y:1.4,z:P-.2},"satin");for(let L=0;L<6;L+=1)l.add(ee(.13,.15,2.2,12),c,{x:A-2+L*.8,y:1.4,z:P+1.45},"satin");l.add(_(5,.25,3.3,.02),c,{x:A,y:2.62,z:P},"satin"),l.add(yn(2.9,.75,4),u,{x:A,y:3.1,z:P,ry:Math.PI/4,sz:.62},"satin")}{let{x:A,z:P}=Si.site;l.add(_(5,.03,4.2),r?"#5a4a3a":"#c8b08a",{x:A,y:.02,z:P},"matte",!1);for(let[L,G,N,D]of[[0,-2.1,5,.04],[0,2.1,5,.04],[-2.5,0,.04,4.2],[2.5,0,.04,4.2]])l.add(_(N,.8,D),r?"#3c4c5e":"#7d97b0",{x:A+L,y:.4,z:P+G},"glass",!1);for(let[L,G,N,D]of[[-1.5,-.8,1.2,"#5b7db1"],[-.7,-.9,.8,"#4f8a5b"],[-1.4,.6,.6,"#e3dccb"],[-.5,.5,1.5,"#5b7db1"],[.4,.9,.5,"#9aa1ab"]])l.add(_(.6,N,.6,.02),D,{x:A+L,y:N/2,z:P+G},"satin");l.add(_(.14,3.6,.14),"#e0a13a",{x:A+1.6,y:1.8,z:P-1.2},"metal"),l.add(_(4,.12,.14),"#e0a13a",{x:A+.4,y:3.6,z:P-1.2},"metal"),l.add(ee(.01,.01,1.4,4),"#2a2d35",{x:A-1.2,y:2.9,z:P-1.2},"metal",!1)}{let{x:A,z:P}=Si.duty;l.add(_(3.8,1.8,3,.04),d,{x:A,y:.9,z:P},"satin"),l.add(yn(2.8,1,4),u,{x:A,y:2.3,z:P,ry:Math.PI/4,sz:.8},"satin"),l.add(_(1,3.6,1,.03),d,{x:A+1.2,y:1.8,z:P+.6},"satin"),l.add(yn(.8,.8,4),u,{x:A+1.2,y:4,z:P+.6,ry:Math.PI/4},"satin"),l.add(ee(.38,.38,.04,24),"#fbfaf7",{x:A+1.2,y:3,z:P+1.11,rx:Math.PI/2},"satin",!1),l.add(Pt(.38,.03,Math.PI*2,6,24),"#3b3b40",{x:A+1.2,y:3,z:P+1.13},"metal",!1),l.add(_(.6,1.2,.04),a.wood,{x:A-.5,y:.6,z:P+1.51},"satin",!1)}{let{x:A,z:P}=Si.desk;l.add(_(4,1.7,2.4,.04),d,{x:A,y:.85,z:P},"satin"),l.add(_(4.4,.14,2.8,.03),u,{x:A,y:1.77,z:P+.1},"satin"),l.add(_(1.6,1.3,.04),h,{x:A+.8,y:.75,z:P+1.21},"glass",!1),l.add(ee(.04,.06,1.8,8),a.metal,{x:A-1.5,y:2.7,z:P},"metal")}l.add(_(4.8,.35,4.8,.04),c,{x:Si.studio.x,y:.17,z:Si.studio.z},"matte"),e.add(_n(l,t));let p=new ot;e.add(p);let g=new Map,S=(A,P)=>{let L=new Rt({color:a.dim,toneMapped:!1});g.set(A,L);let G=new ft(1,1,1);for(let[N,D,X,j,se,K]of P){let F=new Ve(G,L);F.position.set(N,D,X),F.scale.set(j,se,K),e.add(F)}},m=Si;S("library",[[m.library.x-1.2,1.5,m.library.z+1.21,.7,1,.03],[m.library.x,1.5,m.library.z+1.21,.7,1,.03],[m.library.x+1.2,1.5,m.library.z+1.21,.7,1,.03]]),S("site",[[m.site.x+.4,3.75,m.site.z-1.2,.18,.18,.18]]),S("duty",[[m.duty.x-.5,1.2,m.duty.z+1.52,.9,.6,.03],[m.duty.x+.9,1,m.duty.z-1.52,.9,.6,.03]]),S("desk",[[m.desk.x-1,1,m.desk.z+1.22,1,.6,.03],[m.desk.x-1.5,3.65,m.desk.z,.12,.12,.12]]);let f=new Rt({color:a.dim,toneMapped:!1});g.set("studio",f);let b=new Ct({color:"#25252a",roughness:.5}),R=new Ve(new ft(.04,.22,.01).translate(0,.1,0),b),M=new Ve(new ft(.03,.32,.01).translate(0,.15,0),b);R.position.set(m.duty.x+1.2,3,m.duty.z+1.16),M.position.set(m.duty.x+1.2,3,m.duty.z+1.17),e.add(R,M);let E=new Rt({visible:!1});for(let[A,P]of Object.entries(Si)){let L=new Ve(new ft(5.2,A==="studio"?8:P.top+.4,4.2),E);L.position.set(P.x,(A==="studio"?8:P.top+.4)/2,P.z),e.add(L),n.pickable(L,`place:${A}`)}let w=0,C=null,x=A=>{if(A===w)return;w=A;for(let D of[...p.children])D.removeFromParent(),D instanceof Ve&&D.material===f?D.geometry.dispose():On(D);let P=new st,{x:L,z:G}=m.studio;for(let D=0;D<A;D+=1){let X=.35+D*ls;P.add(_(4,ls-.08,4,.03),d,{x:L,y:X+ls/2,z:G},"satin"),P.add(_(4.1,.08,4.1,.02),a.trim,{x:L,y:X+ls-.04,z:G},"satin",!1)}P.add(_(4.3,.2,4.3,.03),u,{x:L,y:.35+A*ls+.1,z:G},"satin"),P.add(ee(.04,.05,1.2,8),a.metal,{x:L+1.5,y:.35+A*ls+.8,z:G-1.5},"metal"),p.add(_n(P,t));let N=new ft(1,1,1);for(let D=0;D<A;D+=1){let X=.35+D*ls+ls/2;for(let[j,se,K,F]of[[L,G+2.01,3.4,.03],[L+2.01,G,.03,3.4]]){let q=new Ve(N,f);q.position.set(j,X,se),q.scale.set(K,.45,F),q.userData.level=D,p.add(q)}}};x(1);let T=A=>A==="studio"?.35+w*ls+1:m[A].top+.5;return{frame:{min:{x:-12.5,y:0,z:-8.5},max:{x:12.5,y:4,z:9.5},polar:.95,azimuth:.55},lamps:[{x:-3.5,y:2.6,z:-2.5},{x:3.5,y:2.6,z:-2.5},{x:-3.5,y:2.6,z:3},{x:3.5,y:2.6,z:3}],update({model:A,t:P}){C=A,x(Math.max(1,Math.min(6,A.floors)));let L={};for(let G of Object.keys(Si)){let N=A.spots[G];L[G]={at:{x:m[G].x,y:T(G),z:m[G].z},title:P(`places.${G}.title`),detail:N.detail,...N.alert?{tone:"alert"}:N.busy?{tone:"busy"}:{},pick:`place:${G}`}}return{people:[],labels:L}},tick(A){let P=new Date;M.rotation.z=-((P.getMinutes()+P.getSeconds()/60)/60)*Math.PI*2,R.rotation.z=-((P.getHours()%12+P.getMinutes()/60)/12)*Math.PI*2;for(let[L,G]of g){let N=C?.spots[L],D=s?1:.85+Math.sin(A*(L==="site"||L==="desk"?5:1.5))*.15;N?.alert?G.color.set("#f2b33d").multiplyScalar(D):N?.busy?G.color.set(r?"#ffd27a":"#ffcf6a").multiplyScalar(D):G.color.set(r?"#2a3550":"#7d8ea3")}return!1},target(A){let P=A.startsWith("place:")?A.slice(6):null;return!P||!(P in Si)?null:{x:m[P].x,y:P==="studio"?1.6:1,z:m[P].z}},dispose(){o.dispose();for(let A of[...e.children])On(A);for(let A of g.values())A.dispose();b.dispose(),E.dispose()}}};var W_={lead:{shirt:"#2f5d9e",pants:"#2b3140",skin:"#f1c7a5",hair:"#2b211c",hairStyle:"short",accessory:"badge"},legal:{shirt:"#3e3f55",pants:"#22232c",skin:"#efc6a6",hair:"#1e1a18",hairStyle:"bun",accessory:"tie"},teacher:{shirt:"#8a8d3b",pants:"#3b3a30",skin:"#d39b78",hair:"#4a4a4a",hairStyle:"short",accessory:"glasses"}},Lf=["#3f88c5","#d1495b","#66a182","#edae49","#8f6593","#00798c","#e76f51"],Df=["#2b211c","#6b3e26","#a0522d","#1b1b1b","#c19a6b"],Nf=["short","long","bun","spiky"],Uf=["none","glasses","scarf","cap"];function X_(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.codePointAt(0),16777619);return e>>>0}function Xi(n){let e=W_[n];if(e)return e;let t=X_(n);return{shirt:Lf[t%Lf.length],pants:"#30343e",skin:["#f1c7a5","#d8a483","#c99272","#e9b896"][(t>>3)%4],hair:Df[(t>>5)%Df.length],hairStyle:Nf[(t>>7)%Nf.length],accessory:Uf[(t>>9)%Uf.length]}}var B={x0:-6,x1:6,z0:-4.5,z1:4.5,height:2.6},pc=[0,-1.8,1.8,-3.6,3.6],sa=pc.length,Ff=-2.2,qn={width:1.2,depth:.7},ni=-2.95;function cs(n){return{x:pc[n%pc.length],z:Ff}}function no(n){let{x:e}=cs(n);return{x:e,z:ni,face:{x:e,z:Ff+2},sit:!0}}var vn={x0:-6,x1:-5.6,z0:-2,z1:-.2},Of=[-1.6,-1.1,-.6].map(n=>({x:-5.15,z:n,face:{x:-7,z:n},sit:!1})),nt={x:-5.92,z0:.4,z1:1.9},Bf={x:-5,z:1.15,face:{x:-7,z:1.15},sit:!1},bn={x0:5.25,x1:5.9,z0:-4.3,z1:-3.3},Mn={x0:5.35,x1:5.9,z0:-3.1,z1:-1.7},kf=[{x:4.95,z:-2.05,face:{x:7,z:-2.05},sit:!1}],pt={x:4.4,z:-2.4,door:{x0:4.55,x1:5.2}},Hf=[{x:4.95,z:-2.75,face:{x:7,z:-2.75},sit:!1},{x:4.75,z:-3.65,face:{x:7,z:-3.65},sit:!1}],Vf={x:4.85,z:-1.9,face:{x:3.2,z:1.5},sit:!1},Ee={x:1.6,z:1.5,radius:.85},ds=Array.from({length:6},(n,e)=>{let t=e/6*Math.PI*2+Math.PI/6;return{x:Ee.x+Math.cos(t)*1.4,z:Ee.z+Math.sin(t)*1.4,face:{x:Ee.x,z:Ee.z},sit:!0}}),Kt={x0:-5.75,x1:-5.05,z0:2.3,z1:4.1},rh=[2.8,3.6].map(n=>({x:-4.8,z:n,face:{x:0,z:n},sit:!0})),xt={x0:-3.3,x1:-1.9,z0:3.95,z1:4.45},q_={x:-2.6,z:3.35,face:{x:-2.6,z:6},sit:!1},Pn={x:5.1,z:3.3},Y_={x:4.5,z:3.3,face:{x:7,z:3.3},sit:!1},ra=[{x:-5.5,z:-4},{x:5.45,z:4.05},{x:-.6,z:4.1},{x:4.05,z:-4.05}],qi={x0:.7,x1:2.3,z0:3.9,z1:4.42},mc=[-.9,.9].map(n=>({x:n,z:-3.85,face:{x:n,z:-7},sit:!1})),In={x0:-5.1,x1:-4.4,z0:-4.4,z1:-3.85},ah={x:-4.75,z:-3.25,face:{x:-4.75,z:-6},sit:!1},ut={x:B.x1,z0:.6,z1:1.8},aa={x:B.x1+.9,z:(ut.z0+ut.z1)/2,face:{x:B.x1+4,z:(ut.z0+ut.z1)/2},sit:!1},io=[q_,Y_,...rh,mc[1]];function Gf(){let n=pc.map((t,i)=>{let{x:s,z:r}=cs(i);return{x0:s-qn.width/2,x1:s+qn.width/2,z0:r-qn.depth/2,z1:r+qn.depth/2}}),e=ra.map(({x:t,z:i})=>({x0:t-.25,x1:t+.25,z0:i-.25,z1:i+.25}));return[...n,vn,bn,Mn,{x0:pt.x-.04,x1:pt.x+.04,z0:B.z0,z1:pt.z},{x0:pt.x-.04,x1:pt.door.x0,z0:pt.z-.04,z1:pt.z+.04},{x0:Ee.x-Ee.radius,x1:Ee.x+Ee.radius,z0:Ee.z-Ee.radius,z1:Ee.z+Ee.radius},Kt,xt,In,{x0:Pn.x-.2,x1:Pn.x+.2,z0:Pn.z-.2,z1:Pn.z+.2},qi,...e]}var cr=.2,gc=.18,di=class{constructor(e,t=B){ct(this,"columns");ct(this,"rows");ct(this,"blocked");ct(this,"bounds");this.bounds={x0:t.x0,x1:t.x1,z0:t.z0,z1:t.z1},this.columns=Math.round((t.x1-t.x0)/cr),this.rows=Math.round((t.z1-t.z0)/cr),this.blocked=new Uint8Array(this.columns*this.rows);for(let i=0;i<this.rows;i+=1)for(let s=0;s<this.columns;s+=1){let{x:r,z:a}=this.center(s,i),o=r<t.x0+.25||r>t.x1-.15||a<t.z0+.25||a>t.z1-.15,l=e.some(c=>r>c.x0-gc&&r<c.x1+gc&&a>c.z0-gc&&a<c.z1+gc);this.blocked[i*this.columns+s]=o||l?1:0}}center(e,t){return{x:this.bounds.x0+(e+.5)*cr,z:this.bounds.z0+(t+.5)*cr}}cell(e){let t=Math.min(this.columns-1,Math.max(0,Math.floor((e.x-this.bounds.x0)/cr))),i=Math.min(this.rows-1,Math.max(0,Math.floor((e.z-this.bounds.z0)/cr)));return[t,i]}isBlocked(e,t){return e<0||t<0||e>=this.columns||t>=this.rows?!0:this.blocked[t*this.columns+e]===1}nearestFree(e){let[t,i]=this.cell(e);if(!this.isBlocked(t,i))return[t,i];for(let s=1;s<12;s+=1){let r=null,a=1/0;for(let o=-s;o<=s;o+=1)for(let l=-s;l<=s;l+=1){if(Math.max(Math.abs(l),Math.abs(o))!==s||this.isBlocked(t+l,i+o))continue;let c=this.center(t+l,i+o),d=(c.x-e.x)**2+(c.z-e.z)**2;d<a&&(a=d,r=[t+l,i+o])}if(r)return r}return[t,i]}clear(e,t){let i=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/(cr/2));for(let s=1;s<i;s+=1){let r=s/i,[a,o]=this.cell({x:e.x+(t.x-e.x)*r,z:e.z+(t.z-e.z)*r});if(this.isBlocked(a,o))return!1}return!0}path(e,t){if(this.clear(e,t))return[t];let[i,s]=this.nearestFree(e),[r,a]=this.nearestFree(t),o=this.columns*this.rows,l=s*this.columns+i,c=a*this.columns+r,d=new Float32Array(o).fill(1/0),u=new Int32Array(o).fill(-1),h=new Uint8Array(o),p=[l],g=new Float32Array(o).fill(1/0),S=E=>{let w=Math.abs(E%this.columns-r),C=Math.abs(Math.floor(E/this.columns)-a);return Math.max(w,C)+(Math.SQRT2-1)*Math.min(w,C)};for(d[l]=0,g[l]=S(l);p.length>0;){let E=0;for(let T=1;T<p.length;T+=1)g[p[T]]<g[p[E]]&&(E=T);let w=p[E];if(p[E]=p[p.length-1],p.pop(),w===c)break;if(h[w])continue;h[w]=1;let C=w%this.columns,x=Math.floor(w/this.columns);for(let T=-1;T<=1;T+=1)for(let A=-1;A<=1;A+=1){if(!A&&!T)continue;let P=C+A,L=x+T;if(this.isBlocked(P,L)||A&&T&&(this.isBlocked(C+A,x)||this.isBlocked(C,x+T)))continue;let G=L*this.columns+P,N=d[w]+(A&&T?Math.SQRT2:1);N<d[G]&&(d[G]=N,u[G]=w,g[G]=N+S(G),p.push(G))}}if(u[c]===-1&&c!==l)return[t];let m=[];for(let E=c;E!==-1&&E!==l;E=u[E])m.push(this.center(E%this.columns,Math.floor(E/this.columns)));m.reverse();let f=[...m,t],b=[],R=e,M=0;for(;M<f.length;){let E=M;for(let w=f.length-1;w>M;w-=1)if(this.clear(R,f[w])){E=w;break}R=f[E],b.push(R),M=E+1}return b}};var yt={x:0,z:-2.3,width:3.4},ii={x:-3.6,z:2.6},Us={z:-1,length:3.2},Fs={x:4.6,z:4.4},dr={x:yt.x,z:yt.z-.75,face:{x:yt.x,z:6},sit:!0},Z_=n=>({x:yt.x-1+n*1,z:yt.z+.85,face:{x:yt.x-1+n*1,z:-9},sit:!1}),$_=n=>({x:ii.x-1.1+n*.75,z:ii.z-.1,face:{x:ii.x-1.1+n*.75,z:-9},sit:!0}),Wf=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=ti(r),o=Wi("stone",r,Xe,2.4);e.add(o.mesh);let l=new st;ia(l,r,{wall:r?"#4b5163":"#f3efe8",low:r?"#40465a":"#e5ddd0"},{x:3.2,width:3.2}),l.add(_(yt.width,1.05,.5,.04),a.wood,{x:yt.x,y:.525,z:yt.z+.1},"satin"),l.add(_(yt.width+.1,.05,.62,.015),a.deskTop,{x:yt.x,y:1.07,z:yt.z+.1},"satin"),l.add(_(yt.width-.2,.7,.04),a.woodLight,{x:yt.x,y:.45,z:yt.z+.37},"satin",!1),l.add(_(.64,.4,.035,.014),"#1d2027",{x:yt.x+.6,y:1.32,z:yt.z},"satin"),l.add(_(.5,.04,.35,.01),a.metal,{x:yt.x-1.2,y:1.11,z:yt.z+.1},"metal"),l.add(_(.46,.07,.44,.03),a.seat,{x:dr.x,y:.29,z:dr.z},"matte"),l.add(_(.44,.46,.06,.03),a.chair,{x:dr.x,y:.62,z:dr.z-.23},"matte"),l.add(ee(.025,.025,.2,10),"#5d6470",{x:dr.x,y:.16,z:dr.z},"metal"),l.add(_(2,.5,.05,.02),r?"#2b2f38":"#e9e4dc",{x:yt.x-.4,y:1.95,z:Xe.z0+.03},"satin",!1),l.add(_(1.8,.08,.02),i.accent,{x:yt.x-.4,y:1.95,z:Xe.z0+.06},"glow",!1),l.add(_(.04,1.3,Us.length+.08,.012),"#aeb5bf",{x:Xe.x0+.04,y:1.55,z:Us.z},"metal",!1),l.add(_(.02,1.2,Us.length),r?"#26303a":"#fcfcfa",{x:Xe.x0+.07,y:1.55,z:Us.z},"satin",!1),l.add(_(3.2,.08,.5,.03),a.seat,{x:ii.x,y:.45,z:ii.z},"matte"),l.add(_(3.2,.5,.08,.03),a.seat,{x:ii.x,y:.72,z:ii.z+.24},"matte");for(let f of[-1.45,0,1.45])l.add(_(.06,.45,.4),a.metal,{x:ii.x+f,y:.22,z:ii.z},"metal",!1);l.add(_(.08,2.3,.08),a.metal,{x:Fs.x-.8,y:1.15,z:Fs.z},"metal"),l.add(_(.08,2.3,.08),a.metal,{x:Fs.x+.8,y:1.15,z:Fs.z},"metal"),l.add(_(1.68,.1,.1),a.metal,{x:Fs.x,y:2.3,z:Fs.z},"metal"),os(l,r,-5.4,4,!0),os(l,r,1.9,-3.9),e.add(_n(l,t));let c=new Ct({color:"#0e1420",emissive:a.dim,emissiveIntensity:.35,roughness:.3}),d=new Ve(_(.58,.34,.008),c);d.userData.shared=!0,d.position.set(yt.x+.6,1.32,yt.z-.02),d.rotation.y=Math.PI,e.add(d);let u=new ot;e.add(u);let h=new Ve(new ft(yt.width,1.1,.6),new Rt({visible:!1}));h.position.set(yt.x,.55,yt.z+.1),e.add(h),n.pickable(h,"route:settings");let p=new Ve(new ft(.1,1.3,Us.length),new Rt({visible:!1}));p.position.set(Xe.x0+.06,1.55,Us.z),e.add(p),n.pickable(p,"route:settings");let g=-1,S=!1,m=!1;return{frame:{min:{x:Xe.x0,y:0,z:Xe.z0},max:{x:Xe.x1,y:2.5,z:Xe.z1},polar:.98,azimuth:.62},lamps:[{x:0,y:2.2,z:-1.6},{x:-3.6,y:2.2,z:2.2},{x:3.2,y:2.2,z:2}],floor:{grid:new di([{x0:yt.x-yt.width/2,x1:yt.x+yt.width/2,z0:yt.z-.2,z1:yt.z+.4},{x0:ii.x-1.6,x1:ii.x+1.6,z0:ii.z,z1:ii.z+.3}]),door:{x:Fs.x,z:Fs.z-.2}},update({model:f,t:b}){S=f.enabled,m=f.error;let R=[];f.enabled&&R.push({id:"reception",name:b("places.desk.receptionist"),state:f.error?"failed":f.pairing?"waiting":f.outgoing>0?"working":"idle",stateLabel:f.error?b("places.desk.error"):f.pairing?b("places.desk.pairing"):f.outgoing>0?b("places.desk.sending",{count:f.outgoing}):f.running?b("places.desk.open"):b("places.desk.starting"),look:Xi("legal"),place:dr,action:f.error?"slump":f.pairing?"raise":f.outgoing>0?"talk":"rest",...f.pairing?{bubble:"\u2026"}:f.error?{bubble:"!"}:{},pick:"route:settings"});let M=0,E=0;for(let C of f.phones){if(!C.online&&!C.recent)continue;let x=C.recent!==null&&M<3;R.push({id:`phone-${C.id}`,name:C.name,state:x?"working":"idle",stateLabel:b(x?`places.desk.action.${C.recent}`:"places.desk.waiting"),look:Xi(`phone:${C.id}`),place:x?Z_(M++):$_(E++%4),action:x?"talk":"rest",pick:"route:settings"})}if(g!==Math.min(4,f.outgoing)){g=Math.min(4,f.outgoing);for(let x of[...u.children])x.removeFromParent(),On(x);let C=new st;for(let x=0;x<g;x+=1)C.add(_(.3,.14,.22,.015),"#c9a47a",{x:yt.x-1.2+x%2*.05,y:1.2+x*.15,z:yt.z+.1,ry:x*.3},"matte"),C.add(_(.31,.02,.05),i.accent,{x:yt.x-1.2+x%2*.05,y:1.2+x*.15+.07,z:yt.z+.1,ry:x*.3},"satin",!1);g>0&&u.add(_n(C,t))}let w={};return f.phones.slice(0,6).forEach((C,x)=>{w[`badge-${C.id}`]={at:{x:Xe.x0+.1,y:2.05-x*.2,z:Us.z},title:C.name,detail:C.online?b("places.desk.online"):b("places.desk.offline"),...C.online?{tone:"busy"}:{},pick:"route:settings"}}),f.phones.length===0&&(w.none={at:{x:Xe.x0+.1,y:1.7,z:Us.z},title:b("places.desk.noPhones"),pick:"route:settings"}),f.enabled||(w.closed={at:{x:yt.x,y:1.5,z:yt.z},title:b("places.desk.closed"),detail:b("places.desk.closedHint"),pick:"route:settings"}),{people:R,labels:w}},tick(f){return c.emissive.set(m?"#8a2b24":S?r?"#3d7bd9":"#4b8fe6":a.dim),c.emissiveIntensity=S?.75+(s?0:Math.sin(f*2)*.05):.2,!1},dispose(){o.dispose();for(let f of[...e.children])On(f);c.dispose();for(let f of[h,p])f.material.dispose()}}};var hi=n=>({x:-4.2+n%4*2.8,z:n<4?-1.5:1.6}),Ei={x:-2.4,y:1.75},so={x:2.2,width:3.2},K_=n=>{let{x:e,z:t}=hi(n);return{x:e,z:t-.75,face:{x:e,z:t+2},sit:!0}},J_=n=>{let{x:e,z:t}=hi(n);return{x:e+.85,z:t-.6,face:{x:Ei.x,z:-9},sit:!1}},j_={running:"type",soon:"rest",idle:"rest",failed:"slump",done:"rest",off:"rest"},Xf=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=ti(r),o=Wi("carpet",r,Xe,2);e.add(o.mesh);let l=new st;ia(l,r),l.add(ee(.55,.55,.05,40),"#fbfaf7",{x:Ei.x,y:Ei.y,z:Xe.z0+.05,rx:Math.PI/2},"satin",!1),l.add(Pt(.55,.04,Math.PI*2,6,40),"#3b3b40",{x:Ei.x,y:Ei.y,z:Xe.z0+.07},"metal",!1);for(let f=0;f<12;f+=1){let b=f/12*Math.PI*2;l.add(_(.03,f%3===0?.1:.06,.01),"#3b3b40",{x:Ei.x+Math.sin(b)*.44,y:Ei.y+Math.cos(b)*.44,z:Xe.z0+.08,rz:-b},"matte",!1)}l.add(_(so.width+.08,1.3,.04,.012),"#aeb5bf",{x:so.x,y:1.65,z:Xe.z0+.03},"metal",!1),l.add(_(so.width,1.2,.02),r?"#26303a":"#fcfcfa",{x:so.x,y:1.65,z:Xe.z0+.055},"satin",!1);let c=Array.from({length:8},(f,b)=>fc(l,r,hi(b).x,hi(b).z));l.add(_(1.2,.85,.5,.02),a.wood,{x:-5,y:.42,z:3.9},"satin"),l.add(_(.3,.36,.26,.03),"#2b2e36",{x:-5.2,y:1.03,z:3.9},"metal");for(let f of[.1,.25])l.add(ee(.045,.04,.1,14),"#fbfaf7",{x:-5+f,y:.9,z:3.9},"satin",!1);os(l,r,5.4,3.9,!0),os(l,r,5.5,-4),e.add(_n(l,t));let d=new Ct({color:"#25252a",roughness:.5}),u=new ft(.05,.3,.015).translate(0,.13,0),h=new ft(.035,.45,.015).translate(0,.2,0),p=new Ve(u,d),g=new Ve(h,d);p.position.set(Ei.x,Ei.y,Xe.z0+.1),g.position.set(Ei.x,Ei.y,Xe.z0+.11),e.add(p,g);let S=c.map(f=>{let b=new Ct({color:"#0e1420",emissive:a.dim,emissiveIntensity:.3,roughness:.3}),R=new Ve(_(.58,.34,.008),b);return R.userData.shared=!0,R.position.copy(f),e.add(R),b});for(let f=0;f<8;f+=1){let b=new Ve(new ft(1.2,1.1,1.5),new Rt({visible:!1}));b.position.set(hi(f).x,.55,hi(f).z-.35),e.add(b),n.pickable(b,"route:schedules")}let m=[];return{frame:{min:{x:Xe.x0,y:0,z:Xe.z0},max:{x:Xe.x1,y:2.4,z:Xe.z1},polar:.98,azimuth:.62},lamps:[{x:-2.8,y:2.2,z:-1.6},{x:2.8,y:2.2,z:-1.6},{x:-2.8,y:2.2,z:1.6},{x:2.8,y:2.2,z:1.6}],floor:{grid:new di([...Array.from({length:8},(f,b)=>({x0:hi(b).x-.6,x1:hi(b).x+.6,z0:hi(b).z-.35,z1:hi(b).z+.35})),{x0:-5.6,x1:-4.4,z0:3.65,z1:4.15}]),door:{x:5.2,z:4.2}},update({model:f,t:b}){m=f.officers;let R=m.flatMap((E,w)=>E.state==="off"?[]:[{id:E.id,name:E.title||b("places.duty.untitled"),state:E.state==="running"?"working":E.state==="failed"?"failed":E.state==="done"?"done":E.state==="soon"?"waiting":"idle",stateLabel:b(`places.duty.state.${E.state}`),look:Xi(`schedule:${E.id}`),place:E.state==="soon"?J_(w):K_(w),action:j_[E.state],...E.state==="failed"?{bubble:"!"}:E.state==="done"?{bubble:"\u2713"}:{},pick:"route:schedules"}]),M={};return m.forEach((E,w)=>{E.state==="off"&&(M[`off-${E.id}`]={at:{x:hi(w).x,y:1.3,z:hi(w).z},title:E.title||b("places.duty.untitled"),detail:b("places.duty.state.off"),pick:"route:schedules"})}),f.upcoming.slice(0,4).forEach((E,w)=>{let C=new Date(E.at),x=Number.isNaN(C.getTime())?E.at:C.toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});M[`next-${E.id}`]={at:{x:so.x,y:2.15-w*.28,z:Xe.z0+.1},title:x,detail:E.title,pick:"route:schedules"}}),m.length===0&&(M.empty={at:{x:0,y:1.3,z:0},title:b("places.duty.empty"),pick:"route:schedules"}),f.more>0&&(M.more={at:{x:4.6,y:1,z:3.2},title:b("places.duty.more",{count:f.more})}),{people:R,labels:M}},tick(f){let b=new Date;return g.rotation.z=-((b.getMinutes()+b.getSeconds()/60)/60)*Math.PI*2,p.rotation.z=-((b.getHours()%12+b.getMinutes()/60)/12)*Math.PI*2,S.forEach((R,M)=>{let E=m[M],w=E?.state==="running";R.emissive.set(w?r?"#3d7bd9":"#4b8fe6":E?.state==="failed"?"#8a2b24":a.dim),R.emissiveIntensity=w?.9+(s?0:Math.sin(f*7+M)*.08):E&&E.state!=="off"?.45:.15}),!1},dispose(){o.dispose();for(let f of[...e.children])On(f);d.dispose();for(let f of S)f.dispose();e.traverse(f=>{f instanceof Ve&&f.material instanceof Rt&&!f.material.visible&&f.material.dispose()})}}};var Yi=1.9,Bn=2.2,hr=.42,lh=4,xc=.52,ch=[2,1,3,0],Zi=n=>-4.6+n*2.3,wi=Xe.z0+hr/2+.04,Gt={x:Xe.x0+.24,z0:-2.6,z1:.6},ui=[{x:-1.3,z:.9},{x:2.1,z:.9}],Ti={x:3.9,z:3.3},dn={x:1.9,z:3.5},Ai={x:5.3,z:1.6},dh={pdf:"#b5523b",word:"#3d6fa5",sheet:"#4f8a5b",slides:"#e0a13a",web:"#7b5ea7",text:"#c06c84",image:"#2f4858",other:"#8a8d3b"},Yf=n=>({x:Zi(n),z:wi+.85,face:{x:Zi(n),z:-9},sit:!1}),Zf={x:Gt.x+.75,z:(Gt.z0+Gt.z1)/2,face:{x:-9,z:(Gt.z0+Gt.z1)/2},sit:!1},Q_={x:ui[0].x-.5,z:ui[0].z-.72,face:{x:ui[0].x-.5,z:5},sit:!0},e1={x:Ti.x,z:Ti.z-.75,face:{x:Ti.x,z:6},sit:!0},t1={x:dn.x,z:dn.z-.65,face:{x:dn.x,z:6},sit:!1},n1={x:Ai.x-.7,z:Ai.z,face:{x:9,z:Ai.z},sit:!1},$f=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=ti(r),o=Wi("wood",r,Xe,3);e.add(o.mesh);let l=new st;ia(l,r,{wall:r?"#4a4f5f":"#efe6d8",low:r?"#3f4454":"#e2d5c2"});for(let D=0;D<5;D+=1){let X=Zi(D);for(let j of[-1,1])l.add(_(.05,Bn,hr,.01),a.wood,{x:X+j*(Yi/2),y:Bn/2,z:wi},"satin");l.add(_(Yi,Bn,.03),a.woodLight,{x:X,y:Bn/2,z:wi-hr/2+.015},"matte",!1);for(let j=0;j<=lh;j+=1)l.add(_(Yi,.035,hr,.008),a.wood,{x:X,y:.06+j*xc,z:wi},"satin");l.add(_(Yi+.1,.08,hr+.06,.02),a.wood,{x:X,y:Bn+.04,z:wi},"satin")}let c=Gt.z1-Gt.z0;for(let D of[Gt.z0,Gt.z1])l.add(_(.42,Bn,.05,.01),a.wood,{x:Gt.x,y:Bn/2,z:D},"satin");for(let D=0;D<=lh;D+=1)l.add(_(.42,.035,c,.008),a.wood,{x:Gt.x,y:.06+D*xc,z:(Gt.z0+Gt.z1)/2},"satin");for(let D of ui){l.add(_(2.4,.06,.95,.02),a.wood,{x:D.x,y:.72,z:D.z},"satin");for(let[X,j]of[[-1.1,-.38],[1.1,-.38],[-1.1,.38],[1.1,.38]])l.add(_(.07,.7,.07),a.woodLight,{x:D.x+X,y:.35,z:D.z+j},"satin");for(let X of[-.5,.5]){for(let j of[-1,1]){let se=D.z+j*.72;l.add(_(.42,.06,.4,.02),a.seat,{x:D.x+X,y:.46,z:se},"matte"),l.add(_(.42,.42,.05,.02),a.wood,{x:D.x+X,y:.7,z:se+j*.2},"satin");for(let[K,F]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]])l.add(_(.035,.44,.035),a.woodLight,{x:D.x+X+K,y:.22,z:se+F},"satin",!1)}l.add(ee(.06,.07,.02,12),"#b08d3c",{x:D.x+X,y:.76,z:D.z},"metal",!1),l.add(ee(.012,.012,.26,6),"#b08d3c",{x:D.x+X,y:.88,z:D.z},"metal",!1),l.add(_(.3,.07,.12,.03),"#2f6b48",{x:D.x+X,y:1.02,z:D.z},r?"glow":"satin",!1)}}let d=fc(l,r,Ti.x,Ti.z,1.8);l.add(_(.9,.05,.5,.01),a.metal,{x:dn.x,y:.75,z:dn.z},"metal"),l.add(_(.9,.05,.5,.01),a.metal,{x:dn.x,y:.35,z:dn.z},"metal");for(let[D,X]of[[-.42,-.22],[.42,-.22],[-.42,.22],[.42,.22]])l.add(_(.03,.75,.03),a.metal,{x:dn.x+D,y:.42,z:dn.z+X},"metal",!1),l.add(ee(.04,.04,.03,10),"#2a2d35",{x:dn.x+D,y:.04,z:dn.z+X,rz:Math.PI/2},"satin",!1);l.add(_(.7,.9,.6,.03),r?"#c9ccd2":"#eef0f3",{x:Ai.x,y:.45,z:Ai.z},"satin"),l.add(_(.62,.04,.5,.01),"#3a3f4b",{x:Ai.x,y:.92,z:Ai.z},"satin",!1),os(l,r,-5.4,4,!0),os(l,r,5.5,-2.9),e.add(_n(l,t));let u=430,h=new Ct({roughness:.8}),p=new _i(new ft(1,1,1),h,u);p.castShadow=!0,p.count=0,e.add(p);let g=new Rt({color:i.accent,toneMapped:!1}),S=new _i(new ft(1,1,1),g,360);S.count=0,e.add(S);let m=new ot;e.add(m);let f=new Oi("#ffd9a0",0,3,1.6);f.position.set(ui[0].x-.5,1.2,ui[0].z),e.add(f);let b=new Ct({color:"#0e1420",emissive:a.dim,emissiveIntensity:.4,roughness:.3}),R=new Ve(_(.58,.34,.008),b);R.userData.shared=!0,R.position.copy(d),e.add(R);for(let D=0;D<5;D+=1){let X=new Ve(new ft(Yi,Bn,hr),new Rt({visible:!1}));X.position.set(Zi(D),Bn/2,wi),e.add(X),n.pickable(X,"route:knowledge")}let M=new Ve(new ft(.42,Bn,c),new Rt({visible:!1}));M.position.set(Gt.x,Bn/2,(Gt.z0+Gt.z1)/2),e.add(M),n.pickable(M,"route:workspace");let E=new bt,w=new Je,C=new tn,x=new Gn,T=(D,X,j,se,K,F,q,J,oe=0)=>{C.setFromEuler(x.set(0,0,oe)),E.compose(new U(X,j,se),C,new U(K,F,q)),p.setMatrixAt(D,E),p.setColorAt(D,w.set(J))},A=D=>.045+Math.min(.06,Math.log2(1+D.size)*.008),P=D=>{let X=0,j=0;D.cases.forEach((F,q)=>{let J=0,oe=ch[0],Te=Zi(q)-Yi/2+.08;for(let Se of F.books){let ge=A(Se);if(Te+ge>Zi(q)+Yi/2-.06){if(J+=1,J>=ch.length)break;oe=ch[J],Te=Zi(q)-Yi/2+.08}let Q=.36+sh(Se.id)*.1,ie=.08+oe*xc+Q/2,xe=Se.cited?.08:0;T(X++,Te+ge/2,ie,wi+.02+xe,ge,Q,.24,dh[Se.kind]),Se.cited&&(E.compose(new U(Te+ge/2,ie+Q/2+.03,wi+.14+xe),C.identity(),new U(Math.max(.012,ge*.4),.08,.01)),S.setMatrixAt(j++,E)),Te+=ge+.006}});let se=lh-1,K=Gt.z0+.06;for(let F of D.papers.books){if(K+.03>Gt.z1-.06&&(se-=1,K=Gt.z0+.06,se<0))break;T(X++,Gt.x+.04,.08+se*xc+.15,K+.012,.25,.3,.024,sh(F.id)>.5?"#e8e2d2":"#d9cdb4"),K+=.03}return D.cart.forEach((F,q)=>{let J=F.state==="failed",oe=dn.x-.36+q%5*.17,Te=q<5?.79:.39;T(X++,oe,Te+(J?.02:.13),dn.z,J?.24:.05,J?.04:.26,J?.18:.2,J?"#8a8f98":new Je(dh[F.kind]).lerp(new Je("#ffffff"),.35).getStyle())}),p.count=X,S.count=j,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),S.instanceMatrix.needsUpdate=!0,j},L=!1,G=!1,N=0;return{frame:{min:{x:Xe.x0,y:0,z:Xe.z0},max:{x:Xe.x1,y:Bn+.2,z:Xe.z1},polar:.98,azimuth:.62},lamps:[{x:-2.3,y:2.2,z:-2.6},{x:2.3,y:2.2,z:-2.6},{x:.4,y:2,z:1},{x:3.9,y:1.9,z:3}],floor:{grid:new di([...Array.from({length:5},(D,X)=>({x0:Zi(X)-Yi/2,x1:Zi(X)+Yi/2,z0:Xe.z0,z1:wi+hr/2})),{x0:Xe.x0,x1:Gt.x+.21,z0:Gt.z0,z1:Gt.z1},...ui.map(D=>({x0:D.x-1.2,x1:D.x+1.2,z0:D.z-.48,z1:D.z+.48})),{x0:Ti.x-.9,x1:Ti.x+.9,z0:Ti.z-.35,z1:Ti.z+.35},{x0:dn.x-.45,x1:dn.x+.45,z0:dn.z-.25,z1:dn.z+.25},{x0:Ai.x-.35,x1:Ai.x+.35,z0:Ai.z-.3,z1:Ai.z+.3}]),door:{x:5.4,z:4.2}},update({model:D,t:X,lead:j,visitors:se=[]}){P(D);let K=[],{librarian:F}=D,q=D.cases.findIndex(ge=>ge.id===F.caseId),J=F.state==="searching"?Yf(Math.max(0,q)):F.state==="papers"?Zf:F.state==="reading"?Q_:F.state==="adding"?t1:e1;K.push({id:"librarian",name:j,state:F.state==="idle"?"idle":"working",stateLabel:X(`places.library.librarian.${F.state}`),look:Xi("lead"),place:J,action:F.state==="searching"||F.state==="papers"?"read":F.state==="reading"?"paper":F.state==="adding"?"operate":"rest",pick:"agent"}),D.clerk&&K.push({id:"clerk",name:X("places.library.clerk"),state:"working",stateLabel:X("places.library.reading",{count:D.cart.filter(ge=>ge.state!=="failed").length}),look:Xi("teacher"),place:n1,action:"operate",pick:"route:knowledge"});let Te=[...Array.from({length:5},(ge,Q)=>[Yf(Q),"read"]),[Zf,"read"],...[-.5,.5].map(ge=>[{x:ui[1].x+ge,z:ui[1].z-.72,face:{x:ui[1].x+ge,z:5},sit:!0},"paper"])].filter(([ge])=>ge.x!==J.x||ge.z!==J.z);if(se.slice(0,Te.length).forEach((ge,Q)=>{let[ie,xe]=Te[Q];K.push({id:ge.id,name:ge.name,state:"working",stateLabel:ge.stateLabel,look:ge.look,place:ie,action:xe,pick:ge.pick})}),L=F.state==="reading",G=F.state!=="idle",N!==(L?Math.min(6,F.cited):0)){N=L?Math.min(6,F.cited):0;for(let Q of[...m.children])Q.removeFromParent(),On(Q);let ge=new st;for(let Q=0;Q<N;Q+=1)ge.add(_(.24,.05,.3,.008),Object.values(dh)[Q%8],{x:ui[0].x-.05,y:.775+Q*.052,z:ui[0].z-.1,ry:Q%3*.12},"matte");N>0&&m.add(_n(ge,t))}let Se={};if(D.cases.forEach((ge,Q)=>{Se[`case-${ge.id}`]={at:{x:Zi(Q),y:Bn+.25,z:wi},title:ge.name,detail:X("places.library.documents",{count:ge.total}),...F.caseId===ge.id&&F.state!=="idle"?{tone:"busy"}:{},pick:"route:knowledge"}}),D.cases.length===0&&(Se.empty={at:{x:0,y:Bn+.25,z:wi},title:X("places.library.empty"),pick:"route:knowledge"}),D.papers.total>0&&(Se.papers={at:{x:Gt.x,y:Bn+.25,z:(Gt.z0+Gt.z1)/2},title:X("places.library.papers"),detail:X("places.library.paperCount",{count:D.papers.total}),pick:"route:workspace"}),D.cart.length>0){let ge=D.cart.filter(Q=>Q.state==="failed").length;Se.cart={at:{x:dn.x,y:1.1,z:dn.z},title:X("places.library.cart"),detail:ge>0?X("places.library.failed",{count:ge}):X("places.library.reading",{count:D.cart.length}),tone:ge>0?"alert":"busy",pick:"route:knowledge"}}return D.enabled||(Se.off={at:{x:Ti.x,y:1.4,z:Ti.z},title:X("places.library.off"),tone:"alert",pick:"route:knowledge"}),{people:K,labels:Se}},tick(D){return f.intensity+=((L?r?5:2:0)-f.intensity)*(s?1:.08),b.emissive.set(G?r?"#3d7bd9":"#4b8fe6":a.dim),b.emissiveIntensity=G?.9+(s?0:Math.sin(D*5)*.08):.35,!1},dispose(){o.dispose();for(let D of[...e.children])D!==p&&D!==S&&On(D);p.geometry.dispose(),S.geometry.dispose(),h.dispose(),g.dispose(),b.dispose(),f.dispose(),e.traverse(D=>{D instanceof Ve&&D.material instanceof Rt&&!D.material.visible&&D.material.dispose()})}}};var la={x0:-3.5,x1:4.1,z0:-2.7,z1:3.9},yc=4,_c=.24,Bs=.36,ro=.26,Zt={x:-4.85,z:-3.55},zn={x:4.9,z:-3.55},Os={x:5.2,z:4.2},hh=4.6,s1={code:"#5b7db1",web:"#7b5ea7",doc:"#e3dccb",data:"#4f8a5b",config:"#9aa1ab",asset:"#c06c84",other:"#b8a48c"},uh={x:Zt.x+1.35,z:Zt.z+.5,face:{x:0,z:2},sit:!1};function r1(n){let e=n>yc?2:1,t=Math.min(yc,Math.max(1,n)),i=(la.x1-la.x0-_c*(t-1))/t,s=(la.z1-la.z0-_c*(e-1))/e;return Array.from({length:n},(r,a)=>{let o=a%yc,l=Math.floor(a/yc),c=la.x0+o*(i+_c),d=la.z0+l*(s+_c);return{x0:c,x1:c+i,z0:d,z1:d+s,columns:Math.max(1,Math.floor((i-.1)/Bs))}})}var Kf=n=>{let{root:e,finishes:t,options:i,still:s}=n,r=i.dark,a=ti(r),o=Wi("dirt",r,Xe,3);e.add(o.mesh);let l=new st;l.add(_(Xe.x1-Xe.x0+.1,.12,Xe.z1-Xe.z0+.1),a.skirt,{y:-.3},"matte",!1);let c=r?"#8a93a3":"#9aa1ab";for(let J=Xe.x0;J<=Xe.x1+.01;J+=1.2)l.add(ee(.04,.04,1.3,8),c,{x:J,y:.65,z:Xe.z0+.05},"metal");for(let J=Xe.z0;J<=Xe.z1+.01;J+=1.2)l.add(ee(.04,.04,1.3,8),c,{x:Xe.x0+.05,y:.65,z:J},"metal");l.add(_(Xe.x1-Xe.x0,1.1,.02),r?"#3c4c5e":"#7d97b0",{y:.65,z:Xe.z0+.05},"glass",!1),l.add(_(.02,1.1,Xe.z1-Xe.z0),r?"#3c4c5e":"#7d97b0",{x:Xe.x0+.05,y:.65},"glass",!1);let d=r?"#c9a43a":"#e8c547";l.add(_(2.1,1.25,1.2,.03),d,{x:Zt.x,y:.8,z:Zt.z},"satin"),l.add(_(2.2,.08,1.3,.02),a.trim,{x:Zt.x,y:1.46,z:Zt.z},"satin");for(let J of[-.85,.85])l.add(_(.3,.18,1),"#7a7a7a",{x:Zt.x+J,y:.09,z:Zt.z},"matte");l.add(_(.7,.45,.02),a.sky,{x:Zt.x-.35,y:.95,z:Zt.z+.61},"glow",!1),l.add(_(.4,.95,.02),"#5d6470",{x:Zt.x+.6,y:.66,z:Zt.z+.61},"satin",!1),l.add(_(.5,.08,.3),"#7a7a7a",{x:Zt.x+.6,y:.1,z:Zt.z+.78},"matte"),l.add(_(.9,.3,.9,.02),"#7a7a7a",{x:zn.x,y:.15,z:zn.z},"matte");for(let J=.3;J<hh;J+=.45){for(let[oe,Te]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])l.add(_(.04,.46,.04),"#e0a13a",{x:zn.x+oe,y:J+.22,z:zn.z+Te},"metal",!1);l.add(_(.4,.03,.4),"#e0a13a",{x:zn.x,y:J,z:zn.z},"metal",!1)}e.add(_n(l,t));let u=new ot;u.position.set(zn.x,hh,zn.z);let h=new st;h.add(_(7.2,.18,.22),"#e0a13a",{x:-2.8},"metal"),h.add(_(1.4,.3,.5,.03),"#6b7280",{x:1.2,y:-.1},"metal"),h.add(_(.7,.55,.55,.03),r?"#c9ccd2":"#eef0f3",{x:.2,y:-.4},"satin"),u.add(_n(h,t));let p=new ot,g=new st;g.add(ee(.008,.008,1,4),"#2a2d35",{y:-.5},"metal",!1),p.add(_n(g,t)),u.add(p);let S=new ot,m=new st;m.add(_(.1,.12,.1,.02),"#2a2d35",{},"metal"),S.add(_n(m,t)),u.add(S),e.add(u);let f=240,b=new Ct({roughness:.7}),R=new _i(new ft(1,1,1).translate(0,.5,0),b,f);R.castShadow=!0,R.receiveShadow=!0,R.count=0,e.add(R);let M=new Ct({color:"#f08a24",transparent:!0,opacity:.38,roughness:.6,depthWrite:!1}),E=new _i(new ft(1,1,1).translate(0,.5,0),M,f);E.count=0,e.add(E);let w=new ot;e.add(w);let C=new ot;e.add(C);let x=new Rt({color:"#ff3b30",toneMapped:!1}),T=new Ve(_(.12,.12,.12,.03),x);T.userData.shared=!0,T.position.set(Zt.x-.85,1.6,Zt.z+.4),e.add(T);let A=[];n.pickable(R,J=>A[J]?`file:${A[J].path}`:void 0);let P=new Ve(new ft(2.1,1.5,1.2),new Rt({visible:!1}));P.position.set(Zt.x,.8,Zt.z),e.add(P),n.pickable(P,"route:changes");let L=new bt,G=new Je,N=new Map,D=null,X=.4,j=!1,se="",K="",F=J=>{let oe=r1(Math.min(8,J.districts.length)),Te=oe.map(ie=>`${ie.x0.toFixed(2)},${ie.z0.toFixed(2)}`).join("|");if(Te!==se){se=Te;for(let xe of[...w.children])xe.removeFromParent(),On(xe);let ie=new st;for(let xe of oe)ie.add(_(xe.x1-xe.x0,.04,xe.z1-xe.z0,.01),r?"#4a4f5a":"#d6d2c8",{x:(xe.x0+xe.x1)/2,y:.02,z:(xe.z0+xe.z1)/2},"matte",!1);oe.length>0&&w.add(_n(ie,t))}let Se=0,ge=0;A=[],N.clear(),D=null;let Q={};return J.districts.forEach((ie,xe)=>{let ze=oe[xe];if(!ze)return;let Ae=Math.max(1,Math.floor((ze.z1-ze.z0-.1)/Bs)),Ze=Math.min(ze.columns,Math.max(1,Math.ceil(ie.buildings.length/Ae),Math.ceil(Math.sqrt(ie.buildings.length*(ze.x1-ze.x0)/(ze.z1-ze.z0))))),At=Math.min(Ae,Math.ceil(ie.buildings.length/Ze)),Qe=ze.x0+(ze.x1-ze.x0-Ze*Bs)/2,it=ze.z0+(ze.z1-ze.z0-At*Bs)/2;ie.buildings.forEach((rt,et)=>{let St=et%Ze,kt=Math.floor(et/Ze),Bt=Qe+Bs/2+St*Bs,_t=it+Bs/2+kt*Bs;if(_t+ro/2>ze.z1||Se>=f)return;let Et=.12+rt.height*1.5;L.compose(new U(Bt,.04,_t),new tn,new U(ro,Et,ro)),R.setMatrixAt(Se,L),R.setColorAt(Se,G.set(rt.editing?i.accent:s1[rt.kind])),A[Se]=rt,Se+=1,N.set(rt.path,new U(Bt,Et,_t)),rt.editing&&(D=new U(Bt,Et,_t)),(rt.changed||rt.conflict||rt.editing)&&(L.compose(new U(Bt,.04,_t),new tn,new U(ro+.07,Et+.12,ro+.07)),E.setMatrixAt(ge,L),E.setColorAt(ge,G.set(rt.conflict?"#e5534b":"#ffffff")),ge+=1)}),Q[`district-${ie.name}`]={at:{x:(ze.x0+ze.x1)/2,y:.5,z:ze.z1},title:ie.name==="."?J.folder??".":ie.name,detail:String(ie.total)}}),R.count=Se,E.count=ge,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),Q},q=J=>{if(C.children.length===J)return;for(let Te of[...C.children])Te.removeFromParent(),On(Te);let oe=new st;for(let Te=0;Te<J;Te+=1){let Se=Os.z-.9-Te*1.25;oe.add(_(.75,.6,1,.04),"#f2f2f2",{x:Os.x,y:.45,z:Se},"satin"),oe.add(_(.7,.5,.42,.05),"#3f88c5",{x:Os.x,y:.4,z:Se+.72},"satin"),oe.add(_(.6,.18,.02),a.sky,{x:Os.x,y:.52,z:Se+.94},"glow",!1);for(let[ge,Q]of[[-.38,-.3],[.38,-.3],[-.38,.7],[.38,.7]])oe.add(ee(.12,.12,.08,12),"#1d2027",{x:Os.x+ge,y:.12,z:Se+Q,rz:Math.PI/2},"satin")}J>0&&C.add(_n(oe,t))};return{frame:{min:{x:Xe.x0,y:0,z:Xe.z0},max:{x:Xe.x1,y:2.2,z:Xe.z1},polar:.92,azimuth:.62},lamps:[{x:-4.5,y:3,z:-3,colour:"#fff1d6"},{x:2,y:3,z:-3.6,colour:"#fff1d6"},{x:.5,y:3,z:2.5,colour:"#fff1d6"}],floor:{grid:new di([{x0:Zt.x-1.05,x1:Zt.x+1.05,z0:Zt.z-.6,z1:Zt.z+.6},{x0:zn.x-.45,x1:zn.x+.45,z0:zn.z-.45,z1:zn.z+.45}]),door:Os},update({model:J,t:oe,lead:Te,visitors:Se=[]}){K=oe("places.site.uncommitted");let ge=F(J);q(Math.min(3,J.ahead)),j=J.checks.failed.length>0;let Q=D,ie=Q&&J.worker.state==="editing"?{x:Q.x-.32,z:Q.z+.32,face:{x:Q.x,z:Q.z},sit:!1}:uh,xe=[{id:"worker",name:Te,state:J.worker.state==="idle"?"idle":"working",stateLabel:oe(`places.site.worker.${J.worker.state}`),look:{...Xi("lead"),accessory:"helmet"},place:ie,action:J.worker.state==="editing"||J.worker.state==="testing"?"operate":J.worker.state==="reading"?"paper":J.worker.state==="thinking"?"think":"rest",pick:"agent"}],ze=[...N.values()];return Se.forEach((Ae,Ze)=>{let At=ze.length>0?ze[(Ze*7+3)%ze.length]:new U(uh.x+.6*(Ze+1),0,uh.z+.4);xe.push({id:Ae.id,name:Ae.name,state:"working",stateLabel:Ae.stateLabel,look:{...Ae.look,accessory:"helmet"},place:{x:At.x+.3,z:At.z+.3,face:{x:At.x,z:At.z},sit:!1},action:"operate",pick:Ae.pick})}),ge.office={at:{x:Zt.x,y:1.75,z:Zt.z},title:J.branch??oe("places.site.noGit"),detail:J.checks.running?oe("places.site.checking"):J.checks.failed.length>0?oe("places.site.checksFailed",{names:J.checks.failed.slice(0,3).join(", ")}):J.changed>0?oe("places.site.changed",{count:J.changed}):oe("places.site.clean"),...J.checks.failed.length>0?{tone:"alert"}:J.checks.running||J.worker.state!=="idle"?{tone:"busy"}:{},pick:"route:changes"},J.ahead>0&&(ge.gate={at:{x:Os.x,y:1,z:Os.z-1.2},title:oe("places.site.unpushed",{count:J.ahead}),pick:"route:changes"}),J.files===0&&(ge.empty={at:{x:.3,y:.6,z:.6},title:oe("places.site.empty")}),{people:xe,labels:ge}},tick(J,oe){let Te=D,ge=(Te?Math.atan2(-(Te.z-zn.z),Te.x-zn.x)+Math.PI:.4)-X;ge=Math.atan2(Math.sin(ge),Math.cos(ge));let Q=Math.abs(ge)>.002;X+=s?ge:ge*Math.min(1,oe*1.5),u.rotation.y=X;let ie=Te?Math.min(6.5,Math.hypot(Te.x-zn.x,Te.z-zn.z)):3,xe=Math.max(.3,Te?hh-Te.y-.4:1.8);return p.position.set(-ie,0,0),p.scale.set(1,xe,1),S.position.set(-ie,-xe-.06,0),x.color.set(j?s||Math.sin(J*6)>0?"#ff3b30":"#5a1a16":"#3a3f4b"),Q},hover(J){if(!J.startsWith("file:"))return null;let oe=J.slice(5),Te=N.get(oe),Se=A.find(ge=>ge.path===oe);return Te&&Se?{at:{x:Te.x,y:Te.y+.15,z:Te.z},title:oe,...Se.changed?{detail:K,tone:"busy"}:{}}:null},dispose(){o.dispose();for(let J of[...e.children])J!==R&&J!==E&&On(J);R.geometry.dispose(),E.geometry.dispose(),b.dispose(),M.dispose(),x.dispose(),P.material.dispose()}}};var Jf={type:"change"},ph={type:"start"},Qf={type:"end"},vc=new js,jf=new jn,a1=Math.cos(70*xn.DEG2RAD),hn=new U,Yn=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fh=1e-6,ca=class extends Ha{constructor(e,t=null){super(e,t),this.state=Nt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Ps.ROTATE,TWO:Ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new tn,this._lastTargetPosition=new U,this._quat=new tn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wn,this._sphericalDelta=new Wn,this._scale=1,this._panOffset=new U,this._rotateStart=new Ye,this._rotateEnd=new Ye,this._rotateDelta=new Ye,this._panStart=new Ye,this._panEnd=new Ye,this._panDelta=new Ye,this._dollyStart=new Ye,this._dollyEnd=new Ye,this._dollyDelta=new Ye,this._dollyDirection=new U,this._mouse=new Ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l1.bind(this),this._onPointerDown=o1.bind(this),this._onPointerUp=c1.bind(this),this._onContextMenu=g1.bind(this),this._onMouseWheel=u1.bind(this),this._onKeyDown=f1.bind(this),this._onTouchStart=p1.bind(this),this._onTouchMove=m1.bind(this),this._onMouseDown=d1.bind(this),this._onMouseMove=h1.bind(this),this._interceptControlDown=x1.bind(this),this._interceptControlUp=y1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Nt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jf),this.update(),this.state=Nt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;hn.copy(t).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Yn:i>Math.PI&&(i-=Yn),s<-Math.PI?s+=Yn:s>Math.PI&&(s-=Yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),t.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=hn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(vc.origin.copy(this.object.position),vc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vc.direction))<a1?this.object.lookAt(this.target):(jf.setFromNormalAndCoplanarPoint(this.object.up,this.target),vc.intersectPlane(jf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fh||this._lastTargetPosition.distanceToSquared(this.target)>fh?(this.dispatchEvent(Jf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yn/60*this.autoRotateSpeed*e:Yn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){hn.setFromMatrixColumn(t,0),hn.multiplyScalar(-e),this._panOffset.add(hn)}_panUp(e,t){this.screenSpacePanning===!0?hn.setFromMatrixColumn(t,1):(hn.setFromMatrixColumn(t,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(e),this._panOffset.add(hn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function o1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function l1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function c1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qf),this.state=Nt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function d1(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Nt.DOLLY;break;case Cs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}break;case Cs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(ph)}function h1(n){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function u1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE||(n.preventDefault(),this.dispatchEvent(ph),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Qf))}function f1(n){this.enabled!==!1&&this._handleKeyDown(n)}function p1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ps.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Nt.TOUCH_ROTATE;break;case Ps.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case Ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Nt.TOUCH_DOLLY_PAN;break;case Ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(ph)}function m1(n){switch(this._trackPointer(n),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Nt.NONE}}function g1(n){this.enabled!==!1&&n.preventDefault()}function x1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function y1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _1=1.35,v1=8,kn=.5,e0=.2;function ao(n,e){return`#${new Je(n).offsetHSL(0,0,e).getHexString()}`}var da=class{constructor(e,t,i,s,r){ct(this,"root",new ot);ct(this,"id");ct(this,"position");ct(this,"heading",0);ct(this,"path",[]);ct(this,"place",null);ct(this,"doing","rest");ct(this,"changedAt",0);ct(this,"settledAt",0);ct(this,"sit",0);ct(this,"stride",0);ct(this,"moving",!1);ct(this,"blinkAt");ct(this,"cheerUntil",0);ct(this,"body",new ot);ct(this,"head",new ot);ct(this,"eyes");ct(this,"legs");ct(this,"arms");ct(this,"book");ct(this,"cup");ct(this,"marker");ct(this,"paper");ct(this,"pages");ct(this,"geometries",[]);ct(this,"finishes");ct(this,"phase");this.id=e,this.finishes=r,this.position={...i},this.phase=e.length*1.7%(Math.PI*2),this.blinkAt=1+Math.random()*3;let a="#2a2a2e";this.legs=[-.085,.085].map(S=>{let m=this.limb(.24,.2,f=>f.add(_(.13,.25,.13,.035),t.pants,{y:-.12}),f=>{f.add(_(.12,.2,.12,.03),t.pants,{y:-.1}),f.add(_(.135,.065,.21,.03),a,{y:-.225,z:.035}),f.add(_(.13,.015,.2,.006),"#e8e4dc",{y:-.255,z:.035})});return m.upper.position.set(S,kn,0),this.body.add(m.upper),m});let o=new st;o.add(_(.36,.42,.22,.06),t.shirt,{y:kn+.21}),o.add(_(.37,.05,.23,.02),ao(t.pants,-.08),{y:kn+.02}),o.add(_(.05,.035,.01),"#c9a24a",{y:kn+.02,z:.116}),o.add(_(.2,.05,.16,.02),ao(t.shirt,.08),{y:kn+.41}),o.add(ee(.055,.06,.06,10),t.skin,{y:kn+.45}),t.accessory==="tie"?(o.add(_(.07,.04,.02),"#9e2b25",{y:kn+.37,z:.115}),o.add(_(.06,.22,.02,.008),"#9e2b25",{y:kn+.24,z:.115})):t.accessory==="scarf"?(o.add(Pt(.15,.045,Math.PI*2,8,16),"#e8c547",{y:kn+.43,rx:Math.PI/2}),o.add(_(.07,.16,.03,.012),"#e8c547",{y:kn+.33,z:.12,x:.07})):t.accessory==="badge"&&(o.add(_(.08,.09,.02,.008),s,{y:kn+.32,z:.115,x:-.09}),o.add(_(.05,.012,.022),"#ffffff",{y:kn+.33,z:.116,x:-.09})),this.body.add(this.meshOf(o)),this.arms=[-.235,.235].map(S=>{let m=this.limb(.19,.16,f=>f.add(_(.1,.2,.1,.03),t.shirt,{y:-.095}),f=>{f.add(_(.092,.16,.092,.028),t.shirt,{y:-.08}),f.add(_(.096,.025,.096,.01),ao(t.shirt,-.06),{y:-.15}),f.add(_(.095,.09,.095,.035),t.skin,{y:-.205})});return m.end.position.y=-.205,m.upper.position.set(S,kn+.38,0),this.body.add(m.upper),m}),this.head.position.y=kn+.42+.2;let l=new st;l.add(_(.38,.36,.36,.08),t.skin);for(let S of[-1,1])l.add(_(.04,.08,.07,.02),t.skin,{x:S*.195,y:-.01});l.add(_(.05,.05,.04,.018),ao(t.skin,-.06),{y:-.03,z:.18}),l.add(_(.09,.022,.02,.008),"#a5574b",{y:-.1,z:.175});for(let S of[-1,1])l.add(_(.055,.03,.01,.01),"#f08f8f",{x:S*.12,y:-.06,z:.181});this.addHair(l,t),this.addHeadwear(l,t),this.head.add(this.meshOf(l));let c=new st;for(let S of[-1,1])c.add(_(.05,.07,.02,.012),"#1d1d22",{x:S*.08}),c.add(_(.016,.018,.005),"#ffffff",{x:S*.08+.01,y:.016,z:.011});this.eyes=this.meshOf(c,!1),this.eyes.position.set(0,.02,.18),this.head.add(this.eyes),this.body.add(this.head);let d=new st;d.add(_(.22,.28,.05,.01),"#b5523b"),d.add(_(.2,.26,.052),"#f3efe7",{x:.012}),this.book=this.meshOf(d),this.book.position.set(0,.62,.24),this.book.visible=!1,this.body.add(this.book);let u=new st;u.add(ee(.038,.034,.09,12),"#ffffff"),u.add(Pt(.024,.007,Math.PI*2,6,10),"#ffffff",{x:.04}),this.cup=this.meshOf(u),this.cup.position.set(0,-.06,.06),this.cup.visible=!1,this.arms[1].end.add(this.cup);let h=new st;h.add(ee(.014,.014,.15,8),s,{rx:Math.PI/2}),h.add(yn(.014,.03,8),"#1d1d22",{z:.09,rx:Math.PI/2}),this.marker=this.meshOf(h),this.marker.position.set(0,-.05,.08),this.marker.visible=!1,this.arms[1].end.add(this.marker);let p=new st;p.add(_(.21,.29,.006),"#fbfaf6");for(let S=0;S<6;S+=1)p.add(_(.15-S%3*.02,.012,.002),"#9aa1ab",{y:.1-S*.035,z:.004});this.paper=this.meshOf(p,!1),this.paper.position.set(0,.64,.25),this.paper.rotation.x=-.35,this.paper.visible=!1,this.body.add(this.paper);let g=new st;for(let S=0;S<4;S+=1)g.add(_(.21,.007,.29),"#fbfaf6",{y:S*.008,ry:S%2*.05});this.pages=this.meshOf(g),this.pages.position.set(0,.6,.27),this.pages.visible=!1,this.body.add(this.pages),this.root.add(this.body),this.root.position.set(i.x,0,i.z),this.root.userData.personId=e,this.root.traverse(S=>{S.userData.personId=e})}meshOf(e,t=!0){let[i]=e.build(),s=i.geometry;this.geometries.push(s);let r=new Ve(s,this.finishes.matte);return r.castShadow=t,r}limb(e,t,i,s){let r=new ot,a=new st;i(a),r.add(this.meshOf(a));let o=new ot;o.position.y=-e;let l=new st;s(l),o.add(this.meshOf(l));let c=new ot;return c.position.y=-t,o.add(c),r.add(o),{upper:r,lower:o,end:c}}addHair(e,t){let i=t.hair;if(t.hairStyle==="bald"){for(let s of[-1,1])e.add(_(.03,.12,.26,.012),i,{x:s*.19,y:.02,z:-.04});return}e.add(_(.4,.11,.38,.05),i,{y:.17}),e.add(_(.4,.22,.07,.03),i,{y:.07,z:-.165});for(let s of[-1,1])e.add(_(.03,.12,.2,.012),i,{x:s*.195,y:.1,z:-.05});if(t.hairStyle==="short"&&e.add(_(.3,.06,.05,.02),i,{y:.15,z:.17,rx:.3}),t.hairStyle==="long"&&(e.add(_(.42,.44,.09,.03),i,{y:-.03,z:-.175}),e.add(_(.36,.06,.05,.02),i,{y:.15,z:.17,rx:.2})),t.hairStyle==="bun"&&e.add(Oe(.09,12,10),i,{y:.27,z:-.12}),t.hairStyle==="spiky")for(let[s,r,a]of[[-.11,.06,-.3],[.02,-.06,0],[.12,.08,.3],[-.02,.14,.15],[.08,-.12,.2]])e.add(yn(.065,.14,5),i,{x:s,y:.28,z:r,rz:a})}addHeadwear(e,t){let i="#1d1d22",s=t.accessory;if(s==="glasses"){for(let r of[-1,1])e.add(Pt(.042,.009,Math.PI*2,6,16),i,{x:r*.08,y:.02,z:.19});e.add(_(.05,.012,.012),i,{y:.03,z:.19})}else if(s==="headset"){e.add(Pt(.21,.018,Math.PI,6,16),i,{y:.06});for(let r of[-1,1])e.add(_(.05,.11,.11,.025),i,{x:r*.2});e.add(_(.02,.02,.15,.008),i,{x:.2,y:-.08,z:.08,ry:.4}),e.add(Oe(.022,8,6),"#38c98f",{x:.17,y:-.09,z:.15})}else s==="cap"?(e.add(_(.41,.11,.39,.05),t.shirt,{y:.21}),e.add(_(.36,.025,.17,.01),t.shirt,{y:.17,z:.24}),e.add(Oe(.025,8,6),ao(t.shirt,.15),{y:.27})):s==="helmet"&&(e.add(Oe(.245,16,10),"#f2c230",{y:.12,sy:.75}),e.add(_(.5,.025,.5,.01),"#f2c230",{y:.1}))}get action(){return this.doing}set action(e){e!==this.doing&&(this.doing=e,this.changedAt=performance.now()/1e3)}goTo(e,t){this.place=e,this.path=t}get walking(){return this.moving}get seated(){return this.sit>.5}cheer(e){this.cheerUntil=e+1.4}get top(){return kn+.84+.12-this.sit*e0}update(e,t,i){let s=this.moving;if(this.moving=!1,this.path.length>0){let l=this.path[0],c=l.x-this.position.x,d=l.z-this.position.z,u=Math.hypot(c,d),h=i?u:_1*e;u<=h||u<.01?(this.position.x=l.x,this.position.z=l.z,this.path.shift()):(this.position.x+=c/u*h,this.position.z+=d/u*h,this.turnToward(Math.atan2(c,d),e,i)),this.moving=this.path.length>0||u>h}s&&!this.moving&&(this.settledAt=t);let r=!this.moving&&this.place!==null;r&&this.place&&this.turnToward(Math.atan2(this.place.face.x-this.position.x,this.place.face.z-this.position.z),e,i);let a=r&&!!this.place?.sit&&!this.moving,o=i?1:1-Math.exp(-e*8);this.sit+=((a?1:0)-this.sit)*o,this.root.position.set(this.position.x,0,this.position.z),this.root.rotation.y=this.heading,this.pose(e,t,i)}turnToward(e,t,i){let s=e-this.heading;s=Math.atan2(Math.sin(s),Math.cos(s)),this.heading+=i?s:s*Math.min(1,t*v1)}pose(e,t,i){let[s,r]=this.legs,[a,o]=this.arms,l=t+this.phase;this.moving&&!i&&(this.stride+=e*9);let c=this.moving&&!i?Math.sin(this.stride):0,d=this.sit;s.upper.rotation.x=c*.55*(1-d)-Math.PI/2*d,r.upper.rotation.x=-c*.55*(1-d)-Math.PI/2*d,s.lower.rotation.x=Math.max(0,-c)*.6*(1-d)+Math.PI/2*d,r.lower.rotation.x=Math.max(0,c)*.6*(1-d)+Math.PI/2*d;let u=i||this.moving?0:Math.sin(l*1.6)*.004;this.body.position.y=-e0*d+(this.moving&&!i?Math.abs(Math.cos(this.stride))*.03:u),this.body.rotation.x=0;let h={x:-c*.5,z:-.06,elbow:-.15},p={x:c*.5,z:.06,elbow:-.15},g=0,S=0;this.book.visible=!1,this.cup.visible=!1,this.marker.visible=!1,this.paper.visible=!1,this.pages.visible=!1;let m=this.moving&&this.action!=="carry"?"walk":this.action,f=t-Math.max(this.settledAt,this.changedAt);if(t<this.cheerUntil&&!i){let M=Math.sin((this.cheerUntil-t)/1.4*Math.PI);h={x:0,z:-2.6,elbow:-.2},p={x:0,z:2.6,elbow:-.2},this.body.position.y+=M*.12}else if(m==="type"){let M=i?0:Math.sin(l*18)*.08;h={x:-1.05+M,z:.1,elbow:-.55},p={x:-1.05-M,z:-.1,elbow:-.55},g=.12+(i?0:Math.sin(l*2.1)*.03)}else if(m==="read"&&d<.5&&f<1.3&&!i){let M=Math.sin(Math.min(1,f/1.3)*Math.PI);p={x:-2.4*M,z:-.12,elbow:-.25},h={x:-.2,z:.08,elbow:-.3},g=-.18*M}else if(m==="read")h={x:-.95,z:.2,elbow:-.9},p={x:-.95,z:-.2,elbow:-.9},g=.3,this.book.visible=!0;else if(m==="browse"){let M=i?0:Math.max(0,Math.sin(l*.7))**8*.12;p={x:-1-M,z:-.2,elbow:-.55+M},h={x:-.8,z:.16,elbow:-.75},g=.1+(i?0:Math.sin(l*.45)*.04),S=i?0:Math.sin(l*.6)*.12}else if(m==="paper")h={x:-1,z:.16,elbow:-.85},p={x:-1,z:-.16,elbow:-.85},g=.26+(i?0:Math.sin(l*.5)*.04),this.paper.visible=!0;else if(m==="gaze")h={x:.45,z:.12,elbow:-.6},p={x:.45,z:-.12,elbow:-.6},g=-.1,S=i?0:Math.sin(l*.35)*.22;else if(m==="carry")h={x:-.75,z:.12,elbow:-.75},p={x:-.75,z:-.12,elbow:-.75},g=.12,this.pages.visible=!0;else if(m==="think")p={x:-1.6,z:-.35,elbow:-1.9},h={x:-.3,z:.25,elbow:-1.2},g=-.12,S=i?0:Math.sin(l*.9)*.15;else if(m==="write")p={x:-2.3+(i?0:Math.sin(l*3)*.15),z:-.2+(i?0:Math.cos(l*2.3)*.2),elbow:-.3},this.marker.visible=!0,S=i?0:Math.sin(l*1.1)*.12;else if(m==="talk")p={x:-.9+(i?0:Math.sin(l*2.6)*.25),z:-.15,elbow:-.9},h={x:-.4,z:.1,elbow:-.6},g=i?0:Math.sin(l*3.2)*.07,S=i?0:Math.sin(l*.7)*.25;else if(m==="raise")p={x:0,z:2.75+(i?0:Math.sin(l*6)*.18),elbow:-.25},g=-.1;else if(m==="slump")g=.45,h={x:.05,z:.04,elbow:0},p={x:.05,z:-.04,elbow:0};else if(m==="sip"){let M=i?0:Math.max(0,Math.sin(l*.8));p={x:-.5-M*1.2,z:-.15,elbow:-.6-M*1.4},this.cup.visible=!0}else if(m==="operate"){let M=i?0:Math.sin(l*12)*.1;h={x:-1.2+M,z:.12,elbow:-.4},p={x:-1.2-M,z:-.12,elbow:-.4},g=.05}else m==="rest"&&d>.5&&(h={x:-.5,z:.1,elbow:-.6},p={x:-.5,z:-.1,elbow:-.6});let R=i?1:1-Math.exp(-e*10);for(let[M,E]of[[a,h],[o,p]])M.upper.rotation.x+=(E.x-M.upper.rotation.x)*R,M.upper.rotation.z+=(E.z-M.upper.rotation.z)*R,M.lower.rotation.x+=(E.elbow-M.lower.rotation.x)*R;this.head.rotation.x+=(g-this.head.rotation.x)*R,this.head.rotation.y+=(S-this.head.rotation.y)*R,!i&&t>this.blinkAt&&(this.blinkAt=t+2.5+Math.random()*3.5),this.eyes.scale.y=!i&&t>this.blinkAt-.12?.15:1}dispose(){this.root.removeFromParent();for(let e of this.geometries)e.dispose()}};function i0(n){return n&&/deepseek/i.test(n)?"whale":"small"}var ks={x:(qi.x0+qi.x1)/2,z:(qi.z0+qi.z1)/2},$i=qi.x1-qi.x0,Ri=qi.z1-qi.z0,hs=.5,ur=.62,s0=1.4,r0=hs+.04,Sc=hs+ur-.04,t0={whale:Sc-.165*s0,small:hs+.28},n0=6.5,b1=1.9,mh=30,M1=2.3;function a0(n,e){let t=e?"#4e3b2c":"#a5784f";n.within({x:ks.x,z:ks.z},()=>{n.add(_($i,hs,Ri,.02),t,{y:hs/2},"satin");for(let r of[-1,0,1])n.add(_($i/3-.05,hs-.12,.01,.004),e?"#5f4836":"#bf9468",{x:r*$i/3,y:hs/2,z:Ri/2+.003},"satin",!1),n.add(_(.1,.012,.018,.005),"#c3c9d2",{x:r*$i/3,y:hs-.1,z:Ri/2+.014},"metal",!1);let i=hs,s={w:$i-.06,d:Ri-.06};n.add(_($i-.02,.024,Ri-.02,.006),"#1d2027",{y:i+.012},"satin",!1);for(let r of[-1,1]){n.add(_($i-.02,.02,.02),"#1d2027",{y:i+ur-.01,z:r*(Ri/2-.02)},"satin",!1),n.add(_(.02,.02,Ri-.02),"#1d2027",{x:r*($i/2-.02),y:i+ur-.01},"satin",!1);for(let a of[-1,1])n.add(_(.018,ur,.018),"#1d2027",{x:r*($i/2-.02),y:i+ur/2,z:a*(Ri/2-.02)},"satin",!1)}n.add(_(s.w-.1,.024,.06,.008),"#24272e",{y:i+ur+.012,z:-Ri/2+.06},"satin",!1),n.add(_(s.w-.16,.006,.04),"#e6f8ff",{y:i+ur-.002,z:-Ri/2+.06},"glow",!1),n.add(_(s.w,.04,s.d),e?"#b8a27a":"#d9c7a0",{y:i+.045},"matte",!1);for(let[r,a,o,l]of[[-.55,-.08,.1,"#7d7a74"],[-.44,.08,.065,"#8f8b83"],[.5,.1,.08,"#86827a"]])n.add(Oe(o,10,8),l,{x:r,y:i+.075,z:a,sx:1.3,sy:.65},"matte",!1);for(let[r,a,o,l]of[[-.68,-.12,.34,.1],[-.62,.02,.26,-.15],[-.5,-.14,.2,.12],[.6,-.12,.36,-.08],[.66,.04,.28,.12],[.55,.14,.2,.2]])n.add(uc(.012,o,8),e?"#3f7a52":"#4f9a63",{x:r,y:i+.065+o/2,z:a,rz:l},"matte",!1);for(let[r,a,o]of[[.62,.18,-.02],[.65,.28,-.03],[.63,.37,-.01]])n.add(Oe(.01,8,6),"#e6fbff",{x:r,y:i+a,z:o},"glow",!1)})}var us={length:.48,radius:.11,tall:1.05,wide:.86,rise:.1},o0=n=>n<.35?us.radius*Math.sqrt(Math.max(0,1-(1-n/.35)**2.2)):us.radius*(1-.86*((n-.35)/.65)**1.6),xh=n=>[us.length/2-n*us.length,n>.55?us.rise*((n-.55)/.45)**2:0];function Mc(n,e,t){let[i,s]=xh(n),r=o0(n);return new U(i,s+e*r*us.tall,t*Math.sqrt(Math.max(0,1-e*e))*r*us.wide)}var gh=Mc(.22,1,0);function S1(n,e){if(n>.62)return!1;let t=.12-.82*n,i=t-(.07+.3*(1-n/.62)**.6);return e<=t&&e>=i}function E1(n,e){let s=[],r=[],a=new Je(n),o=new Je(e);for(let u=0;u<=72;u+=1){let h=u/72,[p,g]=xh(h),S=o0(h);for(let m=0;m<=48;m+=1){let f=m/48*Math.PI*2,b=Math.cos(f);s.push(p,g+b*S*us.tall,Math.sin(f)*S*us.wide);let R=S1(h,b)?o:a;r.push(R.r,R.g,R.b)}}let l=[];for(let u=0;u<72;u+=1)for(let h=0;h<48;h+=1){let p=u*49+h,g=p+48+1;l.push(p,g,p+1,p+1,g,g+1)}let c=new on;c.setAttribute("position",new zt(s,3)),c.setAttribute("color",new zt(r,3)),c.setIndex(l),c.computeVertexNormals();let d=c.toNonIndexed();return c.dispose(),d}function bc(n){let e=new st;n(e);let[t]=e.build();return t.geometry}function l0(){let n="#4d6bfe",e="#f6f8ff",t=bc(d=>{for(let h of[-1,1]){let p=Mc(.33,.14,h);d.add(Oe(.017,16,12),e,{x:p.x,y:p.y,z:p.z,sz:.45}),d.add(Oe(.0095,12,8),"#14171f",{x:p.x+.004,y:p.y+.001,z:p.z+h*.006,sz:.5});let g=Mc(.42,-.55,h);d.add(Oe(1,20,12),n,{x:g.x-.045,y:g.y-.025,z:g.z+h*.03,ry:h*.5,rz:.45,sx:.075,sy:.011,sz:.026})}let u=Mc(.74,1,0);d.add(Oe(1,14,10),n,{x:u.x,y:u.y+.008,rz:.6,sx:.032,sy:.022,sz:.007}),d.add(Oe(1,10,8),"#26338a",{x:gh.x,y:gh.y,sx:.012,sy:.004,sz:.008})}),i=lc([E1(n,e),t],!1);t.dispose();let[s,r]=xh(1),a={body:i,tail:bc(d=>{d.add(Oe(1,16,12),n,{sx:.028,sy:.02,sz:.02});for(let u of[-1,1])d.add(Oe(1,24,14),n,{x:-.045,y:.014,z:u*.062,ry:u*.55,rz:.55,sx:.05,sy:.008,sz:.085})}),tailAt:[s,r]},o={body:bc(d=>{d.add(Oe(1,16,12),"#ff8a3d",{sx:.05,sy:.034,sz:.022}),d.add(Oe(1,12,10),"#fbfaf6",{x:.012,sx:.01,sy:.035,sz:.0235}),d.add(Oe(1,10,8),"#ff7a2a",{y:.032,x:-.005,sx:.02,sy:.012,sz:.004});for(let u of[-1,1])d.add(Oe(.006,8,6),"#14171f",{x:.033,y:.008,z:u*.016})}),tail:bc(d=>{d.add(Oe(1,12,8),"#ff9a55",{x:-.02,sx:.024,sy:.026,sz:.004})}),tailAt:[-.045,0]},l=new ft($i-.05,Sc-r0,Ri-.05),c=new er(.018,10,8);return{whale:a,small:o,water:l,drop:c,dispose(){for(let d of[a,o])d.body.dispose(),d.tail.dispose();l.dispose(),c.dispose()}}}function c0(n,e,t,i){let s=new Ct({color:i?"#4a9fd0":"#8fd6f2",transparent:!0,opacity:.2,roughness:.05,metalness:0,depthWrite:!1}),r=new Ve(n.water,s);r.position.set(ks.x,(r0+Sc)/2,ks.z),r.renderOrder=1,t.add(r);let a=(m,f,b)=>{let R=new ot;R.add(new Ve(m.body,e.matte));let M=new ot;return M.position.set(m.tailAt[0],m.tailAt[1],0),M.add(new Ve(m.tail,e.matte)),R.add(M),R.scale.setScalar(b.scale??1),R.position.set(ks.x,t0[f],ks.z),t.add(R),{root:R,tail:M,...b,heading:0}},o={whale:[a(n.whale,"whale",{phase:0,speed:.18,reach:.36,depth:.02,bob:.008,scale:s0})],small:[a(n.small,"small",{phase:.3,speed:.55,reach:.55,depth:.1,bob:.06}),a(n.small,"small",{phase:2.1,speed:.47,reach:.5,depth:.08,bob:.06,scale:.85}),a(n.small,"small",{phase:4,speed:.6,reach:.52,depth:.12,bob:.06,scale:.9})]},l=new Rt({color:"#e8f7ff",toneMapped:!1,transparent:!0,opacity:.9}),c=new _i(n.drop,l,mh);c.frustumCulled=!1,c.visible=!1,t.add(c);let d=Array.from({length:mh},(m,f)=>{let b=f%2===0?1:-1;return{delay:f/mh*.6,up:1.3+f*37%7*.05,side:(f*53%11/11-.5)*.16,across:b*(.12+f*29%5*.025),size:.8+f*17%5*.12}}),u=new U,h=new bt,p=-1,g="small",S=m=>{g=m;for(let[f,b]of Object.entries(o))for(let R of b)R.root.visible=f===m;c.visible=!1};return S(g),{setFish(m){m!==g&&S(m)},tick(m,f,b){let R=g==="whale";for(let[C,x]of o[g].entries()){let T=b?x.phase:m*x.speed+x.phase,A=Math.sin(T)*x.reach,P=Math.cos(T)>=0?0:Math.PI;if(x.heading+=(P-x.heading)*(b?1:Math.min(1,f*2.5)),x.root.position.set(ks.x+A,t0[g]+Math.sin(T*2.3+C)*x.bob,ks.z+Math.sin(T*1.3+C*2)*x.depth),x.root.rotation.y=-x.heading,R){let L=b?0:Math.sin(m*2.2);x.tail.rotation.z=L*.14,x.root.rotation.z=L*.03}else x.tail.rotation.y=b?0:Math.sin(m*11+C)*.4}if(!R||b){c.visible=!1;return}let M=m%n0;if(M>b1){c.visible=!1,p=-1;return}let E=o.whale[0].root,w=Math.floor(m/n0);p!==w&&(p=w,u.copy(gh).multiplyScalar(E.scale.x).applyAxisAngle(gn.DEFAULT_UP,E.rotation.y).add(E.position)),c.visible=!0;for(let[C,x]of d.entries()){let T=M-x.delay,A=u.y+x.up*T-M1/2*T*T,P=T>0&&A>Sc?x.size:0;h.makeScale(P,P,P),h.setPosition(u.x+x.side*T,A,u.z+x.across*T),c.setMatrixAt(C,h)}c.instanceMatrix.needsUpdate=!0},dispose(){s.dispose(),l.dispose(),c.dispose()}}}var m0=new Set(["walls","picture","desks","board","table","lounge","counter","cooler","plants"]),Ut=Math.PI/2,un=Math.PI*2,Tt=.667,Hs=.636,w1=.5;function d0(n){let e=Number.parseInt(n.slice(1),16),t=i=>Math.round((e>>i&255)*w1);return`#${(t(16)<<16|t(8)<<8|t(0)).toString(16).padStart(6,"0")}`}function g0(n,e){return e?Object.fromEntries(Object.entries(n).map(([t,i])=>[t,typeof i=="string"?d0(i):i.map(d0)])):n}function Tn(n,e){let t=Math.sin(n*91.7+e*57.3)*43758.5453;return t-Math.floor(t)}function Pi(n,e,t,i,s,r,a="matte",o=!0,l=8){let c=t[0]-e[0],d=t[1]-e[1],u=t[2]-e[2],h=Math.hypot(c,d,u);n.add(ee(s,i,h,l),r,{x:(e[0]+t[0])/2,y:(e[1]+t[1])/2,z:(e[2]+t[2])/2,rz:-Math.asin(c/h),rx:Math.atan2(u,d)},a,o)}function Ci(n,e,t,i,s,r,a,o,l="matte",c=!1,d=10){let u=(t+i)/2,h=ee(a,a,i-t,d);e==="x"?n.add(h,o,{x:u,y:s,z:r,rz:Ut},l,c):n.add(h,o,{x:r,y:s,z:u,rx:Ut},l,c)}function nn(n,e,t,i,s,r,a,o="matte",l=.3){n.add(Pt(s,r,un,4,Math.max(16,Math.round(s*60))),a,{x:e,y:t,z:i,rx:Ut,sz:l},o,!1)}var T1={logs:["#a8744a","#96663f","#b4825a"],chink:"#efe4cc",end:"#e4c08e",endRing:"#b88a58",slab:"#bf8c5a",slabDark:"#8a5e3c",bezel:"#6b4a32",keyWood:"#d4b083",keys:"#f3ead8",paint:"#4f7a55",paintAlt:"#3f6a8a",seatWood:"#c99a66",pads:["#d9a23e","#c0603a","#7d9f62","#e2b45a","#b5603e"],bark:"#5e4430",slice:"#ddb47c",sliceRing:"#b58652",rug:["#eadcb8","#b5603e","#7d9f62","#d9a23e","#5a7fa8","#c0603a","#4f8a55","#e2b45a"],wool:["#b5603e","#d9a23e","#4f7a55","#3f5f8a","#c0603a"],woolBase:"#efe3c6",seat:"#557d4c",back:"#d9a23e",back2:"#c0603a",blanket:"#b8322e",blanketLine:"#2a2422",blanketGold:"#e2b45a",iron:"#2e2c2d",enamel:"#3f74b5",enamelRed:"#c0503a",white:"#f4f1ea",glass:"#cfe8f4",steel:"#b9bfc8",coffee:"#4a2e1c",barrel:"#a8743f",hoop:"#3a3634",birch:"#efebe2",birchMark:"#2e2a26",needle:"#2f5e3e",needleLight:"#4f8a55",leaf:"#8cc06a",leafDeep:"#4f8a4a",leafGold:"#d9c04a",moss:"#6f9a4a",terracotta:"#b9643f",slate:"#2f3b34",chalk:"#efeadf",chalkYellow:"#f2d36b",chalkPink:"#f2a7b8",notebook:"#3f6a4a",pencil:"#e8b83a",stone:"#9aa09a",paddles:["#3f8a8a","#c0603a"],oar:"#c99a66",stripe:"#f2e6c8",cap:"#d6453b"},A1="#ffcf6b",R1="#ff8a2a",fr=.1,h0=.22,u0=12,yh=2.36,C1=.9,P1=2.34;function bh(n,e,t,i,s,r,a){e==="x"?(n.add(ee(r*.93,r*.93,.01,10),a.end,{x:t,y:i,z:s,rz:Ut},"matte",!1),n.add(Pt(r*.5,r*.06,un,3,14),a.endRing,{x:t+.006,y:i,z:s,ry:Ut},"matte",!1)):(n.add(ee(r*.93,r*.93,.01,10),a.end,{x:t,y:i,z:s,rx:Ut},"matte",!1),n.add(Pt(r*.5,r*.06,un,3,14),a.endRing,{x:t,y:i,z:s+.006},"matte",!1))}function I1(n,e){let t=B.z0-.07,i=B.x0-.07,s=B.x1+.22,r=B.z1+.22;n.add(_(s-B.x0+.1,B.height,.1),e.chink,{x:(B.x0-.1+s)/2,y:B.height/2,z:B.z0-.11}),n.add(_(.1,B.height,r-B.z0+.1),e.chink,{x:B.x0-.11,y:B.height/2,z:(B.z0-.1+r)/2});let a=(o,l,c,d)=>l>C1&&o<P1?[[c,-yh],[yh,d]]:[[c,d]];for(let o=0;o<u0;o+=1){let l=fr+.01+o*h0;for(let[d,u]of a(l-fr,l+fr,B.x0-.1,s))Ci(n,"x",d,u,l,t,fr,e.logs[o%e.logs.length]);if(Ci(n,"z",B.z0-.1,r,l,i,fr,e.logs[(o+1)%e.logs.length]),bh(n,"x",s+.003,l,t,fr,e),bh(n,"z",i,l,r+.003,fr,e),o===u0-1)break;let c=l+h0/2;for(let[d,u]of a(c,c,B.x0,s-.02))n.add(_(u-d,.05,.05),e.chink,{x:(d+u)/2,y:c,z:B.z0-.04},"matte",!1);n.add(_(.05,.05,r-.02-B.z0),e.chink,{x:B.x0-.04,y:c,z:(B.z0+r-.02)/2},"matte",!1)}n.add(_(2*yh+.3,.12,.14,.02),e.slabDark,{y:2.37,z:B.z0},"satin",!1)}function x0(n,e,t,i,s,r=1){n.within({x:e,y:t,z:i,sx:r,sy:r,sz:r},()=>{n.add(ee(.07,.075,.05,14),s.iron,{y:.025},"metal"),n.add(Oe(.065,14,10),s.glass,{y:.12,sy:1.25},"glass",!1),n.add(Oe(.022,8,6),A1,{y:.11,sy:1.6},"glow",!1),n.add(ee(.05,.065,.04,14),s.iron,{y:.215},"metal",!1);for(let a of[-1,1])n.add(ee(.004,.004,.2,4),s.iron,{x:a*.068,y:.13},"metal",!1);n.add(Pt(.07,.005,Math.PI,4,12),s.iron,{y:.235},"metal",!1)})}function y0(n,e,t,i,s,r){n.within({x:e,y:t,z:i},()=>{n.add(ee(.07,.09,.11,16),s,{y:.055},"satin"),n.add(Oe(.07,14,8),s,{y:.11,sy:.45},"satin",!1),n.add(Oe(.016,8,6),r,{y:.15},"satin",!1),n.add(ee(.01,.016,.11,8),s,{x:-.1,y:.09,rz:.9},"satin",!1),n.add(Pt(.06,.008,Math.PI,6,12),r,{y:.13,ry:Ut},"satin",!1)})}function wc(n,e,t,i,s,r){n.add(ee(.042,.038,.085,14),s,{x:e,y:t+.0425,z:i},"satin",!1),n.add(Pt(.041,.005,un,4,16),r,{x:e,y:t+.085,z:i,rx:Ut},"satin",!1),n.add(Pt(.026,.006,un,4,12),s,{x:e+.045,y:t+.045,z:i},"satin",!1)}function Mh(n,e,t,i,s,r,a){for(let o=0;o<r;o+=1){let l=o/r*un+Tn(o,3)*.4;n.within({x:e,y:t,z:i,ry:l},()=>{n.add(Mt(.06*s),a[o%a.length],{x:.13*s,y:.07*s,sx:2.6,sy:.35,sz:.9,rz:.55},"matte",!1),n.add(Mt(.05*s),a[(o+1)%a.length],{x:.3*s,y:.1*s,sx:2.2,sy:.3,sz:.75,rz:-.25},"matte",!1)})}}function _h(n,e,t,i,s,r,a){n.add(ee(s*.3,s*.4,s,8),"#efe6d2",{x:e,y:t+s/2,z:i},"matte",!1),n.add(Oe(s,12,8),r,{x:e,y:t+s,z:i,sy:.6},"satin",!1);for(let o=0;o<4;o+=1){let l=o/4*un+.5;n.add(Oe(s*.15,6,4),a,{x:e+Math.cos(l)*s*.6,y:t+s*1.25,z:i+Math.sin(l)*s*.6},"matte",!1)}}function vh(n,e,t,i,s,r){n.add(ee(i,i*.86,s,16),r.barrel,{x:e,y:s/2,z:t},"satin");for(let a of[s*.22,s*.8])nn(n,e,a,t,i*(.89+a/s*.11)+.004,.012,r.hoop,"metal",1);n.add(ee(i-.02,i-.02,.02,14),"#4a3424",{x:e,y:s-.02,z:t},"matte",!1)}function z1(n,e){let t=B.z0+.075;for(let[i,s]of[-1,1].entries())n.within({x:-4.05,y:1.6,z:t+i*.012,rz:s*.62},()=>{n.add(ee(.016,.016,.8,8),e.oar,{y:.1},"satin",!1),n.add(_(.1,.03,.03,.012),e.oar,{y:.51},"satin",!1),n.add(Oe(.13,14,10),e.paddles[i],{y:-.42,sx:.62,sy:1.6,sz:.12},"satin",!1),n.add(_(.15,.03,.01),e.stripe,{y:-.27,z:.012},"matte",!1)});for(let i of[-1,1])n.add(ee(.012,.012,.09,6),e.iron,{x:-4.05+i*.24,y:1.92,z:B.z0+.06,rx:Ut},"metal",!1)}function L1(n,e,t,i){let s=ni,r=t%2?i.paintAlt:i.paint;n.add(_(.46,.045,.44,.02),i.seatWood,{x:e,y:.28,z:s},"satin"),n.add(_(.4,.028,.38,.014),i.pads[t%i.pads.length],{x:e,y:.3165,z:s+.01},"matte");for(let a of[-1,1]){for(let o of[-1,1])n.add(ee(.02,.024,.27,8),r,{x:e+a*.19,y:.135,z:s+o*.17,rx:-o*.06,rz:a*.06},"satin");n.add(ee(.018,.02,.6,8),r,{x:e+a*.19,y:.6,z:s-.2,rx:-.08},"satin")}for(let a of[-1,1])Ci(n,"x",e-.19,e+.19,.1,s+a*.17,.012,r,"satin",!1,6);for(let a of[-.12,-.04,.04,.12])n.add(ee(.01,.01,.5,6),r,{x:e+a,y:.56,z:s-.205,rx:-.08},"satin",!1);n.add(_(.46,.08,.04,.02),r,{x:e,y:.86,z:s-.225,rx:-.08},"satin")}function D1(n,e){for(let t=0;t<sa;t+=1){let{x:i,z:s}=cs(t),r=qn.width+(t===0?.2:0),a=qn.depth;n.add(_(r,.06,a,.02),e.slab,{x:i,y:Tt-.03,z:s},"satin"),n.add(_(r-.02,.004,.008),e.slabDark,{x:i,y:Tt+.001,z:s},"matte",!1);for(let l of[-1,1]){let c=i+l*(r/2-.13);for(let d of[-1,1])n.add(_(.05,.8,.07,.015),e.slabDark,{x:c,y:.305,z:s,rx:d*.74});n.add(_(.07,.05,a-.08,.015),e.slabDark,{x:c,y:.582,z:s},"satin",!1),n.add(_(.07,.04,a-.04,.015),e.slabDark,{x:c,y:.02,z:s},"satin",!1)}n.add(_(r-.3,.05,.05),e.slabDark,{x:i,y:.3,z:s+.16},"satin",!1),n.add(_(.22,.014,.14,.006),e.bezel,{x:i,y:Tt+.007,z:s+.2},"satin"),n.add(_(.05,.16,.03),e.bezel,{x:i,y:.76,z:s+.22},"satin"),n.add(_(.66,.42,.035,.012),e.bezel,{x:i,y:1,z:s+.2},"satin"),n.add(_(.38,.018,.13,.006),e.keyWood,{x:i,y:Tt+.009,z:s-.12},"satin"),n.add(_(.34,.006,.1),e.keys,{x:i,y:Tt+.02,z:s-.12},"matte",!1),n.add(_(.06,.024,.09,.011),e.keyWood,{x:i+.29,y:Tt+.012,z:s-.12},"satin",!1);let o=t%3;t===0?x0(n,i-.55,Tt,s+.12,e):o===0?(wc(n,i-.38,Tt,s-.05,e.white,e.enamel),n.add(Mt(.03),"#7a5232",{x:i-.5,y:Tt+.03,z:s+.1,sy:1.4},"matte",!1)):o===1?(n.add(ee(.06,.045,.09,12),e.terracotta,{x:i-.4,y:Tt+.045,z:s+.05},"matte",!1),Mh(n,i-.4,Tt+.09,s+.05,.45,7,[e.leafDeep,e.leaf])):(n.add(_(.16,.014,.22,.004),e.notebook,{x:i-.36,y:Tt+.007,z:s-.05,ry:.2},"matte",!1),n.add(_(.15,.004,.21),e.keys,{x:i-.355,y:Tt+.016,z:s-.05,ry:.2},"matte",!1),n.add(ee(.005,.005,.15,6),e.pencil,{x:i-.3,y:Tt+.024,z:s-.06,rz:Ut,ry:.5},"satin",!1),n.add(Oe(.035,8,6),e.stone,{x:i-.52,y:Tt+.015,z:s+.12,sy:.5},"satin",!1)),L1(n,i,t,e)}}function N1(n,e){n.add(ee(1.32,1.32,.012,48),e.rug[0],{x:Ee.x,y:.006,z:Ee.z},"matte",!1);for(let t=0;t<8;t+=1)nn(n,Ee.x,.014,Ee.z,1.26-t*.15,.03,e.rug[1+t%(e.rug.length-1)],"matte",.35);n.add(ee(.8,.8,.07,48),e.slice,{x:Ee.x,y:Hs-.035,z:Ee.z},"satin"),n.add(Pt(.81,.04,un,6,48),e.bark,{x:Ee.x,y:Hs-.036,z:Ee.z,rx:Ut,sz:.95},"matte");for(let t of[.14,.27,.4,.52,.63,.72])nn(n,Ee.x,Hs+.001,Ee.z,t,.005,e.sliceRing);n.add(_(.3,.003,.008),e.sliceRing,{x:Ee.x+.55,y:Hs+.002,z:Ee.z+.1,ry:.4},"matte",!1),n.add(ee(.24,.3,.56,14),e.bark,{x:Ee.x,y:.29,z:Ee.z},"matte");for(let t=0;t<5;t+=1){let i=t/5*un+.3;n.within({x:Ee.x+Math.cos(i)*.34,y:.07,z:Ee.z+Math.sin(i)*.34,ry:-i},()=>{n.add(uc(.07,.22,8),e.bark,{rz:Ut-.35,sz:.8},"matte")})}for(let[t,i]of ds.entries()){n.add(ee(.18,.21,.31,12),e.bark,{x:i.x,y:.155,z:i.z,ry:t},"matte"),n.add(ee(.175,.175,.014,14),e.slice,{x:i.x,y:.315,z:i.z},"satin",!1);for(let s of[.06,.12])nn(n,i.x,.322,i.z,s,.004,e.sliceRing)}}function U1(n,e){let{x0:t,x1:i,z0:s,z1:r}=Kt,a=(t+i)/2,o=(s+r)/2,l=r-s,c=i-t;n.add(_(1.9,.012,2.5,.004),e.woolBase,{x:-4.6,y:.007,z:o},"matte",!1);for(let h=0;h<9;h+=1)n.add(_(1.78,.004,h%3===1?.1:.05),e.wool[h%e.wool.length],{x:-4.6,y:.0145,z:o-1.1+h*.275},"matte",!1);for(let h=0;h<22;h+=1)n.add(_(.06,.004,.014),e.woolBase,{x:-3.62,y:.006,z:o-1.18+h*.112},"matte",!1);Ci(n,"z",s,r,.12,i-.07,.07,e.logs[0],"matte",!0),Ci(n,"z",s,r,.12,t+.07,.07,e.logs[1],"matte",!0),n.add(_(c-.04,.05,l-.12,.015),e.slabDark,{x:a,y:.2,z:o},"satin");for(let h of[s+.06,r-.06])n.add(ee(.055,.06,.56,10),e.logs[2],{x:i-.07,y:.28,z:h}),n.add(ee(.055,.06,.86,10),e.logs[2],{x:t+.07,y:.43,z:h}),Ci(n,"x",t+.02,i+.02,.55,h,.055,e.logs[0],"matte",!0),bh(n,"x",i+.023,.55,h,.055,e);for(let[h,p]of[.5,.79].entries())Ci(n,"z",s+.02,r-.02,p,t+.07,.055,e.logs[h],"matte",!0);for(let[h,p]of[o-l/4+.03,o+l/4-.03].entries())n.add(_(c-.2,.11,l/2-.14,.045),e.seat,{x:a+.05,y:.28,z:p}),n.add(_(.14,.36,l/2-.17,.06),h?e.back2:e.back,{x:t+.21,y:.53,z:p,rz:-.18});n.within({x:a+.02,y:.615,z:r-.06},()=>{n.add(_(c+.04,.02,.2,.008),e.blanket,{},"matte",!1),n.add(_(c+.04,.32,.02,.008),e.blanket,{y:-.16,z:.1},"matte",!1);for(let h of[-.22,0,.22])n.add(_(.035,.004,.2),e.blanketLine,{x:h,y:.011},"matte",!1),n.add(_(.035,.32,.004),e.blanketLine,{x:h,y:-.16,z:.111},"matte",!1);for(let h of[-.06,-.2])n.add(_(c+.04,.03,.004),e.blanketLine,{y:h,z:.112},"matte",!1);n.add(_(c+.04,.008,.004),e.blanketGold,{y:-.13,z:.113},"matte",!1)});let d={x:-5.64,z:4.3};for(let h of[-1,1])for(let p of[-1,1])n.add(ee(.015,.02,.1,6),e.iron,{x:d.x+h*.14,y:.05,z:d.z+p*.13},"metal",!1);n.add(_(.36,.4,.34,.025),e.iron,{x:d.x,y:.3,z:d.z},"metal"),n.add(_(.4,.03,.38,.01),e.iron,{x:d.x,y:.515,z:d.z},"metal"),n.add(_(.012,.17,.22,.004),"#4a4644",{x:d.x+.182,y:.3,z:d.z},"metal",!1),n.add(_(.01,.12,.16),R1,{x:d.x+.188,y:.3,z:d.z},"glow",!1);for(let h of[-.05,0,.05])n.add(_(.008,.12,.01),e.iron,{x:d.x+.194,y:.3,z:d.z+h},"metal",!1);n.add(ee(.055,.055,2.08,12),e.iron,{x:d.x-.05,y:1.57,z:d.z},"metal"),nn(n,d.x-.05,1.4,d.z,.062,.012,e.iron,"metal",1),y0(n,d.x+.07,.53,d.z,e.enamelRed,e.iron);let u=[[4.23,.05],[4.33,.05],[4.43,.05],[4.28,.135],[4.38,.135],[4.33,.22]];for(let[h,[p,g]]of u.entries())Ci(n,"x",-5.31,-4.93,g,p,.048,e.logs[h%e.logs.length],"matte",!0,8),n.add(ee(.044,.044,.006,8),e.end,{x:-4.928,y:g,z:p,rz:Ut},"matte",!1)}function F1(n,e){let t=(xt.x0+xt.x1)/2,i=(xt.z0+xt.z1)/2,s=xt.x1-xt.x0,r=xt.z1-xt.z0,a=xt.z0;n.add(_(s,.82,r,.02),e.slabDark,{x:t,y:.41,z:i});for(let c=1;c<10;c+=1)n.add(_(.006,.72,.004),e.bark,{x:xt.x0+c*.14,y:.42,z:a-.002},"matte",!1);for(let c of[-1,1]){let d=c*(s/4);for(let u of[.2,.64])n.add(_(s/2-.08,.05,.012),e.slab,{x:t+d,y:u,z:a-.006},"satin",!1);n.add(_(.025,.09,.02),e.iron,{x:t-c*.06,y:.42,z:a-.014},"metal",!1)}n.add(_(s+.06,.06,r+.06,.015),e.slab,{x:t,y:.85,z:i},"satin");for(let c=0;c<6;c+=1)n.add(_(s+.05,.002,.004),e.slabDark,{x:t,y:.881,z:a-.02+c*.1},"matte",!1);let o=.88;y0(n,t-.42,o,i,e.enamel,e.white);let l=t-.12;n.add(ee(.05,.05,.012,16),e.steel,{x:l,y:o+.006,z:i},"metal",!1),n.add(ee(.045,.045,.17,16),e.glass,{x:l,y:o+.095,z:i},"glass",!1),n.add(ee(.04,.04,.1,14),e.coffee,{x:l,y:o+.062,z:i},"matte",!1),n.add(ee(.05,.05,.015,16),e.steel,{x:l,y:o+.187,z:i},"metal",!1),n.add(ee(.006,.006,.06,6),e.steel,{x:l,y:o+.225,z:i},"metal",!1),n.add(Oe(.013,8,6),e.iron,{x:l,y:o+.258,z:i},"satin",!1),n.add(_(.015,.12,.02,.006),e.iron,{x:l+.06,y:o+.1,z:i},"satin",!1),wc(n,t+.12,o,i-.06,e.white,e.enamel),wc(n,t+.25,o,i+.02,e.enamelRed,e.white),n.add(ee(.05,.05,.14,14),e.glass,{x:t+.45,y:o+.07,z:i+.05},"glass",!1),n.add(ee(.045,.045,.1,12),"#5a3420",{x:t+.45,y:o+.05,z:i+.05},"matte",!1),n.add(ee(.053,.053,.03,14),e.slab,{x:t+.45,y:o+.155,z:i+.05},"satin",!1)}function O1(n,e){let{x:t,z:i}=Pn;n.add(_(.42,.24,.42,.02),e.slabDark,{x:t,y:.12,z:i},"satin"),n.add(ee(.2,.17,.3,16),e.barrel,{x:t,y:.39,z:i},"satin"),n.add(ee(.17,.2,.3,16),e.barrel,{x:t,y:.69,z:i},"satin");for(let s=0;s<12;s+=1){let r=s/12*un;for(let[a,o]of[[.39,-1],[.69,1]])n.add(_(.004,.3,.006),e.bark,{x:t+Math.cos(r)*.186,y:a,z:i+Math.sin(r)*.186,ry:-r,rz:o*.1},"matte",!1)}for(let[s,r]of[[.29,.18],[.54,.205],[.79,.18]])nn(n,t,s,i,r,.012,e.hoop,"metal",1);n.add(ee(.172,.172,.02,18),e.slab,{x:t,y:.85,z:i},"satin",!1),n.add(ee(.014,.014,.08,8),"#c99a3a",{x:t-.22,y:.36,z:i,rz:Ut},"metal",!1),n.add(ee(.01,.01,.04,8),"#c99a3a",{x:t-.25,y:.335,z:i},"metal",!1),n.add(_(.012,.04,.012),"#c99a3a",{x:t-.235,y:.39,z:i},"metal",!1),wc(n,t+.05,.86,i-.04,e.white,e.enamel)}function B1(n,e){let[t,i,s,r]=ra;if(t){let{x:a,z:o}=t;vh(n,a,o,.22,.3,e),Pi(n,[a,.28,o],[a+.05,2.15,o+.03],.05,.03,e.birch,"satin",!0,10);for(let l=0;l<10;l+=1){let c=.08+l*.09,d=Tn(l,1)*Math.PI+.2,u=.05-c*.02;n.add(Oe(.02,6,4),e.birchMark,{x:a+c*.05+Math.cos(d)*u,y:.28+c*1.87,z:o+c*.03+Math.sin(d)*u,ry:-d,sx:.5,sy:.35,sz:1.4},"matte",!1)}for(let[l,c,d]of[[1.35,.6,.35],[1.62,2.6,.3],[1.86,4.4,.28]])Pi(n,[a+.03,l,o+.02],[a+Math.cos(c)*d,l+.26,o+Math.sin(c)*d],.016,.008,e.birch,"satin",!1,6);for(let l=0;l<12;l+=1){let c=Tn(l,2)*un,d=.08+Tn(l,3)*.26,u=[e.leaf,e.leafDeep,e.leafGold,e.leaf][l%4];n.add(Mt(.12+Tn(l,4)*.07),u,{x:a+.04+Math.cos(c)*d,y:1.62+Tn(l,5)*.75,z:o+.03+Math.sin(c)*d,ry:c},"matte")}}if(i){let{x:a,z:o}=i;vh(n,a,o,.2,.3,e),Mh(n,a,.3,o,1,9,[e.leafDeep,e.leaf,e.needleLight]),n.add(Mt(.08),e.leafDeep,{x:a,y:.38,z:o,sy:.8},"matte",!1)}if(s){let{x:a,z:o}=s;n.add(ee(.21,.24,.34,12),e.bark,{x:a,y:.17,z:o},"matte"),n.add(Oe(.2,12,8),e.moss,{x:a,y:.345,z:o,sy:.32},"matte",!1),Mh(n,a-.05,.37,o-.03,.55,6,[e.leafDeep,e.leaf]),_h(n,a+.1,.36,o+.06,.05,e.cap,e.white),_h(n,a+.02,.37,o+.12,.035,e.cap,e.white),_h(n,a-.12,.36,o+.08,.04,"#a0673a","#d9b98a")}if(r){let{x:a,z:o}=r;vh(n,a,o,.2,.28,e),n.add(ee(.025,.035,.6,8),"#5b4636",{x:a,y:.58,z:o},"matte"),[[.27,.5,.72],[.22,.45,1],[.16,.4,1.27],[.1,.3,1.5]].forEach(([c,d,u],h)=>n.add(yn(c,d,9),h%2?e.needleLight:e.needle,{x:a,y:u,z:o,ry:h},"satin"))}}function k1(n,e){let t=(nt.z0+nt.z1)/2,i=nt.z1-nt.z0,s=nt.x+.0365;n.add(_(.03,1.06,i+.06),e.slabDark,{x:nt.x+.005,y:1.45,z:t},"satin",!1),n.add(_(.02,1,i),e.slate,{x:nt.x+.025,y:1.45,z:t},"matte",!1);for(let r of[1.97,.935])Ci(n,"z",nt.z0-.1,nt.z1+.1,r,nt.x+.03,.028,e.bark,"matte",!1,8);for(let r of[nt.z0-.04,nt.z1+.04])n.add(ee(.028,.03,1.16,8),e.bark,{x:nt.x+.03,y:1.45,z:r},"matte",!1);n.add(_(.09,.025,i,.008),e.slab,{x:nt.x+.075,y:.905,z:t},"satin",!1);for(let[r,a]of[[-.42,e.chalk],[-.33,e.chalkYellow],[-.27,e.chalkPink]])n.add(ee(.008,.008,.07,6),a,{x:nt.x+.08,y:.926,z:t+r,rx:Ut},"matte",!1);n.add(_(.05,.025,.12,.008),"#8a8f94",{x:nt.x+.08,y:.93,z:t+.38},"matte",!1),n.add(_(.05,.02,.12,.008),e.slab,{x:nt.x+.08,y:.95,z:t+.38},"satin",!1);for(let[r,a,o]of[[.42,1.86,.7],[.5,1.86,-.7],[.56,1.84,.7],[.62,1.84,-.7]])n.add(_(.002,.004,.11),e.chalk,{x:s,y:a,z:t+r,rx:o},"matte",!1);n.add(Pt(.035,.003,un,3,16),e.chalkYellow,{x:s,y:1.9,z:t+.66,ry:Ut},"matte",!1);for(let[r,a]of[[1.78,.3],[1.74,.22]])n.add(_(.002,.004,a),e.chalk,{x:s,y:r,z:t-.6+a/2},"matte",!1)}function _0(n,e){let t=g0(T1,e);I1(n,t);for(let i of[-2.9,2.9])n.add(_(.03,.08,.012),t.iron,{x:i,y:2.1,z:B.z0+.04},"metal",!1),n.add(_(.025,.025,.18),t.iron,{x:i,y:2.12,z:B.z0+.13},"metal",!1),n.add(ee(.004,.004,.08,4),t.iron,{x:i,y:2.07,z:B.z0+.21},"metal",!1),x0(n,i,1.66,B.z0+.21,t,1.3);z1(n,t),D1(n,t),k1(n,t),N1(n,t),U1(n,t),F1(n,t),O1(n,t),B1(n,t)}function v0(n,e){let t=e?["#5a4330","#634a35","#4f3a29","#6a4f38","#574032"]:["#b8875a","#c69566","#ab7a4e","#cf9f6e","#b48354"];n.fillStyle=e?"#2a1f16":"#6e4a2c",n.fillRect(0,0,512,512);let i=[[192,128,192],[256,256],[160,192,160],[128,224,160],[224,160,128],[96,256,160]];for(let s=0;s<16;s+=1){let r=s*32,a=s*173%512;i[s*5%i.length].forEach((o,l)=>{let c=t[(s*3+l*2)%t.length];for(let d of[a,a-512]){n.fillStyle=c,n.fillRect(d+1,r+1,o-2,30),n.fillStyle=e?"rgba(0,0,0,0.14)":"rgba(90,50,20,0.16)";for(let u=0;u<3;u+=1)n.fillRect(d+8,r+7+u*8+(l+u+s)%3,o-16,1);n.fillStyle=e?"rgba(255,255,255,0.04)":"rgba(255,240,210,0.18)",n.fillRect(d+4,r+3,o-8,2),(s+l*3)%4===1&&(n.fillStyle=e?"rgba(20,12,6,0.5)":"rgba(80,45,20,0.45)",n.beginPath(),n.ellipse(d+o*.35+s*17%40,r+16,6,3.5,0,0,un),n.fill()),n.fillStyle=e?"rgba(10,10,10,0.6)":"rgba(40,30,25,0.55)";for(let u of[6,o-8])for(let h of[8,22])n.fillRect(d+u,r+h,2,2)}a+=o})}}var H1={post:"#9c6b45",rail:"#8a5a3a",plaster:"#efe2c8",alcove:"#e4d2ae",paper:"#fbf7ee",lattice:"#a87a52",hinoki:"#ecd6ac",hinokiEdge:"#5a3b2a",leg:"#7a5236",chairWood:"#c9a072",bezel:"#efe9df",keys:"#f1ece4",keyPlate:"#c9c2b6",zabuton:["#34477a","#f4b3c8","#93b36e","#e58fae","#5b6fa6"],tuft:"#fbe6a0",rush:"#ddd3a0",rushLine:"#c2b67c",indigo:"#2f4a7a",pink:"#f4b3c8",deepPink:"#e58fae",matcha:"#93b36e",vermilion:"#d8423a",felt:"#c8323a",black:"#2a2224",gold:"#d9a935",cherry:"#c88d64",barrelWood:"#c4925e",engawa:"#b98a5e",engawaLine:"#8a6040",bamboo:"#8fb35a",bambooNode:"#6f8f42",bambooLeaf:"#5f9a44",pebbles:"#e8e2d6",ceramic:"#f1e9da",celadon:"#a9c9b0",iron:"#3a3432",pole:"#d9c38a",stone:"#9a958a",mount:"#7d8f86",scroll:"#f5eddb",ink:"#2a2624",trunk:"#6b4a3a",iris:"#7a5ec4",blossoms:["#f6b3c8","#fde3ec","#ec8fb0","#f9cddb","#e0789f"],pine:"#3f6a3e"},V1="#fff1d8",ha=.06,Ec=1.86;function G1(n,e,t){let s=Ec-.035,r=ha+.22+.045;n.add(_(e-.06,s-r+.02,.01),t.paper,{y:(s+r)/2,z:.02},"matte",!1),n.add(_(e-.06,.22,.02),t.lattice,{y:ha+.03+.22/2,z:.02},"satin",!1);for(let a of[-1,1])n.add(_(.035,Ec-ha,.035),t.lattice,{x:a*(e/2-.0175),y:(ha+Ec)/2,z:.025},"satin",!1);for(let a of[ha+.0175,ha+.22+.03,Ec-.0175])n.add(_(e,.035,.035),t.lattice,{y:a,z:.025},"satin",!1);for(let a=1;a<3;a+=1)n.add(_(.012,s-r,.012),t.lattice,{x:-e/2+e*a/3,y:(s+r)/2,z:.03},"matte",!1);for(let a=1;a<6;a+=1)n.add(_(e-.07,.012,.012),t.lattice,{y:r+(s-r)*a/6,z:.03},"matte",!1)}function f0(n,e,t,i,s){let r=Math.max(1,Math.round((t-e)/.8)),a=(t-e)/r;for(let o=0;o<r;o+=1){let l=i(e+a*(o+.5));n.within({x:l.x,z:l.z,ry:l.ry},()=>G1(n,a,s))}}function W1(n,e){let t=B.x1+.06,i=B.z1+.06;n.add(_(t-B.x0+.2,B.height,.12),e.plaster,{x:(B.x0-.2+t)/2,y:B.height/2,z:B.z0-.06}),n.add(_(.12,B.height,i-B.z0+.2),e.plaster,{x:B.x0-.06,y:B.height/2,z:(B.z0-.2+i)/2});let s=[B.x0+.05,-4.75,-2.5,2.5,4.4,B.x1-.05],r=[-2.1,-.1,2.2,B.z1-.05];for(let c of s)n.add(_(.1,B.height,.07),e.post,{x:c,y:B.height/2,z:B.z0+.035},"satin");for(let c of r)n.add(_(.07,B.height,.1),e.post,{x:B.x0+.035,y:B.height/2,z:c},"satin");n.add(ee(.05,.056,B.height,12),e.trunk,{x:-3.35,y:B.height/2,z:B.z0+.05},"satin");let a=(c,d,u,h)=>{for(let[p,g]of h)n.add(_(g-p,d,u),e.rail,{x:(p+g)/2,y:c,z:B.z0+u/2},"satin",!1)};a(.025,.05,.06,[[B.x0,t]]),a(1.895,.07,.05,[[B.x0,-4.8],[-3.3,-2.45],[2.45,t]]),a(2.57,.06,.05,[[B.x0,t]]);for(let[c,d]of[[.025,.05],[1.895,.07],[2.57,.06]])n.add(_(.05,d,i-B.z0),e.rail,{x:B.x0+.025,y:c,z:(B.z0+i)/2},"satin",!1);let o=c=>({x:c,z:B.z0,ry:0}),l=c=>({x:B.x0,z:c,ry:Ut});for(let[c,d]of[[B.x0+.1,-4.8],[-3.3,-2.55],[2.55,4.35],[4.45,B.x1-.1]])f0(n,c,d,o,e);for(let[c,d]of[[B.z0+.1,-2.15],[-2.05,-.15],[-.05,2.15],[2.25,B.z1-.1]])f0(n,c,d,l,e);for(let c of[2.335,2.525])n.add(_(4.7,.03,.04),e.rail,{y:c,z:B.z0+.03},"satin",!1);for(let c=0;c<=30;c+=1)n.add(_(.014,.17,.02),e.lattice,{x:-2.3+c*(4.6/30),y:2.43,z:B.z0+.03},"matte",!1);for(let[c,d,u,h]of[[0,B.z1-.16,B.x1-B.x0,.32],[B.x1-.16,-.16,.32,B.z1-B.z0-.32]]){n.add(_(u,.008,h),e.engawa,{x:c,y:.004,z:d},"satin",!1);let p=3;for(let g=1;g<=p;g+=1){let S=-.16+.32*g/(p+1);u>h?n.add(_(u,.002,.004),e.engawaLine,{x:c,y:.0085,z:d+S},"matte",!1):n.add(_(.004,.002,h),e.engawaLine,{x:c+S,y:.0085,z:d},"matte",!1)}}n.add(_(B.x1-B.x0-.32,.012,.03),e.hinokiEdge,{x:-.16,y:.006,z:B.z1-.335},"satin",!1),n.add(_(.03,.012,B.z1-B.z0-.32),e.hinokiEdge,{x:B.x1-.335,y:.006,z:-.16},"satin",!1)}function X1(n,e){n.add(_(1.3,2.12,.01),e.alcove,{x:-4.05,y:1.16,z:B.z0+.006},"matte",!1),n.add(_(1.4,.08,.06),e.post,{x:-4.05,y:2.22,z:B.z0+.03},"satin",!1),n.add(ee(.003,.003,.08,4),e.ink,{x:-4.05,y:2.13,z:B.z0+.016},"matte",!1),Ci(n,"x",-4.05-.25,-4.05+.25,2.08,B.z0+.02,.012,e.leg,"satin",!1,8),n.add(_(.44,1.05,.006),e.mount,{x:-4.05,y:1.55,z:B.z0+.016},"matte",!1),n.add(_(.34,.8,.006),e.scroll,{x:-4.05,y:1.56,z:B.z0+.02},"matte",!1);let i=B.z0+.024;for(let[s,r,a,o]of[[.03,1.5,.5,.35],[-.06,1.68,.22,-.7],[.08,1.36,.18,1],[-.02,1.78,.16,.2]])n.add(_(.012,a,.002),e.ink,{x:-4.05+s,y:r,z:i,rz:o},"matte",!1);for(let s=0;s<9;s+=1)n.add(ee(.014,.014,.002,5),e.blossoms[s%e.blossoms.length],{x:-4.05-.1+Tn(s,7)*.22,y:1.4+Tn(s,8)*.45,z:i+.001,rx:Ut},"matte",!1);n.add(_(.03,.03,.002),e.vermilion,{x:-4.05+.12,y:1.26,z:i},"matte",!1),Ci(n,"x",-4.05-.25,-4.05+.25,1.02,B.z0+.022,.016,e.black,"satin",!1,8);for(let s of[-1,1])n.add(ee(.02,.02,.02,8),e.gold,{x:-4.05+s*.26,y:1.02,z:B.z0+.022,rz:Ut},"metal",!1);n.add(_(.5,.02,.3,.006),e.leg,{x:-4.05,y:.01,z:B.z0+.22},"satin",!1),n.add(ee(.07,.085,.22,16),e.celadon,{x:-4.05,y:.13,z:B.z0+.22},"satin"),b0(n,-4.05,.24,B.z0+.22,.8,e)}function b0(n,e,t,i,s,r){let a=[[e,t,i],[e-.08*s,t+.4*s,i-.02],[e-.22*s,t+.62*s,i+.03]];for(let l=0;l+1<a.length;l+=1)Pi(n,a[l],a[l+1],.012*s,.008*s,r.trunk,"matte",!1,6);Pi(n,[e,t,i],[e+.16*s,t+.24*s,i+.04],.009*s,.006*s,r.trunk,"matte",!1,6);let o=0;for(let[l,c]of[[a[0],a[1]],[a[1],a[2]]])for(let d=1;d<=4;d+=1){let u=d/4.5,h=[l[0]+(c[0]-l[0])*u,l[1]+(c[1]-l[1])*u,l[2]+(c[2]-l[2])*u];n.add(Mt(.035*s),r.blossoms[o%r.blossoms.length],{x:h[0]+(Tn(o,9)-.5)*.06,y:h[1],z:h[2]+(Tn(o,10)-.5)*.06},"matte",!1),o+=1}n.add(Mt(.035*s),r.blossoms[2],{x:e+.16*s,y:t+.25*s,z:i+.04},"matte",!1),Pi(n,[e+.03,t,i+.02],[e+.05,t+.3*s,i+.03],.005,.004,r.bambooLeaf,"matte",!1,5);for(let l=0;l<3;l+=1){let c=l/3*un;n.add(Mt(.022*s),r.iris,{x:e+.05+Math.cos(c)*.02,y:t+.32*s,z:i+.03+Math.sin(c)*.02,sy:1.4},"matte",!1)}for(let[l,c]of[[.01,.12],[.06,-.18]])n.add(_(.012,.32*s,.026),r.bambooLeaf,{x:e+l,y:t+.15*s,z:i-.02,rz:c},"matte",!1)}function M0(n,e,t,i,s,r){n.within({x:e,y:t,z:i,sx:s,sy:s,sz:s},()=>{for(let a of[-1,1])for(let o of[-1,1])n.add(_(.025,.72,.025),r.leg,{x:a*.12,y:.36,z:o*.12},"satin",!1);n.add(_(.22,.46,.22),V1,{y:.45},"glow",!1);for(let a of[.22,.45,.68])for(let o of[-1,1])n.add(_(.25,.018,.018),r.leg,{y:a,z:o*.115},"satin",!1),n.add(_(.018,.018,.25),r.leg,{x:o*.115,y:a},"satin",!1)})}function q1(n,e,t,i){let s=ni;n.add(_(.46,.045,.44,.015),i.chairWood,{x:e,y:.28,z:s},"satin"),n.add(_(.42,.03,.42,.015),i.zabuton[t%i.zabuton.length],{x:e,y:.3175,z:s+.01},"matte"),n.add(Oe(.012,6,4),i.tuft,{x:e,y:.334,z:s+.01},"matte",!1);for(let o of[-1,1]){for(let l of[-1,1])n.add(_(.04,.26,.04),i.chairWood,{x:e+o*.19,y:.13,z:s+l*.17},"satin");n.add(_(.02,.02,.34),i.chairWood,{x:e+o*.19,y:.08,z:s},"satin",!1),n.add(_(.04,.6,.04),i.chairWood,{x:e+o*.2,y:.6,z:s-.2,rx:-.06},"satin")}n.add(_(.12,.46,.016),i.chairWood,{x:e,y:.6,z:s-.215,rx:-.06},"satin",!1),n.add(ee(.025,.025,.004,5),i.deepPink,{x:e,y:.7,z:s-.205,rx:Ut-.06},"matte",!1);let r=.5,a=Math.asin(.2/r);n.within({x:e,y:.86,z:s-.214+r*Math.cos(a)},()=>{n.add(Pt(r,.022,a*2,6,12),i.chairWood,{rz:Ut-a,rx:-Ut},"satin")})}function Y1(n,e){for(let t=0;t<sa;t+=1){let{x:i,z:s}=cs(t),r=qn.width+(t===0?.2:0),a=qn.depth;n.add(_(r,.04,a,.012),e.hinoki,{x:i,y:Tt-.02,z:s},"satin"),n.add(_(r-.04,.03,a-.04),e.hinokiEdge,{x:i,y:Tt-.055,z:s},"satin",!1);for(let d of[-1,1]){for(let u of[-1,1])n.add(_(.05,.6,.05),e.leg,{x:i+d*(r/2-.07),y:.3,z:s+u*(a/2-.07)},"satin");n.add(_(.03,.03,a-.14),e.leg,{x:i+d*(r/2-.07),y:.12,z:s},"satin",!1)}let o=s+a/2-.07,l=r-.19;n.add(_(l,.22,.008),e.paper,{x:i,y:.46,z:o},"matte",!1);for(let d=0;d<=6;d+=1)n.add(_(.012,.22,.014),e.leg,{x:i-l/2+l*d/6,y:.46,z:o+.006},"matte",!1);for(let d of[.355,.46,.565])n.add(_(l,.012,.014),e.leg,{x:i,y:d,z:o+.006},"matte",!1);n.add(_(.22,.014,.14,.006),e.chairWood,{x:i,y:Tt+.007,z:s+.2},"satin"),n.add(_(.04,.16,.03),e.chairWood,{x:i,y:.76,z:s+.22},"satin"),n.add(_(.64,.4,.035,.014),e.bezel,{x:i,y:1,z:s+.2},"satin"),n.add(_(.38,.018,.13,.006),e.keys,{x:i,y:Tt+.009,z:s-.12},"satin"),n.add(_(.34,.006,.1),e.keyPlate,{x:i,y:Tt+.02,z:s-.12},"matte",!1),n.add(_(.06,.024,.09,.011),e.keys,{x:i+.29,y:Tt+.012,z:s-.12},"satin",!1);let c=t%3;if(t===0)M0(n,i-.55,Tt,s+.12,.42,e);else if(c===0)n.add(ee(.06,.06,.01,16),e.leg,{x:i-.38,y:Tt+.005,z:s-.05},"satin",!1),n.add(ee(.035,.03,.08,14),e.celadon,{x:i-.38,y:Tt+.05,z:s-.05},"satin",!1);else if(c===1){n.add(_(.18,.05,.11,.01),e.indigo,{x:i-.4,y:Tt+.025,z:s+.05},"satin",!1),Pi(n,[i-.42,Tt+.05,s+.05],[i-.36,Tt+.13,s+.04],.012,.008,e.trunk,"matte",!1,6),Pi(n,[i-.36,Tt+.13,s+.04],[i-.45,Tt+.18,s+.06],.008,.006,e.trunk,"matte",!1,6);for(let[d,u,h]of[[-.45,.19,.045],[-.35,.15,.04],[-.41,.23,.035]])n.add(Mt(h),e.pine,{x:i+d,y:Tt+u,z:s+.05,sy:.45},"matte",!1)}else{n.add(_(.2,.002,.28),e.scroll,{x:i-.36,y:Tt+.001,z:s-.05,ry:.15},"matte",!1);for(let[d,u]of[[-.06,.12],[.02,.16],[.08,.08]])n.add(_(.012,.002,u),e.ink,{x:i-.36+d*.4,y:Tt+.0025,z:s-.05+d,ry:.15},"matte",!1);n.add(_(.08,.02,.13,.006),e.black,{x:i-.54,y:Tt+.01,z:s+.08},"satin",!1),n.add(ee(.005,.005,.16,6),e.pole,{x:i-.22,y:Tt+.008,z:s+.1,rz:Ut,ry:.4},"satin",!1)}q1(n,i,t,e)}}function Z1(n,e){n.add(ee(1.3,1.3,.01,48),e.rush,{x:Ee.x,y:.005,z:Ee.z},"matte",!1);for(let t=0;t<8;t+=1)nn(n,Ee.x,.0105,Ee.z,.25+t*.12,.003,e.rushLine,"matte",.4);nn(n,Ee.x,.011,Ee.z,1.25,.035,e.indigo),nn(n,Ee.x,.012,Ee.z,1.16,.012,e.pink),n.add(ee(.82,.82,.04,48),e.cherry,{x:Ee.x,y:Hs-.02,z:Ee.z},"satin"),n.add(Pt(.82,.022,un,8,48),e.black,{x:Ee.x,y:Hs-.02,z:Ee.z,rx:Ut},"satin"),nn(n,Ee.x,Hs+.001,Ee.z,.7,.004,e.gold,"metal",.4),nn(n,Ee.x,Hs-.07,Ee.z,.5,.03,e.black,"satin",1);for(let t=0;t<4;t+=1){let i=t/4*un+Math.PI/4;n.within({x:Ee.x+Math.cos(i)*.52,y:.3,z:Ee.z+Math.sin(i)*.52,ry:-i},()=>{n.add(_(.05,.6,.05,.01),e.black,{rz:.1},"satin")})}for(let[t,i]of ds.entries()){let s=Math.atan2(i.z-Ee.z,i.x-Ee.x);n.add(ee(.17,.17,.27,16),e.barrelWood,{x:i.x,y:.135,z:i.z},"satin");for(let r of[.03,.24])nn(n,i.x,r,i.z,.172,.01,e.black,"satin",1);n.add(_(.38,.05,.38,.022),e.zabuton[t%e.zabuton.length],{x:i.x,y:.295,z:i.z,ry:-s},"matte"),n.add(Oe(.012,6,4),e.tuft,{x:i.x,y:.321,z:i.z},"matte",!1)}}function $1(n,e){let{x0:t,x1:i,z0:s,z1:r}=Kt,a=(t+i)/2,o=(s+r)/2,l=i-t,c=r-s;for(let g of[t+.07,i-.07])for(let S of[s+.08,r-.08])n.add(_(.05,.27,.05),e.leg,{x:g,y:.135,z:S},"satin");for(let g of[s+.08,r-.08])n.add(_(l-.14,.03,.03),e.leg,{x:a,y:.08,z:g},"satin",!1);n.add(_(l,.035,c,.012),e.chairWood,{x:a,y:.287,z:o},"satin"),n.add(_(l+.02,.012,c+.02),e.felt,{x:a,y:.31,z:o},"matte"),n.add(_(.012,.15,c+.02),e.felt,{x:i+.016,y:.24,z:o},"matte",!1);for(let g of[s-.016,r+.016])n.add(_(l+.02,.15,.012),e.felt,{x:a,y:.24,z:g},"matte",!1);for(let[g,S]of rh.entries())n.add(_(.42,.03,.42,.015),g?e.pink:e.matcha,{x:i-.25,y:.331,z:S.z},"matte"),n.add(Oe(.012,6,4),e.tuft,{x:i-.25,y:.347,z:S.z},"matte",!1);let d={x:-5.4,z:4.3},u={radius:.58,height:.2,base:1.96};n.add(_(.18,.1,.18,.02),e.stone,{x:d.x,y:.05,z:d.z},"matte"),n.add(ee(.016,.016,2.1,8),e.pole,{x:d.x,y:1.1,z:d.z},"satin"),n.add(yn(u.radius,u.height,24),e.vermilion,{x:d.x,y:u.base+u.height/2,z:d.z},"satin"),nn(n,d.x,u.base,d.z,u.radius,.008,e.black,"satin",1),nn(n,d.x,u.base+u.height*(1-.3/u.radius)+.004,d.z,.3,.01,"#fbf3ea","matte",1);let h=Math.hypot(u.radius,u.height),p=Math.atan2(u.height,u.radius);for(let g=0;g<16;g+=1){let S=g/16*un;n.within({x:d.x,z:d.z,ry:-S},()=>{n.add(_(h,.006,.006),"#8a2a22",{x:u.radius/2,y:u.base+u.height/2+.004,rz:-p},"matte",!1)})}n.add(Oe(.03,10,8),e.black,{x:d.x,y:u.base+u.height+.01,z:d.z},"satin",!1),M0(n,-5.64,0,2.1,1,e)}function K1(n,e){let t=(xt.x0+xt.x1)/2,i=(xt.z0+xt.z1)/2,s=xt.x1-xt.x0,r=xt.z1-xt.z0,a=xt.z0-.004;n.add(_(s,.82,r,.012),e.leg,{x:t,y:.41,z:i});for(let c=0;c<3;c+=1){let d=(c-1)*(s/3);n.add(_(s/3-.04,.17,.012),e.chairWood,{x:t+d,y:.7,z:a},"satin",!1),n.add(_(.1,.016,.016),e.iron,{x:t+d,y:.7,z:a-.01},"metal",!1)}for(let c of[-1,1]){let d=c*(s/4),u=s/2-.04;n.add(_(u,.5,.01),e.paper,{x:t+d,y:.33,z:a},"matte",!1);for(let h of[.085,.33,.575])n.add(_(u,.016,.014),e.chairWood,{x:t+d,y:h,z:a-.006},"satin",!1);for(let h=0;h<=4;h+=1)n.add(_(.014,.5,.014),e.chairWood,{x:t+d-u/2+u*h/4,y:.33,z:a-.006},"satin",!1);n.add(ee(.016,.016,.006,10),e.black,{x:t+d-c*(u/2-.06),y:.33,z:a-.014,rx:Ut},"satin",!1)}n.add(_(s+.06,.04,r+.06,.012),e.hinoki,{x:t,y:.84,z:i},"satin");let o=.86,l=t-.42;nn(n,l,o+.01,i,.07,.008,e.iron,"metal",1),n.add(Oe(.1,16,10),e.iron,{x:l,y:o+.09,z:i,sy:.8},"metal"),n.add(ee(.04,.045,.02,14),e.iron,{x:l,y:o+.17,z:i},"metal",!1),n.add(Oe(.014,8,6),e.iron,{x:l,y:o+.188,z:i},"metal",!1),n.add(ee(.011,.018,.09,8),e.iron,{x:l-.11,y:o+.11,z:i,rz:.9},"metal",!1),n.add(Pt(.085,.008,Math.PI,6,14),e.iron,{x:l,y:o+.13,z:i,ry:Ut},"metal",!1),n.add(ee(.04,.04,.06,16),e.black,{x:t-.17,y:o+.03,z:i-.04},"satin",!1),n.add(Oe(.04,14,8),e.black,{x:t-.17,y:o+.06,z:i-.04,sy:.35},"satin",!1),nn(n,t-.17,o+.04,i-.04,.041,.003,e.gold,"metal",1),n.add(ee(.012,.012,.045,8),e.pole,{x:t-.05,y:o+.0225,z:i+.08},"satin",!1),n.add(ee(.03,.012,.055,12),e.pole,{x:t-.05,y:o+.072,z:i+.08},"matte",!1);for(let[c,d]of[[.1,e.celadon],[.22,e.pink]])n.add(ee(.035,.03,.08,14),d,{x:t+c,y:o+.04,z:i-.05},"satin",!1);n.add(ee(.11,.09,.015,20),e.ceramic,{x:t+.43,y:o+.008,z:i+.02},"satin",!1);for(let[c,d,u]of[[-.04,-.02,e.pink],[.04,-.01,"#fbf6ee"],[0,.05,e.deepPink]])n.add(Oe(.032,10,8),u,{x:t+.43+c,y:o+.04,z:i+.02+d,sy:.8},"satin",!1)}function J1(n,e){let{x:t,z:i}=Pn;n.add(_(.42,.18,.42,.015),e.leg,{x:t,y:.09,z:i},"satin"),n.add(Oe(.2,18,12),e.indigo,{x:t,y:.41,z:i,sy:1.15},"satin"),nn(n,t,.43,i,.2,.012,e.ceramic,"satin",1),nn(n,t,.33,i,.19,.006,e.ceramic,"satin",1),n.add(ee(.13,.15,.08,18),e.indigo,{x:t,y:.66,z:i},"satin",!1),n.add(ee(.16,.16,.02,20),e.black,{x:t,y:.705,z:i},"satin",!1),nn(n,t,.718,i,.03,.006,e.gold,"metal",1),n.add(ee(.007,.007,.4,6),e.pole,{x:t+.02,y:.725,z:i+.05,rz:Ut,ry:.15},"satin",!1),n.add(ee(.035,.035,.05,12),e.pole,{x:t-.2,y:.74,z:i+.08},"satin",!1)}function p0(n,e,t,i,s){n.add(_(.42,.3,.42,.015),s.leg,{x:e,y:.15,z:t},"satin"),n.add(_(.44,.03,.44,.01),s.black,{x:e,y:.3,z:t},"satin",!1),n.add(_(.37,.012,.37),s.pebbles,{x:e,y:.31,z:t},"matte",!1),[[-.08,-.06],[.07,-.09],[.1,.06],[-.05,.09],[0,0]].forEach(([a,o],l)=>{let c=(i?1.9:1.3)+Tn(l,11)*.45,d=(Tn(l,12)-.5)*.08,u=[e+a,.31,t+o],h=[e+a+d*c,.31+c,t+o+d*.5*c];Pi(n,u,h,.024,.018,s.bamboo,"satin",!0,8);for(let p=.32;p<c-.05;p+=.32){let g=p/c;nn(n,u[0]+(h[0]-u[0])*g,u[1]+p,u[2]+(h[2]-u[2])*g,.022,.005,s.bambooNode,"satin",1)}for(let p=0;p<5;p+=1){let g=.62+p*.08,S=Tn(l*5+p,13)*un;n.add(Mt(.05),s.bambooLeaf,{x:u[0]+(h[0]-u[0])*g+Math.cos(S)*.09,y:u[1]+c*g,z:u[2]+(h[2]-u[2])*g+Math.sin(S)*.09,ry:-S,sx:2.6,sy:.25,sz:.7,rz:-.3},"matte",!1)}})}function j1(n,e){let[t,i,s,r]=ra;if(t&&p0(n,t.x,t.z,!0,e),r&&p0(n,r.x,r.z,!1,e),i){let{x:a,z:o}=i;n.add(ee(.22,.17,.34,18),e.indigo,{x:a,y:.17,z:o},"satin"),nn(n,a,.34,o,.215,.018,e.ceramic,"satin",1),n.add(ee(.2,.2,.02,16),"#4a3424",{x:a,y:.32,z:o},"matte",!1);let l=[[a,.32,o],[a-.06,.85,o+.02],[a+.05,1.22,o-.02]];Pi(n,l[0],l[1],.05,.035,e.trunk,"matte",!0,8),Pi(n,l[1],l[2],.035,.025,e.trunk,"matte",!0,8);for(let[c,d]of[[.4,.32],[2.4,.3],[4.3,.28]])Pi(n,[a-.02,1,o],[a+Math.cos(c)*d,1.25,o+Math.sin(c)*d],.016,.008,e.trunk,"matte",!1,6);for(let c=0;c<18;c+=1){let d=Tn(c,14)*un,u=Tn(c,15)*.3;n.add(Mt(.08+Tn(c,16)*.05),e.blossoms[c%e.blossoms.length],{x:a+Math.cos(d)*u,y:1.16+Tn(c,17)*.32,z:o+Math.sin(d)*u,ry:d},"matte")}}if(s){let{x:a,z:o}=s;n.add(_(.46,.1,.32,.015),e.black,{x:a,y:.05,z:o},"satin"),n.add(ee(.17,.14,.07,20),e.celadon,{x:a,y:.135,z:o},"satin"),n.add(ee(.155,.155,.004,18),"#9fc6d6",{x:a,y:.166,z:o},"glass",!1),b0(n,a,.17,o,1.1,e)}}function Q1(n,e){let t=(nt.z0+nt.z1)/2,i=nt.z1-nt.z0,s=nt.x+.0365;n.add(_(.03,1.06,i+.06),e.post,{x:nt.x+.005,y:1.45,z:t},"satin",!1),n.add(_(.02,1,i),e.paper,{x:nt.x+.025,y:1.45,z:t},"matte",!1);for(let r of[1.97,.93])n.add(_(.045,.04,i+.08),e.post,{x:nt.x+.035,y:r,z:t},"satin",!1);for(let r of[nt.z0-.02,nt.z1+.02])n.add(_(.045,1.08,.04),e.post,{x:nt.x+.035,y:1.45,z:r},"satin",!1);for(let[r,a,o,l]of[[.62,1.84,.12,.1],[.58,1.8,.08,1.2],[.66,1.76,.1,-.5],[.5,1.83,.14,.05],[.47,1.78,.07,1.3]])n.add(_(.002,o,.014),e.ink,{x:s,y:a,z:t+r,rx:l},"matte",!1);n.add(_(.002,.04,.04),e.vermilion,{x:s,y:1.66,z:t+.6},"matte",!1),n.add(_(.08,.025,i,.008),e.post,{x:nt.x+.075,y:.905,z:t},"satin",!1);for(let r of[-.4,-.3])n.add(ee(.006,.006,.14,6),e.pole,{x:nt.x+.08,y:.925,z:t+r,rx:Ut},"satin",!1),n.add(yn(.008,.03,6),e.ink,{x:nt.x+.08,y:.925,z:t+r-.085,rx:-Ut},"matte",!1);n.add(_(.06,.02,.1,.006),e.black,{x:nt.x+.08,y:.928,z:t+.35},"satin",!1)}function S0(n,e){let t=g0(H1,e);W1(n,t),X1(n,t),Y1(n,t),Q1(n,t),Z1(n,t),$1(n,t),K1(n,t),J1(n,t),j1(n,t)}function E0(n,e){let t=e?["#5e5a3a","#56522f"]:["#d8d09a","#ccc387"];n.fillStyle=e?"#2a281a":"#8a8050",n.fillRect(0,0,512,512);let i=(s,r,a,o,l)=>{let c=a>o;n.fillStyle=t[l],n.fillRect(s+1,r+1,a-2,o-2);let d=c?o:a;for(let u=10;u<d-10;u+=4)n.fillStyle=u%12===2?e?"rgba(255,255,255,0.035)":"rgba(255,255,230,0.22)":e?"rgba(0,0,0,0.12)":"rgba(110,100,40,0.13)",c?n.fillRect(s+2,r+u,a-4,1):n.fillRect(s+u,r+2,1,o-4);for(let u of[1,d-8])n.fillStyle=e?"#1e2338":"#34416a",c?n.fillRect(s+1,r+u,a-2,7):n.fillRect(s+u,r+1,7,o-2),n.fillStyle=e?"#3a4466":"#7484b0",c?n.fillRect(s+1,r+u+3,a-2,1):n.fillRect(s+u+3,r+1,1,o-2)};for(let s=0;s<2;s+=1)for(let r=0;r<2;r+=1){let a=r*256,o=s*256;(s+r)%2===0?(i(a,o,256,128,0),i(a,o+128,256,128,1)):(i(a,o,128,256,1),i(a+128,o,128,256,0))}}var ev=new Set(["forest","sakura","spring","midautumn","halloween","christmas"]);function wh(n){return n&&ev.has(n)?n:null}var tv={forest:{light:{wall:"#f1f3e6",wallLow:"#a9bf8b",trim:"#8a6a48",skirt:"#e3e0cf",sky:"#bfe1f2",frame:"#7b5b3d",deskTop:"#cfa57a",deskFrame:"#73825f",chair:"#3f6a4a",seat:"#d29a3e",wood:"#8a5f3c",woodLight:"#a97a4e",sofa:"#3f6e4c",cushion:"#e2a93f",rug:"#dccda4",rugEdge:"#a8743a",rugLounge:"#c4744a",pot:"#b9643f",leaf:"#2f6e3e",leafLight:"#7fb35a",counter:"#7b5b3d",top:"#ece0c4",lampShade:"#ffe6a8"},dark:{wall:"#334038",wallLow:"#3f5643",trim:"#5c4632",skirt:"#2a2620",sky:"#15233c",frame:"#4d3a28",deskTop:"#7d5d40",deskFrame:"#2e3a2c",chair:"#2f4d37",seat:"#93692c",wood:"#5a3e28",woodLight:"#6f4e33",sofa:"#2f5239",cushion:"#a87a2c",rug:"#4c4532",rugEdge:"#6a5228",rugLounge:"#6e3e28",pot:"#8a4a30",leaf:"#3f7d4a",leafLight:"#62a05a",counter:"#4d3a28",top:"#6b5c46",lampShade:"#ffd68a"}},sakura:{light:{wall:"#fcf4ee",wallLow:"#f3c3d2",trim:"#b7845d",skirt:"#efe2d8",sky:"#c4e4fb",frame:"#a9744e",deskTop:"#ecd8bc",deskFrame:"#7c86a6",chair:"#3b4c7e",seat:"#5b6fa6",wood:"#a9744e",woodLight:"#c99a70",sofa:"#93b36e",cushion:"#f4b3c8",rug:"#f6d5df",rugEdge:"#e58fae",rugLounge:"#dcd2a0",pot:"#34507e",leaf:"#f19aba",leafLight:"#8cc06a",counter:"#a9744e",top:"#f8ede4",lampShade:"#ffe2ea"},dark:{wall:"#41363f",wallLow:"#6b4459",trim:"#6e4a34",skirt:"#2c2428",sky:"#1c2452",frame:"#5c3d2b",deskTop:"#7d6450",deskFrame:"#3c4260",chair:"#2b3766",seat:"#3d4c80",wood:"#5c3d2b",woodLight:"#6e4a34",sofa:"#4f6c3f",cushion:"#a8607f",rug:"#523845",rugEdge:"#8a4f68",rugLounge:"#4c4832",pot:"#2a3a64",leaf:"#e08aab",leafLight:"#5f904a",counter:"#5c3d2b",top:"#6e5c50",lampShade:"#ffc8da"}},spring:{light:{wallLow:"#c9473c",rugLounge:"#d4473d",cushion:"#e3b24f",rug:"#f0d2c4"},dark:{wallLow:"#6e2622",rugLounge:"#7a2a24",cushion:"#a9802f",rug:"#4a2a26"}},midautumn:{light:{sky:"#26315f",wallLow:"#d9d5ea",rugLounge:"#d8d3ea"},dark:{sky:"#121a3a",wallLow:"#3b3a56",rugLounge:"#33324c"}},halloween:{light:{sky:"#4a3270",wallLow:"#ddd0e6",rugLounge:"#e7c49a",cushion:"#e8892f"},dark:{sky:"#22163a",wallLow:"#3a2d47",rugLounge:"#5a3a24",cushion:"#a85a22"}},christmas:{light:{wallLow:"#3d7553",rugLounge:"#c23b3e",cushion:"#c23b3e",sky:"#d6e4ef"},dark:{wallLow:"#24452f",rugLounge:"#6e2426",cushion:"#7c2a2c"}}};function R0(n,e,t){return e?{...n,...tv[e][t?"dark":"light"]}:n}var nv=new Set;function C0(n){return n==="forest"||n==="sakura"?m0:nv}function P0(n,e,t){if(e==="forest")v0(n,t);else if(e==="sakura")E0(n,t);else return!1;return!0}function Th(n){return n==="midautumn"||n==="halloween"}function jt(n,e){let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}var ua="#d9a935",Cc=[-2.9,2.9],Ii=.636,lo=B.z0+.078,co=1.06,w0=.945;function Ah(n,e,t,i,s=ua,r=i?ua:"#c81e1e"){let a=B.z0+.34;n.add(_(.03,.03,.36),"#5b4636",{x:e,y:2.42,z:B.z0+.18},"satin",!1),n.add(ee(.006,.006,.2,5),"#3b2f26",{x:e,y:2.31,z:a},"matte",!1),i?n.add(Oe(.15,14,10),t,{x:e,y:2.05,z:a},"glow",!1):n.add(Oe(.17,14,10),t,{x:e,y:2.03,z:a,sx:1.05,sy:.82,sz:1.05},"glow",!1);for(let o of[2.19,1.88])n.add(ee(.07,.07,.035,14),s,{x:e,y:o,z:a},"metal",!1);n.add(ee(.008,.03,.18,6),r,{x:e,y:1.77,z:a},"matte",!1)}function I0(n,e){let t=0,i=(s,r,a)=>{let o=Math.max(1,Math.round((r-s)/1.6)),l=(r-s)/o;for(let c=0;c<o;c+=1)for(let d=c===0?0:1;d<=7;d+=1){let u=d/7;n.add(Oe(.028,8,6),e[t%e.length],a(s+(c+u)*l,Math.sin(u*Math.PI)*.16),"glow",!1),t+=1}};i(B.x0+.2,B.x1-.2,(s,r)=>({x:s,y:2.47-r,z:B.z0+.06})),i(B.z0+.3,B.z1-.2,(s,r)=>({x:B.x0+.06,y:2.47-r,z:s}))}function z0(n,e,t){let i=B.z0+.072;n.add(ee(.26,.26,.01,32),e,{x:1.55,y:1.9,z:i,rx:Math.PI/2},"glow",!1);for(let[s,r,a]of[[-.08,.06,.06],[.09,-.05,.045],[.02,-.12,.03]])n.add(ee(a,a,.01,14),t,{x:1.55+s,y:1.9+r,z:i+.004,rx:Math.PI/2},"glow",!1)}function Rh(n){n.add(ee(.2,.17,.02,24),"#fbfaf6",{x:Ee.x,y:Ii+.01,z:Ee.z},"satin",!1)}function Sh(n,e,t,i,s,r,a,o){n.add(Oe(.048,10,8),s,{x:e,y:t+.05,z:i,sx:1.35,sy:.9,sz:.9},"satin",!1),n.add(Oe(.04,10,8),r,{x:e+a*.018,y:t+.04,z:i+.012,sx:1.1},"satin",!1),n.add(Oe(.032,10,8),s,{x:e+a*.052,y:t+.092,z:i},"satin",!1),n.add(yn(.009,.028,6),"#3a2f28",{x:e+a*.092,y:t+.09,z:i,rz:-a*Math.PI/2},"matte",!1),n.add(_(.07,.012,.034),s,{x:e-a*.075,y:t+.062,z:i,rz:a*.45},"satin",!1),o&&n.add(Oe(.011,8,6),o,{x:e+a*.066,y:t+.1,z:i+.024},"matte",!1),n.add(Oe(.006,6,4),"#1a1614",{x:e+a*.068,y:t+.1,z:i+.03},"matte",!1)}function L0(n,e){n.add(_(4.3,.07,.001),e,{y:co+.035,z:lo-5e-4},"glow",!1)}function Eh(n,e,t,i,s){n.add(yn(t,i,16),s,{x:e,y:co+.04+i/2,z:lo-.0015,sz:.001/t},"glow",!1)}var oo=["#3f7d4a","#6aa865","#4f8a5b","#86b96f","#356f42"],Tc=["#f6f1e4","#f2c94c","#a07ad6","#e8735a"],iv=["#e0913a","#c8553a"];function sv(n,e,t,i,s,r){if(n.add(ee(i*.32,i*.42,i*1.1,8),"#efe6d2",{x:e,y:i*.55,z:t},"matte",!1),n.add(Oe(i,12,8),s,{x:e,y:i*1.12,z:t,sy:.6},"satin",!1),!!r){for(let a=0;a<5;a+=1){let o=a/5*Math.PI*2+.4;n.add(Oe(i*.16,6,4),"#fbf6ee",{x:e+Math.cos(o)*i*.62,y:i*1.36,z:t+Math.sin(o)*i*.62},"matte",!1)}n.add(Oe(i*.18,6,4),"#fbf6ee",{x:e,y:i*1.7,z:t},"matte",!1)}}function rv(n,e){let t=0,i=(o,l,c,d)=>{for(let u=0;u<=l;u+=.13){let h=1.1-u/Math.max(l,.01)*.4,p=jt(t,13)>.9?iv[t%2]:oo[t%oo.length],g=d(u);n.add(Mt(.07),p,{...g,sx:h,sy:h,sz:h*.6,ry:o},"matte",!1),t%4===2&&n.add(Mt(.034),Tc[(t>>2)%Tc.length],{x:g.x+c.x,y:g.y-.03,z:g.z+c.z},"matte",!1),t+=1}},s=0;for(let o=B.x0+.25;o<B.x1-.1;o+=.42,s+=1){let l=.14+jt(s,1)*(Math.abs(o)>4.7?.7:.34);i(s,l,{x:0,z:.05},c=>({x:o+Math.sin(c*9+s)*.03,y:2.5-c,z:B.z0+.07}))}for(let o=B.z0+.4;o<B.z1-.2;o+=.48,s+=1){let l=.14+jt(s,1)*.34;i(s,l,{x:.05,z:0},c=>({x:B.x0+.07,y:2.5-c,z:o+Math.sin(c*9+s)*.03}))}for(let[o,l]of[[-2.75,B.z0+.28],[2.75,B.z0+.28],[B.x0+.3,2.12]]){for(let c=0;c<6;c+=1){let d=c/6*Math.PI*2;n.add(Mt(.07),oo[c%oo.length],{x:o+Math.cos(d)*.13,y:.1+c%2*.06,z:l+Math.sin(d)*.1,sx:1.6,sy:.7,sz:1.2,ry:d},"matte",!1)}n.add(Mt(.07),oo[1],{x:o,y:.2,z:l,sx:1.3,sy:1.1,sz:1.3},"matte",!1)}let r=e?"#b8392f":"#d6453b",a=e?"#7d5230":"#a0673a";for(let[o,l,c,d,u]of[[-2.42,B.z0+.3,.075,r,!0],[-2.3,B.z0+.42,.05,r,!0],[3.05,B.z0+.32,.065,a,!1],[3.15,B.z0+.22,.045,a,!1],[B.x0+.32,1.85,.06,r,!0],[5.6,-.7,.07,a,!1],[5.5,-.55,.05,r,!0],[-1.15,4.32,.05,a,!1]])sv(n,o,l,c,d,u);for(let[o,l,c]of[[-1.35,4.28,1],[-1.62,4.36,.7]])n.add(Oe(.13*c,10,8),e?"#5d6560":"#a3aaa2",{x:o,y:.05*c,z:l,sy:.55},"satin",!1),n.add(Oe(.11*c,10,8),e?"#3f6a3e":"#7fae5c",{x:o+.01,y:.085*c,z:l,sx:.95,sy:.32,sz:.9},"matte",!1);n.add(ee(.065,.055,.15,14),e?"#7fb6d6":"#cfe8f4",{x:Ee.x,y:Ii+.075,z:Ee.z},"glass",!1);for(let o=0;o<7;o+=1){let l=o/7*Math.PI*2,c=.18+jt(o,14)*.15,d=.2+jt(o,15)*.08,u=Ee.x+Math.cos(l)*Math.sin(c)*d,h=Ee.z+Math.sin(l)*Math.sin(c)*d;n.add(ee(.004,.004,d,4),"#4f8a4a",{x:(Ee.x+u)/2,y:Ii+.08+d/2,z:(Ee.z+h)/2,rx:Math.sin(l)*c,rz:-Math.cos(l)*c},"matte",!1),n.add(Mt(.032),Tc[o%Tc.length],{x:u,y:Ii+.08+d,z:h},"matte",!1)}Eh(n,-1,1,.3,e?"#1f3a35":"#a9d2c0"),Eh(n,1.1,.95,.24,e?"#1f3a35":"#a9d2c0"),L0(n,e?"#1b2e22":"#8fc07f");for(let o=0;o<11;o+=1){let l=-1.9+o*.38+(jt(o,16)-.5)*.12,c=.28+jt(o,17)*.32,d=o%3!==1,u=e?d?"#1d3627":"#24402f":d?"#4f8f5a":"#79ad74",h=c*.34;n.add(yn(h,c,6),u,{x:l,y:co+.05+c/2,z:lo+(d?.003:.0015),sz:.002/h},"glow",!1)}if(Sh(n,-.3,w0,B.z0+.1,"#3f7fcf","#f2c84b",1),Sh(n,.32,w0,B.z0+.1,"#8a6a4a","#e2643a",-1),e)for(let o=0;o<20;o+=1){let l=B.x0+.5+jt(o,18)*(B.x1-B.x0-1.2),c=B.z0+.4+jt(o,19)*(B.z1-B.z0-.9);n.add(Oe(.018,6,4),o%3?"#e8f58a":"#ffd86b",{x:l,y:1.35+jt(o,20)*.95,z:c},"glow",!1)}}var Ac=["#f6b3c8","#fde3ec","#ec8fb0","#f9cddb","#fff7fa","#e0789f"],T0=["#c9b2ec","#a98ad8","#e2d4f6"],A0="#d8423a";function av(n,e){let t=[[-2.65,2.42],[-1.75,2.35],[-.85,2.45],[.15,2.37],[1.05,2.47],[1.95,2.39],[2.7,2.45]],i=B.z0+.13,s=0,r=(l,c,d)=>{for(let u=0;u<d;u+=1){let h=jt(s,2)*Math.PI*2,p=.04+jt(s,3)*.08,g={x:l+Math.cos(h)*p,y:c+Math.sin(h)*p,z:i+(jt(s,4)-.5)*.06};s%6===5?n.add(Mt(.05),"#8cc06a",{...g,sx:1.3,sy:.7,sz:.5,rz:h},"matte",!1):n.add(Mt(.06),Ac[s%Ac.length],g,"matte",!1),s+=1}};for(let l=0;l+1<t.length;l+=1){let[c,d]=t[l],[u,h]=t[l+1],p=Math.hypot(u-c,h-d);n.add(ee(.02,.028,p,6),"#6b4a3a",{x:(c+u)/2,y:(d+h)/2,z:i,rz:Math.atan2(h-d,u-c)-Math.PI/2},"matte",!1);let g=.18+jt(l,5)*.16;n.add(ee(.008,.012,g,5),"#6b4a3a",{x:c+.04,y:d-g/2,z:i,rz:.25},"matte",!1),r(c+.04-Math.sin(.25)*g/2,d-g,4),r(c,d,5),r((c+u)/2,(d+h)/2,4)}r(t[t.length-1][0],t[t.length-1][1],5),Sh(n,.42,2.41,i+.02,"#9aa23a","#d9d27a",-1,"#ffffff");for(let l=0;l<64;l+=1){let c=B.x0+.3+jt(l,6)*(B.x1-B.x0-.6),d=B.z0+.3+jt(l,7)*(B.z1-B.z0-.6);n.add(_(.08,.004,.055),Ac[l%Ac.length],{x:c,y:.02,z:d,ry:jt(l,8)*Math.PI},"matte",!1)}for(let[l,c,d,u]of[[-.9,.9,.36,!1],[.55,1.1,.46,!0],[1.7,.42,.24,!1]])Eh(n,l,c,d,e?u?"#262d5c":"#2c3466":u?"#c3cdf0":"#a9b8e6");L0(n,e?"#24331f":"#b5d993");for(let[l,c]of[[-1.75,1],[1.6,.8],[-.15,.55]]){n.add(_(.05*c,.32*c,.001),e?"#3a2a24":"#7a5240",{x:l,y:co+.06+.16*c,z:lo+.0015},"glow",!1);for(let[d,u,h,p]of[[0,.42,.2,!1],[-.17,.34,.14,!0],[.18,.33,.15,!0],[.05,.55,.13,!1]]){let g=e?p?"#8f4f6c":"#b86a8c":p?"#f2a3c0":"#f8c6d7";n.add(Oe(h*c,12,8),g,{x:l+d*c,y:co+.06+u*c,z:lo+(p?.003:.004),sz:.0015/(h*c)},"glow",!1)}}for(let l=B.z0+.45,c=0;l<B.z1-.3;l+=.5,c+=1){if(Math.abs(l+1.65)<.3)continue;let d=B.x0+.1;for(let h of[-1,1])n.add(Mt(.05),c%2?"#7fae5c":"#94c06f",{x:d,y:2.5,z:l+h*.07,sx:.6,sy:.6,sz:1.4},"matte",!1);let u=4+Math.floor(jt(c,21)*3);for(let h=0;h<u;h+=1){let p=.055*(1-h*.11);n.add(Mt(p),T0[(h+c)%T0.length],{x:d+h%2*.012,y:2.43-h*.07,z:l+Math.sin(h*1.7+c)*.015},"matte",!1)}}for(let l of Cc)Ah(n,l,"#fff3ea",!0,"#2e2622",A0),n.add(ee(.152,.152,.035,16),A0,{x:l,y:2.05,z:B.z0+.34},"satin",!1);let a=ut.x+.118,o=ut.z1-ut.z0-.1;n.add(_(.02,.02,o+.06),"#7a5240",{x:a,y:2.155,z:(ut.z0+ut.z1)/2},"satin",!1);for(let l=0;l<3;l+=1){let c=ut.z0+.05+o/3*(l+.5);n.add(_(.01,.34,o/3-.03),e?"#26386a":"#2f4a7a",{x:a,y:1.97,z:c},"matte",!1)}n.add(ee(.07,.07,.006,5),"#f4b6c9",{x:a+.008,y:1.95,z:(ut.z0+ut.z1)/2,rz:Math.PI/2},"matte",!1),n.add(ee(.022,.022,.007,10),"#fbe6a0",{x:a+.01,y:1.95,z:(ut.z0+ut.z1)/2,rz:Math.PI/2},"matte",!1),Rh(n);for(let[l,c]of[[-.04,.2],[.05,-.15]])n.add(ee(.005,.005,.26,5),"#d9b98a",{x:Ee.x,y:Ii+.045,z:Ee.z+l,rz:Math.PI/2,ry:c},"matte",!1),["#f4a6c0","#fbf6ee","#9cc472"].forEach((d,u)=>{let h=(u-1)*.07;n.add(Oe(.032,10,8),d,{x:Ee.x+h*Math.cos(c),y:Ii+.048,z:Ee.z+l-h*Math.sin(c)},"satin",!1)});for(let[l,c]of[[-.42,.28],[.38,-.32]])n.add(ee(.055,.038,.06,16),"#efe6d6",{x:Ee.x+l,y:Ii+.03,z:Ee.z+c},"satin",!1),n.add(ee(.048,.048,.004,14),"#7fa650",{x:Ee.x+l,y:Ii+.056,z:Ee.z+c},"matte",!1)}function ov(n){for(let i of Cc)Ah(n,i,"#e3302a",!1);let e=B.z0+.1;n.add(_(.42,.42,.01),ua,{y:1.62,z:e,rz:Math.PI/4},"matte",!1),n.add(_(.36,.36,.01),"#c81e1e",{y:1.62,z:e+.004,rz:Math.PI/4},"matte",!1),n.add(_(.1,.1,.01),ua,{y:1.62,z:e+.008,rz:Math.PI/4},"matte",!1);for(let i of[-1.65,1.65])n.add(ee(.13,.13,.008,12),"#c81e1e",{x:i,y:1.98,z:e,rx:Math.PI/2},"matte",!1),n.add(ee(.06,.06,.008,6),ua,{x:i,y:1.98,z:e+.004,rx:Math.PI/2},"matte",!1);let t=ut.x+.118;for(let i of[ut.z0,ut.z1]){n.add(_(.01,1.4,.09),"#c81e1e",{x:t,y:1.2,z:i},"matte",!1);for(let s=0;s<5;s+=1)n.add(_(.004,.05,.05),ua,{x:t+.007,y:1.7-s*.25,z:i},"matte",!1)}n.add(_(.01,.1,ut.z1-ut.z0-.1),"#c81e1e",{x:t+.012,y:2.2,z:(ut.z0+ut.z1)/2},"matte",!1),Rh(n);for(let[i,s]of[[-.06,-.04],[.06,-.03],[0,.07],[.01,0]])n.add(Oe(.05,12,8),"#f08a24",{x:Ee.x+i,y:Ii+.06+(i===.01?.06:0),z:Ee.z+s},"satin",!1)}function lv(n){z0(n,"#fff3c8","#f0dca0"),Cc.forEach((e,t)=>Ah(n,e,t===0?"#ffd27a":"#ff9f5a",!0)),Rh(n);for(let[e,t]of[[-.06,-.05],[.07,-.03],[0,.07]])n.add(ee(.055,.055,.035,16),"#c98a3e",{x:Ee.x+e,y:Ii+.038,z:Ee.z+t},"satin",!1),n.add(ee(.04,.04,.004,12),"#a86a2a",{x:Ee.x+e,y:Ii+.057,z:Ee.z+t},"matte",!1)}function Rc(n,e,t,i,s){let r=t+s*.78;n.add(Oe(s,14,10),"#e8771e",{x:e,y:r,z:i,sy:.78},"satin");for(let o of[0,Math.PI/3,2*Math.PI/3])n.add(Oe(s*.98,14,10),"#d8691a",{x:e,y:r,z:i,sx:.32,sy:.8,ry:o},"satin",!1);n.add(ee(s*.12,s*.18,s*.3,6),"#4a6b2a",{x:e,y:r+s*.85,z:i,rz:.2},"matte",!1);let a=i+s*.9;for(let o of[-1,1])n.add(_(s*.2,s*.16,.01),"#ffd36b",{x:e+o*s*.32,y:r+s*.2,z:a,rz:o*.4},"glow",!1);n.add(_(s*.55,s*.1,.01),"#ffd36b",{x:e,y:r-s*.22,z:a},"glow",!1)}function cv(n){z0(n,"#ffb15c","#f09a40");for(let[e,t,i]of[[-1.7,1.95,1],[-.45,2.05,.8],[.6,1.8,.9]]){let s=B.z0+.075;n.add(Oe(.03*i,8,6),"#1a1420",{x:e,y:t,z:s,sz:.4},"matte",!1);for(let r of[-1,1])n.add(_(.13*i,.035*i,.006),"#1a1420",{x:e+r*.07*i,y:t+.01*i,z:s,rz:r*.35},"matte",!1)}I0(n,["#ff8a2a","#a66bff","#ffb347"]),Rc(n,5.5,0,.3,.17),Rc(n,5.55,0,2.1,.13),Rc(n,-4.75,0,4.2,.15),Rc(n,xt.x1-.15,.88,(xt.z0+xt.z1)/2,.08)}function dv(n){I0(n,["#ff4d4d","#ffd166","#5ad17a","#5aa9ff"]);let e=3.45,t=3.95;n.add(ee(.07,.09,.3,8),"#6b4a3a",{x:e,y:.15,z:t},"matte");let i=[[.62,.75,.62],[.5,.62,1.05],[.36,.5,1.42],[.22,.36,1.72]];i.forEach(([l,c,d],u)=>n.add(yn(l,c,12),u%2?"#3b7d52":"#2f6b45",{x:e,y:d,z:t},"satin")),n.add(Mt(.075),"#ffd54a",{x:e,y:1.95,z:t},"glow",!1);let s=["#e53935","#ffd166","#5aa9ff","#f5f5f5"],r=0;i.forEach(([l,c,d])=>{for(let u=0;u<5;u+=1){let h=u/5*Math.PI*2+jt(r,9),p=.15+jt(r,10)*.35,g=l*(1-p)*.98+.02;n.add(Oe(.032,8,6),s[r%s.length],{x:e+Math.cos(h)*g,y:d-c/2+p*c,z:t+Math.sin(h)*g},"glow",!1),r+=1}});for(let[l,c,d,u,h,p,g]of[[e-.5,4.2,.28,.22,.24,"#c23b3e","#ffd166"],[e+.45,4.25,.24,.18,.24,"#2f7d4f","#f5f5f5"],[e-.05,4.38,.22,.14,.18,"#ffd166","#c23b3e"]])n.add(_(d,u,h,.01),p,{x:l,y:u/2,z:c},"satin"),n.add(_(d+.006,u+.006,.035),g,{x:l,y:u/2,z:c},"satin",!1),n.add(_(.035,u+.006,h+.006),g,{x:l,y:u/2,z:c},"satin",!1);let a=Cc[0];n.add(Pt(.2,.06,Math.PI*2,8,24),"#2f6b45",{x:a,y:1.75,z:B.z0+.08},"matte",!1);for(let l=0;l<8;l+=1){let c=l/8*Math.PI*2;n.add(Oe(.025,8,6),"#e53935",{x:a+Math.cos(c)*.2,y:1.75+Math.sin(c)*.2,z:B.z0+.14},"satin",!1)}for(let l of[-1,1])n.add(_(.1,.06,.02),"#c62828",{x:a+l*.05,y:1.53,z:B.z0+.15,rz:l*.5},"satin",!1);let o=B.z0+.072;for(let l of[-1.65,-.55,.55,1.65])n.add(_(1,.07,.012),"#ffffff",{x:l,y:1.09,z:o},"glow",!1);for(let l=0;l<16;l+=1)n.add(_(.022,.022,.006),"#ffffff",{x:-2.15+jt(l,11)*4.3,y:1.15+jt(l,12)*1,z:o+.004,rz:Math.PI/4},"glow",!1)}function D0(n,e,t=!1){e==="forest"?(_0(n,t),rv(n,t)):e==="sakura"?(S0(n,t),av(n,t)):e==="spring"?ov(n):e==="midautumn"?lv(n):e==="halloween"?cv(n):e==="christmas"&&dv(n)}var fi=.18,hv=_(.58,.34,.008),uv=Pt(.42,.025,Math.PI*2,8,40);function fv(n,e){let t=document.createElement("canvas");t.width=512,t.height=512;let i=t.getContext("2d");P0(i,wh(e),n)||pv(i,n);let s=new is(t);return s.wrapS=Ni,s.wrapT=Ni,s.repeat.set(3,2.2),s.colorSpace=Jt,s.anisotropy=4,s}function pv(n,e){n.fillStyle=e?"#76604b":"#c9a37c",n.fillRect(0,0,512,512);for(let t=0;t<8;t+=1){let i=t%2*128;for(let s=-1;s<3;s+=1){let r=(t*7+s*3)%5/5;n.fillStyle=e?`rgba(0,0,0,${.08+r*.08})`:`rgba(90,55,25,${.05+r*.07})`,n.fillRect(s*256+i+2,t*64+2,252,60),n.fillStyle=e?"rgba(255,255,255,0.03)":"rgba(255,255,255,0.12)",n.fillRect(s*256+i+10,t*64+20+r*20,236,2)}}}function mv(n){return n?{wall:"#4d5466",wallLow:"#434a5b",trim:"#262a33",skirt:"#2b2f38",sky:"#1d2e5c",frame:"#2c303a",deskTop:"#6b5a4a",deskFrame:"#3a3f4b",chair:"#2f3442",seat:"#3d4456",wood:"#4e3b2c",woodLight:"#5f4836",sofa:"#5a4b72",cushion:"#6d5d88",rug:"#3c3346",rugEdge:"#4a4057",rugLounge:"#2f3a4a",pot:"#8a5a44",soil:"#3a2a20",leaf:"#4f8a5b",leafLight:"#6aa86f",counter:"#4e3b2c",top:"#6b5a4a",cooler:"#b9bfc8",lampShade:"#ffd9a0"}:{wall:"#f1ece4",wallLow:"#e6ddd0",trim:"#d9cfc1",skirt:"#e9e4dc",sky:"#bfe3ff",frame:"#e8e2d8",deskTop:"#e8dccb",deskFrame:"#9aa1ab",chair:"#4c5566",seat:"#5c677c",wood:"#a5784f",woodLight:"#bf9468",sofa:"#7f9cc0",cushion:"#9bb4d4",rug:"#d9cbe0",rugEdge:"#c9b8d3",rugLounge:"#c9d6e3",pot:"#c1785a",soil:"#5a4030",leaf:"#4f8a5b",leafLight:"#6aa86f",counter:"#a5784f",top:"#e8dccb",cooler:"#d9dde3",lampShade:"#fff1d6"}}function gv(n){let e=new st,t=wh(n.dressing),i=R0(mv(n.dark),t,n.dark),s=n.dark||Th(t),r=C0(t),a=B.x1-B.x0,o=B.z1-B.z0;e.add(_(a+.1,.12,o+.1),i.skirt,{y:-.3},"matte",!1),e.add(_(a+.12,.05,.05),i.trim,{y:-.21,z:B.z1+.06},"satin",!1),e.add(_(.05,.05,o+.12),i.trim,{x:B.x1+.06,y:-.21},"satin",!1);let l=.95;if(!r.has("walls")){e.add(_(a,l,fi+.02),i.wallLow,{y:l/2,z:B.z0-fi/2}),e.add(_(a,B.height-l,fi),i.wall,{y:l+(B.height-l)/2,z:B.z0-fi/2}),e.add(_(fi+.02,l,o+fi),i.wallLow,{x:B.x0-fi/2,y:l/2,z:-fi/2}),e.add(_(fi,B.height-l,o+fi),i.wall,{x:B.x0-fi/2,y:l+(B.height-l)/2,z:-fi/2});for(let[F,q]of[[.06,.12],[l,.04],[B.height-.02,.05]])e.add(_(a,q,.04),i.trim,{y:F,z:B.z0+.02},"satin",!1),e.add(_(.04,q,o),i.trim,{x:B.x0+.02,y:F},"satin",!1)}e.add(_(4.7,1.36,.06,.02),i.frame,{y:1.62,z:B.z0+.03},"satin",!1);for(let F of[-1.65,-.55,.55,1.65])e.add(_(1.04,1.14,.02),i.sky,{x:F,y:1.62,z:B.z0+.065},"glow",!1);for(let F of[-1.1,0,1.1])e.add(_(.06,1.16,.05),i.frame,{x:F,y:1.62,z:B.z0+.08},"satin",!1);if(e.add(_(4.6,.04,.05),i.frame,{y:1.62,z:B.z0+.08},"satin",!1),e.add(_(4.9,.05,.16,.015),i.trim,{y:.92,z:B.z0+.08},"satin",!1),s){for(let[F,q]of[[-1.8,1.95],[-.6,1.8],[.5,2],[1.6,1.75],[-1.3,1.45],[.9,1.4],[1.9,2.05],[-.2,2.1]])e.add(_(.03,.03,.01),"#ffffff",{x:F,y:q,z:B.z0+.08},"glow",!1);Th(t)||e.add(ee(.13,.13,.01,20),"#fff1c4",{x:1.55,y:1.95,z:B.z0+.08,rx:Math.PI/2},"glow",!1)}else for(let[F,q,J]of[[-1.5,1.95,1],[.9,1.75,.8]])for(let[oe,Te,Se]of[[0,0,.12],[.13,.02,.09],[-.12,-.01,.08]])e.add(Oe(Se*J,10,6),"#ffffff",{x:F+oe*J,y:q+Te*J,z:B.z0+.075,sz:.2},"glow",!1);if(!r.has("picture")){e.add(_(1,.76,.05,.015),i.woodLight,{x:-4.05,y:1.62,z:B.z0+.03},"satin",!1),e.add(_(.88,.64,.02),"#f3efe7",{x:-4.05,y:1.62,z:B.z0+.06},"matte",!1);for(let[F,q,J,oe,Te]of[[-4.25,1.7,.3,.36,"#e07a5f"],[-3.9,1.52,.4,.22,"#3d405b"],[-3.8,1.78,.18,.18,"#f2cc8f"]])e.add(_(J,oe,.01),Te,{x:F,y:q,z:B.z0+.075},"matte",!1)}e.add(ee(.27,.27,.04,32),"#fbfaf7",{x:3.6,y:1.85,z:B.z0+.04,rx:Math.PI/2},"satin",!1),e.add(Pt(.27,.025,Math.PI*2,6,32),"#3b3b40",{x:3.6,y:1.85,z:B.z0+.06},"metal",!1);for(let F=0;F<12;F+=1){let q=F/12*Math.PI*2;e.add(_(.018,F%3===0?.05:.03,.01),"#3b3b40",{x:3.6+Math.sin(q)*.21,y:1.85+Math.cos(q)*.21,z:B.z0+.065,rz:-q},"matte",!1)}for(let F=0;F<(r.has("desks")?0:sa);F+=1){let{x:q,z:J}=cs(F),oe=qn.width+(F===0?.2:0);e.add(_(oe,.045,qn.depth,.015),i.deskTop,{x:q,y:.645,z:J},"satin");for(let Se of[-1,1])e.add(_(.04,.62,qn.depth-.06,.01),i.deskFrame,{x:q+Se*(oe/2-.05),y:.31,z:J},"metal");e.add(_(oe-.14,.28,.02),i.deskFrame,{x:q,y:.46,z:J+qn.depth/2-.06},"metal"),e.add(_(.22,.014,.14,.006),"#2a2d35",{x:q,y:.674,z:J+.2},"metal"),e.add(_(.04,.2,.03),"#5d6470",{x:q,y:.77,z:J+.22},"metal"),e.add(_(.64,.4,.035,.014),"#1d2027",{x:q,y:1,z:J+.2},"satin"),e.add(_(.38,.018,.13,.006),"#2a2d35",{x:q,y:.676,z:J-.12},"satin"),e.add(_(.34,.006,.1),"#3d414b",{x:q,y:.687,z:J-.12},"matte",!1),e.add(_(.06,.024,.09,.011),"#2a2d35",{x:q+.29,y:.68,z:J-.12},"satin",!1);let Te=F%3;F===0?(e.add(ee(.07,.08,.02,16),"#2a2d35",{x:q-.55,y:.678,z:J+.15},"metal"),e.add(_(.02,.36,.02),"#5d6470",{x:q-.55,y:.85,z:J+.1,rx:-.35},"metal"),e.add(yn(.09,.12,16),i.lampShade,{x:q-.55,y:1.02,z:J-.02,rx:Math.PI*.85},n.dark?"glow":"satin",!1)):Te===0?(e.add(ee(.045,.04,.1,14),"#fbfaf7",{x:q-.38,y:.72,z:J-.05},"satin",!1),e.add(Pt(.03,.008,Math.PI*2,6,12),"#fbfaf7",{x:q-.33,y:.72,z:J-.05},"satin",!1)):Te===1?(e.add(ee(.06,.05,.09,12),i.pot,{x:q-.4,y:.71,z:J+.05},"matte",!1),e.add(Mt(.08),i.leafLight,{x:q-.4,y:.81,z:J+.05},"matte",!1)):(e.add(_(.22,.02,.28,.005),["#3d6fa5","#c06c84","#e0a13a"][F%3],{x:q-.36,y:.678,z:J-.05,ry:.2},"matte",!1),e.add(ee(.008,.008,.16,6),"#1d2027",{x:q-.3,y:.692,z:J-.06,rz:Math.PI/2,ry:.5},"satin",!1)),e.add(_(.46,.07,.44,.03),i.seat,{x:q,y:.29,z:ni},"matte"),e.add(_(.44,.46,.06,.03),i.chair,{x:q,y:.62,z:ni-.23,rx:-.08},"matte"),e.add(_(.05,.2,.03),"#3a3f4b",{x:q,y:.4,z:ni-.22},"metal");for(let Se of[-1,1])e.add(_(.04,.12,.04),"#3a3f4b",{x:q+Se*.24,y:.37,z:ni-.02},"metal"),e.add(_(.06,.025,.24,.01),i.chair,{x:q+Se*.24,y:.44,z:ni-.02},"matte");e.add(ee(.025,.025,.2,10),"#5d6470",{x:q,y:.16,z:ni},"metal");for(let Se=0;Se<5;Se+=1){let ge=Se/5*Math.PI*2;e.add(_(.04,.025,.24),"#3a3f4b",{x:q+Math.sin(ge)*.12,y:.05,z:ni+Math.cos(ge)*.12,ry:ge},"metal",!1),e.add(Oe(.025,8,6),"#1d2027",{x:q+Math.sin(ge)*.24,y:.025,z:ni+Math.cos(ge)*.24},"satin",!1)}}let c=2,d=(vn.x0+vn.x1)/2,u=(vn.z0+vn.z1)/2,h=vn.x1-vn.x0,p=vn.z1-vn.z0;for(let F of[vn.z0,vn.z1])e.add(_(h,c,.05,.01),i.wood,{x:d,y:c/2,z:F},"satin");e.add(_(.03,c,p),i.woodLight,{x:vn.x0+.02,y:c/2,z:u},"matte",!1);let g=["#b5523b","#3d6fa5","#e0a13a","#4f8a5b","#7b5ea7","#c06c84","#2f4858","#d9c5a0"];for(let F=0;F<5;F+=1){let q=.04+F*.48;if(e.add(_(h,.035,p,.008),i.wood,{x:d,y:q,z:u},"satin"),F===4)break;let J=vn.z0+.08,oe=F*3;for(;J<vn.z1-.14;){let Te=.06+oe*37%5*.012,Se=.26+oe*13%4*.035,ge=oe%9===4?.22:0;e.add(_(.22,Se,Te,.006),g[oe%g.length],{x:vn.x0+.17,y:q+.02+Se/2,z:J+Te/2+ge*.3,rx:ge},"matte",!1),J+=Te+.01+ge*.4,oe+=1}}e.add(ee(.06,.08,.2,14),"#e8e2d8",{x:d,y:c+.12,z:vn.z0+.35},"satin",!1),e.add(Mt(.09),i.leaf,{x:d,y:c+.27,z:vn.z0+.35},"matte",!1);let S=(nt.z0+nt.z1)/2,m=nt.z1-nt.z0;if(!r.has("board")){e.add(_(.04,1.08,m+.08,.012),"#aeb5bf",{x:nt.x,y:1.45,z:S},"metal"),e.add(_(.02,1,m),"#fcfcfa",{x:nt.x+.025,y:1.45,z:S},"satin",!1),e.add(_(.08,.025,m,.008),"#aeb5bf",{x:nt.x+.06,y:.93,z:S},"metal",!1);for(let[F,q]of[[-.3,"#d1495b"],[-.18,"#3f88c5"],[.1,"#2a9d8f"]])e.add(ee(.012,.012,.12,8),q,{x:nt.x+.07,y:.955,z:S+F,rx:Math.PI/2},"satin",!1)}if(!r.has("table")){e.add(ee(1.32,1.32,.015,48),i.rug,{x:Ee.x,y:.008,z:Ee.z},"matte",!1),e.add(Pt(1.25,.02,Math.PI*2,4,48),i.rugEdge,{x:Ee.x,y:.016,z:Ee.z,rx:Math.PI/2},"matte",!1),e.add(ee(Ee.radius,Ee.radius,.05,40),i.deskTop,{x:Ee.x,y:.61,z:Ee.z},"satin"),e.add(ee(Ee.radius-.02,Ee.radius-.08,.04,40),i.deskFrame,{x:Ee.x,y:.57,z:Ee.z},"metal",!1),e.add(ee(.06,.06,.52,14),"#5d6470",{x:Ee.x,y:.31,z:Ee.z},"metal"),e.add(ee(.32,.36,.04,28),"#3a3f4b",{x:Ee.x,y:.03,z:Ee.z},"metal");for(let F of ds)e.add(ee(.2,.2,.07,20),i.seat,{x:F.x,y:.29,z:F.z},"matte"),e.add(ee(.025,.025,.24,8),"#5d6470",{x:F.x,y:.14,z:F.z},"metal",!1),e.add(ee(.15,.17,.025,18),"#3a3f4b",{x:F.x,y:.013,z:F.z},"metal",!1)}let f=(bn.x0+bn.x1)/2,b=(bn.z0+bn.z1)/2;e.add(_(bn.x1-bn.x0,2,bn.z1-bn.z0,.02),"#23262e",{x:f,y:1,z:b},"satin"),e.add(_(.02,1.86,bn.z1-bn.z0-.08),"#30343e",{x:bn.x0-.002,y:1,z:b},"satin",!1);for(let F=0;F<7;F+=1)e.add(_(.012,.012,bn.z1-bn.z0-.16),"#16181d",{x:bn.x0-.012,y:.3+F*.22,z:b},"matte",!1);let R=(Mn.x0+Mn.x1)/2,M=(Mn.z0+Mn.z1)/2;e.add(_(Mn.x1-Mn.x0,.05,Mn.z1-Mn.z0,.012),"#5d6470",{x:R,y:.9,z:M},"metal"),e.add(_(.06,.88,.06),"#3a3f4b",{x:R,y:.44,z:M},"metal"),e.add(_(.4,.03,.5,.01),"#3a3f4b",{x:R,y:.015,z:M},"metal",!1);for(let F of[-2.75,-2.05]){e.add(_(.04,.42,.62,.012),"#1d2027",{x:Mn.x1-.12,y:1.2,z:F},"satin"),e.add(_(.01,.34,.54),n.dark?"#1f6f5a":"#2f8f74",{x:Mn.x1-.145,y:1.2,z:F},"glow",!1);for(let q=0;q<4;q+=1)e.add(_(.004,.02,.18+q%2*.14),"#8af0c8",{x:Mn.x1-.152,y:1.3-q*.07,z:F-.12+q%2*.07},"glow",!1)}let E=(Kt.x0+Kt.x1)/2,w=(Kt.z0+Kt.z1)/2,C=Kt.z1-Kt.z0;if(!r.has("lounge")){e.add(_(1.9,.012,2.5,.004),i.rugLounge,{x:-4.6,y:.007,z:w},"matte",!1),e.add(_(Kt.x1-Kt.x0,.2,C,.05),i.sofa,{x:E,y:.14,z:w}),e.add(_(.2,.55,C,.06),i.sofa,{x:Kt.x0+.1,y:.42,z:w});for(let F of[Kt.z0+.08,Kt.z1-.08])e.add(_(Kt.x1-Kt.x0,.36,.16,.06),i.sofa,{x:E,y:.3,z:F});for(let F of[w-C/4+.04,w+C/4-.04])e.add(_(Kt.x1-Kt.x0-.24,.09,C/2-.14,.04),i.cushion,{x:E+.1,y:.29,z:F}),e.add(_(.14,.34,C/2-.16,.05),i.cushion,{x:Kt.x0+.26,y:.52,z:F,rz:-.18});e.add(_(.1,.22,.22,.05),n.accent,{x:Kt.x0+.36,y:.45,z:Kt.z1-.32,rz:-.25,ry:.3},"matte"),e.add(ee(.14,.16,.025,18),"#2a2d35",{x:-5.62,y:.013,z:4.28},"metal",!1),e.add(ee(.015,.015,1.5,8),"#5d6470",{x:-5.62,y:.76,z:4.28},"metal"),e.add(ee(.14,.2,.26,20),i.lampShade,{x:-5.62,y:1.58,z:4.28},n.dark?"glow":"satin",!1)}let x=(xt.x0+xt.x1)/2,T=(xt.z0+xt.z1)/2,A=xt.x1-xt.x0;if(!r.has("counter")){e.add(_(A,.84,xt.z1-xt.z0,.02),i.counter,{x,y:.42,z:T});for(let F of[-A/4,A/4])e.add(_(A/2-.06,.72,.01),i.woodLight,{x:x+F,y:.44,z:xt.z0-.003},"satin",!1),e.add(_(.1,.015,.02),"#aeb5bf",{x:x+F,y:.7,z:xt.z0-.015},"metal",!1);e.add(_(A+.06,.04,xt.z1-xt.z0+.06,.012),i.top,{x,y:.86,z:T},"satin"),e.add(_(.3,.36,.26,.03),"#2b2e36",{x:x-.25,y:1.06,z:T},"metal"),e.add(_(.22,.02,.12,.006),"#5d6470",{x:x-.25,y:.89,z:T-.08},"metal",!1),e.add(_(.04,.04,.01),"#ff6b4a",{x:x-.25,y:1.16,z:T-.135},"glow",!1);for(let F of[.18,.32])e.add(ee(.045,.04,.1,14),"#fbfaf7",{x:x+F,y:.93,z:T},"satin",!1)}r.has("cooler")||(e.add(_(.36,.8,.36,.04),i.cooler,{x:Pn.x,y:.4,z:Pn.z},"satin"),e.add(_(.08,.05,.05),"#3f88c5",{x:Pn.x-.19,y:.62,z:Pn.z},"satin",!1),e.add(ee(.15,.15,.4,20),"#8fc9ff",{x:Pn.x,y:1,z:Pn.z},"glass",!1),e.add(ee(.05,.05,.05,12),"#3f88c5",{x:Pn.x,y:1.22,z:Pn.z},"satin",!1));let P=(ut.z0+ut.z1)/2;for(let F of[ut.z0,ut.z1])e.add(_(.14,2.2,.1,.02),i.woodLight,{x:ut.x+.04,y:1.1,z:F},"satin");e.add(_(.16,.14,ut.z1-ut.z0+.1,.02),i.woodLight,{x:ut.x+.04,y:2.2,z:P},"satin"),e.add(_(.55,.012,.95,.004),i.rugLounge,{x:ut.x-.4,y:.007,z:P},"matte",!1);let L=2.2,G=n.dark?"#7fb6d6":"#cfe8f4",N=n.dark?"#8a93a3":"#aeb5bf",D=pt.z-B.z0;e.add(_(.025,L,D),G,{x:pt.x,y:L/2,z:B.z0+D/2},"glass",!1);for(let[F,q]of[[pt.x,pt.door.x0],[pt.door.x1,Mn.x0]])e.add(_(q-F,L,.025),G,{x:(F+q)/2,y:L/2,z:pt.z},"glass",!1);for(let F of[.02,L])e.add(_(.05,.04,D),N,{x:pt.x,y:F,z:B.z0+D/2},"metal",!1),e.add(_(Mn.x0-pt.x,.04,.05),N,{x:(pt.x+Mn.x0)/2,y:F,z:pt.z},"metal",!1);for(let F of[B.z0+.7,B.z0+1.4,pt.z])e.add(_(.05,L,.05),N,{x:pt.x,y:L/2,z:F},"metal",!1);for(let F of[pt.door.x0,pt.door.x1])e.add(_(.04,L,.05),N,{x:F,y:L/2,z:pt.z},"metal",!1);let X=(In.x0+In.x1)/2,j=(In.z0+In.z1)/2,se=In.x1-In.x0,K=In.z1-In.z0;e.add(_(se,.55,K,.02),i.wood,{x:X,y:.275,z:j},"satin"),e.add(_(se-.08,.004,.01),i.woodLight,{x:X,y:.3,z:In.z1+.002},"matte",!1),e.add(_(se-.1,.24,K-.06,.03),n.dark?"#c9ccd2":"#eef0f3",{x:X,y:.67,z:j-.02},"satin"),e.add(_(se-.16,.04,K-.14,.012),"#3a3f4b",{x:X,y:.81,z:j-.04},"satin",!1),e.add(_(.3,.012,.16,.004),"#5d6470",{x:X,y:.6,z:In.z1+.04,rx:.12},"satin",!1),e.add(_(.03,.03,.01),"#38d39f",{x:X+.22,y:.74,z:In.z1-.03},"glow",!1),a0(e,n.dark);for(let[F,q]of(r.has("plants")?[]:ra).entries()){e.add(ee(.21,.15,.38,18),i.pot,{x:q.x,y:.19,z:q.z},"satin"),e.add(Pt(.205,.02,Math.PI*2,6,18),i.pot,{x:q.x,y:.38,z:q.z,rx:Math.PI/2},"satin",!1),e.add(ee(.19,.19,.02,16),i.soil,{x:q.x,y:.36,z:q.z},"matte",!1);let J=F%2===1;J&&e.add(ee(.02,.025,.7,6),"#5b4636",{x:q.x,y:.7,z:q.z},"matte");let oe=J?1.05:.58,Te=[[0,0,0,.3,i.leaf],[.14,.12,.05,.2,i.leafLight],[-.12,.16,-.06,.18,i.leafLight],[.02,.3,.02,.17,i.leaf],[-.05,.06,.15,.16,i.leafLight]];for(let[Se,ge,Q,ie,xe]of Te)e.add(Mt(ie*(J?.9:1)),xe,{x:q.x+Se,y:oe+ge,z:q.z+Q,ry:Se*7},"matte")}return D0(e,t,n.dark),e}function N0(n,e){let t=gv(n).build(),i=fv(n.dark,n.dressing),s=B.x1-B.x0,r=B.z1-B.z0,a=new ft(s,.24,r);a.translate(0,-.12,0);let o=new Ct({map:i,roughness:.82}),l=["#38d39f","#4aa3ff","#f2c230"],c=[new st,new st];for(let x=0;x<7;x+=1)for(let T=0;T<3;T+=1)c[(x+T)%2].add(_(.012,.035,.06),l[T],{x:bn.x0-.016,y:.36+x*.22,z:bn.z0+.2+T*.25},"glow",!1);let d=c.map(x=>x.build()[0].geometry),u=_(.03,.14,.01).clone().translate(0,.06,0),h=_(.02,.21,.01).clone().translate(0,.095,0),p=new Ct({color:"#25252a",roughness:.5}),g=new st;for(let x=0;x<3;x+=1)g.add(_(.21,.006,.28),"#fbfaf6",{y:x*.007,ry:(x-1)*.07});let S=g.build()[0].geometry,m=pt.door.x1-pt.door.x0,f=new st;f.add(_(m-.04,2.1,.02),n.dark?"#7fb6d6":"#cfe8f4",{y:1.07},"glass",!1);for(let x of[-m/2+.02,m/2-.02])f.add(_(.035,2.12,.035),n.dark?"#8a93a3":"#aeb5bf",{x,y:1.07},"metal",!1);f.add(_(.02,.32,.04,.008),"#5d6470",{x:m/2-.09,y:1.05,z:.03},"metal",!1);let b=f.build(),R=new ft(Mn.x0-pt.x,.025,.03),M=ut.z1-ut.z0-.12,E=new st;E.add(_(.05,2.06,M,.015),n.dark?"#5f4836":"#bf9468",{y:1.04,z:M/2},"satin"),E.add(_(.06,.6,M-.3,.01),n.dark?"#4e3b2c":"#a5784f",{y:1.5,z:M/2},"satin",!1),E.add(_(.1,.03,.12,.01),"#aeb5bf",{y:1,z:M-.12},"metal",!1);let w=E.build(),C=l0();return{theme:n,finishes:e,furniture:t,floor:{geometry:a,material:o,texture:i},leds:d,hands:{hour:u,minute:h,material:p},printout:S,sandbox:{door:b,strip:R},entrance:w,aquarium:C,dispose(){C.dispose();for(let x of t)x.geometry.dispose();for(let x of w)x.geometry.dispose();for(let x of b)x.geometry.dispose();R.dispose(),a.dispose(),o.dispose(),i.dispose();for(let x of d)x.dispose();u.dispose(),h.dispose(),p.dispose(),S.dispose()}}}function U0(n){let{theme:e,finishes:t}=n,i=new ot;for(let w of Gi(n.furniture,t))i.add(w);let s=new Ve(n.floor.geometry,n.floor.material);s.receiveShadow=!0,s.matrixAutoUpdate=!1,i.add(s);let r=[],a=[];for(let w=0;w<sa;w+=1){let{x:C,z:x}=cs(w),T=new Ct({color:"#0e1420",emissive:"#203048",emissiveIntensity:.35,roughness:.3});a.push(T),r.push(T);let A=new Ve(hv,T);A.position.set(C,1,x+.18),i.add(A)}let o=new ot;o.position.set(nt.x+.04,1.45,(nt.z0+nt.z1)/2),i.add(o);let l=new Ct({color:e.accent,emissive:e.accent,emissiveIntensity:1.4,transparent:!0,opacity:.85});r.push(l);let c=new Ve(uv,l);c.position.set(Ee.x,.95,Ee.z),c.rotation.x=Math.PI/2,c.visible=!1,i.add(c);let d=n.leds.map(w=>{let C=new Rt({vertexColors:!0,toneMapped:!1});return r.push(C),i.add(new Ve(w,C)),C}),u=new Ve(n.hands.hour,n.hands.material),h=new Ve(n.hands.minute,n.hands.material);u.position.set(3.6,1.85,B.z0+.08),h.position.set(3.6,1.85,B.z0+.09),i.add(u,h);let p=cs(0),g=new Oi("#ffc978",0,3.2,1.6);g.position.set(p.x-.5,.98,p.z-.05),g.visible=!1,i.add(g);let S=new Ve(n.printout,t.matte);S.position.set((In.x0+In.x1)/2,.615,In.z1+.05),S.rotation.x=.12,S.visible=!1,i.add(S);let m=new ot;for(let w of Gi(n.sandbox.door,t))m.add(w);m.position.set((pt.door.x0+pt.door.x1)/2,0,pt.z+.045),i.add(m);let f=new Rt({color:e.dark?"#3a4558":"#c4ccd6",toneMapped:!1});r.push(f);let b=new Ve(n.sandbox.strip,f);b.position.set((pt.x+Mn.x0)/2,2.25,pt.z),i.add(b);let R=new ot;for(let w of Gi(n.entrance,t))R.add(w);R.position.set(ut.x+.04,0,ut.z0+.06),i.add(R);let M=[];if(e.dark)for(let[w,C,x]of[[0,2.1,-1.8],[-5.3,1.6,4],[1.6,2,1.5]]){let T=new Oi("#ffcf8a",9,9,1.4);T.position.set(w,C,x),i.add(T),M.push(T)}let E=c0(n.aquarium,t,i,e.dark);return{group:i,screens:a,notes:o,ring:c,leds:d,clock:{hour:u,minute:h},lamps:M,deskLamp:g,printout:S,sandbox:{door:m,strip:f},entrance:R,aquarium:E,dispose(){i.removeFromParent(),E.dispose();for(let w of o.children)w.material.dispose();for(let w of r)w.dispose();for(let w of M)w.dispose();g.dispose()}}}function Lh(n,e,t){let i=[...n.querySelectorAll(".studio-tag, .studio-floor-sign")];for(let s=i.length-1;s>=0;s--){let r=i[s],a=r.getBoundingClientRect();if(!a.width||e<a.left||e>a.right||t<a.top||t>a.bottom)continue;let o=getComputedStyle(r);if(o.visibility!=="hidden"&&Number(o.opacity)>=.1)return r}return null}var pr=new U(-.3,.5,.2),Pc={polar:.98,azimuth:.62},ho={polar:1.16,azimuth:.72},Ic=7.1,Ki=B.height+.4,fa=1.2,Ch=-.87,xv=1.75,zc=16,yv=7,Lc=1.35,F0=1e3/30,O0=20,Ph={x:aa.x,z:aa.z},Ih={x:ut.x,z:(ut.z0+ut.z1)/2},_v=1.5,vv=1.35,zh=new U(-5,11,8),bv=_(.01,.2,.22,.004),B0={x:(pt.door.x0+pt.door.x1)/2,z:pt.z},Mv=14,Sv=1.6,Ev=1e3/12,wv=4e3,Tv=.75,Av=1e3/30,Rv=1e3,Dc={polar:1.02,azimuth:.5},pa=class{constructor(e){ct(this,"from");ct(this,"to");ct(this,"start",0);ct(this,"seconds",0);this.from=e,this.to=e}get target(){return this.to}set(e,t,i){e!==this.to&&(this.from=this.value(t),this.to=e,this.start=t,this.seconds=i)}value(e){return this.seconds<=0?this.to:this.from+(this.to-this.from)*k0(Math.min(1,(e-this.start)/this.seconds))}done(e){return this.seconds<=0||e-this.start>=this.seconds}};function k0(n){return n<.5?4*n*n*n:1-(-2*n+2)**3/2}function Vs(n){return`${n.x.toFixed(2)},${n.z.toFixed(2)}`}function Cv(n,e){let{actor:t}=n;return n.errand?n.errand.phase==="carry"?"carry":"operate":t.state==="waiting"?"raise":t.state==="failed"?"slump":t.state==="answering"?"type":t.state==="working"?t.spot==="shelf"?"read":t.spot==="terminal"||t.spot==="sandbox"?"operate":t.spot==="board"?"write":t.spot==="table"?"talk":t.spot==="window"?"gaze":t.activity==="search"?"browse":t.activity==="read"?"paper":t.activity==="thinking"?"think":"type":mc.includes(e)?"gaze":e===io[0]||e.x===io[1].x&&e.z===io[1].z?"sip":"rest"}function H0(n,e,t,i,s="room"){let r=s,a=()=>t.pixelRatio??(r==="backdrop"?Tv:Math.min(window.devicePixelRatio||1,1.25)),o=Math.min(Math.max(t.speed??1,.25),4),l=new ta({antialias:!0,alpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:t.requireGpu===!0});l.setPixelRatio(a()),l.shadowMap.enabled=!0,l.shadowMap.type=rs,l.shadowMap.autoUpdate=!1,l.outputColorSpace=Jt,l.toneMapping=sr,l.toneMappingExposure=t.dark?1.05:1,l.domElement.classList.add("studio-canvas"),l.domElement.setAttribute("aria-hidden","true"),n.prepend(l.domElement);let c=new Js,d=new an(30,1,.5,160),u=new ca(d,l.domElement);u.target.copy(pr),u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.6,u.zoomSpeed=.8,u.enabled=r==="room",n.dataset.mode=r,c.add(new tr(t.dark?"#9fb0e0":"#fff6ea",t.dark?"#3a3040":"#b8a48c",t.dark?1.35:1.5));let h=new ss(t.dark?"#b9c8ff":"#fff1dc",t.dark?1.5:2.2);h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.camera.near=1,h.shadow.bias=-6e-4,h.shadow.radius=3,c.add(h,h.target);let p=new ss(t.dark?"#5b4b8a":"#cfe3ff",t.dark?.35:.6);p.position.set(9,5,-3),c.add(p);let g=dc(),S=N0({dark:t.dark,accent:t.accent,dressing:t.dressing},g),m="small",f=t.dark?"#3b4252":"#d8d2c8",b=B.x1-B.x0,R=B.z1-B.z0,M=new st;for(let[Z,te]of[[B.x1+.13,B.z1+.13],[B.x1+.13,B.z0-.05],[B.x0-.05,B.z1+.13]])M.add(_(.26,B.height,.26,.03),f,{x:Z,y:B.height/2,z:te},"satin"),M.add(_(.3,.06,.3,.01),t.dark?"#4a5263":"#e6e0d6",{x:Z,y:B.height-.03,z:te},"satin",!1);let E=M.build(),w=new st;w.add(_(b+.5,.36,R+.5),t.dark?"#2b2f38":"#e9e4dc",{y:-.18},"matte",!1),w.add(_(b+.3,.02,R+.3),t.dark?"#353a45":"#d9d3c8",{y:.01},"matte",!1);for(let[Z,te,pe,we]of[[b+.5,.14,0,B.z0-.18],[b+.5,.14,0,B.z1+.18],[.14,R+.5,B.x0-.18,0],[.14,R+.5,B.x1+.18,0]])w.add(_(Z,.42,te,.02),f,{x:pe,y:.21,z:we},"satin");w.add(_(1.6,.6,1.1,.04),t.dark?"#4d5466":"#c9c3b8",{x:-3.2,y:.3,z:-2.6},"satin");for(let Z of[-.45,0,.45])w.add(ee(.17,.17,.04,16),"#2a2d35",{x:-3.2+Z,y:.62,z:-2.6},"metal",!1);for(let Z=0;Z<2;Z+=1)for(let te=0;te<3;te+=1){let pe=.4+te*1.25,we=.6+Z*1.15;w.add(_(1.1,.04,.9,.01),t.dark?"#1c2a4a":"#2c4a7a",{x:pe,y:.42,z:we,rx:-.3},"satin"),w.add(_(.04,.32,.04),"#8a919c",{x:pe,y:.18,z:we-.3},"metal",!1)}w.add(ee(.04,.05,1.6,8),f,{x:4.2,y:.8,z:-3.4},"metal"),w.add(Oe(.09,10,8),"#ff3b30",{x:4.2,y:1.65,z:-3.4},"glow",!1);let C=new ot;for(let Z of Gi(w.build(),g))C.add(Z);let x=new pa(0),T=!1,A=new st;A.add(_(b+2*fa,.5,R+2*fa,.04),t.dark?"#262a33":"#cfc8bc",{y:Ch+.25},"matte",!1),A.add(_(b+2.2,.03,R+2.2),t.dark?"#2f4a3a":"#9cc49a",{y:-.36},"matte",!1),A.add(_(1.6,.035,1.1),t.dark?"#3a3f4b":"#e6e0d6",{x:4.4,y:-.355,z:B.z1+.7},"matte",!1);for(let[Z,te]of[[-6.6,5.2],[6.6,5.2],[-6.6,-5],[6.7,-1]])A.add(Mt(.4),"#4f8a5b",{x:Z,y:-.1,z:te},"matte"),A.add(Mt(.26),"#6aa86f",{x:Z+.2,y:.1,z:te-.1},"matte");let P=new ot;for(let Z of Gi(A.build(),g))P.add(Z);c.add(C,P);let L=document.createElement("canvas");L.width=L.height=128;let G=L.getContext("2d");if(G){let Z=G.createRadialGradient(64,64,0,64,64,64);Z.addColorStop(0,t.dark?"rgba(0, 0, 0, 0.55)":"rgba(38, 48, 78, 0.28)"),Z.addColorStop(.5,t.dark?"rgba(0, 0, 0, 0.25)":"rgba(38, 48, 78, 0.12)"),Z.addColorStop(1,"rgba(0, 0, 0, 0)"),G.fillStyle=Z,G.fillRect(0,0,128,128)}let N=new is(L);N.colorSpace=Jt;let D=new Ve(new Qs(b+9,R+9),new Rt({map:N,transparent:!0,depthWrite:!1,toneMapped:!1}));D.rotation.x=-Math.PI/2,D.position.y=-.26,D.renderOrder=-1,c.add(D);let X=new di(Gf()),j=new Map,se=[],K=t.reducedMotion,F=!1,q=!1,J=null,oe=null,Te="",Se="",ge="",Q=!1,ie=null,xe=()=>se.length>=2,ze=()=>J===null?void 0:j.get(J),Ae=()=>xe()&&J===null,Ze=Z=>{let te=xn.degToRad(d.fov)/2,pe=Math.atan(Math.tan(te)*d.aspect);return Z/Math.sin(Math.min(te,pe))},At=(Z,te,pe,we,y)=>{let I=new U().setFromSpherical(new Wn(1,te,pe)),V=new U(0,1,0).cross(I).normalize(),O=I.clone().cross(V),H=Math.tan(xn.degToRad(d.fov)/2),ae=H*d.aspect,he=new U,ve=0;for(let be=0;be<8;be+=1){he.set(be&1?y.x:we.x,be&2?y.y:we.y,be&4?y.z:we.z).sub(Z);let Fe=he.dot(I);ve=Math.max(ve,Fe+Math.abs(he.dot(V))/ae,Fe+Math.abs(he.dot(O))/H)}return ve},Qe=()=>se.length*Ki+.6,it=()=>{let Z=se[0],te=Z?.members.get("lead"),pe=te?.person.position??no(0),we=te!==void 0&&te.actor.state!=="idle"&&te.actor.state!=="done"&&te.actor.state!=="stopped",y=new U(Math.cos(Dc.azimuth),0,-Math.sin(Dc.azimuth)),I=d.aspect<1,V=Z!==void 0&&[...Z.members.values()].some(he=>!he.actor.lead&&(he.actor.state==="working"||he.actor.state==="arriving"||he.actor.state==="waiting")),O=(he,ve)=>{if(!I)return he;let be=he.radius*Math.tan(xn.degToRad(d.fov)/2);return{...he,target:he.target.clone().setY(he.target.y-2*ve*be/Math.sin(he.polar))}};if(V)return O({target:pr.clone().addScaledVector(y,I?0:-.9),radius:Ze(Ic)*.52,...Dc},.08);let H=t.centered===!0,ae=pr.clone().lerp(new U(pe.x,.75,pe.z),H?1:I?.85:.7).addScaledVector(y,H||I?0:-1.1);return O({target:ae,radius:Ze(Ic)*(we?.31:.38)*(H&&I?.85:1),...Dc},H?.06:.18)},rt=()=>{if(r==="backdrop")return it();if(Ae()){let pe=Qe(),we=new U(Math.cos(ho.azimuth),0,-Math.sin(ho.azimuth)).multiplyScalar(Ic*.3),y=new U(pr.x,pe/2-.5,pr.z).add(we),I=new U(B.x0-fa,Ch,B.z0-fa),V=new U(B.x1+fa,se.length*Ki+xv,B.z1+fa);return{target:y,radius:At(y,ho.polar,ho.azimuth,I,V)*1.04,...ho}}let Z=ze()?.index??0,te=pr.clone().setY(pr.y+Z*Ki);if(d.aspect<1){let pe=Z*Ki,we=new U(B.x0,pe,B.z0),y=new U(B.x1,pe+B.height,B.z1);return{target:te,radius:At(te,Pc.polar,Pc.azimuth,we,y)*1.02,...Pc}}return{target:te,radius:Ze(Ic),...Pc}},et=()=>{let Z=new Wn().setFromVector3(d.position.clone().sub(u.target));return{target:u.target.clone(),radius:Z.radius,polar:Z.phi,azimuth:Z.theta}},St=Z=>{u.target.copy(Z.target),d.position.setFromSpherical(new Wn(Z.radius,Z.polar,Z.azimuth)).add(Z.target),d.lookAt(Z.target)},kt=()=>{let Z=rt();u.minDistance=Z.radius*.45,u.maxDistance=Z.radius*1.5,u.minPolarAngle=.35,u.maxPolarAngle=Ae()?1.45:1.28,u.minAzimuthAngle=-.4,u.maxAzimuthAngle=1.5},Bt=Z=>{let te=rt();if(!Z||K||!Q){oe=null,u.enabled=r==="room",St(te),kt(),u.update();return}oe={from:et(),to:te,start:performance.now()/1e3},u.enabled=!1},_t=Z=>{if(!oe)return;let te=k0(Math.min(1,(Z-oe.start)/Lc)),{from:pe,to:we}=oe,y=Math.sin(te*Math.PI)*(Ae()?.04:.08);St({target:pe.target.clone().lerp(we.target,te),radius:xn.lerp(pe.radius,we.radius,te)*(1+y),polar:xn.lerp(pe.polar,we.polar,te),azimuth:xn.lerp(pe.azimuth,we.azimuth,te)}),Z-oe.start>=Lc&&(oe=null,u.enabled=r==="room",St(we),kt(),u.update())},Et=(Z,te=!1)=>{let pe=K||te?0:Lc,we=ze();for(let V of se){let O=xe()&&we!==void 0&&V.index>we.index;V.y.set(V.index*Ki+(O?zc:0),Z,pe)}let y=se.length*Ki;xe()?T||(T=!0,x=new pa(y+zc)):T=!1,x.set(y+(xe()&&we!==void 0?zc:0),Z,pe);let I=Ae()?`building|${se.length}`:`floor|${we?.index??0}`;I!==Se&&(Se=I,Bt(!te))},Y=Z=>{let{actor:te,tag:pe,bubble:we}=Z;pe.dataset.state=te.state,pe.dataset.lead=te.lead?"true":"false",pe.querySelector(".studio-tag-name").textContent=te.name,pe.querySelector(".studio-tag-state").textContent=te.stateLabel,pe.setAttribute("aria-label",`${te.name}: ${te.stateLabel}`),Z.tagSize=null,we.textContent=te.bubble??"",we.hidden=!te.bubble,we.dataset.state=te.state},Qt=Z=>{let{view:te}=Z;Z.sign.dataset.busy=te.busy?"true":"false",Z.sign.querySelector(".studio-floor-number").textContent=te.number,Z.sign.querySelector(".studio-floor-title").textContent=te.title,Z.sign.querySelector(".studio-floor-summary").textContent=te.summary,Z.sign.setAttribute("aria-label",`${te.number} ${te.title}: ${te.summary}`),Z.signWidth=Z.sign.offsetWidth},wt=(Z,te,pe,we)=>{let y=no(pe),I=!!te.leaves&&te.state!=="working"&&te.state!=="arriving"&&te.state!=="waiting"&&te.state!=="answering",V=new da(te.id,te.look,Z.first&&!I?y:Ph,t.accent,g);Z.first&&!I&&(V.heading=Math.atan2(y.face.x-y.x,y.face.z-y.z)),V.root.visible=!I,Z.group.add(V.root);let O=document.createElement("button");O.type="button",O.className="studio-tag",O.tabIndex=-1;let H=document.createElement("span");H.className="studio-tag-dot";let ae=document.createElement("span");ae.className="studio-tag-name";let he=document.createElement("span");he.className="studio-tag-state",O.append(H,ae,he),O.addEventListener("click",()=>i.pick(Z.id,te.id));let ve=document.createElement("div");ve.className="studio-bubble",e.append(ve,O);let be={person:V,actor:te,desk:pe,tag:O,bubble:ve,since:we,idleNext:we+4+Math.random()*6,idlePlace:null,spotSince:we,errands:new Set(te.errand?[te.errand]:[]),errand:null,gone:I,enters:0,key:I?Vs(aa):"",tagSize:null};return Y(be),be},z=Z=>{Z.person.dispose(),Z.tag.remove(),Z.bubble.remove()},v=(Z,te)=>{let pe=new ot;pe.userData.floorId=Z.id;let we=U0(S);we.aquarium.setFish(m),pe.add(we.group);let y=new ot;for(let O of Gi(E,g))y.add(O);pe.add(y);let I=document.createElement("button");I.type="button",I.className="studio-floor-sign",I.tabIndex=-1;for(let O of["studio-floor-number","studio-floor-title","studio-floor-summary"]){let H=document.createElement("span");H.className=O,I.append(H)}I.addEventListener("click",()=>i.pickFloor(Z.id)),I.style.visibility="hidden",e.append(I);let V={id:Z.id,index:te,view:Z,group:pe,room:we,posts:y,members:new Map,first:!0,notesSignature:"",y:new pa(te*Ki),sign:I,signWidth:0};return pe.position.y=te*Ki,c.add(pe),V},$=Z=>{for(let te of Z.members.values())z(te);Z.members.clear(),Z.room.dispose(),Z.group.removeFromParent(),Z.sign.remove()},ne=(Z,te,pe)=>{let we=new Set(te.map(V=>V.id));for(let[V,O]of Z.members)we.has(V)||(z(O),Z.members.delete(V));let y=1,I=0;for(let V of te){let O=V.lead?0:y++,H=Z.members.get(V.id);if(!H){let ae=wt(Z,V,O,pe);!Z.first&&!ae.gone&&(ae.enters=pe+_v*I++),Z.members.set(V.id,ae);continue}H.actor.state!==V.state&&(H.since=pe,V.state==="done"&&H.person.cheer(pe)),H.actor.spot!==V.spot&&(H.spotSince=pe),H.actor=V,H.desk=O,Y(H)}Z.first=!1},re=Z=>{let te=performance.now()/1e3,pe=j.size===0,we=new Set(Z.map(H=>H.id));for(let[H,ae]of j)we.has(H)||($(ae),j.delete(H));let y=[],I=[];Z.forEach((H,ae)=>{let he=j.get(H.id);he||(he=v(H,ae),j.set(H.id,he),I.push(he)),he.index=ae,he.view=H,Qt(he),ne(he,H.cast,te),y.push(he)});let V=xe();se=y,xe()?(!V||J!==null&&!j.has(J))&&(J=null):J=se[0]?.id??null;let O=ze();for(let H of I){let ae=xe()&&O!==void 0&&H.index>O.index,he=H.index*Ki+(ae?zc:0);H.y=new pa(he+(Ae()&&!pe&&!K?yv:0)),H.y.set(he,te,Lc),H.group.position.y=H.y.value(te)}Et(te,pe)},_e=(Z,te)=>{let pe=new Map,we=(y,I)=>{for(let V of y){let O=Vs(V);if(!pe.has(O))return pe.set(O,1),V}return I};for(let y of Z.members.values()){let{actor:I,person:V}=y,O=no(y.desk),H=I.state==="idle"||I.state==="stopped"||I.state==="done"&&te-y.since>O0;I.errand&&!y.errands.has(I.errand)&&(y.errands.add(I.errand),K||(y.errand={phase:"fetch",at:null})),y.errand&&(H||I.state==="waiting"||I.state==="failed")&&(y.errand=null);let ae=!!I.leaves&&(H||I.state==="failed"&&te-y.since>O0);!ae&&y.gone&&(y.gone=!1,V.root.visible=!0);let he;if(ae)he=aa,y.key===Vs(aa)&&!V.walking&&!y.gone&&(y.gone=!0,V.root.visible=!1);else if(y.errand){let be=y.errand,Fe=$e=>y.key===Vs($e)&&!V.walking;be.phase==="fetch"&&Fe(ah)?(be.at??(be.at=te),te-be.at>Sv&&(be.phase="carry")):be.phase==="carry"&&Fe(O)&&(y.errand=null),he=y.errand?.phase==="fetch"?ah:O}else if(H){if(!K&&r==="room"&&te>y.idleNext&&!V.walking){let be=[O,...io].filter(Fe=>Fe===O||!pe.has(Vs(Fe)));y.idlePlace=be[Math.floor(Math.random()*be.length)]??O,y.idleNext=te+(I.lead?22:12)+Math.random()*16}he=y.idlePlace??O}else y.idlePlace=null,y.idleNext=te+6,he=I.spot==="shelf"?we(Of,O):I.spot==="terminal"?we(kf,O):I.spot==="sandbox"?we(Hf,O):I.spot==="door"?we([Vf],O):I.spot==="table"?we(I.lead?[ds[3],...ds]:ds,O):I.spot==="board"?we([Bf],O):I.spot==="window"?mc[te-y.spotSince>Mv&&!K?Math.floor((te-y.spotSince)/7)%2:0]:O;te<y.enters&&(he={x:Ph.x,z:Ph.z,face:Ih,sit:!1}),pe.set(Vs(he),1);let ve=Vs(he);ve!==y.key&&(y.key=ve,V.goTo(he,X.path(V.position,he))),V.action=Cv(y,he)}},Pe=(Z,te)=>{let{room:pe,members:we}=Z,y=new Map;for(let me of we.values())me.person.seated&&me.key===Vs(no(me.desk))&&y.set(me.desk,me);pe.screens.forEach((me,qt)=>{let dt=y.get(qt),Sn=dt?.person.action,Zn=Sn==="type"||Sn==="think"||Sn==="browse",$n=Sn==="browse";me.emissive.set($n?t.dark?"#8ab4ea":"#9cc3f2":Zn?t.dark?"#3d7bd9":"#4b8fe6":"#203048"),me.emissiveIntensity=Zn?($n?1:.9)+(K?0:Math.sin(te*($n?3:7)+qt)*($n?.14:.08)):dt?.45:.25});let I=[...we.values()].filter(me=>!me.actor.lead&&(me.actor.state==="working"||me.actor.state==="arriving")),V=I.map(me=>me.actor.look.shirt).join();if(V!==Z.notesSignature){Z.notesSignature=V;for(let me of[...pe.notes.children])pe.notes.remove(me),me.material.dispose();I.forEach((me,qt)=>{let dt=new Ve(bv,new Ct({color:me.actor.look.shirt,roughness:.9}));dt.position.set(0,.22-Math.floor(qt/2)*.28,-.45+qt%2*.32),dt.rotation.x=(qt%2?-1:1)*.06,pe.notes.add(dt)})}let O=we.get("lead"),he=[...we.values()].every(me=>me.actor.lead)&&O!==void 0&&(O.actor.state==="working"||O.actor.state==="answering"||O.actor.state==="waiting"||O.errand!==null)?t.dark?6:2.5:0;pe.deskLamp.intensity+=(he-pe.deskLamp.intensity)*(K?1:.08),pe.printout.visible=[...we.values()].some(me=>me.errand?.phase==="fetch");let ve=[...we.values()].some(me=>Math.hypot(me.person.position.x-B0.x,me.person.position.z-B0.z)<1),be=pe.sandbox.door,$e=(pt.door.x0+pt.door.x1)/2-(ve?(pt.door.x1-pt.door.x0)*.9:0);be.position.x+=($e-be.position.x)*(K?1:.12);let at=[...we.values()].some(me=>me.actor.spot==="sandbox"&&me.person.action==="operate"&&!me.person.walking),Be=[...we.values()].some(me=>me.actor.spot==="door"&&me.actor.state==="waiting"),mt=K?1:.75+Math.sin(te*3)*.25;pe.sandbox.strip.color.set(at?"#38d39f":Be?"#f2b33d":t.dark?"#3a4558":"#c4ccd6"),(at||Be)&&pe.sandbox.strip.color.multiplyScalar(mt*1.4);let Xt=[...we.values()].some(me=>!me.gone&&Math.hypot(me.person.position.x-Ih.x,me.person.position.z-Ih.z)<1.3);pe.entrance.rotation.y+=((Xt?vv:0)-pe.entrance.rotation.y)*(K?1:.14);let Lt=[...we.values()].some(me=>me.actor.state==="working"&&me.actor.spot==="table");pe.ring.visible=Lt,Lt&&!K&&(pe.ring.rotation.z=te*.8,pe.ring.position.y=.95+Math.sin(te*2)*.03);let It=[...we.values()].some(me=>me.person.action==="operate"&&!me.person.walking);pe.leds.forEach((me,qt)=>{me.color.setScalar(It&&!K?Math.sin(te*9+qt*Math.PI)>0?1.6:.25:.7)});let $t=new Date;pe.clock.minute.rotation.z=-(($t.getMinutes()+$t.getSeconds()/60)/60)*Math.PI*2,pe.clock.hour.rotation.z=-(($t.getHours()%12+$t.getMinutes()/60)/12)*Math.PI*2},le=Z=>{let te=oe===null&&x.done(Z);for(let ae of se)ae.group.position.y=ae.y.value(Z),te&&(te=ae.y.done(Z));C.position.y=x.value(Z);let pe=ze(),we=xe()&&(pe===void 0||!te);C.visible=we,P.visible=we,D.position.y=we?Ch-.01:(pe?.group.position.y??0)-.26;for(let ae of se){let he=!xe()||ae===pe;ae.group.visible=we||he,ae.posts.visible=we,ae.room.lamps.forEach((ve,be)=>{ve.visible=he&&te||we&&be===0}),ae.room.deskLamp.visible=he&&te}let y=we?Qe():B.height,I=we?y/2-.5:(pe?.index??0)*Ki+1,V=we?Math.max(9,(15+.66*y)/2+1):9,O=`${I.toFixed(2)}|${V.toFixed(2)}`;if(O!==Te){Te=O,h.target.position.set(0,I,0),h.position.copy(zh).multiplyScalar(1+V/zh.length()).add(h.target.position);let ae=h.shadow.camera;ae.left=-V,ae.right=V,ae.top=V,ae.bottom=-V,ae.far=2*(zh.length()+V)+10,ae.updateProjectionMatrix()}let H=`${pe===void 0&&xe()?"building":"floor"}|${te}`;return H!==ge&&(ge=H,e.dataset.view=pe===void 0&&xe()?"building":"floor",e.dataset.moving=te?"false":"true"),te},de=new U,Re=(Z,te,pe)=>(de.set(Z,te,pe).project(d),{x:(de.x*.5+.5)*n.clientWidth,y:(-de.y*.5+.5)*n.clientHeight,z:de.z,visible:de.z<1&&Math.abs(de.x)<1.2&&Math.abs(de.y)<1.2}),He=Z=>{let te=et(),pe=it(),we=K?1:1-Math.exp(-Z*1.4);return te.target.distanceTo(pe.target)+Math.abs(te.radius-pe.radius)*.2+Math.abs(te.polar-pe.polar)+Math.abs(te.azimuth-pe.azimuth)<.01?!1:(St({target:te.target.lerp(pe.target,we),radius:xn.lerp(te.radius,pe.radius,we),polar:xn.lerp(te.polar,pe.polar,we),azimuth:xn.lerp(te.azimuth,pe.azimuth,we)}),!0)},De=()=>{let Z=ze(),te=Ae()&&oe===null;for(let pe of se){let we=pe.group.position.y,y=(!xe()||pe===Z)&&oe===null,I=[...pe.members.values()].map(ae=>({member:ae,point:Re(ae.person.position.x,we+ae.person.top+.12,ae.person.position.z)})).sort((ae,he)=>ae.point.z-he.point.z),V=[];for(let{member:ae,point:he}of I){let ve=y&&he.visible&&!ae.gone,be=!1;if(ve){let $e=ae.tagSize;$e||(ae.tag.dataset.compact="false",$e=[ae.tag.offsetWidth,ae.tag.offsetHeight],$e[0]>0&&(ae.tagSize=$e));let[at,Be]=$e,mt=[he.x-at/2,he.y-Be,he.x+at/2,he.y];be=V.some(([Xt,Lt,It,$t])=>mt[0]<It+2&&mt[2]>Xt-2&&mt[1]<$t+2&&mt[3]>Lt-2),be||V.push(mt)}ae.tag.dataset.compact!==String(be)&&(ae.tag.dataset.compact=String(be)),ae.tag.style.transform=`translate(${he.x.toFixed(1)}px, ${he.y.toFixed(1)}px) translate(-50%, -100%)`,ae.bubble.style.transform=`translate(${he.x.toFixed(1)}px, ${(he.y-30).toFixed(1)}px) translate(-50%, -100%)`,ae.tag.style.visibility=ve?"visible":"hidden",ae.bubble.style.visibility=ve?"visible":"hidden";let Fe=String(Math.round((1-he.z)*1e4));ae.tag.style.zIndex=Fe,ae.bubble.style.zIndex=Fe}let O=Re(B.x1+.4,we+B.height*.5,B.z0+.6),H=Math.max(8,Math.min(O.x+12,n.clientWidth-pe.signWidth-8));pe.sign.style.transform=`translate(${H.toFixed(1)}px, ${O.y.toFixed(1)}px) translate(0, -50%)`,pe.sign.style.visibility=te&&O.visible?"visible":"hidden",pe.sign.dataset.hover=ie===pe.id?"true":"false"}},Ce=()=>{l.setPixelRatio(a());let Z=Math.max(1,n.clientWidth),te=Math.max(1,n.clientHeight);l.setSize(Z,te,!1),d.aspect=Z/te,d.updateProjectionMatrix(),!Q&&n.clientWidth>0&&(Q=!0,Bt(!1))},Ge=new ResizeObserver(()=>{Ce(),Dn()});Ge.observe(n),Ce();let We=new nr,qe=new Ye,W=null,Le=Z=>{for(let te=Z;te;te=te.parent)if(typeof te.userData.floorId=="string")return te.userData.floorId;return null},ue=Z=>{if(oe)return null;let te=l.domElement.getBoundingClientRect();if(qe.set((Z.clientX-te.left)/te.width*2-1,-((Z.clientY-te.top)/te.height)*2+1),We.setFromCamera(qe,d),Ae()){let I=We.intersectObjects(se.map(O=>O.group),!0)[0],V=I?Le(I.object):null;return V?{floor:V,person:null}:null}let pe=ze()??se[0];if(!pe)return null;let we=We.intersectObjects([...pe.members.values()].filter(I=>!I.gone).map(I=>I.person.root),!0)[0],y=we?we.object.userData.personId??null:null;return y?{floor:pe.id,person:y}:null},Ie=0,Ne=()=>{Ie=performance.now()+1500,Dn()},k=Z=>{W={x:Z.clientX,y:Z.clientY},Ne()},ce=Z=>{if(W&&Math.hypot(Z.clientX-W.x,Z.clientY-W.y)<5){let te=Lh(e,Z.clientX,Z.clientY),pe=te?null:ue(Z);te?te.click():pe?.person?i.pick(pe.floor,pe.person):pe&&i.pickFloor(pe.floor)}W=null},fe=Z=>{if(Z.buttons){Ne();return}let te=ue(Z);ie=te&&!te.person?te.floor:null,l.domElement.style.cursor=te?"pointer":"grab"},ye=()=>{ie=null};l.domElement.addEventListener("pointerdown",k),l.domElement.addEventListener("pointerup",ce),l.domElement.addEventListener("pointermove",fe),l.domElement.addEventListener("pointerleave",ye),l.domElement.addEventListener("wheel",Ne,{passive:!0});let Me=Z=>Z.preventDefault();l.domElement.addEventListener("webglcontextlost",Me);let lt=()=>Dn();l.domElement.addEventListener("webglcontextrestored",lt);let ke=0,Ft=performance.now(),Ht=0,rn=0,fn=0,Ln=!0,fs=performance.now(),gr=!0,Hn=!0,zi=0,ps=0,uo=()=>se.some(Z=>[...Z.members.values()].some(te=>te.actor.state==="working"||te.actor.state==="answering"||te.actor.state==="arriving"||te.actor.state==="waiting")),Gs=()=>{cancelAnimationFrame(ke),window.clearTimeout(zi),ke=0,zi=0};function Dn(){fs=performance.now(),gr=!0,n.dataset.sleeping="false",ke===0&&Hn&&!q&&!document.hidden&&(window.clearTimeout(zi),zi=0,Ft=performance.now(),ke=requestAnimationFrame(Xs))}let Ws=Z=>{if(Z<=50){ke=requestAnimationFrame(Xs);return}zi=window.setTimeout(()=>{zi=0,ke===0&&Hn&&!q&&!document.hidden&&(ke=requestAnimationFrame(Xs))},Z-16)},ma=Z=>oe?F0:r==="backdrop"?Ln||Z<ps?Av:Rv:Ln||Z<Ie||Z<ps?F0:Ev,Xs=Z=>{if(ke=0,q||!Hn||document.hidden)return;let te=ma(Z);if(Z-Ht<te-2){Ws(te-(Z-Ht));return}Ht=Z;let pe=performance.now(),we=Math.min(.05,(Z-Ft)/1e3)*o;Ft=Z;let y=Z/1e3,I=!1;if(!F)for(let O of se){_e(O,y);for(let H of O.members.values())H.person.update(we,y,K),I||(I=H.person.walking);Pe(O,y),O.room.aquarium.tick(y,we,K)}Ln=le(y)===!1||I||oe!==null,oe?_t(y):r==="backdrop"?Ln=He(we)||Ln:u.update(),(Ln||gr||Z<ps)&&(l.shadowMap.needsUpdate=!0,gr=!1),l.render(c,d),r==="room"&&De(),fn+=performance.now()-pe,rn+=1,rn>=60&&(n.dataset.drawCalls=String(l.info.render.calls),n.dataset.triangles=String(l.info.render.triangles),n.dataset.frameMs=(fn/rn).toFixed(2),rn=0,fn=0);let V=performance.now();(Ln||V<Ie||V<ps||uo()&&!F)&&(fs=V),V-fs<wv?Ws(ma(V)):n.dataset.sleeping="true"},fo=()=>{document.hidden||Dn()};return document.addEventListener("visibilitychange",fo),ke=requestAnimationFrame(Xs),{update(Z){q||(re(Z),Dn())},focus(Z){q||!xe()||(J=Z!==null&&j.has(Z)?Z:null,Et(performance.now()/1e3),Dn())},setPaused(Z){F=Z,Dn()},setModel(Z){let te=i0(Z);if(te!==m){m=te;for(let pe of j.values())pe.room.aquarium.setFish(m);Dn()}},setMode(Z){q||Z===r||(r=Z,n.dataset.mode=Z,u.enabled=!1,Ce(),Bt(!0),Dn())},setActive(Z){q||Z===Hn||(Hn=Z,n.dataset.active=String(Z),Hn?Dn():Gs())},resetView(){Bt(!0),Dn()},exercise(Z){q||(ps=performance.now()+Z,Dn())},frame(){return l.shadowMap.needsUpdate=!0,l.render(c,d),l.domElement},calm(){return!Ln},dispose(){q=!0,Gs(),document.removeEventListener("visibilitychange",fo),Ge.disconnect(),l.domElement.removeEventListener("pointerdown",k),l.domElement.removeEventListener("pointerup",ce),l.domElement.removeEventListener("pointermove",fe),l.domElement.removeEventListener("pointerleave",ye),l.domElement.removeEventListener("wheel",Ne),l.domElement.removeEventListener("webglcontextlost",Me),l.domElement.removeEventListener("webglcontextrestored",lt),u.dispose();for(let Z of j.values())$(Z);j.clear(),se=[],C.removeFromParent(),P.removeFromParent();for(let Z of[C,P])Z.traverse(te=>{te instanceof Ve&&te.geometry.dispose()});for(let Z of E)Z.geometry.dispose();D.removeFromParent(),D.geometry.dispose(),D.material.dispose(),N.dispose(),S.dispose(),hc(g),l.dispose(),l.forceContextLoss(),l.domElement.remove()}}}var Pv=1e3/30,Iv=1e3/12,zv=4e3,Lv=1.1,Dv=.7,Dh=new U(-5,11,8),Nh="__hover",Nv=6e4,mr=null,V0=0;function Uh({renderer:n,finishes:e}){hc(e),n.dispose(),n.forceContextLoss()}function Uv(){window.clearTimeout(V0);let n=mr;if(mr=null,n&&!n.renderer.getContext().isContextLost())return n;n&&Uh(n);let e=new ta({antialias:!0,alpha:!0,powerPreference:"low-power"});return e.shadowMap.enabled=!0,e.shadowMap.type=rs,e.shadowMap.autoUpdate=!1,e.outputColorSpace=Jt,e.toneMapping=sr,e.domElement.classList.add("studio-canvas"),e.domElement.setAttribute("aria-hidden","true"),{renderer:e,finishes:dc()}}function Fv(n){n.renderer.domElement.remove(),mr&&Uh(mr),mr=n,V0=window.setTimeout(()=>{mr===n&&(mr=null,Uh(n))},Nv)}function Ov(n){return n<.5?4*n*n*n:1-(-2*n+2)**3/2}function Bv(n){return 1-(1-n)**3}function kv(n){return n*n*(2-n)}function G0(n,e,t,i,s){let r=performance.now(),a=Uv(),{renderer:o}=a;o.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),o.toneMappingExposure=t.dark?1.05:1,o.domElement.style.cursor="",delete n.dataset.drawn,delete n.dataset.leaving,n.prepend(o.domElement);let l=new Js,c=new an(30,1,.5,260),d=new ca(c,o.domElement);d.enableDamping=!0,d.dampingFactor=.08,d.enablePan=!1,d.rotateSpeed=.6,d.zoomSpeed=.8,l.add(new tr(t.dark?"#9fb0e0":"#fff6ea",t.dark?"#3a3040":"#b8a48c",t.dark?1.35:1.5));let u=new ss(t.dark?"#b9c8ff":"#fff1dc",t.dark?1.5:2.2);u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.camera.near=1,u.shadow.bias=-6e-4,u.shadow.radius=3,l.add(u,u.target);let h=new ss(t.dark?"#5b4b8a":"#cfe3ff",t.dark?.35:.6);h.position.set(9,5,-3),l.add(h);let{finishes:p}=a,g=new ot;l.add(g);let S=t.reducedMotion,m=[],f=i({root:g,finishes:p,options:t,still:S,pickable(k,ce){k.traverse(fe=>{typeof ce=="function"?fe.userData.pickInstance=ce:fe.userData.pick=ce}),m.push(k)}}),{min:b,max:R}=f.frame,M=new U((b.x+R.x)/2,(b.y+R.y)/2,(b.z+R.z)/2),E=Math.max(R.x-b.x,R.z-b.z)/2+2;u.target.position.copy(M),u.position.copy(Dh).multiplyScalar(1+E/Dh.length()).add(M),Object.assign(u.shadow.camera,{left:-E,right:E,top:E,bottom:-E,far:2*(Dh.length()+E)+10}),u.shadow.camera.updateProjectionMatrix();let w=(f.lamps??[]).map(k=>{let ce=new Oi(k.colour??"#ffcf8a",t.dark?9:2.5,9,1.4);return ce.position.set(k.x,k.y,k.z),l.add(ce),ce}),C=(k,ce,fe)=>{let ye=new U().setFromSpherical(new Wn(1,ce,fe)),Me=new U(0,1,0).cross(ye).normalize(),lt=ye.clone().cross(Me),ke=Math.tan(xn.degToRad(c.fov)/2),Ft=ke*c.aspect,Ht=new U,rn=0;for(let fn=0;fn<8;fn+=1){Ht.set(fn&1?R.x:b.x,fn&2?R.y:b.y,fn&4?R.z:b.z).sub(k);let Ln=Ht.dot(ye);rn=Math.max(rn,Ln+Math.abs(Ht.dot(Me))/Ft,Ln+Math.abs(Ht.dot(lt))/ke)}return rn},x=()=>{let k=c.aspect<1,ce=k?Math.max(.45,f.frame.polar-.25):f.frame.polar;return{target:M.clone(),radius:C(M,ce,f.frame.azimuth)*(k?.9:1.03),polar:ce,azimuth:f.frame.azimuth}},T=()=>{let k=new Wn().setFromVector3(c.position.clone().sub(d.target));return{target:d.target.clone(),radius:k.radius,polar:k.phi,azimuth:k.theta}},A=k=>{d.target.copy(k.target),c.position.setFromSpherical(new Wn(k.radius,k.polar,k.azimuth)).add(k.target),c.lookAt(k.target)},P=()=>{let k=x();d.minDistance=k.radius*.4,d.maxDistance=k.radius*1.5,d.minPolarAngle=.3,d.maxPolarAngle=1.4,d.minAzimuthAngle=k.azimuth-1.1,d.maxAzimuthAngle=k.azimuth+1},L=null,G=!1,N=(k,ce,fe,ye=Ov,Me=!1)=>{if(S||ce<=0){A(k),d.update(),fe?.();return}L={from:T(),to:k,start:performance.now()/1e3,seconds:ce,easing:ye,...Me?{arriving:Me}:{},...fe?{done:fe}:{}},d.enabled=!1},D=k=>{if(!L)return;let ce=L.easing(Math.min(1,(k-L.start)/L.seconds)),{from:fe,to:ye}=L;if(A({target:fe.target.clone().lerp(ye.target,ce),radius:xn.lerp(fe.radius,ye.radius,ce),polar:xn.lerp(fe.polar,ye.polar,ce),azimuth:xn.lerp(fe.azimuth,ye.azimuth,ce)}),k-L.start>=L.seconds){let Me=L.done;L=null,d.enabled=!0,d.update(),Me?.()}},X=new Map,j=!0,se=performance.now(),K=4e3,F=k=>{let{actor:ce,tag:fe,bubble:ye}=k;fe.dataset.state=ce.state,fe.querySelector(".studio-tag-name").textContent=ce.name,fe.querySelector(".studio-tag-state").textContent=ce.stateLabel,fe.setAttribute("aria-label",`${ce.name}: ${ce.stateLabel}`),ye.textContent=ce.bubble??"",ye.hidden=!ce.bubble,ye.dataset.state=ce.state},q=k=>{let ce=j||performance.now()-se<K,fe=ce||!f.floor?k.place:f.floor.door,ye=new da(k.id,k.look,fe,t.accent,p);ce&&(ye.heading=Math.atan2(k.place.face.x-k.place.x,k.place.face.z-k.place.z)),g.add(ye.root);let Me=document.createElement("button");Me.type="button",Me.className="studio-tag",Me.tabIndex=-1;for(let Ft of["studio-tag-dot","studio-tag-name","studio-tag-state"]){let Ht=document.createElement("span");Ht.className=Ft,Me.append(Ht)}Me.addEventListener("click",()=>{ke.actor.pick&&s.pick(ke.actor.pick)});let lt=document.createElement("div");lt.className="studio-bubble",e.append(lt,Me);let ke={person:ye,actor:k,tag:Me,bubble:lt,key:""};return F(ke),ke},J=k=>{k.person.dispose(),k.tag.remove(),k.bubble.remove()},oe=new Map,Te={},Se=null,ge=k=>{for(let[ce,fe]of oe)k[ce]||(fe.element.remove(),oe.delete(ce));for(let[ce,fe]of Object.entries(k)){let ye=oe.get(ce);if(!ye){let ke=document.createElement("button");ke.type="button",ke.className="studio-floor-sign place-sign",ke.tabIndex=-1;for(let Ft of["studio-floor-title","studio-floor-summary"]){let Ht=document.createElement("span");Ht.className=Ft,ke.append(Ht)}ke.addEventListener("click",()=>{let Ft=oe.get(ce)?.label.pick;Ft&&s.pick(Ft)}),e.append(ke),ye={element:ke,label:fe,width:0,height:0},oe.set(ce,ye)}ye.label=fe;let{element:Me}=ye;Me.dataset.busy=fe.tone==="busy"?"true":"false",Me.dataset.tone=fe.tone??"",Me.dataset.pick=fe.pick?"true":"false",Me.querySelector(".studio-floor-title").textContent=fe.title;let lt=Me.querySelector(".studio-floor-summary");lt.textContent=fe.detail??"",lt.hidden=!fe.detail,Me.setAttribute("aria-label",fe.detail?`${fe.title}: ${fe.detail}`:fe.title),ye.width=Me.offsetWidth,ye.height=Me.offsetHeight}},Q=!1,ie=!1,xe=k=>{let ce=performance.now()/1e3,{people:fe,labels:ye}=f.update(k,ce),Me=new Set(fe.map(ke=>ke.id));for(let[ke,Ft]of X)Me.has(ke)||(J(Ft),X.delete(ke));for(let ke of fe){let Ft=X.get(ke.id);Ft?(Ft.actor.state!==ke.state&&ke.state==="done"&&Ft.person.cheer(ce),Ft.actor=ke,F(Ft)):X.set(ke.id,q(ke))}j=!1,Te=ye;let lt=Se?f.hover?.(Se)??null:null;ge(lt?{...ye,[Nh]:lt}:ye)},ze=new U,Ae=(k,ce,fe)=>(ze.set(k,ce,fe).project(c),{x:(ze.x*.5+.5)*n.clientWidth,y:(-ze.y*.5+.5)*n.clientHeight,z:ze.z,visible:ze.z<1&&Math.abs(ze.x)<1.15&&Math.abs(ze.y)<1.15}),Ze=()=>{for(let ye of X.values()){let Me=Ae(ye.person.position.x,ye.person.top+.12,ye.person.position.z),lt=Me.visible;ye.tag.style.transform=`translate(${Me.x.toFixed(1)}px, ${Me.y.toFixed(1)}px) translate(-50%, -100%)`,ye.bubble.style.transform=`translate(${Me.x.toFixed(1)}px, ${(Me.y-30).toFixed(1)}px) translate(-50%, -100%)`,ye.tag.style.visibility=lt?"visible":"hidden",ye.bubble.style.visibility=lt?"visible":"hidden";let ke=String(Math.round((1-Me.z)*1e4));ye.tag.style.zIndex=ke,ye.bubble.style.zIndex=ke}let k=(ye,Me)=>ye===Nh?0:Me.label.tone==="alert"?1:Me.label.tone==="busy"?2:3,ce=[...oe.entries()].map(([ye,Me])=>({id:ye,sign:Me,point:Ae(Me.label.at.x,Me.label.at.y,Me.label.at.z)})).sort((ye,Me)=>k(ye.id,ye.sign)-k(Me.id,Me.sign)||ye.point.z-Me.point.z),fe=[];for(let{sign:ye,point:Me}of ce){let lt=Math.max(8,Math.min(Me.x-ye.width/2,n.clientWidth-ye.width-8)),ke=[lt,Me.y-ye.height,lt+ye.width,Me.y],Ft=!fe.some(([rn,fn,Ln,fs])=>ke[0]<Ln+3&&ke[2]>rn-3&&ke[1]<fs+3&&ke[3]>fn-3),Ht=Me.visible&&Ft;Ht&&fe.push(ke),ye.element.style.transform=`translate(${lt.toFixed(1)}px, ${Me.y.toFixed(1)}px) translate(0, -100%)`,ye.element.style.visibility=Ht?"visible":"hidden",ye.element.style.zIndex=String(Math.round((1-Me.z)*1e4))}e.dataset.moving=L?"true":"false"},At=!1,Qe=!1,it=null,rt=()=>{!it||!Qe||(N(it,Lv,void 0,Bv,!0),it=null)},et=()=>{let k=Math.max(1,n.clientWidth),ce=Math.max(1,n.clientHeight);if(o.setSize(k,ce,!1),c.aspect=k/ce,c.updateProjectionMatrix(),!At&&n.clientWidth>0){At=!0;let fe=x();A({...fe,radius:fe.radius*1.25,polar:Math.max(.35,fe.polar-.12),azimuth:fe.azimuth+.22}),P(),it=fe,rt()}else At&&!G&&(P(),L?.arriving?L.to=x():it?it=x():L||(A(x()),d.update()))},St=new ResizeObserver(()=>{et(),qe()});St.observe(n),et();let kt=new nr,Bt=new Ye,_t=null,Et=0,Y=k=>{if(L)return null;let ce=o.domElement.getBoundingClientRect();Bt.set((k.clientX-ce.left)/ce.width*2-1,-((k.clientY-ce.top)/ce.height)*2+1),kt.setFromCamera(Bt,c);let fe=[...X.values()].map(ye=>ye.person.root);for(let ye of kt.intersectObjects([...fe,...m],!0)){let Me=ye.object.userData.personId,lt=ye.object.userData.pickInstance,ke=Me?X.get(Me)?.actor.pick:lt&&ye.instanceId!==void 0?lt(ye.instanceId):ye.object.userData.pick;if(ke)return ke}return null},Qt=k=>{_t={x:k.clientX,y:k.clientY},Et=performance.now()+1500,G=!0,qe()},wt=k=>{if(_t&&Math.hypot(k.clientX-_t.x,k.clientY-_t.y)<5){let ce=Lh(e,k.clientX,k.clientY),fe=ce?null:Y(k);ce?ce.click():fe&&s.pick(fe)}_t=null},z=k=>{if(k.buttons){Et=performance.now()+1500,qe();return}let ce=Y(k);if(o.domElement.style.cursor=ce?"pointer":"grab",ce!==Se){Se=ce;let fe=ce?f.hover?.(ce)??null:null;ge(fe?{...Te,[Nh]:fe}:Te)}},v=()=>{Se!==null&&(Se=null,ge(Te))},$=()=>{Et=performance.now()+1500,G=!0,qe()},ne=k=>k.preventDefault();o.domElement.addEventListener("pointerdown",Qt),o.domElement.addEventListener("pointerup",wt),o.domElement.addEventListener("pointermove",z),o.domElement.addEventListener("pointerleave",v),o.domElement.addEventListener("wheel",$,{passive:!0}),o.domElement.addEventListener("webglcontextlost",ne);let re=()=>qe();o.domElement.addEventListener("webglcontextrestored",re);let _e=0,Pe=0,le=performance.now(),de=!0,Re=0,He=0,De=performance.now(),Ce=!0,Ge=()=>[...X.values()].some(k=>k.actor.state==="working"||k.actor.state==="waiting"),We=0;function qe(){De=performance.now(),Ce=!0,n.dataset.sleeping="false",_e===0&&!ie&&!document.hidden&&Qe&&(window.clearTimeout(We),We=0,le=performance.now(),_e=requestAnimationFrame(ue))}let W=k=>{if(k<=50){_e=requestAnimationFrame(ue);return}We=window.setTimeout(()=>{We=0,_e===0&&!ie&&!document.hidden&&(_e=requestAnimationFrame(ue))},k-16)},Le=k=>de||k<Et||L?Pv:Iv,ue=k=>{if(_e=0,ie||document.hidden)return;let ce=Le(k);if(k-Pe<ce-2){W(ce-(k-Pe));return}Pe=k;let fe=performance.now(),ye=Math.min(.05,(k-le)/1e3);le=k;let Me=k/1e3,lt=!1;if(!Q){for(let Ft of X.values()){let{actor:Ht,person:rn}=Ft,fn=`${Ht.place.x.toFixed(2)},${Ht.place.z.toFixed(2)}`;fn!==Ft.key&&(Ft.key=fn,rn.goTo(Ht.place,f.floor?f.floor.grid.path(rn.position,Ht.place):[Ht.place])),rn.action=Ht.action,rn.update(ye,Me,S),lt||(lt=rn.walking)}lt=f.tick(Me,ye)||lt}de=lt||L!==null,L?D(Me):d.update(),(de||Ce)&&(o.shadowMap.needsUpdate=!0,Ce=!1),o.render(l,c),Ze(),n.dataset.drawn!=="true"&&(n.dataset.drawn="true",n.dataset.firstFrameMs=String(Math.round(performance.now()-r))),He+=performance.now()-fe,Re+=1,Re>=60&&(n.dataset.drawCalls=String(o.info.render.calls),n.dataset.triangles=String(o.info.render.triangles),n.dataset.frameMs=(He/Re).toFixed(2),Re=0,He=0);let ke=performance.now();(de||ke<Et||Ge()&&!Q)&&(De=ke),ke-De<zv?W(Le(ke)):n.dataset.sleeping="true"},Ie=()=>{document.hidden||qe()};document.addEventListener("visibilitychange",Ie);let Ne=()=>{ie||Qe||(Qe=!0,rt(),qe())};return typeof o.compileAsync=="function"?o.compileAsync(l,c).then(Ne,Ne):Ne(),{update(k){ie||(xe(k),qe())},setPaused(k){Q=k,qe()},resetView(){N(x(),.9),qe()},approach(k){let ce=f.target?.(k);if(!ce||ie)return Promise.resolve();let fe=T();return qe(),n.dataset.leaving="true",new Promise(ye=>N({target:new U(ce.x,ce.y,ce.z),radius:fe.radius*.35,polar:Math.min(fe.polar+.15,1.3),azimuth:fe.azimuth},Dv,ye,kv))},dispose(){ie=!0,cancelAnimationFrame(_e),window.clearTimeout(We),document.removeEventListener("visibilitychange",Ie),St.disconnect(),o.domElement.removeEventListener("pointerdown",Qt),o.domElement.removeEventListener("pointerup",wt),o.domElement.removeEventListener("pointermove",z),o.domElement.removeEventListener("pointerleave",v),o.domElement.removeEventListener("wheel",$),o.domElement.removeEventListener("webglcontextlost",ne),o.domElement.removeEventListener("webglcontextrestored",re),d.dispose();for(let k of X.values())J(k);X.clear();for(let k of oe.values())k.element.remove();oe.clear(),f.dispose();for(let k of w)k.dispose();u.dispose(),h.dispose(),g.removeFromParent(),Fv(a)}}}var Hv={campus:zf,library:$f,site:Kf,duty:Xf,desk:Wf};window.AgentStudio={createStudioScene:H0,createPlaceScene:G0,places:Hv};})();
