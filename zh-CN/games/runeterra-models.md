---
title: 符文大地传说 3D 模型
description: 符文大地传说的宠物和牌桌，都是 .glb 文件，宠物带有全部动画。
order: 4.7
---

# 符文大地传说 3D 模型

符文大地传说的宠物和牌桌都有 `.glb` 文件，浏览器、Blender 和游戏引擎都能直接打开。外形、骨骼、贴图和动画都在一个文件里。

| `https://static.communitydragon.org/` 之后的地址 | 内容 |
| --- | --- |
| [`lor/latest/cdragon/models/models.json`](https://static.communitydragon.org/lor/latest/cdragon/models/models.json) | 全部模型的列表 |
| [`lor/latest/cdragon/models/guardian_chip.glb`](https://static.communitydragon.org/lor/latest/cdragon/models/guardian_chip.glb) | 一个模型 |

`latest` 是正式服当前的版本，`7.11.16` 这样的版本不会再变。模型从 `7.11.16` 开始提供。

在 explore 上[查看全部模型](https://explore.communitydragon.cn/lor/latest/?view=models)：可以旋转宠物和牌桌、播放动画并保存文件。

只需要一个模型时，不用先读列表：cdn 有[短链接](../cdn.md#宠物牌桌和其他收藏品)，例如 [`/lor/latest/guardian/gloomtooth/model`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model) 和 [`/lor/latest/board/hextech-lab/model`](https://cdn.communitydragon.org/lor/latest/board/hextech-lab/model)。

## 在网页上展示

用 [`<model-viewer>`](https://modelviewer.dev) 不需要写代码。`animation-name` 是动画的 `name`：

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@google/model-viewer/dist/model-viewer.min.js"></script>

<model-viewer
  src="https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model"
  animation-name="Celebration Max" autoplay camera-controls
  style="width: 400px; height: 500px"></model-viewer>
```

## 列表

```json
{ "game": "lor", "version": "7.11.16", "pin": "lor-live-windows-…", "models": [ … ] }
```

`pin` 是游戏的具体构建版本。

<!-- check https://static.communitydragon.org/lor/latest/cdragon/models/models.json models[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `key` | string | 简短的名称，如 `guardian_chip` |
| `kind` | string | `guardian`（宠物）或 `board`（牌桌） |
| `name` | string, optional | 英文名：“Chip”。少数玩家无法获得的模型没有名称 |
| `id` | string, optional | [宠物和牌桌文件](runeterra-collectibles.md)里的 `id`，那里有其他语言的名称、价格和图片 |
| `file` | string, optional | `.glb` 文件，和列表在同一个文件夹 |
| `bytes` | number, optional | 文件大小（字节） |
| `package`, `mesh` | string | 它和它的外形在游戏里的名称 |
| `vertices`, `triangles` | number, optional | 模型的精细程度 |
| `bones` | number, optional | 骨骼数量 |
| `parts` | object[], optional | 组成部分，见下文 |
| `pictures` | string[], optional | 文件里用到的游戏贴图 |
| `animations` | object[], optional | 每只宠物有 16 到 21 个，见下文。牌桌没有 |
| `problems` | string[], optional | 文件里缺少的内容 |
| `error` | string, optional | 没有文件的原因：实验室模式的四张牌桌没有自己的外形 |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/models/models.json models[].animations[] -->

| 动画 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | 名称，`.glb` 文件里也用这个名称 |
| `seconds` | number | 时长（秒） |
| `role` | string | 游戏在什么时候使用它 |

| `role` | 宠物什么时候会这样做 |
| --- | --- |
| `idle` | 在商店和收藏里，循环播放 |
| `intro` | 对局开始 |
| `board_idle`、`fidget` | 在牌桌旁等待 |
| `click`、`rub`、`interaction_idle` | 玩家点击或抚摸它 |
| `payoff` | 抚摸了足够长的时间 |
| `celebration`、`alarm` | 它的玩家遇到好事或坏事 |
| `win`、`lose` | 对局结束，胜利或失败 |
| `transition` | 从一个动作过渡到另一个 |
| `headtrack` | 看向某个方向，要叠加在其他动画上 |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/models/models.json models[].parts[] -->

| 部分 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | 在游戏里的名称 |
| `mesh` | string, optional | 这一部分所在的游戏文件 |
| `material`, `picture` | string, optional | 外观 |
| `leftOut` | string, optional | 不在文件里的原因。光效和流动的表面在游戏里由程序绘制 |

## 模型文件

- 颜色和游戏里一样是直接画在贴图上的：材质是 `KHR_materials_unlit`，场景里的灯光不会影响它。
- Y 轴朝上，宠物和牌桌都面向 Z 轴。牌桌要从正前方看，最好像游戏里一样用没有透视的相机。
- 牌桌上会动的部分和点击后的效果不在文件里。

[宠物、牌桌、卡背、表情和头像](runeterra-collectibles.md)的名称、说明和图片有单独的文件。

[全部游戏的模型](../getting-started/3d-models.md)在同一页，还有一个能显示任意模型的完整网页。
