---
title: 2XKO in 3D
description: Every fighter and skin of 2XKO in all colours as .glb files, with twelve animations each, and the things they fight with.
order: 3.6
---

# 2XKO in 3D

All fighters and skins of 2XKO as `.glb` files, which browsers, Blender and game engines open as they are: shape, skeleton, pictures, animations and all colours of the skin in one file. Kunai, shuriken and other things the fighters use have files of their own.

| Address below `https://static.communitydragon.org/` | What it is |
| --- | --- |
| [`2xko/latest/cdragon/models/models.json`](https://static.communitydragon.org/2xko/latest/cdragon/models/models.json) | The list of all models |
| [`2xko/latest/cdragon/models/ahriarcade.glb`](https://static.communitydragon.org/2xko/latest/cdragon/models/ahriarcade.glb) | One model |

`latest` is the game people play now, and a version such as `1.3.3` stays as it is. Models start with `1.3.3`.

[Look at all of them](https://explore.communitydragon.org/2xko/latest/?view=models) on explore: turn a model, change its colour, play its animations and save the file.

For one model you do not need the list: cdn has [short links](../cdn.md#2xko) such as [`/2xko/latest/skin/arcade-ahri/model`](https://cdn.communitydragon.org/2xko/latest/skin/arcade-ahri/model) and [`/2xko/latest/fighter/ahri/model`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/model).

## Show one on a page

[`<model-viewer>`](https://modelviewer.dev) needs no code. `variant-name` is the colour, `animation-name` the animation:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer
  src="https://static.communitydragon.org/2xko/latest/cdragon/models/ahriarcade.glb"
  variant-name="ahriarcade_c003" animation-name="Idle" autoplay camera-controls
  style="width: 400px; height: 500px"></model-viewer>
```

## The list

```json
{ "game": "2xko", "version": "1.3.3", "pin": "2xko-live-windows-rls-patch-1-3-3-…", "models": [ … ] }
```

`pin` is the exact build of the game.

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/models/models.json models[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | string | Its short name, `ahriarcade` |
| `kind` | string | `fighter` (as it comes with the game), `skin`, or `prop` for something they use |
| `name` | string | In English: "Arcade Ahri" |
| `id` | string | The `id` in [the file with all skins](2xko-fighters.md#skins), which has the name in other languages, the rarity and the picture. A prop has that of its skin |
| `fighter` | string | The `id` in [the file with all fighters](2xko-fighters.md#fighters) |
| `variants` | string[] | The colours in it, by the `id` they have in `colours` of the skin. The first one is what you see without choosing |
| `file` | string | The `.glb`, next to the list |
| `bytes` | number | The size of the file |
| `package`, `mesh` | string | The game's own names for the skin and its shape |
| `vertices`, `triangles` | number | How detailed it is |
| `bones` | number, optional | How many bones its skeleton has |
| `parts` | object[] | Its parts, see below |
| `pictures` | string[], optional | The game's pictures in it |
| `animations` | object[], optional | Fighters and skins have twelve, see below. Props have none |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/models/models.json models[].animations[] -->

| Animation | Type | Meaning |
| --- | --- | --- |
| `name` | string | Its name, also in the file |
| `seconds` | number | How long it is |
| `role` | string | `idle`, `walk`, `run`, `jump`, `win`, `intro`, the attacks `light`, `medium` and `heavy`, the special moves `s1` and `s2`, or `super` |
| `move` | string, optional | For `s1`, `s2` and `super`: the `id` of the move in [`moves` of the fighter](2xko-fighters.md#moves), which has its name, buttons and video |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/models/models.json models[].parts[] -->

| Part | Type | Meaning |
| --- | --- | --- |
| `name` | string | The game's name for the part |
| `mesh` | string, optional | The game's file with this part |
| `material`, `picture`, `color` | string, optional | What it looks like |
| `leftOut` | string, optional | Why it is not in the file. Outlines, glows and shadows are programs in the game and have no picture |

## The files

- Colours are painted on, as in the game: the material is `KHR_materials_unlit`, so lights in your scene change nothing.
- The colours of a skin are a `KHR_materials_variants`. In three.js, its [example for variants](https://threejs.org/examples/#webgl_loader_gltf_variants) shows how to switch them.
- Sizes are in metres, and up is Y.
- The black outline, effects, projectiles and the opponent are not in the files.

[Fighters, moves, skins and colours](2xko-fighters.md) have files with their names, texts and pictures.

[All games' models on one page](../getting-started/3d-models.md), with a page of code that shows any of them.
