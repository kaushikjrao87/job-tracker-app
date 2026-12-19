// Minimal service worker for the Job Tracker PWA shell.
// It only caches this shell's own files (splash screen + icons + manifest).
// It deliberately does NOT touch requests to the Apps Script app or Google's
// domains - all real app traffic goes straight to the network, untouched.

// Bumped whenever this file changes, so browsers detect it as a real update
// (a byte-identical service-worker.js is otherwise never re-installed, which
// is what caused phones to keep serving an old cached index.html forever).
const CACHE_NAME = 'job-tracker-shell-v2';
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

  // Only handle this shell's own same-origin files.
  const isShellAsset =
    url.origin === self.location.origin &&
    SHELL_ASSETS.some((asset) => url.pathname.endsWith(asset.replace('./', '/')));

  if (isShellAsset) {
    // Network-first: always try to get the latest deployed file, and only
    // fall back to the cached copy if there's no connection. This is what
    // lets future updates to this folder actually reach installed phones -
    // a pure cache-first strategy would otherwise keep serving whatever was
    // cached on first install, forever.
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const responseCopy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseCopy));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
  }
  // Everything else (script.google.com, googleusercontent.com, etc.) is left
  // completely alone and goes straight to the network.
});
