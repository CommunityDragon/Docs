---
title: 3D models
description: Models of League, Teamfight Tactics, VALORANT, 2XKO and Legends of Runeterra as .glb files, with a page that shows any of them.
order: 7
---

# 3D models

We turn the models of all five games into `.glb` files. Browsers, Blender and game engines open them as they are: shape, skeleton, pictures and animations are in one file.

| Game | What there is | One of them | The list |
| --- | --- | --- | --- |
| [League](../league/models.md) | Skins, chromas, monsters, minions, turrets, pets and wards, for every patch since `9.7`, and [maps](../league/maps.md) since `16.24` | [`/latest/champion/ahri/model`](https://cdn.communitydragon.org/latest/champion/ahri/model) | [`characters.json`](https://raw.communitydragon.org/latest/cdragon/models/characters.json) |
| [Teamfight Tactics](../games/tft-models.md) | Champions, monsters, little legends and arenas, since `19.2` | [`/tft/latest/champion/ahri/model`](https://cdn.communitydragon.org/tft/latest/champion/ahri/model) | [`models.json`](https://static.communitydragon.org/tft/latest/cdragon/models/models.json) |
| [VALORANT](../games/valorant-models.md) | Weapon skins, knives, gun buddies, agents and [maps](../games/valorant-models.md#maps), since `13.11` | [`/val/latest/agent/jett/model`](https://cdn.communitydragon.org/val/latest/agent/jett/model) | [`models.json`](https://static.communitydragon.org/val/latest/cdragon/models/models.json) |
| [2XKO](../games/2xko-models.md) | Fighters, skins, what they fight with and [stages](../games/2xko-models.md#stages), since `1.3.3` | [`/2xko/latest/fighter/ahri/model`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/model) | [`models.json`](https://static.communitydragon.org/2xko/latest/cdragon/models/models.json) |
| [Legends of Runeterra](../games/runeterra-models.md) | Guardians and boards, since `7.11.16` | [`/lor/latest/guardian/gloomtooth/model`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model) | [`models.json`](https://static.communitydragon.org/lor/latest/cdragon/models/models.json) |

The addresses in the third column are [short links](../cdn.md) on `https://cdn.communitydragon.org`. They lead to the file.

On explore you can look at the models of [League](https://explore.communitydragon.org/lol/latest/?view=skins), [Teamfight Tactics](https://explore.communitydragon.org/tft/latest/?view=models), [VALORANT](https://explore.communitydragon.org/val/latest/?view=models), [2XKO](https://explore.communitydragon.org/2xko/latest/?view=models) and [Runeterra](https://explore.communitydragon.org/lor/latest/?view=models), and save the ones you like.

## Pictures of a model

For a thumbnail, a sticker or a video, let explore draw the model for you. Turn it, choose an animation and a colour, hide the parts you do not want, and press **Download**. All of these have a transparent background:

| | What you get |
| --- | --- |
| **Picture** | A PNG of what you see, 2,048 pixels on its longer side |
| **Moving picture** | The animation once round, as a WebP that never stops, 512 pixels on its longer side. Safari makes a PNG that moves, with 384 pixels. A very long animation ends after about 16 seconds, in Safari after 10 |
| **Pictures for a video** | Each picture of the animation as a PNG, in a zip whose name says how many there are in a second. Video programs read them as an image sequence |

Glows look as in the game on a dark background, and pale on a white one.

## Put one on a page

[`<model-viewer>`](https://modelviewer.dev) shows a model without any code of your own:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer
  src="https://cdn.communitydragon.org/latest/champion/ahri/model"
  autoplay camera-controls environment-image="neutral"
  style="width: 400px; height: 500px"></model-viewer>
```

`animation-name` chooses an animation and `variant-name` a colour. The page of each game says which ones there are.

## A page of your own with three.js

This is a complete page. It works with every model of every game:

```html
<!doctype html>
<style>body { margin: 0; background: #1b1d22 }</style>
<script type="importmap">
  { "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/"
  } }
</script>
<script type="module">
  import * as THREE from "three";
  import { OrbitControls } from "three/addons/controls/OrbitControls.js";
  import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
  import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

  const file = "https://cdn.communitydragon.org/latest/champion/ahri/model";

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(innerWidth, innerHeight);
  document.body.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment()).texture;

  const { scene: model, animations } = await new GLTFLoader().loadAsync(file);
  scene.add(model);

  // models are of all sizes: put the camera where this one fits
  const box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, size / 100, size * 100);
  camera.position.copy(center).add(new THREE.Vector3(0, 0, size * 1.5));
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(center);

  const mixer = new THREE.AnimationMixer(model);
  if (animations[0]) mixer.clipAction(animations[0]).play();

  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    mixer.update((now - last) / 1000);
    last = now;
    controls.update();
    renderer.render(scene, camera);
  });
</script>
```

## What differs between the games

| | League | Teamfight Tactics | VALORANT | 2XKO | Runeterra |
| --- | --- | --- | --- | --- | --- |
| Size | One unit is 100 of the game's | Metres | Metres | Metres | The game's own: a board is 3.5 wide, a guardian 0.2 to 0.3 tall |
| Light | Needs some | Needs some | Needs some, best with an environment picture. Painted on for maps | Painted on, your lights change nothing | Painted on too |
| Colours | A chroma is a model of its own | A model of its own | All in one file | All in one file | A model of its own |
| Animations | One, or all with `?animations=all` | All | Of agents and some buddies | Twelve | All of guardians, none of boards |

Up is Y in all of them. Files with all colours in one use `KHR_materials_variants`: three.js has [an example that switches them](https://threejs.org/examples/#webgl_loader_gltf_variants), and Blender shows them after you switch on "Material Variants" in the settings of its glTF add-on.

Glows, smoke and moving surfaces are programs in the games and not in the files.

## Before you use them

The models belong to Riot Games. Riot's [Legal Jibber Jabber](https://www.riotgames.com/en/legal) says what fan projects may do with them.
