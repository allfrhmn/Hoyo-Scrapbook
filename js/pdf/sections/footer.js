// =====================================
// Draw PDF Footer
// =====================================

function drawPDFFooter(doc) {

    const totalPages =

        doc.getNumberOfPages();

    const today =

        new Date().toLocaleDateString(

            "en-GB",

            {

                day: "2-digit",

                month: "short",

                year: "numeric"

            }

        );

    for (

        let page = 1;

        page <= totalPages;

        page++

    ) {

        doc.setPage(

            page

        );

        // =====================================
        // Divider
        // =====================================

        drawFooterLine(

            doc

        );

        // =====================================
        // Left
        // =====================================

        doc.setFont(

            "helvetica",

            "normal"

        );

        doc.setFontSize(

            PDF_THEME.typography.tiny

        );

        doc.setTextColor(

            ...PDF_THEME.colors.textSecondary

        );

        doc.text(

            APP.name,

            PDF_THEME.page.margin,

            PDF_THEME.page.height -

            7

        );

        // =====================================
        // Center
        // =====================================

        doc.text(

            `Exported • ${today}`,

            PDF_THEME.page.width /

            2,

            PDF_THEME.page.height -

            7,

            {

                align: "center"

            }

        );

        // =====================================
        // Right
        // =====================================

        doc.text(

            `Page ${page} / ${totalPages}`,

            PDF_THEME.page.width -

            PDF_THEME.page.margin,

            PDF_THEME.page.height -

            7,

            {

                align: "right"

            }

        );

    }

}