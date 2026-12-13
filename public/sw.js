/*
 * LifeOS Somali — Service Worker
 * ────────────────────────────────
 * 1) PWA: offline shell (cache) — production kaliya (dev ma cache-gareeyo).
 * 2) Notifications: `showNotification` (local scheduler + page messages).
 * 3) Web Push: `push` event handler — diyaar marka server-ku push diro.
 *
 * Test: DevTools → Application → Service Workers → Push (tijaabo).
 */

const CACHE_VERSION = 'lifeos-v1';
const IS_DEV = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(self.location.hostname);

const PRECACHE_URLS = [
  '/',
  '/settings',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

/* ─────────────────────────────── Install ─────────────────────────────── */

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      if (!IS_DEV) {
        try {
          const cache = await caches.open(CACHE_VERSION);
          await cache.addAll(PRECACHE_URLS);
        } catch (error) {
          console.warn('[SW] Precache failed:', error);
        }
      }
      await self.skipWaiting();
    })(),
  );
});

/* ─────────────────────────────── Activate ────────────────────────────── */

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      if (!IS_DEV) {
        const keys = await caches.keys();
        await Promise.all(
          keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key)),
        );
      }
      await self.clients.claim();
    })(),
  );
});

/* ───────────────────────────────── Fetch ─────────────────────────────── */

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (IS_DEV) return;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Static assets: cache-first (fast + offline)
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Navigations: network-first, offline fallback
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
  }
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_VERSION);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_VERSION);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) return cached;
    const shell = await caches.match('/');
    if (shell) return shell;
    return new Response(
      '<!doctype html><meta charset="utf-8"><title>Offline</title><body style="font-family:system-ui;padding:2rem;background:#FBFAF6;color:#13413C"><h1>Offline / Offline</h1><p>Internet maqan yahay. Fadlan dib u xiriir oo ku noqo bogga.</p></body>',
      { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    );
  }
}

/* ───────────────────────────── Web Push ──────────────────────────────── */

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (error) {
    data = { body: event.data ? event.data.text() : '' };
  }

  const title = data.title || 'LifeOS Somali';
  const options = {
    body: data.body || 'Waad sameyn kartaa! 💧',
    icon: data.icon || '/icons/icon-192.png',
    badge: '/icons/badge-72.png',
    tag: data.tag || 'lifeos-push',
    lang: 'so',
    dir: 'ltr',
    vibrate: [80, 40, 80],
    data: { url: data.url || '/', kind: data.kind || 'push' },
    actions: [{ action: 'open', title: 'Fur LifeOS' }],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

/* ─────────────────────── Notification click ──────────────────────────── */

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const targetPath = (event.notification.data && event.notification.data.url) || '/';
  const targetUrl = new URL(targetPath, self.location.origin).href;

  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      });

      for (const client of windows) {
        if (client.url === targetUrl && 'focus' in client) {
          return client.focus();
        }
      }

      // Tab furan oo app-ka ah — u guuri bogga la rabo
      if (windows.length > 0) {
        const client = windows[0];
        if ('navigate' in client) {
          await client.navigate(targetUrl);
        }
        if ('focus' in client) return client.focus();
      }

      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })(),
  );
});

/* ─────────────────── Messages from the page ──────────────────────────── */

self.addEventListener('message', (event) => {
  const data = event.data || {};

  if (data.type === 'SHOW_NOTIFICATION' && data.title) {
    event.waitUntil(
      self.registration.showNotification(data.title, {
        body: data.body || '',
        icon: '/icons/icon-192.png',
        badge: '/icons/badge-72.png',
        tag: data.tag || 'lifeos-local',
        data: { url: '/' },
      }),
    );
  }

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
