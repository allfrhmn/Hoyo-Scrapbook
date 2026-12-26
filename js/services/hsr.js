// =====================================
// HSR Service
// =====================================

async function getHSRCharacters() {

    try {

        const response = await fetch(DATA.hsr);

        if (!response.ok) {

            throw new Error("Failed to load HSR data.");

        }

        return await response.json();

    }

    catch (error) {

        console.error(error);

        return [];

    }

}