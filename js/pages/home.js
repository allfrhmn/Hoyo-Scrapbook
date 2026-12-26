// =====================================
// Dashboard
// =====================================

let dashboard = {};

function cacheDashboard() {
    dashboard = {
        total: document.getElementById("dashboardTotal"),
        collected: document.getElementById("dashboardCollected"),
        missing: document.getElementById("dashboardMissing"),
        completion: document.getElementById("dashboardCompletion")
    };
}

// =====================================
// Preview
// =====================================

let preview = {};

function cachePreview() {
    preview = {
        genshin: document.getElementById("genshin-preview"),
        hsr: document.getElementById("hsr-preview"),
        zzz: document.getElementById("zzz-preview")
    };
}

// =====================================
// State
// =====================================

const pageState = {
    genshin: [],
    hsr: [],
    zzz: [],
    collection: []
};

// =====================================
// Load Data
// =====================================

async function loadData() {
    pageState.genshin = await getGenshinCharacters();
    pageState.hsr = await getHSRCharacters();
    pageState.zzz = await getZZZAgents();
    pageState.collection = getCollection();
}

// =====================================
// Create Preview Card
// =====================================

function createPreviewCard(character) {
    let portraitImage, qualityImage;

    if (character.game === "genshin") {
        portraitImage = `assets/genshin/characters/portraits/${character.slug}.webp`;
        qualityImage = `assets/genshin/qualities/${character.quality}.webp`;
    } else if (character.game === "hsr") {
        portraitImage = `assets/hsr/characters/portraits/${character.slug}.webp`;
        qualityImage = `assets/hsr/rarities/${character.rarity}.webp`;
    } else {
        portraitImage = `assets/zzz/agents/portraits/${character.slug}.webp`;
        qualityImage = `assets/zzz/ranks/${character.rank}.webp`;
    }

    return `
        <article class="preview-card" data-game="${character.game}" data-slug="${character.slug}">
            <div class="preview-card-image">
                <img src="${portraitImage}" alt="${character.name}" loading="lazy">
            </div>
            <div class="preview-card-body">
                <h3>${character.name}</h3>
                <img class="preview-card-quality" src="${qualityImage}" alt="">
            </div>
        </article>
    `;
}

// =====================================
// Render Dashboard
// =====================================

function renderDashboard() {
    const totalCharacters = pageState.genshin.length + pageState.hsr.length + pageState.zzz.length;
    const collected = pageState.collection.length;
    const missing = totalCharacters - collected;
    const completion = totalCharacters === 0 ? 0 : Math.round((collected / totalCharacters) * 100);

    dashboard.total.textContent = totalCharacters;
    dashboard.collected.textContent = collected;
    dashboard.missing.textContent = missing;
    dashboard.completion.textContent = `${completion}%`;
}

// =====================================
// Render Collection Preview
// =====================================

function renderCollectionPreview() {
    const genshinPreview = pageState.genshin.slice(0, 6).map(character => ({
        ...character,
        game: "genshin"
    }));

    const hsrPreview = pageState.hsr.slice(0, 6).map(character => ({
        ...character,
        game: "hsr"
    }));

    const zzzPreview = pageState.zzz.slice(0, 6).map(agent => ({
        ...agent,
        game: "zzz"
    }));

    if (genshinPreview.length === 0) {
        preview.genshin.innerHTML = `
            <div class="grid-empty" style="grid-column:1/-1;min-height:120px;">
                <p style="color:var(--color-text-muted);font-size:0.9rem;">No characters available yet.</p>
            </div>
        `;
    } else {
        preview.genshin.innerHTML = genshinPreview.map(createPreviewCard).join("");
    }

    if (hsrPreview.length === 0) {
        preview.hsr.innerHTML = `
            <div class="grid-empty" style="grid-column:1/-1;min-height:120px;">
                <p style="color:var(--color-text-muted);font-size:0.9rem;">No characters available yet.</p>
            </div>
        `;
    } else {
        preview.hsr.innerHTML = hsrPreview.map(createPreviewCard).join("");
    }

    if (zzzPreview.length === 0) {
        preview.zzz.innerHTML = `
            <div class="grid-empty" style="grid-column:1/-1;min-height:120px;">
                <p style="color:var(--color-text-muted);font-size:0.9rem;">No agents available yet.</p>
            </div>
        `;
    } else {
        preview.zzz.innerHTML = zzzPreview.map(createPreviewCard).join("");
    }
}

// =====================================
// Initialize
// =====================================

document.addEventListener("DOMContentLoaded", initializeHome);

async function initializeHome() {
    cacheDashboard();
    cachePreview();

    await loadData();

    renderDashboard();
    renderCollectionPreview();

    document.querySelectorAll(".preview-card").forEach(card => {
        card.addEventListener("click", () => {
            window.location.href = `detail.html?game=${card.dataset.game}&slug=${card.dataset.slug}`;
        });
    });
}