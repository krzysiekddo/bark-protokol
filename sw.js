// Zmień wersję po każdej aktualizacji treści, żeby telefony pobrały nowe pliki.
const CACHE = "bark-v1";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/styles.css",
  "js/data.js",
  "js/app.js",
  "fonts/fonts.css",
  "fonts/Lato-400-normal-latin-ext.woff2",
  "fonts/Lato-400-normal-latin.woff2",
  "fonts/Lato-900-normal-latin-ext.woff2",
  "fonts/Lato-900-normal-latin.woff2",
  "fonts/Sanchez-400-italic-latin-ext.woff2",
  "fonts/Sanchez-400-italic-latin.woff2",
  "fonts/Sanchez-400-normal-latin-ext.woff2",
  "fonts/Sanchez-400-normal-latin.woff2",
  "img/1-badajacy.jpg",
  "img/1-glowica.jpg",
  "img/1-nagranie.jpg",
  "img/1-usg.jpg",
  "img/2-badajacy.jpg",
  "img/2-glowica.jpg",
  "img/2-nagranie.jpg",
  "img/2-usg.jpg",
  "img/3-badajacy.jpg",
  "img/3-glowica.jpg",
  "img/3-nagranie.jpg",
  "img/3-usg.jpg",
  "img/4-badajacy.jpg",
  "img/4-glowica.jpg",
  "img/4-nagranie.jpg",
  "img/4-usg.jpg",
  "img/5-badajacy.jpg",
  "img/5-glowica.jpg",
  "img/5-nagranie.jpg",
  "img/5-usg.jpg",
  "img/6-badajacy.jpg",
  "img/6-glowica.jpg",
  "img/6-nagranie.jpg",
  "img/6-usg.jpg",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }))
  );
});
