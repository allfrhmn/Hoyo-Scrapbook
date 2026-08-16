# JSON Schema

This document describes the JSON data structure used by **Hoyo Scrapbook**.

The project stores character and agent information in JSON files so the frontend can render cards, details, filters, collection data, and export information consistently.

---

## 1. Genshin Impact

Genshin Impact character data is stored in:

```
src/data/genshin.json

```

### Schema

```
{
    "id": "integer",
    "slug": "string",
    "name": "string",
    "gender": "string",
    "quality": "integer",
    "element": "string",
    "weapon": "string",
    "region": "string",
    "archon": "string",
    "birthday": "string",
    "version": "string",
    "orderVersion": "integer",
    "releaseDate": "string" 
}

```

Example : 

```
{
    "id": 1088,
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

## 2. Zenless Zone Zero

Zenless Zone Zero agent data is stored in:

```
src/data/zzz.json

```

## Schema

```
{
    "id": "integer",
    "slug": "string",
    "name": "string",
    "gender": "string",
    "rank": "string",
    "attribute": "string",
    "specialty": "string",
    "faction": "string",
    "birthday": "string",
    "version": "string",
    "orderVersion": "integer",
    "releaseDate": "string"
}

```

Example : 

```
{
    "id": 2035,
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

# Data Rules

The following rules should be maintained when adding new entries:

1. Every character or agent must have a unique id.
2. Every character or agent must have a unique slug.
3. ```slug``` values should use kebab-case.
4. ```quality``` in Genshin should use numeric values such as 4 or 5.
5. ```rank``` in ZZZ should use the supported rank values.
6. ```releaseDate``` should use the ```MM-DD``` format.
7. Image filenames must match the actual files inside the asset directories.
8. JSON property names should use camelCase.
9. Optional boolean properties such as archon should use true or false.
10. New data should follow the existing structure instead of introducing a different schema for individual entries.

---