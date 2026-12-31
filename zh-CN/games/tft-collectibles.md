---
title: 云顶之弈的小小英雄、棋盘、攻击特效和其他收藏品
description: 根据对局数据查找小小英雄的图片和 3D 模型，还可以查询棋盘、攻击特效、传送门、表情和头像，共 20 种语言。
order: 1.7
---

# 云顶之弈的小小英雄、棋盘、攻击特效和其他收藏品

想知道玩家在一场对局里带了哪个小小英雄，可以用对局数据里的 `companion.item_ID` 查小小英雄列表。例如，编号 `13010` 对应「节奏大师 奥希雅」，还能查到星级、图片和 [3D 模型](tft-models.md)的键。

这些列表来自云顶之弈自己的客户端。游戏里一有新内容，列表就会收录。例如 `19.2` 里的 「DJ 小小亚索」和攻击特效「DJ 小小亚索 狂风绝息斩」，在[英雄联盟的列表](tft.md#英雄联盟里的其他云顶之弈文件)里还查不到。

| [`tft/latest/`](https://explore.communitydragon.cn/tft/latest/) 里的文件 | 内容 |
| --- | --- |
| [`cdragon/legends/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/legends/zh_cn.json) | 所有小小英雄，也包括「小小亚索」这样的英雄形象，每个星级单列一条 |
| [`cdragon/arenas/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/arenas/zh_cn.json) | 棋盘 |
| [`cdragon/booms/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/booms/zh_cn.json) | 攻击特效，玩家对对手造成伤害时显示 |
| [`cdragon/portals/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/portals/zh_cn.json) | 前往其他玩家棋盘时使用的传送门 |
| [`cdragon/emotes/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/emotes/zh_cn.json) | 表情 |
| [`cdragon/icons/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/icons/zh_cn.json) | 头像 |
| [`cdragon/collectibles/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/collectibles/zh_cn.json) | 以上六类收藏品的名称，供[搜索框](#搜索)使用 |

`latest` 是正式服，`pbe` 是测试服，也可以指定从 `18.7` 起的版本号。支持的 20 种[语言](../getting-started/locales.md)和[弈子文件](tft-numbers.md)相同。每个文件都包含版本号 `version` 和一个与文件夹同名的列表。

```js
const base = "https://static.communitydragon.org/tft/latest/";
const { legends } = await (await fetch(base + "cdragon/legends/zh_cn.json")).json();

const ossia = legends.find(({ itemId }) => itemId === 13010);
ossia.name;                       // "节奏大师 奥希雅"
ossia.species.name;               // "奥希雅"
ossia.stars;                      // 1
new URL(ossia.picture, base).href; // 大图地址
```

## 查看和链接

explore 上的[云顶之弈收藏](https://explore.communitydragon.cn/tft/latest/?view=collection)可以查看这六个列表，每一项都有自己的页面：各个星级、图片，以及 3D 模型和声音的链接。可以按种类、稀有度或特性筛选，也可以直接输入名称。

cdn 上有图片和数据的[短链接](../cdn.md#小小英雄棋盘攻击特效和其他收藏品)。用对局数据里的 `companion.item_ID` 就能直接得到图片：[`legend/13010`](https://cdn.communitydragon.org/tft/latest/legend/13010)。

## 字段

<!-- check https://static.communitydragon.org/tft/latest/cdragon/legends/zh_cn.json legends[] -->

| 小小英雄的字段 | 类型 | 含义 |
| --- | --- | --- |
| `key` | string | 用于链接的简短名称，各语言相同。和类别一起使用 |
| `id` | string | 拳头的 `ContentId`，在英雄联盟的列表里写作 `contentId` |
| `itemId` | number | 在这一类里的编号。头像编号可以是 `0` |
| `name`, `description` | string, null | 游戏在这种语言里的名称和说明。缺少文字或只有内部代号时为 `null` |
| `rarity` | string | 游戏里的稀有度，用小写表示，如 `standard`、`legendary`、`mythic`、`prestige` 和 `exalted`。游戏目录里没有标明时为 `standard` |
| `stars` | number, null | 游戏记录的星级，没有时为 `null` |
| `species` | object, null | 所属种类：`key`（种类的键）、`id`（编号）和 `name`（翻译后的名称） |
| `tags` | object[] | 特色功能：`key`（游戏里的代号）和 `name`（翻译后的名称） |
| `picture`, `icon` | string, null | 方形大图和小图。只有一张图时，两个路径相同 |
| `circleIcon` | string, null | 圆形图标 |
| `rewardIcon` | string, null | 通行证里的奖励图片 |
| `model` | string, null | 用这个键查 [`models.json`](tft-models.md#列表)。当前构建版本还没有对应模型时为 `null` |

例如「7周年企鹅大泳池」属于「星神」组，带有 `customSoundtrack`（自定义配乐）和 `evolvingArena`（可进化型棋盘）两个标签。

| 字段 | 含义 |
| --- | --- |
| `group` | 棋盘、攻击特效或传送门所属的分组，里面的字段和 `species` 相同。没有分组时缺少这个字段或为 `null` |

只有小小英雄有 `circleIcon`。小小英雄、棋盘和攻击特效有 `model` 字段。表情和头像没有分组，头像也没有 `rewardIcon`。图片路径以版本文件夹为起点。`19.2` 里有 86 个头像缺少图片。

列表里省去了测试用的副本和小小英雄在对局中变身后的形态。有些收藏品在上架前就会出现在列表里。

## 搜索

`collectibles/` 里的文件包含一个叫 `names` 的列表，收录当前语言里有名称的所有收藏品。

<!-- check https://static.communitydragon.org/tft/latest/cdragon/collectibles/zh_cn.json names[] -->

| 名称的字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `legend`、`arena`、`boom`、`portal`、`emote` 或 `icon` |
| `key` | string | 在对应种类文件里的键 |
| `name` | string | 翻译后的名称 |
| `english` | string, optional | 英文名称，只在与当前名称不同时出现 |
| `search` | string[], optional | 只在 `zh_cn` 里有：名称的全拼，名称较短时还有拼音首字母 |
| `stars` | number, optional | 小小英雄或攻击特效的星级 |
| `icon` | string, null | 小图的路径 |

只搜索弈子、羁绊、装备和强化符文的页面可以继续用 [`names/`](tft-numbers.md) 里的小文件。

在 raw 上，相同的文件位于 [`latest/cdragon/tft/`](https://raw.communitydragon.org/latest/cdragon/tft/legends/zh_cn.json) 和 `pbe/cdragon/tft/`。把图片路径接在 `https://raw.communitydragon.org/latest/game/` 或对应的 `pbe` 地址后面就能得到图片。
