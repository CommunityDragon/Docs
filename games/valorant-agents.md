---
title: VALORANT agents, skins and collectibles
description: Agents with their abilities, weapons with all skins, maps, and everything players collect in VALORANT, with finished names and pictures in 18 languages.
order: 2.5
---

# VALORANT agents, skins and collectibles

In the [game's own files](valorant.md) the texts are in one place and the pictures in another, and nothing says what belongs together. These files are small, and everything in them is finished: names, texts, and the paths of pictures.

They are in `cdragon/` of every version from `1.07` on. [VALORANT agents](https://explore.communitydragon.org/val/latest/?view=agents) on explore shows what is in them.

For one picture or entry by its name there are [short links](../cdn.md#valorant): [`cdn.communitydragon.org/val/latest/agent/gekko/square`](https://cdn.communitydragon.org/val/latest/agent/gekko/square).

| File in [`val/latest/`](https://explore.communitydragon.org/val/latest/) | What it holds |
| --- | --- |
| [`cdragon/agents/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/agents/en_us.json) | Agents with their role, portraits and abilities |
| [`cdragon/weapons/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json) | Weapons |
| [`cdragon/skins/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/skins/en_us.json) | Weapon skins with their levels and colours |
| [`cdragon/themes/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/themes/en_us.json) | Skin lines, such as Reaver |
| [`cdragon/cards/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/cards/en_us.json), [`titles`](https://static.communitydragon.org/val/latest/cdragon/titles/en_us.json), [`borders`](https://static.communitydragon.org/val/latest/cdragon/borders/en_us.json) | Player cards, titles and level borders |
| [`cdragon/sprays/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/sprays/en_us.json), [`buddies`](https://static.communitydragon.org/val/latest/cdragon/buddies/en_us.json), [`flex`](https://static.communitydragon.org/val/latest/cdragon/flex/en_us.json) | Sprays, gun buddies and flex items |
| [`cdragon/maps/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/maps/en_us.json), [`modes`](https://static.communitydragon.org/val/latest/cdragon/modes/en_us.json) | Maps and game modes |
| [`cdragon/ranks/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/ranks/en_us.json) | Ranks, from Unranked to Radiant |
| [`cdragon/tiers/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/tiers/en_us.json), [`shields`](https://static.communitydragon.org/val/latest/cdragon/shields/en_us.json), [`currencies`](https://static.communitydragon.org/val/latest/cdragon/currencies/en_us.json) | Editions of skins, shields and currencies |
| [`cdragon/names/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/names/en_us.json) | Only the names of everything, for a search box |
| [`cdragon/translations/{kind}.json`](https://static.communitydragon.org/val/latest/cdragon/translations/agents.json) | The names of one kind [in all languages at once](../league/names.md#all-languages-in-one-file) |
| [`cdragon/sounds/{agent}.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/wushu.json) | What an agent says, in every language. [Sounds](../sounds.md#valorant) describes these files |

**Damage, prices and other numbers are not in them**, because they are not in the game's files that we have. Bundles, battle passes and seasons are not in them either.

`latest` is the newest version, and `13.11.00.6022148` stays as it is.

In TypeScript, these files are `ValorantAgentsFile`, `ValorantWeaponsFile` and so on. [Types for your language](../types.md) has them for C#, Python, Go and others too.

```js
const base = "https://static.communitydragon.org/val/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/en_us.json`)).json())[kind];
const [agents, skins] = await Promise.all([load("agents"), load("skins")]);

const jett = agents.find(({ name }) => name === "Jett");
jett.id;        // "wushu"
jett.role.name; // "Duelist"
const updraft = jett.abilities.find(({ slot }) => slot === "Q");
updraft.name;   // "Updraft"
new URL(updraft.picture, base).href; // its picture

const oni = skins.find(({ name }) => name === "Oni Phantom");
oni.colours.map(({ name }) => name); // ["Oni Phantom", "Oni Phantom Level 4 (Variant 1 Kumo)", …]

skins.filter(({ theme }) => theme === oni.theme).length; // how many Oni skins there are
```

Each file is an object with the `version` and the list. Every field is in every version and every language. What the game does not have is `[]`, `""` or `null`.

These fields mean the same in all of them:

| Field | Meaning |
| --- | --- |
| `version` | The version of the game that the file is from |
| `id` | The game's own name for it, in small letters and the same in every language. The files name each other by it |
| `name`, `description` | Translated |
| `asset` | The place in the game. It is the `assetPath` of [valorant-api.com](https://valorant-api.com/), but write both in lower case before you compare them |
| `picture`, `icon` | Path of a [picture](#pictures) |

An `id` almost never changes from one version to the next. Many are code names: `wushu` is Jett. The [list of code names](valorant.md#code-names) has all of them.

> [!NOTE]
> We have pictures only from `11.02` on. In older versions the fields for pictures are `null`.

## Languages

There are 18, written [as in League](../getting-started/locales.md): `ar_ae`, `de_de`, `en_us`, `es_es`, `es_mx`, `fr_fr`, `id_id`, `it_it`, `ja_jp`, `ko_kr`, `pl_pl`, `pt_br`, `ru_ru`, `th_th`, `tr_tr`, `vi_vn`, `zh_cn` and `zh_tw`. What is not translated is in English.

## Agents

<!-- check https://static.communitydragon.org/val/latest/cdragon/agents/en_us.json agents[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `asset` | string | |
| `description` | string | Who they are |
| `role` | object | `id` (`duelist`, `initiator`, `sentinel` or `controller`), `name`, `description` and `icon` |
| `portraits` | object | Paths of four pictures: `full`, `icon`, `minimap` and `killfeed` |
| `abilities` | object[] | Four or five, see the next table |

<!-- check https://static.communitydragon.org/val/latest/cdragon/agents/en_us.json agents[].abilities[] -->

| Field of an ability | Type | Meaning |
| --- | --- | --- |
| `slot` | string | The key players press at first: `C`, `Q`, `E` or `X`. An ability that works by itself is `passive` |
| `name`, `description` | string | |
| `picture` | string, null | A white drawing. Most passive ones have none |

## Weapons

They are in the order of the shop.

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json weapons[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `asset` | string | |
| `class` | object | `id` (`sidearm`, `smg`, `shotgun`, `rifle`, `sniper`, `heavy` or `melee`) and `name` |
| `skin` | string | The id of the skin it comes with |
| `picture` | string | The weapon in colour |
| `icon` | string | A small white picture |

## Skins

<!-- check https://static.communitydragon.org/val/latest/cdragon/skins/en_us.json skins[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `asset` | string | |
| `weapon` | string | The id of the weapon |
| `theme` | string, null | The id of the skin line in `themes`. `null` for the skins the weapons come with |
| `isStandard` | boolean | The one a weapon comes with |
| `picture` | string | |
| `levels` | object[] | What you can upgrade, see the next table |
| `colours` | object[] | The same skin in other colours, see the table after it |

Every skin has at least one level and one colour. The first of each is the skin as it is, with the same name.

<!-- check https://static.communitydragon.org/val/latest/cdragon/skins/en_us.json skins[].levels[] -->

| Field of a level | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `asset` | string | |
| `level` | number | Counted from 1 |
| `description` | string | What is new. The game says it for very few |
| `picture` | string, null | `null` for most levels after the first, which only add an effect |

<!-- check https://static.communitydragon.org/val/latest/cdragon/skins/en_us.json skins[].colours[] -->

| Field of a colour | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `asset` | string | |
| `colour` | string | What stands in brackets in the name, such as "Variant 1 Kumo" |
| `isStandard` | boolean | The skin as it is |
| `picture` | string, null | |
| `swatch` | string, null | A small picture to choose the colour with. A skin with only one colour has none |

> [!IMPORTANT]
> Which edition a skin has, such as Premium or Exclusive, is not in the files we have. `tiers` is only the list of editions.

## Themes

<!-- check https://static.communitydragon.org/val/latest/cdragon/themes/en_us.json themes[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `asset` | string | |
| `skins` | string[] | Ids of the skins |
| `picture` | string, null | The picture of the bundle in the store |
| `symbol` | string, null | A sign the store shows for it. Many themes share one |

## Collectibles

Cards, titles, borders, sprays, buddies and flex items have `id`, `name` and `asset`. These are the other fields:

| File | Field | Meaning |
| --- | --- | --- |
| `cards` | `large`, `wide`, `small` | Tall, wide and square. A few moving cards have no `large` |
| `titles` | `text` | What stands below the player's name. The `name` is the one in the collection: "Fortune Title" |
| `borders` | `level`, `picture` | The account level from which a player has it. They have no name before `7.06` |
| `sprays`, `buddies`, `flex` | `picture` | |

One card and one spray (`playercard_cnyear3` and `spray_cnyear3`) have a picture but no name in the game, so their `name` is `""`.

## Maps and modes

<!-- check https://static.communitydragon.org/val/latest/cdragon/maps/en_us.json maps[] -->

| Field of a map | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `asset` | string | |
| `coordinates` | string | As on the loading screen. Empty for the small maps |
| `picture` | string, null | The loading screen |
| `background` | string, null | The picture behind the lobby |
| `preview` | string, null | A narrow picture for lists |
| `minimap` | string, null | The map from above |

All maps are in the list, those of Team Deathmatch and Skirmish too.

<!-- check https://static.communitydragon.org/val/latest/cdragon/modes/en_us.json modes[] -->

| Field of a mode | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `asset` | string | |
| `description` | string | |
| `icon`, `picture` | string, null | |

Modes that were only there for a while stay in the list as long as the game has them.

## Ranks

<!-- check https://static.communitydragon.org/val/latest/cdragon/ranks/en_us.json ranks[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | `gold_2` |
| `name` | string | Translated. The game writes it in capitals |
| `number` | number | The number the game counts with, from 0 for Unranked to 27 for Radiant. 1 and 2 are not used |
| `picture` | string | |
| `up`, `down` | string, null | A triangle of an act rank that points up or down. Unranked has none |

Before `5.00` there was no Ascendant, and Radiant was 24.

## Tiers, shields and currencies

All have `id`, `name` and `asset`. These are the other fields:

| File | Field | Meaning |
| --- | --- | --- |
| `tiers`, `shields` | `icon` | |
| `shields` | `description` | What it does |
| `currencies` | `picture` | |

The tiers have names in `9.03` and since `10.04`. In the other versions that list is empty.

## Names

<!-- check https://static.communitydragon.org/val/latest/cdragon/names/de_de.json names[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `agent`, `ability`, `weapon`, `skin`, `theme`, `card`, `spray`, `buddy`, `flex`, `title`, `border`, `map`, `mode`, `rank`, `tier`, `shield` or `currency` |
| `key` | string | Its `id` in the other files. For an ability with the agent in front: `wushu/Q` |
| `name` | string | Translated |
| `english` | string, optional | The English name, when it is a different one |
| `about` | string, optional | The role of an agent, the agent of an ability, the class of a weapon or the weapon of a skin |
| `icon` | string, optional | |

It works like the [file with League's names](../league/names.md).

## Pictures

Put the address of the version in front of a path: `https://static.communitydragon.org/val/latest/` and the `picture`. All of them are `.png`.

To see a skin, gun buddy or agent from all sides, take its [3D model](valorant-models.md).
