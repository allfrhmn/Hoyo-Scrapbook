// =====================================
// PDF Document
// =====================================

// =====================================
// Create PDF Document
// =====================================

function createPDFDocument() {

    if (

        typeof window === "undefined" ||

        !window.jspdf ||

        !window.jspdf.jsPDF

    ) {

        throw new Error(

            "jsPDF is not available."

        );

    }

    const {

        jsPDF

    } = window.jspdf;

    const doc =

        new jsPDF({

            orientation: "portrait",

            unit: "mm",

            format: [

                PDF_THEME.page.width,

                PDF_THEME.page.height

            ],

            compress: true

        });

    // =====================================
    // Initial Document State
    // =====================================

    resetPDFState(doc);

    return doc;

}

// =====================================
// Add PDF Page
// =====================================

function addPDFPage(doc) {

    if (!doc) {

        return;

    }

    doc.addPage();

    resetPDFState(doc);

}

// =====================================
// Reset Page State
// =====================================

function resetPDFPageState(doc) {

    if (!doc) {

        return;

    }

    resetPDFState(doc);

}

// =====================================
// Get Current Page
// =====================================

function getCurrentPDFPage(doc) {

    if (!doc) {

        return 0;

    }

    return (

        doc

            .getCurrentPageInfo()

            .pageNumber

    );

}

// =====================================
// Get Total Pages
// =====================================

function getTotalPDFPages(doc) {

    if (!doc) {

        return 0;

    }

    return doc.getNumberOfPages();

}

// =====================================
// Set PDF Properties
// =====================================

function setPDFProperties(doc) {

    if (!doc) {

        return;

    }

    doc.setProperties({

        title:

            "Hoyoverse Scrapbook",

        subject:

            "Character Collection",

        author:

            "Hoyoverse Scrapbook",

        creator:

            "Hoyoverse Scrapbook",

        keywords:

            "Hoyoverse, Genshin Impact, Zenless Zone Zero, Scrapbook"

    });

}