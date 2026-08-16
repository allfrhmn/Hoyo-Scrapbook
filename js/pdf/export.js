// =====================================
// PDF Export
// =====================================

// =====================================
// Export Collection PDF
// =====================================

async function exportCollectionPDF() {

    try {

        // =====================================
        // Create Document
        // =====================================

        const doc =
            createPDFDocument();

        // =====================================
        // PDF Properties
        // =====================================

        setPDFProperties(doc);

        // =====================================
        // Cover
        // =====================================

        await drawPDFCover(

            doc

        );

        // =====================================
        // Summary
        // =====================================

        addPDFPage(doc);

        await drawPDFSummary(

            doc

        );

        // =====================================
        // Collected Characters
        // =====================================

        await drawPDFCards(

            doc

        );

        // =====================================
        // Final Footer
        // =====================================

        drawPDFFooter(

            doc

        );

        // =====================================
        // Save
        // =====================================

        const owner =

            safeText(

                getOwner(),

                "Collection"

            );

        const safeOwner =

            owner

                .replace(

                    /[^a-zA-Z0-9-_ ]/g,

                    ""

                )

                .trim()

                .replace(

                    /\s+/g,

                    "-"

                );

        const filename =

            safeOwner

                ? `hoyoverse-scrapbook-${safeOwner}.pdf`

                : "hoyoverse-scrapbook.pdf";

        doc.save(

            filename

        );

        console.log(

            "PDF exported successfully."

        );

    }

    catch (error) {

        console.error(

            "Failed to export PDF.",

            error

        );

    }

}