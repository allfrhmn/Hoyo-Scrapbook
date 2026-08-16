// =====================================
// Genshin Service
// =====================================

async function getGenshinCharacters() {

    try {

        const response = await fetch(DATA.genshin);

        if (!response.ok) {

            throw new Error("Failed to load Genshin data.");

        }

        return await response.json();

    }

    catch (error) {

        console.error(error);

        return [];

    }

}