// =====================================
// PDF Draw Character - FINAL CLEAN
// =====================================

// =====================================
// Draw Character Info
// =====================================

function drawCharacterInfo(doc, character, x, y, width) {

    const centerX = x + (width / 2);

    // =====================================
    // Name
    // =====================================

    drawPDFText(
        doc,
        clampText(character.name, 25),
        centerX,
        y,
        {
            size: PDF_THEME.typography.cardName,
            style: "bold",
            color: PDF_THEME.colors.white,
            align: "center"
        }
    );

    // =====================================
    // Game
    // =====================================

    const gameColor = character.game === "genshin" 
        ? PDF_THEME.colors.gold 
        : PDF_THEME.colors.cyan;

    drawPDFText(
        doc,
        character.game === "genshin" ? "Genshin Impact" : "Zenless Zone Zero",
        centerX,
        y + 7,
        {
            size: PDF_THEME.typography.cardGame,
            style: "bold",
            color: gameColor,
            align: "center"
        }
    );

    // =====================================
    // Element / Attribute
    // =====================================

    const element = character.game === "genshin" ? character.element : character.attribute;

    drawPDFText(
        doc,
        capitalize(safeText(element, "-")),
        centerX,
        y + 13,
        {
            size: PDF_THEME.typography.cardMeta,
            style: "normal",
            color: PDF_THEME.colors.muted,
            align: "center"
        }
    );

    // =====================================
    // Region / Faction (TANPA EMOJI)
    // =====================================

    const regionText = character.game === "genshin" 
        ? capitalize(safeText(character.region, ""))
        : capitalize(safeText(character.faction, ""));

    if (regionText) {
        drawPDFText(
            doc,
            regionText,
            centerX,
            y + 19,
            {
                size: PDF_THEME.typography.cardRegion,
                style: "normal",
                color: PDF_THEME.colors.textSecondary,
                align: "center"
            }
        );
    }

}

// =====================================
// Draw Character Badge
// =====================================

function drawCharacterBadge(doc, character, x, y, width) {

    const badgeWidth = PDF_THEME.badge.width;
    const badgeHeight = PDF_THEME.badge.height;
    const badgeX = x + (width - badgeWidth) / 2;

    let text = "";
    let bgColor = PDF_THEME.colors.primary;

    // =====================================
    // Genshin Impact - Quality
    // =====================================

    if (character.game === "genshin") {

        const quality = Number(character.quality);

        if (quality === 5) {
            text = "5-STAR";
            bgColor = PDF_THEME.colors.gold;
        } else if (quality === 4) {
            text = "4-STAR";
            bgColor = [180, 150, 220];
        } else {
            text = `${safeText(character.quality, "-")}-STAR`;
            bgColor = [150, 150, 180];
        }

    } else {

        // =====================================
        // Zenless Zone Zero - Rank
        // =====================================

        const rank = safeText(character.rank, "-").toUpperCase();

        if (rank === "S") {
            text = "S-RANK";
            bgColor = PDF_THEME.colors.cyan;
        } else if (rank === "A") {
            text = "A-RANK";
            bgColor = [180, 150, 220];
        } else {
            text = rank + "-RANK";
            bgColor = [150, 150, 180];
        }

    }

    // =====================================
    // Draw Badge
    // =====================================

    doc.setFillColor(bgColor[0], bgColor[1], bgColor[2]);
    doc.roundedRect(
        badgeX,
        y,
        badgeWidth,
        badgeHeight,
        PDF_THEME.badge.radius,
        PDF_THEME.badge.radius,
        "F"
    );

    doc.setFont("helvetica", "bold");
    doc.setFontSize(PDF_THEME.badge.fontSize);
    doc.setTextColor(
        PDF_THEME.colors.secondary[0],
        PDF_THEME.colors.secondary[1],
        PDF_THEME.colors.secondary[2]
    );
    doc.text(
        text,
        badgeX + badgeWidth / 2,
        y + badgeHeight - 2.5,
        { align: "center" }
    );

}

// =====================================
// Draw Character Portrait
// =====================================

async function drawCharacterPortrait(doc, character, x, y) {

    const portrait = PDF_THEME.card.portrait;
    const cardWidth = PDF_THEME.card.width;

    const portraitX = x + (cardWidth - portrait.width) / 2;
    const portraitY = y + portrait.y;

    try {

        const image = await loadCharacterPortrait(character);

        if (image) {

            drawPDFImage(
                doc,
                image,
                portraitX,
                portraitY,
                portrait.width,
                portrait.height
            );
            return;

        }

    } catch (error) {

        console.warn(`Gambar tidak ditemukan untuk: ${character.name}`);

    }

    // =====================================
    // FALLBACK: Placeholder
    // =====================================

    doc.setFillColor(50, 60, 90);
    doc.roundedRect(
        portraitX,
        portraitY,
        portrait.width,
        portrait.height,
        3,
        3,
        "F"
    );

    doc.setDrawColor(80, 90, 120);
    doc.setLineWidth(0.3);
    doc.roundedRect(
        portraitX + 2,
        portraitY + 2,
        portrait.width - 4,
        portrait.height - 4,
        2,
        2,
        "S"
    );

    const initial = character.name ? character.name.charAt(0).toUpperCase() : "?";
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(200, 200, 220);
    doc.text(
        initial,
        portraitX + portrait.width / 2,
        portraitY + portrait.height / 2 + 7,
        { align: "center" }
    );

}

// =====================================
// Draw Character Card
// =====================================

async function drawCharacterCard(doc, character, x, y) {

    const card = PDF_THEME.card;

    // =====================================
    // Shadow
    // =====================================

    doc.setFillColor(0, 0, 0, 0.08);
    doc.roundedRect(
        x + 1.5,
        y + 1.5,
        card.width,
        card.height,
        card.radius,
        card.radius,
        "F"
    );

    // =====================================
    // Card Background
    // =====================================

    const bgColor = character.game === "genshin"
        ? PDF_THEME.colors.genshinBg
        : PDF_THEME.colors.zzzBg;

    doc.setFillColor(bgColor[0], bgColor[1], bgColor[2]);
    doc.roundedRect(
        x,
        y,
        card.width,
        card.height,
        card.radius,
        card.radius,
        "F"
    );

    // =====================================
    // Border - Warna sesuai game
    // =====================================

    const borderColor = character.game === "genshin"
        ? PDF_THEME.colors.gold
        : PDF_THEME.colors.cyan;

    doc.setDrawColor(borderColor[0], borderColor[1], borderColor[2]);
    doc.setLineWidth(0.4);
    doc.roundedRect(
        x,
        y,
        card.width,
        card.height,
        card.radius,
        card.radius,
        "S"
    );

    // =====================================
    // Portrait
    // =====================================

    await drawCharacterPortrait(doc, character, x, y);

    // =====================================
    // Divider
    // =====================================

    drawCardDivider(doc, x, y + card.dividerY, card.width);

    // =====================================
    // Badge
    // =====================================

    drawCharacterBadge(doc, character, x, y + card.badgeY, card.width);

    // =====================================
    // Character Info
    // =====================================

    drawCharacterInfo(doc, character, x, y + card.nameY, card.width);

}

// =====================================
// Draw PDF Cards
// =====================================

async function drawPDFCards(doc) {

    console.log("🔍 drawPDFCards: Memulai...");

    const characters = await getCollectedCharacters();

    console.log("📊 Jumlah karakter terkoleksi:", characters?.length || 0);

    if (!characters || characters.length === 0) {

        addPDFPage(doc);
        drawSectionTitle(doc, "Collected Characters", 18);

        drawCenteredText(
            doc,
            "No characters collected yet.",
            120,
            PDF_THEME.typography.body,
            "normal",
            PDF_THEME.colors.textSecondary
        );

        drawCenteredText(
            doc,
            "Start collecting from Genshin Impact or Zenless Zone Zero pages.",
            140,
            PDF_THEME.typography.small,
            "normal",
            PDF_THEME.colors.textSecondary
        );

        return;

    }

    addPDFPage(doc);
    drawSectionTitle(doc, "Collected Characters", 18);

    const state = createCardLayoutState();

    for (let index = 0; index < characters.length; index++) {

        state.index = index;
        const position = getNextCardPosition(state);

        if (position.newPage) {
            drawPDFFooter(doc);
            addPDFPage(doc);
            drawSectionTitle(doc, "Collected Characters", 18);
        }

        await drawCharacterCard(doc, characters[index], position.x, position.y);
        updateCardLayoutState(state, position);

    }

    console.log("✅ drawPDFCards selesai!");

}