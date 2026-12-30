---
title: League in 3D
description: Every skin, chroma, monster and little legend of League of Legends as a .glb file, with its animations.
order: 2.95
---

# League in 3D

Every skin of League as a `.glb` file, which browsers, Blender and game engines open as it is: shape, skeleton, textures and animations in one file. It works for every patch since `9.7`, for `latest` and for `pbe`, so champions that Riot has remade are there as they were: [Fiddlesticks in 10.5](https://raw.communitydragon.org/10.5/cdragon/models/9000.glb), [Pantheon in 9.10](https://raw.communitydragon.org/9.10/cdragon/models/80000.glb).

| Address below `https://raw.communitydragon.org/` | What it is |
| --- | --- |
| [`latest/cdragon/models/103015.glb`](https://raw.communitydragon.org/latest/cdragon/models/103015.glb) | The skin or chroma with this [id](skins.md#the-id) |
| [`latest/cdragon/models/sru_baron/0.glb`](https://raw.communitydragon.org/latest/cdragon/models/sru_baron/0.glb) | Anything else that has a model, by the name of its folder and the number of its skin: monsters, minions, turrets, pets, wards |
| [`latest/cdragon/models/103015.json`](https://raw.communitydragon.org/latest/cdragon/models/103015.json) | What is in a model: its forms, parts and animations |
| [`latest/cdragon/models/characters.json`](https://raw.communitydragon.org/latest/cdragon/models/characters.json) | Everything that has a model |

To look at them first, open [a skin's page](https://explore.communitydragon.org/lol/latest/?view=skins&skin=103015) or [the 3D viewer](https://explore.communitydragon.org/lol/latest/game/data/characters/ahri/?view=model) on explore. cdn has short links with a champion's name: [`/latest/champion/ahri/model`](https://cdn.communitydragon.org/latest/champion/ahri/model) and [`/latest/champion/ahri/model/skin/15`](https://cdn.communitydragon.org/latest/champion/ahri/model/skin/15).

## Choose what is in the file

A page that shows a model wants a small file, so you get one animation, the one of standing still. Such a file is 1 to 3 MB for a champion.

| Add to the address | What you get |
| --- | --- |
| `?animations=all` | All animations. 15 to 30 MB for a champion |
| `?animations=Dance_Loop` | The one with this name, see [below](#what-is-in-a-model) |
| `?animations=none` | No animation |
| `?form=fire` | A form that the skin changes into. [Elementalist Lux](https://raw.communitydragon.org/latest/cdragon/models/99007.json) has nine more |

You can use both: `99007.glb?form=fire&animations=all`.

> [!NOTE]
> Files are made when somebody asks for them the first time. That takes about a second, and a few seconds with all animations. After that they are kept. If you need many, ask for one after another: more than five a second for a while is answered with `429`.

## What is in a model

<!-- check https://raw.communitydragon.org/latest/cdragon/models/99007.json?form=fire . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `patch` | string | As in the address |
| `character` | string | The name of its folder |
| `skin` | number | The number of the skin or chroma, 0 for the base skin |
| `form` | string, null | The form this is about, `null` for the first one. Add `?form=` to read about another |
| `forms` | string[] | The other forms it can have |
| `parts` | string[] | The parts you see while it stands still. They have the same names in the file |
| `idle` | string, null | The animation of standing still |
| `animations` | object[] | All its animations |

<!-- check https://raw.communitydragon.org/latest/cdragon/models/99007.json animations[] -->

| Animation | Type | Meaning |
| --- | --- | --- |
| `name` | string | Riot's name for it, also in the file |
| `label` | string | The same in words: "Attack 1 to idle" |

## Everything that has a model

<!-- check https://raw.communitydragon.org/latest/cdragon/models/characters.json characters[] -->

| Field in `characters` | Type | Meaning |
| --- | --- | --- |
| `character` | string | The name of its folder, for the address |
| `champion` | number, optional | The champion's id |
| `skins` | number[] | The numbers of its skins and chromas |

## Show one with three.js

```js
import { AnimationMixer } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const { scene: model, animations } = await new GLTFLoader().loadAsync(
  "https://raw.communitydragon.org/latest/cdragon/models/103015.glb",
);
scene.add(model);

const mixer = new AnimationMixer(model);
mixer.clipAction(animations[0]).play();
// in your loop: mixer.update(secondsSinceLastFrame)
```

- Up is Y, a model looks towards +Z, and one unit is 100 of the game's. Ahri is about two units high.
- An animation is not playing when you load the file: the model stands in the pose it was made in.
- Glows, particles and moving surfaces are programs in the game. They are not in the files.

## Older patches

- Patches up to `16.23` have no skeletons and no animations on raw, so their models stand still in the pose they were made in. The `idle` in their `.json` is `null`.
- Patches before `9.7` have no models. The shapes are not on raw.
- `latest` changes with every patch. Use a number, such as `16.24`, for a page that must stay as it is.

[Maps](maps.md) are `.glb` files too. Teamfight Tactics has [its own models](../games/tft-models.md). The files these are made from are on the page about [models, animations and effects](effects.md).

[All games' models on one page](../getting-started/3d-models.md), with a page of code that shows any of them.
