import{A as e,Cn as t,Dt as n,Et as r,Ft as C,G as a,J as o,K as s,Kt as c,Mn as l,Ot as u,Rn as d,Tt as f,V,Wt as m,Y as h,Yt as g,Z as _,ar as v,at as y,bn as b,gt as x,hn as S,i,ir as w,j,jt as E,k,kt as O,mn as D,r as A,rt as T,tt as M,wt as N,xt as P,yt as F}from"./three-C-3RNMa3.js";function I(){let e=new Uint8Array(262144),t=731391;for(let n=0;n<256;n++)for(let r=0;r<256;r++){let C=(n*256+r)*4;t=Math.imul(t,1664525)+0x3c6ef35f>>>0;let a=r&3?.04:-.11,o=(r+n*3&7)<4?.083:-.083,s=t/4294967296-.5;e[C]=Math.round(255*(.49+a+o+.53*s)),e[C+1]=t>>>16&255,e[C+2]=t&255,e[C+3]=255}let n=new c(e,256,256);return n.name=`Walker canvas weave`,n.wrapS=n.wrapT=d,n.anisotropy=4,n.magFilter=D,n.minFilter=S,n.generateMipmaps=!0,n.needsUpdate=!0,n}function L(t){let n=h.abs().pow(3),r=n.div(n.dot(u(1)).max(1e-4)),C=T.mul(7),o=F(t,C.zy).rgb.mul(r.x).add(F(t,C.xz).rgb.mul(r.y)).add(F(t,C.xy).rgb.mul(r.z)),c=F(t,C.xy.add(C.z.mul(.75)).mul(.133)).g.mul(.125).add(.94).add(o.r.sub(.5).mul(.79));return{colorNode:V.mul(c),roughnessNode:s.mul(o.b.mul(.29).add(.84)),normalNode:a.add(u(k(o.r),e(o.r).negate(),0).mul(.18)).normalize()}}var R=E(`
  fn walkerSkin(col:vec4f,albedo:vec3f,n:vec3f,p:vec3f,key:vec3f,radiance:vec3f)->vec4f{
    let cosine=dot(n,key);
    let depth=vec3f(.48,.23,.16);
    let scatter=max(vec3f(0.),(cosine+depth)/(1.+depth))-max(cosine,0.);
    let bounced=albedo*radiance*.318309886;
    let cowl=smoothstep(-.045,.018,p.y);
    let sides=smoothstep(.047,.058,abs(p.x));
    let lowerJaw=1.-smoothstep(.006,.064,abs(p.y-.012));
    let lit=col.rgb+bounced*scatter*.52+albedo*vec3f(.049,.030,.015)+vec3f(.018,.011,.008)*lowerJaw*sides;
    return vec4f(lit*(.46+.54*cowl),col.a);
  }
`),z=E(`
  fn walkerEye(col:vec4f,albedo:vec3f,v:vec3f,cornea:vec3f,eyeOffset:vec2f,lensY:f32,dome:f32,key:vec3f,radiance:vec3f)->vec4f{
    let lid=1.-smoothstep(.0004,.0049,lensY)*.48;
    let aperture=1.-smoothstep(.0085,.013,abs(eyeOffset.x));
    let lit=(col.rgb+albedo*vec3f(.19,.145,.10)*dome)*lid*(.79+.21*aperture);
    let h=normalize(normalize(v)+key);
    let glint=pow(max(dot(h,cornea),0.),1040.);
    let reflected=radiance*glint*max(dot(cornea,key),0.);
    return vec4f(lit+dome*lid*reflected*.23,col.a);
  }
`),B=E(`
  fn walkerFibre(col:vec4f,albedo:vec3f,v:vec3f,mapUV:vec2f,key:vec3f,radiance:vec3f)->vec4f{
    let axis=dpdy(v)*dpdx(mapUV.x)-dpdx(v)*dpdy(mapUV.x);
    let strand=axis/max(length(axis),1e-10);
    let h=normalize(normalize(v)+key);
    let angle=dot(h,strand);
    let gloss=pow(max(0.,1.-angle*angle),40.);
    let diffuse=albedo*vec3f(1.16,1.11,1.07);
    let bands=mapUV.x*680.+1.7*sin(mapUV.y*15.);
    let taper=1.-smoothstep(1.,4.,fwidth(bands));
    let lit=col.rgb*(1.11+taper*(.16*sin(bands)+.11*cos(.371*bands)))+radiance*gloss*.025*sqrt(diffuse);
    let hasLight=any(radiance>vec3f(0.));
    return vec4f(mix(select(col.rgb,lit,hasLight),select(albedo,diffuse,hasLight),.24),col.a);
  }
`);function p(e,t=new w){let C,s={key:N(new v(0,0,1)).onRenderUpdate(({scene:e,camera:t},n)=>{let r=e?.children.find(e=>e instanceof g);if(r&&t)return n.value.subVectors(r.position,r.target.position).transformDirection(t.matrixWorldInverse)}),radiance:N(new m).onRenderUpdate(({scene:e},t)=>{let n=e?.children.find(e=>e instanceof g);return n?t.value.copy(n.color).multiplyScalar(n.intensity):t.value.setScalar(0)}),col:M,albedo:j.rgb};for(let c of e){c.side=2,c.map&&(c.map.anisotropy=8);let e=c.name===`Skin`,l=c.name===`Dermis`,d=c.name===`Eye`,V=[`Hair`,`Fibre`,`Groom`,`Lashes`].includes(c.name),m=c.name===`WaxedCanvas`||c.name===`Hide`;if(c.name===`Fibre`&&(c.transparent=!1,c.depthWrite=!0,c.alphaTest=.31),c.envMapIntensity=V?.34:e?.82:1,l||d){if(l?(c.normalScale.setScalar(.75),c.envMapIntensity=.52):(c.envMapIntensity=.145,c.roughness=.475),l)Object.assign(c,{outputNode:R({...s,n:_,p:T})});else{let e=N(t),C=T.y.sub(.10975),l=r(n(T.x.sub(T.x.sign().mul(.0301)),C).sub(e)),d=r(P(u(l.add(e.mul(.61)),-.0078))).normalize(),V=x(.0049,.0062,l.length()).oneMinus();if(c.map){let t=F(c.map,f().add(e.div(.03219)));Object.assign(c,{colorNode:t.mul(O(N(c.color),1))})}Object.assign(c,{normalNode:o(a,d,V.mul(.47)).normalize(),outputNode:z({...s,v:y.negate(),cornea:d,eyeOffset:l,lensY:C,dome:V})})}continue}if(!e&&!V&&!m)continue;if(m&&c.normalMap&&c.roughnessMap){c.normalMap.anisotropy=c.roughnessMap.anisotropy=8;continue}let h=e?.28:V?.24:.18;m&&Object.assign(c,L(C??=I())),Object.assign(c,{outputNode:c.name===`Fibre`?B({...s,v:y.negate(),mapUV:f()}):O(o(M.rgb,j.rgb,h),M.a)})}}function H(e,t){let n=e.getObjectByName(t);if(!(n instanceof C))throw Error(`Missing Walker joint `+t);return n}async function U(e={body:`Civilian`,head:`Portrait`,shade:p}){let n=new i().setMeshoptDecoder(A),[r,C]=await Promise.all([e.body,e.head].map(e=>n.loadAsync(`./adam/`+e+`.glb`))),a=r.scene,o=C.scene;a.name=`Adam_Walker`,o.name=`Civilian_Head`;let s=new Set,c=[];function u(e){e.traverse(e=>{if(!(e instanceof b))return;e.receiveShadow=!0,e.castShadow=!0;for(let n of Array.isArray(e.material)?e.material:[e.material])n instanceof t&&s.add(n);e.morphTargetInfluences?.fill(0);let n=e.morphTargetDictionary?.Blink;n!==void 0&&e.morphTargetInfluences&&c.push({weights:e.morphTargetInfluences,index:n})})}if(u(a),u(o),!c.length)throw Error(`Missing Walker blink shapes`);let d=new w;e.shade(s,d);let f=e.shade===p,V=!1,m=H(a,`Chest`),h=H(a,`Head`),g=m.quaternion.clone(),_=h.quaternion.clone();a.updateMatrixWorld(!0),h.getWorldPosition(o.position),h.attach(o);let y=new l,x=new l,S=new v(1,0,0),j=new v(0,1,0).applyQuaternion(o.quaternion),E=0;return{civilian:a,gaze:f?(...e)=>{V=e.length===2,e.length===2&&d.set(...e).clampLength(0,.0019)}:void 0,update(e){E+=e,m.quaternion.copy(g).multiply(x.setFromAxisAngle(S,-.007*Math.sin(E*1.53))),h.quaternion.copy(_).multiply(y.setFromAxisAngle(j,.031*Math.sin(E*.79)));let t=E%8.7,n=t<4.5?t-2.7:t-6.12,r=Math.max(0,1-Math.abs(n)/(n<0?.075:.116));for(let e of c)e.weights[e.index]=r*r*(3-2*r);if(f&&!V){let e=e=>{let n=Math.min(1,Math.max(0,(t-e)/.085));return n*n*(3-2*n)},n=e(2.66)-e(3.81),r=e(6.05)-e(7.68);d.set(75e-5*n-57e-5*r,-23e-5*n+1e-4*r)}}}}export{U as t};