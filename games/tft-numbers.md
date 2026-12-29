---
title: TFT champions, traits, items and augments with their numbers
description: Everything of the newest TFT set with finished texts, numbers for each star and short keys, in 20 languages, and the odds of the shop.
order: 1.5
---

# TFT champions, traits, items and augments with their numbers

The big [TFT data file](tft.md#the-data-file) has every set and leaves filling the numbers into the texts to you. These files have one set, are small, and everything in them is finished:

```text
Transform into Spider Form, gaining 280/330/400 (AP) Health.
```

They are in `cdragon/` of every version from `19.1` on, and of `18.7`. [TFT champions and traits](https://explore.communitydragon.org/tft/latest/?view=tftset) on explore shows what is in them.

For one picture or entry by its name there are [short links](../cdn.md#teamfight-tactics): [`cdn.communitydragon.org/tft/latest/champion/ahri/square`](https://cdn.communitydragon.org/tft/latest/champion/ahri/square).

| File in [`tft/latest/`](https://explore.communitydragon.org/tft/latest/) | What it holds |
| --- | --- |
| [`cdragon/champions/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json) | Champions with the stats and the ability for one, two and three stars |
| [`cdragon/traits/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/traits/en_us.json) | Traits with what each level does |
| [`cdragon/items/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/items/en_us.json) | Components, finished items, emblems, radiant items, artifacts and the rest |
| [`cdragon/augments/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/augments/en_us.json) | Augments with their tier |
| [`cdragon/names/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/names/en_us.json) | Only the names of all of them, for a search box |
| [`cdragon/rules.json`](https://static.communitydragon.org/tft/latest/cdragon/rules.json) | The odds of the shop, copies of a champion, levels, income and rounds. It has no texts, so there is one for all languages |

`latest` is the set people play now, `pbe` the one on the test server, and `19.2` stays as it is. The languages are the 20 that TFT itself has. They are written [as in League](../getting-started/locales.md), but there is no Greek, Romanian or Indonesian, and `zh_sg` is Chinese for Singapore.

In TypeScript, these files are `TftChampionsFile`, `TftTraitsFile` and so on, and `rules.json` is `TftRules`. [Types for your language](../types.md) has them for C#, Python, Go and others too.

```js
const base = "https://static.communitydragon.org/tft/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/en_us.json`)).json())[kind];
const [champions, traits] = await Promise.all([load("champions"), load("traits")]);

const elise = champions.find(({ key }) => key === "elise");
elise.stats.health;        // [700, 1260, 2268]
elise.ability.description; // "Transform into Spider Form, gaining 280/330/400 (AP) Health. …"
elise.traits.map((key) => traits.find((trait) => trait.key === key).name); // ["Ionic Spark", "Frontman"]
base + elise.portrait;     // her picture
```

Each file is an object with the number of the `set` and the list. These fields mean the same in all of them:

| Field | Meaning |
| --- | --- |
| `set` | The number of the set |
| `key` | A short name, the same in every language. The files name each other by it |
| `id` | What the Riot API and the big data file call it |
| `name` | Translated |
| `icon` | Path of the [picture](#pictures) |

## Texts

| Field | Meaning |
| --- | --- |
| `description` | The text with its numbers. `90/135/200` are the numbers of one, two and three stars |
| `markup` | The same with the game's own tags, for colours, and a tag around [every number](../league/ability-numbers.md#numbers-inside-a-text) |
| `values` | Every number by the name the game has for it: a list with one number, or one for each star |
| `live` | Placeholders only a running match can fill, such as damage that grows with the stage. They are still in the text, as `@Name@` |

## Champions

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json champions[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `key`, `id`, `name` | string | |
| `cost` | number | Its place in the shop, from 1 to 5. The [odds](#the-shop-levels-and-rounds) and the colour of its frame go by it |
| `price` | number | What it costs in gold. Mostly the same as `cost`, but Baron Nashor, Rakan, Smeech and Sona of set 19 have a cost of 5 and a price of 7 |
| `sellsFor` | number[], optional | What it sells for with one, two and three stars |
| `copies` | number, null | How many of it all players share. It can be `null`: set 18 has champions with a second form that the shop never offers, such as Elise's spider |
| `plannerCode` | number, optional | Its number in the [codes of the team planner](tft.md#team-planner-codes) |
| `role` | string | `APCaster`, `ADTank`… |
| `traits` | string[] | Keys of its traits |
| `icon`, `portrait`, `splash` | string | Paths of the [pictures](#pictures) |
| `stats` | object | Its base stats, see the next table |
| `ability` | object | Its ability: `name`, `icon` and the [text](#texts) |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json champions[].stats -->

| Stat | Type | Good to know |
| --- | --- | --- |
| `health` | number[], null | For one, two and three stars. `null` for the few whose health is not in the files, such as Tibbers |
| `attackDamage` | number[] | For one, two and three stars |
| `attackSpeed` | number | Attacks per second |
| `armor`, `magicResist` | number | The same for any number of stars |
| `mana` | number | What a cast needs |
| `startingMana` | number | What it starts a round with |
| `range` | number | In hexes |
| `critChance` | number | `0.25` is 25% |
| `critDamage` | number | `1.4` is 140% |

## Traits

<!-- check https://static.communitydragon.org/tft/latest/cdragon/traits/en_us.json traits[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `key`, `id`, `name` | string | |
| `icon` | string | Path of the picture. It is white on a transparent background |
| `isUnique` | boolean | It belongs to a single champion |
| `description` | string | The whole text |
| `intro` | string | The text without what each level does |
| `levels` | object[] | What it does with more and more champions, see the next table |
| `champions` | string[] | Keys of the champions that have it |
| `lineUps` | string[][], optional | For a trait that other champions get in each match, such as Collab in set 19: all the groups of champions the game picks one from. Those in `champions` always have it |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/traits/en_us.json traits[].levels[] -->

| Field of a level | Type | Meaning |
| --- | --- | --- |
| `units` | number | How many it takes |
| `upTo` | number, null | The last number before the next level, `null` for the highest |
| `counts` | string | `champions`, or `stars` for a trait that counts the stars of its champions |
| `style` | string | `bronze`, `silver`, `gold`, `prismatic` or `unique` |
| `description`, `markup` | string | What this level does |
| `values` | object | Its numbers |

## Items

<!-- check https://static.communitydragon.org/tft/latest/cdragon/items/en_us.json items[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `key`, `id`, `name`, `icon` | string | |
| `kind` | string | `component`, `craftable` (made of two components), `emblem`, `radiant`, `artifact`, `support`, `consumable` or `special` |
| `stats` | object | What it gives, see the next table |
| `from` | string[] | Keys of the two components |
| `to` | string[] | Keys of what it is a part of |
| `isUnique` | boolean | A champion can hold only one |
| `trait` | string, optional | The key of the trait an emblem gives |
| `radiant` | string, optional | The key of its radiant version |
| `normal` | string, optional | The key of the plain version of a radiant item |
| `description`, `markup` | string | Its [text](#texts) |
| `values` | object | |
| `live` | string[], optional | |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/items/en_us.json items[].stats -->

| Stat | Good to know |
| --- | --- |
| `health`, `armor`, `magicResist`, `mana`, `manaRegen` | As the game shows it |
| `attackDamage`, `abilityPower`, `attackSpeed`, `critChance`, `omnivamp`, `durability`, `damageAmp` | A share, as all others: `0.6` is 60% |

## Augments

<!-- check https://static.communitydragon.org/tft/latest/cdragon/augments/en_us.json augments[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `key`, `id`, `name`, `icon` | string | |
| `tier` | string | `silver`, `gold` or `prismatic` |
| `traits` | string[] | Keys of the traits it is for |
| `description`, `markup` | string | Its [text](#texts) |
| `values` | object | |
| `live` | string[], optional | |

## The shop, levels and rounds

`rules.json` has the numbers of a match that are the same for everybody. The chance to see one certain champion in a slot of the shop is the chance of its cost, times the copies of it that are left, divided by all copies of that cost that are left. The [shop page](https://explore.communitydragon.org/tft/latest/?view=tftset&show=shop) on explore shows these numbers and works out how likely you are to find a champion.

```js
const rules = await (await fetch(`${base}cdragon/rules.json`)).json();

const level = rules.levels.find((one) => one.level === 7);
level.odds[3 - 1];             // 0.43, so 43% of the slots have a champion that costs 3
rules.costs[3 - 1].copies;     // 18 of each of them
rules.stages[2 - 1].rounds[3]; // "carousel", which is round 2-4
```

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `set` | number | |
| `player` | object | What everybody starts with, see the next table |
| `levels` | object[] | Experience and odds of each level, see below |
| `costs` | object[] | How many champions there are of each cost, see below |
| `income` | object | Gold for each round, see below |
| `stages` | object[] | The rounds of each stage, see below |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json player -->

| Field of `player` | Type | Meaning |
| --- | --- | --- |
| `health` | number | What every player starts with |
| `maxLevel` | number | `levels` can have more than this, because the game has odds for them |
| `rerollPrice` | number | Gold for a new shop |
| `experiencePrice` | number | Gold for a click on the button that gives experience |
| `experienceBought` | number | The experience of one click |
| `experiencePerRound` | number | The experience every round gives for free |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json levels[] -->

| Field of a level | Type | Meaning |
| --- | --- | --- |
| `level` | number | Counted from 1 |
| `experience` | number, null | What it takes to get to the next level. `null` from `maxLevel` on |
| `odds` | number[] | The chance of each cost in a slot of the shop, from 1 gold up. `0.43` is 43% |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json costs[] -->

| Field of a cost | Type | Meaning |
| --- | --- | --- |
| `cost` | number | The `cost` of a champion |
| `copies` | number | How many of each champion of this cost all players share |
| `sellsFor` | number[] | What a champion sells for with one, two and three stars. One with another `price` has [its own](#champions) |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json stages[] -->

| Field of a stage | Type | Meaning |
| --- | --- | --- |
| `stage` | number | Counted from 1 |
| `rounds` | string[] | What each round is: `players`, `monsters`, `carousel`, `augment` (choosing one) or `encounter` |
| `damage` | number | What a lost round costs, on top of the damage for the enemy's champions |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json income -->

| Field of `income` | Type | Meaning |
| --- | --- | --- |
| `rounds` | number[] | Gold for each round, from 1-1 on |
| `wins`, `losses` | number[] | Gold on top of it for a streak of 1, 2, 3… |

The last number of these three lists counts for everything after it. Interest is not in the file: the game's tables do not have it.

## Names

<!-- check https://static.communitydragon.org/tft/latest/cdragon/names/de_de.json names[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `champion`, `ability`, `trait`, `item` or `augment` |
| `key` | string | Its key in the other files. An ability has the key of its champion |
| `name` | string | Translated |
| `english` | string, optional | The English name, when it is a different one |
| `about` | string, optional | The traits of a champion, or the champion of an ability |
| `tier` | string, optional | Only for augments |
| `icon` | string | |

It works like the [file with League's names](../league/names.md).

## Pictures

Put the address of the version in front of a path: `https://static.communitydragon.org/tft/latest/` and the `icon`.

The sign of an augment is **red with a blue glow on black**, because the game colours it by tier. An SVG filter does the same in a browser. This one makes it gold:

```html
<svg width="0" height="0">
  <filter id="gold" color-interpolation-filters="sRGB">
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 .82  0 0 0 0 .38  1 0 .4 0 0" />
  </filter>
</svg>
<img style="filter: url(#gold)" alt="Worth the Wait"
  src="https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/augment_shared/content/worththewait/t_augmenticon_worththewait.png">
```

## Programs that read raw

They find the same files there: `cdragon/tft/champions/en_us.json` in [`latest`](https://raw.communitydragon.org/latest/cdragon/tft/champions/en_us.json) and [`pbe`](https://raw.communitydragon.org/pbe/cdragon/tft/champions/en_us.json), next to the big data file, and `cdragon/tft/rules.json`. Pictures are below `game/` then: `https://raw.communitydragon.org/latest/game/` and the `icon`.
