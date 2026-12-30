---
title: Maps in 3D
description: Summoner's Rift, the Howling Abyss, Arena and every TFT board as .glb files, and how to read Riot's own .mapgeo files.
order: 12
---

# Maps in 3D

Every map of League as one `.glb` file, which browsers, Blender and game engines open as it is. The pictures have their full size, the light is in the colors of the shapes, and turrets, monsters and animals stand where the map has them. Effects such as fire and flowing water are programs in the game and are not in the files.

| Address below `https://raw.communitydragon.org/` | What it is | Size |
| --- | --- | --- |
| [`latest/cdragon/models/maps.json`](https://raw.communitydragon.org/latest/cdragon/models/maps.json) | The list of all maps | 74 KB |
| [`latest/cdragon/models/maps/map11/base_srx.glb`](https://raw.communitydragon.org/latest/cdragon/models/maps/map11/base_srx.glb) | Summoner's Rift of a normal match | 266 MB |
| [`latest/cdragon/models/maps/map12/base.glb`](https://raw.communitydragon.org/latest/cdragon/models/maps/map12/base.glb) | Howling Abyss | 54 MB |
| [`latest/cdragon/models/maps/map30/arenaa.glb`](https://raw.communitydragon.org/latest/cdragon/models/maps/map30/arenaa.glb) | One of the maps of Arena | 15 MB |
| [`latest/cdragon/models/maps/map22/base.glb`](https://raw.communitydragon.org/latest/cdragon/models/maps/map22/base.glb) | A board of Teamfight Tactics | 10 MB |

`latest`, `pbe` and all patches from `16.24` have them. To look at a map first, open [**3D maps**](https://explore.communitydragon.org/lol/latest/game/data/maps/mapgeometry/map11/?view=map) on explore. It shows the effects too, and its **Download .glb** button saves the map as you see it.

For the minimap, and for the positions of towers, camps and plants as numbers, see [Places on the map](map-places.md).

> [!NOTE]
> A map is made when somebody asks for it the first time, which takes up to ten seconds. After that it is kept. Ask for one after another: more than twelve in a minute are answered with `429`.

## Choose what is in a map

| Add to the address | What you get |
| --- | --- |
| `?layer=ocean` | Summoner's Rift as this dragon leaves it: `infernal`, `mountain`, `ocean`, `cloud`, `hextech` or `chemtech` |
| `?pit=tunnel` | Another shape of Baron's pit: `walled`, `tunnel` or `upgraded` |
| `?layer=arenaLater` | A TFT board as it is after the player has levelled up, if the board changes |
| `?figures=none` | Only the map, without turrets, monsters and animals |

You can use them together: `maps/map11/base_srx.glb?layer=infernal&pit=walled`. Which ones a map has is in `layers` and `pits` in the list.

## The list of maps

<!-- check https://raw.communitydragon.org/latest/cdragon/models/maps.json maps[] -->

| Field in `maps` | Type | Meaning |
| --- | --- | --- |
| `map` | string | The folder: `map11` for Summoner's Rift, `map12` for ARAM, `map22` for TFT, `map30` for Arena, `map453` for Classic Rift. `sr` has three test and event versions of Summoner's Rift |
| `version` | string | Which map of this folder, such as `base_srx` |
| `key` | string | Both in one: `map11/base_srx` |
| `file` | string | The address of the `.glb`, from the folder where the list is |
| `name` | string | Its English name. A map without a name has its `version` in words |
| `layers` | object[] | What you can choose with `?layer=`. `text` is the word for the address |
| `pits` | object[] | The same for `?pit=` |
| `start` | object | The `layer` and the `pit` you get without choosing, by their `bit` |
| `camera` | object | A good place to look from: `position`, and the point to look at in `target` |
| `mapgeo` | number | The size in bytes of Riot's file with the shape |

Show one with three.js:

```js
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const folder = "https://raw.communitydragon.org/latest/cdragon/models/";
const { maps } = await (await fetch(folder + "maps.json")).json();
const abyss = maps.find(({ key }) => key === "map12/base");

const { scene: world } = await new GLTFLoader().loadAsync(folder + abyss.file);
scene.add(world);

camera.position.set(...abyss.camera.position);
camera.lookAt(...abyss.camera.target);
```

Up is Y and one unit is 100 of the game's, as in [the models of champions](models.md).

## The files of the game

The rest of this page is for tools that read Riot's own files. Every map has two files:

| File | What it is |
| --- | --- |
| `game/data/maps/mapgeometry/{folder}/{map}.mapgeo` | The shape: vertices, triangles and which material each triangle wears |
| `game/data/maps/mapgeometry/{folder}/{map}.materials.bin.json` | The materials with their textures, the light, and rules for what shows when. A [bin file](../binfile.md) |

| Folder | Maps |
| --- | --- |
| [`map11/`](https://raw.communitydragon.org/latest/game/data/maps/mapgeometry/map11/) | Summoner's Rift. The one of a normal match is `base_srx`, the others are from events |
| [`map12/`](https://raw.communitydragon.org/latest/game/data/maps/mapgeometry/map12/) | Howling Abyss (`base`) and the other maps of ARAM |
| [`map22/`](https://raw.communitydragon.org/latest/game/data/maps/mapgeometry/map22/) | TFT: every arena and carousel |
| [`map30/`](https://raw.communitydragon.org/latest/game/data/maps/mapgeometry/map30/) | Arena |

The `.mapgeo` files are in `latest`, `pbe` and patches from 16.24. A TFT arena has 1 to 5 MB, Summoner's Rift 92 MB, or 35 MB when your program accepts gzip.

## Read the shape

Riot does not describe the format, and it changes: the maps of one patch have versions from 13 to 18, because an old map keeps the version it was made with. This reader knows them all. Save it as `mapgeo.py`; it needs only Python:

```python
import struct, sys

FORMATS = {1: "2f", 2: "3f", 4: "4B", 7: "2e", 8: "4e"}
USES = {0: "position", 2: "normal", 4: "color", 7: "uv", 14: "light_uv"}


class Reader:
    def __init__(self, data):
        self.data, self.at = data, 0

    def read(self, form):
        values = struct.unpack_from("<" + form, self.data, self.at)
        self.at += struct.calcsize("<" + form)
        return values if len(values) > 1 else values[0]

    def list(self, item):
        return [item() for _ in range(self.read("I"))]

    def bytes(self):
        size = self.read("I")
        self.at += size
        return self.data[self.at - size : self.at]

    def text(self):
        return self.bytes().decode()

    def picture(self):
        return {"file": self.text(), "scale": self.read("2f"), "shift": self.read("2f")}


def read_map(data):
    r = Reader(data)
    assert r.read("4s") == b"OEGM"
    version = r.read("I")
    assert 13 <= version <= 18, f"version {version}"
    if version >= 17:
        r.list(lambda: (r.read("I"), r.text()))
    else:
        r.text(), r.text()

    def layout():
        _, count = r.read("2I")
        pairs = [r.read("2I") for _ in range(15)]
        return [(USES.get(use), FORMATS[number]) for use, number in pairs[:count]]

    def buffer():
        r.read("B")
        return r.bytes()

    def part():
        r.read("I")
        name = r.text()
        first, count, _, _ = r.read("4I")
        return {"material": name, "first": first, "count": count}

    def mesh():
        m = {}
        vertices, buffers, first_layout = r.read("3I")
        m["inputs"] = [(r.read("I"), layouts[first_layout + i]) for i in range(buffers)]
        _, m["indices"], m["layers"] = r.read("IIB")
        if version >= 18:
            r.read("I")
        m["rule"] = r.read("I") if version >= 15 else 0
        m["parts"] = r.list(part)
        m["two_sided"] = r.read("B")
        m["low"], m["high"], m["world"] = r.read("3f"), r.read("3f"), r.read("16f")
        m["quality"] = r.read("B")
        m["change"] = r.read("B") if version >= 14 else 0
        m["flags"] = r.read("H" if version >= 16 else "B")
        m["light"], m["fixed_light"] = r.picture(), r.picture()
        if version >= 17:
            m["pictures"] = r.list(lambda: (r.read("I"), r.text()))
            r.read("4f")
        else:
            r.picture()
        return m

    layouts = r.list(layout)
    vertex_buffers = r.list(buffer)
    index_buffers = r.list(buffer)
    return {"vertices": vertex_buffers, "indices": index_buffers, "meshes": r.list(mesh)}


def values(geometry, mesh, use):
    """One value of every vertex, such as its position."""
    for buffer, layout in mesh["inputs"]:
        form = "<" + "".join(f if name == use else f"{struct.calcsize(f)}x" for name, f in layout)
        if any(name == use for name, _ in layout):
            return list(struct.iter_unpack(form, geometry["vertices"][buffer]))
    return []


if __name__ == "__main__":
    geometry = read_map(open(sys.argv[1], "rb").read())
    with open(sys.argv[2], "w") as out:
        start = 1
        for mesh in geometry["meshes"]:
            w = mesh["world"]
            places = values(geometry, mesh, "position")
            for x, y, z in places:
                a, b, c = (w[k] * x + w[k + 4] * y + w[k + 8] * z + w[k + 12] for k in range(3))
                out.write(f"v {-a} {b} {c}\n")
            index = struct.unpack(f"<{len(geometry['indices'][mesh['indices']]) // 2}H", geometry["indices"][mesh["indices"]])
            for part in mesh["parts"]:
                out.write(f"g {part['material']}\n")
                corners = index[part["first"] : part["first"] + part["count"]]
                for i in range(0, len(corners), 3):
                    out.write("f {} {} {}\n".format(*(start + corner for corner in corners[i : i + 3][::-1])))
            start += len(places)
```

It also turns a map into an `.obj` that Blender and most other 3D programs open:

```sh
curl --compressed -O https://raw.communitydragon.org/latest/game/data/maps/mapgeometry/map22/base.mapgeo
python3 mapgeo.py base.mapgeo base.obj
```

What the reader returns for each mesh:

| Field | Meaning |
| --- | --- |
| `parts` | Runs of triangles that wear one material: its name, the first index and how many |
| `low`, `high` | The box around the mesh in the world |
| `world` | A matrix that puts the vertices in the world, column after column |
| `layers`, `change`, `rule` | [When it shows](#what-shows-when) |
| `quality` | The graphics settings it shows with, a bit each. 16 is the best |
| `flags` | 1: lies on another mesh, like a stain. 2: bends the picture behind it. 8: a simpler stand-in for when "eye candy" is off |
| `light` | The [light painted for it](#light) |

- The game is left-handed, with y up. The script turns x around, so that the map is not mirrored in a right-handed program.
- `2e` and `4e` are numbers of 16 bits. The color is in the order blue, green, red, alpha.

## Find the texture

The name of a part's material is a key in `{map}.materials.bin.json`:

```json
"Maps/KitPieces/TFT/Materials/Base/Default/Bench_A_MAT": {
  "samplerValues": [
    { "TextureName": "DiffuseTexture", "texturePath": "assets/maps/kitpieces/tft/textures/base/bench_a.tex" }
  ],
  "paramValues": [{ "name": "TintColor", "value": [0.5, 0.5, 0.5, 1.0] }],
  "techniques": [{ "passes": [{ "shader": "Shaders/StaticMesh/DefaultEnv_Flat" }] }]
}
```

- `texturePath` follows the rule for [game files](../getting-started/asset-paths.md#rule-2-game-files): [`game/assets/maps/kitpieces/tft/textures/base/bench_a.png`](https://raw.communitydragon.org/latest/game/assets/maps/kitpieces/tft/textures/base/bench_a.png). A path such as `{64755455029cfb54}` is a [hash](../hashes.md) whose name nobody knows; the file is in `game/unknown/`.
- The picture is multiplied with `TintColor` times two, so 0.5 leaves it as it is.
- `blendEnable` in the pass makes a material see-through. `dstColorBlendFactor` says how: 1 adds light, 7 covers by the picture's alpha, and when it is missing the material is solid after all.
- Bushes on Summoner's Rift are grey in their texture. Their color comes from one small picture of the whole map, `mGrassTintTexture` in [`game/data/maps/shipping/map11/map11.bin.json`](https://raw.communitydragon.org/latest/game/data/maps/shipping/map11/map11.bin.json).

## Light

Most maps have their light painted in pictures. A mesh with one names it in `light`, and has a second place for each vertex, `light_uv`: multiply it with `scale` and add `shift`. Then the color of the map is

```text
texture × (light.rgb × lightMapColorScale + sunColor × slant × light.a)
```

`slant` is how much the surface faces `sunDirection`: the dot product with its normal, and 0 when that is negative. The settings of the light are in the materials file, in the entry with `__type` `MapSunProperties`, or for TFT arenas `MapLightingVolume`. Summoner's Rift has no such pictures: its light is part of the textures.

## What shows when

A file holds every version of its map at once, so drawing all of it gives a mess. `layers` has a bit for each version the mesh belongs to:

| Bit | Summoner's Rift | TFT arenas |
| --- | --- | --- |
| 1 | At the start | |
| 2 | Infernal | |
| 4 | Mountain | Stage 1 |
| 8 | Ocean | Stage 2 |
| 16 | Cloud | Stage 3 |
| 32 | Hextech | Stage 4 |
| 64 | Chemtech | Base |

- To see the map as a match starts, take the meshes with bit 1, and for an arena those with bit 64.
- On Summoner's Rift, `change` says what a mesh of the start does when a dragon changes the map: 0 stays, 1 leaves, 2 appears.
- `rule` is the [hash](../hashes.md) of an entry in the materials file that can hide the mesh as well: in a dragon's version, with another shape of the baron pit, or outside an event. Entries of `__type` `ChildMapVisibilityController` combine others: `ParentMode` 1 needs one of `Parents`, 3 none of them, and without it all of them.
- A TFT arena that changes when the player levels up often has both versions in the same bit. Their materials have `stencilEnable`: a material without color writes the number `StencilReferenceId`, and others show only before or only after that.

## What stands on the map

Turrets, inhibitors, monsters, shopkeepers, animals and the figures beside a TFT arena are not in the `.mapgeo`. The materials file lists them in its entries of `__type` `MapPlaceableContainer`, as `items`. This is a turret on the Howling Abyss, with the numbers rounded:

```json
"{cc789acd}": {
  "transform": [[-0.695, 0, 0.719, 0], [0, 1, 0, 0], [-0.719, 0, -0.695, 0], [7885.1, -159, 7773.9, 1]],
  "name": "{2801a50d}",
  "Character": {
    "CharacterRecord": "Characters/Turret/CharacterRecords/HA_Outer",
    "Skin": "Characters/Turret/Skins/Skin29"
  },
  "Team": { "Team": 200 }
}
```

There are three kinds:

| Kind | Which character | Which skin | Animation |
| --- | --- | --- | --- |
| Turrets, monsters, shopkeepers | `Character.Skin` | The number at its end | `CharacterMesh.IdleAnimationName` |
| Figures beside a TFT arena | `PropName` | `SkinID` | `IdleAnimationName` |
| Snails, poros and other animals, `type` 10 | `name` without `LevelProp_` and the number at its end | `mapObjectSkinID` | |

- The skin's file is `game/data/characters/{character}/skins/skin{number}.bin.json`, in small letters. [Models and effects](effects.md) explains what is in it. `skinScale` there makes the model larger or smaller, on top of `transform`.
- A skin number that is missing is 0. Without an animation it plays the first one the character has for standing still.
- `transform` has four rows. The last one is the place, in the left-handed world of the map.
- `Team` is 200 for red and 300 for what belongs to nobody. Blue has none.
- `mVisibilityFlags` is the same as `layers` of a mesh, and 255 when it is missing. `VisibilityController` is the same as `rule`.
- On Summoner's Rift the dragons wait beside the map. They come up at the item named `DragonCamp`.
- Some items are only there to be clicked on, like `tft_generic_interaction`: their material has an `Alpha` of 0.

## The effects of the map

Fires, snow, waterfalls, neon signs and often the floor of a TFT arena are effects. They are in the same `items`, with `__type` `MapParticle`. This is snow on the Howling Abyss:

```json
"{435f6808}": {
  "transform": [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [11065.7, -57, 5322.1, 1]],
  "name": "Env_MB_Snow_01_4",
  "system": "Maps/Particles/HA/Base/HA_Env_Snow_01",
  "groupName": "snow",
  "__type": "MapParticle"
}
```

- `system` is a key in the same materials file: the effect itself, a `VfxSystemDefinitionData`. [What is in an effect](effects.md#what-is-in-an-effect) explains its fields.
- `transform`, `mVisibilityFlags` and `VisibilityController` work as they do for figures. The matrix can also make the effect larger or turn it.
- `colorModulate` is a color to multiply the effect with.
- With `startDisabled` or `Transitional` it is not there from the start: the game turns it on when something happens, such as a dragon that changes the map.
- `eyeCandy` marks the ones that disappear when "eye candy" is off.

A TFT arena that changes when the player levels up has the effects of both versions too. An emitter with `stencilMode` 2 shows only where the number `StencilReferenceId` was written, and one with 3 only where it was not. The number is the same as in the [materials](#what-shows-when) of the arena.

Water that flows is not in these files as a shape. The game draws it.

## Other programs

[LtMAO](https://github.com/tarngaina/LtMAO) and [LeagueToolkit](https://github.com/LeagueToolkit/LeagueToolkit) read `.mapgeo` too.
