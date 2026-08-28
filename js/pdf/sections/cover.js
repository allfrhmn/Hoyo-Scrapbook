// =====================================
// Draw PDF Cover
// =====================================

async function drawPDFCover(doc) {

    // =====================================
    // Data
    // =====================================

    const owner = getOwner();

    const statistics = await getCollectionStatistics();

    const today = formatPDFDate();

    // =====================================
    // Background
    // =====================================

    doc.setFillColor(
        PDF_THEME.colors.secondary[0],
        PDF_THEME.colors.secondary[1],
        PDF_THEME.colors.secondary[2]
    );

    doc.rect(0, 0, PDF_THEME.page.width, PDF_THEME.page.height, "F");

    // =====================================
    // Decorative Elements
    // =====================================

    // Circle 1 - Large di kanan atas
    doc.setFillColor(106, 168, 255, 0.04);
    doc.circle(190, 50, 140, "F");

    // Circle 2 - Medium di kiri bawah
    doc.setFillColor(157, 125, 255, 0.04);
    doc.circle(30, 250, 90, "F");

    // Circle 3 - Small di kanan bawah
    doc.setFillColor(84, 216, 255, 0.03);
    doc.circle(170, 270, 60, "F");

    // Decorative dots
    doc.setFillColor(106, 168, 255, 0.06);
    for (let i = 0; i < 5; i++) {
        doc.circle(20 + (i * 40), 20, 2, "F");
    }

    // =====================================
    // Title
    // =====================================

    drawCenteredText(
        doc,
        "HOYOVERSE",
        PDF_THEME.cover.titleY,
        PDF_THEME.typography.title,
        "bold",
        PDF_THEME.colors.primary
    );

    drawCenteredText(
        doc,
        "SCRAPBOOK",
        PDF_THEME.cover.subtitleY,
        PDF_THEME.typography.subtitle,
        "normal",
        PDF_THEME.colors.white
    );

    // =====================================
    // Owner
    // =====================================

    drawCenteredText(
        doc,
        "COLLECTION OWNER",
        PDF_THEME.cover.ownerLabelY,
        PDF_THEME.typography.small,
        "bold",
        PDF_THEME.colors.primary
    );

    drawCenteredText(
        doc,
        safeText(owner, "Collection"),
        PDF_THEME.cover.ownerValueY,
        PDF_THEME.typography.coverValue,
        "bold",
        PDF_THEME.colors.white
    );

    // =====================================
    // Date
    // =====================================

    drawCenteredText(
        doc,
        "EXPORT DATE",
        PDF_THEME.cover.dateLabelY,
        PDF_THEME.typography.small,
        "bold",
        PDF_THEME.colors.primary
    );

    drawCenteredText(
        doc,
        today,
        PDF_THEME.cover.dateValueY,
        PDF_THEME.typography.body,
        "normal",
        PDF_THEME.colors.white
    );

    // =====================================
    // Divider
    // =====================================

    doc.setDrawColor(
        PDF_THEME.colors.primary[0],
        PDF_THEME.colors.primary[1],
        PDF_THEME.colors.primary[2]
    );

    doc.setLineWidth(PDF_THEME.divider.thickness);

    doc.line(
        PDF_THEME.page.margin,
        PDF_THEME.cover.dividerY,
        PDF_THEME.page.width - PDF_THEME.page.margin,
        PDF_THEME.cover.dividerY
    );

    // =====================================
    // Statistics Title
    // =====================================

    drawCenteredText(
        doc,
        "COLLECTION STATISTICS",
        PDF_THEME.cover.statisticsTitleY,
        PDF_THEME.typography.small,
        "bold",
        PDF_THEME.colors.primary
    );

    // =====================================
    // Statistics - Left Column
    // =====================================

    const statisticsRows = [
        ["Total Database", statistics.totalDatabase],
        ["Collected", statistics.collected],
        ["Missing", statistics.missing],
        ["Completion", `${statistics.completion}%`]
    ];

    let statisticsY = PDF_THEME.cover.statisticsStartY;

    statisticsRows.forEach(([label, value]) => {

        drawLabelValue(
            doc,
            label,
            value,
            PDF_THEME.page.margin,
            statisticsY,
            {
                labelColor: PDF_THEME.colors.primary,
                valueColor: PDF_THEME.colors.white,
                labelSize: PDF_THEME.typography.tiny,
                valueSize: PDF_THEME.typography.body,
                valueOffset: 5
            }
        );

        statisticsY += PDF_THEME.cover.statisticsRowGap;

    });

    // =====================================
    // Statistics - Right Column (Game)
    // =====================================

    drawLabelValue(
        doc,
        "Genshin Impact",
        statistics.totalGenshin,
        110,
        PDF_THEME.cover.statisticsStartY,
        {
            labelColor: PDF_THEME.colors.gold,
            valueColor: PDF_THEME.colors.white,
            labelSize: PDF_THEME.typography.tiny,
            valueSize: PDF_THEME.typography.body
        }
    );

    drawLabelValue(
        doc,
        "Zenless Zone Zero",
        statistics.totalZZZ,
        110,
        PDF_THEME.cover.statisticsStartY + PDF_THEME.cover.statisticsRowGap,
        {
            labelColor: PDF_THEME.colors.cyan,
            valueColor: PDF_THEME.colors.white,
            labelSize: PDF_THEME.typography.tiny,
            valueSize: PDF_THEME.typography.body
        }
    );

    // =====================================
    // Footer Note
    // =====================================

    drawCenteredText(
        doc,
        "Personal Collection • HoYoverse Scrapbook",
        266,
        PDF_THEME.typography.tiny,
        "normal",
        PDF_THEME.colors.textSecondary
    );

}