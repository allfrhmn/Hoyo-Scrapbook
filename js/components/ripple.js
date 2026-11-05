// =====================================
// Ripple Effect
// =====================================

// =====================================
// Initialize Ripple on Buttons
// =====================================

function initRipple() {
    document.querySelectorAll('.btn, .collection-button, .pagination-button').forEach(button => {
        // Delete if available
        button.classList.remove('ripple');

        // Add class
        button.classList.add('ripple');

        // Delete old event listener (to avoid duplication)
        button.removeEventListener('click', createRipple);
        button.addEventListener('click', createRipple);
    });
}

// =====================================
// Create Ripple Effect
// =====================================

function createRipple(event) {
    const button = event.currentTarget;

    // Delete previous ripple
    const oldRipple = button.querySelector('.ripple-effect');
    if (oldRipple) {
        oldRipple.remove();
    }

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    button.appendChild(ripple);

    // Delete next finished animation
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// =====================================
// Auto-initialize on DOM Ready
// =====================================

document.addEventListener('DOMContentLoaded', () => {
    initRipple();

    // Re-initialize after loop render ulang (for pagination, etc)
    const observer = new MutationObserver(() => {
        initRipple();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});