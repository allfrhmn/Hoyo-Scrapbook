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
│   │
│   ├── genshin/
│   │   ├── characters/
│   │   │   ├── portraits/
│   │   │   ├── chibis/
│   │   │   └── wishes/
│   │   │
│   │   ├── weapons/
│   │   ├── elements/
│   │   ├── regions/
│   │   └── qualities/
│   │
│   ├── zzz/
│   │   ├── agents/
│   │   │   ├── portraits/
│   │   │   ├── chibis/
│   │   │   └── mindscapes/
│   │   │
│   │   ├── attributes/
│   │   ├── specialties/
│   │   ├── factions/
│   │   └── ranks/
│   │
│   └── shared/
│       ├── icons/
│       └── logos/
│
├── css/
│   │
│   ├── base/
│   │   ├── reset.css
│   │   ├── variables.css
│   │   ├── variables-genshin.css
│   │   ├── variables-zzz.css
│   │   ├── typography.css
│   │   └── global.css
│   │
│   ├── components/
│   │   ├── navbar.css
│   │   ├── footer.css
│   │   ├── button.css
│   │   ├── badge.css
│   │   └── card.css
│   │
│   ├── pages/
│   │   ├── home/
│   │   ├── genshin/
│   │   ├── zzz/
│   │   ├── collection/
│   │   └── detail/
│   │
│   └── utilities/
│       ├── animations.css
│       └── responsive.css
│
├── data/
│   ├── genshin.json
│   └── zzz.json
│
├── docs/
│   ├── FolderSctructure.md
│   ├── API.md
│   └── ...
│
├── js/
│   │
│   ├── components/
│   │   ├── navbar.js
│   │   ├── footer.js
│   │   └── pagination.js
│   │
│   ├── config/
│   │   └── config.js
│   │
│   ├── pages/
│   │   ├── home.js
│   │   ├── genshin.js
│   │   ├── zzz.js
│   │   ├── collection.js
│   │   └── detail.js
│   │
│   ├── services/
│   │   ├── genshin.js
│   │   └── zzz.js
│   │
│   ├── storage/
│   │   ├── collection.js
│   │   ├── progress.js
│   │   └── statistics.js
│   │
│   └── utils/
│       ├── formatter.js
│       └── helper.js
│
├── index.html
├── genshin.html
├── zzz.html
├── collection.html
└── detail.html

```

---

## Main Directories

```assets/```

Contains all images and other visual assets used by the scrapbook.

The assets are separated by game to keep the project organized.

```assets/genshin/```

Contains Genshin Impact-related assets.

```
assets/
└── genshin/
    ├── characters/
    │   ├── portraits/
    │   └── wishes/
    │
    ├── elements/
    ├── regions/
    └── qualities/

```

```characters/```

Contains character artwork.

- ```portraits/``` — Character portrait images.
- ```wishes/``` — Full Wish artwork and related character artwork.

```elements/```

Contains Genshin element icons.

```regions/```

Contains region icons used by character cards and detail pages.

```qualities/```

Contains quality/rating assets for character rarity.

```assets/zzz/```

Contains Zenless Zone Zero-related assets.

```

assets/
└── zzz/
    ├── agents/
    │   ├── portraits/
    │   └── mindscapes/
    │
    ├── attributes/
    ├── factions/
    └── ranks/

```

```agents/```

Contains agent artwork.

- ```portraits/``` — Agent portrait images.
- ```mindscapes/``` — Mindscape-related artwork.

```attributes/```

Contains ZZZ attribute icons.

```factions/```

Contains faction icons.

```ranks/```

Contains agent rank assets.

---

```css/```

Contains all styling used by the project.

The CSS is separated into reusable styles and page-specific styles.

```
css/
├── base/
├── components/
├── layout/
└── pages/

```

```base/```

Contains foundational styles such as:

- Reset styles
- Typography
- Variables
- Global colors

```components/```

Contains reusable UI component styles.

Examples:

- Buttons
- Cards
- Navbar
- Footer
- Pagination

```pages/```

Contains styles specific to individual pages.

```

pages/
├── collection/
├── genshin/
├── zzz/
└── detail/

```
---

```docs\```

Contains project documentation.

```

docs/
├── API.md
├── CHANGELOG.md
├── FolderStructure.md
├── JSON Schema.md
└── Roadmap.md

```

```API.md```

Documents external references and APIs used by the project.

```FolderStructure.md```

Documents the project's directory and file organization.

```JSON Schema.md```

Documents the structure and attributes of the local JSON data.

---

```data/```

Contains the local JSON datasets.

```

data/
├── genshin.json
└── zzz.json

```

```genshin.json```

Contains Genshin Impact character data.

```zzz.json```

Contains Zenless Zone Zero agent data.

The project uses local JSON data instead of requesting character information every time the page loads.


```js/```

Contains the JavaScript logic of the project.

The JavaScript is separated by responsibility and page.

```

js/
├── config/
├── components/
├── utils/
├── genshin/
├── zzz/
├── collection/
├── detail/
└── pdf/

```

```js/components/```

Contains JavaScript logic specific to the Global page.

Typical responsibilities include:

- Navbar
- Footer
- Pagination

```js/genshin/```

Contains JavaScript logic specific to the Genshin Impact page.

Typical responsibilities include:

- Loading character data
- Rendering character cards
- Searching characters
- Filtering characters
- Sorting characters
- Managing collection state

```js/zzz/```

Contains JavaScript logic specific to the Zenless Zone Zero page.

Typical responsibilities include:

- Loading agent data
- Rendering agent cards
- Searching agents
- Filtering agents
- Sorting agents
- Managing collection state

```js/collection/```

Contains JavaScript logic for the personal collection page.

Typical responsibilities include:

- Reading collected characters
- Combining Genshin and ZZZ collections
- Filtering the collection
- Searching the collection
- Sorting the collection
- Managing collection ownership
- Importing and exporting collection data
- Exporting the collection to PDF

```js/detail/```

Contains JavaScript logic for the character/agent detail page.

The detail page is shared between Genshin Impact and Zenless Zone Zero.

Depending on the selected character, the page can display:

- Character/agent name
- Portrait
- Artwork
- Wish artwork
- Mindscape artwork
- Element/attribute
- Region/faction
- Quality/rank
- Version
- Release date
- Collection information
- Statistics

```js/pdf/```

Contains the PDF export system.

```
js/
└── pdf/
    ├── config/
    ├── utils/
    ├── sections/
    └── export.js

```

The PDF system is separated into smaller modules so each part of the generated document can be maintained independently.

```js/pdf/config/```

Contains PDF configuration.

```theme.js```

Defines the visual theme used by the generated PDF.

Examples include:

- Colors
- Typography
- Spacing
- Borders
- Card styling

```document.js```

Contains document-level configuration.

Examples include:

- Page size
- Margins
- Orientation
- Document settings

```js/pdf/utils/```

Contains reusable PDF helper functions.

```helper.js```

Contains general helper functions used by the PDF system.

```image.js```

Handles image-related operations for the PDF.

```layout.js```

Contains reusable layout calculations and positioning logic.

Examples include:

- Total collection
- Genshin collection count
- ZZZ collection count
- Completion percentage
- Quality breakdown
- Rank breakdown

```js/pdf/sections/```

Contains individual PDF sections.

```

sections/
├── cover.js
├── summary.js
├── cards.js
└── footer.js

```

```cover.js```

Generates the PDF cover section.

```summary.js```

Generates collection summary information.

```cards.js```

Generates collected character/agent cards.

footer.js

Generates the PDF footer and related footer content.

js/pdf/export.js

Acts as the main entry point for PDF generation.

It connects the PDF configuration, utilities, and individual sections into one complete document.

General flow:

```

export.js
    │
    ├── config
    │
    ├── utilities
    │
    ├── cover
    │
    ├── summary
    │
    ├── cards
    │
    └── footer
            │
            ▼
       Final PDF

```

---

## HTML Pages

The project currently contains several main HTML pages.

```

index.html
genshin.html
zzz.html
detail.html
collection.html

```

```index.html```

The main/home page of the scrapbook.

It provides navigation to the different parts of the project.

---

```genshin.html```

Displays the Genshin Impact character archive.

Main sections include:

- Hero
- Character toolbar
- Collection summary
- Character grid
- Pagination

---

```zzz.html```

Displays the Zenless Zone Zero agent archive.

Main sections include:

- Hero
- Agent toolbar
- Collection summary
- Agent grid
- Pagination

---

```detail.html```

Displays detailed information about a selected character or agent.

The same page is used for both Genshin Impact and Zenless Zone Zero.

---

```collection.html```

Displays the user's personal collection.

It combines collected characters and agents from both games into one page.

Main sections include:

- Hero
- Collection dashboard
- Collection toolbar
- Collection grid
- Pagination

---

# Design Principles

The project structure follows several basic principles:

1. Separate data from UI logic.
2. Separate reusable utilities from page-specific logic.
3. Keep Genshin and ZZZ data organized independently.
4. Reuse shared components whenever possible.
5. Keep PDF generation modular.
6. Store scrapbook data locally.
7. Keep the project suitable for personal local use.

This structure allows new characters, agents, pages, components, and PDF features to be added without putting all of the project logic into a single JavaScript or CSS file.

---