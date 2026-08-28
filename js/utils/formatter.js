// =====================================
// Format Quality
// =====================================

function formatQuality(quality) {
    return "⭐".repeat(quality);
}

// =====================================
// Format Birthday
// =====================================

function formatBirthday(date) {
    if (!date) return "Unknown";

    const birthday = new Date(date);
    return birthday.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long"
    });
}

// =====================================
// Format Date (BARU)
// =====================================

function formatDate(dateString) {
    if (!dateString) return "Unknown";

    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}