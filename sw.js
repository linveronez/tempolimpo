const CACHE_NAME = "sohoje-v4";
const urlsToCache = [
  "./",
  "./index.html",
  "./manifest.json",
  "./192.png",
  "./512.png"
];

// ========== INSTALAÇÃO ==========
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

// ========== ATIVAÇÃO ==========
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// ========== FETCH ==========
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  if(url.hostname.includes("fonts")){
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request)
        .then(res => {
          if(res && res.status === 200 && res.type !== 'opaque'){
            const resClone = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, resClone));
          }
          return res;
        })
      )
  );
});

// ========== MENSAGENS DO APP ==========
self.addEventListener("message", event => {
  const { tipo, prefs } = event.data || {};

  if(tipo === 'AGENDAR_NOTIF' && prefs){
    // Armazenar prefs no SW para uso nas notificações
    self.notifPrefs = prefs;

    // Agendar lembrete diário (simulado com verificação periódica)
    if(prefs.diario){
      agendarLembreteDiario(prefs.horario);
    }
  }
});

// ========== NOTIFICAÇÃO PERIÓDICA ==========
// Nota: push notifications reais requerem servidor de push (VAPID).
// Esta implementação usa o modelo de notificação local via SW message
// e Periodic Background Sync (onde suportado).

self.addEventListener('periodicsync', event => {
  if(event.tag === 'lembrete-diario'){
    event.waitUntil(enviarLembreteDiario());
  }
  if(event.tag === 'verificar-marco'){
    event.waitUntil(verificarMarco());
  }
});

async function enviarLembreteDiario(){
  const msgs = [
    { titulo: 'Só por hoje 💙', corpo: 'Como você está hoje? Registre seu dia no diário.' },
    { titulo: 'Você está indo bem! 🌱', corpo: 'Um dia de cada vez. Abra o app e registre como foi.' },
    { titulo: 'Lembrete do dia ✨', corpo: 'Preencha seu diário e veja seu progresso!' },
    { titulo: 'Continue firme! 💪', corpo: 'Cada dia conta. Seu diário está esperando por você.' },
  ];
  const m = msgs[Math.floor(Math.random()*msgs.length)];
  await self.registration.showNotification(m.titulo, {
    body: m.corpo,
    icon: './192.png',
    badge: './192.png',
    tag: 'lembrete-diario',
    renotify: true,
    data: { url: './' }
  });
}

async function verificarMarco(){
  // O app gerencia marcos localmente; aqui apenas dispara verificação
  await self.registration.showNotification('Só por hoje 🏆', {
    body: 'Abra o app para ver seu progresso de hoje!',
    icon: './192.png',
    badge: './192.png',
    tag: 'marco',
    data: { url: './' }
  });
}

function agendarLembreteDiario(horario){
  // Registrar Periodic Background Sync se disponível
  if(self.registration && self.registration.periodicSync){
    self.registration.periodicSync.register('lembrete-diario', {
      minInterval: 24 * 60 * 60 * 1000 // 24 horas
    }).catch(err => console.log('PeriodicSync não disponível:', err));
  }
}

// ========== CLIQUE NA NOTIFICAÇÃO ==========
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then(clientList => {
        for(const client of clientList){
          if(client.url.includes('index.html') || client.url.endsWith('/')){
            return client.focus();
          }
        }
        return clients.openWindow(url);
      })
  );
});
