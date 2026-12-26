// =====================================
// Toolbar State
// =====================================

const toolbarState = {
    keyword: "",
    attribute: "",
    faction: "",
    rank: "",
    gender: "",
    sort: "asc"
};

// =====================================
// Toolbar
// =====================================

let toolbar = {};

function cacheToolbar() {
    toolbar = {
        searchInput: document.getElementById("searchInput"),
        attributeFilter: document.getElementById("attributeFilter"),
        factionFilter: document.getElementById("factionFilter"),
        rankFilter: document.getElementById("rankFilter"),
        genderFilter: document.getElementById("genderFilter"),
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
        total: document.getElementById("totalAgents"),
        sRanks: document.getElementById("sRankAgents"),
        aRanks: document.getElementById("aRankAgents")
    };
}

// =====================================
// Grid
// =====================================

let grid = {};

function cacheGrid() {
    grid = {
        agentGrid: document.getElementById("agentGrid")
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

function populateAttributeFilter(agents) {
    const attributes = [...new Set(agents.map(agent => agent.attribute))].sort();
    populateSelect(toolbar.attributeFilter, attributes, "All Attributes", capitalize);
}

function populateFactionFilter(agents) {
    const factions = [...new Set(agents.map(agent => agent.faction))].sort();
    populateSelect(toolbar.factionFilter, factions, "All Factions", capitalize);
}

function populateRankFilter(agents) {
    const ranks = [...new Set(agents.map(agent => agent.rank))].sort((a, b) => b - a);
    populateSelect(toolbar.rankFilter, ranks, "All Ranks", rank => capitalize(rank) + " Rank");
}

function populateToolbar() {
    populateAttributeFilter(pageState.agents);
    populateFactionFilter(pageState.agents);
    populateRankFilter(pageState.agents);
}

// =====================================
// Page State
// =====================================

const pageState = {
    agents: [],
    filteredAgents: []
};

// =====================================
// Agent Card
// =====================================

function createAgentCard(agent) {
    const collected = isCollected("zzz", agent.slug);

    return `
        <article class="agent-card" data-game="zzz" data-slug="${agent.slug}">
            <div class="agent-card-image">
                <img src="assets/zzz/agents/portraits/${agent.slug}.webp" alt="${agent.name}" loading="lazy">
            </div>
            <div class="agent-card-body">
                <h3 class="agent-card-title">${agent.name}</h3>
                <div class="agent-card-meta">
                    <img class="agent-card-attribute" src="assets/zzz/attributes/${agent.attribute}.webp" alt="${agent.attribute}">
                    <img class="agent-card-rank" src="assets/zzz/ranks/${agent.rank}.webp" alt="${agent.rank}">
                </div>
                <div class="agent-card-faction">
                    <img src="assets/zzz/factions/${agent.faction}.webp" alt="${agent.faction}">
                    <span>${capitalize(agent.faction)}</span>
                </div>
                <button class="collection-button ${collected ? 'is-success' : 'is-warning'}" data-game="zzz" data-slug="${agent.slug}">
                    ${collected ? "Collected ❤️" : "Collect"}
                </button>
            </div>
        </article>
    `;
}

// =====================================
// Render Summary
// =====================================

function renderSummary(agents) {
    summary.total.textContent = agents.length;
    summary.sRanks.textContent = agents.filter(agent => agent.rank === "s").length;
    summary.aRanks.textContent = agents.filter(agent => agent.rank === "a").length;
}

// =====================================
// Render Grid
// =====================================

function renderGrid(agents) {
    if (!agents.length) {
        grid.agentGrid.innerHTML = `
            <div class="grid-empty">
                <span class="grid-empty-icon">🎴</span>
                <h3 class="grid-empty-title">No Agents Found</h3>
                <p class="grid-empty-description">
                    Try adjusting your filters or search terms.
                    All Zenless Zone Zero agents will appear here.
                </p>
            </div>
        `;
        return;
    }

    grid.agentGrid.innerHTML = agents.map(createAgentCard).join("");

    // Staggered Animation
    if (typeof applyStaggeredAnimation === 'function') {
        setTimeout(() => {
            applyStaggeredAnimation('agentGrid', 0.04);
        }, 100);
    }
}

// =====================================
// Render Page
// =====================================

function renderPage() {
    const currentData = getPaginatedData(pageState.filteredAgents);

    renderSummary(pageState.filteredAgents);
    renderGrid(currentData);

    registerCardEvents();
    registerCollectionEvents();

    renderPagination(pageState.filteredAgents.length, renderPage);
}

// =====================================
// Update Toolbar State
// =====================================

function updateToolbarState() {
    toolbarState.keyword = toolbar.searchInput.value.trim();
    toolbarState.attribute = toolbar.attributeFilter.value;
    toolbarState.faction = toolbar.factionFilter.value;
    toolbarState.rank = toolbar.rankFilter.value;
    toolbarState.gender = toolbar.genderFilter?.value || "";
    toolbarState.sort = toolbar.sortSelect.value;
}

// =====================================
// Create Sort Config
// =====================================

function createSortConfig() {
    switch (toolbarState.sort) {
        case "az": return { field: "name", direction: "asc" };
        case "za": return { field: "name", direction: "desc" };
        case "rank-desc": return { field: "rank", direction: "desc" };
        case "rank-asc": return { field: "rank", direction: "asc" };
        case "release-desc": return { field: "orderVersion", direction: "desc" };
        case "release-asc": return { field: "orderVersion", direction: "asc" };
        default: return { field: "name", direction: "asc" };
    }
}

// =====================================
// Process Agents
// =====================================

function processAgents() {
    pageState.filteredAgents = processData(pageState.agents, {
        keyword: toolbarState.keyword,
        searchField: "name",
        filters: {
            attribute: toolbarState.attribute,
            faction: toolbarState.faction,
            rank: toolbarState.rank,
            gender: toolbarState.gender
        },
        sort: createSortConfig()
    });

    // Save search history
    if (toolbarState.keyword && toolbarState.keyword.length >= 2 && typeof addSearchHistory === 'function') {
        addSearchHistory(toolbarState.keyword);
    }

    renderPagination(pageState.filteredAgents.length, renderPage);
    renderPage();
}

// =====================================
// Apply Toolbar
// =====================================

function applyToolbar() {
    updateToolbarState();
    resetPagination();
    processAgents();
}

// =====================================
// Reset Toolbar
// =====================================

function resetToolbar() {
    toolbar.searchInput.value = "";
    toolbar.attributeFilter.value = "";
    toolbar.factionFilter.value = "";
    toolbar.rankFilter.value = "";
    if (toolbar.genderFilter) toolbar.genderFilter.value = "";
    toolbar.sortSelect.value = "az";

    updateToolbarState();
    resetPagination();
    processAgents();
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

            const agentName = button.closest(".agent-card")
                ?.querySelector(".agent-card-title")
                ?.textContent || "Agent";

            if (isCollected) {
                toastSuccess(`${agentName} added to collection! ❤️`);
                button.textContent = "Collected ❤️";
                button.className = "collection-button is-success";
            } else {
                toastInfo(`${agentName} removed from collection.`);
                button.textContent = "Collect";
                button.className = "collection-button is-warning";
            }

            processAgents();
        });
    });
}

// =====================================
// Register Card Events
// =====================================

function registerCardEvents() {
    document.querySelectorAll(".agent-card").forEach(card => {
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
    toolbar.attributeFilter.addEventListener("change", applyToolbar);
    toolbar.factionFilter.addEventListener("change", applyToolbar);
    toolbar.rankFilter.addEventListener("change", applyToolbar);
    if (toolbar.genderFilter) toolbar.genderFilter.addEventListener("change", applyToolbar);
    toolbar.sortSelect.addEventListener("change", applyToolbar);
    toolbar.resetButton.addEventListener("click", resetToolbar);
}

// =====================================
// Initialize
// =====================================

document.addEventListener("DOMContentLoaded", initializePage);

async function initializePage() {
    // Skeleton
    renderSkeletonGrid("agentGrid", 12);

    // Cache DOM
    cacheToolbar();
    cacheSummary();
    cacheGrid();

    // Load Data
    pageState.agents = await getZZZAgents();

    // Birthday Calendar
    renderBirthdayCalendar(pageState.agents, "zzz");

    // Populate Toolbar
    populateToolbar();

    // Initialize State
    updateToolbarState();

    // Render
    processAgents();

    // Register Events
    registerToolbarEvents();

    // =====================================
    // FILTER PRESETS
    // =====================================

    if (typeof renderFilterPresets === 'function') {
        const presetsList = document.getElementById('presetsList');
        if (presetsList) {
            renderFilterPresets('presetsList', (filters) => {
                if (typeof applyFiltersToPage === 'function') {
                    applyFiltersToPage(filters, 'zzz');
                }
            });

            const saveBtn = document.getElementById('savePresetBtn');
            const nameInput = document.getElementById('presetNameInput');
            if (saveBtn && nameInput && typeof saveFilterPreset === 'function' && typeof getCurrentFilters === 'function') {
                saveBtn.addEventListener('click', () => {
                    const name = nameInput.value.trim();
                    const filters = getCurrentFilters('zzz');

                    if (saveFilterPreset(name, filters, 'presetsList', (f) => {
                        if (typeof applyFiltersToPage === 'function') {
                            applyFiltersToPage(f, 'zzz');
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

    // =====================================
    // SEARCH HISTORY
    // =====================================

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