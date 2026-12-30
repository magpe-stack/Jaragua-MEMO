'use strict';
// version.js is the single source of the release version.
importScripts('./version.js');
const APP_VERSION = JARAGUA_VERSION;
const SCOPE = self.registration.scope;
const CACHE_PREFIX = 'jaragua-memo:' + SCOPE + ':';
const CACHE_NAME = CACHE_PREFIX + APP_VERSION;
const ASSETS = [
  './','index.html','style.css','app.js','pwa.js','version.js','manifest.webmanifest','LICENSE.txt',
  'icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png',
  ...Array.from({length: 12}, (_, i) => 'assets/' + String(i + 1).padStart(2, '0') + '.webp')
].map(path => new URL(path, SCOPE).href);
const APP_SHELL = new URL('index.html', SCOPE).href;
const assetSet = new Set(ASSETS);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // An incomplete offline package must not replace a working installation.
    await cache.addAll(ASSETS.map(url => new Request(url, {cache: 'reload'})));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (!url.href.startsWith(SCOPE)) return;
  const normalized = new URL(url.pathname, url.origin).href;

  if (request.mode === 'navigate' && (normalized === SCOPE || normalized === APP_SHELL)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(APP_SHELL);
      if (cached) return cached;
      return fetch(request);
    })());
    return;
  }
  // The explicit update check must consult the server, not the offline cache.
  if (normalized === new URL('version.js', SCOPE).href && url.searchParams.has('verificar')) return;
  if (!assetSet.has(normalized)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(normalized);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(normalized, response.clone());
    return response;
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'GET_VERSION') event.ports[0]?.postMessage({version: APP_VERSION});
  if (event.data?.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
});
