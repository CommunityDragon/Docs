---
title: Other games
description: Where the files of TFT, VALORANT, 2XKO and Legends of Runeterra are, and how their folders work.
order: 40
---

# Other games

Next to League, CommunityDragon publishes the files of four more games. Browse them on explore, and load them from static in your program:

| Game | Browse | Load | Page |
| --- | --- | --- | --- |
| Teamfight Tactics | [explore/tft](https://explore.communitydragon.org/tft/) | [static/tft](https://static.communitydragon.org/tft/) | [Teamfight Tactics](tft.md) |
| VALORANT | [explore/val](https://explore.communitydragon.org/val/) | [static/val](https://static.communitydragon.org/val/) | [VALORANT](valorant.md) |
| 2XKO | [explore/2xko](https://explore.communitydragon.org/2xko/) | [static/2xko](https://static.communitydragon.org/2xko/) | [2XKO](2xko.md) |
| Legends of Runeterra | [explore/lor](https://explore.communitydragon.org/lor/) | [static/lor](https://static.communitydragon.org/lor/) | [Legends of Runeterra](runeterra.md) |

The paths are the same on both. This address on explore

```text
https://explore.communitydragon.org/2xko/latest/lion/content/localization/game/en-us/game.json
```

is this one for your program:

```text
https://static.communitydragon.org/2xko/latest/lion/content/localization/game/en-us/game.json
```

## Versions

Every version has its own folder, named by the version number of that game. `latest` is the newest one.

| Game | First | Newest on 29 December 2026 | Folders |
| --- | --- | --- | --- |
| Teamfight Tactics | `18.1` | `19.2` | Numbers, `latest` and `pbe` |
| VALORANT | `01.07.00.0470745` | `13.11.00.6022148` | Numbers and `latest` |
| 2XKO | `0.5.1` | `1.3.3` | Numbers and `latest` |
| Legends of Runeterra | `0.7.0.33` | `7.11.16` | Numbers and `latest` |

These numbers have nothing to do with League patches. [`versions.json`](../getting-started/patches.md#know-when-a-new-version-is-ready) has the newest one and a list of all:

```js
const { games } = await (await fetch("https://static.communitydragon.org/versions.json")).json();
games.val.latest.version; // "13.11.00.6022148"
games.val.versions.map((entry) => entry.version);
```

## Every version has a file list

| File | What it holds |
| --- | --- |
| `cdragon/files.exported.txt` | Every path in the folder, one per line |
| `cdragon/export.json` | When the folder was made, how many files it has and of which types |

For example [`tft/latest/cdragon/export.json`](https://static.communitydragon.org/tft/latest/cdragon/export.json). The file list of a game can be tens of megabytes, so download it once and search in your own copy. [Bulk downloads](../getting-started/bulk-downloads.md) shows how.

## Files are converted

TFT's own client, VALORANT and 2XKO are made with Unreal Engine, and Legends of Runeterra with Unity. We turn their files into formats you can use directly:

| In the game | Here |
| --- | --- |
| Textures | `.png` |
| Text tables | `.json` |
| Sounds | `.ogg`, sometimes in a `.zip`. See [Sounds](../sounds.md) |

TFT also has [lists of its champions, traits, items and augments](tft-numbers.md) with all their numbers, Legends of Runeterra has them for [its cards and The Path of Champions](runeterra-cards.md) and for [guardians, boards and card backs](runeterra-collectibles.md), VALORANT for [its agents, skins, maps and everything players collect](valorant-agents.md) and for [seasons, passes and bundles](valorant-seasons.md), and 2XKO for [its fighters and the same](2xko-fighters.md). Everything else is pictures, texts and sounds in folders whose names follow a pattern. Each page explains the pattern of its game.
