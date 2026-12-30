---
title: 无畏契约 3D 模型
description: 无畏契约全部武器皮肤、近战武器、挂饰和英雄的 .glb 文件，皮肤的所有炫彩都在一个文件里。
order: 2.7
---

# 无畏契约 3D 模型

无畏契约的全部武器皮肤、近战武器、枪械挂饰和英雄都有 `.glb` 文件，浏览器、Blender 和游戏引擎都能直接打开。皮肤的所有炫彩都在一个文件里。英雄带有选人界面的动画，有些挂饰也会动。[地图](#地图)也有模型。

| `https://static.communitydragon.org/` 之后的地址 | 内容 |
| --- | --- |
| [`val/latest/cdragon/models/models.json`](https://static.communitydragon.org/val/latest/cdragon/models/models.json) | 全部模型的列表 |
| [`val/latest/cdragon/models/ak_dragon.glb`](https://static.communitydragon.org/val/latest/cdragon/models/ak_dragon.glb) | 一个模型 |
| [`val/latest/cdragon/models/maps.json`](https://static.communitydragon.org/val/latest/cdragon/models/maps.json) | 全部地图的列表 |
| [`val/latest/cdragon/models/ascent.glb`](https://static.communitydragon.org/val/latest/cdragon/models/ascent.glb) | 一张地图 |

`latest` 是正式服当前的版本，`13.11.00.6022148` 这样的版本不会再变。模型从这个版本开始提供。

在 explore 上可以[查看全部模型](https://explore.communitydragon.cn/val/latest/?view=models)：旋转、切换炫彩、下载文件。

## 在网页上展示

用 [`<model-viewer>`](https://modelviewer.dev) 不需要写代码。`variant-name` 是炫彩：

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer
  src="https://static.communitydragon.org/val/latest/cdragon/models/ak_dragon.glb"
  variant-name="ak_dragon_blue" environment-image="neutral" camera-controls
  style="width: 600px; height: 300px"></model-viewer>
```

## 列表

```json
{ "game": "val", "version": "13.11.00.6022148", "pin": "val-live-windows-…", "models": [ … ] }
```

`pin` 是游戏的具体构建版本。

<!-- check https://static.communitydragon.org/val/latest/cdragon/models/models.json models[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `key` | string | 简短的名称，如 `ak_dragon` |
| `kind` | string | `skin`（枪械皮肤）、`melee`（近战武器）、`buddy`（挂饰）或 `agent`（英雄） |
| `name` | string | 英文名：“Elderflame Vandal” |
| `id` | string | [皮肤](valorant-agents.md#皮肤)、[挂饰](valorant-agents.md#收藏品)或[英雄](valorant-agents.md#英雄)文件里的 `id`，那里有其他语言的名称、稀有度和图片 |
| `weapon` | string, optional | `skin` 和 `melee` 才有：[武器文件](valorant-agents.md#武器)里的 `id` |
| `variants` | string[], optional | 文件里的炫彩，对应皮肤的 `colours` 里的 `id`。第一个是默认显示的样子 |
| `file` | string, optional | `.glb` 文件，和列表在同一个文件夹 |
| `error` | string, optional | 没有文件的原因，只有个别模型 |
| `bytes` | number, optional | 文件大小（字节） |
| `package`, `mesh` | string, optional | 它和它的外形在游戏里的名称 |
| `vertices`, `triangles`, `bones` | number, optional | 模型的精细程度 |
| `parts` | object[], optional | 组成部分，见下文 |
| `pictures` | string[], optional | 文件里用到的游戏贴图 |
| `animations` | object[], optional | 每个动画的 `name`（`.glb` 文件里也用这个名称）和 `seconds`（秒）。枪械和近战武器没有 |
| `problems` | string[], optional | 与游戏里不同的地方 |

有些皮肤升级后外形会变，每种外形各有一个模型：`ak_afterglow` 是满级的样子，`ak_afterglow_lv1` 是 1 级的样子，两者的 `id` 相同。

<!-- check https://static.communitydragon.org/val/latest/cdragon/models/models.json models[].parts[] -->

| 部分 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | 在游戏里的名称 |
| `mesh` | string, optional | 这一部分所在的游戏文件，和模型本身不同时才有，例如弹匣或瞄准镜 |
| `material`, `picture`, `color` | string, optional | 外观 |
| `shader` | string, optional | 游戏里绘制它的程序，只在不仅仅是贴图时才有 |
| `leftOut` | string, optional | 不在文件里的原因。光效和枪口火焰在游戏里由程序绘制，没有贴图 |

## 地图

全部 27 张地图也有模型：标准地图、团队死战和小规模战斗的地图、靶场和新手训练。它们有单独的列表 [`maps.json`](https://static.communitydragon.org/val/latest/cdragon/models/maps.json)，文件就在旁边：[`ascent.glb`](https://static.communitydragon.org/val/latest/cdragon/models/ascent.glb)。

在 explore 上可以[从空中查看地图，或者走进地图](https://explore.communitydragon.cn/val/latest/?view=map&map=ascent)，从一个报点跳到另一个报点。在地址里加上 `&map=` 和列表里的 `key` 就能直接打开某张地图；复制出来的地址会显示同一个位置。

```js
const folder = "https://static.communitydragon.org/val/latest/cdragon/models/";
const { models } = await (await fetch(folder + "maps.json")).json();
const map = models.find(({ name }) => name === "Ascent");

const { scene: world } = await new GLTFLoader().loadAsync(folder + map.file);
scene.add(world);

// 站在 A 点，高度和玩家一样
const site = map.places.find(({ name }) => name === "A Site");
const [x, y, z] = site.position;
camera.position.set(x, y + 1.6, z);
```

`scene` 和 `camera` 是你自己网页里的，参见[适用于所有游戏的完整代码](../getting-started/3d-models.md#用-threejs-写自己的网页)。

<!-- check https://static.communitydragon.org/val/latest/cdragon/models/maps.json models[] -->

| 地图的字段 | 类型 | 含义 |
| --- | --- | --- |
| `key`, `id` | string | 代号，`ascent`。[全部地图的文件](valorant-agents.md#地图和模式)里用的是同一个 `id`，那里有其他语言的名称和图片 |
| `kind` | string | `map` |
| `name` | string | 英文名称："Ascent" |
| `file` | string | `.glb` 文件，和列表在同一个文件夹 |
| `bytes` | number | 文件大小，6 到 54 MB |
| `camera` | object | 适合一开始用的视角：`position` 和 `target`，都是 `[x, y, z]` |
| `places` | object[], optional | 地图报点，例如 "A Site" 或 "Mid Bottom"，每个都有英文 `name` 和地面上的 `position`。所有语言的名称和对局使用的坐标在 [`callouts`](valorant-match-data.md#报点) 里 |
| `parts` | object[] | 地图每一部分的 `name`。文件里有同名的节点，可以用来隐藏远处的景物 |
| `vertices`, `triangles` | number | 精细程度 |
| `package`, `mesh` | string | 在游戏里的名称 |

- 单位是米，Y 轴朝上。所有物体都在真实的位置上，距离也是准确的。
- 光影直接画在模型上（`KHR_materials_unlit` 加顶点颜色），场景里的灯光不会影响它。
- 同一个箱子会出现在地图的很多地方。文件里它只有一个形状和很多个节点，逐个绘制需要几千次绘制调用。three.js 的 [`InstancedMesh`](https://threejs.org/docs/#api/en/objects/InstancedMesh) 可以解决这个问题。
- 天空、流动的水、门、绳索和特效不在文件里，光照也比游戏里简单一些。

## 模型文件

下面说的是皮肤、挂饰和英雄。

- 材质包含颜色、金属度、粗糙度、凹凸和自发光，所以需要光照：有环境贴图的场景效果最好。
- 皮肤的炫彩用的是 `KHR_materials_variants`。three.js 的[示例](https://threejs.org/examples/#webgl_loader_gltf_variants)演示了怎样切换。
- 单位是米，Y 轴朝上。
- 在游戏里由程序驱动的效果在文件里是静止的：液体、火焰和枪身上流动的光。

[英雄、皮肤和收藏品](valorant-agents.md)的名称、说明和图片有单独的文件。

[全部游戏的模型](../getting-started/3d-models.md)在同一页，还有一个能显示任意模型的完整网页。
