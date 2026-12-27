Avant le 26 décembre — La fiche du jour (cœur de l'application)

Ce que je voulais : Afficher automatiquement l'œuvre du jour à partir de la liste opensheet, récupérer son résumé Wikipédia, pouvoir naviguer dans les jours passés et avoir une section Réglages pour entrer la clé d'accès.
Ce que j'ai demandé : Des explications et des squelettes de code pour lire la liste opensheet (lireListe), choisir le bon article selon la date (numeroDuJour), appeler l'API Wikipédia (lireResume), gérer les boutons des jours précédents et d'aujourd'hui (afficherJour), ainsi que la section Réglages.
Ce qui n'a pas marché : Certains articles Wikipédia posaient problème (comme les pages d'homonymie disambiguation), et il fallait faire attention à ne pas copier la liste du professeur dans le code ni injecter du HTML directement depuis Wikipédia.

Ce que j'ai corrigé : J'ai géré le cas disambiguation et utilisé .textContent pour afficher le texte venu de l'extérieur en sécurité. J'ai relié la navigation par date (jourAffiche) aux boutons sur oeuvre/index.html et vérifié que la lecture se faisait bien depuis l'adresse opensheet.


Avant le 26 décembre — Base de données et API (carnet.php)


Ce que je voulais : Créer la base de données en local, faire mon API en PHP et connecter le formulaire de notes et la section carnet à la page.
Ce que j'ai demandé : Des explications sur le fonctionnement de l'API (méthodes GET/POST, clé secrète, codes d'erreur), les étapes à suivre pour créer la table dans phpMyAdmin, et un squelette de code PHP et fetch à compléter dans app.js.
Ce qui n'a pas marché :
MySQL n'était pas démarré dans XAMPP, donc impossible de se connecter à la base.
Erreur sur le nom de la base de données : j'avais écrit un-par-jour (avec des tirets) au lieu de un_par_jour (avec des underscores), ce qui bloquait la connexion.
Un bout de code PHP s'était retrouvé dans le bloc catch, ce qui cassait le comportement normal de l'API.
Ce que j'ai corrigé : J'ai démarré MySQL dans XAMPP, corrigé le nom de la base (un_par_jour) dans api/identifiants.php, sorti le code PHP du bloc catch et retesté la lecture et l'écriture des notes.


Avant le 26 décembre — Manifest, icônes et premier Service Worker


Ce que je voulais : Préparer l'application pour qu'elle soit installable sur téléphone et fonctionne déjà un minimum hors ligne.
Ce que j'ai demandé : Les étapes pour exporter mes icônes Figma (192x192 et 512x512), remplir manifest.json et écrire la première version de sw.js avec la mise en cache.
Ce qui n'a pas marché :
Icônes introuvables en configurant manifest.json : les fichiers n'étaient pas trouvés (erreur 404).
L'ancien cache affichait l'ancienne version du site après des modifications : changer uniquement le numéro du cache ne suffisait pas.
Ce que j'ai corrigé : J'ai vérifié et corrigé les chemins et l'emplacement des icônes PNG dans oeuvre/. Pour le cache, en plus d'incrémenter le numéro de version dans sw.js (jusqu'à app-v10), j'ai dû ajouter dans l'événement activate la suppression des anciens caches pour qu'ils ne restent pas bloqués sur l'ancienne version.
26 décembre 2026 — Mise en place de Sass et premier style
Ce que je voulais : Installer et configurer Sass pour arrêter d'écrire tout mon CSS dans un seul fichier, et poser les premières bases du style.
Ce que j'ai demandé : Comment installer/lancer Sass avec la bonne commande (npx sass scss/style.scss oeuvre/style.css --watch) et comment organiser mes premiers fichiers dans le dossier scss/.
Ce qui n'a pas marché : Le nouveau style n'apparaissait pas sur la page à cause du cache du Service Worker qui servait encore l'ancien style.css.
Ce que j'ai corrigé : J'ai vérifié les chemins de compilation, mis à jour le cache dans sw.js et validé que les modifications faites dans scss/ s'appliquaient bien sur la page.


26 décembre 2026 — Style de la fiche, typographie, boutons et colonne centrée


Ce que je voulais : Donner une vraie mise en page à mon application : la carte de la fiche, la typographie, les boutons et une colonne bien centrée.
Ce que j'ai demandé : Comment découper mon SCSS en plusieurs fichiers (_variables.scss, _fiche.scss, _bouton.scss, _carnet.scss, style.scss) avec la convention BEM, et une relecture de mon code SCSS/CSS.
Ce qui n'a pas marché : Le nouveau style n'apparaissait pas tout de suite sur la page à cause du cache qui gardait l'ancienne version du CSS.
Ce que j'ai corrigé : J'ai rangé chaque style dans son propre fichier partiel, vérifié les classes BEM dans oeuvre/index.html, compilé le tout vers oeuvre/style.css avec npx sass scss/style.scss oeuvre/style.css --watch et forcé le rechargement du nouveau cache.


27 décembre 2026 — Style du carnet et variable Sass


Ce que je voulais : Terminer le style de la section carnet pour qu'elle soit cohérente avec le reste de la page.
Ce que j'ai demandé : Une aide pour structurer _carnet.scss et une relecture quand la compilation Sass a bloqué.
Ce qui n'a pas marché : La compilation Sass plantait à cause de la variable $peche qui manquait (ou n'était pas définie au bon endroit).
Ce que j'ai corrigé : J'ai ajouté/corrigé la variable $peche dans _variables.scss pour que style.scss se recompile sans erreur.


27 décembre 2026 — API : refus 405 et limite de longueur du titre


Ce que je voulais : Rendre oeuvre/api/carnet.php plus propre en refusant les mauvaises méthodes HTTP et les titres trop longs.
Ce que j'ai demandé : Une relecture de mon code PHP et une vérification des cas d'erreur à gérer (400, 401, 405, 422 et 201).
Ce qui n'a pas marché : L'API acceptait encore des titres sans limite de longueur et, lorsqu'une requête DELETE était envoyée, elle renvoyait la liste des notes au lieu d'être refusée.
Ce que j'ai corrigé : J'ai ajouté la vérification de la méthode HTTP pour renvoyer un code 405 si une méthode non autorisée (comme DELETE) est utilisée, et ajouté une limite de longueur sur le titre avant l'enregistrement en base de données.


27 décembre 2026 — Mise en ligne et test sur iPhone


Ce que je voulais : Mettre l'application en ligne sur mon hébergement ([https://oeuvre-rayan.techniques-graphiques.be/](https://oeuvre-rayan.techniques-graphiques.be/)) et vérifier qu'elle s'installe et fonctionne bien sur mon iPhone.
Ce que j'ai demandé : Les étapes pour importer mon fichier .sql dans phpMyAdmin en ligne, envoyer les bons fichiers via FileZilla et configurer identifiants.php sur le serveur.
Ce qui n'a pas marché : Il fallait bien penser à remplacer les identifiants locaux par ceux du serveur en ligne et vérifier que les requêtes API et le réglage de la clé fonctionnaient aussi une fois l'application ajoutée à l'écran d'accueil de l'iPhone.
Ce que j'ai corrigé : J'ai créé la table dans ma base de données en ligne, envoyé le contenu du dossier oeuvre/ par FileZilla, rempli identifiants.php directement sur le serveur (hôte, base, utilisateur, mot de passe, clé), puis ajouté le site à l'écran d'accueil de mon iPhone (Partager > Ajouter à l'écran d'accueil) pour tester le réglage de la clé, la sauvegarde des notes et le mode avion.


27 décembre 2026 — Mode hors ligne dès le premier lancement


Ce que je voulais : Que l'application fonctionne hors ligne dès la toute première ouverture, sans devoir la fermer et la rouvrir manuellement.
Ce que j'ai demandé : Pourquoi les données étaient absentes hors ligne au premier lancement quand je testais sur mon iPhone en mode avion, et comment régler ça proprement dans sw.js et app.js.
Ce qui n'a pas marché : Au test sur mon iPhone en mode avion, les données étaient absentes hors ligne au premier lancement : le Service Worker s'installait, mais ne prenait pas encore le contrôle de la page déjà ouverte.
Ce que j'ai corrigé :
Dans oeuvre/sw.js, j'ai ajouté self.clients.claim() pour que le Service Worker prenne immédiatement le contrôle de la page ouverte dès son activation, sans attendre le prochain rechargement.
Dans oeuvre/app.js, j'ai ajouté un écouteur controllerchange pour détecter quand ce nouveau Service Worker prend le contrôle et relancer le chargement des données afin qu'elles soient bien mises en cache dès le premier lancement.


27 décembre 2026 — CLAUDE.md


Ce que je voulais : Rédiger et vérifier le fichier CLAUDE.md pour que tout soit clair et exact avant la remise.
Ce que j'ai demandé : Une mise en forme de mes notes dans le modèle demandé, puis une vérification de chaque info (commande Sass, adresse locale, rôles des fichiers, codes d'erreur, numéro de cache et règles du projet).
Ce qui n'a pas marché : Quelques imprécisions dans le premier brouillon (mauvaise commande Sass, mauvais code d'erreur 402 au lieu de 400/401/405/422, ancien numéro de cache app-v1 au lieu de app-v10, et noms de dossiers pas assez précis).
Ce que j'ai corrigé : J'ai repris chaque ligne pour mettre les vraies infos vérifiées (npx sass scss/style.scss oeuvre/style.css --watch, http://localhost/un-par-jour/oeuvre/, app-v10, _bouton.scss, rôles dans oeuvre/, règle sur la liste opensheet et sur le secret).