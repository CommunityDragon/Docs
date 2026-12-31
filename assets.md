---
title: Where to find pictures and other files
description: Direct links to the folders people ask for most, from splash arts and rank emblems to cursors, and a list of what is not there.
order: 60
---

# Where to find pictures and other files

A lot of assets are available in client and game files. This page lists the folders people ask for most. All of them are on `latest`; put a patch number in its place for an older version.

Riot moves files now and then. In a program, take the path from a JSON file where you can. [Asset paths](getting-started/asset-paths.md) explains how.

> [!TIP]
> Not in the list? Search on [explore](https://explore.communitydragon.org/lol/latest/), or in the [list of all files](https://raw.communitydragon.org/latest/cdragon/files.exported.txt) of a patch. To download a whole folder, see [Bulk downloads](getting-started/bulk-downloads.md).

## Find a picture

Have an icon or a piece of a screenshot? Send just that part as the body of a request to explore. Use PNG, JPEG, WebP, AVIF or GIF, up to 4 MB and 40 million pixels. The picture is used only for this request.

```sh
curl --data-binary @icon.png 'https://explore.communitydragon.org/find?game=lol&limit=5'
```

You can also describe what you remember in your language.

```sh
curl -G --data-urlencode 'q=blue sword with wings' 'https://explore.communitydragon.org/find'
```

To find similar pictures, pass `like` in place of `q`, for example `like=lol/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/103.png`.

By default you get up to 10 results across the newest versions. Set `limit` to 1 through 50 or narrow the search with `game` (`lol`, `tft`, `val`, `2xko` or `lor`).

Each entry in `found` gives the `game`, `version`, `path`, `width` and `height`. Open `https://explore.communitydragon.org/{game}/{version}/{path}` to see the file. Other paths for the same picture are in `same`. The same picture in other sizes or formats is in `copies`, and the largest one comes first. An answer to `like` also describes the picture you asked about, in `asked`. For an upload, a `match` of 0.88 or more usually means you found the file. Lower scores and searches in words suggest pictures that look similar.

## Short links for the common pictures

If your code builds a path from an id or a name, use a [short link on cdn](cdn.md) in its place. It takes the ids and words of [match data](league/riot-api.md#short-links-for-every-field), and it still works when Riot moves the file.

| Instead of a path with | Use `https://cdn.communitydragon.org/{patch}/` and |
| --- | --- |
| `champion-icons` | [`champion/103/square`](https://cdn.communitydragon.org/latest/champion/103/square). The id, the name or the alias: `62`, `wukong` or `MonkeyKing` |
| `champion-splashes` | [`champion/ahri/splash-art/centered`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art/centered): splash art, centred on the champion |
| `hud/icons2d` | [`champion/ahri/ability-icon/q`](https://cdn.communitydragon.org/latest/champion/ahri/ability-icon/q): ability icon |
| `items/icons2d` | [`item/3089`](https://cdn.communitydragon.org/latest/item/3089) |
| `perk-images` | [`perk/8112`](https://cdn.communitydragon.org/latest/perk/8112). Stat shards are [`stat-mod/5008`](https://cdn.communitydragon.org/latest/stat-mod/5008) |
| `ranked-emblem` | [`rank/gold`](https://cdn.communitydragon.org/latest/rank/gold) |
| `ranked-mini-crests` | [`rank/gold/crest`](https://cdn.communitydragon.org/latest/rank/gold/crest): the small one, SVG |
| `position-selector` | [`position/jungle`](https://cdn.communitydragon.org/latest/position/jungle): a lane, SVG |
| `roleicon` | [`class/mage`](https://cdn.communitydragon.org/latest/class/mage): what a champion is, such as mage or tank |
| `ux/minimap/icons` | [`objective/FIRE_DRAGON`](https://cdn.communitydragon.org/latest/objective/FIRE_DRAGON): dragons, Baron, towers and camps, by their name in match data. [Where they stand](league/map-places.md) |

## Client paths

Most paths of the client have the form `plugins/{plugin}/{region}/{language}/…`:

- `{plugin}` is the part of the client. `rcp-be-lol-game-data` holds the shared data and pictures, and the plugins with `fe` in their name hold the interface.
- `{region}` is a region such as `euw`, or `global`.
- `{language}` is a [language](getting-started/locales.md) such as `de_de`, or `default`.

The client first looks for a file made for its own region and language, and then in `global/default`. Riot uses this for translations, and to show other pictures in some countries.

## Champions and skins

| What | Where |
| --- | --- |
| Square icons | [`v1/champion-icons/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/) |
| Splash arts and tiles of every skin | [`assets/characters/{name}/skins/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/akali/skins/). The exact paths are in [`v1/skins.json`](league/skins.md) |
| Loading screen pictures | The same folder, or [`game/assets/characters/{name}/skins/`](https://raw.communitydragon.org/latest/game/assets/characters/lux/skins/) |
| Loading screen borders of limited skins | In the folder of the skin, such as [`rivenloadscreen_16_le.jpg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/riven/skins/skin16/rivenloadscreen_16_le.jpg) |
| Round and square portraits of the game | [`game/assets/characters/{name}/hud/`](https://raw.communitydragon.org/latest/game/assets/characters/lux/hud/) |
| Ability icons, all forms | [`game/assets/characters/{name}/hud/icons2d/`](https://raw.communitydragon.org/latest/game/assets/characters/khazix/hud/icons2d/) |
| Profile backgrounds of ultimate skins, still and moving | [`v1/summoner-backdrops/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-backdrops/) |
| Chroma pictures | `chromaPath` in [`v1/skins.json`](league/skins.md) |
| 3D models | [`cdragon/models/{skin id}.glb`](league/models.md), one file with textures and animations. The game's own files are in [`game/assets/characters/{name}/skins/`](https://raw.communitydragon.org/latest/game/assets/characters/lux/skins/): `.skn`, an `.obj` of each model, and since 16.24 the skeleton (`.skl`) and animations (`.anm`). The [3D viewer](https://explore.communitydragon.org/lol/latest/game/data/characters/lux/?view=model) shows them and saves a `.glb`. [Models and effects](league/effects.md) explains the files |
| Voice lines and effects | [Sounds](sounds.md#league-of-legends) |
| Ability videos | Put `https://d28xe8vt774jo5.cloudfront.net/` in front of `abilityVideoPath` from the [champion file](league/champions.md): [Ahri's Q](https://d28xe8vt774jo5.cloudfront.net/champion-abilities/0103/ability_0103_Q1.webm). This is Riot's own server |

## Items, runes and icons

| What | Where |
| --- | --- |
| Item icons | [`assets/items/icons2d/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/items/icons2d/) |
| Rune icons | [`v1/perk-images/styles/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/perk-images/styles/) |
| Stat shards | [`v1/perk-images/statmods/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/perk-images/statmods/) |
| Summoner icons | [`v1/profile-icons/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/profile-icons/) |
| Buffs, debuffs and summoner spells | [`game/data/spells/icons2d/`](https://raw.communitydragon.org/latest/game/data/spells/icons2d/) |
| Position and lane icons: top, jungle and so on | [PNG](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-clash/global/default/assets/images/position-selector/positions/), [SVG](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/svg/), both in several colours |
| Gold, minions and other match history icons | [`rcp-fe-lol-match-history`](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-match-history/global/default/), such as [gold](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-match-history/global/default/icon_gold.png) and [minions](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-match-history/global/default/icon_minions.png) |

## Ranks, mastery and challenges

| What | Where |
| --- | --- |
| Rank emblems | [`images/ranked-emblem/`](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-emblem/), such as [emerald](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-emblem/emblem-emerald.png) |
| Small rank icons | [`images/ranked-mini-crests/`](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-mini-crests/), PNG and SVG |
| Rank crests around a portrait | [`game/assets/loadouts/regalia/crests/ranked/`](https://raw.communitydragon.org/latest/game/assets/loadouts/regalia/crests/ranked/) |
| Videos of a promotion | [`videos/`](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/videos/) |
| Borders by summoner level | [`images/uikit/themed-borders/`](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/uikit/themed-borders/) |
| Champion mastery | [`game/assets/ux/mastery/legendarychampionmastery/`](https://raw.communitydragon.org/latest/game/assets/ux/mastery/legendarychampionmastery/) |
| Challenges | [`images/challenges-shared/`](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/challenges-shared/). Tokens are described in [Other cosmetics](league/cosmetics.md#challenges) |

## Other League files

| What | Where |
| --- | --- |
| Ward skins | [`wardskinimages/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/content/src/leagueclient/wardskinimages/) |
| Emotes | [`assets/loadouts/summoneremotes/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/loadouts/summoneremotes/) |
| Banner flags | [`assets/loadouts/summonerbanners/flags/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/loadouts/summonerbanners/flags/) |
| Loot | [Icons of the loot page](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-loot/global/default/assets/loot_item_icons/), [orbs, chests and more](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/loot/) |
| Missions | [`assets/missions/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/missions/) |
| Game modes: icons and lobby pictures | [`gamemodeassets/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/content/src/leagueclient/gamemodeassets/) |
| Loading screen backgrounds | [`game/assets/ux/loadingscreen/`](https://raw.communitydragon.org/latest/game/assets/ux/loadingscreen/) |
| Announcements in the game | [`game/assets/ux/announcements/`](https://raw.communitydragon.org/latest/game/assets/ux/announcements/) |
| Cursors | [`game/assets/ux/cursors/`](https://raw.communitydragon.org/latest/game/assets/ux/cursors/) |
| Fonts | [`game/assets/ux/fonts/`](https://raw.communitydragon.org/latest/game/assets/ux/fonts/) of the game, [`rcp-fe-lol-typekit`](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-typekit/global/default/fonts/) of the client: Beaufort and Spiegel. Click one on explore to see its letters and its licence |
| Pictures of past events | [universe.communitydragon.org/events](https://universe.communitydragon.org/events/), by year |

## Teamfight Tactics

| What | Where |
| --- | --- |
| Unit pictures of the shop | [`game/assets/ux/tft/championsplashes/`](https://raw.communitydragon.org/latest/game/assets/ux/tft/championsplashes/) |
| Trait icons | [`game/assets/ux/traiticons/`](https://raw.communitydragon.org/latest/game/assets/ux/traiticons/) |
| Little Legends | [`assets/loadouts/companions/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/loadouts/companions/) |
| Arenas | [`assets/loadouts/tftmapskins/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/loadouts/tftmapskins/), or [in 3D](league/maps.md) |
| Parts of the interface | [`game/assets/ux/tft/`](https://raw.communitydragon.org/latest/game/assets/ux/tft/) |

Pictures of set 19 are in the files of [TFT's own client](games/tft.md#the-tft-client).

## Small pictures inside a large one

The game packs many small interface pictures into one, an atlas. They are in `game/uiautoatlas/`. The map of an atlas has the same path without `uiautoatlas/`, and ends in `.cdtb.json`:

| | Example |
| --- | --- |
| Atlas | [`game/uiautoatlas/clientstates/loadingscreen/ux/loadingscreenclassic/atlas_0.png`](https://raw.communitydragon.org/latest/game/uiautoatlas/clientstates/loadingscreen/ux/loadingscreenclassic/atlas_0.png) |
| Map | [`game/clientstates/loadingscreen/ux/loadingscreenclassic.cdtb.json`](https://raw.communitydragon.org/latest/game/clientstates/loadingscreen/ux/loadingscreenclassic.cdtb.json) |

The map names each small picture and gives its corners as a part of the width and height, between 0 and 1. With [Pillow](https://pypi.org/project/pillow/) you can cut them all out:

```python
import io, json, pathlib, urllib.request
from PIL import Image

GAME = "https://raw.communitydragon.org/latest/game/"

def read(path):
    request = urllib.request.Request(GAME + path, headers={"User-Agent": "my-icon-tool"})
    return urllib.request.urlopen(request).read()

sprites = json.loads(read("clientstates/loadingscreen/ux/loadingscreenclassic.cdtb.json"))
sheets = {path: Image.open(io.BytesIO(read(path))) for path in {s["atlasPath"] for s in sprites.values()}}

for name, s in sprites.items():
    sheet = sheets[s["atlasPath"]]
    box = (s["startX"] * sheet.width, s["startY"] * sheet.height, s["endX"] * sheet.width, s["endY"] * sheet.height)
    sheet.crop([round(n) for n in box]).save(pathlib.Path(name).with_suffix(".png").name)
```

## What is not on CommunityDragon

| What | Why, and where to look instead |
| --- | --- |
| Prices, sales and store bundles | The store runs on Riot's servers and is not part of the game files |
| Match data, players and win rates | Use the [Riot API](https://developer.riotgames.com/) |
| Maps in 3D, skeletons and animations before 16.24 | Not published. [CDTB](https://github.com/CommunityDragon/CDTB) takes them from your own copy of the game |
| News and pages of current events | The client loads them from Riot's website |
| Dates of coming patches | Riot's [patch schedule](https://support.riotgames.com/en-us/league-of-legends/gameplay/patch-schedule-league-of-legends) has them. The dates of past patches are in our [`versions.json`](getting-started/patches.md#know-when-a-new-version-is-ready) |

## Old folders

Files that were removed from the game are still in the folder of their patch. The ranked emblems from before 2019, for example, are in [`8.23`](https://raw.communitydragon.org/8.23/plugins/rcp-fe-lol-league-tier-names/global/default/assets/images/ranked-crests/), together with their [promotion videos](https://raw.communitydragon.org/8.23/plugins/rcp-fe-lol-leagues/global/default/videos/).
