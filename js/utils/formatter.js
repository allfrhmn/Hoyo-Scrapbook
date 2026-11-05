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
// Format Date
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

// =====================================
// Format Time Ago
// =====================================

function formatTimeAgo(dateString) {
    if (!dateString) return "Unknown";

    const now = new Date();
    const then = new Date(dateString);
    const diff = now - then;

    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));

    let parts = [];
    if (years > 0) parts.push(`${years} year${years > 1 ? 's' : ''}`);
    if (months > 0) parts.push(`${months} month${months > 1 ? 's' : ''}`);
    if (days > 0) parts.push(`${days} day${days > 1 ? 's' : ''}`);

    if (parts.length === 0) return "Today";

    return parts.join(', ');
}

// =====================================
// Format Full Date (Month DD, YYYY)
// =====================================

function formatFullDate(dateString) {
    if (!dateString) return "Unknown";

    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}