// =====================================
// Storage Key
// =====================================

const OWNER_KEY =

    "hoyoScrapbookOwner";

// =====================================
// Get Owner
// =====================================

function getOwner() {

    return (

        localStorage.getItem(

            OWNER_KEY

        )?.trim() ||

        ""

    );

}

// =====================================
// Save Owner
// =====================================

function saveOwner(owner) {

    localStorage.setItem(

        OWNER_KEY,

        owner.trim()

    );

}

// =====================================
// Clear Owner
// =====================================

function clearOwner() {

    localStorage.removeItem(

        OWNER_KEY

    );

}