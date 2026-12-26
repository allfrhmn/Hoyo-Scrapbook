# JSON Schema

This document describes the JSON data structure used by **Hoyo Scrapbook**.

The project stores character and agent information in JSON files so the frontend can render cards, details, filters, collection data, and export information consistently.

---

## 1. Genshin Impact

Genshin Impact character data is stored in:

```
data/genshin.json
```

### Schema

```json
{
    "id": 2088,
    "slug": "xilonen",
    "name": "Xilonen",
    "gender": "female",
    "quality": 5,
    "element": "geo",
    "weapon": "sword",
    "region": "natlan",
    "archon": false,
    "birthday": "03-13",
    "version": "5.1",
    "orderVersion": 51,
    "releaseDate": "2024-10-09"
}
```

### Field Descriptions

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `id` | integer | Unique identifier for the character | `2088` |
| `slug` | string | URL-friendly identifier (kebab-case) | `"xilonen"` |
| `name` | string | Character display name | `"Xilonen"` |
| `gender` | string | Character gender | `"female"` |
| `quality` | integer | Rarity (4 or 5) | `5` |
| `element` | string | Element type (see list below) | `"geo"` |
| `weapon` | string | Weapon type (see list below) | `"sword"` |
| `region` | string | Region of origin (see list below) | `"natlan"` |
| `archon` | boolean | Is the character an Archon? | `false` |
| `birthday` | string | Birthday in MM-DD format | `"03-13"` |
| `version` | string | Release version | `"5.1"` |
| `orderVersion` | integer | Numeric version for sorting | `51` |
| `releaseDate` | string | Release date in YYYY-MM-DD format | `"2024-10-09"` |

### Supported Elements

| Element | Description |
|---------|-------------|
| `anemo` | Anemo (Wind) |
| `cryo` | Cryo (Ice) |
| `dendro` | Dendro (Nature) |
| `electro` | Electro (Lightning) |
| `geo` | Geo (Earth) |
| `hydro` | Hydro (Water) |
| `pyro` | Pyro (Fire) |

### Supported Weapons

| Weapon | Description |
|--------|-------------|
| `bow` | Bow |
| `catalyst` | Catalyst |
| `claymore` | Claymore |
| `polearm` | Polearm |
| `sword` | Sword |

### Supported Regions

| Region | Description |
|--------|-------------|
| `fontaine` | Fontaine |
| `inazuma` | Inazuma |
| `liyue` | Liyue |
| `mondstadt` | Mondstadt |
| `natlan` | Natlan |
| `nod-krai` | Nod-Krai |
| `snezhnaya` | Snezhnaya |
| `sumeru` | Sumeru |
| `none` | No region (collab characters or automative system) |

---
## 2. Honkai: Star Rail

Honkai: Star Rail character data is stored in:

```
data/hsr.json
```

### Schema

```json
{
    "id": 3044,
    "slug": "acheron",
    "name": "Acheron",
    "gender": "female",
    "rarity": 5,
    "path": "nihility",
    "combatType": "lightning",
    "world": "cosmic",
    "birthday": "",
    "version": "2.1",
    "orderVersion": 21,
    "releaseDate": "2024-03-27"
}
```

### Field Descriptions

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `id` | integer | Unique identifier for the character | `3044` |
| `slug` | string | URL-friendly identifier (kebab-case) | `"acheron"` |
| `name` | string | Character display name | `"Acheron"` |
| `gender` | string | Character gender | `"female"` |
| `rarity` | integer | Rarity (4 or 5) | `5` |
| `path` | string | Path type (see list below) | `"nihility"` |
| `combatType` | string | Combat type (see list below) | `"lightning"` |
| `world` | string | Region of origin (see list below) | `"cosmic"` |
| `birthday` | string | Birthday in MM-DD format yet still "unknown" | `""` |
| `version` | string | Release version | `"2.1"` |
| `orderVersion` | integer | Numeric version for sorting | `21` |
| `releaseDate` | string | Release date in YYYY-MM-DD format | `"2024-10-09"` |

### Supported Paths

| Element | Description |
|---------|-------------|
| `abundance` | Abundance |
| `destruction` | Destruction |
| `elation` | Elation |
| `erudition` | Erudition |
| `harmony` | Harmony |
| `nihility` | Nihility |
| `preservation` | Preservation |
| `remembrance` | Remembrance |
| `the-hunt` | The Hunt |

### Supported Combat Types

| Weapon | Description |
|--------|-------------|
| `fire` | Fire |
| `ice` | Ice |
| `imaginary` | Imaginary |
| `lightning` | Lightning |
| `physical` | Physical |
| `quantum` | Quantum |
| `wind` | Wind |

### Supported Worlds

| Region | Description |
|--------|-------------|
| `astral-express` | Astral Express |
| `herta-space-station` | Herta Space Station |
| `ipc` | IPC |
| `jarilo-vi` | Jarilo-VI |
| `xianzhou-alliance` | Xianzhou Alliance |
| `penacony` | Penacony |
| `planarcadia` | Planarcadia |
| `another-world` | Another World (collab characters or automative system) |

---

## 3. Zenless Zone Zero

Zenless Zone Zero agent data is stored in:

```
data/zzz.json
```

### Schema

```json
{
    "id": 4035,
    "slug": "yixuan",
    "name": "Yixuan",
    "gender": "female",
    "rank": "s",
    "attribute": "auric-ink",
    "specialty": "rupture",
    "faction": "yunkui-summit",
    "birthday": "12-03",
    "version": "2.0",
    "orderVersion": 20,
    "releaseDate": "2025-06-06"
}
```

### Field Descriptions

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `id` | integer | Unique identifier for the agent | `4035` |
| `slug` | string | URL-friendly identifier (kebab-case) | `"yixuan"` |
| `name` | string | Agent display name | `"Yixuan"` |
| `gender` | string | Agent gender | `"female"` |
| `rank` | string | Agent rank (s or a) | `"s"` |
| `attribute` | string | Attribute type (see list below) | `"auric-ink"` |
| `specialty` | string | Agent specialty | `"rupture"` |
| `faction` | string | Agent faction (see list below) | `"yunkui-summit"` |
| `birthday` | string | Birthday in MM-DD format | `"12-03"` |
| `version` | string | Release version | `"2.0"` |
| `orderVersion` | integer | Numeric version for sorting | `20` |
| `releaseDate` | string | Release date in YYYY-MM-DD format | `"2025-06-06"` |

### Supported Attributes

| Attribute | Description |
|-----------|-------------|
| `auric-ink` | Auric Ink |
| `electric` | Electric |
| `ether` | Ether |
| `fire` | Fire |
| `frost` | Frost |
| `genesis-flare` | Genesis Flare |
| `honed-edge` | Honed Edge |
| `ice` | Ice |
| `lumiflux` | Lumiflux |
| `physical` | Physical |
| `wind` | Wind |

### Supported Ranks

| Rank | Description |
|------|-------------|
| `s` | S Rank |
| `a` | A Rank |

### Supported Factions

| Faction | Description |
|---------|-------------|
| `airspace-patrol-department` | Airspace Patrol Department |
| `angels-of-delusion` | Angels of Delusion |
| `belobog-heavy-industries` | Belobog Heavy Industries |
| `covenant-of-dayat` | Covenant of Dayat |
| `criminal-investigation-special-response-team` | Criminal Investigation Special Response Team |
| `cunning-hares` | Cunning Hares |
| `defense-force-silver-squad` | Defense Force Silver Squad |
| `external-strategy-department` | External Strategy Department |
| `flint-workshop` | Flint Workshop |
| `hollow-special-operations-section-6` | Hollow Special Operations Section 6 |
| `krampus-compliance-authority` | Krampus Compliance Authority |
| `metropolitan-order-division` | Metropolitan Order Division |
| `mockingbird` | Mockingbird |
| `obol-squad` | Obol Squad |
| `roscaelifer` | Roscaelifer |
| `sons-of-calydon` | Sons of Calydon |
| `spook-shack` | Spook Shack |
| `stars-of-lyra` | Stars of Lyra |
| `victoria-housekeeping-co.` | Victoria Housekeeping Co. |
| `yunkui-summit` | Yunkui Summit |

---

## Version Mapping

### Genshin Impact Version to orderVersion

| Version | orderVersion |
|---------|--------------|
| 1.0 | 10 |
| 1.1 | 11 |
| 1.2 | 12 |
| 1.3 | 13 |
| 1.4 | 14 |
| 1.5 | 15 |
| 1.6 | 16 |
| 2.0 | 20 |
| 2.1 | 21 |
| 2.2 | 22 |
| 2.3 | 23 |
| 2.4 | 24 |
| 2.5 | 25 |
| 2.6 | 26 |
| 2.7 | 27 |
| 2.8 | 28 |
| 3.0 | 30 |
| 3.1 | 31 |
| 3.2 | 32 |
| 3.3 | 33 |
| 3.4 | 34 |
| 3.5 | 35 |
| 3.6 | 36 |
| 3.7 | 37 |
| 4.0 | 40 |
| 4.1 | 41 |
| 4.2 | 42 |
| 4.3 | 43 |
| 4.4 | 44 |
| 4.5 | 45 |
| 4.6 | 46 |
| 4.7 | 47 |
| 4.8 | 48 |
| 5.0 | 50 |
| 5.1 | 51 |
| 5.2 | 52 |
| 5.3 | 53 |
| 5.4 | 54 |
| 5.5 | 55 |
| 5.6 | 56 |
| 5.7 | 57 |
| 5.8 | 58 |
| Luna I | 60 |
| Luna II | 61 |
| Luna III | 62 |
| Luna IV | 63 |
| Luna V | 64 |
| Luna VI | 65 |
| Luna VII | 66 |
| Luna VIII | 67 |
| 7.0 | 70 |
| 7.1 | 71 |
| 7.2 | 72 |
| 7.3 | 73 |

### Honkai: Star Rail Version to orderVersion

| Version | orderVersion |
|---------|--------------|
| 1.0 | 10 |
| 1.1 | 11 |
| 1.2 | 12 |
| 1.3 | 13 |
| 1.4 | 14 |
| 1.5 | 15 |
| 1.6 | 16 |
| 2.0 | 20 |
| 2.1 | 21 |
| 2.2 | 22 |
| 2.3 | 23 |
| 2.4 | 24 |
| 2.5 | 25 |
| 2.6 | 26 |
| 2.7 | 27 |
| 3.0 | 30 |
| 3.1 | 31 |
| 3.2 | 32 |
| 3.3 | 33 |
| 3.4 | 34 |
| 3.5 | 35 |
| 3.6 | 36 |
| 3.7 | 37 |
| 3.8 | 38 |
| 4.0 | 40 |
| 4.1 | 41 |
| 4.2 | 42 |
| 4.3 | 43 |
| 4.4 | 44 |
| 4.5 | 45 |
| 4.6 | 46 |
| 4.7 | 47 |
| 4.8 | 48 |

### Zenless Zone Zero Version to orderVersion

| Version | orderVersion |
|---------|--------------|
| 1.0 | 10 |
| 1.1 | 11 |
| 1.2 | 12 |
| 1.3 | 13 |
| 1.4 | 14 |
| 1.5 | 15 |
| 1.6 | 16 |
| 1.7 | 17 |
| 2.0 | 20 |
| 2.1 | 21 |
| 2.2 | 22 |
| 2.3 | 23 |
| 2.4 | 24 |
| 2.5 | 25 |
| 2.6 | 26 |
| 2.7 | 27 |
| 2.8 | 28 |
| 3.0 | 30 |
| 3.1 | 31 |
| 3.2 | 32 |
| 3.3 | 33 |
| 3.4 | 33 |

---

## Data Rules

The following rules should be maintained when adding new entries:

1. **Unique ID** - Every character or agent must have a unique `id`
2. **Unique Slug** - Every character or agent must have a unique `slug`
3. **Slug Format** - `slug` values should use kebab-case (lowercase with hyphens)
4. **Quality Format** - Genshin `quality` should be numeric: `4` or `5`
5. **Rank Format** - ZZZ `rank` should be: `"s"` or `"a"`
6. **Birthday Format** - `birthday` should use `MM-DD` format
7. **Release Date Format** - `releaseDate` should use `YYYY-MM-DD` format
8. **Image Naming** - Image filenames must match the `slug` value
9. **Property Naming** - JSON property names should use camelCase
10. **Boolean Values** - Optional boolean properties such as `archon` should use `true` or `false`
11. **Consistency** - New data should follow the existing structure
12. **PDF Text Truncation** - Very long field names (such as `name`, `faction` or `region`) will be automatically truncated in the PDF view with an ellipsis (`...`) to prevent column overlap. The original data in the JSON remains unaffected.

---

## Example Data

### Genshin Impact Example

```json
{
    "id": 2099,
    "slug": "dahlia",
    "name": "Dahlia",
    "gender": "male",
    "quality": 4,
    "element": "hydro",
    "weapon": "sword",
    "region": "mondstadt",
    "archon": false,
    "birthday": "05-25",
    "version": "5.7",
    "orderVersion": 57,
    "releaseDate": "2025-06-18" 
}
```
### Honkai: Star Rail Example

```json
{
    "id": 3055,
    "slug": "moze",
    "name": "Moze",
    "gender": "male",
    "rarity": 4,
    "path": "the-hunt",
    "combatType": "lightning",
    "world": "xianzhou-alliance",
    "birthday": "",
    "version": "2.5",
    "orderVersion": 25,
    "releaseDate": "2024-09-10"
}
```

### Zenless Zone Zero Example

```json
{
    "id": 3041,
    "slug": "komano-manato",
    "name": "Komano Manato",
    "gender": "male",
    "rank": "a",
    "attribute": "fire",
    "specialty": "rupture",
    "faction": "spook-shack",
    "birthday": "01-05",
    "version": "2.3",
    "orderVersion": 23,
    "releaseDate": "2025-10-15"
}
```