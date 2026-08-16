// =====================================
// Sort By Field
// =====================================

function sortByField(

    data,

    field,

    direction = "asc"

) {

    const result = [...data];

    result.sort((a, b) => {

        const valueA = a[field];

        const valueB = b[field];

        // String

        if (

            typeof valueA === "string" &&

            typeof valueB === "string"

        ) {

            return direction === "asc"

                ? valueA.localeCompare(valueB)

                : valueB.localeCompare(valueA);

        }

        // Number

        return direction === "asc"

            ? valueA - valueB

            : valueB - valueA;

    });

    return result;

}