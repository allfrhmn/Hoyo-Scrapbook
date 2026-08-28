// =====================================
// Confetti 🎊
// =====================================

// =====================================
// Simple Confetti
// =====================================

function fireConfetti() {
    const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bff', '#ff9f43'];

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.cssText = `
            position: fixed;
            z-index: 99999;
            pointer-events: none;
            width: ${Math.random() * 10 + 4}px;
            height: ${Math.random() * 10 + 4}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
            left: ${Math.random() * 100}vw;
            top: -20px;
            animation: confettiFall ${Math.random() * 2 + 2}s linear forwards;
            animation-delay: ${Math.random() * 0.5}s;
            transform: rotate(${Math.random() * 360}deg);
        `;

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }
}

// =====================================
// Add Confetti CSS
// =====================================

function injectConfettiCSS() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes confettiFall {
            0% {
                transform: translateY(0) rotate(0deg) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(110vh) rotate(720deg) scale(0.5);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// =====================================
// Check Completion & Fire Confetti
// =====================================

async function checkCompletionAndConfetti() {
    const statistics = await getCollectionStatistics();
    if (statistics.completion >= 100) {
        fireConfetti();
        // Tampilkan toast special
        setTimeout(() => {
            toastSuccess('🎊 Collection 100% Complete! You\'re a true collector!');
        }, 500);
        // Tambahan confetti lagi
        setTimeout(fireConfetti, 1500);
    }
}

// =====================================
// Initialize
// =====================================

injectConfettiCSS();

// =====================================
// Confetti Global
// =====================================

window.fireConfetti = fireConfetti;
window.checkCompletionAndConfetti = checkCompletionAndConfetti;