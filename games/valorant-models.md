---
title: VALORANT in 3D
description: Every weapon skin, knife, gun buddy and agent of VALORANT as .glb files, with all colours of a skin in one file, and all maps.
order: 2.7
---

# VALORANT in 3D

All weapon skins, knives, gun buddies and agents of VALORANT as `.glb` files, which browsers, Blender and game engines open as they are. All colours of a skin are in one file. Agents have their animations from the select screen, and some buddies move. [The maps](#maps) are there too.

| Address below `https://static.communitydragon.org/` | What it is |
| --- | --- |
| [`val/latest/cdragon/models/models.json`](https://static.communitydragon.org/val/latest/cdragon/models/models.json) | The list of all models |
| [`val/latest/cdragon/models/ak_dragon.glb`](https://static.communitydragon.org/val/latest/cdragon/models/ak_dragon.glb) | One model |
| [`val/latest/cdragon/models/maps.json`](https://static.communitydragon.org/val/latest/cdragon/models/maps.json) | The list of all maps |
| [`val/latest/cdragon/models/ascent.glb`](https://static.communitydragon.org/val/latest/cdragon/models/ascent.glb) | One map |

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

## Maps

All 27 maps are there too: the standard ones, those of Team Deathmatch and Skirmish, The Range and Basic Training. They have a list of their own, [`maps.json`](https://static.communitydragon.org/val/latest/cdragon/models/maps.json), and their files are next to it: [`ascent.glb`](https://static.communitydragon.org/val/latest/cdragon/models/ascent.glb).

On explore you can [fly over a map or walk through it](https://explore.communitydragon.org/val/latest/?view=map&map=ascent), from callout to callout. An address with `&map=` and a `key` of the list opens one map, and a copied address shows the same spot.

```js
const folder = "https://static.communitydragon.org/val/latest/cdragon/models/";
const { models } = await (await fetch(folder + "maps.json")).json();
const map = models.find(({ name }) => name === "Ascent");

const { scene: world } = await new GLTFLoader().loadAsync(folder + map.file);
scene.add(world);

// stand on A Site, at the height of a player
const site = map.places.find(({ name }) => name === "A Site");
const [x, y, z] = site.position;
camera.position.set(x, y + 1.6, z);
```

`scene` and `camera` are those of your page, as in [the page of code for all games](../getting-started/3d-models.md#a-page-of-your-own-with-threejs).

<!-- check https://static.communitydragon.org/val/latest/cdragon/models/maps.json models[] -->

| Field of a map | Type | Meaning |
| --- | --- | --- |
| `key`, `id` | string | Its short name, `ascent`. The same `id` is in [the file with all maps](valorant-agents.md#maps-and-modes), which has the name in other languages and the pictures |
| `kind` | string | `map` |
| `name` | string | In English: "Ascent" |
| `file` | string | The `.glb`, next to the list |
| `bytes` | number | The size of the file, 6 to 54 MB |
| `camera` | object | A good first view: `position` and `target`, both `[x, y, z]` |
| `places` | object[], optional | The callouts, "A Site" or "Mid Bottom", each with its `name` in English and its `position` on the ground. In all languages, and in the units of a match, they are in [`callouts`](valorant-match-data.md#callouts) |
| `parts` | object[] | The `name` of each part of the map. In the file it is a node with that name, so you can hide the scenery in the distance |
| `vertices`, `triangles` | number | How detailed it is |
| `package`, `mesh` | string | The game's own names for it |

- Sizes are in metres, and up is Y. Everything has its real place, so distances are right.
- Light and shadow are painted on (`KHR_materials_unlit` with vertex colours): lights in your scene change nothing.
- One crate stands on a map in many places. In the file it is one shape with many nodes, and drawing them one by one takes thousands of draw calls. three.js has [`InstancedMesh`](https://threejs.org/docs/#api/en/objects/InstancedMesh) for that.
- The sky, water that moves, doors, ropes to climb and effects are not in the files, and the light is a little simpler than in the game.

## The files

What follows is about skins, buddies and agents.

- Materials have colour, metal, roughness, relief and glow, so they need light: a scene with an environment picture looks best.
- The colours of a skin are a `KHR_materials_variants`. In three.js, its [example for variants](https://threejs.org/examples/#webgl_loader_gltf_variants) shows how to switch them.
- Sizes are in metres, and up is Y.
- What moves by a program in the game stands still in the file: liquid, flames and lights that run over a gun.

[Agents, skins and collectibles](valorant-agents.md) have files with their names, texts and pictures.

[All games' models on one page](../getting-started/3d-models.md), with a page of code that shows any of them.
