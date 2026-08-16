// =====================================
// Filter By Field
// =====================================

function filterByField(
    items,
    field,
    value
) {

    if (!Array.isArray(items)) {

        return [];

    }

    if (

        value === "" ||
        value === null ||
        value === undefined

    ) {

        return [...items];

    }

    return items.filter(item =>

        String(item[field]) === String(value)

    );

}

// =====================================
// Filter By Multiple Fields
// =====================================

function filterByFields(
    data,
    filters
) {

    if (!Array.isArray(data)) {

        return [];

    }

    if (!filters) {

        return [...data];

    }

    return data.filter(item => {

        return Object.entries(filters).every(

            ([field, value]) => {

                if (

                    value === "" ||
                    value === null ||
                    value === undefined

                ) {

                    return true;

                }

                return String(item[field]) === String(value);

            }

        );

    });

}