/* Auto-generated Service Worker for 貸款總控儀表板 (v16-v6 PWA) */
const CACHE_NAME = 'loan-dashboard-pwa-v16-v6-1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const url of APP_SHELL) {
      try {
        await cache.add(new Request(url, { cache: 'reload' }));
      } catch (err) {
        // Ignore individual asset failure so SW install never stalls
      }
    }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith('loan-dashboard-pwa-') && k !== CACHE_NAME)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Cross-origin API calls (CBC, FinMind, Yahoo Finance, TWSE, CORS proxies, GAS) always go straight to network
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first so updates land immediately, offline falls back to cached index.html
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const netRes = await fetch(req);
        if (netRes && netRes.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put('./index.html', netRes.clone());
        }
        return netRes;
      } catch (err) {
        const cached = await caches.match('./index.html', { ignoreSearch: true }) ||
                       await caches.match('./', { ignoreSearch: true });
        return cached || new Response('離線且找不到快取頁面，請先於有網路時開啟一次。', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })());
    return;
  }

  // Same-origin static assets: cache-first with background refresh (stale-while-revalidate)
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: true });
    const fetchPromise = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => cached);
    return cached || fetchPromise;
  })());
});
