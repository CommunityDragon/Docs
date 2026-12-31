---
title: 2XKO
description: Portraits, skins, command list videos, texts and sounds of 2XKO.
order: 3
---

# 2XKO

> [!TIP]
> For fighters with their moves, skins and everything players collect there are small, finished files: [2XKO fighters and collectibles](2xko-fighters.md). Every fighter and skin is there [in 3D](2xko-models.md) too. This page is about the game's own files.

Browse the files at [explore.communitydragon.org/2xko](https://explore.communitydragon.org/2xko/latest/) and load them from `static.communitydragon.org/2xko/latest/`. The game is called `lion` in its own files, so everything is in [`lion/`](https://explore.communitydragon.org/2xko/latest/lion/):

| Folder | Holds |
| --- | --- |
| `lion/plugins/gamefeatures/champions/` | Fighters with their skins, portraits and move videos |
| `lion/plugins/gamefeatures/avatars/` | Clothes for the player's avatar |
| `lion/plugins/gamefeatures/expressions/` | Stickers, player cards and other ways to express yourself |
| `lion/plugins/gamefeatures/stages/` | Stages |
| `lion/plugins/gamefeatures/store/` | Pictures of the store |
| `lion/content/ui/` | Icons and menus |
| `lion/content/localization/` | Texts |
| `lion/content/wwiseaudio/` | Sounds |

Frame data and damage are not in these files. We read them from other files of the game, see [Frame data](2xko-fighters.md#frame-data).

## Fighters

Each fighter has a folder in [`champions/`](https://explore.communitydragon.org/2xko/latest/lion/plugins/gamefeatures/champions/), and in it one folder for each skin. `champ_jinx` is Jinx as she comes, `champ_jinx_arcane` her Arcane skin.

For Ahri, these are in `lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/`:

| File | What it is |
| --- | --- |
| [`textures/ui/ahri_pointportrait.png`](https://static.communitydragon.org/2xko/latest/lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/textures/ui/ahri_pointportrait.png) | Portrait in a fight |
| [`textures/ui/t_ui_champportraits_landscape_ahri.png`](https://static.communitydragon.org/2xko/latest/lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/textures/ui/t_ui_champportraits_landscape_ahri.png) | Portrait in the menus |
| [`textures/ui/ui_t_ahri_xl.png`](https://static.communitydragon.org/2xko/latest/lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/textures/ui/ui_t_ahri_xl.png) | Large picture |
| [`movies/240612_2xko_commandlist_ahri_s2_client.mp4`](https://static.communitydragon.org/2xko/latest/lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/movies/240612_2xko_commandlist_ahri_s2_client.mp4) | Video of a move, from the command list |

The names differ a little from one fighter to the next, so take the paths from `portraits` in the [finished files](2xko-fighters.md#fighters), or look into the `textures/ui/` folder.

## Texts

[`lion/content/localization/game/en-us/game.json`](https://static.communitydragon.org/2xko/latest/lion/content/localization/game/en-us/game.json) holds the texts of the game in 12 languages. Simplified Chinese is not one of them, but [our finished files](2xko-fighters.md#languages) have it. The file is an object of groups, and each group is an object of keys and texts. Most fighters have a group named `CHAMPS_` and their name:

```js
const url = "https://static.communitydragon.org/2xko/latest/lion/content/localization/game/en-us/game.json";
const texts = await (await fetch(url)).json();

texts.CHAMPS_AHRI.CHAMP_SUPER_S1_NAME; // "Orb of Deception"
```

Capitals in the group names are not regular: Ekko's is `CHAMPS_Ekko`.

## Sounds

Sounds are in `lion/content/wwiseaudio/events/`, with folders for voices, music and effects. Each event is a `.zip` with the sounds in it. See [Sounds](../sounds.md#2xko).
