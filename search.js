// 1 . Stockage clé API
const API_KEY = "dcea33d3";

// 2. Récupération des éléments html au moyen de leur id
const searchInput = document.getElementById("search-input");
const statusSms = document.getElementById("status-sms");
const resultsContainer = document.getElementById("results-container");
const moreMovies = document.getElementById("more-movies");

// 3. Variable nécessaire au chargement

let pageActuelle = 1 ;
let rechercheActuelle = "";

// Fonction qui demande les films à OMDb

async function chercherFilm() {
    // Stockage des données du film pour l'apparition
    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${rechercheActuelle}&page=${pageActuelle}`;
    const reponse = await fetch(url); // attente réponse serveur
    const donnees = await reponse.json();

    // Dans le cas où des films correspondent à la recherche
    if (donnees.Search) {
        statusSms.textContent = "";  

        for (const film of donnees.Search) {
            const posterSrc = film.Poster && film.Poster !== "N/A"
        ? film.Poster
        : "image-indisponible.jpg";

            resultsContainer.innerHTML += `
                <article>
                    <img src="${posterSrc}" alt="${film.Title}" onerror="this.onerror=null; this.src='image-indisponible.jpg';" />
                    <h3>${film.Title}</h3>
                    <a href="movie.html?id=${film.imdbID}">En savoir plus</a>
                </article>
                `;
        }
        moreMovies.hidden = false; // Décache le bouton pour plus de propositions
    } else {
        statusSms.textContent = "Aucun film associé"; 
        moreMovies.hidden = true; // Bouton caché quand il n'y a plus de propositions
    }
}

// Lors de la recherche en entrant le nom au clavier
searchInput.addEventListener("input", ()=>{
    rechercheActuelle = searchInput.value.trim(); // on insère ce que l'utilisateur entre dans la barre
    pageActuelle= 1 ; 
    resultsContainer.innerHTML = ""; // On vide le conteneur des anciens résultats

    if (rechercheActuelle != "") {
        chercherFilm();    
    } else {
        statusSms.textContent = ""; 
        moreMovies.hidden = true ; // Si champ vide
    }
});

// Quand le bouton est pressé pour plus de propositions

moreMovies.addEventListener("click", () =>{
    pageActuelle = pageActuelle + 1 ; 
    chercherFilm()
});