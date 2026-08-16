    // =====================================
    // Hero
    // =====================================

    let hero = {};

    function cacheHero() {

        hero = {

            eyebrow:

                document.querySelector(

                    ".hero-eyebrow"

                ),

            title:

                document.getElementById(

                    "characterName"

                ),

            description:

                document.getElementById(

                    "characterDescription"

                ),

            portrait:

                document.getElementById(

                    "characterPortrait"

                ),

            backButton:

                document.getElementById(

                    "backButton"

                )

        };

    }

    // =====================================
    // Gallery
    // =====================================

    let gallery = {};

    function cacheGallery() {

        gallery = {

            galleryList:

                document.getElementById(

                    "galleryList"

                )

        };

    }

    // =====================================
    // Information
    // =====================================

    let information = {};

    function cacheInformation() {

        information = {

            informationGrid:

                document.getElementById(

                    "informationGrid"

                )

        };

    }

    // =====================================
    // Statistics
    // =====================================

    let statistics = {};

    function cacheStatistics() {

        statistics = {

            statisticsGrid:

                document.getElementById(

                    "statisticsGrid"

                )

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

        const params =

            new URLSearchParams(

                window.location.search

            );

        pageState.game =

            params.get("game");

        pageState.slug =

            params.get("slug");

    }

    // =====================================
    // Load Character
    // =====================================

    async function loadCharacter() {

        if (

            pageState.game === "genshin"

        ) {

            const characters =

                await getGenshinCharacters();

            const character =

                characters.find(
                    character =>
                        character.slug ===
                        pageState.slug
                );

            pageState.character = {

                ...character,

                game: "genshin"

            };

        }

        else if (

            pageState.game === "zzz"

        ) {

            const agents =

                await getZZZAgents();

            const agent =

                agents.find(
                    agent =>
                        agent.slug ===
                        pageState.slug
                );

            pageState.character = {

                ...agent,

                game: "zzz"

            };

        }

    }

    // =====================================
    // Gallery Card
    // =====================================

    function createGalleryCard(image) {

        return `

            <article class="gallery-card">

                <img

                    src="${image.path}"

                    alt="${image.title}"

                    loading="lazy"

                >

                <h4>

                    ${image.title}

                </h4>

            </article>

        `;

    }

    // =====================================
    // Create Information Card
    // =====================================

    function createInformationCard(item) {

        // ==========================
        // Text
        // ==========================

        if (item.type === "text") {

            return `

                <article class="information-card">

                    <p class="information-label">

                        ${item.label}

                    </p>

                    <h4 class="information-value">

                        ${item.value}

                    </h4>

                </article>

            `;

        }

        // ==========================
        // Icon
        // ==========================

        if (item.type === "icon") {

            return `

                <article class="information-card">

                    <p class="information-label">

                        ${item.label}

                    </p>

                    <div class="information-icon-group">

                        <img

                            src="${item.icon}"

                            alt="${item.value}"

                            class="information-icon"

                            loading="lazy"

                        >

                        <h4 class="information-value">

                            ${item.value}

                        </h4>

                    </div>

                </article>

            `;

        }

        // ==========================
        // Image
        // ==========================

        if (item.type === "image") {

            return `

                <article class="information-card">

                    <p class="information-label">

                        ${item.label}

                    </p>

                    <div class="information-image-group">

                        <img

                            src="${item.image}"

                            alt="${item.label}"

                            class="information-image"

                            loading="lazy"

                        >

                    </div>

                </article>

            `;

        }

        // ==========================
        // Default
        // ==========================

        return "";

    }

    // =====================================
    // Render Hero
    // =====================================

    function renderHero() {

        const character =

            pageState.character;

        if (!character) {

            return;

        }

        // ==========================
        // Eyebrow
        // ==========================

        hero.eyebrow.textContent =

            pageState.game === "genshin"

            ?

            "Genshin Impact"

            :

            "Zenless Zone Zero";

        // ==========================
        // Title
        // ==========================

        hero.title.textContent =

            character.name;

        // ==========================
        // Description
        // ==========================

        hero.description.textContent =

            `Version ${character.version}`;

        // ==========================
        // Portrait
        // ==========================

        if (

            character.game === "genshin"

        ) {

            hero.portrait.src =

                `assets/genshin/characters/portraits/${character.slug}.webp`;

        }

        else {

            hero.portrait.src =

                `assets/zzz/agents/portraits/${character.slug}.webp`;

        }

        hero.portrait.alt =

            character.name;

        // ==========================
        // Page Title
        // ==========================

        document.title =

            `${character.name} | Hoyo Scrapbook`;
        
        // ==========================
        // Back Button
        // ==========================

        hero.backButton.href =

            character.game === "genshin"

            ?

            "genshin.html"

            :

            "zzz.html";

        }

    // =====================================
    // Render Gallery
    // =====================================

    function renderGallery() {

        const character =

            pageState.character;

        if (!character) {

            return;

        }

        let images = [];

        // ==========================
        // Genshin
        // ==========================

        if (

            character.game === "genshin"

        ) {

            images = [

                {

                    title: "Portrait",

                    path:

                        `assets/genshin/characters/portraits/${character.slug}.webp`

                },

                {

                    title: "Full Wish",

                    path:

                        `assets/genshin/characters/wishes/${character.slug}.webp`

                }

            ];

        }

        // ==========================
        // ZZZ
        // ==========================

        else {

            images = [

                {

                    title: "Portrait",

                    path:

                        `assets/zzz/agents/portraits/${character.slug}.webp`

                },

                {

                    title: "Mindscape",

                    path:

                        `assets/zzz/agents/mindscapes/${character.slug}.webp`

                }

            ];

        }

        gallery.galleryList.innerHTML =

            images

                .map(image =>

                    createGalleryCard(image)

                )

                .join("");

    }

    // =====================================
    // Render Information
    // =====================================

    function renderInformation() {

        const character =

            pageState.character;

        if (!character) {

            return;

        }

        let informationItems = [];

        // ==========================
        // Genshin Impact
        // ==========================

        if (character.game === "genshin") {

            informationItems = [

                {

                    label: "Birthday",

                    type: "text",

                    value:

                        formatBirthday(

                            character.birthday

                        )

                },

                {

                    label: "Gender",

                    type: "text",

                    value:

                        capitalize(

                            character.gender

                        )

                },

                {

                    label: "Element",

                    type: "icon",

                    icon:

                        `assets/genshin/elements/${character.element}.svg`,

                    value:

                        capitalize(

                            character.element

                        )

                },

                {

                    label: "Weapon",

                    type: "icon",

                    icon:

                        `assets/genshin/weapons/${character.weapon}.webp`,

                    value:

                        capitalize(

                            character.weapon

                        )

                },

                {

                    label: "Region",

                    type: "icon",

                    icon:

                        `assets/genshin/regions/${character.region}.webp`,

                    value:

                        capitalize(

                            character.region

                        )

                },

                {

                    label: "Quality",

                    type: "image",

                    image:

                        `assets/genshin/qualities/${character.quality}.webp`

                }

            ];

        }

        // ==========================
        // Zenless Zone Zero
        // ==========================

        else {

            informationItems = [

                {

                    label: "Birthday",

                    type: "text",

                    value:

                        formatBirthday(

                            character.birthday

                        )

                },

                {

                    label: "Gender",

                    type: "text",

                    value:

                        capitalize(

                            character.gender

                        )

                },

                {

                    label: "Attribute",

                    type: "icon",

                    icon:

                        `assets/zzz/attributes/${character.attribute}.webp`,

                    value:

                        capitalize(

                            character.attribute

                        )

                },

                {

                    label: "Specialty",

                    type: "icon",

                    icon:

                        `assets/zzz/specialties/${character.specialty}.webp`,

                    value:

                        capitalize(

                            character.specialty

                        )

                },

                {

                    label: "Faction",

                    type: "icon",

                    icon:

                        `assets/zzz/factions/${character.faction}.webp`,

                    value:

                        capitalize(

                            character.faction

                        )

                },

                {

                    label: "Rank",

                    type: "image",

                    image:

                        `assets/zzz/ranks/${character.rank}.webp`

                }

            ];

        }

        information.informationGrid.innerHTML =

            informationItems

                .map(

                    createInformationCard

                )

                .join("");

    }

    // =====================================
    // Render Statistics
    // =====================================

    function renderStatistics() {

        const character =
            pageState.character;

        // =====================================
        // Character Check
        // =====================================

        if (!character) {

            return;

        }

        // =====================================
        // Statistics Grid Check
        // =====================================

        if (
            !statistics ||
            !statistics.statisticsGrid
        ) {

            console.warn(
                "Statistics grid tidak ditemukan."
            );

            return;

        }

        // =====================================
        // Statistics Data
        // =====================================

        let statisticsItems = [];

        // =====================================
        // Genshin Impact
        // =====================================

        if (
            character.game === "genshin"
        ) {

            statisticsItems = [

                {
                    label: "Quality",

                    type: "image",

                    image:
                        `assets/genshin/qualities/${character.quality}.webp`
                },

                {
                    label: "Element",

                    type: "icon",

                    icon:
                        `assets/genshin/elements/${character.element}.svg`,

                    value:
                        capitalize(
                            character.element
                        )
                },

                {
                    label: "Weapon",

                    type: "icon",

                    icon:
                        `assets/genshin/weapons/${character.weapon}.webp`,

                    value:
                        capitalize(
                            character.weapon
                        )
                },

                {
                    label: "Region",

                    type: "icon",

                    icon:
                        `assets/genshin/regions/${character.region}.webp`,

                    value:
                        capitalize(
                            character.region
                        )
                },

                {
                    label: "Version",

                    type: "text",

                    value:
                        character.version
                }

            ];

        }

        // =====================================
        // Zenless Zone Zero
        // =====================================

        else {

            statisticsItems = [

                {
                    label: "Rank",

                    type: "image",

                    image:
                        `assets/zzz/ranks/${character.rank}.webp`
                },

                {
                    label: "Attribute",

                    type: "icon",

                    icon:
                        `assets/zzz/attributes/${character.attribute}.webp`,

                    value:
                        capitalize(
                            character.attribute
                        )
                },

                {
                    label: "Specialty",

                    type: "icon",

                    icon:
                        `assets/zzz/specialties/${character.specialty}.webp`,

                    value:
                        capitalize(
                            character.specialty
                        )
                },

                {
                    label: "Faction",

                    type: "icon",

                    icon:
                        `assets/zzz/factions/${character.faction}.webp`,

                    value:
                        capitalize(
                            character.faction
                        )
                },

                {
                    label: "Version",

                    type: "text",

                    value:
                        character.version
                }

            ];

        }

        // =====================================
        // Render
        // =====================================

        statistics.statisticsGrid.innerHTML =

            statisticsItems
                .map(
                    item =>
                        createInformationCard(item)
                )
                .join("");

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
    // Initialize
    // =====================================

    document.addEventListener(

        "DOMContentLoaded",

        initializePage

    );

    async function initializePage() {

        cacheHero();

        cacheGallery();

        cacheInformation();

        cacheStatistics();

        loadParameter();

        await loadCharacter();

        renderPage();

    }