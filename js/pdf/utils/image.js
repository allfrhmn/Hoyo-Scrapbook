// =====================================
// PDF Image Cache
// =====================================

const PDF_IMAGE_CACHE = new Map();

// =====================================
// Load Character Portrait
// =====================================

async function loadCharacterPortrait(character) {

    if (!character) {

        return null;

    }

    let path = "";

    if (

        character.game === "genshin"

    ) {

        path =
            `assets/genshin/characters/portraits/${character.slug}.webp`;

    }

    else if (

        character.game === "zzz"

    ) {

        path =
            `assets/zzz/agents/portraits/${character.slug}.webp`;

    }

    else {

        return null;

    }

    return await loadPDFImage(path);

}

// =====================================
// Load PDF Image
// =====================================

async function loadPDFImage(path) {

    if (!path) {

        return null;

    }

    // =====================================
    // Cache
    // =====================================

    if (

        PDF_IMAGE_CACHE.has(path)

    ) {

        return PDF_IMAGE_CACHE.get(path);

    }

    try {

        // =====================================
        // Fetch
        // =====================================

        const response =

            await fetch(path);

        if (!response.ok) {

            throw new Error(

                `Failed to load image: ${path}`

            );

        }

        const blob =

            await response.blob();

        // =====================================
        // Create Image URL
        // =====================================

        const objectURL =

            URL.createObjectURL(blob);

        try {

            // =====================================
            // Load Image
            // =====================================

            const image =

                await createPDFImage(

                    objectURL

                );

            // =====================================
            // Convert to PNG
            // =====================================

            const png =

                convertImageToPNG(

                    image

                );

            // =====================================
            // Cache
            // =====================================

            PDF_IMAGE_CACHE.set(

                path,

                png

            );

            return png;

        }

        finally {

            URL.revokeObjectURL(

                objectURL

            );

        }

    }

    catch (error) {

        console.warn(

            "PDF image loading failed:",

            error

        );

        return null;

    }

}

// =====================================
// Create HTML Image
// =====================================

function createPDFImage(

    source

) {

    return new Promise(

        (

            resolve,

            reject

        ) => {

            const image =

                new Image();

            image.onload =

                () => {

                    resolve(

                        image

                    );

                };

            image.onerror =

                () => {

                    reject(

                        new Error(

                            "Unable to decode image."

                        )

                    );

                };

            image.src =

                source;

        }

    );

}

// =====================================
// Convert Image to PNG
// =====================================

function convertImageToPNG(

    image

) {

    const width =

        image.naturalWidth ||

        image.width;

    const height =

        image.naturalHeight ||

        image.height;

    if (

        !width ||

        !height

    ) {

        throw new Error(

            "Invalid image dimensions."

        );

    }

    const canvas =

        document.createElement(

            "canvas"

        );

    canvas.width =

        width;

    canvas.height =

        height;

    const context =

        canvas.getContext(

            "2d"

        );

    if (!context) {

        throw new Error(

            "Unable to create canvas context."

        );

    }

    // =====================================
    // Transparent Background
    // =====================================

    context.clearRect(

        0,

        0,

        width,

        height

    );

    // =====================================
    // Draw Image
    // =====================================

    context.drawImage(

        image,

        0,

        0,

        width,

        height

    );

    // =====================================
    // PNG
    // =====================================

    return canvas.toDataURL(

        "image/png"

    );

}

// =====================================
// Draw PDF Image
// =====================================

function drawPDFImage(

    doc,

    image,

    x,

    y,

    width,

    height

) {

    if (!image) {

        return false;

    }

    try {

        doc.addImage(

            image,

            "PNG",

            x,

            y,

            width,

            height,

            undefined,

            "FAST"

        );

        return true;

    }

    catch (error) {

        console.warn(

            "PDF image render failed:",

            error

        );

        return false;

    }

}

// =====================================
// Clear Image Cache
// =====================================

function clearPDFImageCache() {

    PDF_IMAGE_CACHE.clear();

}