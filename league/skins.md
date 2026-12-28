---
title: Skins and chromas
description: Skin ids, splash art, chromas, rarity, skin lines and universes.
order: 3
---

# Skins and chromas

Skins are in two places with the same fields:

- in `skins` of [`v1/champions/{id}.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champions/266.json), for one champion (small),
- in [`v1/skins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/skins.json), for all champions (several MB). This file is an object with the skin id as key, not a list.

## The id

```text
skin id = champion id × 1000 + number      266002 = Aatrox (266), number 2
```

Number 0 is the base skin. Chromas use the same numbers as skins: `266004` is a chroma of `266002`. So the numbers of a champion's skins have gaps. Never count from 0 upwards; read the ids from the file.

```js
// Find any skin or chroma id. Only one small file is needed.
async function findSkin(id) {
  const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/";
  const champion = await (await fetch(`${base}champions/${Math.floor(id / 1000)}.json`)).json();
  for (const skin of champion.skins) {
    if (skin.id === id) return skin;
    const chroma = (skin.chromas ?? []).find((c) => c.id === id);
    if (chroma) return { ...chroma, parent: skin.id };
  }
}
```

`skins.json` also has entries with eight digits, such as `60001301`. They belong to the Classic Rift mode. Keep ids below 1,000,000 for the normal skins.

## Fields of a skin

<!-- check v1/skins.json {} -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | See above |
| `name` | string | Translated |
| `contentId` | string | Riot's internal id |
| `isBase` | boolean | `true` for number 0 |
| `isLegacy` | boolean | In the legacy vault |
| `rarity` | string | `kEpic` and others, see [rarity](#rarity) |
| `description` | string, null | Short text about the skin |
| `featuresText` | string, null | List of features, with HTML tags |
| `skinLines` | object[], null | The skin lines, as `[{ "id": 35 }]`. `null` for base skins |
| `chromas` | object[], optional | Missing when the skin has no chromas |
| `skinClassification`, `skinType` | string | Internal labels, mostly the same everywhere |
| `questSkinInfo` | object, optional | Tiers of the few skins that change in steps |
| `skinAugments` | object, optional | Borders of a few skins |
| `skinFeaturePreviewData` | object[], optional | Pictures and videos of special abilities, for a few skins |
| `regionRarityId` | number | No useful value today |
| `rarityGemPath`, `emblems` | null | No useful value today |

### Pictures and videos

All of these are [asset paths](../getting-started/asset-paths.md), except `previewVideoUrl`.

<!-- check v1/skins.json {} -->

| Field | Type | What you get |
| --- | --- | --- |
| `splashPath` | string | Splash art, centred on the champion |
| `uncenteredSplashPath` | string | The full splash art |
| `tilePath` | string | Square crop |
| `loadScreenPath` | string | Tall picture of the loading screen |
| `loadScreenVintagePath` | string, optional | Older loading screen with a border |
| `chromaPath` | string, null, optional | The skin itself in the chroma picker |
| `splashVideoPath`, `collectionSplashVideoPath` | string, null | Animated splash art, for a few skins |
| `collectionCardHoverVideoPath` | string, null | Animated card, for a few skins |
| `previewVideoUrl` | string, null | A complete YouTube link. Do not convert it |

[![Mecha Aatrox](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/aatrox/skins/skin02/images/aatrox_splash_tile_2.jpg)](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/aatrox/skins/skin02/images/aatrox_splash_centered_2.jpg)

Take the path from the file and do not build it from the number. Some skins keep their art in another skin's folder.

## Chromas

Chromas exist only inside their skin, in `chromas[]`.

<!-- check v1/skins.json {}.chromas[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Counts with the skins, see above |
| `name` | string | Full name, such as "Mecha Aatrox (Obsidian)". Translated |
| `colors` | string[] | Two hex colours of the swatch. Often twice the same |
| `chromaPath` | string | [Asset path](../getting-started/asset-paths.md) of the picture |
| `tilePath` | string | The same picture |
| `description` | string | How it was released |
| `descriptions`, `rarities` | object[] | The same per region. `riot` is the general entry |
| `contentId`, `relatedPrimeContentId`, `skinClassification` | string | Internal |
| `skinAugments` | object, optional | Borders, for a few chromas |

> [!WARNING]
> Until 16.22 most chroma pictures were at `v1/champion-chroma-images/{champion}/{chroma}.png`. Since 16.23 they are in the folder of the skin, and only 59 are left at the old place. Always read `chromaPath`.

## Rarity

`rarityGemPath` is empty for every skin. Build the gem's address yourself: drop the `k` and use lower case.

| `rarity` | Skins at 16.24 | Gem |
| --- | --- | --- |
| `kNoRarity` | 798 | none |
| `kRare` | 19 | none |
| `kEpic` | 1,010 | [`epic.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/epic.png) |
| `kLegendary` | 129 | [`legendary.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/legendary.png) |
| `kUltimate` | 7 | [`ultimate.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/ultimate.png) |
| `kMythic` | 173 | [`mythic.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/mythic.png) |
| `kExalted` | 5 | [`exalted.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/exalted.png) |
| `kTranscendent` | 3 | [`transcendent.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/transcendent.png) |

Prices are not in the files.

## Skin lines and universes

A skin names its lines in `skinLines`. [`v1/skinlines.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/skinlines.json) has their names.

<!-- check v1/skinlines.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The id used in `skinLines` |
| `name` | string | "Mecha". Translated |
| `description` | string | Often empty |

[`v1/universes.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/universes.json) groups the lines. Here the link goes the other way: a universe lists its lines.

<!-- check v1/universes.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Universe id |
| `name` | string | "Eclipse". Translated |
| `description` | string | Text of the collection page |
| `skinSets` | number[] | Ids from `skinlines.json` |
| `imagePath` | string | Empty |

A skin can be in two lines, a line in two universes, and 12 lines are in no universe at all. Keep lists, and be ready for an empty one.

## Round portraits

The small round icons from the game are not in these files. They are game textures: [`game/assets/characters/aatrox/hud/aatrox_circle_2.png`](https://raw.communitydragon.org/latest/game/assets/characters/aatrox/hud/aatrox_circle_2.png). Not every skin has one, and the names differ, so look in the champion's [`hud/` folder](https://raw.communitydragon.org/latest/game/assets/characters/aatrox/hud/) first.
