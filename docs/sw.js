// เก็บเกมทั้งชุดไว้ในเครื่องเพื่อเล่นออฟไลน์
// แก้ไฟล์เกมเมื่อไร ให้เปลี่ยนเลข VERSION ด้วย เครื่องนักเรียนจึงจะได้ของใหม่
const VERSION='v1',NAME='meow-tray-'+VERSION;
const F=w=>['thai','latin'].flatMap(s=>w.map(([f,n])=>`fonts/${f}-${s}-${n}-normal.woff2`));
const FILES=['./','index.html','style.css','data.js','art.js','game.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png',
 ...F([['mali',500],['mali',600],['mali',700],['noto-sans-thai-looped',400],['noto-sans-thai-looped',600]])];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('meow-tray-')&&n!=NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(caches.open(NAME).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'&&await c.match('./'))||fetch(e.request)))});
