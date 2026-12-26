# Folder Structure

## HoYo Scrapbook

This document describes the folder and file structure of the HoYo Scrapbook project.

---

## Project Structure
```
hoyo-scrapbook/
│
├── assets/
│ ├── genshin/
│ │ ├── characters/
│ │ │ ├── icons/
│ │ │ ├── portraits/
│ │ │ └── wishes/
│ │ ├── elements/
│ │ ├── qualities/
│ │ ├── regions/
│ │ └── weapons/
│ ├── hsr/
│ │ ├── characters/
│ │ │ ├── icons/
│ │ │ └── portraits/
│ │ ├── combat-types/
│ │ └── rarities/
│ ├── shared/
│ │ ├── hero/
│ │ └── logos/
│ └── zzz/
│ ├── agents/
│ │ ├── icons/
│ │ ├── mindscapes/
│ │ └── portraits/
│ ├── attributes/
│ ├── factions/
│ ├── ranks/
│ └── specialties/
│
├── css/
│ ├── base/
│ │ ├── reset.css
│ │ ├── variables.css
│ │ ├── variables-genshin.css
│ │ ├── variables-hsr.css
│ │ ├── variables-zzz.css
│ │ ├── typography.css
│ │ └── global.css
│ ├── components/
│ │ ├── navbar.css
│ │ ├── footer.css
│ │ ├── button.css
│ │ ├── pagination.css
│ │ ├── birthday-calendar.css
│ │ ├── toast.css
│ │ ├── skeleton.css
│ │ ├── scroll-top.css
│ │ ├── ripple.css
│ │ ├── modal.css
│ │ ├── search-history.css
│ │ └── filter-presets.css
│ └── pages/
│ ├── home/
│ ├── collection/
│ ├── detail/
│ ├── genshin/
│ ├── hsr/
│ └── zzz/
│
├── data/
│ ├── genshin.json
│ ├── hsr.json
│ └── zzz.json
│
├── docs/
│ ├── API.md
│ ├── FolderStructure.md
│ └── JSON Schema.md
│
├── js/
│ ├── components/
│ ├── config/
│ ├── filters/
│ ├── pages/
│ ├── pdf/
│ ├── services/
│ ├── storage/
│ └── utils/
│
├── index.html
├── collection.html
├── detail.html
├── genshin.html
├── hsr.html
├── zzz.html
├── README.md
├── sw.js
└── manifest.json
```

---

## Main Directories

### `assets/`

Contains all images and other visual assets used by the scrapbook.

#### `assets/genshin/`
- `characters/` — portraits, icons, wish artwork
- `elements/` — element icons
- `qualities/` — 4 stars / 5 stars assets
- `regions/` — region icons
- `weapons/` — weapon icons

#### `assets/hsr/`
- `characters/` — portraits
- `combat-types/` — combat type icons
- `rarities/` — rarity assets (4 stars / 5 stars)

> Worlds and Paths are displayed as text in HSR — no image assets required.

#### `assets/shared/`
- `hero/` — hero section artwork
- `logos/` — game logos and brand assets

#### `assets/zzz/`
- `agents/` — portraits, icons, mindscape artwork
- `attributes/` — attribute icons
- `factions/` — faction icons
- `ranks/` — S / A rank assets
- `specialties/` — specialty icons

---

### `css/`

- `base/` — reset, variables, themes, typography, global
- `components/` — reusable UI components
- `pages/` — page-specific styles (home, collection, detail, genshin, hsr, zzz)

---

### `data/`

- `genshin.json` — Genshin Impact character data
- `hsr.json` — Honkai: Star Rail character data
- `zzz.json` — Zenless Zone Zero agent data

---

### `docs/`

- `API.md` — external references and data sources
- `FolderStructure.md` — project directory structure
- `JSON Schema.md` — JSON data structure documentation

---

### `js/`

- `components/` — shared UI behavior (navbar, footer, pagination, toast, skeleton, modal, etc.)
- `config/` — app configuration and data paths
- `filters/` — filter, search, sort, pipeline
- `pages/` — page-specific logic (home, collection, detail, genshin, hsr, zzz)
- `pdf/` — PDF export system (config, sections, utils, export.js)
- `services/` — data services (genshin, hsr, zzz, collection-data)
- `storage/` — localStorage management (collection, owner, statistics, theme, search history, auto backup, filter presets)
- `utils/` — formatters, helpers, validators, animations, CSV export, confetti, chart

---

### HTML Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Main landing page |
| Collection | `collection.html` | Personal collection dashboard |
| Detail | `detail.html` | Character/agent detail view |
| Genshin | `genshin.html` | Genshin Impact archive |
| HSR | `hsr.html` | Honkai: Star Rail archive |
| ZZZ | `zzz.html` | Zenless Zone Zero archive |

---

### Root Files

| File | Description |
|------|-------------|
| `README.md` | Project documentation |
| `sw.js` | Service Worker for offline support |
| `manifest.json` | PWA manifest |

---

## Design Principles

1. **Separate data from UI logic** — data lives in JSON files
2. **Separate reusable utilities from page-specific logic**
3. **Keep each game's data and assets independent**
4. **Reuse shared components whenever possible**
5. **Keep PDF generation modular**
6. **Store scrapbook data locally**
7. **Keep the project suitable for personal local use**