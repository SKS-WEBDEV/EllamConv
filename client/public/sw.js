// The build replaces __APP_FILES__ with the list of files the app needs (see vite.config.js).
const APP_FILES = self.__APP_FILES__ || [];
const ENGINE_FILES = self.__ENGINE_FILES__ || [];
const CACHE_NAME = 'ellamconv-v3';

// Only cache real, successful responses, never a redirect to the challenge.
const usable = (response) => response.ok && !response.redirected;

async function precache() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.all(
    APP_FILES.map(async (url) => {
      // Hashed assets never change, so keep the copy we already have
      if (url.startsWith('/assets/') && (await cache.match(url, { ignoreVary: true }))) return;
      try {
        const response = await fetch(url, { cache: 'no-cache' });
        if (usable(response)) await cache.put(url, response);
      } catch {
        // offline or flaky: it will be cached when first used
      }
    })
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

// Activate: drop old caches, and assets left over from earlier deploys
async function cleanUp() {
  const names = await caches.keys();
  await Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)));
  const current = new Set([...APP_FILES, ...ENGINE_FILES]);
  if (current.size === 0) return;
  const cache = await caches.open(CACHE_NAME);
  for (const request of await cache.keys()) {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith('/assets/') && !current.has(pathname)) await cache.delete(request);
  }
}

self.addEventListener('activate', (event) => {
  event.waitUntil(cleanUp().then(() => self.clients.claim()));
});

function store(request, response) {
  if (usable(response)) {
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
      caches
        .match(request, { ignoreVary: true })
        .then((cached) => cached || fetch(request).then((res) => store(request, res)))
    );
    return;
  }

  // Pages and everything else: network-first, so the server gate and new deploys apply
  event.respondWith(
    fetch(request)
      .then((res) => store(request, res))
      .catch(async () => {
        const cached = await caches.match(request, { ignoreVary: true, ignoreSearch: true });
        return cached || (request.mode === 'navigate' && (await caches.match('/'))) || Response.error();
      })
  );
});
