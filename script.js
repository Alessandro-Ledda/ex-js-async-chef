// In questo esercizio, utilizzerai async/await per creare la funzione getChefBirthday(id). 
// Questa funzione accetta un id di una ricetta e deve:
// Recuperare la ricetta da https://dummyjson.com/recipes/{id}
// Estrarre la proprietà userId dalla ricetta
// Usare userId per ottenere le informazioni dello chef da https://dummyjson.com/users/{userId}
// Restituire la data di nascita dello chef

// Note
// Scrivi la funzione getChefBirthday(id), che deve:
// Essere asincrona (async).
// Utilizzare await per chiamare le API.
// Restituire una Promise con la data di nascita dello chef.
// Gestire gli errori con try/catch

async function getChefBirthday(id) {
    const rispostaRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
    // risposta ricetta convertita in json
    const ricetta = await rispostaRicetta.json();
    // verica console 
    console.log(ricetta);
    const rispostaChef = await fetch(` https://dummyjson.com/users/${ricetta.userId}`);
    // conversione rispost chef in formato json
    const chef = await rispostaChef.json();
    console.log(chef);
    return chef.birthDate;

}

(async () => {
    try {
        const compleanno = await getChefBirthday(1);
        console.log("lo chef selezionato è nato il :", compleanno);
    } catch (error) {
        console.error("Errore", error.message);
    }
})();

// BONUS
//  Bonus 1
// Attualmente, se la prima richiesta non trova una ricetta, la seconda richiesta potrebbe comunque essere eseguita causando errori a cascata.
// Modifica getChefBirthday(id) per intercettare eventuali errori prima di fare la seconda richiesta.

async function getChefBirthday(id) {

    let ricetta;
    // gestione errori interni
    try {
        const rispostaRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
        // risposta ricetta convertita in json
        ricetta = await rispostaRicetta.json();
    } catch (error) {
        console.error(error);
        throw new Error(`non riesco a trovar ela ricetta selezionata con id ${id}`);
    }

    // ulteriore validazione 
    if (!ricetta) {
        throw new Error(`la cicetta con id ${id} non esiste`);
    }

    // verica console 
    console.log(ricetta);

    let chef;

    try {
        const rispostaChef = await fetch(` https://dummyjson.com/users/${ricetta.userId}`);
        // conversione rispost chef in formato json
        chef = await rispostaChef.json();
    } catch (error) {
        console.error(error);
        throw new Error(`non riesco a trovar elo chef con id ${id}`);
    }

    // ulteriore validazione
    if (!chef) {
        throw new Error(`lo chef con id ${id} non esiste`);
    }

    console.log(chef);
    return chef.birthDate;

}

(async () => {
    try {
        const compleanno = await getChefBirthday(1);
        console.log("lo chef selezionato è nato il :", compleanno);
    } catch (error) {
        console.error("Errore", error.message);
    }
})();

//  Bonus 2
// Utilizza la libreria dayjs per formattare la data di nascita nel formato giorno/mese/anno.
// Esempio di output atteso con formattazione 

async function getChefBirthday(id) {
    const rispostaRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
    // risposta ricetta convertita in json
    const ricetta = await rispostaRicetta.json();
    // verica console 
    console.log(ricetta);
    const rispostaChef = await fetch(` https://dummyjson.com/users/${ricetta.userId}`);
    // conversione rispost chef in formato json
    const chef = await rispostaChef.json();
    console.log(chef);
    const formattaData = dayjs(chef.birthDate).format("DD/MM/YYYY");
    return formattaData;

}

(async () => {
    try {
        const compleanno = await getChefBirthday(1);
        console.log("lo chef selezionato è nato il :", compleanno);
    } catch (error) {
        console.error("Errore", error.message);
    }
})();
