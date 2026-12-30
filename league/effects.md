---
title: Models and effects
description: The 3D model, skeleton, animations and visual effects of a skin, and how the files point to each other.
order: 11
---

# Models and effects

To look at a skin in 3D you need none of this: open its folder on explore, such as [Ahri's](https://explore.communitydragon.org/lol/latest/game/assets/characters/ahri/skins/base/), and press "View in 3D". The viewer plays the animations and every effect in the list. To use one in your own page or program, take [the finished `.glb`](models.md): the model, its textures and the idle animation in one file, such as [Ahri's](https://cdn.communitydragon.org/latest/champion/ahri/model). You need no `skin0.bin` for that. This page is for tools that read the files themselves.

| File | What it is | On raw since |
| --- | --- | --- |
| `.skn` | The model. The folder of the same name next to it has its parts as `.obj`, those since 9.7 | 10.12 |
| `.skl` | The skeleton that moves it | 16.24 |
| `.anm` | One animation | 16.24 |
| `.scb`, `.sco` | A shape that an effect is made of, such as a ring or a cone | 16.24 |
| `.mapgeo` | A whole map, see [Maps in 3D](maps.md) | 16.24 |
| `.tex` | A texture. On raw it is a `.png` | always |

`latest` and `pbe` have them all. Patches before 16.24 have only the models and the textures.

## Start at the skin's bin file

Every skin and chroma has a [bin file](../binfile.md) that names all the others:

```text
game/data/characters/{name}/skins/skin{n}.bin.json
```

`{name}` is the champion's `alias` in lower case, and `{n}` is the [skin's number](skins.md#the-id), without zeros in front: [`ahri/skins/skin0.bin.json`](https://raw.communitydragon.org/latest/game/data/characters/ahri/skins/skin0.bin.json) is base Ahri.

The entry with `__type` `SkinCharacterDataProperties` is the skin. It holds:

| Field | What it leads to |
| --- | --- |
| `skinMeshProperties.simpleSkin` | The model |
| `skinMeshProperties.skeleton` | The skeleton |
| `skinMeshProperties.texture` | The texture. `materialOverride` has others for single parts of the model |
| `skinMeshProperties.initialSubmeshToHide` | Parts that are hidden at first, separated by spaces |
| `skinAnimationProperties.animationGraphData` | An entry in `game/data/characters/{name}/animations/skin{n}.bin.json` with every animation |
| `mResourceResolver` | The list of effects, further down in the same file |

Paths of files follow the rule for [game files](../getting-started/asset-paths.md#rule-2-game-files): lower case, `game/` in front, `.png` instead of `.tex`.

## Find an effect

An effect has a short name, such as `Ahri_Q_mis` for the orb of her Q. The skins of a champion share the short names, and each gives them its own effects. To get from the name to the effect:

1. In the skin's file, take the entry with `__type` `ResourceResolver`. Its `resourceMap` turns the short name into the key of an entry.
2. Look for that key in the skin's file.
3. If it is not there, look in the champion's shared file, [`game/data/characters/ahri/ahri_multi.bin.json`](https://raw.communitydragon.org/latest/game/data/characters/ahri/ahri_multi.bin.json).

Most effects are in the shared file, because a chroma uses the effects of its skin. In the game they are spread over many files, one for each set of skins that share something. CommunityDragon puts them together, so you need one file per champion. It can be large: Ahri's has 14 MB, or 2 MB when your program accepts gzip.

```js
const GAME = "https://raw.communitydragon.org/latest/game/";
const read = async (path) => (await fetch(GAME + path)).json();

async function effects(champion, skin) {
  const folder = `data/characters/${champion}/`;
  const own = await read(`${folder}skins/skin${skin}.bin.json`);
  const shared = await read(`${folder}${champion}_multi.bin.json`);
  const { resourceMap } = Object.values(own).find((entry) => entry.__type === "ResourceResolver");
  return new Map(Object.entries(resourceMap).map(([name, key]) => [name, own[key] ?? shared[key]]));
}

const ahri = await effects("ahri", 0);
const orb = ahri.get("Ahri_Q_mis");
orb.complexEmitterDefinitionData.map((emitter) => emitter.emitterName);
// ["GroundDarkness", "OverlayGlow", "Inner_Light3", …], 16 in all
```

```python
import gzip, json, urllib.request

GAME = "https://raw.communitydragon.org/latest/game/"

def read(path):
    request = urllib.request.Request(GAME + path, headers={"User-Agent": "my-effects-tool", "Accept-Encoding": "gzip"})
    with urllib.request.urlopen(request) as answer:
        body = answer.read()
        return json.loads(gzip.decompress(body) if answer.headers["Content-Encoding"] == "gzip" else body)

def effects(champion, skin):
    folder = f"data/characters/{champion}/"
    own, shared = read(f"{folder}skins/skin{skin}.bin.json"), read(f"{folder}{champion}_multi.bin.json")
    names = next(e for e in own.values() if isinstance(e, dict) and e.get("__type") == "ResourceResolver")["resourceMap"]
    return {name: own.get(key) or shared.get(key) for name, key in names.items()}

len(effects("ahri", 0)["Ahri_Q_mis"]["complexEmitterDefinitionData"])  # 16
```

A few names lead nowhere. `{00000000}` means that this skin has no such effect. The others belong to another champion or to the map, and their key says whose they are: `Characters/Kayn/Skins/Skin0/…` is in Kayn's files.

## What is in an effect

An effect (`VfxSystemDefinitionData`) is a list of **emitters** that all start together. Each emitter sends out particles of one kind: one draws the glow, one the smoke, one the sparks.

| Field of the effect | Meaning |
| --- | --- |
| `particleName` | Its full name, such as `Ahri_Base_Q_mis` |
| `complexEmitterDefinitionData` | The emitters |
| `soundOnCreateDefault` | The sound it starts with, as an [event name](../sounds.md) |
| `soundPersistentDefault` | The sound that goes on while it is there |
| `buildUpTime` | Seconds it has already been running when it first shows |

Riot does not describe these fields. An emitter can have over a hundred. Below are the ones most emitters use; the [LoL Meta Wiki](https://meta-wiki.leaguetoolkit.dev) explains all of them, with their default values.

### When particles come and go

| Field | Meaning |
| --- | --- |
| `rate` | Particles per second. With `isSingleParticle`, all of them at once and only one time |
| `lifetime` | The second at which the emitter stops, counted from the start of the effect. When missing, it goes on as long as the effect is there |
| `particleLifetime` | Seconds each particle lives. Below 0: until the effect ends |
| `particleLinger` | Seconds the particles stay when the effect ends |
| `timeBeforeFirstEmission` | Seconds to wait before the first one |

### Where they are and how they move

| Field | Meaning |
| --- | --- |
| `EmitterPosition` | Place of the emitter, as x, y (up) and z |
| `SpawnShape` | Where around it particles appear: a fixed offset, a box, a cylinder or a sphere |
| `bindWeight` | 1: particles move along with the effect. 0: they stay where they appeared |
| `birthVelocity`, `worldAcceleration`, `birthDrag` | Speed, pull and braking |
| `birthOrbitalVelocity` | Turns around the centre |
| `fieldCollectionDefinition` | Forces such as noise and attraction |
| `birthRotation0`, `birthRotationalVelocity0` | Angle and turning speed, in degrees |
| `birthScale0`, `scale0` | Size at the start, and what it is multiplied by afterwards |

### What they look like

| Field | Meaning |
| --- | --- |
| `texture` | The picture |
| `texDiv`, `numFrames` | The picture is a sheet with this many columns and rows, and this many frames are used |
| `birthColor`, `Color` | Red, green, blue and alpha from 0 to 1. Both are multiplied with the picture |
| `particleColorTexture` | A picture to take colours from, instead of or on top of `Color` |
| `blendMode` | How it is drawn over the scene. 4 adds light, for glows and sparks. 1 covers what is behind, for smoke and shadows |
| `pass` | Order of drawing: higher is later, so on top |
| `primitive` | What is drawn. When missing, a flat picture that faces the camera |
| `alphaErosionDefinition` | Makes the picture dissolve, along the pattern of a second picture |
| `textureMult` | A second picture multiplied with the first |
| `birthUvScrollRate`, `emitterUvScrollRate` | Speed at which the picture slides |
| `isGroundLayer` | 1 for what lies on the ground |

| `primitive` | Draws |
| --- | --- |
| `VfxPrimitiveArbitraryQuad` | A flat picture that is turned freely, such as a circle on the ground |
| `VfxPrimitiveMesh` | A shape from a `.scb` file, or a model with its own skeleton and animation |
| `VfxPrimitiveAttachedMesh` | The champion's model once more, with another texture. `mSubmeshesToDraw` says which parts |
| `VfxPrimitiveCameraTrail`, `VfxPrimitiveArbitraryTrail` | A trail behind a moving effect |
| `VfxPrimitiveRay`, `VfxPrimitiveBeam` | A ray, or a beam between two places |
| `VfxPrimitivePlanarProjection` | A picture projected on the ground |

An emitter can also start other effects: `childParticleSetDefinition` holds their short names in `effectKey`, and the bones they appear at.

## Values that change

A plain number is written as it is. Most fields hold an object instead:

```json
{
  "constantValue": 1.0,
  "dynamics": {
    "times": [0.0, 0.2, 1.0],
    "values": [0.0, 1.0, 0.0],
    "__type": "VfxAnimatedFloatVariableData"
  },
  "__type": "ValueFloat"
}
```

- Without `dynamics`, use `constantValue`.
- `times` go from 0 to 1, the start and the end of a life, with a value for each. Values in between are mixed. Fields that start with `birth` follow the life of the emitter, and `Color` and `scale0` that of the particle.
- `probabilityTables` make it random. The value is multiplied by a random number, and `keyValues` are its lowest and highest: `[-1, 1]` turns a speed of 30 into anything from -30 to 30. For a value with x, y and z there is one table for each, and an empty table changes nothing.

## Effects in an animation

Animations say when an effect starts. In `animations/skin{n}.bin.json`, each clip of `mClipDataMap` has its file in `mAnimationResourceData.mAnimationFilePath` and its events in `mEventDataMap`. An event of `__type` `ParticleEventData` has the short name in `mEffectKey`, the frame in `mStartFrame` and the bones in `mParticleEventDataPairList`.

## Open the files in other programs

[LtMAO](https://github.com/tarngaina/LtMAO) and [LeagueToolkit](https://github.com/LeagueToolkit/LeagueToolkit) work with Riot's own files and can open `.skn`, `.skl`, `.anm`, `.scb` and `.bin`. To get a whole folder at once, use [**Download folder**](../getting-started/bulk-downloads.md#download-one-folder) on explore.
