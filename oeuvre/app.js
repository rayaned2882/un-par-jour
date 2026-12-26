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

lireListe()
    .then((fruits) => {
    const numero = numeroDuJour(new Date());   // appelle ta fonction avec la date d'aujourd'hui
    const indice = numero % fruits.length;   // le reste de numero divisé par la longueur de la liste
    document.getElementById('titre').textContent = fruits[indice].titre;
    lireResume(fruits[indice].titre)
      .then((resume) => {
        document.getElementById('resume').textContent = resume.extract;
      document.getElementById('description').textContent = resume.description || "Aucune description disponible.";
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
        document.getElementById('resume').textContent = resume ? resume.extract : "Impossible de lire le résumé.";
        
      });
  })
  .catch((erreur) => document.getElementById('titre').textContent = "Impossible de lire la liste.");

  document.getElementById('enregistrer-cle').addEventListener('click', () => {
  const champ = document.getElementById('cle');
  localStorage.setItem('cle', champ.value);
  champ.value = "";
  document.getElementById('message-cle').textContent = "Clé enregistrée";
});