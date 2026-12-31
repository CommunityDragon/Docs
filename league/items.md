---
title: Items
description: Names, prices, recipes and icons of items, and where their numbers are.
order: 4
---

# Items

[`v1/items.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/items.json) is a list with every item of every mode, 863 at 16.24. It is enough for names, prices, recipes and icons. For the stats as numbers and the items of one mode, take [`cdragon/items/en_us.json`](item-numbers.md#items).

To look an item up, open [Items](https://explore.communitydragon.org/lol/latest/?view=numbers&show=items) on explore. [The table](https://explore.communitydragon.org/lol/latest/?view=numbers&show=items&as=table) sorts them by price, by any stat and by what their stats are worth in gold. **Copy table** takes it along, with the ids, to paste into Excel or Google Sheets.

<!-- check v1/items.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Item id, the same as in Riot API match data |
| `name` | string | Translated. A few names contain tags |
| `description` | string | Finished text with tags such as `<stats>` and `<passive>` |
| `price` | number | Cost of the last step, the combine cost |
| `priceTotal` | number | Total gold, parts included |
| `from` | number[] | Ids of the parts. The same id can appear twice |
| `to` | number[] | Ids of the items it builds into |
| `categories` | string[] | `Health`, `SpellDamage`, `Boots`, `AbilityHaste`… |
| `iconPath` | string | [Asset path](../getting-started/asset-paths.md) of the icon: put `https://raw.communitydragon.org/latest` in front of it |
| `inStore` | boolean | Can be bought in at least one mode |
| `displayInItemSets` | boolean | Offered in the client's item set editor |
| `active` | boolean | Has an active effect |
| `maxStacks` | number | How many fit in one slot |
| `specialRecipe` | number | For items that transform: the item it comes from. Otherwise 0 |
| `requiredChampion` | string | Alias of the only champion that can use it, mostly empty |
| `requiredAlly` | string | Always empty today |
| `requiredBuffCurrencyName` | string | What it is paid with, if not gold |
| `requiredBuffCurrencyCost` | number | The price in that currency |
| `isEnchantment` | boolean | Always `false` today |

Rabadon's Deathcap, `3089`, costs `priceTotal` 3500: two parts `1058`, plus `price` 1100.

## The same item with several ids

Modes have their own copies of items, with their own prices and numbers. At 16.24 Rabadon's Deathcap is there three times:

| Id | Mode | `priceTotal` |
| --- | --- | --- |
| `3089` | Summoner's Rift and ARAM | 3500 |
| `223089` | Arena | 2500 |
| `773089` | Classic Rift | 3300 |

| Ids | Mostly used in |
| --- | --- |
| up to four digits | Summoner's Rift and ARAM |
| `22xxxx`, `44xxxx` | Arena |
| `32xxxx` | Swiftplay |
| `77xxxx` | Classic Rift |

Always look up the exact id you were given. Do not cut off the prefix: some copies have another name than the item with the short id.

For the items of one mode, use [`cdragon/items/en_us.json`](https://raw.communitydragon.org/latest/cdragon/items/en_us.json) and filter on [`playedIn`](item-numbers.md#items) and `inStore`:

```js
const { items } = await (await fetch("https://raw.communitydragon.org/latest/cdragon/items/en_us.json")).json();
const arena = items.filter((item) => item.playedIn.includes("CHERRY") && item.inStore);
```

## The numbers behind an item

[`cdragon/items/en_us.json`](item-numbers.md) has the stats of every item as numbers, and its text with nothing missing:

```js
items.find((item) => item.id === 3158).stats; // Ionian Boots of Lucidity: { abilityHaste: 10, moveSpeed: 45 }
```

In `items.json` the numbers are only inside the text, and some are missing: a cooldown reads `(0s)`, and Trinity Force does not say how much damage it deals.

To work them out yourself, use [`game/items.cdtb.bin.json`](https://raw.communitydragon.org/latest/game/items.cdtb.bin.json) (about 16 MB). From 11.1 to 13.14 it is `game/global/items/items.bin.json`. Its key for an item is `Items/{id}`:

| In `Items/3053` (Sterak's Gage) | Meaning | At 16.24 |
| --- | --- | --- |
| `mFlatHPPoolMod`, `mPercentTenacityItemMod`, … | Stats of the item | 400 health, 0.2 tenacity |
| `mDataValues[]` | Named numbers, as `mName` and `mValue` | `Cooldown` 90, `BaseShieldRatio` 0.6 |
| `mItemCalculations` | Formulas for the tooltip | `BonusAD`, `ShieldSize` |
| `DataValuesModeOverride` | Other numbers in some modes | `ARAM`: `Cooldown` 75 |

The mode names in `DataValuesModeOverride` are written as in the map file, capitals included: `ARAM`, `URF`, `Kiwi` (ARAM: Mayhem), `cherry` (Arena). An override lists only what changes; the rest stays as in `mDataValues`. [Tooltips](tooltips.md) explains how text and numbers come together.

## Icons

[![Rabadon's Deathcap](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/items/icons2d/3089_mage_t3_deathcap.png)](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/items/icons2d/3089_mage_t3_deathcap.png)

File names contain more than the id, so take them from `iconPath`. When you only have an id, use the short link: `https://cdn.communitydragon.org/latest/item/3089`. See [short links on cdn](../cdn.md#items).
