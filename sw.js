'use strict';
const ROOT = new URL(self.registration.scope).pathname;
const PREFIX = ROOT==='/'?'lala-ios-':'lala-offline-'+ROOT+'-';
const CACHE = PREFIX + '2b7e537e3769';
const FILES = [
 "",
 "manifest.webmanifest",
 "maskable.png",
 "icon-512.png",
 "icon-192.png",
 "apple-touch-icon.png",
 "art/fx_rip-e602377443e9.mp3",
 "art/fx_launch-736ef2b896eb.mp3",
 "art/fx_gel-a4a976c71114.mp3",
 "art/fx_fire-7ddccfee884b.mp3",
 "art/fx_dab-c5d2af74219e.mp3",
 "art/fx_cuddle-2908933411f5.mp3",
 "art/fx_crumple-e31d915d705d.mp3",
 "art/fx_cloud-b2387e6810a2.mp3",
 "art/seaside-1b343e17d2ca.mp3",
 "art/wing-58f483c657e6.webp",
 "art/window7-3fe0db6e6c63.webp",
 "art/window6-1339eeb4cb9f.webp",
 "art/window5-377db4707d27.webp",
 "art/window4-3f9f147200b4.webp",
 "art/window3-4d050b277579.webp",
 "art/window2-04ab7432f993.webp",
 "art/window1-f8f4b50f97ea.webp",
 "art/window0-1a1ced4fc039.webp",
 "art/vertical-52e6fe287bf5.webp",
 "art/toy6-e74ac7385ac7.webp",
 "art/toy5-285d32d8318e.webp",
 "art/toy4-31f82a755352.webp",
 "art/toy3-b0f0e8898182.webp",
 "art/toy2-2d4a229226ea.webp",
 "art/toy1-626b2a5948a9.webp",
 "art/toy0-a9403e44fdff.webp",
 "art/t9-78952026f68f.webp",
 "art/t8-0600e36decd8.webp",
 "art/t7-6a7b7c51dc79.webp",
 "art/t6-8db7fdfd7d57.webp",
 "art/t5-fa8925103f5d.webp",
 "art/t4-c5a90dc70873.webp",
 "art/t3-aa60bfebf1f1.webp",
 "art/t2-8c297c486f75.webp",
 "art/t1-63a1a1646b89.webp",
 "art/t0-229663146baa.webp",
 "art/sleep-9657773f69b5.webp",
 "art/shop-0fd67eb21409.webp",
 "art/seedbag-73832db05f2f.webp",
 "art/scene4t-4c339c80da7d.webp",
 "art/scene4-67d6ab1f2ef1.webp",
 "art/scene3-69e62e954e8a.webp",
 "art/scene2-41c1253ec15a.webp",
 "art/scene1-20fc6311c309.webp",
 "art/scene0t-0f09d232f82f.webp",
 "art/scene0-78782e991313.webp",
 "art/s9-ed1ce52c4b93.webp",
 "art/s8-ca5b89cf3ba8.webp",
 "art/s7-465baa50b7c9.webp",
 "art/s6-7e2b7a82cbc1.webp",
 "art/s5-2495b70fe450.webp",
 "art/s4-88a6272950f3.webp",
 "art/s3-b2e0f438a55f.webp",
 "art/s2-10b9abd07afd.webp",
 "art/s1-9ee2ac7e16a6.webp",
 "art/s0-fe2ff911ab35.webp",
 "art/room-a1a590ca6911.webp",
 "art/read-419845bf7f4c.webp",
 "art/r9-69bf02dd70f5.webp",
 "art/r8-9bef8d3042ed.webp",
 "art/r7-4af12d413914.webp",
 "art/r6-c1ea0f46eafb.webp",
 "art/r5-3c6fc5f4113b.webp",
 "art/r4-004870ecdf89.webp",
 "art/r3-72277747bcb3.webp",
 "art/r2-48211651719b.webp",
 "art/r1-1f0099b5b937.webp",
 "art/r0-8f3be6acf1ae.webp",
 "art/pot-d74c6cf3ec50.webp",
 "art/phone-308797969ae3.webp",
 "art/pet-8da89baa04b0.webp",
 "art/pack-1729c242a07b.webp",
 "art/p9-ee469ff4d4e3.webp",
 "art/p8-2f381fb464a2.webp",
 "art/p7-753de506f847.webp",
 "art/p6-a02fbfc773b8.webp",
 "art/p5-d66f6aef3361.webp",
 "art/p4-c1c2957ffc72.webp",
 "art/p3-5a60dac946a8.webp",
 "art/p2-e77d5046568b.webp",
 "art/p19-36097248fb9f.webp",
 "art/p18-668ca73d017a.webp",
 "art/p17-071bf4e556c3.webp",
 "art/p16-52a6a961edeb.webp",
 "art/p15-5b00f0292303.webp",
 "art/p14-33852991ab56.webp",
 "art/p13-bea333360e45.webp",
 "art/p12-58c49c4f9e5c.webp",
 "art/p11-407a017468fc.webp",
 "art/p10-9dd16c9ca846.webp",
 "art/p1-64a85affd7d8.webp",
 "art/p0-fdf5e0d63b9d.webp",
 "art/map-e089a2acc952.webp",
 "art/mail-3f3a5461c01e.webp",
 "art/journal-4780bcb5413c.webp",
 "art/i9-561bc3734c0b.webp",
 "art/i8-1ee808c530cd.webp",
 "art/i7-1562289db711.webp",
 "art/i6-6369462dddc3.webp",
 "art/i5-88f42351043f.webp",
 "art/i4-ca83e72e86ea.webp",
 "art/i3-2542bdf91747.webp",
 "art/i25-dad3691447f8.webp",
 "art/i24-ad18ffb7fcc6.webp",
 "art/i23-f58bde5995fe.webp",
 "art/i22-163cf7bc04fb.webp",
 "art/i21-bdeb96fc677b.webp",
 "art/i20-e339444afd27.webp",
 "art/i2-8bd095a9a6ac.webp",
 "art/i19-cd23a24690ba.webp",
 "art/i18-8fdb482a22f2.webp",
 "art/i17-cc45c99b0d5c.webp",
 "art/i16-5a274c1db627.webp",
 "art/i15-45b6a44ae7be.webp",
 "art/i14-b4d29e34d652.webp",
 "art/i13-6d5db036f01d.webp",
 "art/i12-83fa247d0ed9.webp",
 "art/i11-be3107f445d3.webp",
 "art/i10-b8e55a42c268.webp",
 "art/i1-bea276ce00f2.webp",
 "art/i0-b03e8e362dc4.webp",
 "art/house-34028a47da06.webp",
 "art/heart-9260ded51862.webp",
 "art/happy-bda65d43ec89.webp",
 "art/go-3270d08eefe0.webp",
 "art/garden-bb78da0d4f66.webp",
 "art/f9-7c3203eee949.webp",
 "art/f8-4972f3dd4ee1.webp",
 "art/f7-20ca0529909c.webp",
 "art/f6-c03fa026cadf.webp",
 "art/f5-a2f59441540e.webp",
 "art/f4-26b1b4b29a02.webp",
 "art/f3-d858283c4bf4.webp",
 "art/f2-d69292068833.webp",
 "art/f11-ec1b1240052b.webp",
 "art/f10-d1739b3d2111.webp",
 "art/f1-6505f5d51667.webp",
 "art/f0-f2163bb57934.webp",
 "art/e9-c5ac4f1b3a5d.webp",
 "art/e8-07c995139a8b.webp",
 "art/e7-63b9a884d892.webp",
 "art/e6-f46a5fd26b49.webp",
 "art/e5-bd776b38b9e9.webp",
 "art/e4-9579d61ec34c.webp",
 "art/e3-8592dbf512f7.webp",
 "art/e2-d063e13b3f98.webp",
 "art/e1-0341aba0eb9e.webp",
 "art/e0-e0cfb107534d.webp",
 "art/drop-0c4fbef8bc6f.webp",
 "art/can-080f2b475ae6.webp",
 "art/album-21385b8f794c.webp"
].map(f=>ROOT+f);
'use strict';
const paths = new Set(FILES);
const broadcast=async info=>{
  const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const c of clients)if(c.url.startsWith(self.registration.scope))c.postMessage(info);
};
function valid(url,response){
  if(!response || response.status!==200 || response.redirected || response.type==='opaque')return false;
  const mime=response.headers.get('content-type') || '';
  return url===ROOT ? mime.includes('text/html') : !mime.includes('text/html');
}
async function fetchCache(cache,url){
  const old=await cache.match(url,{ignoreVary:true});
  if(valid(url,old))return;
  let error;
  for(let attempt=0;attempt<3;attempt++){
    try{
      const r=await fetch(url,{credentials:'same-origin',cache:attempt||!url.startsWith(ROOT+'art/')?'reload':'default'});
      if(!valid(url,r))throw Error('Unexpected response for '+url);
      await cache.put(url,r);
      return;
    }catch(ex){error=ex; await new Promise(r=>setTimeout(r,400*(attempt+1)))}
  }
  throw error;
}
async function install(){
  const cache=await caches.open(CACHE);
  const pending=[...FILES];
  let loaded=0;
  async function next(){
    while(pending.length){
      await fetchCache(cache,pending.shift());
      loaded++;
      if(loaded%8===0)await broadcast({type:'lala-cache',percent:Math.floor(100*loaded/FILES.length)});
    }
  }
  await Promise.all(Array.from({length:6},next));
  await self.skipWaiting();
}
self.addEventListener('install',e=>e.waitUntil(install().catch(async err=>{
  await broadcast({type:'lala-cache',error:true});throw err;
})));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const all=await caches.keys();
  await self.clients.claim();
  await Promise.all(all.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
  await broadcast({type:'lala-cache',ready:true});
})()));
self.addEventListener('message',e=>{
  if(e.data==='lala-status')e.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    const keys=new Set((await cache.keys()).map(k=>new URL(k.url).pathname));
    const ok=FILES.every(f=>keys.has(f));
    e.source.postMessage({type:'lala-cache',ready:ok,error:!ok});
  })());
  if(e.data==='lala-repair')e.waitUntil(install().then(()=>broadcast({type:'lala-cache',ready:true}),
      ()=>broadcast({type:'lala-cache',error:true})));
});
// Safari seeks into the soundtrack using byte ranges, even in airplane mode.
async function audioRange(cached,range){
  const m=/^bytes=(\d*)-(\d*)$/.exec(range);
  if(!m||!(m[1]||m[2]))return cached;
  const data=await cached.arrayBuffer(),size=data.byteLength;
  const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
  const end=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1;
  if(start>end||start>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  return new Response(data.slice(start,end+1),{status:206,statusText:'Partial Content',headers:{
    'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
    'Content-Range':'bytes '+start+'-'+end+'/'+size
  }});
}
self.addEventListener('fetch',e=>{
  const req=e.request,u=new URL(req.url);
  if(u.origin!==self.location.origin||req.method!=='GET')return;
  const path=u.pathname===ROOT+'index.html'?ROOT:u.pathname;
  if(!paths.has(path)||path===ROOT&&req.mode!=='navigate')return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const hit=await cache.match(path,{ignoreVary:true});
    if(!valid(path,hit))return fetch(req);
    if(path.endsWith('.mp3')&&req.headers.has('Range'))return audioRange(hit,req.headers.get('Range'));
    return hit;
  })());
});
