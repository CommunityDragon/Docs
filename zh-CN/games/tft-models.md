---
title: 云顶之弈 3D 模型
description: 云顶之弈的弈子、野怪、小小英雄和棋盘，做成带动画的 .glb 文件。
order: 1.6
---

# 云顶之弈 3D 模型

云顶之弈有了自己的客户端，模型也是新做的。我们把它们转成 `.glb` 文件，浏览器、Blender 和游戏引擎都能直接打开：外形、骨骼、贴图和动画都在一个文件里。

| `https://static.communitydragon.org/` 之后的地址 | 内容 |
| --- | --- |
| [`tft/latest/cdragon/models/models.json`](https://static.communitydragon.org/tft/latest/cdragon/models/models.json) | 全部模型的列表 |
| [`tft/latest/cdragon/models/elise19.glb`](https://static.communitydragon.org/tft/latest/cdragon/models/elise19.glb) | 一个模型 |

`latest` 是正式服当前的赛季，`pbe` 是测试服的赛季，`19.2` 这样的版本不会再变。

## 列表

```json
{ "game": "tft", "version": "19.2", "pin": "tft-live-windows-rls-19.2.0-…", "models": [ … ] }
```

`pin` 是游戏的具体构建版本。

<!-- check https://static.communitydragon.org/tft/latest/cdragon/models/models.json models[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `key` | string | 简短的名称，如 `elise19` |
| `name` | string, optional | 游戏里的英文名称，如 "Dark Star Lumie" |
| `itemId` | number, optional | 小小英雄和棋盘在游戏里的编号。Riot 对局数据里的 `companion.item_ID` 就是这个编号 |
| `champion` | string, optional | 弈子在[弈子文件](tft-numbers.md#弈子)里的 `key` |
| `kind` | string | `champion`（弈子）、`character`（弈子召唤到场上的东西）、`minion`（野怪）、`tactician`（小小英雄）或 `arena`（棋盘） |
| `file` | string, optional | `.glb` 文件，和列表在同一个文件夹 |
| `bytes` | number, optional | 文件大小 |
| `package` | string | 游戏自己的名称。对弈子来说，最后一段就是[弈子文件](tft-numbers.md#弈子)里的 `id`：`/Set_19/Champions/Elise/DA_Elise19` |
| `mesh` | string, optional | 外形所在的游戏文件 |
| `vertices`, `triangles`, `bones` | number, optional | 顶点、三角形和骨骼的数量 |
| `parts` | object[], optional | 各个部件，见下一个表格 |
| `pictures` | string[], optional | 用到的游戏贴图 |
| `animations` | object[], optional | 动画，见下文 |
| `problems` | string[], optional | 本应包含但读不出来的内容 |

无法生成的模型没有 `file`，原因写在 `error` 里。

需要其他语言的名称时，用 `champion` 在[对应语言的弈子文件](tft-numbers.md#弈子)里查，用 `itemId` 在客户端自己的 [`companions.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/companions.json) 或 [`tftmapskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/tftmapskins.json) 里查。

<!-- check https://static.communitydragon.org/tft/latest/cdragon/models/models.json models[].parts[] -->

| 部件 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | 部件在游戏里的名称，`.glb` 文件里也用这个名称 |
| `mesh` | string, optional | 棋盘里，这个部件所在的游戏文件 |
| `material`, `picture` | string, optional | 材质和贴图 |
| `leftOut` | string, optional | 没有放进文件的原因。发光、阴影和流动的表面在游戏里是程序，没有贴图 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/models/models.json models[].animations[] -->

| 动画 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | 名称，`.glb` 文件里也用这个名称 |
| `seconds` | number | 时长（秒） |
| `role` | string, optional | `idle`（待机）、`run`（跑动）、`attack`（攻击）或 `death`（死亡），游戏里有说明时才有 |

## 模型文件

- 单位是米，Y 轴朝上，模型面向 +Z。
- 载入后动画不会自动播放，模型保持制作时的姿势。
- 棋盘的文件分为 `still` 和 `moving` 两组，后者是游戏里会动的摆件。看到的是一局刚开始时的样子。
- 特效和棋盘的光照不在文件里。

用 [three.js](https://threejs.org) 载入：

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
// 在循环里调用：mixer.update(距上一帧的秒数)
```

想先看看效果，可以打开 explore 上的[云顶之弈 3D 模型](https://explore.communitydragon.cn/tft/latest/?view=models)：按图片和名称找到弈子、野怪、小小英雄或棋盘，转动模型，播放动画，隐藏部件，并保存 `.glb`。英雄联盟的英雄也可以在 [explore](https://explore.communitydragon.cn/lol/latest/game/assets/characters/ahri/?view=model) 上查看 3D 模型，并保存为 `.glb`。

只需要一个模型时，不用先读列表：cdn 有[短链接](../cdn.md#云顶之弈)，例如 [`/tft/latest/champion/ahri/model`](https://cdn.communitydragon.org/tft/latest/champion/ahri/model)。

在地址里加上 `&model=` 和列表里的 `key`，就能直接打开某个模型：[`?view=models&model=elise19_spider`](https://explore.communitydragon.cn/tft/latest/?view=models&model=elise19_spider)。
