const CACHE = "app-v1";
const FICHIERS = ["./", "index.html", "app.js", "manifest.json", "icone-192.png", "icone-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FICHIERS))
  );
});