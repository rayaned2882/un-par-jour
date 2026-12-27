const CACHE = "app-v10";
const FICHIERS = ["./", "index.html", "app.js", "manifest.json", "icone-192.png", "icone-512.png","style.css"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FICHIERS))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((noms) =>
      Promise.all(noms.filter((nom) => nom !== CACHE).map((nom) => caches.delete(nom)))
    .then(() => self.clients.claim())   // la méthode qui "prend le contrôle" des pages ouvertes
    )
  );
});

self.addEventListener("fetch", (event) => {
  const requete = event.request;
  if (requete.method !== "GET") return;

  const donnees = requete.url.includes("opensheet.elk.sh")
    || requete.url.includes("wikipedia.org")
    || requete.url.includes("wikimedia.org")
    || requete.url.includes("carnet.php");

  if (donnees) {
    event.respondWith(
      fetch(requete)
        .then((reponse) => {
          if (reponse.ok) {
            const copie = reponse.clone();
            caches.open(CACHE).then((cache) => cache.put(requete, copie));
          }
          return reponse;
        })
        .catch(() => caches.match(requete))
    );
  } else {
    event.respondWith(
      caches.match(requete).then((enCache) => enCache || fetch(requete))
    );
  }
});