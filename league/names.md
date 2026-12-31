---
title: Find things by name
description: One small file per language with the name of every champion, ability, item, rune and augment, for search boxes and bots.
order: 2.7
---

# Find things by name

Someone types "trinity" or "ahri q", and you want to know what they mean. [`cdragon/names/{language}.json`](https://raw.communitydragon.org/latest/cdragon/names/en_us.json) has every name in one small file (about 40 KB on the way to a browser), so you do not need the big ones for that. The search on [explore](https://explore.communitydragon.org/lol/latest/) uses it.

It exists for every patch since 11.1 and for `pbe`, in the same [languages](../getting-started/locales.md) as everything else. English is `en_us`.

In TypeScript, it is `LeagueNamesFile`. [Types for your language](../types.md) has it for C#, Python, Go and others too.

```js
const base = "https://raw.communitydragon.org/latest/";
const { names } = await (await fetch(base + "cdragon/names/en_us.json")).json();

const plain = text => text.toLowerCase().replace(/\s+/g, "");
const asked = plain("ie");
const found = names.filter(({ name, english = "", search = [] }) =>
  [name, english, ...search].some(word => plain(word) === asked),
);
found[0].name; // "Infinity Edge"
```

Chinese nicknames come from Tencent's public champion and item lists and Riot's game texts. In `zh_cn`, both 狐狸 and 阿璃 find 阿狸. You can also use pinyin without tones or the first letter of each syllable. Older versions may have no `search` field.

When `zh_cn.json` has `"moreSearch": true` at the top, some ability and augment search words are in `cdragon/names/search/zh_cn.json`. Read that file as `words`. If an entry has no `search` field, look up `words[kind]?.[name]`.

## Fields

<!-- check cdragon/names/de_de.json names[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `champion`, `ability`, `item`, `rune` or `augment` |
| `key` | string | What it is called in the other files: `ahri`, or the id of an item, rune or augment. An ability has the key of its champion |
| `slot` | string, optional | Only for abilities: `P` for the passive, `Q`, `W`, `E` or `R` |
| `name` | string | Translated |
| `english` | string, optional | The English name, when it is a different one |
| `search` | string[], optional | Other words to search for, such as nicknames, short names, pinyin and initials |
| `about` | string, optional | A champion's title, the champion of an ability, or the tree of a rune |
| `icon` | string | Path of the picture in the patch folder |

TFT has [such a file too](../games/tft-numbers.md#names). With the `key` you find the rest. Look at the `kind` too: the item Trinity Force and an augment are both `3078`.

| Kind | File |
| --- | --- |
| `champion`, `ability` | `cdragon/champions/{language}/{key}.json`, see [Abilities with their numbers](ability-numbers.md) |
| `item`, `rune`, `augment` | the entry with that `id` in `cdragon/items`, `runes` or `augments`, see [Items, runes and augments with their numbers](item-numbers.md) |

## All languages in one file

A program that shows a name in the language of its visitor does not need a file per language. [`cdragon/translations/champions.json`](https://raw.communitydragon.org/latest/cdragon/translations/champions.json) has the names of all champions and their abilities in all languages, and there is such a file for each kind:

```js
const base = "https://raw.communitydragon.org/latest/";
const { items } = await (await fetch(base + "cdragon/translations/items.json")).json();

const trinity = items.find(({ id }) => id === 3078);
trinity.names.de_de; // "Stärke der Dreieinigkeit"
trinity.names.zh_cn; // "三相之力"
```

<!-- check cdragon/translations/champions.json champions[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The same as in the other files of its kind. In TFT and some others it is a string |
| `alias` | string, optional | Champions and augments of League: the name Riot's files use |
| `names` | object | The name in each language: `en_us`, `de_de`, `zh_cn`… A language the thing has no name in is left out |
| `abilities` | object[], optional | Champions of League and agents of VALORANT: the `names` and the `slot` (`P`, `Q`, `W`, `E`, `R`, and for agents also `C`, `X`, `passive`) of each ability |

Some files of the other games have more:

| Field | Where | Meaning |
| --- | --- | --- |
| `key` | TFT | The short name in the other files of its kind |
| `formerId` | Items and augments of TFT | The id it had in League's client |
| `ability` | Champions of TFT | The `names` of its ability |
| `code` | Sets of Runeterra | The first two characters in the codes of its cards |

`languages` at the top of the file lists the languages in it.

Every kind of thing in a game has its own file. The folder lists all of them, for people and for programs:

| Game | Such as | All of them |
| --- | --- | --- |
| League of Legends | [`champions`](https://raw.communitydragon.org/latest/cdragon/translations/champions.json), [`items`](https://raw.communitydragon.org/latest/cdragon/translations/items.json), [`skins`](https://raw.communitydragon.org/latest/cdragon/translations/skins.json), [`maps`](https://raw.communitydragon.org/latest/cdragon/translations/maps.json) | [folder](https://explore.communitydragon.org/lol/latest/cdragon/translations/), [JSON](https://raw.communitydragon.org/json/latest/cdragon/translations/) |
| Teamfight Tactics | [`champions`](https://static.communitydragon.org/tft/latest/cdragon/translations/champions.json), [`legends`](https://static.communitydragon.org/tft/latest/cdragon/translations/legends.json), [`sets`](https://static.communitydragon.org/tft/latest/cdragon/translations/sets.json) | [folder](https://explore.communitydragon.org/tft/latest/cdragon/translations/), [JSON](https://static.communitydragon.org/json/tft/latest/cdragon/translations/) |
| VALORANT | [`agents`](https://static.communitydragon.org/val/latest/cdragon/translations/agents.json), [`weapons`](https://static.communitydragon.org/val/latest/cdragon/translations/weapons.json), [`seasons`](https://static.communitydragon.org/val/latest/cdragon/translations/seasons.json) | [folder](https://explore.communitydragon.org/val/latest/cdragon/translations/), [JSON](https://static.communitydragon.org/json/val/latest/cdragon/translations/) |
| 2XKO | [`fighters`](https://static.communitydragon.org/2xko/latest/cdragon/translations/fighters.json), [`skins`](https://static.communitydragon.org/2xko/latest/cdragon/translations/skins.json) | [folder](https://explore.communitydragon.org/2xko/latest/cdragon/translations/), [JSON](https://static.communitydragon.org/json/2xko/latest/cdragon/translations/) |
| Legends of Runeterra | [`cards`](https://static.communitydragon.org/lor/latest/cdragon/translations/cards.json), [`relics`](https://static.communitydragon.org/lor/latest/cdragon/translations/relics.json) | [folder](https://explore.communitydragon.org/lor/latest/cdragon/translations/), [JSON](https://static.communitydragon.org/json/lor/latest/cdragon/translations/) |

## What is in it

- Everything a player can meet today. Items nobody can buy, old runes and augments that are switched off are left out.
- Each name once. Many items are in the game files once per mode; this file has the one of Summoner's Rift when there is one. All of them are in [`cdragon/items`](item-numbers.md#items).
- An ability that does something else in another form is there twice: Nidalee's `Q` is "Javelin Toss / Takedown" and "Takedown / Javelin Toss", each with its own picture.
- Champions come first, each followed by its abilities, then items, runes and augments.
