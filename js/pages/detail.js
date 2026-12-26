// =====================================
// Hero
// =====================================

let hero = {};

function cacheHero() {
    hero = {
        eyebrow: document.querySelector(".hero-eyebrow"),
        title: document.getElementById("characterName"),
        description: document.getElementById("characterDescription"),
        portrait: document.getElementById("characterPortrait"),
        backButton: document.getElementById("backButton")
    };
}

// =====================================
// Gallery
// =====================================

let gallery = {};

function cacheGallery() {
    gallery = {
        galleryList: document.getElementById("galleryList")
    };
}

// =====================================
// Information
// =====================================

let information = {};

function cacheInformation() {
    information = {
        informationGrid: document.getElementById("informationGrid")
    };
}

// =====================================
// Statistics
// =====================================

let statistics = {};

function cacheStatistics() {
    statistics = {
        statisticsGrid: document.getElementById("statisticsGrid")
    };
}

// =====================================
// State
// =====================================

const pageState = {
    game: "",
    slug: "",
    character: null
};

// =====================================
// URL Parameter
// =====================================

function loadParameter() {
    const params = new URLSearchParams(window.location.search);
    pageState.game = params.get("game");
    pageState.slug = params.get("slug");

    if (!pageState.game || !pageState.slug) {
        window.location.href = "index.html";
    }
}

// =====================================
// Load Character
// =====================================

async function loadCharacter() {
    try {
        if (pageState.game === "genshin") {
            const characters = await getGenshinCharacters();
            const character = characters.find(character => character.slug === pageState.slug);

            if (!character) {
                throw new Error("Character not found");
            }

            pageState.character = {
                ...character,
                game: "genshin"
            };
        
        } else if (pageState.game === "hsr") {
            const characters = await getHSRCharacters();
            const character = characters.find(c => c.slug === pageState.slug);

            if (!character) {
                throw new Error("Character not found");
            }

            pageState.character = {
                ...character,
                game: "hsr"
            };

        } else if (pageState.game === "zzz") {
            const agents = await getZZZAgents();
            const agent = agents.find(agent => agent.slug === pageState.slug);

            if (!agent) {
                throw new Error("Agent not found");
            }

            pageState.character = {
                ...agent,
                game: "zzz"
            };

        } else {
            throw new Error("Invalid game");
        }

    } catch (error) {
        toastError("Failed to load character data. Please try again.");
        console.error(error);

        if (hero.title) {
            hero.title.textContent = "Character Not Found";
        }
        if (hero.description) {
            hero.description.textContent = "The character you're looking for doesn't exist or there was an error loading the data.";
        }
    }
}

// =====================================
// Gallery Card
// =====================================

function createGalleryCard(image) {
    return `
        <article class="gallery-card">
            <img src="${image.path}" alt="${image.title}" loading="lazy">
            <h4>${image.title}</h4>
        </article>
    `;
}

// =====================================
// Create Information Card
// =====================================

function createInformationCard(item) {
    if (item.type === "text") {
        return `
            <article class="information-card">
                <p class="information-label">${item.label}</p>
                <h4 class="information-value">${item.value}</h4>
            </article>
        `;
    }

    if (item.type === "icon") {
        return `
            <article class="information-card">
                <p class="information-label">${item.label}</p>
                <div class="information-icon-group">
                    <img src="${item.icon}" alt="${item.value}" class="information-icon" loading="lazy">
                    <h4 class="information-value">${item.value}</h4>
                </div>
            </article>
        `;
    }

    if (item.type === "image") {
        return `
            <article class="information-card">
                <p class="information-label">${item.label}</p>
                <div class="information-image-group">
                    <img src="${item.image}" alt="${item.label}" class="information-image" loading="lazy">
                </div>
            </article>
        `;
    }

    return "";
}

// =====================================
// Render Hero
// =====================================

function renderHero() {
    const character = pageState.character;

    if (!character) {
        hero.eyebrow.textContent = "Error";
        hero.title.textContent = "Character Not Found";
        hero.description.textContent = "Unable to load character data.";
        return;
    }

    hero.eyebrow.textContent = pageState.game === "genshin"
        ? "Genshin Impact"
        : pageState.game === "hsr"
            ? "Honkai: Star Rail"
            : "Zenless Zone Zero";
    hero.title.textContent = character.name;
    hero.description.textContent = `Version ${character.version}`;

    if (character.game === "genshin") {
        hero.portrait.src = `assets/genshin/characters/portraits/${character.slug}.webp`;
    } else if (character.game === "hsr") {
        hero.portrait.src = `assets/hsr/characters/portraits/${character.slug}.webp`;
    } else {
        hero.portrait.src = `assets/zzz/agents/portraits/${character.slug}.webp`;
    }

    hero.portrait.alt = character.name;

    document.title = `${character.name} | Hoyo Scrapbook`;

    hero.backButton.href = character.game === "genshin"
        ? "genshin.html"
        : character.game === "hsr"
            ? "hsr.html"
            : "zzz.html";
}

// =====================================
// Render Gallery
// =====================================

function renderGallery() {
    const character = pageState.character;

    if (!character) return;

    let images = [];

    if (character.game === "genshin") {
        images = [
            {
                title: "Portrait",
                path: `assets/genshin/characters/portraits/${character.slug}.webp`
            },
            {
                title: "Full Wish",
                path: `assets/genshin/characters/wishes/${character.slug}.webp`
            }
        ];
    } else if (character.game === "hsr") {
        images = [
            {
                title: "Portrait",
                path: `assets/hsr/characters/portraits/${character.slug}.webp`
            },
            {
                title: "Splash",
                path: `assets/hsr/characters/splashes/${character.slug}.webp`
            }
        ];
    } else {
        images = [
            {
                title: "Portrait",
                path: `assets/zzz/agents/portraits/${character.slug}.webp`
            },
            {
                title: "Mindscape",
                path: `assets/zzz/agents/mindscapes/${character.slug}.webp`
            }
        ];
    }

    gallery.galleryList.innerHTML = images.map(createGalleryCard).join("");
}

// =====================================
// Render Information
// =====================================

function renderInformation() {
    const character = pageState.character;

    if (!character) return;

    let informationItems = [];

    if (character.game === "genshin") {
        informationItems = [
            {
                label: "Birthday",
                type: "text",
                value: formatBirthday(character.birthday)
            },
            {
                label: "Gender",
                type: "text",
                value: capitalize(character.gender)
            },
            {
                label: "Element",
                type: "icon",
                icon: `assets/genshin/elements/${character.element}.svg`,
                value: capitalize(character.element)
            },
            {
                label: "Weapon",
                type: "icon",
                icon: `assets/genshin/weapons/${character.weapon}.webp`,
                value: capitalize(character.weapon)
            },
            {
                label: "Region",
                type: "icon",
                icon: `assets/genshin/regions/${character.region}.webp`,
                value: capitalize(character.region)
            },
            {
                label: "Quality",
                type: "image",
                image: `assets/genshin/qualities/${character.quality}.webp`
            },
            {
                label: "Archon",
                type: "text",
                value: character.archon ? "👑 Yes" : "No"
            },
            {
                label: "Release Date",
                type: "text",
                value: formatDate(character.releaseDate)
            }
        ];
    } else if (character.game === "hsr") {
        informationItems = [
            { 
                label: "Birthday", 
                type: "text", 
                value: formatBirthday(character.birthday) 
            },
            { 
                label: "Gender", 
                type: "text", 
                value: capitalize(character.gender) 
            },
            { 
                label: "Combat Type", 
                type: "icon", 
                icon: `assets/hsr/combat-types/${character.combatType}.webp`, 
                value: capitalize(character.combatType) 
            },
            { 
                label: "Path", 
                type: "text",
                value: capitalize(character.path) 
            },
            { 
                label: "Rarity", 
                type: "image", 
                image: `assets/hsr/rarities/${character.rarity}.webp` 
            },
            { 
                label: "World", 
                type: "text", 
                value: capitalize(character.world) 
            },
            { 
                label: "Release Date", 
                type: "text", 
                value: formatDate(character.releaseDate) 
            }
        ];
    } else {
        informationItems = [
            {
                label: "Birthday",
                type: "text",
                value: formatBirthday(character.birthday)
            },
            {
                label: "Gender",
                type: "text",
                value: capitalize(character.gender)
            },
            {
                label: "Attribute",
                type: "icon",
                icon: `assets/zzz/attributes/${character.attribute}.webp`,
                value: capitalize(character.attribute)
            },
            {
                label: "Specialty",
                type: "icon",
                icon: `assets/zzz/specialties/${character.specialty}.webp`,
                value: capitalize(character.specialty)
            },
            {
                label: "Faction",
                type: "icon",
                icon: `assets/zzz/factions/${character.faction}.webp`,
                value: capitalize(character.faction)
            },
            {
                label: "Rank",
                type: "image",
                image: `assets/zzz/ranks/${character.rank}.webp`
            },
            {
                label: "Release Date",
                type: "text",
                value: formatDate(character.releaseDate)
            }
        ];
    }

    information.informationGrid.innerHTML = informationItems.map(createInformationCard).join("");
}

// =====================================
// Render Statistics
// =====================================

function renderStatistics() {
    const character = pageState.character;

    if (!character || !statistics || !statistics.statisticsGrid) return;

    let statisticsItems = [];

    if (character.game === "genshin") {
        statisticsItems = [
            {
                label: "Quality",
                type: "image",
                image: `assets/genshin/qualities/${character.quality}.webp`
            },
            {
                label: "Element",
                type: "icon",
                icon: `assets/genshin/elements/${character.element}.svg`,
                value: capitalize(character.element)
            },
            {
                label: "Weapon",
                type: "icon",
                icon: `assets/genshin/weapons/${character.weapon}.webp`,
                value: capitalize(character.weapon)
            },
            {
                label: "Region",
                type: "icon",
                icon: `assets/genshin/regions/${character.region}.webp`,
                value: capitalize(character.region)
            },
            {
                label: "Version",
                type: "text",
                value: character.version
            },
            {
                label: "Released",
                type: "text",
                value: formatDate(character.releaseDate)
            }
        ];
    } else if (character.game === "hsr") {
        statisticsItems = [
            { 
                label: "Rarity", 
                type: "image", 
                image: `assets/hsr/rarities/${character.rarity}.webp` 
            },
            { 
                label: "Combat Type", 
                type: "icon", 
                icon: `assets/hsr/combat-types/${character.combatType}.webp`, 
                value: capitalize(character.combatType) 
            },
            { 
                label: "Path", 
                type: "text",
                value: capitalize(character.path) 
            },
            { 
                label: "World", 
                type: "text", 
                value: capitalize(character.world) 
            },
            { 
                label: "Version", 
                type: "text", 
                value: character.version 
            },
            { 
                label: "Released", 
                type: "text", 
                value: formatDate(character.releaseDate) 
            }
        ];
    } else {
        statisticsItems = [
            {
                label: "Rank",
                type: "image",
                image: `assets/zzz/ranks/${character.rank}.webp`
            },
            {
                label: "Attribute",
                type: "icon",
                icon: `assets/zzz/attributes/${character.attribute}.webp`,
                value: capitalize(character.attribute)
            },
            {
                label: "Specialty",
                type: "icon",
                icon: `assets/zzz/specialties/${character.specialty}.webp`,
                value: capitalize(character.specialty)
            },
            {
                label: "Faction",
                type: "icon",
                icon: `assets/zzz/factions/${character.faction}.webp`,
                value: capitalize(character.faction)
            },
            {
                label: "Version",
                type: "text",
                value: character.version
            },
            {
                label: "Released",
                type: "text",
                value: formatDate(character.releaseDate)
            }
        ];
    }

    statistics.statisticsGrid.innerHTML = statisticsItems.map(createInformationCard).join("");
}

// =====================================
// Render Page
// =====================================

function renderPage() {
    renderHero();
    renderGallery();
    renderInformation();
    renderStatistics();
}

// =====================================
// Initialize Page
// =====================================

document.addEventListener("DOMContentLoaded", initializePage);

async function initializePage() {
    cacheHero();
    cacheGallery();
    cacheInformation();
    cacheStatistics();

    loadParameter();

    // =====================================
    // Skeleton (from components/skeleton.js)
    // =====================================

    if (gallery.galleryList) {
        renderSkeletonCards('galleryList', 2, 400);
    }

    await loadCharacter();

    renderPage();
}