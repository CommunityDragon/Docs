---
title: Runeterra guardians, boards and card backs
description: Everything players collect in Legends of Runeterra besides cards, with names, prices, release dates and pictures in 16 languages.
order: 4.6
---

# Runeterra guardians, boards and card backs

What players of Legends of Runeterra collect besides [cards](runeterra-cards.md): 86 guardians, 58 boards, 150 card backs, 163 emotes and 451 icons in `7.11.16`. Each has its name and text in 16 languages, its price, the day it came out and its pictures.

[Look at all of them](https://explore.communitydragon.org/lor/latest/?view=cards&show=collection) on explore, by rarity, collection or name.

The files are in `cdragon/` of every version from `1.11.18` on:

| File in [`lor/latest/`](https://explore.communitydragon.org/lor/latest/) | What it holds |
| --- | --- |
| [`cdragon/guardians/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/guardians/en_us.json) | Guardians, the companions beside the board |
| [`cdragon/boards/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/boards/en_us.json) | Boards |
| [`cdragon/cardbacks/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/cardbacks/en_us.json) | Card backs |
| [`cdragon/emotes/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/emotes/en_us.json) | Emotes |
| [`cdragon/icons/{language}.json`](https://static.communitydragon.org/lor/latest/cdragon/icons/en_us.json) | Profile icons, also those for ranks |

The [languages](runeterra-cards.md#languages) are those of the cards. In Simplified Chinese (`zh_cn`) Riot translated about half of these names, and the rest is in English.

```js
const base = "https://static.communitydragon.org/lor/latest/";
const { guardians } = await (await fetch(`${base}cdragon/guardians/en_us.json`)).json();

const basilisk = guardians.find(({ name }) => name === "Ruined Gentleman Basilisk");
basilisk.price;                            // 590 coins
basilisk.released;                         // "2021-11-23"
new URL(basilisk.portrait, base).href;     // the guardian in front of its background
```

## What all of them have

<!-- check https://static.communitydragon.org/lor/latest/cdragon/guardians/en_us.json guardians[] -->

| Field of a guardian | Type | Meaning |
| --- | --- | --- |
| `id` | string | The same in every language and version |
| `name`, `description` | string | |
| `collection` | string, null | What it belongs to, in capitals as in the game: `RUINATION COLLECTION`. Emotes have none |
| `rarity` | string, null | `common`, `rare`, `epic` or `legendary`. Icons have none |
| `price` | number, null | What it costs in the store, in coins. `null` when it is not for sale there |
| `released` | string, null | The day it came out: `2021-11-23`. `null` for some of the oldest, and older versions of the game say it of few things or none |
| `isLegacy` | boolean | Only there for a time, such as during an event |
| `isFree` | boolean | Everybody has it from the start |
| `isCollectible` | boolean | `false` for what no player can own |
| `picture` | string, null | Path of its [picture](runeterra-cards.md#pictures) |
| `portrait` | string, null | The guardian in front of its background |
| `background` | string, null | The background alone |
| `pictures` | string[] | What it looks like in a match |

## Boards and icons

A board has the same fields without `portrait`. These are different:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/boards/en_us.json boards[] -->

| Field of a board | Type | Meaning |
| --- | --- | --- |
| `background` | string, null | The large picture that shows while a match loads |
| `pictures` | string[] | What the board looks like in a match |

Emotes and card backs only have `picture`. An icon also has a region:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/icons/en_us.json icons[] -->

| Field of an icon | Type | Meaning |
| --- | --- | --- |
| `region` | string, null | The `id` of its [region](runeterra-cards.md#regions-sets-and-words) |

## All pictures at once

One zip has [all pictures of a kind](../getting-started/bulk-downloads.md#download-all-pictures-of-one-kind). The kinds are `guardian-icons`, `guardian-portraits`, `board-icons`, `board-backgrounds`, `card-backs`, `emotes` and `profile-icons`:

```bash
curl -O https://explore.communitydragon.org/zip/lor/latest/pictures/card-backs.zip
```

For one picture you do not need the list: cdn has [short links](../cdn.md#guardians-boards-and-more) with the name, such as [`/lor/latest/guardian/gloomtooth`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth).

Guardians and boards have [3D models](runeterra-models.md) too, guardians with all their animations.
