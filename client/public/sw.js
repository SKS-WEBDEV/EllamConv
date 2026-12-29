const CACHE_NAME = 'ellamconv-v2';

self.addEventListener('install', () => self.skipWaiting());

// Activate: drop old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Only cache real, successful responses, never a redirect to the challenge.
function store(request, response) {
  if (response.ok && !response.redirected) {
    const clone = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/challenge')) return;

  // Hashed assets never change: cache-first
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((res) => store(request, res)))
    );
    return;
  }

  // Pages and everything else: network-first, so the server gate and new deploys apply
  event.respondWith(
    fetch(request)
      .then((res) => store(request, res))
      .catch(() => caches.match(request))
  );
});
