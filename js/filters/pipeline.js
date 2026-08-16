// =====================================
// Process Data Pipeline
// =====================================

function processData(data, config) {

    let result = [...data];

    // Search

    if (config.keyword && config.searchField) {

        result = searchByKeyword(

            result,

            config.keyword,

            config.searchField

        );

    }

    // Filter

    if (config.filters) {

        result = filterByFields(

            result,

            config.filters

        );

    }

    // Sort

    if (config.sort && config.sort.field) {

        result = sortByField(

            result,

            config.sort.field,

            config.sort.direction

        );

    }

    return result;

}