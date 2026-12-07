const ApiKey = "52d77f16";
const url = "https://www.omdbapi.com/";

export async function chercherFilms(motCle, page) {
    const reponse = await fetch( url + "?apikey=" + ApiKey + "&s=" + motCle + "&page=" + page);
    const donnees = await reponse.json();
    return donnees;
}

export async function chercherDetails(identifiant) {
    const reponse = await fetch( url + "?apikey=" + ApiKey + "&i=" + identifiant + "&plot=full");
    const details = await reponse.json();
    return details;
}