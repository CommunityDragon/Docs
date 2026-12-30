---
title: 地图上的位置
description: 把一场对局的击杀画到小地图上，并查到每个版本里防御塔、野怪营地、植物和小兵路线的位置。
order: 8.5
---

# 地图上的位置

对局数据用 `x` 和 `y` 记录事情发生在哪里。下面的文件能把它们变成小地图上的一个点或一个地点的名字，并告诉你每个位置上有什么：

| 文件 | 大小 | 内容 |
| --- | --- | --- |
| [`cdragon/maps/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/maps/zh_cn.json) | 47 KB | 每张地图的边界和小地图图片，有[所有语言](../getting-started/locales.md) |
| [`cdragon/maps/places.json`](https://raw.communitydragon.org/latest/cdragon/maps/places.json) | 431 KB | 防御塔、野怪营地、植物、路线等的位置，所有语言共用一个文件 |
| [`cdragon/maps/areas.json`](https://raw.communitydragon.org/latest/cdragon/maps/areas.json) | 3 MB，传输时 110 KB | 每个位置属于地图的哪个部分：兵线、河道、野区还是龙坑。所有语言共用一个文件 |

它们在版本文件夹里：`https://raw.communitydragon.org/16.24/cdragon/maps/zh_cn.json`。读取对局时，请用[对局所在的版本](riot-api.md#使用对局所在的版本)。

> [!NOTE]
> 这些文件从 2026 年 12 月 30 日开始提供。`latest`、`pbe` 和最新的几个版本最先有，更早的版本（最早到 `8.16`）会在接下来的几天里陆续补上。还没有补上的版本可以先用 `latest`：召唤师峡谷和极地大乱斗的边界从 `9.7` 起都一样。[每个版本有什么](#每个版本有什么)

## 把击杀画到小地图上

你需要上面的第一个文件和对局的时间线，时间线来自 Riot API 的 `/lol/match/v5/matches/{matchId}/timeline`。每张地图的 `bounds` 里有两个角：`low` 是图片的左下角，`high` 是右上角。

```text
left = (x - low[0]) / (high[0] - low[0])
top  = (high[1] - y) / (high[1] - low[1])
```

`left` 和 `top` 在 0 到 1 之间，乘以图片的宽和高就是像素位置。地图上的 `y` 向上增加，图片里则向下增加，所以要反过来算。

### JavaScript

```js
const RAW = "https://raw.communitydragon.org";

async function killsOnMap(match, timeline) {
  const patch = match.info.gameVersion.split(".").slice(0, 2).join(".");
  const { maps } = await (await fetch(`${RAW}/${patch}/cdragon/maps/zh_cn.json`)).json();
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

在网页里，剩下的交给浏览器：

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

这段代码把结果保存成 `kills.png`。需要先安装 Pillow：`pip install pillow`。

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
maps = json.loads(load(f"{RAW}/{patch}/cdragon/maps/zh_cn.json"))["maps"]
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

Python 默认的 `User-Agent` 会得到 `403`，所以例子里换了一个。

### 哪些数据带有位置

| 时间线里的内容 | 位置 |
| --- | --- |
| `CHAMPION_KILL`、`CHAMPION_SPECIAL_KILL` | 英雄阵亡的地方 |
| `ELITE_MONSTER_KILL` | 野怪死亡的地方，可能已经离开巢穴 |
| `BUILDING_KILL`、`TURRET_PLATE_DESTROYED` | 建筑所在的地方 |
| `participantFrames[].position` | 每名玩家的位置，每分钟一次 |
| `WARD_PLACED`、`WARD_KILL` | 没有。Riot API 不提供守卫的位置 |

### 正确的边界

很多工具把边界直接写在代码里，数字是从旧资料里抄来的。游戏文件里的边界是：

| 地图 | `low` | `high` |
| --- | --- | --- |
| 11，召唤师峡谷 | 0, 0 | 14820.53, 14881.5 |
| 12，极地大乱斗 | -28.43, -19.03 | 12849.1, 12858.5 |
| 453，经典召唤师峡谷 | 0, 0 | 15000, 15000 |

前两张地图的边界从 `9.7` 起在每个版本里都一样。如果用别的数字，召唤师峡谷上的所有点都会偏移。下面是真实对局中 30 座被摧毁的防御塔和召唤水晶，在 512 像素的图片上偏移的距离：

| 边界 | 平均 | 最多 |
| --- | --- | --- |
| -120, -120 和 14870, 14980 | 3 像素 | 4.5 像素 |
| 0, 0 和 15000, 15000 | 3.4 像素 | 5.9 像素 |
| 0, 0 和 14850, 14850 | 0.7 像素 | 1.2 像素 |

小地图是画出来的。即使边界正确，防御塔也可能偏离兵线中间最多四个像素。

## 查找防御塔、野怪营地和路线

`places.json` 里，每个地图版本对应一个列表。用哪一个，写在第一个文件里该版本的 `places`：

```js
const folder = "https://raw.communitydragon.org/16.24/cdragon/maps/";
const load = async (file) => (await fetch(folder + file)).json();
const [{ maps, monsters }, { places }] = await Promise.all([load("zh_cn.json"), load("places.json")]);

const rift = maps.find(({ id }) => id === 11);
const version = rift.versions.find(({ version }) => version === rift.version);
const list = places[version.places];

const tower = list.find(({ id }) => id === "tower/blue/top/outer");
tower.position; // [981, 10441]

const camps = list.filter(({ kind }) => kind === "camp");
const gromp = camps.find(({ id }) => id === "camp/order-owlbear");
monsters[gromp.monsters[0].key]; // "魔沼蛙"
```

画到小地图上的公式和击杀一样：`position[0]` 是 `x`，`position[1]` 是 `y`。

### 哪座塔被摧毁了

`BUILDING_KILL` 里的位置就是建筑的位置，去掉了小数。偶尔会差几个单位，所以比较时要留一点余地：

```js
const buildingAt = ({ x, y }) => list.find(({ kind, position }) =>
  ["tower", "inhibitor"].includes(kind) && Math.hypot(position[0] - x, position[1] - y) < 20);

buildingAt({ x: 981, y: 10441 }).id; // "tower/blue/top/outer"
buildingAt({ x: 1172, y: 3583 }).id; // "inhibitor/blue/top"
```

### 列表里有什么

| `kind` | `id` 的例子 | 是什么 |
| --- | --- | --- |
| `tower` | `tower/red/mid/nexus/left` | 防御塔，依次是队伍、分路和层级：`outer`（外塔）、`inner`（内塔）、`inhibitor`（召唤水晶前的塔）或 `nexus`（水晶枢纽前的塔） |
| `inhibitor`、`nexus` | `inhibitor/blue/bot`、`nexus/red` | 召唤水晶、水晶枢纽 |
| `camp` | `camp/baron` | 见[野怪营地](#野怪营地) |
| `plant` | `plant/plantloc12` | 可能长出植物的地点。文件里没有写是哪种植物 |
| `ward-pad` | `ward-pad/0459c9eb` | 放置守卫的特殊区域，`area` 是它各个角的位置 |
| `minion-spawn` | `minion-spawn/blue/mid` | 小兵出发的地点 |
| `minion-path` | `minion-path/mid` | 小兵的路线，`points` 从蓝方基地一直排到红方基地 |
| `spawn`、`spawn-gate`、`shop` | `spawn/blue`、`shop/red` | 玩家出生点、出生点前的门和商店 |
| `island` | `island/islandlocator1` | 斗魂竞技场各个小地图的位置 |

<!-- check cdragon/maps/places.json places{}[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`kind` | string | 见上表。`id` 在每个列表里只出现一次 |
| `name` | string, null | 游戏内部的名称，没有翻译 |
| `team` | number, null | 100 是蓝方，200 是红方，300 不属于任何一方 |
| `lane` | string, null | `top`、`mid` 或 `bot` |
| `tier` | string, null | 防御塔的层级 |
| `position` | number[] | `x` 和 `y`，和对局数据一致 |
| `height` | number | 这里的地面高度 |
| `monsters` | object[], optional | 只有营地才有，见[野怪营地](#野怪营地) |
| `icon` | string, optional | 只有营地才有：小地图使用哪个图标 |
| `level` | number, null, optional | 只有营地才有：游戏里的 `CampLevel`。小龙、纳什男爵、虚空巢虫和峡谷先锋是 2 |
| `first`、`respawn` | null, optional | 只有营地才有。文件里没有写野怪首次出现和重新出现的时间 |
| `stop` | number, optional | 对局进行到这一秒之后，营地不再刷新。虚空巢虫和峡谷先锋才有 |
| `points` | number[][], optional | 只有 `minion-path` 才有 |
| `area` | number[][], optional | 只有 `ward-pad` 才有 |
| `layers` | number, optional | 只有斗魂竞技场的三株植物有 |
| `script` | string, optional | 斗魂竞技场的很多植物分成几组，这里是组的名称。一场对局可能只用其中一组 |

### 野怪营地

`id` 用的是游戏里的旧名称，`order` 是蓝方，`chaos` 是红方：

| `id` | 营地 |
| --- | --- |
| `camp/order-blue`、`camp/chaos-blue` | 苍蓝雕纹魔像 |
| `camp/order-red`、`camp/chaos-red` | 绯红印记树怪 |
| `camp/order-owlbear`、`camp/chaos-owlbear` | 魔沼蛙 |
| `camp/order-wolves`、`camp/chaos-wolves` | 暗影狼 |
| `camp/order-wraiths`、`camp/chaos-wraiths` | 锋喙鸟 |
| `camp/order-small-golems`、`camp/chaos-small-golems` | 石甲虫 |
| `camp/baron-crab`、`camp/dragon-crab` | 峡谷迅捷蟹 |
| `camp/dragon`、`camp/baron` | 小龙、纳什男爵 |
| `camp/horde`、`camp/sru-riftherald` | 虚空巢虫、峡谷先锋 |

<!-- check cdragon/maps/places.json places{}[].monsters[] -->

| `monsters` 里的字段 | 类型 | 含义 |
| --- | --- | --- |
| `key` | string | 名称在第一个文件的 `monsters` 里：`monsters["SRU_Gromp"]` |
| `record` | string | 在[游戏自己的文件](../binfile.md)里的条目 |
| `position` | number[], null | 这只野怪站的位置。小龙是 `null`，请用营地的位置 |
| `height` | number, null | |

在 `15.1` 到 `15.24` 的版本里，厄塔汗有两个可能出现的地点，写在 `spawns` 里。

## 判断击杀发生在哪个区域

“在男爵坑里”“在红色方的上半野区”，比两个数字更容易理解。游戏把地图分成边长 50 个单位的方格，并记录了每一格属于地图的哪个部分。[`cdragon/maps/areas.json`](https://raw.communitydragon.org/latest/cdragon/maps/areas.json) 收录了每张地图的这些方格，从 `10.9` 起都有：

```js
const folder = "https://raw.communitydragon.org/16.24/cdragon/maps/";
const load = async (file) => (await fetch(folder + file)).json();
const [{ maps }, { areas, layers }] = await Promise.all([load("zh_cn.json"), load("areas.json")]);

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

下面用 Python 统计一场对局里每个区域的击杀数。`load` 和对局的两个文件与[上面的例子](#python)相同：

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

### 一个方格能告诉你什么

每个方格最多有五个答案。`order` 是蓝色方，`chaos` 是红色方。

| 图层 | 可能的答案 | 含义 |
| --- | --- | --- |
| `area` | `lane-top`、`lane-mid`、`lane-bot`、`jungle-top`、`jungle-bot`、`river-top`、`river-bot`、`alcove-top`、`alcove-bot`、`base`、`base-perimeter-top`、`base-perimeter-bot`、`platform` | 地图的哪个部分。`jungle-top` 是双方靠近上路的野区，`platform` 是玩家出生的地方 |
| `line` | `order-nexus`、`order-base`、`order-inner`、`order-outer`、`order-river`，以及 `chaos` 开头的同样五个 | 离基地有多远，按防御塔分段。`order-outer` 是从蓝色方内塔到外塔的一段，野区也算在内。`order-river` 和 `chaos-river` 在双方外塔之间 |
| `spot` | `pit-baron`、`pit-dragon`、`camp-blue`、`camp-red`、`camp-gromp`、`camp-krugs`、`camp-murkwolves`、`camp-razorbeaks`、`near-turret`、`base-gates`、`no-interest` | 有名字的地点。`camp-razorbeaks` 是锋喙鸟。龙坑和野怪营地从 `12.8` 起才有 |
| `lane` | `top-order`、`mid-chaos`、`neutral-bot-order` 等 | 离哪条兵线最近，在哪一方那边 |
| `ground` | `open`、`bush`、`wall`、`wall-bush`、`building` | 地面是什么：空地、草丛、墙、墙里的草丛、建筑 |

把 `area` 和 `line` 放在一起，就知道是谁的野区：`jungle-top` 加 `chaos-outer` 就是红色方靠近上路的野区。

- 召唤师峡谷五个图层都有。极地大乱斗有 `area`、`lane` 和 `ground`，部分地图还有 `spot`。斗魂竞技场只有 `ground`。
- 英雄可能死在墙边，所以击杀位置的 `ground` 有时会是 `wall`。

### 区域文件的字段

<!-- check cdragon/maps/areas.json areas{} -->

| `areas` 里的字段 | 类型 | 含义 |
| --- | --- | --- |
| `low` | number[] | 第一个方格左下角的 `x` 和 `y`，和小地图的边界不同 |
| `cell` | number | 方格的边长 |
| `ground` | string | `layers` 里哪一个写着地面的类型 |
| `area`、`lane`、`spot`、`line` | string, optional | 其他四个图层，用法相同 |
| `overlays` | string[], optional | 对局中地图可能发生的变化，见下文 |

<!-- check cdragon/maps/areas.json layers{} -->

| `layers` 里的字段 | 类型 | 含义 |
| --- | --- | --- |
| `key` | object | 每个字母的含义：`id`，以及游戏自己的名称 `name`，没有时是 `null`。`ground` 还有游戏里的 `flags` |
| `rows` | string[] | 每个方格一个字母。第一行在地图最下面，第一个字母在最左边 |

元素龙改变地形时，墙和草丛的位置会变。文件里的 `overlays` 按名称列出了这些变化，例如 `infernal`。每个变化由若干个矩形组成：`x` 是第一个方格的列，`y` 是行，后面是一个或多个图层的新内容。其中有些变化在普通对局里不会出现。

## 地图的字段

<!-- check cdragon/maps/zh_cn.json maps[] -->

| `maps` 里的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 对局数据里的 `mapId` |
| `key` | string | 游戏里的文件夹：`map11` |
| `name` | string | 有翻译 |
| `version` | string, null | 普通对局使用 `versions` 里的哪一个 |
| `modes` | string[] | 使用这张地图的模式，写的是[内部代号](queues-and-maps.md#内部代号) |
| `layers` | object | 各种元素龙地图在游戏里的编号：`"2"` 是炼狱。[3D 地图](maps.md#什么时候显示什么)也用这些编号 |
| `versions` | object[] | 见下一个表格 |

游戏里已经没有的地图，只在旧版本的文件里。

<!-- check cdragon/maps/zh_cn.json maps[].versions[] -->

| `versions` 里的字段 | 类型 | 含义 |
| --- | --- | --- |
| `version` | string | `base_srx` 是平时的召唤师峡谷，其他的来自活动和特殊模式 |
| `bounds` | object | 两个角 `low` 和 `high`，各有 `x` 和 `y` |
| `minimaps` | object[] | 小地图图片，第一张是平时用的 |
| `places` | string | 对应 `places.json` 里的哪个列表 |
| `areas` | string, null | 对应 `areas.json` 里的哪一项 |

<!-- check cdragon/maps/zh_cn.json maps[].versions[].minimaps[] -->

| `minimaps` 里的字段 | 类型 | 含义 |
| --- | --- | --- |
| `picture` | string | 在版本文件夹里的路径：`https://raw.communitydragon.org/16.24/` 加 `picture` |
| `layer` | string, null | `base` 是元素龙改变地形之前的样子，`mountain`、`ocean`、`cloud` 和 `hextech` 是之后的样子。旧版本里还有 `infernal` 和 `chemtech` |
| `pit` | number, null | 纳什男爵巢穴的形状，1 到 3 |
| `size` | number[], null | 游戏把图片铺在地面上的大小。公式里要用 `bounds` |

- 极地大乱斗有好几张地图：`base`、`bilgewater`、`bloom` 和 `crepe`。它们的边界相同，所以点画在哪一张图片上都正确。
- 斗魂竞技场的整张地图没有图片，`minimaps` 是空的。`arenaa` 到 `arenag` 这些小地图各有自己的图片和边界。

## 每个版本有什么

| 从哪个版本起 | 新增内容 |
| --- | --- |
| `8.16` | 小地图图片。`bounds` 和 `places` 是 `null` |
| `9.7` | 召唤师峡谷和嚎哭深渊的边界、防御塔、召唤水晶、水晶枢纽、出生点、商店和小兵路线 |
| `10.3` | 出生点前的门 |
| `10.9` | [区域](#判断击杀发生在哪个区域) |
| `10.14` | 极限闪击的各种位置，到 `16.16` 为止 |
| `13.11` | 召唤师峡谷的 60 个植物地点 |
| `13.14` | 斗魂竞技场 |
| `15.1` | 野怪营地 |
| `15.17` | 极地大乱斗的血包，写作 `camp` |
| `16.1` | 召唤师峡谷有 70 个植物地点和 12 个放置守卫的特殊区域 |
| `16.15` | 经典召唤师峡谷和它的野怪营地 |

- 扭曲丛林只有图片，到 `10.3` 为止。
- 嚎哭深渊的防御塔在 `12.9` 移动了大约 20 个单位。只要用对局所在版本的文件，就不用考虑这一点。

在 TypeScript 里，这些文件是 `LeagueMapsFile`、`LeagueMapPlaces` 和 `LeagueMapAreas`。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

想从各个角度查看地图，可以用 [3D 地图](maps.md)。
