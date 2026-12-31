---
title: TFT champions, traits, items and augments with their numbers
description: Everything of the newest TFT set with finished texts, numbers for each star and short keys, in 20 languages, and the odds of the shop.
order: 1.5
---

# TFT champions, traits, items and augments with their numbers

The big [TFT data file](tft.md#the-data-file) has most sets and leaves filling the numbers into the texts to you. These files have one set, are small, and everything in them is finished:

```text
Transform into Spider Form, gaining 280/330/400 (AP) Health.
```

They are in `cdragon/` of every version from `19.1` on, and of `18.7`. [Sets 4 to 17](#earlier-sets) have them too, at another address. [TFT champions and traits](https://explore.communitydragon.org/tft/latest/?view=tftset) on explore shows what is in them, and [its table](https://explore.communitydragon.org/tft/latest/?view=tftset&as=table) sorts the champions by their numbers at 1, 2 or 3 stars, and can be copied into a spreadsheet.

For one picture or entry by its name there are [short links](../cdn.md#teamfight-tactics): [`cdn.communitydragon.org/tft/latest/champion/ahri/square`](https://cdn.communitydragon.org/tft/latest/champion/ahri/square).

| File in [`tft/latest/`](https://explore.communitydragon.org/tft/latest/) | What it holds |
| --- | --- |
| [`cdragon/champions/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json) | Champions with the stats and the ability for one, two and three stars, and for [four](#the-fourth-star) where they can get there |
| [`cdragon/traits/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/traits/en_us.json) | Traits with what each level does |
| [`cdragon/items/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/items/en_us.json) | Components, finished items, emblems, radiant items, artifacts and the rest |
| [`cdragon/augments/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/augments/en_us.json) | Augments with their tier |
| [`cdragon/names/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/names/en_us.json) | Only the names of all of them, for a search box |
| [`cdragon/translations/{kind}.json`](https://static.communitydragon.org/tft/latest/cdragon/translations/champions.json) | The names of one kind [in all languages at once](../league/names.md#all-languages-in-one-file) |
| [`cdragon/sets/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/sets/en_us.json) | What the sets of the TFT client are called, the newest first: `Prismatic Tour` for `19` |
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

You never have to read something from an id, an icon or a placeholder:

```js
const [items, augments] = await Promise.all([load("items"), load("augments")]);

const infinityEdge = items.find(({ key }) => key === "infinityedge");
infinityEdge.kind;     // "craftable"
infinityEdge.from;     // ["component_bfsword", "component_sparringgloves"]
infinityEdge.formerId; // "TFT_Item_InfinityEdge"

augments.filter(({ tier }) => tier === "prismatic");
champions.filter(({ copies }) => copies); // the champions of the shop
champions.find(({ key }) => key === "janna").unlock.description; // "Earn 25 interest while fielding Xayah."
traits.find(({ key }) => key === "arcanist").levels.map(({ units, style }) => `${units} ${style}`);
// ["2 bronze", "4 silver", "6 gold"]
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
| `copies` | number, null | How many of it all players share. It can be `null`: set 18 has champions with a second form that the shop never offers, such as Elise's spider. Their `id` and `cost` look like those of any other champion, so `copies` is the field to check |
| `unlock` | object, null | What a player has to do before the shop offers it, see [below](#champions-to-unlock). `null` for champions that are there from the start |
| `plannerCode` | number, optional | Its number in the [codes of the team planner](tft.md#team-planner-codes) |
| `role` | string, null | `APCaster`, `ADTank`… |
| `traits` | string[] | Keys of its traits |
| `icon`, `portrait`, `splash` | string | Paths of the [pictures](#pictures) |
| `stats` | object | Its base stats, see the next table |
| `ability` | object | Its ability: `name`, `icon` and the [text](#texts) |
| `fourthStar` | object, optional | Its numbers with four stars, see [below](#the-fourth-star). Left out in sets where it cannot get there |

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

### The fourth star

In a few sets something takes a champion to four stars during a fight. In set 19 a team with 21 stars of K/DA does it for every member, and the K/DA emblem makes a member of any champion. `fourthStar` has the numbers of that star, and says what takes the champion there. The lists in `stats` and `values` have three numbers in every set.

```js
const elise = champions.find(({ key }) => key === "elise");
elise.stats.health;             // [700, 1260, 2268]
elise.fourthStar?.stats.health; // 3276
elise.fourthStar?.how[0].description; // "GIRLS: K/DA members ascend to 4-star."
```

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json champions[].fourthStar -->

| Field | Type | Meaning |
| --- | --- | --- |
| `how` | object[] | What takes it there, one entry for each way |
| `stats` | object | Its `health` and `attackDamage` with four stars. The other stats are the same for any number of stars |
| `ability` | object | The [text](#texts) of its ability with the numbers of four stars. `values` has a list with one number for each name |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json champions[].fourthStar.how[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `trait` | string, optional | Key of the trait that does it. When an augment does it the field is `augment`, and for an item it would be `item` |
| `units` | number, optional | For a trait, the `units` of the [level](#traits) whose text says so, such as `21` |
| `description` | string | The sentence of the game that says so |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json champions[].fourthStar.stats -->

| Field | Type | Meaning |
| --- | --- | --- |
| `health`, `attackDamage` | number, null | `null` when the files do not have it |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json champions[].fourthStar.ability -->

| Field | Type | Meaning |
| --- | --- | --- |
| `description`, `markup` | string, null | `null` when a number in the text is not known for four stars |

The sets up to 19 that have one. In a newer set the field is there as soon as its files say so.

| Set | Who can have four stars | How |
| --- | --- | --- |
| 19 | Every champion with the K/DA trait | K/DA with 21 stars |
| 18 | Every champion | Solar with 8 different champions that have three stars |
| 13 and 14 | Champions that cost 1 | The augment Greater Moonlight |
| 9, `13.12` to `13.17` | Yordles | Three champions with three stars |

The game's shop never sells a fourth star, and three champions with three stars do not become one with four.

### Champions to unlock

Sets 16 and 19 have champions the shop only offers after a player did something, such as having a certain champion with three items. Set 19 has 32 of them. For a page you need no more than `unlock.description`:

```js
for (const { name, unlock } of champions) {
  if (unlock?.description) console.log(`${name}: ${unlock.description}`);
}
// "Kobuko: 2-star Ziggs with 1 item"
```

The other fields let a program check or group them.

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json champions[].unlock -->

| Field | Type | Meaning |
| --- | --- | --- |
| `description`, `markup` | string, null | All of it as one [text](#texts), one line for each condition. True Damage Akali has to be unlocked too, but the files do not say how: these three are `null` for her |
| `conditions` | object[], null | The conditions one by one, see the next table |
| `level` | number, optional | The level a player must have |
| `doubleUp` | object, optional | The same fields for Double Up, where it is different there: Janna needs 20 interest, not 25 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json champions[].unlock.conditions[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `description`, `markup` | string | Its own [text](#texts) |
| `values` | object | The numbers in that text by their names |
| `required` | number | The number the game counts to. It can be another one than in the text: for "2-star Ziggs with 1 item" it is one Ziggs |
| `champions`, `traits`, `items` | string[], optional | Keys of what it is about |
| `stars` | number, optional | How many stars the champion needs |
| `before` | object, optional | It has to happen before this `stage` and `round` |
| `blockedBy` | string[], optional | Keys of champions that lock this one when a player unlocks them first |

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
| `units` | number | How many it takes. The highest number can be there twice: the prismatic level asks for something more, which its text or the game says. A trait with two sides has the levels of both, one side after the other: True Damage has 3, 5, 5, 3, 5, 5 |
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
| `kind` | string | `component`, `craftable` (made of two components), `emblem`, `radiant`, `artifact`, `support`, `consumable` or `special`. A set can have kinds of its own, such as `prismatic quest item` in set 19, `temporary` in set 18 and `shadow` in [set 5](#earlier-sets) |
| `stats` | object | What it gives, see the next table |
| `from` | string[] | Keys of the two components |
| `to` | string[] | Keys of what it is a part of |
| `isUnique` | boolean | A champion can hold only one |
| `formerId` | string, optional | The id it had [in League's client](tft.md#sets-18-and-19-are-different): `TFT_Item_BlueBuff` for `DA_BlueBuff` |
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
| `tier` | string, null | `silver`, `gold` or `prismatic` |
| `traits` | string[] | Keys of the traits it is for |
| `formerId` | string, optional | The id it had [in League's client](tft.md#sets-18-and-19-are-different) |
| `description`, `markup` | string | Its [text](#texts) |
| `values` | object | |
| `live` | string[], optional | |

## The shop, levels and rounds

`rules.json` has the numbers of a match that are the same for everybody. The chance to see one certain champion in a slot of the shop is the chance of its cost, times the copies of it that are left, divided by all copies of that cost that are left. Some champions have to be unlocked first, such as Baron Nashor in set 19: until then the shop does not offer them, although they have `copies`. The [shop page](https://explore.communitydragon.org/tft/latest/?view=tftset&show=shop) on explore shows these numbers and works out how likely you are to find a champion.

```js
const rules = await (await fetch(`${base}cdragon/rules.json`)).json();

const level = rules.levels.find((one) => one.level === 7);
level.odds[3 - 1];             // 0.43, so 43% of the slots have a champion that costs 3
rules.costs[3 - 1].copies;     // 18 of each of them
rules.stages[2 - 1].rounds[3]; // "carousel", which is round 2-4
```

The odds change from set to set: at level 7, champions that cost 3 are in 43% of the slots in set 19 and in 40% in [set 17](https://raw.communitydragon.org/16.16/cdragon/tft/rules.json).

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `set` | number | |
| `player` | object, optional | What everybody starts with, see the next table |
| `levels` | object[] | Experience and odds of each level, see below |
| `costs` | object[] | How many champions there are of each cost, see below |
| `income` | object | Gold for each round, see below |
| `stages` | object[] | The rounds of each stage, see below |
| `roundIcons` | object, optional | For each kind of round the path of the sign that the game shows while it runs |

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
| `experience` | number, null, optional | What it takes to get to the next level. `null` from `maxLevel` on |
| `odds` | number[] | The chance of each cost in a slot of the shop, from 1 gold up. `0.43` is 43% |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json costs[] -->

| Field of a cost | Type | Meaning |
| --- | --- | --- |
| `cost` | number | The `cost` of a champion |
| `copies` | number | How many of each champion of this cost all players share |
| `sellsFor` | number[], optional | What a champion sells for with one, two and three stars. One with another `price` has [its own](#champions) |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json stages[] -->

| Field of a stage | Type | Meaning |
| --- | --- | --- |
| `stage` | number | Counted from 1 |
| `rounds` | string[] | What each round is: `players`, `monsters`, `carousel`, `augment` (choosing one) or `encounter`. A new set can bring a kind of its own, with the game's word for it |
| `damage` | number, optional | What a lost round costs, on top of the damage for the enemy's champions |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json income -->

| Field of `income` | Type | Meaning |
| --- | --- | --- |
| `rounds` | number[], optional | Gold for each round, from 1-1 on |
| `wins`, `losses` | number[] | Gold on top of it for a streak of 1, 2, 3… |

The last number of these three lists counts for everything after it. Interest is not in the file: the game's tables do not have it.

## Names

<!-- check https://static.communitydragon.org/tft/latest/cdragon/names/zh_cn.json names[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `champion`, `ability`, `trait`, `item` or `augment` |
| `key` | string | Its key in the other files. An ability has the key of its champion |
| `name` | string | Translated |
| `english` | string, optional | The English name, when it is a different one |
| `search` | string[], optional | Other words to search for, such as nicknames, short names, pinyin and initials |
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

## Earlier sets

Until set 17, TFT was played in the League client. Every League patch from `10.19` to `16.16` has the same files for the set of that time, on raw:

```text
https://raw.communitydragon.org/12.4/cdragon/tft/champions/en_us.json
```

Also `traits`, `items`, `augments` (from set 6 on), `names` and `rules.json`. They have the 20 languages of today and those League had at that time.

| Set | Name | Patches | Newest one |
| --- | --- | --- | --- |
| 17 | Space Gods | 16.8 – 16.16 | [page](https://explore.communitydragon.org/lol/16.16/?view=tftset), [file](https://raw.communitydragon.org/16.16/cdragon/tft/champions/en_us.json) |
| 16 | Lore & Legends | 15.24 – 16.7 | [page](https://explore.communitydragon.org/lol/16.7/?view=tftset), [file](https://raw.communitydragon.org/16.7/cdragon/tft/champions/en_us.json) |
| 15 | K.O. Coliseum | 15.15 – 15.23 | [page](https://explore.communitydragon.org/lol/15.23/?view=tftset), [file](https://raw.communitydragon.org/15.23/cdragon/tft/champions/en_us.json) |
| 14 | Cyber City | 15.7 – 15.14 | [page](https://explore.communitydragon.org/lol/15.14/?view=tftset), [file](https://raw.communitydragon.org/15.14/cdragon/tft/champions/en_us.json) |
| 13 | Into the Arcane | 14.23 – 15.6 | [page](https://explore.communitydragon.org/lol/15.6/?view=tftset), [file](https://raw.communitydragon.org/15.6/cdragon/tft/champions/en_us.json) |
| 12 | Magic n' Mayhem | 14.15 – 14.22 | [page](https://explore.communitydragon.org/lol/14.22/?view=tftset), [file](https://raw.communitydragon.org/14.22/cdragon/tft/champions/en_us.json) |
| 11 | Inkborn Fables | 14.6 – 14.14 | [page](https://explore.communitydragon.org/lol/14.14/?view=tftset), [file](https://raw.communitydragon.org/14.14/cdragon/tft/champions/en_us.json) |
| 10 | Remix Rumble | 13.23 – 14.5 | [page](https://explore.communitydragon.org/lol/14.5/?view=tftset), [file](https://raw.communitydragon.org/14.5/cdragon/tft/champions/en_us.json) |
| 9.5 | Horizonbound | 13.18 – 13.22 | [page](https://explore.communitydragon.org/lol/13.22/?view=tftset), [file](https://raw.communitydragon.org/13.22/cdragon/tft/champions/en_us.json) |
| 9 | Runeterra Reforged | 13.12 – 13.17 | [page](https://explore.communitydragon.org/lol/13.17/?view=tftset), [file](https://raw.communitydragon.org/13.17/cdragon/tft/champions/en_us.json) |
| 8.5 | Glitched Out!! | 13.6 – 13.11 | [page](https://explore.communitydragon.org/lol/13.11/?view=tftset), [file](https://raw.communitydragon.org/13.11/cdragon/tft/champions/en_us.json) |
| 8 | Monsters Attack! | 12.23 – 13.5 | [page](https://explore.communitydragon.org/lol/13.5/?view=tftset), [file](https://raw.communitydragon.org/13.5/cdragon/tft/champions/en_us.json) |
| 7.5 | Uncharted Realms | 12.17 – 12.22 | [page](https://explore.communitydragon.org/lol/12.22/?view=tftset), [file](https://raw.communitydragon.org/12.22/cdragon/tft/champions/en_us.json) |
| 7 | Dragonlands | 12.11 – 12.16 | [page](https://explore.communitydragon.org/lol/12.16/?view=tftset), [file](https://raw.communitydragon.org/12.16/cdragon/tft/champions/en_us.json) |
| 6.5 | Neon Nights | 12.4 – 12.10 | [page](https://explore.communitydragon.org/lol/12.10/?view=tftset), [file](https://raw.communitydragon.org/12.10/cdragon/tft/champions/en_us.json) |
| 6 | Gizmos & Gadgets | 11.22 – 12.3 | [page](https://explore.communitydragon.org/lol/12.3/?view=tftset), [file](https://raw.communitydragon.org/12.3/cdragon/tft/champions/en_us.json) |
| 5.5 | Dawn of Heroes | 11.15 – 11.21 | [page](https://explore.communitydragon.org/lol/11.21/?view=tftset), [file](https://raw.communitydragon.org/11.21/cdragon/tft/champions/en_us.json) |
| 5 | Reckoning | 11.9 – 11.14 | [page](https://explore.communitydragon.org/lol/11.14/?view=tftset), [file](https://raw.communitydragon.org/11.14/cdragon/tft/champions/en_us.json) |
| 4.5 | Festival of Beasts | 11.2 – 11.8 | [page](https://explore.communitydragon.org/lol/11.8/?view=tftset), [file](https://raw.communitydragon.org/11.8/cdragon/tft/champions/en_us.json) |
| 4 | Fates | 10.19 – 11.1 | [page](https://explore.communitydragon.org/lol/11.1/?view=tftset), [file](https://raw.communitydragon.org/11.1/cdragon/tft/champions/en_us.json) |

There are no files of `12.24` and `13.2`, nor of sets 1 to 3 and `18.1` to `18.6`. Pictures are at `https://raw.communitydragon.org/12.4/` and the `icon`.

Riot's files of that time say less, so some things are different:

- There is no `sets`.
- `rules.json` has no `player`, no `experience`, `sellsFor`, `damage` or `roundIcons`, and no `rounds` in `income`. It starts with `10.22`.
- Set 16 (`15.24` to `16.7`) has 40 champions with an `unlock`. In `16.8` to `16.15` only Zed has one: an augment brings him, so his `unlock` has a `stage` and a `round` and the condition has the key of the `augment`.
- `copies` starts with `11.4`. For sets 15 and 16 look at each champion: not all of one cost had as many.
- There is no `price` and no `plannerCode`.
- `fourthStar` has `null` for `health` and `attackDamage`: these files only have the numbers of the ability.
- A few values are not in Riot's files at all and are `null`: the `role` of a special champion, one of its `stats`, the `tier` of an augment.
- An item can have `attackDamageFlat`: `10` is 10 more attack damage, where `attackDamage` is a share. Set 5 has items of the `kind` `shadow`.
- A change Riot made between two patches is in the next patch.
- The charms of set 12, the power-ups of set 15, and what is different in Double Up and Hyper Roll are left out.

## Coming from Data Dragon

Riot's Data Dragon has names and pictures of the newest set in `tft-champion.json`, `tft-item.json`, `tft-trait.json` and `tft-augments.json`. The ids are the same, so a program finds everything again. Only the shape differs, and one name means something else:

| In `tft-champion.json` | Here |
| --- | --- |
| `data`, an object with the ids as keys | `champions`, a list |
| `id`, `name` | `id`, `name` |
| `tier` | `cost`, from 1 to 5 |
| `cost` | `price`, the gold it takes to buy one |
| `image.icon`, `image.full` | `icon`, `splash`: the [path of a picture](#pictures), not a file name |

```js
const byId = Object.fromEntries(champions.map((one) => [one.id, one]));
byId.DA_BaronNashor19.cost;  // 5, which is `tier` on Data Dragon
byId.DA_BaronNashor19.price; // 7, which is `cost` there
```

Traits, abilities, numbers, recipes, the shop and Simplified Chinese are only here. Data Dragon also has Little Legends and arenas; ours are in [more TFT files from League](tft.md#more-tft-files-from-league).

## Programs that read raw

They find the same files there: `cdragon/tft/champions/en_us.json` in [`latest`](https://raw.communitydragon.org/latest/cdragon/tft/champions/en_us.json) and [`pbe`](https://raw.communitydragon.org/pbe/cdragon/tft/champions/en_us.json), next to the big data file, and `cdragon/tft/rules.json`. Pictures are below `game/` then: `https://raw.communitydragon.org/latest/game/` and the `icon`.
