/* Gioco senza connessione. Si registra solo quando il gioco è aperto come app salvata sul telefono (vedi index.html).
   La pagina si prende sempre dalla rete se c'è, così gli aggiornamenti arrivano subito; senza rete si usa l'ultima copia */
const C='gioco-1',PAGINA='/gioco/',FISSI=['config.js','manifest.json','app-192.png','app-512.png','font/inter-latin-500-normal.woff2','font/inter-latin-700-normal.woff2','font/montserrat-latin-800-normal.woff2','font/montserrat-latin-900-normal.woff2'];
/* La copia della pagina cambia solo quando c'è anche la sua grafica (assets.js?v=N), poi la grafica vecchia si toglie */
async function salva(r){
  const t=await r.text(),v=(t.match(/assets\.js\?v=\d+/)||[])[0];if(!v)throw Error('pagina non riconosciuta');
  const c=await caches.open(C);if(!await c.match(v))await c.add(v);
  await c.put(PAGINA,new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}}));
  for(const q of await c.keys())if(/assets\.js/.test(q.url)&&!q.url.endsWith(v))await c.delete(q);
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const r=await fetch(PAGINA,{cache:'no-cache'});if(!r.ok)throw Error('pagina '+r.status);await salva(r);
  await(await caches.open(C)).addAll(FISSI);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('gioco-')&&k!=C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||!u.pathname.startsWith(PAGINA))return;
  if(q.mode=='navigate'){
    if(u.pathname!=PAGINA)return;
    const rete=fetch(q),copia=()=>caches.match(PAGINA);
    e.waitUntil(rete.then(r=>r.ok&&salva(r.clone())).catch(()=>{}));
    /* rete lenta: dopo 4 secondi si parte con la copia */
    e.respondWith(Promise.race([rete.then(async r=>r.ok?r:await copia()||r),new Promise(f=>setTimeout(f,4000)).then(async()=>await copia()||rete)]).catch(async()=>await copia()||Response.error()));return}
  const nuovo=()=>fetch(q).then(async r=>{if(r.ok)await(await caches.open(C)).put(q,r.clone());return r});
  /* config.js e manifest: subito la copia, intanto si aggiorna. Il resto cambia nome quando cambia */
  if(/config\.js$|manifest\.json$/.test(u.pathname)){const agg=nuovo();e.waitUntil(agg.catch(()=>{}));e.respondWith(caches.match(q).then(r=>r||agg));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q)));
});
