// =====================================
// Toolbar State
// =====================================

const toolbarState = {
    keyword: "",
    element: "",
    region: "",
    quality: "",
    gender: "",
    sort: "asc",
    archonOnly: false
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
        genderFilter: document.getElementById("genderFilter"),
        sortSelect: document.getElementById("sortSelect"),
        resetButton: document.getElementById("resetButton"),
        archonOnly: document.getElementById("archonOnly")
    };
}

// =====================================
// Summary
// =====================================

let summary = {};

function cacheSummary() {
    summary = {
        total: document.getElementById("totalCharacters"),
        fiveStars: document.getElementById("fiveStarCharacters"),
        fourStars: document.getElementById("fourStarCharacters")
    };
}

// =====================================
// Grid
// =====================================

let grid = {};

function cacheGrid() {
    grid = {
        characterGrid: document.getElementById("characterGrid")
    };
}

// =====================================
// Populate Select
// =====================================

function populateSelect(select, values, defaultLabel, formatter = value => value) {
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
// Populate Filters
// =====================================

function populateElementFilter(characters) {
    const elements = [...new Set(characters.map(character => character.element))].sort();
    populateSelect(toolbar.elementFilter, elements, "All Elements", capitalize);
}

function populateRegionFilter(characters) {
    const regions = [...new Set(characters.map(character => character.region))].sort();
    populateSelect(toolbar.regionFilter, regions, "All Regions", capitalize);
}

function populateQualityFilter(characters) {
    const qualities = [...new Set(characters.map(character => character.quality))].sort((a, b) => b - a);
    populateSelect(toolbar.qualityFilter, qualities, "All Qualities", quality => `${quality} Star`);
}

function populateToolbar() {
    populateElementFilter(pageState.characters);
    populateRegionFilter(pageState.characters);
    populateQualityFilter(pageState.characters);
}

// =====================================
// Page State
// =====================================

const pageState = {
    characters: [],
    filteredCharacters: []
};

// =====================================
// Character Card
// =====================================

function createCharacterCard(character) {
    const collected = isCollected("genshin", character.slug);
    const isArchon = character.archon === true;

    return `
        <article class="character-card" data-game="genshin" data-slug="${character.slug}">
            <div class="character-card-image">
                <img src="assets/genshin/characters/portraits/${character.slug}.webp" alt="${character.name}" loading="lazy">
                ${isArchon ? `<div class="archon-badge">👑 Archon</div>` : ''}
            </div>
            <div class="character-card-body">
                <h3 class="character-card-title">${character.name}</h3>
                <div class="character-card-meta">
                    <img class="character-card-element" src="assets/genshin/elements/${character.element}.svg" alt="${character.element}">
                    <img class="character-card-quality" src="assets/genshin/qualities/${character.quality}.webp" alt="${character.quality}">
                </div>
                <div class="character-card-region">
                    <img src="assets/genshin/regions/${character.region}.webp" alt="${character.region}">
                    <span>${capitalize(character.region)}</span>
                </div>
                <button class="collection-button ${collected ? 'is-success' : 'is-warning'}" data-game="genshin" data-slug="${character.slug}">
                    ${collected ? "Collected ❤️" : "Collect"}
                </button>
            </div>
        </article>
    `;
}

// =====================================
// Render Summary
// =====================================

function renderSummary(characters) {
    summary.total.textContent = characters.length;
    summary.fiveStars.textContent = characters.filter(character => character.quality === 5).length;
    summary.fourStars.textContent = characters.filter(character => character.quality === 4).length;
}

// =====================================
// Render Grid
// =====================================

function renderGrid(characters) {
    if (!characters.length) {
        grid.characterGrid.innerHTML = `
            <div class="grid-empty">
                <span class="grid-empty-icon">🎴</span>
                <h3 class="grid-empty-title">No Characters Found</h3>
                <p class="grid-empty-description">
                    Try adjusting your filters or search terms.
                    All Genshin Impact characters will appear here.
                </p>
            </div>
        `;
        return;
    }

    grid.characterGrid.innerHTML = characters.map(createCharacterCard).join("");

    // Staggered Animation
    if (typeof applyStaggeredAnimation === 'function') {
        setTimeout(() => {
            applyStaggeredAnimation('characterGrid', 0.04);
        }, 100);
    }
}

// =====================================
// Render Page
// =====================================

function renderPage() {
    const currentData = getPaginatedData(pageState.filteredCharacters);

    renderSummary(pageState.filteredCharacters);
    renderGrid(currentData);

    registerCardEvents();
    registerCollectionEvents();

    renderPagination(pageState.filteredCharacters.length, renderPage);
}

// =====================================
// Update Toolbar State
// =====================================

function updateToolbarState() {
    toolbarState.keyword = toolbar.searchInput.value.trim();
    toolbarState.element = toolbar.elementFilter.value;
    toolbarState.region = toolbar.regionFilter.value;
    toolbarState.quality = toolbar.qualityFilter.value;
    toolbarState.gender = toolbar.genderFilter?.value || "";
    toolbarState.sort = toolbar.sortSelect.value;
    toolbarState.archonOnly = toolbar.archonOnly?.checked || false;
}

// =====================================
// Create Sort Config
// =====================================

function createSortConfig() {
    switch (toolbarState.sort) {
        case "az": return { field: "name", direction: "asc" };
        case "za": return { field: "name", direction: "desc" };
        case "quality-desc": return { field: "quality", direction: "desc" };
        case "quality-asc": return { field: "quality", direction: "asc" };
        case "release-desc": return { field: "orderVersion", direction: "desc" };
        case "release-asc": return { field: "orderVersion", direction: "asc" };
        case "archon-desc": return { field: "archon", direction: "desc" };
        case "archon-asc": return { field: "archon", direction: "asc" };
        default: return { field: "name", direction: "asc" };
    }
}

// =====================================
// Process Characters
// =====================================

function processCharacters() {
    pageState.filteredCharacters = processData(pageState.characters, {
        keyword: toolbarState.keyword,
        searchField: "name",
        filters: {
            element: toolbarState.element,
            region: toolbarState.region,
            quality: toolbarState.quality,
            gender: toolbarState.gender,
            archon: toolbarState.archonOnly ? "true" : ""
        },
        sort: createSortConfig()
    });

    // Save search history
    if (toolbarState.keyword && toolbarState.keyword.length >= 2 && typeof addSearchHistory === 'function') {
        addSearchHistory(toolbarState.keyword);
    }

    renderPagination(pageState.filteredCharacters.length, renderPage);
    renderPage();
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
    toolbar.searchInput.value = "";
    toolbar.elementFilter.value = "";
    toolbar.regionFilter.value = "";
    toolbar.qualityFilter.value = "";
    if (toolbar.genderFilter) toolbar.genderFilter.value = "";
    toolbar.sortSelect.value = "az";
    if (toolbar.archonOnly) toolbar.archonOnly.checked = false;

    updateToolbarState();
    resetPagination();
    processCharacters();
}

// =====================================
// Register Collection Events
// =====================================

function registerCollectionEvents() {
    document.querySelectorAll(".collection-button").forEach(button => {
        button.addEventListener("click", (event) => {
            event.stopPropagation();

            const game = button.dataset.game;
            const slug = button.dataset.slug;

            const isCollected = toggleCollection(game, slug);

            const characterName = button.closest(".character-card")
                ?.querySelector(".character-card-title")
                ?.textContent || "Character";

            if (isCollected) {
                toastSuccess(`${characterName} added to collection! ❤️`);
                button.textContent = "Collected ❤️";
                button.className = "collection-button is-success";
            } else {
                toastInfo(`${characterName} removed from collection.`);
                button.textContent = "Collect";
                button.className = "collection-button is-warning";
            }

            processCharacters();
        });
    });
}

// =====================================
// Register Card Events
// =====================================

function registerCardEvents() {
    document.querySelectorAll(".character-card").forEach(card => {
        card.addEventListener("click", (e) => {
            if (e.target.closest(".collection-button")) return;

            window.location.href = `detail.html?game=${card.dataset.game}&slug=${card.dataset.slug}`;
        });
    });
}

// =====================================
// Register Toolbar Events
// =====================================

function registerToolbarEvents() {
    toolbar.searchInput.addEventListener("input", applyToolbar);
    toolbar.elementFilter.addEventListener("change", applyToolbar);
    toolbar.regionFilter.addEventListener("change", applyToolbar);
    toolbar.qualityFilter.addEventListener("change", applyToolbar);
    if (toolbar.genderFilter) toolbar.genderFilter.addEventListener("change", applyToolbar);
    toolbar.sortSelect.addEventListener("change", applyToolbar);
    toolbar.resetButton.addEventListener("click", resetToolbar);

    if (toolbar.archonOnly) {
        toolbar.archonOnly.addEventListener("change", applyToolbar);
    }
}

// =====================================
// Initialize
// =====================================

document.addEventListener("DOMContentLoaded", initializePage);

async function initializePage() {
    // Skeleton
    renderSkeletonGrid("characterGrid", 12);

    // Cache DOM
    cacheToolbar();
    cacheSummary();
    cacheGrid();

    // Load Data
    pageState.characters = await getGenshinCharacters();

    // Birthday Calendar
    renderBirthdayCalendar(pageState.characters, "genshin");

    // Populate Toolbar
    populateToolbar();

    // Initialize State
    updateToolbarState();

    // Render
    processCharacters();

    // Register Events
    registerToolbarEvents();

    // Filter Presets
    if (typeof renderFilterPresets === 'function') {
        const presetsList = document.getElementById('presetsList');
        if (presetsList) {
            renderFilterPresets('presetsList', (filters) => {
                if (typeof applyFiltersToPage === 'function') {
                    applyFiltersToPage(filters, 'genshin');
                }
            });

            const saveBtn = document.getElementById('savePresetBtn');
            const nameInput = document.getElementById('presetNameInput');
            if (saveBtn && nameInput && typeof saveFilterPreset === 'function' && typeof getCurrentFilters === 'function') {
                saveBtn.addEventListener('click', () => {
                    const name = nameInput.value.trim();
                    const filters = getCurrentFilters('genshin');

                    if (saveFilterPreset(name, filters, 'presetsList', (f) => {
                        if (typeof applyFiltersToPage === 'function') {
                            applyFiltersToPage(f, 'genshin');
                        }
                    })) {
                        nameInput.value = '';
                    }
                });

                nameInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        saveBtn.click();
                    }
                });
            }
        }
    }

    // Search History
    if (typeof renderSearchHistory === 'function') {
        const searchContainer = document.getElementById('searchHistory');
        if (searchContainer) {
            renderSearchHistory('searchHistory');

            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.addEventListener('input', () => {
                    setTimeout(() => {
                        renderSearchHistory('searchHistory');
                    }, 500);
                });
            }
        }
    }
}