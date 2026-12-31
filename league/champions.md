---
title: Champions
description: The champion list and the file of each champion, field by field.
order: 2
---

# Champions

To look a champion up, open [Champions](https://explore.communitydragon.org/lol/latest/?view=numbers) on explore. There is [a table of all of them](https://explore.communitydragon.org/lol/latest/?view=numbers&as=table) too, to sort by any stat at any level and to copy into a spreadsheet. To read them with a program:

| File | What it holds |
| --- | --- |
| [`v1/champion-summary.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-summary.json) | One short entry per champion: id, name, roles, portrait. About 60 KB |
| [`v1/champions/{id}.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champions/103.json) | Everything about one champion: skins, abilities, sounds. `103` is Ahri |
| [`cdragon/champions/en_us.json`](https://raw.communitydragon.org/latest/cdragon/champions/en_us.json) | The [finished file](ability-numbers.md): base stats, and every ability with its damage, cooldown and cost |

Start with the summary. It has the same `id`, `name`, `alias`, `roles` and portrait as the big file, so a champion picker needs only that one request.

## Which entries are champions

At 16.24 the summary has 262 entries, and 173 of them are the champions you know. The others repeat their names, so filter before you look one up by name. Keep the entries with an id above 0 and below 60000:

```js
const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/";
const summary = await (await fetch(base + "champion-summary.json")).json();
const champions = summary.filter((c) => c.id > 0 && c.id < 60000);

"https://raw.communitydragon.org/latest" + champions[0].squarePortraitPath; // the picture of the first one
```

[`cdragon/champions/en_us.json`](ability-numbers.md) has only those 173.

- Id `-1` is a placeholder named "None". Its [icon](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/-1.png) is handy for an empty ban.
- Ids from 60001 are the champions of the Classic Rift mode (codename `jade`). They have the same names as the normal ones, and their id is the normal id plus 60000: `60103` is Ahri again.

## champion-summary.json

<!-- check v1/champion-summary.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Champion id. The Riot API calls it `championId` |
| `name` | string | Name for people. Translated |
| `description` | string | The title, such as "the Nine-Tailed Fox". Translated |
| `alias` | string | Internal name, the same in every language. Wukong is `MonkeyKing` |
| `contentId` | string | Riot's internal id |
| `squarePortraitPath` | string | [Asset path](../getting-started/asset-paths.md) of the square portrait: put `https://raw.communitydragon.org/latest` in front of it |
| `roles` | string[] | One or two of `assassin`, `fighter`, `mage`, `marksman`, `support`, `tank` |

### Id, name or alias

Use `id` as your key. `name` changes with the language, and `alias` differs from the name for some champions: Wukong is `MonkeyKing`, Nunu & Willump is `Nunu`, Renata Glasc is `Renata`. You need the alias, in lower case, for folder names such as [`game/data/characters/monkeyking/`](https://raw.communitydragon.org/latest/game/data/characters/monkeyking/).

## champions/{id}.json

<!-- check v1/champions/103.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The same as in the summary |
| `contentId`, `name`, `alias`, `squarePortraitPath` | string | The same as in the summary |
| `roles` | string[] | The same as in the summary |
| `title` | string | The same text as `description` in the summary |
| `shortBio` | string | A short piece of lore. Translated |
| `tacticalInfo` | object | `damageType` (`kMagic`, `kPhysical`, `kMixed`), `attackType` (`ranged` or `melee`), `difficulty` 1 to 3, `style` |
| `playstyleInfo` | object | Ratings from 0 to 3: `damage`, `durability`, `crowdControl`, `mobility`, `utility` |
| `championTagInfo` | object | `championTagPrimary` and `championTagSecondary`, such as "Mobile" and "Burst" |
| `stingerSfxPath` | string | Sound effect of the pick |
| `chooseVoPath` | string | Voice line of the pick |
| `banVoPath` | string | Voice line of the ban |
| `skins` | object[] | All skins, base skin first. See [skins and chromas](skins.md) |
| `passive` | object | The passive ability |
| `spells` | object[] | Q, W, E and R |
| `isVisibleInClient` | boolean | `true` everywhere, so of no use as a filter |
| `recommendedItemDefaults` | array | Empty everywhere |

Hwei (910) has one more field, `spellbookOverride`: three lists with the abilities behind his Q, W and E. The files from 60001 have `relatedPrimeItemId`, the id of the normal champion.

## Abilities

Damage numbers and ratios are not in this file. [Abilities with their numbers](ability-numbers.md) has the same texts with everything filled in, and the cooldowns and costs of only the ranks there are.

Each entry of `spells` has these fields. `passive` has only the name, the description and the three paths.

<!-- check v1/champions/103.json spells[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `spellKey` | string | `q`, `w`, `e` or `r` |
| `name` | string | Translated |
| `description` | string | Short text without numbers |
| `dynamicDescription` | string | The tooltip, with `@placeholders@` instead of numbers |
| `abilityIconPath` | string | [Asset path](../getting-started/asset-paths.md) of the icon |
| `abilityVideoPath`, `abilityVideoImagePath` | string | Preview video and its still. See below |
| `cooldownCoefficients` | number[] | Cooldown per rank, always six numbers |
| `costCoefficients` | number[] | Cost per rank, always six numbers |
| `range` | number[] | Range shown by the client per rank. See the [cast and display ranges](ability-numbers.md#aiming-and-movement) for the spell settings |
| `cost`, `cooldown` | string | Text templates, not numbers |
| `coefficients`, `effectAmounts`, `ammo` | object | Old number fields, mostly zero |
| `maxLevel` | number | Always 0 |

Basic abilities have five ranks and most ultimates three, so ignore the last numbers of the six.

The preview videos are not on raw. Put `https://d28xe8vt774jo5.cloudfront.net/` in front of `abilityVideoPath`: [Ahri's Q](https://d28xe8vt774jo5.cloudfront.net/champion-abilities/0103/ability_0103_Q1.webm).

## Pictures and sounds without the JSON

| What | Address |
| --- | --- |
| Square portrait | [`v1/champion-icons/{id}.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/103.png) |
| Voice line of the pick | [`v1/champion-choose-vo/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-choose-vo/103.ogg) |
| Voice line of the ban | [`v1/champion-ban-vo/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-ban-vo/103.ogg) |
| The same in another language | Add `lang` to the [short link](../cdn.md#sounds-of-the-champion-select): [Ahri picked in Korean](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/choose?lang=ko_kr), [banned in Portuguese](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/ban?lang=pt_br) |
| Sound effect of the pick | [`v1/champion-sfx-audios/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-sfx-audios/103.ogg) |
| 3D model with the idle animation | [`cdragon/models/{skin id}.glb`](models.md), or by name: [`champion/ahri/model`](https://cdn.communitydragon.org/latest/champion/ahri/model) |

> [!NOTE]
> Splash art is not in `v1/champion-splashes/` any more. Old guides still build links from it, and raw [answers them](../getting-started/hosts.md#raw) with the picture from its new place, but that folder now holds only a `metadata.json` per champion. In new code, take the paths from `skins[]`, or use the [short links on cdn](../cdn.md).
