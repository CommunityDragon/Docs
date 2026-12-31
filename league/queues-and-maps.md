---
title: Queues and maps
description: Names for queue and map ids, and what the internal mode names mean.
order: 8
---

# Queues and maps

| File | What it holds |
| --- | --- |
| [`v1/queues.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/queues.json) | Every queue the client knows, 422 entries at 16.24 |
| [`v1/maps.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/maps.json) | The six maps |

## queues.json

<!-- check v1/queues.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | `queueId` in match data |
| `name` | string | Translated. Empty for 88 entries |
| `shortName` | string | Shorter name, such as "ARURF" |
| `description` | string | Mostly the name again |
| `detailedDescription` | string | Mostly empty |
| `gameSelectModeGroup` | string | `kSummonersRift`, `kARAM`, `kTeamfightTactics`, `kJade` or `kAlternativeLeagueGameModes` |
| `gameSelectCategory` | string | `kPvP`, `kVersusAI` or `kCustom` |
| `gameSelectPriority` | number | Position in the client |
| `pickMode` | string | How champions are picked, such as `TeamBuilderDraftPickStrategy`. Often empty |
| `viableChampionRoster` | number[] | Champion ids allowed in this queue |
| `isLimitedTimeQueue`, `isSkillTreeQueue`, `isBotHonoringAllowed`, `hidePlayerPosition` | boolean | Settings for the client |

There is no field for the map. In match data the map is in `mapId`.

The list has 410 different ids: `0` is there twelve times and `6105` twice. A table by id keeps the last one, which is fine.

> [!NOTE]
> Up to patch 14.12 `queues.json` was an object with the id as key. Since 14.13 it is a list. Code that reads old patches must handle both.

### The queues you meet most

| Id | Name |
| --- | --- |
| 400, 430 | Normal (draft, blind) |
| 420 | Ranked Solo/Duo |
| 440 | Ranked Flex |
| 450 | ARAM |
| 480 | Swiftplay |
| 490 | Quickplay |
| 700 | Clash |
| 720 | Clash (ARAM) |
| 870, 880, 890 | Bots: Intro, Beginner, Intermediate |
| 900 | AR Ultra Rapid Fire |
| 1020 | One For All |
| 1090, 1100, 1130, 1160 | TFT: Normal, Ranked, Hyper Roll, Double Up |
| 1400 | Ultimate Spellbook |
| 1700, 1710 | Arena |
| 2300 | Brawl |
| 2400 | ARAM: Mayhem |

A queue in this file is not always open. The file says what the client knows, not what you can play today.

## maps.json

<!-- check v1/maps.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | `mapId` in match data |
| `name` | string | Translated |
| `description` | string | Translated |
| `mapStringId` | string | Short code |

| Id | Name in the file | Code |
| --- | --- | --- |
| 0 | Common | |
| 11 | Summoner's Rift | `SR` |
| 12 | Random Map | `HA` |
| 22 | Teamfight Tactics | `TFT` |
| 30 | Arena | `TGR` |
| 453 | Classic Rift | `JD` |

Map 12 is the map of ARAM. It was called Howling Abyss until ARAM got more maps. Old maps are taken out of the file, so read old matches with [the folder of their patch](riot-api.md#use-the-patch-of-the-match).

The minimap of each map, its corners and what stands where are in [Places on the map](map-places.md).

## Code names

Riot uses internal names for modes in file names, in `gameModes` and in the Riot API's `gameMode`:

| Internal name | Mode |
| --- | --- |
| `CLASSIC` | Summoner's Rift, all normal and ranked queues |
| `cherry` | Arena |
| `kiwi` | ARAM: Mayhem |
| `jade` | Classic Rift |
| `strawberry` | Swarm |
| `ultbook` | Ultimate Spellbook |
| `kingporo` | Legend of the Poro King |

The case differs from file to file: `CHERRY`, `cherry`, `Kiwi`, `KIWI`. Compare without it.

The names of all modes in every language are in [`words`](item-numbers.md#names-of-the-modes) of our finished files.
