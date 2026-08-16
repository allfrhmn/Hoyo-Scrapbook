// =====================================
// PDF Helper Utilities
// =====================================

// =====================================
// Safe Text
// =====================================

function safeText(

    value,

    fallback = "-"

) {

    if (

        value === null ||

        value === undefined ||

        value === ""

    ) {

        return fallback;

    }

    return String(value);

}

// =====================================
// Clamp Text
// =====================================

function clampText(

    text,

    maxLength = 20

) {

    const value =

        safeText(text);

    if (

        value.length <= maxLength

    ) {

        return value;

    }

    return (

        value.slice(

            0,

            maxLength - 3

        ) +

        "..."

    );

}

// =====================================
// Set Text Style
// =====================================

function setPDFTextStyle(

    doc,

    size,

    style,

    color

) {

    doc.setFont(

        "helvetica",

        style

    );

    doc.setFontSize(

        size

    );

    doc.setTextColor(

        color[0],

        color[1],

        color[2]

    );

}

// =====================================
// Draw Text
// =====================================

function drawPDFText(

    doc,

    text,

    x,

    y,

    options = {}

) {

    const {

        size = PDF_THEME.typography.body,

        style = "normal",

        color = PDF_THEME.colors.darkText,

        align = "left"

    } = options;

    setPDFTextStyle(

        doc,

        size,

        style,

        color

    );

    doc.text(

        safeText(text),

        x,

        y,

        {

            align

        }

    );

}

// =====================================
// Draw Centered Text
// =====================================

function drawCenteredText(

    doc,

    text,

    y,

    size = PDF_THEME.typography.body,

    style = "normal",

    color = PDF_THEME.colors.darkText

) {

    drawPDFText(

        doc,

        text,

        PDF_THEME.page.width / 2,

        y,

        {

            size,

            style,

            color,

            align: "center"

        }

    );

}

// =====================================
// Draw Divider
// =====================================

function drawDivider(

    doc,

    y,

    color = PDF_THEME.colors.primary

) {

    doc.setDrawColor(

        color[0],

        color[1],

        color[2]

    );

    doc.setLineWidth(

        PDF_THEME.divider.thickness

    );

    doc.line(

        PDF_THEME.page.margin,

        y,

        PDF_THEME.page.width -

        PDF_THEME.page.margin,

        y

    );

}

// =====================================
// Draw Card Divider
// =====================================

function drawCardDivider(

    doc,

    x,

    y,

    width,

    color = PDF_THEME.colors.border

) {

    doc.setDrawColor(

        color[0],

        color[1],

        color[2]

    );

    doc.setLineWidth(

        0.2

    );

    doc.line(

        x + 5,

        y,

        x + width - 5,

        y

    );

}

// =====================================
// Draw Section Title
// =====================================

function drawSectionTitle(

    doc,

    title,

    y

) {

    drawPDFText(

        doc,

        title,

        PDF_THEME.page.margin,

        y,

        {

            size:

                PDF_THEME.typography.heading,

            style: "bold",

            color:

                PDF_THEME.colors.primary

        }

    );

    drawDivider(

        doc,

        y + 4

    );

}

// =====================================
// Draw Rounded Card
// =====================================

function drawRoundedCard(

    doc,

    x,

    y,

    width,

    height

) {

    doc.setFillColor(

        PDF_THEME.colors.secondary[0],

        PDF_THEME.colors.secondary[1],

        PDF_THEME.colors.secondary[2]

    );

    doc.setDrawColor(

        PDF_THEME.colors.border[0],

        PDF_THEME.colors.border[1],

        PDF_THEME.colors.border[2]

    );

    doc.setLineWidth(

        0.3

    );

    doc.roundedRect(

        x,

        y,

        width,

        height,

        PDF_THEME.card.radius,

        PDF_THEME.card.radius,

        "FD"

    );

}

// =====================================
// Draw Badge
// =====================================

function drawBadge(

    doc,

    text,

    x,

    y,

    width = PDF_THEME.badge.width,

    height = PDF_THEME.badge.height

) {

    doc.setFillColor(

        PDF_THEME.colors.primary[0],

        PDF_THEME.colors.primary[1],

        PDF_THEME.colors.primary[2]

    );

    doc.roundedRect(

        x,

        y,

        width,

        height,

        PDF_THEME.badge.radius,

        PDF_THEME.badge.radius,

        "F"

    );

    drawPDFText(

        doc,

        text,

        x + width / 2,

        y + height - 1.5,

        {

            size:

                PDF_THEME.badge.fontSize,

            style: "bold",

            color:

                PDF_THEME.colors.black,

            align: "center"

        }

    );

}

// =====================================
// Draw Label + Value
// =====================================

function drawLabelValue(

    doc,
    label,
    value,
    x,
    y,
    options = {}

) {

    const {

        labelColor =
            PDF_THEME.colors.primary,

        valueColor =
            PDF_THEME.colors.darkText,

        labelSize =
            PDF_THEME.typography.small,

        valueSize =
            PDF_THEME.typography.body,

        valueOffset = 5

    } = options;

    doc.setFont(
        "helvetica",
        "bold"
    );

    doc.setFontSize(
        labelSize
    );

    doc.setTextColor(
        ...labelColor
    );

    doc.text(
        safeText(label),
        x,
        y
    );

    doc.setFont(
        "helvetica",
        "normal"
    );

    doc.setFontSize(
        valueSize
    );

    doc.setTextColor(
        ...valueColor
    );

    doc.text(
        safeText(value),
        x,
        y + valueOffset
    );

}
    
// =====================================
// Draw Footer Line
// =====================================

function drawFooterLine(

    doc

) {

    doc.setDrawColor(

        PDF_THEME.colors.border[0],

        PDF_THEME.colors.border[1],

        PDF_THEME.colors.border[2]

    );

    doc.setLineWidth(

        PDF_THEME.divider.thickness

    );

    doc.line(

        PDF_THEME.page.margin,

        PDF_THEME.footer.lineY,

        PDF_THEME.page.width -

        PDF_THEME.page.margin,

        PDF_THEME.footer.lineY

    );

}

// =====================================
// Format Date
// =====================================

function formatPDFDate(

    date = new Date()

) {

    return date

        .toISOString()

        .slice(

            0,

            10

        );

}

// =====================================
// Format Owner
// =====================================

function formatOwnerName(

    owner

) {

    const value =

        safeText(

            owner,

            "Collection"

        );

    return value

        .trim()

        .replace(

            /\s+/g,

            "-"

        );
}        

// =====================================
// Reset Graphics State
// =====================================

function resetPDFState(

    doc

) {

    doc.setFont(

        "helvetica",

        "normal"

    );

    doc.setFontSize(

        PDF_THEME.typography.body

    );

    doc.setTextColor(

        PDF_THEME.colors.darkText[0],

        PDF_THEME.colors.darkText[1],

        PDF_THEME.colors.darkText[2]

    );

    doc.setDrawColor(

        PDF_THEME.colors.border[0],

        PDF_THEME.colors.border[1],

        PDF_THEME.colors.border[2]

    );

    doc.setLineWidth(

        0.2

    );

}

// =====================================
// Draw Progress Bar
// =====================================

function drawProgressBar(

    doc,

    percentage,

    x,

    y,

    width = PDF_THEME.page.contentWidth,

    height = 6

) {

    const value = Math.max(
        0,
        Math.min(
            100,
            Number(percentage) || 0
        )
    );

    // =====================================
    // Background
    // =====================================

    doc.setFillColor(
        PDF_THEME.colors.border[0],
        PDF_THEME.colors.border[1],
        PDF_THEME.colors.border[2]
    );

    doc.roundedRect(
        x,
        y,
        width,
        height,
        2,
        2,
        "F"
    );

    // =====================================
    // Progress
    // =====================================

    if (value <= 0) {

        return;

    }

    const progressWidth =
        width * (value / 100);

    doc.setFillColor(
        PDF_THEME.colors.primary[0],
        PDF_THEME.colors.primary[1],
        PDF_THEME.colors.primary[2]
    );

    doc.roundedRect(
        x,
        y,
        progressWidth,
        height,
        2,
        2,
        "F"
    );

}