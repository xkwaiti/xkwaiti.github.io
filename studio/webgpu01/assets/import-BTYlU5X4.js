import{$n as e,An as t,Cn as n,Dt as y,Et as m,Gn as a,H as o,Kn as s,Mn as c,Tt as l,Z as x,ar as d,at as f,bn as p,i,jn as h,jt as g,pt as _,qn as v,r,rt as b,u,wn as S,wt as C,yn as w,yt as T}from"./three-C-3RNMa3.js";var E=g(`
  fn exoraGuides(xy:vec2f,n:vec3f,v:vec3f,base:vec3f,legacy:f32)->vec3f {
    let aa=clamp(length(fwidth(xy))*.38,.22,8.);
    let transmission=.44+.56*smoothstep(.0,.56,dot(n,normalize(v)));
    if(legacy>0.) {
      let iris=exoTrack(xy,vec2f(49,156),vec2f(83,171));
      let jaw=min(exoTrack(xy,vec2f(31,42),vec2f(47,77)),exoTrack(xy,vec2f(47,77),vec2f(66,92)));
      let spill=exp(-iris*.274)+.14*exp(-iris*.077)+.37*exp(-jaw*.270);
      let edge=pow(1.-clamp(dot(n,normalize(v)),0.,1.),3.);
      let seat=smoothstep(100.,145.,xy.y)*(1.-smoothstep(174.,205.,xy.y));
      return base+select(vec3f(.004,.144,.48)*spill,vec3f(.002,.089,.31)*(spill+.38*seat+.19*edge),legacy>1.);
    }
    let brow=min(exoTrack(xy,vec2f(49,156),vec2f(56,158)),min(
      exoTrack(xy,vec2f(56,158),vec2f(70,164)),exoTrack(xy,vec2f(70,164),vec2f(83,171))));
    let cheek=min(exoTrack(xy,vec2f(31,42),vec2f(41,67)),min(
      exoTrack(xy,vec2f(41,67),vec2f(49,79)),exoTrack(xy,vec2f(49,79),vec2f(66,92))));
    return base+transmission*(exoGuide(brow,1.64,aa)+.74*exoGuide(cheek,1.08,aa));
  }
  fn exoTrack(xy:vec2f,a:vec2f,b:vec2f)->f32 {
    let p=xy-a;
    let v=b-a;
    return length(p-v*clamp(dot(p,v)/dot(v,v),0.,1.));
  }
  fn exoGuide(d:f32,width:f32,aa:f32)->vec3f {
    let central=(1.-smoothstep(width-aa,width+aa,d))*min(1.,width*1.5/aa);
    return vec3f(.18,1.65,4.8)*central+vec3f(.002,.24,1.55)*exp(-d*.30)+vec3f(.001,.045,.24)*exp(-d*.113);
  }
`);function D(e,t=0){let n=m(y(b.x.abs().div(.914),b.y.sub(1.842)).mul(1e3));Object.assign(e,{emissiveNode:E({xy:n,n:x,v:f.negate(),base:o,legacy:t})})}var O=g(`
  fn exoraPlasma(bindPos:vec3f,viewPos:vec3f,base:vec3f,t:f32,field:texture_2d<f32>,sm:sampler)->vec3f {
    let q=bindPos-vec3f(0.,1.679,-.1975);
    let well=vec3f(q.x,dot(q.yz,vec2f(.987227,.159318)),dot(q.yz,vec2f(.159318,-.987227)))/.0254;
    let aperture=well.xy;
    let r=length(aperture);
    let depth=max(0.,1.-r*r);
    // Match bottom-up gl_FragCoord derivatives on a top-down framebuffer.
    let cameraRay=normalize(-viewPos);
    let vx=dpdx(viewPos);
    let vy=-dpdy(viewPos);
    let tangent=normalize(-vx*dpdy(aperture.y)-vy*dpdx(aperture.y));
    let vertical=normalize(vy*dpdx(aperture.x)+vx*dpdy(aperture.x));
    let drift=vec2f(dot(cameraRay,tangent),dot(cameraRay,vertical))*depth;
    let p=aperture+drift*.27;
    let a=exoSpin(.83*t-2.1*r)*p;
    let b=exoSpin(-.52*t+1.7*r)*(aperture+.10*drift);
    let sweep=textureSample(field,sm,.5+.30*b+vec2f(.142*sin(.7*t),.09*cos(t))).gr;
    let convection=textureSample(field,sm,.5+.31*a+.115*(sweep-.35)).rg;
    let plume=textureSample(field,sm,.5+.39*b+.105*(convection-.55)).rg;
    let eddies=textureSample(field,sm,.5+exoSpin(.28*t-3.1*r)*p*.67+.17*(plume-.5)).rg;
    let filament=abs(.63-(convection.x*.52+plume.x*.36+eddies.g*.30));
    let braid=exp(-filament*28.)*(.6+.52*sweep.g);
    let gas=convection.x*.61+plume.x*.47+eddies.x*.42+convection.y*.16;
    let heart=p+.115*(sweep-.44)+.083*(eddies-.35);
    let seed=exp(-dot(heart,heart)*15.);
    let wall=exp(-abs(r-.92)*48.);
    let heat=(gas*.79+.62*braid+.17*seed)*(.94+.06*sin(t*2.7));
    let coal=vec3f(.31,.009,.0005);
    let flame=vec3f(2.35,.165,.002);
    let strand=vec3f(3.6,.89,.042);
    let white=vec3f(5.7,3.7,1.02);
    var fire=mix(coal,flame,smoothstep(.11,.83,heat));
    fire=mix(fire,strand,smoothstep(.83,1.43,heat));
    fire=mix(fire,white,smoothstep(.56,1.64,seed*(.31+gas)+.41*braid));
    let hot=fire*(1.-.77*smoothstep(.80,1.,r))+wall*flame*(.32+plume.x);
    // Keep implicit texture gradients in uniform control flow. Other uses of
    // this same material (the receiver) retain their own emissive response.
    return select(base,hot,dot(well,well)<1.6);
  }
  fn exoSpin(a:f32)->mat2x2f {
    return mat2x2f(cos(a),sin(a),-sin(a),cos(a));
  }
`);function k(e,n,y){y.wrapS=y.wrapT=S;let m=C(0),a=T(y),s=C(1);Object.assign(e,{emissiveNode:O({bindPos:b,viewPos:f,base:o,t:m,field:a,sm:_(a)})});let c=new h(0xff7519,.034,.205,2);c.name=`EXORA · housing`;let x=new u({transparent:!0,depthWrite:!1,fog:!1,blending:2});x.fragmentNode=g(`
    fn exoraScatter(port:vec2f,falloff:f32,strength:f32)->vec4f{
      let w=falloff*falloff*(1.-smoothstep(.37,.49,length(port-.5)));
      return vec4f(1.,.37,.035,w*.25*strength);
    }
  `)({port:l(),falloff:a.b,strength:s});let d=new p(new t(.176,.176),x);d.name=`EXORA · scatter`,Object.assign(d.userData,{flowTime:m,strength:s,atlas:y}),d.rotation.set(.16,Math.PI,0);for(let[e,t]of[[c,.056],[d,.02]])e.position.set(0,-.042+Math.sin(.16)*t,-.1975-Math.cos(.16)*t),n.add(e);return(e,t)=>{let n=m.value+=e;s.value=.94+.11*t+.043*Math.sin(2.7*n)+.039*Math.sin(4.3*n),c.intensity=.034*s.value}}var A={rotor:[`Rotor`,0],stride:[`Thorax`,1],sprint:[`Thorax`,2],reload:[`Receiver`,3],kick:[`Thorax`,4],hit:[`Thorax`,5],touchdown:[`Thorax`,6],lookout:[`Helmet`,7]},j=class{data=new Map;delta=new c;rotation=new c;constructor(e){for(let t of Object.keys(A)){let[n,y]=A[t],m=e.tracks.find(e=>e.name===n+`.quaternion`);if(!m||m.times.length!==385)throw Error(`Missing EXO-01 take `+t);let a=[],o=m.values;for(let e=0;e<=48;e++){let t=4*(y*48+e);a.push(new c(o[t],o[t+2],-o[t+1],o[t+3]).normalize())}this.data.set(t,a)}}add(e,t,n,y=1){if(y<=1e-5)return;let m=this.data.get(t),a=48*Math.max(0,Math.min(1,n)),o=Math.min(47,Math.floor(a));this.delta.slerpQuaternions(m[o],m[o+1],a-o),e.multiply(y>=1?this.delta:this.rotation.identity().slerp(this.delta,y))}};async function M(t,y,m=`current`){let[o,c]=await Promise.all([new i().setMeshoptDecoder(r).loadAsync(m===`accepted`?`./warrior/accepted.glb`:m===`armor01`?`./warrior/armor01.glb`:`./warrior/EXO-01.glb`),m===`current`?new e().loadAsync(`./warrior/EXORA.png`):null]),l=[];o.scene.updateMatrixWorld(!0),o.scene.traverse(e=>{e instanceof s&&l.push(e)});let x=l[0]?.skeleton;if(!x||x.bones.length!==Object.keys(y).length)throw Error(`EXO-01 armature mismatch`);let f=[],p=x.bones.map(e=>{if(!Object.hasOwn(y,e.name))throw Error(`Unknown EXO-01 joint `+e.name);return f.push(new w().makeTranslation(e.getWorldPosition(new d).negate())),y[e.name]}),h=new a(p,f),g=new j(o.animations[0]),_=l.find(e=>!Array.isArray(e.material)&&e.material.name===`exora`)?.material,b=l.find(e=>!Array.isArray(e.material)&&e.material.name===`core`)?.material;if(!(_ instanceof n))throw Error(`Missing EXORA material`);if(!(b instanceof n))throw Error(`Missing EXORA core`);for(let e of l)e.material instanceof n&&e.material.name===`optic`&&D(e.material,c?0:m===`armor01`?2:1),e.bind(h,new w),e.boundingSphere=new v(new d(0,1,0),2.4),e.castShadow=e.receiveShadow=e.material!==_&&e.material!==b,t.add(e);let u=_.emissiveIntensity,S=b.emissiveIntensity,C=c?k(b,y.Thorax,c):null,T=0;return{takes:g,update(e,t,n){C?.(e,t),T=(T+e*(t*.38+n*.845))%1,g.add(y.Rotor.quaternion.identity(),`rotor`,T),_.emissiveIntensity=u*(.08+.88*t+.21*n),b.emissiveIntensity=S*(.12+t*(.92+.1*Math.sin(T*Math.PI*2))+.2*n)}}}export{M as t};