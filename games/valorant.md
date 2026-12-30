---
title: VALORANT
description: Pictures, texts and sounds of VALORANT, and the code names of agents, maps and weapons in their paths.
order: 2
---

# VALORANT

> [!TIP]
> For agents with their abilities, skins, maps and everything players collect there are small, finished files: [VALORANT agents, skins and collectibles](valorant-agents.md) and [seasons, passes and bundles](valorant-seasons.md). [VALORANT match data](valorant-match-data.md) turns the ids of a match into names, and puts kills on the minimap. Agents, weapon skins and gun buddies have [3D models](valorant-models.md) too. This page is about the game's own files.

Browse the files at [explore.communitydragon.org/val](https://explore.communitydragon.org/val/latest/) and load them from `static.communitydragon.org/val/latest/`. Nearly everything is in [`shootergame/content/`](https://explore.communitydragon.org/val/latest/shootergame/content/):

| Folder | Holds |
| --- | --- |
| `characters/` | Agents: textures, effects, ability icons |
| `equippables/` | Weapons with their skins, gun buddies |
| `personalization/` | Player cards, sprays, titles and other cosmetics |
| `ui/` | Icons, portraits, menus, minimaps, ranks |
| `maps/`, `environment/` | Map pictures and textures |
| `localization/` | All texts |
| `wwiseaudio/` | Music, effects and voices |

Numbers such as damage or prices are not in these files. The community project [valorant-api.com](https://valorant-api.com/) has them for weapons. Its ids are the same as in our finished files: [what is what](valorant-match-data.md#coming-from-valorant-apicom).

## Pictures

All addresses start with `https://static.communitydragon.org/val/latest/shootergame/content/`.

| Picture | Example |
| --- | --- |
| Agent, small | [`ui/shared/icons/character/thumbnails/tx_character_thumb_wraith.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/shared/icons/character/thumbnails/tx_character_thumb_wraith.png) |
| Agent, full | [`ui/shared/icons/character/full_portraits/tx_character_fullportrait_wraith2.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/shared/icons/character/full_portraits/tx_character_fullportrait_wraith2.png) |
| Ability | [`ui/ingame/hud/abilities/assets/shippingicons/wraith/tx_wraith_nearsightmissle.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/ingame/hud/abilities/assets/shippingicons/wraith/tx_wraith_nearsightmissle.png) |
| Minimap | [`ui/ingame/minimap/maps/bonsai/tx_map_bonsai_revealed.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/ingame/minimap/maps/bonsai/tx_map_bonsai_revealed.png) |
| Rank | [`ui/shared/competitive/competitivetiers/large/tx_competitivetier_large_10.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/shared/competitive/competitivetiers/large/tx_competitivetier_large_10.png) |
| Player card | [`personalization/playercards/2024eoy_eventpass/concert/playercard_concert_l.png`](https://static.communitydragon.org/val/latest/shootergame/content/personalization/playercards/2024eoy_eventpass/concert/playercard_concert_l.png) |

A player card has three sizes: `_s` is square, `_w` wide and `_l` tall.

Most of these names use the code name of the agent or map, but not all: some newer files have the public name, such as `tx_character_thumb_gekko.png`. Take the paths from the [finished files](valorant-agents.md), or look into the folder first.

## Code names

Riot named the folders before the agents and maps got their public names.

### Agents

| Agent | Folder | Agent | Folder | Agent | Folder |
| --- | --- | --- | --- | --- | --- |
| Astra | `rift` | Iso | `sequoia` | Sage | `thorne` |
| Breach | `breach` | Jett | `wushu` | Skye | `guide` |
| Brimstone | `sarge` | KAY/O | `grenadier` | Sova | `hunter` |
| Chamber | `deadeye` | Killjoy | `killjoy` | Tejo | `cashew` |
| Clove | `smonk` | Miks | `iris` | Veto | `pine` |
| Cypher | `gumshoe` | Neon | `sprinter` | Viper | `pandemic` |
| Deadlock | `cable` | Omen | `wraith` | Vyse | `nox` |
| Fade | `bountyhunter` | Phoenix | `phoenix` | Waylay | `terra` |
| Gekko | `aggrobot` | Raze | `clay` | Yoru | `stealth` |
| Harbor | `mage` | Reyna | `vampire` | | |
| Hush | `paprika` | | | | |

### Maps

| Map | Folder | Map | Folder | Map | Folder |
| --- | --- | --- | --- | --- | --- |
| Abyss | `infinity` | Fracture | `canyon` | Split | `bonsai` |
| Ascent | `ascent` | Haven | `triad` | Summit | `plummet` |
| Bind | `duality` | Icebox | `port` | Sunset | `juliett` |
| Breeze | `foxtrot` | Lotus | `jam` | | |
| Corrode | `rook` | Pearl | `pitt` | | |

The Team Deathmatch maps are in `hurm/`: District is `hurm_alley`, Drift `hurm_helix`, Glitch `hurm_hightide`, Kasbah `hurm_bowl` and Piazza `hurm_yard`.

### Weapons

In [`equippables/guns/`](https://explore.communitydragon.org/val/latest/shootergame/content/equippables/guns/):

| Weapon | Folder | Weapon | Folder |
| --- | --- | --- | --- |
| Ares | `hvymachineguns/lmg` | Marshal | `sniperrifles/leversniper` |
| Bandit | `sidearms/compact` | Odin | `hvymachineguns/hmg` |
| Bucky | `shotguns/pumpshotgun` | Operator | `sniperrifles/boltsniper` |
| Bulldog | `rifles/burst` | Outlaw | `sniperrifles/doublesniper` |
| Classic | `sidearms/basepistol` | Phantom | `rifles/carbine` |
| Frenzy | `sidearms/autopistol` | Sheriff | `sidearms/revolver` |
| Ghost | `sidearms/luger` | Shorty | `sidearms/slim` |
| Guardian | `sniperrifles/dmr` | Spectre | `submachineguns/mp5` |
| Judge | `shotguns/autoshotgun` | Stinger | `submachineguns/vector` |
| Vandal | `rifles/ak` | Warden | `rifles/battlerifle` |

## From valorant-api.com to a folder

For most things you need no folder: [Coming from valorant-api.com](valorant-match-data.md#coming-from-valorant-apicom) says which finished file has them. For the game's own files, take the `assetPath` of an entry there, or the `asset` in our files. Write it in lower case and drop the last part, and you have our folder:

```js
const { data } = await (await fetch("https://valorant-api.com/v1/agents?isPlayableCharacter=true")).json();

function folderOf(entry) {
  const parts = entry.assetPath.toLowerCase().split("/");
  return `https://explore.communitydragon.org/val/latest/${parts.slice(0, -1).join("/")}/`;
}

folderOf(data.find((agent) => agent.displayName === "Omen"));
// https://explore.communitydragon.org/val/latest/shootergame/content/characters/wraith/
```

In a `mapUrl`, `/Game/` stands for `shootergame/content/`. So `/Game/Maps/Bonsai/Bonsai` is the folder `shootergame/content/maps/bonsai/`.

## Texts

[`shootergame/content/localization/game/en-us/game.json`](https://static.communitydragon.org/val/latest/shootergame/content/localization/game/en-us/game.json) holds the texts of the game, in 18 languages. It is an object of groups, and each group is an object of keys and texts:

```js
const url = "https://static.communitydragon.org/val/latest/shootergame/content/localization/game/en-us/game.json";
const texts = await (await fetch(url)).json();

texts.Wraith_Strings.DisplayName;          // "Omen"
texts.Wraith_Strings.Ability1_DisplayName; // "Paranoia"
texts.Wraith_Strings.Ability1_Description; // "EQUIP <whitebold>Paranoia</>. FIRE to send it forward. …"
```

`GrenadeAbility_…` and `Ultimate_…` are the other names for abilities. The descriptions have tags such as `<whitebold>…</>`, which you remove or turn into your own style.

## Sounds

Voices, music and effects are `.ogg` files in `wwiseaudio/`. Their names are numbers. For every voice line there is [a list](../sounds.md#valorant) that says who speaks, when and about whom.
