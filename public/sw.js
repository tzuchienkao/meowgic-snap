/**
 * Service worker for the installed app (PWA).
 *
 * Pages are rendered on the server with the member's session, so they are never cached: a page
 * request always goes to the network, and only when the network fails does the offline page
 * (public/offline.html) answer. Build files under /_nuxt/ have a content hash in their name and never
 * change, so they are served from the cache once fetched; the offline page's icons fall back to
 * their cached copy. Supabase, Google and other origins are left to the browser.
 *
 * Bump CACHE_VERSION when the offline page or its icon changes.
 */
const CACHE_VERSION = 'v1';
const CACHE_NAME = `meowgic-snap-${CACHE_VERSION}`;
// Cloudflare Pages serves public/offline.html at /offline (/offline.html redirects there)
const OFFLINE_URL = '/offline';
const PRECACHE_URLS = [OFFLINE_URL, '/web-app-manifest-512x512.png', '/favicon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match(OFFLINE_URL)));
    return;
  }

  if (url.pathname.startsWith('/_nuxt/')) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })),
    );
    return;
  }

  // The offline page's own files: from the network, or the cached copy when offline
  if (PRECACHE_URLS.includes(url.pathname)) {
    event.respondWith(fetch(request).catch(() => caches.match(request)));
  }
});
