---
title: 英雄和装备的历史
description: 每个英雄、装备、符文和强化符文一个小文件，记录 11.1 以来每个版本的内容。
order: 2.8
---

# 英雄和装备的历史

阿狸的 Q 是什么时候削弱的？之前是什么样？每个英雄、装备、符文和强化符文都有一个文件，记录 2021 年 1 月的 11.1 以来的所有变化：

| 文件 | 内容 |
| --- | --- |
| [`latest/cdragon/history/champions/{语言}/{alias}.json`](https://raw.communitydragon.org/latest/cdragon/history/champions/zh_cn/ahri.json) | 一个英雄，alias 用小写 |
| [`latest/cdragon/history/items/{语言}/{id}.json`](https://raw.communitydragon.org/latest/cdragon/history/items/zh_cn/3078.json) | 一件装备 |
| `latest/cdragon/history/runes/{语言}/{id}.json` | 一个符文 |
| `latest/cdragon/history/augments/{语言}/{id}.json` | 一个强化符文 |

> [!TIP]
> explore 上的[英雄与装备](https://explore.communitydragon.cn/lol/latest/?view=numbers&champion=ahri)在每个技能、装备、符文和强化符文下面都有“历史”，另外还有单独的[历史页面](https://explore.communitydragon.cn/lol/latest/?view=numbers&champion=ahri&show=history)，用图表显示每项数值的变化，用的就是这些文件。

它们只在 `latest` 里，每次版本更新后重新生成。[语言](../getting-started/locales.md)的写法和其他地方一样，简体中文是 `zh_cn`。

在 TypeScript 里，它们是 `LeagueChampionHistory`、`LeagueItemHistory`、`LeagueRuneHistory` 和 `LeagueAugmentHistory`。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://raw.communitydragon.org/latest/cdragon/history/";
const { versions } = await (await fetch(base + "champions/zh_cn/ahri.json")).json();

for (const { patch, data } of versions) {
  const orb = data?.abilities.find(({ slot }) => slot === "Q");
  console.log(patch, orb?.cooldown, orb?.description);
}
```

## 字段

<!-- check cdragon/history/champions/zh_cn/ahri.json . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `first` | string | 这种语言最早有数据的版本 |
| `versions` | object[] | 每个有变化的版本一项，最新的在前 |

<!-- check cdragon/history/augments/zh_cn/338.json versions[] -->

| 每个版本的字段 | 类型 | 含义 |
| --- | --- | --- |
| `patch` | string | 从哪个版本开始是这样，一直到上面一项的版本为止 |
| `data` | object, null | 当时的内容。那个版本没有它时是 `null`，例如被移除的装备 |

列表里没有的版本就是没有变化。如果最后一项的版本不是 `first`，说明它是在那个版本加入的。

## `data` 的内容

字段和[带数值的技能描述](ability-numbers.md)、[带数值的装备、符文和强化符文](item-numbers.md)里的一样，去掉了图标和玩家感觉不到的内容：

| 类型 | 字段 |
| --- | --- |
| 英雄 | `name`、`stats`、`abilities` 和 `attack` |
| 技能 | `slot`、`spell`、`name`、`ranks`、`cooldown`、`cost`、`costText`、`charges`、`recharge`、`range`、`castRange`、`displayRange`、`castTime`、`channel`、`missiles`、`description`、`details` 和 `shapes` |
| 装备 | `name`、`price`、`priceTotal`、`parts`、`inStore`、`stats`、`description` 和 `details` |
| 符文 | `name`、`description` 和 `details` |
| 强化符文 | `name`、`rarity`、`description` 和 `details` |

有一个字段只有这里有：

<!-- check cdragon/history/items/zh_cn/3078.json versions[].data -->

| 装备的字段 | 类型 | 含义 |
| --- | --- | --- |
| `parts` | string[], optional | 合成它的装备的名称。用名称而不用 id，是因为旧的合成路线里可能有已经移除的装备 |

## 注意事项

- 描述是游戏里的原文，所以只改了措辞的版本也算一项。
- Riot 这些年重写过很多描述和数值，实际效果并没有变。判断是不是削弱之前，请先比较数值。
- 历史里没有各游戏模式的数值。需要的话，请比较两个版本的文件。
- 想看一个版本改动的所有文件，见[版本改动](changes.md)。
