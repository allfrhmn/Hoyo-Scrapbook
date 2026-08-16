// =====================================
// Toolbar State
// =====================================

const toolbarState = {

    keyword: "",

    game: "",

    element: "",

    quality: "",

    sort: "az"

};

// =====================================
// Toolbar
// =====================================

let toolbar = {};

function cacheToolbar() {

    toolbar = {

        searchInput:
            document.getElementById("searchInput"),

        gameFilter:
            document.getElementById("gameFilter"),

        elementFilter:
            document.getElementById("elementFilter"),

        qualityFilter:
            document.getElementById("qualityFilter"),

        sortSelect:
            document.getElementById("sortSelect"),

        resetButton:
            document.getElementById("resetButton"),

        resetCollection:
            document.getElementById("resetCollection"),

        exportCollection:
            document.getElementById("exportCollection"),

        importCollection:
            document.getElementById("importCollection"),

        importFile:
            document.getElementById("importFile"),
        
        exportPDF: 
            document.getElementById("exportPDF"),

        ownerInput: 
            document.getElementById("ownerInput")

    };

}

// =====================================
// Summary
// =====================================

let summary = {};

function cacheSummary() {

    summary = {

        total:
            document.getElementById("totalCollection"),

        genshin:
            document.getElementById("genshinCollection"),

        zzz:
            document.getElementById("zzzCollection"),

        completion:
            document.getElementById("collectionCompletion")

    };

}

// =====================================
// Grid
// =====================================

let grid = {};

function cacheGrid() {

    grid = {

        collectionGrid:

            document.getElementById(
                
                "collectionGrid"
            
            )

    };

}

// =====================================
// Format Option Label
// =====================================

function formatOptionLabel(value) {

    if (

        value === undefined ||

        value === null ||

        value === ""

    ) {

        return "";

    }

    const normalized =

        String(value).toLowerCase();

    // =====================================
    // Preset Labels
    // =====================================

    const labels = {

        genshin:

            "Genshin Impact",

        zzz:

            "Zenless Zone Zero",

        s:

            "Rank S",

        a:

            "Rank A"

    };

    if (

        labels[normalized]

    ) {

        return labels[normalized];

    }

    // =====================================
    // Quality
    // =====================================

    switch (

        String(value)

    ) {

        case "5":

            return "⭐⭐⭐⭐⭐";

        case "4":

            return "⭐⭐⭐⭐";

    }

    // =====================================
    // Default
    // =====================================

    return capitalize(

        String(value)

    );

}

// =====================================
// Populate Select
// =====================================

function populateSelect(

    select,

    values = [],

    placeholder

) {

    if (!select) {

        return;

    }

    select.innerHTML = "";

    const defaultOption =

        document.createElement(

            "option"

        );

    defaultOption.value = "";

    defaultOption.textContent =

        placeholder;

    select.appendChild(

        defaultOption

    );

    values.forEach(value => {

        const option =

            document.createElement(

                "option"

            );

        option.value = value;

        option.textContent =

            formatOptionLabel(

                value

            );

        select.appendChild(

            option

        );

    });

}

// =====================================
// Populate Toolbar
// =====================================

async function populateToolbar() {

    const characters =

        pageState.characters;

    // =====================================
    // Game
    // =====================================

    populateSelect(

        toolbar.gameFilter,

        [

            "genshin",

            "zzz"

        ],

        "All Games"

    );

    // =====================================
    // Element / Attribute
    // =====================================

    const elements =

        [

            ...new Set(

                characters.map(

                    character =>

                        character.filterElement

                )

            )

        ].sort();

    populateSelect(

        toolbar.elementFilter,

        elements,

        "All Elements / Attributes"

    );

    // =====================================
    // Quality / Rank
    // =====================================

    const qualities =

        [

            ...new Set(

                characters

                    .map(

                        character =>

                            character.filterQuality

                    )

                    .filter(Boolean)

            )

        ].sort(

            (a, b) =>

                String(b).localeCompare(

                    String(a)

                )

        );

    populateSelect(

        toolbar.qualityFilter,

        qualities,

        "All Quality / Rank"

    );

}

// =====================================
// Render Dashboard
// =====================================

async function renderDashboard() {

    const statistics =

        await getCollectionStatistics();

    summary.total.textContent =

        statistics.collected;

    summary.genshin.textContent =

        statistics.collectedGenshin;

    summary.zzz.textContent =

        statistics.collectedZZZ;

    summary.completion.textContent =

        `${statistics.completion}%`;

}

// =====================================
// Create Collection Card
// =====================================

function createCollectionCard(character) {

    const qualityImage =

        character.game === "genshin"

        ?

        `assets/genshin/qualities/${character.quality}.webp`

        :

        `assets/zzz/ranks/${character.rank}.webp`;

    const elementImage =

        character.game === "genshin"

        ?

        `assets/genshin/elements/${character.element}.svg`

        :

        `assets/zzz/attributes/${character.attribute}.webp`;

    const groupImage =

        character.game === "genshin"

        ?

        `assets/genshin/regions/${character.region}.webp`

        :

        `assets/zzz/factions/${character.faction}.webp`;

    const portraitImage =

        character.game === "genshin"

        ?

        `assets/genshin/characters/portraits/${character.slug}.webp`

        :

        `assets/zzz/agents/portraits/${character.slug}.webp`;

    return `

        <article

            class="collection-card"

            data-game="${character.game}"

            data-slug="${character.slug}"

        >

            <div class="collection-card-image">

                <img

                    src="${portraitImage}"

                    alt="${character.name}"

                    loading="lazy"

                >

            </div>

            <div class="collection-card-body">

                <h3>

                    ${character.name}

                </h3>

                <div class="collection-card-meta">

                    <img

                        src="${elementImage}"

                        alt=""

                    >

                    <img

                        src="${qualityImage}"

                        alt=""

                    >

                </div>

                <div class="collection-card-group">

                    <img

                        src="${groupImage}"

                        alt=""

                    >

                </div>

            </div>

        </article>

    `;

}

// =====================================
// Render Grid
// =====================================

function renderGrid() {

    if (

        !grid.collectionGrid

    ) {

        return;

    }

    const currentCharacters =

        getPaginatedData(

            pageState.filteredCharacters

        );

    if (

        currentCharacters.length === 0

    ) {

        grid.collectionGrid.innerHTML =

            "";

        return;

    }

    grid.collectionGrid.innerHTML =

        currentCharacters

            .map(

                createCollectionCard

            )

            .join("");

}

// =====================================
// Render Page
// =====================================

async function renderPage() {

    // =====================================
    // Dashboard
    // =====================================

    await renderDashboard();

    // =====================================
    // Grid
    // =====================================

    renderGrid();

    // =====================================
    // Pagination
    // =====================================

    renderPagination(

        pageState.filteredCharacters.length,

        renderPage

    );

}

// =====================================
// State
// =====================================

const pageState = {

    characters: [],

    filteredCharacters: [],

    totalCharacters: 0

};

// =====================================
// Update Toolbar State
// =====================================

function updateToolbarState() {

    toolbarState.keyword =

        toolbar.searchInput.value.trim();

    toolbarState.game =

        toolbar.gameFilter.value;

    toolbarState.element =

        toolbar.elementFilter.value;

    toolbarState.quality =

        toolbar.qualityFilter.value;

    toolbarState.sort =

        toolbar.sortSelect.value;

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

        default:

            return {

                field: "name",

                direction: "asc"

            };

    }

}

function processCollection() {

    // =====================================
    // Reset Pagination
    // =====================================

    resetPagination();

    // =====================================
    // Filter
    // =====================================

    pageState.filteredCharacters =

        processData(

            pageState.characters,

            {

                keyword:

                    toolbarState.keyword,

                searchField:

                    "name",

                filters: {

                    game:

                        toolbarState.game,

                    filterElement:

                        toolbarState.element,

                    filterQuality:

                        toolbarState.quality

                },

                sort:

                    createSortConfig()

            }

        );

    // =====================================
    // Render
    // =====================================

    renderPage();

}

// =====================================
// Reset Collection
// =====================================

async function resetCollection() {

    const confirmReset =

        confirm(

            "Reset your entire collection?"

        );

    if (!confirmReset) {

        return;

    }

    clearCollection();

    pageState.characters = [];

    pageState.filteredCharacters = [];

    resetPagination();

    resetToolbar();

}

// =====================================
// Apply Toolbar
// =====================================

function applyToolbar() {

    updateToolbarState();

    processCollection();

}

// =====================================
// Reset Toolbar
// =====================================

function resetToolbar() {

    toolbar.searchInput.value = "";

    toolbar.gameFilter.value = "";

    toolbar.elementFilter.value = "";

    toolbar.qualityFilter.value = "";

    toolbar.sortSelect.value = "az";

    updateToolbarState();

    processCollection();

}

// =====================================
// Register Toolbar Events
// =====================================

function registerToolbarEvents() {

    toolbar.searchInput.addEventListener(

        "input",

        applyToolbar

    );

    toolbar.gameFilter.addEventListener(

        "change",

        applyToolbar

    );

    toolbar.elementFilter.addEventListener(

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

    toolbar.resetCollection.addEventListener(

        "click",

        resetCollection

    );

    toolbar.exportCollection.addEventListener(

        "click",

        exportCollection

    );

    toolbar.importCollection.addEventListener(

        "click",

        () => {

            toolbar.importFile.click();

        }

    );

    toolbar.importFile.addEventListener(

        "change",

        importCollection

    );

    toolbar.exportPDF.addEventListener(

        "click",

        exportCollectionPDF

    );

    toolbar.ownerInput.addEventListener(

        "input",

        () => {

            saveOwner(

                toolbar.ownerInput.value

            );

        }

    );

}

// =====================================
// Export Collection
// =====================================

function exportCollection() {

    const backup =

        exportCollectionData();

    const blob =

        new Blob(

            [

                JSON.stringify(

                    backup,

                    null,

                    4

                )

            ],

            {

                type:

                    "application/json"

            }

        );

    const url =

        URL.createObjectURL(blob);

    const link =

        document.createElement("a");

    link.href = url;

    link.download =

        "hoyo-scrapbook-collection.json";

    link.click();

    URL.revokeObjectURL(url);

}

// =====================================
// Import Collection
// =====================================

async function importCollection(event) {

    const file = event.target.files[0];

    if (!file) {

        return;

    }

    try {

        const text = await file.text();

        const data = JSON.parse(text);

        if (!importCollectionData(data)) {

            alert("Invalid Collection File.");

            return;

        }

        pageState.characters = await getCollectionData();

        pageState.filteredCharacters = [

            ...pageState.characters

        ];

        populateToolbar();

        processCollection();

    }

    catch {

        alert("Invalid JSON File.");

    }

}

// =====================================
// Export PDF
// =====================================

async function exportPDF() {

    await exportCollectionPDF();

}

// =====================================
// Cache Page
// =====================================

function cachePage() {

    cacheToolbar();

    cacheSummary();

    cacheGrid();

}

// =====================================
// Initialize Owner
// =====================================

function initializeOwner() {

    toolbar.ownerInput.value =

        getOwner();

}

// =====================================
// Load Page Data
// =====================================

async function loadPageData() {

    pageState.characters =

        await getCollectedCharactersData();

    pageState.filteredCharacters =

        [

            ...pageState.characters

        ];

}

// =====================================
// Initialize Toolbar
// =====================================

async function initializeToolbar() {

    await populateToolbar();

    updateToolbarState();

}

// =====================================
// Initialize Page
// =====================================

document.addEventListener(

    "DOMContentLoaded",

    initializePage

);

async function initializePage() {

    // =====================================
    // Data
    // =====================================

    await loadPageData();

    // =====================================
    // Cache
    // =====================================

    cachePage();

    // =====================================
    // Owner
    // =====================================

    initializeOwner();

    // =====================================
    // Toolbar
    // =====================================

    await initializeToolbar();

    // =====================================
    // Render
    // =====================================

    processCollection();

    // =====================================
    // Events
    // =====================================

    registerToolbarEvents();

}