---
title: Augments
description: Augments of Arena and ARAM Mayhem, with their texts, numbers, rarity and icons.
order: 7
---

# Augments

Augments are the upgrades of Arena and ARAM: Mayhem. (For TFT's augments, see [Teamfight Tactics](../games/tft.md).) Four files matter:

| File | What it holds |
| --- | --- |
| [`v1/cherry-augments.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/cherry-augments.json) | Every augment of every mode: name, rarity, icon. No descriptions |
| [`cdragon/augments/{language}.json`](https://raw.communitydragon.org/latest/cdragon/augments/en_us.json) | The augments of Arena **and** Mayhem with finished texts, numbers, rarity and icons. For every patch since `13.14` |
| [`cdragon/arena/{language}.json`](https://raw.communitydragon.org/latest/cdragon/arena/en_us.json) | The Arena augments with description, tooltip and numbers |
| [`v1/augment-lists.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/augment-lists.json) | Which augments of the shared pool each mode uses |

To put names and icons next to `playerAugment1` and so on from the Riot API, the first file is all you need. To tell people what an augment does, take the second one: [its fields](item-numbers.md#augments).

```js
const url = "https://raw.communitydragon.org/latest/cdragon/augments/en_us.json";
const { augments } = await (await fetch(url)).json();

const mayhem = augments.filter((augment) => augment.playedIn.includes("KIWI"));
augments.find((augment) => augment.alias === "Typhoon").description;
// "Your Attacks fire a bolt at an additional target dealing 20/50% damage and applying On-Hit effects."
```

## cherry-augments.json

"Cherry" is Riot's code name for Arena, but the 600 entries cover the other modes too.

<!-- check v1/cherry-augments.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The value in match data |
| `nameTRA` | string | The name, translated |
| `simpleNameTRA` | string | Shorter name, mostly empty |
| `augmentNameId` | string | Internal name, the same in every language |
| `rarity` | string | `kSilver`, `kGold`, `kPrismatic` or `kEventChoice` |
| `augmentSmallIconPath`, `augmentLargeIconPath` | string | [Asset paths](../getting-started/asset-paths.md) of the icons |
| `augmentDisplayTags` | string[] | `kDamage`, `kUtility`, `kResilience`, `kSpeed`… |
| `summaryDescription` | string | Empty for every augment |

The small icons are white shapes on a transparent background, so give them a dark one.

## cdragon/arena

CommunityDragon builds this file. It has one key, `augments`, with the 225 augments that are switched on in Arena at 16.24. There is one file for each [language](../getting-started/locales.md); English is `en_us`.

`augment-lists.json` names 57 more augments for `CHERRY`. They are not in this file.

> [!WARNING]
> In old patches the names in this file are wrong. From `13.14` to `14.14` `name` is a key, such as `Cherry_Typhoon_Name`, and in `14.18` and from `14.22` to `15.1` about a dozen are pieces of other texts. `cdragon/augments` has the right names for all of them, with the same ids.

<!-- check cdragon/arena/en_us.json augments[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The same as in `cherry-augments.json` |
| `apiName` | string | The same as `augmentNameId` |
| `name` | string | Translated |
| `desc` | string | Short text |
| `tooltip` | string | Text with `@placeholders@` |
| `dataValues` | object | The numbers for the placeholders |
| `calculations` | object | Formulas for placeholders that are not in `dataValues` |
| `rarity` | number | 0 silver, 1 gold, 2 prismatic, 4 event choice |
| `iconSmall`, `iconLarge` | string | Put `https://raw.communitydragon.org/latest/game/` in front |

### Fill in a tooltip

Typhoon says `dealing @ADRatio*100@% damage`, and `dataValues.ADRatio` is `[0.2, 0.2, 0.5, …]`. The position in the list is the level of the augment, starting at 1. So level 1 gives 20% and level 2 gives 50%.

```js
const url = "https://raw.communitydragon.org/latest/cdragon/arena/en_us.json";
const { augments } = await (await fetch(url)).json();

function fill(augment, level = 1) {
  const values = Object.fromEntries(
    Object.entries(augment.dataValues).map(([name, list]) => [name.toLowerCase(), list]));
  return augment.tooltip.replace(/@(?:spell\.[^:@]+:)?(\w+)(?:\*(-?[\d.]+))?@/g, (whole, name, times = 1) => {
    const list = values[name.toLowerCase()];
    return Array.isArray(list) ? String(Math.round(list[level] * times * 100) / 100) : whole;
  });
}

fill(augments.find((a) => a.apiName === "Typhoon"));
```

- `dataValues.MaxLevel` says how many levels there are. The rest of the list is filler.
- A placeholder such as `@f1@` is a counter the game fills in during play. Remove it.
- `{{ Item_Keyword_OnHit }}` is a key in the game's text table. See [Tooltips](tooltips.md#text-tables).

## ARAM: Mayhem

The code name of Mayhem is "kiwi". [`cdragon/augments`](item-numbers.md#augments) has its augments with everything filled in. For an older patch, start with the pool in `augment-lists.json`: 244 paths at 16.24, each ending in the internal name.

```js
const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/";
const read = async (name) => (await fetch(base + name)).json();
const [lists, all] = await Promise.all([read("augment-lists.json"), read("cherry-augments.json")]);

const pool = lists.find((list) => list.modeName === "KIWI").augmentList;
const names = new Set(pool.map((path) => path.split("/").pop()));
const mayhem = all.filter((augment) => names.has(augment.augmentNameId));
```

For the descriptions and numbers you need [`game/maps/modespecificdata/kiwi.bin.json`](https://raw.communitydragon.org/latest/game/maps/modespecificdata/kiwi.bin.json) (about 13 MB, a [bin file](../binfile.md)). Most entries have a path of the pool as key. Five have only a [hashed key](../hashes.md), so compare `AugmentNameId` with the last part of the path instead:

```js
const kiwi = await (await fetch("https://raw.communitydragon.org/latest/game/maps/modespecificdata/kiwi.bin.json")).json();
const details = Object.values(kiwi).filter((entry) => names.has(entry.AugmentNameId));
```

Such an entry has:

| Field | Meaning |
| --- | --- |
| `AugmentPlatformId` | The `id` in `cherry-augments.json` |
| `NameTra`, `DescriptionTra`, `AugmentTooltipTra` | Keys in the [text table](tooltips.md#text-tables). Look them up in lower case |
| `RootSpell` | Path of the entry with the numbers, in `mSpell.DataValues` |
| `rarity` | 1 gold, 2 prismatic, missing for silver |
| `Enabled` | `false` for the few that are switched off |

Do not pick Mayhem augments by the `ARAM_` in their name. Many do not have it, and some that have it are not in the mode.
