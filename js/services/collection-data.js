// =====================================
// Collection Database
// =====================================

async function getCollectionData() {

    const [genshinCharacters, zzzAgents] = await Promise.all([
        getGenshinCharacters(),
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
// Get Collected Characters (DENGAN DEBUG)
// =====================================

async function getCollectedCharacters() {

    const collection = getCollection();

    console.log("📦 Collection dari localStorage:", collection);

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

    console.log("✅ Karakter terkoleksi:", collected.length);

    // Log detail karakter terkoleksi
    collected.forEach((c, i) => {
        console.log(`   ${i + 1}. ${c.name} (${c.game}) - ${c.slug}`);
    });

    return collected;

}