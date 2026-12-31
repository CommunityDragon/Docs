---
title: Icons, emotes, wards and other cosmetics
description: The files for summoner icons, emotes, ward skins, banners, TFT companions and loot.
order: 9
---

# Icons, emotes, wards and other cosmetics

Champion skins have [their own page](skins.md). Everything else you can own or show is here. All names and descriptions are translated.

Icons, emotes, wards, banners, trophies and finishers are also in [finished files](collection.md), with the patch each of them came with. To look at them, open [Icons](https://explore.communitydragon.org/lol/latest/?view=skins&show=icons), [Emotes](https://explore.communitydragon.org/lol/latest/?view=skins&show=emotes) or [Wards](https://explore.communitydragon.org/lol/latest/?view=skins&show=wards) on explore.

| What | File | Entries at 16.24 |
| --- | --- | --- |
| Summoner icons | [`v1/summoner-icons.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-icons.json), [`v1/summoner-icon-sets.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-icon-sets.json) | 5,234 |
| Emotes | [`v1/summoner-emotes.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-emotes.json) | 2,466 |
| Ward skins | [`v1/ward-skins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/ward-skins.json), [`v1/ward-skin-sets.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/ward-skin-sets.json) | 266 |
| Banners and crests | [`v1/regalia.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/regalia.json), [`v1/summoner-banners.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-banners.json) | 140 and 119 |
| Clash trophies | [`v1/summoner-trophies.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-trophies.json) | 80 |
| Nexus finishers | [`v1/nexusfinishers.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/nexusfinishers.json) | 7 |
| Eternals | [`v1/statstones.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/statstones.json) | 519 sets |
| Challenges and titles | [`v1/challenges.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/challenges.json) | 406 and 360 |
| Little Legends and chibis | [`v1/companions.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/companions.json) | 2,059 |
| TFT arenas, booms, portals | [`v1/tftmapskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftmapskins.json), [`v1/tftdamageskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftdamageskins.json), [`v1/tftzoomskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftzoomskins.json) | 143, 361, 67 |
| Loot | [`v1/loot.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/loot.json) | 3,801 items |

## Summoner icons

For the picture you need only the id, which the Riot API calls `profileIconId` or `profileIcon`. The files are JPG:

```text
https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/profile-icons/588.jpg
https://cdn.communitydragon.org/latest/profile-icon/588
```

Load `summoner-icons.json` (2.3 MB) only when you want the titles.

<!-- check v1/summoner-icons.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Icon id |
| `contentId` | string | Riot's internal id |
| `title` | string | Name of the icon |
| `yearReleased` | number | Year |
| `isLegacy` | boolean | No longer available |
| `imagePath` | string, optional | [Asset path](../getting-started/asset-paths.md). Missing for 86 icons, which have no picture |
| `descriptions` | object[] | `region` and `description`, usually one entry with the region `riot` |
| `rarities` | object[] | `region` and `rarity` |
| `disabledRegions` | string[] | Regions where the icon is switched off |
| `esportsTeam`, `esportsRegion`, `esportsEvent` | string, optional | Only on esports icons |

[`v1/profile-icons.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/profile-icons.json) is a small list with only `id` and `iconPath`. Use it to check that an icon exists.

## Emotes

<!-- check v1/summoner-emotes.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Emote id |
| `contentId` | string | Riot's internal id |
| `name`, `description` | string | Translated |
| `inventoryIcon` | string | [Asset path](../getting-started/asset-paths.md) of the picture |
| `taggedChampionsIds` | number[] | Champions the emote belongs to |

A few emotes have no picture. Their `inventoryIcon` is the bare `/lol-game-data/assets/`, so check for that before you build a link.

## Ward skins

<!-- check v1/ward-skins.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Ward skin id |
| `contentId` | string | Riot's internal id |
| `name`, `description` | string | Translated |
| `wardImagePath` | string | [Asset path](../getting-started/asset-paths.md) of the ward |
| `wardShadowImagePath` | string | Its shadow, a separate picture to put underneath |
| `isLegacy` | boolean | No longer available |
| `regionalDescriptions`, `rarities` | object[] | Text and rarity per region |

The pictures can also be built from the id: [`content/src/leagueclient/wardskinimages/wardhero_1.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/content/src/leagueclient/wardskinimages/wardhero_1.png) and [`wardheroshadow_1.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/content/src/leagueclient/wardskinimages/wardheroshadow_1.png).

## Banners and crests

<!-- check v1/regalia.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | A number written as text |
| `idSecondary` | string | Rank or variant, such as `UNRANKED` |
| `contentId` | string | Riot's internal id |
| `assetPath` | string | [Asset path](../getting-started/asset-paths.md) of the picture |
| `regaliaType` | string | `kBanner` or `kNone` |
| `localizedName`, `localizedDescription` | string | Translated |
| `isSelectable` | boolean | The player can choose it |
| `isTencentOnly` | boolean | Only on the Chinese servers |

The `id` alone is not unique. Use `id` and `idSecondary` together.

## Challenges

`challenges.json` is an object with `challenges` and `titles`. The keys of `challenges` are the ids the Riot API's challenges endpoints use. `titles` has the achievement titles players earn with them. A level that gives one names it in `rewards`, with the category `TITLE`:

```js
const url = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/challenges.json";
const { challenges, titles } = await (await fetch(url)).json();

const [reward] = challenges["101104"].thresholds.GOLD.rewards; // the challenge Bad Medicine
titles[reward.id].name; // "Angel of Mercy"
```

<!-- check v1/challenges.json challenges{} -->

| Field | Type | Meaning |
| --- | --- | --- |
| `name`, `description`, `descriptionShort` | string | Translated |
| `source` | string | Where the points come from: matches (`EOGD`), the challenge tree (`CHALLENGES`) and others |
| `tags` | object | `parent` is the id of the group above it |
| `queueIds` | number[] | [Queues](queues-and-maps.md) that count. Empty means no limit |
| `seasons` | number[] | Seasons it belongs to |
| `endTimestamp` | number | When it ends, 0 for never |
| `thresholds` | object | For each level, `IRON` to `CHALLENGER`, the points needed (`value`) and the `rewards` |
| `levelToIconPath` | object | [Asset path](../getting-started/asset-paths.md) of the token for each level |
| `leaderboard` | boolean | Has a leaderboard |
| `reverseDirection` | boolean | Lower is better |

## Little Legends and chibis

<!-- check v1/companions.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `itemId` | number | The id to use as key. In [match data](riot-api.md#short-links-for-every-field) it is `companion.item_ID`. For only the picture: [`tactician/13011`](https://cdn.communitydragon.org/latest/tactician/13011) on cdn |
| `contentId` | string | Riot's internal id |
| `name`, `description`, `speciesName` | string | Translated |
| `speciesId` | number | Same for all colours of one legend |
| `level` | number | Star level, 1 to 3 |
| `upgrades` | string[] | `contentId` of the next levels |
| `loadoutsIcon` | string | [Asset path](../getting-started/asset-paths.md) of the picture |
| `companionType` | string | `kLittleLegend`, `kChibi` or `kStyle2` |
| `rarity`, `TFTRarity` | string | Such as `Epic` and `kMythic` |
| `rarityValue` | number | The rarity as a number |
| `isDefault`, `TFTOnly`, `IsWIP` | boolean | Flags for the client |

## Loot

In `loot.json` the ids of `LootItems` are made of a type and an item id: `COMPANION_…`, `STATSTONE_SHARD_…`, `CHEST_…`. `LootRecipes` says what can be made out of them. The file has no prices and mostly no odds.
