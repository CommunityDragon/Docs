---
title: Patches, latest and pbe
description: What the patch folders are called, when they change, and which one to use.
order: 2
---

# Patches, latest and pbe

| Folder | What it holds | Changes |
| --- | --- | --- |
| [`16.24`](https://raw.communitydragon.org/16.24/) | One patch | Rarely. See [below](#can-a-numbered-folder-change) |
| [`latest`](https://raw.communitydragon.org/latest/) | The newest live patch | With every patch, about every two weeks |
| [`pbe`](https://raw.communitydragon.org/pbe/) | The test server of Riot | Often, sometimes daily |

League goes back to [`7.1`](https://raw.communitydragon.org/7.1/). Two folders are missing: `10.17` and `13.2`.

## Which one to use

- **A number** when the answer must stay the same: match history, saved builds, a wiki page about a patch, tests.
- **`latest`** when you always want the current game and can live with changes: a champion picker, a bot command.
- **`pbe`** only to show what may come. Things there can change or disappear.

A good middle way: read once which patch is the newest, then load everything from that numbered folder. All your files then belong together, and you can keep them for as long as you like. [`versions.json`](https://static.communitydragon.org/versions.json) says it for all games:

```js
const FILE = "https://static.communitydragon.org/versions.json";

const { games } = await (await fetch(FILE)).json();
const { version, url } = games.lol.latest; // "16.24", "https://raw.communitydragon.org/16.24/"
const items = `${url}plugins/rcp-be-lol-game-data/global/default/v1/items.json`;
```

Check again every few minutes or every hour, as you like. When the number changes, load the new files.

> [!WARNING]
> Do not work out the next folder yourself. After `16.24` comes `17.1` and not `16.25`, and a folder exists only once its files are ready. Until then it gives a 404 on raw, while the [short links on cdn](../cdn.md) give you `latest`.

## Know when a new version is ready

[`https://static.communitydragon.org/versions.json`](https://static.communitydragon.org/versions.json) says it for all games:

<!-- check https://static.communitydragon.org/versions.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `games` | object | An entry for each game: `lol`, `tft`, `val`, `2xko` and `lor` |

<!-- check https://static.communitydragon.org/versions.json games{} -->

| Field of a game | Type | Meaning |
| --- | --- | --- |
| `name` | string | The name of the game |
| `latest` | object | The live game, see the next table |
| `pbe` | object, null | The test server, with the same fields. `null` for games without one |
| `versions` | object[] | All versions with a folder, the one of the test server too, newest first: `version` (such as `16.24`) and `date` (the day its files came here, `null` when we do not know it) |

For League since `9.21`, `date` is mostly the day the patch came out. The patches before that were added later and have a day in 2019.

<!-- check https://static.communitydragon.org/versions.json games{}.latest -->

| Field of `latest` and `pbe` | Type | Meaning |
| --- | --- | --- |
| `version` | string | The version. For the live game it is also the name of its folder |
| `build` | string | Changes with every build, also when Riot fixes something within a patch. Only compare whether it is the same |
| `url` | string | The folder of the files |
| `ready` | string | When all files of this build were here, in UTC |
| `finished` | string, null | When the files in [`cdragon/`](../league/README.md) were made from this build. `null` until then, usually for less than an hour, and for games that have none |

In TypeScript, `versions.json` is `Versions`. [Types for your language](../types.md) has it for C#, Python, Go and others too.

If you would rather be told, follow a feed with any feed reader, Discord bot or automation tool. It gets an entry for each new version and each new build of the test server:

- [`versions.atom`](https://static.communitydragon.org/versions.atom) for all games
- [`versions/lol.atom`](https://static.communitydragon.org/versions/lol.atom), and the same with `tft`, `val`, `2xko` or `lor`

The files are at most two minutes behind.

## The names of a patch

| Where | Example | Folder |
| --- | --- | --- |
| Riot's patch notes | 26.24 | `16.24` |
| Data Dragon | `16.24.1` | `16.24` |
| `gameVersion` in the Riot API | `14.9.580.2108` | `14.9` |
| `content-metadata.json` | `16.24.8469498+…` | `16.24` |

Except for the patch notes, the first two numbers are the folder. Compare them as numbers and not as text: `16.10` is newer than `16.9`.

```python
def folder_for(version):
    major, minor = version.split(".")[:2]
    return f"{int(major)}.{int(minor)}"

def sort_key(folder):
    major, minor = folder.split(".")
    return int(major), int(minor)
```

To list all folders, read [`/json/`](https://raw.communitydragon.org/json/) and keep the names that are two numbers with a dot. `content-metadata.json` exists since 9.20.

## How an update works

1. Riot releases a new version.
2. CommunityDragon downloads it, unpacks it and converts the files.
3. The new folder appears, and `latest` moves to it.

This takes a while, so on patch day `latest` can still be the old patch when the game is already updated. Two small files say when we last looked for a new version of League:

- [`status.live.txt`](https://raw.communitydragon.org/status.live.txt) for live patches
- [`status.pbe.txt`](https://raw.communitydragon.org/status.pbe.txt) for `pbe`

They look like `2026-12-28T05:00:03Z done`.

## Can a numbered folder change?

The newest one can. When Riot fixes something within a patch, the folder is made again with the new files. Once the next patch is out, a folder stays as it is.

Browsers and our own servers keep files of numbered folders for up to a year, so after such a fix you may still get the older copy for a while. If you need to be sure to have the newest build, use `latest`.

So a missing file and an old file are two different things. When a new patch gives a 404, it is not ready: wait until [`versions.json`](#know-when-a-new-version-is-ready) names it, and for the files in `cdragon/` until `finished` has a time. When a file is there and has old contents, it is a [kept copy](caching.md#how-long-files-are-kept).

## Other games

TFT, VALORANT, 2XKO and Legends of Runeterra have their own version numbers. See [other games](../games/README.md#versions).
