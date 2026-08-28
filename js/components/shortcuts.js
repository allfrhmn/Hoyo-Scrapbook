// =====================================
// Keyboard Shortcuts
// =====================================

// =====================================
// Shortcut Mapping
// =====================================

const SHORTCUTS = {
    '1': 'index.html',
    '2': 'genshin.html',
    '3': 'zzz.html',
    '4': 'collection.html'
};

// =====================================
// Initialize Keyboard Shortcuts
// =====================================

function initShortcuts() {
    document.addEventListener('keydown', (event) => {
        // Ctrl + Number
        if (event.ctrlKey && !event.metaKey) {
            const key = event.key;
            const target = SHORTCUTS[key];

            if (target) {
                event.preventDefault();

                // Jika sudah di halaman tersebut, refresh
                const currentPage = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';
                if (target === currentPage) {
                    window.location.reload();
                } else {
                    window.location.href = target;
                }
            }
        }

        // Escape - Close modal/popup jika ada
        if (event.key === 'Escape') {
            // Close mobile menu jika terbuka
            const navMenu = document.getElementById('navbarNavigation');
            const hamburger = document.getElementById('hamburgerToggle');
            if (navMenu && navMenu.classList.contains('is-open')) {
                navMenu.classList.remove('is-open');
                if (hamburger) {
                    hamburger.classList.remove('is-active');
                    hamburger.setAttribute('aria-expanded', 'false');
                }
            }
        }

        // / (slash) - Focus search
        if (event.key === '/' && !event.ctrlKey && !event.metaKey) {
            const searchInput = document.getElementById('searchInput');
            if (searchInput && document.activeElement !== searchInput) {
                event.preventDefault();
                searchInput.focus();
                searchInput.select();
            }
        }
    });
}

// =====================================
// Show Shortcuts Info (Opsional)
// =====================================

function showShortcutsHelp() {
    console.log('📖 Keyboard Shortcuts:');
    console.log('  Ctrl+1 → Home');
    console.log('  Ctrl+2 → Genshin Impact');
    console.log('  Ctrl+3 → Zenless Zone Zero');
    console.log('  Ctrl+4 → Collection');
    console.log('  / → Focus Search');
    console.log('  Esc → Close menu');
}

// =====================================
// Auto-initialize
// =====================================

document.addEventListener('DOMContentLoaded', () => {
    initShortcuts();

    // Tampilkan help di console
    console.log('%c🎮 Keyboard Shortcuts Active!', 'font-size:14px;font-weight:bold;');
    console.log('  Ctrl+1 → Home');
    console.log('  Ctrl+2 → Genshin Impact');
    console.log('  Ctrl+3 → Zenless Zone Zero');
    console.log('  Ctrl+4 → Collection');
    console.log('  / → Focus Search');
    console.log('  Esc → Close menu');
});