# API Documentation

## HoYo Scrapbook

This document describes the external APIs and references used as data sources for the HoYo Scrapbook project.

The project focuses on:
- Genshin Impact
- Honkai: Star Rail
- Zenless Zone Zero

The APIs are used only to retrieve/reference game-related character data and are not required for the core local scrapbook functionality.

---

## 1. Genshin Impact

### Genshin Impact Wiki

The Genshin Impact Wiki is used as a reference for character information and assets.

**Website:**
https://genshin-impact.fandom.com/

### Data Used

- Character name
- Element
- Region
- Quality (4 Stars / 5 Stars)
- Weapon
- Archon status
- Birthday
- Release version
- Release date
- Character artwork
- Portrait artwork
- Wish artwork

---

## 2. Honkai: Star Rail

### Honkai: Star Rail Wiki

The Honkai: Star Rail Wiki is used as a reference for character information and assets.

**Website:**
https://honkai-star-rail.fandom.com/

### Data Used

- Character name
- Combat Type
- Path
- Rarity (4 Stars / 5 Stars)
- World
- Release version
- Release date
- Portrait artwork

### Notes

Most HSR characters do not have official birthdays. The `birthday` field is left empty and displayed as "Unknown" on the detail page. Collaboration characters from outside HSR (e.g. ZZZ or Fate/stay night) use `world: "another-world"` and are shown with text only.

---

## 3. Zenless Zone Zero

### Zenless Zone Zero Wiki

The Zenless Zone Zero Wiki is used as a reference for agent information and assets.

**Website:**
https://zenless-zone-zero.fandom.com/

### Data Used

- Agent name
- Attribute
- Faction
- Specialty
- Rank (S Rank / A Rank)
- Birthday
- Release version
- Release date
- Agent portrait
- Mindscape artwork
- Character artwork

### Notes

Collaboration characters from Honkai: Star Rail (e.g. Robin) may appear with an empty `birthday` field and are handled the same way as HSR characters.

---

## 4. Local Data

The HoYo Scrapbook does not depend on continuously fetching character data from external websites.

Character information is stored locally in JSON files.

Example structure:
```
data/
├── genshin.json
├── hsr.json
└── zzz.json
```

---

## 5. API Usage Philosophy

The project is designed as a personal, local scrapbook rather than a production web application.

Therefore:
- External APIs are not required for normal page rendering.
- Character data is stored locally.
- Images are stored locally whenever possible.
- The project does not continuously synchronize with external services.
- Data can be manually updated when new characters are added.
- The project can be used without deploying a backend server.

---

## 6. Data Flow
```
External Wiki / Reference
│
▼
Manual Data Collection
│
▼
Local JSON
│
▼
JavaScript
│
▼
HTML / UI
```

---

## 7. Important Note

The HoYo Scrapbook is a fan-made personal project.

The project is not affiliated with or officially endorsed by:
- HoYoverse
- Genshin Impact
- Honkai: Star Rail
- Zenless Zone Zero

All game-related names, characters, artwork, and trademarks belong to their respective owners.