function getHTMLForCard(index) {
    return `
    <div class="card ${allPokemon[index].types[0].type.name}"
        onclick="openCardDialog(${index})"
        onpointermove="scheduleCardTilt(event, this)"
        onpointerleave="resetCard(this)">
        <div class="card-content">
            <p>#${allPokemon[index].id}</p>
            <hr class="${allPokemon[index].types[0].type.name}" />
            <h2>${allPokemon[index].name.replace(/^./, (firstLetter) => firstLetter.toUpperCase())}</h2>
            <div class="types">
                ${renderTypes(index)}
            </div>
        </div>
        <img src="${allPokemon[index].sprites.front_default}" alt="${allPokemon[index].name}" />
    </div>`;
}

function getHTMLForTypes(pokemonIndex, typeIndex) {
    return `
    <p class="type ${allPokemon[pokemonIndex].types[typeIndex].type.name}-type">
    ${allPokemon[pokemonIndex].types[typeIndex].type.name.replace(/^./, (firstLetter) => firstLetter.toUpperCase())}
    </p>`;
}

function getHTMLForDialogHeader(index) {
    return `
    <div class="header-content">
        <p>#${allPokemon[index].id}</p>
        <hr />
        <h2>${allPokemon[index].name.replace(/^./, (firstLetter) => firstLetter.toUpperCase())}</h2>
        <div class="types">
            ${renderTypes(index)}
        </div>
    </div>
    <button
        class="close-button"
        aria-label="Close dialog"
        onclick="closeCardDialog()"
    ></button>`;
}

function getHTMLForDialogImage(index) {
    return `
    <button
        class="previous-button"
        aria-label="Show previous Pokémon"
        onclick="showPreviousPokemon(${index})"
    ></button>
    <img class="${allPokemon[index].types[0].type.name}" src="${allPokemon[index].sprites.front_default}" alt="${allPokemon[index].name}" />
    <button
        class="next-button"
        aria-label="Show next Pokémon"
        onclick="showNextPokemon(${index})"
    ></button>`;
}

function getHTMLForDialogDetails(index) {
    return `
    <div class="tabs">
        <button
            class="tab-button"
            data-category="overview"
            onclick="renderTab('overview', ${index})"
        >
            Overview
        </button>
        <button
            class="tab-button"
            data-category="stats"
            onclick="renderTab('stats', ${index})"
        >
            Base Stats
        </button>
    </div>
    <div class="details-content" id="detailsContent"></div>`;
}

function getHTMLForOverview(index) {
    return `
    <p>
        ${
            allPokemonSpecies[index].flavor_text_entries
                .find(
                    (entry) =>
                        entry.language.name === "en" &&
                        entry.version.name === "x",
                )
                ?.flavor_text.replace(/\s+/g, " ") ??
            "No description available."
        }
    </p>
    <hr />
    <div class="overview-stats">
        <div class="overview-stat">
            <p class="stat-headline">Height</p>
            <p>${(allPokemon[index].height / 10).toLocaleString("de-DE", {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
            })} m</p>
        </div>
        <div class="overview-stat">
            <p class="stat-headline">Weight</p>
            <p>${(allPokemon[index].weight / 10).toLocaleString("de-DE", {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
            })} kg</p>
        </div>
        <div class="overview-stat">
            <p class="stat-headline">Category</p>
            <p>${
                allPokemonSpecies[index].genera.find(
                    (entry) => entry.language.name === "en",
                )?.genus ?? "Unknown"
            }</p>
        </div>
        <div class="overview-stat">
            <p class="stat-headline">Ability</p>
            <p>
                ${allPokemon[index].abilities[0].ability.name.replace(/^./, (firstLetter) => firstLetter.toUpperCase())}
            </p>
        </div>
    </div>`;
}

function getHTMLForBaseStats(index) {
    return `
    <div class="base-stat">
        <label for="hpProgress">HP</label>
        <span>${allPokemon[index].stats[0].base_stat}</span>
        <progress id="hpProgress" value="${allPokemon[index].stats[0].base_stat}" max="160"></progress>
    </div>
    <div class="base-stat">
        <label for="attackProgress">Attack</label>
        <span>${allPokemon[index].stats[1].base_stat}</span>
        <progress id="attackProgress" value="${allPokemon[index].stats[1].base_stat}" max="160"></progress>
    </div>
    <div class="base-stat">
        <label for="defenseProgress">Defense</label>
        <span>${allPokemon[index].stats[2].base_stat}</span>
        <progress id="defenseProgress" value="${allPokemon[index].stats[2].base_stat}" max="160"></progress>
    </div>
    <div class="base-stat">
        <label for="spAttackProgress">Sp. Attack</label>
        <span>${allPokemon[index].stats[3].base_stat}</span>
        <progress id="spAttackProgress" value="${allPokemon[index].stats[3].base_stat}" max="160"></progress>
    </div>
    <div class="base-stat">
        <label for="spDefenseProgress">Sp. Defense</label>
        <span>${allPokemon[index].stats[4].base_stat}</span>
        <progress id="spDefenseProgress" value="${allPokemon[index].stats[4].base_stat}" max="160"></progress>
    </div>
    <div class="base-stat">
        <label for="speedProgress">Speed</label>
        <span>${allPokemon[index].stats[5].base_stat}</span>
        <progress id="speedProgress" value="${allPokemon[index].stats[5].base_stat}" max="160"></progress>
    </div>`;
}
