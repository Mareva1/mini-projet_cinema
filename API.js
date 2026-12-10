// 1. Stockage de la clé API et de l'adresse de l'API
const ApiKey = "52d77f16";
const url = "https://www.omdbapi.com/";

// 2. Fonction pour rechercher des films à partir d'un mot-clé
export async function chercherFilms(motCle, page) {
    const reponse = await fetch( url + "?apikey=" + ApiKey + "&s=" + motCle + "&page=" + page);
    const donnees = await reponse.json();
    return donnees;
}

// 3. Fonction pour récupérer les détails d'un film grâce à son identifiant
export async function chercherDetails(identifiant) {
    const reponse = await fetch( url + "?apikey=" + ApiKey + "&i=" + identifiant + "&plot=full");
    const details = await reponse.json();
    return details;
}