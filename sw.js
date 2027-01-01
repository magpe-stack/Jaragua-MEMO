'use strict';
// version.js is the single source of the release version.
importScripts('./version.js');
const APP_VERSION = JARAGUA_VERSION;
const SCOPE = self.registration.scope;
const CACHE_PREFIX = 'jaragua-memo:' + SCOPE + ':';
const CACHE_NAME = CACHE_PREFIX + APP_VERSION;
const ASSETS = [
  './','index.html','style.css','app.js','bibliografia.js','bibliografia.md','pwa.js','version.js','manifest.webmanifest','LICENSE.txt','referencias.html','referencias-fases-3-e-4.md','referencias-fase-5.md','referencias-fase-6.md',
  'icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','assets/audio/violino.mp3','assets/audio/bloop.mp3','assets/audio/youpi.mp3','assets/audio/combo-2.mp3','assets/audio/combo-3.mp3','assets/audio/combo-4.mp3','assets/audio/combo-5.mp3',
  ...Array.from({length: 12}, (_, i) => 'assets/' + String(i + 1).padStart(2, '0') + '.webp'),
  ...Array.from({length: 12}, (_, i) => 'assets/fase2/' + String(i + 1).padStart(2, '0') + '.webp'),
  ...Array.from({length: 12}, (_, i) => 'assets/fase3/' + String(i + 1).padStart(2, '0') + '.webp'),
  ...Array.from({length: 12}, (_, i) => 'assets/fase4/' + String(i + 1).padStart(2, '0') + '.webp'),
  ...Array.from({length: 12}, (_, i) => 'assets/fase5/' + String(i + 1).padStart(2, '0') + '.webp'),
  ...Array.from({length: 12}, (_, i) => 'assets/fase6/' + String(i + 1).padStart(2, '0') + '.webp')
].map(path => new URL(path, SCOPE).href);
const APP_SHELL = new URL('index.html', SCOPE).href;
const assetSet = new Set(ASSETS);
const MUSIC_URLS = new Set(['assets/audio/violino.mp3','assets/audio/bloop.mp3','assets/audio/youpi.mp3','assets/audio/combo-2.mp3','assets/audio/combo-3.mp3','assets/audio/combo-4.mp3','assets/audio/combo-5.mp3'].map(path => new URL(path,SCOPE).href));

// Requisições de leitura parcial são comuns na reprodução de áudio móvel.
// O cache guarda o MP3 inteiro; devolvemos os intervalos pedidos sem internet.
async function serveMusic(request, cache, musicURL) {
  let response = await cache.match(musicURL);
  if (!response) {
    response = await fetch(new Request(musicURL, {cache:'reload'}));
    if (response.status === 200) await cache.put(musicURL,response.clone());
  }
  const range = request.headers.get('Range');
  if (!range || response.status!==200) return response;
  const bytes = await response.arrayBuffer();
  const size = bytes.byteLength;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  let start, end;
  if(match && (match[1] || match[2])) {
    if(match[1]){start=Number(match[1]);end=match[2]?Math.min(Number(match[2]),size-1):size-1;}
    else {const suffix=Number(match[2]);start=Math.max(0,size-suffix);end=size-1;}
  }
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||end<start){
    return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size,'Accept-Ranges':'bytes'}});
  }
  return new Response(bytes.slice(start,end+1),{status:206,headers:{
    'Content-Type':response.headers.get('Content-Type')||'audio/mpeg',
    'Content-Range':'bytes '+start+'-'+end+'/'+size,
    'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'
  }});
}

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
    if(MUSIC_URLS.has(normalized))return serveMusic(request,cache,normalized);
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
