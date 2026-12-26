// =====================================
// PDF Table
// =====================================

// =====================================
// Function for Slicing Teks Sort Width (mm)
// =====================================
function truncateText(doc, text, maxWidth) {
    let textStr = String(text || "-");
    
    // If it texts does fit, directly return
    if (doc.getTextWidth(textStr) <= maxWidth) {
        return textStr;
    }

    // If it texts doesn't fit, slice and addition "..."
    let truncated = textStr;
    while (truncated.length > 0 && doc.getTextWidth(truncated + "...") > maxWidth) {
        truncated = truncated.slice(0, -1);
    }
    
    return truncated + "...";
}

function drawSimpleTable(doc, headers, rows, x, y, colWidths, rowHeight, title) {
    const headerHeight = 14;
    let currentY = y;

    // Header
    doc.setFillColor(106, 168, 255);
    doc.rect(x, currentY, getTotalWidth(colWidths), headerHeight, "F");

    let currentX = x;
    headers.forEach((header, i) => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.5); 
        doc.setTextColor(255, 255, 255);
        const textY = currentY + (headerHeight / 2) + 3; 
        doc.text(header, currentX + 2, textY);
        currentX += colWidths[i];
    });
    currentY += headerHeight;

    // Rows
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const isEven = i % 2 === 0;

        if (currentY + rowHeight > PDF_THEME.page.height - 30) {
            drawPDFFooter(doc);
            addPDFPage(doc);
            drawSectionTitle(doc, title, 18);
            currentY = 18 + 10;

            doc.setFillColor(106, 168, 255);
            doc.rect(x, currentY, getTotalWidth(colWidths), headerHeight, "F");
            let hX = x;
            headers.forEach((header, idx) => {
                doc.setFont("helvetica", "bold");
                doc.setFontSize(8);
                doc.setTextColor(255, 255, 255);
                const textY = currentY + (headerHeight / 2) + 3;
                doc.text(header, hX + 2, textY);
                hX += colWidths[idx];
            });
            currentY += headerHeight;
        }

        const bgColor = isEven ? [248, 249, 252] : [235, 240, 250];
        doc.setFillColor(bgColor[0], bgColor[1], bgColor[2]);
        doc.rect(x, currentY, getTotalWidth(colWidths), rowHeight, "F");

        let cX = x;
        const cellCount = Math.min(row.length, headers.length);
        for (let idx = 0; idx < cellCount; idx++) {
            doc.setFont("helvetica", "normal");
            doc.setFontSize(7.5); 
            doc.setTextColor(40, 40, 60);

            let cellText = String(row[idx] || "-");

            const maxTextWidth = colWidths[idx] - 4; 
            let safeText = truncateText(doc, cellText, maxTextWidth);
            
            const textY = currentY + (rowHeight / 2) + 2.5; 
            doc.text(safeText, cX + 2, textY);
            cX += colWidths[idx];
        }

        currentY += rowHeight;
    }

    return currentY;
}

function getTotalWidth(widths) {
    return widths.reduce((a, b) => a + b, 0);
}

// =====================================
// Draw Genshin Table
// =====================================

async function drawGenshinTable(doc, characters, startY) {
    const margin = PDF_THEME.page.margin || 18;
    const x = margin;

    const colWidths = [10, 28, 20, 16, 26, 16, 54];
    const headers = ["No", "Name", "Element", "Quality", "Region", "Version", "Released"];

    const rows = characters.map((char, index) => {
        const releaseDate = formatFullDate(char.releaseDate) || "Unknown";
        return [
            String(index + 1),
            char.name || "-",
            capitalize(char.element) || "-",
            `${char.quality} Stars` || "-",
            capitalize(char.region) || "-",
            char.version || "-",
            releaseDate
        ];
    });

    return drawSimpleTable(doc, headers, rows, x, startY, colWidths, 13, "Genshin Impact - Collected Characters");
}

// =====================================
// Draw HSR Table
// =====================================

async function drawHSRTable(doc, characters, startY) {
    const margin = PDF_THEME.page.margin || 18;
    const x = margin;

    const colWidths = [10, 28, 18, 22, 14, 28, 12, 42];
    const headers = ["No", "Name", "Combat", "Path", "Rarity", "World", "Version", "Released"];

    const rows = characters.map((char, index) => {
        const releaseDate = formatFullDate(char.releaseDate) || "Unknown";
        return [
            String(index + 1),
            char.name || "-",
            capitalize(char.combatType) || "-",
            capitalize(char.path) || "-",
            char.rarity ? `${char.rarity} Stars` : "-",
            capitalize(char.world) || "-",
            char.version || "-",
            releaseDate
        ];
    });

    return drawSimpleTable(doc, headers, rows, x, startY, colWidths, 13, "Honkai: Star Rail - Collected Characters");
}

// =====================================
// Draw ZZZ Table
// =====================================

async function drawZZZTable(doc, agents, startY) {
    const margin = PDF_THEME.page.margin || 18;
    const x = margin;

    const colWidths = [10, 34, 16, 16, 60, 14, 32];
    const headers = ["No", "Name", "Attribute", "Rank", "Faction", "Version", "Released"];

    const rows = agents.map((agent, index) => {
        const releaseDate = formatFullDate(agent.releaseDate) || "Unknown";

        return [
            String(index + 1),
            agent.name || "-",
            capitalize(agent.attribute) || "-",
            agent.rank ? agent.rank.toUpperCase() + "-Rank" : "-",
            capitalize(agent.faction) || "-",
            agent.version || "-",
            releaseDate
        ];
    });

    return drawSimpleTable(doc, headers, rows, x, startY, colWidths, 13, "Zenless Zone Zero - Collected Agents");
}

// =====================================
// Draw PDF Tables (Main)
// =====================================

async function drawPDFTables(doc) {
    console.log("📊 drawPDFTables: Memulai...");

    if (typeof getCollectedCharacters !== 'function') {
        console.error("❌ getCollectedCharacters tidak ditemukan!");
        addPDFPage(doc);
        drawSectionTitle(doc, "Collected Characters", 18);
        drawCenteredText(doc, "Error: Collection data not available.", 120, 11, "normal", [180, 180, 180]);
        return;
    }

    const characters = await getCollectedCharacters();
    
    if (!characters || characters.length === 0) {
        addPDFPage(doc);
        drawSectionTitle(doc, "Collected Characters", 18);
        drawCenteredText(doc, "No characters collected yet.", 120, 11, "normal", [180, 180, 180]);
        return;
    }

    const genshinChars = characters.filter(c => c.game === "genshin");
    const hsrChars = characters.filter(c => c.game === "hsr");
    const zzzAgents = characters.filter(c => c.game === "zzz");

    if (genshinChars.length > 0) {
        addPDFPage(doc);
        drawSectionTitle(doc, "Genshin Impact - Collected Characters", 18);
        await drawGenshinTable(doc, genshinChars, 18 + 10);
    }

    if (hsrChars.length > 0) {
        addPDFPage(doc);
        drawSectionTitle(doc, "Honkai: Star Rail - Collected Characters", 18);
        await drawHSRTable(doc, hsrChars, 18 + 10);
    }

    if (zzzAgents.length > 0) {
        addPDFPage(doc);
        drawSectionTitle(doc, "Zenless Zone Zero - Collected Agents", 18);
        await drawZZZTable(doc, zzzAgents, 18 + 10);
    }

    console.log("✅ drawPDFTables selesai!");
}

window.drawPDFTables = drawPDFTables;