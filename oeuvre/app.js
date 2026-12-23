document.getElementById('titre').textContent = "Chargement...";

function lireFruits() {
  return fetch("https://opensheet.elk.sh/1Sq59GOMNevGhye0TBewLwvP-P3LQoI5QBkAu-P_yBM0/createur-de-caracteres")
    .then((response) => {
      if (!response.ok) throw new Error("Erreur " + response.status);
      return response.json();
    });
}

lireFruits()
  .then((fruits) => document.getElementById('titre').textContent = fruits[0].titre)
  .catch((erreur) => document.getElementById('titre').textContent = "Impossible de lire les fruits.");