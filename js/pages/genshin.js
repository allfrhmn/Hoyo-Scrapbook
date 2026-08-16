// =====================================
// Toolbar State
// =====================================

const toolbarState = {

    keyword: "",

    element: "",

    region: "",

    quality: "",

    sort: "asc"

};

// =====================================
// Toolbar
// =====================================

let toolbar = {};

function cacheToolbar() {

    toolbar = {

        searchInput: document.getElementById("searchInput"),

        elementFilter: document.getElementById("elementFilter"),

        regionFilter: document.getElementById("regionFilter"),

        qualityFilter: document.getElementById("qualityFilter"),

        sortSelect: document.getElementById("sortSelect"),

        resetButton: document.getElementById("resetButton")

    };

}

// =====================================
// Summary
// =====================================

let summary = {};

function cacheSummary() {

    summary = {

        total:
            
            document.getElementById(
                
                "totalCharacters"
            
            ),

        fiveStars:
            
            document.getElementById(
                
                "fiveStarCharacters"
            
            ),

        fourStars:
            
            document.getElementById(
                
                "fourStarCharacters"
        
        )

    };

}

// =====================================
// Grid
// =====================================

let grid = {};

function cacheGrid() {

    grid = {

        characterGrid:
            
            document.getElementById(
                
                "characterGrid"
            
            )

    };

}

// =====================================
// Populate Select
// =====================================

function populateSelect(

    select,

    values,

    defaultLabel,

    formatter = value => value

) {

    select.innerHTML = "";

    const defaultOption = document.createElement("option");

    defaultOption.value = "";

    defaultOption.textContent = defaultLabel;

    select.appendChild(defaultOption);

    values.forEach(value => {

        const option = document.createElement("option");

        option.value = value;

        option.textContent = formatter(value);

        select.appendChild(option);

    });

}

// =====================================
// Populate Element Filter
// =====================================

function populateElementFilter(characters) {

    const elements = [

        ...new Set(

            characters.map(

                character => character.element

            )

        )

    ].sort();

    populateSelect(

        toolbar.elementFilter,

        elements,

        "All Elements",

        capitalize

    );

}

// =====================================
// Populate Region Filter
// =====================================

function populateRegionFilter(characters) {

    const regions = [

        ...new Set(

            characters.map(

                character => character.region

            )

        )

    ].sort();

    populateSelect(

        toolbar.regionFilter,

        regions,

        "All Regions",

        capitalize

    );

}

// =====================================
// Populate Quality Filter
// =====================================

function populateQualityFilter(characters) {

    const qualities = [

        ...new Set(

            characters.map(

                character => character.quality

            )

        )

    ].sort((a, b) => b - a);

    populateSelect(

        toolbar.qualityFilter,

        qualities,

        "All Qualities",

        quality => `${quality}-Star`

    );

}

// =====================================
// Populate Toolbar
// =====================================

function populateToolbar() {

    populateElementFilter(

        pageState.characters

    );

    populateRegionFilter(

        pageState.characters

    );

    populateQualityFilter(

        pageState.characters

    );

}

// =====================================
// Page State
// =====================================

const pageState = {

    characters: [],

    filteredCharacters: []

};

// =====================================
// Character Image
// =====================================

function createCharacterImage(character) {

    return `

        <div class="character-card-image">

            <img

                src="assets/genshin/characters/portraits/${character.slug}.webp"

                alt="${character.name}"

                loading="lazy"

            >

        </div>

    `;

}

// =====================================
// Character Meta
// =====================================

function createCharacterMeta(character) {

    return `

        <div class="character-card-meta">

            <img

                class="character-card-element"

                src="assets/genshin/elements/${character.element}.svg"

                alt="${character.element}"

            >

            <img

                class="character-card-quality"

                src="assets/genshin/qualities/${character.quality}.webp"

                alt="${character.quality}"

            >

        </div>

    `;

}

// =====================================
// Character Region
// =====================================

function createCharacterRegion(character) {

    return `

        <div class="character-card-region">

            <img

                src="assets/genshin/regions/${character.region}.webp"

                alt="${character.region}"

            >

            <span>

                ${capitalize(character.region)}

            </span>

        </div>

    `;

}

// =====================================
// Create Collection Button
// =====================================

function createCollectionButton(character) {

    const collected =

        isCollected(

            "genshin",

            character.slug

        );

    return `

        <button

            class="button is-small is-fullwidth collection-button

            ${

                collected ?

                "is-success"

                :

                "is-warning"

            }"

            data-game="genshin"

            data-slug="${character.slug}"

        >

            ${

                collected ?

                "Collected"

                :

                "Collect"

            }

        </button>

    `;

}

// =====================================
// Character Card
// =====================================

function createCharacterCard(character) {

    return `

        <article

            class="character-card"

            data-game="genshin"

            data-slug="${character.slug}"

        >

            ${createCharacterImage(character)}

            <div class="character-card-body">

                <h3 class="character-card-title">

                    ${character.name}

                </h3>

                ${createCharacterMeta(character)}

                ${createCharacterRegion(character)}

                ${createCollectionButton(character)}

            </div>

        </article>

    `;

}

// =====================================
// Render Summary
// =====================================

function renderSummary(characters) {

    summary.total.textContent = characters.length;

    summary.fiveStars.textContent = characters.filter(

        character => character.quality === 5

    ).length;

    summary.fourStars.textContent = characters.filter(

        character => character.quality === 4

    ).length;

}

// =====================================
// Render Grid
// =====================================

function renderGrid(characters) {

    if (!characters.length) {

        grid.characterGrid.innerHTML = "";

        return;

    }

    grid.characterGrid.innerHTML = characters

        .map(createCharacterCard)

        .join("");

}

// =====================================
// Render Page
// =====================================

function renderPage() {

    const currentData =

        getPaginatedData(

            pageState.filteredCharacters

        );

    renderSummary(

        pageState.filteredCharacters

    );

    renderGrid(

        currentData

    );

    registerCardEvents();

    registerCollectionEvents();

    renderPagination(

        pageState.filteredCharacters.length,

        renderPage

    );

}

// =====================================
// Update Toolbar State
// =====================================

function updateToolbarState() {

    toolbarState.keyword =

        toolbar.searchInput.value.trim();

    toolbarState.element =

        toolbar.elementFilter.value;

    toolbarState.region =

        toolbar.regionFilter.value;

    toolbarState.quality =

        toolbar.qualityFilter.value;

    toolbarState.sort =

        toolbar.sortSelect.value;

}

// =====================================
// Process Characters
// =====================================

function processCharacters() {

    pageState.filteredCharacters = processData(

        pageState.characters,

        {

            keyword:

                toolbarState.keyword,

            searchField:

                "name",

            filters: {

                element:

                    toolbarState.element,

                region:

                    toolbarState.region,

                quality:

                    toolbarState.quality

            },

            sort:

                createSortConfig()

        }

    );

    renderPagination(

        pageState.filteredCharacters.length,

        renderPage

    );

    renderPage();

}

// =====================================
// Create Sort Config
// =====================================

function createSortConfig() {

    switch (toolbarState.sort) {

        case "az":

            return {

                field: "name",

                direction: "asc"

            };

        case "za":

            return {

                field: "name",

                direction: "desc"

            };

        case "quality-desc":

            return {

                field: "quality",

                direction: "desc"

            };

        case "quality-asc":

            return {

                field: "quality",

                direction: "asc"

            };

        case "release-desc":

            return {

                field: "orderVersion",

                direction: "desc"

            };

        case "release-asc":

            return {

                field: "orderVersion",

                direction: "asc"

            };

        default:

            return {

                field: "name",

                direction: "asc"

            };

    }

}

// =====================================
// Apply Toolbar
// =====================================

function applyToolbar() {
  
    updateToolbarState();
    
    resetPagination();
    
    processCharacters();

}

// =====================================
// Reset Toolbar
// =====================================

function resetToolbar() {

    // ==========================
    // Reset Input
    // ==========================

    toolbar.searchInput.value = "";

    toolbar.elementFilter.value = "";

    toolbar.regionFilter.value = "";

    toolbar.qualityFilter.value = "";

    toolbar.sortSelect.value = "az";

    // ==========================
    // Update State
    // ==========================

    updateToolbarState();

    // ==========================
    // Reset Pagination
    // ==========================

    resetPagination();

    // ==========================
    // Render Again
    // ==========================

    processCharacters();

}

// =====================================
// Register Toolbar Events
// =====================================

function registerToolbarEvents() {

    toolbar.searchInput.addEventListener(

        "input",

        applyToolbar

    );

    toolbar.elementFilter.addEventListener(

        "change",

        applyToolbar

    );

    toolbar.regionFilter.addEventListener(

        "change",

        applyToolbar

    );

    toolbar.qualityFilter.addEventListener(

        "change",

        applyToolbar

    );

    toolbar.sortSelect.addEventListener(

        "change",

        applyToolbar

    );

    toolbar.resetButton.addEventListener(

        "click",

        resetToolbar

    );

}

// =====================================
// Register Collection Events
// =====================================

function registerCollectionEvents() {

    document

        .querySelectorAll(

            ".collection-button"

        )

        .forEach(button => {

            button.addEventListener(

                "click",

                (event) => {

                    event.stopPropagation();

                    toggleCollection(

                        button.dataset.game,

                        button.dataset.slug

                    );

                    processCharacters();

                }

            );

        });

}

// =====================================
// Register Card Events
// =====================================

function registerCardEvents() {

    document

        .querySelectorAll(

            ".character-card"

        )

        .forEach(card => {

            card.addEventListener(

                "click",

                () => {

                    window.location.href =

                        `detail.html?game=${card.dataset.game}&slug=${card.dataset.slug}`;

                }

            );

        });

}

// =====================================
// Initialize
// =====================================

document.addEventListener(

    "DOMContentLoaded",

    initializePage

);

async function initializePage() {

    // ==========================
    // Cache DOM
    // ==========================

    cacheToolbar();

    cacheSummary();

    cacheGrid();

    // ==========================
    // Load Data
    // ==========================

    pageState.characters =

        await getGenshinCharacters();

    // ==========================
    // Birthday Calendar
    // ==========================

    renderBirthdayCalendar(
        pageState.characters,
        "genshin"
    );

    // ==========================
    // Populate Toolbar
    // ==========================

    populateToolbar();

    // ==========================
    // Initialize State
    // ==========================

    updateToolbarState();

    // ==========================
    // Render Initial Data
    // ==========================

    processCharacters();

    // ==========================
    // Register Events
    // ==========================

    registerToolbarEvents();

}