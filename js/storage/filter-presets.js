// =====================================
// Filter Presets
// =====================================

const PRESETS_KEY = 'hoyoFilterPresets';

// =====================================
// Get All Presets
// =====================================

function getFilterPresets() {
    try {
        const data = localStorage.getItem(PRESETS_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

// =====================================
// Save Preset
// =====================================

function saveFilterPreset(name, filters, containerId = 'presetsList', onLoad = null) {
    if (!name || name.trim().length === 0) {
        toastWarning('Please enter a preset name!');
        return false;
    }

    const presets = getFilterPresets();

    if (presets.some(p => p.name.toLowerCase() === name.trim().toLowerCase())) {
        toastWarning('Preset with this name already exists!');
        return false;
    }

    presets.push({
        id: Date.now(),
        name: name.trim(),
        filters: { ...filters },
        createdAt: new Date().toISOString()
    });

    localStorage.setItem(PRESETS_KEY, JSON.stringify(presets));
    toastSuccess(`Preset "${name}" saved! 💾`);

    if (containerId && typeof renderFilterPresets === 'function') {
        renderFilterPresets(containerId, onLoad);
    }

    return true;
}

// =====================================
// Load Preset
// =====================================

function loadFilterPreset(id) {
    const presets = getFilterPresets();
    const preset = presets.find(p => p.id === id);
    if (!preset) {
        toastError('Preset not found!');
        return null;
    }

    toastInfo(`Loaded preset: "${preset.name}"`);
    return preset.filters;
}

// =====================================
// Delete Preset
// =====================================

function deleteFilterPreset(id, containerId = 'presetsList', onLoad = null) {
    let presets = getFilterPresets();
    const preset = presets.find(p => p.id === id);
    if (!preset) return false;

    presets = presets.filter(p => p.id !== id);
    localStorage.setItem(PRESETS_KEY, JSON.stringify(presets));
    toastSuccess(`Preset "${preset.name}" deleted!`);

    if (containerId && typeof renderFilterPresets === 'function') {
        renderFilterPresets(containerId, onLoad);
    }

    return true;
}

// =====================================
// Render Presets UI
// =====================================

function renderFilterPresets(containerId, onLoad) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const presets = getFilterPresets();

    if (presets.length === 0) {
        container.innerHTML = `
            <div class="presets-empty">
                <span>💾</span>
                <p>No saved presets</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="presets-list">
            ${presets.map(preset => `
                <div class="preset-item" data-id="${preset.id}">
                    <button class="preset-load" data-id="${preset.id}">
                        📂 ${preset.name}
                    </button>
                    <button class="preset-delete" data-id="${preset.id}" aria-label="Delete preset">
                        ✕
                    </button>
                </div>
            `).join('')}
        </div>
    `;

    container.querySelectorAll('.preset-load').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const filters = loadFilterPreset(id);
            if (filters && onLoad) {
                onLoad(filters);
            }
        });
    });

    container.querySelectorAll('.preset-delete').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const preset = getFilterPresets().find(p => p.id === id);

            const confirmed = await showConfirm({
                title: `Delete Preset?`,
                message: `Are you sure you want to delete "${preset?.name}"? This action cannot be undone.`,
                icon: '🗑️',
                confirmText: 'Delete',
                cancelText: 'Cancel',
                confirmType: 'danger'
            });

            if (confirmed) {
                deleteFilterPreset(id, containerId, onLoad);
            }
        });
    });
}

// =====================================
// Get Current Filters (Generic)
// =====================================

function getCurrentFilters(page) {
    const filters = {};

    if (page === 'genshin') {
        filters.element = document.getElementById('elementFilter')?.value || '';
        filters.region = document.getElementById('regionFilter')?.value || '';
        filters.quality = document.getElementById('qualityFilter')?.value || '';
        filters.gender = document.getElementById('genderFilter')?.value || '';
        filters.keyword = document.getElementById('searchInput')?.value || '';
        filters.sort = document.getElementById('sortSelect')?.value || 'az';
    } else if (page === 'hsr') {
        filters.combatType = document.getElementById('combatTypeFilter')?.value || '';
        filters.path = document.getElementById('pathFilter')?.value || '';
        filters.rarity = document.getElementById('rarityFilter')?.value || '';
        filters.gender = document.getElementById('genderFilter')?.value || '';
        filters.keyword = document.getElementById('searchInput')?.value || '';
        filters.sort = document.getElementById('sortSelect')?.value || 'az';
    } else if (page === 'zzz') {
        filters.attribute = document.getElementById('attributeFilter')?.value || '';
        filters.faction = document.getElementById('factionFilter')?.value || '';
        filters.rank = document.getElementById('rankFilter')?.value || '';
        filters.gender = document.getElementById('genderFilter')?.value || '';
        filters.keyword = document.getElementById('searchInput')?.value || '';
        filters.sort = document.getElementById('sortSelect')?.value || 'az';
    } else if (page === 'collection') {
        filters.game = document.getElementById('gameFilter')?.value || '';
        filters.element = document.getElementById('elementFilter')?.value || '';
        filters.quality = document.getElementById('qualityFilter')?.value || '';
        filters.gender = document.getElementById('genderFilter')?.value || '';
        filters.keyword = document.getElementById('searchInput')?.value || '';
        filters.sort = document.getElementById('sortSelect')?.value || 'az';
    }

    return filters;
}

// =====================================
// Apply Filters to Page (Generic)
// =====================================

function applyFiltersToPage(filters, page) {
    if (!filters) return;

    if (page === 'genshin') {
        const el = document.getElementById('elementFilter');
        const region = document.getElementById('regionFilter');
        const quality = document.getElementById('qualityFilter');
        const gender = document.getElementById('genderFilter');
        const search = document.getElementById('searchInput');
        const sort = document.getElementById('sortSelect');

        if (el && filters.element) el.value = filters.element;
        if (region && filters.region) region.value = filters.region;
        if (quality && filters.quality) quality.value = filters.quality;
        if (gender && filters.gender) gender.value = filters.gender;
        if (search && filters.keyword) search.value = filters.keyword;
        if (sort && filters.sort) sort.value = filters.sort;

        if (typeof applyToolbar === 'function') applyToolbar();

    } else if (page === 'hsr') {
        const combatType = document.getElementById('combatTypeFilter');
        const path = document.getElementById('pathFilter');
        const rarity = document.getElementById('rarityFilter');
        const gender = document.getElementById('genderFilter');
        const search = document.getElementById('searchInput');
        const sort = document.getElementById('sortSelect');

        if (combatType && filters.combatType) combatType.value = filters.combatType;
        if (path && filters.path) path.value = filters.path;
        if (rarity && filters.rarity) rarity.value = filters.rarity;
        if (gender && filters.gender) gender.value = filters.gender;
        if (search && filters.keyword) search.value = filters.keyword;
        if (sort && filters.sort) sort.value = filters.sort;

        if (typeof applyToolbar === 'function') applyToolbar();

    } else if (page === 'zzz') {
        const attr = document.getElementById('attributeFilter');
        const faction = document.getElementById('factionFilter');
        const rank = document.getElementById('rankFilter');
        const gender = document.getElementById('genderFilter');
        const search = document.getElementById('searchInput');
        const sort = document.getElementById('sortSelect');

        if (attr && filters.attribute) attr.value = filters.attribute;
        if (faction && filters.faction) faction.value = filters.faction;
        if (rank && filters.rank) rank.value = filters.rank;
        if (gender && filters.gender) gender.value = filters.gender;
        if (search && filters.keyword) search.value = filters.keyword;
        if (sort && filters.sort) sort.value = filters.sort;

        if (typeof applyToolbar === 'function') applyToolbar();

    } else if (page === 'collection') {
        const game = document.getElementById('gameFilter');
        const el = document.getElementById('elementFilter');
        const quality = document.getElementById('qualityFilter');
        const gender = document.getElementById('genderFilter');
        const search = document.getElementById('searchInput');
        const sort = document.getElementById('sortSelect');

        if (game && filters.game) game.value = filters.game;
        if (el && filters.element) el.value = filters.element;
        if (quality && filters.quality) quality.value = filters.quality;
        if (gender && filters.gender) gender.value = filters.gender;
        if (search && filters.keyword) search.value = filters.keyword;
        if (sort && filters.sort) sort.value = filters.sort;

        if (typeof applyToolbar === 'function') applyToolbar();
    }
}

// =====================================
// Filter Presets Window
// =====================================

window.getFilterPresets = getFilterPresets;
window.saveFilterPreset = saveFilterPreset;
window.loadFilterPreset = loadFilterPreset;
window.deleteFilterPreset = deleteFilterPreset;
window.renderFilterPresets = renderFilterPresets;
window.getCurrentFilters = getCurrentFilters;
window.applyFiltersToPage = applyFiltersToPage;