# API Documentation

## HoYo Scrapbook

This document describes the external APIs used as references or data sources for the HoYo Scrapbook project.

The project focuses on:

- Genshin Impact
- Zenless Zone Zero

The APIs are used only to retrieve/reference game-related character data and are not required for the core local scrapbook functionality.

---

## 1. Genshin Impact

### Genshin Impact Wiki

The Genshin Impact Wiki is used as a reference for character information and assets.

**Website:**

https://genshin-impact.fandom.com/

### Data Used

The project may reference information such as:

- Character name
- Element
- Region
- Quality
- Release version
- Release date
- Character artwork
- Portrait artwork
- Wish artwork

### Notes

The scrapbook stores the required character information locally in JSON files.

The external wiki is therefore treated primarily as a reference/source for collecting and organizing the project data.

---

## 2. Zenless Zone Zero

### Zenless Zone Zero Wiki

The Zenless Zone Zero Wiki is used as a reference for agent information and assets.

**Website:**

https://zenless-zone-zero.fandom.com/

### Data Used

The project may reference information such as:

- Agent name
- Attribute
- Faction
- Rank
- Release version
- Release date
- Agent portrait
- Mindscape artwork
- Character artwork

### Notes

Similar to the Genshin Impact data, the required information is stored locally in JSON files.

The external wiki is primarily used as a reference when preparing and maintaining the scrapbook dataset.

---

## 3. Local Data

The HoYo Scrapbook does not depend on continuously fetching character data from these websites.

Character information is stored locally in JSON files.

Example structure:

```
js/
└── data/
    ├── genshin/
    │   └── genshin.json
    │
    └── zzz/
        └── zzz.json
```        

The local JSON files allow the scrapbook to work without requiring an external API request every time the page is opened.

---

## 4. API Usage Philosophy

The project is designed as a personal, local scrapbook rather than a production web application.

Therefore:

- External APIs are not required for normal page rendering.
- Character data is stored locally.
- Images are stored locally whenever possible.
- The project does not continuously synchronize with external services.
- Data can be manually updated when new characters are added.
-The project can be used without deploying a backend server.

---

## 5. Data Flow

The general data flow is:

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
For example : 

```
Genshin Wiki
     │
     ▼
genshin.json
     │
     ▼
Genshin JavaScript
     │
     ▼
genshin.html
     │
     ▼
Character Cards

```
And for Zenless Zone Zero:

```
ZZZ Wiki
     │
     ▼
zzz.json
     │
     ▼
ZZZ JavaScript
     │
     ▼
zzz.html
     │
     ▼
Agent Cards

```
---

## 6. Important Note

The HoYo Scrapbook is a fan-made personal project.

The project is not affiliated with or officially endorsed by:

- HoYoverse
- Genshin Impact
- Zenless Zone Zero

All game-related names, characters, artwork, and trademarks belong to their respective owners.

---