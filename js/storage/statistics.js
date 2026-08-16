// =====================================
// Collection Statistics
// =====================================

async function getCollectionStatistics() {

    // =====================================
    // Load Data
    // =====================================

    const [

        characters,

        collectedCharacters

    ] = await Promise.all([

        getCollectionData(),

        getCollectedCharacters()

    ]);

    // =====================================
    // Database
    // =====================================

    const totalDatabase =

        characters.length;

    const totalGenshin =

        characters.filter(

            character =>

                character.game === "genshin"

        ).length;

    const totalZZZ =

        characters.filter(

            character =>

                character.game === "zzz"

        ).length;

    // =====================================
    // Collection
    // =====================================

    const collected =

        collectedCharacters.length;

    const collectedGenshin =

        collectedCharacters.filter(

            character =>

                character.game === "genshin"

        ).length;

    const collectedZZZ =

        collectedCharacters.filter(

            character =>

                character.game === "zzz"

        ).length;

    // =====================================
    // Missing
    // =====================================

    const missing =

        totalDatabase -

        collected;

    // =====================================
    // Completion
    // =====================================

    const completion =

        totalDatabase === 0

            ?

            0

            :

            Math.round(

                (collected / totalDatabase) * 100

            );

    // =====================================
    // Quality
    // =====================================

    const fiveStars =

        collectedCharacters.filter(

            character =>

                character.quality === 5

        ).length;

    const fourStars =

        collectedCharacters.filter(

            character =>

                character.quality === 4

        ).length;

    // =====================================
    // Rank
    // =====================================

    const rankS =

        collectedCharacters.filter(

            character =>

                character.rank === "s"

        ).length;

    const rankA =

        collectedCharacters.filter(

            character =>

                character.rank === "a"

        ).length;

    // =====================================
    // Return
    // =====================================

    return {

        // Database

        totalDatabase,

        totalGenshin,

        totalZZZ,

        // Collection

        collected,

        collectedGenshin,

        collectedZZZ,

        // Progress

        missing,

        completion,

        // Quality

        fiveStars,

        fourStars,

        // Rank

        rankS,

        rankA

    };

}