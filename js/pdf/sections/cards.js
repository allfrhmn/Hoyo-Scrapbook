// =====================================
// PDF Draw Character
// =====================================

// =====================================
// Draw Character Info
// =====================================

function drawCharacterInfo(

    doc,

    character,

    x,

    y,

    width

) {

    const centerX =
        x + (width / 2);

    // =====================================
    // Name
    // =====================================

    drawPDFText(

        doc,

        clampText(
            character.name,
            16
        ),

        centerX,

        y,

        {

            size:
                PDF_THEME.typography.cardName,

            style:
                "bold",

            color:
                PDF_THEME.colors.white,

            align:
                "center"

        }

    );

    // =====================================
    // Game
    // =====================================

    drawPDFText(

        doc,

        character.game === "genshin"

            ? "Genshin Impact"

            : "Zenless Zone Zero",

        centerX,

        y + 6,

        {

            size:
                PDF_THEME.typography.cardMeta,

            style:
                "normal",

            color:
                PDF_THEME.colors.muted,

            align:
                "center"

        }

    );

    // =====================================
    // Element / Attribute
    // =====================================

    const element =

        character.game === "genshin"

            ? character.element

            : character.attribute;

    drawPDFText(

        doc,

        capitalize(
            safeText(
                element,
                "-"
            )
        ),

        centerX,

        y + 11,

        {

            size:
                PDF_THEME.typography.cardMeta,

            style:
                "normal",

            color:
                PDF_THEME.colors.muted,

            align:
                "center"

        }

    );

}

// =====================================
// Draw Character Badge
// =====================================

function drawCharacterBadge(

    doc,

    character,

    x,

    y,

    width

) {

    const badgeWidth =
        PDF_THEME.badge.width;

    const badgeHeight =
        PDF_THEME.badge.height;

    const badgeX =
        x + (width - badgeWidth) / 2;

    let text = "-";

    // =====================================
    // Genshin
    // =====================================

    if (

        character.game === "genshin"

    ) {

        const quality =
            Number(character.quality);

        if (quality === 5) {

            text = "5-Star";

        }

        else if (quality === 4) {

            text = "4-Star";

        }

        else {

            text =
                `${safeText(
                    character.quality,
                    "-"
                )}-Star`;

        }

    }

    // =====================================
    // Zenless Zone Zero
    // =====================================

    else {

        text =
            safeText(

                character.rank,

                "-"

            ).toUpperCase();

    }

    drawBadge(

        doc,

        text,

        badgeX,

        y,

        badgeWidth,

        badgeHeight

    );

}

// =====================================
// Draw Character Portrait
// =====================================

async function drawCharacterPortrait(

    doc,

    character,

    x,

    y

) {

    const image =
        await loadCharacterPortrait(

            character

        );

    if (!image) {

        return;

    }

    const portrait =
        PDF_THEME.card.portrait;

    const portraitX =
        x +

        (

            PDF_THEME.card.width -

            portrait.width

        ) / 2;

    const portraitY =
        y +

        portrait.y;

    drawPDFImage(

        doc,

        image,

        portraitX,

        portraitY,

        portrait.width,

        portrait.height

    );

}

// =====================================
// Draw Character Card
// =====================================

async function drawCharacterCard(

    doc,

    character,

    x,

    y

) {

    const card =
        PDF_THEME.card;

    // =====================================
    // Card
    // =====================================

    drawRoundedCard(

        doc,

        x,

        y,

        card.width,

        card.height

    );

    // =====================================
    // Portrait
    // =====================================

    await drawCharacterPortrait(

        doc,

        character,

        x,

        y

    );

    // =====================================
    // Divider
    // =====================================

    drawCardDivider(

        doc,

        x,

        y + card.dividerY,

        card.width

    );

    // =====================================
    // Badge
    // =====================================

    drawCharacterBadge(

        doc,

        character,

        x,

        y + card.badgeY,

        card.width

    );

    // =====================================
    // Character Info
    // =====================================

    drawCharacterInfo(

        doc,

        character,

        x,

        y + card.nameY,

        card.width

    );

}

// =====================================
// Draw PDF Cards
// =====================================

async function drawPDFCards(doc) {

    const characters =
        await getCollectedCharacters();

    if (

        !characters ||

        characters.length === 0

    ) {

        return;

    }

    // =====================================
    // New Section Page
    // =====================================

    addPDFPage(doc);

    drawSectionTitle(

        doc,

        "Collected Characters",

        18

    );

    // =====================================
    // Layout
    // =====================================

    const state =
        createCardLayoutState();

    // =====================================
    // Draw Characters
    // =====================================

    for (

        let index = 0;

        index < characters.length;

        index++

    ) {

        state.index = index;

        const position =
            getNextCardPosition(

                state

            );

        // =====================================
        // New Page
        // =====================================

        if (

            position.newPage

        ) {

            drawPDFFooter(

                doc

            );

            addPDFPage(doc);

            drawSectionTitle(

                doc,

                "Collected Characters",

                18

            );

        }

        // =====================================
        // Card
        // =====================================

        await drawCharacterCard(

            doc,

            characters[index],

            position.x,

            position.y

        );

        // =====================================
        // Update Layout
        // =====================================

        updateCardLayoutState(

            state,

            position

        );

    }

}