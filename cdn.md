---
title: Short links on cdn
description: Every link of cdn.communitydragon.org, for champions, items, runes, summoner spells, icons, honor and TFT.
order: 20
---

# Short links on cdn

`cdn.communitydragon.org` gives you a League picture, sound or piece of data by its id or name. You need no JSON first, and the link stays the same when Riot moves the file.

```html
<img src="https://cdn.communitydragon.org/latest/champion/ahri/square" alt="Ahri">
<img src="https://cdn.communitydragon.org/latest/item/3089" alt="Rabadon's Deathcap">
```

Every link starts with a patch, and the tables below leave it out:

```text
https://cdn.communitydragon.org/{patch}/{link}
```

| `{patch}` | |
| --- | --- |
| `latest` | The newest live patch |
| `16.24` | One patch. `16.24.1`, as Data Dragon writes it, is the same: the third number is ignored |
| `pbe` | The test server |

## Champions

`{champion}` is the id, the alias or the English name, in any case: `62`, `MonkeyKing` and `wukong` are the same champion.

| Link | Gives |
| --- | --- |
| [`champion/{champion}/square`](https://cdn.communitydragon.org/latest/champion/ahri/square) | Square portrait, PNG |
| [`champion/{champion}/splash-art`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art) | Splash art, JPG |
| [`champion/{champion}/splash-art/centered`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art/centered) | Splash art with the champion in the middle, JPG |
| [`champion/{champion}/tile`](https://cdn.communitydragon.org/latest/champion/ahri/tile) | Square crop of the splash art, JPG |
| [`champion/{champion}/portrait`](https://cdn.communitydragon.org/latest/champion/ahri/portrait) | Tall picture of the loading screen, JPG or PNG |
| [`champion/{champion}/ability-icon/q`](https://cdn.communitydragon.org/latest/champion/ahri/ability-icon/q) | Ability icon, PNG: `q`, `w`, `e`, `r`, `p` or `passive` |
| [`champion/{champion}/data`](https://cdn.communitydragon.org/latest/champion/ahri/data) | The champion's [JSON file](league/champions.md) |
| [`champion/generic/square`](https://cdn.communitydragon.org/latest/champion/generic/square) | Placeholder for "no champion" |
| [`champions`](https://cdn.communitydragon.org/latest/champions) | List of all champions with their skins, JSON |

### Skins

Add `/skin/{number}` to `splash-art`, `splash-art/centered`, `tile` or `portrait`:

- [`champion/ahri/splash-art/skin/1`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art/skin/1)
- [`champion/ahri/portrait/skin/1`](https://cdn.communitydragon.org/latest/champion/ahri/portrait/skin/1)

The number counts within the champion, and `0` is the base skin. It is the last three digits of the [skin id](league/skins.md): `103001` is champion `103`, skin `1`.

### Sounds of the champion select

| Link | Gives |
| --- | --- |
| [`champion/{champion}/champ-select/sounds/choose`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/choose) | Voice line of the pick, OGG |
| [`champion/{champion}/champ-select/sounds/ban`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/ban) | Voice line of the ban, OGG |
| [`champion/{champion}/champ-select/sounds/sfx`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/sfx) | Sound effect of the pick, OGG |

## Items

| Link | Gives |
| --- | --- |
| [`item/{item}`](https://cdn.communitydragon.org/latest/item/3089) | Icon, PNG |
| [`item/{item}/data`](https://cdn.communitydragon.org/latest/item/3089/data) | The entry from [`items.json`](league/items.md) |
| [`items`](https://cdn.communitydragon.org/latest/items) | The whole list |

`{item}` is the id or the English name: `3089` or `rabadons-deathcap`. Several items have the same name, one for each mode. A name gives you the one with the lowest id, so use the id when you have it.

## Runes

| Link | Gives |
| --- | --- |
| [`perk/{rune}`](https://cdn.communitydragon.org/latest/perk/8112) | Rune icon, PNG |
| [`perk/{rune}/data`](https://cdn.communitydragon.org/latest/perk/8112/data) | The entry from [`perks.json`](league/runes.md) |
| [`perks`](https://cdn.communitydragon.org/latest/perks) | The whole list |
| [`perk-style/{tree}`](https://cdn.communitydragon.org/latest/perk-style/8100) | Icon of a rune tree, PNG |
| [`perk-style/{tree}/data`](https://cdn.communitydragon.org/latest/perk-style/8100/data) | The entry from [`perkstyles.json`](league/runes.md#perkstylesjson) |
| [`perk-styles`](https://cdn.communitydragon.org/latest/perk-styles) | All trees |
| [`stat-mod/{shard}`](https://cdn.communitydragon.org/latest/stat-mod/5008) | Icon of a stat shard, PNG |
| [`stat-mod/{shard}/data`](https://cdn.communitydragon.org/latest/stat-mod/5008/data) | The entry of the shard |

Names work here too: `perk/electrocute`, `perk-style/domination`, `stat-mod/adaptive-force`. You may write `rune` for `perk`, `rune-path` or `rune-style` for `perk-style`, and `stat-shard` for `stat-mod`.

## Summoner spells

| Link | Gives |
| --- | --- |
| [`summoner-spell/{spell}`](https://cdn.communitydragon.org/latest/summoner-spell/flash) | Icon, PNG |
| [`summoner-spell/{spell}/data`](https://cdn.communitydragon.org/latest/summoner-spell/flash/data) | The entry from [`summoner-spells.json`](league/summoner-spells.md) |
| [`summoner-spells`](https://cdn.communitydragon.org/latest/summoner-spells) | The whole list |

`{spell}` is the id or the English name: `4` or `flash`.

## Icons, wards and honor

| Link | Gives |
| --- | --- |
| [`profile-icon/{id}`](https://cdn.communitydragon.org/latest/profile-icon/588) | Summoner icon, JPG |
| [`ward/{id}`](https://cdn.communitydragon.org/latest/ward/1) | Ward skin, PNG |
| [`ward/{id}/shadow`](https://cdn.communitydragon.org/latest/ward/1/shadow) | Its shadow, PNG |
| [`honor/emblem/{honor}`](https://cdn.communitydragon.org/latest/honor/emblem/3) | Honor emblem, PNG. `{honor}` is 0 to 5 |
| [`honor/emblem/{honor}/level/{level}`](https://cdn.communitydragon.org/latest/honor/emblem/3/level/2) | The emblem at a checkpoint. `{level}` is 0 to 3, for honor 2 to 4 |
| [`honor/emblem/{honor}/locked`](https://cdn.communitydragon.org/latest/honor/emblem/1/locked) | The locked emblem |
| [`honor/emblem/generic`](https://cdn.communitydragon.org/latest/honor/emblem/generic) | Placeholder |

The older links without `emblem`, such as `honor/3`, still work.

## Teamfight Tactics

| Link | Gives |
| --- | --- |
| [`tft/champion/{apiName}`](https://cdn.communitydragon.org/latest/tft/champion/TFT16_Ahri) | Champion icon, PNG |
| [`tft/trait/{apiName}`](https://cdn.communitydragon.org/latest/tft/trait/TFT16_Sorcerer) | Trait icon, PNG |
| [`tft/item/{apiName}`](https://cdn.communitydragon.org/latest/tft/item/TFT_Item_InfinityEdge) | Icon of an item or augment, PNG |

`{apiName}` is the name the Riot API uses for TFT, such as `TFT16_Ahri`. See [Teamfight Tactics](games/tft.md).

## Options

- **Language.** Add `?lang=de_de` to data and voice lines. English is the default. An unknown language gives a 400 with the list of valid ones. Pictures are the same in every language.
- **File endings.** You may add the right one, for programs that insist on it: [`item/3089.png`](https://cdn.communitydragon.org/latest/item/3089.png).
- **Chinese.** Under `https://cdn.communitydragon.org/cn/` data and voice lines are Chinese without `?lang=`, and Chinese names work in links.
- **Other websites.** Every answer may be read by scripts of any website (CORS).

## Errors

| Status | Meaning |
| --- | --- |
| 400 | Unknown language |
| 404 | No such champion, item, file or patch. The answer says which |
| 503 | Our source is not reachable. Wait as many seconds as `Retry-After` says |

```json
{ "statusCode": 404, "error": "Not Found", "message": "No item '99999' in patch latest" }
```

## For programs

- [`/endpoints`](https://cdn.communitydragon.org/endpoints) lists every link as JSON, and [`/endpoints/categorized`](https://cdn.communitydragon.org/endpoints/categorized) adds names and groups.
- [`/patches`](https://cdn.communitydragon.org/patches) is Riot's list of versions since season 7. A new version can be in it before its files are here.

Copies are kept [for an hour to 30 days](getting-started/caching.md#how-long-files-are-kept), depending on the patch.

## cdn or raw?

Use cdn for a picture when you know the id. Use [raw](getting-started/hosts.md#raw) when you read the JSON anyway: it has the paths, and it has far more files.
