// Minimal service worker for the Job Tracker PWA shell.
// It only caches this shell's own files (splash screen + icons + manifest).
// It deliberately does NOT touch requests to the Apps Script app or Google's
// domains - all real app traffic goes straight to the network, untouched.

const CACHE_NAME = 'job-tracker-shell-v1';
const SHELL_ASSETS = [
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Only serve from cache for this shell's own same-origin files.
  const isShellAsset =
    url.origin === self.location.origin &&
    SHELL_ASSETS.some((asset) => url.pathname.endsWith(asset.replace('./', '/')));

  if (isShellAsset) {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request))
    );
  }
  // Everything else (script.google.com, googleusercontent.com, etc.) is left
  // completely alone and goes straight to the network.
});
