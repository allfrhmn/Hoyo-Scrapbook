# Folder Structure

## HoYo Scrapbook

This document describes the folder and file structure of the HoYo Scrapbook project.

The project is organized into separate sections for pages, JavaScript logic, data, assets, PDF export, and documentation.

---

## Project Structure

```
hoyo-scrapbook/
│
├── assets/
│   ├── genshin/
│   │   ├── characters/
│   │   │   ├── icons/
│   │   │   ├── portraits/
│   │   │   └── wishes/
│   │   ├── elements/
│   │   ├── qualities/
│   │   ├── regions/
│   │   └── weapons/
│   ├── shared/
│   │   ├── hero/
│   │   └── logos/
│   └── zzz/
│       ├── agents/
│       │   ├── icons/
│       │   ├── mindscapes/
│       │   └── portraits/
│       ├── attributes/
│       ├── factions/
│       ├── ranks/
│       └── specialties/
│
├── css/
│   ├── base/
│   │   ├── reset.css
│   │   ├── variables.css
│   │   ├── variables-genshin.css
│   │   ├── variables-zzz.css
│   │   ├── typography.css
│   │   └── global.css
│   ├── components/
│   │   ├── navbar.css
│   │   ├── footer.css
│   │   ├── button.css
│   │   ├── pagination.css
│   │   ├── birthday-calendar.css
│   │   ├── toast.css
│   │   ├── skeleton.css
│   │   ├── scroll-top.css
│   │   ├── ripple.css
│   │   ├── modal.css
│   │   ├── search-history.css
│   │   └── filter-presets.css
│   └── pages/
│       ├── home/
│       │   ├── hero.css
│       │   ├── about.css
│       │   ├── features.css
│       │   ├── game-universe.css
│       │   ├── collection-preview.css
│       │   └── dashboard.css
│       ├── collection/
│       │   ├── hero.css
│       │   ├── dashboard.css
│       │   ├── card.css
│       │   ├── grid.css
│       │   ├── toolbar.css
│       │   └── collection.css
│       ├── detail/
│       │   ├── hero.css
│       │   ├── gallery.css
│       │   ├── information.css
│       │   ├── statistics.css
│       │   └── detail.css
│       ├── genshin/
│       │   ├── hero.css
│       │   ├── summary.css
│       │   ├── card.css
│       │   ├── grid.css
│       │   └── toolbar.css
│       └── zzz/
│           ├── hero.css
│           ├── summary.css
│           ├── card.css
│           ├── grid.css
│           └── toolbar.css
│
├── data/
│   ├── genshin.json
│   └── zzz.json
│
├── docs/
│   ├── API.md
│   ├── FolderStructure.md
│   └── JSON Schema.md
│
├── js/
│   ├── components/
│   │   ├── navbar.js
│   │   ├── footer.js
│   │   ├── pagination.js
│   │   ├── birthday-calendar.js
│   │   ├── toast.js
│   │   ├── skeleton.js
│   │   ├── scroll-top.js
│   │   ├── ripple.js
│   │   ├── shortcuts.js
│   │   └── modal.js
│   ├── config/
│   │   └── config.js
│   ├── filters/
│   │   ├── filter.js
│   │   ├── pipeline.js
│   │   ├── search.js
│   │   └── sort.js
│   ├── pages/
│   │   ├── home.js
│   │   ├── collection.js
│   │   ├── detail.js
│   │   ├── genshin.js
│   │   └── zzz.js
│   ├── pdf/
│   │   ├── config/
│   │   │   ├── document.js
│   │   │   └── theme.js
│   │   ├── sections/
│   │   │   ├── cover.js
│   │   │   ├── summary.js
│   │   │   ├── cards.js
│   │   │   └── footer.js
│   │   └── utils/
│   │       ├── helper.js
│   │       ├── image.js
│   │       ├── layout.js
│   │       └── export.js
│   ├── services/
│   │   ├── collection-data.js
│   │   ├── genshin.js
│   │   └── zzz.js
│   ├── storage/
│   │   ├── collection.js
│   │   ├── owner.js
│   │   ├── progress.js
│   │   ├── statistics.js
│   │   ├── theme.js
│   │   ├── search-history.js
│   │   ├── auto-backup.js
│   │   └── filter-presets.js
│   └── utils/
│       ├── formatter.js
│       ├── helper.js
│       ├── validator.js
│       ├── animations.js
│       ├── csv-export.js
│       ├── confetti.js
│       └── chart.js
│
├── index.html
├── collection.html
├── detail.html
├── genshin.html
├── zzz.html
├── README.md
├── sw.js
└── manifest.json
```

---

## Main Directories

### `assets/`

Contains all images and other visual assets used by the scrapbook.

The assets are separated by game to keep the project organized.

#### `assets/genshin/`

Contains Genshin Impact-related assets:
- `characters/` - Character portraits, icons, and wish artwork
- `elements/` - Element icons (Pyro, Hydro, Anemo, etc.)
- `regions/` - Region icons (Mondstadt, Liyue, Inazuma, etc.)
- `qualities/` - Quality/rarity assets (4 Stars, 5 Stars)
- `weapons/` - Weapon type icons

#### `assets/zzz/`

Contains Zenless Zone Zero-related assets:
- `agents/` - Agent portraits, icons, and mindscape artwork
- `attributes/` - Attribute icons (Electric, Fire, Ice, etc.)
- `factions/` - Faction icons (Victoria Housekeeping, Cunning Hares, etc.)
- `ranks/` - Rank assets (S Rank, A Rank)
- `specialties/` - Specialty icons

#### `assets/shared/`

Contains shared assets:
- `hero/` - Hero section artwork
- `logos/` - Game logos and brand assets

---

### `css/`

Contains all styling used by the project.

The CSS is separated into:
- `base/` - Foundational styles (reset, variables, typography, global)
- `components/` - Reusable UI component styles
- `pages/` - Page-specific styles

#### `css/base/`

Contains foundational styles:
- `reset.css` - CSS reset
- `variables.css` - CSS custom properties (colors, spacing, shadows, dark/light mode)
- `variables-genshin.css` - Genshin Impact theme variables
- `variables-zzz.css` - Zenless Zone Zero theme variables
- `typography.css` - Font styles and responsive typography
- `global.css` - Global layout, glassmorphism, animations, scrollbar

#### `css/components/`

Contains reusable UI component styles:
- `navbar.css` - Navigation bar with theme toggle and hamburger menu
- `footer.css` - Footer with links and branding
- `button.css` - Button variants (primary, secondary, outline, danger, success)
- `pagination.css` - Pagination controls
- `birthday-calendar.css` - Birthday calendar component
- `toast.css` - Toast notification styles
- `skeleton.css` - Loading skeleton styles
- `scroll-top.css` - Scroll to top button
- `ripple.css` - Ripple effect
- `modal.css` - Custom confirmation modal
- `search-history.css` - Search history UI
- `filter-presets.css` - Filter presets UI

#### `css/pages/`

Contains page-specific styles:
- `home/` - Home page (hero, about, features, game-universe, collection-preview, dashboard)
- `collection/` - Collection page (hero, dashboard, card, grid, toolbar)
- `detail/` - Detail page (hero, gallery, information, statistics)
- `genshin/` - Genshin Impact page (hero, summary, card, grid, toolbar)
- `zzz/` - Zenless Zone Zero page (hero, summary, card, grid, toolbar)

---

### `data/`

Contains local JSON datasets:
- `genshin.json` - Genshin Impact character data (118 characters)
- `zzz.json` - Zenless Zone Zero agent data (56 agents)

---

### `docs/`

Contains project documentation:
- `API.md` - External references and APIs
- `FolderStructure.md` - Project directory structure
- `JSON Schema.md` - JSON data structure documentation

---

### `js/`

Contains all JavaScript logic.

#### `js/components/`

Reusable UI components:
- `navbar.js` - Navigation bar with hamburger menu and theme toggle
- `footer.js` - Footer with links
- `pagination.js` - Pagination controls
- `birthday-calendar.js` - Birthday calendar component
- `toast.js` - Toast notification system
- `skeleton.js` - Loading skeleton renderer
- `scroll-top.js` - Scroll to top button
- `ripple.js` - Ripple effect on buttons
- `shortcuts.js` - Keyboard shortcuts
- `modal.js` - Custom confirmation modal

#### `js/config/`

Configuration:
- `config.js` - App configuration (name, version, data paths)

#### `js/filters/`

Data processing:
- `filter.js` - Filter by field
- `pipeline.js` - Data processing pipeline
- `search.js` - Search by keyword
- `sort.js` - Sort by field

#### `js/pages/`

Page-specific logic:
- `home.js` - Home page
- `collection.js` - Collection page
- `detail.js` - Character detail page
- `genshin.js` - Genshin Impact page
- `zzz.js` - Zenless Zone Zero page

#### `js/pdf/`

PDF export system:
- `config/` - PDF configuration (theme, document)
- `sections/` - PDF sections (cover, summary, cards, footer)
- `utils/` - PDF utilities (helper, image, layout, export)

#### `js/services/`

Data services:
- `collection-data.js` - Collection data service
- `genshin.js` - Genshin data service
- `zzz.js` - ZZZ data service

#### `js/storage/`

LocalStorage management:
- `collection.js` - Collection CRUD operations
- `owner.js` - Owner name storage
- `progress.js` - Collection progress calculation
- `statistics.js` - Collection statistics
- `theme.js` - Theme preference storage
- `search-history.js` - Search history storage
- `auto-backup.js` - Auto backup
- `filter-presets.js` - Filter presets storage

#### `js/utils/`

Utility functions:
- `formatter.js` - Formatting functions (birthday, quality)
- `helper.js` - Helper functions (capitalize)
- `validator.js` - Validation functions (isEmpty)
- `animations.js` - Staggered animation
- `csv-export.js` - CSV export
- `confetti.js` - Confetti effect
- `chart.js` - Collection stats chart

---

### HTML Pages

The project contains five main HTML pages:

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Main landing page with overview and navigation |
| Collection | `collection.html` | Personal collection dashboard and management |
| Detail | `detail.html` | Character/agent detail view |
| Genshin | `genshin.html` | Genshin Impact character archive |
| ZZZ | `zzz.html` | Zenless Zone Zero agent archive |

---

### Root Files

| File | Description |
|------|-------------|
| `README.md` | Project documentation |
| `sw.js` | Service Worker for offline support |
| `manifest.json` | PWA manifest |

---

## Design Principles

The project structure follows several basic principles:

1. **Separate data from UI logic** - Data is stored in JSON files, separate from presentation
2. **Separate reusable utilities from page-specific logic** - Components are reusable across pages
3. **Keep Genshin and ZZZ data organized independently** - Each game has its own data and assets
4. **Reuse shared components whenever possible** - Navbar, footer, pagination, etc.
5. **Keep PDF generation modular** - Each PDF section is in its own file
6. **Store scrapbook data locally** - No external database required
7. **Keep the project suitable for personal local use** - No backend server needed