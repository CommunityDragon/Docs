---
title: Places on the map
description: Put the kills of a match on the minimap, and find where towers, camps, plants and minion paths are, for every patch.
order: 8.5
---

# Places on the map

Match data says where things happened as `x` and `y`. These files turn that into a dot on the minimap or the name of a place, and say what stands where:

| File | Size | What it holds |
| --- | --- | --- |
| [`cdragon/maps/en_us.json`](https://raw.communitydragon.org/latest/cdragon/maps/en_us.json) | 47 KB | Every map with its corners and its minimap pictures. In [all languages](../getting-started/locales.md) |
| [`cdragon/maps/places.json`](https://raw.communitydragon.org/latest/cdragon/maps/places.json) | 431 KB | Towers, camps, plants, paths and more, with their positions. One file for all languages |
| [`cdragon/maps/areas.json`](https://raw.communitydragon.org/latest/cdragon/maps/areas.json) | 3 MB, 110 KB as it is sent | Which part of the map each spot belongs to: a lane, the river, a jungle, a pit. One file for all languages |

They are in the folder of the patch: `https://raw.communitydragon.org/16.24/cdragon/maps/en_us.json`. For a match, take [the patch it was played on](riot-api.md#use-the-patch-of-the-match).

> [!NOTE]
> The files are new since 30 December 2026. `latest`, `pbe` and the newest patches got them first. The older patches follow in the next days, back to `8.16`. Until a patch has them, use `latest`: the corners of Summoner's Rift and ARAM are the same since `9.7`. [What each patch has](#what-each-patch-has)

## Put kills on the minimap

You need the first file and the timeline of the match, from `/lol/match/v5/matches/{matchId}/timeline` of the Riot API. A map has two corners in `bounds`: `low` is at the bottom left of the picture and `high` at the top right.

```text
left = (x - low[0]) / (high[0] - low[0])
top  = (high[1] - y) / (high[1] - low[1])
```

`left` and `top` go from 0 to 1. Multiply them with the width and the height of your picture. `y` grows upwards on the map and downwards in a picture, that is why it is turned around.

### JavaScript

```js
const RAW = "https://raw.communitydragon.org";

async function killsOnMap(match, timeline) {
  const patch = match.info.gameVersion.split(".").slice(0, 2).join(".");
  const { maps } = await (await fetch(`${RAW}/${patch}/cdragon/maps/en_us.json`)).json();
  const map = maps.find(({ id }) => id === match.info.mapId);
  const { bounds, minimaps } = map.versions.find(({ version }) => version === map.version);
  const { low, high } = bounds;

  const kills = timeline.info.frames
    .flatMap(({ events }) => events)
    .filter(({ type }) => type === "CHAMPION_KILL")
    .map(({ position, killerId, victimId, timestamp }) => ({
      left: (position.x - low[0]) / (high[0] - low[0]),
      top: (high[1] - position.y) / (high[1] - low[1]),
      killerId, victimId, timestamp,
    }));
  return { picture: `${RAW}/${patch}/${minimaps[0].picture}`, kills };
}
```

On a page, the browser can do the rest:

```html
<style>
  #map { position: relative; width: 512px }
  #map img { display: block; width: 100% }
  #map i { position: absolute; width: 8px; height: 8px; margin: -4px; border-radius: 50%; background: red }
</style>
<div id="map"></div>
<script type="module">
  const { picture, kills } = await killsOnMap(match, timeline);
  document.querySelector("#map").innerHTML = `<img src="${picture}">` + kills
    .map(({ left, top }) => `<i style="left: ${left * 100}%; top: ${top * 100}%"></i>`).join("");
</script>
```

### Python

This saves the picture as `kills.png`. It needs Pillow: `pip install pillow`.

```python
import io, json, urllib.request
from PIL import Image, ImageDraw

RAW = "https://raw.communitydragon.org"

def load(url):
    request = urllib.request.Request(url, headers={"User-Agent": "my-tool"})
    return urllib.request.urlopen(request).read()

match = json.load(open("match.json"))["info"]
timeline = json.load(open("timeline.json"))["info"]

patch = ".".join(match["gameVersion"].split(".")[:2])
maps = json.loads(load(f"{RAW}/{patch}/cdragon/maps/en_us.json"))["maps"]
game_map = next(m for m in maps if m["id"] == match["mapId"])
version = next(v for v in game_map["versions"] if v["version"] == game_map["version"])
low, high = version["bounds"]["low"], version["bounds"]["high"]

picture = Image.open(io.BytesIO(load(f"{RAW}/{patch}/{version['minimaps'][0]['picture']}"))).convert("RGB")
draw = ImageDraw.Draw(picture)
for frame in timeline["frames"]:
    for event in frame["events"]:
        if event["type"] == "CHAMPION_KILL":
            x, y = event["position"]["x"], event["position"]["y"]
            left = picture.width * (x - low[0]) / (high[0] - low[0])
            top = picture.height * (high[1] - y) / (high[1] - low[1])
            draw.ellipse((left - 4, top - 4, left + 4, top + 4), fill="red")
picture.save("kills.png")
```

Python's own `User-Agent` is refused with `403`, so the example sends another one.

### What has a position

| In the timeline | Position |
| --- | --- |
| `CHAMPION_KILL`, `CHAMPION_SPECIAL_KILL` | Where the champion died |
| `ELITE_MONSTER_KILL` | Where the monster died. It can have walked away from its pit |
| `BUILDING_KILL`, `TURRET_PLATE_DESTROYED` | Where the building stands |
| `participantFrames[].position` | Where each player is, once a minute |
| `WARD_PLACED`, `WARD_KILL` | None. The Riot API does not say where wards are |

### The right corners

Many tools have corners written in their code that were copied from old pages. These are the ones in the game's own files:

| Map | `low` | `high` |
| --- | --- | --- |
| 11, Summoner's Rift | 0, 0 | 14820.53, 14881.5 |
| 12, ARAM | -28.43, -19.03 | 12849.1, 12858.5 |
| 453, Classic Rift | 0, 0 | 15000, 15000 |

Those of the first two are the same in every patch since `9.7`. With other corners, everything on Summoner's Rift moves. This is how far 30 destroyed towers and inhibitors of real matches move on a picture of 512 pixels:

| Corners | Average | At most |
| --- | --- | --- |
| -120, -120 and 14870, 14980 | 3 pixels | 4.5 pixels |
| 0, 0 and 15000, 15000 | 3.4 pixels | 5.9 pixels |
| 0, 0 and 14850, 14850 | 0.7 pixels | 1.2 pixels |

The minimap is a drawing. Even with the right corners a tower can be up to four pixels beside the middle of its lane.

## Find a tower, a camp or a path

`places.json` has one list for each version of a map. The first file says which one is yours, in `places` of the version:

```js
const folder = "https://raw.communitydragon.org/16.24/cdragon/maps/";
const load = async (file) => (await fetch(folder + file)).json();
const [{ maps, monsters }, { places }] = await Promise.all([load("en_us.json"), load("places.json")]);

const rift = maps.find(({ id }) => id === 11);
const version = rift.versions.find(({ version }) => version === rift.version);
const list = places[version.places];

const tower = list.find(({ id }) => id === "tower/blue/top/outer");
tower.position; // [981, 10441]

const camps = list.filter(({ kind }) => kind === "camp");
const gromp = camps.find(({ id }) => id === "camp/order-owlbear");
monsters[gromp.monsters[0].key]; // "Gromp"
```

The formula for the minimap is the same as for kills: `position[0]` is `x` and `position[1]` is `y`.

### Which tower fell

The position in a `BUILDING_KILL` is the place of the building without the decimals. Allow a small difference, because in rare cases it is some units off:

```js
const buildingAt = ({ x, y }) => list.find(({ kind, position }) =>
  ["tower", "inhibitor"].includes(kind) && Math.hypot(position[0] - x, position[1] - y) < 20);

buildingAt({ x: 981, y: 10441 }).id; // "tower/blue/top/outer"
buildingAt({ x: 1172, y: 3583 }).id; // "inhibitor/blue/top"
```

### What is in the list

| `kind` | Its `id` | What it is |
| --- | --- | --- |
| `tower` | `tower/red/mid/nexus/left` | Team, lane and tier: `outer`, `inner`, `inhibitor` or `nexus` |
| `inhibitor`, `nexus` | `inhibitor/blue/bot`, `nexus/red` | |
| `camp` | `camp/baron` | See [Camps](#camps) |
| `plant` | `plant/plantloc12` | A spot where a plant can grow. The file does not say which plant |
| `ward-pad` | `ward-pad/0459c9eb` | `area` has the corners of its shape |
| `minion-spawn` | `minion-spawn/blue/mid` | Where the minions of a lane start |
| `minion-path` | `minion-path/mid` | `points` is the way they walk, from the blue base to the red one |
| `spawn`, `spawn-gate`, `shop` | `spawn/blue`, `shop/red` | Where players start, the gate in front of it, and the shop |
| `island` | `island/islandlocator1` | The places of the small maps of Arena |

<!-- check cdragon/maps/places.json places{}[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `kind` | string | See above. An `id` is there once in each list |
| `name` | string, null | The game's own name for it, not translated |
| `team` | number, null | 100 is blue, 200 is red, 300 belongs to nobody |
| `lane` | string, null | `top`, `mid` or `bot` |
| `tier` | string, null | Of a tower |
| `position` | number[] | `x` and `y` as in match data |
| `height` | number | How high the ground is there |
| `monsters` | object[], optional | Only camps. See [Camps](#camps) |
| `icon` | string, optional | Only camps: which icon the minimap uses |
| `level` | number, null, optional | Only camps: the game's `CampLevel`. Dragon, Baron, Voidgrubs and Rift Herald have 2 |
| `first`, `respawn` | null, optional | Only camps. The files do not know when a camp comes and how long it takes to come back |
| `stop` | number, optional | The second of the match after which a camp no longer comes. Voidgrubs and the Rift Herald have it |
| `points` | number[][], optional | Only `minion-path` |
| `area` | number[][], optional | Only `ward-pad` |
| `layers` | number, optional | Three plants of Arena have it |
| `script` | string, optional | Many plants of Arena belong to a set, and this names it. A match can use just one of the sets |

### Camps

The names in the ids are the game's old ones. `order` is the blue side and `chaos` the red side:

| `id` | Camp |
| --- | --- |
| `camp/order-blue`, `camp/chaos-blue` | Blue Sentinel |
| `camp/order-red`, `camp/chaos-red` | Red Brambleback |
| `camp/order-owlbear`, `camp/chaos-owlbear` | Gromp |
| `camp/order-wolves`, `camp/chaos-wolves` | Murk Wolves |
| `camp/order-wraiths`, `camp/chaos-wraiths` | Raptors |
| `camp/order-small-golems`, `camp/chaos-small-golems` | Krugs |
| `camp/baron-crab`, `camp/dragon-crab` | Rift Scuttler |
| `camp/dragon`, `camp/baron` | Dragons, Baron Nashor |
| `camp/horde`, `camp/sru-riftherald` | Voidgrubs, Rift Herald |

<!-- check cdragon/maps/places.json places{}[].monsters[] -->

| Field in `monsters` | Type | Meaning |
| --- | --- | --- |
| `key` | string | Its name is in `monsters` of the first file: `monsters["SRU_Gromp"]` |
| `record` | string | Its entry in the [game's own files](../binfile.md) |
| `position` | number[], null | Where this one stands. `null` for the dragons: take the position of the camp |
| `height` | number, null | |

In patches from `15.1` to `15.24`, Atakhan has two possible places in `spawns`.

## Say where a kill was

"In Baron's pit" or "in the jungle on the red side" says more than two numbers. The game splits its maps into squares of 50 units and knows for each square which part of the map it is. [`cdragon/maps/areas.json`](https://raw.communitydragon.org/latest/cdragon/maps/areas.json) has these squares for every map, since `10.9`:

```js
const folder = "https://raw.communitydragon.org/16.24/cdragon/maps/";
const load = async (file) => (await fetch(folder + file)).json();
const [{ maps }, { areas, layers }] = await Promise.all([load("en_us.json"), load("areas.json")]);

const rift = maps.find(({ id }) => id === 11);
const version = rift.versions.find(({ version }) => version === rift.version);
const grid = areas[version.areas];

function whereIs({ x, y }, layer) {
  const { key, rows } = layers[grid[layer]];
  const column = Math.floor((x - grid.low[0]) / grid.cell);
  const row = Math.floor((y - grid.low[1]) / grid.cell);
  return key[rows[row]?.[column]]?.id;
}

const position = { x: 5007, y: 10471 };
whereIs(position, "area"); // "river-top"
whereIs(position, "spot"); // "pit-baron"
whereIs(position, "line"); // "chaos-river"
```

The same in Python, which counts the kills of a match by area. `load` and the two files of the match are those of [the example above](#python):

```python
import collections

areas = json.loads(load(f"{RAW}/{patch}/cdragon/maps/areas.json"))
grid = areas["areas"][version["areas"]]
layer = areas["layers"][grid["area"]]

def where_is(x, y):
    column = int((x - grid["low"][0]) // grid["cell"])
    row = int((y - grid["low"][1]) // grid["cell"])
    if 0 <= row < len(layer["rows"]) and 0 <= column < len(layer["rows"][row]):
        return layer["key"][layer["rows"][row][column]]["id"]

kills = [event["position"] for frame in timeline["frames"] for event in frame["events"]
         if event["type"] == "CHAMPION_KILL"]
print(collections.Counter(where_is(kill["x"], kill["y"]) for kill in kills))
```

### What a square can say

There are up to five answers for each square. `order` is the blue side and `chaos` the red side.

| Layer | Its answers | What it says |
| --- | --- | --- |
| `area` | `lane-top`, `lane-mid`, `lane-bot`, `jungle-top`, `jungle-bot`, `river-top`, `river-bot`, `alcove-top`, `alcove-bot`, `base`, `base-perimeter-top`, `base-perimeter-bot`, `platform` | The part of the map. `jungle-top` is the jungle of both teams on the side of the top lane, and `platform` is where players start |
| `line` | `order-nexus`, `order-base`, `order-inner`, `order-outer`, `order-river` and the same with `chaos` | How far it is from the base, from tower to tower. `order-outer` goes from the blue inner towers to the outer ones, also in the jungle. `order-river` and `chaos-river` are between the outer towers of both teams |
| `spot` | `pit-baron`, `pit-dragon`, `camp-blue`, `camp-red`, `camp-gromp`, `camp-krugs`, `camp-murkwolves`, `camp-razorbeaks`, `near-turret`, `base-gates`, `no-interest` | A place worth a name. `camp-razorbeaks` are the Raptors. Pits and camps are there since `12.8` |
| `lane` | `top-order`, `mid-chaos`, `neutral-bot-order` and more | The nearest lane, and whose side of it |
| `ground` | `open`, `bush`, `wall`, `wall-bush`, `building` | What the ground is made of |

With `area` and `line` together you know whose jungle it is: `jungle-top` and `chaos-outer` is the red team's jungle on the side of the top lane.

- Summoner's Rift has all five. ARAM has `area`, `lane` and `ground`, on some of its maps `spot` too. Arena has only `ground`.
- A champion can die at the edge of a wall, so `ground` can say `wall` for a kill.

### Fields of the areas

<!-- check cdragon/maps/areas.json areas{} -->

| Field in `areas` | Type | Meaning |
| --- | --- | --- |
| `low` | number[] | `x` and `y` of the bottom left corner of the first square. It is not the corner of the minimap |
| `cell` | number | How wide a square is |
| `ground` | string | Which of the `layers` says what the ground is |
| `area`, `lane`, `spot`, `line` | string, optional | The same for the other four |
| `overlays` | string[], optional | Changes to the map that can happen in a match. See below |

<!-- check cdragon/maps/areas.json layers{} -->

| Field in `layers` | Type | Meaning |
| --- | --- | --- |
| `key` | object | What each letter means: `id`, and `name`, the game's own name or `null`. For `ground` also the game's `flags` |
| `rows` | string[] | One letter for each square. The first row is at the bottom of the map, the first letter at the left |

A dragon that changes the map moves walls and bushes. `overlays` of the file has these changes by name, such as `infernal`. Each is a list of rectangles with the column `x` and the row `y` of their first square, and new rows for one or more layers. The game has more of them than a normal match uses.

## Fields of the maps

<!-- check cdragon/maps/en_us.json maps[] -->

| Field in `maps` | Type | Meaning |
| --- | --- | --- |
| `id` | number | `mapId` in match data |
| `key` | string | The game's folder: `map11` |
| `name` | string | Translated |
| `version` | string, null | Which of the `versions` a normal match uses |
| `modes` | string[] | [Code names](queues-and-maps.md#code-names) of the modes that use this map |
| `layers` | object | The game's numbers for the maps of the dragons: `"2"` is Infernal. The [3D maps](maps.md#what-shows-when) use them |
| `versions` | object[] | See the next table |

Maps that the game no longer has are only in the older patches.

<!-- check cdragon/maps/en_us.json maps[].versions[] -->

| Field in `versions` | Type | Meaning |
| --- | --- | --- |
| `version` | string | `base_srx` is Summoner's Rift as you know it. The others are from events and modes |
| `bounds` | object | The corners `low` and `high`, each with `x` and `y` |
| `minimaps` | object[] | Its pictures. The first one is the normal one |
| `places` | string | Which list in `places.json` belongs to it |
| `areas` | string, null | Which entry in `areas.json` belongs to it |

<!-- check cdragon/maps/en_us.json maps[].versions[].minimaps[] -->

| Field in `minimaps` | Type | Meaning |
| --- | --- | --- |
| `picture` | string | Path in the folder of the patch: `https://raw.communitydragon.org/16.24/` and the `picture` |
| `layer` | string, null | `base` is the map before a dragon changes it. `mountain`, `ocean`, `cloud` and `hextech` are after that. Older patches have `infernal` and `chemtech` too |
| `pit` | number, null | Which shape Baron's pit has, 1 to 3 |
| `size` | number[], null | How large the game draws the picture on the ground. For the formula you need `bounds` |

- ARAM has several maps: `base`, `bilgewater`, `bloom` and `crepe`. All have the same corners, so the dots are right on every one of their pictures.
- The whole map of Arena has no picture, so `minimaps` is empty there. Each of its small maps has one, and its own corners: `arenaa` to `arenag`.

## What each patch has

| Since patch | What came |
| --- | --- |
| `8.16` | The pictures of the minimap. `bounds` and `places` are `null` |
| `9.7` | Corners, towers, inhibitors, nexuses, spawns, shops and minion paths of Summoner's Rift and the Howling Abyss |
| `10.3` | Spawn gates |
| `10.9` | [The areas](#say-where-a-kill-was) |
| `10.14` | Places of Nexus Blitz, until `16.16` |
| `13.11` | 60 spots for plants on Summoner's Rift |
| `13.14` | Arena |
| `15.1` | Jungle camps |
| `15.17` | The health relics of ARAM, as `camp` |
| `16.1` | 70 spots for plants and 12 ward pads on Summoner's Rift |
| `16.15` | Classic Rift with its camps |

- The Twisted Treeline has only a picture, until `10.3`.
- In `12.9` the towers of the Howling Abyss moved by about 20 units. Take the file of the match's patch and you need not think about it.

In TypeScript the files are `LeagueMapsFile`, `LeagueMapPlaces` and `LeagueMapAreas`. [Types for your language](../types.md) has them for C#, Python, Go and others too.

To see a map from all sides, there are [Maps in 3D](maps.md).
