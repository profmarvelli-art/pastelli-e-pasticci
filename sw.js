// Salva tutto il gioco sul dispositivo, così si apre anche senza internet.
const V='pastelli-680fb23483',F=['./','index.html','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pastelli-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Pagina: prima internet (per avere gli aggiornamenti), poi la copia salvata.
const saved=r=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.mode!=='navigate'){e.respondWith(saved(r).then(x=>x||fetch(r)));return}
  const net=fetch(r).then(x=>{if(!x.ok)throw 0;return x}),wait=new Promise((_,no)=>setTimeout(no,3000));
  e.respondWith(Promise.race([net,wait]).catch(()=>saved(r).then(x=>x||saved('./')).then(x=>x||net)))});
