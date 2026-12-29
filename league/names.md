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
const { names } = await (await fetch(base + "cdragon/names/de_de.json")).json();

const asked = "trinity";
const found = names.filter(({ name, english = "" }) =>
  `${name} ${english}`.toLowerCase().includes(asked),
);
found[0]; // { kind: "item", key: "3078", name: "Stärke der Dreieinigkeit", english: "Trinity Force", … }
```

## Fields

<!-- check cdragon/names/de_de.json names[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `champion`, `ability`, `item`, `rune` or `augment` |
| `key` | string | What it is called in the other files: `ahri`, or the id of an item, rune or augment. An ability has the key of its champion |
| `slot` | string, optional | Only for abilities: `P` for the passive, `Q`, `W`, `E` or `R` |
| `name` | string | Translated |
| `english` | string, optional | The English name, when it is a different one |
| `about` | string, optional | A champion's title, the champion of an ability, or the tree of a rune |
| `icon` | string | Path of the picture in the patch folder |

TFT has [such a file too](../games/tft-numbers.md#names). With the `key` you find the rest. Look at the `kind` too: the item Trinity Force and an augment are both `3078`.

| Kind | File |
| --- | --- |
| `champion`, `ability` | `cdragon/champions/{language}/{key}.json`, see [Abilities with their numbers](ability-numbers.md) |
| `item`, `rune`, `augment` | the entry with that `id` in `cdragon/items`, `runes` or `augments`, see [Items, runes and augments with their numbers](item-numbers.md) |

## What is in it

- Everything a player can meet today. Items nobody can buy, old runes and augments that are switched off are left out.
- Each name once. Many items are in the game files once per mode; this file has the one of Summoner's Rift when there is one. All of them are in [`cdragon/items`](item-numbers.md#items).
- An ability that does something else in another form is there twice: Nidalee's `Q` is "Javelin Toss / Takedown" and "Takedown / Javelin Toss", each with its own picture.
- Champions come first, each followed by its abilities, then items, runes and augments.
