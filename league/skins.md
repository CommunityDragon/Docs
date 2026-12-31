---
title: Skins and chromas
description: Skin ids, splash art, chromas, rarity, skin lines and universes.
order: 3
---

# Skins and chromas

[`cdragon/skins/en_us.json`](collection.md#skins) has every skin finished in one file: put `https://raw.communitydragon.org/latest/` in front of its paths and you have the pictures. To look a skin up, open [Skins](https://explore.communitydragon.org/lol/latest/?view=skins) on explore.

| In Riot's files | In the finished file |
| --- | --- |
| `loadScreenPath` | `loading` |
| `splashPath`, `uncenteredSplashPath` | `centered`, `splash` |
| `tilePath` | `tile` |
| `rarity`: `kEpic` | `rarity`: `epic` |
| `skinLines`, and the names in `skinlines.json` | `lines`, and the names in [`cdragon/lines`](collection.md#skin-lines) |
| `chromaPath` of a chroma | `picture` in `chromas`. With only an id, use cdn: [`chroma/266004`](https://cdn.communitydragon.org/latest/chroma/266004) |
| The skin a chroma belongs to | `skins.find((skin) => skin.chromas.some((chroma) => chroma.id === 266004))` |
| The release patch: not there | `since`: `"8.21"` for K/DA Ahri |
| New recall, voice lines or sounds: not there for most skins | `own`, and [which files they are](collection.md#what-a-skin-has-of-its-own) |

The rest of this page is about Riot's own files. Skins are in two places with the same fields:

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
| `regionRarityId` | number | 0, except in the `zh_cn` files. See [Rarity on the Chinese servers](#rarity-on-the-chinese-servers) |
| `rarityGemPath`, `emblems` | null | Empty, except in the `zh_cn` files |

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
> Until 16.22 most chroma pictures were at `v1/champion-chroma-images/{champion}/{chroma}.png`. Since 16.23 they are in the folder of the skin, and only 59 are left at the old place. The old address still gives you the picture, because raw [looks for moved files](../getting-started/hosts.md#raw), but read `chromaPath` in new code.

## Rarity

`rarityGemPath` is empty in every language but `zh_cn`. Build the gem's address yourself: drop the `k` and use lower case.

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

### Rarity on the Chinese servers

On the Chinese servers many skins have another rarity. It is only in the `zh_cn` files, such as [`zh_cn/v1/skins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/skins.json). There `regionRarityId`, `rarityGemPath` and `emblems` are filled for 1,009 skins, and `rarity` and `isLegacy` have other values for some skins.

| `regionRarityId` | Name | Name in the client | Skins at 16.24 | Gem |
| --- | --- | --- | --- | --- |
| 1 | Historic | 典藏 | 6 | [`1_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/1_large.png) |
| 2 | Hero | 勇士 | 5 | [`2_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/2_large.png) |
| 3 | Emperor | 王者 | 7 | [`3_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/3_large.png) |
| 4 | Epic | 史诗 | 215 | [`4_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/4_large.png) |
| 5 | Legendary | 传说 | 145 | [`5_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/5_large.png) |
| 7 | Limited | 限定版 | 433 | [`7_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/7_large.png) |
| 8 | Mythic | 神话 | 183 | [`8_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/8_large.png) |
| 9 | Ultimate | 终极 | 7 | [`9_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/9_large.png) |
| 10 | Exalted | 圣堂级 | 5 | [`10_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/10_large.png) |
| 11 | Transcendent | 卓越 | 3 | [`11_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/11_large.png) |

Skins without one have the id 0. Each entry of `emblems` has a `name`, such as `Limited`, and an `emblemPath` with the picture. These pictures are the only ones of the client data that are not in `default`: put `global/zh_cn/` in front, as in [`zh_cn/v1/emblem-images/29.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/emblem-images/29.png).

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
