// =====================================
// Ripple Effect
// =====================================

// =====================================
// Initialize Ripple on Buttons
// =====================================

function initRipple() {
    document.querySelectorAll('.btn, .collection-button, .pagination-button').forEach(button => {
        // Hapus jika sudah ada
        button.classList.remove('ripple');

        // Tambahkan class
        button.classList.add('ripple');

        // Hapus event listener lama (untuk menghindari duplikasi)
        button.removeEventListener('click', createRipple);
        button.addEventListener('click', createRipple);
    });
}

// =====================================
// Create Ripple Effect
// =====================================

function createRipple(event) {
    const button = event.currentTarget;

    // Hapus ripple sebelumnya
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

    // Hapus setelah animasi selesai
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// =====================================
// Auto-initialize on DOM Ready
// =====================================

document.addEventListener('DOMContentLoaded', () => {
    initRipple();

    // Re-initialize setelah render ulang (untuk pagination, dll)
    const observer = new MutationObserver(() => {
        initRipple();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});