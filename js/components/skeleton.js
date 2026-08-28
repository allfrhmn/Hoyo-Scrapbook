// =====================================
// Skeleton Loading Component
// =====================================

// =====================================
// Render Skeleton Grid
// =====================================

function renderSkeletonGrid(containerId, count = 12) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.warn(`Skeleton: Container #${containerId} not found.`);
        return;
    }

    const skeletonHTML = Array.from({ length: count }, () => `
        <div class="skeleton skeleton-card">
            <div class="skeleton-image"></div>
            <div class="skeleton-body">
                <div class="skeleton-text skeleton-text-lg"></div>
                <div class="skeleton-text"></div>
                <div class="skeleton-text skeleton-text-sm"></div>
                <div class="skeleton-text" style="width:40%;"></div>
            </div>
        </div>
    `).join("");

    container.innerHTML = `<div class="skeleton-grid">${skeletonHTML}</div>`;
}

// =====================================
// Render Skeleton Cards (untuk detail page)
// =====================================

function renderSkeletonCards(containerId, count = 2, height = 400) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.warn(`Skeleton: Container #${containerId} not found.`);
        return;
    }

    const skeletonHTML = Array.from({ length: count }, () => `
        <div class="skeleton" style="height:${height}px;border-radius:var(--radius-lg);"></div>
    `).join("");

    container.innerHTML = skeletonHTML;
}