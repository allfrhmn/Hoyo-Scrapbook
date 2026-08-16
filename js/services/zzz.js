// =====================================
// ZZZ Service
// =====================================

async function getZZZAgents() {

    try {

        const response = await fetch(DATA.zzz);

        if (!response.ok) {

            throw new Error("Failed to load ZZZ data.");

        }

        return await response.json();

    }

    catch (error) {

        console.error(error);

        return [];

    }

}