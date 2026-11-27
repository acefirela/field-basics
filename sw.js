// ACE Field Basics service worker. Built e9e8a1d542f5.
const SHELL = "ace-basics-e9e8a1d542f5";
const FONTS = "ace-fonts";
const CORE = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.indexOf("ace-basics-") === 0 && k !== SHELL).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) e.respondWith(networkFirst(req));
  else if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") e.respondWith(cacheFirst(req));
});

// Newest copy when there is signal, saved copy when there is none
// (or when the network takes longer than 4 seconds).
async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  let saved = await cache.match(req, { ignoreSearch: true });
  if (!saved && req.mode === "navigate") saved = await cache.match("index.html");
  const net = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; });
  if (!saved) return net;
  net.catch(() => {});
  const slow = new Promise((r) => setTimeout(() => r(saved), 4000));
  return Promise.race([net.catch(() => saved), slow]);
}
async function cacheFirst(req) {
  const cache = await caches.open(FONTS);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") cache.put(req, res.clone());
  return res;
}
