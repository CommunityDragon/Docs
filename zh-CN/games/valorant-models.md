---
title: 无畏契约 3D 模型
description: 无畏契约全部武器皮肤、近战武器、挂饰和英雄的 .glb 文件，皮肤的所有炫彩都在一个文件里。
order: 2.7
---

# 无畏契约 3D 模型

无畏契约的全部武器皮肤、近战武器、枪械挂饰和英雄都有 `.glb` 文件，浏览器、Blender 和游戏引擎都能直接打开。皮肤的所有炫彩都在一个文件里。英雄带有选人界面的动画，有些挂饰也会动。

| `https://static.communitydragon.org/` 之后的地址 | 内容 |
| --- | --- |
| [`val/latest/cdragon/models/models.json`](https://static.communitydragon.org/val/latest/cdragon/models/models.json) | 全部模型的列表 |
| [`val/latest/cdragon/models/ak_dragon.glb`](https://static.communitydragon.org/val/latest/cdragon/models/ak_dragon.glb) | 一个模型 |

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

## 模型文件

- 材质包含颜色、金属度、粗糙度、凹凸和自发光，所以需要光照：有环境贴图的场景效果最好。
- 皮肤的炫彩用的是 `KHR_materials_variants`。three.js 的[示例](https://threejs.org/examples/#webgl_loader_gltf_variants)演示了怎样切换。
- 单位是米，Y 轴朝上。
- 在游戏里由程序驱动的效果在文件里是静止的：液体、火焰和枪身上流动的光。

[英雄、皮肤和收藏品](valorant-agents.md)的名称、说明和图片有单独的文件。

[全部游戏的模型](../getting-started/3d-models.md)在同一页，还有一个能显示任意模型的完整网页。
