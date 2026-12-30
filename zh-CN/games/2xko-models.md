---
title: 2XKO 3D 模型
description: 2XKO 全部角色和皮肤的 .glb 文件，包含所有炫彩和十二个动画，还有角色使用的武器和道具。
order: 3.6
---

# 2XKO 3D 模型

2XKO 的全部角色和皮肤都有 `.glb` 文件，浏览器、Blender 和游戏引擎都能直接打开：外形、骨骼、贴图、动画和皮肤的所有炫彩都在一个文件里。苦无、手里剑等角色使用的东西有单独的文件，[场景](#场景)也是。

| `https://static.communitydragon.org/` 之后的地址 | 内容 |
| --- | --- |
| [`2xko/latest/cdragon/models/models.json`](https://static.communitydragon.org/2xko/latest/cdragon/models/models.json) | 全部模型的列表 |
| [`2xko/latest/cdragon/models/ahriarcade.glb`](https://static.communitydragon.org/2xko/latest/cdragon/models/ahriarcade.glb) | 一个模型 |
| [`2xko/latest/cdragon/models/maps.json`](https://static.communitydragon.org/2xko/latest/cdragon/models/maps.json) | 全部场景的列表 |
| [`2xko/latest/cdragon/models/tav_tavern.glb`](https://static.communitydragon.org/2xko/latest/cdragon/models/tav_tavern.glb) | 一个场景 |

`latest` 是正式服当前的版本，`1.3.3` 这样的版本不会再变。模型从 `1.3.3` 开始提供。

在 explore 上[查看全部模型](https://explore.communitydragon.cn/2xko/latest/?view=models)：可以旋转模型、切换炫彩、播放动画并保存文件。

只需要一个模型时，不用先读列表：cdn 有[短链接](../cdn.md#2xko)，例如 [`/2xko/latest/skin/arcade-ahri/model`](https://cdn.communitydragon.org/2xko/latest/skin/arcade-ahri/model) 和 [`/2xko/latest/fighter/ahri/model`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/model)。

## 在网页上展示

用 [`<model-viewer>`](https://modelviewer.dev) 不需要写代码。`variant-name` 是炫彩，`animation-name` 是动画：

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer
  src="https://static.communitydragon.org/2xko/latest/cdragon/models/ahriarcade.glb"
  variant-name="ahriarcade_c003" animation-name="Idle" autoplay camera-controls
  style="width: 400px; height: 500px"></model-viewer>
```

## 列表

```json
{ "game": "2xko", "version": "1.3.3", "pin": "2xko-live-windows-rls-patch-1-3-3-…", "models": [ … ] }
```

`pin` 是游戏的具体构建版本。

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/models/models.json models[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `key` | string | 简短的名称，如 `ahriarcade` |
| `kind` | string | `fighter`（角色自带的样子）、`skin`（皮肤）或 `prop`（角色使用的东西） |
| `name` | string | 英文名：“Arcade Ahri” |
| `id` | string | [皮肤文件](2xko-fighters.md#皮肤)里的 `id`，那里有其他语言的名称、稀有度和图片。`prop` 用的是所属皮肤的 `id` |
| `fighter` | string | [角色文件](2xko-fighters.md#角色)里的 `id` |
| `variants` | string[] | 文件里的炫彩，对应皮肤的 `colours` 里的 `id`。第一个是默认显示的样子 |
| `file` | string | `.glb` 文件，和列表在同一个文件夹 |
| `bytes` | number | 文件大小（字节） |
| `package`, `mesh` | string | 皮肤和外形在游戏里的名称 |
| `vertices`, `triangles` | number | 模型的精细程度 |
| `bones` | number, optional | 骨骼数量 |
| `parts` | object[] | 组成部分，见下文 |
| `pictures` | string[], optional | 文件里用到的游戏贴图 |
| `animations` | object[], optional | 角色和皮肤各有十二个动画，见下文。`prop` 没有 |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/models/models.json models[].animations[] -->

| 动画 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | 名称，`.glb` 文件里也用这个名称 |
| `seconds` | number | 时长（秒） |
| `role` | string | `idle`（待机）、`walk`（行走）、`run`（奔跑）、`jump`（跳跃）、`win`（胜利）、`intro`（登场）、`light`、`medium`、`heavy`（轻、中、重攻击）、`s1`、`s2`（必杀技）或 `super`（超必杀技） |
| `move` | string, optional | `s1`、`s2` 和 `super` 才有：[角色的 `moves`](2xko-fighters.md#招式) 里对应招式的 `id`，那里有名称、按键和视频 |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/models/models.json models[].parts[] -->

| 部分 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | 在游戏里的名称 |
| `mesh` | string, optional | 这一部分所在的游戏文件 |
| `material`, `picture`, `color` | string, optional | 外观 |
| `leftOut` | string, optional | 不在文件里的原因。描边、光效和阴影在游戏里由程序绘制，没有贴图 |

## 场景

全部 16 个场景也有模型，列表是单独的 [`maps.json`](https://static.communitydragon.org/2xko/latest/cdragon/models/maps.json)，文件就在旁边：[`tav_tavern.glb`](https://static.communitydragon.org/2xko/latest/cdragon/models/tav_tavern.glb)。

在 explore 上可以[环视场景，或者走进场景](https://explore.communitydragon.cn/2xko/latest/?view=map&map=tav_tavern)。在地址里加上 `&map=` 和列表里的 `key` 就能直接打开某个场景。

```js
const folder = "https://static.communitydragon.org/2xko/latest/cdragon/models/";
const { models } = await (await fetch(folder + "maps.json")).json();
const stage = models.find(({ name }) => name === "THE BRAZEN HYDRA");

const { scene: world } = await new GLTFLoader().loadAsync(folder + stage.file);
scene.add(world);

camera.position.set(...stage.camera.position);
camera.lookAt(...stage.camera.target);
```

`scene` 和 `camera` 是你自己网页里的，参见[适用于所有游戏的完整代码](../getting-started/3d-models.md#用-threejs-写自己的网页)。

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/models/maps.json models[] -->

| 场景的字段 | 类型 | 含义 |
| --- | --- | --- |
| `key`, `id` | string | 代号，`tav_tavern`。[全部场景的文件](2xko-fighters.md#收藏品)里用的是同一个 `id`，那里有其他语言的名称和图片 |
| `kind` | string | `stage` |
| `name` | string | 英文名称，和游戏里的写法一样："THE BRAZEN HYDRA" |
| `file` | string | `.glb` 文件，和列表在同一个文件夹 |
| `bytes` | number | 文件大小，4 到 13 MB |
| `camera` | object | 对战时的视角：`position` 和 `target`，都是 `[x, y, z]`，还有 `fieldOfView`，即水平视角（度） |
| `parts` | object[] | 场景每一部分的 `name`，文件里有同名的节点 |
| `vertices`, `triangles` | number | 精细程度 |
| `package`, `mesh` | string | 在游戏里的名称 |

角色站在 z 为 0 的线上。场景是给正面看的，镜头后面几乎没有东西。观众、特效和会动的物体不在文件里。

## 模型文件

- 颜色和游戏里一样是直接画在贴图上的：材质是 `KHR_materials_unlit`，场景里的灯光不会影响它。
- 皮肤的炫彩用的是 `KHR_materials_variants`。three.js 的[示例](https://threejs.org/examples/#webgl_loader_gltf_variants)演示了怎样切换。
- 单位是米，Y 轴朝上。
- 黑色描边、特效、飞行道具和对手不在文件里。

[角色、招式、皮肤和炫彩](2xko-fighters.md)的名称、说明和图片有单独的文件。

[全部游戏的模型](../getting-started/3d-models.md)在同一页，还有一个能显示任意模型的完整网页。
