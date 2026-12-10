// 1. Fonction pour récupérer les détails d'un film
import { chercherDetails } from "./API.js";

// 2. Récupération de l'identifiant du film dans l'URL
const url = new URLSearchParams(window.location.search);
const identifiant = url.get("id");

// 3. Vérification de la présence d'un identifiant dans l'URL
if (!identifiant) {   // Affichage d'un message si aucun film n'a été sélectionné
   document.querySelector("#titre").textContent = "Aucun film sélectionné.";
   document.querySelector("#poster").style.display = "none";
   document.querySelector("#resume").style.display = "none";

} else {
    // Récupération des informations détaillées du film grâce à son identifiant
const details = await chercherDetails(identifiant);

// 4. Affichage du poster du film
const poster = document.querySelector("#poster");

    // Image de remplacement si le poster est indisponible
poster.addEventListener("error", function () {
    poster.src = "image-indisponible.jpg";
});

// Vérification de la disponibilité de l'affiche
if (details.Poster !== "N/A") {
poster.src = details.Poster;
} else {
    poster.src = "image-indisponible.jpg";
}

// 5. Affichage du titre et du résumé du film
const titre = document.querySelector("#titre");
titre.textContent = details.Title;
poster.alt = "Affiche du film " + details.Title;


const resume = document.querySelector("#resume");
if (details.Plot !== "N/A") {
resume.textContent = details.Plot;
} else {
    resume.textContent = "Résumé indisponible";
}

// 6. Affichage du genre, des acteurs et de la note du film
const genre = document.querySelector("#genre");
genre.textContent = details.Genre;
 
const acteurs = document.querySelector("#acteurs");
acteurs.textContent = details.Actors;

const note = document.querySelector("#note");
note.textContent = details.imdbRating;

// 7. Affichage de la date de sortie du film en DVD
const dvd = document.querySelector("#dvd");
// Vérification de la disponibilité de la date avant de la convertir au format français
if (details.DVD && details.DVD !== "N/A") {
    const date = new Date(details.DVD);
    dvd.textContent = date.toLocaleDateString("fr-FR");
} else{
    dvd.textContent = "Date indisponible";
}}