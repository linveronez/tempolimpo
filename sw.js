const CACHE_NAME = "sohoje-v3";
const urlsToCache = [
  "./",
  "./index.html",
  "./manifest.json",
  "./192.png",
  "./512.png"
];

// Instalação: cache dos arquivos essenciais
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

// Ativação: limpa caches antigos
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch: cache-first para arquivos locais, network-first para fontes externas
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  // Fontes do Google: network com fallback (não bloqueia)
  if(url.hostname.includes("fonts")){
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }

  // Arquivos locais: cache-first
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request)
        .then(res => {
          // Cacheia dinamicamente
          if(res && res.status === 200 && res.type !== 'opaque'){
            const resClone = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, resClone));
          }
          return res;
        })
      )
  );
});
