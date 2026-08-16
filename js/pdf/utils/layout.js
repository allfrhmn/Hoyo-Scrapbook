// =====================================
// PDF Layout Utilities
// =====================================

// =====================================
// Get Content Width
// =====================================

function getPDFContentWidth() {

    return (

        PDF_THEME.page.width -

        (PDF_THEME.page.margin * 2)

    );

}

// =====================================
// Get Centered X
// =====================================

function getCenteredX(

    width

) {

    return (

        PDF_THEME.page.width -

        width

    ) / 2;

}

// =====================================
// Get Grid Width
// =====================================

function getGridWidth(

    columns,

    cardWidth,

    gap

) {

    return (

        (columns * cardWidth) +

        ((columns - 1) * gap)

    );

}

// =====================================
// Get Grid Start X
// =====================================

function getGridStartX(

    columns,

    cardWidth,

    gap

) {

    const gridWidth =

        getGridWidth(

            columns,

            cardWidth,

            gap

        );

    return (

        PDF_THEME.page.margin +

        (

            getPDFContentWidth() -

            gridWidth

        ) / 2

    );

}

// =====================================
// Get Cards Start Y
// =====================================

function getCardsStartY() {

    return PDF_THEME.cardsSection.startY;

}

// =====================================
// Check Vertical Space
// =====================================

function hasVerticalSpace(

    y,

    height,

    bottomPadding =

        PDF_THEME.cardsSection.bottomPadding

) {

    return (

        y + height <=

        PDF_THEME.page.height -

        bottomPadding

    );

}

// =====================================
// Create New PDF Page
// =====================================

function createPDFPage(

    doc

) {

    doc.addPage();

}

// =====================================
// Get Next Card Position
// =====================================

function getNextCardPosition(

    state

) {

    const card =

        PDF_THEME.card;

    // =====================================
    // First Card
    // =====================================

    if (

        state.index === 0

    ) {

        return {

            x: state.startX,

            y: state.startY,

            column: 0,

            row: 0,

            newPage: false

        };

    }

    // =====================================
    // Next Column
    // =====================================

    if (

        state.column + 1 <

        state.columns

    ) {

        return {

            x:

                state.x +

                card.width +

                state.gap,

            y: state.y,

            column:

                state.column + 1,

            row: state.row,

            newPage: false

        };

    }

    // =====================================
    // Next Row
    // =====================================

    const nextY =

        state.y +

        card.height +

        state.rowGap;

    // =====================================
    // Row Fits
    // =====================================

    if (

        hasVerticalSpace(

            nextY,

            card.height

        )

    ) {

        return {

            x: state.startX,

            y: nextY,

            column: 0,

            row:

                state.row + 1,

            newPage: false

        };

    }

    // =====================================
    // New Page
    // =====================================

    return {

        x: state.startX,

        y: state.startY,

        column: 0,

        row: 0,

        newPage: true

    };

}

// =====================================
// Create Card Layout State
// =====================================

function createCardLayoutState() {

    const card =

        PDF_THEME.card;

    return {

        index: 0,

        x:

            getGridStartX(

                card.columns,

                card.width,

                card.gap

            ),

        y:

            getCardsStartY(),

        startX:

            getGridStartX(

                card.columns,

                card.width,

                card.gap

            ),

        startY:

            getCardsStartY(),

        column: 0,

        row: 0,

        columns: card.columns,

        gap: card.gap,

        rowGap: card.rowGap

    };

}

// =====================================
// Update Card Layout State
// =====================================

function updateCardLayoutState(

    state,

    position

) {

    state.x = position.x;

    state.y = position.y;

    state.column = position.column;

    state.row = position.row;

    state.index++;

}

// =====================================
// Reset Card Layout
// =====================================

function resetCardLayoutState(

    state

) {

    state.index = 0;

    state.x = state.startX;

    state.y = state.startY;

    state.column = 0;

    state.row = 0;

}

// =====================================
// Get Current Page Number
// =====================================

function getPDFPageNumber(

    doc

) {

    return doc

        .getCurrentPageInfo()

        .pageNumber;

}