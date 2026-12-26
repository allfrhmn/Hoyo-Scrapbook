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

    const totalDatabase = characters.length;

    const totalGenshin = characters.filter(c => c.game === "genshin").length;
    const totalHSR = characters.filter(c => c.game === "hsr").length;
    const totalZZZ = characters.filter(c => c.game === "zzz").length;

    // =====================================
    // Collection
    // =====================================

    const collected = collectedCharacters.length;

    const collectedGenshin = collectedCharacters.filter(c => c.game === "genshin").length;
    const collectedHSR = collectedCharacters.filter(c => c.game === "hsr").length;
    const collectedZZZ = collectedCharacters.filter(c => c.game === "zzz").length;

    // =====================================
    // Missing
    // =====================================

    const missing = totalDatabase - collected;

    // =====================================
    // Completion
    // =====================================

    const completion = totalDatabase === 0
        ? 0
        : Math.round((collected / totalDatabase) * 100);

    // =====================================
    // Quality / Rarity
    // =====================================

    const fiveStars = collectedCharacters.filter(c => c.quality === 5 || c.rarity === 5).length;
    const fourStars = collectedCharacters.filter(c => c.quality === 4 || c.rarity === 4).length;

    // =====================================
    // Rank (ZZZ)
    // =====================================

    const rankS = collectedCharacters.filter(c => c.rank === "s").length;
    const rankA = collectedCharacters.filter(c => c.rank === "a").length;

    // =====================================
    // Return
    // =====================================

    return {
        // Database
        totalDatabase,
        totalGenshin,
        totalHSR,
        totalZZZ,
        // Collection
        collected,
        collectedGenshin,
        collectedHSR,
        collectedZZZ,
        // Progress
        missing,
        completion,
        // Quality / Rarity
        fiveStars,
        fourStars,
        // Rank
        rankS,
        rankA
    };

}