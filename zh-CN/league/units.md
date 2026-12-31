---
title: 野怪、小兵和防御塔
description: 英雄联盟里除英雄以外所有单位的生命值、攻击力、金币和经验，以及图片、营地和 3D 模型。
order: 8.6
---

# 野怪、小兵和防御塔

地图上除英雄以外的一切：野怪、小兵、防御塔、植物、守卫，还有提伯斯这样的宠物。它们的数值、图片和位置都在一个文件里：

| 文件 | 内容 |
| --- | --- |
| [`cdragon/units/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/units/zh_cn.json) | `{ "version": …, "maps": { … }, "units": [ … ] }`：该版本的所有单位 |

8.2 以来的每个版本和 `pbe` 都有这些文件。[语言](../getting-started/locales.md)的写法和其他地方一样，英语是 `en_us`。只需要名称时，[`cdragon/translations/units.json`](https://raw.communitydragon.org/latest/cdragon/translations/units.json) 里有所有语言的写法。

explore 上的[单位](https://explore.communitydragon.cn/lol/latest/?view=numbers&show=units)可以直接查看这些内容，以及每个版本改了什么。

在 TypeScript 里，它是 `LeagueUnitsFile`。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://raw.communitydragon.org/latest/";
const { units } = await (await fetch(base + "cdragon/units/zh_cn.json")).json();

const gromp = units.find((unit) => unit.id === "sru_gromp");

gromp.stats.health;    // 2050
gromp.stats.goldGiven; // 80
base + gromp.square;   // 头像地址
```

## 单位

<!-- check cdragon/units/zh_cn.json units[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 在每个版本里都相同，也是它在 [`game/data/characters/`](https://raw.communitydragon.org/latest/game/data/characters/) 里的文件夹名 |
| `key` | string | 同一个名称在游戏里的写法，例如 `SRU_Gromp` |
| `name` | string | 有翻译。游戏里没有名称的单位，用拆成单词的 `key` 代替 |
| `englishName` | string, optional | 只有和 `name` 不同时才有 |
| `search` | string[], optional | 其他中文名称、拼音或拼音首字母 |
| `kind` | string | 野怪 `monster`、小兵 `minion`、防御塔 `turret`、建筑 `structure`、植物 `plant`、守卫 `ward`、宠物 `pet`、英雄的另一种形态 `champion` 或其他 `other` |
| `tags` | string[] | 游戏自己的分类，例如 `Monster_Large` |
| `maps` | number[] | 它所在的[地图](queues-and-maps.md)。没有任何地图列出它时为空 |
| `mode` | string, optional | 只有某个模式使用的副本才有，写的是[模式代号](queues-and-maps.md#内部代号) |
| `camps` | object[], optional | 它出现的位置，见[下文](#营地) |
| `stats` | object | 它的数值，见[下文](#数值) |
| `variants` | object, optional | 同一组字段的其他数值，按游戏里的名称区分：`swiftplay` 和 `urf` 是模式，`sr_outer` 和 `sr_inhibitor` 是一条线上不同位置的防御塔 |
| `square`、`circle` | string, optional | 方形和圆形头像在版本文件夹里的路径 |
| `minimapIcon` | string, optional | 小地图图标的路径 |
| `model` | string, optional | [3D 模型](models.md)的路径 |
| `localGoldSplitWithLastHitter` | boolean, optional | 为 `true` 时，击杀者也能分到附近英雄的那份金币 |
| `flags` | number, optional | 游戏自己的开关，合成一个数字 |

## 数值

<!-- check cdragon/units/zh_cn.json units[].stats -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `health`、`mana` | number, optional | 生命值和法力值 |
| `healthRegen`、`manaRegen` | number, optional | 每秒回复。游戏里显示的是它的五倍 |
| `attackDamage`、`armor`、`magicResist` | number, optional | 攻击力、护甲和魔法抗性 |
| `attackSpeed` | number, optional | 每秒攻击次数 |
| `attackSpeedRatio` | number, optional | 计算额外攻击速度时的基数 |
| `critDamage` | number, optional | 暴击伤害，2 表示 200% |
| `attackRange`、`moveSpeed` | number, optional | 攻击距离和移动速度，以游戏单位计 |
| `goldGiven` | number, optional | 击杀者得到的金币 |
| `goldGivenNearby`、`goldRadius` | number, optional | 附近英雄得到的金币，以及多近才算附近 |
| `globalGoldGiven` | number, optional | 全队每人得到的金币 |
| `experienceGiven`、`globalExperienceGiven` | number, optional | 附近英雄和全队每人得到的经验 |
| `experienceRadius` | number, optional | 多近才能得到经验 |
| `minionScore` | number, optional | 计入多少补刀数 |
| `collisionRadius` | number, optional | 寻路时的碰撞半径，单位为码 |
| `gameplayRadius` | number, optional | 游戏单独指定的判定碰撞半径，单位为码。使用默认值时省略 |
| `selectionRadius` | number, optional | 可选取区域的半径，单位为码 |
| `selectionHeight` | number, optional | 可选取区域的高度，单位为码 |
| `acquisitionRange` | number, optional | 自动寻找目标的距离，单位为码 |
| `sightRadius` | number, optional | 视野半径，单位为码 |

以 `PerLevel` 结尾的字段是每升一级增加的数值，例如 `healthPerLevel`。攻击速度的成长以百分比表示。

缺少的数值，在游戏文件里也没有。这里是单位的初始数值：小兵和防御塔会在对局中变强，有些宠物的数值来自召唤它的技能，这两件事都由不在文件里的代码完成。

## 营地

<!-- check cdragon/units/zh_cn.json units[].camps[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 和[地图上的位置](map-places.md)里相同 |
| `map` | number | 地图编号 |
| `version` | string | 地图的哪个版本 |
| `position` | number[] | `[x, z]`，和对局数据里一样 |
| `name`、`icon` | string | 游戏自己的英文名称 |
| `level` | number, optional | 初始等级 |
| `stop` | number, optional | 对局开始多少秒以后不再刷新 |

## 单个单位

[`https://cdn.communitydragon.org/latest/unit/gromp/data`](https://cdn.communitydragon.org/latest/unit/gromp/data) 是一个单位的 JSON。把 `data` 换成 `square`、`circle`、`minimap-icon` 或 `model`，就能得到对应的文件。id 和英文名称都可以用，id 的结尾也可以：`baron` 就是 `sru_baron`。
