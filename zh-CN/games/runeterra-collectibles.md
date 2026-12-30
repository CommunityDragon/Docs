---
title: 符文大地传说的宠物、牌桌和卡背
description: 符文大地传说里除卡牌以外可以收集的全部内容：名称、价格、推出日期和图片，共 16 种语言。
order: 4.6
---

# 符文大地传说的宠物、牌桌和卡背

这里是符文大地传说里除[卡牌](runeterra-cards.md)以外可以收集的内容。`7.11.16` 有 86 个宠物、58 个牌桌、150 个卡背、163 个表情和 451 个头像，每一个都有 16 种语言的名称和说明、价格、推出日期和图片。

在 explore 上可以[查看全部收藏品](https://explore.communitydragon.cn/lor/latest/?view=cards&show=collection)，按稀有度、收藏系列或名称查找。

`1.11.18` 起的每个版本的 `cdragon/` 里都有这些文件：

| [`lor/latest/`](https://explore.communitydragon.cn/lor/latest/) 里的文件 | 内容 |
| --- | --- |
| [`cdragon/guardians/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/guardians/zh_cn.json) | 宠物，也就是牌桌旁边的伙伴 |
| [`cdragon/boards/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/boards/zh_cn.json) | 牌桌 |
| [`cdragon/cardbacks/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/cardbacks/zh_cn.json) | 卡背 |
| [`cdragon/emotes/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/emotes/zh_cn.json) | 表情 |
| [`cdragon/icons/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/icons/zh_cn.json) | 头像，包括排位段位的头像 |

[语言](runeterra-cards.md#语言)和卡牌的一样。拳头把其中大约一半的名称翻译成了简体中文（`zh_cn`），其余是英文；繁体中文（`zh_tw`）是完整的。

```js
const base = "https://static.communitydragon.org/lor/latest/";
const { cardbacks } = await (await fetch(`${base}cdragon/cardbacks/zh_cn.json`)).json();

const taliyah = cardbacks.find(({ name }) => name === "岩雀");
taliyah.collection;                       // "塔莉垭收藏"
taliyah.released;                         // "2021-03-02"
new URL(taliyah.picture, base).href;      // 卡背的图片
```

## 共同的字段

<!-- check https://static.communitydragon.org/lor/latest/cdragon/guardians/zh_cn.json guardians[] -->

| 宠物的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 在每种语言和每个版本里都相同 |
| `name`, `description` | string | |
| `collection` | string, null | 所属的收藏系列，例如 `大破败收藏`。表情没有 |
| `rarity` | string, null | `common`、`rare`、`epic` 或 `legendary`。头像没有 |
| `price` | number, null | 在商店里的价格，单位是金币。商店里买不到时为 `null` |
| `released` | string, null | 推出日期：`2021-11-23`。最早的一些没有，较旧的游戏版本里只有少数内容有，或者完全没有 |
| `isLegacy` | boolean | 只在一段时间内可以获得，例如活动期间 |
| `isFree` | boolean | 所有人一开始就拥有 |
| `isCollectible` | boolean | `false` 表示玩家无法拥有 |
| `picture` | string, null | [图片](runeterra-cards.md#图片)的路径 |
| `portrait` | string, null | 宠物和背景在一起的图片 |
| `background` | string, null | 只有背景 |
| `pictures` | string[] | 在对局里的样子 |

## 牌桌和头像

牌桌的字段相同，只是没有 `portrait`。不同的有：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/boards/zh_cn.json boards[] -->

| 牌桌的字段 | 类型 | 含义 |
| --- | --- | --- |
| `background` | string, null | 对局加载时显示的大图 |
| `pictures` | string[] | 牌桌在对局里的样子 |

表情和卡背只有 `picture`。头像还有所属的阵营：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/icons/zh_cn.json icons[] -->

| 头像的字段 | 类型 | 含义 |
| --- | --- | --- |
| `region` | string, null | [阵营](runeterra-cards.md#阵营系列和词语)的 `id` |

## 一次下载全部图片

[同一类的图片](../getting-started/bulk-downloads.md#下载一类图片)可以打包成一个 zip 下载。类别有 `guardian-icons`、`guardian-portraits`、`board-icons`、`board-backgrounds`、`card-backs`、`emotes` 和 `profile-icons`：

```bash
curl -O https://explore.communitydragon.org/zip/lor/latest/pictures/card-backs.zip
```

只需要一张图片时，不用先读列表：cdn 有按名称的[短链接](../cdn.md#宠物牌桌和其他收藏品)，例如 [`/lor/latest/guardian/gloomtooth`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth)。

宠物和牌桌还有 [3D 模型](runeterra-models.md)，宠物带有全部动画。
