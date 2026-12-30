---
title: VALORANT in 3D
description: Every weapon skin, knife, gun buddy and agent of VALORANT as .glb files, with all colours of a skin in one file.
order: 2.7
---

# VALORANT in 3D

All weapon skins, knives, gun buddies and agents of VALORANT as `.glb` files, which browsers, Blender and game engines open as they are. All colours of a skin are in one file. Agents have their animations from the select screen, and some buddies move.

| Address below `https://static.communitydragon.org/` | What it is |
| --- | --- |
| [`val/latest/cdragon/models/models.json`](https://static.communitydragon.org/val/latest/cdragon/models/models.json) | The list of all models |
| [`val/latest/cdragon/models/ak_dragon.glb`](https://static.communitydragon.org/val/latest/cdragon/models/ak_dragon.glb) | One model |

`latest` is the game people play now, and a version such as `13.11.00.6022148` stays as it is. Models start with that one.

[Look at all of them](https://explore.communitydragon.org/val/latest/?view=models) on explore: turn a model, change its colour and save the file.

## Show one on a page

[`<model-viewer>`](https://modelviewer.dev) needs no code. `variant-name` is the colour:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer
  src="https://static.communitydragon.org/val/latest/cdragon/models/ak_dragon.glb"
  variant-name="ak_dragon_blue" environment-image="neutral" camera-controls
  style="width: 600px; height: 300px"></model-viewer>
```

## The list

```json
{ "game": "val", "version": "13.11.00.6022148", "pin": "val-live-windows-…", "models": [ … ] }
```

`pin` is the exact build of the game.

<!-- check https://static.communitydragon.org/val/latest/cdragon/models/models.json models[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | string | Its short name, `ak_dragon` |
| `kind` | string | `skin` for a gun, `melee`, `buddy` or `agent` |
| `name` | string | In English: "Elderflame Vandal" |
| `id` | string | The `id` in the file with all [skins](valorant-agents.md#skins), [buddies](valorant-agents.md#collectibles) or [agents](valorant-agents.md#agents), which has the name in other languages, the rarity and the picture |
| `weapon` | string, optional | For `skin` and `melee`: the `id` in [the file with all weapons](valorant-agents.md#weapons) |
| `variants` | string[], optional | The colours in it, by the `id` they have in `colours` of the skin. The first one is what you see without choosing |
| `file` | string, optional | The `.glb`, next to the list |
| `error` | string, optional | Why there is no file. It is a handful of models |
| `bytes` | number, optional | The size of the file |
| `package`, `mesh` | string, optional | The game's own names for the thing and its shape |
| `vertices`, `triangles`, `bones` | number, optional | How detailed it is |
| `parts` | object[], optional | Its parts, see below |
| `pictures` | string[], optional | The game's pictures in it |
| `animations` | object[], optional | `name`, also in the file, and `seconds` of each one. Guns and knives have none |
| `problems` | string[], optional | What of it is not as in the game |

A skin that gets another shape when you upgrade it has a model for each shape: `ak_afterglow` is the finished one, and `ak_afterglow_lv1` the one of level 1. Both have the same `id`.

<!-- check https://static.communitydragon.org/val/latest/cdragon/models/models.json models[].parts[] -->

| Part | Type | Meaning |
| --- | --- | --- |
| `name` | string | The game's name for the part |
| `mesh` | string, optional | The game's file with this part, when it is not the one of the model: a magazine or a sight |
| `material`, `picture`, `color` | string, optional | What it looks like |
| `shader` | string, optional | The program that draws it in the game, when it does more than show a picture |
| `leftOut` | string, optional | Why it is not in the file. Glows and muzzle flashes are programs in the game and have no picture |

## The files

- Materials have colour, metal, roughness, relief and glow, so they need light: a scene with an environment picture looks best.
- The colours of a skin are a `KHR_materials_variants`. In three.js, its [example for variants](https://threejs.org/examples/#webgl_loader_gltf_variants) shows how to switch them.
- Sizes are in metres, and up is Y.
- What moves by a program in the game stands still in the file: liquid, flames and lights that run over a gun.

[Agents, skins and collectibles](valorant-agents.md) have files with their names, texts and pictures.

[All games' models on one page](../getting-started/3d-models.md), with a page of code that shows any of them.
