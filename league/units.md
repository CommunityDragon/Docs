---
title: Monsters, minions and turrets
description: Health, damage, gold and experience of every League unit that is not a champion, with its pictures, camps and 3D model.
order: 8.6
---

# Monsters, minions and turrets

Everything on the map that is not a champion: jungle monsters, minions, turrets, plants, wards and pets such as Tibbers. One file has their numbers, pictures and places:

| File | What it holds |
| --- | --- |
| [`cdragon/units/{language}.json`](https://raw.communitydragon.org/latest/cdragon/units/en_us.json) | `{ "version": …, "maps": { … }, "units": [ … ] }`: every unit of the patch |

They exist for every patch since 8.2 and for `pbe`. The [languages](../getting-started/locales.md) are the same as elsewhere, and English is `en_us`. The names alone, in all languages at once, are in [`cdragon/translations/units.json`](https://raw.communitydragon.org/latest/cdragon/translations/units.json).

[Units](https://explore.communitydragon.org/lol/latest/?view=numbers&show=units) on explore shows what is in them, with what each patch changed.

In TypeScript, it is `LeagueUnitsFile`. [Types for your language](../types.md) has it for C#, Python, Go and others too.

```js
const base = "https://raw.communitydragon.org/latest/";
const { units } = await (await fetch(base + "cdragon/units/en_us.json")).json();

const gromp = units.find((unit) => unit.id === "sru_gromp");

gromp.stats.health;    // 2050
gromp.stats.goldGiven; // 80
base + gromp.square;   // its portrait
```

## Units

<!-- check cdragon/units/zh_cn.json units[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The same in every patch. It is also the name of its folder in [`game/data/characters/`](https://raw.communitydragon.org/latest/game/data/characters/) |
| `key` | string | The same name in the game's own spelling, `SRU_Gromp` |
| `name` | string | Translated. Units without a text in the game have their `key` in words |
| `englishName` | string, optional | Only there when it differs from `name` |
| `search` | string[], optional | Other Chinese names, pinyin or initials |
| `kind` | string | `monster`, `minion`, `turret`, `structure`, `plant`, `ward`, `pet`, `champion` (another form of one) or `other` |
| `tags` | string[] | The game's own words for it, such as `Monster_Large` |
| `maps` | number[] | The [maps](queues-and-maps.md) it is on. Empty when no map lists it |
| `mode` | string, optional | For a copy that only one mode uses: [the mode](queues-and-maps.md#code-names) |
| `camps` | object[], optional | Where it stands, see [below](#camps) |
| `stats` | object | Its numbers, see [below](#stats) |
| `variants` | object, optional | Other sets of the same numbers, by the game's name for them: `swiftplay` and `urf` are modes, `sr_outer` and `sr_inhibitor` are the turrets of a lane |
| `square`, `circle` | string, optional | Paths of its portraits in the patch folder |
| `minimapIcon` | string, optional | Path of its icon on the minimap |
| `model` | string, optional | Path of its [3D model](models.md) |
| `localGoldSplitWithLastHitter` | boolean, optional | `true` when the one who kills it also gets a share of the gold for champions nearby |
| `flags` | number, optional | The game's own switches for it, as one number |

## Stats

<!-- check cdragon/units/en_us.json units[].stats -->

| Field | Type | Meaning |
| --- | --- | --- |
| `health`, `mana` | number, optional | |
| `healthRegen`, `manaRegen` | number, optional | Per second. The game shows five times as much, the HP5 and MP5 of a wiki |
| `attackDamage`, `armor`, `magicResist` | number, optional | |
| `attackSpeed` | number, optional | Attacks per second |
| `attackSpeedRatio` | number, optional | What bonus attack speed counts from |
| `critDamage` | number, optional | 2 is 200 % |
| `attackRange`, `moveSpeed` | number, optional | In game units |
| `goldGiven` | number, optional | For the one who kills it |
| `goldGivenNearby`, `goldRadius` | number, optional | Gold for champions nearby, and how near |
| `globalGoldGiven` | number, optional | For everyone in the team |
| `experienceGiven`, `globalExperienceGiven` | number, optional | For champions nearby and for everyone in the team |
| `experienceRadius` | number, optional | How near they have to be |
| `minionScore` | number, optional | What it adds to the creep score |
| `collisionRadius` | number, optional | Radius used for pathfinding, in game units |
| `gameplayRadius` | number, optional | Explicit override for the gameplay collision radius, in game units. Omitted when the game uses its default |
| `selectionRadius` | number, optional | Radius of the area you can select, in game units |
| `selectionHeight` | number, optional | Height of the area you can select, in game units |
| `acquisitionRange` | number, optional | How far the unit looks for a target, in game units |
| `sightRadius` | number, optional | How far the unit sees, in game units |

A field with `PerLevel` at its end, such as `healthPerLevel`, is what one level adds. For attack speed it is in percent.

A number that is missing is not in the game's files. These are the numbers a unit starts from. Minions and turrets get stronger during a match, and some pets take their numbers from the ability that calls them. Both happen in code that is not in the files.

## Camps

<!-- check cdragon/units/en_us.json units[].camps[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The same as in [Places on the map](map-places.md) |
| `map` | number | |
| `version` | string | Which version of the map |
| `position` | number[] | `[x, z]`, as in match data |
| `name`, `icon` | string | The game's own names, in English |
| `level` | number, optional | The level it starts at |
| `stop` | number, optional | Seconds into the match after which it does not come back |

## A single unit

[`https://cdn.communitydragon.org/latest/unit/gromp/data`](https://cdn.communitydragon.org/latest/unit/gromp/data) is one unit as JSON. In place of `data` you can ask for `square`, `circle`, `minimap-icon` or `model`. Ids and English names both work, and so does the end of an id: `baron` is `sru_baron`.
