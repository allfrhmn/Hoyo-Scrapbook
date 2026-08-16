// =====================================
// Quality
// =====================================

function formatQuality(quality){

    return "⭐".repeat(quality);

}

// =====================================
// Format Birthday
// =====================================

function formatBirthday(date) {

    if (!date) {

        return "Unknown";

    }

    const birthday = new Date(date);

    return birthday.toLocaleDateString(

        "en-GB",

        {

            day: "2-digit",

            month: "long"

        }

    );

}