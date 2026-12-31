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

const plain = text => text.toLowerCase().replace(/\s+/g, "");
const asked = plain("jin kesi");
const found = names.filter(({ name, english = "", search = [] }) =>
  [name, english, ...search].some(word => plain(word) === asked),
);
found[0].name; // "金克丝"
```

中文别名来自腾讯公开的英雄列表、装备列表和拳头的游戏文本。例如，在 `zh_cn` 里搜“狐狸”或“阿璃”都能找到阿狸。简体中文名称还可以用不带声调的全拼或拼音首字母搜索。旧版本可能没有 `search` 字段。

如果 `zh_cn.json` 顶层有 `"moreSearch": true`，部分技能和强化符文的搜索词另存于 `cdragon/names/search/zh_cn.json`。把这个文件读到 `words` 里。条目本身没有 `search` 时，就用 `words[kind]?.[name]` 查找。

## 字段

<!-- check cdragon/names/zh_cn.json names[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `champion`（英雄）、`ability`（技能）、`item`（装备）、`rune`（符文）或 `augment`（强化符文） |
| `key` | string | 在其他文件里的叫法：`ahri`，或者装备、符文、强化符文的 id。技能的 `key` 是所属英雄的 |
| `slot` | string, optional | 只有技能才有：被动是 `P`，其余是 `Q`、`W`、`E`、`R` |
| `name` | string | 对应语言的名称 |
| `english` | string, optional | 英文名称，和 `name` 不同时才有 |
| `search` | string[], optional | 搜索时也能用的别名、简称、拼音或拼音首字母 |
| `about` | string, optional | 英雄的称号、技能所属的英雄，或者符文所在的系 |
| `icon` | string | 图片在版本文件夹里的路径 |

用 `key` 可以找到其余内容。同时要看 `kind`：装备三相之力和一个强化符文的 `key` 都是 `3078`。

| 种类 | 文件 |
| --- | --- |
| `champion`、`ability` | `cdragon/champions/{语言}/{key}.json`，见[带数值的技能描述](ability-numbers.md) |
| `item`、`rune`、`augment` | `cdragon/items`、`runes` 或 `augments` 里 `id` 相同的那一项，见[带数值的装备、符文和强化符文](item-numbers.md) |

## 所有语言在一个文件里

如果程序要用访问者的语言显示名称，不必每种语言各下载一个文件。[`cdragon/translations/champions.json`](https://raw.communitydragon.org/latest/cdragon/translations/champions.json) 包含全部英雄及其技能在所有语言中的名称，每一类都有这样一个文件：

```js
const base = "https://raw.communitydragon.org/latest/";
const { items } = await (await fetch(base + "cdragon/translations/items.json")).json();

const trinity = items.find(({ id }) => id === 3078);
trinity.names.zh_cn; // "三相之力"
trinity.names.en_us; // "Trinity Force"
```

<!-- check cdragon/translations/champions.json champions[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 与同类其他文件中的相同。云顶之弈等游戏里是字符串 |
| `alias` | string, optional | 英雄联盟的英雄和强化符文有：拳头的文件里用的名称 |
| `names` | object | 每种语言的名称：`en_us`、`de_de`、`zh_cn`……没有名称的语言不会出现 |
| `abilities` | object[], optional | 英雄联盟的英雄和无畏契约的英雄有：每个技能的 `names` 和 `slot`（`P`、`Q`、`W`、`E`、`R`，无畏契约还有 `C`、`X`、`passive`） |

其他游戏的一些文件还有：

| 字段 | 出现在 | 含义 |
| --- | --- | --- |
| `key` | 云顶之弈 | 与同类其他文件中的 `key` 相同 |
| `formerId` | 云顶之弈的装备和强化符文 | 它在英雄联盟客户端里的 id |
| `ability` | 云顶之弈的弈子 | 技能的 `names` |
| `code` | 符文大地传说的系列 | 其中卡牌代码的前两位 |

文件开头的 `languages` 列出其中包含的语言。

游戏里的每一类内容都有自己的文件。文件夹里可以看到全部文件，程序可以读取 JSON 列表：

| 游戏 | 例如 | 全部文件 |
| --- | --- | --- |
| 英雄联盟 | [`champions`](https://raw.communitydragon.org/latest/cdragon/translations/champions.json)、[`items`](https://raw.communitydragon.org/latest/cdragon/translations/items.json)、[`skins`](https://raw.communitydragon.org/latest/cdragon/translations/skins.json)、[`maps`](https://raw.communitydragon.org/latest/cdragon/translations/maps.json) | [文件夹](https://explore.communitydragon.cn/lol/latest/cdragon/translations/)、[JSON](https://raw.communitydragon.org/json/latest/cdragon/translations/) |
| 云顶之弈 | [`champions`](https://static.communitydragon.org/tft/latest/cdragon/translations/champions.json)、[`legends`](https://static.communitydragon.org/tft/latest/cdragon/translations/legends.json)、[`sets`](https://static.communitydragon.org/tft/latest/cdragon/translations/sets.json) | [文件夹](https://explore.communitydragon.cn/tft/latest/cdragon/translations/)、[JSON](https://static.communitydragon.org/json/tft/latest/cdragon/translations/) |
| 无畏契约 | [`agents`](https://static.communitydragon.org/val/latest/cdragon/translations/agents.json)、[`weapons`](https://static.communitydragon.org/val/latest/cdragon/translations/weapons.json)、[`seasons`](https://static.communitydragon.org/val/latest/cdragon/translations/seasons.json) | [文件夹](https://explore.communitydragon.cn/val/latest/cdragon/translations/)、[JSON](https://static.communitydragon.org/json/val/latest/cdragon/translations/) |
| 2XKO | [`fighters`](https://static.communitydragon.org/2xko/latest/cdragon/translations/fighters.json)、[`skins`](https://static.communitydragon.org/2xko/latest/cdragon/translations/skins.json) | [文件夹](https://explore.communitydragon.cn/2xko/latest/cdragon/translations/)、[JSON](https://static.communitydragon.org/json/2xko/latest/cdragon/translations/) |
| 符文大地传说 | [`cards`](https://static.communitydragon.org/lor/latest/cdragon/translations/cards.json)、[`relics`](https://static.communitydragon.org/lor/latest/cdragon/translations/relics.json) | [文件夹](https://explore.communitydragon.cn/lor/latest/cdragon/translations/)、[JSON](https://static.communitydragon.org/json/lor/latest/cdragon/translations/) |

## 包含哪些内容

- 玩家现在能遇到的一切。买不到的装备、旧符文和已关闭的强化符文不在里面。
- 每个名称只出现一次。很多装备在游戏文件里每个模式各有一份；这里优先用召唤师峡谷的那一份。完整的列表在 [`cdragon/items`](item-numbers.md#装备)。
- 换形态后效果不同的技能会出现两次：奈德丽的 `Q` 是“标枪投掷 / 推倒”和“推倒 / 标枪投掷”，图标也不同。
- 英雄排在最前面，每个英雄后面是自己的技能，然后是装备、符文和强化符文。
