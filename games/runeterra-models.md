---
title: Runeterra in 3D
description: The guardians of Legends of Runeterra with all their animations and the boards, as .glb files.
order: 4.7
---

# Runeterra in 3D

The guardians and boards of Legends of Runeterra as `.glb` files, which browsers, Blender and game engines open as they are. Shape, skeleton, pictures and animations are in one file.

| Address below `https://static.communitydragon.org/` | What it is |
| --- | --- |
| [`lor/latest/cdragon/models/models.json`](https://static.communitydragon.org/lor/latest/cdragon/models/models.json) | The list of all models |
| [`lor/latest/cdragon/models/guardian_chip.glb`](https://static.communitydragon.org/lor/latest/cdragon/models/guardian_chip.glb) | One model |

`latest` is the game people play now, and a version such as `7.11.16` stays as it is. Models start with `7.11.16`.

[Look at all of them](https://explore.communitydragon.org/lor/latest/?view=models) on explore: turn a guardian or a board, play the animations and save the file.

For one model you do not need the list: cdn has [short links](../cdn.md#guardians-boards-and-more) such as [`/lor/latest/guardian/gloomtooth/model`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model) and [`/lor/latest/board/hextech-lab/model`](https://cdn.communitydragon.org/lor/latest/board/hextech-lab/model).

## Show one on a page

[`<model-viewer>`](https://modelviewer.dev) needs no code. `animation-name` is the `name` of one of the animations:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer
  src="https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model"
  animation-name="Celebration Max" autoplay camera-controls
  style="width: 400px; height: 500px"></model-viewer>
```

## The list

```json
{ "game": "lor", "version": "7.11.16", "pin": "lor-live-windows-…", "models": [ … ] }
```

`pin` is the exact build of the game.

<!-- check https://static.communitydragon.org/lor/latest/cdragon/models/models.json models[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | string | Its short name, `guardian_chip` |
| `kind` | string | `guardian` or `board` |
| `name` | string, optional | In English: "Chip". A few that players cannot get have none |
| `id` | string, optional | The `id` in the files with all [guardians and boards](runeterra-collectibles.md), which have the name in other languages, the price and the pictures |
| `file` | string, optional | The `.glb`, next to the list |
| `bytes` | number, optional | The size of the file |
| `package`, `mesh` | string | The game's own names for it and its shape |
| `vertices`, `triangles` | number, optional | How detailed it is |
| `bones` | number, optional | How many bones its skeleton has |
| `parts` | object[], optional | Its parts, see below |
| `pictures` | string[], optional | The game's pictures in it |
| `animations` | object[], optional | Guardians have 16 to 21, see below. Boards have none |
| `problems` | string[], optional | What the file lacks |
| `error` | string, optional | Why there is no file: four boards of the Labs have no shape of their own |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/models/models.json models[].animations[] -->

| Animation | Type | Meaning |
| --- | --- | --- |
| `name` | string | Its name, also in the file |
| `seconds` | number | How long it is |
| `role` | string | What the game uses it for |

| `role` | When the guardian does this |
| --- | --- |
| `idle` | In the store and the collection, over and over |
| `intro` | A match begins |
| `board_idle`, `fidget` | It waits beside the board |
| `click`, `rub`, `interaction_idle` | A player taps or strokes it |
| `payoff` | It was stroked long enough |
| `celebration`, `alarm` | Something good or bad happens to its player |
| `win`, `lose` | The match is over |
| `transition` | From one of these to another |
| `headtrack` | It looks in one direction. Add this to another animation |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/models/models.json models[].parts[] -->

| Part | Type | Meaning |
| --- | --- | --- |
| `name` | string | The game's name for the part |
| `mesh` | string, optional | The game's file with this part |
| `material`, `picture` | string, optional | What it looks like |
| `leftOut` | string, optional | Why it is not in the file. Glows and moving surfaces are programs in the game |

## The files

- Colours are painted on, as in the game: the material is `KHR_materials_unlit`, so lights in your scene change nothing.
- Up is Y, and guardians and boards face Z. Look at a board from straight ahead, best with a camera without perspective, as the game does.
- The moving parts of boards and what happens when you tap them are not in the files.

[Guardians, boards, card backs, emotes and icons](runeterra-collectibles.md) have files with their names, texts and pictures.

[All games' models on one page](../getting-started/3d-models.md), with a page of code that shows any of them.
