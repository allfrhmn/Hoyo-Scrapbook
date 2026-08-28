// =====================================
// Toast Notification System
// =====================================

// =====================================
// Create Toast Container
// =====================================

function createToastContainer() {

    let container = document.getElementById("toastContainer");

    if (!container) {

        container = document.createElement("div");

        container.id = "toastContainer";

        container.className = "toast-container";

        document.body.appendChild(container);

    }

    return container;

}

// =====================================
// Show Toast
// =====================================

function showToast(message, type = "info", duration = 3500) {

    const container = createToastContainer();

    // Create toast element
    const toast = document.createElement("div");

    toast.className = `toast toast-${type}`;

    // Icon mapping
    const icons = {

        success: "✅",

        error: "❌",

        warning: "⚠️",

        info: "ℹ️"

    };

    toast.innerHTML = `

        <span class="toast-icon">${icons[type] || "ℹ️"}</span>

        <span class="toast-message">${message}</span>

        <button class="toast-close" aria-label="Close notification">✕</button>

    `;

    container.appendChild(toast);

    // Close button
    const closeBtn = toast.querySelector(".toast-close");

    closeBtn.addEventListener("click", () => {

        removeToast(toast);

    });

    // Auto remove after duration
    const timeoutId = setTimeout(() => {

        removeToast(toast);

    }, duration);

    // Store timeout for cleanup
    toast.dataset.timeoutId = timeoutId;

    // Pause timer on hover
    toast.addEventListener("mouseenter", () => {

        clearTimeout(parseInt(toast.dataset.timeoutId));

    });

    toast.addEventListener("mouseleave", () => {

        const newTimeout = setTimeout(() => {

            removeToast(toast);

        }, duration);

        toast.dataset.timeoutId = newTimeout;

    });

    return toast;

}

// =====================================
// Remove Toast
// =====================================

function removeToast(toast) {

    if (!toast || toast.classList.contains("toast-hide")) return;

    toast.classList.add("toast-hide");

    // Clear timeout
    if (toast.dataset.timeoutId) {

        clearTimeout(parseInt(toast.dataset.timeoutId));

    }

    // Remove from DOM after animation
    setTimeout(() => {

        if (toast.parentNode) {

            toast.parentNode.removeChild(toast);

        }

    }, 400);

}

// =====================================
// Toast Shortcuts
// =====================================

function toastSuccess(message, duration) {

    return showToast(message, "success", duration);

}

function toastError(message, duration) {

    return showToast(message, "error", duration);

}

function toastWarning(message, duration) {

    return showToast(message, "warning", duration);

}

function toastInfo(message, duration) {

    return showToast(message, "info", duration);

}

// =====================================
// Toast Global
// =====================================

window.toastSuccess = toastSuccess;
window.toastError = toastError;
window.toastWarning = toastWarning;
window.toastInfo = toastInfo;
window.showToast = showToast;