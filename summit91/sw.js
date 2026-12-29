// EXORIS {"version":"v0.9.1","stage":"OPT-01.1","build":"02fa3a0902c48ddb","source":"1e836f9d03363450509cf1eff642e2869d2332d516ce73ff33c732a13fcf88df"}
// Upgrades wait for old clients to close. A failed install preserves the working cache.
const base=new URL(self.registration.scope).pathname
const prefix=base==='/'?'exoris-first-flight-':'exoris-preview-'+base+'-'
const cacheId=base==='/'?'exoris-first-flight-02fa3a0902c48ddb':prefix+'02fa3a0902c48ddb'
const files=["/adam/Civilian.glb","/adam/Portrait.glb","/assets/barlow-condensed-latin-600-normal-_W4WZ2RR.woff2","/assets/barlow-condensed-latin-700-normal-BiX1y-Li.woff2","/assets/barlow-latin-500-normal-DBjQ5xKs.woff2","/assets/barlow-latin-600-normal-DFH1XzM5.woff2","/assets/ibm-plex-sans-arabic-arabic-500-normal-DV3rcU5r.woff2","/assets/ibm-plex-sans-arabic-arabic-600-normal-COZ7JPaS.woff2","/assets/index-BI9gwnHS.css","/assets/index-02fa3a0902c48ddb.js","/audio/credits.json","/audio/foley.flac","/audio/loops.ogg","/audio/motion.flac","/audio/systems.flac","/audio/valley.ogg","/audio/weapons.flac","/axiom/BASTION.glb","/axiom/MANTIS.glb","/exoris.svg","/game.webmanifest","/index.html","/licenses.txt","/mark.svg","/nature/EZ-TREE-LICENSE.txt","/nature/aerial_asphalt_01.jpg","/nature/ash.webp","/nature/aspen.webp","/nature/bark-normal.webp","/nature/env/lichen.webp","/nature/env/meadow.webp","/nature/env/ridge.webp","/nature/env/scree.glb","/nature/fern.webp","/nature/forest_ground_04.jpg","/nature/granite-normal.webp","/nature/land/bank-relief.webp","/nature/land/bank.webp","/nature/land/course-relief.webp","/nature/land/course.webp","/nature/land/strata.webp","/nature/leafy_grass.jpg","/nature/macros.webp","/nature/meadow-normal.webp","/nature/oak.png","/nature/pine.png","/nature/rock_face_04.jpg","/nature/rough-tar.webp","/nature/stone-normal.webp","/nature/stone.webp","/nature/strata.webp","/nature/tar-normal.webp","/nature/tree_bark_03.jpg","/nature/understory.glb","/ruins/Bricks097-Color.webp","/ruins/Bricks097-NormalGL.webp","/ruins/Concrete032-Color.webp","/ruins/Concrete032-NormalGL.webp","/ruins/Fabric028-Color.webp","/ruins/Fabric028-NormalGL.webp","/ruins/Metal053C-Color.webp","/ruins/env/cast-Color.webp","/ruins/env/cast-NormalGL.webp","/ruins/env/cast-RM.webp","/ruins/env/deck-Color.webp","/ruins/env/deck-NormalGL.webp","/ruins/env/deck-RM.webp","/ruins/env/patina-Color.webp","/ruins/env/patina-NormalGL.webp","/ruins/env/patina-RM.webp","/ruins/env/wood-Color.webp","/ruins/env/wood-NormalGL.webp","/ruins/env/wood-RM.webp","/ruins/recovery.glb","/sky/kloofendal.hdr","/warrior/EXO-01.glb","/warrior/EXORA.png","/warrior/meshoptimizer-LICENSE.txt"]
const integrity=["sha256-F5AmEv770MAdOHdUoyhXuTSWmhcSB7VsT8cZMFdf+LI=","sha256-fXYi15o8G3ni5d6axhYZSubwsGY52D1ColHsRsbNcbA=","sha256-HbG/x8fm7d4dd+rfBKh7T6oHTnmjs8+BNPptHgVT46c=","sha256-ewoaZDeeCQOQuCfm7Cox2IKeTLoijF13kYTttzutjt8=","sha256-K7UvtPwG9yu0IH0O85YVMK4n+5zdvaVYHXCxS6ROPU4=","sha256-h76iPqqutp7SpodzTNtU6N03+avQKxlQHXRKIOFU53o=","sha256-Zt/vf9p+XZxf+1Siw/SAg99RcLLGEsRZwmnSVph7Z3E=","sha256-zqbZel6fqye/XLYlnuNiiO/3f1UAmRwAo4wZ+lFZtqU=","sha256-/0H9kIQPIr6418jh4igZ3jBlsgSSD+GHTr5toG0JHPc=","sha256-mZTwdXy0o/YXvC9Jw931M+PUhcloljq8fWHjkLQZ2wo=","sha256-pVEdVK8OLsnMg80Ck/jLEWfQnAdj+3vN46n1PGj6reM=","sha256-lX5x+yM8FY0At86xNcE6ZENTsj5WtzEDTjMmgTbWd5M=","sha256-+WZqejxMM+TZ0/sDUxNpQ13N4BnlvFZaK3yYBiISiUA=","sha256-02UprVknl1MNVlmHnppijoUDo7XK6KCfLiuILV9D8W0=","sha256-lHtsouGSSP0maXn/mXbBlIPjKkvr73/2unHcgEYeR3w=","sha256-X4hFQILDbF/JWe/nn4N62BeiHaGnBwbJ7j7eJrJse/g=","sha256-9at0St1vokDh76cwvzYMi2yh3BJOJqurA9vu4I3VQCc=","sha256-OCIP9e81CEP/BEU5vqQcLUTGlbFVtmv3gO7/Kqkb+hQ=","sha256-qp1LxFQbLmsykgLe10ydTt9BeZJRVwTtXFjYXtaLkTc=","sha256-VEZtf4j06mL2kj6s2v0mWJJ/xYbf6Y6QCk7orO8rRc4=","sha256-91Ml5eXDAfeEKztnjkkoSZn4kijg0jJ+1cLjSEYW2CY=","sha256-nZX5+nMgvPZTyjvJ7PQM9CL0SUCyh2GKKMFqiuHHYQo=","sha256-dk3da1lMbGY1PYqZS+24sYvGX1KuBmnnUCBG1yNExwg=","sha256-lpxsXjB6RxBz/L8uK53PSDZo030cb6zxU0Swj8vWPwI=","sha256-IOSvrfsQxnlSs9c80pgtIdFlq0roKw3Z5NbyFm7jSbY=","sha256-KL/XEoizZPgl4P63UOSHQQQi2Avzwx0y2gHK478IW1g=","sha256-yMoT1D0nYtU/cFP3zb5ptG1G0Y8CyuawBWwZrKb+yA0=","sha256-SzLcycHAx+Wg5k9AKkVl7p4LRPAkSWsasjlOAOtAviU=","sha256-K1mDVuyUbdk3shHqY3z6Pumckb+vPbw2CiXzgzG8U1M=","sha256-6JLHTQ9fjsyHgZazT9G2kz1nbMfj1Ng6lT6IzBM2fa4=","sha256-aunx8TolsoDvFDFGrLxU2bV9mqEZmdZRD/ldGTI4IGI=","sha256-m4DsPNgiYrPFNQ3zBVb1OpiKBHMj5hNNuW93E2TOI1U=","sha256-4D9zFwL/lwdhXfIYdnyPOm0Yoba7Db4GQylXVsq1KCE=","sha256-buasbSqztAfetbANeY/oma1SNXWIEoivhWUbaGBVk10=","sha256-UKTdowh1AgxkOFJhqn4A4hVbWSMC+meUFl9Y+uc8vSw=","sha256-cIxintBefZK1gWoRlCgoGIwOd1IPVJEW7dC7z6vWUcg=","sha256-hkM0099f/oqDJBDXoScPaven+Z6NPcNpNcGfKKseZko=","sha256-LxocuYlnYuu1ZohW0qjrp1woa9rr97tMCVUuHI6ft50=","sha256-V1o5UoUcKL0hDnJg+We0yKOqsetSuygbIhbXs2HpcNk=","sha256-oMAct4E+/hR6pgiF2TbJmE9GXhP/Xd0CN+R+U7NiyR0=","sha256-dmSvVS+v1nGreXoMQ4YgyAuXmCO7ar3sncPoLvmxXxg=","sha256-z6QLydlBfRhS24dTqNWRfxEMQBARefY1Q8OC45vAXko=","sha256-mc2+PQm5Vy6VhJt24lsx0m5uxLE9gTfHVtzr3P7tn04=","sha256-bdH+6JO1LPiZ0pjOTxdS4/1qXFqkOJ4r4Gwwn9oq/FE=","sha256-JEUSI885bSKRCkkyuLuZanJ05j2B4kEoyWpDCrZ4IrE=","sha256-iL42ojh1VKxLfH0VSerkVKN62Jbo4zp9auWVa9Fpqwg=","sha256-xr5nHVKUbwSicLpyGw3FsAo80K2IvYEsIF+tz2QrGnU=","sha256-6BLj85dMF/SQqkDmBbxF6XZYP6zJL1uuwVfCY8HA3xI=","sha256-+OGgK+/eqYJY/9ssKpm9Xdc+Yy4dhfKYBKQdc0JXoLs=","sha256-pcvVEATSzAM1cfe8c/qCimaGnVdpnw0t5IC+FudK8SM=","sha256-Hq2GNZ8DO9U1kk0zNrZhukJIKdfoz1+pcnVcF1zxXQ8=","sha256-lxSGzpJ7AJLXo2kjongiwp9cEeBArTVe+JBrGT9drSs=","sha256-K0jGaaF4fXCLHBCzxyb935AHCZ1euIc+MW04ioB5oSs=","sha256-iol+XIKK1mG5dKYnyoHNlfPvgHmnMBDP4DXLXxWR3ZQ=","sha256-Z74c/n1fW0wtAaToFdP1c20J9nu+2lF4JDZy0rjCiWE=","sha256-HIcgVdWZwA5DxOLE6BvzOXeMNpcqVsxcXbwP1IyVLTo=","sha256-nJZl7WkTWAR5Zi0IAnZCZY9QdsHaeEaXONGb30xeNVs=","sha256-xrYfh06Aac+WhhwckiYPogwkfYoE4/7xvJoAuJLunxg=","sha256-3xDfj4nqdObWHMV/z8TCUMlmCmHn7m+1bYDW0TOmR2Y=","sha256-byovN37BoeLnDe4qz8upuRnouexnfzoYNWl3UA35Bsk=","sha256-MsU4xYphSSy3O0EOHa1XvwSe0sN47syHSfa+K1MtXK0=","sha256-PmTDNZNmRn+szyfVxA5UPcqpg5Qrrb6qfZYZvbG/cd0=","sha256-7cPWgJsWE2lFBQriaPbtOQpfpnIvcoPhAm03qnQT1g4=","sha256-ZzZzPhlBhZECjA4AedgMMayvlZHjtbNhJagU0FGG4+I=","sha256-qHqcyhstVYqI4usNelxoNRT1dpzZLJrMFbZXwdn8zqY=","sha256-saN+gunVWTngpvfmSlQZQNFXqYRLV32WGAKHUjjCsbY=","sha256-IAAsiE4dnbFb0sXAIbRFeGkyXKv3H5itsWGrQkoC/xI=","sha256-Oa+zGCzr2JQrvpoIZ4ILRsUDNVbY+mvPqlakYmK5o9M=","sha256-4JirHxSzrGMEy/KJ1zr70at8QyKTYK7Rsq8X3wklExQ=","sha256-nB3h1yzTOyN0mRJE0HgNvCuTayUbb7qs5zRuzUJX/U8=","sha256-u6ci+1AMo46vntfWut1Phpiaohbk8YvpTpzj4aL6LAg=","sha256-T36WkmxPtTq59eJTflraYKUGXtH5inp6x44aLiDRO7c=","sha256-2+T3y4Efq2UoAhHpOlyuD8SfhsZgofbbf+Tzl+jbyAs=","sha256-YRlFXSxYqqQhkl3WRFFg7hMQNPy7EnN6M4MchI/dkqQ=","sha256-UkRTTpz1tgby/1E6oA3bFhsKSCb/2IoNO9A6wpJH0Zg=","sha256-xhdJCqPuPxkOJGoxO4ysQCf/5n9SCWqsUgFPBDox5aQ=","sha256-okSX+BDeOHRuVU5DexhkbAwUpkl6VZC1OIIR/uQA/mQ=","sha256-8DA3ynutHj639KY/pghKi6q9W6MNPCOamn81cF2HPiY="]
const manifest=new Map(files.map((path,i)=>[base+path.slice(1),integrity[i]]))
const request=path=>new Request(path,{cache:'reload',redirect:'error',integrity:manifest.get(path)})
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheId).then(cache=>cache.addAll([...manifest.keys()].map(request))))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) if(key.startsWith(prefix) && key!==cacheId)await caches.delete(key)
    await self.clients.claim()
  })())
})
// A network fallback alone never restores offline availability after eviction.
// Refill only known, same-build entries. Quota failure must not block online play.
const pending=new Map()
async function restore(path,cache,serve=true) {
  if(!pending.has(path)){
    const req=request(path)
    pending.set(path,fetch(req).then(async response=>{
      if(cache && response.status===200)await cache.put(req,response.clone()).catch(()=>{})
      return response
    }).finally(()=>pending.delete(path)))
  }
  const response=await pending.get(path)
  if(serve)return response.clone()
}
// SRI protects network transfers. Cache Storage can subsequently contain an
// unrelated response at the same URL. Never serve it or claim offline readiness.
async function checked(cache,path) {
  const hit=await cache.match(path)
  if(hit?.status!==200)return
  const hash=await crypto.subtle.digest('SHA-256',await hit.clone().arrayBuffer())
  if('sha256-'+btoa(String.fromCharCode(...new Uint8Array(hash)))===manifest.get(path))return hit
}
async function complete() {
  const cache=await caches.open(cacheId)
  const paths=[...manifest.keys()]
  for(let i=0;i<paths.length;i+=4){
    const group=await Promise.all(paths.slice(i,i+4).map(async path=>{
      if(await checked(cache,path).catch(()=>null))return true
      await restore(path,cache,false)
      return !!await checked(cache,path)
    }))
    if(!group.every(Boolean))return false
  }
  return true
}
self.addEventListener('message',event=>{
  const port=event.ports[0]
  if(!port||event.data!=='exoris:offline')return
  if(event.origin!==self.location.origin||!event.source?.url?.startsWith(self.registration.scope))return
  event.waitUntil(complete().catch(()=>false).then(ready=>port.postMessage({build:'02fa3a0902c48ddb',ready})))
})
self.addEventListener('fetch',event=>{
  const req=event.request
  const url=new URL(req.url)
  if(req.method!=='GET'||url.origin!==self.location.origin)return
  if(!url.pathname.startsWith(base))return
  const path=url.pathname===base?base+'index.html':url.pathname
  if(!manifest.has(path))return
  event.respondWith((async()=>{
    const cache=await caches.open(cacheId).catch(()=>null)
    const hit=cache&&await checked(cache,path).catch(()=>null)
    return hit||restore(path,cache)
  })())
})

