---
title: Runes
description: Runes, stat shards and rune trees, and how to read them from match data.
order: 5
---

# Runes

In the files, runes are called perks and rune trees are called styles. To look a rune up, open [Runes](https://explore.communitydragon.org/lol/latest/?view=numbers&show=runes) on explore.

| File | What it holds |
| --- | --- |
| [`cdragon/runes/{language}.json`](https://raw.communitydragon.org/latest/cdragon/runes/en_us.json) | The [finished file](item-numbers.md#runes): every rune and stat shard with its tree, row, text and numbers. For every patch since 11.1 |
| [`v1/perks.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/perks.json) | A list of every rune and every stat shard: name, text, icon |
| [`v1/perkstyles.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/perkstyles.json) | The five trees, and which rune is in which row |

## perks.json

<!-- check v1/perks.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The value match data calls `perk` |
| `name` | string | Translated |
| `iconPath` | string | [Asset path](../getting-started/asset-paths.md) of the icon |
| `shortDesc` | string | One or two sentences, with tags |
| `longDesc` | string | Full text with the numbers filled in |
| `tooltip` | string | Full text with `@placeholders@` |
| `endOfGameStatDescs` | string[] | Lines for the match history. See [below](#runes-in-match-data) |
| `majorChangePatchVersion` | string | Patch of the last big change |
| `recommendationDescriptor` | string | Short label such as "True Damage, Income" |
| `recommendationDescriptorAttributes` | object | The same as numbers |

At 16.24 the list has 103 entries and 69 of them are in a tree. The others are old runes and internal entries. Keep them: old matches still use those ids.

## perkstyles.json

The list is in `styles`, next to a `schemaVersion`.

<!-- check v1/perkstyles.json styles[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | 8000 Precision, 8100 Domination, 8200 Sorcery, 8300 Inspiration, 8400 Resolve |
| `name`, `tooltip` | string | Translated |
| `iconPath` | string | [Asset path](../getting-started/asset-paths.md) of the icon |
| `slots` | object[] | The seven rows, see below |
| `allowedSubStyles` | number[] | Trees you can pick as second tree |
| `defaultPageName` | string | Name of the preset page |
| `defaultSubStyle` | number | Second tree of the preset page |
| `defaultPerks` | number[] | Runes of the preset page: four, two of the second tree, three shards |
| `defaultPerksWhenSplashed` | number[] | Preset runes when this is the second tree |
| `defaultStatModsPerSubStyle` | object[] | Preset shards for each second tree |
| `subStyleBonus` | object[] | Internal entries for tree combinations |
| `assetMap` | object | Background art, by keystone |
| `isAdvanced` | boolean | `true` only for Inspiration |

Every tree has the same seven rows in `slots`:

<!-- check v1/perkstyles.json styles[].slots[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `type` | string | `kKeyStone` for row 0, `kMixedRegularSplashable` for rows 1 to 3, `kStatMod` for rows 4 to 6 |
| `slotLabel` | string | Name of the row, such as "Malice" or "Offense". Empty for keystones |
| `perks` | number[] | Ids from `perks.json`, left to right |

> [!TIP]
> Do not guess the tree from the id. Triumph is 9111 but belongs to Precision, and Unflinching is 8242 but belongs to Resolve. Read `slots`.

## Stat shards

Data Dragon's `runesReforged.json` has no stat shards. Match data calls them `statPerks`, file names say `statmods`, and in the [finished file](item-numbers.md#runes) they are the entries whose `row` is `shard`:

```js
const { gameVersion, participants } = match.info; // a match of match-v5
const patch = gameVersion.split(".").slice(0, 2).join("."); // "16.24"
const { runes } = await (await fetch(`https://raw.communitydragon.org/${patch}/cdragon/runes/en_us.json`)).json();

runes.filter((rune) => rune.row === "shard").length; // 7 at 16.24

const { offense, flex, defense } = participants[0].perks.statPerks; // 5008, 5008, 5011
[offense, flex, defense].map((id) => runes.find((rune) => rune.id === id).description);
// ["+9 Adaptive Force", "+9 Adaptive Force", "+65 Health"]
```

Take the patch of the match, because the numbers and the choices change. In `perks.json` the shards are ordinary entries:

| Id | Name | Row |
| --- | --- | --- |
| 5008 | Adaptive Force | Offense, Flex |
| 5005 | Attack Speed | Offense |
| 5007 | Ability Haste | Offense |
| 5010 | Move Speed | Flex |
| 5001 | Health Scaling | Flex, Defense |
| 5011 | Health | Defense |
| 5013 | Tenacity and Slow Resist | Defense |
| 5002, 5003 | Armor, Magic Resist | None since 14.2, but in older matches |

Their icons have misleading file names: 5001 uses `StatModsHealthPlusIcon.png` and 5011 uses `StatModsHealthScalingIcon.png`. Use `iconPath`, or the short link `https://cdn.communitydragon.org/latest/stat-mod/5008`.

## Runes in match data

A participant in match-v5 has a `perks` object:

```json
{
  "statPerks": { "offense": 5008, "flex": 5008, "defense": 5011 },
  "styles": [
    { "description": "primaryStyle", "style": 8000,
      "selections": [{ "perk": 9111, "var1": 636, "var2": 140, "var3": 0 }] },
    { "description": "subStyle", "style": 8400, "selections": [] }
  ]
}
```

`style` is an id in `perkstyles.json`. `perk` and the three `statPerks` are ids in `perks.json`. The numbers `var1` to `var3` belong in the lines of `endOfGameStatDescs`:

```js
function matchLines(rune, selection) {
  return rune.endOfGameStatDescs.map((line) => line
    .replace(/@eogvar([123])@/gi, (_, n) => selection["var" + n] ?? "")
    .replace(/<[^>]+>/g, " "));
}
// Triumph: ["Total Health Restored: 636", "Total bonus gold granted: 140"]
```

The lines do not always use the variables in order, so replace by number.

## The numbers behind a rune

`longDesc` is enough for people. If you need the values themselves, [`cdragon/runes/en_us.json`](item-numbers.md#runes) has them, with what is different in ARAM and other modes. They come from [`game/perks.cdtb.bin.json`](https://raw.communitydragon.org/latest/game/perks.cdtb.bin.json). To read that yourself, find the entry whose `mPerkId` is your id and read `mEffectAmount` in its script data. [Bin files](../binfile.md) explains the format.
