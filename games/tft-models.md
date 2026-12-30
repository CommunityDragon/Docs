---
title: TFT in 3D
description: The champions, monsters, little legends and arenas of Teamfight Tactics as .glb files with their animations.
order: 1.6
---

# TFT in 3D

Teamfight Tactics has a client of its own, with new models. We turn them into `.glb` files, which browsers, Blender and game engines open as they are: shape, skeleton, pictures and animations in one file.

| Address below `https://static.communitydragon.org/` | What it is |
| --- | --- |
| [`tft/latest/cdragon/models/models.json`](https://static.communitydragon.org/tft/latest/cdragon/models/models.json) | The list of all models |
| [`tft/latest/cdragon/models/elise19.glb`](https://static.communitydragon.org/tft/latest/cdragon/models/elise19.glb) | One model |

`latest` is the set people play now, `pbe` the one on the test server, and a version such as `19.2` stays as it is.

## The list

```json
{ "game": "tft", "version": "19.2", "pin": "tft-live-windows-rls-19.2.0-…", "models": [ … ] }
```

`pin` is the exact build of the game.

<!-- check https://static.communitydragon.org/tft/latest/cdragon/models/models.json models[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | string | Its short name, `elise19` |
| `name` | string, optional | What the game calls it, in English: "Dark Star Lumie" |
| `itemId` | number, optional | For little legends and arenas, the number the game knows it by. `companion.item_ID` in Riot's match data is this number |
| `champion` | string, optional | For champions, the `key` in [the file with all champions](tft-numbers.md#champions) |
| `kind` | string | `champion`, `character` (what a champion puts on the board), `minion` (monsters), `tactician` (little legends) or `arena` |
| `file` | string, optional | The `.glb`, next to the list |
| `bytes` | number, optional | The size of the file |
| `package` | string | The game's own name for it. For a champion, the last part is the `id` in [its file](tft-numbers.md#champions): `/Set_19/Champions/Elise/DA_Elise19` |
| `mesh` | string, optional | The game's file with the shape |
| `vertices`, `triangles`, `bones` | number, optional | How detailed it is |
| `parts` | object[], optional | Its parts, see the next table |
| `pictures` | string[], optional | The game's pictures in it |
| `animations` | object[], optional | Its animations, see below |
| `problems` | string[], optional | What should have been in it but could not be read |

A model that could not be made has no `file`, and an `error` with the reason.

For names in another language, look up `champion` in [that language's champions](tft-numbers.md#champions), and `itemId` in the client's own [`companions.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/de_de/v1/companions.json) or [`tftmapskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/de_de/v1/tftmapskins.json).

<!-- check https://static.communitydragon.org/tft/latest/cdragon/models/models.json models[].parts[] -->

| Part | Type | Meaning |
| --- | --- | --- |
| `name` | string | The game's name for the part, also in the file |
| `mesh` | string, optional | In an arena, the game's file with this part |
| `material`, `picture` | string, optional | What it looks like |
| `leftOut` | string, optional | Why it is not in the file. Glows, shadows and moving surfaces are programs in the game and have no picture |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/models/models.json models[].animations[] -->

| Animation | Type | Meaning |
| --- | --- | --- |
| `name` | string | Its name, also in the file |
| `seconds` | number | How long it is |
| `role` | string, optional | `idle`, `run`, `attack` or `death`, when the game says so |

## The files

- Sizes are in metres, up is Y, and a model looks towards +Z.
- An animation is not playing when you load the file: the model stands in the pose it was made in.
- An arena has two groups, `still` and `moving`. The second one has the props that move in the game. The board is as it is at the start of a match.
- Effects, and the light of an arena, are not in the files.

With [three.js](https://threejs.org):

```js
import { AnimationMixer } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const list = "https://static.communitydragon.org/tft/latest/cdragon/models/models.json";
const { models } = await (await fetch(list)).json();
const elise = models.find(({ key }) => key === "elise19");

const { scene: model, animations } = await new GLTFLoader().loadAsync(new URL(elise.file, list).href);
scene.add(model);

const idle = elise.animations.find(({ role }) => role === "idle");
const mixer = new AnimationMixer(model);
mixer.clipAction(animations.find(({ name }) => name === idle.name)).play();
// in your loop: mixer.update(secondsSinceLastFrame)
```

To look at them first, open [TFT's 3D models](https://explore.communitydragon.org/tft/latest/?view=models) on explore: find a champion, monster, little legend or arena by picture and name, turn it, play its animations, hide parts of it, and save its `.glb`. League has [models of its own](../league/models.md).

For one model you do not need the list: cdn has [short links](../cdn.md#teamfight-tactics) such as [`/tft/latest/champion/ahri/model`](https://cdn.communitydragon.org/tft/latest/champion/ahri/model).

An address with `&model=` and a `key` of the list opens one model: [`?view=models&model=elise19_spider`](https://explore.communitydragon.org/tft/latest/?view=models&model=elise19_spider).

[All games' models on one page](../getting-started/3d-models.md), with a page of code that shows any of them.
