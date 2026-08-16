// =====================================
// Search By Keyword
// =====================================

function searchByKeyword(
    items,
    keyword,
    field = "name"
) {

    if (!Array.isArray(items)) {

        return [];

    }

    if (!keyword) {

        return [...items];

    }

    const normalizedKeyword = keyword
        .trim()
        .toLowerCase();

    return items.filter(item => {

        const value = item[field];

        if (typeof value !== "string") {

            return false;

        }

        return value
            .toLowerCase()
            .includes(normalizedKeyword);

    });

}