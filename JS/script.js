let pokedex;
let pokemonSpecies;
let pokemon;
let allPokemonSpecies = [];
let allPokemon = [];

let tiltFrame = 0;
let activeTab = "overview";
const MOBILE_VIEW = window.matchMedia("(max-width: 1099px)");

async function init() {
    MOBILE_VIEW.addEventListener("change", closeCardDialog);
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

function renderPokemon(pokemonList = allPokemon) {
    const GALLERY_REF = document.getElementById("pokemonGallery");
    GALLERY_REF.innerHTML = "";
    for (let index = 0; index < pokemonList.length; index++) {
        let pokemonIndex = allPokemon.indexOf(pokemonList[index]);
        GALLERY_REF.innerHTML += getHTMLForCard(pokemonIndex);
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

function searchForPokemon(event) {
    event.preventDefault();
    const INPUT_REF = document.getElementById("searchInput");
    const searchValue = INPUT_REF.value.trim().toLowerCase();
    if (searchValue.length < 3) return;
    let search = allPokemon.filter((item) =>
        item.name.toLowerCase().includes(INPUT_REF.value.toLowerCase()),
    );
    renderPokemon(search);
}

function resetSearch() {
    const INPUT_REF = document.getElementById("searchInput");
    if (INPUT_REF.value === "") {
        renderPokemon();
    }
}

// #region dialog
function openCardDialog(index) {
    const DIALOG_REF = document.getElementById("cardDialog");
    const SIDEBAR_REF = document.getElementById("pokemonSidebar");
    if (!DIALOG_REF.open && !SIDEBAR_REF.classList.contains("is-open")) {
        activeTab = "overview";
    }
    showPokemon(index);
    if (MOBILE_VIEW.matches) {
        openMobileDialog();
    } else {
        openSidebar();
    }
}

function closeCardDialog() {
    document.getElementById("cardDialog").close();
    document.getElementById("pokemonSidebar").classList.remove("is-open");
}

function openMobileDialog() {
    const DIALOG_REF = document.getElementById("cardDialog");
    const LAYOUT_REF = document.getElementById("dialogLayout");
    DIALOG_REF.appendChild(LAYOUT_REF);
    DIALOG_REF.showModal();
}

function openSidebar() {
    const SIDEBAR_REF = document.getElementById("pokemonSidebar");
    const LAYOUT_REF = document.getElementById("dialogLayout");
    SIDEBAR_REF.appendChild(LAYOUT_REF);
    SIDEBAR_REF.classList.add("is-open");
}

function bubblingPrevention(event) {
    event.stopPropagation();
}

function renderTab(category, index) {
    activeTab = category;
    const DETAILS_CONTENT_REF = document.getElementById("detailsContent");
    document.querySelectorAll("button.tab-button").forEach((button) => {
        button.classList.toggle(
            "tab-active",
            button.dataset.category === category,
        );
    });
    if (category === "overview") {
        DETAILS_CONTENT_REF.innerHTML = getHTMLForOverview(index);
    } else if (category === "stats") {
        DETAILS_CONTENT_REF.innerHTML = getHTMLForBaseStats(index);
    }
}

function showPokemon(index) {
    const HEADER_REF = document.getElementById("dialogHeader");
    const IMAGE_REF = document.getElementById("dialogImage");
    const DETAILS_REF = document.getElementById("dialogDetails");
    HEADER_REF.innerHTML = getHTMLForDialogHeader(index);
    IMAGE_REF.innerHTML = getHTMLForDialogImage(index);
    DETAILS_REF.innerHTML = getHTMLForDialogDetails(index);
    const DETAILS_CONTENT_REF = document.getElementById("detailsContent");
    renderTab(activeTab, index);
}

function showPreviousPokemon(index) {
    const FIRST_INDEX = 0;
    if (index > FIRST_INDEX) {
        index--;
        showPokemon(index);
    }
}

function showNextPokemon(index) {
    if (index < allPokemon.length - 1) {
        index++;
        showPokemon(index);
    }
}
// #endregion

// #region hover
function tiltCard(event, card) {
    if (event.pointerType === "touch") return;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.classList.remove("back");
    setCardRotation(card, x, y);
    setCardLighting(card, x, y);
}

function scheduleCardTilt(event, card) {
    cancelAnimationFrame(tiltFrame);
    tiltFrame = requestAnimationFrame(() => {
        tiltCard(event, card);
    });
}

function setCardRotation(card, x, y) {
    const MAX_TILT = 10;
    const HOVER_SCALE = 1.03;
    card.style.setProperty("--rx", `${(y / 50 - 1) * MAX_TILT}deg`);
    card.style.setProperty("--ry", `${(1 - x / 50) * MAX_TILT}deg`);
    card.style.setProperty("--scale", HOVER_SCALE);
}

function setCardLighting(card, x, y) {
    card.style.setProperty("--mx", `${x}%`);
    card.style.setProperty("--my", `${y}%`);
    card.style.setProperty("--hx", `${100 - x}%`);
    card.style.setProperty("--hy", `${100 - y}%`);
}

function resetCard(card) {
    cancelAnimationFrame(tiltFrame);
    card.classList.add("back");
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--scale", 1);
}
// #endregion
