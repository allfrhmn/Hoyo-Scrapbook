// =====================================
// Dashboard
// =====================================

let dashboard = {};

function cacheDashboard() {

    dashboard = {

        total:
            document.getElementById("dashboardTotal"),

        collected:
            document.getElementById("dashboardCollected"),

        missing:
            document.getElementById("dashboardMissing"),

        completion:
            document.getElementById("dashboardCompletion")

    };

}

// =====================================
// Preview
// =====================================

let preview = {};

function cachePreview() {

    preview = {

        genshin:

            document.getElementById(

                "genshin-preview"

            ),

        zzz:

            document.getElementById(

                "zzz-preview"

            )

    };

}

// =====================================
// State
// =====================================

const pageState = {

    genshin: [],

    zzz: [],

    collection: []

};

// =====================================
// Load Data
// =====================================

async function loadData() {

    pageState.genshin =

        await getGenshinCharacters();

    pageState.zzz =

        await getZZZAgents();

    pageState.collection =

        getCollection();

}

// =====================================
// Create Preview Card
// =====================================

function createPreviewCard(character) {

    const portraitImage =

        character.game === "genshin"

        ?

        `assets/genshin/characters/portraits/${character.slug}.webp`

        :

        `assets/zzz/agents/portraits/${character.slug}.webp`;

    const qualityImage =

        character.game === "genshin"

        ?

        `assets/genshin/qualities/${character.quality}.webp`

        :

        `assets/zzz/ranks/${character.rank}.webp`;

    return `

        <article

            class="preview-card"

            data-game="${character.game}"

            data-slug="${character.slug}"

        >

            <div class="preview-card-image">

                <img

                    src="${portraitImage}"

                    alt="${character.name}"

                    loading="lazy"

                >

            </div>

            <div class="preview-card-body">

                <h3>

                    ${character.name}

                </h3>

                <img

                    class="preview-card-quality"

                    src="${qualityImage}"

                    alt=""

                >

            </div>

        </article>

    `;

}

// =====================================
// Render Dashboard
// =====================================

function renderDashboard() {

    const totalCharacters =

        pageState.genshin.length +

        pageState.zzz.length;

    const collected =

        pageState.collection.length;

    const missing =

        totalCharacters -

        collected;

    const completion =

        totalCharacters === 0

        ?

        0

        :

        Math.round(

            (collected / totalCharacters) * 100

        );

    dashboard.total.textContent =

        totalCharacters;

    dashboard.collected.textContent =

        collected;

    dashboard.missing.textContent =

        missing;

    dashboard.completion.textContent =

        `${completion}%`;

}

// =====================================
// Render Collection Preview
// =====================================

function renderCollectionPreview() {

    const genshinPreview =

        pageState.genshin

            .slice(0, 6)

            .map(character => ({

                ...character,

                game: "genshin"

            }));

    const zzzPreview =

        pageState.zzz

            .slice(0, 6)

            .map(agent => ({

                ...agent,

                game: "zzz"

            }));

    preview.genshin.innerHTML =

        genshinPreview

            .map(createPreviewCard)

            .join("");

    preview.zzz.innerHTML =

        zzzPreview

            .map(createPreviewCard)

            .join("");

}

// =====================================
// Initialize
// =====================================

document.addEventListener(

    "DOMContentLoaded",

    initializeHome

);

async function initializeHome() {

    cacheDashboard();

    cachePreview();

    await loadData();

    renderDashboard();

    renderCollectionPreview();

}