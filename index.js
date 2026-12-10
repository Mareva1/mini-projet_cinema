// 1. Importation des fonctions nécessaires
import { creerCarte } from "./carte.js";
import { chercherFilms, chercherDetails } from "./API.js";

// 2. Récupération de la zone où afficher les films
const section = document.querySelector("#liste-films");

// 3. Fonction pour afficher un film sur la page d'accueil
async function afficherFilms(motCle) {
    const donnees = await chercherFilms(motCle, 1);

    const unFilm = donnees.Search[0] ;
    const details = await chercherDetails(unFilm.imdbID);

    const carte = creerCarte(unFilm.Title, details.Plot, unFilm.Poster, unFilm.imdbID);
    section.append(carte);
 }

 // Affichage des films au chargement de la page
 afficherFilms("Jumanji");
 afficherFilms("Smile 2");
 afficherFilms("Doctor Who");
 afficherFilms("Harry Potter");
 afficherFilms("Baby Boss");
 afficherFilms("Teen Titans");

 // Fonction pour afficher plusieurs films à partir d'un mot-clé
 async function plusDeFilms(motCle) {
    const donnees = await chercherFilms(motCle, 1);

    donnees.Search.forEach(async function (film) {
      const details = await chercherDetails(film.imdbID);

      const carte = creerCarte(film.Title, details.Plot, film.Poster, film.imdbID);
      section.append(carte);
      });
    }
    
    // Liste des mots-clés utilisés pour charger d'autres films
   const motsCles = ["Cars", "Frozen", "Toy Story", "Inside OUT", "Titanic", "Terminator"]
   let index = 0;

   // Gestion du clic sur le bouton pour charger plus de films
   const button = document.querySelector("#plus");
   button.addEventListener("click", function ()
  {
    plusDeFilms(motsCles[index]);
    index++; 
    // Cache le bouton lorsque tous les mots clés ont été utilisés
    if (index >= motsCles.length) {
            button.style.display = "none";
    }
  });
   