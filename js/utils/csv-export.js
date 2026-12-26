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

    const headers = ['Name', 'Game', 'Element/Attribute/CombatType', 'Quality/Rank/Rarity', 'Region/Faction/World', 'Release Date'];

    const rows = characters.map(char => {
        let element, quality, group, game;

        if (char.game === 'genshin') {
            element = char.element;
            quality = `${char.quality} Star`;
            group = char.region;
            game = 'Genshin Impact';
        } else if (char.game === 'hsr') {
            element = char.combatType;
            quality = `${char.rarity} Star`;
            group = char.world;
            game = 'Honkai: Star Rail';
        } else {
            element = char.attribute;
            quality = `${char.rank.toUpperCase()} Rank`;
            group = char.faction;
            game = 'Zenless Zone Zero';
        }

        return [
            char.name,
            game,
            capitalize(element),
            quality,
            capitalize(group),
            char.releaseDate || 'Unknown'
        ];
    });

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');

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