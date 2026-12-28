---
title: Summoner spells
description: Flash, Ignite and the others, with their ids, cooldowns and icons.
order: 6
---

# Summoner spells

[`v1/summoner-spells.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-spells.json) is a list with 39 entries at 16.24.

<!-- check v1/summoner-spells.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The same as `summoner1Id` and `summoner2Id` in match data |
| `name` | string | Translated |
| `description` | string | Translated. Rarely has numbers |
| `cooldown` | number | Seconds |
| `summonerLevel` | number | Level a player needs |
| `gameModes` | string[] | Modes it can be used in, such as `CLASSIC`, `ARAM`, `CHERRY` |
| `iconPath` | string | [Asset path](../getting-started/asset-paths.md) of the icon |

## The spells of Summoner's Rift and ARAM

| Id | Name | Cooldown at 16.24 |
| --- | --- | --- |
| 1 | Cleanse | 240 |
| 3 | Exhaust | 240 |
| 4 | Flash | 300 |
| 6 | Ghost | 240 |
| 7 | Heal | 240 |
| 11 | Smite | 15 |
| 12 | Teleport | 300 |
| 13 | Clarity (ARAM) | 240 |
| 14 | Ignite | 180 |
| 21 | Barrier | 180 |
| 32 | Mark (ARAM) | 80 |

## Things to know

- Names repeat. Modes have their own copies: Arena's Flash is `2202`, and Classic Rift has a whole set from `71` to `777`. Filter on `gameModes`:

  ```js
  const url = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-spells.json";
  const spells = await (await fetch(url)).json();
  const rift = spells.filter((spell) => spell.gameModes.includes("CLASSIC"));
  ```

- The upgraded forms of Smite share the id `4294967295`, which means "none". Skip them when you make a table by id.
- `gameModes` uses Riot's internal names. [Queues and maps](queues-and-maps.md#code-names) translates the odd ones.
- With only an id or a name you can use a short link: `https://cdn.communitydragon.org/latest/summoner-spell/flash`. See [short links on cdn](../cdn.md#summoner-spells).
