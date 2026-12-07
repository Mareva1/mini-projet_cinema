export function creerCarte(nomDuFilm, resume, adressePoster, identifiant) {

const carte = document.createElement("article");

const titre = document.createElement("h3");
titre.textContent = nomDuFilm;

const poster = document.createElement("img");
poster.alt = "Affiche du film " + nomDuFilm;
poster.addEventListener("error", function () {
    poster.src = "image-indisponible.jpg";
});

if (adressePoster !== "N/A") {
poster.src = adressePoster;
} else {
    poster.src = "image-indisponible.jpg";
}

const paragraphe = document.createElement("p");
if (resume !== "") {
   if (resume !== "N/A") {
    paragraphe.textContent = resume.substring(0, 100) + "...";
}  else {
    paragraphe.textContent = "Résumé indisponible";
}
}

const lien = document.createElement("a");
lien.href = "movie.html?id=" + identifiant;
lien.textContent = "En savoir plus";

carte.appendChild(poster);
carte.appendChild(titre);
if (resume !== "") {
    carte.appendChild(paragraphe);
}
carte.appendChild(lien);

return carte;
}

