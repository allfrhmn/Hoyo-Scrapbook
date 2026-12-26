// =====================================
// Draw PDF Summary
// =====================================

async function drawPDFSummary(doc) {

    const statistics = await getCollectionStatistics();

    // =====================================
    // Section Title
    // =====================================

    drawSectionTitle(doc, "Collection Summary", PDF_THEME.summary.titleY);

    // =====================================
    // Main Statistics
    // =====================================

    const mainRows = [
        ["Total Database", statistics.totalDatabase],
        ["Collected", statistics.collected],
        ["Missing", statistics.missing],
        ["Completion", `${statistics.completion}%`]
    ];

    let y = PDF_THEME.summary.startY;

    mainRows.forEach(([label, value]) => {
        drawLabelValue(
            doc,
            label,
            value,
            PDF_THEME.page.margin,
            y,
            {
                labelColor: PDF_THEME.colors.primary,
                valueColor: PDF_THEME.colors.darkText,
                labelSize: PDF_THEME.typography.small,
                valueSize: PDF_THEME.typography.body,
                valueOffset: 5
            }
        );
        y += PDF_THEME.summary.rowGap;
    });

    // =====================================
    // Game Breakdown
    // =====================================

    const gameX = 110;

    const gameRows = [
        ["Genshin Impact", statistics.totalGenshin],
        ["Honkai: Star Rail", statistics.totalHSR],
        ["Zenless Zone Zero", statistics.totalZZZ]
    ];

    gameRows.forEach(([label, value], index) => {
        drawLabelValue(
            doc,
            label,
            value,
            gameX,
            PDF_THEME.summary.startY + (index * PDF_THEME.summary.rowGap),
            {
                labelColor: PDF_THEME.colors.primary,
                valueColor: PDF_THEME.colors.darkText,
                labelSize: PDF_THEME.typography.small,
                valueSize: PDF_THEME.typography.body
            }
        );
    });

    // =====================================
    // Collection Breakdown
    // =====================================

    const breakdownY = 125;

    drawPDFText(doc, "COLLECTION BREAKDOWN", PDF_THEME.page.margin, breakdownY, {
        size: PDF_THEME.typography.small,
        style: "bold",
        color: PDF_THEME.colors.primary
    });

    const breakdownRows = [
        ["Genshin Collected", statistics.collectedGenshin, PDF_THEME.page.margin],
        ["HSR Collected", statistics.collectedHSR, 110]
    ];

    breakdownRows.forEach(([label, value, x]) => {
        drawLabelValue(
            doc,
            label,
            value,
            x,
            breakdownY + 10,
            {
                labelColor: PDF_THEME.colors.primary,
                valueColor: PDF_THEME.colors.darkText,
                labelSize: PDF_THEME.typography.tiny,
                valueSize: PDF_THEME.typography.body
            }
        );
    });

    // ZZZ Collected di baris berikutnya (kiri)
    drawLabelValue(
        doc,
        "ZZZ Collected",
        statistics.collectedZZZ,
        PDF_THEME.page.margin,
        breakdownY + 22,
        {
            labelColor: PDF_THEME.colors.primary,
            valueColor: PDF_THEME.colors.darkText,
            labelSize: PDF_THEME.typography.tiny,
            valueSize: PDF_THEME.typography.body
        }
    );

    // =====================================
    // Quality / Rarity
    // =====================================

    const qualityY = 165;

    drawPDFText(doc, "QUALITY / RARITY", PDF_THEME.page.margin, qualityY, {
        size: PDF_THEME.typography.small,
        style: "bold",
        color: PDF_THEME.colors.primary
    });

    drawLabelValue(doc, "5 Stars", statistics.fiveStars, PDF_THEME.page.margin, qualityY + 10, {
        labelColor: PDF_THEME.colors.primary,
        valueColor: PDF_THEME.colors.darkText,
        labelSize: PDF_THEME.typography.tiny,
        valueSize: PDF_THEME.typography.body
    });

    drawLabelValue(doc, "4 Stars", statistics.fourStars, 110, qualityY + 10, {
        labelColor: PDF_THEME.colors.primary,
        valueColor: PDF_THEME.colors.darkText,
        labelSize: PDF_THEME.typography.tiny,
        valueSize: PDF_THEME.typography.body
    });

    // =====================================
    // ZZZ Rank
    // =====================================

    const rankY = 205;

    drawPDFText(doc, "ZENLESS ZONE ZERO RANK", PDF_THEME.page.margin, rankY, {
        size: PDF_THEME.typography.small,
        style: "bold",
        color: PDF_THEME.colors.primary
    });

    drawLabelValue(doc, "Rank S", statistics.rankS, PDF_THEME.page.margin, rankY + 10, {
        labelColor: PDF_THEME.colors.primary,
        valueColor: PDF_THEME.colors.darkText,
        labelSize: PDF_THEME.typography.tiny,
        valueSize: PDF_THEME.typography.body
    });

    drawLabelValue(doc, "Rank A", statistics.rankA, 110, rankY + 10, {
        labelColor: PDF_THEME.colors.primary,
        valueColor: PDF_THEME.colors.darkText,
        labelSize: PDF_THEME.typography.tiny,
        valueSize: PDF_THEME.typography.body
    });

    // =====================================
    // Completion Bar
    // =====================================

    const progressY = PDF_THEME.summary.progressY;

    drawPDFText(doc, `Completion: ${statistics.completion}%`, PDF_THEME.page.margin, progressY, {
        size: PDF_THEME.typography.small,
        style: "bold",
        color: PDF_THEME.colors.darkText
    });

    drawProgressBar(doc, statistics.completion, PDF_THEME.page.margin, progressY + 5);

}