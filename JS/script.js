let pokedex;
let pokemonSpecies;
let pokemon;
let allPokemonSpecies = [];
let allPokemon = [];

async function init() {
    pokedex = await getDataForPokedex();
    await loadPokemon();
    renderPokemon();
    console.log(allPokemon);
    console.log(pokemonSpecies);
}

async function getDataForPokedex() {
    let response;
    try {
        response = await fetch("https://pokeapi.co/api/v2/pokedex/12");
    } catch (error) {
        console.log(
            "Fehler beim Aufruf der Schnittstelle, bitte versuchen Sie es später erneut.",
        );
    }
    return response.json();
}

async function getDataForPokemonSpecies(index) {
    let response;
    try {
        response = await fetch(
            `${pokedex.pokemon_entries[index].pokemon_species.url}`,
        );
    } catch (error) {
        console.log(
            "Fehler beim Aufruf der Schnittstelle, bitte versuchen Sie es später erneut.",
        );
    }
    return response.json();
}

async function getDataForPokemon() {
    let response;
    try {
        response = await fetch(`${pokemonSpecies.varieties[0].pokemon.url}`);
    } catch (error) {
        console.log(
            "Fehler beim Aufruf der Schnittstelle, bitte versuchen Sie es später erneut.",
        );
    }
    return response.json();
}

async function loadPokemon() {
    let endIndex = Math.min(
        allPokemon.length + 20,
        pokedex.pokemon_entries.length,
    );
    for (let index = allPokemon.length; index < endIndex; index++) {
        pokemonSpecies = await getDataForPokemonSpecies(index);
        pokemon = await getDataForPokemon();
        allPokemonSpecies.push(pokemonSpecies);
        allPokemon.push(pokemon);
    }
    renderPokemon();
}

function renderPokemon() {
    const GALLERY_REF = document.getElementById("pokemonGallery");
    GALLERY_REF.innerHTML = "";
    for (let index = 0; index < allPokemon.length; index++) {
        GALLERY_REF.innerHTML += getHTMLForCard(index);
    }
}

function renderTypes(pokemonIndex) {
    let typesHTML = "";
    for (
        let index = 0;
        index < allPokemon[pokemonIndex].types.length;
        index++
    ) {
        typesHTML += getHTMLForTypes(pokemonIndex, index);
    }
    return typesHTML;
}

// #region dialog
function openCardDialog(index) {
    const HEADER_REF = document.getElementById("dialogHeader");
    const IMAGE_REF = document.getElementById("dialogImage");
    const DETAILS_REF = document.getElementById("dialogDetails");
    HEADER_REF.innerHTML = getHTMLForDialogHeader(index);
    IMAGE_REF.innerHTML = getHTMLForDialogImage(index);
    DETAILS_REF.innerHTML = getHTMLForDialogDetails(index);
    const DETAILS_CONTENT_REF = document.getElementById("detailsContent");
    DETAILS_CONTENT_REF.innerHTML = getHTMLForOverview(index);
    document.getElementById("cardDialog").showModal();
}

function closeCardDialog() {
    document.getElementById("cardDialog").close();
}

function bubblingPrevention(event) {
    event.stopPropagation();
}

function renderTab(category, index) {
    const DETAILS_CONTENT_REF = document.getElementById("detailsContent");
    if (category === "overview") {
        DETAILS_CONTENT_REF.innerHTML = getHTMLForOverview(index);
    } else {
        DETAILS_CONTENT_REF.innerHTML = getHTMLForBaseStats(index);
    }
}
// #endregion
