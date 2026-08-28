// =====================================
// Theme Storage
// =====================================

const THEME_KEY = "hoyoTheme";

// =====================================
// Get Theme
// =====================================

function getTheme() {

    return localStorage.getItem(THEME_KEY) || "light";

}

// =====================================
// Save Theme
// =====================================

function saveTheme(theme) {

    localStorage.setItem(THEME_KEY, theme);

}

// =====================================
// Apply Theme
// =====================================

function applyTheme(theme) {

    if (theme === "dark") {

        document.documentElement.setAttribute("data-theme", "dark");

    } else {

        document.documentElement.removeAttribute("data-theme");

    }

}

// =====================================
// Toggle Theme
// =====================================

function toggleTheme() {

    const current = getTheme();

    const next = current === "dark" ? "light" : "dark";

    applyTheme(next);

    saveTheme(next);

    // Update toggle button icon
    updateThemeToggleIcon(next);

    return next;

}

// =====================================
// Update Toggle Button Icon
// =====================================

function updateThemeToggleIcon(theme) {

    const toggleButton = document.getElementById("themeToggle");

    if (!toggleButton) return;

    toggleButton.textContent = theme === "dark" ? "☀️" : "🌙";

    toggleButton.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
    );

}

// =====================================
// Initialize Theme
// =====================================

function initializeTheme() {

    const theme = getTheme();

    applyTheme(theme);

    updateThemeToggleIcon(theme);

}

// =====================================
// Auto-initialize on DOM Ready
// =====================================

document.addEventListener("DOMContentLoaded", initializeTheme);