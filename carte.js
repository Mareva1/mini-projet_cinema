// 1. Fonction pour créer une carte de film
export function creerCarte(nomDuFilm, resume, adressePoster, identifiant) {

// 2. Création des éléments qui composent la carte du film
const carte = document.createElement("article");

// Titre du film
const titre = document.createElement("h3");
titre.textContent = nomDuFilm;

//  Affiche du film
const poster = document.createElement("img");
poster.alt = "Affiche du film " + nomDuFilm;
// Remplacement par une image si l'affiche est indisponible
poster.addEventListener("error", function () {
    poster.src = "image-indisponible.jpg";
});

// Vérification de la disponibilité de l'affiche avant de l'afficher
if (adressePoster !== "N/A") {
poster.src = adressePoster;
} else {
    poster.src = "image-indisponible.jpg";
}

// Affichage du résumé du film
const paragraphe = document.createElement("p");
// Vérifie la disponibilité du résumé avant de l'afficher
if (resume !== "") {
   if (resume !== "N/A") {
    paragraphe.textContent = resume.substring(0, 100) + "..."; // Affiche les 100 premiers caractères + ...
}  else {
    paragraphe.textContent = "Résumé indisponible"; // On affiche un message si le résumé est indisponible
}
}

// 3. Création du lien vers la page des détails du film
const lien = document.createElement("a");
lien.href = "movie.html?id=" + identifiant;
lien.textContent = "En savoir plus";

// 4. Ajout des éléments à la carte
carte.appendChild(poster);
carte.appendChild(titre);
// On ajoute le résumé seulement s'il n'est pas vide
if (resume !== "") {
    carte.appendChild(paragraphe);
}
carte.appendChild(lien);

// 7. Affichage de la carte créee
return carte;
}

