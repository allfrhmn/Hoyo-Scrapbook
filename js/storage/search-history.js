// =====================================
// Search History
// =====================================

const SEARCH_HISTORY_KEY = 'hoyoSearchHistory';
const MAX_HISTORY = 10;

// =====================================
// Get Search History
// =====================================

function getSearchHistory() {
    try {
        const data = localStorage.getItem(SEARCH_HISTORY_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

// =====================================
// Add Search to History
// =====================================

function addSearchHistory(query) {
    if (!query || query.trim().length < 2) return;

    const history = getSearchHistory();
    const normalized = query.trim().toLowerCase();

    // Hapus jika sudah ada
    const filtered = history.filter(item => item.toLowerCase() !== normalized);

    // Tambah di depan
    filtered.unshift(query.trim());

    // Batasi jumlah
    if (filtered.length > MAX_HISTORY) {
        filtered.length = MAX_HISTORY;
    }

    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(filtered));
}

// =====================================
// Clear Search History
// =====================================

function clearSearchHistory() {
    localStorage.removeItem(SEARCH_HISTORY_KEY);
}

// =====================================
// Render Search History (di bawah input)
// =====================================

function renderSearchHistory(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const history = getSearchHistory();
    if (history.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = `
        <div class="search-history">
            <div class="search-history-header">
                <span class="search-history-label">Recent Searches</span>
                <button class="search-history-clear" onclick="clearSearchHistory(); renderSearchHistory('${containerId}');">Clear All</button>
            </div>
            <div class="search-history-list">
                ${history.map(item => `
                    <button class="search-history-item" onclick="document.getElementById('searchInput').value='${item}'; document.getElementById('searchInput').dispatchEvent(new Event('input')); renderSearchHistory('${containerId}');">
                        ⌕ ${item}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

// =====================================
// Search History Global
// =====================================

window.getSearchHistory = getSearchHistory;
window.addSearchHistory = addSearchHistory;
window.clearSearchHistory = clearSearchHistory;
window.renderSearchHistory = renderSearchHistory;