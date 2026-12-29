---
title: Tools
description: Programs and libraries to download, unpack, read and look things up, from CommunityDragon and from others.
order: 70
---

# Tools

## From CommunityDragon

| Tool | What it does |
| --- | --- |
| [explore](https://explore.communitydragon.org/) | Browse and search the files of all games in your browser, listen to voice lines and look at champions and maps [in 3D](getting-started/hosts.md#explore) |
| [CDTB](https://github.com/CommunityDragon/CDTB) | Python toolbox and command line: downloads Riot's games, unpacks WAD archives, reads bin files and text tables |
| [cdragon-rs](https://github.com/CommunityDragon/cdragon-rs) | Much of the same as Rust libraries and commands |
| [Bin viewer](https://raw.communitydragon.org/binviewer/) | Browse the [bin files](binfile.md) of `pbe` in your browser |
| [Types](types.md) | The fields of our finished files for TypeScript, and as schemas for C#, Python, Go and others |
| [Data](https://github.com/CommunityDragon/Data) | The lists of [known names](hashes.md) |
| [awesome-league](https://github.com/CommunityDragon/awesome-league) | List of apps that work with the League client and the in-game API |

### Unpack your own game files

If you need something we do not publish, take it from your own copy of League. CDTB needs Python 3:

```bash
pip3 install cdtb
cdtb fetch-hashes
cdtb wad-list "C:/Riot Games/League of Legends/Game/DATA/FINAL/Champions/Aatrox.wad.client"
cdtb wad-extract "C:/Riot Games/League of Legends/Game/DATA/FINAL/Champions/Aatrox.wad.client"
```

`fetch-hashes` downloads the known names, so that the files get their real paths. Run it again after a patch.

## From the community

These are made by other people. Ask their authors when you have a question about one.

| Tool | What it does |
| --- | --- |
| [cd-dd](https://github.com/Hi-Ray/cd-dd) | Downloads a folder of raw with everything in it |
| [snip-snip](https://github.com/BlossomiShymae/snip-snip) | The same, a different program |
| [LeagueToolkit](https://github.com/LeagueToolkit/LeagueToolkit) | C# library for League's file formats: WAD, bin, models, animations |
| [cslol-manager](https://github.com/LeagueToolkit/cslol-manager) | Shows custom skins in your own game |
| [bnk-extract](https://github.com/Morilli/bnk-extract) | Takes sounds out of `.bnk` and `.wpk` files |
| [vgmstream](https://github.com/vgmstream/vgmstream) | Plays and converts sound formats of games, `.wem` and `.binka` among them |
| [valorant-api.com](https://valorant-api.com/) | JSON lists of VALORANT agents, maps, weapons and skins |

## Riot's own

| Service | What it is for |
| --- | --- |
| [Riot Developer Portal](https://developer.riotgames.com/) | Keys and reference for the API: players, matches, ranks |
| [Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon) | Riot's pictures and data. See [Coming from Data Dragon](league/data-dragon.md) |

Have you made something with our files that others can use? Add it to `tools.md` in the [Docs repository](https://github.com/CommunityDragon/Docs) with a pull request.
