import { chercherDetails } from "./API.js";

const url = new URLSearchParams(window.location.search);
const identifiant = url.get("id");

if (!identifiant) {
   document.querySelector("#titre").textContent = "Aucun film sélectionné.";
   document.querySelector("#poster").style.display = "none";
   document.querySelector("#resume").style.display = "none";
} else {
const details = await chercherDetails(identifiant);

const poster = document.querySelector("#poster");

poster.addEventListener("error", function () {
    poster.src = "image-indisponible.jpg";
});

if (details.Poster !== "N/A") {
poster.src = details.Poster;
} else {
    poster.src = "image-indisponible.jpg";
}

const titre = document.querySelector("#titre");
titre.textContent = details.Title;
poster.alt = "Affiche du film " + details.Title;


const resume = document.querySelector("#resume");
if (details.Plot !== "N/A") {
resume.textContent = details.Plot;
} else {
    resume.textContent = "Résumé indisponible";
}

const genre = document.querySelector("#genre");
genre.textContent = details.Genre;
 
const acteurs = document.querySelector("#acteurs");
acteurs.textContent = details.Actors;

const note = document.querySelector("#note");
note.textContent = details.imdbRating;

const dvd = document.querySelector("#dvd");
if (details.DVD && details.DVD !== "N/A") {
    const date = new Date(details.DVD);
    dvd.textContent = date.toLocaleDateString("fr-FR");
} else{
    dvd.textContent = "Date indisponible";
}}