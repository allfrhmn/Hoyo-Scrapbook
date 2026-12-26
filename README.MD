# HoYoverse Character Scrapbook

A personal fan-made scrapbook for collecting and organizing characters from HoYoverse games.

Currently supported:
- Genshin Impact
- Honkai: Star Rail
- Zenless Zone Zero

This project is designed primarily as a personal, local-first scrapbook and frontend development project.

---

## ✨ Overview

HoYoverse Character Scrapbook is a frontend application for browsing, organizing, and managing a personal collection of characters from supported HoYoverse games.

The project provides dedicated archive pages for each game, character detail pages, a centralized collection dashboard, local collection management, JSON backup functionality, and PDF export.

The project does not use a backend or external database for collection management.

---

## 🎮 Supported Games

### Genshin Impact

The Genshin Impact archive provides information such as:
- Character name
- Element
- Region
- Quality (4 Stars / 5 Stars)
- Weapon
- Archon status
- Release version
- Release date
- Birthday
- Portrait
- Full Wish artwork
- Collection status

### Honkai: Star Rail

The Honkai: Star Rail archive provides information such as:
- Character name
- Combat Type
- Path
- Rarity (4 Stars / 5 Stars)
- World
- Release version
- Release date
- Portrait
- Collection status

> Note: Most HSR characters do not have official birthdays. The `birthday` field is left empty for them and shown as "Unknown" on the detail page. Collaboration characters (e.g. from ZZZ or Fate/stay night) use `world: "another-world"` and are displayed with text only — no world icon.

### Zenless Zone Zero

The Zenless Zone Zero archive provides information such as:
- Agent name
- Attribute
- Faction
- Specialty
- Rank (S Rank / A Rank)
- Release version
- Release date
- Birthday
- Portrait
- Mindscape artwork
- Collection status

---

## 🌟 Features

### Character Archives

Separate archive pages are available for each supported game:
- Genshin Impact character archive
- Honkai: Star Rail character archive
- Zenless Zone Zero agent archive

Each archive uses responsive character cards with game-specific metadata.

---

### 🔎 Search

Search characters and agents by name.

---

### 🏷️ Filters

#### Genshin Impact
- Element
- Region
- Quality
- Gender
- Archon Only (checkbox)

#### Honkai: Star Rail
- Combat Type
- Path
- Rarity
- Gender

#### Zenless Zone Zero
- Attribute
- Faction
- Rank
- Gender

#### Collection
The centralized collection page provides combined filters for the supported games:
- Game
- Element / Attribute / Combat Type
- Quality / Rank / Rarity
- Gender

---

### ↕️ Sorting

Available sorting options include:
- Name A → Z
- Name Z → A
- Highest Quality / Rank / Rarity
- Lowest Quality / Rank / Rarity
- Newest Release
- Oldest Release
- Archon First / Non-Archon First (Genshin only)

---

### ❤️ Collection System

Characters can be marked as collected from their respective archive pages.

The collected characters are then available through the centralized Collection page.

---

### 👤 Collection Owner

The collection supports an owner name so the scrapbook can identify the owner of the current collection.

---

### 📊 Collection Dashboard

The Collection page provides an overview of the current collection:
- Total Collection
- Genshin Impact Collection
- Honkai: Star Rail Collection
- Zenless Zone Zero Collection
- Completion percentage
- Progress bar

---

### 📄 Character Detail

Each character has a dedicated detail page.

The detail page contains:
- Character portrait
- Character name
- Character version
- Character gallery
- Character information
- Collection statistics

Artwork shown in the gallery depends on the supported game:
- Genshin Impact → Full Wish artwork
- Zenless Zone Zero → Mindscape artwork
- Honkai: Star Rail → Portrait (splash artwork optional)

---

### 💾 JSON Import & Export

The collection can be exported to JSON for local backup.

Previously exported collection data can also be imported again.

This allows the collection to be backed up without requiring a database or online account.

---

### 📑 PDF Export

The collection can be exported as a formatted PDF document.

The PDF includes:
- Cover page with collection statistics
- Summary page with collection breakdown
- Collected character tables for Genshin Impact, Honkai: Star Rail, and Zenless Zone Zero
- Page numbers and export date

---

### 🌙 Dark / Light Mode

The interface supports both Dark and Light modes.

User preference is saved in localStorage and persists across sessions.

---

### 📱 Responsive UI

The interface is designed to adapt to different screen sizes.

The archive, collection, character detail, and shared components use responsive layouts throughout the project.

---

## 🧩 Shared UI

The project uses shared UI patterns between pages, including:
- Navbar (with theme toggle and mobile hamburger)
- Footer
- Buttons
- Section headers
- Pagination
- Character cards
- Collection cards
- Toast notifications
- Loading skeletons
- Scroll to top button
- Filter presets
- Search history

Game-specific pages reuse the same overall UI structure while displaying their own metadata.

---

### 📏 Rules for Truncated Text in PDFs

When exporting a collection to PDF, some text — particularly Name, Faction, or World — may appear truncated with an ellipsis (`...`).

**Why does this happen?**

PDFs use standard paper sizes (such as A4) with a fixed width. To keep tables neat and prevent column overlap, the system automatically truncates text that exceeds the column width and appends an ellipsis (`...`).

**Example:**
- **Original Name (on the web):** `Criminal Investigation Special Response Team`
- **As Displayed in the PDF:** `Criminal Investigation Special Respo...`

**Is this a bug?**

No. This is intentional to keep the PDF layout clean and readable. Full names remain available on the detail page and in the JSON backup.

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Glassmorphism, Responsive design
- **Vanilla JavaScript** — No frameworks
- **LocalStorage** — Collection and preferences storage
- **jsPDF** — PDF export functionality
- **Google Fonts** — Cinzel (display) & Inter (body)
- **Service Worker** — Offline-friendly PWA support

---

## 📁 Project Structure
```
hoyo-scrapbook/
├── assets/ # Images, logos, icons
├── css/ # Stylesheets (base, components, pages)
├── data/ # JSON data files
├── docs/ # Documentation
├── js/ # JavaScript (components, filters, pages, pdf, services, storage, utils)
├── index.html # Home page
├── collection.html # Collection page
├── detail.html # Character detail page
├── genshin.html # Genshin Impact page
├── hsr.html # Honkai: Star Rail page
├── zzz.html # Zenless Zone Zero page
├── sw.js # Service Worker
├── manifest.json # PWA manifest
└── README.md # This file
```

---

## 📚 Documentation

More detailed project documentation is available inside the `docs/` directory.

- [API Documentation](docs/API.md) — External references and data sources
- [Folder Structure](docs/FolderStructure.md) — Detailed directory organization
- [JSON Schema](docs/JSON%20Schema.md) — Data structure documentation

---

## ⚠️ Disclaimer

This is a fan-made personal project.

The project is not affiliated with or officially endorsed by:
- HoYoverse
- Genshin Impact
- Honkai: Star Rail
- Zenless Zone Zero

All game-related names, characters, artwork, and trademarks belong to their respective owners.