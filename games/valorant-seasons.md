---
title: VALORANT seasons, passes and bundles
description: The dates of every act, the rewards of every battle pass, the bundles of the shop, and the events and missions of VALORANT, in 18 languages.
order: 2.6
---

# VALORANT seasons, passes and bundles

These files say when an act starts and ends, what a battle pass gives, and which bundles, events and missions there are. They work like the files with [agents, skins and collectibles](valorant-agents.md): one for each language, with `id`, `uuid`, `name` and `asset`, and paths of pictures.

| File in [`val/latest/`](https://explore.communitydragon.org/val/latest/) | What it holds |
| --- | --- |
| [`cdragon/seasons/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/seasons/en_us.json) | Every season and act since the closed beta, with its dates |
| [`cdragon/passes/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/passes/en_us.json) | Battle passes, event passes and the gear of the agents, with all rewards |
| [`cdragon/bundles/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/bundles/en_us.json) | The bundles of the shop with their pictures and texts |
| [`cdragon/events/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/events/en_us.json) | Events with their dates |
| [`cdragon/missions/{language}.json`](https://static.communitydragon.org/val/latest/cdragon/missions/en_us.json) | Daily, weekly and other missions |

What a skin or a bundle costs and which skins are in a bundle is not in them. Only the game's servers know that.

> [!NOTE]
> The files are new since 30 December 2026. The newest versions of the game got them first, and the older ones follow one after another.

## Seasons and acts

Which act is it today?

```js
const url = "https://static.communitydragon.org/val/latest/cdragon/seasons/en_us.json";
const { seasons } = await (await fetch(url)).json();

const now = new Date();
const act = seasons.find(({ type, start, end }) =>
  type === "act" && new Date(start) <= now && now < new Date(end));
const season = seasons.find(({ id }) => id === act.parent);

`${season.name}, ${act.name}`; // "V26, ACT VI" on 30 December 2026
new Date(act.end);             // when it ends
```

<!-- check https://static.communitydragon.org/val/latest/cdragon/seasons/en_us.json seasons[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `asset` | string | |
| `uuid` | string | `seasonId` in a match and `actId` in the Riot API |
| `name` | string | Of an act only "ACT VI". The season is in `parent` |
| `title` | string | "V26 // ACT VI". Empty for the acts before Episode 8, Act III |
| `type` | string | `act`, or `episode` for the season it is in. Since 2025 a year has two of them with the same name. `era` is a whole year |
| `parent` | string, null | The `id` of the season an act belongs to |
| `order` | number | Which one of its `type` it is |
| `start`, `end` | string | In UTC: `2026-10-14T00:00:00Z` |
| `ranked` | object, null | The ranked part, see the next table. Only acts and the closed beta have one |

The list goes further than today: the acts of 2027 are in it already. Riot can still change them.

<!-- check https://static.communitydragon.org/val/latest/cdragon/seasons/en_us.json seasons[].ranked -->

| Field in `ranked` | Type | Meaning |
| --- | --- | --- |
| `uuid` | string | An id of its own |
| `start`, `end` | string | |
| `table` | string | Which ranks there were. Every act since June 2022 has `episode5`, the one in [`ranks`](valorant-agents.md#ranks) |
| `borders` | object[] | The borders of the act rank badge: `level`, `wins`, `uuid` and `picture`. You need 9, 25, 50, 75 and 100 wins |

## Passes

A battle pass has chapters, and every chapter has levels with one reward each:

```js
const url = "https://static.communitydragon.org/val/latest/cdragon/passes/en_us.json";
const { passes } = await (await fetch(url)).json();

const pass = passes.find(({ of }) => of?.id === "season_episodev26-2_act6"); // the id of an act
pass.name; // "Season 2026 // Act VI"
const rewards = pass.chapters.flatMap(({ levels }) => levels.map(({ reward }) => reward));
rewards.length;  // 55
rewards[0].name; // "Solarium Bandit"
```

<!-- check https://static.communitydragon.org/val/latest/cdragon/passes/en_us.json passes[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `uuid`, `name`, `asset` | string | |
| `type` | string | `battlepass`, `event`, `agent` for the gear of an agent, or `newplayer` |
| `of` | object, null | What it belongs to: `kind` is the file (`seasons`, `events` or `agents`) and `id` the entry in it |
| `price` | number, null | VALORANT Points for the battle pass. The others are free |
| `picture` | string, null | Only few have one |
| `chapters` | object[] | See the next table |

<!-- check https://static.communitydragon.org/val/latest/cdragon/passes/en_us.json passes[].chapters[] -->

| Field of a chapter | Type | Meaning |
| --- | --- | --- |
| `isEpilogue` | boolean | The chapter after the last one |
| `levels` | object[] | See the next table |
| `rewards` | object[] | What everybody gets at the end of the chapter, without buying the pass |

<!-- check https://static.communitydragon.org/val/latest/cdragon/passes/en_us.json passes[].chapters[].levels[] -->

| Field of a level | Type | Meaning |
| --- | --- | --- |
| `xp` | number | How much XP this level needs |
| `prices` | object | What it costs to buy the level: `valorant_points` and `kingdom_credits`, `null` where you cannot pay with them |
| `reward` | object | See the next table |

<!-- check https://static.communitydragon.org/val/latest/cdragon/passes/en_us.json passes[].chapters[].levels[].reward -->

| Field of a reward | Type | Meaning |
| --- | --- | --- |
| `kind` | string | The file: `skins`, `buddies`, `cards`, `sprays`, `titles`, `flex` or `currencies` |
| `id` | string | The entry in that file. In `rewards` of a chapter it is `null` for "Default Title" and "Random Title", which are in none of our lists |
| `uuid` | string | What the player gets. For a skin, gun buddy or spray this is a level of it |
| `name` | string | Translated |
| `picture` | string, null | Titles have none, and one spray |
| `amount` | number, null | How many. `null` for most of the Radianite Points: it is the usual amount then, and the files do not say how much that is |
| `isFree` | boolean | Everybody gets it, without buying the pass |

## Bundles

<!-- check https://static.communitydragon.org/val/latest/cdragon/bundles/en_us.json bundles[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `uuid`, `name`, `asset` | string | |
| `description`, `subtitle`, `details`, `promotion` | string | Texts of the shop. All but the first are often empty |
| `picture`, `featured` | string | The bundle in the shop, and at the front of the shop |
| `banner` | string, null | The wide picture of the home screen |
| `logo` | string, null | The team, for bundles of a team |

## Events

<!-- check https://static.communitydragon.org/val/latest/cdragon/events/en_us.json events[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `uuid`, `name`, `asset` | string | |
| `shortName` | string | "Champions 2026" for "Champions 2026: Shanghai" |
| `start`, `end` | string | In UTC |

The pass of an event is in [`passes`](#passes): look for the `id` of the event in `of`. One event, `event_2025lny`, has no name in the game.

## Missions

There are three weekly missions each week, and explore shows [the weeks of an act](https://explore.communitydragon.org/val/latest/?view=agents&show=missions). Missions with the same `start` belong to the same week. Their `end` is the end of the act.

<!-- check https://static.communitydragon.org/val/latest/cdragon/missions/en_us.json missions[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `uuid`, `asset` | string | |
| `name` | string | "Use Your Abilities". Many missions have the same name |
| `type` | string, null | `daily`, `weekly`, `beginner`, `tutorial` or `newplayer` |
| `xp` | number, null | What it gives. `null` where the game does not say it |
| `start`, `end` | string, null | Weekly missions have dates, daily ones do not |
| `goals` | object[] | What to do: `id`, `uuid` and `amount`, such as `abilityusageobjective` 200 times. |
| `tags` | string[] | Mostly empty |

## Older versions

`latest` has every season since the closed beta and every battle pass, so most tools need no other version. The file of an older version has what the game knew at that time. Pictures are there since `11.02`: before that, these fields are `null`.

In TypeScript, the files are `ValorantSeasonsFile`, `ValorantPassesFile` and so on. [Types for your language](../types.md) has them for C#, Python, Go and others too.
