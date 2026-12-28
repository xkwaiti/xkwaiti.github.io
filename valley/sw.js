// EXORIS {"version":"v0.8.0","stage":"ENV-01","build":"b3358be5ebe54aa8","source":"949cc514369b837850034ff4290484df65db4f0d2e312eb67fcb88a16a262a9f"}
// Upgrades wait for old clients to close. A failed install preserves the working cache.
const base=new URL(self.registration.scope).pathname
const prefix=base==='/'?'exoris-first-flight-':'exoris-preview-'+base+'-'
const cacheId=base==='/'?'exoris-first-flight-b3358be5ebe54aa8':prefix+'b3358be5ebe54aa8'
const files=["/adam/Civilian.glb","/adam/Portrait.glb","/assets/barlow-condensed-latin-600-normal-_W4WZ2RR.woff2","/assets/barlow-condensed-latin-700-normal-BiX1y-Li.woff2","/assets/barlow-latin-500-normal-DBjQ5xKs.woff2","/assets/barlow-latin-600-normal-DFH1XzM5.woff2","/assets/ibm-plex-sans-arabic-arabic-500-normal-DV3rcU5r.woff2","/assets/ibm-plex-sans-arabic-arabic-600-normal-COZ7JPaS.woff2","/assets/index-BI9gwnHS.css","/assets/index-b3358be5ebe54aa8.js","/audio/credits.json","/audio/foley.flac","/audio/loops.ogg","/audio/motion.flac","/audio/systems.flac","/audio/valley.ogg","/audio/weapons.flac","/axiom/BASTION.glb","/axiom/MANTIS.glb","/exoris.svg","/game.webmanifest","/index.html","/licenses.txt","/mark.svg","/nature/EZ-TREE-LICENSE.txt","/nature/aerial_asphalt_01.jpg","/nature/ash.webp","/nature/aspen.webp","/nature/bark-normal.webp","/nature/env/lichen.webp","/nature/env/meadow.webp","/nature/env/ridge.webp","/nature/env/scree.glb","/nature/fern.webp","/nature/forest_ground_04.jpg","/nature/granite-normal.webp","/nature/land/bank-relief.webp","/nature/land/bank.webp","/nature/land/course-relief.webp","/nature/land/course.webp","/nature/land/strata.webp","/nature/leafy_grass.jpg","/nature/macros.webp","/nature/meadow-normal.webp","/nature/oak.png","/nature/pine.png","/nature/rock_face_04.jpg","/nature/rough-tar.webp","/nature/stone-normal.webp","/nature/stone.webp","/nature/strata.webp","/nature/tar-normal.webp","/nature/tree_bark_03.jpg","/nature/understory.glb","/ruins/Bricks097-Color.webp","/ruins/Bricks097-NormalGL.webp","/ruins/Concrete032-Color.webp","/ruins/Concrete032-NormalGL.webp","/ruins/Fabric028-Color.webp","/ruins/Fabric028-NormalGL.webp","/ruins/Metal053C-Color.webp","/ruins/env/cast-Color.webp","/ruins/env/cast-NormalGL.webp","/ruins/env/cast-RM.webp","/ruins/env/deck-Color.webp","/ruins/env/deck-NormalGL.webp","/ruins/env/deck-RM.webp","/ruins/env/patina-Color.webp","/ruins/env/patina-NormalGL.webp","/ruins/env/patina-RM.webp","/ruins/env/wood-Color.webp","/ruins/env/wood-NormalGL.webp","/ruins/env/wood-RM.webp","/ruins/recovery.glb","/sky/kloofendal.hdr","/warrior/EXO-01.glb","/warrior/EXORA.png","/warrior/meshoptimizer-LICENSE.txt"]
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheId).then(cache=>cache.addAll(files.map(path=>new Request(base+path.slice(1),{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) if(key.startsWith(prefix) && key!==cacheId)await caches.delete(key)
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  const req=event.request
  const url=new URL(req.url)
  if(req.method!=='GET'||url.origin!==self.location.origin)return
  if(!url.pathname.startsWith(base))return
  const path='/'+(url.pathname.slice(base.length)||'index.html')
  if(!files.includes(path))return
  event.respondWith(caches.open(cacheId).then(async cache=>(await cache.match(base+path.slice(1)))||fetch(req)))
})

