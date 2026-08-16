// =====================================
// Pagination State
// =====================================

const paginationState = {

    currentPage: 1,

    perPage: 24

};

// =====================================
// Get Total Pages
// =====================================

function getTotalPages(totalItems) {

    return Math.max(

        1,

        Math.ceil(

            totalItems /

            paginationState.perPage

        )

    );

}

// =====================================
// Get Current Page Data
// =====================================

function getPaginatedData(data) {

    if (!Array.isArray(data)) {

        return [];

    }

    const start =

        (paginationState.currentPage - 1)

        *

        paginationState.perPage;

    const end =

        start +

        paginationState.perPage;

    return data.slice(

        start,

        end

    );

}

// =====================================
// Reset Pagination
// =====================================

function resetPagination() {

    paginationState.currentPage = 1;

}

// =====================================
// Go To Page
// =====================================

function goToPage(page, totalItems) {

    const totalPages =

        getTotalPages(totalItems);

    paginationState.currentPage = Math.min(

        Math.max(page, 1),

        totalPages

    );

}

// =====================================
// Previous Page
// =====================================

function previousPage(totalItems) {

    goToPage(

        paginationState.currentPage - 1,

        totalItems

    );

}

// =====================================
// Next Page
// =====================================

function nextPage(totalItems) {

    goToPage(

        paginationState.currentPage + 1,

        totalItems

    );

}

// =====================================
// Render Pagination
// =====================================

function renderPagination(totalItems, onChange) {

    const wrapper =

        document.getElementById(

            "paginationNumbers"

        );

    const previousButton =

        document.getElementById(

            "previousPage"

        );

    const nextButton =

        document.getElementById(

            "nextPage"

        );

    if (

        !wrapper ||

        !previousButton ||

        !nextButton

    ) {

        return;

    }

    const totalPages =

        getTotalPages(totalItems);

    wrapper.innerHTML = "";

    previousButton.disabled =

        paginationState.currentPage === 1;

    nextButton.disabled =

        paginationState.currentPage === totalPages;

    for (

        let page = 1;

        page <= totalPages;

        page++

    ) {

        const button =

            document.createElement(

                "button"

            );

        button.className =

            "pagination-button";

        button.textContent = page;

        if (

            page ===

            paginationState.currentPage

        ) {

            button.classList.add(

                "is-active"

            );

        }

        button.addEventListener(

            "click",

            () => {

                goToPage(

                    page,

                    totalItems

                );

                onChange();

            }

        );

        wrapper.appendChild(

            button

        );

    }

    previousButton.onclick = () => {

        previousPage(totalItems);

        onChange();

    };

    nextButton.onclick = () => {

        nextPage(totalItems);

        onChange();

    };

}