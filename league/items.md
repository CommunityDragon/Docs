---
title: Items
description: Names, prices, recipes and icons of items, and where their numbers are.
order: 4
---

# Items

[`v1/items.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/items.json) is a list with every item of every mode, 863 at 16.24. It is enough for names, prices, recipes and icons.

<!-- check v1/items.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Item id, the same as in Riot API match data |
| `name` | string | Translated. A few names contain tags |
| `description` | string | Finished text with tags such as `<stats>` and `<passive>` |
| `price` | number | Cost of the last step |
| `priceTotal` | number | Full cost, parts included |
| `from` | number[] | Ids of the parts. The same id can appear twice |
| `to` | number[] | Ids of the items it builds into |
| `categories` | string[] | `Health`, `SpellDamage`, `Boots`, `AbilityHaste`… |
| `iconPath` | string | [Asset path](../getting-started/asset-paths.md) of the icon |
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

For the items of one mode, use [`cdragon/items/en_us.json`](https://raw.communitydragon.org/latest/cdragon/items/en_us.json) and filter on [`playedIn`](item-numbers.md#items) and `inStore`. For an older patch, look in the map's [bin file](../binfile.md): [`map11.bin.json`](https://raw.communitydragon.org/latest/game/data/maps/shipping/map11/map11.bin.json) has the entry `Maps/Shipping/Map11/Modes/CLASSIC`, whose `itemLists` point to lists of `Items/{id}`.

```python
import requests

GAME = "https://raw.communitydragon.org/latest/game/data/maps/shipping/"

def items_of(map_file, mode):
    data = requests.get(GAME + map_file, timeout=60).json()   # 10 to 20 MB: keep the result
    lists = data[mode]["itemLists"]
    return {int(path.split("/")[1]) for key in lists for path in data[key]["mItems"]}

rift = items_of("map11/map11.bin.json", "Maps/Shipping/Map11/Modes/CLASSIC")
aram = items_of("map12/map12.bin.json", "Maps/Shipping/Map12/Modes/ARAM")
arena = items_of("map30/map30.bin.json", "Maps/Shipping/Map30/Modes/CHERRY")
```

## The numbers behind an item

`items.json` has numbers only inside its text, and some are missing there: a cooldown reads `(0s)`, and Trinity Force does not say how much damage it deals. [`cdragon/items/en_us.json`](item-numbers.md) has all of them, and the stats of an item as numbers.

For an older patch, or to work them out yourself, use [`game/items.cdtb.bin.json`](https://raw.communitydragon.org/latest/game/items.cdtb.bin.json) (about 16 MB). Its key for an item is `Items/{id}`:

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
