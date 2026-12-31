---
title: Runeterra cards and The Path of Champions
description: Cards, keywords and everything of The Path of Champions, from star powers to relics, with finished texts and pictures in 16 languages.
order: 4.5
---

# Runeterra cards and The Path of Champions

The [game's own card file](runeterra.md#cards) is 93 MB, has hashes instead of names, and leaves filling the numbers into the texts to you. These files are small, and everything in them is finished:

```text
Game Start: Summon 2 Armed Gearhead.
```

They are in `cdragon/` of every version from `1.11.18` on. [Runeterra cards](https://explore.communitydragon.org/lor/latest/?view=cards) on explore shows what is in them.

For one picture or entry by its name there are [short links](../cdn.md#legends-of-runeterra): [`cdn.communitydragon.org/lor/latest/card/01PZ040/art`](https://cdn.communitydragon.org/lor/latest/card/01PZ040/art).

| File in [`lor/latest/`](https://explore.communitydragon.org/lor/latest/) | What it holds |
| --- | --- |
| [`cdragon/cards/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/cards/en_us.json) | Every card, also those you cannot collect |
| [`cdragon/keywords/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/keywords/en_us.json) | Keywords and other words the game explains |
| [`cdragon/regions/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/regions/en_us.json), [`sets`](https://static.communitydragon.org/lor/latest/cdragon/sets/en_us.json) | Regions and sets with their icons |
| [`cdragon/words/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/words/en_us.json) | What types, rarities, subtypes, formats, play styles, difficulties and kinds of encounters are called |
| [`cdragon/names/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/names/en_us.json) | Only the names of everything, for a search box |
| [`cdragon/translations/{kind}.json`](https://static.communitydragon.org/lor/latest/cdragon/translations/cards.json) | The names of one kind [in all languages at once](../league/names.md#all-languages-in-one-file) |

Guardians, boards, card backs, emotes and icons have [their own page](runeterra-collectibles.md). These files are about The Path of Champions:

| File in [`lor/latest/`](https://explore.communitydragon.org/lor/latest/) | What it holds |
| --- | --- |
| [`cdragon/champions/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/champions/en_us.json) | Champions with their star powers, constellation, levels and starting deck |
| [`cdragon/relics/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/relics/en_us.json) | Relics |
| [`cdragon/powers/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/powers/en_us.json) | Powers of champions, of adventures and of foes |
| [`cdragon/items/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/items/en_us.json) | Items that cards get |
| [`cdragon/runes/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/runes/en_us.json) | Runes, since `6.08.45` |
| [`cdragon/adventures/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/adventures/en_us.json) | Adventures and monthly challenges with their difficulty and boss |
| [`cdragon/encounters/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/encounters/en_us.json) | Fights, shops, healers and other stops |

What the cards say, in every language, is in [`cdragon/sounds/`](../sounds.md#legends-of-runeterra).

`latest` is the newest version, and `7.11.16` stays as it is.

In TypeScript, these files are `RuneterraCardsFile`, `RuneterraChampionsFile` and so on. [Types for your language](../types.md) has them for C#, Python, Go and others too.

```js
const base = "https://static.communitydragon.org/lor/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/en_us.json`)).json())[kind];
const [champions, cards] = await Promise.all([load("champions"), load("cards")]);

const jinx = champions.find(({ id }) => id === "Jinx");
jinx.starPowers[1].name;        // "Wreak Havoc"
jinx.starPowers[1].description; // "+1 Starting Mana.\nWhen you level up a champion, create a Super Mega Death Rocket! in hand."
const card = cards.find(({ id }) => id === jinx.card);
[card.cost, card.attack, card.health]; // [4, 4, 3]
new URL(card.picture, base).href;      // her picture
```

Each file is an object with the `version` and the list. These fields mean the same in all of them:

| Field | Meaning |
| --- | --- |
| `version` | The version of the game that the file is from |
| `id` | The same in every language. The files name each other by it |
| `name` | Translated |
| `regions` | Ids of the regions |
| `powers` | Ids of the powers it gives |
| `items` | Items it puts on cards: `card` and `item`. `card` is `null` when it is not for a certain card |
| `associatedCards` | Ids of the cards it creates, summons or turns into |
| `isListed` | Players see it in the lists of the game |
| `picture`, `icon` | Path of a [picture](#pictures) |

The ids of cards, relics, powers and items are Riot's own codes, such as `01PZ040` and `R0153`, so they fit deck codes and Riot's API. A power without a code has the name of its file in the game.

Every field is in every version. What an older version did not have yet is `[]`, `""`, `0` or `null`.

## Languages

There are 16, written [as in League](../getting-started/locales.md): `de_de`, `en_us`, `es_es`, `es_mx`, `fr_fr`, `it_it`, `ja_jp`, `ko_kr`, `pl_pl`, `pt_br`, `ru_ru`, `th_th`, `tr_tr`, `vi_vn`, `zh_cn` and `zh_tw`. The earliest versions have no Vietnamese, and `zh_cn` starts with `3.17.28`.

Riot translated only a part into **Simplified Chinese** (`zh_cn`): most cards, but no relic and only some powers and items. The rest in that file is Riot's Traditional Chinese text (`zh_tw`) in simplified characters, with the names and words that Riot uses in China. We convert it by program, so a sentence can read a little differently from Riot's own.

## Texts

| Field | Meaning |
| --- | --- |
| `description` | The text with its numbers and names, and `\n` for a new line |
| `markup` | The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number |
| `live` | Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty |

`+2|+1` means 2 attack and 1 health.

## Cards

<!-- check https://static.communitydragon.org/lor/latest/cdragon/cards/en_us.json cards[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The code of the card |
| `name` | string | |
| `type` | string, null | `unit`, `spell`, `ability`, `landmark`, `equipment` or `trap`. `null` for two that are no real cards |
| `rarity` | string, null | `common`, `rare`, `epic` or `champion`. `null` for many you cannot collect |
| `isChampion` | boolean | A champion, on any of its levels |
| `isCollectible` | boolean | `false` for cards that others create, such as the second level of a champion |
| `cost`, `attack`, `health` | number | As on the card |
| `speed` | string, null | `burst`, `focus`, `fast` or `slow` for a spell |
| `regions` | string[] | Ids of its regions |
| `set` | string, null | The id of its set |
| `formats` | string[] | `Standard`, `Eternal`… |
| `keywords` | string[] | Ids of its keywords |
| `subtypes` | string[] | `Elite`, `Yordle`… |
| `description`, `markup` | string | Its [text](#texts) |
| `live` | string[] | |
| `levelUp` | object, null | The text that says how a champion levels up, with the same three fields |
| `flavor` | string | The quote or story on the card |
| `values` | object | Numbers of the text, by the name the game has for them |
| `associatedCards` | string[] | |
| `alternateCards` | string[] | Other versions of the same card |
| `baseCard` | string, null | The card this one is a version of |
| `championSpell` | string, null | The champion's own spell |
| `picture` | string, null | The path of its [picture](#pictures) |
| `artist` | string, null | Who drew the picture, such as `SIXMOREVODKA`. `null` where the game names nobody: for some cards that a match creates, and seldom for one you can collect |

The list also has cards that never came out. Filter by `isCollectible` for the ones people own.

## Keywords

<!-- check https://static.communitydragon.org/lor/latest/cdragon/keywords/en_us.json keywords[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The game's own name: `QuickStrike` for "Quick Attack" |
| `name` | string | |
| `kind` | string | `keyword` for what a card can have, `term` for other words with an explanation |
| `description`, `markup` | string | Its [text](#texts) |
| `live` | array | |
| `icon` | string, null | |

## Regions, sets and words

<!-- check https://static.communitydragon.org/lor/latest/cdragon/regions/en_us.json regions[] -->

| Field of a region | Type | Meaning |
| --- | --- | --- |
| `id`, `name` | string | |
| `abbreviation` | string | `PZ` |
| `deckNumber` | number, null | The number of the region in a [deck code](https://github.com/RiotGames/LoRDeckCodes): 4 for `PZ`. Regions that have no cards in decks have none |
| `deckVersion` | number, null | The first version of deck codes that has the region |
| `color` | string, null | `#e57021` |
| `isListed` | boolean | |
| `icon` | string, null | In colour |
| `greyIcon` | string | Without colour |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sets/en_us.json sets[] -->

| Field of a set | Type | Meaning |
| --- | --- | --- |
| `id`, `name` | string | |
| `code` | string | `03`, the first two characters in the codes of its cards |
| `isListed` | boolean | |
| `icon` | string, null | |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/words/en_us.json words[] -->

| Field of a word | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `types`, `rarities`, `subtypes`, `formats`, `playStyles`, `difficulties` or `encounter` |
| `id` | string | The word as it is in the other files, such as `Yordle` |
| `name` | string | |

## Champions

<!-- check https://static.communitydragon.org/lor/latest/cdragon/champions/en_us.json champions[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `name` | string | |
| `title` | string | "The Tiny Master Of Evil". Translated |
| `lore` | string | Who the champion is |
| `card` | string | The id of the champion's card |
| `regions` | string[] | |
| `difficulty` | number | 1 to 3 |
| `playStyle` | string | `aggressive`, `combo`, `balanced`, `defensive` or `unique` |
| `deck` | object[] | The starting deck: `card` and `count` |
| `starPowers` | object[] | The numbered stars, see the next table |
| `constellation` | object[] | All stars with the way between them and their price |
| `levels` | object[] | What each level gives |
| `picture` | string | The picture of the card |
| `background` | string | The picture behind the constellation |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/champions/en_us.json champions[].starPowers[] -->

| Field of a star | Type | Meaning |
| --- | --- | --- |
| `star` | number | 1 for the first |
| `name`, `description`, `markup` | string | Its [text](#texts) |
| `live` | array | |
| `powers` | string[] | |
| `items` | array | |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/champions/en_us.json champions[].constellation[] -->

| Field of the constellation | Type | Meaning |
| --- | --- | --- |
| `node` | number | Its number in this list |
| `star` | number, null | Its number in `starPowers`, `null` for the small ones between |
| `leadsTo` | number[] | The nodes it opens |
| `position` | number[] | Where the game draws it, as x, y and z; the map lies in x and z |
| `price` | object[] | `currency`, `region` and `amount`. All of them have to be paid |
| `name`, `description`, `markup` | string | |
| `live` | array | |
| `powers` | string[] | |
| `items` | object[] | |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/champions/en_us.json champions[].levels[] -->

| Field of a level | Type | Meaning |
| --- | --- | --- |
| `level` | number | Counted from 1 |
| `experience` | number | How much it takes from the first level to this one |
| `name`, `description`, `markup` | string | |
| `live` | array | |
| `powers` | string[] | |
| `items` | object[] | |

The constellations came with `5.05.94`. Before, `constellation` is empty and `starPowers` has the three stars a champion had. The Path of Champions itself starts with `2.13.29`, and relics with `3.08.42`.

## Relics and items

<!-- check https://static.communitydragon.org/lor/latest/cdragon/relics/en_us.json relics[] -->

| Field of a relic | Type | Meaning |
| --- | --- | --- |
| `id`, `name` | string | |
| `rarity` | string | `common`, `rare` or `epic` |
| `isListed` | boolean | |
| `description`, `markup` | string | Its [text](#texts) |
| `live` | array | |
| `cost`, `attack`, `health` | number | What it adds to the card. `-1` makes it cheaper |
| `keywords` | string[] | Keywords it gives |
| `cardTypes` | string[] | The types of cards it is for, empty when it does not say |
| `associatedCards` | string[] | |
| `icon` | string, null | |
| `champions` | string[] | The champion it was made for |

Items have the same fields without `champions`. These are different:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/items/en_us.json items[] -->

| Field of an item | Type | Meaning |
| --- | --- | --- |
| `rarity` | string | `common`, `rare`, `epic` or `special` |
| `isPermanent` | boolean | `true` for the improvements a champion keeps after an adventure |

## Powers

<!-- check https://static.communitydragon.org/lor/latest/cdragon/powers/en_us.json powers[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `name` | string | |
| `kind` | string, null | `champion`, `adventure`, `foe` or `relic`, by the folder the game keeps it in |
| `rarity` | string | `common`, `rare`, `epic`, `legendary` or `special` |
| `isListed` | boolean | |
| `description`, `markup` | string | Its [text](#texts) |
| `live` | string[] | |
| `asYours` | object, null | For some powers of foes: the text for when you have it ("You summon…" and not "The Foe summons…") |
| `associatedCards` | string[] | |
| `champions` | string[] | Champions that have it as a star power |
| `icon` | string, null | |

## Runes

<!-- check https://static.communitydragon.org/lor/latest/cdragon/runes/en_us.json runes[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `icon` | string | |
| `regions` | string[] | |
| `description`, `markup` | string | Its [text](#texts) |
| `live` | array | |
| `powers` | string[] | |
| `items` | object[] | |

## Adventures

<!-- check https://static.communitydragon.org/lor/latest/cdragon/adventures/en_us.json adventures[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `description` | string | |
| `kind` | string | `adventure`, `monthly` for the monthly challenges, or `arcane` for the event of 2021 |
| `stars` | number, null | The difficulty: `3.5` is three and a half stars |
| `region` | string | Where it is on the map |
| `boss` | string, null | The id of the boss's card |
| `powers` | string[] | Powers that hold for the whole adventure |
| `champions` | string[] | The only champions that may go there, empty for all |
| `picture` | string, null | |

## Encounters

<!-- check https://static.communitydragon.org/lor/latest/cdragon/encounters/en_us.json encounters[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `name`, `description` | string | |
| `type` | string, null | `enemy`, `strongEnemy`, `miniboss`, `boss`, `healer`, `shop`, `treasure`, `special`, `events` (the special ones without a fight, such as an item chest), `reward`, `supportChampion` or `home` |
| `rarity` | string | `common`, `rare`, `epic`, `legendary` or `special` |
| `card` | string | The card that stands for it |
| `choices` | object[] | What you can do: `name` and `description` |
| `battles` | object[] | The enemy's side, see the next table |
| `adventures` | string[] | Ids of the adventures it has a story in |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/encounters/en_us.json encounters[].battles[] -->

| Field of a battle | Type | Meaning |
| --- | --- | --- |
| `level` | number | The higher the adventure, the higher the level it takes |
| `health`, `mana` | number, null | What the enemy starts with |
| `powers` | string[] | Ids of the enemy's powers |
| `items` | object[] | Items on the enemy's cards: `card` and `item` |

The **enemy's deck** and the places on the map are not in the game's files. Only Riot's servers know them.

## Names

<!-- check https://static.communitydragon.org/lor/latest/cdragon/names/zh_cn.json names[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `champion`, `card`, `relic`, `power`, `item`, `rune`, `keyword`, `region`, `set`, `adventure` or `encounter`, and `guardian`, `board`, `cardback`, `emote` or `icon` for what players [collect](runeterra-collectibles.md) |
| `key` | string | Its `id` in the other files |
| `name` | string | Translated |
| `english` | string, optional | The English name, when it is a different one |
| `search` | string[], optional | Other words to search for, such as nicknames, short names, pinyin and initials |
| `about` | string, optional | The title of a champion, the regions of a card, the champions of a relic or power, the boss of an adventure, or the collection of a guardian, board or card back |
| `tier` | string, optional | The rarity: `common`, `rare`, `epic`, `champion`, `legendary` or `special` |
| `icon` | string, optional | |

It works like the [file with League's names](../league/names.md).

## Pictures

Put the address of the version in front of a path: `https://static.communitydragon.org/lor/latest/` and the `picture`. Some paths have a space in them, so let `new URL(path, base)` or `encodeURI` make the link.

The pictures are the art without the frame, name and numbers of the card.

Riot has pictures of whole cards, in every language but Simplified Chinese: `dd.b.pvp.net/latest/<set>/<language>/img/cards/<id>.png`, with the `set` in small letters. For example [Jinx in English](https://dd.b.pvp.net/latest/set1/en_us/img/cards/01PZ040.png). There are none for the sets `Tpoc`, `Labs` and `npe_2019`.

## Riot's own files

Riot has cards on its Data Dragon, for example [set 1 in English](https://dd.b.pvp.net/latest/set1/en_us/data/set1-en_us.json), and [relics](https://dd.b.pvp.net/latest/adventure/en_us/data/relics-en_us.json), powers and items. They have the same codes, and also [pictures of whole cards](#pictures). Champions with their stars and levels, runes, adventures and encounters are only here, and so is Simplified Chinese.

A program that reads Riot's cards finds the same things under these names. It needs one file for all sets instead of one for each:

| On Data Dragon | In `cards` |
| --- | --- |
| `cardCode` | `id` |
| `regionRefs`, `keywordRefs`, `associatedCardRefs` | `regions`, `keywords`, `associatedCards` |
| `type`, `rarityRef`, `spellSpeedRef`, such as `Unit` | `type`, `rarity`, `speed`, such as `unit`. None is `null` |
| `collectible` | `isCollectible` |
| `supertype`: `Champion` | `isChampion` |
| `flavorText` | `flavor` |
| `levelupDescription` | `levelUp.description` |
| `assets[].fullAbsolutePath` | `picture` |
| `artistName` | `artist` |
| `assets[].gameAbsolutePath` | Only on Data Dragon |

Take the set of a card from `set`, not from its code: the cards of `Set6` and `Set6cde` both start with `06`. Spells that Riot's list calls `Burst` are `focus` here if they are focus spells.
