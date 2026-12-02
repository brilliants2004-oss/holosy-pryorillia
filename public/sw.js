// Network-first, no storage of pages or old location data.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
  if(event.request.mode!=="navigate")return;
  event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Голоси Приорілля</title><body style="background:#f4efe6;color:#1b4a45;font:18px system-ui;padding:2rem"><h1>Голоси Приорілля</h1><p>Немає з’єднання з інтернетом. Підключіться до мережі та відкрийте застосунок знову.</p></body></html>',{headers:{"Content-Type":"text/html; charset=utf-8"}})));
});