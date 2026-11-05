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

        const doc = createPDFDocument();

        // =====================================
        // PDF Properties
        // =====================================

        setPDFProperties(doc);

        // =====================================
        // Cover
        // =====================================

        await drawPDFCover(doc);

        // =====================================
        // Summary
        // =====================================

        addPDFPage(doc);

        await drawPDFSummary(doc);

        // =====================================
        // Collected Characters (TABLE)
        // =====================================

        // Check what if drawPDFTables available
        if (typeof drawPDFTables === 'function') {
            await drawPDFTables(doc);
        } else {
            console.error("❌ drawPDFTables not found!");
            // Show error messages
            addPDFPage(doc);
            drawSectionTitle(doc, "Collected Characters", 18);
            drawCenteredText(
                doc,
                "Error: PDF table module not loaded properly.",
                120,
                PDF_THEME.typography.body,
                "normal",
                PDF_THEME.colors.textSecondary
            );
            drawCenteredText(
                doc,
                "Please check that table-cards.js is loaded in the HTML.",
                135,
                PDF_THEME.typography.small,
                "normal",
                PDF_THEME.colors.textSecondary
            );
        }

        // =====================================
        // Final Footer
        // =====================================

        drawPDFFooter(doc);

        // =====================================
        // Save
        // =====================================

        const owner = safeText(getOwner(), "Collection");

        const safeOwner = owner
            .replace(/[^a-zA-Z0-9-_ ]/g, "")
            .trim()
            .replace(/\s+/g, "-");

        const filename = safeOwner
            ? `hoyoverse-scrapbook-${safeOwner}.pdf`
            : "hoyoverse-scrapbook.pdf";

        doc.save(filename);

        console.log("PDF exported successfully.");

        // Toast notification
        if (typeof toastSuccess === "function") {

            toastSuccess("PDF exported successfully! 📄");

        }

    } catch (error) {

        console.error("Failed to export PDF.", error);

        if (typeof toastError === "function") {

            toastError("Failed to export PDF. Please try again.");

        }

    }

}