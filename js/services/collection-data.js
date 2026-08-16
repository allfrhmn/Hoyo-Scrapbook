// =====================================
// Collection Database
// =====================================

async function getCollectionData() {

    const [

        genshinCharacters,

        zzzAgents

    ] = await Promise.all([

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
// Find Character By Slug
// =====================================

async function getCharacterBySlug(

    slug

) {

    const characters =

        await getCollectionData();

    return characters.find(

        character =>

            character.slug === slug

    );

}

// =====================================
// Get Collected Characters
// =====================================

async function getCollectedCharacters() {

    const collection = getCollection();

    const characters = await getCollectionData();

    return characters.filter(character =>

        collection.some(item => {

            if (typeof item === "string") {

                return item === character.slug;

            }

            return item.slug === character.slug;

        })

    );

}