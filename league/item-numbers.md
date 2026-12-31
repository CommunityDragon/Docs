---
title: Items, runes and augments with their numbers
description: Every item, rune and augment with finished texts, stats as numbers and the modes it is in, in 28 languages.
order: 2.6
---

# Items, runes and augments with their numbers

The same as [Abilities with their numbers](ability-numbers.md), for everything else that has a text:

```text
After using an Ability, your next Attack deals 200% base AD bonus physical damage On-Hit.
```

| File | What it holds |
| --- | --- |
| [`cdragon/items/{language}.json`](https://raw.communitydragon.org/latest/cdragon/items/en_us.json) | `{ "items": [ … ] }`: every item of every mode |
| [`cdragon/runes/{language}.json`](https://raw.communitydragon.org/latest/cdragon/runes/en_us.json) | `{ "runes": [ … ] }`: runes and stat shards |
| [`cdragon/augments/{language}.json`](https://raw.communitydragon.org/latest/cdragon/augments/en_us.json) | `{ "augments": [ … ] }`: augments of Arena and ARAM: Mayhem |

They exist for every patch since 11.1 and for `pbe`. The [languages](../getting-started/locales.md) are the same as elsewhere, and English is `en_us`. [Champions and items](https://explore.communitydragon.org/lol/latest/?view=numbers&show=items) on explore shows what is in them. To find one by its name, there is a [smaller file](names.md).

In TypeScript, they are `LeagueItemsFile`, `LeagueRunesFile` and `LeagueAugmentsFile`. [Types for your language](../types.md) has them for C#, Python, Go and others too.

```js
const base = "https://raw.communitydragon.org/latest/";
const { items } = await (await fetch(base + "cdragon/items/en_us.json")).json();

const rift = items.filter((item) => item.playedIn.includes("CLASSIC") && item.inStore);
const trinity = items.find((item) => item.id === 3078);

trinity.stats;       // { abilityHaste: 15, attackDamage: 36, attackSpeed: 0.3, health: 333 }
trinity.description; // "Spellblade (1.5s)\nAfter using an Ability, …"
```

`inStore` means that the shop offers it, and not that gold is enough. Celestial Opposition has `price: 0` and is made `from` Bounty of Worlds (3867), which the shop does not sell: World Atlas turns into it during a match. The other four support items are the same.

For only one of them there is a [short link](../cdn.md): [`/latest/item/3078/numbers`](https://cdn.communitydragon.org/latest/item/3078/numbers), and the same with `perk/{id}` and `augment/{id}`. Ids and names both work, and `?lang=de_de` gives another language.

## Texts and numbers

Items, runes and augments all have these fields:

| Field | Meaning |
| --- | --- |
| `description` | The text with its numbers. Empty for items that only give stats |
| `summary` | A few words without numbers, such as "Anti-Tank" |
| `details` | The extra lines the game shows while you hold Shift. Only items have them |
| `markup` | `description` with the game's own tags, for colours, and a tag around [every number](ability-numbers.md#numbers-inside-a-text) |
| `values`, `formulas` | The numbers behind the text, as [for an ability](ability-numbers.md#formulas) |
| `modes` | What is different in a mode: the `values` and `formulas` that change there, and a `description` and `markup` when the text changes |
| `live` | Placeholders only the running game can fill. They are still in the text, as `@f1@` |

Many items do less for ranged champions. The text has both numbers: `Attacks deal 40% AD (ranged: 20% AD) physical damage`.

## Names of the modes

`words` at the top of the items, the augments and [the champions](ability-numbers.md) says what the client calls the modes in `playedIn` and `modes`, in the language of the file:

```js
const { items, words } = await (await fetch(base + "cdragon/items/en_us.json")).json();
words.find(({ kind, id }) => kind === "mode" && id === "CHERRY").name; // "Arena"
```

<!-- check cdragon/items/en_us.json words[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | The kind of word: `mode` |
| `id` | string | The word in the lists, such as `CHERRY` |
| `name` | string | Translated. Empty for a mode that the client shows without a name or by the name of another mode, such as `KIWI` as ARAM |

They are in the order of the client's maps, and modes that come and go are after the others. The files of older patches may not have `words` yet.

## Items

<!-- check cdragon/items/en_us.json items[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The same as in [`v1/items.json`](items.md) and in match data |
| `name` | string | Translated |
| `icon` | string | Path of the picture in the patch folder |
| `summary` | string, optional | Translated |
| `price` | number | Cost of the last step, the combine cost |
| `priceTotal` | number | Total gold, parts included |
| `sell` | number, optional | The gold you get back. Left out for items the shop does not take |
| `limits` | object[], optional | Items that do not go together, see [below](#items-that-do-not-go-together) |
| `tier` | string, optional | `starter`, `basic`, `epic`, `legendary`, `mythic`, `prismatic` or `anvil` |
| `boots`, `consumable`, `trinket` | boolean, optional | Only there when it is `true` |
| `requires` | string, optional | The only champion that can buy it, by its internal name |
| `from` | number[] | Ids of the parts |
| `to` | number[] | Ids of what it builds into |
| `categories` | string[] | `Health`, `SpellDamage`, `Boots`… |
| `inStore` | boolean | Can be bought in at least one mode |
| `playedIn` | string[] | The modes that have the item: `CLASSIC` (Summoner's Rift), `SWIFTPLAY`, `ARAM`, `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `JADE` (Classic Rift) and [others](queues-and-maps.md#code-names). Empty for items that are in the files and in no mode |
| `stats` | object | What the item gives, see below |
| `description` | string | See [above](#texts-and-numbers), as for the next ones |
| `details`, `markup` | string, optional | |
| `live` | string[], optional | |
| `values`, `formulas`, `modes` | object, optional | |

`stats` has only what the item gives:

<!-- check cdragon/items/en_us.json items[].stats -->

| Stat | Good to know |
| --- | --- |
| `health`, `mana`, `attackDamage`, `abilityPower`, `armor`, `magicResist`, `abilityHaste`, `lethality`, `magicPenetration`, `armorPenetration`, `moveSpeed`, `attackRange` | As the game shows it |
| `attackSpeed`, `critChance`, `critDamage`, `lifeSteal`, `omnivamp`, `tenacity`, `slowResist`, `healAndShieldPower` | `0.3` is 30% |
| `moveSpeedPercent`, `armorPenetrationPercent`, `magicPenetrationPercent` | `0.3` is 30%. The flat stat has the name without `Percent` |
| `totalAttackSpeedPercent` | `0.15` makes attack speed from all sources 15% higher |
| `baseHealthRegenPercent`, `baseManaRegenPercent` | `1` is "100% Base Health Regen" |
| `healthRegen`, `manaRegen` | Per **second** |
| `cooldown` | Only a few internal entries have it |

### Items that do not go together

An item can be in one or more groups, and a player can only own so many items of a group. Trinity Force and Lich Bane are both in `Spellblade`, with `most: 1`: whoever has one cannot buy the other.

<!-- check cdragon/items/en_us.json items[].limits[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `group` | string | The group's name in the game files. The same for all items in it |
| `most` | number | How many items of the group fit in one inventory |

A legendary item is mostly in a group of its own (`Item3157`), which is why nobody can own it twice.

## Runes

<!-- check cdragon/runes/en_us.json runes[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The same as in [`v1/perks.json`](runes.md) and in match data |
| `name` | string | Translated |
| `icon` | string | Path of the picture in the patch folder |
| `tree` | number, optional | Id of its tree |
| `treeName` | string, optional | Translated |
| `row` | string, optional | `keystone`, `1`, `2`, `3`, or `shard` for a stat shard. Runes without a row are old ones and internal entries |
| `summary` | string, optional | Translated |
| `description` | string | See [above](#texts-and-numbers), as for the next ones |
| `markup` | string, optional | |
| `live` | string[], optional | |
| `values`, `formulas`, `modes` | object, optional | |

## Augments

<!-- check cdragon/augments/en_us.json augments[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The value in match data |
| `alias` | string | Internal name, the same in every language |
| `name` | string | Translated |
| `rarity` | string | `silver`, `gold`, `prismatic` or `eventchoice` |
| `icon`, `iconLarge` | string | Paths of the pictures. They are white on a transparent background |
| `tags` | string[] | `damage`, `utility`, `resilience`, `speed`… |
| `playedIn` | string[] | `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `KIWI_JADE` (Mayhem with the items of Classic Rift) |
| `levels` | number | How often you can upgrade it, counted from 1 |
| `summary` | string, optional | Translated |
| `description` | string | See [above](#texts-and-numbers), as for the next ones |
| `markup` | string, optional | |
| `live` | string[], optional | |
| `values`, `formulas`, `modes` | object, optional | |

An augment with several levels has a number for each: Typhoon's bolt deals `20/50% damage`. Augments that Riot has switched off are not in the file. The first ones came with Arena in 13.14, and before that the list is empty.

Some augments of Mayhem change one ability of your champion. The game picks which one, so the text says `@SpellName@`.
