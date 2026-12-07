 import { chercherFilms } from "./API.js";
 import { creerCarte } from "./carte.js";

 const recherche = document.querySelector("#recherche");
 const resultats = document.querySelector("#resultats");
 const button = document.querySelector("#more");

 let page = 1
 let motCleActuel = ""
 let attente;

recherche.addEventListener("input", async function () {
    clearTimeout(attente);

    motCleActuel = recherche.value;
    page = 1;

    attente = setTimeout(async function () {
    const donnees = await chercherFilms(recherche.value, page);

    if (donnees.Response === "True") {
        resultats.innerHTML = "";
        donnees.Search.forEach(async function (film) {
            const carte = creerCarte(film.Title, "", film.Poster, film.imdbID);
            resultats.append(carte);
        });
    }
}, 500);
});

button.addEventListener("click", async function () {
    page++;

    const donnees = await chercherFilms(motCleActuel, page);
    if (donnees.Response === "True") {
        donnees.Search.forEach(async function (film) { 
        const carte = creerCarte(film.Title, "", film.Poster, film.imdbID);
        resultats.append(carte);
    });
}
});