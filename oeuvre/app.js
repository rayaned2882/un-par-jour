document.getElementById('titre').textContent = "Chargement...";

function numeroDuJour(date) {        // définition
  const debut = Date.UTC(2026, 11, 9);
  const maintenant = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const resultat = Math.floor((maintenant - debut) / (1000 * 60 * 60 * 24));
  return resultat;
}



function lireListe() {
  return fetch("https://opensheet.elk.sh/1Sq59GOMNevGhye0TBewLwvP-P3LQoI5QBkAu-P_yBM0/createur-de-caracteres")
    .then((response) => {
      if (!response.ok) throw new Error("Erreur " + response.status);
      return response.json();
    });
}


function lireResume(titre) {
  return fetch("https://fr.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(titre))
    .then((response) => {
      if (!response.ok) throw new Error("Erreur " + response.status);
      return response.json();
    });
    
}

function afficherJour(date) {
    document.getElementById('date').textContent = date.toLocaleDateString('fr-BE');
  document.getElementById('image').hidden = true;
  document.getElementById('source').hidden = true;
  document.getElementById('resume').textContent = "";
  document.getElementById('description').textContent = "";

lireListe()
    .then((fruits) => {
    const numero = numeroDuJour(date);   // appelle ta fonction avec la date d'aujourd'hui
    const indice = numero % fruits.length;   // le reste de numero divisé par la longueur de la liste
    document.getElementById('titre').textContent = fruits[indice].titre;
    lireResume(fruits[indice].titre)
      .then((resume) => {
        document.getElementById('resume').textContent = resume.extract;
        if (resume.type === "disambiguation") {
          document.getElementById('description').textContent = "Page de désambiguïsation.";
        } else {
          document.getElementById('description').textContent = resume.description || "Aucune description disponible.";
        }
      document.getElementById('source').hidden = false;
      document.getElementById('lien').href = resume.content_urls.desktop.page;
        if (resume.thumbnail) {
          const image = document.getElementById('image');
          image.src = resume.thumbnail.source;
          image.alt = resume.title;          // quel texte décrit l'image ? pense à resume.title
          image.hidden = false;
        }
      })
      .catch((erreur) => {
        document.getElementById('resume').textContent = "Impossible de lire le résumé.";
        
      });
  })
  .catch((erreur) => document.getElementById('titre').textContent = "Impossible de lire la liste.");

} 

let jourAffiche = new Date();
afficherJour(jourAffiche);

document.getElementById('precedent').addEventListener('click', () => {
  if (numeroDuJour(jourAffiche) > 0) {
    jourAffiche.setDate(jourAffiche.getDate() - 1);
    afficherJour(jourAffiche);
  }
});

document.getElementById('suivant').addEventListener('click', () => {
  if (numeroDuJour(jourAffiche) < numeroDuJour(new Date())) {
    jourAffiche.setDate(jourAffiche.getDate() + 1);
    afficherJour(jourAffiche);
  }
});

document.getElementById('aujourdhui').addEventListener('click', () => {
  jourAffiche = new Date();
  afficherJour(jourAffiche);
});

  document.getElementById('enregistrer-cle').addEventListener('click', () => {
  const champ = document.getElementById('cle');
  localStorage.setItem('cle', champ.value);
  champ.value = "";
  document.getElementById('message-cle').textContent = "Clé enregistrée";
});


document.getElementById('garder').addEventListener('click', () => {
  const message = document.getElementById('message-garder');
  const cle = localStorage.getItem('cle');
  if (!cle) {
    message.textContent = "Enregistre d'abord ta clé dans Réglages.";
    return;
  }

  fetch("api/carnet.php", {
    method: "POST",
    headers: { "X-Cle": cle },
    body: JSON.stringify({
      titre: document.getElementById('titre').textContent,
      note: document.getElementById('note').value
    })
  })
    .then((response) => {
      if (response.status === 201) {
  message.textContent = "Article gardé.";
  afficherCarnet();
}
      else if (response.status === 401) message.textContent = "Clé refusée.";
      else if (response.status === 422) message.textContent = "La note est obligatoire (500 caractères maximum).";
      else message.textContent = "Erreur, rien n'a été gardé.";
    })
    .catch(() => message.textContent = "Pas de réseau, rien n'a été gardé.");
});


function afficherCarnet() {
  fetch("api/carnet.php")
   .then((response) => {
  const date = new Date(response.headers.get("Date"));
  document.getElementById('date-carnet').textContent = "Données du " + date.toLocaleString('fr-BE');
  return response.json();
})
    .then((reponse) => {
      const liste = document.getElementById('liste-carnet');
      liste.textContent = "";
      reponse.data.forEach((article) => {
        const ligne = document.createElement('li');
        ligne.classList.add('carnet__article');   //  = le nom de ta variable li
        ligne.textContent = article.titre + " : " + article.note + " (" + article.date_ajout + ")";
        liste.appendChild(ligne);
      });
    });
}

afficherCarnet();

navigator.serviceWorker.addEventListener('controllerchange', () => {
    // le service worker vient de prendre la main : on redemande les données,
    // cette fois il les mettra en cache
    afficherJour(jourAffiche);   // la fonction qui affiche la fiche
    afficherCarnet();              // la fonction qui affiche le carnet
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}