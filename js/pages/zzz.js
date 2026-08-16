// =====================================
// Toolbar State
// =====================================

const toolbarState = {

    keyword: "",

    attribute: "",

    faction: "",

    rank: "",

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

                "totalAgents"

            ),

        sRanks:

            document.getElementById(

                "sRankAgents"

            ),

        aRanks:

            document.getElementById(

                "aRankAgents"

            )

    };

}

// =====================================
// Grid
// =====================================

let grid = {};

function cacheGrid() {

    grid = {

        agentGrid:
            
            document.getElementById(
                
                "agentGrid")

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
// Populate Attribute Filter
// =====================================

function populateAttributeFilter(agents) {

    const attributes = [

        ...new Set(

            agents.map(

                agent => agent.attribute

            )

        )

    ].sort();

    populateSelect(

        toolbar.attributeFilter,

        attributes,

        "All Attributes",

        capitalize

    );

}

// =====================================
// Populate Faction Filter
// =====================================

function populateFactionFilter(agents) {

    const factions = [

        ...new Set(

            agents.map(

                agent => agent.faction

            )

        )

    ].sort();

    populateSelect(

        toolbar.factionFilter,

        factions,

        "All Factions",

        capitalize

    );

}

// =====================================
// Populate Rank Filter
// =====================================

function populateRankFilter(agents) {

    const ranks = [

        ...new Set(

            agents.map(

                agent => agent.rank

            )

        )

    ].sort((a, b) => b - a);

    populateSelect(

        toolbar.rankFilter,

        ranks,

        "All Ranks",

        rank => capitalize(rank) + ` Rank`

    );

}

// =====================================
// Populate Toolbar
// =====================================

function populateToolbar() {

    populateAttributeFilter(

        pageState.agents

    );

    populateFactionFilter(

        pageState.agents

    );

    populateRankFilter(

        pageState.agents

    );

}

// =====================================
// Page State
// =====================================

const pageState = {

    agents: [],

    filteredAgents: []

};

// =====================================
// Agent Image
// =====================================

function createAgentImage(agent) {

    return `

        <div class="agent-card-image">

            <img

                src="assets/zzz/agents/portraits/${agent.slug}.webp"

                alt="${agent.name}"

                loading="lazy"

            >

        </div>

    `;

}

// =====================================
// Agent Meta
// =====================================

function createAgentMeta(agent) {

    return `

        <div class="agent-card-meta">

            <img

                class="agent-card-attribute"

                src="assets/zzz/attributes/${agent.attribute}.webp"

                alt="${agent.attribute}"

            >

            <img

                class="agent-card-rank"

                src="assets/zzz/ranks/${agent.rank}.webp"

                alt="${agent.rank}"

            >

        </div>

    `;

}

// =====================================
// Agent Faction
// =====================================

function createAgentFaction(agent) {

    return `

        <div class="agent-card-faction">

            <img

                src="assets/zzz/factions/${agent.faction}.webp"

                alt="${agent.faction}"

            >

            <span>

                ${capitalize(agent.faction)}

            </span>

        </div>

    `;

}

// =====================================
// Create Collection Button
// =====================================

function createCollectionButton(agent) {

    const collected =

        isCollected(

            "zzz",

            agent.slug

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

            data-game="zzz"

            data-slug="${agent.slug}"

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
// Agent Card
// =====================================

function createAgentCard(agent) {

    return `

        <article

            class="agent-card"

            data-game="zzz"

            data-slug="${agent.slug}"

        >

            ${createAgentImage(agent)}

            <div class="agent-card-body">

                <h3 class="agent-card-title">

                    ${agent.name}

                </h3>

                ${createAgentMeta(agent)}

                ${createAgentFaction(agent)}

                ${createCollectionButton(agent)}

            </div>

        </article>

    `;

}

// =====================================
// Render Summary
// =====================================

function renderSummary(agents) {

    summary.total.textContent = agents.length;

    summary.sRanks.textContent = agents.filter(

        agent => agent.rank === "s"

    ).length;

    summary.aRanks.textContent = agents.filter(

        agent => agent.rank === "a"

    ).length;

}

// =====================================
// Render Grid
// =====================================

function renderGrid(agents) {

    if (!agents.length) {

        grid.agentGrid.innerHTML = "";

        return;

    }

    grid.agentGrid.innerHTML = agents

        .map(createAgentCard)

        .join("");

}

// =====================================
// Render Page
// =====================================

function renderPage() {

    const currentData =

        getPaginatedData(

            pageState.filteredAgents

        );

    renderSummary(

        pageState.filteredAgents

    );

    renderGrid(

        currentData

    );

    registerCardEvents();

    registerCollectionEvents();

    renderPagination(

        pageState.filteredAgents.length,

        renderPage

    );

}

// =====================================
// Update Toolbar State
// =====================================

function updateToolbarState() {

    toolbarState.keyword =

        toolbar.searchInput.value.trim();

    toolbarState.attribute =

        toolbar.attributeFilter.value;

    toolbarState.faction =

        toolbar.factionFilter.value;

    toolbarState.rank =

        toolbar.rankFilter.value;

    toolbarState.sort =

        toolbar.sortSelect.value;

}

// =====================================
// Process Agents
// =====================================

function processAgents() {

    pageState.filteredAgents = processData(

        pageState.agents,

        {

            keyword:

                toolbarState.keyword,

            searchField:

                "name",

            filters: {

                attribute:

                    toolbarState.attribute,

                faction:

                    toolbarState.faction,

                rank:

                    toolbarState.rank

            },

            sort:

                createSortConfig()

        }

    );

    renderPagination(

        pageState.filteredAgents.length,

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

        case "rank-desc":

            return {

                field: "rank",

                direction: "desc"

            };

        case "rank-asc":

            return {

                field: "rank",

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

    processAgents();

}

// =====================================
// Reset Toolbar
// =====================================

function resetToolbar() {

    // ==========================
    // Reset Input
    // ==========================

    toolbar.searchInput.value = "";

    toolbar.attributeFilter.value = "";

    toolbar.factionFilter.value = "";

    toolbar.rankFilter.value = "";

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

    processAgents();

}

// =====================================
// Register Toolbar Events
// =====================================

function registerToolbarEvents() {

    toolbar.searchInput.addEventListener(

        "input",

        applyToolbar

    );

    toolbar.attributeFilter.addEventListener(

        "change",

        applyToolbar

    );

    toolbar.factionFilter.addEventListener(

        "change",

        applyToolbar

    );

    toolbar.rankFilter.addEventListener(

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

                    processAgents();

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

            ".agent-card"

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

    pageState.agents =

        await getZZZAgents();

    // ==========================
    // Birthday Calendar
    // ==========================
    
    renderBirthdayCalendar(
        pageState.agents,
        "zzz"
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

    processAgents();

    // ==========================
    // Register Events
    // ==========================

    registerToolbarEvents();

}