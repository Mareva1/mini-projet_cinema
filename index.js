import { creerCarte } from "./carte.js";
import { chercherFilms, chercherDetails } from "./API.js";

const section = document.querySelector("#liste-films");

async function afficherFilms(motCle) {
    const donnees = await chercherFilms(motCle, 1);

    const unFilm = donnees.Search[0] ;
    const details = await chercherDetails(unFilm.imdbID);

    const carte = creerCarte(unFilm.Title, details.Plot, unFilm.Poster, unFilm.imdbID);
    section.append(carte);
 }
 afficherFilms("Jumanji");
 afficherFilms("Smile 2");
 afficherFilms("Doctor Who");
 afficherFilms("Harry Potter");
 afficherFilms("Baby Boss");
 afficherFilms("Teen Titans");

 async function plusDeFilms(motCle) {
    const donnees = await chercherFilms(motCle, 1);

    donnees.Search.forEach(async function (film) {
      const details = await chercherDetails(film.imdbID);

      const carte = creerCarte(film.Title, details.Plot, film.Poster, film.imdbID);
      section.append(carte);
      });
    }
    
   const motsCles = ["Cars", "Frozen", "Toy Story", "Inside OUT", "Titanic", "Terminator"]
   let index = 0;

   const button = document.querySelector("#plus");
   button.addEventListener("click", function ()
  {
    plusDeFilms(motsCles[index]);
    index++;
    if (index >= motsCles.length) {
            button.style.display = "none";
    }
  });
   