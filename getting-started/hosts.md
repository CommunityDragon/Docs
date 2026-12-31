---
title: Which host for what
description: The difference between raw, explore, cdn and static, and what each allows a browser to do.
order: 1
---

# Which host for what

| Address | What it is | Use it when |
| --- | --- | --- |
| [raw.communitydragon.org](https://raw.communitydragon.org/) | All League and TFT files, by patch | Your program loads files. This is the main address |
| [cdn.communitydragon.org](https://cdn.communitydragon.org/) | Short links to pictures and data of all games, and to League's champion voices | You know an id or a name and do not want to look up a path |
| [explore.communitydragon.org](https://explore.communitydragon.org/) | A website to browse and search the files of all games | You are looking for something |
| [static.communitydragon.org](https://static.communitydragon.org/) | Plain files of TFT, VALORANT, 2XKO and Legends of Runeterra | Your program loads files of those games |

## raw

```text
https://raw.communitydragon.org/latest/game/data/characters/ahri/ahri.bin.json
                                └patch┘└─ path of the file ─────────────────┘
```

Each patch is a folder. [Patches](patches.md) explains the names. Paths are in lower case.

When raw does not have a file at the address you ask for, it looks whether Riot moved it, and whether capitals or an ending such as `.tex` are the only thing wrong. If it finds the file, you get it, and the header `Content-Location` holds the right address. This keeps old apps working, and a path from a JSON file works [as it stands](asset-paths.md). For anything else, use the right address in new code: the search takes time, and it does not find everything.

## cdn

```text
https://cdn.communitydragon.org/latest/champion/103/square
```

cdn looks up the right file on raw or static and sends it, so a link keeps working when Riot moves a file. For the other games the link starts with the game, such as `https://cdn.communitydragon.org/val/latest/agent/gekko/square`. The [reference](../cdn.md) lists every link.

## explore

Open a folder, search by name, look at pictures, listen to sounds and read JSON in the browser. There is more:

| Page | What it does |
| --- | --- |
| [Search inside files](https://explore.communitydragon.org/lol/latest/?view=inside) | Finds a word in all JSON, text and script files of `latest` or `pbe`, for League and [for TFT](https://explore.communitydragon.org/tft/latest/?view=inside) |
| [Voice lines](https://explore.communitydragon.org/lol/latest/?view=sounds) | Plays the [voices and effects](../sounds.md#voices-and-effects-in-the-game) of every League champion and skin. Also for [VALORANT](https://explore.communitydragon.org/val/latest/?view=sounds), [2XKO](https://explore.communitydragon.org/2xko/latest/?view=sounds) and [TFT](https://explore.communitydragon.org/tft/latest/?view=sounds) |
| [3D viewer](https://explore.communitydragon.org/lol/latest/game/data/characters/ahri/?view=model) | Shows a League champion in 3D, with skins and animations, and saves the model as `.glb` |
| [TFT in 3D](https://explore.communitydragon.org/tft/latest/?view=models) | Shows TFT's champions, monsters, little legends and arenas in 3D, with their animations, and saves each as `.glb` |
| [TFT collection](https://explore.communitydragon.org/tft/latest/?view=collection) | Shows every Little Legend with its star levels, and all [arenas, booms, portals, emotes and profile icons](../games/tft-collectibles.md) of TFT |
| [3D maps](https://explore.communitydragon.org/lol/latest/game/data/maps/mapgeometry/map11/?view=map) | Flies over Summoner's Rift with every dragon's version, the Howling Abyss and all TFT arenas, and saves a map as `.glb`. Also for [VALORANT's maps](https://explore.communitydragon.org/val/latest/?view=map), which you can walk through too, and [2XKO's stages](https://explore.communitydragon.org/2xko/latest/?view=map) |
| [Team planner](https://explore.communitydragon.org/tft/latest/?view=tftplan) | Puts a TFT team together, with its traits |
| [Extensions](https://explore.communitydragon.org/lol/latest/?view=extensions) | Small additions you can switch on: the main colors of a picture, a folder as one sheet or as CSV, links in other forms, notes |

When you have found your file, take its address for your program: League files are on raw under the same path, without `lol/`, and files of other games are on static under the same path.

| explore | For your program |
| --- | --- |
| `explore.communitydragon.org/lol/latest/game/…` | `raw.communitydragon.org/latest/game/…` |
| `explore.communitydragon.org/val/latest/shootergame/…` | `static.communitydragon.org/val/latest/shootergame/…` |

## static

The same files as on explore, without the website around them. See [other games](../games/README.md).

## Folder listings as JSON

Put `/json` in front of a path to get the contents of a folder as data:

| Folder | Listing |
| --- | --- |
| `raw.communitydragon.org/latest/cdragon/` | [`raw.communitydragon.org/json/latest/cdragon/`](https://raw.communitydragon.org/json/latest/cdragon/) |
| `explore.communitydragon.org/lol/` | [`explore.communitydragon.org/json/lol/`](https://explore.communitydragon.org/json/lol/) |
| `static.communitydragon.org/tft/` | [`static.communitydragon.org/json/tft/`](https://static.communitydragon.org/json/tft/) |

```json
[
  { "name": "arena", "type": "directory", "mtime": "Wed, 09 Dec 2026 08:09:01 GMT" },
  { "name": "files.exported.txt", "type": "file", "mtime": "Wed, 16 Dec 2026 03:53:45 GMT", "size": 61072318 }
]
```

For more than a few folders, use the [file list](bulk-downloads.md) instead.

## Requests from a web page

A browser only lets a page read data from another address if that address allows it (CORS). All files on raw, cdn, explore and static do, and so do the `/json/` listings. A missing file answers with a 404 that your script can read. Pictures in `<img>` work from everywhere.

Do not send cookies (`credentials: "include"`): the browser blocks such a request.

## In China

Every address has a mirror for mainland China: change the ending `.org` to `.cn`, as in [`https://raw.communitydragon.cn/latest/`](https://raw.communitydragon.cn/latest/). The pages are in Chinese and the files are the same. Only cdn differs: without `?lang=`, its data and voices are in Chinese there.

## Is it down?

[uptime.communitydragon.org](https://uptime.communitydragon.org/) shows whether the services answer.
