// =====================================
// Staggered Animation
// =====================================

// =====================================
// Apply Staggered Animation to Grid Cards
// =====================================

function applyStaggeredAnimation(containerId, delay = 0.05) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const cards = container.querySelectorAll('.character-card, .agent-card, .collection-card, .preview-card');

    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * delay * 1000);
    });
}

// =====================================
// Apply Staggered Animation to Any Elements
// =====================================

function applyStaggered(selector, delay = 0.05, container = document) {
    const elements = container.querySelectorAll(selector);

    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';

        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * delay * 1000);
    });
}

// =====================================
// Animations Global
// =====================================

window.applyStaggeredAnimation = applyStaggeredAnimation;
window.applyStaggered = applyStaggered;