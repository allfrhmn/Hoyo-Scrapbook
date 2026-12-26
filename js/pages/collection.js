// =====================================
// Toolbar State
// =====================================

const toolbarState = {
    keyword: "",
    game: "",
    element: "",
    quality: "",
    gender: "",
    sort: "az"
};

// =====================================
// Toolbar
// =====================================

let toolbar = {};

function cacheToolbar() {
    toolbar = {
        searchInput: document.getElementById("searchInput"),
        gameFilter: document.getElementById("gameFilter"),
        elementFilter: document.getElementById("elementFilter"),
        qualityFilter: document.getElementById("qualityFilter"),
        genderFilter: document.getElementById("genderFilter"),
        sortSelect: document.getElementById("sortSelect"),
        resetButton: document.getElementById("resetButton"),
        resetCollection: document.getElementById("resetCollection"),
        exportCollection: document.getElementById("exportCollection"),
        importCollection: document.getElementById("importCollection"),
        importFile: document.getElementById("importFile"),
        exportPDF: document.getElementById("exportPDF"),
        ownerInput: document.getElementById("ownerInput"),
        exportCSV: document.getElementById("exportCSV"),
        restoreBackup: document.getElementById("restoreBackup")
    };
}

// =====================================
// Summary
// =====================================

let summary = {};

function cacheSummary() {
    summary = {
        total: document.getElementById("totalCollection"),
        genshin: document.getElementById("genshinCollection"),
        hsr: document.getElementById("hsrCollection"),
        zzz: document.getElementById("zzzCollection"),
        completion: document.getElementById("collectionCompletion")
    };
}

// =====================================
// Grid
// =====================================

let grid = {};

function cacheGrid() {
    grid = {
        collectionGrid: document.getElementById("collectionGrid")
    };
}

// =====================================
// Format Option Label
// =====================================

function formatOptionLabel(value) {
    if (value === undefined || value === null || value === "") return "";

    const normalized = String(value).toLowerCase();

    const labels = {
        genshin: "Genshin Impact",
        hsr: "Honkai: Star Rail",
        zzz: "Zenless Zone Zero",
        s: "Rank S",
        a: "Rank A"
    };

    if (labels[normalized]) return labels[normalized];

    switch (String(value)) {
        case "5": return "⭐⭐⭐⭐⭐";
        case "4": return "⭐⭐⭐⭐";
    }

    return capitalize(String(value));
}

// =====================================
// Populate Select
// =====================================

function populateSelect(select, values = [], placeholder) {
    if (!select) return;

    select.innerHTML = "";
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = placeholder;
    select.appendChild(defaultOption);

    values.forEach(value => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = formatOptionLabel(value);
        select.appendChild(option);
    });
}

// =====================================
// Populate Toolbar
// =====================================

async function populateToolbar() {
    const characters = pageState.characters;

    populateSelect(toolbar.gameFilter, ["genshin", "hsr", "zzz"], "All Games");

    const elements = [...new Set(characters.map(character => character.filterElement))].sort();
    populateSelect(toolbar.elementFilter, elements, "All Elements / Attributes");

    const qualities = [...new Set(characters.map(character => character.filterQuality).filter(Boolean))].sort((a, b) => String(b).localeCompare(String(a)));
    populateSelect(toolbar.qualityFilter, qualities, "All Quality / Rank");
}

// =====================================
// Render Dashboard
// =====================================

async function renderDashboard() {
    const statistics = await getCollectionStatistics();

    summary.total.textContent = statistics.collected;
    summary.genshin.textContent = statistics.collectedGenshin;
    summary.hsr.textContent = statistics.collectedHSR;
    summary.zzz.textContent = statistics.collectedZZZ;
    summary.completion.textContent = `${statistics.completion}%`;

    // Progress Bar
    const progressFill = document.getElementById("progressFill");
    const progressPercentage = document.getElementById("progressPercentage");

    if (progressFill) {
        requestAnimationFrame(() => {
            progressFill.style.width = `${statistics.completion}%`;
        });
    }

    if (progressPercentage) {
        progressPercentage.textContent = `${statistics.completion}%`;
    }

    // Chart (if any function available)
    if (typeof renderCollectionChart === 'function') {
        renderCollectionChart('chartContainer');
    }
    if (typeof renderDonutChart === 'function') {
        renderDonutChart('donutContainer');
    }

    // Confetti (if 100%)
    if (statistics.completion >= 100 && typeof fireConfetti === 'function') {
        fireConfetti();
        setTimeout(() => {
            if (typeof toastSuccess === 'function') {
                toastSuccess('🎊 Collection 100% Complete! You\'re a true collector!');
            }
        }, 500);
    }
}

// =====================================
// Render PDF Table Preview
// =====================================

function renderPDFTablePreview() {
    const container = document.getElementById('pdfTablePreview');
    if (!container) return;

    const characters = pageState.filteredCharacters || pageState.characters;

    if (!characters || characters.length === 0) {
        container.innerHTML = `
            <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3rem 1.5rem;text-align:center;color:var(--color-text-muted);background:var(--glass-background);border:2px dashed var(--border-color);border-radius:1.5rem;">
                <span style="font-size:2.5rem;margin-bottom:0.75rem;">📭</span>
                <p style="font-size:1.1rem;font-weight:600;color:var(--color-text);">No characters to preview</p>
                <p style="font-size:0.9rem;margin-top:0.25rem;">Start collecting characters to see them in the table.</p>
            </div>
        `;
        return;
    }

    const genshinChars = characters.filter(c => c.game === "genshin");
    const hsrChars = characters.filter(c => c.game === "hsr");
    const zzzChars = characters.filter(c => c.game === "zzz");

    let html = '';

    function buildTable(data, type) {
        if (data.length === 0) return '';

        const isGenshin = type === 'genshin';
        const isHSR = type === 'hsr';

        const title = isGenshin
            ? '🎴 Genshin Impact'
            : isHSR
                ? '🎴 Honkai: Star Rail'
                : '🎴 Zenless Zone Zero';

        const badge = isGenshin || isHSR ? 'characters' : 'agents';

        const headers = isGenshin
            ? ['No', 'Icon', 'Name', 'Rank', 'Element', 'Weapon', 'Region', 'Version', 'Release Date']
            : isHSR
                ? ['No', 'Name', 'Rarity', 'Combat', 'Path', 'World', 'Version', 'Release Date']
                : ['No', 'Icon', 'Name', 'Rank', 'Attribute', 'Specialty', 'Faction', 'Version', 'Release Date'];

        let rows = '';
        data.forEach((item, index) => {
            const rowNumber = index + 1;
            const stars = isGenshin
                ? '⭐'.repeat(item.quality || 0)
                : isHSR
                    ? '⭐'.repeat(item.rarity || 0)
                    : item.rank.toUpperCase();

            const fullDate = formatFullDate(item.releaseDate);
            const element = isGenshin
                ? capitalize(item.element)
                : isHSR
                    ? capitalize(item.combatType)
                    : capitalize(item.attribute);

            const weaponOrSpecialty = isGenshin
                ? capitalize(item.weapon)
                : isHSR
                    ? capitalize(item.path)
                    : capitalize(item.specialty);

            const regionOrFaction = isGenshin
                ? capitalize(item.region)
                : isHSR
                    ? capitalize(item.world)
                    : capitalize(item.faction);

            const iconPath = isGenshin
                ? `assets/genshin/characters/icons/${item.slug}.webp`
                : isHSR
                    ? `assets/hsr/characters/icons/${item.slug}.webp`
                    : `assets/zzz/agents/icons/${item.slug}.webp`;

            const iconCell = isHSR
                ? ''
                : `<td style="padding:0.4rem 0.5rem;border:1px solid #ddd;text-align:center;background:var(--color-surface);">
                        <img src="${iconPath}" alt="${item.name}" style="width:40px;height:40px;object-fit:contain;display:block;margin:0 auto;border-radius:4px;" loading="lazy" onerror="this.style.display='none'">
                    </td>`;

            rows += `
                <tr>
                    <td style="padding:0.4rem 0.5rem;border:1px solid #ddd;text-align:center;background:var(--color-surface);font-weight:600;color:var(--color-text-muted);">${rowNumber}</td>
                    ${iconCell}
                    <td style="padding:0.4rem 0.5rem;border:1px solid #ddd;color:var(--color-text);font-weight:600;background:var(--color-surface);">${item.name}</td>
                    <td style="padding:0.4rem 0.5rem;border:1px solid #ddd;text-align:center;color:#f0a030;font-weight:700;background:var(--color-surface);">${stars}</td>
                    <td style="padding:0.4rem 0.5rem;border:1px solid #ddd;color:var(--color-text);background:var(--color-surface);">${element}</td>
                    <td style="padding:0.4rem 0.5rem;border:1px solid #ddd;color:var(--color-text);background:var(--color-surface);">${weaponOrSpecialty}</td>
                    <td style="padding:0.4rem 0.5rem;border:1px solid #ddd;color:var(--color-text);background:var(--color-surface);">${regionOrFaction}</td>
                    <td style="padding:0.4rem 0.5rem;border:1px solid #ddd;text-align:center;color:var(--color-text);background:var(--color-surface);">${item.version}</td>
                    <td style="padding:0.4rem 0.5rem;border:1px solid #ddd;color:var(--color-text);font-weight:600;font-size:0.75rem;background:var(--color-surface);">${fullDate}</td>
                </tr>
            `;
        });

        return `
            <div style="background:var(--glass-background);padding:1.5rem;border-radius:1rem;margin-bottom:1.5rem;border:1px solid var(--glass-border);overflow-x:auto;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:0.5rem;">
                    <span style="font-family:'Cinzel',serif;font-size:1.1rem;font-weight:700;color:var(--color-text);">${title}</span>
                    <span style="padding:0.25rem 0.75rem;border-radius:9999px;font-size:0.75rem;font-weight:600;color:#ffffff;background:var(--color-primary);">${data.length} ${badge}</span>
                </div>
                <table style="width:100%;border-collapse:collapse;font-size:0.8rem;background:var(--color-surface);border:2px solid var(--color-primary);border-radius:0.5rem;overflow:hidden;min-width:800px;">
                    <thead>
                        <tr>
                            ${headers.map(h => `
                                <th style="padding:0.6rem 0.6rem;text-align:${h === 'No' || h === 'Icon' || h === 'Rank' || h === 'Rarity' || h === 'Version' ? 'center' : 'left'};font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#ffffff;background:var(--color-primary);border-right:1px solid rgba(255,255,255,0.15);border-bottom:3px solid var(--color-primary-dark);white-space:nowrap;">${h}</th>
                            `).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${rows}
                    </tbody>
                </table>
                <div style="text-align:center;font-size:0.7rem;color:var(--color-text-muted);padding-top:0.5rem;opacity:0.6;">↔ Scroll for more columns</div>
            </div>
        `;
    }

    html += buildTable(genshinChars, 'genshin');
    html += buildTable(hsrChars, 'hsr');
    html += buildTable(zzzChars, 'zzz');

    container.innerHTML = html;
}

// =====================================
// Create Collection Card
// =====================================

function createCollectionCard(character) {
    let qualityImage, elementImage, groupImage, portraitImage;

    if (character.game === "genshin") {
        qualityImage = `assets/genshin/qualities/${character.quality}.webp`;
        elementImage = `assets/genshin/elements/${character.element}.svg`;
        groupImage = `assets/genshin/regions/${character.region}.webp`;
        portraitImage = `assets/genshin/characters/portraits/${character.slug}.webp`;
    } else if (character.game === "hsr") {
        qualityImage = `assets/hsr/rarities/${character.rarity}.webp`;
        elementImage = `assets/hsr/combat-types/${character.combatType}.webp`;
        groupImage = ""; // world = only texts
        portraitImage = `assets/hsr/characters/portraits/${character.slug}.webp`;
    } else {
        qualityImage = `assets/zzz/ranks/${character.rank}.webp`;
        elementImage = `assets/zzz/attributes/${character.attribute}.webp`;
        groupImage = `assets/zzz/factions/${character.faction}.webp`;
        portraitImage = `assets/zzz/agents/portraits/${character.slug}.webp`;
    }

    const groupHTML = character.game === "hsr"
        ? `<div class="collection-card-group"><span>${capitalize(character.world)}</span></div>`
        : `<div class="collection-card-group"><img src="${groupImage}" alt=""></div>`;

    return `
        <article class="collection-card" data-game="${character.game}" data-slug="${character.slug}">
            <div class="collection-card-image">
                <img src="${portraitImage}" alt="${character.name}" loading="lazy">
            </div>
            <div class="collection-card-body">
                <h3>${character.name}</h3>
                <div class="collection-card-meta">
                    <img src="${elementImage}" alt="">
                    <img src="${qualityImage}" alt="">
                </div>
                ${groupHTML}
            </div>
        </article>
    `;
}

// =====================================
// Render Grid
// =====================================

function renderGrid() {
    if (!grid.collectionGrid) return;

    const currentCharacters = getPaginatedData(pageState.filteredCharacters);

    if (currentCharacters.length === 0) {
        grid.collectionGrid.innerHTML = `
            <div class="grid-empty">
                <span class="grid-empty-icon">📭</span>
                <h3 class="grid-empty-title">No Characters Collected</h3>
                <p class="grid-empty-description">
                    Start collecting characters from Genshin Impact or Zenless Zone Zero.
                    Visit the character pages to add them to your collection.
                </p>
            </div>
        `;
        return;
    }

    grid.collectionGrid.innerHTML = currentCharacters.map(createCollectionCard).join("");

    // Staggered Animation
    if (typeof applyStaggeredAnimation === 'function') {
        setTimeout(() => {
            applyStaggeredAnimation('collectionGrid', 0.04);
        }, 100);
    }
}

// =====================================
// Render Page
// =====================================

async function renderPage() {
    await renderDashboard();
    renderGrid();
    renderPagination(pageState.filteredCharacters.length, renderPage);
    renderPDFTablePreview();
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
    toolbarState.keyword = toolbar.searchInput.value.trim();
    toolbarState.game = toolbar.gameFilter.value;
    toolbarState.element = toolbar.elementFilter.value;
    toolbarState.quality = toolbar.qualityFilter.value;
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
        case "quality-desc": return { field: "quality", direction: "desc" };
        case "quality-asc": return { field: "quality", direction: "asc" };
        case "release-desc": return { field: "orderVersion", direction: "desc" };
        case "release-asc": return { field: "orderVersion", direction: "asc" };
        default: return { field: "name", direction: "asc" };
    }
}

// =====================================
// Process Collection
// =====================================

function processCollection() {
    resetPagination();

    pageState.filteredCharacters = processData(pageState.characters, {
        keyword: toolbarState.keyword,
        searchField: "name",
        filters: {
            game: toolbarState.game,
            filterElement: toolbarState.element,
            filterQuality: toolbarState.quality,
            gender: toolbarState.gender
        },
        sort: createSortConfig()
    });

    // Save search history
    if (toolbarState.keyword && toolbarState.keyword.length >= 2 && typeof addSearchHistory === 'function') {
        addSearchHistory(toolbarState.keyword);
    }

    renderPage();
}

// =====================================
// Reset Collection
// =====================================

async function resetCollection() {
    const confirmed = await showConfirm({
        title: 'Reset Your Collection?',
        message: 'This will permanently delete all your collected characters. This action cannot be undone!',
        icon: '🗑️',
        confirmText: 'Reset All',
        cancelText: 'Cancel',
        confirmType: 'danger'
    });

    if (!confirmed) return;

    clearCollection();
    pageState.characters = [];
    pageState.filteredCharacters = [];
    resetPagination();
    resetToolbar();

    toastSuccess('Collection has been reset successfully! 🗑️');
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
    if (toolbar.genderFilter) toolbar.genderFilter.value = "";
    toolbar.sortSelect.value = "az";

    updateToolbarState();
    processCollection();
}

// =====================================
// Export Collection
// =====================================

function exportCollection() {
    const backup = exportCollectionData();
    const blob = new Blob([JSON.stringify(backup, null, 4)], {
        type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hoyo-scrapbook-collection.json";
    link.click();
    URL.revokeObjectURL(url);

    toastSuccess("Collection exported successfully! 📦");
}

// =====================================
// Import Collection
// =====================================

async function importCollection(event) {
    const file = event.target.files[0];
    if (!file) return;

    try {
        const text = await file.text();
        const data = JSON.parse(text);

        if (!importCollectionData(data)) {
            toastError("Invalid collection file!");
            return;
        }

        pageState.characters = await getCollectionData();
        pageState.filteredCharacters = [...pageState.characters];

        populateToolbar();
        processCollection();

        toastSuccess("Collection imported successfully! 📥");

    } catch {
        toastError("Failed to import collection. Invalid JSON file!");
    }
}

// =====================================
// Register Toolbar Events
// =====================================

function registerToolbarEvents() {
    toolbar.searchInput.addEventListener("input", applyToolbar);
    toolbar.gameFilter.addEventListener("change", applyToolbar);
    toolbar.elementFilter.addEventListener("change", applyToolbar);
    toolbar.qualityFilter.addEventListener("change", applyToolbar);
    if (toolbar.genderFilter) toolbar.genderFilter.addEventListener("change", applyToolbar);
    toolbar.sortSelect.addEventListener("change", applyToolbar);
    toolbar.resetButton.addEventListener("click", resetToolbar);
    toolbar.resetCollection.addEventListener("click", resetCollection);
    toolbar.exportCollection.addEventListener("click", exportCollection);
    toolbar.importCollection.addEventListener("click", () => {
        toolbar.importFile.click();
    });
    toolbar.importFile.addEventListener("change", importCollection);
    toolbar.exportPDF.addEventListener("click", exportCollectionPDF);
    toolbar.ownerInput.addEventListener("input", () => {
        saveOwner(toolbar.ownerInput.value);
    });

    // CSV Export
    if (toolbar.exportCSV && typeof exportCollectionCSV === 'function') {
        toolbar.exportCSV.addEventListener("click", exportCollectionCSV);
    }

    // Restore Backup
    if (toolbar.restoreBackup && typeof restoreFromBackup === 'function') {
        toolbar.restoreBackup.addEventListener("click", () => {
            showConfirm({
                title: 'Restore from Backup?',
                message: 'This will replace your current collection with the last backup.',
                icon: '💾',
                confirmText: 'Restore',
                cancelText: 'Cancel',
                confirmType: 'primary'
            }).then(confirmed => {
                if (confirmed) {
                    restoreFromBackup();
                    location.reload();
                }
            });
        });
    }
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
    toolbar.ownerInput.value = getOwner();
}

// =====================================
// Load Page Data
// =====================================

async function loadPageData() {
    pageState.characters = await getCollectedCharactersData();
    pageState.filteredCharacters = [...pageState.characters];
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

document.addEventListener("DOMContentLoaded", initializePage);

async function initializePage() {
    // Skeleton
    renderSkeletonGrid("collectionGrid", 8);

    // Data
    await loadPageData();

    // Cache
    cachePage();

    // Owner
    initializeOwner();

    // Toolbar
    await initializeToolbar();

    // Render
    processCollection();

    // Events
    registerToolbarEvents();

    // =====================================
    // FILTER PRESETS
    // =====================================

    if (typeof renderFilterPresets === 'function') {
        const presetsList = document.getElementById('presetsList');
        if (presetsList) {
            renderFilterPresets('presetsList', (filters) => {
                if (typeof applyFiltersToPage === 'function') {
                    applyFiltersToPage(filters, 'collection');
                }
            });

            const saveBtn = document.getElementById('savePresetBtn');
            const nameInput = document.getElementById('presetNameInput');
            if (saveBtn && nameInput && typeof saveFilterPreset === 'function' && typeof getCurrentFilters === 'function') {
                saveBtn.addEventListener('click', () => {
                    const name = nameInput.value.trim();
                    const filters = getCurrentFilters('collection');
                    if (saveFilterPreset(name, filters, 'presetsList', (f) => {
                        if (typeof applyFiltersToPage === 'function') {
                            applyFiltersToPage(f, 'collection');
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
    // Search History
    // =====================================

    if (typeof renderSearchHistory === 'function') {
        const searchContainer = document.getElementById('searchHistory');
        if (searchContainer) {
            renderSearchHistory('searchHistory');

            // Update history on search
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