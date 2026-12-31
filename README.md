---
title: CommunityDragon docs
description: How to use the game files CommunityDragon publishes, with addresses, field references and working examples.
order: 1
---

# CommunityDragon docs

CommunityDragon takes the files of Riot's games apart and puts them online: images, JSON data, sounds and text, for every patch. You need no key and no account. These pages explain where everything is and what the fields mean.

```bash
curl https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-summary.json
```

That is the list of League champions of the newest patch. [Getting started](getting-started/README.md) goes on from here in JavaScript, Python and C#.

## Find your page

| You want to… | Read |
| --- | --- |
| Know which address to use | [Which host for what](getting-started/hosts.md) |
| Stay on one patch, or follow the newest | [Patches, latest and pbe](getting-started/patches.md) |
| Know when a new version of a game is ready | [versions.json and feeds](getting-started/patches.md#know-when-a-new-version-is-ready) |
| Turn a path from a JSON file into a working link | [Asset paths](getting-started/asset-paths.md) |
| Show names in another language | [Languages](getting-started/locales.md) |
| Show a champion icon without reading any JSON first | [Short links on cdn](cdn.md) |
| Read League champions, skins, items or runes | [League data files](league/README.md) |
| Put names and icons next to Riot API match data | [Riot API fields](league/riot-api.md) |
| See what a patch of any of the games changed | [What changed in a patch](league/changes.md) |
| See which files and fields are new | [What is new](whats-new.md) |
| Move from Data Dragon | [Coming from Data Dragon](league/data-dragon.md) |
| Use TFT, VALORANT, 2XKO or Legends of Runeterra files | [Other games](games/README.md) |
| Read exact numbers of abilities, items, runes or augments | [Abilities](league/ability-numbers.md), [items, runes and augments](league/item-numbers.md) with their numbers, [the same for TFT](games/tft-numbers.md) |
| Read Runeterra's cards, or the champions, relics and powers of The Path of Champions | [Runeterra cards and The Path of Champions](games/runeterra-cards.md) |
| Read League's skins, chromas, skin lines, icons, emotes or wards | [Skins and everything players collect](league/collection.md) |
| Show a champion, skin, agent, gun or monster in 3D | [3D models](getting-started/3d-models.md) of all five games |
| Put a 3D view on your own page with one line of HTML | [3D views on your page](getting-started/embed.md) |
| Read VALORANT's agents, skins, maps or collectibles | [VALORANT agents, skins and collectibles](games/valorant-agents.md) |
| Name the ids in a VALORANT match, or come from valorant-api.com | [VALORANT match data](games/valorant-match-data.md) |
| Put the kills of a match on the minimap | [League](league/map-places.md), [VALORANT](games/valorant-match-data.md#kills-on-the-minimap) |
| Read 2XKO's fighters, moves (inputs and videos, no damage or frame data), skins or collectibles | [2XKO fighters and collectibles](games/2xko-fighters.md) |
| Work out numbers from the game files yourself | [Bin files](binfile.md) and [tooltips](league/tooltips.md) |
| Have types for TypeScript, C#, Python, Go or another language | [Types for your language](types.md) |
| Download many files | [Bulk downloads](getting-started/bulk-downloads.md) |
| Find out which file a picture is | [Find a picture](getting-started/find-a-picture.md) |
| Find a tool someone already wrote | [Tools](tools.md) |
| Let Claude, ChatGPT, Cursor or another AI assistant look things up | [AI assistants](assistants.md) |
| Let an AI tool read these pages | [llms.txt](https://www.communitydragon.org/llms.txt). Every page is also there as Markdown, with `.md` behind its address |

## The games

| Game | Where | Versions |
| --- | --- | --- |
| League of Legends | [raw.communitydragon.org](https://raw.communitydragon.org/) | Every patch since 7.1, `latest` and `pbe` |
| Teamfight Tactics | [data](games/tft.md), [client files on explore](https://explore.communitydragon.org/tft/) | Data with every League patch, client files since 18.1 |
| VALORANT | [explore.communitydragon.org/val](https://explore.communitydragon.org/val/) | Since 1.07 |
| 2XKO | [explore.communitydragon.org/2xko](https://explore.communitydragon.org/2xko/) | Since 0.5.1 |
| Legends of Runeterra | [explore.communitydragon.org/lor](https://explore.communitydragon.org/lor/) | Since 0.7.0 |

## Questions and mistakes

Ask on [Discord](https://discord.gg/rZQwuek), or start with the [FAQ](faq.md). Every page has a link to its source on [GitHub](https://github.com/CommunityDragon/Docs): if something is wrong or missing, open an issue or a pull request.

To change a page, edit its Markdown file and the file with the same name in `zh-CN/`, which holds the Chinese pages. Then run `python3 scripts/check.py`: it tests every link and compares the field tables with the live files. After a change in a field table, also run `python3 scripts/make_types.py`: it writes the [types](types.md) again.

When you report a broken file, include the full link, what you expected and what you got.

## Legal

CommunityDragon was created under Riot Games' ["Legal Jibber Jabber"](https://www.riotgames.com/en/legal) policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project.

The files are published so that developers can build things Riot does not offer data for. Do not use them for scripting, cheating or other harm.
