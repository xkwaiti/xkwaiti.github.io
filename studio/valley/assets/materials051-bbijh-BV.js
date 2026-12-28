import{H as e,U as t,b as n,lt as r}from"./three-Cg1HAh_U.js";function i(){let i=new Uint8Array(262144),a=731391;for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=(e*256+t)*4;a=Math.imul(a,1664525)+0x3c6ef35f>>>0;let r=t&3?.04:-.11,o=(t+e*3&7)<4?.083:-.083,s=a/4294967296-.5;i[n]=Math.round(255*(.49+r+o+.53*s)),i[n+1]=a>>>16&255,i[n+2]=a&255,i[n+3]=255}let o=new n(i,256,256);return o.name=`Walker canvas weave`,o.wrapS=o.wrapT=r,o.anisotropy=4,o.magFilter=e,o.minFilter=t,o.generateMipmaps=!0,o.needsUpdate=!0,o}var a=`
  #include <map_fragment>
  vec3 w=pow(abs(weaveDirection),vec3(3.));
  w/=max(dot(w,vec3(1.)),.0001);
  vec3 local=weavePosition*7.;
  vec3 thread=texture2D(weave,local.zy).rgb*w.x
              +texture2D(weave,local.xz).rgb*w.y
              +texture2D(weave,local.xy).rgb*w.z;
  float grain=texture2D(weave,(local.xy+.75*local.z)*.133).g;
  diffuseColor.rgb*=.94+grain*.125+(thread.r-.5)*.79;
`,o=`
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
`,s=`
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
`;function c(e){let t;for(let n of e){n.side=2,n.map&&(n.map.anisotropy=8);let e=n.name===`Skin`,r=n.name===`Dermis`,c=n.name===`Eye`,l=[`Hair`,`Fibre`,`Groom`,`Lashes`].includes(n.name),u=n.name===`WaxedCanvas`||n.name===`Hide`;if(n.name===`Fibre`&&(n.transparent=!1,n.depthWrite=!0,n.alphaTest=.31),n.envMapIntensity=l?.34:e?.82:1,r||c){r?(n.normalScale.setScalar(.75),n.envMapIntensity=.52):(n.envMapIntensity=.2,n.roughness=.275),n.onBeforeCompile=e=>{if(r){let t=`varying vec3 walkerSurface;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
walkerSurface=position;`),e.fragmentShader=t+e.fragmentShader}if(c){let t=`varying vec3 cornealNormal;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`
            #include <begin_vertex>
            vec2 axis=vec2(position.x-sign(position.x)*.029621,position.y-.10989);
            cornealNormal=normalMatrix*vec3(axis,-.0061);
          `),e.fragmentShader=t+e.fragmentShader}e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,r?o:s)},n.customProgramCacheKey=()=>`walker-051-polish-`+n.name;continue}if(!e&&!l&&!u)continue;if(u&&n.normalMap&&n.roughnessMap){n.normalMap.anisotropy=n.roughnessMap.anisotropy=8;continue}let d=e?.28:l?.24:.18;n.onBeforeCompile=e=>{if(u){let n=`varying vec3 weavePosition, weaveDirection;
`;e.uniforms.weave={value:t??=i()},e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
weavePosition=position;weaveDirection=normal;`),e.fragmentShader=n+`uniform sampler2D weave;
`+e.fragmentShader.replace(`#include <map_fragment>`,a).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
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
        `)),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,diffuseColor.rgb,`+d.toFixed(2)+`);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`walker-051-polish-`+n.name}}export{c as finishMaterials};