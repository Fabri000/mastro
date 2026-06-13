// Service worker minimale per "Il mastro"
// Strategia: cache-first per i file dell'app, con aggiornamento in background.
// La versione nel nome cache va incrementata quando cambi i file dell'app.

const CACHE = "mastro-v1";

// File che compongono l'app (path relativi alla cartella del service worker)
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
];

// Installazione: pre-carica i file dell'app in cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// Attivazione: rimuove le cache vecchie
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: prova prima la cache, poi la rete.
// Le librerie da CDN (React/Babel) passano sempre dalla rete con fallback alla cache.
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const fromNet = fetch(request)
        .then((res) => {
          // memorizza una copia delle risposte valide (anche le CDN)
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached); // offline: usa la cache se c'è
      return cached || fromNet;
    })
  );
});
