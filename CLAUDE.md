Creativity Police


Lancer en local


XAMPP : Ouvrir le panneau de contrôle XAMPP et démarrer les services Apache (pour le serveur PHP local) et MySQL (pour la base de données dans phpMyAdmin).
Sass (SCSS) : Ouvrir un terminal dans le dossier du projet et lancer la commande suivante pour compiler automatiquement le SCSS en CSS à chaque sauvegarde :
npx sass scss/style.scss oeuvre/style.css --watch
Adresse à ouvrir : Ouvrir le navigateur à l'adresse http://localhost/un-par-jour/oeuvre/.


Fichiers et rôles


oeuvre/index.html : Structure principale de l'application (balises pour l'article du jour, résumé, description, image, source Wikipédia et licence, navigation entre les jours, section réglage de la clé, champ textarea pour la note, bouton « garder » et section carnet).
oeuvre/app.js : Logique JavaScript côté client (fonctions lireListe, numeroDuJour, lireResume, afficherJour, afficherCarnet, appels fetch vers Wikipédia et oeuvre/api/carnet.php, gestion des erreurs 400, 401, 405, 422, du code 201 lors d'une création et du cas disambiguation, navigation par date, enregistrement du Service Worker et date de mise à jour du carnet).
oeuvre/sw.js : Service Worker qui gère la mise en cache (app-v10) : les fichiers de l'application viennent d'abord du cache ; la liste, Wikipédia et le carnet viennent d'abord du réseau. Il intercepte les requêtes fetch (Wikipédia, Wikimedia et carnet.php) pour que l'application et les images déjà vues fonctionnent hors ligne / en mode avion.
oeuvre/manifest.json : Fichier de configuration PWA (nom, icônes PNG 192x192 et 512x512 créées sur Figma, apparence) qui permet d'installer le site sur l'écran d'accueil du GSM comme une application.
scss/ (à la racine) : Dossier contenant l'architecture SCSS modulaire : le fichier principal style.scss (qui importe les partiels) et les fichiers partiels préfixés par _ (_variables.scss pour les couleurs et polices, _fiche.scss pour la fiche de l'œuvre, _carnet.scss pour la section carnet et _bouton.scss pour les boutons).
oeuvre/style.css : Feuille de style finale compilée à partir de scss/style.scss, utilisée par oeuvre/index.html pour la mise en page et le design.
oeuvre/api/carnet.php : API backend en PHP qui connecte l'application à la table carnet de la base de données, vérifie la clé d'accès (sinon erreur 401), gère les codes 400, 405, 422 (et 201 quand la note est créée) et permet de lire/enregistrer les notes.
oeuvre/api/identifiants.php : Fichier privé contenant les vrais identifiants de connexion à la base de données (hôte, base, utilisateur, mot de passe) et la clé d'accès secrète — différent en local et en ligne. (Son modèle vide identifiants.exemple.php sert de gabarit sans données sensibles.)
base/carnet.sql (à la racine) : Export SQL de la structure de la base de données et de la table carnet, utilisé pour importer la même base en ligne dans phpMyAdmin.


Adresse en ligne

https://oeuvre-rayan.techniques-graphiques.be/



Règles du projet


Ne jamais exposer le secret : La clé d'accès et les identifiants ne doivent jamais apparaître dans le code, le HTML, le dépôt ni son historique Git (seul identifiants.exemple.php vide est versionné). La clé est tapée dans les Réglages de l'application, et transmise au professeur uniquement via secret.txt sur Teams.
Ne jamais copier la liste du professeur : Elle ne doit jamais être copiée dans le code ni dans le dépôt. Elle est lue depuis l'adresse opensheet, et la dernière version récupérée reste en cache.
Se méfier du texte venu de l'extérieur : Ne jamais injecter directement du HTML non vérifié provenant d'une API externe (Wikipédia) ou de l'utilisateur dans la page — utiliser .textContent plutôt que .innerHTML pour éviter les failles de sécurité (XSS), et toujours vérifier les cas particuliers (comme disambiguation ou les erreurs réseau).
Penser au numéro de cache dans oeuvre/sw.js : Ne jamais oublier d'incrémenter la version du cache (actuellement app-v10) dès qu'on modifie un fichier en cache, sinon les utilisateurs (et le GSM) continueront de voir l'ancienne version.
Ne pas envoyer les fichiers inutiles en ligne : Sur FileZilla, ne pas transférer style.css.map sur le serveur de production.