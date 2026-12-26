// =====================================
// Storage Key
// =====================================

const COLLECTION_KEY =

    "hoyoScrapbookCollection";

// =====================================
// Get Collection
// =====================================

function getCollection() {

    const collection =

        localStorage.getItem(

            COLLECTION_KEY

        );

    return collection

        ? JSON.parse(collection)

        : [];

}

// =====================================
// Save Collection
// =====================================

function saveCollection(collection) {

    localStorage.setItem(

        COLLECTION_KEY,

        JSON.stringify(collection)

    );

}

// =====================================
// Check Collection
// =====================================

function isCollected(

    game,

    slug

) {

    return getCollection().some(item =>

        item.game === game &&

        item.slug === slug

    );

}

// =====================================
// Add Collection
// =====================================

function addCollection(

    game,

    slug

) {

    const collection =

        getCollection();

    if (

        isCollected(

            game,

            slug

        )

    ) {

        return false;

    }

    collection.push({

        game,

        slug

    });

    saveCollection(collection);

    return true;

}

// =====================================
// Remove Collection
// =====================================

function removeCollection(

    game,

    slug

) {

    const collection =

        getCollection().filter(item =>

            !(

                item.game === game &&

                item.slug === slug

            )

        );

    saveCollection(collection);

    return true;

}

// =====================================
// Toggle Collection
// =====================================

function toggleCollection(

    game,

    slug

) {

    if (

        isCollected(

            game,

            slug

        )

    ) {

        removeCollection(

            game,

            slug

        );

        return false;

    }

    addCollection(

        game,

        slug

    );

    return true;

}

// =====================================
// Collection Count
// =====================================

function getCollectionCount() {

    return getCollection().length;

}

// =====================================
// Collection Count By Game
// =====================================

function getCollectionCountByGame(game) {

    return getCollection()

        .filter(item =>

            item.game === game

        )

        .length;

}

// =====================================
// Collected Characters
// =====================================

async function getCollectedCharactersData() {

    const collection = getCollection();

    const genshinCharacters = await getGenshinCharacters();
    const hsrCharacters = await getHSRCharacters();
    const zzzAgents = await getZZZAgents();

    const merged = [];

    collection.forEach(item => {

        if (item.game === "genshin") {

            const character = genshinCharacters.find(
                character => character.slug === item.slug
            );

            if (character) {
                merged.push({
                    ...character,
                    game: "genshin",
                    filterElement: character.element,
                    filterQuality: character.quality,
                    group: character.region
                });
            }

        }

        else if (item.game === "hsr") {

            const character = hsrCharacters.find(
                character => character.slug === item.slug
            );

            if (character) {
                merged.push({
                    ...character,
                    game: "hsr",
                    filterElement: character.combatType,
                    filterQuality: character.rarity,
                    group: character.world
                });
            }

        }

        else if (item.game === "zzz") {

            const agent = zzzAgents.find(
                agent => agent.slug === item.slug
            );

            if (agent) {
                merged.push({
                    ...agent,
                    game: "zzz",
                    filterElement: agent.attribute,
                    filterQuality: agent.rank,
                    group: agent.faction
                });
            }

        }

    });

    return merged;

}

// =====================================
// Clear Collection
// =====================================

function clearCollection() {

    localStorage.removeItem(

        COLLECTION_KEY

    );

}

// =====================================
// Export Collection Data
// =====================================

function exportCollectionData() {

    return {

        version: "1.0.0",

        exportDate:

            new Date()

                .toISOString(),

        collection:

            getCollection()

    };

}

// =====================================
// Import Collection Data
// =====================================

function importCollectionData(data) {

    if (

        !data ||

        !Array.isArray(

            data.collection

        )

    ) {

        return false;

    }

    saveCollection(

        data.collection

    );

    return true;

}

