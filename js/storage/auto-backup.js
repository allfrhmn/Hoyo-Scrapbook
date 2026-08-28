// =====================================
// Auto Backup
// =====================================

const BACKUP_KEY = 'hoyoAutoBackup';
const BACKUP_INTERVAL = 5 * 60 * 1000; // 5 menit

// =====================================
// Auto Backup
// =====================================

function autoBackup() {
    const collection = getCollection();
    if (collection.length === 0) return;

    const backup = {
        timestamp: new Date().toISOString(),
        collection: collection,
        owner: getOwner()
    };

    localStorage.setItem(BACKUP_KEY, JSON.stringify(backup));
}

// =====================================
// Get Last Backup
// =====================================

function getLastBackup() {
    try {
        const data = localStorage.getItem(BACKUP_KEY);
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
}

// =====================================
// Restore from Backup
// =====================================

function restoreFromBackup() {
    const backup = getLastBackup();
    if (!backup) {
        toastWarning('No backup found!');
        return false;
    }

    if (backup.collection) {
        saveCollection(backup.collection);
        if (backup.owner) {
            saveOwner(backup.owner);
        }
        toastSuccess('Backup restored successfully! 💾');
        return true;
    }

    return false;
}

// =====================================
// Start Auto Backup
// =====================================

function startAutoBackup() {
    // Backup setiap interval
    setInterval(autoBackup, BACKUP_INTERVAL);

    // Backup saat page di-unload
    window.addEventListener('beforeunload', autoBackup);

    // Backup pertama
    setTimeout(autoBackup, 5000);

    console.log('💾 Auto Backup enabled (every 5 minutes)');
}

// =====================================
// Initialize Auto Backup
// =====================================

document.addEventListener('DOMContentLoaded', startAutoBackup);

// =====================================
// Auto Backup Global
// =====================================

window.restoreFromBackup = restoreFromBackup;
window.getLastBackup = getLastBackup;