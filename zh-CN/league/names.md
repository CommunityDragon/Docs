---
title: 按名称查找
description: 每种语言一个小文件，包含所有英雄、技能、装备、符文和强化符文的名称，适合搜索框和机器人。
order: 2.7
---

# 按名称查找

有人输入“三相”或“阿狸 q”，你想知道指的是什么。[`cdragon/names/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/names/zh_cn.json) 把所有名称放在一个小文件里（传输时约 70 KB），不用为此下载那些大文件。[explore](https://explore.communitydragon.cn/lol/latest/) 的搜索用的就是它。

11.1 以来的每个版本和 `pbe` 都有这个文件，[语言](../getting-started/locales.md)和其他文件相同，简体中文是 `zh_cn`。

在 TypeScript 里，它是 `LeagueNamesFile`。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://raw.communitydragon.org/latest/";
const { names } = await (await fetch(base + "cdragon/names/zh_cn.json")).json();

const asked = "三相";
const found = names.filter(({ name, english = "" }) =>
  `${name} ${english}`.toLowerCase().includes(asked),
);
found[0]; // { kind: "item", key: "3078", name: "三相之力", english: "Trinity Force", … }
```

## 字段

<!-- check cdragon/names/zh_cn.json names[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `champion`（英雄）、`ability`（技能）、`item`（装备）、`rune`（符文）或 `augment`（强化符文） |
| `key` | string | 在其他文件里的叫法：`ahri`，或者装备、符文、强化符文的 id。技能的 `key` 是所属英雄的 |
| `slot` | string, optional | 只有技能才有：被动是 `P`，其余是 `Q`、`W`、`E`、`R` |
| `name` | string | 对应语言的名称 |
| `english` | string, optional | 英文名称，和 `name` 不同时才有 |
| `about` | string, optional | 英雄的称号、技能所属的英雄，或者符文所在的系 |
| `icon` | string | 图片在版本文件夹里的路径 |

用 `key` 可以找到其余内容。同时要看 `kind`：装备三相之力和一个强化符文的 `key` 都是 `3078`。

| 种类 | 文件 |
| --- | --- |
| `champion`、`ability` | `cdragon/champions/{语言}/{key}.json`，见[带数值的技能描述](ability-numbers.md) |
| `item`、`rune`、`augment` | `cdragon/items`、`runes` 或 `augments` 里 `id` 相同的那一项，见[带数值的装备、符文和强化符文](item-numbers.md) |

## 包含哪些内容

- 玩家现在能遇到的一切。买不到的装备、旧符文和已关闭的强化符文不在里面。
- 每个名称只出现一次。很多装备在游戏文件里每个模式各有一份；这里优先用召唤师峡谷的那一份。完整的列表在 [`cdragon/items`](item-numbers.md#装备)。
- 换形态后效果不同的技能会出现两次：奈德丽的 `Q` 是“标枪投掷 / 推倒”和“推倒 / 标枪投掷”，图标也不同。
- 英雄排在最前面，每个英雄后面是自己的技能，然后是装备、符文和强化符文。
