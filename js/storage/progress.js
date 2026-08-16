// =====================================
// Collection Progress
// =====================================

function getCollectionProgress(totalCharacters) {

    const owned = getCollection().length;

    const missing = totalCharacters - owned;

    const percentage =

        totalCharacters === 0

            ? 0

            : Math.round(

                (owned / totalCharacters) * 100

            );

    return {

        owned,

        missing,

        percentage

    };

}