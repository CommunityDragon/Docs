---
title: Coming from Data Dragon
description: Which CommunityDragon file and field replaces each Data Dragon file, and when to stay with Data Dragon.
order: 14
---

# Coming from Data Dragon

[Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon) is Riot's official set of static files. CommunityDragon has the files of the game itself. The ids are the same, so you can use both together.

## Change only the host

`cdn.communitydragon.org` answers the addresses of Data Dragon, with the same keys, types and ids:

| Data Dragon | Here |
| --- | --- |
| `https://ddragon.leagueoflegends.com/cdn/16.24.1/data/en_US/champion.json` | [`https://cdn.communitydragon.org/cdn/16.24.1/data/en_US/champion.json`](https://cdn.communitydragon.org/cdn/16.24.1/data/en_US/champion.json) |

It works for `versions.json`, `languages.json`, `realms`, the data files and the pictures. The version can also be `latest` or `pbe`. Versions before 11.1, sprite sheets and everything else are redirects to Riot.

What is better than at Riot:

- Texts have their numbers: `35/60/85/110/135 (+50% AP)` instead of `{{ totaldamage }}`. A `?` is a number that is only known in a match.
- `attackdamageperlevel` is the real value, and `datavalues` has the numbers of every ability per rank.
- Passives have a `tooltip` with numbers.

For `pbe` and a patch that Riot has not published yet, tips and search words are those of Riot's last version.

## Which one to use

| You need | Use |
| --- | --- |
| Champion, item, rune and spell names, icons and texts | Either |
| Stat shards, queue names, augments, chroma colours, skin lines, icon titles | CommunityDragon |
| Exact ability numbers and ratios, TFT stats and effects | CommunityDragon |
| Files for `pbe`, or for the other games | CommunityDragon |
| Which map sells an item, sell prices, ally and enemy tips | Data Dragon, or its address on cdn |
| Sprite sheets, one archive per patch, version per region | Data Dragon |

## Versions

Data Dragon has three numbers, CommunityDragon two: `16.24.1` is the folder `16.24`. Keep the first two. Data Dragon has no `latest`; here you can use it, and [Patches](../getting-started/patches.md) says when you should not.

The [short links on cdn](../cdn.md) also take a Data Dragon version as it is: `https://cdn.communitydragon.org/16.24.1/champion/103/square`.

## Languages

| Data Dragon | Client data (`v1/…`) | `game/` and `cdragon/` files |
| --- | --- | --- |
| `en_US` | `default` | `en_us` |
| `de_DE` | `de_de` | `de_de` |
| `zh_CN` | `zh_cn` | `zh_cn` |

Lower case, and American English is called `default` in the client data. [Languages](../getting-started/locales.md) has the full list.

## Files

| Data Dragon | CommunityDragon |
| --- | --- |
| `champion.json` | [`cdragon/champions/{language}.json`](ability-numbers.md), with base stats and all abilities. For a small list with names and pictures: [`v1/champion-summary.json`](champions.md) |
| `champion/{Name}.json` | [`cdragon/champions/{language}/{alias}.json`](ability-numbers.md) for the numbers, [`v1/champions/{id}.json`](champions.md) for skins and lore |
| `item.json` | [`cdragon/items/{language}.json`](item-numbers.md#items) |
| `runesReforged.json` | [`cdragon/runes/{language}.json`](item-numbers.md#runes), with the stat shards Data Dragon leaves out |
| `summoner.json` | [`v1/summoner-spells.json`](summoner-spells.md) |
| `profileicon.json` | [`v1/summoner-icons.json`](cosmetics.md#summoner-icons) |
| `map.json` | [`v1/maps.json`](queues-and-maps.md) |
| `tft-*.json` | [`cdragon/champions/{language}.json`](../games/tft-numbers.md#coming-from-data-dragon) of Teamfight Tactics, and `traits`, `items` and `augments` beside it |
| Cards of Legends of Runeterra | [`cdragon/cards/{language}.json`](../games/runeterra-cards.md#riots-own-files) |

## Fields

Data Dragon files are objects with the name or id as key. CommunityDragon files are mostly lists.

| Data Dragon | CommunityDragon |
| --- | --- |
| Champion `key` (`"62"`, text) | `id` (`62`, number) |
| Champion `id` (`MonkeyKing`) | `alias`. Only Fiddlesticks differs: `FiddleSticks` here |
| Champion `title` | `description` in the summary, `title` in the champion's file |
| Champion `lore` | `shortBio` |
| Champion `tags` (`Mage`) | `roles` (`mage`) |
| Champion `stats` (`hp`, `spellblock`, `hpregen`) | [`stats`](ability-numbers.md#base-stats) in the finished file (`health`, `magicResist`, `healthRegen` per second). `attackdamageperlevel` is 0 for every champion in Data Dragon 16.24.1; `attackDamagePerLevel` has the real value |
| Spell `tooltip` with `{{ bonusdamagett }}` | `description` in the [finished file](ability-numbers.md), with the numbers in it |
| Item `stats` (`FlatMovementSpeedMod`) | [`stats`](item-numbers.md#items) in the finished file (`moveSpeed`). It has everything the item gives: the 10 ability haste of Ionian Boots of Lucidity (`3158`) are not in Data Dragon's `stats` |
| Item `gold.base`, `gold.total` | `price`, `priceTotal` |
| Item `into`, `tags` | `to`, `categories` |
| Summoner spell `key` (`"4"`) | `id` (`4`) |
| Summoner spell `cooldown` (`[300]`) | `cooldown` (`300`) |
| Summoner spell `modes` | `gameModes` |
| Skin `id` (`"62001"`) | `id` (`62001`) |
| `image.full` | `iconPath`, `squarePortraitPath` and others: [asset paths](../getting-started/asset-paths.md) |

## Pictures

Data Dragon names pictures after the champion or id, so you can build the link yourself. Here the JSON gives you a path. If you prefer to build links, use cdn:

| Data Dragon | cdn |
| --- | --- |
| `/cdn/16.24.1/img/champion/MonkeyKing.png` | `/16.24/champion/MonkeyKing/square` |
| `/cdn/img/champion/splash/MonkeyKing_1.jpg` | `/16.24/champion/MonkeyKing/splash-art/skin/1` |
| `/cdn/img/champion/loading/MonkeyKing_1.jpg` | `/16.24/champion/MonkeyKing/portrait/skin/1` |
| `/cdn/16.24.1/img/item/3089.png` | `/16.24/item/3089` |
| `/cdn/16.24.1/img/profileicon/588.png` | `/16.24/profile-icon/588` |

## Both in one list

```js
const [dd, cd] = await Promise.all([
  "https://ddragon.leagueoflegends.com/cdn/16.24.1/data/en_US/champion.json",
  "https://raw.communitydragon.org/16.24/plugins/rcp-be-lol-game-data/global/default/v1/champion-summary.json",
].map(async (url) => (await fetch(url)).json()));

const byId = new Map(cd.map((champion) => [champion.id, champion]));
const champions = Object.values(dd.data).map((champion) => ({
  ...champion,
  portrait: byId.get(Number(champion.key)).squarePortraitPath,
}));
```

Join on the number. Names are not unique in `champion-summary.json`, and they change with the language.
