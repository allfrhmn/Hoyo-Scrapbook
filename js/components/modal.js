// =====================================
// Custom Confirmation Modal
// =====================================

// =====================================
// Create Modal Container
// =====================================

function createModalContainer() {
    let container = document.getElementById('modalContainer');
    if (container) return container;

    container = document.createElement('div');
    container.id = 'modalContainer';
    container.className = 'modal-overlay';
    container.innerHTML = `
        <div class="modal-box">
            <span class="modal-icon" id="modalIcon">⚠️</span>
            <h3 class="modal-title" id="modalTitle">Are you sure?</h3>
            <p class="modal-message" id="modalMessage">This action cannot be undone.</p>
            <div class="modal-actions">
                <button class="btn btn-secondary" id="modalCancel">Cancel</button>
                <button class="btn btn-danger" id="modalConfirm">Confirm</button>
            </div>
        </div>
    `;

    document.body.appendChild(container);

    // Close on overlay click
    container.addEventListener('click', (e) => {
        if (e.target === container) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && container.classList.contains('is-active')) {
            closeModal();
        }
    });

    return container;
}

// =====================================
// Show Custom Confirmation
// =====================================

function showConfirm(options = {}) {
    return new Promise((resolve) => {
        const {
            title = 'Are you sure?',
            message = 'This action cannot be undone.',
            icon = '⚠️',
            confirmText = 'Confirm',
            cancelText = 'Cancel',
            confirmType = 'danger' // danger, primary, warning
        } = options;

        const container = createModalContainer();

        // Set content
        document.getElementById('modalIcon').textContent = icon;
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalMessage').textContent = message;

        const confirmBtn = document.getElementById('modalConfirm');
        const cancelBtn = document.getElementById('modalCancel');

        confirmBtn.textContent = confirmText;

        // Set button style
        confirmBtn.className = `btn btn-${confirmType}`;

        cancelBtn.textContent = cancelText;

        // Cleanup function
        const cleanup = () => {
            container.classList.remove('is-active');
            confirmBtn.removeEventListener('click', handleConfirm);
            cancelBtn.removeEventListener('click', handleCancel);
            document.removeEventListener('keydown', handleEscape);
        };

        // Handlers
        const handleConfirm = () => {
            cleanup();
            resolve(true);
        };

        const handleCancel = () => {
            cleanup();
            resolve(false);
        };

        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                handleCancel();
            }
        };

        confirmBtn.addEventListener('click', handleConfirm);
        cancelBtn.addEventListener('click', handleCancel);
        document.addEventListener('keydown', handleEscape);

        // Show modal
        container.classList.add('is-active');

        // Focus confirm button
        setTimeout(() => confirmBtn.focus(), 100);
    });
}

// =====================================
// Close Modal (Programmatic)
// =====================================

function closeModal() {
    const container = document.getElementById('modalContainer');
    if (container) {
        container.classList.remove('is-active');
    }
}

// =====================================
// Modal Global
// =====================================

window.showConfirm = showConfirm;
window.closeModal = closeModal;