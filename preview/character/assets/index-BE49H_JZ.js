(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ar=`attached`,vs=1e3,_u=1001,vu=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,ee=33778,te=33779,ne=35840,F=35841,re=35842,I=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,st=2302,L=2303,ct=2400,lt=2401,ut=2402,R=2500,dt=3200,ft=`srgb`,z=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=2e3;function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var yt={};function bt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function St(...e){let t=e.join(` `);t in yt||(yt[t]=!0,B(...e))}var Ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},wt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Et=1234567,en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Tt[e&255]+Tt[e>>8&255]+Tt[e>>16&255]+Tt[e>>24&255]+`-`+Tt[t&255]+Tt[t>>8&255]+`-`+Tt[t>>16&15|64]+Tt[t>>24&255]+`-`+Tt[n&63|128]+Tt[n>>8&255]+`-`+Tt[n>>16&255]+Tt[n>>24&255]+Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function rn(e,t){return(e%t+t)%t}function an(e,t,n){return(1-n)*e+n*t}function on(e){return 2**Math.floor(Math.log2(e))}function sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var un={DEG2RAD:en,RAD2DEG:tn,generateUUID:nn,clamp:H,euclideanModulo:rn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:an,damp:function(e,t,n,r){return an(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(rn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Et=e);let t=Et+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*en},radToDeg:function(e){return e*tn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:on,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ln,denormalize:cn},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new W,pn=new dn,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return St(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mn.makeScale(e,t)),this}rotate(e){return St(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mn.makeRotation(-e)),this}translate(e,t){return St(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mn=new G,hn=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gn=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_n=function(){let e={enabled:!0,workingColorSpace:z,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[z]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=vt(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new W,er=class e extends wt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_u,i=_u,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=nn(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x-=Math.floor(e.x);break;case _u:e.x=e.x<0?0:1;break;case vu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y-=Math.floor(e.y);break;case _u:e.y=e.y<0?0:1;break;case vu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends wt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=_u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=_u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new W,sr=new K,cr=new W(0,0,0),lr=new W(1,1,1),ur=new W,dr=new W,fr=new W,pr=new K,mr=new dn,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new W,yr=new dn,br=new K,xr=new W,Sr=new W,Cr=new W,wr=new dn,Tr=new W(1,0,0),Er=new W(0,1,0),ei=new W(0,0,1),ti={type:`added`},ni={type:`removed`},ri={type:`childadded`,child:null},ii={type:`childremoved`,child:null},ai=!0,oi=!0,si=class e extends wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new hr,r=new dn,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new G}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=ai,this.matrixWorldAutoUpdate=oi,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(ei,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi=e}};si.DEFAULT_UP=new W(0,1,0);var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_n.workingColorSpace){return this.r=e,this.g=t,this.b=n,_n.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_n.workingColorSpace){if(e=rn(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return _n.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=di[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return _n.workingToColorSpace(hi.copy(this),e),Math.round(H(hi.r*255,0,255))*65536+Math.round(H(hi.g*255,0,255))*256+Math.round(H(hi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_n.workingColorSpace){return _n.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=ft){_n.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi),fi.s===0&&(fi.h=pi.h),pi.s===0&&(pi.h=fi.h);let n=an(fi.h,pi.h,t),r=an(fi.s,pi.s,t),i=an(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new q;q.NAMES=di;var gi=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new W,vi=new W,yi=new W,bi=new W,xi=new W,Si=new W,Ci=new W,wi=new W,Ti=new W,Ei=new W,ea=new tr,ta=new tr,na=new tr,ra=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),!ya(va,ca,la,ua,ha)))return!1;da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return ya(t,ca,la,ua,ha)?(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],ya(t,ca,la,ua,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new W,new W,new W,new W,new W,new W,new W,new W],oa=new W,sa=new ia,ca=new W,la=new W,ua=new W,da=new W,fa=new W,pa=new W,ma=new W,ha=new W,ga=new W,_a=new W,va=[1,0,0,0,1,0,0,0,1];function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=new W,xa=new U,Sa=0,Ca=class extends wt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix4(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyNormalMatrix(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.transformDirection(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.round(e*t)}},wa=class extends Ca{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new ia,to=new W,no=new W,ro=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new K,oo=new si,so=new W,co=new ia,lo=new ia,uo=new W,fo=new W,po=new W,mo=class e extends wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,co.min),po.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(co.min,lo.min),po.addVectors(co.max,lo.max),co.expandByPoint(fo),co.expandByPoint(po)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ca(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ca(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function go(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=nn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var _o=new W,vo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:sn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix4(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyNormalMatrix(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.transformDirection(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){bt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ca(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.round(e*t)}},yo=new W,bo=new W,xo=new G,So=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yo.subVectors(n,t).cross(bo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xo.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Co=0,wo=class extends wt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new So().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},To=class extends wo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eo,es=new W,ts=new W,ns=new W,rs=new U,is=new U,as=new K,os=new W,ss=new W,cs=new W,ls=new U,us=new U,ds=new U,fs=class extends si{constructor(e=new To){if(super(),this.isSprite=!0,this.type=`Sprite`,Eo===void 0){Eo=new mo;let e=new ho(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Eo.setIndex([0,1,2,0,2,3]),Eo.setAttribute(`position`,new vo(e,3,0,!1)),Eo.setAttribute(`uv`,new vo(e,2,3,!1))}this.geometry=Eo,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ts.setFromMatrixScale(this.matrixWorld),as.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ps(os.set(-.5,-.5,0),ns,a,ts,r,i),ps(ss.set(.5,-.5,0),ns,a,ts,r,i),ps(cs.set(.5,.5,0),ns,a,ts,r,i),ls.set(0,0),us.set(1,0),ds.set(1,1);let o=e.ray.intersectTriangle(os,ss,cs,!1,es);if(o===null&&(ps(ss.set(-.5,.5,0),ns,a,ts,r,i),us.set(0,1),(o=e.ray.intersectTriangle(os,cs,ss,!1,es))===null))return;let s=e.ray.origin.distanceTo(es);s<e.near||s>e.far||t.push({distance:s,point:es.clone(),uv:ra.getInterpolation(es,os,ss,cs,ls,us,ds,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ps(e,t,n,r,i,a){rs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?is.copy(rs):(is.x=a*rs.x-i*rs.y,is.y=i*rs.x+a*rs.y),e.copy(t),e.x+=is.x,e.y+=is.y,e.applyMatrix4(as)}var ms=new W,hs=new W,gs=new W,_s=new W,t=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hs.copy(e).add(t).multiplyScalar(.5),gs.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(hs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gs),o=_s.dot(this.direction),s=-_s.dot(gs),c=_s.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hs).addScaledVector(gs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ms.subVectors(e.center,this.origin);let n=ms.dot(this.direction),r=ms.dot(ms)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,F=E-ee*D,re=O-P*A,I=k-ee*A,ie=j-P*N,ae=M-ee*N,oe=ie*I-ae*re,se=ne*ae-F*ie,ce=re*F-I*ne;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=te*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bs=new K,xs=new t,Ss=new ro,Cs=new W,ws=new W,Ts=new W,Es=new W,ec=new W,tc=new W,nc=new W,rc=new U,ic=new U,ac=new U,oc=new tr,sc=new tr,cc=new W,lc=new W,uc=class extends si{constructor(e=new mo,t=new ys){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){sc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(oc.fromBufferAttribute(a[e],t),o?sc.addScaledVector(oc,r):sc.addScaledVector(oc.sub(n),r))}n.add(sc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(i),xs.copy(e.ray).recast(e.near),Ss.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ss,Cs)===null||xs.origin.distanceToSquared(Cs)>(e.far-e.near)**2)||(bs.copy(i).invert(),xs.copy(e.ray).applyMatrix4(bs),(n.boundingBox===null||xs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=dc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=dc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=dc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=dc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ws),e.getVertexAttribute(`position`,c,Ts),e.getVertexAttribute(`position`,l,Es);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;lc.copy(s),lc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(lc);return c<n.near||c>n.far?null:{distance:c,point:lc.clone(),object:e}}(e,t,n,r,ws,Ts,Es,cc);if(u){let t=new W;ra.getBarycoord(cc,ws,Ts,Es,t),i&&(e.getVertexAttribute(`uv`,s,rc),e.getVertexAttribute(`uv`,c,ic),e.getVertexAttribute(`uv`,l,ac),u.uv=new U().addScaledVector(rc,t.x).addScaledVector(ic,t.y).addScaledVector(ac,t.z)),a&&(e.getVertexAttribute(`uv1`,s,rc),e.getVertexAttribute(`uv1`,c,ic),e.getVertexAttribute(`uv1`,l,ac),u.uv1=new U().addScaledVector(rc,t.x).addScaledVector(ic,t.y).addScaledVector(ac,t.z)),o&&(e.getVertexAttribute(`normal`,s,ec),e.getVertexAttribute(`normal`,c,tc),e.getVertexAttribute(`normal`,l,nc),u.normal=new W().addScaledVector(ec,t.x).addScaledVector(tc,t.y).addScaledVector(nc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};ra.getNormal(ws,Ts,Es,n.normal),u.face=n,u.barycoord=t}return u}var fc=new tr,pc=new tr,mc=new tr,hc=new tr,gc=new tr,_c=new W,vc=new ro,yc=new K,bc=new t,xc=class extends uc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ar,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ia),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_c),this.boundingBox.expandByPoint(_c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ro),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_c),this.boundingSphere.expandByPoint(_c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vc.copy(this.boundingSphere),vc.applyMatrix4(r),e.ray.intersectsSphere(vc)!==!1&&(yc.copy(r).invert(),bc.copy(e.ray).applyMatrix4(yc),this.boundingBox===null||bc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,bc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(gc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,gc),n.x=gc.x,n.y=gc.y,n.z=gc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;pc.fromBufferAttribute(r.attributes.skinIndex,e),mc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(fc.copy(t),t.set(0,0,0,0)):(fc.set(t.x,t.y,t.z,1),t.set(0,0,0)),fc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=mc.getComponent(e);if(r!==0){let i=pc.getComponent(e);hc.copy(fc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(hc,r)}}return t.isVector4&&(t.w=fc.w),t.applyMatrix4(this.bindMatrixInverse)}},Sc=class extends si{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Cc=class extends er{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wc=new K,Tc=new K,Ec=class e{constructor(e=[],t=[]){this.uuid=nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Tc;wc.multiplyMatrices(i,t[r]),wc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new Sc),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},el=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tl=new K,nl=new K,rl=[],il=new ia,al=new K,ol=new uc,sl=new ro,cl=class extends uc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,al)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tl),il.copy(e.boundingBox).applyMatrix4(tl),this.boundingBox.union(il)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tl),sl.copy(e.boundingSphere).applyMatrix4(tl),this.boundingSphere.union(sl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ol.geometry=this.geometry,ol.material=this.material,ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(n),e.ray.intersectsSphere(sl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,tl),nl.multiplyMatrices(n,tl),ol.matrixWorld=nl,ol.raycast(e,rl);for(let e=0,n=rl.length;e<n;e++){let n=rl[e];n.instanceId=i,n.object=this,t.push(n)}rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ll=new ro,ul=new U(.5,.5),dl=new W,fl=class{constructor(e=new So,t=new So,n=new So,r=new So,i=new So,a=new So){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ll.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ll.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ll)}intersectsSprite(e){return ll.center.set(0,0,0),ll.radius=.7071067811865476+ul.distanceTo(e.center),ll.applyMatrix4(e.matrixWorld),this.intersectsSphere(ll)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dl.x=r.normal.x>0?e.max.x:e.min.x,dl.y=r.normal.y>0?e.max.y:e.min.y,dl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pl=new K,ml=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fl),n[e].setFromProjectionMatrix(pl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hl=class extends wo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new W,_l=new W,vl=new K,yl=new t,bl=new ro,xl=new W,Sl=new W,Cl=class extends si{constructor(e=new mo,t=new hl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gl.fromBufferAttribute(t,e-1),_l.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gl.distanceTo(_l);e.setAttribute(`lineDistance`,new J(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),bl.radius+=i,e.ray.intersectsSphere(bl)===!1)return;vl.copy(r).invert(),yl.copy(e.ray).applyMatrix4(vl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wl(this,e,yl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wl(this,e,yl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wl(this,e,yl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wl(this,e,yl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gl.fromBufferAttribute(s,i),_l.fromBufferAttribute(s,a),n.distanceSqToSegment(gl,_l,xl,Sl)>r)return;xl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xl);if(!(c<t.near||c>t.far))return{distance:c,point:Sl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Tl=new W,El=new W,eu=class extends Cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Tl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Tl.distanceTo(El);e.setAttribute(`lineDistance`,new J(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},tu=class extends Cl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},nu=class extends wo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ru=new K,iu=new t,au=new ro,ou=new W,su=class extends si{constructor(e=new mo,t=new nu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),au.copy(n.boundingSphere),au.applyMatrix4(r),au.radius+=i,e.ray.intersectsSphere(au)===!1)return;ru.copy(r).invert(),iu.copy(e.ray).applyMatrix4(ru);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ou.fromBufferAttribute(l,n),cu(ou,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ou.fromBufferAttribute(l,a),cu(ou,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cu(e,t,n,r,i,a,o){let s=iu.distanceSqToPoint(e);if(s<n){let n=new W;iu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lu=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uu=class extends er{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},du=class extends uu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fu=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pu=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mu=class e extends mo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new U:new W);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new K;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gu=class extends hu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends gu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var yu=new W,bu=new W,xu=new r,Su=new r,Cu=new r,wu=class extends hu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(bu.subVectors(n[0],n[1]).add(n[0]),s=bu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(yu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=yu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),xu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Su.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Cu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(xu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Su.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Cu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(xu.calc(o),Su.calc(o),Cu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Eu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ed(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var td=class extends hu{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ed(e,n.x,r.x,i.x,a.x),ed(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nd=class extends hu{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ed(e,n.x,r.x,i.x,a.x),ed(e,n.y,r.y,i.y,a.y),ed(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rd=class extends hu{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends hu{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends hu{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(Eu(e,n.x,r.x,i.x),Eu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends hu{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(Eu(e,n.x,r.x,i.x),Eu(e,n.y,r.y,i.y),Eu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends hu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Tu(a,o.x,s.x,c.x,l.x),Tu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},cd=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:wu,CubicBezierCurve:td,CubicBezierCurve3:nd,EllipseCurve:gu,LineCurve:rd,LineCurve3:id,QuadraticBezierCurve:ad,QuadraticBezierCurve3:od,SplineCurve:sd}),ld=class extends hu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new cd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new cd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ud=class extends ld{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rd(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ad(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new td(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new sd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new gu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dd=class extends ud{constructor(e){super(e),this.uuid=nn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ud().fromJSON(n))}return this}};function fd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=pd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=pd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(wd(o))}i.sort(bd);for(let e=0;e<i.length;e++)n=xd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return hd(a,o,n,s,c,l,0),o}function pd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=lf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=lf(i/r|0,e[i],e[i+1],a);return a&&nf(a,a.next)&&(uf(a),a=a.next),a}function md(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(nf(n,n.next)||tf(n.prev,n,n.next)===0)){if(uf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function hd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Cd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?_d(e,r,i,a):gd(e))t.push(c.i,e.i,l.i),uf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=vd(md(e),t),hd(e,t,n,r,i,a,2)):o===2&&yd(e,t,n,r,i,a):hd(md(e),t,n,r,i,a,1);break}}}function gd(e){let t=e.prev,n=e.next;if(tf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Ed(r,o,i,s,a,c,p.x,p.y)&&tf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _d(e,t,n,r){let i=e.prev,a=e.next;if(tf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=Cd(f,p,t,n,r),_=Cd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Ed(o,l,s,u,c,d,v.x,v.y)&&tf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Ed(o,l,s,u,c,d,y.x,y.y)&&tf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Ed(o,l,s,u,c,d,v.x,v.y)&&tf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Ed(o,l,s,u,c,d,y.x,y.y)&&tf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!nf(r,i)&&rf(r,n,n.next,i)&&sf(r,i)&&sf(i,r)&&(t.push(r.i,n.i,i.i),uf(n),uf(n.next),n=e=i),n=n.next}while(n!==e);return md(n)}function yd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ef(o,e)){let s=cf(o,e);o=md(o,o.next),s=md(s,s.next),hd(o,t,n,r,i,a,0),hd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function bd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function xd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(nf(e,n))return n;do{if(nf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Td(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);sf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Sd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=cf(n,e);return md(r,r.next),md(n,n.next)}function Sd(e,t){return tf(e.prev,e,t.prev)<0&&tf(t.next,e,e.next)<0}function Cd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function wd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Td(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ed(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Td(e,t,n,r,i,a,o,s)}function ef(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&rf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(sf(e,t)&&sf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(tf(e.prev,e,t.prev)||tf(e,t.prev,t))||nf(e,t)&&tf(e.prev,e,e.next)>0&&tf(t.prev,t,t.next)>0)}function tf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function nf(e,t){return e.x===t.x&&e.y===t.y}function rf(e,t,n,r){let i=of(tf(e,t,n)),a=of(tf(e,t,r)),o=of(tf(n,r,e)),s=of(tf(n,r,t));return!!(i!==a&&o!==s||i===0&&af(e,n,t)||a===0&&af(e,r,t)||o===0&&af(n,e,r)||s===0&&af(n,t,r))}function af(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function of(e){return e>0?1:e<0?-1:0}function sf(e,t){return tf(e.prev,e,e.next)<0?tf(e,t,e.next)>=0&&tf(e,e.prev,t)>=0:tf(e,t,e.prev)<0||tf(e,e.next,t)<0}function cf(e,t){let n=df(e.i,e.x,e.y),r=df(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function lf(e,t,n,r){let i=df(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function uf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function df(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ff=class{static triangulate(e,t,n=2){return fd(e,t,n)}},pf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];mf(e),hf(n,e);let a=e.length;t.forEach(mf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,hf(n,t[e]);let o=ff.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function mf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function hf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var gf=class e extends mo{constructor(e=new dd([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?_f:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;pf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];pf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=pf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=pf.triangulateShape(e,t)}let te=ee.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=ee[e];I(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=ee[e];I(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=ee[e];I(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=ee[e];I(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function I(e,t,i){ae(e),ae(t),ae(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ie(e,t,i,a){ae(e),ae(t),ae(a),ae(t),ae(i),ae(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function ae(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cd[i.type]().fromJSON(i)),new e(r,t.options)}},_f={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}},vf=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yf=class e extends mo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bf=class e extends mo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},xf=class e extends mo{constructor(e=new od(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new cd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Sf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wf(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cf(e){let t={};for(let n=0;n<e.length;n++){let r=Sf(e[n]);for(let e in r)t[e]=r[e]}return t}function wf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Tf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}var Ef={clone:Sf,merge:Cf},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,np=class extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rp=class extends np{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ip=class extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ap=class extends ip{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return St(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){St(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},op=class extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sp=class extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function lp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function up(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function dp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var fp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pp=class extends fp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},mp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gp=class extends fp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=yp(n,t,g,y,r);i[p]=_p(x,o,_,b,m)}return i}};function _p(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function vp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function yp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_p(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=vp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var bp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=cp(t,this.TimeBufferType),this.values=cp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cp(e.times,Array),values:cp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),lp(e.settings)&&(n.settings={inTangents:cp(e.settings.inTangents,Array),outTangents:cp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth;break;case L:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return st;case this.InterpolantFactoryMethodBezier:return L}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;lp(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;lp(this.settings)&&(Sp(this.settings.inTangents,e),Sp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,lp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Sp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}bp.prototype.ValueTypeName=``,bp.prototype.TimeBufferType=Float32Array,bp.prototype.ValueBufferType=Float32Array,bp.prototype.DefaultInterpolation=ot;var Cp=class extends bp{constructor(e,t,n){super(e,t,n)}};Cp.prototype.ValueTypeName=`bool`,Cp.prototype.ValueBufferType=Array,Cp.prototype.DefaultInterpolation=at,Cp.prototype.InterpolantFactoryMethodLinear=void 0,Cp.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends bp{constructor(e,t,n,r){super(e,t,n,r)}};wp.prototype.ValueTypeName=`color`;var Tp=class extends bp{constructor(e,t,n,r){super(e,t,n,r)}};Tp.prototype.ValueTypeName=`number`;var Ep=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},em=class extends bp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ep(this.times,this.values,this.getValueSize(),e)}};em.prototype.ValueTypeName=`quaternion`,em.prototype.InterpolantFactoryMethodSmooth=void 0;var tm=class extends bp{constructor(e,t,n){super(e,t,n)}};tm.prototype.ValueTypeName=`string`,tm.prototype.ValueBufferType=Array,tm.prototype.DefaultInterpolation=at,tm.prototype.InterpolantFactoryMethodLinear=void 0,tm.prototype.InterpolantFactoryMethodSmooth=void 0;var nm=class extends bp{constructor(e,t,n,r){super(e,t,n,r)}};nm.prototype.ValueTypeName=`vector`;var rm=class{constructor(e=``,t=-1,n=[],r=R){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(im(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(bp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=up(o);o=dp(o,1,c),s=dp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Tp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function im(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Tp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return nm;case`color`:return wp;case`quaternion`:return em;case`bool`:case`boolean`:return Cp;case`string`:return tm}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),lp(e.settings)&&(n.settings={inTangents:cp(e.settings.inTangents,Float32Array),outTangents:cp(e.settings.outTangents,Float32Array)}),n}var am={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(om(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!om(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function om(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var sm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},cm=class{constructor(e){this.manager=e===void 0?sm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var lm={},um=class extends Error{constructor(e,t){super(e),this.response=t}},dm=class extends cm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=am.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(lm[e]!==void 0){lm[e].push({onLoad:t,onProgress:n,onError:r});return}lm[e]=[],lm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=lm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new um(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{am.add(`file:${e}`,t);let n=lm[e];delete lm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=lm[e];if(n===void 0)throw this.manager.itemError(e),t;delete lm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},fm=new WeakMap,pm=class extends cm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=am.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=fm.get(a);e===void 0&&(e=[],fm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=vt(`img`);function s(){l(),t&&t(this);let n=fm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}fm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),am.remove(`image:${e}`);let n=fm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}fm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),am.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},mm=class extends cm{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new Cc,o=new dm(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?V(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new Cc;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?_u:t.wrapS,e.wrapT=t.wrapT===void 0?_u:t.wrapT,e.magFilter=t.magFilter===void 0?s:t.magFilter,e.minFilter=t.minFilter===void 0?s:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=l),t.mipmapCount===1&&(e.minFilter=s),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},hm=class extends cm{constructor(e){super(e)}load(e,t,n,r){let i=new er,a=new pm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},gm=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_m=class extends gm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vm=new K,ym=new W,bm=new W,xm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(ym),bm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sm=new W,Cm=new dn,wm=new W,Tm=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sm,Cm,wm),wm.x===1&&wm.y===1&&wm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sm,Cm,wm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sm,Cm,wm),wm.x===1&&wm.y===1&&wm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sm,Cm,wm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Em=new W,eh=new U,th=new U,nh=class extends Tm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Em.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Em.x,Em.y).multiplyScalar(-e/Em.z),Em.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Em.x,Em.y).multiplyScalar(-e/Em.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rh=class extends xm{constructor(){super(new nh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ih=class extends gm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ah=class extends xm{constructor(){super(new nh(90,1,.5,500)),this.isPointLightShadow=!0}},oh=class extends gm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sh=class extends Tm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ch=class extends xm{constructor(){super(new sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lh=class extends gm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},uh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},dh=new WeakMap,fh=class extends cm{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=am.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{dh.has(a)===!0?(r&&r(dh.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return am.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),dh.set(s,t),am.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});am.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ph=-90,mh=1,hh=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nh(ph,mh,e,t);r.layers=this.layers,this.add(r);let i=new nh(ph,mh,e,t);i.layers=this.layers,this.add(i);let a=new nh(ph,mh,e,t);a.layers=this.layers,this.add(a);let o=new nh(ph,mh,e,t);o.layers=this.layers,this.add(o);let s=new nh(ph,mh,e,t);s.layers=this.layers,this.add(s);let c=new nh(ph,mh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gh=class extends nh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_h=RegExp(`[\\[\\]\\.:\\/]`,`g`),vh=`[^\\[\\]\\.:\\/]`,yh=`((?:WC+[\\/:])*)`.replace(`WC`,vh),bh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vh),xh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vh),Sh=RegExp(`^`+yh+`([^\\[\\]:\\/]+)?`+bh+xh+`$`),Ch=[`material`,`materials`,`bones`,`map`],wh=[`__proto__`,`constructor`,`prototype`],Th=class{constructor(e,t,n){let r=n||Eh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Eh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_h,``)}static parseTrackName(e){let t=Sh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ch.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(wh.includes(r)||wh.includes(n.objectIndex)||wh.includes(i)||wh.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Eh.Composite=Th,Eh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Eh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Eh.prototype.GetterByBindingType=[Eh.prototype._getValue_direct,Eh.prototype._getValue_array,Eh.prototype._getValue_arrayElement,Eh.prototype._getValue_toArray],Eh.prototype.SetterByBindingTypeAndVersioning=[[Eh.prototype._setValue_direct,Eh.prototype._setValue_direct_setNeedsUpdate,Eh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Eh.prototype._setValue_array,Eh.prototype._setValue_array_setNeedsUpdate,Eh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Eh.prototype._setValue_arrayElement,Eh.prototype._setValue_arrayElement_setNeedsUpdate,Eh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Eh.prototype._setValue_fromArray,Eh.prototype._setValue_fromArray_setNeedsUpdate,Eh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var eg=class extends eu{constructor(e=10,t=10,n=4473924,r=8947848){n=new q(n),r=new q(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new mo;l.setAttribute(`position`,new J(s,3)),l.setAttribute(`color`,new J(c,3));let u=new hl({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},tg=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),ng=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=H(e,-65504,65504),tg.floatView[0]=e;let t=tg.uint32View[0],n=t>>23&511;return tg.baseTable[n]+((t&8388607)>>tg.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return tg.uint32View[0]=tg.mantissaTable[tg.offsetTable[t]+(e&1023)]+tg.exponentTable[t],tg.floatView[0]}(e)}};function rg(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ee:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case I:return Math.max(e,16)*Math.max(t,8)/4;case ne:case re:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ig(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ag(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var og={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},sg=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pu(5,5,5),i=new np({name:`CubemapFromEquirect`,uniforms:Sf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new uc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new hh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hh(1,10,null),this._boxMesh=new uc(new pu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lg(e,t,n){return new sg(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:z,depthBuffer:n})}function ug(e,t,n){return new np({name:e,uniforms:t,vertexShader:og.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function dg(e){return ug(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function fg(e){return ug(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pg=256,mg=256,hg=512,gg=class{constructor(e){this._cubeMapGenerator=new cg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(on(6/i),16),pg),o=Math.min(2*a,mg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lg(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ug(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(on(n),mg),hg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},_g={basic:{uniforms:Cf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:og.meshbasic_vert,fragmentShader:og.meshbasic_frag},lambert:{uniforms:Cf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:og.meshlambert_vert,fragmentShader:og.meshlambert_frag},phong:{uniforms:Cf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:og.meshphong_vert,fragmentShader:og.meshphong_frag},standard:{uniforms:Cf([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:og.meshphysical_vert,fragmentShader:og.meshphysical_frag},toon:{uniforms:Cf([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:og.meshtoon_vert,fragmentShader:og.meshtoon_frag},matcap:{uniforms:Cf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:og.meshmatcap_vert,fragmentShader:og.meshmatcap_frag},points:{uniforms:Cf([Y.points,Y.fog]),vertexShader:og.points_vert,fragmentShader:og.points_frag},dashed:{uniforms:Cf([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:og.linedashed_vert,fragmentShader:og.linedashed_frag},depth:{uniforms:Cf([Y.common,Y.displacementmap]),vertexShader:og.depth_vert,fragmentShader:og.depth_frag},normal:{uniforms:Cf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:og.meshnormal_vert,fragmentShader:og.meshnormal_frag},sprite:{uniforms:Cf([Y.sprite,Y.fog]),vertexShader:og.sprite_vert,fragmentShader:og.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:og.background_vert,fragmentShader:og.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:og.backgroundCube_vert,fragmentShader:og.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:og.cube_vert,fragmentShader:og.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:og.equirect_vert,fragmentShader:og.equirect_frag},distance:{uniforms:Cf([Y.common,Y.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:og.distance_vert,fragmentShader:og.distance_frag},shadow:{uniforms:Cf([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:og.shadow_vert,fragmentShader:og.shadow_frag}};_g.physical={uniforms:Cf([_g.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:og.meshphysical_vert,fragmentShader:og.meshphysical_frag};var vg={r:0,b:0,g:0},yg=new K,bg=new G;bg.set(-1,0,0,0,1,0,0,0,1);function xg(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new gg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(vg,Tf(e)),n.buffers.color.setClear(vg.r,vg.g,vg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new uc(new pu(1,1,1),new np({name:`BackgroundCubeMaterial`,uniforms:Sf(_g.backgroundCube.uniforms),vertexShader:_g.backgroundCube.vertexShader,fragmentShader:_g.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bg),l.material.toneMapped=_n.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new uc(new vf(2,2),new np({name:`BackgroundMaterial`,uniforms:Sf(_g.background.uniforms),vertexShader:_g.background.vertexShader,fragmentShader:_g.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_n.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Sg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Cg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Tg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new So,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Eg=256,e_=3,t_=20,n_=256,r_=16,i_=3,a_=new W,o_=new q,s_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=a_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(o_));let h=new hh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Eg,on(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lg(e,!1,!1),n=Math.log2(e)-e_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ug(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n_}u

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
	`),this._integrationMaterial=ug(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r_}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/r_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-i_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(n_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ug(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t_}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function c_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new s_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new s_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new sg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function l_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&St(`WebGLRenderer: `+e+` extension not supported.`),t}}}function u_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function d_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function f_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function p_(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ir(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function m_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var h_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function g_(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new rp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new uc(u,d),p=new sh(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new rr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new uu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_n.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=h_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var __=new er,v_=new uu(1,1),y_=new du(1),b_=new ir,x_=new e,S_=new lu,C_=[],w_=[],T_=new Float32Array(16),E_=new Float32Array(9),e1=new Float32Array(4);function t1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=C_[i];if(a===void 0&&(a=new Float32Array(i),C_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function n1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function r1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function i1(e,t){let n=w_[t];n===void 0&&(n=new Int32Array(t),w_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function a1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(n1(n,t))return;e.uniform2fv(this.addr,t),r1(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(n1(n,t))return;e.uniform3fv(this.addr,t),r1(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(n1(n,t))return;e.uniform4fv(this.addr,t),r1(n,t)}}function l1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(n1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),r1(n,t)}else{if(n1(n,r))return;e1.set(r),e.uniformMatrix2fv(this.addr,!1,e1),r1(n,r)}}function u1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(n1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),r1(n,t)}else{if(n1(n,r))return;E_.set(r),e.uniformMatrix3fv(this.addr,!1,E_),r1(n,r)}}function d1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(n1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),r1(n,t)}else{if(n1(n,r))return;T_.set(r),e.uniformMatrix4fv(this.addr,!1,T_),r1(n,r)}}function f1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(n1(n,t))return;e.uniform2iv(this.addr,t),r1(n,t)}}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(n1(n,t))return;e.uniform3iv(this.addr,t),r1(n,t)}}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(n1(n,t))return;e.uniform4iv(this.addr,t),r1(n,t)}}function g1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(n1(n,t))return;e.uniform2uiv(this.addr,t),r1(n,t)}}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(n1(n,t))return;e.uniform3uiv(this.addr,t),r1(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(n1(n,t))return;e.uniform4uiv(this.addr,t),r1(n,t)}}function b1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function x1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?b1(v_):__,n.setTexture2D(t||a,i)}function S1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||x_,i)}function C1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?b1(y_):S_,n.setTextureCube(t||a,i)}function w1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||b_,i)}function T1(e,t){e.uniform1fv(this.addr,t)}function E1(e,t){let n=t1(t,this.size,2);e.uniform2fv(this.addr,n)}function e0(e,t){let n=t1(t,this.size,3);e.uniform3fv(this.addr,n)}function t0(e,t){let n=t1(t,this.size,4);e.uniform4fv(this.addr,n)}function n0(e,t){let n=t1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function r0(e,t){let n=t1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function i0(e,t){let n=t1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function a0(e,t){e.uniform1iv(this.addr,t)}function o0(e,t){e.uniform2iv(this.addr,t)}function s0(e,t){e.uniform3iv(this.addr,t)}function c0(e,t){e.uniform4iv(this.addr,t)}function l0(e,t){e.uniform1uiv(this.addr,t)}function u0(e,t){e.uniform2uiv(this.addr,t)}function d0(e,t){e.uniform3uiv(this.addr,t)}function f0(e,t){e.uniform4uiv(this.addr,t)}function p0(e,t,n){let r=this.cache,i=t.length,a=i1(n,i),o;n1(r,a)||(e.uniform1iv(this.addr,a),r1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?b1(v_):__;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function m0(e,t,n){let r=this.cache,i=t.length,a=i1(n,i);n1(r,a)||(e.uniform1iv(this.addr,a),r1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||x_,a[e])}function h0(e,t,n){let r=this.cache,i=t.length,a=i1(n,i),o;n1(r,a)||(e.uniform1iv(this.addr,a),r1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?b1(y_):S_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function g0(e,t,n){let r=this.cache,i=t.length,a=i1(n,i);n1(r,a)||(e.uniform1iv(this.addr,a),r1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||b_,a[e])}var _0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return a1;case 35664:return o1;case 35665:return s1;case 35666:return c1;case 35674:return l1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return h1;case 5125:return g1;case 36294:return _1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return w1}}(t.type)}},v0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return T1;case 35664:return E1;case 35665:return e0;case 35666:return t0;case 35674:return n0;case 35675:return r0;case 35676:return i0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return s0;case 35669:case 35673:return c0;case 5125:return l0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return g0}}(t.type)}},y0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},b0=/(\w+)(\])?(\[|\.)?/g;function x0(e,t){e.seq.push(t),e.map[t.id]=t}function S0(e,t,n){let r=e.name,i=r.length;for(b0.lastIndex=0;;){let a=b0.exec(r),o=b0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){x0(n,l===void 0?new _0(s,e,t):new v0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new y0(s),x0(n,e)),n=e}}}var C0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);S0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function w0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var T0=37297,E0=0,ev=new G;function tv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var nv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},rv=new W;function iv(e){return e!==``}function av(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ov(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function cv(e){return e.replace(sv,lv)}function lv(e,t){let n=og[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return cv(n)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dv(e){return e.replace(uv,fv)}function fv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function pv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var mv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hv={302:`ENVMAP_MODE_REFRACTION`},gv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _v(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return mv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:hv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:gv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(iv).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(iv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(iv).join(`
`)).length>0&&(g+=`
`)):(h=[pv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(iv).join(`
`),g=[pv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:og.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=nv[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,og.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(ev,_n.workingColorSpace,e);let t=`mat3( ${ev.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(rv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${rv.x.toFixed(4)}, ${rv.y.toFixed(4)}, ${rv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(iv).join(`
`)),o=cv(o),o=av(o,n),o=ov(o,n),s=cv(s),s=av(s,n),s=ov(s,n),o=dv(o),s=dv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=w0(i,i.VERTEX_SHADER,v),x=w0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=tv(i,b,`vertex`),n=tv(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new C0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,T0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=E0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var vv=0,yv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bv(e),t.set(e,n)),n}},bv=class{constructor(e){this.id=vv++,this.code=e,this.usedTimes=0}};function xv(e,t,n,r,i,a){let o=new gr,s=new yv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_g[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,L=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,R={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?ut.length-1:null,envMapSize:F?ut[0].width:null,aoMap:re,lightMap:I,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:L,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return R.vertexUv1s=c.has(1),R.vertexUv2s=c.has(2),R.vertexUv3s=c.has(3),c.clear(),R},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_g[t];n=Ef.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _v(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Sv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Cv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Cv),r.length>1&&r.sort(t||wv),i.length>1&&i.sort(t||wv)}}}function Ev(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Tv,e.set(t,[i])):n>=r.length?(i=new Tv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ey(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var ty=0;function ny(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ry(e){let t=new ey,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ny);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ty++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function iy(e){let t=new ry(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ay(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new iy(e),t.set(n,[a])):r>=i.length?(a=new iy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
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
}`,cy=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],ly=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],uy=new K,dy=new W,fy=new W;function py(e,t,n){let r=new fl,a=new U,o=new U,c=new tr,l=new op,u=new sp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new np({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:oy,fragmentShader:sy}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new mo;y.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new uc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new rr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new uu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new sg(a.x),p.map.depthTexture=new du(a.x,h)):(p.map=new rr(a.x,a.y),p.map.depthTexture=new uu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),dy.setFromMatrixPosition(d.matrixWorld),e.position.copy(dy),fy.copy(e.position),fy.add(cy[t]),e.up.copy(ly[t]),e.lookAt(fy),e.updateMatrixWorld(),n.makeTranslation(-dy.x,-dy.y,-dy.z),uy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(uy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function my(e,t){let n=new function(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new tr().fromArray(ee),F=new tr().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function hy(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new U,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):vt(`canvas`)}function w(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pt:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function P(e){te(e.target)}function ee(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,P),N(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ne(t){t.removeEventListener(`dispose`,ee),N(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let re=0;function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=le(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ye(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(ce(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[vs]:e.REPEAT,[_u]:e.CLAMP_TO_EDGE,[vu]:e.MIRRORED_REPEAT},oe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&St(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P),M(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=le(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=ye(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=k(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ce(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=A(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=rg(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=rg(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=be(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=be(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function fe(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,_e(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);ve(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):I(i.depthTexture,0);let l=s.__webglTexture,u=_e(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ve(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(u.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=re;return e>=u.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ee),M(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ve(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ce(l,o),fe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}b.clear(),_.clear()}}function gy(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`,yy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new np({vertexShader:_y,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new uc(new vf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},by=class extends wt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new yy,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new U,k=null,A=null,j=new nh;j.viewport=new tr;let M=new nh;M.viewport=new tr;let N=[j,M],P=new gh,ee=null,te=null;function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ee=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new rr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new uu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;I(P,i);for(let e=0;e<a.length;e++)I(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ie=null,ae=new ig;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new nh,o.layers.enable(n),o.viewport=new tr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new fu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},xy=new K,Sy=new G;Sy.set(-1,0,0,0,1,0,0,0,1);function Cy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Sy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Tf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function wy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ey=null,e2=class{constructor(e={}){let{canvas:t=function(){let e=vt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([M,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,ee=[],te=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,I=null,ie=null,ae=null,oe=null;this._outputColorSpace=ft;let se=0,ce=0,le=null,ue=-1,de=null,fe=new tr,pe=new tr,me=null,he=new q(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new tr(0,0,_e,ve),Ce=new tr(0,0,_e,ve),we=!1,Te=new fl,Ee=new ml,et=!1,tt=!1,nt=new K,rt=new W,it=new tr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return le===null?ye:1}let L=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,R,dt,z,pt,mt,ht,gt,yt,xt,St,Ct,wt,Tt,Et,en,tn,nn,H,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,U,!1),L===null){let t=`webgl2`;if((L=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,U,!1),V(`WebGLRenderer: `+e.message),e}function sn(){lt=new l_(L),lt.init(),rn=new gy(L,lt),ut=new wg(L,lt,e,rn),R=new my(L,lt),ut.reversedDepthBuffer&&g&&R.buffers.depth.setReversed(!0),ie=L.createFramebuffer(),ae=L.createFramebuffer(),oe=L.createFramebuffer(),dt=new f_(L),z=new Sv,pt=new hy(L,lt,R,z,ut,rn,dt),mt=new c_(F),ht=new ag(L),an=new Sg(L,ht),gt=new u_(L,ht,dt,an),yt=new m_(L,gt,ht,an,dt),tn=new p_(L,ut,pt),Tt=new Tg(z),xt=new xv(F,mt,lt,ut,an,Tt),St=new Cy(F,z),Ct=new Ev,wt=new ay(lt),en=new xg(F,mt,R,yt,S,c),Et=new py(F,yt,ut),on=new wy(L,dt,ut,R),nn=new Cg(L,lt,dt),H=new d_(L,lt,dt),dt.programs=xt.programs,F.capabilities=ut,F.extensions=lt,F.properties=z,F.renderLists=Ct,F.shadowMap=Et,F.state=R,F.info=dt}C!==1009&&(ne=new g_(C,t.width,t.height,o,r,i));let cn=new by(F,L);function ln(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),re=!0}function un(){bt(`WebGLRenderer: Context Restored.`),re=!1;let e=dt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;sn(),dt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function U(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function fn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),et===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=cn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){cn.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),R.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){R.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=w.has(t)}if(e){let e=le.texture.type,t=T.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferuiv(L.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,L.clearBufferiv(L.COLOR,0,D))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,U,!1),ne!==null&&ne.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),pt.dispose(),z.dispose(),mt.dispose(),yt.dispose(),gt.dispose(),an.dispose(),on.dispose(),xt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,G),cn.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=at),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=le===null?F.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:_n.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=mt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(g=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=z.get(r),x=P.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===ue;Tt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Tt.numPlanes||b.numIntersection!==Tt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Sn(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):Cn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(R.useProgram(w.program)&&(D=E=T=!0),r.id!==ue&&(ue=r.id,E=!0),T||de!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(L,`projectionMatrix`,e.projectionMatrix),k.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(L,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&k.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(L,`sunShadowMap`,x.state.sunShadowMap,pt),x.state.directionalShadowMap.length>0&&k.setValue(L,`directionalShadowMap`,x.state.directionalShadowMap,pt),x.state.spotShadowMap.length>0&&k.setValue(L,`spotShadowMap`,x.state.spotShadowMap,pt),x.state.pointShadowMap.length>0&&k.setValue(L,`pointShadowMap`,x.state.pointShadowMap,pt)),i.isSkinnedMesh){k.setOptional(L,i,`bindMatrix`),k.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(L,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(k.setOptional(L,i,`batchingTexture`),k.setValue(L,`batchingTexture`,i._matricesTexture,pt),k.setOptional(L,i,`batchingIdTexture`),k.setValue(L,`batchingIdTexture`,i._indirectTexture,pt),k.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(L,`batchingColorTexture`,i._colorsTexture,pt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&tn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(Ey===null&&(Ey=new Cc(Ty,16,16,A,_),Ey.name=`DFG_LUT`,Ey.minFilter=s,Ey.magFilter=s,Ey.wrapS=_u,Ey.wrapT=_u,Ey.generateMipmaps=!1,Ey.needsUpdate=!0),Ey)),E){if(k.setValue(L,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&St.refreshFogUniforms(j,a),St.refreshMaterialUniforms(j,r,ye,ve,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}C0.upload(L,wn(b),j,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(C0.upload(L,wn(b),j,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(L,`center`,i.center),k.setValue(L,`modelViewMatrix`,i.modelViewMatrix),k.setValue(L,`normalMatrix`,i.normalMatrix),k.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=gt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;an.setup(i,r,c,n,l);let g,v=nn;if(l!==null&&(g=ht.get(l),(v=H).setIndex(g)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*st()),v.setMode(L.LINES)):v.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*st()),i.isLineSegments?v.setMode(L.LINES):i.isLineLoop?v.setMode(L.LINE_LOOP):v.setMode(L.LINE_STRIP)}else i.isPoints?v.setMode(L.POINTS):i.isSprite&&v.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ht.get(l).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),P=wt.get(n),P.init(t),te.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),I!==null&&I.updateLights(P.state.lightsArray),tt=this.localClippingEnabled,(et=Tt.init(this.clippingPlanes,tt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),I!==null&&Et.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),P=te.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function G(){hn.stop()}function mn(){hn.start()}let hn=new ig;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=yt.update(e),a=e.material;a.visible&&N.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,it.z,s,t)}}else a.visible&&N.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),et===!0&&Tt.setGlobalState(F.clippingPlanes,n),r&&R.viewport(fe.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(he),(ge=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),ot&&en.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),et===!0&&Tt.setGlobalState(F.clippingPlanes,r),bn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(he,ge),p!==void 0&&(r.viewport=p),F.toneMapping=f}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=at);let r=z.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=xt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=C0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){pn=e,cn.setAnimationLoop(e),e===null?hn.stop():hn.start()},cn.addEventListener(`sessionstart`,G),cn.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;I!==null&&I.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=ne!==null&&(le===null||n)&&ne.begin(F,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,le),P=wt.get(e,te.length),P.init(t),P.state.textureUnits=pt.getTextureUnits(),te.push(P),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,_t,t.reversedDepth),tt=this.localClippingEnabled,et=Tt.init(this.clippingPlanes,tt),N=Ct.get(e,ee.length),N.init(),ee.push(N),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,F.sortObjects)}gn(e,t,0,F.sortObjects),N.finish(),I!==null&&I.updateLights(P.state.lightsArray),F.sortObjects===!0&&N.sort(be,xe),(ot=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&en.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&Tt.beginShadows();let i=P.state.shadowsArray;if(Et.render(i,e,t),et===!0&&Tt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);ot&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(N,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),ot&&en.render(e),vn(N,e,t)}le!==null&&ce===0&&(pt.updateMultisampleRenderTarget(le),pt.updateRenderTargetMipmap(le)),r&&ne.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),an.resetDefaultState(),ue=-1,de=null,te.pop(),te.length>0?(P=te[te.length-1],pt.setTextureUnits(P.state.textureUnits),et===!0&&Tt.setGlobalState(F.clippingPlanes,P.state.camera)):P=null,ee.pop(),N=ee.length>0?ee[ee.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,R.viewport(fe),R.scissor(pe),R.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).round(),pe.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=ie),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(fe),R.scissor(pe),R.setScissorTest(me),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ue=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ae),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,R.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}},t2=new W;function n2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;t2.copy(t),t2[r]=0,t2.normalize();let l=.5*o/(o+s),u=1-t2.angleTo(e)/c;return Math.sign(t2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var r2=class e extends pu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new W,c=new W,l=new W(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new W,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=n2(m,c,`z`,`y`,i,n),f[a+1]=1-n2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-n2(m,c,`z`,`y`,i,n),f[a+1]=1-n2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-n2(m,c,`x`,`z`,i,e),f[a+1]=n2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-n2(m,c,`x`,`z`,i,e),f[a+1]=1-n2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-n2(m,c,`x`,`y`,i,e),f[a+1]=1-n2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=n2(m,c,`x`,`y`,i,e),f[a+1]=1-n2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},i2=0xddd5bf,a2=0xeb460b,X=2567473,o2=1054235,Z=5265762,s2=9673370,c2=0xb3723c,l2=673617,u2=4844799,d2=[0,0,Math.PI/2],f2=[Math.PI/2,0,0],p2=class{bones=[];batches=new Map;lights=new ys({vertexColors:!0,toneMapped:!1});joint(e,t,n=0,r=0,i=0){let a=new Sc;return a.name=t,a.position.set(n,r,i),e.add(a),this.bones.push(a),a}mount(e){if(!this.batches.size)return;let t=new Ec(this.bones,this.bones.map(()=>new K)),n=function(){let e=311423,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,n=new Uint8Array(262144);for(let e=0;e<n.length;e+=4){let r=224+Math.floor(31*t());n[e]=n[e+1]=n[e+2]=r,n[e+3]=255}for(let e=0;e<710;e++){let e=256*t(),r=256*t(),i=t()*Math.PI,a=1+t()**5*20;for(let o=0;o<a;o++){let a=(e+o*Math.cos(i)&255)+(r+o*Math.sin(i)&255)*256;n[4*a]=n[4*a+1]=n[4*a+2]=16+t()*165}}let r=new Cc(n,256,256);return r.generateMipmaps=!0,r.magFilter=s,r.minFilter=l,r.wrapS=r.wrapT=vs,r.needsUpdate=!0,r}(),r={enamel:new ip({vertexColors:!0,map:n,roughness:.38,metalness:.22}),metal:new ip({vertexColors:!0,map:n,roughness:.39,metalness:.72}),rubber:new ip({vertexColors:!0,map:n,roughness:.71,metalness:.08}),glass:new ip({vertexColors:!0,roughness:.12,metalness:.53}),light:this.lights};for(let[n,i]of this.batches){let a=new mo;a.setAttribute(`position`,new J(i.position,3)),a.setAttribute(`normal`,new J(i.normal,3)),a.setAttribute(`color`,new J(i.color,3)),a.setAttribute(`uv`,new J(i.uv,2)),a.setAttribute(`skinIndex`,new wa(i.index,4));let o=new Uint8Array(i.index.length);for(let e=0;e<o.length;e+=4)o[e]=255;a.setAttribute(`skinWeight`,new Ca(o,4,!0));let s=new xc(a,r[n]);s.name=`EXO-01 · `+n,s.bind(t,new K),s.boundingSphere=new ro(new W(0,1,0),2.4),s.castShadow=s.receiveShadow=n!==`light`,e.add(s)}this.batches.clear()}add(e,t,n,r,i){let a=t===4844799?`light`:t===0xddd5bf||t===0xeb460b?`enamel`:t===1054235||t===2567473?`rubber`:t===673617?`glass`:`metal`,o=this.batches.get(a);o||(o={position:[],normal:[],color:[],index:[],uv:[]},this.batches.set(a,o));let s=new q(t),{position:c,normal:l}=n.attributes,u=new dn;i&&u.setFromEuler(new hr(...i));let d=new W,f=new W,p=this.bones.indexOf(e),m=n.index?.count??c.count;for(let e=0;e<m;e++){let t=n.index?.getX(e)??e;d.fromBufferAttribute(c,t).applyQuaternion(u),f.fromBufferAttribute(l,t).applyQuaternion(u),o.position.push(d.x+r[0],d.y+r[1],d.z+r[2]),o.normal.push(f.x,f.y,f.z),o.index.push(p,0,0,0),o.color.push(s.r,s.g,s.b),o.uv.push((d.x+.59*d.z)*1.65+r[0],(d.y+.71*d.z)*1.65+r[1])}n.dispose()}box(e,t,n,r,i=0,a){this.add(e,t,i?new r2(...r,1,i):new pu(...r),n,a)}pin(e,t,n,r,i,a,o=r,s=12){this.add(e,t,new mu(o,r,i,s),n,a)}ring(e,t,n,r,i,a){this.add(e,t,new bf(r,i,5,20),n,a)}jointCap(e,t,n,r){this.add(e,t,new yf(1,12,8).scale(...r),n)}hose(e,t,n,r){let i=new wu(r.map(e=>new W(...e)));this.add(e,t,new xf(i,10,n,6),[0,0,0])}plate(e,t,n,r,i,a,o=.004){let s=new dd;s.moveTo(...i[0]);for(let e=1;e<i.length;e++)s.lineTo(...i[e]);s.closePath();let c=new gf(s,{depth:r,bevelEnabled:o>0,bevelSegments:1,bevelSize:o,bevelThickness:o}).translate(0,0,-r/2);this.add(e,t,c,n,a)}shell(e,t,n,r,i,a=.43){let o=[],s=[],c=r.map(([e,t,n,r=0,i=0])=>{let o=[];for(let s=0;s<16;s++){let c=s*Math.PI/8,l=Math.cos(c),u=Math.sin(c);o.push([i+t*Math.sign(l)*Math.abs(l)**a,e,r+n*Math.sign(u)*Math.abs(u)**a])}return o}),l=c.length-1,u=new W,d=new W,f=new W,p=new W,m=new W,h=Math.min(.94,a*1.58),g=(e,t,n)=>{let r=c[e+n];u.set(...c[e+1][t]).sub(p.set(...c[e][t])),d.set(...r[(t+1)%16]).sub(p.set(...r[(t+15)%16])),m.crossVectors(u,d).normalize().lerp(f,1-h).normalize(),o.push(...r[t]),s.push(m.x,m.y,m.z)};for(let e=0;e<16;e++){let t=(e+1)%16;for(let n=0;n<l;n++){let r=c[n],i=c[n+1];p.set(...r[e]),f.crossVectors(u.set(...i[e]).sub(p),d.set(...r[t]).sub(p)).normalize(),g(n,e,0),g(n,e,1),g(n,t,0),g(n,t,0),g(n,e,1),g(n,t,1)}e>0&&t!==0&&(o.push(...c[0][0],...c[0][e],...c[0][t]),o.push(...c[l][0],...c[l][t],...c[l][e]),s.push(0,-1,0,0,-1,0,0,-1,0,0,1,0,0,1,0,0,1,0))}let _=new mo;_.setAttribute(`position`,new J(o,3)),_.setAttribute(`normal`,new J(s,3)),this.add(e,t,_,n,i)}};function m2(e,t,n,r,i,a,o){let s=(s,c,l,u,d=0)=>e.box(t,o,[n+a*s,r+a*c,i],[l*a,u*a,.002],0,[0,0,d]);s(-.44,0,.16,.8),s(-.025,0,.16,.8),s(-.23,.412,.44,.16),s(-.23,-.412,.44,.16),s(.36,0,.178,.98),s(.25,.33,.31,.16,.65)}var h2=function(){let e=new Uint8Array(16384).fill(255);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.hypot(n-31.5,t-31.5)/32;e[(n+t*64)*4+3]=Math.round(255*Math.max(0,1-r)**3.2)}let t=new Cc(e,64,64);return t.magFilter=t.minFilter=s,t.needsUpdate=!0,t}();function g2(e=!1){let t=[],n=[];for(let[r,i,a,o]of[[.108,1,e?0xff3700:31743,.145],[.078,.89,e?0xff6400:46079,.42],[.055,.74,e?0xff9900:55807,.55],[.033,.54,e?0xffe2ae:0xe5ffff,.89]]){let e=new q(a),s=(a,s)=>{let c=r*(1-.44*s)*(1+.12*Math.sin(s*18));t.push(c*Math.cos(a),-s*i,c*Math.sin(a)),n.push(e.r,e.g,e.b,o*(1-s)**2)};for(let e=0;e<12;e++){let t=e*Math.PI/6,n=t+Math.PI/6;for(let e=0;e<6;e++){let r=e/6,i=(e+1)/6;s(t,r),s(n,r),s(t,i),s(n,r),s(n,i),s(t,i)}}}let r=new mo;r.setAttribute(`position`,new J(t,3)),r.setAttribute(`color`,new J(n,4));let i=new ys({transparent:!0,vertexColors:!0,blending:2,depthWrite:!1,side:2,toneMapped:!1});return i.forceSinglePass=!0,new uc(r,i)}new Int32Array(new Float64Array(1).buffer);function _2(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function v2(e){let t=new Map,n=new Map,r=e.clone();return y2(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function y2(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)y2(e.children[r],t.children[r],n)}var b2=class extends cm{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new e4(e)}),this.register(function(e){return new t4(e)}),this.register(function(e){return new n4(e)}),this.register(function(e){return new d4(e)}),this.register(function(e){return new f4(e)}),this.register(function(e){return new p4(e)}),this.register(function(e){return new i4(e)}),this.register(function(e){return new a4(e)}),this.register(function(e){return new o4(e)}),this.register(function(e){return new s4(e)}),this.register(function(e){return new E2(e)}),this.register(function(e){return new c4(e)}),this.register(function(e){return new r4(e)}),this.register(function(e){return new u4(e)}),this.register(function(e){return new l4(e)}),this.register(function(e){return new w2(e)}),this.register(function(e){return new m4(e,C2.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new m4(e,C2.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new h4(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=uh.extractUrlBase(e);a=uh.resolveURL(t,this.path)}else a=uh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new dm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===g4){try{a[C2.KHR_BINARY_GLTF]=new y4(e)}catch(e){r&&r(e);return}i=JSON.parse(a[C2.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new g3(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case C2.KHR_MATERIALS_UNLIT:a[t]=new T2;break;case C2.KHR_DRACO_MESH_COMPRESSION:a[t]=new b4(i,this.dracoLoader);break;case C2.KHR_TEXTURE_TRANSFORM:a[t]=new x4;break;case C2.KHR_MESH_QUANTIZATION:a[t]=new S4;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function x2(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function S2(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var C2={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},w2=class{constructor(e){this.parser=e,this.name=C2.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new q(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],z);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new lh(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new oh(s),o.distance=c;break;case`spot`:o=new ih(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),u3(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},T2=class{constructor(){this.name=C2.KHR_MATERIALS_UNLIT}getMaterialType(){return ys}extendParams(e,t,n){let r=[];e.color=new q(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],z),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ft))}return Promise.all(r)}},E2=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},e4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},t4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},n4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_DISPERSION}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},r4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},i4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_SHEEN}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new q(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],z)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ft)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},a4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},o4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_VOLUME}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new q().setRGB(i[0],i[1],i[2],z),Promise.all(r)}},s4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_IOR}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},c4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_SPECULAR}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new q().setRGB(i[0],i[1],i[2],z),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ft)),Promise.all(r)}},l4=class{constructor(e){this.parser=e,this.name=C2.EXT_MATERIALS_BUMP}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},u4=class{constructor(e){this.parser=e,this.name=C2.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return S2(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=S2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},d4=class{constructor(e){this.parser=e,this.name=C2.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},f4=class{constructor(e){this.parser=e,this.name=C2.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},p4=class{constructor(e){this.parser=e,this.name=C2.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},m4=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},h4=class{constructor(e){this.name=C2.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==E4.TRIANGLES&&e.mode!==E4.TRIANGLE_STRIP&&e.mode!==E4.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new K,n=new W,a=new dn,s=new W(1,1,1),c=new cl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new el(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new mo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new el(t.array,t.itemSize,t.normalized))}si.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},g4=`glTF`,_4=12,v4={JSON:0x4e4f534a,BIN:5130562},y4=class{constructor(e){this.name=C2.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_4),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==g4)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-_4,i=new DataView(e,_4),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===v4.JSON){let r=new Uint8Array(e,_4+a,t);this.content=n.decode(r)}else if(r===v4.BIN){let n=_4+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},b4=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=C2.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=i3[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=i3[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=e3[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,z,n)})})}},x4=class{constructor(){this.name=C2.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},S4=class{constructor(){this.name=C2.KHR_MESH_QUANTIZATION}},C4=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},w4=new dn,T4=class extends C4{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return w4.fromArray(i).normalize().toArray(i),i}},E4={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},e3={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},t3={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},n3={33071:_u,33648:vu,10497:vs},r3={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},i3={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},a3={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},o3={CUBICSPLINE:void 0,LINEAR:ot,STEP:at},s3={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function c3(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ip({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function l3(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function u3(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function d3(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function f3(e){let t,n=e.extensions&&e.extensions[C2.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+p3(n.attributes):e.indices+`:`+p3(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+p3(e.targets[n]);return t}function p3(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function m3(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var h3=new K,g3=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new x2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new hm(this.options.manager):new fh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return l3(i,a,r),u3(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[C2.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(uh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=r3[r.type],t=e3[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ca(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=r3[r.type],o=e3[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ho(f,u/s),t.cache.add(n,c)),p=new vo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ca(f,a,d);if(r.sparse!==void 0){let t=r3.SCALAR,n=e3[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ca(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=t3[n.magFilter]||1006,t.minFilter=t3[n.minFilter]||1008,t.wrapS=n3[n.wrapS]||1e3,t.wrapT=n3[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new er(e);t.needsUpdate=!0,n(t)}),t.load(uh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),u3(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[C2.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[C2.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[C2.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new nu,wo.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new hl,wo.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ip}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[C2.KHR_MATERIALS_UNLIT]){let e=r[C2.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new q(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],z),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ft)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||s3.OPAQUE;if(l===s3.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===s3.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ys&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ys&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ys){let e=i.emissiveFactor;o.emissive=new q().setRGB(e[0],e[1],e[2],z)}return i.emissiveTexture!==void 0&&a!==ys&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ft)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),u3(n,i),t.associations.set(n,{materials:e}),i.extensions&&l3(r,n,i),n})}createUniqueName(e){let t=Eh.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[C2.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return _3(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=f3(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[C2.KHR_DRACO_MESH_COMPRESSION]?i(o):_3(new mo,o,t),o.mode===E4.TRIANGLE_STRIP?e=e.then(e=>_2(e,1)):o.mode===E4.TRIANGLE_FAN&&(e=e.then(e=>_2(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?c3(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===E4.TRIANGLES||u.mode===E4.TRIANGLE_STRIP||u.mode===E4.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new xc(l,f):new uc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===E4.LINES)d=new eu(l,f);else if(u.mode===E4.LINE_STRIP)d=new Cl(l,f);else if(u.mode===E4.LINE_LOOP)d=new tu(l,f);else if(u.mode===E4.POINTS)d=new su(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&d3(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),u3(d,i),u.extensions&&l3(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&l3(r,c[0],i),c[0];let l=new ci;i.extensions&&l3(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new nh(un.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new sh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),u3(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new K;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new Ec(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new rm(i,void 0,l);return u3(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,h3)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new Sc:t.length>1?new ci:t.length===1?t[0]:new si)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),u3(o,i),i.extensions&&l3(n,o,i),i.matrix!==void 0){let e=new K;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ci;n.name&&(i.name=r.createUniqueName(n.name)),u3(i,n),n.extensions&&l3(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(v2(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof wo||e instanceof er)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(a3[i.path]===a3.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),a3[i.path]){case a3.weights:c=Tp;break;case a3.rotation:c=em;break;case a3.translation:case a3.scale:c=nm;break;default:c=n.itemSize===1?Tp:nm}let u=r.interpolation===void 0?ot:o3[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+a3[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=m3(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof em?T4:C4)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _3(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=i3[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return _n.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_n.workingColorSpace}" not supported.`),u3(e,t),function(e,t,n){let r=t.attributes,i=new ia;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=m3(e3[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=m3(e3[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ro;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var v3=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){(function(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+f.name+`;`+o.toString()+f.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)})(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,d){return l.length>0?function(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}(e,t,n,c[a],s[d]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[d]]),i})}}})(),y3={rotor:[`Rotor`,0],stride:[`Thorax`,1],sprint:[`Thorax`,2],reload:[`Receiver`,3],kick:[`Thorax`,4],hit:[`Thorax`,5],touchdown:[`Thorax`,6],lookout:[`Helmet`,7]},b3=class{data=new Map;delta=new dn;rotation=new dn;constructor(e){for(let t of Object.keys(y3)){let[n,r]=y3[t],i=e.tracks.find(e=>e.name===n+`.quaternion`);if(!i||i.times.length!==385)throw Error(`Missing EXO-01 take `+t);let a=[],o=i.values;for(let e=0;e<=48;e++){let t=4*(r*48+e);a.push(new dn(o[t],o[t+2],-o[t+1],o[t+3]).normalize())}this.data.set(t,a)}}add(e,t,n,r=1){if(r<=1e-5)return;let i=this.data.get(t),a=48*Math.max(0,Math.min(1,n)),o=Math.min(47,Math.floor(a));this.delta.slerpQuaternions(i[o],i[o+1],a-o),e.multiply(r>=1?this.delta:this.rotation.identity().slerp(this.delta,r))}};function x3(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 guidePosition;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
guidePosition = vec2(abs(position.x)/.914,position.y-1.842);`),e.fragmentShader=`
      varying vec2 guidePosition;
      float guideDistance(vec2 a, vec2 b){
        vec2 v=b-a, p=guidePosition-a;
        return length(p-v*clamp(dot(p,v)/dot(v,v),0.,1.));
      }
    `+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      float iris=guideDistance(vec2(.049,.156),vec2(.083,.171));
      float jaw=min(guideDistance(vec2(.031,.042),vec2(.047,.077)),
        guideDistance(vec2(.047,.077),vec2(.066,.092)));
      float spill=exp(-iris*274.)+.14*exp(-iris*77.)+.37*exp(-jaw*270.);
      totalEmissiveRadiance+=vec3(.004,.144,.48)*spill;
    `)},e.customProgramCacheKey=()=>`WARRIOR_visor`}async function S3(e,t){let n=await new b2().setMeshoptDecoder(v3).loadAsync(`./warrior/EXO-01.glb`),r=[];n.scene.updateMatrixWorld(!0),n.scene.traverse(e=>{e instanceof xc&&r.push(e)});let i=r[0]?.skeleton;if(!i||i.bones.length!==Object.keys(t).length)throw Error(`EXO-01 armature mismatch`);let a=[],o=new Ec(i.bones.map(e=>{if(!Object.hasOwn(t,e.name))throw Error(`Unknown EXO-01 joint `+e.name);return a.push(new K().makeTranslation(e.getWorldPosition(new W).negate())),t[e.name]}),a),s=new b3(n.animations[0]),c=r.find(e=>!Array.isArray(e.material)&&e.material.name===`exora`)?.material,l=r.find(e=>!Array.isArray(e.material)&&e.material.name===`core`)?.material;if(!(c instanceof ip))throw Error(`Missing EXORA material`);if(!(l instanceof ip))throw Error(`Missing EXORA core`);for(let t of r)t.material instanceof ip&&t.material.name===`optic`&&x3(t.material),t.bind(o,new K),t.boundingSphere=new ro(new W(0,1,0),2.4),t.castShadow=t.receiveShadow=t.material!==c&&t.material!==l,e.add(t);let u=c.emissiveIntensity,d=l.emissiveIntensity,f=0;return{takes:s,update(e,n,r){f=(f+e*(n*.38+r*.845))%1,s.add(t.Rotor.quaternion.identity(),`rotor`,f),c.emissiveIntensity=u*(.08+.88*n+.21*r),l.emissiveIntensity=d*(.12+n*(.92+.1*Math.sin(f*Math.PI*2))+.2*r)}}}var C3={walk:{id:`02_01`,markers:[72,136,205],support:.582,length:1.5495,data:[[-213,-193,-175,-149,-109,-78,-52,-18,9,33,61,87,105,121,147,172,185,196,203,205,209,215,219,218,217,218,216,214,211,202,199,196,181,166,158,145,129,117,102,72,41,13,-20,-54,-83,-110,-129,-143,-156,-170,-185,-205,-216,-219,-232,-248,-254,-252,-250,-257,-265,-264,-252,-234],[-79,-115,-139,-147,-150,-150,-145,-136,-124,-98,-69,-46,-22,4,27,48,64,63,53,41,28,19,20,29,36,39,41,38,30,19,2,-21,-42,-63,-81,-89,-91,-94,-91,-78,-56,-28,2,31,60,88,114,133,141,141,129,104,84,75,73,76,78,72,66,59,48,26,-5,-41],[1285,1290,1289,1251,1183,1098,1018,993,1008,1025,1040,1020,966,887,755,576,400,243,80,-80,-195,-298,-423,-542,-628,-693,-763,-843,-930,-1033,-1136,-1205,-1249,-1304,-1358,-1361,-1295,-1201,-1112,-1037,-1003,-1005,-1021,-1025,-983,-904,-816,-704,-558,-394,-226,-51,122,278,425,572,715,844,964,1069,1158,1241,1291,1293],[-467,-472,-510,-454,-251,-108,-49,32,71,97,187,289,331,338,367,382,360,368,376,339,342,388,401,380,392,441,456,472,483,461,489,547,518,449,424,398,366,349,293,181,101,27,-129,-293,-400,-482,-503,-456,-414,-389,-403,-451,-434,-393,-447,-522,-521,-480,-453,-458,-473,-491,-502,-487],[90,50,24,10,-9,-32,-37,-29,-9,27,74,126,175,225,258,251,242,251,245,213,193,190,175,152,132,117,87,38,-15,-62,-95,-122,-147,-169,-190,-202,-193,-173,-132,-73,-47,-62,-116,-201,-257,-271,-289,-304,-282,-237,-194,-166,-146,-108,-46,10,63,114,133,129,146,173,168,133],[-299,-313,-316,-328,-358,-396,-423,-417,-398,-380,-354,-320,-284,-233,-169,-116,-62,11,72,112,141,162,187,216,230,233,240,237,221,217,224,226,228,232,231,229,241,271,301,328,350,351,320,275,259,256,217,157,111,71,33,-1,-42,-78,-107,-134,-144,-155,-178,-195,-212,-236,-262,-282],[113,77,30,-28,-88,-147,-190,-208,-202,-173,-136,-111,-100,-87,-63,-49,-48,-41,-19,16,47,69,92,118,137,151,168,182,189,187,176,160,135,98,55,6,-52,-107,-146,-176,-182,-158,-133,-118,-103,-84,-70,-70,-76,-63,-44,-40,-20,7,26,49,80,108,122,135,145,151,156,144],[3207,3009,2814,2622,2413,2182,1945,1714,1492,1272,1061,858,654,456,266,71,-130,-321,-501,-678,-863,-1058,-1257,-1455,-1657,-1861,-2065,-2269,-2480,-2697,-2912,-3128,-3354,-3590,-3831,-4065,-4281,-4449,-4545,-4566,-4507,-4373,-4188,-3972,-3718,-3422,-3101,-2759,-2391,-1995,-1574,-1138,-675,-183,336,884,1429,1942,2411,2813,3123,3333,3420,3367],[131,71,30,16,18,17,17,20,17,16,17,14,10,9,9,10,11,10,7,3,1,1,0,0,2,8,15,25,38,53,74,107,158,226,308,404,520,660,812,966,1128,1298,1463,1615,1741,1827,1872,1867,1804,1693,1538,1347,1141,930,722,537,384,274,218,211,227,239,229,190],[3317,2791,2039,1386,964,689,485,375,339,329,297,231,171,123,62,6,0,-5,-70,-158,-242,-308,-345,-419,-556,-674,-758,-873,-1033,-1218,-1432,-1699,-2029,-2434,-2923,-3519,-4264,-5193,-6368,-7825,-9485,-11100,-12292,-12832,-12801,-12331,-11543,-10678,-9838,-8912,-7891,-6803,-5575,-4277,-3054,-1895,-715,501,1665,2609,3233,3575,3643,3539],[608,574,544,516,480,450,419,379,346,322,295,273,260,245,218,192,178,167,157,151,143,134,129,125,122,123,125,122,123,133,138,141,154,169,181,203,237,280,340,429,533,631,711,767,800,826,854,879,911,950,992,1039,1080,1109,1144,1179,1189,1157,1092,1010,914,811,718,650],[-405,-453,-491,-516,-537,-556,-583,-613,-634,-641,-635,-620,-604,-596,-600,-603,-599,-584,-562,-544,-536,-530,-520,-510,-500,-492,-487,-484,-479,-472,-468,-467,-460,-452,-448,-443,-434,-420,-390,-341,-288,-239,-191,-149,-113,-82,-60,-52,-55,-71,-91,-111,-144,-185,-216,-240,-260,-283,-303,-303,-290,-289,-311,-354],[-1029,-1018,-991,-962,-933,-899,-856,-805,-748,-688,-623,-555,-485,-404,-315,-223,-129,-37,41,105,175,263,352,432,502,569,634,697,763,828,884,930,968,988,992,986,963,921,857,786,729,677,623,572,522,465,395,317,230,133,35,-57,-151,-251,-348,-439,-524,-613,-699,-780,-858,-927,-977,-1013],[-3645,-3867,-4068,-4258,-4423,-4536,-4580,-4558,-4472,-4319,-4111,-3872,-3611,-3324,-3010,-2673,-2317,-1936,-1532,-1106,-653,-182,303,816,1344,1850,2319,2742,3092,3355,3536,3615,3577,3440,3241,3021,2807,2596,2367,2116,1869,1635,1401,1166,937,715,491,264,38,-173,-382,-611,-839,-1056,-1276,-1498,-1718,-1942,-2174,-2409,-2651,-2899,-3143,-3395],[267,337,425,536,660,803,955,1100,1250,1413,1571,1706,1810,1876,1897,1873,1804,1686,1536,1367,1179,984,796,626,474,351,272,229,212,213,210,189,152,99,47,22,18,14,11,9,5,0,2,4,3,5,8,9,10,13,13,6,0,0,7,14,18,22,30,47,74,109,148,201],[-2236,-2667,-3188,-3850,-4669,-5706,-6977,-8391,-9843,-11240,-12302,-12715,-12494,-11902,-11174,-10416,-9625,-8751,-7799,-6774,-5674,-4560,-3448,-2309,-1164,-60,983,1945,2722,3306,3796,4043,3911,3503,2845,2023,1304,790,464,314,252,206,173,153,123,79,33,12,0,-38,-70,-81,-81,-105,-186,-291,-388,-470,-564,-711,-909,-1154,-1465,-1835],[-52,-20,9,47,103,162,228,311,392,460,508,531,536,542,565,598,637,679,712,735,755,767,766,752,729,699,656,613,568,516,476,447,420,393,361,330,316,312,302,275,242,208,171,134,104,75,52,34,15,-2,-21,-46,-64,-72,-87,-105,-113,-108,-102,-110,-120,-117,-100,-78],[-613,-601,-592,-580,-558,-533,-496,-442,-387,-338,-288,-243,-212,-188,-161,-145,-150,-171,-204,-246,-286,-325,-367,-408,-441,-469,-495,-516,-532,-548,-560,-571,-584,-596,-607,-618,-622,-615,-611,-621,-638,-658,-681,-699,-704,-704,-706,-709,-714,-715,-715,-719,-717,-709,-706,-703,-692,-677,-663,-656,-652,-645,-635,-624],[411,372,332,297,266,238,216,200,187,181,185,193,198,196,177,144,102,47,-28,-116,-200,-278,-355,-427,-489,-542,-590,-631,-663,-685,-694,-688,-668,-634,-592,-544,-486,-415,-334,-256,-190,-135,-93,-57,-16,26,71,124,180,230,278,323,364,400,432,462,486,502,513,518,517,508,482,447]]},jog:{id:`02_03`,markers:[7,54,102],support:.32,length:2.39231,data:[[-95,-103,-96,-74,-49,-25,4,34,60,75,78,75,70,60,46,34,25,13,2,-4,-9,-11,-8,-2,4,13,21,29,44,57,68,80,84,71,51,30,5,-19,-41,-57,-54,-39,-28,-14,5,20,24,25,24,24,24,24,25,22,6,-19,-42,-63,-78,-88,-90,-81,-80,-87],[169,90,15,-74,-167,-260,-356,-443,-513,-563,-591,-598,-592,-568,-523,-458,-371,-272,-171,-68,43,159,273,368,436,481,506,513,509,489,447,377,284,176,55,-68,-187,-301,-399,-471,-520,-546,-543,-513,-462,-399,-319,-219,-106,8,122,237,348,441,509,554,583,601,603,582,535,469,381,273],[1078,998,911,813,669,464,219,-62,-380,-672,-895,-1072,-1218,-1305,-1332,-1322,-1279,-1207,-1118,-1019,-932,-875,-843,-838,-860,-892,-925,-955,-979,-988,-962,-903,-815,-694,-561,-407,-217,-2,189,298,361,437,539,642,724,783,821,853,873,860,836,842,864,885,923,974,1012,1035,1061,1097,1122,1120,1114,1114],[-661,-689,-627,-446,-265,-109,102,378,626,756,780,762,733,697,636,560,502,452,416,401,377,362,380,399,416,459,498,534,618,709,764,806,801,691,493,240,-2,-202,-424,-631,-699,-673,-658,-613,-503,-410,-371,-329,-290,-275,-277,-281,-254,-267,-366,-492,-600,-672,-716,-779,-781,-686,-646,-654],[-423,-366,-331,-281,-232,-216,-228,-257,-281,-284,-297,-320,-298,-217,-112,0,131,268,384,482,576,676,763,824,854,853,851,849,852,863,859,856,849,806,745,693,655,644,663,696,696,627,498,329,136,-62,-269,-483,-673,-819,-934,-1023,-1070,-1064,-1033,-1006,-988,-976,-945,-874,-784,-700,-615,-517],[-219,-263,-291,-312,-346,-393,-438,-479,-496,-471,-415,-367,-347,-331,-305,-279,-246,-214,-200,-199,-210,-225,-223,-207,-198,-204,-212,-210,-184,-137,-78,2,90,168,246,326,400,465,509,539,577,609,616,599,581,561,513,445,376,307,239,179,137,115,104,102,102,88,55,18,-21,-66,-115,-167],[-250,-241,-261,-290,-302,-283,-241,-186,-134,-90,-45,0,40,70,79,81,91,98,95,88,76,57,33,2,-38,-79,-117,-152,-184,-219,-237,-222,-201,-184,-145,-75,7,97,186,264,344,400,419,437,458,464,444,401,352,300,232,155,85,18,-40,-74,-94,-126,-172,-212,-231,-234,-249,-263],[1443,1259,1032,754,478,226,-28,-304,-587,-861,-1134,-1420,-1720,-2036,-2364,-2685,-2990,-3282,-3558,-3801,-4009,-4192,-4362,-4530,-4698,-4860,-5017,-5157,-5256,-5308,-5317,-5280,-5196,-5059,-4872,-4643,-4364,-4034,-3673,-3293,-2898,-2528,-2196,-1873,-1551,-1235,-929,-634,-335,-31,263,548,834,1124,1410,1684,1914,2070,2154,2179,2134,2020,1850,1644],[283,188,112,52,19,9,9,8,5,0,0,8,20,43,86,155,257,385,529,681,834,987,1147,1312,1483,1664,1848,2027,2198,2358,2506,2644,2774,2894,3008,3128,3252,3365,3456,3519,3555,3566,3544,3481,3378,3237,3067,2885,2694,2493,2286,2077,1879,1688,1501,1333,1190,1072,975,879,777,673,548,408],[2414,1998,1600,1241,969,734,518,336,158,0,-106,-227,-409,-655,-979,-1402,-1948,-2656,-3565,-4635,-5788,-6963,-8064,-8981,-9644,-10060,-10351,-10665,-11065,-11517,-11953,-12355,-12769,-13216,-13615,-13886,-14087,-14271,-14315,-14148,-13793,-13242,-12581,-11860,-11011,-10016,-8948,-7891,-6829,-5716,-4577,-3452,-2361,-1303,-296,653,1492,2141,2674,3105,3302,3284,3148,2845],[91,71,32,-19,-70,-114,-155,-188,-214,-231,-237,-239,-241,-235,-221,-202,-177,-143,-108,-69,-20,33,83,130,170,202,235,273,314,364,421,480,544,606,666,734,798,845,878,892,878,850,825,802,773,741,712,679,641,595,542,488,430,373,325,282,247,219,193,164,132,98,84,90],[-724,-721,-725,-739,-759,-792,-824,-828,-805,-772,-746,-732,-726,-727,-736,-747,-752,-745,-726,-695,-649,-595,-549,-516,-495,-479,-464,-447,-431,-413,-397,-385,-361,-317,-266,-213,-157,-101,-45,-7,-14,-61,-126,-211,-325,-451,-567,-666,-744,-798,-829,-839,-840,-831,-809,-784,-759,-735,-720,-713,-711,-716,-720,-723],[-1114,-1001,-869,-714,-530,-312,-60,225,527,824,1101,1346,1556,1734,1884,2003,2084,2118,2116,2092,2040,1960,1872,1780,1679,1570,1456,1332,1195,1051,899,742,583,422,254,77,-98,-268,-436,-599,-746,-874,-985,-1085,-1173,-1248,-1315,-1378,-1431,-1473,-1510,-1540,-1561,-1572,-1578,-1576,-1565,-1546,-1519,-1485,-1442,-1384,-1312,-1220],[-5540,-5424,-5321,-5179,-4964,-4681,-4351,-3994,-3621,-3249,-2896,-2571,-2269,-1984,-1718,-1466,-1208,-939,-668,-397,-127,151,443,736,1010,1260,1461,1585,1626,1587,1479,1312,1085,807,512,218,-77,-380,-698,-1029,-1358,-1697,-2057,-2424,-2790,-3151,-3502,-3839,-4148,-4416,-4647,-4849,-5037,-5226,-5410,-5574,-5708,-5817,-5900,-5946,-5948,-5900,-5812,-5686],[3058,3244,3461,3678,3884,4068,4214,4322,4393,4427,4427,4392,4313,4186,4016,3811,3586,3348,3089,2811,2526,2242,1971,1718,1485,1280,1111,972,854,751,653,543,425,312,216,153,120,92,70,53,28,4,0,14,47,107,204,330,472,616,760,908,1067,1245,1441,1640,1834,2022,2204,2372,2524,2657,2790,2919],[-12569,-13027,-13430,-13770,-14138,-14499,-14715,-14782,-14694,-14369,-13881,-13308,-12621,-11830,-11007,-10159,-9144,-7988,-6855,-5706,-4517,-3364,-2259,-1177,-101,924,1821,2538,3034,3278,3288,3091,2728,2266,1764,1275,867,602,443,310,172,0,-228,-515,-883,-1383,-2051,-2866,-3844,-5001,-6248,-7445,-8414,-9025,-9337,-9515,-9701,-9950,-10234,-10527,-10873,-11312,-11753,-12145],[550,583,634,704,765,821,887,953,1004,1037,1058,1070,1071,1060,1033,996,961,925,877,822,764,704,646,587,531,476,418,365,319,272,226,189,155,115,64,3,-54,-93,-115,-122,-112,-94,-75,-50,-20,-1,9,27,52,83,121,167,222,266,283,285,286,294,312,339,377,428,472,511],[-313,-272,-234,-174,-102,-33,33,101,162,199,204,177,116,16,-117,-262,-402,-532,-637,-706,-752,-776,-781,-779,-777,-776,-778,-786,-801,-822,-840,-849,-861,-880,-903,-940,-994,-1045,-1074,-1078,-1059,-1029,-1004,-984,-974,-975,-980,-980,-969,-941,-903,-862,-823,-798,-789,-786,-777,-758,-723,-672,-611,-539,-464,-384],[555,412,267,127,-3,-123,-247,-384,-525,-661,-789,-912,-1028,-1122,-1200,-1273,-1342,-1397,-1440,-1473,-1497,-1511,-1519,-1519,-1509,-1486,-1450,-1404,-1346,-1277,-1197,-1106,-999,-874,-731,-563,-362,-122,148,428,692,924,1122,1287,1422,1530,1614,1675,1713,1729,1722,1696,1666,1639,1602,1548,1480,1396,1298,1186,1065,943,817,689]]},run:{id:`09_05`,markers:[39,84,129],support:.276,length:3.02285,data:[[-184,-153,-116,-80,-48,-12,32,73,98,111,122,138,154,164,165,157,144,130,117,102,88,83,88,93,97,105,120,136,146,149,150,146,130,103,75,48,20,-4,-27,-47,-61,-69,-75,-86,-98,-103,-99,-91,-84,-79,-73,-70,-74,-77,-86,-109,-131,-155,-179,-192,-205,-211,-204,-199],[177,86,-12,-116,-217,-313,-397,-459,-502,-537,-561,-558,-529,-483,-421,-345,-261,-175,-82,20,112,181,243,301,346,379,397,400,386,352,299,229,145,52,-40,-126,-203,-271,-330,-378,-409,-413,-386,-342,-286,-216,-139,-61,12,86,164,239,307,367,418,461,488,495,490,478,450,404,342,265],[-311,-474,-645,-843,-1027,-1137,-1164,-1159,-1128,-1028,-930,-904,-888,-807,-648,-458,-265,-54,53,-109,-280,-170,0,83,159,217,230,203,181,263,411,492,564,677,787,934,1087,1079,958,867,745,537,335,244,263,341,441,510,436,279,239,283,311,284,236,220,156,-5,-125,-113,-73,-76,-107,-178],[-730,-557,-384,-242,-115,59,325,578,698,731,765,821,883,939,989,1013,998,962,917,855,792,776,803,836,869,930,1031,1135,1197,1192,1120,993,797,544,299,114,-39,-223,-461,-658,-726,-732,-761,-838,-923,-956,-949,-933,-922,-900,-837,-775,-754,-758,-799,-877,-945,-1008,-1068,-1102,-1121,-1071,-949,-847],[-1387,-1330,-1277,-1230,-1203,-1181,-1143,-1087,-1010,-891,-716,-488,-234,26,283,506,688,862,1023,1166,1305,1428,1523,1601,1665,1707,1725,1729,1734,1747,1751,1738,1714,1677,1611,1518,1419,1340,1276,1196,1077,915,704,453,182,-94,-363,-619,-847,-1042,-1209,-1361,-1495,-1597,-1711,-1861,-1952,-1949,-1893,-1800,-1701,-1621,-1539,-1455],[-245,-287,-303,-307,-313,-324,-333,-336,-334,-340,-370,-415,-448,-449,-428,-406,-396,-385,-363,-333,-295,-251,-212,-181,-161,-154,-140,-103,-54,4,77,147,199,243,278,302,326,356,388,408,415,434,472,506,524,529,523,507,479,439,395,347,301,249,172,92,42,7,-17,-24,-43,-85,-137,-190],[-234,-305,-343,-320,-254,-180,-109,-47,-9,20,53,87,131,178,215,237,250,256,209,46,-135,-195,-185,-163,-123,-82,-54,-51,-83,-107,-99,-106,-148,-202,-233,-232,-210,-153,-61,22,72,102,133,170,206,223,222,222,241,241,188,126,91,69,56,59,86,128,143,110,56,0,-71,-154],[2195,1833,1418,1003,619,256,-91,-435,-802,-1201,-1623,-2035,-2425,-2805,-3181,-3549,-3898,-4219,-4530,-4866,-5192,-5454,-5678,-5908,-6141,-6350,-6519,-6653,-6748,-6777,-6725,-6619,-6477,-6291,-6061,-5788,-5463,-5082,-4675,-4279,-3916,-3584,-3264,-2934,-2606,-2290,-1969,-1628,-1252,-860,-476,-80,339,771,1203,1618,2010,2367,2633,2777,2825,2794,2674,2474],[242,140,65,17,0,4,25,51,72,92,129,192,277,382,508,652,805,953,1095,1251,1416,1590,1790,2015,2258,2520,2791,3064,3340,3605,3845,4068,4278,4464,4619,4747,4833,4859,4836,4781,4691,4565,4403,4204,3975,3723,3453,3170,2874,2575,2289,2015,1759,1529,1328,1159,1025,922,843,773,698,611,503,371],[977,748,795,853,738,496,227,0,-195,-450,-742,-1020,-1379,-1886,-2521,-3234,-4016,-4928,-6008,-7180,-8411,-9689,-10812,-11605,-12106,-12481,-12922,-13573,-14431,-15378,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-15568,-14498,-13371,-12074,-10703,-9312,-7922,-6562,-5215,-3880,-2625,-1539,-648,130,906,1615,2013,2049,1839,1433],[603,514,411,331,276,217,143,88,73,68,56,43,41,56,89,143,216,300,395,508,609,681,737,781,802,805,806,803,796,792,788,782,782,790,801,809,818,834,855,871,873,864,854,852,856,856,845,827,813,805,790,772,763,757,760,779,800,824,838,819,786,741,692,656],[-183,-196,-219,-246,-272,-296,-317,-331,-340,-357,-379,-397,-414,-429,-438,-435,-424,-406,-375,-319,-249,-187,-144,-122,-135,-184,-239,-283,-317,-348,-379,-394,-380,-335,-265,-181,-91,2,102,187,224,218,199,183,159,112,51,-9,-58,-93,-123,-144,-155,-173,-186,-186,-181,-163,-151,-167,-176,-176,-181,-180],[-1002,-901,-779,-636,-466,-270,-66,137,338,538,734,903,1019,1102,1184,1261,1323,1368,1396,1404,1401,1395,1388,1374,1345,1299,1238,1162,1071,968,858,748,637,523,408,289,160,16,-140,-289,-420,-534,-634,-718,-786,-845,-898,-946,-994,-1045,-1091,-1130,-1167,-1203,-1232,-1249,-1257,-1258,-1247,-1225,-1198,-1165,-1125,-1074],[-6474,-6278,-6027,-5720,-5359,-4972,-4584,-4194,-3809,-3429,-3064,-2726,-2413,-2135,-1856,-1547,-1215,-860,-499,-173,158,565,1030,1500,1936,2303,2583,2762,2831,2814,2722,2543,2281,1936,1523,1089,663,245,-162,-581,-1029,-1480,-1910,-2317,-2717,-3118,-3493,-3824,-4117,-4399,-4684,-4964,-5225,-5463,-5687,-5910,-6123,-6310,-6461,-6581,-6660,-6688,-6668,-6602],[4280,4519,4735,4914,5045,5126,5160,5144,5078,4960,4799,4608,4391,4154,3890,3597,3285,2963,2639,2328,2028,1740,1480,1259,1076,926,805,705,615,528,433,323,210,115,46,9,0,4,13,22,35,74,147,242,357,494,643,792,940,1091,1243,1396,1558,1733,1931,2145,2358,2574,2802,3038,3281,3523,3769,4026],[-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-15670,-14573,-13489,-12282,-10917,-9667,-8537,-7319,-6027,-4793,-3693,-2719,-1820,-953,-145,526,998,1207,1143,878,589,457,451,439,374,269,151,0,-216,-495,-859,-1330,-1892,-2534,-3277,-4169,-5238,-6387,-7472,-8497,-9578,-10623,-11379,-11834,-12177,-12577,-13123,-13817,-14630,-15507,-16e3,-16e3],[676,679,680,684,693,718,761,800,817,822,825,828,830,829,821,806,787,769,754,748,750,760,776,789,795,803,813,821,814,788,750,696,618,525,439,362,292,235,196,170,155,141,127,112,103,113,143,187,230,273,329,387,441,501,548,568,573,559,557,591,618,637,657,668],[-418,-358,-263,-145,-14,137,314,478,581,622,626,606,561,483,375,249,123,12,-77,-150,-201,-227,-240,-247,-244,-229,-210,-195,-187,-177,-164,-158,-160,-168,-183,-208,-248,-302,-358,-406,-444,-475,-499,-514,-517,-504,-477,-443,-413,-387,-348,-298,-238,-169,-119,-101,-113,-172,-254,-318,-371,-411,-432,-438],[499,388,269,152,12,-145,-292,-429,-555,-663,-754,-830,-893,-946,-992,-1036,-1081,-1129,-1176,-1217,-1250,-1278,-1301,-1309,-1298,-1276,-1246,-1202,-1136,-1051,-953,-835,-700,-556,-396,-214,-13,195,404,608,790,948,1075,1165,1225,1268,1299,1316,1313,1299,1280,1258,1234,1208,1174,1125,1065,1001,939,874,800,727,656,584]]},reverse:{id:`09_12`,markers:[1547,1612,1679],support:.55,length:1.36253,data:[[213,241,260,272,285,298,306,312,320,321,309,296,287,274,261,247,229,216,208,201,187,167,148,123,93,64,34,6,-24,-64,-107,-155,-204,-247,-280,-301,-304,-297,-293,-294,-296,-302,-305,-303,-299,-290,-280,-275,-263,-244,-230,-218,-200,-177,-149,-119,-92,-54,-11,24,58,99,140,177],[-126,-118,-103,-84,-61,-38,-21,-13,-2,13,24,30,34,36,40,51,72,87,90,88,81,71,60,46,26,3,-28,-64,-99,-129,-149,-160,-170,-173,-161,-135,-100,-61,-25,4,28,48,68,83,88,92,102,115,124,128,129,127,121,110,93,73,49,22,-7,-39,-70,-91,-108,-122],[-644,-675,-669,-652,-650,-648,-625,-604,-620,-638,-614,-587,-575,-545,-501,-454,-401,-359,-339,-322,-258,-148,-10,156,285,344,395,468,541,604,649,680,712,759,806,786,675,529,407,317,258,269,342,394,417,448,486,526,511,430,372,338,284,213,118,1,-102,-203,-310,-385,-431,-470,-512,-576],[783,800,757,705,666,629,589,563,560,539,462,386,338,288,260,225,186,192,222,262,260,220,199,162,98,34,-28,-72,-131,-267,-450,-672,-875,-971,-976,-917,-795,-660,-593,-568,-538,-508,-448,-377,-321,-268,-240,-252,-261,-242,-232,-229,-205,-181,-145,-101,-73,10,114,170,253,405,564,693],[144,103,51,14,-10,-43,-85,-132,-182,-233,-288,-345,-394,-435,-464,-504,-556,-595,-618,-618,-599,-581,-567,-549,-514,-458,-426,-420,-365,-279,-222,-167,-87,1,99,207,295,348,370,381,391,381,346,321,315,313,322,330,335,345,360,391,432,458,466,478,482,455,409,365,330,288,230,178],[-127,-200,-262,-302,-323,-342,-360,-374,-381,-380,-384,-395,-408,-420,-424,-436,-465,-493,-518,-535,-536,-528,-513,-490,-457,-403,-350,-301,-221,-125,-37,60,163,248,309,351,379,399,420,438,448,454,454,457,462,462,465,473,476,480,486,487,482,458,428,399,357,301,250,207,161,101,27,-49],[49,90,107,117,120,108,79,51,26,-13,-65,-109,-134,-167,-204,-201,-182,-197,-214,-220,-240,-257,-258,-250,-221,-172,-107,-35,31,116,228,324,387,428,444,456,473,471,447,414,380,340,290,234,191,153,97,34,-13,-60,-118,-179,-231,-270,-310,-348,-373,-369,-338,-299,-248,-177,-93,-14],[3186,3003,2841,2679,2501,2324,2158,1986,1810,1649,1501,1338,1163,1001,849,678,484,290,95,-106,-298,-491,-695,-904,-1122,-1353,-1597,-1846,-2087,-2309,-2511,-2697,-2859,-2972,-3019,-2996,-2890,-2689,-2411,-2094,-1764,-1401,-1001,-582,-158,260,674,1079,1458,1813,2152,2474,2776,3058,3316,3541,3732,3873,3947,3955,3891,3764,3592,3392],[422,351,295,252,216,188,165,143,126,112,94,74,55,34,16,7,9,11,6,3,1,0,5,7,7,9,9,10,10,5,6,17,38,73,116,161,199,229,257,297,358,437,538,655,777,909,1047,1180,1304,1412,1497,1554,1586,1593,1568,1507,1414,1297,1157,1e3,845,715,604,506],[-2240,-1870,-1554,-1309,-1114,-944,-801,-679,-574,-479,-378,-264,-175,-127,-76,0,80,127,135,140,150,150,123,83,71,93,130,209,417,855,1474,2123,2767,3306,3522,3406,3077,2655,2194,1587,792,-51,-841,-1616,-2397,-3190,-4044,-4921,-5766,-6567,-7272,-7833,-8234,-8511,-8696,-8744,-8582,-8036,-7036,-5834,-4746,-3880,-3210,-2676],[494,462,457,453,441,426,412,397,380,372,378,386,391,401,413,430,458,482,499,511,530,556,581,611,646,684,724,764,810,862,912,979,1056,1120,1172,1210,1230,1236,1235,1221,1192,1163,1139,1121,1111,1102,1099,1106,1114,1120,1132,1146,1155,1160,1159,1155,1151,1132,1094,1038,949,827,695,576],[-449,-457,-456,-455,-462,-474,-486,-503,-520,-529,-527,-526,-527,-521,-515,-511,-497,-480,-467,-458,-452,-449,-449,-446,-437,-422,-410,-407,-405,-390,-360,-317,-276,-247,-226,-212,-205,-203,-192,-164,-128,-92,-63,-33,-4,18,41,69,91,106,116,116,98,62,17,-34,-87,-147,-207,-254,-297,-344,-389,-426],[623,602,580,550,505,445,377,312,250,182,114,51,-10,-64,-103,-117,-119,-119,-108,-88,-67,-61,-75,-108,-162,-228,-299,-364,-420,-478,-533,-577,-616,-647,-665,-670,-659,-627,-575,-510,-443,-382,-323,-255,-184,-123,-67,-7,54,107,158,206,251,295,335,378,428,476,520,559,595,624,639,638],[-3072,-3138,-3135,-3071,-2958,-2779,-2521,-2207,-1867,-1503,-1101,-681,-266,148,553,938,1311,1662,1978,2271,2558,2819,3045,3246,3418,3555,3660,3714,3694,3604,3452,3266,3081,2890,2698,2505,2304,2108,1919,1730,1541,1357,1178,1006,828,642,464,288,101,-90,-275,-457,-647,-845,-1046,-1246,-1448,-1662,-1884,-2100,-2318,-2542,-2755,-2939],[35,65,94,118,143,170,194,225,281,368,474,596,734,881,1027,1168,1300,1409,1488,1535,1552,1537,1489,1413,1313,1190,1053,908,762,629,510,410,322,237,169,124,100,94,100,106,108,110,109,106,98,88,80,76,72,63,57,53,49,47,43,37,32,24,15,7,0,2,7,15],[3539,3994,4049,3853,3493,2992,2321,1511,636,-253,-1075,-1858,-2690,-3536,-4374,-5196,-5942,-6554,-7146,-7775,-8276,-8683,-9068,-9350,-9418,-9120,-8208,-6710,-5178,-3956,-3036,-2366,-1811,-1321,-935,-661,-489,-407,-376,-355,-327,-290,-250,-206,-154,-102,-53,0,58,105,142,176,198,204,212,227,248,277,341,518,871,1396,2032,2778],[1512,1539,1551,1562,1590,1617,1615,1596,1578,1560,1538,1521,1511,1501,1498,1499,1498,1510,1531,1556,1575,1588,1598,1598,1581,1552,1516,1465,1365,1219,1067,933,840,805,806,814,819,821,821,827,841,854,868,881,890,907,927,945,967,995,1019,1042,1077,1117,1153,1180,1200,1227,1254,1269,1287,1335,1405,1468],[209,223,228,231,245,275,313,355,402,447,485,520,553,579,600,611,609,604,595,580,551,511,468,419,361,296,232,178,122,56,-10,-66,-104,-120,-124,-128,-138,-154,-173,-188,-196,-201,-203,-208,-212,-207,-193,-170,-145,-122,-102,-86,-67,-48,-31,-17,-6,8,23,36,54,88,137,181],[-370,-466,-559,-630,-680,-717,-743,-771,-813,-855,-880,-885,-882,-875,-857,-824,-778,-716,-638,-551,-459,-357,-252,-154,-56,52,161,267,365,451,522,580,630,673,708,738,764,779,773,749,710,662,615,570,528,492,460,434,412,397,387,383,380,368,347,319,277,214,144,69,-15,-108,-201,-286]]},lateral:{id:`09_12`,markers:[974,1035,1096],support:.519,length:1.33016,data:[[382,440,416,343,289,247,203,170,150,121,78,1,-83,-123,-171,-200,-214,-286,-338,-349,-368,-378,-394,-412,-377,-313,-272,-236,-184,-131,-85,-46,-9,27,60,82,87,82,77,68,58,57,60,54,27,-21,-58,-51,-14,-1,-4,8,25,33,32,38,60,82,103,136,185,237,281,320],[-107,-127,-123,-96,-73,-66,-61,-50,-41,-30,-19,6,36,45,52,51,45,66,73,53,40,25,8,-11,-41,-76,-105,-133,-162,-181,-190,-189,-180,-167,-152,-133,-108,-77,-43,-6,32,63,92,119,137,154,170,181,185,192,197,195,185,171,154,130,101,68,32,-7,-49,-79,-87,-91],[-141,-151,-206,-307,-405,-476,-537,-582,-576,-532,-475,-453,-438,-374,-320,-241,-157,-161,-154,-83,-8,65,131,190,283,385,434,454,478,494,489,471,452,436,416,374,305,225,156,107,76,64,59,60,37,-21,-50,-24,14,13,13,49,66,54,45,49,61,61,46,22,-14,-51,-81,-116],[230,800,879,638,575,593,585,700,926,1070,1109,856,519,494,443,521,647,354,201,301,262,176,-26,-299,-235,27,82,-4,-77,-147,-244,-338,-385,-382,-329,-260,-272,-369,-464,-501,-497,-488,-456,-442,-585,-853,-1056,-973,-640,-397,-325,-314,-238,-151,-222,-288,-208,-113,-106,-83,-10,6,-83,-132],[737,643,542,416,277,157,48,-62,-221,-378,-493,-603,-640,-506,-293,-237,-333,-369,-354,-391,-458,-490,-461,-431,-443,-436,-399,-345,-283,-246,-233,-212,-161,-88,-28,10,48,71,79,67,25,-27,-77,-117,-136,-145,-132,-125,-97,1,96,168,237,310,391,485,589,665,696,711,732,743,746,762],[-229,-223,-187,-178,-204,-213,-196,-193,-238,-313,-404,-491,-541,-521,-443,-410,-459,-508,-527,-539,-554,-540,-468,-379,-315,-247,-158,-45,82,205,316,412,509,606,690,770,835,866,869,846,805,745,662,566,463,370,290,218,144,67,2,-62,-113,-127,-120,-102,-88,-93,-105,-111,-122,-159,-197,-215],[43,-60,-122,-142,-156,-162,-174,-202,-240,-262,-268,-252,-228,-233,-233,-238,-229,-149,-82,-66,-49,-28,13,61,55,17,12,34,66,102,125,133,144,163,166,145,117,96,85,78,68,53,27,11,44,111,151,123,52,15,29,50,51,65,109,140,137,125,124,117,91,68,72,89],[2455,2176,1992,1864,1696,1541,1403,1225,1025,852,700,579,459,288,122,-60,-249,-383,-539,-722,-919,-1134,-1326,-1521,-1761,-2021,-2271,-2519,-2776,-3024,-3241,-3431,-3591,-3682,-3684,-3603,-3428,-3166,-2862,-2546,-2207,-1847,-1488,-1124,-728,-303,102,454,762,1076,1401,1702,1976,2232,2478,2692,2868,3025,3151,3211,3179,3064,2901,2707],[174,145,111,83,66,36,7,0,7,14,20,20,18,27,26,30,42,41,41,41,41,52,56,47,49,57,60,63,68,82,101,132,175,209,228,238,240,237,247,285,344,414,501,603,704,803,905,1007,1103,1185,1252,1300,1327,1331,1304,1248,1168,1065,935,787,623,465,335,234],[-3127,-2094,-1448,-1086,-644,-341,-141,100,198,163,167,214,164,42,0,-13,-127,-168,-110,-127,-56,119,173,177,199,199,168,133,158,-11,-526,-999,-936,-16,1429,2848,4121,5073,5408,5122,4526,3741,2761,1846,1059,257,-442,-931,-1318,-1691,-2034,-2387,-2780,-3190,-3620,-4058,-4471,-4867,-5352,-5796,-5926,-5628,-4967,-4123],[2455,2176,1992,1864,1696,1541,1403,1225,1025,852,700,579,459,288,122,-60,-249,-383,-539,-722,-919,-1134,-1326,-1521,-1761,-2021,-2271,-2519,-2776,-3024,-3241,-3431,-3591,-3682,-3684,-3603,-3428,-3166,-2862,-2546,-2207,-1847,-1488,-1124,-728,-303,102,454,762,1076,1401,1702,1976,2232,2478,2692,2868,3025,3151,3211,3179,3064,2901,2707],[-538,-665,-744,-800,-870,-924,-972,-1043,-1124,-1191,-1261,-1330,-1398,-1486,-1558,-1627,-1709,-1774,-1847,-1925,-2007,-2115,-2231,-2333,-2412,-2471,-2530,-2599,-2660,-2705,-2741,-2773,-2800,-2814,-2822,-2842,-2878,-2918,-2951,-2974,-2983,-2982,-2970,-2949,-2910,-2842,-2750,-2647,-2533,-2391,-2226,-2057,-1884,-1699,-1501,-1298,-1094,-880,-671,-496,-384,-343,-362,-426],[149,201,251,297,341,381,411,431,449,468,483,493,498,489,467,442,415,382,344,307,269,230,194,157,114,68,18,-40,-104,-169,-231,-288,-344,-400,-448,-486,-516,-533,-533,-520,-502,-476,-440,-408,-382,-350,-318,-287,-245,-211,-195,-171,-145,-125,-99,-78,-67,-47,-7,39,77,94,95,110],[-3843,-3976,-3961,-3815,-3606,-3352,-3076,-2784,-2466,-2104,-1704,-1242,-769,-364,48,417,743,1137,1495,1780,2050,2293,2529,2753,2900,2992,3077,3129,3119,3054,2948,2804,2625,2421,2200,1978,1771,1581,1393,1209,1031,841,639,440,275,147,-1,-218,-481,-712,-925,-1177,-1440,-1683,-1906,-2129,-2357,-2569,-2761,-2956,-3153,-3343,-3523,-3681],[94,60,48,52,34,24,63,132,215,325,443,587,750,885,1031,1151,1234,1347,1423,1447,1467,1456,1423,1384,1303,1190,1078,954,820,696,586,490,409,339,278,227,194,175,161,151,142,130,118,104,89,80,74,58,35,24,22,20,17,16,22,25,19,11,7,4,0,12,53,96],[5500,5500,5500,5500,5500,5500,5500,5500,5500,4222,2445,796,-359,-950,-1221,-1334,-1357,-1199,-915,-616,-348,-222,-264,-364,-444,-414,-140,255,438,293,-84,-483,-664,-618,-479,-280,-54,92,161,155,-70,-395,-384,-191,-175,-112,0,108,286,429,594,654,344,-100,-325,-371,-357,-308,22,1072,2797,4726,5500,5500],[3843,3976,3961,3815,3606,3352,3076,2784,2466,2104,1704,1242,769,364,-48,-417,-743,-1137,-1495,-1780,-2050,-2293,-2529,-2753,-2900,-2992,-3077,-3129,-3119,-3054,-2948,-2804,-2625,-2421,-2200,-1978,-1771,-1581,-1393,-1209,-1031,-841,-639,-440,-275,-147,1,218,481,712,925,1177,1440,1683,1906,2129,2357,2569,2761,2956,3153,3343,3523,3681],[1594,1633,1622,1544,1537,1672,1821,1921,2009,2069,2081,2011,1907,1831,1728,1629,1513,1291,1072,898,710,511,284,49,-126,-267,-440,-612,-729,-789,-806,-786,-726,-629,-511,-400,-319,-259,-200,-139,-76,6,99,175,199,168,162,267,456,614,718,830,963,1087,1182,1270,1371,1463,1529,1587,1638,1657,1633,1593],[-782,-774,-754,-729,-695,-655,-608,-555,-503,-445,-371,-289,-227,-185,-130,-61,6,59,100,146,198,248,294,333,371,408,440,474,506,538,574,604,617,619,617,606,592,570,530,480,433,383,325,270,222,176,133,99,74,60,44,16,-13,-39,-79,-141,-222,-313,-406,-495,-576,-649,-711,-759]]}},w3=[[-6,-1,6,12,18,23,26,28,29,29,27],[40,53,61,65,65,59,48,34,20,12,10],[-31,-41,-46,-44,-39,-30,-16,-3,9,16,14]],T3=[[-6,-1,6,12,18.5,23.5,27,29,30,29,27],[40,53,61,64,61,54,44,32,22.5,18.5,17.5],[-31,-41,-46,-41,-32,-20,-8,1,8,12.5,10]],E3=[[-14,-16,-13,-3,10,24,34,39,38,33,25],[33,36,48,66,88,101,94,76,51,32,23],[-33,-42,-50,-61,-69,-68,-51,-30,-8,8,9]],e6=[[-13,-21,-20,-9,7,26,43,49,46,37,25],[30,26,40,69,99,116,113,94,67,36,21],[-36,-48,-59,-68,-76,-73,-55,-32,-11,7,5]],t6=[[-16,-24,-22,-9,14,37,55,62,56,42,26],[28,24,38,70,108,126,126,109,81,48,21],[-40,-49,-64,-73,-78,-75,-55,-35,-14,-6,-4]];function n6(e,t){return e*t<=0?0:2*e*t/(e+t)}function r6(e,t){let n=t*10,r=Math.min(9,Math.floor(n)),i=n-r,a=e[r],o=e[r+1],s=o-a,c=r?n6(a-e[r-1],s):s,l=r<9?n6(s,e[r+2]-o):s;return a+i*(c+i*(3*s-2*c-l+i*(c+l-2*s)))}function i6(e,t,n,r,i,a=0){let o=r6(w3[e],t),s=r6(E3[e],t),c=r6(e6[e],t),l=s+(c+(r6(t6[e],t)-c)*i-s)*r;return(l+((a>0?o+(r6(T3[e],t)-o)*a:o)-l)*n)*(Math.PI/180)}var{clamp:a6,damp:o6,lerp:s6,smoothstep:c6}=un,{abs:l6,min:u6,max:d6,cos:f6,sin:p6}=Math,m6=2*Math.PI;function h6(e,t,n){let r=e.data[t],i=(n+1)*64,a=Math.floor(i);return 1e-4*s6(r[a&63],r[a+1&63],i-a)}var g6=class{phase=.34;speed=0;lastSpeed=0;frequency=0;walk=1;settled=0;sprint=0;power=0;reverse=0;lateral=0;mirror=0;lastSide=0;lastReverse=0;length=1.54;support=.58;lead=.33;sway=0;rise=0;pelvis=0;tilt=0;twist=0;roll=0;pitch=0;impulse=0;sideStep=0;run=0;braking=0;inclineL=0;inclineR=0;bankL=0;bankR=0;reportGround(e,t,n,r){let i=Math.tan(n),a=p6(r),o=f6(r),s=Math.atan2(o*p6(t)+a*i,f6(t)),c=Math.atan2(o*i-a*p6(t),f6(t));e<0?(this.inclineL=s,this.bankL=c):(this.inclineR=s,this.bankR=c)}heightAt(e){return 1.095+e*this.rise}advance(e,t,n,r,i){let a=this.speed,o=i?u6(t,8.5):0,s=22*e,c=-Math.expm1(-s);this.speed=a+(this.lastSpeed-a)*c+(o-this.lastSpeed)*(s>1e-6?1-c/s:0),this.lastSpeed=o,this.braking=o6(this.braking,a6((o-a)*.34,-1,1),10,e),this.impulse=i?this.braking:0;let l=this.speed,u=c6(l6(r),.16,.96);this.lateral=o6(this.lateral,(u+this.lastSide)*.5,17,e),l6(r)>.2&&(this.mirror=o6(this.mirror,+(r<0),23,e));let d=c6(-n,.08,.81);this.reverse=o6(this.reverse,(d+this.lastReverse)*.5,14,e),this.lastSide=u,this.lastReverse=d,this.sideStep=this.lateral,this.walk=o6(this.walk,1-c6(l,1.82,2.95),25,e);let f=i&&n>.8&&o>1.16&&o<1.83&&l6(o-l)<.42;(f||this.settled>0)&&(this.settled=o6(this.settled,+!!f,f?30:22,e),this.settled<1e-5&&(this.settled=0)),this.sprint=o6(this.sprint,c6(l,2.98,4.56),25,e),this.power=o6(this.power,c6(l,4.3,8.5),25,e),this.run=(1-this.walk)*(1-this.lateral*.65)*(1-this.reverse*.6);let p=this.lateral+(1-this.lateral)*this.reverse,m=a6((this.inclineL+this.inclineR)*.5,-.31,.31)*(1-p),h=l6(m),g=.68+.5333*u6(1.65,l)+.514*a6(l-1.65,0,1.35)+.46*a6(l-3,0,1.3)+.34*d6(0,l-4.3);this.length=s6(g,1.28+a6((l-1.6)*.327,0,1.17),p)*(1-.28*h);let _=s6(s6(s6(.763,.849,this.sprint)+.044*this.power,.887,this.walk)-.26*h,.71,this.reverse),v=c6(l6(r),.14,.76),y=s6(_,(.14+.129*this.lateral)/d6(.62,l6(r)),v),b=i&&o>.04?u6(2.45,o/this.length):0,x=(b+this.frequency)*e*.5;this.frequency=b;let S=u6(.598,y/this.length);this.support+=a6(S-this.support,-e*2.75,l<.22?e*1.6:x*.3);let C=this.settled*(1-c6(m,.04,.18)),w=s6(s6(.281,.306,this.sprint)-.013*this.power,.383-.013*C,this.walk);this.lead=s6(s6(w,.347,this.reverse),y*.5,v),this.lead=u6(this.lead,this.length*this.support*.5)+m*(m<0?.53:.33),i&&(this.phase=(this.phase+x)%1);let T=this.phase*m6,E=C>0?.014*C*f6(T+.16)**8:0,D=1.067-.017*f6(2*(T-.36))+.004*f6(4*T)-E,O=s6(s6(.992,1.009,this.sprint)+.02*this.power+(s6(.047,.038,this.sprint)-.003*this.power)*(1-f6(2*(T-m6*this.support*.48))),D,this.walk),k=1-p;this.rise=s6(1.043+this.body(1)*.8,O,k)-1.095-.058*h-.055*d6(0,-m)*this.walk,this.sway=s6(this.body(0),p6(T-.15)*s6(.009,.038,this.walk),.65*k);let A=f6(T+.24);this.pelvis=s6(this.body(2),A*(.092+.046*this.power),.64*k),this.tilt=s6(this.body(3),.055*p6(T-.32),.54*k)+.225*(this.bankL+this.bankR),this.twist=s6(this.body(4),-(.068+.049*this.run)*f6(T-.22),.65*k),this.roll=this.body(5),this.pitch=this.body(6)}body(e){let t=this.phase,n=h6(C3.walk,e,t),r=h6(C3.jog,e,t),i=h6(C3.run,e,t),a=h6(C3.reverse,e,t),o=e!==1&&e!==6,s=s6(h6(C3.lateral,e,t),h6(C3.lateral,e,t+.5)*(o?-1:1),this.mirror);return s6(s6(s6(s6(r,i,this.sprint),n,this.walk),a,this.reverse),s,this.lateral)}leg(e,t){let n=(this.phase+(e>0?0:.5))%1;t.window=this.support;let r=n<t.window,i=r?n/t.window:(n-t.window)/(1-t.window);t.lastPhase=n,t.stance=r,t.progress=i,t.reach=0,t.lift=0,t.angle=0,t.width=0,t.knee=0,t.elbow=0,t.free=0,t.release=0,t.thigh=t.fold=0;let a=(1-this.reverse)*(1-this.lateral);t.forward=a;let o=(1-this.walk)*a;t.blend(C3.walk,e,this.walk*a),t.blend(C3.jog,e,o*(1-this.sprint)),t.blend(C3.run,e,o*this.sprint),t.blend(C3.reverse,e,(1-this.lateral)*this.reverse),t.blend(C3.lateral,e,this.lateral*(1-this.mirror)),t.blend(C3.lateral,-e,this.lateral*this.mirror);let s=this.length*this.support;if(t.reach=r?this.lead-i*s:t.reach*(1-.76*this.lateral)+this.lead-s*(1-i),t.angle=a6(t.angle*(.71+.09*this.run-.39*this.lateral),-1.09,.26),r&&(t.angle*=1-c6(i,.01,.25)+c6(i,.56,1)),!(a<.001)){if(r){let e=i6(2,1,this.walk,this.sprint,this.power,this.settled),n=i6(2,0,this.walk,this.sprint,this.power,this.settled),r=-.073*this.settled,o=.17+.055*this.run,s=(1-c6(i,r,o))/(1-c6(0,r,o)),c=c6(i,.59-.15*this.run,1.11),l=c6(1,.59-.15*this.run,1.11);t.angle=s6(t.angle,e*s+n*c/l,a)}else{t.thigh=i6(0,i,this.walk,this.sprint,this.power,this.settled),t.fold=i6(1,i,this.walk,this.sprint,this.power,this.settled),t.angle=s6(t.angle,i6(2,i,this.walk,this.sprint,this.power,this.settled),a);let e=this.length-s,n=i<.5?i:1-i,r=e*n*Math.exp(-n/(i<.5?.128:.089)),c=i<.5?this.lead-s-r:this.lead+r,l=this.walk*this.settled,u=c6(i,0,.135)*(1-c6(i,.865-.073*l,1)),d=l*c6(i,.67,.93);t.reach=s6(t.reach,c,a*(1-u*(1-d))),t.free=u*c6(a,0,1),t.release=o*(.235+.176*this.sprint+.51*this.power)*i*Math.exp(-i/.062),l>0&&i>.65&&(t.release+=l*a*.155*(1-i)*Math.exp(-(1-i)/.048)*c6(i,.65,.83)),t.lift*=1-a}}}},_6=class{lastPhase=-1;window=.58;stance=!1;progress=0;reach=0;lift=0;angle=0;width=0;knee=0;elbow=0;free=0;forward=1;release=0;thigh=0;fold=0;blend(e,t,n){if(n<1e-5)return;let r=t>0?0:.5,i=this.progress,a=t>0?7:13,o=r+(this.stance?i*e.support:s6(e.support,1,i));if(!this.stance){let t=h6(e,a,r+e.support),s=h6(e,a,r);this.reach+=n*(h6(e,a,o)-s6(t,s,i));let c=c6(i,0,.22)*(1-c6(i,.85,1));this.lift+=n*h6(e,a+1,o)*c}this.angle+=n*h6(e,a+2,o);let s=e===C3.lateral;this.width+=n*(s?.075:h6(e,a+3,o)),this.knee+=n*(s?0:h6(e,a+4,o)),this.elbow+=n*h6(e,a+5,o)}},{damp:v6,clamp:y6,lerp:b6}=un,{sin:x6,cos:S6,max:C6,atan2:w6}=Math,T6=.135,E6=.223,eb=.102,tb=.125,nb=.124,rb=.13,ib=w6(.01100000000000001,.021999999999999992),ab=w6(.0050000000000000044,.023000000000000007),ob=.021999999999999992*(1-S6(ib))-.01100000000000001*x6(ib),sb=-.023000000000000007*(1-S6(ab))+.0050000000000000044*x6(ab),cb=class{ankle=new W;planted=!1;preparing=!1;plantX=0;plantZ=0;previousY=0;following=!1;elevation=0;incline=0;cant=0;flex=0;rawYaw=0;pivotYaw=0;holdYaw=0;pitchAngle=0;rollAngle=0;swing=0;margin=0;soleY=0;gradeZ=0;yaw;arc=new _6;point=new W;event=0;braking=!1;engaged=!1;lastStance=!1;audible=!1;residualX=0;residualZ=0;previousYaw=0;releaseZ=0;sign;constructor(e){this.sign=e,this.yaw=-.094*e,this.rawYaw=this.yaw}get pitch(){return this.pitchAngle}get roll(){return this.rollAngle}resolveSwing(e){if(this.swing<1e-5)return;let{thigh:t,fold:n}=this.arc,r=t-n,i=.495*x6(t)+.489*x6(r),a=.495*S6(t)+.489*S6(r),o=(e.z-i+this.releaseZ-this.ankle.z)*this.swing;this.ankle.z+=o,this.soleY+=o*this.gradeZ,this.ankle.y=C6(this.soleY,b6(this.ankle.y,e.y-a,this.swing));let s=(e.x-this.ankle.x)**2+(e.z-this.ankle.z)**2,c=.495**2+.489**2+.48411*S6(this.margin),l=e.y-Math.sqrt(C6(.16,c-s))-this.ankle.y,u=un.smoothstep(this.arc.forward,0,.75);this.ankle.y+=.5*(l+Math.sqrt(l*l+36e-6*this.swing))*u}update(e,t,n,r,i,a,o,s,c,l=0,u=0){let d=this.sign,f=this.arc;i.leg(d,f);let p=f.reach*a,m=i.sideStep*a,h=.058+.047*m+.219*a*(1-a),g=b6(.161,.103+y6(f.width,-.02,.12)*.27,a)+.068*c+.109*m;this.rawYaw=v6(this.rawYaw,-.094*d-.22*s*a,16,e),this.yaw=this.rawYaw;let _=e*(11+5.5*i.run);this.flex+=y6(b6(f.angle*a,d>0?.09:-.38,l)-this.flex,-_,_);let v=this.ankle;t.inspection?v.set(d*.228,T6,0):v.set(d*y6(g+d*p*s,h,.405),T6,-p*o-d*(.082*(1-a)+.12*m)),l>0&&(v.x=b6(v.x,d*.187,l),v.z=b6(v.z,-d*.269*o,l));let{floor:y}=t,b=t.grounded??!(t.airborne||t.flight),x=x6(r),S=S6(r),C=n.x+v.x*S+v.z*x,w=n.z+v.z*S-v.x*x;this.braking=b&&l>=.05;let T=b&&a>.38&&c<.08&&t.speed>.48&&!this.braking;this.event=T&&this.engaged&&f.stance!==this.lastStance?f.stance?1:this.audible?-1:0:0,T&&f.stance||(this.audible=!1),this.event===1&&(this.audible=!0),this.engaged=T,this.lastStance=f.stance;let E=0,D=r-this.previousYaw;this.previousYaw=r;let O=Math.abs(w6(x6(D),S6(D)))>e*5;if(b&&!this.braking&&(t.speed>.45||O&&this.planted)&&c<.08&&f.stance){let e=this.plantX-C,t=this.plantZ-w;if(!this.planted)this.plantX=C+this.residualX,this.plantZ=w+this.residualZ,this.planted=!0,this.holdYaw=this.rawYaw+r;else{let n=Math.min(1,.315/C6(.001,Math.hypot(e,t)));this.residualX=e*n,this.residualZ=t*n,this.plantX=C+this.residualX,this.plantZ=w+this.residualZ;let i=this.holdYaw-r-this.rawYaw,a=w6(x6(i),S6(i));E=a*(1-un.smoothstep(Math.abs(a),.26,.58))}}else this.planted=!1,this.residualX=v6(this.residualX,0,15,e),this.residualZ=v6(this.residualZ,0,15,e);this.planted&&E!==0?this.pivotYaw+=y6(E-this.pivotYaw,-4.8*e,4.8*e):this.pivotYaw=v6(this.pivotYaw,0,19,e),this.yaw=this.rawYaw+this.pivotYaw,C+=this.residualX,w+=this.residualZ,v.x+=this.residualX*S-this.residualZ*x,this.releaseZ=this.residualZ*S+this.residualX*x,v.z+=this.releaseZ;let k=0,A=0,j=0,M=!1;if((b||u>0)&&y){let e=x6(r+this.yaw),i=S6(r+this.yaw),a=i*.079,o=-e*.079,s=y(C-e*E6-a,n.y,w-i*E6-o),c=y(C-e*E6+a,n.y,w-i*E6+o),l=y(C+e*eb-a,n.y,w+i*eb-o),d=y(C+e*eb+a,n.y,w+i*eb+o),f=y(C,n.y,w),p=.5*(s+c),m=.5*(l+d),h=.25*Math.abs(c-s-d+l);if(Number.isFinite(p+m)&&Math.abs(p-m)<.218&&Math.abs(c-s)<.105&&Math.abs(d-l)<.105&&h<.026){let e=b6(m,p,eb/.325);A=w6(p-m,.325),j=w6((c-s+d-l)*.5*S6(A),.158),k=e+C6(Number.isFinite(f)?y6(f-e,0,.019):0,h)-n.y,M=!0}else Number.isFinite(f)&&(k=f-n.y,M=!0);!b&&M&&(k=(k+(t.clearance??0))*u,A*=u,j*=u),k=y6(k,-.17,.19),j=y6(j,-.52,.52),A=y6(A,-.61,.61)}let N=n.y-this.previousY;this.previousY=n.y,M&&(!this.following||e===0)&&(this.elevation=k,this.incline=A,this.cant=j);let P=b&&(t.protection??0)>0&&N<0,ee=this.following&&M&&e>0&&(this.planted||P)&&Math.abs(N)<.12&&!this.preparing?N:0,te=b&&this.preparing;this.preparing=u>0,this.following=M;let ne=k-this.elevation+ee;this.elevation=te||Math.abs(ne)<.046?k:v6(this.elevation-ee,k,46,e),this.incline=te&&M?A:v6(this.incline,A,this.planted?62:33,e),this.cant=te&&M?j:v6(this.cant,j,this.planted?62:33,e),i.reportGround(d,this.incline,this.cant,this.yaw);let F=this.flex,re=S6(F),I=x6(F),ie=F>ab?tb:F>0?eb:F<-ib?-.245:-.223,ae=F>ab?rb:F<-ib?nb:T6,oe=F>ab?sb:F<-ib?ob:0,se=ae*re-T6+ie*I,ce=ie*(1-re)+ae*I+oe,le=f.stance?0:un.smoothstep(f.progress,0,.26)*(1-un.smoothstep(f.progress,.76,1)),ue=S6(this.incline),de=x6(this.incline),fe=S6(this.cant),pe=x6(this.cant),me=(se*de*fe+ce*ue)*(1-le),he=-se*pe*(1-le),ge=x6(this.yaw),_e=S6(this.yaw);this.gradeZ=-(_e*de+ge*pe/fe)/ue,v.x=d*C6(h-.007,d*(v.x+ge*me+_e*he)),v.z+=_e*me-ge*he,this.pitchAngle=Math.asin(y6(ue*fe*I+de*re,-1,1)),this.yaw+=w6(pe*I,ue*re-de*fe*I),this.rollAngle=w6(ue*pe,ue*fe*re-de*I);let ve=this.elevation+T6/(ue*fe);this.soleY=ve+(se/fe+he*pe/fe-me*de)/ue+(.018*le+f.release)*a,v.y=C6(this.soleY,ve+f.lift*a*(.75+.2*i.run)),this.swing=f.free*a*(1-c)*(1-l),this.margin=.128+.169*i.run,this.point.set(C,n.y+this.elevation,w)}},lb={vertical:{rise:[[11e3,1858,2798,6429,-3201,2602,5556,-2790],[11546,1355,1963,4673,-4515,1887,4195,-4810],[12130,996,1409,3400,-5181,1600,3667,-5916],[12714,879,1198,3037,-4471,1540,3730,-6064],[13312,930,1308,3345,-5721,1599,4048,-8063],[13857,1008,1580,3977,-6869,1837,4707,-8879],[14357,1072,1910,4661,-7656,2197,5561,-9627],[14812,1098,2199,5258,-8180,2508,6330,-9919],[15216,1091,2461,5816,-8384,2732,6837,-10010],[15563,1078,2730,6288,-8441,2921,7126,-9795],[15843,1124,2947,6615,-8334,3131,7335,-9443],[16071,1223,3131,6828,-8163,3366,7514,-9035],[16249,1327,3282,6944,-7900,3574,7631,-8441],[16394,1398,3378,6972,-7654,3710,7635,-7855],[16490,1460,3474,6945,-7385,3819,7560,-7364],[16550,1505,3518,6836,-7020,3887,7423,-6911],[16576,1523,3520,6655,-6741,3909,7243,-6366]],fall:[[16576,1523,3520,6655,-6741,3909,7243,-6366],[16548,1550,3537,6496,-6440,3887,7041,-5849],[16476,1579,3546,6358,-6159,3856,6841,-5412],[16360,1575,3542,6213,-5792,3806,6639,-5107],[16207,1515,3505,6060,-5477,3711,6423,-4927],[16015,1432,3458,5933,-5290,3607,6235,-4717],[15764,1361,3430,5843,-5078,3553,6108,-4596],[15474,1240,3374,5746,-4980,3451,6025,-4586],[15135,1155,3312,5624,-4879,3377,5972,-4545],[14766,1052,3199,5454,-4782,3309,5927,-4510],[14355,922,3055,5228,-4723,3209,5886,-4579],[13896,798,2903,5003,-4721,3121,5860,-4690],[13403,656,2728,4804,-4847,3031,5821,-4894],[12864,502,2569,4662,-5117,2917,5773,-5245],[12281,338,2450,4621,-5551,2834,5765,-5617],[11652,194,2399,4873,-4757,2826,5925,-5729],[10981,106,2488,5843,-2448,2910,6530,-3975]],settle:[[10981,106,2488,5843,-2448,2910,6530,-3975],[10128,375,3522,7979,-416,3655,8653,-1435],[9511,950,5308,10706,-461,4669,10320,-538],[9113,1305,6463,12284,-374,5544,11604,-340],[8885,1765,7151,12892,-207,6318,12485,-392],[8921,2145,7300,12709,-91,6450,12391,-294],[9068,2315,7132,12183,8,6394,11861,-141],[9286,2313,6698,11364,41,6105,11019,7],[9567,2143,6039,10309,213,5555,9903,289],[9845,1908,5267,9142,649,4903,8767,708],[10076,1604,4542,8044,1127,4247,7694,1283],[10271,1297,3855,7019,1561,3688,6648,1892],[10402,1014,3294,6185,1924,3198,5802,2357],[10507,739,2789,5421,2243,2814,5204,2800],[10560,494,2447,4917,2459,2540,4655,3051],[10594,297,2220,4582,2577,2408,4359,3210],[10608,97,2102,4386,2611,2351,4252,3303]]},forward:{rise:[[10249,2444,-1155,5852,-4125,744,8493,-5396],[10526,1863,-1446,5553,-5760,-17,7431,-6591],[10815,1344,-1531,5451,-7539,-703,6351,-8057],[11125,901,-1473,5547,-9288,-1259,5377,-9586],[11439,576,-1258,5886,-10456,-1571,4719,-10881],[11731,353,-885,6513,-10777,-1678,4521,-11874],[11986,239,-375,7326,-10795,-1648,4682,-11972],[12230,185,169,8098,-11033,-1397,5044,-12295],[12458,149,701,8733,-11251,-1083,5546,-12569],[12672,161,1199,9234,-11371,-692,6130,-12670],[12863,194,1682,9604,-11404,-268,6703,-12563],[13020,225,2145,9850,-11311,155,7201,-12291],[13145,278,2573,9960,-11112,566,7556,-11874],[13250,330,2921,9906,-10651,940,7739,-11305],[13322,398,3215,9711,-10038,1291,7785,-10644],[13349,462,3474,9406,-9452,1613,7707,-10005],[13355,485,3670,8987,-8799,1876,7482,-9344]],fall:[[13355,485,3670,8987,-8799,1876,7482,-9344],[13335,517,3804,8573,-8159,2061,7200,-8666],[13287,570,3933,8135,-7435,2240,6869,-7961],[13219,604,4031,7667,-6653,2393,6487,-7227],[13137,622,4114,7180,-5858,2536,6069,-6459],[13033,635,4182,6687,-5129,2669,5622,-5714],[12911,625,4241,6197,-4499,2783,5158,-4988],[12771,608,4280,5713,-3968,2881,4676,-4299],[12620,600,4300,5243,-3513,2975,4196,-3721],[12454,564,4315,4822,-3204,3076,3764,-3306],[12276,514,4330,4469,-3042,3206,3406,-2993],[12079,467,4355,4225,-3014,3396,3157,-2748],[11866,401,4395,4084,-3061,3607,2990,-2517],[11629,317,4461,4069,-3243,3831,2934,-2274],[11374,228,4545,4162,-3441,4066,2994,-2067],[11101,145,4649,4433,-3280,4367,3282,-2046],[10807,49,4796,4940,-2492,4731,3799,-1966]],settle:[[10807,49,4796,4940,-2492,4731,3799,-1966],[10174,-129,5459,7062,-676,5737,6073,-392],[9697,-113,6393,9248,-522,6806,8467,-203],[9386,-233,6808,10536,-617,7429,10090,-376],[9293,-419,6788,11037,-679,7485,10719,-264],[9343,-533,6481,10995,-683,7137,10599,-278],[9510,-563,5905,10412,-667,6557,10047,-68],[9741,-675,5195,9517,-656,5837,9184,-124],[9985,-753,4416,8456,-632,5059,8121,-149],[10210,-807,3684,7369,-652,4280,7009,-149],[10384,-857,3012,6331,-643,3569,5994,-147],[10509,-885,2396,5391,-643,2937,5101,-171],[10580,-924,1860,4611,-480,2417,4381,-114],[10612,-894,1480,4052,-261,2069,3889,-30],[10623,-831,1281,3775,-188,1874,3648,64],[10625,-758,1253,3741,-158,1721,3463,82],[10626,-668,1274,3818,-170,1612,3336,94]]}},{clamp:ub,damp:db,lerp:fb,smoothstep:pb}=un,{min:mb,max:hb,sin:gb,exp:_b}=Math;function vb(e,t,n,r){let i=ub(t,0,1)*16,a=mb(15,Math.floor(i)),o=lb.vertical[e],s=lb.forward[e];return 1e-4*fb(fb(o[a][n],o[a+1][n],i-a),fb(s[a][n],s[a+1][n],i-a),r)}var yb=class{grounded=!0;powered=!1;jump=!1;launchTime=1;liftY=0;push=0;fromSurface=!1;lastSpeed=0;lastVertical=0;lastSide=0;settle=1;strength=0;jumpBlend=0;crossing=0;lead=1;takeSpeed=0;timing=0;approach=0;pitchRate=0;flightLeg=!1;supportY=0;approachTime=0;slideTime=0;carrySpeed=0;impactLoad=0;recoveryTime=1;flare=0;slide=0;cushion=0;guard=0;launchDrive=0;settleSide=0;preContact=0;braceDepth=0;touchdown=!1;legMix=0;leaving=!1;carry=0;lift=0;squat=0;chest=0;dip=0;braking=0;lateral=0;turn=0;sweep=0;extension=0;stabilise=0;launch=0;receive=0;airOffset=0;gathering=0;recoil=0;trail=0;flex=0;toe=0;advance(e,t,n,r,i,a){if(e<=0)return;let{vertical:o,speed:s,flight:c,bank:l,clearance:u=7}=t,d=this.leaving=n&&this.grounded,f=!n&&!this.grounded;d&&(this.flightLeg=!1,this.slideTime=0,this.carrySpeed=0,this.jump=!c&&o>3,this.fromSurface=o>3&&u<1,this.launchTime=0,this.liftY=c&&Math.abs(r-this.supportY)<.55?this.supportY:r-Math.max(0,u-.025),this.lead=i<.5?-1:1,this.takeSpeed=pb(s,.12,4.3),this.push=this.fromSurface?c?.048:.051:0),n||(this.supportY=r),(c||n&&(t.protection??0)>0)&&(this.flightLeg=!0),c&&!this.powered&&(this.timing=0),f&&(this.strength=ub(-this.lastVertical/8.1,.12,1.25),this.settle=0,this.crossing=pb(s,.35,5.4),this.carrySpeed=this.flightLeg?pb(s,8.5,19):0,this.slideTime=this.carrySpeed*(.045+.095*pb(s,15,52)),this.impactLoad=this.flightLeg?ub(-this.lastVertical/15,.13,1.1):0,this.recoveryTime=0);let p=(s-this.lastSpeed)/e,m=(s*t.strafe-this.lastSide)/e;this.lastSide=s*t.strafe,this.lastSpeed=s,this.lastVertical=o,this.grounded=!n,this.powered=c,this.launchTime+=e,this.timing+=e,this.launch=c?1-pb(this.timing,.04,.43):0,this.settle=mb(1,this.settle+e/(.45+.06*this.strength)),this.jumpBlend=db(this.jumpBlend,this.jump&&n&&!c?1:0,c?9:19,e),(c||!n)&&(this.jump=!1);let h=hb(0,u-.025)/hb(2,-o),g=this.flightLeg&&n&&o<-.6&&u<7,_=g?1-pb(h,.035,.283):0;this.approachTime+=e,f&&(this.approachTime=0),n?this.flare+=ub(_-this.flare,-e*6,e*7):this.flare*=Math.exp(-e*(this.approachTime<.14?1.2:19));let v=o<-.6&&n?1-pb(h,this.flightLeg?.025:.006,this.flightLeg?.203:.164):0;this.approach=v>this.approach?v:db(this.approach,v,16,e),this.receive=this.approach,this.airOffset=n?.025*this.receive:0,this.preContact=g?this.approach:0,this.touchdown=f&&this.flightLeg,this.braceDepth=.036*this.flare,this.recoveryTime=mb(1,this.recoveryTime+e);let y=n?this.flare*pb(s,8.5,19):this.carrySpeed*(1-pb(this.recoveryTime,this.slideTime,this.slideTime+.128));this.slide+=ub(y-this.slide,-e*12,e*10);let b=this.impactLoad*(1-pb(this.recoveryTime,.08,.46));this.cushion=db(this.cushion,n?0:b,n?24:16,e),this.settleSide=this.lead*this.cushion;let x=pb(this.launchTime,this.push,.16);this.carry=n?1-pb(this.launchTime,this.push,.145):0;let S=1-pb(this.launchTime,this.push,.17),C=this.fromSurface?pb(this.launchTime,0,this.push)*S:0,w=hb(0,r-this.liftY),T=w<.5?w:.5+.37*(1-_b(-((w-.5)/.37)));this.lift=n&&this.fromSurface?T*S:0,this.squat=n?C*(c?.068-.039*this.takeSpeed:.101-.071*this.takeSpeed):0,this.launchDrive=db(this.launchDrive,c?this.launch:0,16,e);let E=vb(`settle`,this.settle,0,this.crossing),D=vb(`settle`,0,0,this.crossing),O=Math.max(0,D-E)*(1-pb(this.settle,.56,1)),k=vb(`settle`,this.settle,1,0);this.recoil=this.strength*O*(1-.25*this.crossing),this.dip=this.strength*(Math.max(0,k-.026)+.16*O)*(1-pb(this.settle,.54,1)),this.flightLeg&&(this.recoil=this.recoil*(1-.16*this.impactLoad)+this.cushion*(.037+.083*this.slide),this.dip+=this.cushion*(.155+.076*this.crossing));let A=n?x*(1-this.approach):0;this.legMix=n?A:db(this.legMix,0,32,e),this.extension=db(this.extension,c?ub(o/13,-1,1):0,8,e),this.braking=db(this.braking,c?ub(-p/105,-.55,1):0,9,e),this.guard=db(this.guard,ub(this.flare*.76+hb(0,this.braking)*.87+this.cushion*.82,0,1),17,e),this.lateral=db(this.lateral,c?ub(.72*a+.28*m/100,-1,1):0,8,e),this.turn=db(this.turn,c?l:0,10,e);let j=this.sweep-this.turn,M=_b(-11*e),N=this.pitchRate+11*j;this.sweep=this.turn+(j+N*e)*M,this.pitchRate=(this.pitchRate-11*N*e)*M,this.jump&&(this.trail=ub((8.1-o)/16.2,0,1));let P=this.trail,ee=P<.5?`rise`:`fall`,te=P<.5?P*2:P*2-1;this.gathering=this.jumpBlend*(1-this.takeSpeed)*gb(Math.PI*P)**2*x*(1-this.approach),this.chest=C*.205+this.dip+.105*this.gathering+this.jumpBlend*vb(ee,te,1,this.takeSpeed)*x*(1-this.approach),this.stabilise=db(this.stabilise,ub(this.squat*7+this.recoil*3.5+this.launch*.46+this.braking*.43,0,1),14,e)}leg(e,t,n,r,i){let a=e*this.lead,o=this.trail<.5?`rise`:`fall`,s=this.trail<.5?2*this.trail:2*this.trail-1,c=e>0?2:5,l=this.takeSpeed*gb(Math.PI*this.trail),u=(1-this.takeSpeed)*gb(Math.PI*this.trail)**2,d=vb(o,s,c,this.takeSpeed)+l*(.37*a+.09)+u*(.475+.16*a),f=vb(o,s,c+1,this.takeSpeed)+l*(.33-.12*a)+u*(.617+.09*a),p=vb(o,s,c+2,this.takeSpeed),m=r*(1-t),h=.041*gb(i*2.35+e)*m,g=ub(this.braking,0,1),_=this.extension,v=.32+.093*a+.16*(1-r)+h,y=m*(.094+.191*a-.195*_+.31*g-.13*this.launch),b=.145+.074*e-.047*n+.16*e*this.sweep+.07*this.lateral,x=fb(v+y,b,t),S=fb(.57+.125*a+h-.14*_+.29*g+m*(.123+.084*a),.435+.09*e-.145*n+.105*e*this.sweep,t);return this.flex=fb(S,f,this.jumpBlend),this.toe=fb(-.24-.28*t-.11*n-.17*_,ub(p-d+f,-.74,.4),this.jumpBlend),fb(x,d,this.jumpBlend)}},{damp:bb,clamp:xb,lerp:Sb,smoothstep:Cb}=un,{sin:wb,cos:Tb}=Math,Eb=.495,e8=.489,t8=new W,n8=new W,r8=new W,i8=new W,a8=new W,o8=new W,s8=new W,c8=new K,l8=new dn,u8=new dn,d8=new hr;function f8(e,t){o8.subVectors(e.position,t).normalize(),s8.set(1,0,0).cross(o8).normalize(),a8.crossVectors(o8,s8),e.quaternion.setFromRotationMatrix(c8.makeBasis(a8,o8,s8))}function p8(e,t,n,r,i){r8.subVectors(t8,e.position);let a=xb(r8.length(),Math.abs(r-i)+.001,r+i-.001);r8.normalize();let o=(r*r-i*i+a*a)/(2*a);i8.copy(n8).addScaledVector(r8,-r8.dot(n8)).normalize(),t.position.copy(e.position).addScaledVector(r8,o).addScaledVector(i8,Math.sqrt(Math.max(0,r*r-o*o))),n.position.copy(e.position).addScaledVector(r8,a),f8(e,t.position),f8(t,n.position)}var m8=class{root=new ci;muzzle=new si;headSocket=new si;wingTips=[new si,new si];hips;chest;head;shell;weapon;sides;lights;joints={};loading;animateArmor;gait=new g6;contacts;facing=0;move=0;air=0;thrust=0;lastAssist=0;cruise=0;streamline=0;holster=0;burn=0;raise=0;angle=0;power=0;shooting=0;forward=1;strafe=0;weight=0;motion=new yb;shoulderSwing=0;elbowSwing=0;gripSwing=0;gaze=0;stop=0;dodge=0;impact=0;armAim=0;kick=1;hit=1;land=1;previousKick=0;previousHit=0;previousLand=0;landStrength=0;hitStrength=0;constructor(e=`blender`){let t=e===`procedural`;this.root.name=`EXO-01 WARRIOR`,this.muzzle.name=`Kestrel · muzzle`;let n=new p2;this.hips=n.joint(this.root,`Pelvis`,0,1,0),this.chest=n.joint(this.hips,`Thorax`,0,.602,0),this.head=n.joint(this.chest,`Neck`,0,.121,-.018),this.shell=n.joint(this.head,`Helmet`),this.headSocket.name=`Adam Walker · chin`,this.headSocket.position.y=.024,this.head.add(this.headSocket),this.setHelmet(!0),t?(function(e,t,n){e.shell(t,o2,[0,0,0],[[-.086,.121,.105],[-.009,.203,.156],[.107,.216,.153],[.173,.162,.131]]),e.shell(t,Z,[0,0,0],[[.058,.209,.161],[.068,.225,.175],[.124,.231,.17],[.142,.215,.149]]),e.plate(t,X,[0,.027,-.148],.062,[[-.104,.061],[.104,.061],[.046,-.102],[-.046,-.102]]),e.box(t,s2,[0,.105,-.187],[.108,.063,.036],.008),e.box(t,X,[0,.106,-.206],[.063,.031,.004]),e.box(t,X,[0,.1,.182],[.194,.093,.063],.009),e.box(t,Z,[0,.1,.218],[.128,.069,.016],.006),e.box(t,o2,[0,.1,.228],[.096,.045,.011],.004),e.box(t,a2,[0,.1,.236],[.063,.014,.009]);for(let n of[-1,1])e.box(t,Z,[n*.158,.084,.135],[.083,.142,.099],.009,[0,.42*n,0]),e.box(t,X,[n*.174,.117,.182],[.081,.049,.037],.006,[0,.42*n,0]),e.box(t,s2,[n*.181,.102,.2],[.044,.022,.012],0,[0,.42*n,0]),e.box(t,X,[n*.192,.091,-.087],[.083,.098,.16],.014,[0,.5*n,0]),e.box(t,a2,[n*.164,.112,-.162],[.049,.021,.031],.004,[0,.5*n,0]),e.plate(t,i2,[n*.11,.018,.147],.025,[[n*-.091,.022],[n*.084,.052],[n*.068,-.063],[n*-.059,-.071]],[0,.4*n,.04*n]),e.pin(t,s2,[n*.222,.041,.019],.069,.047,d2),e.pin(t,o2,[n*.246,.041,.019],.047,.015,d2);e.shell(n,X,[0,0,0],[[-.518,.153,.126],[-.421,.185,.146],[-.188,.233,.159],[-.025,.265,.181],[.087,.19,.127]]);for(let t=0;t<3;t++)e.shell(n,Z,[0,-.445+.068*t,0],[[-.048,.171+t*.009,.127],[-.024,.186+t*.009,.151],[.02,.186+t*.009,.154],[.028,.177+t*.009,.149]]),e.plate(n,X,[0,-.445+.068*t,-.153],.021,[[-.111,.031],[.111,.031],[.079,-.018],[0,-.038],[-.079,-.018]]);e.shell(n,Z,[0,0,0],[[-.331,.15,.148],[-.268,.214,.178],[-.082,.296,.19],[.022,.274,.178],[.094,.137,.148]]),e.pin(n,X,[0,.099,0],.158,.066),e.pin(n,s2,[0,.13,0],.145,.014);for(let t of[-1,1])e.hose(n,o2,.021,[[t*.186,-.186,.063],[t*.201,-.32,.101],[t*.164,-.405,.123],[t*.079,-.446,.153]]),e.hose(n,c2,.012,[[t*.188,-.174,.094],[t*.184,-.295,.144],[t*.145,-.386,.148],[t*.07,-.406,.166]]),e.plate(n,i2,[t*.128,-.068,-.19],.071,[[t*-.121,.079],[t*-.012,.145],[t*.127,.105],[t*.139,.032],[t*.107,-.088],[t*-.013,-.169],[t*-.111,-.109]],[-.08,-.22*t,0],.012),e.plate(n,a2,[t*.14,-.069,-.234],.012,[[t*-.07,.054],[t*.091,.093],[t*.08,.039],[t*-.024,-.01]],[0,-.215*t,0],.002),e.box(n,X,[t*.146,-.141,-.222],[.115,.031,.015],.004,[0,-.23*t,.35*t]),e.box(n,u2,[t*.141,-.141,-.232],[.077,.009,.007],0,[0,-.23*t,.35*t]),e.box(n,i2,[t*.17,.063,-.016],[.117,.081,.276],.021,[.06,.1*t,-.24*t]);for(let t of[-.24,.34]){let r=Math.sign(t),i=r<0?-.112:-.156;e.pin(n,X,[0,i,t],.104,.064,f2,.104,8),e.pin(n,s2,[0,i,t+.035*r],.083,.018,f2,.083,8),e.pin(n,o2,[0,i,t+.046*r],.069,.015,f2),e.ring(n,u2,[0,i,t+.057*r],.052,.007),e.pin(n,Z,[0,i,t+.058*r],.039,.015,f2,.039,6),e.pin(n,u2,[0,i,t+.068*r],.02,.006,f2,.02,6)}e.shell(n,X,[0,0,.199],[[-.438,.079,.034],[-.362,.109,.079],[-.201,.182,.117],[.028,.181,.101],[.091,.141,.064]]),e.plate(n,i2,[0,0,.305],.057,[[-.155,.06],[-.108,.102],[.108,.102],[.155,.06],[.108,-.052],[.064,-.064],[-.064,-.064],[-.108,-.052]],void 0,.008),m2(e,n,0,.02,.345,.095,X);for(let t=0;t<4;t++){let r=-.272-t*.056,i=.289-t*.021;e.box(n,Z,[0,r,i],[.148-t*.018,.054,.052],.008,[.28,0,0]),e.box(n,t===0?a2:s2,[0,r,i+.026],[.077-t*.01,.019,.018],.003,[.28,0,0])}for(let t of[-1,1])e.box(n,a2,[.099*t,.019,.339],[.028,.081,.007],0,[0,0,-.35*t]),e.pin(n,Z,[t*.077,.065,.344],.009,.009,f2,.009,6),e.pin(n,Z,[t*.072,-.036,.344],.008,.009,f2,.008,6),e.hose(n,Z,.02,[[t*.059,-.328,.226],[t*.149,-.274,.276],[t*.151,-.066,.273],[t*.219,.006,.238]]),e.hose(n,c2,.012,[[t*.071,-.279,.288],[t*.139,-.213,.308],[t*.134,-.11,.307],[t*.22,-.042,.237]])}(n,this.hips,this.chest),function(e,t){e.pin(t,o2,[0,-.053,0],.101,.15);for(let n=0;n<4;n++)e.pin(t,Z,[0,-.014-n*.018,0],.108,.008);e.shell(t,X,[0,0,0],[[-.009,.074,.093,-.039],[.04,.124,.159,-.019],[.164,.146,.17,-.014],[.235,.136,.141],[.268,.095,.109]],void 0,.7),e.shell(t,l2,[0,0,0],[[.074,.082,.102,-.085],[.134,.14,.15,-.056],[.2,.15,.155,-.045],[.231,.125,.136,-.032]],void 0,.7),e.shell(t,i2,[0,0,0],[[.166,.145,.13,.024],[.211,.155,.184,-.019],[.232,.149,.172,-.012],[.278,.121,.127,.006],[.303,.076,.091,.01],[.309,.059,.066,.009]],void 0,.77),e.shell(t,a2,[0,0,0],[[.204,.026,.181,-.023],[.23,.03,.178,-.011],[.285,.026,.128,.008],[.313,.022,.082,.007]]),e.plate(t,Z,[0,.028,-.156],.046,[[-.069,.04],[-.052,-.02],[-.03,-.034],[.03,-.034],[.052,-.02],[.069,.04],[0,.058]]);for(let n=0;n<3;n++)e.box(t,o2,[0,.054-.014*n,-.183],[.082-.008*n,.007,.008]);for(let n of[-1,1])e.box(t,u2,[.063*n,.158,-.194],[.086,.012,.014],.004,[0,-.32*n,.06*n]),e.plate(t,i2,[n*.096,.026,-.108],.049,[[n*-.048,-.016],[n*-.014,.062],[n*.017,.086],[n*.046,.07],[n*.04,.005],[n*-.011,-.021]],[0,-n*.49,0]),e.pin(t,o2,[n*.142,.125,.018],.078,.043,d2),e.pin(t,i2,[n*.159,.128,.018],.068,.028,d2,.068,8),e.pin(t,Z,[n*.178,.128,.018],.043,.012,d2,.043,8),e.pin(t,a2,[n*.185,.128,.018],.023,.007,d2),e.box(t,Z,[n*.109,.152,.101],[.054,.112,.061],.013,[.26,.42*n,0]),e.box(t,a2,[n*.089,.159,.132],[.032,.036,.02],.005,[.26,.42*n,0]),e.box(t,i2,[n*.083,.102,.109],[.062,.061,.041],.009,[0,.53*n,-.33*n]),e.hose(t,o2,.014,[[n*.139,.064,.023],[n*.117,.032,.09],[n*.056,.011,.106],[n*.036,-.025,.076]]),e.hose(t,Z,.006,[[n*.093,.265,-.098],[n*.098,.28,-.031],[n*.098,.281,.059],[n*.076,.26,.127],[n*.064,.214,.159]]),e.box(t,X,[n*.093,.15,-.192],[.006,.019,.006],0,[0,-n*.32,0]),e.pin(t,s2,[n*.079,.177,.164],.009,.011,f2,.009,6);e.plate(t,Z,[0,.172,.15],.024,[[-.087,.012],[-.072,.058],[.072,.058],[.087,.012],[.053,-.047],[-.053,-.047]]),e.box(t,o2,[0,.179,.165],[.144,.052,.016],.006);for(let n=0;n<3;n++)e.box(t,s2,[0,.162+n*.016,.177],[.057,.007,.007]),e.box(t,u2,[.047,.162+n*.016,.177],[.014,.007,.007]);e.box(t,a2,[0,.222,.168],[.038,.013,.012],.003);for(let n=-1;n<=1;n++)e.box(t,s2,[n*.031,.123,.152],[.022,.034,.016],.003)}(n,this.shell)):(this.joints.Pelvis=this.hips,this.joints.Thorax=this.chest,this.joints.Helmet=this.shell,this.joints.Rotor=n.joint(this.chest,`Rotor`,0,-.084,.338)),this.sides=[-1,1].map(e=>function(e,t,n,r,i){let a=e.joint(n,`Thigh `+t),o=e.joint(n,`Shin `+t),s=e.joint(n,`Boot `+t),c=e.joint(r,`Shoulder `+t,t*(i?.334:.255),-.011,0),l=e.joint(r,`Guard `+t),u=e.joint(r,`Elbow `+t),d=e.joint(r,`Glove `+t),f=e.joint(d,`Digits `+t,t*.024,0,-.052);return i&&(function(e,t,n,r,i){e.jointCap(n,o2,[0,-.042,0],[.113,.121,.127]),e.shell(n,X,[0,0,0],[[-.46,.084,.081],[-.382,.089,.1],[-.18,.119,.139],[-.064,.108,.134],[-.003,.084,.085]]),e.shell(n,Z,[0,0,0],[[-.359,.098,.106],[-.332,.114,.121],[-.146,.129,.146],[-.102,.119,.138]]),e.shell(n,i2,[t*.009,0,-.038],[[-.381,.075,.059],[-.318,.106,.092],[-.143,.122,.125],[-.078,.106,.108],[-.052,.077,.079]]),e.shell(n,a2,[t*.009,0,-.039],[[-.297,.111,.099],[-.26,.115,.108]]),e.box(n,X,[t*.116,-.195,.014],[.075,.219,.137],.017,[0,0,-t*.085]),e.box(n,Z,[t*.156,-.2,.015],[.027,.161,.091],.005,[0,0,-t*.085]),e.box(n,a2,[t*.17,-.172,.015],[.012,.021,.061],0,[0,0,-t*.085]),e.box(n,s2,[t*.168,-.227,.015],[.012,.058,.023],0,[0,0,-t*.085]),e.pin(n,s2,[t*.078,-.227,.114],.017,.228,[.136,0,-t*.066]),e.pin(n,o2,[t*.071,-.154,.127],.028,.125,[.136,0,-t*.066]),e.box(n,Z,[0,-.222,.135],[.078,.156,.039],.008,[.142,0,0]);for(let t=0;t<3;t++)e.box(n,o2,[0,-.169-.035*t,.157-.004*t],[.055,.016,.009]);e.plate(n,i2,[-t*.004,-.226,.149],.014,[[-t*.066,.099],[t*.048,.098],[t*.038,.065],[-t*.039,.064],[-t*.038,-.027],[t*.041,-.04],[t*.013,-.084],[-t*.051,-.062]],[.155,0,0],.002),e.box(n,a2,[-t*.013,-.275,.154],[.056,.014,.007],0,[.155,0,-t*.16]),e.pin(n,X,[0,-.366,0],.102,.061),e.pin(n,s2,[0,-.355,0],.106,.017),e.pin(r,o2,[0,0,0],.095,.202,d2),e.pin(r,s2,[t*.099,0,0],.075,.032,d2,.075,8),e.pin(r,X,[t*.119,0,0],.053,.01,d2),e.pin(r,a2,[t*.125,0,0],.025,.011,d2,.025,6),e.shell(r,Z,[0,0,0],[[-.413,.067,.069],[-.356,.088,.079],[-.154,.106,.112,.021],[-.066,.079,.084]]),e.shell(r,i2,[0,0,-.053],[[-.379,.064,.052],[-.322,.092,.072],[-.124,.109,.085],[-.087,.089,.074]]),e.plate(r,i2,[0,-.019,-.1],.087,[[-.075,.096],[.075,.096],[.094,.035],[.058,-.077],[0,-.113],[-.058,-.077],[-.094,.035]],[.126,0,0],.01),e.box(r,a2,[0,.019,-.155],[.115,.022,.017],.003),e.plate(r,Z,[0,-.233,-.125],.016,[[-.062,.104],[.062,.104],[.035,-.083],[0,-.12],[-.035,-.083]],[-.095,0,0]),e.plate(r,i2,[0,-.224,-.137],.012,[[-.044,.089],[.044,.089],[.021,-.068],[0,-.085],[-.021,-.068]],[-.095,0,0]),e.box(r,X,[0,-.18,-.151],[.015,.078,.008],0,[-.095,0,0]),e.shell(r,X,[0,0,.087],[[-.342,.051,.038],[-.31,.072,.058],[-.151,.082,.081],[-.093,.058,.051]]),e.plate(r,i2,[0,-.185,.147],.029,[[-.069,.057],[.069,.057],[.078,.016],[.046,-.094],[-.046,-.094]],[.13,0,0]),e.box(r,a2,[0,-.153,.168],[.137,.041,.017],.004,[.13,0,0]);for(let t=0;t<3;t++)e.box(r,X,[0,-.191-.025*t,.167-.003*t],[.082,.012,.009],0,[.13,0,0]);e.pin(r,s2,[t*.075,-.306,.075],.014,.187,[.206,0,-t*.049]),e.pin(r,o2,[t*.078,-.24,.09],.027,.12,[.206,0,-t*.049]),e.pin(r,Z,[0,-.377,0],.092,.054),e.pin(i,o2,[0,.006,0],.082,.2,d2),e.pin(i,s2,[t*.103,.005,0],.048,.019,d2),e.shell(i,o2,[0,0,-.056],[[-.125,.107,.198],[-.102,.112,.203],[-.064,.107,.2],[-.01,.097,.144,.026],[.054,.083,.115,.041]],void 0,.32),e.shell(i,Z,[0,0,-.081],[[-.099,.112,.183],[-.054,.112,.18],[.021,.086,.093,.068]]),e.box(i,i2,[0,-.034,-.178],[.208,.078,.144],.023,[-.21,0,0]),e.box(i,Z,[0,-.056,.12],[.188,.115,.089],.016),e.box(i,u2,[0,-.05,.165],[.105,.016,.008]);for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(i,n===0?Z:X,[t*.054,-.125,-.213+n*.062],[.103,.02,.042],0,[0,t*.26,0]);e.box(i,Z,[t*.086,-.125,.071],[.033,.02,.115]),e.box(i,a2,[t*.086,-.124,.035],[.035,.021,.041])}e.pin(i,s2,[0,-.124,.068],.064,.011,void 0,.064,8),e.pin(i,o2,[0,-.128,.068],.053,.009),e.ring(i,u2,[0,-.129,.068],.034,.006,f2),e.pin(i,Z,[0,-.132,.068],.022,.005,void 0,.022,6)}(e,t,a,o,s),function(e,t,n,r,i){e.jointCap(n,o2,[0,0,0],[.118,.124,.127]),e.shell(n,X,[0,0,0],[[-.346,.064,.076],[-.236,.086,.104],[-.096,.099,.12],[-.02,.091,.109]]),e.shell(n,Z,[t*.006,0,0],[[-.267,.073,.092],[-.222,.089,.104],[-.104,.103,.127],[-.091,.097,.109]]),e.box(n,i2,[t*.075,-.181,-.005],[.056,.148,.156],.015,[0,0,-t*.16]),e.pin(n,s2,[t*.029,-.224,.089],.014,.191,[.17,0,-t*.12]),e.pin(n,o2,[t*.034,-.188,.097],.024,.116,[.17,0,-t*.12]),e.shell(n,X,[t*.037,0,0],[[-.132,.14,.148],[-.08,.158,.165],[.061,.153,.157],[.112,.081,.094]]),e.shell(n,i2,[t*.044,0,0],[[-.094,.161,.158],[-.06,.165,.175],[.059,.159,.171],[.124,.096,.121],[.138,.07,.088]]),e.shell(n,a2,[t*.044,0,0],[[-.103,.157,.161],[-.09,.167,.173],[-.063,.168,.174]]),e.box(n,X,[t*.093,.073,0],[.09,.075,.329],.021,[0,0,-t*.45]),e.box(n,a2,[t*.099,.101,0],[.064,.043,.295],.016,[0,0,-t*.45]),e.box(n,Z,[t*.192,-.013,0],[.042,.075,.153],.009),e.box(n,u2,[t*.215,-.012,0],[.009,.014,.083]),e.box(n,o2,[t*.126,.09,-.114],[.093,.05,.066],.01,[0,0,-t*.34]),e.box(n,s2,[t*.123,.118,-.117],[.037,.011,.042],.004,[0,0,-t*.34]),e.box(n,Z,[t*.046,.013,-.169],[.119,.05,.014],.003),e.box(n,a2,[t*.034,.014,-.177],[.053,.024,.007]),m2(e,n,.053*t,-.007,.177,.076,X);for(let r of[-1,1])e.pin(n,Z,[t*.133,-.046,.163*r],.012,.011,f2,.012,6);e.pin(r,o2,[0,0,0],.077,.167,d2),e.pin(r,s2,[t*.083,0,0],.049,.029,d2,.049,8),e.pin(r,Z,[t*.098,0,0],.031,.016,d2),e.shell(r,X,[0,0,0],[[-.31,.058,.059],[-.224,.073,.08],[-.114,.088,.101],[-.045,.079,.085]]),e.shell(r,i2,[t*.008,0,.016],[[-.257,.064,.061],[-.227,.081,.079],[-.096,.093,.103],[-.043,.082,.082]]),e.box(r,Z,[t*.077,-.136,.035],[.069,.206,.123],.014,[.1,0,-t*.099]),e.box(r,a2,[t*.111,-.131,.035],[.023,.142,.063],.009,[.1,0,-t*.099]),e.box(r,X,[0,-.13,.102],[.091,.178,.056],.012,[.133,0,0]),e.box(r,u2,[0,-.104,.137],[.046,.035,.009],.003,[.133,0,0]),e.pin(r,X,[0,-.273,0],.077,.049),e.pin(r,s2,[0,-.251,0],.078,.013),e.box(i,o2,[t*.016,0,0],[.084,.115,.106],.019),e.box(i,Z,[t*.046,0,0],[.041,.093,.094],.013);for(let n=0;n<4;n++)e.box(i,X,[t*.007,.045-n*.027,-.042],[.088,.025,.045],.009),e.box(i,Z,[t*.037,.045-n*.027,-.056],[.032,.017,.024],.005);e.box(i,o2,[-t*.028,.022,.009],[.037,.053,.085],.009,[.42,0,0])}(e,t,c,u,d)),{s:t,thigh:a,shin:o,boot:s,launchAnkle:new W,launchBoot:new dn,heel:function(e){let t=g2(!0);return t.name=`Boot accelerator`,t.position.set(0,-.136,.058),t.scale.set(.44,1,.44),t.visible=!1,e.add(t),t}(s),contact:new cb(t),upper:c,guard:l,fore:u,hand:d,digits:f,...function(e,t,n,r){let i=e.joint(n,`Turbine `+t,t*.23,0,.298),a=e.joint(i,`Variable sweep foil `+t,t*.079,.123,.073),o=e.joint(i,`Thrust vector `+t,0,-.277,0),s=g2();s.position.set(0,-.106,0);let c=new fs(new To({color:1564671,map:h2,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1}));if(c.position.set(0,-.183,0),o.add(s,c),!r)return a.position.set(t*.057,.044,.044),o.position.y=-.231,s.position.y=-.07,s.scale.x=s.scale.z=.66,c.position.y=-.111,{pod:i,vane:a,bell:o,plume:s,halo:c};e.box(n,X,[t*.202,-.019,.247],[.145,.146,.131],.019),e.box(n,Z,[t*.22,-.019,.301],[.094,.106,.035],.014),e.pin(n,o2,[t*.21,-.01,.322],.042,.014,f2,.042,8),e.pin(n,s2,[t*.21,-.01,.333],.028,.011,f2,.028,6),e.pin(n,X,[t*.21,-.01,.34],.013,.009,f2,.013,6),e.pin(n,Z,[t*.226,-.012,.256],.059,.183,d2),e.box(i,Z,[-t*.119,-.036,-.051],[.215,.112,.088],.01),e.box(i,X,[-t*.117,-.059,-.006],[.16,.04,.021],.004),e.pin(i,s2,[-t*.128,-.013,-.003],.014,.173,d2),e.pin(i,c2,[-t*.128,-.056,.003],.011,.173,d2),e.hose(i,o2,.012,[[0,-.148,-.021],[-t*.119,-.13,-.039],[-t*.171,-.046,-.061],[-t*.195,-.029,-.052]]),e.shell(i,X,[0,0,0],[[-.29,.07,.073],[-.187,.097,.092],[.059,.106,.105],[.177,.091,.091],[.221,.066,.06]]),e.pin(i,Z,[0,.176,0],.089,.122,void 0,.073),e.pin(i,X,[0,.239,0],.065,.009),e.ring(i,c2,[0,.239,0],.056,.006,f2);for(let t=-2;t<=2;t++)e.box(i,Z,[0,.246,t*.017],[.091-.009*Math.abs(t),.005,.009]);e.shell(i,i2,[0,0,0],[[-.191,.095,.094],[-.139,.112,.111],[.08,.116,.118],[.136,.102,.099]]),e.shell(i,a2,[0,0,0],[[.109,.115,.113],[.15,.11,.104],[.206,.087,.081],[.217,.075,.072]]),e.plate(i,Z,[0,-.037,.108],.026,[[-.07,.135],[.07,.135],[.074,-.047],[.046,-.111],[-.046,-.111],[-.074,-.047]]),e.box(i,o2,[0,.029,.122],[.121,.102,.019],.006);for(let t=0;t<4;t++)e.box(i,s2,[0,.067-t*.024,.135],[.116,.009,.013],0,[.42,0,0]);e.box(i,u2,[0,-.064,.128],[.021,.069,.008]),e.box(i,a2,[-t*.045,-.064,.128],[.013,.053,.008]);for(let n=0;n<2;n++)e.pin(i,s2,[.046*t,-.047-n*.03,.129],.008,.009,f2,.008,6);e.pin(i,X,[0,-.173,0],.108,.018),e.pin(i,Z,[0,-.223,0],.095,.117,void 0,.093),e.pin(i,c2,[0,-.217,0],.099,.019),e.pin(i,o2,[0,-.249,0],.1,.034),e.pin(i,u2,[0,-.249,0],.101,.012),e.pin(o,s2,[0,-.032,0],.11,.077,void 0,.084),e.pin(o,Z,[0,-.069,0],.11,.06,void 0,.097),e.pin(o,X,[0,-.099,0],.098,.014),e.ring(o,u2,[0,-.107,0],.078,.009,f2),e.pin(o,u2,[0,-.109,0],.058,.008);for(let t=0;t<10;t++){let n=t*Math.PI/5,r=new W(0,-.048,.105).applyAxisAngle(new W(0,1,0),n);e.box(o,X,[r.x,r.y,r.z],[.037,.077,.016],0,[0,n,0])}return e.plate(a,X,[0,0,0],.049,[[t*-.031,-.063],[t*.012,.057],[t*.119,.083],[t*.489,-.071],[t*.561,-.169],[t*.47,-.17],[t*.216,-.114],[t*.125,-.141]]),e.plate(a,i2,[0,0,.023],.027,[[t*.003,.039],[t*.129,.067],[t*.423,-.054],[t*.367,-.114],[t*.105,-.058]],void 0,.005),e.plate(a,a2,[0,0,.022],.026,[[t*.422,-.055],[t*.48,-.079],[t*.549,-.161],[t*.47,-.157],[t*.38,-.118]]),e.plate(a,Z,[0,0,.026],.012,[[t*.107,-.074],[t*.208,-.093],[t*.156,-.144],[t*.088,-.133]]),e.box(a,u2,[t*.459,-.114,.04],[.059,.012,.008],0,[0,0,-t*.32]),e.box(a,Z,[t*.204,-.006,.043],[.132,.017,.007],0,[0,0,-t*.357]),e.pin(a,Z,[0,0,.014],.062,.104,f2),e.pin(a,s2,[0,0,.065],.043,.017,f2,.043,8),e.pin(a,X,[0,0,.077],.029,.017,f2,.029,6),e.pin(a,a2,[0,0,.089],.013,.014,f2),{pod:i,vane:a,bell:o,plume:s,halo:c}}(e,t,r,i)}}(n,e,this.root,this.chest,t)),this.contacts=this.sides.map(e=>e.contact),this.sides.forEach(({s:e,vane:n},r)=>{if(t?this.wingTips[r].position.set(e*.459,-.114,.04):this.wingTips[r].position.set(e*.214,0,.023),n.add(this.wingTips[r]),t)return;let{thigh:i,shin:a,boot:o,upper:s,guard:c,fore:l,hand:u,digits:d,pod:f,bell:p}=this.sides[r],m={Thigh:i,Shin:a,Boot:o,Shoulder:s,Elbow:l,Guard:c,Glove:u,Digits:d,Turbine:f,Foil:n,Nozzle:p};for(let[t,n]of Object.entries(m))this.joints[t+(e<0?`L`:`R`)]=n}),this.weapon=function(e,t,n,r){let i=e.joint(t,`Kestrel · receiver`),a=e.joint(i,`Kestrel · magazine`,0,.053,-.143),o=e.joint(i,`Kestrel · carrier`,0,.096,.03);if(n.position.set(0,.09,-.669),i.add(n),!r)return{gun:i,magazine:a,carrier:o};e.box(i,X,[0,.077,-.111],[.08,.113,.456],.01),e.box(i,Z,[0,.13,-.183],[.066,.033,.518],.006),e.box(i,X,[0,.076,.157],[.059,.066,.163],.009),e.box(i,Z,[0,.057,.235],[.068,.129,.054],.008,[.082,0,0]),e.box(i,o2,[0,.057,.258],[.08,.152,.034],.008),e.box(i,o2,[0,-.01,0],[.044,.16,.065],.009,[-.18,0,0]),e.box(i,Z,[0,.001,-.06],[.025,.015,.08],.003),e.box(a,Z,[0,-.113,-.009],[.056,.218,.091],.009,[.12,0,0]),e.box(a,X,[0,-.2,-.021],[.059,.055,.094],.007,[.12,0,0]),e.box(a,a2,[0,-.184,-.019],[.062,.017,.096],0,[.12,0,0]),e.box(i,X,[0,.082,-.379],[.081,.085,.228],.008),e.box(i,o2,[0,.016,-.27],[.056,.127,.061],.009),e.box(i,Z,[0,.16,-.051],[.062,.057,.095],.006),e.pin(i,X,[0,.195,-.062],.047,.169,f2),e.pin(i,Z,[0,.195,-.113],.054,.093,f2),e.pin(i,l2,[0,.195,.024],.036,.006,f2),e.pin(i,l2,[0,.195,-.16],.042,.006,f2),e.ring(i,a2,[0,.195,.008],.046,.005),e.pin(i,s2,[0,.09,-.55],.023,.152,f2),e.pin(i,X,[0,.09,-.613],.035,.085,f2,.035,8),e.pin(i,o2,[0,.09,-.661],.021,.009,f2),e.pin(i,Z,[0,.09,-.488],.042,.043,f2,.042,8);for(let t of[-1,1]){e.plate(i,i2,[.041*t,.083,-.111],.012,[[-.124,.042],[.131,.042],[.101,-.028],[-.025,-.052],[-.131,-.036]],[0,Math.PI/2,0]),e.box(i,Z,[t*.05,.086,-.066],[.012,.03,.117]),e.box(i,u2,[t*.058,.089,-.058],[.006,.013,.056]),e.box(i,a2,[t*.049,.083,-.199],[.017,.076,.041],.003,[.12,0,0]);for(let n=0;n<6;n++)e.box(i,Z,[t*.04,.087,-.292-n*.03],[.021,.059,.015],0,[.26,0,0]);e.pin(i,s2,[t*.045,.062,.053],.019,.013,d2,.019,6)}return{gun:i,magazine:a,carrier:o}}(n,this.chest,this.muzzle,t),t||(this.joints.Receiver=this.weapon.gun,this.joints.Magazine=this.weapon.magazine,this.joints.Carrier=this.weapon.carrier),this.lights=n.lights,n.mount(this.root),this.update(0,{speed:0,forward:0,strafe:0,airborne:!1,flight:!1,boost:!1,aim:!1,pitch:0,bank:0,vertical:0,recoil:0,reload:0,active:!1,time:0})}load(){return this.joints.Rotor?this.loading??=S3(this.root,this.joints).then(e=>{this.animateArmor=e}):Promise.resolve()}setHelmet(e){this.shell.scale.setScalar(+!!e),this.headSocket.visible=!e}update(e,t){let{speed:n,time:r,vertical:i,aim:a,flight:o,airborne:s,boost:c,pitch:l,bank:u,recoil:d,active:f}=t,p=Cb(n,3,8.5),m=t.grounded===void 0?s||o:!t.grounded,h=xb(t.hurt??0,0,1),g=xb(t.landing??0,0,1);h>this.previousHit+.05&&(this.hit=0,this.hitStrength=h),g>this.previousLand+.05&&(this.land=0,this.landStrength=g),d>this.previousKick+.1&&(this.kick=0),this.previousKick=d,this.previousHit=h,this.previousLand=g,this.hit=Math.min(1,this.hit+e/.39),this.land=Math.min(1,this.land+e/.41),this.kick=Math.min(1,this.kick+e/.127),d>.52&&(this.shooting=.32),this.shooting=Math.max(0,this.shooting-e);let _=a||this.shooting>0;this.armAim=bb(this.armAim,Number(_),42,e),this.raise=bb(this.raise,this.armAim,_?29:9,e),this.move=bb(this.move,m?0:Cb(n,.05,1.42),14,e);let v=this.motion;v.advance(e,t,m,this.root.position.y,this.gait.phase,this.strafe),this.impact=bb(this.impact,xb(t.hurt??0,0,1)**2,29,e),this.dodge=bb(this.dodge,wb(Math.PI*xb(t.dodge??0,0,1)),27,e),this.air=bb(this.air,Number(m),m?9:17,e),o&&this.lastAssist>0&&(this.thrust=Math.max(this.thrust,this.lastAssist)),this.lastAssist=t.protection??0,this.thrust=bb(this.thrust,Number(o),9,e),this.power=bb(this.power,Number(f),6,e),this.burn=bb(this.burn,Number(c),8,e);let y=Math.hypot(t.forward,t.strafe),b=this.root.rotation.y,x=b-this.facing,S=e*(_||m?30:13);this.facing=e===0||e>.25||t.inspection||Math.abs(x)>Math.PI?b:this.facing+xb(x,-S,S);let C=b-this.facing;if(this.root.rotation.y=this.facing,y>.001){let n=wb(C),r=Tb(C);this.forward=bb(this.forward,(t.forward*r+t.strafe*n)/y,14,e),this.strafe=bb(this.strafe,(t.strafe*r-t.forward*n)/y,14,e)}let w=o&&!_?Cb(n,4,23)*Cb(this.forward,.05,.77):0;this.streamline=bb(this.streamline,w,_?10:6.5,e),this.cruise=this.streamline*(1-.86*v.flare),this.holster=bb(this.holster,this.cruise,19,e),this.angle=bb(this.angle,xb(Math.atan2(i,Math.max(n,1)),-.83,.95),7,e);let T=this.cruise,E=this.gait;E.advance(e,n,this.forward,this.strafe,!m);let D=this.move*(1-.72*this.dodge)*(1-v.slide);this.stop=bb(this.stop,E.impulse,14,e);let O=Math.max(-1.4,-1.057-.215*this.burn+this.angle*.68)*T+(1-T)*(-.046*this.air+.19*this.raise*l-.121*D*p)-.109*v.launchDrive+.059*v.extension*(1-T)-.052*v.flare-(.091*this.stop+.045*D)*this.forward-v.chest*.52+v.braking*(.24-.12*T)*(1-this.raise),k=-v.turn*(.22+.54*T)-.207*v.lateral*(1-T)+.043*v.settleSide-.29*this.dodge*this.strafe+D*E.tilt*.68,A=E.pelvis*D,j=wb(r*2.7)*(1-this.move);this.hips.position.set(E.sway*D+.036*this.dodge*this.strafe+.026*v.settleSide,E.heightAt(D)-v.squat-v.lift-v.recoil-v.braceDepth-.025*v.receive-.075*v.slide-.109*this.dodge-.032*this.impact-this.move*.029*this.raise+.013*wb(r*2.8)*this.thrust*v.legMix,.38*v.recoil+.34*v.squat+.033*v.slide),this.hips.rotation.set(O-.16*this.dodge*this.forward,A,k,`ZXY`),this.feet(e,t,m);let M=E.twist*D;this.shoulderSwing=bb(this.shoulderSwing,M,52,e),this.elbowSwing=bb(this.elbowSwing,this.shoulderSwing,37,e),this.gripSwing=bb(this.gripSwing,this.elbowSwing,35,e);let N=t.inspection?0:(-.15-.33*this.raise)*(1-.86*T)-A+this.shoulderSwing*(.91-.68*this.raise)-.125*v.turn*(1-this.raise);this.chest.position.y=.602+.005*j,this.chest.rotation.set(-.032-.091*p*D-.038*T+.01*j-E.pitch*D*.79-.48*v.chest-.08*this.dodge,N,(E.roll*.86-E.tilt*.56)*D-.035*this.raise+.18*(v.sweep-v.turn)-.043*v.settleSide,`XYZ`);let P=this.animateArmor?.takes;this.land<1&&P?.add(this.chest.quaternion,`touchdown`,this.land,.32*this.landStrength),this.kick<1&&P?.add(this.chest.quaternion,`kick`,this.kick),this.hit<1&&P?.add(this.chest.quaternion,`hit`,this.hit,this.hitStrength),this.gaze=bb(this.gaze,xb(l*.67-O*(.81+.09*T)-.69*this.chest.rotation.x-.047*this.impact,-.62,1.12),32,e),this.head.rotation.set(this.gaze,-.9*N-.89*A-.27*v.turn+xb(C*.36,-.46,.46),-(.46+.21*T)*k-.67*E.roll*D,`YXZ`),t.inspection||P?.add(this.head.quaternion,`lookout`,r/7.6%1,(1-this.move)*(1-this.raise)*(1-this.air)),this.poseWeapon(t,this.gripSwing*5);for(let e of this.sides)this.poseLeg(e,r),this.poseArm(e,t),this.poseEngine(e,t);this.lights.color.setScalar(.12+this.power*(1+.072*wb(r*4.1))),this.animateArmor?.update(e,this.power,Math.max(this.thrust,t.protection??0)+.72*this.burn)}poseWeapon(e,t){let{gun:n,magazine:r,carrier:i}=this.weapon,{recoil:a,reload:o,pitch:s}=e,c=Math.sin(o*Math.PI),l=Cb(o,.16,.39)-Cb(o,.51,.75),u=(1-(1-this.raise)**2)*(1-c),d=this.holster*(1-c)*(1-u),f=this.move*(1-u)*(1-c)*Cb(e.speed,2,8.5)*(1-this.motion.slide),p=this.contacts[1].arc.elbow*4.6*f,m=(this.motion.stabilise+.56*this.motion.gathering)*(1-u)*(1-c),h=this.motion.guard*(1-u)*(1-c),g=this.burn*d;n.position.set(Sb(.114+.139*u+.026*p+.038*h,.462-.034*g,d),Sb(-.219+.242*u+.067*c+.028*t-.038*f+.048*m+.078*h,-.493-.052*g,d),Sb(-.331+.055*u+a*.051+.019*p-.043*h,-.149+.043*g,d)),n.scale.setScalar(e.inspection&&!e.showRifle?0:1),n.rotation.set(-.32-.086*f+.062*p+.09*m+.163*h,.785+.083*f,-.12-.104*p+.02*t,`YXZ`),this.animateArmor?.takes.add(n.quaternion,`reload`,o),u8.copy(this.hips.quaternion).multiply(this.chest.quaternion).invert(),l8.setFromEuler(d8.set(s+a*.048,0,0)).premultiply(u8),n.quaternion.slerp(l8,u),l8.setFromEuler(d8.set(1.145+.09*g,-.14+.076*this.motion.turn,.13,`YXZ`)),n.quaternion.slerp(l8,d),r.position.set(0,.053-l*.155,-.143+l*.028),i.position.z=.03+.048*(Math.sin(Math.PI*Math.min(1,this.kick*2))+Cb(o,.7,.78)-Cb(o,.78,.83))}poseArm({s:e,upper:t,guard:n,fore:r,hand:i,digits:a,contact:o},s){let{gun:c,magazine:l}=this.weapon,u=this.holster*(1-this.raise)*(1-Math.sin(s.reload*Math.PI)),d=(1-this.raise)*(1-s.reload),f=this.motion;if(t.position.y=-.011-(e>0?.061:.016)*this.raise+d*(.014*f.stabilise+e*.043*this.shoulderSwing+.025*f.guard-.026*u+.022*e*f.turn),t.position.z=(e>0?.022:-.056)*this.raise+d*(e*.091*this.shoulderSwing+.03*u-.02*f.guard),n.position.copy(t.position),a.rotation.y=e<0?u*1.11:0,s.inspection&&!s.showRifle){t8.set(.407*e,-.605,-.049),n8.set(.16*e,-.12,.7),p8(t,r,i,.348,.319),n.quaternion.identity().slerp(t.quaternion,.15),i.rotation.set(-1.39,.32*e,-.065*e,`YXZ`),a.rotation.y=-e*1.17;return}if(e>0)t8.copy(c.position);else{let e=Cb(s.reload,.02,.2)-Cb(s.reload,.71,.94);t8.set(-.012,Sb(.014,l.position.y-.16,e),Sb(-.27,l.position.z,e)).applyQuaternion(c.quaternion).add(c.position);let t=.125*(1-this.burn)+.071*(f.turn-f.sweep);n8.set(-.442-t-.05*f.turn,-.519-.074*this.burn+.05*f.turn,.112+.062*this.burn+.078*f.sweep+.012*wb(s.time*3)),t8.lerp(n8,u)}n8.set(e*(.68-.24*this.raise+.42*f.stabilise+.34*f.guard+.37*u),-1,.68-(o.arc.elbow*this.move*1.6+e*.85*this.elbowSwing)*d),p8(t,r,i,.348,.319),n.quaternion.identity().slerp(t.quaternion,.53),i.quaternion.copy(c.quaternion),e<0&&i.quaternion.slerp(l8.setFromEuler(d8.set(-1.29,-.15,-.18)),u),r8.subVectors(i.position,r.position).normalize().applyQuaternion(u8.copy(i.quaternion).invert());let p=Math.asin(xb(r8.x,-1,1)),m=Math.atan2(r8.y,-r8.z),h=xb(p,-.48,.48),g=xb(m,-.82,.82);n8.set(wb(h),wb(g)*Tb(h),-Tb(g)*Tb(h)),i.quaternion.multiply(l8.setFromUnitVectors(n8,r8))}feet(e,t,n){let r=0;if(this.motion.touchdown&&t.floor){let{x:e,y:n,z:r}=this.root.position,i=n-t.floor(e,n,r)-.025,a=Cb(t.speed,.1,.75)*Cb(t.protection??0,0,.6);Number.isFinite(i)&&(this.hips.position.y-=xb(i*(.65+.25*a),0,.034+.012*a))}for(let{s:i,contact:a}of this.sides){if(a.update(e,t,this.root.position,this.root.rotation.y,this.gait,this.move*(1-.69*this.dodge)*(1-this.motion.slide),this.forward,this.strafe,this.dodge,this.motion.slide,this.motion.preContact),n)continue;a.resolveSwing(t8.set(i*.128,0,0).applyQuaternion(this.hips.quaternion).add(this.hips.position)),t8.set(i*.128,0,0).applyQuaternion(this.hips.quaternion).add(this.hips.position).sub(a.ankle);let o=Math.sqrt(Math.max(.16,(.982-.021*this.motion.receive)**2-t8.x**2-t8.z**2));r=Math.max(r,t8.y-o)}this.weight=e===0?Math.min(r,.16):bb(this.weight,Math.min(r,.16),r>this.weight?46+260*this.motion.receive:19,e),this.hips.position.y-=this.weight}poseLeg({s:e,thigh:t,shin:n,boot:r,contact:i,launchAnkle:a,launchBoot:o},s){t.position.set(e*.128,0,0).applyQuaternion(this.hips.quaternion).add(this.hips.position);let c=this.motion;if(c.leaving&&(a.copy(r.position),o.copy(r.quaternion)),t8.copy(i.ankle).lerp(a,c.carry),t8.y-=c.lift+c.airOffset,n8.set(e*(.16+i.arc.knee*this.move*1.35)+this.strafe*this.move*.28,0,-1),p8(t,n,r,Eb,e8),r.rotation.set(i.pitch,i.yaw,i.roll,`YXZ`),c.carry>0&&r.quaternion.slerp(o,c.carry),c.legMix<1e-4)return;let l=c.leg(e,this.cruise,this.burn,this.thrust,s)+.145*this.dodge*e,u=e*(.056+.069*(1-this.cruise))+.12*c.sweep+.095*c.lateral;l8.copy(this.hips.quaternion).multiply(u8.setFromEuler(d8.set(l,0,u,`ZXY`))),t.quaternion.slerp(l8,c.legMix),l8.multiply(u8.setFromEuler(d8.set(-c.flex,0,0))),n.quaternion.slerp(l8,c.legMix),l8.multiply(u8.setFromEuler(d8.set(c.toe,-.085*e,0))),r.quaternion.slerp(l8,c.legMix),n.position.set(0,-.495,0).applyQuaternion(t.quaternion).add(t.position),r.position.set(0,-.489,0).applyQuaternion(n.quaternion).add(n.position)}exhaustSample(){let{plume:e}=this.sides[0];return[Number(e.visible),e.scale.y,e.material.opacity]}poseEngine({s:e,pod:t,vane:n,bell:r,plume:i,halo:a,heel:o,boot:s},c){let{bank:l,time:u,vertical:d}=c,f=!!this.joints.Rotor,p=c.protection??0,m=Math.max(this.thrust,p),h=f?.106*m+.034*this.cruise:.043*this.power+.131*m+.05*this.cruise;t.position.x=e*((f?.123:.242)+h),t.position.z=(f?.224:.299)+.053*m,t.scale.setScalar(f?1:.922+.078*m),t.rotation.z=-e*((f?.043:.095)+.167*m),n.rotation.z=e*((f?-1.49:-1.115)+.946*m+.206*this.burn-.52*this.raise*m)-l*.164*m;let g=this.motion;n.rotation.x=(-.19+.19*e*g.turn-.18*g.braking-.32*g.flare)*m,r.rotation.set(-.095+.178*this.cruise+m*(.26*g.braking-.12*g.extension+.19*g.flare),0,-t.rotation.z+.125*g.turn+.141*g.lateral+e*(.085+.15*this.cruise)),i.visible=a.visible=m>.04;let _=.96+.055*wb(u*62+e)+.052*wb(u*39);i.scale.y=m*_*(.84+.73*this.cruise+1.3*this.burn+.026*Math.max(0,d)+.27*g.launch+.13*e*g.turn)*(1-.64*Cb(g.receive,.38,.95)*g.flare),i.material.opacity=m*(.66+.24*this.burn),a.scale.setScalar(_*((f?.59:.82)+.27*this.cruise+.45*this.burn)),a.material.opacity=m*(.79+.21*this.burn);let v=f?.66:1;if(i.scale.x=i.scale.z=v*(1+.52*p),p>0){let e=Cb(p,0,.61),t=Math.min(2.72,1.14+(c.clearance??0)*.92);r.rotation.x=Sb(r.rotation.x,.082,e),i.scale.y=Sb(i.scale.y,_*t*(.72+.28*p),e),i.material.opacity=Math.max(i.material.opacity,e*.96),a.scale.multiplyScalar(1+.59*p),a.material.opacity=Math.max(a.material.opacity,e*.94)}let y=this.thrust*this.burn*(1-Cb(g.flare,.22,.87));o.visible=y>.03,o.visible&&(o.quaternion.copy(s.quaternion).invert().multiply(this.hips.quaternion),o.scale.y=1.57*y*_,o.material.opacity=y*.9)}};function h8(){let e=new Uint8Array(262144),t=731391;for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=(n*256+r)*4;t=Math.imul(t,1664525)+0x3c6ef35f>>>0;let a=r&3?.04:-.11,o=(r+n*3&7)<4?.083:-.083,s=t/4294967296-.5;e[i]=Math.round(255*(.49+a+o+.53*s)),e[i+1]=t>>>16&255,e[i+2]=t&255,e[i+3]=255}let n=new Cc(e,256,256);return n.name=`Walker canvas weave`,n.wrapS=n.wrapT=vs,n.anisotropy=4,n.magFilter=s,n.minFilter=l,n.generateMipmaps=!0,n.needsUpdate=!0,n}var g8=`
  #include <map_fragment>
  vec3 w=pow(abs(weaveDirection),vec3(3.));
  w/=max(dot(w,vec3(1.)),.0001);
  vec3 local=weavePosition*7.;
  vec3 thread=texture2D(weave,local.zy).rgb*w.x
              +texture2D(weave,local.xz).rgb*w.y
              +texture2D(weave,local.xy).rgb*w.z;
  float grain=texture2D(weave,(local.xy+.75*local.z)*.133).g;
  diffuseColor.rgb*=.94+grain*.125+(thread.r-.5)*.79;
`,_8=`
  #if NUM_DIR_LIGHTS > 0
    vec3 lightDirection=directionalLights[0].direction;
    float cosine=dot(normal,lightDirection);
    vec3 depth=vec3(.48,.23,.16);
    vec3 scatter=max(vec3(0.),(cosine+depth)/(1.+depth))-max(cosine,0.);
    vec3 bounced=diffuseColor.rgb*directionalLights[0].color*RECIPROCAL_PI;
    outgoingLight+=bounced*scatter*.52;
  #endif
  // Ambient visibility decreases where the nape meets either cloth collar.
  float cowl=smoothstep(-.045,.018,walkerSurface.y);
  float sides=smoothstep(.047,.058,abs(walkerSurface.x));
  float lowerJaw=1.-smoothstep(.006,.064,abs(walkerSurface.y-.012));
  outgoingLight+=diffuseColor.rgb*vec3(.049,.030,.015);
  outgoingLight+=vec3(.018,.011,.008)*lowerJaw*sides;
  outgoingLight*=.46+.54*cowl;
  #include <opaque_fragment>
`,v8=`
  vec3 viewer=normalize(vViewPosition);
  vec3 cornea=normalize(cornealNormal);
  float radius=length(eyeOffset);
  float dome=1.-smoothstep(.0049,.0062,radius);
  float lid=1.-smoothstep(.0004,.0049,lensY)*.48;
  float aperture=1.-smoothstep(.0085,.013,abs(eyeOffset.x));
  // Attenuate the reflection on sclera. Leave the radial detail of the CC0 iris intact.
  outgoingLight+=diffuseColor.rgb*vec3(.19,.145,.10)*dome;
  outgoingLight*=lid*(.79+.21*aperture);
  #if NUM_DIR_LIGHTS > 0
    vec3 spec=vec3(0.);
    for(int i=0;i<NUM_DIR_LIGHTS;i++){
      vec3 key=directionalLights[i].direction;
      vec3 h=normalize(viewer+key);
      float glint=pow(max(dot(h,cornea),0.),1040.);
      spec+=directionalLights[i].color*glint*max(dot(cornea,key),0.);
    }
    outgoingLight+=dome*lid*spec*.23;
  #endif
  #include <opaque_fragment>
`;function y8(e,t=new U){let n;for(let r of e){r.side=2,r.map&&(r.map.anisotropy=8);let e=r.name===`Skin`,i=r.name===`Dermis`,a=r.name===`Eye`,o=[`Hair`,`Fibre`,`Groom`,`Lashes`].includes(r.name),s=r.name===`WaxedCanvas`||r.name===`Hide`;if(r.name===`Fibre`&&(r.transparent=!1,r.depthWrite=!0,r.alphaTest=.31),r.envMapIntensity=o?.34:e?.82:1,i||a){i?(r.normalScale.setScalar(.75),r.envMapIntensity=.52):(r.envMapIntensity=.145,r.roughness=.475),r.onBeforeCompile=e=>{if(i){let t=`varying vec3 walkerSurface;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
walkerSurface=position;`),e.fragmentShader=t+e.fragmentShader}if(a){let n=`varying vec3 cornealNormal; varying vec2 eyeOffset; varying float lensY;
`;e.uniforms.lookDelta={value:t},e.vertexShader=`uniform vec2 lookDelta;
`+n+e.vertexShader.replace(`#include <begin_vertex>`,`
            #include <begin_vertex>
            eyeOffset=position.xy-vec2(sign(position.x)*.0301,.10975)-lookDelta;
            lensY=position.y-.10975;
            // A change in gaze also rotates the optical axis relative to the globe.
            cornealNormal=normalMatrix*vec3(eyeOffset+.61*lookDelta,-.0078);
            #ifdef USE_MAP
              vMapUv+=lookDelta/.03219;
            #endif
          `),e.fragmentShader=n+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
            #include <normal_fragment_maps>
            normal=normalize(mix(normal,normalize(cornealNormal),.47*(1.-smoothstep(.0049,.0062,length(eyeOffset)))));
          `)}e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,i?_8:v8)},r.customProgramCacheKey=()=>`walker-052-`+r.name;continue}if(!e&&!o&&!s)continue;if(s&&r.normalMap&&r.roughnessMap){r.normalMap.anisotropy=r.roughnessMap.anisotropy=8;continue}let c=e?.28:o?.24:.18;r.onBeforeCompile=e=>{if(s){let t=`varying vec3 weavePosition, weaveDirection;
`;e.uniforms.weave={value:n??=h8()},e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
weavePosition=position;weaveDirection=normal;`),e.fragmentShader=t+`uniform sampler2D weave;
`+e.fragmentShader.replace(`#include <map_fragment>`,g8).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor*=.84+.29*thread.b;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(normal+.18*vec3(dFdx(thread.r),dFdy(thread.r),0.));`)}r.name===`Fibre`&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
          #if NUM_DIR_LIGHTS > 0
            vec3 strand=dFdx(vViewPosition)*dFdy(vMapUv.x)-dFdy(vViewPosition)*dFdx(vMapUv.x);
            strand/=max(length(strand),1e-10);
            vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
            float angle=dot(h,strand);
            float gloss=pow(max(0.,1.-angle*angle),40.);
            diffuseColor.rgb*=vec3(1.16,1.11,1.07);
            float bands=vMapUv.x*680.+1.7*sin(vMapUv.y*15.);
            float taper=1.-smoothstep(1.,4.,fwidth(bands));
            outgoingLight*=1.11+taper*(.16*sin(bands)+.11*cos(.371*bands));
            outgoingLight+=directionalLights[0].color*gloss*.025*sqrt(diffuseColor.rgb);
          #endif
          #include <opaque_fragment>
        `)),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,diffuseColor.rgb,`+c.toFixed(2)+`);
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>`walker-052-`+r.name}}function b8(e,t){let n=e.getObjectByName(t);if(!(n instanceof Sc))throw Error(`Missing Walker joint `+t);return n}async function x8(e={body:`Civilian`,head:`Portrait`,shade:y8}){let t=new b2().setMeshoptDecoder(v3),[n,r]=await Promise.all([e.body,e.head].map(e=>t.loadAsync(`./adam/`+e+`.glb`))),i=n.scene,a=r.scene;i.name=`Adam_Walker`,a.name=`Civilian_Head`;let o=new Set,s=[];function c(e){e.traverse(e=>{if(!(e instanceof uc))return;e.receiveShadow=!0,e.castShadow=!0;for(let t of Array.isArray(e.material)?e.material:[e.material])t instanceof ip&&o.add(t);e.morphTargetInfluences?.fill(0);let t=e.morphTargetDictionary?.Blink;t!==void 0&&e.morphTargetInfluences&&s.push({weights:e.morphTargetInfluences,index:t})})}if(c(i),c(a),!s.length)throw Error(`Missing Walker blink shapes`);let l=new U;e.shade(o,l);let u=e.shade===y8,d=!1,f=b8(i,`Chest`),p=b8(i,`Head`),m=f.quaternion.clone(),h=p.quaternion.clone();i.updateMatrixWorld(!0),p.getWorldPosition(a.position),p.attach(a);let g=new dn,_=new dn,v=new W(1,0,0),y=new W(0,1,0).applyQuaternion(a.quaternion),b=0;return{civilian:i,gaze:u?(...e)=>{d=e.length===2,e.length===2&&l.set(...e).clampLength(0,.0019)}:void 0,update(e){b+=e,f.quaternion.copy(m).multiply(_.setFromAxisAngle(v,-.007*Math.sin(b*1.53))),p.quaternion.copy(h).multiply(g.setFromAxisAngle(y,.031*Math.sin(b*.79)));let t=b%8.7,n=t<4.5?t-2.7:t-6.12,r=Math.max(0,1-Math.abs(n)/(n<0?.075:.116));for(let e of s)e.weights[e.index]=r*r*(3-2*r);if(u&&!d){let e=e=>{let n=Math.min(1,Math.max(0,(t-e)/.085));return n*n*(3-2*n)},n=e(2.66)-e(3.81),r=e(6.05)-e(7.68);l.set(75e-5*n-57e-5*r,-23e-5*n+1e-4*r)}}}}var S8=`
  #include <map_fragment>
  vec3 w=pow(abs(weaveDirection),vec3(3.));
  w/=max(dot(w,vec3(1.)),.0001);
  vec3 local=weavePosition*7.;
  vec3 thread=texture2D(weave,local.zy).rgb*w.x
              +texture2D(weave,local.xz).rgb*w.y
              +texture2D(weave,local.xy).rgb*w.z;
  float grain=texture2D(weave,(local.xy+.75*local.z)*.133).g;
  diffuseColor.rgb*=.94+grain*.125+(thread.r-.5)*.79;
`,C8=`
  #if NUM_DIR_LIGHTS > 0
    vec3 lightDirection=directionalLights[0].direction;
    float cosine=dot(normal,lightDirection);
    vec3 depth=vec3(.48,.23,.16);
    vec3 scatter=max(vec3(0.),(cosine+depth)/(1.+depth))-max(cosine,0.);
    vec3 bounced=diffuseColor.rgb*directionalLights[0].color*RECIPROCAL_PI;
    outgoingLight+=bounced*scatter*.52;
  #endif
  outgoingLight+=diffuseColor.rgb*vec3(.039,.021,.011);
  #include <opaque_fragment>
`,w8=`
  #if NUM_DIR_LIGHTS > 0
    vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
    float glint=pow(max(0.,dot(h,normalize(cornealNormal))),352.);
    float rim=pow(max(0.,dot(normalize(vViewPosition),normalize(cornealNormal))),5.);
    outgoingLight+=directionalLights[0].color*.57*glint+vec3(.009,.012,.015)*rim;
    vec3 centre=normalize(vViewPosition);
    vec3 skyDir=normalize(centre+vec3(.255,.21,0.));
    float skylight=pow(max(0.,dot(skyDir,normalize(cornealNormal))),275.);
    outgoingLight+=diffuseColor.rgb*.33+vec3(.11,.143,.18)*skylight;
  #endif
  #include <opaque_fragment>
`,T8=1337.55/830,E8=1.028;async function ex(){let e=await new b2().setMeshoptDecoder(v3).loadAsync(`./adam/Adam-Walker.glb`),t=new ci,n=new ci,r=new ci;t.name=`Adam_Walker`,n.name=`Civilian_Head`,r.name=`Civilian_Upper`,n.position.y=.5835060240963854,r.position.y=E8,r.add(n),t.add(r);let i=new Set;for(let a of[...e.scene.children]){if(!(a instanceof uc)||!(a.material instanceof ip))throw Error(`Unexpected Walker part `+a.name);i.add(a.material),a.castShadow=!0,a.receiveShadow=!0,a.name.startsWith(`Adam_`)?(a.position.y-=T8,n.add(a)):a.name.startsWith(`Upper_`)?(a.position.y-=E8,r.add(a)):t.add(a)}{let e=function(){let e=new Uint8Array(262144),t=731391;for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=(n*256+r)*4;t=Math.imul(t,1664525)+0x3c6ef35f>>>0;let a=r&3?.04:-.11,o=(r+n*3&7)<4?.083:-.083,s=t/4294967296-.5;e[i]=Math.round(255*(.49+a+o+.53*s)),e[i+1]=t>>>16&255,e[i+2]=t&255,e[i+3]=255}let n=new Cc(e,256,256);return n.name=`Walker canvas weave`,n.wrapS=n.wrapT=vs,n.anisotropy=4,n.magFilter=s,n.minFilter=l,n.generateMipmaps=!0,n.needsUpdate=!0,n}();for(let t of i){t.side=2,t.map&&(t.map.anisotropy=8);let n=t.name===`Skin`,r=t.name===`Dermis`,i=t.name===`Eye`,a=t.name===`Hair`||t.name===`Fibre`,o=t.name===`WaxedCanvas`||t.name===`Hide`;if(t.name===`Fibre`&&(t.transparent=!1,t.depthWrite=!0,t.alphaTest=.37),t.envMapIntensity=a?.34:n?.82:1,r||i){r?(t.normalScale.setScalar(.81),t.envMapIntensity=.61):(t.envMapIntensity=.94,t.roughness=.23),t.onBeforeCompile=e=>{if(i){let t=`varying vec3 cornealNormal;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`
            #include <begin_vertex>
            vec2 axis=vec2(position.x-sign(position.x)*.030414,position.y-1.721171);
            cornealNormal=normalMatrix*vec3(axis,-.0055);
          `),e.fragmentShader=t+e.fragmentShader}e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,r?C8:w8)},t.customProgramCacheKey=()=>t.name;continue}if(!n&&!a&&!o)continue;let s=n?.28:a?.24:.18;t.onBeforeCompile=n=>{if(o){let t=`varying vec3 weavePosition, weaveDirection;
`;n.uniforms.weave={value:e},n.vertexShader=t+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
weavePosition=position;weaveDirection=normal;`),n.fragmentShader=t+`uniform sampler2D weave;
`+n.fragmentShader.replace(`#include <map_fragment>`,S8).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor*=.84+.29*thread.b;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(normal+.18*vec3(dFdx(thread.r),dFdy(thread.r),0.));`)}t.name===`Fibre`&&(n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`
          #if NUM_DIR_LIGHTS > 0
            vec3 strand=dFdx(vViewPosition)*dFdy(vMapUv.x)-dFdy(vViewPosition)*dFdx(vMapUv.x);
            strand/=max(length(strand),1e-10);
            vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
            float angle=dot(h,strand);
            float gloss=pow(max(0.,1.-angle*angle),30.);
            outgoingLight+=directionalLights[0].color*gloss*.026*sqrt(diffuseColor.rgb);
          #endif
          #include <opaque_fragment>
        `)),n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,diffuseColor.rgb,`+s.toFixed(2)+`);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>t.name}}let a=n.clone();a.name=`Walker_Head`,a.position.set(0,0,0);let o=[n,a].map(e=>{let t=e.children.find(e=>e instanceof uc&&e.morphTargetDictionary?.Blink===0);if(!(t instanceof uc)||!t.morphTargetInfluences||t.morphTargetDictionary?.Blink!==0)throw Error(`Missing Walker eyelid morph`);return t.morphTargetInfluences[0]=0,t.morphTargetInfluences}),c=0;return{civilian:t,head:a,update(e){c+=e;let t=Math.sin(c*1.53);r.scale.y=1+.005*t,r.scale.z=1+.008*t,r.rotation.x=-.003*t,n.rotation.y=.025*Math.sin(c*.79),n.rotation.x=.006*Math.cos(c*1.53);let i=c%8.7,a=i<4.5?i-2.7:i-6.12,s=Math.max(0,1-Math.abs(a)/(a<0?.075:.116));for(let e of o)e[0]=s*s*(3-2*s)}}}var tx=`
  #include <map_fragment>
  vec3 w=pow(abs(weaveDirection),vec3(3.));
  w/=max(dot(w,vec3(1.)),.0001);
  vec3 local=weavePosition*7.;
  vec3 thread=texture2D(weave,local.zy).rgb*w.x
              +texture2D(weave,local.xz).rgb*w.y
              +texture2D(weave,local.xy).rgb*w.z;
  float grain=texture2D(weave,(local.xy+.75*local.z)*.133).g;
  diffuseColor.rgb*=.94+grain*.125+(thread.r-.5)*.79;
`,nx=`
  #if NUM_DIR_LIGHTS > 0
    vec3 lightDirection=directionalLights[0].direction;
    float cosine=dot(normal,lightDirection);
    vec3 depth=vec3(.48,.23,.16);
    vec3 scatter=max(vec3(0.),(cosine+depth)/(1.+depth))-max(cosine,0.);
    vec3 bounced=diffuseColor.rgb*directionalLights[0].color*RECIPROCAL_PI;
    outgoingLight+=bounced*scatter*.52;
  #endif
  // Ambient visibility decreases where the nape meets either cloth collar.
  float cowl=smoothstep(-.045,.018,walkerSurface.y);
  float sides=smoothstep(.047,.058,abs(walkerSurface.x));
  float lowerJaw=1.-smoothstep(.006,.064,abs(walkerSurface.y-.012));
  outgoingLight+=diffuseColor.rgb*vec3(.042,.024,.014);
  outgoingLight+=vec3(.018,.011,.008)*lowerJaw*sides;
  outgoingLight*=.46+.54*cowl;
  #include <opaque_fragment>
`,rx=`
  #if NUM_DIR_LIGHTS > 0
    vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
    float glint=pow(max(0.,dot(h,normalize(cornealNormal))),352.);
    float rim=pow(max(0.,dot(normalize(vViewPosition),normalize(cornealNormal))),5.);
    outgoingLight+=directionalLights[0].color*.265*glint+vec3(.009,.012,.015)*rim;
    vec3 centre=normalize(vViewPosition);
    vec3 skyDir=normalize(centre+vec3(.255,.21,0.));
    float skylight=pow(max(0.,dot(skyDir,normalize(cornealNormal))),275.);
    // The upper lid occludes the superior cornea, even in the valley's
    // broad shadow frustum. A compact reflection stays on the corneal dome.
    float lid=1.-smoothstep(.535,.735,vMapUv.y);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb,.18);
    outgoingLight+=diffuseColor.rgb*vec3(.54,.42,.32)+vec3(.21,.22,.23)*skylight;
    outgoingLight*=.49+.51*lid;
  #endif
  #include <opaque_fragment>
`,ix={height:31,back:2},ax=[[-57,75,72,17,.9,20],[68,103,109,17,.9,20],[0,76,91,-17,.83,24],[20,85,99,3,.84,20],[57,98,116,3,.84,20]],ox=[[62,143,91,0,.85,24],[64,138,104,0,.83,20],[10,166,129,4,.9,20],[111,93,89,4,.9,20],[57,85,88,0,.9,20],[110,73,74,0,.9,20]];for(let[e,t,n]of[[-26,-18,99],[-12,-4,102],[5,13,102],[18,26,106]])for(let r of[e,t])ax.push([r,n,n,17,1,24]);for(let[e,t,n]of[[72.5,87.5,119],[84.5,95.5,117],[95,101,106],[100,110,103],[110.5,119.5,91],[117,121,87]])for(let r of[e,t])ox.push([r,n,n,0,1,24]);function sx(e,t){let n=e.getObjectByName(t);if(!(n instanceof Sc))throw Error(`Missing Walker joint `+t);return n}async function cx(){var e;let t=new b2().setMeshoptDecoder(v3),[n,r]=await Promise.all([`Body`,`Head`].map(e=>t.loadAsync(`./adam/`+e+`.glb`))),i=n.scene,a=r.scene;i.name=`Adam_Walker`,a.name=`Civilian_Head`;let o=new Set,c=[];function u(e){e.traverse(e=>{if(!(e instanceof uc))return;e.castShadow=e.receiveShadow=!0;for(let t of Array.isArray(e.material)?e.material:[e.material])t instanceof ip&&o.add(t);e.morphTargetInfluences?.fill(0);let t=e.morphTargetDictionary?.Blink;t!==void 0&&e.morphTargetInfluences&&c.push({weights:e.morphTargetInfluences,index:t})})}let d=a.clone();if(d.name=`Walker_Head`,u(i),u(a),u(d),!c.length)throw Error(`Missing Walker blink shapes`);{let e=function(){let e=new Uint8Array(262144),t=731391;for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=(n*256+r)*4;t=Math.imul(t,1664525)+0x3c6ef35f>>>0;let a=r&3?.04:-.11,o=(r+n*3&7)<4?.083:-.083,s=t/4294967296-.5;e[i]=Math.round(255*(.49+a+o+.53*s)),e[i+1]=t>>>16&255,e[i+2]=t&255,e[i+3]=255}let n=new Cc(e,256,256);return n.name=`Walker canvas weave`,n.wrapS=n.wrapT=vs,n.anisotropy=4,n.magFilter=s,n.minFilter=l,n.generateMipmaps=!0,n.needsUpdate=!0,n}();for(let t of o){t.side=2,t.map&&(t.map.anisotropy=8);let n=t.name===`Skin`,r=t.name===`Dermis`,i=t.name===`Eye`,a=t.name===`Hair`||t.name===`Fibre`,o=t.name===`WaxedCanvas`||t.name===`Hide`;if(t.name===`Fibre`&&(t.transparent=!1,t.depthWrite=!0,t.alphaTest=.32),t.envMapIntensity=a?.34:n?.82:1,r||i){r?(t.normalScale.setScalar(.69),t.envMapIntensity=.61):(t.envMapIntensity=.36,t.roughness=.33),t.onBeforeCompile=e=>{if(r){let t=`varying vec3 walkerSurface;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
walkerSurface=position;`),e.fragmentShader=t+e.fragmentShader}if(i){let t=`varying vec3 cornealNormal;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`
            #include <begin_vertex>
            vec2 axis=vec2(position.x-sign(position.x)*.0286552,position.y-.11055);
            cornealNormal=normalMatrix*vec3(axis,-.0055);
          `),e.fragmentShader=t+e.fragmentShader}e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,r?nx:rx)},t.customProgramCacheKey=()=>t.name;continue}if(!n&&!a&&!o)continue;let s=n?.28:a?.24:.18;t.onBeforeCompile=n=>{if(o){let t=`varying vec3 weavePosition, weaveDirection;
`;n.uniforms.weave={value:e},n.vertexShader=t+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
weavePosition=position;weaveDirection=normal;`),n.fragmentShader=t+`uniform sampler2D weave;
`+n.fragmentShader.replace(`#include <map_fragment>`,tx).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor*=.84+.29*thread.b;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(normal+.18*vec3(dFdx(thread.r),dFdy(thread.r),0.));`)}t.name===`Fibre`&&(n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`
          #if NUM_DIR_LIGHTS > 0
            vec3 strand=dFdx(vViewPosition)*dFdy(vMapUv.x)-dFdy(vViewPosition)*dFdx(vMapUv.x);
            strand/=max(length(strand),1e-10);
            vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
            float angle=dot(h,strand);
            float gloss=pow(max(0.,1.-angle*angle),40.);
            float bands=vMapUv.x*680.+1.7*sin(vMapUv.y*15.);
            float taper=1.-smoothstep(1.,4.,fwidth(bands));
            outgoingLight*=1.+taper*(.16*sin(bands)+.11*cos(.371*bands));
            outgoingLight+=directionalLights[0].color*gloss*.017*sqrt(diffuseColor.rgb);
          #endif
          #include <opaque_fragment>
        `)),n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,diffuseColor.rgb,`+s.toFixed(2)+`);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>t.name}}let f=sx(i,`Chest`),p=sx(i,`Head`),m=f.quaternion.clone(),h=p.quaternion.clone();i.updateMatrixWorld(!0),p.getWorldPosition(a.position),p.attach(a);let g=(e=new ci,e.name=`EXO-01 pilot`,d.position.set(0,(ix.height-24)*.001,ix.back*.001),e.add(d,function(){let e=[],t=[],n=[],r=[],i=new q;[[69,67,-40,0,1184535,0],[111,104,-37,0,987670,0],[116,111,-24,6,1513499,.42],[115,107,-18,8,1645086,.58],[106,105,-14,9,1053205,.75],[108,107,-11,14,1250584,1],[109,110,-8,20,2303016,1],[107,108,-5,23,2434601,1],[102,104,-2,22,1513500,1],[98,101,0,22,1052692,1],[96,99,2,26,1973536,.94],[98,100,4,30,2302758,.84],[98,101,6,35,2697515,.71],[99,101,10,39,2697517,.62],[98,100,11,40,1448221,.58],[97,99,12,40,1184534,.56],[98,100,13,41,2368807,.51],[98,101,15,41,2697775,.48],[96,100,17,41,2961201,.46],[92,95,17,41,1777186,.39],[88,91,15,41,1118742,.35],[84,89,7,38,724240,.3],[78,77,5,32,1316379,.26],[72,71,12,26,1579035,.21],[70,69,13,23,1842980,.15],[65,64,12,22,1579291,.1],[60,61,9,21,1184535,.06],[53,54,3,17,855569,0],[48,50,-15,2,1053206,0],[49,50,-36,0,1053206,0],[69,67,-40,0,1184535,0]].forEach(([a,o,s,c,l,u],d)=>{i.setHex(l);for(let l=0;l<=96;l++){let f=l*2*Math.PI/96,p=Math.cos(f),m=Math.sin(f),h=m*(2.8+4.1*Math.sin(.32*d+.6))+2.1*Math.cos(3*f),g=u*(2.8*Math.sin(9*f-.23*d)+1.65*Math.cos(14*f+.17*d)+2*Math.sin(3*f+.6*d)),_=s+c*(.53+p*.47)+u*(h+3.8*Math.sin(4*f+.22*d));if(e.push((a+g)*m*.001,(_-24)*.001,((o+g)*p+10)*.001),t.push(i.r,i.g,i.b),r.push(l*10/96,d*.063+.2*p),!d||l===96)continue;let v=(d-1)*97+l,y=v+1;n.push(v,y,y+96+1,v,y+96+1,v+96+1)}});let a=new mo;a.setAttribute(`position`,new J(e,3)),a.setAttribute(`color`,new J(t,3)),a.setAttribute(`uv`,new J(r,2)),a.setIndex(n),a.computeVertexNormals();let o=new Uint8Array(16384);for(let e=0;e<4096;e++){let t=e%64,n=e>>6,r=194+36*Math.sin((t+n)*Math.PI*.5)+22*Math.cos((t-n)*Math.PI*.5);o.set([r,r,r,255],e*4)}let c=new Cc(o,64,64);c.wrapS=c.wrapT=vs,c.magFilter=s,c.minFilter=l,c.generateMipmaps=c.needsUpdate=!0;let u=new uc(a,new ip({map:c,vertexColors:!0,roughness:.87,side:2}));return u.name=`EXO-01 flex liner`,u.castShadow=u.receiveShadow=!0,u}()),function(e,t){let n=e.getObjectByName(`EXO-01 flex liner`);n&&(n.visible=!0),e.traverse(e=>{if(!(e instanceof uc))return;let t=e.morphTargetDictionary?.Helmet;t!==void 0&&e.morphTargetInfluences&&(e.morphTargetInfluences[t]=0)})}(e,!1),e),_=new dn,v=new dn,y=new W(1,0,0),b=new W(0,1,0).applyQuaternion(a.quaternion),x=0;return{civilian:i,head:g,update(e){x+=e,f.quaternion.copy(m).multiply(v.setFromAxisAngle(y,-.007*Math.sin(x*1.53))),p.quaternion.copy(h).multiply(_.setFromAxisAngle(b,.031*Math.sin(x*.79)));let t=x%8.7,n=t<4.5?t-2.7:t-6.12,r=Math.max(0,1-Math.abs(n)/(n<0?.075:.116));for(let e of c)e.weights[e.index]=r*r*(3-2*r)}}}var lx=0xddd5bf,ux=0xeb460b,Q=2567473,dx=1054235,$=5265762,fx=9673370,px=0xb3723c,mx=673617,hx=4844799,gx=[0,0,Math.PI/2],_x=[Math.PI/2,0,0],vx=class{bones=[];batches=new Map;lights=new ys({vertexColors:!0,toneMapped:!1});joint(e,t,n=0,r=0,i=0){let a=new Sc;return a.name=t,a.position.set(n,r,i),e.add(a),this.bones.push(a),a}mount(e){if(!this.batches.size)return;let t=new Ec(this.bones,this.bones.map(()=>new K)),n=function(){let e=311423,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,n=new Uint8Array(262144);for(let e=0;e<n.length;e+=4){let r=224+Math.floor(31*t());n[e]=n[e+1]=n[e+2]=r,n[e+3]=255}for(let e=0;e<710;e++){let e=256*t(),r=256*t(),i=t()*Math.PI,a=1+t()**5*20;for(let o=0;o<a;o++){let a=(e+o*Math.cos(i)&255)+(r+o*Math.sin(i)&255)*256;n[4*a]=n[4*a+1]=n[4*a+2]=16+t()*165}}let r=new Cc(n,256,256);return r.generateMipmaps=!0,r.magFilter=s,r.minFilter=l,r.wrapS=r.wrapT=vs,r.needsUpdate=!0,r}(),r={enamel:new ip({vertexColors:!0,map:n,roughness:.38,metalness:.22}),metal:new ip({vertexColors:!0,map:n,roughness:.39,metalness:.72}),rubber:new ip({vertexColors:!0,map:n,roughness:.71,metalness:.08}),glass:new ip({vertexColors:!0,roughness:.12,metalness:.53}),light:this.lights};for(let[n,i]of this.batches){let a=new mo;a.setAttribute(`position`,new J(i.position,3)),a.setAttribute(`normal`,new J(i.normal,3)),a.setAttribute(`color`,new J(i.color,3)),a.setAttribute(`uv`,new J(i.uv,2)),a.setAttribute(`skinIndex`,new wa(i.index,4));let o=new Uint8Array(i.index.length);for(let e=0;e<o.length;e+=4)o[e]=255;a.setAttribute(`skinWeight`,new Ca(o,4,!0));let s=new xc(a,r[n]);s.name=`EXO-01 · `+n,s.bind(t,new K),s.boundingSphere=new ro(new W(0,1,0),2.4),s.castShadow=s.receiveShadow=n!==`light`,e.add(s)}this.batches.clear()}add(e,t,n,r,i){let a=t===4844799?`light`:t===0xddd5bf||t===0xeb460b?`enamel`:t===1054235||t===2567473?`rubber`:t===673617?`glass`:`metal`,o=this.batches.get(a);o||(o={position:[],normal:[],color:[],index:[],uv:[]},this.batches.set(a,o));let s=new q(t),{position:c,normal:l}=n.attributes,u=new dn;i&&u.setFromEuler(new hr(...i));let d=new W,f=new W,p=this.bones.indexOf(e),m=n.index?.count??c.count;for(let e=0;e<m;e++){let t=n.index?.getX(e)??e;d.fromBufferAttribute(c,t).applyQuaternion(u),f.fromBufferAttribute(l,t).applyQuaternion(u),o.position.push(d.x+r[0],d.y+r[1],d.z+r[2]),o.normal.push(f.x,f.y,f.z),o.index.push(p,0,0,0),o.color.push(s.r,s.g,s.b),o.uv.push((d.x+.59*d.z)*1.65+r[0],(d.y+.71*d.z)*1.65+r[1])}n.dispose()}box(e,t,n,r,i=0,a){this.add(e,t,i?new r2(...r,1,i):new pu(...r),n,a)}pin(e,t,n,r,i,a,o=r,s=12){this.add(e,t,new mu(o,r,i,s),n,a)}ring(e,t,n,r,i,a){this.add(e,t,new bf(r,i,5,20),n,a)}jointCap(e,t,n,r){this.add(e,t,new yf(1,12,8).scale(...r),n)}hose(e,t,n,r){let i=new wu(r.map(e=>new W(...e)));this.add(e,t,new xf(i,10,n,6),[0,0,0])}plate(e,t,n,r,i,a,o=.004){let s=new dd;s.moveTo(...i[0]);for(let e=1;e<i.length;e++)s.lineTo(...i[e]);s.closePath();let c=new gf(s,{depth:r,bevelEnabled:o>0,bevelSegments:1,bevelSize:o,bevelThickness:o}).translate(0,0,-r/2);this.add(e,t,c,n,a)}shell(e,t,n,r,i,a=.43){let o=[],s=[],c=r.map(([e,t,n,r=0,i=0])=>{let o=[];for(let s=0;s<16;s++){let c=s*Math.PI/8,l=Math.cos(c),u=Math.sin(c);o.push([i+t*Math.sign(l)*Math.abs(l)**a,e,r+n*Math.sign(u)*Math.abs(u)**a])}return o}),l=c.length-1,u=new W,d=new W,f=new W,p=new W,m=new W,h=Math.min(.94,a*1.58),g=(e,t,n)=>{let r=c[e+n];u.set(...c[e+1][t]).sub(p.set(...c[e][t])),d.set(...r[(t+1)%16]).sub(p.set(...r[(t+15)%16])),m.crossVectors(u,d).normalize().lerp(f,1-h).normalize(),o.push(...r[t]),s.push(m.x,m.y,m.z)};for(let e=0;e<16;e++){let t=(e+1)%16;for(let n=0;n<l;n++){let r=c[n],i=c[n+1];p.set(...r[e]),f.crossVectors(u.set(...i[e]).sub(p),d.set(...r[t]).sub(p)).normalize(),g(n,e,0),g(n,e,1),g(n,t,0),g(n,t,0),g(n,e,1),g(n,t,1)}e>0&&t!==0&&(o.push(...c[0][0],...c[0][e],...c[0][t]),o.push(...c[l][0],...c[l][t],...c[l][e]),s.push(0,-1,0,0,-1,0,0,-1,0,0,1,0,0,1,0,0,1,0))}let _=new mo;_.setAttribute(`position`,new J(o,3)),_.setAttribute(`normal`,new J(s,3)),this.add(e,t,_,n,i)}};function yx(e,t,n,r,i,a,o){let s=(s,c,l,u,d=0)=>e.box(t,o,[n+a*s,r+a*c,i],[l*a,u*a,.002],0,[0,0,d]);s(-.44,0,.16,.8),s(-.025,0,.16,.8),s(-.23,.412,.44,.16),s(-.23,-.412,.44,.16),s(.36,0,.178,.98),s(.25,.33,.31,.16,.65)}var bx=function(){let e=new Uint8Array(16384).fill(255);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.hypot(n-31.5,t-31.5)/32;e[(n+t*64)*4+3]=Math.round(255*Math.max(0,1-r)**3.2)}let t=new Cc(e,64,64);return t.magFilter=t.minFilter=s,t.needsUpdate=!0,t}();function xx(e=!1){let t=[],n=[];for(let[r,i,a,o]of[[.108,1,e?0xff3700:31743,.145],[.078,.89,e?0xff6400:46079,.42],[.055,.74,e?0xff9900:55807,.55],[.033,.54,e?0xffe2ae:0xe5ffff,.89]]){let e=new q(a),s=(a,s)=>{let c=r*(1-.44*s)*(1+.12*Math.sin(s*18));t.push(c*Math.cos(a),-s*i,c*Math.sin(a)),n.push(e.r,e.g,e.b,o*(1-s)**2)};for(let e=0;e<12;e++){let t=e*Math.PI/6,n=t+Math.PI/6;for(let e=0;e<6;e++){let r=e/6,i=(e+1)/6;s(t,r),s(n,r),s(t,i),s(n,r),s(n,i),s(t,i)}}}let r=new mo;r.setAttribute(`position`,new J(t,3)),r.setAttribute(`color`,new J(n,4));let i=new ys({transparent:!0,vertexColors:!0,blending:2,depthWrite:!1,side:2,toneMapped:!1});return i.forceSinglePass=!0,new uc(r,i)}var Sx={rotor:[`Rotor`,0],stride:[`Thorax`,1],sprint:[`Thorax`,2],reload:[`Receiver`,3],kick:[`Thorax`,4],hit:[`Thorax`,5],touchdown:[`Thorax`,6],lookout:[`Helmet`,7]},Cx=class{data=new Map;delta=new dn;rotation=new dn;constructor(e){for(let t of Object.keys(Sx)){let[n,r]=Sx[t],i=e.tracks.find(e=>e.name===n+`.quaternion`);if(!i||i.times.length!==385)throw Error(`Missing EXO-01 take `+t);let a=[],o=i.values;for(let e=0;e<=48;e++){let t=4*(r*48+e);a.push(new dn(o[t],o[t+2],-o[t+1],o[t+3]).normalize())}this.data.set(t,a)}}add(e,t,n,r=1){if(r<=1e-5)return;let i=this.data.get(t),a=48*Math.max(0,Math.min(1,n)),o=Math.min(47,Math.floor(a));this.delta.slerpQuaternions(i[o],i[o+1],a-o),e.multiply(r>=1?this.delta:this.rotation.identity().slerp(this.delta,r))}};function wx(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 guidePosition;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
guidePosition = vec2(abs(position.x)/.914,position.y-1.842);`),e.fragmentShader=`
      varying vec2 guidePosition;
      float guideDistance(vec2 a, vec2 b){
        vec2 v=b-a, p=guidePosition-a;
        return length(p-v*clamp(dot(p,v)/dot(v,v),0.,1.));
      }
    `+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      float iris=guideDistance(vec2(.049,.156),vec2(.083,.171));
      float jaw=min(guideDistance(vec2(.031,.042),vec2(.047,.077)),
        guideDistance(vec2(.047,.077),vec2(.066,.092)));
      float spill=exp(-iris*274.)+.14*exp(-iris*77.)+.37*exp(-jaw*270.);
      totalEmissiveRadiance+=vec3(.004,.144,.48)*spill;
    `)},e.customProgramCacheKey=()=>`WARRIOR_visor`}async function Tx(e,t){let n=await new b2().setMeshoptDecoder(v3).loadAsync(`./warrior/EXO-01.glb`),r=[];n.scene.updateMatrixWorld(!0),n.scene.traverse(e=>{e instanceof xc&&r.push(e)});let i=r[0]?.skeleton;if(!i||i.bones.length!==Object.keys(t).length)throw Error(`EXO-01 armature mismatch`);let a=[],o=new Ec(i.bones.map(e=>{if(!Object.hasOwn(t,e.name))throw Error(`Unknown EXO-01 joint `+e.name);return a.push(new K().makeTranslation(e.getWorldPosition(new W).negate())),t[e.name]}),a),s=new Cx(n.animations[0]),c=r.find(e=>!Array.isArray(e.material)&&e.material.name===`exora`)?.material,l=r.find(e=>!Array.isArray(e.material)&&e.material.name===`core`)?.material;if(!(c instanceof ip))throw Error(`Missing EXORA material`);if(!(l instanceof ip))throw Error(`Missing EXORA core`);for(let t of r)t.material instanceof ip&&t.material.name===`optic`&&wx(t.material),t.bind(o,new K),t.boundingSphere=new ro(new W(0,1,0),2.4),t.castShadow=t.receiveShadow=t.material!==c&&t.material!==l,e.add(t);let u=c.emissiveIntensity,d=l.emissiveIntensity,f=0;return{takes:s,update(e,n,r){f=(f+e*(n*.38+r*.845))%1,s.add(t.Rotor.quaternion.identity(),`rotor`,f),c.emissiveIntensity=u*(.08+.88*n+.21*r),l.emissiveIntensity=d*(.12+n*(.92+.1*Math.sin(f*Math.PI*2))+.2*r)}}}var Ex={walk:{id:`02_01`,markers:[72,136,205],support:.582,length:1.5495,data:[[-213,-193,-175,-149,-109,-78,-52,-18,9,33,61,87,105,121,147,172,185,196,203,205,209,215,219,218,217,218,216,214,211,202,199,196,181,166,158,145,129,117,102,72,41,13,-20,-54,-83,-110,-129,-143,-156,-170,-185,-205,-216,-219,-232,-248,-254,-252,-250,-257,-265,-264,-252,-234],[-79,-115,-139,-147,-150,-150,-145,-136,-124,-98,-69,-46,-22,4,27,48,64,63,53,41,28,19,20,29,36,39,41,38,30,19,2,-21,-42,-63,-81,-89,-91,-94,-91,-78,-56,-28,2,31,60,88,114,133,141,141,129,104,84,75,73,76,78,72,66,59,48,26,-5,-41],[1285,1290,1289,1251,1183,1098,1018,993,1008,1025,1040,1020,966,887,755,576,400,243,80,-80,-195,-298,-423,-542,-628,-693,-763,-843,-930,-1033,-1136,-1205,-1249,-1304,-1358,-1361,-1295,-1201,-1112,-1037,-1003,-1005,-1021,-1025,-983,-904,-816,-704,-558,-394,-226,-51,122,278,425,572,715,844,964,1069,1158,1241,1291,1293],[-467,-472,-510,-454,-251,-108,-49,32,71,97,187,289,331,338,367,382,360,368,376,339,342,388,401,380,392,441,456,472,483,461,489,547,518,449,424,398,366,349,293,181,101,27,-129,-293,-400,-482,-503,-456,-414,-389,-403,-451,-434,-393,-447,-522,-521,-480,-453,-458,-473,-491,-502,-487],[90,50,24,10,-9,-32,-37,-29,-9,27,74,126,175,225,258,251,242,251,245,213,193,190,175,152,132,117,87,38,-15,-62,-95,-122,-147,-169,-190,-202,-193,-173,-132,-73,-47,-62,-116,-201,-257,-271,-289,-304,-282,-237,-194,-166,-146,-108,-46,10,63,114,133,129,146,173,168,133],[-299,-313,-316,-328,-358,-396,-423,-417,-398,-380,-354,-320,-284,-233,-169,-116,-62,11,72,112,141,162,187,216,230,233,240,237,221,217,224,226,228,232,231,229,241,271,301,328,350,351,320,275,259,256,217,157,111,71,33,-1,-42,-78,-107,-134,-144,-155,-178,-195,-212,-236,-262,-282],[113,77,30,-28,-88,-147,-190,-208,-202,-173,-136,-111,-100,-87,-63,-49,-48,-41,-19,16,47,69,92,118,137,151,168,182,189,187,176,160,135,98,55,6,-52,-107,-146,-176,-182,-158,-133,-118,-103,-84,-70,-70,-76,-63,-44,-40,-20,7,26,49,80,108,122,135,145,151,156,144],[3207,3009,2814,2622,2413,2182,1945,1714,1492,1272,1061,858,654,456,266,71,-130,-321,-501,-678,-863,-1058,-1257,-1455,-1657,-1861,-2065,-2269,-2480,-2697,-2912,-3128,-3354,-3590,-3831,-4065,-4281,-4449,-4545,-4566,-4507,-4373,-4188,-3972,-3718,-3422,-3101,-2759,-2391,-1995,-1574,-1138,-675,-183,336,884,1429,1942,2411,2813,3123,3333,3420,3367],[131,71,30,16,18,17,17,20,17,16,17,14,10,9,9,10,11,10,7,3,1,1,0,0,2,8,15,25,38,53,74,107,158,226,308,404,520,660,812,966,1128,1298,1463,1615,1741,1827,1872,1867,1804,1693,1538,1347,1141,930,722,537,384,274,218,211,227,239,229,190],[3317,2791,2039,1386,964,689,485,375,339,329,297,231,171,123,62,6,0,-5,-70,-158,-242,-308,-345,-419,-556,-674,-758,-873,-1033,-1218,-1432,-1699,-2029,-2434,-2923,-3519,-4264,-5193,-6368,-7825,-9485,-11100,-12292,-12832,-12801,-12331,-11543,-10678,-9838,-8912,-7891,-6803,-5575,-4277,-3054,-1895,-715,501,1665,2609,3233,3575,3643,3539],[608,574,544,516,480,450,419,379,346,322,295,273,260,245,218,192,178,167,157,151,143,134,129,125,122,123,125,122,123,133,138,141,154,169,181,203,237,280,340,429,533,631,711,767,800,826,854,879,911,950,992,1039,1080,1109,1144,1179,1189,1157,1092,1010,914,811,718,650],[-405,-453,-491,-516,-537,-556,-583,-613,-634,-641,-635,-620,-604,-596,-600,-603,-599,-584,-562,-544,-536,-530,-520,-510,-500,-492,-487,-484,-479,-472,-468,-467,-460,-452,-448,-443,-434,-420,-390,-341,-288,-239,-191,-149,-113,-82,-60,-52,-55,-71,-91,-111,-144,-185,-216,-240,-260,-283,-303,-303,-290,-289,-311,-354],[-1029,-1018,-991,-962,-933,-899,-856,-805,-748,-688,-623,-555,-485,-404,-315,-223,-129,-37,41,105,175,263,352,432,502,569,634,697,763,828,884,930,968,988,992,986,963,921,857,786,729,677,623,572,522,465,395,317,230,133,35,-57,-151,-251,-348,-439,-524,-613,-699,-780,-858,-927,-977,-1013],[-3645,-3867,-4068,-4258,-4423,-4536,-4580,-4558,-4472,-4319,-4111,-3872,-3611,-3324,-3010,-2673,-2317,-1936,-1532,-1106,-653,-182,303,816,1344,1850,2319,2742,3092,3355,3536,3615,3577,3440,3241,3021,2807,2596,2367,2116,1869,1635,1401,1166,937,715,491,264,38,-173,-382,-611,-839,-1056,-1276,-1498,-1718,-1942,-2174,-2409,-2651,-2899,-3143,-3395],[267,337,425,536,660,803,955,1100,1250,1413,1571,1706,1810,1876,1897,1873,1804,1686,1536,1367,1179,984,796,626,474,351,272,229,212,213,210,189,152,99,47,22,18,14,11,9,5,0,2,4,3,5,8,9,10,13,13,6,0,0,7,14,18,22,30,47,74,109,148,201],[-2236,-2667,-3188,-3850,-4669,-5706,-6977,-8391,-9843,-11240,-12302,-12715,-12494,-11902,-11174,-10416,-9625,-8751,-7799,-6774,-5674,-4560,-3448,-2309,-1164,-60,983,1945,2722,3306,3796,4043,3911,3503,2845,2023,1304,790,464,314,252,206,173,153,123,79,33,12,0,-38,-70,-81,-81,-105,-186,-291,-388,-470,-564,-711,-909,-1154,-1465,-1835],[-52,-20,9,47,103,162,228,311,392,460,508,531,536,542,565,598,637,679,712,735,755,767,766,752,729,699,656,613,568,516,476,447,420,393,361,330,316,312,302,275,242,208,171,134,104,75,52,34,15,-2,-21,-46,-64,-72,-87,-105,-113,-108,-102,-110,-120,-117,-100,-78],[-613,-601,-592,-580,-558,-533,-496,-442,-387,-338,-288,-243,-212,-188,-161,-145,-150,-171,-204,-246,-286,-325,-367,-408,-441,-469,-495,-516,-532,-548,-560,-571,-584,-596,-607,-618,-622,-615,-611,-621,-638,-658,-681,-699,-704,-704,-706,-709,-714,-715,-715,-719,-717,-709,-706,-703,-692,-677,-663,-656,-652,-645,-635,-624],[411,372,332,297,266,238,216,200,187,181,185,193,198,196,177,144,102,47,-28,-116,-200,-278,-355,-427,-489,-542,-590,-631,-663,-685,-694,-688,-668,-634,-592,-544,-486,-415,-334,-256,-190,-135,-93,-57,-16,26,71,124,180,230,278,323,364,400,432,462,486,502,513,518,517,508,482,447]]},jog:{id:`02_03`,markers:[7,54,102],support:.32,length:2.39231,data:[[-95,-103,-96,-74,-49,-25,4,34,60,75,78,75,70,60,46,34,25,13,2,-4,-9,-11,-8,-2,4,13,21,29,44,57,68,80,84,71,51,30,5,-19,-41,-57,-54,-39,-28,-14,5,20,24,25,24,24,24,24,25,22,6,-19,-42,-63,-78,-88,-90,-81,-80,-87],[169,90,15,-74,-167,-260,-356,-443,-513,-563,-591,-598,-592,-568,-523,-458,-371,-272,-171,-68,43,159,273,368,436,481,506,513,509,489,447,377,284,176,55,-68,-187,-301,-399,-471,-520,-546,-543,-513,-462,-399,-319,-219,-106,8,122,237,348,441,509,554,583,601,603,582,535,469,381,273],[1078,998,911,813,669,464,219,-62,-380,-672,-895,-1072,-1218,-1305,-1332,-1322,-1279,-1207,-1118,-1019,-932,-875,-843,-838,-860,-892,-925,-955,-979,-988,-962,-903,-815,-694,-561,-407,-217,-2,189,298,361,437,539,642,724,783,821,853,873,860,836,842,864,885,923,974,1012,1035,1061,1097,1122,1120,1114,1114],[-661,-689,-627,-446,-265,-109,102,378,626,756,780,762,733,697,636,560,502,452,416,401,377,362,380,399,416,459,498,534,618,709,764,806,801,691,493,240,-2,-202,-424,-631,-699,-673,-658,-613,-503,-410,-371,-329,-290,-275,-277,-281,-254,-267,-366,-492,-600,-672,-716,-779,-781,-686,-646,-654],[-423,-366,-331,-281,-232,-216,-228,-257,-281,-284,-297,-320,-298,-217,-112,0,131,268,384,482,576,676,763,824,854,853,851,849,852,863,859,856,849,806,745,693,655,644,663,696,696,627,498,329,136,-62,-269,-483,-673,-819,-934,-1023,-1070,-1064,-1033,-1006,-988,-976,-945,-874,-784,-700,-615,-517],[-219,-263,-291,-312,-346,-393,-438,-479,-496,-471,-415,-367,-347,-331,-305,-279,-246,-214,-200,-199,-210,-225,-223,-207,-198,-204,-212,-210,-184,-137,-78,2,90,168,246,326,400,465,509,539,577,609,616,599,581,561,513,445,376,307,239,179,137,115,104,102,102,88,55,18,-21,-66,-115,-167],[-250,-241,-261,-290,-302,-283,-241,-186,-134,-90,-45,0,40,70,79,81,91,98,95,88,76,57,33,2,-38,-79,-117,-152,-184,-219,-237,-222,-201,-184,-145,-75,7,97,186,264,344,400,419,437,458,464,444,401,352,300,232,155,85,18,-40,-74,-94,-126,-172,-212,-231,-234,-249,-263],[1443,1259,1032,754,478,226,-28,-304,-587,-861,-1134,-1420,-1720,-2036,-2364,-2685,-2990,-3282,-3558,-3801,-4009,-4192,-4362,-4530,-4698,-4860,-5017,-5157,-5256,-5308,-5317,-5280,-5196,-5059,-4872,-4643,-4364,-4034,-3673,-3293,-2898,-2528,-2196,-1873,-1551,-1235,-929,-634,-335,-31,263,548,834,1124,1410,1684,1914,2070,2154,2179,2134,2020,1850,1644],[283,188,112,52,19,9,9,8,5,0,0,8,20,43,86,155,257,385,529,681,834,987,1147,1312,1483,1664,1848,2027,2198,2358,2506,2644,2774,2894,3008,3128,3252,3365,3456,3519,3555,3566,3544,3481,3378,3237,3067,2885,2694,2493,2286,2077,1879,1688,1501,1333,1190,1072,975,879,777,673,548,408],[2414,1998,1600,1241,969,734,518,336,158,0,-106,-227,-409,-655,-979,-1402,-1948,-2656,-3565,-4635,-5788,-6963,-8064,-8981,-9644,-10060,-10351,-10665,-11065,-11517,-11953,-12355,-12769,-13216,-13615,-13886,-14087,-14271,-14315,-14148,-13793,-13242,-12581,-11860,-11011,-10016,-8948,-7891,-6829,-5716,-4577,-3452,-2361,-1303,-296,653,1492,2141,2674,3105,3302,3284,3148,2845],[91,71,32,-19,-70,-114,-155,-188,-214,-231,-237,-239,-241,-235,-221,-202,-177,-143,-108,-69,-20,33,83,130,170,202,235,273,314,364,421,480,544,606,666,734,798,845,878,892,878,850,825,802,773,741,712,679,641,595,542,488,430,373,325,282,247,219,193,164,132,98,84,90],[-724,-721,-725,-739,-759,-792,-824,-828,-805,-772,-746,-732,-726,-727,-736,-747,-752,-745,-726,-695,-649,-595,-549,-516,-495,-479,-464,-447,-431,-413,-397,-385,-361,-317,-266,-213,-157,-101,-45,-7,-14,-61,-126,-211,-325,-451,-567,-666,-744,-798,-829,-839,-840,-831,-809,-784,-759,-735,-720,-713,-711,-716,-720,-723],[-1114,-1001,-869,-714,-530,-312,-60,225,527,824,1101,1346,1556,1734,1884,2003,2084,2118,2116,2092,2040,1960,1872,1780,1679,1570,1456,1332,1195,1051,899,742,583,422,254,77,-98,-268,-436,-599,-746,-874,-985,-1085,-1173,-1248,-1315,-1378,-1431,-1473,-1510,-1540,-1561,-1572,-1578,-1576,-1565,-1546,-1519,-1485,-1442,-1384,-1312,-1220],[-5540,-5424,-5321,-5179,-4964,-4681,-4351,-3994,-3621,-3249,-2896,-2571,-2269,-1984,-1718,-1466,-1208,-939,-668,-397,-127,151,443,736,1010,1260,1461,1585,1626,1587,1479,1312,1085,807,512,218,-77,-380,-698,-1029,-1358,-1697,-2057,-2424,-2790,-3151,-3502,-3839,-4148,-4416,-4647,-4849,-5037,-5226,-5410,-5574,-5708,-5817,-5900,-5946,-5948,-5900,-5812,-5686],[3058,3244,3461,3678,3884,4068,4214,4322,4393,4427,4427,4392,4313,4186,4016,3811,3586,3348,3089,2811,2526,2242,1971,1718,1485,1280,1111,972,854,751,653,543,425,312,216,153,120,92,70,53,28,4,0,14,47,107,204,330,472,616,760,908,1067,1245,1441,1640,1834,2022,2204,2372,2524,2657,2790,2919],[-12569,-13027,-13430,-13770,-14138,-14499,-14715,-14782,-14694,-14369,-13881,-13308,-12621,-11830,-11007,-10159,-9144,-7988,-6855,-5706,-4517,-3364,-2259,-1177,-101,924,1821,2538,3034,3278,3288,3091,2728,2266,1764,1275,867,602,443,310,172,0,-228,-515,-883,-1383,-2051,-2866,-3844,-5001,-6248,-7445,-8414,-9025,-9337,-9515,-9701,-9950,-10234,-10527,-10873,-11312,-11753,-12145],[550,583,634,704,765,821,887,953,1004,1037,1058,1070,1071,1060,1033,996,961,925,877,822,764,704,646,587,531,476,418,365,319,272,226,189,155,115,64,3,-54,-93,-115,-122,-112,-94,-75,-50,-20,-1,9,27,52,83,121,167,222,266,283,285,286,294,312,339,377,428,472,511],[-313,-272,-234,-174,-102,-33,33,101,162,199,204,177,116,16,-117,-262,-402,-532,-637,-706,-752,-776,-781,-779,-777,-776,-778,-786,-801,-822,-840,-849,-861,-880,-903,-940,-994,-1045,-1074,-1078,-1059,-1029,-1004,-984,-974,-975,-980,-980,-969,-941,-903,-862,-823,-798,-789,-786,-777,-758,-723,-672,-611,-539,-464,-384],[555,412,267,127,-3,-123,-247,-384,-525,-661,-789,-912,-1028,-1122,-1200,-1273,-1342,-1397,-1440,-1473,-1497,-1511,-1519,-1519,-1509,-1486,-1450,-1404,-1346,-1277,-1197,-1106,-999,-874,-731,-563,-362,-122,148,428,692,924,1122,1287,1422,1530,1614,1675,1713,1729,1722,1696,1666,1639,1602,1548,1480,1396,1298,1186,1065,943,817,689]]},run:{id:`09_05`,markers:[39,84,129],support:.276,length:3.02285,data:[[-184,-153,-116,-80,-48,-12,32,73,98,111,122,138,154,164,165,157,144,130,117,102,88,83,88,93,97,105,120,136,146,149,150,146,130,103,75,48,20,-4,-27,-47,-61,-69,-75,-86,-98,-103,-99,-91,-84,-79,-73,-70,-74,-77,-86,-109,-131,-155,-179,-192,-205,-211,-204,-199],[177,86,-12,-116,-217,-313,-397,-459,-502,-537,-561,-558,-529,-483,-421,-345,-261,-175,-82,20,112,181,243,301,346,379,397,400,386,352,299,229,145,52,-40,-126,-203,-271,-330,-378,-409,-413,-386,-342,-286,-216,-139,-61,12,86,164,239,307,367,418,461,488,495,490,478,450,404,342,265],[-311,-474,-645,-843,-1027,-1137,-1164,-1159,-1128,-1028,-930,-904,-888,-807,-648,-458,-265,-54,53,-109,-280,-170,0,83,159,217,230,203,181,263,411,492,564,677,787,934,1087,1079,958,867,745,537,335,244,263,341,441,510,436,279,239,283,311,284,236,220,156,-5,-125,-113,-73,-76,-107,-178],[-730,-557,-384,-242,-115,59,325,578,698,731,765,821,883,939,989,1013,998,962,917,855,792,776,803,836,869,930,1031,1135,1197,1192,1120,993,797,544,299,114,-39,-223,-461,-658,-726,-732,-761,-838,-923,-956,-949,-933,-922,-900,-837,-775,-754,-758,-799,-877,-945,-1008,-1068,-1102,-1121,-1071,-949,-847],[-1387,-1330,-1277,-1230,-1203,-1181,-1143,-1087,-1010,-891,-716,-488,-234,26,283,506,688,862,1023,1166,1305,1428,1523,1601,1665,1707,1725,1729,1734,1747,1751,1738,1714,1677,1611,1518,1419,1340,1276,1196,1077,915,704,453,182,-94,-363,-619,-847,-1042,-1209,-1361,-1495,-1597,-1711,-1861,-1952,-1949,-1893,-1800,-1701,-1621,-1539,-1455],[-245,-287,-303,-307,-313,-324,-333,-336,-334,-340,-370,-415,-448,-449,-428,-406,-396,-385,-363,-333,-295,-251,-212,-181,-161,-154,-140,-103,-54,4,77,147,199,243,278,302,326,356,388,408,415,434,472,506,524,529,523,507,479,439,395,347,301,249,172,92,42,7,-17,-24,-43,-85,-137,-190],[-234,-305,-343,-320,-254,-180,-109,-47,-9,20,53,87,131,178,215,237,250,256,209,46,-135,-195,-185,-163,-123,-82,-54,-51,-83,-107,-99,-106,-148,-202,-233,-232,-210,-153,-61,22,72,102,133,170,206,223,222,222,241,241,188,126,91,69,56,59,86,128,143,110,56,0,-71,-154],[2195,1833,1418,1003,619,256,-91,-435,-802,-1201,-1623,-2035,-2425,-2805,-3181,-3549,-3898,-4219,-4530,-4866,-5192,-5454,-5678,-5908,-6141,-6350,-6519,-6653,-6748,-6777,-6725,-6619,-6477,-6291,-6061,-5788,-5463,-5082,-4675,-4279,-3916,-3584,-3264,-2934,-2606,-2290,-1969,-1628,-1252,-860,-476,-80,339,771,1203,1618,2010,2367,2633,2777,2825,2794,2674,2474],[242,140,65,17,0,4,25,51,72,92,129,192,277,382,508,652,805,953,1095,1251,1416,1590,1790,2015,2258,2520,2791,3064,3340,3605,3845,4068,4278,4464,4619,4747,4833,4859,4836,4781,4691,4565,4403,4204,3975,3723,3453,3170,2874,2575,2289,2015,1759,1529,1328,1159,1025,922,843,773,698,611,503,371],[977,748,795,853,738,496,227,0,-195,-450,-742,-1020,-1379,-1886,-2521,-3234,-4016,-4928,-6008,-7180,-8411,-9689,-10812,-11605,-12106,-12481,-12922,-13573,-14431,-15378,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-15568,-14498,-13371,-12074,-10703,-9312,-7922,-6562,-5215,-3880,-2625,-1539,-648,130,906,1615,2013,2049,1839,1433],[603,514,411,331,276,217,143,88,73,68,56,43,41,56,89,143,216,300,395,508,609,681,737,781,802,805,806,803,796,792,788,782,782,790,801,809,818,834,855,871,873,864,854,852,856,856,845,827,813,805,790,772,763,757,760,779,800,824,838,819,786,741,692,656],[-183,-196,-219,-246,-272,-296,-317,-331,-340,-357,-379,-397,-414,-429,-438,-435,-424,-406,-375,-319,-249,-187,-144,-122,-135,-184,-239,-283,-317,-348,-379,-394,-380,-335,-265,-181,-91,2,102,187,224,218,199,183,159,112,51,-9,-58,-93,-123,-144,-155,-173,-186,-186,-181,-163,-151,-167,-176,-176,-181,-180],[-1002,-901,-779,-636,-466,-270,-66,137,338,538,734,903,1019,1102,1184,1261,1323,1368,1396,1404,1401,1395,1388,1374,1345,1299,1238,1162,1071,968,858,748,637,523,408,289,160,16,-140,-289,-420,-534,-634,-718,-786,-845,-898,-946,-994,-1045,-1091,-1130,-1167,-1203,-1232,-1249,-1257,-1258,-1247,-1225,-1198,-1165,-1125,-1074],[-6474,-6278,-6027,-5720,-5359,-4972,-4584,-4194,-3809,-3429,-3064,-2726,-2413,-2135,-1856,-1547,-1215,-860,-499,-173,158,565,1030,1500,1936,2303,2583,2762,2831,2814,2722,2543,2281,1936,1523,1089,663,245,-162,-581,-1029,-1480,-1910,-2317,-2717,-3118,-3493,-3824,-4117,-4399,-4684,-4964,-5225,-5463,-5687,-5910,-6123,-6310,-6461,-6581,-6660,-6688,-6668,-6602],[4280,4519,4735,4914,5045,5126,5160,5144,5078,4960,4799,4608,4391,4154,3890,3597,3285,2963,2639,2328,2028,1740,1480,1259,1076,926,805,705,615,528,433,323,210,115,46,9,0,4,13,22,35,74,147,242,357,494,643,792,940,1091,1243,1396,1558,1733,1931,2145,2358,2574,2802,3038,3281,3523,3769,4026],[-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-16e3,-15670,-14573,-13489,-12282,-10917,-9667,-8537,-7319,-6027,-4793,-3693,-2719,-1820,-953,-145,526,998,1207,1143,878,589,457,451,439,374,269,151,0,-216,-495,-859,-1330,-1892,-2534,-3277,-4169,-5238,-6387,-7472,-8497,-9578,-10623,-11379,-11834,-12177,-12577,-13123,-13817,-14630,-15507,-16e3,-16e3],[676,679,680,684,693,718,761,800,817,822,825,828,830,829,821,806,787,769,754,748,750,760,776,789,795,803,813,821,814,788,750,696,618,525,439,362,292,235,196,170,155,141,127,112,103,113,143,187,230,273,329,387,441,501,548,568,573,559,557,591,618,637,657,668],[-418,-358,-263,-145,-14,137,314,478,581,622,626,606,561,483,375,249,123,12,-77,-150,-201,-227,-240,-247,-244,-229,-210,-195,-187,-177,-164,-158,-160,-168,-183,-208,-248,-302,-358,-406,-444,-475,-499,-514,-517,-504,-477,-443,-413,-387,-348,-298,-238,-169,-119,-101,-113,-172,-254,-318,-371,-411,-432,-438],[499,388,269,152,12,-145,-292,-429,-555,-663,-754,-830,-893,-946,-992,-1036,-1081,-1129,-1176,-1217,-1250,-1278,-1301,-1309,-1298,-1276,-1246,-1202,-1136,-1051,-953,-835,-700,-556,-396,-214,-13,195,404,608,790,948,1075,1165,1225,1268,1299,1316,1313,1299,1280,1258,1234,1208,1174,1125,1065,1001,939,874,800,727,656,584]]},reverse:{id:`09_12`,markers:[1547,1612,1679],support:.55,length:1.36253,data:[[213,241,260,272,285,298,306,312,320,321,309,296,287,274,261,247,229,216,208,201,187,167,148,123,93,64,34,6,-24,-64,-107,-155,-204,-247,-280,-301,-304,-297,-293,-294,-296,-302,-305,-303,-299,-290,-280,-275,-263,-244,-230,-218,-200,-177,-149,-119,-92,-54,-11,24,58,99,140,177],[-126,-118,-103,-84,-61,-38,-21,-13,-2,13,24,30,34,36,40,51,72,87,90,88,81,71,60,46,26,3,-28,-64,-99,-129,-149,-160,-170,-173,-161,-135,-100,-61,-25,4,28,48,68,83,88,92,102,115,124,128,129,127,121,110,93,73,49,22,-7,-39,-70,-91,-108,-122],[-644,-675,-669,-652,-650,-648,-625,-604,-620,-638,-614,-587,-575,-545,-501,-454,-401,-359,-339,-322,-258,-148,-10,156,285,344,395,468,541,604,649,680,712,759,806,786,675,529,407,317,258,269,342,394,417,448,486,526,511,430,372,338,284,213,118,1,-102,-203,-310,-385,-431,-470,-512,-576],[783,800,757,705,666,629,589,563,560,539,462,386,338,288,260,225,186,192,222,262,260,220,199,162,98,34,-28,-72,-131,-267,-450,-672,-875,-971,-976,-917,-795,-660,-593,-568,-538,-508,-448,-377,-321,-268,-240,-252,-261,-242,-232,-229,-205,-181,-145,-101,-73,10,114,170,253,405,564,693],[144,103,51,14,-10,-43,-85,-132,-182,-233,-288,-345,-394,-435,-464,-504,-556,-595,-618,-618,-599,-581,-567,-549,-514,-458,-426,-420,-365,-279,-222,-167,-87,1,99,207,295,348,370,381,391,381,346,321,315,313,322,330,335,345,360,391,432,458,466,478,482,455,409,365,330,288,230,178],[-127,-200,-262,-302,-323,-342,-360,-374,-381,-380,-384,-395,-408,-420,-424,-436,-465,-493,-518,-535,-536,-528,-513,-490,-457,-403,-350,-301,-221,-125,-37,60,163,248,309,351,379,399,420,438,448,454,454,457,462,462,465,473,476,480,486,487,482,458,428,399,357,301,250,207,161,101,27,-49],[49,90,107,117,120,108,79,51,26,-13,-65,-109,-134,-167,-204,-201,-182,-197,-214,-220,-240,-257,-258,-250,-221,-172,-107,-35,31,116,228,324,387,428,444,456,473,471,447,414,380,340,290,234,191,153,97,34,-13,-60,-118,-179,-231,-270,-310,-348,-373,-369,-338,-299,-248,-177,-93,-14],[3186,3003,2841,2679,2501,2324,2158,1986,1810,1649,1501,1338,1163,1001,849,678,484,290,95,-106,-298,-491,-695,-904,-1122,-1353,-1597,-1846,-2087,-2309,-2511,-2697,-2859,-2972,-3019,-2996,-2890,-2689,-2411,-2094,-1764,-1401,-1001,-582,-158,260,674,1079,1458,1813,2152,2474,2776,3058,3316,3541,3732,3873,3947,3955,3891,3764,3592,3392],[422,351,295,252,216,188,165,143,126,112,94,74,55,34,16,7,9,11,6,3,1,0,5,7,7,9,9,10,10,5,6,17,38,73,116,161,199,229,257,297,358,437,538,655,777,909,1047,1180,1304,1412,1497,1554,1586,1593,1568,1507,1414,1297,1157,1e3,845,715,604,506],[-2240,-1870,-1554,-1309,-1114,-944,-801,-679,-574,-479,-378,-264,-175,-127,-76,0,80,127,135,140,150,150,123,83,71,93,130,209,417,855,1474,2123,2767,3306,3522,3406,3077,2655,2194,1587,792,-51,-841,-1616,-2397,-3190,-4044,-4921,-5766,-6567,-7272,-7833,-8234,-8511,-8696,-8744,-8582,-8036,-7036,-5834,-4746,-3880,-3210,-2676],[494,462,457,453,441,426,412,397,380,372,378,386,391,401,413,430,458,482,499,511,530,556,581,611,646,684,724,764,810,862,912,979,1056,1120,1172,1210,1230,1236,1235,1221,1192,1163,1139,1121,1111,1102,1099,1106,1114,1120,1132,1146,1155,1160,1159,1155,1151,1132,1094,1038,949,827,695,576],[-449,-457,-456,-455,-462,-474,-486,-503,-520,-529,-527,-526,-527,-521,-515,-511,-497,-480,-467,-458,-452,-449,-449,-446,-437,-422,-410,-407,-405,-390,-360,-317,-276,-247,-226,-212,-205,-203,-192,-164,-128,-92,-63,-33,-4,18,41,69,91,106,116,116,98,62,17,-34,-87,-147,-207,-254,-297,-344,-389,-426],[623,602,580,550,505,445,377,312,250,182,114,51,-10,-64,-103,-117,-119,-119,-108,-88,-67,-61,-75,-108,-162,-228,-299,-364,-420,-478,-533,-577,-616,-647,-665,-670,-659,-627,-575,-510,-443,-382,-323,-255,-184,-123,-67,-7,54,107,158,206,251,295,335,378,428,476,520,559,595,624,639,638],[-3072,-3138,-3135,-3071,-2958,-2779,-2521,-2207,-1867,-1503,-1101,-681,-266,148,553,938,1311,1662,1978,2271,2558,2819,3045,3246,3418,3555,3660,3714,3694,3604,3452,3266,3081,2890,2698,2505,2304,2108,1919,1730,1541,1357,1178,1006,828,642,464,288,101,-90,-275,-457,-647,-845,-1046,-1246,-1448,-1662,-1884,-2100,-2318,-2542,-2755,-2939],[35,65,94,118,143,170,194,225,281,368,474,596,734,881,1027,1168,1300,1409,1488,1535,1552,1537,1489,1413,1313,1190,1053,908,762,629,510,410,322,237,169,124,100,94,100,106,108,110,109,106,98,88,80,76,72,63,57,53,49,47,43,37,32,24,15,7,0,2,7,15],[3539,3994,4049,3853,3493,2992,2321,1511,636,-253,-1075,-1858,-2690,-3536,-4374,-5196,-5942,-6554,-7146,-7775,-8276,-8683,-9068,-9350,-9418,-9120,-8208,-6710,-5178,-3956,-3036,-2366,-1811,-1321,-935,-661,-489,-407,-376,-355,-327,-290,-250,-206,-154,-102,-53,0,58,105,142,176,198,204,212,227,248,277,341,518,871,1396,2032,2778],[1512,1539,1551,1562,1590,1617,1615,1596,1578,1560,1538,1521,1511,1501,1498,1499,1498,1510,1531,1556,1575,1588,1598,1598,1581,1552,1516,1465,1365,1219,1067,933,840,805,806,814,819,821,821,827,841,854,868,881,890,907,927,945,967,995,1019,1042,1077,1117,1153,1180,1200,1227,1254,1269,1287,1335,1405,1468],[209,223,228,231,245,275,313,355,402,447,485,520,553,579,600,611,609,604,595,580,551,511,468,419,361,296,232,178,122,56,-10,-66,-104,-120,-124,-128,-138,-154,-173,-188,-196,-201,-203,-208,-212,-207,-193,-170,-145,-122,-102,-86,-67,-48,-31,-17,-6,8,23,36,54,88,137,181],[-370,-466,-559,-630,-680,-717,-743,-771,-813,-855,-880,-885,-882,-875,-857,-824,-778,-716,-638,-551,-459,-357,-252,-154,-56,52,161,267,365,451,522,580,630,673,708,738,764,779,773,749,710,662,615,570,528,492,460,434,412,397,387,383,380,368,347,319,277,214,144,69,-15,-108,-201,-286]]},lateral:{id:`09_12`,markers:[974,1035,1096],support:.519,length:1.33016,data:[[382,440,416,343,289,247,203,170,150,121,78,1,-83,-123,-171,-200,-214,-286,-338,-349,-368,-378,-394,-412,-377,-313,-272,-236,-184,-131,-85,-46,-9,27,60,82,87,82,77,68,58,57,60,54,27,-21,-58,-51,-14,-1,-4,8,25,33,32,38,60,82,103,136,185,237,281,320],[-107,-127,-123,-96,-73,-66,-61,-50,-41,-30,-19,6,36,45,52,51,45,66,73,53,40,25,8,-11,-41,-76,-105,-133,-162,-181,-190,-189,-180,-167,-152,-133,-108,-77,-43,-6,32,63,92,119,137,154,170,181,185,192,197,195,185,171,154,130,101,68,32,-7,-49,-79,-87,-91],[-141,-151,-206,-307,-405,-476,-537,-582,-576,-532,-475,-453,-438,-374,-320,-241,-157,-161,-154,-83,-8,65,131,190,283,385,434,454,478,494,489,471,452,436,416,374,305,225,156,107,76,64,59,60,37,-21,-50,-24,14,13,13,49,66,54,45,49,61,61,46,22,-14,-51,-81,-116],[230,800,879,638,575,593,585,700,926,1070,1109,856,519,494,443,521,647,354,201,301,262,176,-26,-299,-235,27,82,-4,-77,-147,-244,-338,-385,-382,-329,-260,-272,-369,-464,-501,-497,-488,-456,-442,-585,-853,-1056,-973,-640,-397,-325,-314,-238,-151,-222,-288,-208,-113,-106,-83,-10,6,-83,-132],[737,643,542,416,277,157,48,-62,-221,-378,-493,-603,-640,-506,-293,-237,-333,-369,-354,-391,-458,-490,-461,-431,-443,-436,-399,-345,-283,-246,-233,-212,-161,-88,-28,10,48,71,79,67,25,-27,-77,-117,-136,-145,-132,-125,-97,1,96,168,237,310,391,485,589,665,696,711,732,743,746,762],[-229,-223,-187,-178,-204,-213,-196,-193,-238,-313,-404,-491,-541,-521,-443,-410,-459,-508,-527,-539,-554,-540,-468,-379,-315,-247,-158,-45,82,205,316,412,509,606,690,770,835,866,869,846,805,745,662,566,463,370,290,218,144,67,2,-62,-113,-127,-120,-102,-88,-93,-105,-111,-122,-159,-197,-215],[43,-60,-122,-142,-156,-162,-174,-202,-240,-262,-268,-252,-228,-233,-233,-238,-229,-149,-82,-66,-49,-28,13,61,55,17,12,34,66,102,125,133,144,163,166,145,117,96,85,78,68,53,27,11,44,111,151,123,52,15,29,50,51,65,109,140,137,125,124,117,91,68,72,89],[2455,2176,1992,1864,1696,1541,1403,1225,1025,852,700,579,459,288,122,-60,-249,-383,-539,-722,-919,-1134,-1326,-1521,-1761,-2021,-2271,-2519,-2776,-3024,-3241,-3431,-3591,-3682,-3684,-3603,-3428,-3166,-2862,-2546,-2207,-1847,-1488,-1124,-728,-303,102,454,762,1076,1401,1702,1976,2232,2478,2692,2868,3025,3151,3211,3179,3064,2901,2707],[174,145,111,83,66,36,7,0,7,14,20,20,18,27,26,30,42,41,41,41,41,52,56,47,49,57,60,63,68,82,101,132,175,209,228,238,240,237,247,285,344,414,501,603,704,803,905,1007,1103,1185,1252,1300,1327,1331,1304,1248,1168,1065,935,787,623,465,335,234],[-3127,-2094,-1448,-1086,-644,-341,-141,100,198,163,167,214,164,42,0,-13,-127,-168,-110,-127,-56,119,173,177,199,199,168,133,158,-11,-526,-999,-936,-16,1429,2848,4121,5073,5408,5122,4526,3741,2761,1846,1059,257,-442,-931,-1318,-1691,-2034,-2387,-2780,-3190,-3620,-4058,-4471,-4867,-5352,-5796,-5926,-5628,-4967,-4123],[2455,2176,1992,1864,1696,1541,1403,1225,1025,852,700,579,459,288,122,-60,-249,-383,-539,-722,-919,-1134,-1326,-1521,-1761,-2021,-2271,-2519,-2776,-3024,-3241,-3431,-3591,-3682,-3684,-3603,-3428,-3166,-2862,-2546,-2207,-1847,-1488,-1124,-728,-303,102,454,762,1076,1401,1702,1976,2232,2478,2692,2868,3025,3151,3211,3179,3064,2901,2707],[-538,-665,-744,-800,-870,-924,-972,-1043,-1124,-1191,-1261,-1330,-1398,-1486,-1558,-1627,-1709,-1774,-1847,-1925,-2007,-2115,-2231,-2333,-2412,-2471,-2530,-2599,-2660,-2705,-2741,-2773,-2800,-2814,-2822,-2842,-2878,-2918,-2951,-2974,-2983,-2982,-2970,-2949,-2910,-2842,-2750,-2647,-2533,-2391,-2226,-2057,-1884,-1699,-1501,-1298,-1094,-880,-671,-496,-384,-343,-362,-426],[149,201,251,297,341,381,411,431,449,468,483,493,498,489,467,442,415,382,344,307,269,230,194,157,114,68,18,-40,-104,-169,-231,-288,-344,-400,-448,-486,-516,-533,-533,-520,-502,-476,-440,-408,-382,-350,-318,-287,-245,-211,-195,-171,-145,-125,-99,-78,-67,-47,-7,39,77,94,95,110],[-3843,-3976,-3961,-3815,-3606,-3352,-3076,-2784,-2466,-2104,-1704,-1242,-769,-364,48,417,743,1137,1495,1780,2050,2293,2529,2753,2900,2992,3077,3129,3119,3054,2948,2804,2625,2421,2200,1978,1771,1581,1393,1209,1031,841,639,440,275,147,-1,-218,-481,-712,-925,-1177,-1440,-1683,-1906,-2129,-2357,-2569,-2761,-2956,-3153,-3343,-3523,-3681],[94,60,48,52,34,24,63,132,215,325,443,587,750,885,1031,1151,1234,1347,1423,1447,1467,1456,1423,1384,1303,1190,1078,954,820,696,586,490,409,339,278,227,194,175,161,151,142,130,118,104,89,80,74,58,35,24,22,20,17,16,22,25,19,11,7,4,0,12,53,96],[5500,5500,5500,5500,5500,5500,5500,5500,5500,4222,2445,796,-359,-950,-1221,-1334,-1357,-1199,-915,-616,-348,-222,-264,-364,-444,-414,-140,255,438,293,-84,-483,-664,-618,-479,-280,-54,92,161,155,-70,-395,-384,-191,-175,-112,0,108,286,429,594,654,344,-100,-325,-371,-357,-308,22,1072,2797,4726,5500,5500],[3843,3976,3961,3815,3606,3352,3076,2784,2466,2104,1704,1242,769,364,-48,-417,-743,-1137,-1495,-1780,-2050,-2293,-2529,-2753,-2900,-2992,-3077,-3129,-3119,-3054,-2948,-2804,-2625,-2421,-2200,-1978,-1771,-1581,-1393,-1209,-1031,-841,-639,-440,-275,-147,1,218,481,712,925,1177,1440,1683,1906,2129,2357,2569,2761,2956,3153,3343,3523,3681],[1594,1633,1622,1544,1537,1672,1821,1921,2009,2069,2081,2011,1907,1831,1728,1629,1513,1291,1072,898,710,511,284,49,-126,-267,-440,-612,-729,-789,-806,-786,-726,-629,-511,-400,-319,-259,-200,-139,-76,6,99,175,199,168,162,267,456,614,718,830,963,1087,1182,1270,1371,1463,1529,1587,1638,1657,1633,1593],[-782,-774,-754,-729,-695,-655,-608,-555,-503,-445,-371,-289,-227,-185,-130,-61,6,59,100,146,198,248,294,333,371,408,440,474,506,538,574,604,617,619,617,606,592,570,530,480,433,383,325,270,222,176,133,99,74,60,44,16,-13,-39,-79,-141,-222,-313,-406,-495,-576,-649,-711,-759]]}},e5=[[-6,-1,6,12,18,23,26,28,29,29,27],[40,53,61,65,65,59,48,34,20,12,10],[-31,-41,-46,-44,-39,-30,-16,-3,9,16,14]],t5=[[-6,-1,6,12,18.5,23.5,27,29,30,29,27],[40,53,61,64,61,54,44,32,22.5,18.5,17.5],[-31,-41,-46,-41,-32,-20,-8,1,8,12.5,10]],n5=[[-14,-16,-13,-3,10,24,34,39,38,33,25],[33,36,48,66,88,101,94,76,51,32,23],[-33,-42,-50,-61,-69,-68,-51,-30,-8,8,9]],r5=[[-13,-21,-20,-9,7,26,43,49,46,37,25],[30,26,40,69,99,116,113,94,67,36,21],[-36,-48,-59,-68,-76,-73,-55,-32,-11,7,5]],i5=[[-16,-24,-22,-9,14,37,55,62,56,42,26],[28,24,38,70,108,126,126,109,81,48,21],[-40,-49,-64,-73,-78,-75,-55,-35,-14,-6,-4]];function a5(e,t){return e*t<=0?0:2*e*t/(e+t)}function o5(e,t){let n=t*10,r=Math.min(9,Math.floor(n)),i=n-r,a=e[r],o=e[r+1],s=o-a,c=r?a5(a-e[r-1],s):s,l=r<9?a5(s,e[r+2]-o):s;return a+i*(c+i*(3*s-2*c-l+i*(c+l-2*s)))}function s5(e,t,n,r,i,a=0){let o=o5(e5[e],t),s=o5(n5[e],t),c=o5(r5[e],t),l=s+(c+(o5(i5[e],t)-c)*i-s)*r;return(l+((a>0?o+(o5(t5[e],t)-o)*a:o)-l)*n)*(Math.PI/180)}var{clamp:c5,damp:l5,lerp:u5,smoothstep:d5}=un,{abs:f5,min:p5,max:m5,cos:h5,sin:g5}=Math,_5=2*Math.PI;function v5(e,t,n){let r=e.data[t],i=(n+1)*64,a=Math.floor(i);return 1e-4*u5(r[a&63],r[a+1&63],i-a)}var y5=class{phase=.34;speed=0;lastSpeed=0;frequency=0;walk=1;settled=0;sprint=0;power=0;reverse=0;lateral=0;mirror=0;lastSide=0;lastReverse=0;length=1.54;support=.58;lead=.33;sway=0;rise=0;pelvis=0;tilt=0;twist=0;roll=0;pitch=0;impulse=0;sideStep=0;run=0;braking=0;inclineL=0;inclineR=0;bankL=0;bankR=0;reportGround(e,t,n,r){let i=Math.tan(n),a=g5(r),o=h5(r),s=Math.atan2(o*g5(t)+a*i,h5(t)),c=Math.atan2(o*i-a*g5(t),h5(t));e<0?(this.inclineL=s,this.bankL=c):(this.inclineR=s,this.bankR=c)}heightAt(e){return 1.095+e*this.rise}advance(e,t,n,r,i){let a=this.speed,o=i?p5(t,8.5):0,s=22*e,c=-Math.expm1(-s);this.speed=a+(this.lastSpeed-a)*c+(o-this.lastSpeed)*(s>1e-6?1-c/s:0),this.lastSpeed=o,this.braking=l5(this.braking,c5((o-a)*.34,-1,1),10,e),this.impulse=i?this.braking:0;let l=this.speed,u=d5(f5(r),.16,.96);this.lateral=l5(this.lateral,(u+this.lastSide)*.5,17,e),f5(r)>.2&&(this.mirror=l5(this.mirror,+(r<0),23,e));let d=d5(-n,.08,.81);this.reverse=l5(this.reverse,(d+this.lastReverse)*.5,14,e),this.lastSide=u,this.lastReverse=d,this.sideStep=this.lateral,this.walk=l5(this.walk,1-d5(l,1.82,2.95),25,e);let f=i&&n>.8&&o>1.16&&o<1.83&&f5(o-l)<.42;(f||this.settled>0)&&(this.settled=l5(this.settled,+!!f,f?30:22,e),this.settled<1e-5&&(this.settled=0)),this.sprint=l5(this.sprint,d5(l,2.98,4.56),25,e),this.power=l5(this.power,d5(l,4.3,8.5),25,e),this.run=(1-this.walk)*(1-this.lateral*.65)*(1-this.reverse*.6);let p=this.lateral+(1-this.lateral)*this.reverse,m=c5((this.inclineL+this.inclineR)*.5,-.31,.31)*(1-p),h=f5(m),g=.68+.5333*p5(1.65,l)+.514*c5(l-1.65,0,1.35)+.46*c5(l-3,0,1.3)+.34*m5(0,l-4.3);this.length=u5(g,1.28+c5((l-1.6)*.327,0,1.17),p)*(1-.28*h);let _=u5(u5(u5(.763,.849,this.sprint)+.044*this.power,.887,this.walk)-.26*h,.71,this.reverse),v=d5(f5(r),.14,.76),y=u5(_,(.14+.129*this.lateral)/m5(.62,f5(r)),v),b=i&&o>.04?p5(2.45,o/this.length):0,x=(b+this.frequency)*e*.5;this.frequency=b;let S=p5(.598,y/this.length);this.support+=c5(S-this.support,-e*2.75,l<.22?e*1.6:x*.3);let C=this.settled*(1-d5(m,.04,.18)),w=u5(u5(.281,.306,this.sprint)-.013*this.power,.383-.013*C,this.walk);this.lead=u5(u5(w,.347,this.reverse),y*.5,v),this.lead=p5(this.lead,this.length*this.support*.5)+m*(m<0?.53:.33),i&&(this.phase=(this.phase+x)%1);let T=this.phase*_5,E=C>0?.014*C*h5(T+.16)**8:0,D=1.067-.017*h5(2*(T-.36))+.004*h5(4*T)-E,O=u5(u5(.992,1.009,this.sprint)+.02*this.power+(u5(.047,.038,this.sprint)-.003*this.power)*(1-h5(2*(T-_5*this.support*.48))),D,this.walk),k=1-p;this.rise=u5(1.043+this.body(1)*.8,O,k)-1.095-.058*h-.055*m5(0,-m)*this.walk,this.sway=u5(this.body(0),g5(T-.15)*u5(.009,.038,this.walk),.65*k);let A=h5(T+.24);this.pelvis=u5(this.body(2),A*(.092+.046*this.power),.64*k),this.tilt=u5(this.body(3),.055*g5(T-.32),.54*k)+.225*(this.bankL+this.bankR),this.twist=u5(this.body(4),-(.068+.049*this.run)*h5(T-.22),.65*k),this.roll=this.body(5),this.pitch=this.body(6)}body(e){let t=this.phase,n=v5(Ex.walk,e,t),r=v5(Ex.jog,e,t),i=v5(Ex.run,e,t),a=v5(Ex.reverse,e,t),o=e!==1&&e!==6,s=u5(v5(Ex.lateral,e,t),v5(Ex.lateral,e,t+.5)*(o?-1:1),this.mirror);return u5(u5(u5(u5(r,i,this.sprint),n,this.walk),a,this.reverse),s,this.lateral)}leg(e,t){let n=(this.phase+(e>0?0:.5))%1;t.window=this.support;let r=n<t.window,i=r?n/t.window:(n-t.window)/(1-t.window);t.lastPhase=n,t.stance=r,t.progress=i,t.reach=0,t.lift=0,t.angle=0,t.width=0,t.knee=0,t.elbow=0,t.free=0,t.release=0,t.thigh=t.fold=0;let a=(1-this.reverse)*(1-this.lateral);t.forward=a;let o=(1-this.walk)*a;t.blend(Ex.walk,e,this.walk*a),t.blend(Ex.jog,e,o*(1-this.sprint)),t.blend(Ex.run,e,o*this.sprint),t.blend(Ex.reverse,e,(1-this.lateral)*this.reverse),t.blend(Ex.lateral,e,this.lateral*(1-this.mirror)),t.blend(Ex.lateral,-e,this.lateral*this.mirror);let s=this.length*this.support;if(t.reach=r?this.lead-i*s:t.reach*(1-.76*this.lateral)+this.lead-s*(1-i),t.angle=c5(t.angle*(.71+.09*this.run-.39*this.lateral),-1.09,.26),r&&(t.angle*=1-d5(i,.01,.25)+d5(i,.56,1)),!(a<.001)){if(r){let e=s5(2,1,this.walk,this.sprint,this.power,this.settled),n=s5(2,0,this.walk,this.sprint,this.power,this.settled),r=-.073*this.settled,o=.17+.055*this.run,s=(1-d5(i,r,o))/(1-d5(0,r,o)),c=d5(i,.59-.15*this.run,1.11),l=d5(1,.59-.15*this.run,1.11);t.angle=u5(t.angle,e*s+n*c/l,a)}else{t.thigh=s5(0,i,this.walk,this.sprint,this.power,this.settled),t.fold=s5(1,i,this.walk,this.sprint,this.power,this.settled),t.angle=u5(t.angle,s5(2,i,this.walk,this.sprint,this.power,this.settled),a);let e=this.length-s,n=i<.5?i:1-i,r=e*n*Math.exp(-n/(i<.5?.128:.089)),c=i<.5?this.lead-s-r:this.lead+r,l=this.walk*this.settled,u=d5(i,0,.135)*(1-d5(i,.865-.073*l,1)),d=l*d5(i,.67,.93);t.reach=u5(t.reach,c,a*(1-u*(1-d))),t.free=u*d5(a,0,1),t.release=o*(.235+.176*this.sprint+.51*this.power)*i*Math.exp(-i/.062),l>0&&i>.65&&(t.release+=l*a*.155*(1-i)*Math.exp(-(1-i)/.048)*d5(i,.65,.83)),t.lift*=1-a}}}},b5=class{lastPhase=-1;window=.58;stance=!1;progress=0;reach=0;lift=0;angle=0;width=0;knee=0;elbow=0;free=0;forward=1;release=0;thigh=0;fold=0;blend(e,t,n){if(n<1e-5)return;let r=t>0?0:.5,i=this.progress,a=t>0?7:13,o=r+(this.stance?i*e.support:u5(e.support,1,i));if(!this.stance){let t=v5(e,a,r+e.support),s=v5(e,a,r);this.reach+=n*(v5(e,a,o)-u5(t,s,i));let c=d5(i,0,.22)*(1-d5(i,.85,1));this.lift+=n*v5(e,a+1,o)*c}this.angle+=n*v5(e,a+2,o);let s=e===Ex.lateral;this.width+=n*(s?.075:v5(e,a+3,o)),this.knee+=n*(s?0:v5(e,a+4,o)),this.elbow+=n*v5(e,a+5,o)}},{damp:x5,clamp:S5,lerp:C5}=un,{sin:w5,cos:T5,max:E5,atan2:e7}=Math,t7=.135,n7=.223,r7=.102,i7=.125,a7=.124,o7=.13,s7=e7(.01100000000000001,.021999999999999992),c7=e7(.0050000000000000044,.023000000000000007),l7=.021999999999999992*(1-T5(s7))-.01100000000000001*w5(s7),u7=-.023000000000000007*(1-T5(c7))+.0050000000000000044*w5(c7),d7=class{ankle=new W;planted=!1;preparing=!1;plantX=0;plantZ=0;previousY=0;following=!1;elevation=0;incline=0;cant=0;flex=0;rawYaw=0;pivotYaw=0;holdYaw=0;pitchAngle=0;rollAngle=0;swing=0;margin=0;soleY=0;gradeZ=0;yaw;arc=new b5;point=new W;event=0;braking=!1;engaged=!1;lastStance=!1;audible=!1;residualX=0;residualZ=0;previousYaw=0;releaseZ=0;sign;constructor(e){this.sign=e,this.yaw=-.094*e,this.rawYaw=this.yaw}get pitch(){return this.pitchAngle}get roll(){return this.rollAngle}resolveSwing(e){if(this.swing<1e-5)return;let{thigh:t,fold:n}=this.arc,r=t-n,i=.495*w5(t)+.489*w5(r),a=.495*T5(t)+.489*T5(r),o=(e.z-i+this.releaseZ-this.ankle.z)*this.swing;this.ankle.z+=o,this.soleY+=o*this.gradeZ,this.ankle.y=E5(this.soleY,C5(this.ankle.y,e.y-a,this.swing));let s=(e.x-this.ankle.x)**2+(e.z-this.ankle.z)**2,c=.495**2+.489**2+.48411*T5(this.margin),l=e.y-Math.sqrt(E5(.16,c-s))-this.ankle.y,u=un.smoothstep(this.arc.forward,0,.75);this.ankle.y+=.5*(l+Math.sqrt(l*l+36e-6*this.swing))*u}update(e,t,n,r,i,a,o,s,c,l=0,u=0){let d=this.sign,f=this.arc;i.leg(d,f);let p=f.reach*a,m=i.sideStep*a,h=.058+.047*m+.219*a*(1-a),g=C5(.161,.103+S5(f.width,-.02,.12)*.27,a)+.068*c+.109*m;this.rawYaw=x5(this.rawYaw,-.094*d-.22*s*a,16,e),this.yaw=this.rawYaw;let _=e*(11+5.5*i.run);this.flex+=S5(C5(f.angle*a,d>0?.09:-.38,l)-this.flex,-_,_);let v=this.ankle;t.inspection?v.set(d*.228,t7,0):v.set(d*S5(g+d*p*s,h,.405),t7,-p*o-d*(.082*(1-a)+.12*m)),l>0&&(v.x=C5(v.x,d*.187,l),v.z=C5(v.z,-d*.269*o,l));let{floor:y}=t,b=t.grounded??!(t.airborne||t.flight),x=w5(r),S=T5(r),C=n.x+v.x*S+v.z*x,w=n.z+v.z*S-v.x*x;this.braking=b&&l>=.05;let T=b&&a>.38&&c<.08&&t.speed>.48&&!this.braking;this.event=T&&this.engaged&&f.stance!==this.lastStance?f.stance?1:this.audible?-1:0:0,T&&f.stance||(this.audible=!1),this.event===1&&(this.audible=!0),this.engaged=T,this.lastStance=f.stance;let E=0,D=r-this.previousYaw;this.previousYaw=r;let O=Math.abs(e7(w5(D),T5(D)))>e*5;if(b&&!this.braking&&(t.speed>.45||O&&this.planted)&&c<.08&&f.stance){let e=this.plantX-C,t=this.plantZ-w;if(!this.planted)this.plantX=C+this.residualX,this.plantZ=w+this.residualZ,this.planted=!0,this.holdYaw=this.rawYaw+r;else{let n=Math.min(1,.315/E5(.001,Math.hypot(e,t)));this.residualX=e*n,this.residualZ=t*n,this.plantX=C+this.residualX,this.plantZ=w+this.residualZ;let i=this.holdYaw-r-this.rawYaw,a=e7(w5(i),T5(i));E=a*(1-un.smoothstep(Math.abs(a),.26,.58))}}else this.planted=!1,this.residualX=x5(this.residualX,0,15,e),this.residualZ=x5(this.residualZ,0,15,e);this.planted&&E!==0?this.pivotYaw+=S5(E-this.pivotYaw,-4.8*e,4.8*e):this.pivotYaw=x5(this.pivotYaw,0,19,e),this.yaw=this.rawYaw+this.pivotYaw,C+=this.residualX,w+=this.residualZ,v.x+=this.residualX*S-this.residualZ*x,this.releaseZ=this.residualZ*S+this.residualX*x,v.z+=this.releaseZ;let k=0,A=0,j=0,M=!1;if((b||u>0)&&y){let e=w5(r+this.yaw),i=T5(r+this.yaw),a=i*.079,o=-e*.079,s=y(C-e*n7-a,n.y,w-i*n7-o),c=y(C-e*n7+a,n.y,w-i*n7+o),l=y(C+e*r7-a,n.y,w+i*r7-o),d=y(C+e*r7+a,n.y,w+i*r7+o),f=y(C,n.y,w),p=.5*(s+c),m=.5*(l+d),h=.25*Math.abs(c-s-d+l);if(Number.isFinite(p+m)&&Math.abs(p-m)<.218&&Math.abs(c-s)<.105&&Math.abs(d-l)<.105&&h<.026){let e=C5(m,p,r7/.325);A=e7(p-m,.325),j=e7((c-s+d-l)*.5*T5(A),.158),k=e+E5(Number.isFinite(f)?S5(f-e,0,.019):0,h)-n.y,M=!0}else Number.isFinite(f)&&(k=f-n.y,M=!0);!b&&M&&(k=(k+(t.clearance??0))*u,A*=u,j*=u),k=S5(k,-.17,.19),j=S5(j,-.52,.52),A=S5(A,-.61,.61)}let N=n.y-this.previousY;this.previousY=n.y,M&&(!this.following||e===0)&&(this.elevation=k,this.incline=A,this.cant=j);let P=b&&(t.protection??0)>0&&N<0,ee=this.following&&M&&e>0&&(this.planted||P)&&Math.abs(N)<.12&&!this.preparing?N:0,te=b&&this.preparing;this.preparing=u>0,this.following=M;let ne=k-this.elevation+ee;this.elevation=te||Math.abs(ne)<.046?k:x5(this.elevation-ee,k,46,e),this.incline=te&&M?A:x5(this.incline,A,this.planted?62:33,e),this.cant=te&&M?j:x5(this.cant,j,this.planted?62:33,e),i.reportGround(d,this.incline,this.cant,this.yaw);let F=this.flex,re=T5(F),I=w5(F),ie=F>c7?i7:F>0?r7:F<-s7?-.245:-.223,ae=F>c7?o7:F<-s7?a7:t7,oe=F>c7?u7:F<-s7?l7:0,se=ae*re-t7+ie*I,ce=ie*(1-re)+ae*I+oe,le=f.stance?0:un.smoothstep(f.progress,0,.26)*(1-un.smoothstep(f.progress,.76,1)),ue=T5(this.incline),de=w5(this.incline),fe=T5(this.cant),pe=w5(this.cant),me=(se*de*fe+ce*ue)*(1-le),he=-se*pe*(1-le),ge=w5(this.yaw),_e=T5(this.yaw);this.gradeZ=-(_e*de+ge*pe/fe)/ue,v.x=d*E5(h-.007,d*(v.x+ge*me+_e*he)),v.z+=_e*me-ge*he,this.pitchAngle=Math.asin(S5(ue*fe*I+de*re,-1,1)),this.yaw+=e7(pe*I,ue*re-de*fe*I),this.rollAngle=e7(ue*pe,ue*fe*re-de*I);let ve=this.elevation+t7/(ue*fe);this.soleY=ve+(se/fe+he*pe/fe-me*de)/ue+(.018*le+f.release)*a,v.y=E5(this.soleY,ve+f.lift*a*(.75+.2*i.run)),this.swing=f.free*a*(1-c)*(1-l),this.margin=.128+.169*i.run,this.point.set(C,n.y+this.elevation,w)}},f7={vertical:{rise:[[11e3,1858,2798,6429,-3201,2602,5556,-2790],[11546,1355,1963,4673,-4515,1887,4195,-4810],[12130,996,1409,3400,-5181,1600,3667,-5916],[12714,879,1198,3037,-4471,1540,3730,-6064],[13312,930,1308,3345,-5721,1599,4048,-8063],[13857,1008,1580,3977,-6869,1837,4707,-8879],[14357,1072,1910,4661,-7656,2197,5561,-9627],[14812,1098,2199,5258,-8180,2508,6330,-9919],[15216,1091,2461,5816,-8384,2732,6837,-10010],[15563,1078,2730,6288,-8441,2921,7126,-9795],[15843,1124,2947,6615,-8334,3131,7335,-9443],[16071,1223,3131,6828,-8163,3366,7514,-9035],[16249,1327,3282,6944,-7900,3574,7631,-8441],[16394,1398,3378,6972,-7654,3710,7635,-7855],[16490,1460,3474,6945,-7385,3819,7560,-7364],[16550,1505,3518,6836,-7020,3887,7423,-6911],[16576,1523,3520,6655,-6741,3909,7243,-6366]],fall:[[16576,1523,3520,6655,-6741,3909,7243,-6366],[16548,1550,3537,6496,-6440,3887,7041,-5849],[16476,1579,3546,6358,-6159,3856,6841,-5412],[16360,1575,3542,6213,-5792,3806,6639,-5107],[16207,1515,3505,6060,-5477,3711,6423,-4927],[16015,1432,3458,5933,-5290,3607,6235,-4717],[15764,1361,3430,5843,-5078,3553,6108,-4596],[15474,1240,3374,5746,-4980,3451,6025,-4586],[15135,1155,3312,5624,-4879,3377,5972,-4545],[14766,1052,3199,5454,-4782,3309,5927,-4510],[14355,922,3055,5228,-4723,3209,5886,-4579],[13896,798,2903,5003,-4721,3121,5860,-4690],[13403,656,2728,4804,-4847,3031,5821,-4894],[12864,502,2569,4662,-5117,2917,5773,-5245],[12281,338,2450,4621,-5551,2834,5765,-5617],[11652,194,2399,4873,-4757,2826,5925,-5729],[10981,106,2488,5843,-2448,2910,6530,-3975]],settle:[[10981,106,2488,5843,-2448,2910,6530,-3975],[10128,375,3522,7979,-416,3655,8653,-1435],[9511,950,5308,10706,-461,4669,10320,-538],[9113,1305,6463,12284,-374,5544,11604,-340],[8885,1765,7151,12892,-207,6318,12485,-392],[8921,2145,7300,12709,-91,6450,12391,-294],[9068,2315,7132,12183,8,6394,11861,-141],[9286,2313,6698,11364,41,6105,11019,7],[9567,2143,6039,10309,213,5555,9903,289],[9845,1908,5267,9142,649,4903,8767,708],[10076,1604,4542,8044,1127,4247,7694,1283],[10271,1297,3855,7019,1561,3688,6648,1892],[10402,1014,3294,6185,1924,3198,5802,2357],[10507,739,2789,5421,2243,2814,5204,2800],[10560,494,2447,4917,2459,2540,4655,3051],[10594,297,2220,4582,2577,2408,4359,3210],[10608,97,2102,4386,2611,2351,4252,3303]]},forward:{rise:[[10249,2444,-1155,5852,-4125,744,8493,-5396],[10526,1863,-1446,5553,-5760,-17,7431,-6591],[10815,1344,-1531,5451,-7539,-703,6351,-8057],[11125,901,-1473,5547,-9288,-1259,5377,-9586],[11439,576,-1258,5886,-10456,-1571,4719,-10881],[11731,353,-885,6513,-10777,-1678,4521,-11874],[11986,239,-375,7326,-10795,-1648,4682,-11972],[12230,185,169,8098,-11033,-1397,5044,-12295],[12458,149,701,8733,-11251,-1083,5546,-12569],[12672,161,1199,9234,-11371,-692,6130,-12670],[12863,194,1682,9604,-11404,-268,6703,-12563],[13020,225,2145,9850,-11311,155,7201,-12291],[13145,278,2573,9960,-11112,566,7556,-11874],[13250,330,2921,9906,-10651,940,7739,-11305],[13322,398,3215,9711,-10038,1291,7785,-10644],[13349,462,3474,9406,-9452,1613,7707,-10005],[13355,485,3670,8987,-8799,1876,7482,-9344]],fall:[[13355,485,3670,8987,-8799,1876,7482,-9344],[13335,517,3804,8573,-8159,2061,7200,-8666],[13287,570,3933,8135,-7435,2240,6869,-7961],[13219,604,4031,7667,-6653,2393,6487,-7227],[13137,622,4114,7180,-5858,2536,6069,-6459],[13033,635,4182,6687,-5129,2669,5622,-5714],[12911,625,4241,6197,-4499,2783,5158,-4988],[12771,608,4280,5713,-3968,2881,4676,-4299],[12620,600,4300,5243,-3513,2975,4196,-3721],[12454,564,4315,4822,-3204,3076,3764,-3306],[12276,514,4330,4469,-3042,3206,3406,-2993],[12079,467,4355,4225,-3014,3396,3157,-2748],[11866,401,4395,4084,-3061,3607,2990,-2517],[11629,317,4461,4069,-3243,3831,2934,-2274],[11374,228,4545,4162,-3441,4066,2994,-2067],[11101,145,4649,4433,-3280,4367,3282,-2046],[10807,49,4796,4940,-2492,4731,3799,-1966]],settle:[[10807,49,4796,4940,-2492,4731,3799,-1966],[10174,-129,5459,7062,-676,5737,6073,-392],[9697,-113,6393,9248,-522,6806,8467,-203],[9386,-233,6808,10536,-617,7429,10090,-376],[9293,-419,6788,11037,-679,7485,10719,-264],[9343,-533,6481,10995,-683,7137,10599,-278],[9510,-563,5905,10412,-667,6557,10047,-68],[9741,-675,5195,9517,-656,5837,9184,-124],[9985,-753,4416,8456,-632,5059,8121,-149],[10210,-807,3684,7369,-652,4280,7009,-149],[10384,-857,3012,6331,-643,3569,5994,-147],[10509,-885,2396,5391,-643,2937,5101,-171],[10580,-924,1860,4611,-480,2417,4381,-114],[10612,-894,1480,4052,-261,2069,3889,-30],[10623,-831,1281,3775,-188,1874,3648,64],[10625,-758,1253,3741,-158,1721,3463,82],[10626,-668,1274,3818,-170,1612,3336,94]]}},{clamp:p7,damp:m7,lerp:h7,smoothstep:g7}=un,{min:_7,max:v7,sin:y7,exp:b7}=Math;function x7(e,t,n,r){let i=p7(t,0,1)*16,a=_7(15,Math.floor(i)),o=f7.vertical[e],s=f7.forward[e];return 1e-4*h7(h7(o[a][n],o[a+1][n],i-a),h7(s[a][n],s[a+1][n],i-a),r)}var S7=class{grounded=!0;powered=!1;jump=!1;launchTime=1;liftY=0;push=0;fromSurface=!1;lastSpeed=0;lastVertical=0;lastSide=0;settle=1;strength=0;jumpBlend=0;crossing=0;lead=1;takeSpeed=0;timing=0;approach=0;pitchRate=0;flightLeg=!1;supportY=0;approachTime=0;slideTime=0;carrySpeed=0;impactLoad=0;recoveryTime=1;flare=0;slide=0;cushion=0;guard=0;launchDrive=0;settleSide=0;preContact=0;braceDepth=0;touchdown=!1;legMix=0;leaving=!1;carry=0;lift=0;squat=0;chest=0;dip=0;braking=0;lateral=0;turn=0;sweep=0;extension=0;stabilise=0;launch=0;receive=0;airOffset=0;gathering=0;recoil=0;trail=0;flex=0;toe=0;advance(e,t,n,r,i,a){if(e<=0)return;let{vertical:o,speed:s,flight:c,bank:l,clearance:u=7}=t,d=this.leaving=n&&this.grounded,f=!n&&!this.grounded;d&&(this.flightLeg=!1,this.slideTime=0,this.carrySpeed=0,this.jump=!c&&o>3,this.fromSurface=o>3&&u<1,this.launchTime=0,this.liftY=c&&Math.abs(r-this.supportY)<.55?this.supportY:r-Math.max(0,u-.025),this.lead=i<.5?-1:1,this.takeSpeed=g7(s,.12,4.3),this.push=this.fromSurface?c?.048:.051:0),n||(this.supportY=r),(c||n&&(t.protection??0)>0)&&(this.flightLeg=!0),c&&!this.powered&&(this.timing=0),f&&(this.strength=p7(-this.lastVertical/8.1,.12,1.25),this.settle=0,this.crossing=g7(s,.35,5.4),this.carrySpeed=this.flightLeg?g7(s,8.5,19):0,this.slideTime=this.carrySpeed*(.045+.095*g7(s,15,52)),this.impactLoad=this.flightLeg?p7(-this.lastVertical/15,.13,1.1):0,this.recoveryTime=0);let p=(s-this.lastSpeed)/e,m=(s*t.strafe-this.lastSide)/e;this.lastSide=s*t.strafe,this.lastSpeed=s,this.lastVertical=o,this.grounded=!n,this.powered=c,this.launchTime+=e,this.timing+=e,this.launch=c?1-g7(this.timing,.04,.43):0,this.settle=_7(1,this.settle+e/(.45+.06*this.strength)),this.jumpBlend=m7(this.jumpBlend,this.jump&&n&&!c?1:0,c?9:19,e),(c||!n)&&(this.jump=!1);let h=v7(0,u-.025)/v7(2,-o),g=this.flightLeg&&n&&o<-.6&&u<7,_=g?1-g7(h,.035,.283):0;this.approachTime+=e,f&&(this.approachTime=0),n?this.flare+=p7(_-this.flare,-e*6,e*7):this.flare*=Math.exp(-e*(this.approachTime<.14?1.2:19));let v=o<-.6&&n?1-g7(h,this.flightLeg?.025:.006,this.flightLeg?.203:.164):0;this.approach=v>this.approach?v:m7(this.approach,v,16,e),this.receive=this.approach,this.airOffset=n?.025*this.receive:0,this.preContact=g?this.approach:0,this.touchdown=f&&this.flightLeg,this.braceDepth=.036*this.flare,this.recoveryTime=_7(1,this.recoveryTime+e);let y=n?this.flare*g7(s,8.5,19):this.carrySpeed*(1-g7(this.recoveryTime,this.slideTime,this.slideTime+.128));this.slide+=p7(y-this.slide,-e*12,e*10);let b=this.impactLoad*(1-g7(this.recoveryTime,.08,.46));this.cushion=m7(this.cushion,n?0:b,n?24:16,e),this.settleSide=this.lead*this.cushion;let x=g7(this.launchTime,this.push,.16);this.carry=n?1-g7(this.launchTime,this.push,.145):0;let S=1-g7(this.launchTime,this.push,.17),C=this.fromSurface?g7(this.launchTime,0,this.push)*S:0,w=v7(0,r-this.liftY),T=w<.5?w:.5+.37*(1-b7(-((w-.5)/.37)));this.lift=n&&this.fromSurface?T*S:0,this.squat=n?C*(c?.068-.039*this.takeSpeed:.101-.071*this.takeSpeed):0,this.launchDrive=m7(this.launchDrive,c?this.launch:0,16,e);let E=x7(`settle`,this.settle,0,this.crossing),D=x7(`settle`,0,0,this.crossing),O=Math.max(0,D-E)*(1-g7(this.settle,.56,1)),k=x7(`settle`,this.settle,1,0);this.recoil=this.strength*O*(1-.25*this.crossing),this.dip=this.strength*(Math.max(0,k-.026)+.16*O)*(1-g7(this.settle,.54,1)),this.flightLeg&&(this.recoil=this.recoil*(1-.16*this.impactLoad)+this.cushion*(.037+.083*this.slide),this.dip+=this.cushion*(.155+.076*this.crossing));let A=n?x*(1-this.approach):0;this.legMix=n?A:m7(this.legMix,0,32,e),this.extension=m7(this.extension,c?p7(o/13,-1,1):0,8,e),this.braking=m7(this.braking,c?p7(-p/105,-.55,1):0,9,e),this.guard=m7(this.guard,p7(this.flare*.76+v7(0,this.braking)*.87+this.cushion*.82,0,1),17,e),this.lateral=m7(this.lateral,c?p7(.72*a+.28*m/100,-1,1):0,8,e),this.turn=m7(this.turn,c?l:0,10,e);let j=this.sweep-this.turn,M=b7(-11*e),N=this.pitchRate+11*j;this.sweep=this.turn+(j+N*e)*M,this.pitchRate=(this.pitchRate-11*N*e)*M,this.jump&&(this.trail=p7((8.1-o)/16.2,0,1));let P=this.trail,ee=P<.5?`rise`:`fall`,te=P<.5?P*2:P*2-1;this.gathering=this.jumpBlend*(1-this.takeSpeed)*y7(Math.PI*P)**2*x*(1-this.approach),this.chest=C*.205+this.dip+.105*this.gathering+this.jumpBlend*x7(ee,te,1,this.takeSpeed)*x*(1-this.approach),this.stabilise=m7(this.stabilise,p7(this.squat*7+this.recoil*3.5+this.launch*.46+this.braking*.43,0,1),14,e)}leg(e,t,n,r,i){let a=e*this.lead,o=this.trail<.5?`rise`:`fall`,s=this.trail<.5?2*this.trail:2*this.trail-1,c=e>0?2:5,l=this.takeSpeed*y7(Math.PI*this.trail),u=(1-this.takeSpeed)*y7(Math.PI*this.trail)**2,d=x7(o,s,c,this.takeSpeed)+l*(.37*a+.09)+u*(.475+.16*a),f=x7(o,s,c+1,this.takeSpeed)+l*(.33-.12*a)+u*(.617+.09*a),p=x7(o,s,c+2,this.takeSpeed),m=r*(1-t),h=.041*y7(i*2.35+e)*m,g=p7(this.braking,0,1),_=this.extension,v=.32+.093*a+.16*(1-r)+h,y=m*(.094+.191*a-.195*_+.31*g-.13*this.launch),b=.145+.074*e-.047*n+.16*e*this.sweep+.07*this.lateral,x=h7(v+y,b,t),S=h7(.57+.125*a+h-.14*_+.29*g+m*(.123+.084*a),.435+.09*e-.145*n+.105*e*this.sweep,t);return this.flex=h7(S,f,this.jumpBlend),this.toe=h7(-.24-.28*t-.11*n-.17*_,p7(p-d+f,-.74,.4),this.jumpBlend),h7(x,d,this.jumpBlend)}},{damp:C7,clamp:w7,lerp:T7,smoothstep:E7}=un,{sin:e9,cos:t9}=Math,n9=.495,r9=.489,i9=new W,a9=new W,o9=new W,s9=new W,c9=new W,l9=new W,u9=new W,d9=new K,f9=new dn,p9=new dn,m9=new hr;function h9(e,t){l9.subVectors(e.position,t).normalize(),u9.set(1,0,0).cross(l9).normalize(),c9.crossVectors(l9,u9),e.quaternion.setFromRotationMatrix(d9.makeBasis(c9,l9,u9))}function g9(e,t,n,r,i){o9.subVectors(i9,e.position);let a=w7(o9.length(),Math.abs(r-i)+.001,r+i-.001);o9.normalize();let o=(r*r-i*i+a*a)/(2*a);s9.copy(a9).addScaledVector(o9,-o9.dot(a9)).normalize(),t.position.copy(e.position).addScaledVector(o9,o).addScaledVector(s9,Math.sqrt(Math.max(0,r*r-o*o))),n.position.copy(e.position).addScaledVector(o9,a),h9(e,t.position),h9(t,n.position)}var _9=class{root=new ci;muzzle=new si;headSocket=new si;wingTips=[new si,new si];hips;chest;head;shell;weapon;sides;lights;joints={};loading;animateArmor;gait=new y5;contacts;facing=0;move=0;air=0;thrust=0;lastAssist=0;cruise=0;streamline=0;holster=0;burn=0;raise=0;angle=0;power=0;shooting=0;forward=1;strafe=0;weight=0;motion=new S7;shoulderSwing=0;elbowSwing=0;gripSwing=0;gaze=0;stop=0;dodge=0;impact=0;armAim=0;kick=1;hit=1;land=1;previousKick=0;previousHit=0;previousLand=0;landStrength=0;hitStrength=0;constructor(e=`blender`){let t=e===`procedural`;this.root.name=`EXO-01 WARRIOR`,this.muzzle.name=`Kestrel · muzzle`;let n=new vx;this.hips=n.joint(this.root,`Pelvis`,0,1,0),this.chest=n.joint(this.hips,`Thorax`,0,.602,0),this.head=n.joint(this.chest,`Neck`,0,.121,-.018),this.shell=n.joint(this.head,`Helmet`),this.headSocket.name=`Adam Walker · chin`,this.headSocket.position.y=.024,this.head.add(this.headSocket),this.setHelmet(!0),t?(function(e,t,n){e.shell(t,dx,[0,0,0],[[-.086,.121,.105],[-.009,.203,.156],[.107,.216,.153],[.173,.162,.131]]),e.shell(t,$,[0,0,0],[[.058,.209,.161],[.068,.225,.175],[.124,.231,.17],[.142,.215,.149]]),e.plate(t,Q,[0,.027,-.148],.062,[[-.104,.061],[.104,.061],[.046,-.102],[-.046,-.102]]),e.box(t,fx,[0,.105,-.187],[.108,.063,.036],.008),e.box(t,Q,[0,.106,-.206],[.063,.031,.004]),e.box(t,Q,[0,.1,.182],[.194,.093,.063],.009),e.box(t,$,[0,.1,.218],[.128,.069,.016],.006),e.box(t,dx,[0,.1,.228],[.096,.045,.011],.004),e.box(t,ux,[0,.1,.236],[.063,.014,.009]);for(let n of[-1,1])e.box(t,$,[n*.158,.084,.135],[.083,.142,.099],.009,[0,.42*n,0]),e.box(t,Q,[n*.174,.117,.182],[.081,.049,.037],.006,[0,.42*n,0]),e.box(t,fx,[n*.181,.102,.2],[.044,.022,.012],0,[0,.42*n,0]),e.box(t,Q,[n*.192,.091,-.087],[.083,.098,.16],.014,[0,.5*n,0]),e.box(t,ux,[n*.164,.112,-.162],[.049,.021,.031],.004,[0,.5*n,0]),e.plate(t,lx,[n*.11,.018,.147],.025,[[n*-.091,.022],[n*.084,.052],[n*.068,-.063],[n*-.059,-.071]],[0,.4*n,.04*n]),e.pin(t,fx,[n*.222,.041,.019],.069,.047,gx),e.pin(t,dx,[n*.246,.041,.019],.047,.015,gx);e.shell(n,Q,[0,0,0],[[-.518,.153,.126],[-.421,.185,.146],[-.188,.233,.159],[-.025,.265,.181],[.087,.19,.127]]);for(let t=0;t<3;t++)e.shell(n,$,[0,-.445+.068*t,0],[[-.048,.171+t*.009,.127],[-.024,.186+t*.009,.151],[.02,.186+t*.009,.154],[.028,.177+t*.009,.149]]),e.plate(n,Q,[0,-.445+.068*t,-.153],.021,[[-.111,.031],[.111,.031],[.079,-.018],[0,-.038],[-.079,-.018]]);e.shell(n,$,[0,0,0],[[-.331,.15,.148],[-.268,.214,.178],[-.082,.296,.19],[.022,.274,.178],[.094,.137,.148]]),e.pin(n,Q,[0,.099,0],.158,.066),e.pin(n,fx,[0,.13,0],.145,.014);for(let t of[-1,1])e.hose(n,dx,.021,[[t*.186,-.186,.063],[t*.201,-.32,.101],[t*.164,-.405,.123],[t*.079,-.446,.153]]),e.hose(n,px,.012,[[t*.188,-.174,.094],[t*.184,-.295,.144],[t*.145,-.386,.148],[t*.07,-.406,.166]]),e.plate(n,lx,[t*.128,-.068,-.19],.071,[[t*-.121,.079],[t*-.012,.145],[t*.127,.105],[t*.139,.032],[t*.107,-.088],[t*-.013,-.169],[t*-.111,-.109]],[-.08,-.22*t,0],.012),e.plate(n,ux,[t*.14,-.069,-.234],.012,[[t*-.07,.054],[t*.091,.093],[t*.08,.039],[t*-.024,-.01]],[0,-.215*t,0],.002),e.box(n,Q,[t*.146,-.141,-.222],[.115,.031,.015],.004,[0,-.23*t,.35*t]),e.box(n,hx,[t*.141,-.141,-.232],[.077,.009,.007],0,[0,-.23*t,.35*t]),e.box(n,lx,[t*.17,.063,-.016],[.117,.081,.276],.021,[.06,.1*t,-.24*t]);for(let t of[-.24,.34]){let r=Math.sign(t),i=r<0?-.112:-.156;e.pin(n,Q,[0,i,t],.104,.064,_x,.104,8),e.pin(n,fx,[0,i,t+.035*r],.083,.018,_x,.083,8),e.pin(n,dx,[0,i,t+.046*r],.069,.015,_x),e.ring(n,hx,[0,i,t+.057*r],.052,.007),e.pin(n,$,[0,i,t+.058*r],.039,.015,_x,.039,6),e.pin(n,hx,[0,i,t+.068*r],.02,.006,_x,.02,6)}e.shell(n,Q,[0,0,.199],[[-.438,.079,.034],[-.362,.109,.079],[-.201,.182,.117],[.028,.181,.101],[.091,.141,.064]]),e.plate(n,lx,[0,0,.305],.057,[[-.155,.06],[-.108,.102],[.108,.102],[.155,.06],[.108,-.052],[.064,-.064],[-.064,-.064],[-.108,-.052]],void 0,.008),yx(e,n,0,.02,.345,.095,Q);for(let t=0;t<4;t++){let r=-.272-t*.056,i=.289-t*.021;e.box(n,$,[0,r,i],[.148-t*.018,.054,.052],.008,[.28,0,0]),e.box(n,t===0?ux:fx,[0,r,i+.026],[.077-t*.01,.019,.018],.003,[.28,0,0])}for(let t of[-1,1])e.box(n,ux,[.099*t,.019,.339],[.028,.081,.007],0,[0,0,-.35*t]),e.pin(n,$,[t*.077,.065,.344],.009,.009,_x,.009,6),e.pin(n,$,[t*.072,-.036,.344],.008,.009,_x,.008,6),e.hose(n,$,.02,[[t*.059,-.328,.226],[t*.149,-.274,.276],[t*.151,-.066,.273],[t*.219,.006,.238]]),e.hose(n,px,.012,[[t*.071,-.279,.288],[t*.139,-.213,.308],[t*.134,-.11,.307],[t*.22,-.042,.237]])}(n,this.hips,this.chest),function(e,t){e.pin(t,dx,[0,-.053,0],.101,.15);for(let n=0;n<4;n++)e.pin(t,$,[0,-.014-n*.018,0],.108,.008);e.shell(t,Q,[0,0,0],[[-.009,.074,.093,-.039],[.04,.124,.159,-.019],[.164,.146,.17,-.014],[.235,.136,.141],[.268,.095,.109]],void 0,.7),e.shell(t,mx,[0,0,0],[[.074,.082,.102,-.085],[.134,.14,.15,-.056],[.2,.15,.155,-.045],[.231,.125,.136,-.032]],void 0,.7),e.shell(t,lx,[0,0,0],[[.166,.145,.13,.024],[.211,.155,.184,-.019],[.232,.149,.172,-.012],[.278,.121,.127,.006],[.303,.076,.091,.01],[.309,.059,.066,.009]],void 0,.77),e.shell(t,ux,[0,0,0],[[.204,.026,.181,-.023],[.23,.03,.178,-.011],[.285,.026,.128,.008],[.313,.022,.082,.007]]),e.plate(t,$,[0,.028,-.156],.046,[[-.069,.04],[-.052,-.02],[-.03,-.034],[.03,-.034],[.052,-.02],[.069,.04],[0,.058]]);for(let n=0;n<3;n++)e.box(t,dx,[0,.054-.014*n,-.183],[.082-.008*n,.007,.008]);for(let n of[-1,1])e.box(t,hx,[.063*n,.158,-.194],[.086,.012,.014],.004,[0,-.32*n,.06*n]),e.plate(t,lx,[n*.096,.026,-.108],.049,[[n*-.048,-.016],[n*-.014,.062],[n*.017,.086],[n*.046,.07],[n*.04,.005],[n*-.011,-.021]],[0,-n*.49,0]),e.pin(t,dx,[n*.142,.125,.018],.078,.043,gx),e.pin(t,lx,[n*.159,.128,.018],.068,.028,gx,.068,8),e.pin(t,$,[n*.178,.128,.018],.043,.012,gx,.043,8),e.pin(t,ux,[n*.185,.128,.018],.023,.007,gx),e.box(t,$,[n*.109,.152,.101],[.054,.112,.061],.013,[.26,.42*n,0]),e.box(t,ux,[n*.089,.159,.132],[.032,.036,.02],.005,[.26,.42*n,0]),e.box(t,lx,[n*.083,.102,.109],[.062,.061,.041],.009,[0,.53*n,-.33*n]),e.hose(t,dx,.014,[[n*.139,.064,.023],[n*.117,.032,.09],[n*.056,.011,.106],[n*.036,-.025,.076]]),e.hose(t,$,.006,[[n*.093,.265,-.098],[n*.098,.28,-.031],[n*.098,.281,.059],[n*.076,.26,.127],[n*.064,.214,.159]]),e.box(t,Q,[n*.093,.15,-.192],[.006,.019,.006],0,[0,-n*.32,0]),e.pin(t,fx,[n*.079,.177,.164],.009,.011,_x,.009,6);e.plate(t,$,[0,.172,.15],.024,[[-.087,.012],[-.072,.058],[.072,.058],[.087,.012],[.053,-.047],[-.053,-.047]]),e.box(t,dx,[0,.179,.165],[.144,.052,.016],.006);for(let n=0;n<3;n++)e.box(t,fx,[0,.162+n*.016,.177],[.057,.007,.007]),e.box(t,hx,[.047,.162+n*.016,.177],[.014,.007,.007]);e.box(t,ux,[0,.222,.168],[.038,.013,.012],.003);for(let n=-1;n<=1;n++)e.box(t,fx,[n*.031,.123,.152],[.022,.034,.016],.003)}(n,this.shell)):(this.joints.Pelvis=this.hips,this.joints.Thorax=this.chest,this.joints.Helmet=this.shell,this.joints.Rotor=n.joint(this.chest,`Rotor`,0,-.084,.338)),this.sides=[-1,1].map(e=>function(e,t,n,r,i){let a=e.joint(n,`Thigh `+t),o=e.joint(n,`Shin `+t),s=e.joint(n,`Boot `+t),c=e.joint(r,`Shoulder `+t,t*(i?.334:.255),-.011,0),l=e.joint(r,`Guard `+t),u=e.joint(r,`Elbow `+t),d=e.joint(r,`Glove `+t),f=e.joint(d,`Digits `+t,t*.024,0,-.052);return i&&(function(e,t,n,r,i){e.jointCap(n,dx,[0,-.042,0],[.113,.121,.127]),e.shell(n,Q,[0,0,0],[[-.46,.084,.081],[-.382,.089,.1],[-.18,.119,.139],[-.064,.108,.134],[-.003,.084,.085]]),e.shell(n,$,[0,0,0],[[-.359,.098,.106],[-.332,.114,.121],[-.146,.129,.146],[-.102,.119,.138]]),e.shell(n,lx,[t*.009,0,-.038],[[-.381,.075,.059],[-.318,.106,.092],[-.143,.122,.125],[-.078,.106,.108],[-.052,.077,.079]]),e.shell(n,ux,[t*.009,0,-.039],[[-.297,.111,.099],[-.26,.115,.108]]),e.box(n,Q,[t*.116,-.195,.014],[.075,.219,.137],.017,[0,0,-t*.085]),e.box(n,$,[t*.156,-.2,.015],[.027,.161,.091],.005,[0,0,-t*.085]),e.box(n,ux,[t*.17,-.172,.015],[.012,.021,.061],0,[0,0,-t*.085]),e.box(n,fx,[t*.168,-.227,.015],[.012,.058,.023],0,[0,0,-t*.085]),e.pin(n,fx,[t*.078,-.227,.114],.017,.228,[.136,0,-t*.066]),e.pin(n,dx,[t*.071,-.154,.127],.028,.125,[.136,0,-t*.066]),e.box(n,$,[0,-.222,.135],[.078,.156,.039],.008,[.142,0,0]);for(let t=0;t<3;t++)e.box(n,dx,[0,-.169-.035*t,.157-.004*t],[.055,.016,.009]);e.plate(n,lx,[-t*.004,-.226,.149],.014,[[-t*.066,.099],[t*.048,.098],[t*.038,.065],[-t*.039,.064],[-t*.038,-.027],[t*.041,-.04],[t*.013,-.084],[-t*.051,-.062]],[.155,0,0],.002),e.box(n,ux,[-t*.013,-.275,.154],[.056,.014,.007],0,[.155,0,-t*.16]),e.pin(n,Q,[0,-.366,0],.102,.061),e.pin(n,fx,[0,-.355,0],.106,.017),e.pin(r,dx,[0,0,0],.095,.202,gx),e.pin(r,fx,[t*.099,0,0],.075,.032,gx,.075,8),e.pin(r,Q,[t*.119,0,0],.053,.01,gx),e.pin(r,ux,[t*.125,0,0],.025,.011,gx,.025,6),e.shell(r,$,[0,0,0],[[-.413,.067,.069],[-.356,.088,.079],[-.154,.106,.112,.021],[-.066,.079,.084]]),e.shell(r,lx,[0,0,-.053],[[-.379,.064,.052],[-.322,.092,.072],[-.124,.109,.085],[-.087,.089,.074]]),e.plate(r,lx,[0,-.019,-.1],.087,[[-.075,.096],[.075,.096],[.094,.035],[.058,-.077],[0,-.113],[-.058,-.077],[-.094,.035]],[.126,0,0],.01),e.box(r,ux,[0,.019,-.155],[.115,.022,.017],.003),e.plate(r,$,[0,-.233,-.125],.016,[[-.062,.104],[.062,.104],[.035,-.083],[0,-.12],[-.035,-.083]],[-.095,0,0]),e.plate(r,lx,[0,-.224,-.137],.012,[[-.044,.089],[.044,.089],[.021,-.068],[0,-.085],[-.021,-.068]],[-.095,0,0]),e.box(r,Q,[0,-.18,-.151],[.015,.078,.008],0,[-.095,0,0]),e.shell(r,Q,[0,0,.087],[[-.342,.051,.038],[-.31,.072,.058],[-.151,.082,.081],[-.093,.058,.051]]),e.plate(r,lx,[0,-.185,.147],.029,[[-.069,.057],[.069,.057],[.078,.016],[.046,-.094],[-.046,-.094]],[.13,0,0]),e.box(r,ux,[0,-.153,.168],[.137,.041,.017],.004,[.13,0,0]);for(let t=0;t<3;t++)e.box(r,Q,[0,-.191-.025*t,.167-.003*t],[.082,.012,.009],0,[.13,0,0]);e.pin(r,fx,[t*.075,-.306,.075],.014,.187,[.206,0,-t*.049]),e.pin(r,dx,[t*.078,-.24,.09],.027,.12,[.206,0,-t*.049]),e.pin(r,$,[0,-.377,0],.092,.054),e.pin(i,dx,[0,.006,0],.082,.2,gx),e.pin(i,fx,[t*.103,.005,0],.048,.019,gx),e.shell(i,dx,[0,0,-.056],[[-.125,.107,.198],[-.102,.112,.203],[-.064,.107,.2],[-.01,.097,.144,.026],[.054,.083,.115,.041]],void 0,.32),e.shell(i,$,[0,0,-.081],[[-.099,.112,.183],[-.054,.112,.18],[.021,.086,.093,.068]]),e.box(i,lx,[0,-.034,-.178],[.208,.078,.144],.023,[-.21,0,0]),e.box(i,$,[0,-.056,.12],[.188,.115,.089],.016),e.box(i,hx,[0,-.05,.165],[.105,.016,.008]);for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(i,n===0?$:Q,[t*.054,-.125,-.213+n*.062],[.103,.02,.042],0,[0,t*.26,0]);e.box(i,$,[t*.086,-.125,.071],[.033,.02,.115]),e.box(i,ux,[t*.086,-.124,.035],[.035,.021,.041])}e.pin(i,fx,[0,-.124,.068],.064,.011,void 0,.064,8),e.pin(i,dx,[0,-.128,.068],.053,.009),e.ring(i,hx,[0,-.129,.068],.034,.006,_x),e.pin(i,$,[0,-.132,.068],.022,.005,void 0,.022,6)}(e,t,a,o,s),function(e,t,n,r,i){e.jointCap(n,dx,[0,0,0],[.118,.124,.127]),e.shell(n,Q,[0,0,0],[[-.346,.064,.076],[-.236,.086,.104],[-.096,.099,.12],[-.02,.091,.109]]),e.shell(n,$,[t*.006,0,0],[[-.267,.073,.092],[-.222,.089,.104],[-.104,.103,.127],[-.091,.097,.109]]),e.box(n,lx,[t*.075,-.181,-.005],[.056,.148,.156],.015,[0,0,-t*.16]),e.pin(n,fx,[t*.029,-.224,.089],.014,.191,[.17,0,-t*.12]),e.pin(n,dx,[t*.034,-.188,.097],.024,.116,[.17,0,-t*.12]),e.shell(n,Q,[t*.037,0,0],[[-.132,.14,.148],[-.08,.158,.165],[.061,.153,.157],[.112,.081,.094]]),e.shell(n,lx,[t*.044,0,0],[[-.094,.161,.158],[-.06,.165,.175],[.059,.159,.171],[.124,.096,.121],[.138,.07,.088]]),e.shell(n,ux,[t*.044,0,0],[[-.103,.157,.161],[-.09,.167,.173],[-.063,.168,.174]]),e.box(n,Q,[t*.093,.073,0],[.09,.075,.329],.021,[0,0,-t*.45]),e.box(n,ux,[t*.099,.101,0],[.064,.043,.295],.016,[0,0,-t*.45]),e.box(n,$,[t*.192,-.013,0],[.042,.075,.153],.009),e.box(n,hx,[t*.215,-.012,0],[.009,.014,.083]),e.box(n,dx,[t*.126,.09,-.114],[.093,.05,.066],.01,[0,0,-t*.34]),e.box(n,fx,[t*.123,.118,-.117],[.037,.011,.042],.004,[0,0,-t*.34]),e.box(n,$,[t*.046,.013,-.169],[.119,.05,.014],.003),e.box(n,ux,[t*.034,.014,-.177],[.053,.024,.007]),yx(e,n,.053*t,-.007,.177,.076,Q);for(let r of[-1,1])e.pin(n,$,[t*.133,-.046,.163*r],.012,.011,_x,.012,6);e.pin(r,dx,[0,0,0],.077,.167,gx),e.pin(r,fx,[t*.083,0,0],.049,.029,gx,.049,8),e.pin(r,$,[t*.098,0,0],.031,.016,gx),e.shell(r,Q,[0,0,0],[[-.31,.058,.059],[-.224,.073,.08],[-.114,.088,.101],[-.045,.079,.085]]),e.shell(r,lx,[t*.008,0,.016],[[-.257,.064,.061],[-.227,.081,.079],[-.096,.093,.103],[-.043,.082,.082]]),e.box(r,$,[t*.077,-.136,.035],[.069,.206,.123],.014,[.1,0,-t*.099]),e.box(r,ux,[t*.111,-.131,.035],[.023,.142,.063],.009,[.1,0,-t*.099]),e.box(r,Q,[0,-.13,.102],[.091,.178,.056],.012,[.133,0,0]),e.box(r,hx,[0,-.104,.137],[.046,.035,.009],.003,[.133,0,0]),e.pin(r,Q,[0,-.273,0],.077,.049),e.pin(r,fx,[0,-.251,0],.078,.013),e.box(i,dx,[t*.016,0,0],[.084,.115,.106],.019),e.box(i,$,[t*.046,0,0],[.041,.093,.094],.013);for(let n=0;n<4;n++)e.box(i,Q,[t*.007,.045-n*.027,-.042],[.088,.025,.045],.009),e.box(i,$,[t*.037,.045-n*.027,-.056],[.032,.017,.024],.005);e.box(i,dx,[-t*.028,.022,.009],[.037,.053,.085],.009,[.42,0,0])}(e,t,c,u,d)),{s:t,thigh:a,shin:o,boot:s,launchAnkle:new W,launchBoot:new dn,heel:function(e){let t=xx(!0);return t.name=`Boot accelerator`,t.position.set(0,-.136,.058),t.scale.set(.44,1,.44),t.visible=!1,e.add(t),t}(s),contact:new d7(t),upper:c,guard:l,fore:u,hand:d,digits:f,...function(e,t,n,r){let i=e.joint(n,`Turbine `+t,t*.23,0,.298),a=e.joint(i,`Variable sweep foil `+t,t*.079,.123,.073),o=e.joint(i,`Thrust vector `+t,0,-.277,0),s=xx();s.position.set(0,-.106,0);let c=new fs(new To({color:1564671,map:bx,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1}));if(c.position.set(0,-.183,0),o.add(s,c),!r)return a.position.set(t*.057,.044,.044),o.position.y=-.231,s.position.y=-.07,s.scale.x=s.scale.z=.66,c.position.y=-.111,{pod:i,vane:a,bell:o,plume:s,halo:c};e.box(n,Q,[t*.202,-.019,.247],[.145,.146,.131],.019),e.box(n,$,[t*.22,-.019,.301],[.094,.106,.035],.014),e.pin(n,dx,[t*.21,-.01,.322],.042,.014,_x,.042,8),e.pin(n,fx,[t*.21,-.01,.333],.028,.011,_x,.028,6),e.pin(n,Q,[t*.21,-.01,.34],.013,.009,_x,.013,6),e.pin(n,$,[t*.226,-.012,.256],.059,.183,gx),e.box(i,$,[-t*.119,-.036,-.051],[.215,.112,.088],.01),e.box(i,Q,[-t*.117,-.059,-.006],[.16,.04,.021],.004),e.pin(i,fx,[-t*.128,-.013,-.003],.014,.173,gx),e.pin(i,px,[-t*.128,-.056,.003],.011,.173,gx),e.hose(i,dx,.012,[[0,-.148,-.021],[-t*.119,-.13,-.039],[-t*.171,-.046,-.061],[-t*.195,-.029,-.052]]),e.shell(i,Q,[0,0,0],[[-.29,.07,.073],[-.187,.097,.092],[.059,.106,.105],[.177,.091,.091],[.221,.066,.06]]),e.pin(i,$,[0,.176,0],.089,.122,void 0,.073),e.pin(i,Q,[0,.239,0],.065,.009),e.ring(i,px,[0,.239,0],.056,.006,_x);for(let t=-2;t<=2;t++)e.box(i,$,[0,.246,t*.017],[.091-.009*Math.abs(t),.005,.009]);e.shell(i,lx,[0,0,0],[[-.191,.095,.094],[-.139,.112,.111],[.08,.116,.118],[.136,.102,.099]]),e.shell(i,ux,[0,0,0],[[.109,.115,.113],[.15,.11,.104],[.206,.087,.081],[.217,.075,.072]]),e.plate(i,$,[0,-.037,.108],.026,[[-.07,.135],[.07,.135],[.074,-.047],[.046,-.111],[-.046,-.111],[-.074,-.047]]),e.box(i,dx,[0,.029,.122],[.121,.102,.019],.006);for(let t=0;t<4;t++)e.box(i,fx,[0,.067-t*.024,.135],[.116,.009,.013],0,[.42,0,0]);e.box(i,hx,[0,-.064,.128],[.021,.069,.008]),e.box(i,ux,[-t*.045,-.064,.128],[.013,.053,.008]);for(let n=0;n<2;n++)e.pin(i,fx,[.046*t,-.047-n*.03,.129],.008,.009,_x,.008,6);e.pin(i,Q,[0,-.173,0],.108,.018),e.pin(i,$,[0,-.223,0],.095,.117,void 0,.093),e.pin(i,px,[0,-.217,0],.099,.019),e.pin(i,dx,[0,-.249,0],.1,.034),e.pin(i,hx,[0,-.249,0],.101,.012),e.pin(o,fx,[0,-.032,0],.11,.077,void 0,.084),e.pin(o,$,[0,-.069,0],.11,.06,void 0,.097),e.pin(o,Q,[0,-.099,0],.098,.014),e.ring(o,hx,[0,-.107,0],.078,.009,_x),e.pin(o,hx,[0,-.109,0],.058,.008);for(let t=0;t<10;t++){let n=t*Math.PI/5,r=new W(0,-.048,.105).applyAxisAngle(new W(0,1,0),n);e.box(o,Q,[r.x,r.y,r.z],[.037,.077,.016],0,[0,n,0])}return e.plate(a,Q,[0,0,0],.049,[[t*-.031,-.063],[t*.012,.057],[t*.119,.083],[t*.489,-.071],[t*.561,-.169],[t*.47,-.17],[t*.216,-.114],[t*.125,-.141]]),e.plate(a,lx,[0,0,.023],.027,[[t*.003,.039],[t*.129,.067],[t*.423,-.054],[t*.367,-.114],[t*.105,-.058]],void 0,.005),e.plate(a,ux,[0,0,.022],.026,[[t*.422,-.055],[t*.48,-.079],[t*.549,-.161],[t*.47,-.157],[t*.38,-.118]]),e.plate(a,$,[0,0,.026],.012,[[t*.107,-.074],[t*.208,-.093],[t*.156,-.144],[t*.088,-.133]]),e.box(a,hx,[t*.459,-.114,.04],[.059,.012,.008],0,[0,0,-t*.32]),e.box(a,$,[t*.204,-.006,.043],[.132,.017,.007],0,[0,0,-t*.357]),e.pin(a,$,[0,0,.014],.062,.104,_x),e.pin(a,fx,[0,0,.065],.043,.017,_x,.043,8),e.pin(a,Q,[0,0,.077],.029,.017,_x,.029,6),e.pin(a,ux,[0,0,.089],.013,.014,_x),{pod:i,vane:a,bell:o,plume:s,halo:c}}(e,t,r,i)}}(n,e,this.root,this.chest,t)),this.contacts=this.sides.map(e=>e.contact),this.sides.forEach(({s:e,vane:n},r)=>{if(t?this.wingTips[r].position.set(e*.459,-.114,.04):this.wingTips[r].position.set(e*.214,0,.023),n.add(this.wingTips[r]),t)return;let{thigh:i,shin:a,boot:o,upper:s,guard:c,fore:l,hand:u,digits:d,pod:f,bell:p}=this.sides[r],m={Thigh:i,Shin:a,Boot:o,Shoulder:s,Elbow:l,Guard:c,Glove:u,Digits:d,Turbine:f,Foil:n,Nozzle:p};for(let[t,n]of Object.entries(m))this.joints[t+(e<0?`L`:`R`)]=n}),this.weapon=function(e,t,n,r){let i=e.joint(t,`Kestrel · receiver`),a=e.joint(i,`Kestrel · magazine`,0,.053,-.143),o=e.joint(i,`Kestrel · carrier`,0,.096,.03);if(n.position.set(0,.09,-.669),i.add(n),!r)return{gun:i,magazine:a,carrier:o};e.box(i,Q,[0,.077,-.111],[.08,.113,.456],.01),e.box(i,$,[0,.13,-.183],[.066,.033,.518],.006),e.box(i,Q,[0,.076,.157],[.059,.066,.163],.009),e.box(i,$,[0,.057,.235],[.068,.129,.054],.008,[.082,0,0]),e.box(i,dx,[0,.057,.258],[.08,.152,.034],.008),e.box(i,dx,[0,-.01,0],[.044,.16,.065],.009,[-.18,0,0]),e.box(i,$,[0,.001,-.06],[.025,.015,.08],.003),e.box(a,$,[0,-.113,-.009],[.056,.218,.091],.009,[.12,0,0]),e.box(a,Q,[0,-.2,-.021],[.059,.055,.094],.007,[.12,0,0]),e.box(a,ux,[0,-.184,-.019],[.062,.017,.096],0,[.12,0,0]),e.box(i,Q,[0,.082,-.379],[.081,.085,.228],.008),e.box(i,dx,[0,.016,-.27],[.056,.127,.061],.009),e.box(i,$,[0,.16,-.051],[.062,.057,.095],.006),e.pin(i,Q,[0,.195,-.062],.047,.169,_x),e.pin(i,$,[0,.195,-.113],.054,.093,_x),e.pin(i,mx,[0,.195,.024],.036,.006,_x),e.pin(i,mx,[0,.195,-.16],.042,.006,_x),e.ring(i,ux,[0,.195,.008],.046,.005),e.pin(i,fx,[0,.09,-.55],.023,.152,_x),e.pin(i,Q,[0,.09,-.613],.035,.085,_x,.035,8),e.pin(i,dx,[0,.09,-.661],.021,.009,_x),e.pin(i,$,[0,.09,-.488],.042,.043,_x,.042,8);for(let t of[-1,1]){e.plate(i,lx,[.041*t,.083,-.111],.012,[[-.124,.042],[.131,.042],[.101,-.028],[-.025,-.052],[-.131,-.036]],[0,Math.PI/2,0]),e.box(i,$,[t*.05,.086,-.066],[.012,.03,.117]),e.box(i,hx,[t*.058,.089,-.058],[.006,.013,.056]),e.box(i,ux,[t*.049,.083,-.199],[.017,.076,.041],.003,[.12,0,0]);for(let n=0;n<6;n++)e.box(i,$,[t*.04,.087,-.292-n*.03],[.021,.059,.015],0,[.26,0,0]);e.pin(i,fx,[t*.045,.062,.053],.019,.013,gx,.019,6)}return{gun:i,magazine:a,carrier:o}}(n,this.chest,this.muzzle,t),t||(this.joints.Receiver=this.weapon.gun,this.joints.Magazine=this.weapon.magazine,this.joints.Carrier=this.weapon.carrier),this.lights=n.lights,n.mount(this.root),this.update(0,{speed:0,forward:0,strafe:0,airborne:!1,flight:!1,boost:!1,aim:!1,pitch:0,bank:0,vertical:0,recoil:0,reload:0,active:!1,time:0})}load(){return this.joints.Rotor?this.loading??=Tx(this.root,this.joints).then(e=>{this.animateArmor=e}):Promise.resolve()}setHelmet(e){this.shell.scale.setScalar(+!!e),this.headSocket.visible=!e}update(e,t){let{speed:n,time:r,vertical:i,aim:a,flight:o,airborne:s,boost:c,pitch:l,bank:u,recoil:d,active:f}=t,p=E7(n,3,8.5),m=t.grounded===void 0?s||o:!t.grounded,h=w7(t.hurt??0,0,1),g=w7(t.landing??0,0,1);h>this.previousHit+.05&&(this.hit=0,this.hitStrength=h),g>this.previousLand+.05&&(this.land=0,this.landStrength=g),d>this.previousKick+.1&&(this.kick=0),this.previousKick=d,this.previousHit=h,this.previousLand=g,this.hit=Math.min(1,this.hit+e/.39),this.land=Math.min(1,this.land+e/.41),this.kick=Math.min(1,this.kick+e/.127),d>.52&&(this.shooting=.32),this.shooting=Math.max(0,this.shooting-e);let _=a||this.shooting>0;this.armAim=C7(this.armAim,Number(_),42,e),this.raise=C7(this.raise,this.armAim,_?29:9,e),this.move=C7(this.move,m?0:E7(n,.05,1.42),14,e);let v=this.motion;v.advance(e,t,m,this.root.position.y,this.gait.phase,this.strafe),this.impact=C7(this.impact,w7(t.hurt??0,0,1)**2,29,e),this.dodge=C7(this.dodge,e9(Math.PI*w7(t.dodge??0,0,1)),27,e),this.air=C7(this.air,Number(m),m?9:17,e),o&&this.lastAssist>0&&(this.thrust=Math.max(this.thrust,this.lastAssist)),this.lastAssist=t.protection??0,this.thrust=C7(this.thrust,Number(o),9,e),this.power=C7(this.power,Number(f),6,e),this.burn=C7(this.burn,Number(c),8,e);let y=Math.hypot(t.forward,t.strafe),b=this.root.rotation.y,x=b-this.facing,S=e*(_||m?30:13);this.facing=e===0||e>.25||t.inspection||Math.abs(x)>Math.PI?b:this.facing+w7(x,-S,S);let C=b-this.facing;if(this.root.rotation.y=this.facing,y>.001){let n=e9(C),r=t9(C);this.forward=C7(this.forward,(t.forward*r+t.strafe*n)/y,14,e),this.strafe=C7(this.strafe,(t.strafe*r-t.forward*n)/y,14,e)}let w=o&&!_?E7(n,4,23)*E7(this.forward,.05,.77):0;this.streamline=C7(this.streamline,w,_?10:6.5,e),this.cruise=this.streamline*(1-.86*v.flare),this.holster=C7(this.holster,this.cruise,19,e),this.angle=C7(this.angle,w7(Math.atan2(i,Math.max(n,1)),-.83,.95),7,e);let T=this.cruise,E=this.gait;E.advance(e,n,this.forward,this.strafe,!m);let D=this.move*(1-.72*this.dodge)*(1-v.slide);this.stop=C7(this.stop,E.impulse,14,e);let O=Math.max(-1.4,-1.057-.215*this.burn+this.angle*.68)*T+(1-T)*(-.046*this.air+.19*this.raise*l-.121*D*p)-.109*v.launchDrive+.059*v.extension*(1-T)-.052*v.flare-(.091*this.stop+.045*D)*this.forward-v.chest*.52+v.braking*(.24-.12*T)*(1-this.raise),k=-v.turn*(.22+.54*T)-.207*v.lateral*(1-T)+.043*v.settleSide-.29*this.dodge*this.strafe+D*E.tilt*.68,A=E.pelvis*D,j=e9(r*2.7)*(1-this.move);this.hips.position.set(E.sway*D+.036*this.dodge*this.strafe+.026*v.settleSide,E.heightAt(D)-v.squat-v.lift-v.recoil-v.braceDepth-.025*v.receive-.075*v.slide-.109*this.dodge-.032*this.impact-this.move*.029*this.raise+.013*e9(r*2.8)*this.thrust*v.legMix,.38*v.recoil+.34*v.squat+.033*v.slide),this.hips.rotation.set(O-.16*this.dodge*this.forward,A,k,`ZXY`),this.feet(e,t,m);let M=E.twist*D;this.shoulderSwing=C7(this.shoulderSwing,M,52,e),this.elbowSwing=C7(this.elbowSwing,this.shoulderSwing,37,e),this.gripSwing=C7(this.gripSwing,this.elbowSwing,35,e);let N=t.inspection?0:(-.15-.33*this.raise)*(1-.86*T)-A+this.shoulderSwing*(.91-.68*this.raise)-.125*v.turn*(1-this.raise);this.chest.position.y=.602+.005*j,this.chest.rotation.set(-.032-.091*p*D-.038*T+.01*j-E.pitch*D*.79-.48*v.chest-.08*this.dodge,N,(E.roll*.86-E.tilt*.56)*D-.035*this.raise+.18*(v.sweep-v.turn)-.043*v.settleSide,`XYZ`);let P=this.animateArmor?.takes;this.land<1&&P?.add(this.chest.quaternion,`touchdown`,this.land,.32*this.landStrength),this.kick<1&&P?.add(this.chest.quaternion,`kick`,this.kick),this.hit<1&&P?.add(this.chest.quaternion,`hit`,this.hit,this.hitStrength),this.gaze=C7(this.gaze,w7(l*.67-O*(.81+.09*T)-.69*this.chest.rotation.x-.047*this.impact,-.62,1.12),32,e),this.head.rotation.set(this.gaze,-.9*N-.89*A-.27*v.turn+w7(C*.36,-.46,.46),-(.46+.21*T)*k-.67*E.roll*D,`YXZ`),t.inspection||P?.add(this.head.quaternion,`lookout`,r/7.6%1,(1-this.move)*(1-this.raise)*(1-this.air)),this.poseWeapon(t,this.gripSwing*5);for(let e of this.sides)this.poseLeg(e,r),this.poseArm(e,t),this.poseEngine(e,t);this.lights.color.setScalar(.12+this.power*(1+.072*e9(r*4.1))),this.animateArmor?.update(e,this.power,Math.max(this.thrust,t.protection??0)+.72*this.burn)}poseWeapon(e,t){let{gun:n,magazine:r,carrier:i}=this.weapon,{recoil:a,reload:o,pitch:s}=e,c=Math.sin(o*Math.PI),l=E7(o,.16,.39)-E7(o,.51,.75),u=(1-(1-this.raise)**2)*(1-c),d=this.holster*(1-c)*(1-u),f=this.move*(1-u)*(1-c)*E7(e.speed,2,8.5)*(1-this.motion.slide),p=this.contacts[1].arc.elbow*4.6*f,m=(this.motion.stabilise+.56*this.motion.gathering)*(1-u)*(1-c),h=this.motion.guard*(1-u)*(1-c),g=this.burn*d;n.position.set(T7(.114+.139*u+.026*p+.038*h,.462-.034*g,d),T7(-.219+.242*u+.067*c+.028*t-.038*f+.048*m+.078*h,-.493-.052*g,d),T7(-.331+.055*u+a*.051+.019*p-.043*h,-.149+.043*g,d)),n.scale.setScalar(e.inspection&&!e.showRifle?0:1),n.rotation.set(-.32-.086*f+.062*p+.09*m+.163*h,.785+.083*f,-.12-.104*p+.02*t,`YXZ`),this.animateArmor?.takes.add(n.quaternion,`reload`,o),p9.copy(this.hips.quaternion).multiply(this.chest.quaternion).invert(),f9.setFromEuler(m9.set(s+a*.048,0,0)).premultiply(p9),n.quaternion.slerp(f9,u),f9.setFromEuler(m9.set(1.145+.09*g,-.14+.076*this.motion.turn,.13,`YXZ`)),n.quaternion.slerp(f9,d),r.position.set(0,.053-l*.155,-.143+l*.028),i.position.z=.03+.048*(Math.sin(Math.PI*Math.min(1,this.kick*2))+E7(o,.7,.78)-E7(o,.78,.83))}poseArm({s:e,upper:t,guard:n,fore:r,hand:i,digits:a,contact:o},s){let{gun:c,magazine:l}=this.weapon,u=this.holster*(1-this.raise)*(1-Math.sin(s.reload*Math.PI)),d=(1-this.raise)*(1-s.reload),f=this.motion;if(t.position.y=-.011-(e>0?.061:.016)*this.raise+d*(.014*f.stabilise+e*.043*this.shoulderSwing+.025*f.guard-.026*u+.022*e*f.turn),t.position.z=(e>0?.022:-.056)*this.raise+d*(e*.091*this.shoulderSwing+.03*u-.02*f.guard),n.position.copy(t.position),a.rotation.y=e<0?u*1.11:0,s.inspection&&!s.showRifle){i9.set(.407*e,-.605,-.049),a9.set(.16*e,-.12,.7),g9(t,r,i,.348,.319),n.quaternion.identity().slerp(t.quaternion,.15),i.rotation.set(-1.39,.32*e,-.065*e,`YXZ`),a.rotation.y=-e*1.17;return}if(e>0)i9.copy(c.position);else{let e=E7(s.reload,.02,.2)-E7(s.reload,.71,.94);i9.set(-.012,T7(.014,l.position.y-.16,e),T7(-.27,l.position.z,e)).applyQuaternion(c.quaternion).add(c.position);let t=.125*(1-this.burn)+.071*(f.turn-f.sweep);a9.set(-.442-t-.05*f.turn,-.519-.074*this.burn+.05*f.turn,.112+.062*this.burn+.078*f.sweep+.012*e9(s.time*3)),i9.lerp(a9,u)}a9.set(e*(.68-.24*this.raise+.42*f.stabilise+.34*f.guard+.37*u),-1,.68-(o.arc.elbow*this.move*1.6+e*.85*this.elbowSwing)*d),g9(t,r,i,.348,.319),n.quaternion.identity().slerp(t.quaternion,.53),i.quaternion.copy(c.quaternion),e<0&&i.quaternion.slerp(f9.setFromEuler(m9.set(-1.29,-.15,-.18)),u),o9.subVectors(i.position,r.position).normalize().applyQuaternion(p9.copy(i.quaternion).invert());let p=Math.asin(w7(o9.x,-1,1)),m=Math.atan2(o9.y,-o9.z),h=w7(p,-.48,.48),g=w7(m,-.82,.82);a9.set(e9(h),e9(g)*t9(h),-t9(g)*t9(h)),i.quaternion.multiply(f9.setFromUnitVectors(a9,o9))}feet(e,t,n){let r=0;if(this.motion.touchdown&&t.floor){let{x:e,y:n,z:r}=this.root.position,i=n-t.floor(e,n,r)-.025,a=E7(t.speed,.1,.75)*E7(t.protection??0,0,.6);Number.isFinite(i)&&(this.hips.position.y-=w7(i*(.65+.25*a),0,.034+.012*a))}for(let{s:i,contact:a}of this.sides){if(a.update(e,t,this.root.position,this.root.rotation.y,this.gait,this.move*(1-.69*this.dodge)*(1-this.motion.slide),this.forward,this.strafe,this.dodge,this.motion.slide,this.motion.preContact),n)continue;a.resolveSwing(i9.set(i*.128,0,0).applyQuaternion(this.hips.quaternion).add(this.hips.position)),i9.set(i*.128,0,0).applyQuaternion(this.hips.quaternion).add(this.hips.position).sub(a.ankle);let o=Math.sqrt(Math.max(.16,(.982-.021*this.motion.receive)**2-i9.x**2-i9.z**2));r=Math.max(r,i9.y-o)}this.weight=e===0?Math.min(r,.16):C7(this.weight,Math.min(r,.16),r>this.weight?46+260*this.motion.receive:19,e),this.hips.position.y-=this.weight}poseLeg({s:e,thigh:t,shin:n,boot:r,contact:i,launchAnkle:a,launchBoot:o},s){t.position.set(e*.128,0,0).applyQuaternion(this.hips.quaternion).add(this.hips.position);let c=this.motion;if(c.leaving&&(a.copy(r.position),o.copy(r.quaternion)),i9.copy(i.ankle).lerp(a,c.carry),i9.y-=c.lift+c.airOffset,a9.set(e*(.16+i.arc.knee*this.move*1.35)+this.strafe*this.move*.28,0,-1),g9(t,n,r,n9,r9),r.rotation.set(i.pitch,i.yaw,i.roll,`YXZ`),c.carry>0&&r.quaternion.slerp(o,c.carry),c.legMix<1e-4)return;let l=c.leg(e,this.cruise,this.burn,this.thrust,s)+.145*this.dodge*e,u=e*(.056+.069*(1-this.cruise))+.12*c.sweep+.095*c.lateral;f9.copy(this.hips.quaternion).multiply(p9.setFromEuler(m9.set(l,0,u,`ZXY`))),t.quaternion.slerp(f9,c.legMix),f9.multiply(p9.setFromEuler(m9.set(-c.flex,0,0))),n.quaternion.slerp(f9,c.legMix),f9.multiply(p9.setFromEuler(m9.set(c.toe,-.085*e,0))),r.quaternion.slerp(f9,c.legMix),n.position.set(0,-.495,0).applyQuaternion(t.quaternion).add(t.position),r.position.set(0,-.489,0).applyQuaternion(n.quaternion).add(n.position)}exhaustSample(){let{plume:e}=this.sides[0];return[Number(e.visible),e.scale.y,e.material.opacity]}poseEngine({s:e,pod:t,vane:n,bell:r,plume:i,halo:a,heel:o,boot:s},c){let{bank:l,time:u,vertical:d}=c,f=!!this.joints.Rotor,p=c.protection??0,m=Math.max(this.thrust,p),h=f?.106*m+.034*this.cruise:.043*this.power+.131*m+.05*this.cruise;t.position.x=e*((f?.123:.242)+h),t.position.z=(f?.224:.299)+.053*m,t.scale.setScalar(f?1:.922+.078*m),t.rotation.z=-e*((f?.043:.095)+.167*m),n.rotation.z=e*((f?-1.49:-1.115)+.946*m+.206*this.burn-.52*this.raise*m)-l*.164*m;let g=this.motion;n.rotation.x=(-.19+.19*e*g.turn-.18*g.braking-.32*g.flare)*m,r.rotation.set(-.095+.178*this.cruise+m*(.26*g.braking-.12*g.extension+.19*g.flare),0,-t.rotation.z+.125*g.turn+.141*g.lateral+e*(.085+.15*this.cruise)),i.visible=a.visible=m>.04;let _=.96+.055*e9(u*62+e)+.052*e9(u*39);i.scale.y=m*_*(.84+.73*this.cruise+1.3*this.burn+.026*Math.max(0,d)+.27*g.launch+.13*e*g.turn)*(1-.64*E7(g.receive,.38,.95)*g.flare),i.material.opacity=m*(.66+.24*this.burn),a.scale.setScalar(_*((f?.59:.82)+.27*this.cruise+.45*this.burn)),a.material.opacity=m*(.79+.21*this.burn);let v=f?.66:1;if(i.scale.x=i.scale.z=v*(1+.52*p),p>0){let e=E7(p,0,.61),t=Math.min(2.72,1.14+(c.clearance??0)*.92);r.rotation.x=T7(r.rotation.x,.082,e),i.scale.y=T7(i.scale.y,_*t*(.72+.28*p),e),i.material.opacity=Math.max(i.material.opacity,e*.96),a.scale.multiplyScalar(1+.59*p),a.material.opacity=Math.max(a.material.opacity,e*.94)}let y=this.thrust*this.burn*(1-E7(g.flare,.22,.87));o.visible=y>.03,o.visible&&(o.quaternion.copy(s.quaternion).invert().multiply(this.hips.quaternion),o.scale.y=1.57*y*_,o.material.opacity=y*.9)}},v9=`
  #include <map_fragment>
  vec3 w=pow(abs(weaveDirection),vec3(3.));
  w/=max(dot(w,vec3(1.)),.0001);
  vec3 local=weavePosition*7.;
  vec3 thread=texture2D(weave,local.zy).rgb*w.x
              +texture2D(weave,local.xz).rgb*w.y
              +texture2D(weave,local.xy).rgb*w.z;
  float grain=texture2D(weave,(local.xy+.75*local.z)*.133).g;
  diffuseColor.rgb*=.94+grain*.125+(thread.r-.5)*.79;
`,y9=`
  #if NUM_DIR_LIGHTS > 0
    vec3 lightDirection=directionalLights[0].direction;
    float cosine=dot(normal,lightDirection);
    vec3 depth=vec3(.48,.23,.16);
    vec3 scatter=max(vec3(0.),(cosine+depth)/(1.+depth))-max(cosine,0.);
    vec3 bounced=diffuseColor.rgb*directionalLights[0].color*RECIPROCAL_PI;
    outgoingLight+=bounced*scatter*.52;
  #endif
  // Ambient visibility decreases where the nape meets either cloth collar.
  float cowl=smoothstep(-.045,.018,walkerSurface.y);
  float sides=smoothstep(.047,.058,abs(walkerSurface.x));
  float lowerJaw=1.-smoothstep(.006,.064,abs(walkerSurface.y-.012));
  outgoingLight+=diffuseColor.rgb*vec3(.042,.024,.014);
  outgoingLight+=vec3(.018,.011,.008)*lowerJaw*sides;
  outgoingLight*=.46+.54*cowl;
  #include <opaque_fragment>
`,b9=`
  #if NUM_DIR_LIGHTS > 0
    vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
    float glint=pow(max(0.,dot(h,normalize(cornealNormal))),352.);
    float rim=pow(max(0.,dot(normalize(vViewPosition),normalize(cornealNormal))),5.);
    outgoingLight+=directionalLights[0].color*.18*glint+vec3(.009,.012,.015)*rim;
    vec3 centre=normalize(vViewPosition);
    vec3 skyDir=normalize(centre+vec3(.255,.21,0.));
    float skylight=pow(max(0.,dot(skyDir,normalize(cornealNormal))),110.);
    // The atlas includes the eyelid occlusion. Keep the corneal reflection separate.
    outgoingLight+=diffuseColor.rgb*vec3(.27,.22,.18)+vec3(.155,.155,.143)*skylight;
  #endif
  #include <opaque_fragment>
`;function x9(e){let t=function(){let e=new Uint8Array(262144),t=731391;for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=(n*256+r)*4;t=Math.imul(t,1664525)+0x3c6ef35f>>>0;let a=r&3?.04:-.11,o=(r+n*3&7)<4?.083:-.083,s=t/4294967296-.5;e[i]=Math.round(255*(.49+a+o+.53*s)),e[i+1]=t>>>16&255,e[i+2]=t&255,e[i+3]=255}let n=new Cc(e,256,256);return n.name=`Walker canvas weave`,n.wrapS=n.wrapT=vs,n.anisotropy=4,n.magFilter=s,n.minFilter=l,n.generateMipmaps=!0,n.needsUpdate=!0,n}();for(let n of e){n.side=2,n.map&&(n.map.anisotropy=8);let e=n.name===`Skin`,r=n.name===`Dermis`,i=n.name===`Eye`,a=n.name===`Hair`||n.name===`Fibre`,o=n.name===`WaxedCanvas`||n.name===`Hide`;if(n.name===`Fibre`&&(n.transparent=!1,n.depthWrite=!0,n.alphaTest=.31),n.envMapIntensity=a?.34:e?.82:1,r||i){r?(n.normalScale.setScalar(.69),n.envMapIntensity=.61):(n.envMapIntensity=.52,n.roughness=.36),n.onBeforeCompile=e=>{if(r){let t=`varying vec3 walkerSurface;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
walkerSurface=position;`),e.fragmentShader=t+e.fragmentShader}if(i){let t=`varying vec3 cornealNormal;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`
            #include <begin_vertex>
            vec2 axis=vec2(position.x-sign(position.x)*.029621,position.y-.10989);
            cornealNormal=normalMatrix*vec3(axis,-.0061);
          `),e.fragmentShader=t+e.fragmentShader}e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,r?y9:b9)},n.customProgramCacheKey=()=>`walker-051-`+n.name;continue}if(!e&&!a&&!o)continue;let s=e?.28:a?.24:.18;n.onBeforeCompile=e=>{if(o){let n=`varying vec3 weavePosition, weaveDirection;
`;e.uniforms.weave={value:t},e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
weavePosition=position;weaveDirection=normal;`),e.fragmentShader=n+`uniform sampler2D weave;
`+e.fragmentShader.replace(`#include <map_fragment>`,v9).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor*=.84+.29*thread.b;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(normal+.18*vec3(dFdx(thread.r),dFdy(thread.r),0.));`)}n.name===`Fibre`&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
          #if NUM_DIR_LIGHTS > 0
            vec3 strand=dFdx(vViewPosition)*dFdy(vMapUv.x)-dFdy(vViewPosition)*dFdx(vMapUv.x);
            strand/=max(length(strand),1e-10);
            vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
            float angle=dot(h,strand);
            float gloss=pow(max(0.,1.-angle*angle),40.);
            float bands=vMapUv.x*680.+1.7*sin(vMapUv.y*15.);
            float taper=1.-smoothstep(1.,4.,fwidth(bands));
            outgoingLight*=1.+taper*(.16*sin(bands)+.11*cos(.371*bands));
            outgoingLight+=directionalLights[0].color*gloss*.014*sqrt(diffuseColor.rgb);
          #endif
          #include <opaque_fragment>
        `)),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,diffuseColor.rgb,`+s.toFixed(2)+`);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`walker-051-`+n.name}}function S9(){let e=new Uint8Array(262144),t=731391;for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=(n*256+r)*4;t=Math.imul(t,1664525)+0x3c6ef35f>>>0;let a=r&3?.04:-.11,o=(r+n*3&7)<4?.083:-.083,s=t/4294967296-.5;e[i]=Math.round(255*(.49+a+o+.53*s)),e[i+1]=t>>>16&255,e[i+2]=t&255,e[i+3]=255}let n=new Cc(e,256,256);return n.name=`Walker canvas weave`,n.wrapS=n.wrapT=vs,n.anisotropy=4,n.magFilter=s,n.minFilter=l,n.generateMipmaps=!0,n.needsUpdate=!0,n}var C9=`
  #include <map_fragment>
  vec3 w=pow(abs(weaveDirection),vec3(3.));
  w/=max(dot(w,vec3(1.)),.0001);
  vec3 local=weavePosition*7.;
  vec3 thread=texture2D(weave,local.zy).rgb*w.x
              +texture2D(weave,local.xz).rgb*w.y
              +texture2D(weave,local.xy).rgb*w.z;
  float grain=texture2D(weave,(local.xy+.75*local.z)*.133).g;
  diffuseColor.rgb*=.94+grain*.125+(thread.r-.5)*.79;
`,w9=`
  #if NUM_DIR_LIGHTS > 0
    vec3 lightDirection=directionalLights[0].direction;
    float cosine=dot(normal,lightDirection);
    vec3 depth=vec3(.48,.23,.16);
    vec3 scatter=max(vec3(0.),(cosine+depth)/(1.+depth))-max(cosine,0.);
    vec3 bounced=diffuseColor.rgb*directionalLights[0].color*RECIPROCAL_PI;
    outgoingLight+=bounced*scatter*.52;
  #endif
  // Ambient visibility decreases where the nape meets either cloth collar.
  float cowl=smoothstep(-.045,.018,walkerSurface.y);
  float sides=smoothstep(.047,.058,abs(walkerSurface.x));
  float lowerJaw=1.-smoothstep(.006,.064,abs(walkerSurface.y-.012));
  outgoingLight+=diffuseColor.rgb*vec3(.049,.030,.015);
  outgoingLight+=vec3(.018,.011,.008)*lowerJaw*sides;
  outgoingLight*=.46+.54*cowl;
  #include <opaque_fragment>
`,T9=`
  #if NUM_DIR_LIGHTS > 0
    vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
    float glint=pow(max(0.,dot(h,normalize(cornealNormal))),570.);
    float rim=pow(max(0.,dot(normalize(vViewPosition),normalize(cornealNormal))),5.);
    outgoingLight+=directionalLights[0].color*.086*glint+vec3(.004,.004,.004)*rim;
    vec3 centre=normalize(vViewPosition);
    vec3 skyDir=normalize(centre+vec3(.255,.21,0.));
    float skylight=pow(max(0.,dot(skyDir,normalize(cornealNormal))),210.);
    // The atlas includes the eyelid occlusion. Keep the corneal reflection separate.
    outgoingLight+=diffuseColor.rgb*vec3(.34,.30,.21)+vec3(.195,.195,.185)*skylight;
  #endif
  #include <opaque_fragment>
`;function E9(e){let t;for(let n of e){n.side=2,n.map&&(n.map.anisotropy=8);let e=n.name===`Skin`,r=n.name===`Dermis`,i=n.name===`Eye`,a=[`Hair`,`Fibre`,`Groom`,`Lashes`].includes(n.name),o=n.name===`WaxedCanvas`||n.name===`Hide`;if(n.name===`Fibre`&&(n.transparent=!1,n.depthWrite=!0,n.alphaTest=.31),n.envMapIntensity=a?.34:e?.82:1,r||i){r?(n.normalScale.setScalar(.75),n.envMapIntensity=.52):(n.envMapIntensity=.2,n.roughness=.275),n.onBeforeCompile=e=>{if(r){let t=`varying vec3 walkerSurface;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
walkerSurface=position;`),e.fragmentShader=t+e.fragmentShader}if(i){let t=`varying vec3 cornealNormal;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`
            #include <begin_vertex>
            vec2 axis=vec2(position.x-sign(position.x)*.029621,position.y-.10989);
            cornealNormal=normalMatrix*vec3(axis,-.0061);
          `),e.fragmentShader=t+e.fragmentShader}e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,r?w9:T9)},n.customProgramCacheKey=()=>`walker-051-polish-`+n.name;continue}if(!e&&!a&&!o)continue;if(o&&n.normalMap&&n.roughnessMap){n.normalMap.anisotropy=n.roughnessMap.anisotropy=8;continue}let s=e?.28:a?.24:.18;n.onBeforeCompile=e=>{if(o){let n=`varying vec3 weavePosition, weaveDirection;
`;e.uniforms.weave={value:t??=S9()},e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
weavePosition=position;weaveDirection=normal;`),e.fragmentShader=n+`uniform sampler2D weave;
`+e.fragmentShader.replace(`#include <map_fragment>`,C9).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor*=.84+.29*thread.b;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(normal+.18*vec3(dFdx(thread.r),dFdy(thread.r),0.));`)}n.name===`Fibre`&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
          #if NUM_DIR_LIGHTS > 0
            vec3 strand=dFdx(vViewPosition)*dFdy(vMapUv.x)-dFdy(vViewPosition)*dFdx(vMapUv.x);
            strand/=max(length(strand),1e-10);
            vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
            float angle=dot(h,strand);
            float gloss=pow(max(0.,1.-angle*angle),40.);
            diffuseColor.rgb*=vec3(1.16,1.11,1.07);
            float bands=vMapUv.x*680.+1.7*sin(vMapUv.y*15.);
            float taper=1.-smoothstep(1.,4.,fwidth(bands));
            outgoingLight*=1.11+taper*(.16*sin(bands)+.11*cos(.371*bands));
            outgoingLight+=directionalLights[0].color*gloss*.025*sqrt(diffuseColor.rgb);
          #endif
          #include <opaque_fragment>
        `)),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,diffuseColor.rgb,`+s.toFixed(2)+`);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`walker-051-polish-`+n.name}}var eS={candidate:JSON.parse(`{"relaxed":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.1285641,0.0610645,-0.05322545,0.98838735],"Digit1_1L":[0.33805382,0.25575778,-0.32372546,0.84587795],"Digit1_2L":[-0.12874618,-0.1026585,0.13716698,0.97676551],"Digit1_3L":[-0.13388418,-0.08989067,0.11191431,0.98054576],"Digit2_1L":[0.00170153,0.10262512,-0.11449403,0.98810744],"Digit2_2L":[0.0565657,0.12801151,-0.13646062,0.98070991],"Digit2_3L":[0.08116249,0.12639944,-0.12366524,0.98088884],"Digit3_1L":[0.03167658,0.11068218,-0.12691465,0.98521006],"Digit3_2L":[0.08348162,0.15453808,-0.17154522,0.96939218],"Digit3_3L":[0.11307909,0.13904908,-0.13205417,0.97490525],"Digit4_1L":[0.03428661,0.1414189,-0.1614477,0.97609413],"Digit4_2L":[0.09052005,0.14083067,-0.14842887,0.97464955],"Digit4_3L":[0.10852354,0.11599687,-0.10064692,0.98215973],"Digit5_1L":[0.0149368,0.11513808,-0.12995233,0.98469919],"Digit5_2L":[0.05939686,0.10924577,-0.11654417,0.98537046],"Digit5_3L":[0.10073513,0.12564041,-0.11998657,0.97962761],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.1285641,-0.0610645,0.05322545,0.98838735],"Digit1_1R":[0.33805382,-0.25575778,0.32372546,0.84587795],"Digit1_2R":[-0.12874618,0.1026585,-0.13716698,0.97676551],"Digit1_3R":[-0.13388418,0.08989067,-0.11191431,0.98054576],"Digit2_1R":[0.00170153,-0.10262512,0.11449403,0.98810744],"Digit2_2R":[0.0565657,-0.12801151,0.13646062,0.98070991],"Digit2_3R":[0.08116249,-0.12639944,0.12366524,0.98088884],"Digit3_1R":[0.03167658,-0.11068218,0.12691465,0.98521006],"Digit3_2R":[0.08348162,-0.15453808,0.17154522,0.96939218],"Digit3_3R":[0.11307909,-0.13904908,0.13205417,0.97490525],"Digit4_1R":[0.03428661,-0.1414189,0.1614477,0.97609413],"Digit4_2R":[0.09052005,-0.14083067,0.14842887,0.97464955],"Digit4_3R":[0.10852354,-0.11599687,0.10064692,0.98215973],"Digit5_1R":[0.0149368,-0.11513808,0.12995233,0.98469919],"Digit5_2R":[0.05939686,-0.10924577,0.11654417,0.98537046],"Digit5_3R":[0.10073513,-0.12564041,0.11998657,0.97962761]},"neutral":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.1285641,0.0610645,-0.05322545,0.98838735],"Digit1_1L":[0.39762154,0.23550799,-0.19681793,0.86469406],"Digit1_2L":[-0.11237302,-0.11078954,0.04549909,0.9864217],"Digit1_3L":[-0.0849212,-0.10528882,0.02818071,0.99040824],"Digit2_1L":[0.00434811,0.10129158,-0.02581349,0.99451238],"Digit2_2L":[0.00668292,0.12423895,-0.01612221,0.99209893],"Digit2_3L":[0.01561547,0.12129551,-0.02100928,0.99227124],"Digit3_1L":[-0.00394004,0.11296713,-0.02730871,0.99321562],"Digit3_2L":[0.00763561,0.16105491,-0.01569045,0.98679125],"Digit3_3L":[0.01798549,0.1431258,-0.01901433,0.98935843],"Digit4_1L":[-0.01162877,0.14376651,-0.02922645,0.9891116],"Digit4_2L":[0.00833423,0.14511192,-0.01532177,0.98926151],"Digit4_3L":[0.01811184,0.1220384,-0.01887764,0.99218059],"Digit5_1L":[-0.02962023,0.1157928,-0.03200305,0.99231577],"Digit5_2L":[0.00686211,0.11024413,-0.01600055,0.99375206],"Digit5_3L":[0.01566489,0.13034892,-0.0208928,0.99112427],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.1285641,-0.0610645,0.05322545,0.98838735],"Digit1_1R":[0.39762154,-0.23550799,0.19681793,0.86469406],"Digit1_2R":[-0.11237302,0.11078954,-0.04549909,0.9864217],"Digit1_3R":[-0.0849212,0.10528882,-0.02818071,0.99040824],"Digit2_1R":[0.00434811,-0.10129158,0.02581349,0.99451238],"Digit2_2R":[0.00668292,-0.12423895,0.01612221,0.99209893],"Digit2_3R":[0.01561547,-0.12129551,0.02100928,0.99227124],"Digit3_1R":[-0.00394004,-0.11296713,0.02730871,0.99321562],"Digit3_2R":[0.00763561,-0.16105491,0.01569045,0.98679125],"Digit3_3R":[0.01798549,-0.1431258,0.01901433,0.98935843],"Digit4_1R":[-0.01162877,-0.14376651,0.02922645,0.9891116],"Digit4_2R":[0.00833423,-0.14511192,0.01532177,0.98926151],"Digit4_3R":[0.01811184,-0.1220384,0.01887764,0.99218059],"Digit5_1R":[-0.02962023,-0.1157928,0.03200305,0.99231577],"Digit5_2R":[0.00686211,-0.11024413,0.01600055,0.99375206],"Digit5_3R":[0.01566489,-0.13034892,0.0208928,0.99112427]},"fist":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.1285641,0.0610645,-0.05322545,0.98838735],"Digit1_1L":[0.38848791,0.20843664,-0.37861556,0.81380695],"Digit1_2L":[-0.3706097,-0.15507479,-0.15672901,0.90223956],"Digit1_3L":[-0.32684809,0.07325961,-0.3127867,0.8888014],"Digit2_1L":[0.08868819,0.0905235,-0.60930073,0.78274685],"Digit2_2L":[0.2408357,0.11835927,-0.58099902,0.76839405],"Digit2_3L":[0.34619874,0.1188989,-0.46578068,0.80564123],"Digit3_1L":[0.11287743,0.08702619,-0.62598264,0.76670128],"Digit3_2L":[0.27833563,0.12406088,-0.57194823,0.76158607],"Digit3_3L":[0.41355413,0.11398339,-0.43721196,0.79045963],"Digit4_1L":[0.1174461,0.12228409,-0.61831552,0.76742363],"Digit4_2L":[0.30052438,0.13405433,-0.55249166,0.7658118],"Digit4_3L":[0.41639185,0.11762147,-0.4340024,0.79020566],"Digit5_1L":[0.10383401,0.09595055,-0.6068576,0.78213537],"Digit5_2L":[0.25594342,0.09418955,-0.59678078,0.7546351],"Digit5_3L":[0.33972538,0.11577107,-0.45310587,0.81601399],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.1285641,-0.0610645,0.05322545,0.98838735],"Digit1_1R":[0.38848791,-0.20843664,0.37861556,0.81380695],"Digit1_2R":[-0.3706097,0.15507479,0.15672901,0.90223956],"Digit1_3R":[-0.32684809,-0.07325961,0.3127867,0.8888014],"Digit2_1R":[0.08868819,-0.0905235,0.60930073,0.78274685],"Digit2_2R":[0.2408357,-0.11835927,0.58099902,0.76839405],"Digit2_3R":[0.34619874,-0.1188989,0.46578068,0.80564123],"Digit3_1R":[0.11287743,-0.08702619,0.62598264,0.76670128],"Digit3_2R":[0.27833563,-0.12406088,0.57194823,0.76158607],"Digit3_3R":[0.41355413,-0.11398339,0.43721196,0.79045963],"Digit4_1R":[0.1174461,-0.12228409,0.61831552,0.76742363],"Digit4_2R":[0.30052438,-0.13405433,0.55249166,0.7658118],"Digit4_3R":[0.41639185,-0.11762147,0.4340024,0.79020566],"Digit5_1R":[0.10383401,-0.09595055,0.6068576,0.78213537],"Digit5_2R":[0.25594342,-0.09418955,0.59678078,0.7546351],"Digit5_3R":[0.33972538,-0.11577107,0.45310587,0.81601399]},"flex":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.12716213,0.04455099,-0.1735117,0.97557098],"Digit1_1L":[0.33805382,0.25575778,-0.32372546,0.84587795],"Digit1_2L":[-0.12874618,-0.1026585,0.13716698,0.97676551],"Digit1_3L":[-0.13388418,-0.08989067,0.11191431,0.98054576],"Digit2_1L":[0.00170153,0.10262512,-0.11449403,0.98810744],"Digit2_2L":[0.0565657,0.12801151,-0.13646062,0.98070991],"Digit2_3L":[0.08116249,0.12639944,-0.12366524,0.98088884],"Digit3_1L":[0.03167658,0.11068218,-0.12691465,0.98521006],"Digit3_2L":[0.08348162,0.15453808,-0.17154522,0.96939218],"Digit3_3L":[0.11307909,0.13904908,-0.13205417,0.97490525],"Digit4_1L":[0.03428661,0.1414189,-0.1614477,0.97609413],"Digit4_2L":[0.09052005,0.14083067,-0.14842887,0.97464955],"Digit4_3L":[0.10852354,0.11599687,-0.10064692,0.98215973],"Digit5_1L":[0.0149368,0.11513808,-0.12995233,0.98469919],"Digit5_2L":[0.05939686,0.10924577,-0.11654417,0.98537046],"Digit5_3L":[0.10073513,0.12564041,-0.11998657,0.97962761],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.12716213,-0.04455099,0.1735117,0.97557098],"Digit1_1R":[0.33805382,-0.25575778,0.32372546,0.84587795],"Digit1_2R":[-0.12874618,0.1026585,-0.13716698,0.97676551],"Digit1_3R":[-0.13388418,0.08989067,-0.11191431,0.98054576],"Digit2_1R":[0.00170153,-0.10262512,0.11449403,0.98810744],"Digit2_2R":[0.0565657,-0.12801151,0.13646062,0.98070991],"Digit2_3R":[0.08116249,-0.12639944,0.12366524,0.98088884],"Digit3_1R":[0.03167658,-0.11068218,0.12691465,0.98521006],"Digit3_2R":[0.08348162,-0.15453808,0.17154522,0.96939218],"Digit3_3R":[0.11307909,-0.13904908,0.13205417,0.97490525],"Digit4_1R":[0.03428661,-0.1414189,0.1614477,0.97609413],"Digit4_2R":[0.09052005,-0.14083067,0.14842887,0.97464955],"Digit4_3R":[0.10852354,-0.11599687,0.10064692,0.98215973],"Digit5_1R":[0.0149368,-0.11513808,0.12995233,0.98469919],"Digit5_2R":[0.05939686,-0.10924577,0.11654417,0.98537046],"Digit5_3R":[0.10073513,-0.12564041,0.11998657,0.97962761]},"extend":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.12562588,0.09112792,0.18792243,0.96984482],"Digit1_1L":[0.33805382,0.25575778,-0.32372546,0.84587795],"Digit1_2L":[-0.12874618,-0.1026585,0.13716698,0.97676551],"Digit1_3L":[-0.13388418,-0.08989067,0.11191431,0.98054576],"Digit2_1L":[0.00170153,0.10262512,-0.11449403,0.98810744],"Digit2_2L":[0.0565657,0.12801151,-0.13646062,0.98070991],"Digit2_3L":[0.08116249,0.12639944,-0.12366524,0.98088884],"Digit3_1L":[0.03167658,0.11068218,-0.12691465,0.98521006],"Digit3_2L":[0.08348162,0.15453808,-0.17154522,0.96939218],"Digit3_3L":[0.11307909,0.13904908,-0.13205417,0.97490525],"Digit4_1L":[0.03428661,0.1414189,-0.1614477,0.97609413],"Digit4_2L":[0.09052005,0.14083067,-0.14842887,0.97464955],"Digit4_3L":[0.10852354,0.11599687,-0.10064692,0.98215973],"Digit5_1L":[0.0149368,0.11513808,-0.12995233,0.98469919],"Digit5_2L":[0.05939686,0.10924577,-0.11654417,0.98537046],"Digit5_3L":[0.10073513,0.12564041,-0.11998657,0.97962761],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.12562588,-0.09112792,-0.18792243,0.96984482],"Digit1_1R":[0.33805382,-0.25575778,0.32372546,0.84587795],"Digit1_2R":[-0.12874618,0.1026585,-0.13716698,0.97676551],"Digit1_3R":[-0.13388418,0.08989067,-0.11191431,0.98054576],"Digit2_1R":[0.00170153,-0.10262512,0.11449403,0.98810744],"Digit2_2R":[0.0565657,-0.12801151,0.13646062,0.98070991],"Digit2_3R":[0.08116249,-0.12639944,0.12366524,0.98088884],"Digit3_1R":[0.03167658,-0.11068218,0.12691465,0.98521006],"Digit3_2R":[0.08348162,-0.15453808,0.17154522,0.96939218],"Digit3_3R":[0.11307909,-0.13904908,0.13205417,0.97490525],"Digit4_1R":[0.03428661,-0.1414189,0.1614477,0.97609413],"Digit4_2R":[0.09052005,-0.14083067,0.14842887,0.97464955],"Digit4_3R":[0.10852354,-0.11599687,0.10064692,0.98215973],"Digit5_1R":[0.0149368,-0.11513808,0.12995233,0.98469919],"Digit5_2R":[0.05939686,-0.10924577,0.11654417,0.98537046],"Digit5_3R":[0.10073513,-0.12564041,0.11998657,0.97962761]},"rotate":{"ForearmL":[0.12558837,-0.40017498,-0.12209138,0.89954513],"HandL":[-0.1285641,0.0610645,-0.05322545,0.98838735],"Digit1_1L":[0.33805382,0.25575778,-0.32372546,0.84587795],"Digit1_2L":[-0.12874618,-0.1026585,0.13716698,0.97676551],"Digit1_3L":[-0.13388418,-0.08989067,0.11191431,0.98054576],"Digit2_1L":[0.00170153,0.10262512,-0.11449403,0.98810744],"Digit2_2L":[0.0565657,0.12801151,-0.13646062,0.98070991],"Digit2_3L":[0.08116249,0.12639944,-0.12366524,0.98088884],"Digit3_1L":[0.03167658,0.11068218,-0.12691465,0.98521006],"Digit3_2L":[0.08348162,0.15453808,-0.17154522,0.96939218],"Digit3_3L":[0.11307909,0.13904908,-0.13205417,0.97490525],"Digit4_1L":[0.03428661,0.1414189,-0.1614477,0.97609413],"Digit4_2L":[0.09052005,0.14083067,-0.14842887,0.97464955],"Digit4_3L":[0.10852354,0.11599687,-0.10064692,0.98215973],"Digit5_1L":[0.0149368,0.11513808,-0.12995233,0.98469919],"Digit5_2L":[0.05939686,0.10924577,-0.11654417,0.98537046],"Digit5_3L":[0.10073513,0.12564041,-0.11998657,0.97962761],"ForearmR":[0.12558837,0.40017498,0.12209138,0.89954513],"HandR":[-0.1285641,-0.0610645,0.05322545,0.98838735],"Digit1_1R":[0.33805382,-0.25575778,0.32372546,0.84587795],"Digit1_2R":[-0.12874618,0.1026585,-0.13716698,0.97676551],"Digit1_3R":[-0.13388418,0.08989067,-0.11191431,0.98054576],"Digit2_1R":[0.00170153,-0.10262512,0.11449403,0.98810744],"Digit2_2R":[0.0565657,-0.12801151,0.13646062,0.98070991],"Digit2_3R":[0.08116249,-0.12639944,0.12366524,0.98088884],"Digit3_1R":[0.03167658,-0.11068218,0.12691465,0.98521006],"Digit3_2R":[0.08348162,-0.15453808,0.17154522,0.96939218],"Digit3_3R":[0.11307909,-0.13904908,0.13205417,0.97490525],"Digit4_1R":[0.03428661,-0.1414189,0.1614477,0.97609413],"Digit4_2R":[0.09052005,-0.14083067,0.14842887,0.97464955],"Digit4_3R":[0.10852354,-0.11599687,0.10064692,0.98215973],"Digit5_1R":[0.0149368,-0.11513808,0.12995233,0.98469919],"Digit5_2R":[0.05939686,-0.10924577,0.11654417,0.98537046],"Digit5_3R":[0.10073513,-0.12564041,0.11998657,0.97962761]}}`),previous:JSON.parse(`{"relaxed":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.08847822,0.03300644,-0.02346833,0.99525446],"Digit1_1L":[0.4034071,0.28842986,-0.42367241,0.75800562],"Digit1_2L":[-0.17881589,-0.108472,0.10411128,0.97232687],"Digit1_3L":[-0.15941717,-0.0161081,-0.08072815,0.98377317],"Digit2_1L":[0.02879767,0.17100532,-0.21210365,0.96173805],"Digit2_2L":[-0.00959308,0.14216867,-0.18503839,0.97234607],"Digit2_3L":[0.06584566,0.11867651,-0.10520892,0.98514533],"Digit3_1L":[-0.09871355,0.19352841,-0.21564536,0.9519977],"Digit3_2L":[0.04112737,0.16635124,-0.15380383,0.97312903],"Digit3_3L":[0.06661919,0.1525145,-0.12277642,0.97837991],"Digit4_1L":[-0.16926998,0.14540748,-0.14435636,0.96403617],"Digit4_2L":[0.01048285,0.16017492,-0.13581996,0.97764361],"Digit4_3L":[0.03404659,0.19779435,-0.15902057,0.96665961],"Digit5_1L":[-0.21701047,0.142478,-0.13194498,0.95665926],"Digit5_2L":[0.0088808,0.13000707,-0.09975264,0.98644251],"Digit5_3L":[-0.02404356,0.09156363,-0.07983618,0.99230254],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.08847822,-0.03300644,0.02346833,0.99525446],"Digit1_1R":[0.4034071,-0.28842986,0.42367241,0.75800562],"Digit1_2R":[-0.17881589,0.108472,-0.10411128,0.97232687],"Digit1_3R":[-0.15941717,0.0161081,0.08072815,0.98377317],"Digit2_1R":[0.02879767,-0.17100532,0.21210365,0.96173805],"Digit2_2R":[-0.00959308,-0.14216867,0.18503839,0.97234607],"Digit2_3R":[0.06584566,-0.11867651,0.10520892,0.98514533],"Digit3_1R":[-0.09871355,-0.19352841,0.21564536,0.9519977],"Digit3_2R":[0.04112737,-0.16635124,0.15380383,0.97312903],"Digit3_3R":[0.06661919,-0.1525145,0.12277642,0.97837991],"Digit4_1R":[-0.16926998,-0.14540748,0.14435636,0.96403617],"Digit4_2R":[0.01048285,-0.16017492,0.13581996,0.97764361],"Digit4_3R":[0.03404659,-0.19779435,0.15902057,0.96665961],"Digit5_1R":[-0.21701047,-0.142478,0.13194498,0.95665926],"Digit5_2R":[0.0088808,-0.13000707,0.09975264,0.98644251],"Digit5_3R":[-0.02404356,-0.09156363,0.07983618,0.99230254]},"neutral":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.08847822,0.03300644,-0.02346833,0.99525446],"Digit1_1L":[0.38963476,0.34416184,-0.197109,0.83119518],"Digit1_2L":[-0.11967472,-0.12768143,0.01938619,0.9843778],"Digit1_3L":[-0.08947343,0.00172313,0.00051795,0.99598765],"Digit2_1L":[-0.03000762,0.18739861,-0.06029303,0.97997254],"Digit2_2L":[0.00872559,0.13744298,-0.01511454,0.99035603],"Digit2_3L":[0.01803225,0.09825189,-0.01897557,0.99481732],"Digit3_1L":[-0.03868749,0.18553089,-0.06190381,0.97992325],"Digit3_2L":[0.0085509,0.13095619,-0.01521104,0.9912346],"Digit3_3L":[0.01790163,0.1102142,-0.01909346,0.99356318],"Digit4_1L":[-0.05049193,0.13433498,-0.06101739,0.98776597],"Digit4_2L":[0.00666756,0.11634153,-0.01611702,0.99305612],"Digit4_3L":[0.01556519,0.1294658,-0.02102687,0.99123871],"Digit5_1L":[-0.06801811,0.13028264,-0.06312311,0.98712486],"Digit5_2L":[0.00604404,0.08914076,-0.01632711,0.99586695],"Digit5_3L":[0.01257395,0.06155722,-0.02288656,0.99776196],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.08847822,-0.03300644,0.02346833,0.99525446],"Digit1_1R":[0.38963476,-0.34416184,0.197109,0.83119518],"Digit1_2R":[-0.11967472,0.12768143,-0.01938619,0.9843778],"Digit1_3R":[-0.08947343,-0.00172313,-0.00051795,0.99598765],"Digit2_1R":[-0.03000762,-0.18739861,0.06029303,0.97997254],"Digit2_2R":[0.00872559,-0.13744298,0.01511454,0.99035603],"Digit2_3R":[0.01803225,-0.09825189,0.01897557,0.99481732],"Digit3_1R":[-0.03868749,-0.18553089,0.06190381,0.97992325],"Digit3_2R":[0.0085509,-0.13095619,0.01521104,0.9912346],"Digit3_3R":[0.01790163,-0.1102142,0.01909346,0.99356318],"Digit4_1R":[-0.05049193,-0.13433498,0.06101739,0.98776597],"Digit4_2R":[0.00666756,-0.11634153,0.01611702,0.99305612],"Digit4_3R":[0.01556519,-0.1294658,0.02102687,0.99123871],"Digit5_1R":[-0.06801811,-0.13028264,0.06312311,0.98712486],"Digit5_2R":[0.00604404,-0.08914076,0.01632711,0.99586695],"Digit5_3R":[0.01257395,-0.06155722,0.02288656,0.99776196]},"fist":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.08847822,0.03300644,-0.02346833,0.99525446],"Digit1_1L":[0.39795923,0.30214572,-0.3760865,0.78031743],"Digit1_2L":[-0.32650745,-0.17051722,-0.23517747,0.89944899],"Digit1_3L":[-0.21401048,0.16832234,-0.39857835,0.87578678],"Digit2_1L":[0.07875808,0.1313927,-0.63344437,0.75847304],"Digit2_2L":[0.31445074,0.12858398,-0.54468572,0.7667492],"Digit2_3L":[0.39977789,0.10018393,-0.42069343,0.80818188],"Digit3_1L":[0.0949202,0.11488048,-0.65014774,0.74505073],"Digit3_2L":[0.31169641,0.10083148,-0.55447352,0.76500821],"Digit3_3L":[0.41162342,0.08768842,-0.43903026,0.79380691],"Digit4_1L":[0.04651429,0.08788146,-0.64993542,0.75345683],"Digit4_2L":[0.24042818,0.1117732,-0.58116788,0.76937968],"Digit4_3L":[-0.35784695,-0.12353621,0.48341078,-0.78930265],"Digit5_1L":[0.04752894,0.0805282,-0.63595223,0.76604241],"Digit5_2L":[0.22542699,0.07816171,-0.60896379,0.75646317],"Digit5_3L":[-0.2726928,-0.05911315,0.49634349,-0.82206291],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.08847822,-0.03300644,0.02346833,0.99525446],"Digit1_1R":[0.39795923,-0.30214572,0.3760865,0.78031743],"Digit1_2R":[-0.32650745,0.17051722,0.23517747,0.89944899],"Digit1_3R":[-0.21401048,-0.16832234,0.39857835,0.87578678],"Digit2_1R":[0.07875808,-0.1313927,0.63344437,0.75847304],"Digit2_2R":[0.31445074,-0.12858398,0.54468572,0.7667492],"Digit2_3R":[0.39977789,-0.10018393,0.42069343,0.80818188],"Digit3_1R":[0.0949202,-0.11488048,0.65014774,0.74505073],"Digit3_2R":[0.31169641,-0.10083148,0.55447352,0.76500821],"Digit3_3R":[0.41162342,-0.08768842,0.43903026,0.79380691],"Digit4_1R":[0.04651429,-0.08788146,0.64993542,0.75345683],"Digit4_2R":[0.24042818,-0.1117732,0.58116788,0.76937968],"Digit4_3R":[-0.35784695,0.12353621,-0.48341078,-0.78930265],"Digit5_1R":[0.04752894,-0.0805282,0.63595223,0.76604241],"Digit5_2R":[0.22542699,-0.07816171,0.60896379,0.75646317],"Digit5_3R":[-0.2726928,0.05911315,-0.49634349,-0.82206291]},"flex":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.09165592,0.01202974,-0.14329962,0.98535264],"Digit1_1L":[0.4034071,0.28842986,-0.42367241,0.75800562],"Digit1_2L":[-0.17881589,-0.108472,0.10411128,0.97232687],"Digit1_3L":[-0.15941717,-0.0161081,-0.08072815,0.98377317],"Digit2_1L":[0.02879767,0.17100532,-0.21210365,0.96173805],"Digit2_2L":[-0.00959308,0.14216867,-0.18503839,0.97234607],"Digit2_3L":[0.06584566,0.11867651,-0.10520892,0.98514533],"Digit3_1L":[-0.09871355,0.19352841,-0.21564536,0.9519977],"Digit3_2L":[0.04112737,0.16635124,-0.15380383,0.97312903],"Digit3_3L":[0.06661919,0.1525145,-0.12277642,0.97837991],"Digit4_1L":[-0.16926998,0.14540748,-0.14435636,0.96403617],"Digit4_2L":[0.01048285,0.16017492,-0.13581996,0.97764361],"Digit4_3L":[0.03404659,0.19779435,-0.15902057,0.96665961],"Digit5_1L":[-0.21701047,0.142478,-0.13194498,0.95665926],"Digit5_2L":[0.0088808,0.13000707,-0.09975264,0.98644251],"Digit5_3L":[-0.02404356,0.09156363,-0.07983618,0.99230254],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.09165592,-0.01202974,0.14329962,0.98535264],"Digit1_1R":[0.4034071,-0.28842986,0.42367241,0.75800562],"Digit1_2R":[-0.17881589,0.108472,-0.10411128,0.97232687],"Digit1_3R":[-0.15941717,0.0161081,0.08072815,0.98377317],"Digit2_1R":[0.02879767,-0.17100532,0.21210365,0.96173805],"Digit2_2R":[-0.00959308,-0.14216867,0.18503839,0.97234607],"Digit2_3R":[0.06584566,-0.11867651,0.10520892,0.98514533],"Digit3_1R":[-0.09871355,-0.19352841,0.21564536,0.9519977],"Digit3_2R":[0.04112737,-0.16635124,0.15380383,0.97312903],"Digit3_3R":[0.06661919,-0.1525145,0.12277642,0.97837991],"Digit4_1R":[-0.16926998,-0.14540748,0.14435636,0.96403617],"Digit4_2R":[0.01048285,-0.16017492,0.13581996,0.97764361],"Digit4_3R":[0.03404659,-0.19779435,0.15902057,0.96665961],"Digit5_1R":[-0.21701047,-0.142478,0.13194498,0.95665926],"Digit5_2R":[0.0088808,-0.13000707,0.09975264,0.98644251],"Digit5_3R":[-0.02404356,-0.09156363,0.07983618,0.99230254]},"extend":{"ForearmL":[0.16491102,0.00889157,-0.05901775,0.984501],"HandL":[-0.07823285,0.07317835,0.21545221,0.97062099],"Digit1_1L":[0.4034071,0.28842986,-0.42367241,0.75800562],"Digit1_2L":[-0.17881589,-0.108472,0.10411128,0.97232687],"Digit1_3L":[-0.15941717,-0.0161081,-0.08072815,0.98377317],"Digit2_1L":[0.02879767,0.17100532,-0.21210365,0.96173805],"Digit2_2L":[-0.00959308,0.14216867,-0.18503839,0.97234607],"Digit2_3L":[0.06584566,0.11867651,-0.10520892,0.98514533],"Digit3_1L":[-0.09871355,0.19352841,-0.21564536,0.9519977],"Digit3_2L":[0.04112737,0.16635124,-0.15380383,0.97312903],"Digit3_3L":[0.06661919,0.1525145,-0.12277642,0.97837991],"Digit4_1L":[-0.16926998,0.14540748,-0.14435636,0.96403617],"Digit4_2L":[0.01048285,0.16017492,-0.13581996,0.97764361],"Digit4_3L":[0.03404659,0.19779435,-0.15902057,0.96665961],"Digit5_1L":[-0.21701047,0.142478,-0.13194498,0.95665926],"Digit5_2L":[0.0088808,0.13000707,-0.09975264,0.98644251],"Digit5_3L":[-0.02404356,0.09156363,-0.07983618,0.99230254],"ForearmR":[0.16491102,-0.00889157,0.05901775,0.984501],"HandR":[-0.07823285,-0.07317835,-0.21545221,0.97062099],"Digit1_1R":[0.4034071,-0.28842986,0.42367241,0.75800562],"Digit1_2R":[-0.17881589,0.108472,-0.10411128,0.97232687],"Digit1_3R":[-0.15941717,0.0161081,0.08072815,0.98377317],"Digit2_1R":[0.02879767,-0.17100532,0.21210365,0.96173805],"Digit2_2R":[-0.00959308,-0.14216867,0.18503839,0.97234607],"Digit2_3R":[0.06584566,-0.11867651,0.10520892,0.98514533],"Digit3_1R":[-0.09871355,-0.19352841,0.21564536,0.9519977],"Digit3_2R":[0.04112737,-0.16635124,0.15380383,0.97312903],"Digit3_3R":[0.06661919,-0.1525145,0.12277642,0.97837991],"Digit4_1R":[-0.16926998,-0.14540748,0.14435636,0.96403617],"Digit4_2R":[0.01048285,-0.16017492,0.13581996,0.97764361],"Digit4_3R":[0.03404659,-0.19779435,0.15902057,0.96665961],"Digit5_1R":[-0.21701047,-0.142478,0.13194498,0.95665926],"Digit5_2R":[0.0088808,-0.13000707,0.09975264,0.98644251],"Digit5_3R":[-0.02404356,-0.09156363,0.07983618,0.99230254]},"rotate":{"ForearmL":[0.12558837,-0.40017498,-0.12209138,0.89954513],"HandL":[-0.08847822,0.03300644,-0.02346833,0.99525446],"Digit1_1L":[0.4034071,0.28842986,-0.42367241,0.75800562],"Digit1_2L":[-0.17881589,-0.108472,0.10411128,0.97232687],"Digit1_3L":[-0.15941717,-0.0161081,-0.08072815,0.98377317],"Digit2_1L":[0.02879767,0.17100532,-0.21210365,0.96173805],"Digit2_2L":[-0.00959308,0.14216867,-0.18503839,0.97234607],"Digit2_3L":[0.06584566,0.11867651,-0.10520892,0.98514533],"Digit3_1L":[-0.09871355,0.19352841,-0.21564536,0.9519977],"Digit3_2L":[0.04112737,0.16635124,-0.15380383,0.97312903],"Digit3_3L":[0.06661919,0.1525145,-0.12277642,0.97837991],"Digit4_1L":[-0.16926998,0.14540748,-0.14435636,0.96403617],"Digit4_2L":[0.01048285,0.16017492,-0.13581996,0.97764361],"Digit4_3L":[0.03404659,0.19779435,-0.15902057,0.96665961],"Digit5_1L":[-0.21701047,0.142478,-0.13194498,0.95665926],"Digit5_2L":[0.0088808,0.13000707,-0.09975264,0.98644251],"Digit5_3L":[-0.02404356,0.09156363,-0.07983618,0.99230254],"ForearmR":[0.12558837,0.40017498,0.12209138,0.89954513],"HandR":[-0.08847822,-0.03300644,0.02346833,0.99525446],"Digit1_1R":[0.4034071,-0.28842986,0.42367241,0.75800562],"Digit1_2R":[-0.17881589,0.108472,-0.10411128,0.97232687],"Digit1_3R":[-0.15941717,0.0161081,0.08072815,0.98377317],"Digit2_1R":[0.02879767,-0.17100532,0.21210365,0.96173805],"Digit2_2R":[-0.00959308,-0.14216867,0.18503839,0.97234607],"Digit2_3R":[0.06584566,-0.11867651,0.10520892,0.98514533],"Digit3_1R":[-0.09871355,-0.19352841,0.21564536,0.9519977],"Digit3_2R":[0.04112737,-0.16635124,0.15380383,0.97312903],"Digit3_3R":[0.06661919,-0.1525145,0.12277642,0.97837991],"Digit4_1R":[-0.16926998,-0.14540748,0.14435636,0.96403617],"Digit4_2R":[0.01048285,-0.16017492,0.13581996,0.97764361],"Digit4_3R":[0.03404659,-0.19779435,0.15902057,0.96665961],"Digit5_1R":[-0.21701047,-0.142478,0.13194498,0.95665926],"Digit5_2R":[0.0088808,-0.13000707,0.09975264,0.98644251],"Digit5_3R":[-0.02404356,-0.09156363,0.07983618,0.99230254]}}`)},tS=[`hands`,`fingers`,`wrists`,`forearm`],nS=[`eyes`,`lids`,`lashes`,`nose`,`face`,`skin`],rS=[`relaxed`,`neutralHand`,`fist`,`flex`,`extend`,`rotateArm`,`cycle`],iS=[`straight`,`lookLeft`,`lookRight`,`upward`,`downward`,`natural`],aS=[`normal`,`slow`,`opened`,`half`,`closed`],oS=e=>tS.some(t=>t===e),sS=e=>nS.some(t=>t===e),cS=[`relaxed`,`neutral`,`fist`,`relaxed`,`flex`,`extend`,`relaxed`,`rotate`],lS=class extends mm{constructor(e){super(e),this.type=_}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){if(n<8||n>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);n!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let i=new Uint8Array(4*n*r);i.length||t(4,`unable to allocate buffer space`);let a=0,o=0,s=4*n,c=new Uint8Array(4),l=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&t(1),c[0]=e[o++],c[1]=e[o++],c[2]=e[o++],c[3]=e[o++],(c[0]!=2||c[1]!=2||(c[2]<<8|c[3])!=n)&&t(3,`bad rgbe scanline format`);let r=0,d;for(;r<s&&o<e.byteLength;){d=e[o++];let n=d>128;if(n&&(d-=128),(d===0||r+d>s)&&t(3,`bad scanline data`),n){let t=e[o++];for(let e=0;e<d;e++)l[r++]=t}else l.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<n;e++){let t=0;i[a]=l[e+t],t+=n,i[a+1]=l[e+t],t+=n,i[a+2]=l[e+t],t+=n,i[a+3]=l[e+t],a+=4}u--}return i},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=ng.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=ng.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=ng.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=ng.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,h;switch(this.type){case g:h=f.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(f,t*4,e,t*4);p=e,m=g;break;case _:h=f.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(f,e*4,t,e*4);p=t,m=_;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:z,minFilter:s,magFilter:s,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},uS={neutral:[.75,.47,2.75,1.35,1.65,-.6,.7,-.85],soft:[.61,.42,3.18,.85,2.55,-.68,.6,-.7],day:[.91,.51,4.21,.2,.46,-.6,.61,-.55],rim:[.25,.24,1.29,.34,6,.26,.25,-1]};function dS(e,t,n,r){let i=new ci,a=new Map,o=[],s=new yf(.01,10,8),c=new ys({color:n,depthTest:!1,depthWrite:!1,transparent:!0});for(let n of t){let t;for(let l of n){let n=e.getObjectByName(l);if(!n)throw Error(`Missing joint `+l);let u=n.getWorldPosition(new W).sub(r);if(t&&o.push(t,u),!a.has(l)){a.set(l,u);let e=new uc(s,c);e.position.copy(u),e.renderOrder=14,i.add(e)}t=u}}let l=new eu(new mo().setFromPoints(o),new hl({color:n,depthTest:!1,depthWrite:!1,transparent:!0}));return l.renderOrder=13,i.add(l),i}var fS=class{model;armor;scene=new gi;scale=function(){let e=new ci,t=new eg(4,40,9682889,4279123);e.add(t);let n=[new W(-.56,0,0),new W(-.56,2.1,0)];for(let e=0;e<=21;e++)n.push(new W(-.56,e/10,0),new W(e%5==0?-.475:-.52,e/10,0));e.add(new eu(new mo().setFromPoints(n),new hl({color:0xcadbe5})));let r=new Cl(new mo().setFromPoints([new W(-.6,1.85,.36),new W(.6,1.85,.36)]),new hl({color:0xffab5a}));return e.add(r),e}();suit;person;joints;elapsed=0;pose;presentation;eyelids=[];sky=new _m(0xe2efff,0xcbb7a5);key=new lh;fill=new lh;edge=new lh;parts=[];constructor(e,t=!1){this.model=e,this.armor=t}async load(e){let t;this.armor?(this.suit=this.model===`baseline`?new _9:new m8,await this.suit.load(),t=this.suit.root):(this.person=await(this.model===`candidate`?x8():this.model===`previous`?x8({head:`Portrait051`,body:`Civilian051`,shade:E9}):this.model===`baseline`?ex():this.model===`checkpoint`?x8({body:`Body`,head:`Checkpoint`,shade:x9}):cx()),t=this.person.civilian,(this.model===`previous`||this.model===`candidate`)&&(this.pose=function(e,t){let n=eS[t],r=new Map,i=new Map;e.traverse(e=>{e instanceof Sc&&i.set(e.name,e)});for(let e of Object.keys(n))for(let[t,a]of Object.entries(n[e]??{})){let n=i.get(t);if(!n||a.length!==4||!a.every(Number.isFinite))throw Error(`Unknown Walker pose joint `+t);let o=r.get(n)??{relaxed:n.quaternion.clone()};o[e]=new dn().fromArray(a).normalize(),r.set(n,o)}let a;return(e,t)=>{if(e===a&&e!==`cycle`)return;a=e;let n=t/1.16,i=Math.floor(n),o=Math.min(1,(n-i)*1.55),s=o*o*(3-2*o),c=e===`neutralHand`?`neutral`:e===`rotateArm`?`rotate`:e;for(let[e,t]of r){let n=e=>t[e]??t.relaxed;c===`cycle`?e.quaternion.slerpQuaternions(n(cS[i%cS.length]),n(cS[(i+1)%cS.length]),s):e.quaternion.copy(n(c))}}}(t,this.model))),this.scene.add(t,this.scale,this.key,this.sky,this.fill,this.edge,this.key.target),this.scene.environment=e,this.scene.environmentRotation.y=1.32,this.key.target.position.set(0,1.39,0),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),Object.assign(this.key.shadow.camera,{left:-1.15,right:1.15,top:1.15,bottom:-1.15,near:.1,far:10}),this.key.shadow.camera.updateProjectionMatrix(),this.key.shadow.bias=-15e-5,this.key.shadow.normalBias=.002,this.fill.position.set(.86,.25,-.65),this.edge.position.set(.43,.45,.73);let n=new Set;t.traverse(e=>{if(!(e instanceof uc))return;let t=e.morphTargetDictionary?.Blink;t!==void 0&&e.morphTargetInfluences&&this.eyelids.push({weights:e.morphTargetInfluences,index:t});let r=Array.isArray(e.material)?e.material:[e.material];for(let e of r)if(!n.has(e)){let t=e.customProgramCacheKey();e.customProgramCacheKey=()=>this.model+`:`+t,n.add(e)}let i=!this.armor&&r.some(e=>/Hair|Fibre|Brow|Stubble|Beard|Lash|Groom/i.test(e.name)),a=r.map(e=>new ip({color:i?8946301:0xc1bab0,roughness:.75,map:null,alphaMap:e instanceof ip?e.alphaMap:null,side:e.side,vertexColors:!1}));if(i)for(let e=0;e<a.length;e++){let t=r[e];t instanceof ip&&t.alphaTest&&(a[e].map=t.map,a[e].alphaTest=t.alphaTest,a[e].onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#ifdef USE_MAP
 diffuseColor.a*=texture2D(map,vMapUv).a;
#endif`)})}this.parts.push({mesh:e,original:e.material,clay:Array.isArray(e.material)?a:a[0],hair:i})}),this.tick(0);let r=new W;this.suit?this.joints=dS(t,[[`Neck`,`Thorax`,`Pelvis`],[`Shoulder -1`,`Thorax`,`Shoulder 1`],[`Boot -1`,`Shin -1`,`Thigh -1`,`Pelvis`,`Thigh 1`,`Shin 1`,`Boot 1`]],0xffac4f,r):this.model!==`baseline`&&(this.joints=dS(t,[[`Head`,`Neck`,`Chest`,`Spine`,`Pelvis`],[`UpperArmL`,`Neck`,`UpperArmR`],[`FootL`,`ShinL`,`ThighL`,`Pelvis`,`ThighR`,`ShinR`,`FootR`]],4650718,r)),this.joints&&this.scene.add(this.joints)}isolatePalm(e){for(let{mesh:t}of this.parts)/^(Lower_|Walker_Belt|Ranger_(Fronts|Piping|Brass))/.test(t.name)&&(t.visible=!e)}configure(e,t){this.scale.visible=t||e.guides,this.joints&&(this.joints.visible=e.guides),this.presentation=e;let n=!this.armor&&oS(e.view),r=!this.armor&&!n&&![`body`,`jacket`,`shoulder`].includes(e.view),i=r?.31:n?.36:1.28;this.key.target.position.set(n?e.side===`leftHand`?-.31:.31:0,r?1.71:n?1.02:1.39,0),Object.assign(this.key.shadow.camera,{left:-i,right:i,top:i,bottom:-i}),this.key.shadow.camera.updateProjectionMatrix(),this.key.shadow.normalBias=r||n?62e-5:.002,this.key.shadow.radius=r?5:1.5;for(let t of this.parts){let{mesh:n,original:r,clay:i,hair:a}=t;n.material=e.clay?i:r,a&&(n.visible=!e.sculpt)}let[a,o,s,c,l,u,d,f]=uS[e.light];this.sky.intensity=a,this.scene.environmentIntensity=o,this.key.intensity=s,this.key.color.set(e.light===`day`?0xffe3b8:e.light===`neutral`?0xffffff:0xffece0),this.key.position.set(u*3+this.key.target.position.x,d*3+this.key.target.position.y,f*3),this.fill.intensity=c,this.fill.color.set(0xd8ecff),this.edge.intensity=l,this.edge.color.set(e.light===`rim`?0xffd49f:0xe4eeff),this.person?.gaze&&(!sS(e.view)||e.focus===`natural`?this.person.gaze():this.person.gaze(...function(e){switch(e){case`lookLeft`:return[-.00155,0];case`lookRight`:return[.00155,0];case`upward`:return[0,86e-5];case`downward`:return[0,-.00112];default:return[0,0]}}(e.focus))),this.tick(0)}tick(e){this.elapsed+=e,this.person?.update(e);let t=this.presentation;if(t&&(this.pose?.(oS(t.view)?t.gesture:`relaxed`,this.elapsed),sS(t.view)&&t.blink!==`normal`)){let e=(this.elapsed%2.8-.94)/4,n=Math.max(0,1-Math.abs(e)/(e<0?.075:.116)),r=t.blink===`slow`?n*n*(3-2*n):t.blink===`closed`?1:t.blink===`half`?.5:0;for(let{weights:e,index:t}of this.eyelids)e[t]=r}this.suit?.update(e,{speed:0,forward:0,strafe:0,grounded:!0,inspection:!0,airborne:!1,flight:!1,boost:!1,aim:!1,pitch:0,bank:0,vertical:0,recoil:0,reload:0,active:!0,time:this.elapsed})}},pS={baseline:{version:`v0.4.2`,stage:`ANIM-01.2`,build:`e5b61b0fbf0ef3e0`},candidate:{version:`v0.5.2`,stage:`CHAR-01.2`,build:`361fa389926bd930`},rejected:{version:`v0.5.0`,stage:`CHAR-01`,build:`da4578938bb8c9e6`},checkpoint:{version:`v0.5.1`,stage:`CHAR-01.1`,build:`09376b9b330e351b`},previous:{version:`v0.5.1`,stage:`CHAR-01.1`,build:`bcfc4c4454e6b726`}},mS=[`127.0.0.1`,`localhost`].includes(location.hostname),hS=e=>document.getElementById(e),gS=hS(`stage`),_S=document.querySelector(`canvas`),vS=document.querySelector(`#sheet img`),yS=new URLSearchParams(location.search),bS=yS.get(`lang`)===`en`,xS=`revision`,SS=`three`,CS=!yS.has(`paused`),wS=`board`,TS=1,ES=.55,eC=0,tC=0,nC=0,rC={light:`soft`,view:`face`,side:`rightHand`,gesture:`relaxed`,blink:`normal`,focus:`natural`,clay:!1,guides:!1,sculpt:!1},iC={previous:[`السابق`,`Previous`],revision:[`قبل وبعد`,`0.5.1 vs 0.5.2`],nose:[`الأنف`,`Nose`],lids:[`الجفون`,`Eyelids`],lashes:[`الرموش`,`Eyelashes`],hands:[`اليدان`,`Hands`],wrists:[`الرسغ`,`Wrist`],forearm:[`الساعد`,`Forearm`],fingers:[`الأصابع`,`Fingers`],sideChoice:[`اليد`,`Hand`],leftHand:[`اليسرى`,`Left`],rightHand:[`اليمنى`,`Right`],palm:[`راحة اليد`,`Palm`],dorsal:[`ظهر اليد`,`Back of hand`],gesture:[`حركة اليد`,`Hand pose`],relaxed:[`استرخاء`,`Rest`],neutralHand:[`مفرودة`,`Open`],fist:[`قبضة`,`Fist`],flex:[`ثني الرسغ`,`Flex`],extend:[`بسط الرسغ`,`Extend`],rotateArm:[`دوران الساعد`,`Pronate`],cycle:[`تتابع الحركات`,`Pose loop`],blink:[`الرمش`,`Blink`],normal:[`عادي`,`Normal`],slow:[`بطيء ×¼`,`Slow ×¼`],opened:[`مفتوح`,`Open`],half:[`منتصف`,`Half`],closed:[`مغلق`,`Closed`],focus:[`نظرة المرشّح`,`Candidate gaze`],straight:[`مستقيمة`,`Straight`],lookLeft:[`يسار`,`Left`],lookRight:[`يمين`,`Right`],upward:[`أعلى`,`Up`],downward:[`أسفل`,`Down`],natural:[`طبيعية`,`Natural`],modes:[`العرض`,`Display`],candidate:[`الجديد`,`New`],baseline:[`v0.4.2`,`v0.4.2`],rejected:[`v0.5.0`,`v0.5.0`],dual:[`مقارنة`,`Compare`],reference:[`المرجع`,`Reference`],match:[`مطابقة`,`Match`],checkpoint:[`قبل التلميع`,`Before polish`],polish:[`التلميع السابق`,`Earlier polish`],jacket:[`الملابس`,`Clothing`],shoulder:[`الكتف`,`Shoulder`],compare:[`المقارنة المتزامنة`,`Synchronised comparison`],versions:[`المعتمد والجديد`,`Accepted vs new`],declined:[`المرفوض والجديد`,`Rejected vs new`],armorPair:[`استعادة الدرع`,`Suit restoration`],measure:[`قياس الطول`,`True scale`],helmet:[`الدرع`,`WARRIOR`],eyes:[`العينان`,`Eyes`],beard:[`اللحية`,`Beard`],view:[`التأطير`,`Framing`],face:[`الوجه`,`Portrait`],body:[`الجسم كاملًا`,`Full body`],hair:[`الشعر`,`Hair`],skin:[`البشرة`,`Skin`],light:[`الإضاءة`,`Lighting`],neutral:[`محايدة`,`Neutral`],day:[`نهارية`,`Daylight`],soft:[`ناعمة`,`Softbox`],rim:[`خلفية`,`Rim`],angle:[`الزاوية`,`Angle`],front:[`أمام`,`Front`],reverseThree:[`ثلاثة أرباع عكسية`,`Opposite ¾`],otherSide:[`الجانب الآخر`,`Other side`],three:[`ثلاثة أرباع`,`¾ view`],side:[`جانب`,`Profile`],back:[`خلف`,`Rear`],options:[`الفحص`,`Inspection`],clay:[`طين محايد`,`Clay`],guides:[`محاور الجسم`,`Alignment`],sculpt:[`إخفاء الشعر`,`Hide hair`],rotate:[`دوران`,`Turntable`],board:[`لوحات التصميم`,`Concept sheets`],adam:[`آدم ووكر`,`Adam Walker`],suit:[`الدرع`,`WARRIOR`],play:[`تشغيل`,`Play`],pause:[`توقف مؤقت`,`Pause`]},aC={modes:[`revision`,`candidate`,`previous`,`baseline`,`rejected`,`helmet`,...mS?[`match`,`reference`]:[]],view:[`body`,`face`,`eyes`,`lids`,`lashes`,`nose`,`hands`,`fingers`,`wrists`,`forearm`,`hair`,`skin`,`beard`,`jacket`,`shoulder`],sideChoice:[`rightHand`,`leftHand`,`palm`,`dorsal`],gesture:[...rS],blink:[...aS],focus:[...iS],angle:[`front`,`three`,`side`,`back`,`reverseThree`,`otherSide`],light:[`neutral`,`day`,`soft`,`rim`],options:[`clay`,`guides`,`sculpt`,`rotate`],compare:[`versions`,`declined`,`polish`,`checkpoint`,`measure`,`armorPair`],board:[`adam`,`suit`]},oC={previous:new fS(`previous`),baseline:new fS(`baseline`),candidate:new fS(`candidate`),rejected:new fS(`rejected`),checkpoint:new fS(`checkpoint`),helmet:new fS(`candidate`,!0),originalSuit:new fS(`baseline`,!0)},sC=new e2({canvas:_S,alpha:!0,antialias:!0,powerPreference:`high-performance`}),cC=new nh(26,1,.01,30);sC.localClippingEnabled=!0,sC.toneMapping=4,sC.toneMappingExposure=1.04,sC.shadowMap.enabled=!0,sC.shadowMap.type=1,sC.setScissorTest(!0);var lC=!0,uC=!1,dC=!1,fC=0,pC=0,mC=!0,hC=async function(){let e=await new lS().loadAsync(`./sky/kloofendal.hdr`);return e.mapping=303,e}(),gC=new Map,_C=new Set;function vC(e){let t=gC.get(e);if(t)return t;let n=hC.then(t=>e.load(t)).then(()=>{e.tick(fC),_C.add(e)});return gC.set(e,n),n}var yC=e=>iC[e][+!!bS],bC={front:0,three:.55,side:Math.PI/2,back:Math.PI,reverseThree:-.55,otherSide:-Math.PI/2};function xC(e,t){(e===`modes`||e===`compare`)&&(xS=t,ew(),t===`match`||t===`measure`||t===`armorPair`?(rC.view=t===`match`?`face`:`body`,ES=0,SS=`front`,eC=0,uC=!1):t===`helmet`?rC.view=`body`:t!==`reference`&&rC.view===`body`&&![`revision`,`candidate`,`previous`].includes(xS)&&(rC.view=`face`)),e===`board`&&(wS=t===`suit`?`suit`:`board`,ew()),e===`view`&&xS!==`measure`&&(![`armorPair`,`helmet`].includes(xS)||[`body`,`face`].includes(t))&&(rC.view=t,oS(t)||SS!==`palm`&&SS!==`dorsal`||(SS=`front`,ES=eC=0),ew()),e===`sideChoice`&&(t===`palm`||t===`dorsal`?SS=t:rC.side=t,SS===`palm`||SS===`dorsal`)&&(ES=(rC.side===`leftHand`?1:-1)*(SS===`palm`?1:-1)*Math.PI/2,eC=0,uC=!1),e===`gesture`&&(rC.gesture=t),e===`blink`&&(rC.blink=t),e===`focus`&&(rC.focus=t),dC&&(t===`cycle`||t===`slow`||t===`normal`)&&(CS=!0),e===`light`&&(rC.light=t),e===`angle`&&(SS=t,ES=bC[t],eC=0,uC=!1),t===`rotate`&&(uC=!uC),(t===`clay`||t===`guides`||t===`sculpt`)&&(rC[t]=!rC[t]),dC&&SC()}function SC(){let e=xS===`reference`;document.documentElement.lang=bS?`en`:`ar`,document.documentElement.dir=bS?`ltr`:`rtl`,hS(`language`).textContent=bS?`العربية`:`English`;for(let e of document.querySelectorAll(`[data-en]`))e.textContent=bS?e.dataset.en:e.dataset.ar;for(let e of document.querySelectorAll(`[data-key]`))e.textContent=yC(e.dataset.key);for(let[t,n]of Object.entries(aC)){let r=oS(rC.view)&&![`measure`,`armorPair`,`helmet`].includes(xS),i=sS(rC.view)&&![`measure`,`armorPair`,`helmet`].includes(xS);t!==`modes`&&(hS(`group-`+t).hidden=t===`board`!==e||[`sideChoice`,`gesture`].includes(t)&&!r||t===`blink`&&!i||t===`gesture`&&![`previous`,`candidate`,`revision`,`match`].includes(xS)||t===`focus`&&(!i||!CC().includes(oC.candidate)));for(let e of n)hS(e).setAttribute(`aria-pressed`,String([xS,SS,rC.view,rC.light,rC.side,rC.blink,rC.gesture,rC.focus,wS===`board`?`adam`:`suit`,...rC.clay?[`clay`]:[],...rC.guides?[`guides`]:[],...rC.sculpt?[`sculpt`]:[],...uC?[`rotate`]:[]].includes(e)))}let t=xS===`armorPair`||xS===`helmet`;document.querySelector(`h1`).textContent=t?`WARRIOR`:xS===`measure`?bS?`Scale`:`المقياس`:yC(`adam`);for(let e of aC.view)hS(e).disabled=xS===`measure`||t&&![`body`,`face`].includes(e);hS(`sculpt`).disabled=t,hS(`pause`).hidden=e,hS(`pause`).textContent=CS?`Ⅱ`:`▶`,hS(`pause`).title=yC(CS?`pause`:`play`);let n=xS===`match`;if(hS(`sheet`).hidden=!(e||n),hS(`sheet`).className=n?`matching`:``,mS&&(e||n)){let t=rC.view===`body`;if(vS.src=`./`+(e?wS:`board`)+`.png`,vS.style.transform=n?``:vS.style.transform,vS.style.objectPosition=`50% 50%`,n){let[e,n,r,i,a,o,s]=t?[.422,.461,1.08,.308,0,.528,.92]:SS===`side`?[.239,.79,.46,.161,.62,.307,1]:SS===`three`?[.078,.79,.46,0,.62,.156,1]:[.153,.33,.866,0,0,.306,.614],c=1672/941,l=Math.min(gS.clientHeight/r,gS.clientWidth*.5/(o-i)/c);vS.style.clipPath=`inset(`+[a,1-o,1-s,i].map(e=>e*100+`%`).join(` `)+`)`,vS.style.height=l+`px`,vS.style.width=l*c+`px`,vS.style.transform=`translate(`+-100*e+`%,`+-100*n+`%)`}else vS.style.clipPath=``,vS.style.height=``,vS.style.width=``}gS.classList.toggle(`dual`,CC().length===2||n);let r=hS(`badges`);r.replaceChildren();for(let e of CC()){let t=e.model,n=pS[t],i=document.createElement(`div`),a=document.createElement(`span`);i.className=`badge `+(t===`candidate`?`current`:``),a.textContent=n.version+`  ·  `+n.stage+`  ·  `+n.build.slice(0,8),i.title=n.build,i.dataset.build=n.build,i.append(e.armor?`WARRIOR`:t===`rejected`?bS?`Rejected`:`المرفوض`:t===`baseline`?bS?`Accepted`:`المعتمد`:yC(t),a),r.append(i)}(function(){let e=++pC,t=CC();mC=t.some(e=>!_C.has(e)),hS(`loading`).hidden=!mC;let n=()=>{if(e===pC){for(let e of t)e.configure(rC,xS===`measure`);mC=!1,lC=!0,wC(),hS(`loading`).hidden=!0}};if(!mC)return n();Promise.all(t.map(vC)).then(n).catch(t=>{e===pC&&(hS(`loading`).textContent=bS?`Unable to load this model. Reload to retry.`:`تعذّر تحميل النموذج. أعد تحميل الصفحة للمحاولة.`,console.error(t))})})(),hS(`legend`).hidden=!rC.guides&&xS!==`measure`||e,hS(`legend`).textContent=bS?`10 cm intervals  ·  orange line at 185 cm`:`كل تدريجة ١٠ سم · الخط البرتقالي عند ١٨٥ سم`;let i=pS[xS===`polish`?`previous`:xS===`previous`||xS===`baseline`||xS===`rejected`||xS===`checkpoint`?xS:`candidate`];hS(`release`).textContent=i.version+`  /  `+i.stage+`  /  `+i.build,hS(`release`).title=i.build,lC=!0}function CC(){switch(xS){case`revision`:return[oC.previous,oC.candidate];case`versions`:return[oC.baseline,oC.candidate];case`polish`:return[oC.checkpoint,oC.previous];case`declined`:return[oC.rejected,oC.candidate];case`measure`:return[oC.candidate,oC.helmet];case`armorPair`:return[oC.originalSuit,oC.helmet];case`reference`:return[];case`match`:return[oC.candidate];case`helmet`:return[oC.helmet];default:return[oC[xS]]}}function wC(){let e=gS.clientWidth,t=gS.clientHeight,n=CC();if(mC||!e||!t||!n.length)return;let r=e/(xS===`match`?2:n.length);cC.aspect=r/t;let i=!n.some(e=>e.armor),a=rC.view===`body`,[o,s,c]={body:[i?2.32:2.62,i?.92:1.04,0],face:[i?.423:.57,i?1.672:1.862,0],hands:[.375,.957,-.056],fingers:[.245,.905,-.052],wrists:[.212,1.042,-.043],forearm:[.505,1.116,-.035],nose:[.107,1.699,-.1],lids:[.06,1.719,-.09],lashes:[.042,1.72,-.09],jacket:[.83,1.31,-.055],shoulder:[.4,1.385,-.056],skin:[.17,1.702,-.085],hair:[.28,1.768,-.025],eyes:[.102,1.718,-.088],beard:[.138,1.648,-.088]}[rC.view];cC.fov=a?26:15;let l=rC.side===`leftHand`?-1:1,u=oS(rC.view),d=u?l*(rC.view===`forearm`?.299:.314):rC.view===`shoulder`?.19:rC.view===`lashes`||rC.view===`lids`?.0301:0,f=a?.5:rC.view===`face`?.83:rC.view===`eyes`?1.11:u?.74:1.1,p=o/(2*Math.tan(cC.fov*Math.PI/360))*Math.max(1,f/cC.aspect)/TS,m=u&&Math.sin(ES)*l<-.48;cC.near=m?Math.max(.01,p-.132):.01,cC.far=m?p+.128:30,cC.updateProjectionMatrix(),cC.position.set(d+Math.sin(ES)*p*Math.cos(eC),s+Math.sin(eC)*p,c-Math.cos(ES)*p*Math.cos(eC)),cC.lookAt(d,s,c);for(let[e,i]of n.entries()){let n=xS===`match`?r:e*r;sC.setScissor(n,0,r,t),sC.setViewport(n,0,r,t),i.isolatePalm(m),sC.render(i.scene,cC)}}function TC(){sC.setPixelRatio(Math.min(2,devicePixelRatio)),sC.setSize(gS.clientWidth,gS.clientHeight,!1),xS===`match`&&SC(),lC=!0}function EC(e){TS=un.clamp(e,.65,xS===`reference`?6:3.5),hS(`zoom`).textContent=Math.round(100*TS)+`%`,xS!==`match`&&(vS.style.transform=`translate(`+tC+`px,`+nC+`px) scale(`+TS+`)`),lC=!0}function ew(){tC=nC=0,EC(1)}function tw(){ew(),xC(`angle`,`front`)}hS(`plus`).onclick=()=>EC(TS*1.16),hS(`minus`).onclick=()=>EC(TS/1.16),hS(`reset`).onclick=tw,hS(`pause`).onclick=()=>{CS=!CS,SC()},hS(`language`).onclick=()=>{bS=!bS,SC()},gS.onwheel=e=>{e.preventDefault(),EC(TS*Math.exp(-e.deltaY*.0014))},gS.ondblclick=e=>{e.target instanceof HTMLButtonElement||tw()},gS.onpointerdown=e=>{if(e.target.closest(`#tools`))return;gS.setPointerCapture(e.pointerId),uC=!1;let t=e.clientX,n=e.clientY;gS.onpointermove=e=>{if(!gS.hasPointerCapture(e.pointerId))return;let r=e.clientX-t,i=e.clientY-n;t=e.clientX,n=e.clientY,xS===`reference`?(tC+=r,nC+=i,EC(TS)):(ES+=r*.009,eC=un.clamp(eC+i*.008,-1.3,1.3),SS=`orbit`,lC=!0)}},gS.onlostpointercapture=()=>{gS.onpointermove=null,SC()},document.onkeydown=e=>{e.code===`Space`&&!(e.target instanceof HTMLButtonElement)&&(e.preventDefault(),hS(`pause`).click())},async function(){(function(){for(let[e,t]of Object.entries(aC)){let n=e===`modes`?hS(`modes`):document.createElement(`div`);if(e!==`modes`){n.className=`row`;let t=document.createElement(`div`);t.id=`group-`+e,t.className=`block`;let r=document.createElement(`h2`);r.dataset.key=e,t.append(r,n),hS(`groups`).append(t)}for(let r of t){let t=document.createElement(`button`);t.id=r,t.dataset.key=r,t.onclick=()=>xC(e,r),n.append(t)}let r=e===`compare`&&yS.get(`modes`)===`dual`?`versions`:yS.get(e);r&&t.includes(r)&&xC(e,r)}for(let e of aC.options)yS.has(e)&&xC(`options`,e);oS(rC.view)&&[`palm`,`dorsal`].includes(yS.get(`angle`)??``)&&xC(`sideChoice`,yS.get(`angle`))})(),dC=!0,TC(),SC(),wC(),new ResizeObserver(TC).observe(gS);let e=performance.now();sC.setAnimationLoop(t=>{let n=Math.min(.05,Math.max(0,(t-e)/1e3));if(e=t,!(xS===`reference`||mC)){if(CS){fC+=n;for(let e of _C)e.tick(n)}uC&&(ES+=n*.44),(lC||CS||uC)&&wC(),lC=!1}})}().catch(e=>{hS(`loading`).textContent=String(e),console.error(e)});