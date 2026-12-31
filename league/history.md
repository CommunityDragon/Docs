---
title: The history of a champion or an item
description: What a champion, item, rune or augment was in every patch since 11.1, in one small file each.
order: 2.8
---

# The history of a champion or an item

When did Ahri's Q get weaker, and what did it do before? For every champion, item, rune and augment there is one file with everything it has been since 11.1 of January 2021:

| File | What it holds |
| --- | --- |
| [`latest/cdragon/history/champions/{language}/{alias}.json`](https://raw.communitydragon.org/latest/cdragon/history/champions/en_us/ahri.json) | A champion. The alias is in lower case |
| [`latest/cdragon/history/items/{language}/{id}.json`](https://raw.communitydragon.org/latest/cdragon/history/items/en_us/3078.json) | An item |
| `latest/cdragon/history/runes/{language}/{id}.json` | A rune |
| `latest/cdragon/history/augments/{language}/{id}.json` | An augment |

> [!TIP]
> On explore, [Champions and items](https://explore.communitydragon.org/lol/latest/?view=numbers&champion=ahri) has "History" under each ability, item, rune and augment, and a [History page](https://explore.communitydragon.org/lol/latest/?view=numbers&champion=ahri&show=history) for each of them, with a chart of every number. Both are made with these files.

They are only in `latest`, and they are made again after each patch. The [languages](../getting-started/locales.md) are the same as elsewhere, and English is `en_us`.

In TypeScript, they are `LeagueChampionHistory`, `LeagueItemHistory`, `LeagueRuneHistory` and `LeagueAugmentHistory`. [Types for your language](../types.md) has them for C#, Python, Go and others too.

```js
const base = "https://raw.communitydragon.org/latest/cdragon/history/";
const { versions } = await (await fetch(base + "champions/en_us/ahri.json")).json();

for (const { patch, data } of versions) {
  const orb = data?.abilities.find(({ slot }) => slot === "Q");
  console.log(patch, orb?.cooldown, orb?.description);
}
```

## Fields

<!-- check cdragon/history/champions/en_us/ahri.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `first` | string | The oldest patch there is anything of in this language |
| `versions` | object[] | One for each patch that changed something, the newest first |

<!-- check cdragon/history/augments/en_us/338.json versions[] -->

| Field of a version | Type | Meaning |
| --- | --- | --- |
| `patch` | string | The first patch with these numbers and texts. They stay until the next entry above |
| `data` | object, null | What it was. `null` when the patch did not have it, for example an item that was taken out |

A patch that is not in the list changed nothing. When the last entry has another patch than `first`, that is the patch the thing came with.

## What `data` has

The fields are those of [Abilities with their numbers](ability-numbers.md) and [Items, runes and augments with their numbers](item-numbers.md), without pictures and without what no player notices:

| Kind | Fields |
| --- | --- |
| Champion | `name`, `stats`, `abilities` and `attack` |
| Ability | `slot`, `spell`, `name`, `ranks`, `cooldown`, `cost`, `costText`, `charges`, `recharge`, `range`, `castRange`, `displayRange`, `castTime`, `channel`, `missiles`, `description`, `details` and `shapes` |
| Item | `name`, `price`, `priceTotal`, `parts`, `inStore`, `stats`, `description` and `details` |
| Rune | `name`, `description` and `details` |
| Augment | `name`, `rarity`, `description` and `details` |

One field is only here:

<!-- check cdragon/history/items/en_us/3078.json versions[].data -->

| Field of an item | Type | Meaning |
| --- | --- | --- |
| `parts` | string[], optional | The names of the items it was made of, because an old recipe can have items that are gone |

## Good to know

- The texts are the game's own, so a patch that only words something differently is an entry too.
- Riot has rebuilt many texts and numbers over the years without changing what they do. Compare the numbers before you call it a nerf.
- Numbers of game modes are not in the histories. For those, compare the files of two patches.
- For all files that a patch changed, and not only these, see [What changed in a patch](changes.md).
