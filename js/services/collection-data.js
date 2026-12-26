// =====================================
// Collection Database
// =====================================

async function getCollectionData() {

    const [genshinCharacters, hsrCharacters, zzzAgents] = await Promise.all([
        getGenshinCharacters(),
        getHSRCharacters(),
        getZZZAgents()
    ]);

    return [
        ...genshinCharacters.map(character => ({
            ...character,
            game: "genshin",
            filterElement: character.element,
            filterQuality: character.quality,
            group: character.region
        })),
        ...hsrCharacters.map(character => ({
            ...character,
            game: "hsr",
            filterElement: character.combatType,
            filterQuality: character.rarity,
            group: character.world
        })),
        ...zzzAgents.map(agent => ({
            ...agent,
            game: "zzz",
            filterElement: agent.attribute,
            filterQuality: agent.rank,
            group: agent.faction
        }))
    ];

}

// =====================================
// Get Collected Characters
// =====================================

async function getCollectedCharacters() {

    const collection = getCollection();

    console.log("📦 Collection from localStorage:", collection);

    const characters = await getCollectionData();

    console.log("📊 Total database:", characters.length);

    const collected = characters.filter(character =>

        collection.some(item => {

            if (typeof item === "string") {
                return item === character.slug;
            }
            return item.slug === character.slug;

        })

    );

    console.log("✅ Collected characters:", collected.length);

    // Collected character detail log
    collected.forEach((c, i) => {
        console.log(`   ${i + 1}. ${c.name} (${c.game}) - ${c.slug}`);
    });

    return collected;

}