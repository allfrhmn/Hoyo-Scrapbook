# HoYoverse Character Scrapbook

A personal fan-made scrapbook for collecting and organizing characters from HoYoverse games.

Currently supported:
- Genshin Impact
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
- Release version
- Release date
- Portrait
- Full Wish artwork
- Collection status

### Zenless Zone Zero

The Zenless Zone Zero archive provides information such as:
- Agent name
- Attribute
- Faction
- Rank (S Rank / A Rank)
- Release version
- Release date
- Portrait
- Mindscape artwork
- Collection status

---

## 🌟 Features

### Character Archives

Separate archive pages are available for each supported game.
- Genshin Impact character archive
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

#### Zenless Zone Zero
- Attribute
- Faction
- Rank

#### Collection
The centralized collection page provides combined filters for the supported games.

---

### ↕️ Sorting

Available sorting options include:
- Name A → Z
- Name Z → A
- Highest Quality / Rank
- Lowest Quality / Rank
- Newest Release
- Oldest Release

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
- Zenless Zone Zero Collection
- Completion percentage
- Progress bar

---

### 📄 Character Detail

Each character has a dedicated detail page.

The detail page contains:
- Character portrait
- Character name
- Character description
- Character gallery
- Character information
- Collection statistics

Artwork shown in the gallery depends on the supported game.

For example:
- Genshin Impact → Full Wish artwork
- Zenless Zone Zero → Mindscape artwork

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
- Collected character cards with images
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
- Navbar (with theme toggle)
- Footer
- Buttons
- Section headers
- Pagination
- Character cards
- Collection cards
- Toast notifications
- Loading skeletons
- Scroll to top button

Game-specific pages reuse the same overall UI structure while displaying their own metadata.

---
### 📏 Rules for Truncated Text in PDFs

When exporting a collection to PDF, you may notice that some text—particularly like Name, Faction or Region names—appears truncated, indicated by an ellipsis (`...`).

**Why does this happen?**
PDFs use standard paper sizes (such as A4) with a fixed width. To ensure that tables remain neat and that columns do not overlap or collide, the system automatically truncates text that exceeds the column width, adding an ellipsis (`...`) at the end.

**Example:**
- **Original Name (on the web):** `Criminal Investigation Special Response Team`
- **As Displayed in the PDF:** `Criminal Investigation Spec...`

**Is this a bug?**
No. This is an intentional design feature, implemented to ensure the PDF layout remains professional and easy to read—much like a formal table or official report.

**How ​​to view the full names:**
- View the character details directly on the webpage.
- The original JSON backup file retains the full, untruncated names.

---

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Glassmorphism, Responsive design
- **Vanilla JavaScript** - No frameworks
- **LocalStorage** - Collection and preferences storage
- **jsPDF** - PDF export functionality
- **Google Fonts** - Cinzel (display) & Inter (body)

---

## 📁 Project Structure

```
hoyo-scrapbook/
├── assets/          # Images, logos, icons
├── css/             # Stylesheets (base, components, pages)
├── data/            # JSON data files
├── docs/            # Documentation
├── js/              # JavaScript (components, filters, pages, pdf, services, storage, utils)
├── index.html       # Home page
├── collection.html  # Collection page
├── detail.html      # Character detail page
├── genshin.html     # Genshin Impact page
├── zzz.html         # Zenless Zone Zero page
└── README.md        # This file
```

---

## 📚 Documentation

More detailed project documentation is available inside the `docs/` directory.

- [API Documentation](docs/API.md) - External references and data sources
- [Folder Structure](docs/FolderStructure.md) - Detailed directory organization
- [JSON Schema](docs/JSON%20Schema.md) - Data structure documentation

---

## ⚠️ Disclaimer

This is a fan-made personal project.

The project is not affiliated with or officially endorsed by:
- HoYoverse
- Genshin Impact
- Zenless Zone Zero

All game-related names, characters, artwork, and trademarks belong to their respective owners.