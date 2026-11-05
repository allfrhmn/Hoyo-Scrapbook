// =====================================
// CSV Export
// =====================================

// =====================================
// Export Collection as CSV
// =====================================

async function exportCollectionCSV() {
    const characters = await getCollectedCharacters();

    if (!characters || characters.length === 0) {
        toastWarning('No characters to export!');
        return;
    }

    // Header
    const headers = ['Name', 'Game', 'Element/Attribute', 'Quality/Rank', 'Region/Faction', 'Release Date'];

    // Data rows
    const rows = characters.map(char => {
        const element = char.game === 'genshin' ? char.element : char.attribute;
        const quality = char.game === 'genshin' ? `${char.quality} Star` : `${char.rank.toUpperCase()} Rank`;
        const group = char.game === 'genshin' ? char.region : char.faction;

        return [
            char.name,
            char.game === 'genshin' ? 'Genshin Impact' : 'Zenless Zone Zero',
            capitalize(element),
            quality,
            capitalize(group),
            char.releaseDate || 'Unknown'
        ];
    });

    // Build CSV
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');

    // Download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hoyo-scrapbook-${new Date().toISOString().slice(0,10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);

    toastSuccess('Collection exported as CSV! 📊');
}

// =====================================
// Export CSV Galobal
// =====================================

window.exportCollectionCSV = exportCollectionCSV;