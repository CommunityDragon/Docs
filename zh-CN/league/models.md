---
title: 英雄联盟 3D 模型
description: 英雄联盟的每个皮肤、炫彩、野怪和小小英雄，做成带动画的 .glb 文件。
order: 2.95
---

# 英雄联盟 3D 模型

英雄联盟的每个皮肤都有 `.glb` 文件，浏览器、Blender 和游戏引擎都能直接打开：外形、骨骼、贴图和动画都在一个文件里。从 `9.7` 起的每个版本都可以用，`latest` 和 `pbe` 也可以。被拳头重做过的英雄，在这里还能看到原来的样子：[10.5 的费德提克](https://raw.communitydragon.org/10.5/cdragon/models/9000.glb)、[9.10 的潘森](https://raw.communitydragon.org/9.10/cdragon/models/80000.glb)。

| `https://raw.communitydragon.org/` 后面的地址 | 是什么 |
| --- | --- |
| [`latest/cdragon/models/103015.glb`](https://raw.communitydragon.org/latest/cdragon/models/103015.glb) | 这个 [id](skins.md#id-的规则) 的皮肤或炫彩 |
| [`latest/cdragon/models/sru_baron/0.glb`](https://raw.communitydragon.org/latest/cdragon/models/sru_baron/0.glb) | 其他有模型的东西：野怪、小兵、防御塔、宠物、守卫。用文件夹名称和皮肤编号来找 |
| [`latest/cdragon/models/103015.json`](https://raw.communitydragon.org/latest/cdragon/models/103015.json) | 模型里有什么：形态、部件和动画 |
| [`latest/cdragon/models/characters.json`](https://raw.communitydragon.org/latest/cdragon/models/characters.json) | 所有有模型的角色 |

想先看看效果，可以在 explore 上打开[皮肤页面](https://explore.communitydragon.cn/lol/latest/?view=skins&skin=103015)或 [3D 查看器](https://explore.communitydragon.cn/lol/latest/game/data/characters/ahri/?view=model)。cdn 上有用英雄名称的短链接：[`/latest/champion/ahri/model`](https://cdn.communitydragon.org/latest/champion/ahri/model) 和 [`/latest/champion/ahri/model/skin/15`](https://cdn.communitydragon.org/latest/champion/ahri/model/skin/15)。

## 选择文件里的内容

网页展示模型时，文件越小越好，所以默认只有一段动画，也就是站立的那一段。这样一个英雄的文件是 1 到 3 MB。

| 加在地址后面 | 得到什么 |
| --- | --- |
| `?animations=all` | 全部动画。一个英雄有 15 到 30 MB |
| `?animations=Dance_Loop` | 这个名称的动画，名称见[下文](#模型里有什么) |
| `?animations=none` | 不带动画 |
| `?form=fire` | 皮肤变成的另一种形态。[大元素使 拉克丝](https://raw.communitydragon.org/latest/cdragon/models/99007.json)另外还有九种 |

两个可以一起用：`99007.glb?form=fire&animations=all`。

> [!NOTE]
> 文件在第一次有人请求时才生成，大约要一秒，带全部动画时要几秒，之后会保存下来。需要很多文件时，请一个接一个地下载：持续超过每秒五个请求，会得到 `429`。

## 模型里有什么

<!-- check https://raw.communitydragon.org/latest/cdragon/models/99007.json?form=fire . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `patch` | string | 和地址里的一样 |
| `character` | string | 文件夹名称 |
| `skin` | number | 皮肤或炫彩的编号，0 是默认皮肤 |
| `form` | string, null | 这里说的是哪种形态，`null` 是第一种。加上 `?form=` 可以看其他形态 |
| `forms` | string[] | 其他形态 |
| `parts` | string[] | 站立时能看到的部件，文件里也用这些名称 |
| `idle` | string, null | 站立的动画 |
| `animations` | object[] | 全部动画 |

<!-- check https://raw.communitydragon.org/latest/cdragon/models/99007.json animations[] -->

| 动画 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | 拳头起的名称，文件里也用这个名称 |
| `label` | string | 写成英文单词的同一个名称，例如 "Attack 1 to idle" |

## 哪些角色有模型

<!-- check https://raw.communitydragon.org/latest/cdragon/models/characters.json characters[] -->

| `characters` 里的字段 | 类型 | 含义 |
| --- | --- | --- |
| `character` | string | 文件夹名称，用在地址里 |
| `champion` | number, optional | 英雄的 id |
| `skins` | number[] | 皮肤和炫彩的编号 |

## 用 three.js 显示

```js
import { AnimationMixer } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const { scene: model, animations } = await new GLTFLoader().loadAsync(
  "https://raw.communitydragon.org/latest/cdragon/models/103015.glb",
);
scene.add(model);

const mixer = new AnimationMixer(model);
mixer.clipAction(animations[0]).play();
// 在循环里调用：mixer.update(距上一帧的秒数)
```

- Y 轴朝上，模型面向 +Z，一个单位等于游戏里的 100。阿狸大约两个单位高。
- 刚加载时动画没有播放，模型是制作时的姿势。
- 发光、粒子和流动的表面是游戏里的程序，文件里没有。

## 旧版本

- `16.23` 及以前的版本，raw 上没有骨骼和动画，所以模型保持制作时的姿势，不会动。它们的 `.json` 里 `idle` 是 `null`。
- `9.7` 以前的版本没有模型，raw 上没有它们的外形。
- `latest` 每次更新都会变。页面需要保持不变时，请用版本号，例如 `16.24`。

[地图](maps.md)也有 `.glb` 文件。云顶之弈有[自己的模型](../games/tft-models.md)。这些文件是用哪些原始文件做成的，见[模型和特效](effects.md)。

[全部游戏的模型](../getting-started/3d-models.md)在同一页，还有一个能显示任意模型的完整网页。
