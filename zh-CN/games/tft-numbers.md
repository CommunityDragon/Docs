---
title: 带数值的弈子、羁绊、装备和强化符文
description: 最新赛季云顶之弈的全部内容：说明里已填好数值，每个星级都有，共 20 种语言，另有商店概率。
order: 1.5
---

# 带数值的弈子、羁绊、装备和强化符文

[大数据文件](tft.md#数据文件)包含大部分赛季，数值要自己填进说明。这里的文件只有一个赛季，体积小，而且说明已经填好数值：

```text
变为蜘蛛形态，获得280/330/400 (法术加成)生命值。
```

`19.1` 起的每个版本以及 `18.7` 的 `cdragon/` 里都有这些文件。[第 4 至 17 赛季](#以前的赛季)也有，但地址不同。explore 上的[云顶之弈英雄与羁绊](https://explore.communitydragon.cn/tft/latest/?view=tftset)可以直接查看这些内容，[弈子表格](https://explore.communitydragon.cn/tft/latest/?view=tftset&as=table)可以按 1、2、3 星的数值排序，也可以复制到电子表格里。

只需要一张图片或一个条目时，可以用名称组成[短链接](../cdn.md#云顶之弈)：[`cdn.communitydragon.org/tft/latest/champion/ahri/square`](https://cdn.communitydragon.org/tft/latest/champion/ahri/square)。

| [`tft/latest/`](https://explore.communitydragon.cn/tft/latest/) 里的文件 | 内容 |
| --- | --- |
| [`cdragon/champions/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json) | 弈子，带一星、二星、三星的属性和技能；能升到四星的弈子还有[四星的数值](#四星) |
| [`cdragon/traits/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/traits/zh_cn.json) | 羁绊，以及每一档的效果 |
| [`cdragon/items/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/items/zh_cn.json) | 散件、成装、纹章、光明装备、奥恩神器等 |
| [`cdragon/augments/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/augments/zh_cn.json) | 强化符文，带等级 |
| [`cdragon/names/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/names/zh_cn.json) | 只有以上所有内容的名称，适合搜索框 |
| [`cdragon/translations/{类别}.json`](https://static.communitydragon.org/tft/latest/cdragon/translations/champions.json) | 某一类的名称，[所有语言在一个文件里](../league/names.md#所有语言在一个文件里) |
| [`cdragon/sets/{语言}.json`](https://static.communitydragon.org/tft/latest/cdragon/sets/zh_cn.json) | 云顶之弈客户端里各赛季的名称，最新的在最前面：`19` 是 `棱彩音乐盛典` |
| [`cdragon/rules.json`](https://static.communitydragon.org/tft/latest/cdragon/rules.json) | 商店概率、卡池数量、等级、金币收入和回合。里面没有文字，所以所有语言共用一个文件 |

`latest` 是正式服当前的赛季，`pbe` 是测试服的赛季，`19.2` 这样的版本不会再变。语言是云顶之弈自带的 20 种，写法[和英雄联盟一样](../getting-started/locales.md)，但没有希腊语、罗马尼亚语和印尼语，另有新加坡中文 `zh_sg`。

在 TypeScript 里，这些文件是 `TftChampionsFile`、`TftTraitsFile` 等，`rules.json` 是 `TftRules`。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://static.communitydragon.org/tft/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/zh_cn.json`)).json())[kind];
const [champions, traits] = await Promise.all([load("champions"), load("traits")]);

const elise = champions.find(({ key }) => key === "elise");
elise.stats.health;        // [700, 1260, 2268]
elise.ability.description; // "变为蜘蛛形态，获得280/330/400 (法术加成)生命值。…"
elise.traits.map((key) => traits.find((trait) => trait.key === key).name); // ["离子火花", "主唱"]
base + elise.portrait;     // 头像
```

不需要从 id、图标或占位符里推算任何内容：

```js
const [items, augments] = await Promise.all([load("items"), load("augments")]);

const infinityEdge = items.find(({ key }) => key === "infinityedge");
infinityEdge.kind;     // "craftable"，由两件散件合成
infinityEdge.from;     // ["component_bfsword", "component_sparringgloves"]
infinityEdge.formerId; // "TFT_Item_InfinityEdge"

augments.filter(({ tier }) => tier === "prismatic"); // 棱彩强化符文
champions.filter(({ copies }) => copies); // 商店的弈子
champions.find(({ key }) => key === "janna").unlock.description; // 解锁迦娜的条件
traits.find(({ key }) => key === "arcanist").levels.map(({ units, style }) => `${units} ${style}`);
// ["2 bronze", "4 silver", "6 gold"]
```

每个文件都是一个对象，包含赛季编号 `set` 和列表。这些字段在所有文件里含义相同：

| 字段 | 含义 |
| --- | --- |
| `set` | 赛季编号 |
| `key` | 简短的名称，所有语言相同，文件之间用它互相引用 |
| `id` | Riot API 和大数据文件里的名称 |
| `name` | 有翻译 |
| `icon` | [图片](#图片)的路径 |

## 说明

| 字段 | 含义 |
| --- | --- |
| `description` | 带数值的说明。`90/135/200` 是一星、二星、三星的数值 |
| `markup` | 保留游戏标签的说明，可以用来上色；[每个数值](../league/ability-numbers.md#描述里的数值)外面也有一个标签 |
| `values` | 所有数值，以游戏里的名称为键：列表里有一个数值，或每个星级各一个 |
| `live` | 只有对局进行时才知道的占位符，例如随阶段提高的伤害。它们仍然以 `@Name@` 的形式留在说明里 |

## 弈子

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json champions[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `key`, `id`, `name` | string | |
| `cost` | number | 在商店里的费用档位，从 1 到 5，决定[刷新概率](#商店等级和回合)和边框颜色 |
| `price` | number | 购买需要的金币。通常和 `cost` 相同，但第 19 赛季的纳什男爵、洛、史密奇和娑娜 `cost` 是 5，价格是 7 |
| `sellsFor` | number[], optional | 一星、二星、三星的出售价格 |
| `copies` | number, null | 所有玩家共用的卡池里有多少张。也可能是 `null`：第 18 赛季有些弈子有第二形态，不会出现在商店里，例如伊莉丝的蜘蛛形态。它们的 `id` 和 `cost` 看起来和普通弈子一样，所以请用 `copies` 判断 |
| `unlock` | object, null | 玩家要做到什么，商店才会出现这名弈子，见[下文](#需要解锁的弈子)。一开始就有的弈子为 `null` |
| `plannerCode` | number, optional | 在[阵容规划器代码](tft.md#阵容规划器代码)里的编号 |
| `role` | string, null | `APCaster`、`ADTank` 等 |
| `traits` | string[] | 羁绊的 `key` |
| `icon`, `portrait`, `splash` | string | [图片](#图片)的路径 |
| `stats` | object | 基础属性，见下表 |
| `ability` | object | 技能：`name`、`icon` 和[说明](#说明) |
| `fourthStar` | object, optional | 四星时的数值，见[下文](#四星)。不能升到四星的赛季没有这个字段 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json champions[].stats -->

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `health` | number[], null | 一星、二星、三星的生命值。少数弈子（例如提伯斯）的生命值不在文件里，为 `null` |
| `attackDamage` | number[] | 一星、二星、三星的攻击力 |
| `attackSpeed` | number | 每秒攻击次数 |
| `armor`, `magicResist` | number | 护甲和魔法抗性，每个星级都一样 |
| `mana` | number | 施放技能需要的法力值 |
| `startingMana` | number | 回合开始时的法力值 |
| `range` | number | 以格为单位 |
| `critChance` | number | 暴击几率，`0.25` 是 25% |
| `critDamage` | number | 暴击伤害，`1.4` 是 140% |

### 四星

有几个赛季，弈子可以在战斗中升到四星。第 19 赛季，【K/DA】总星级达到 21 时，所有【K/DA】成员都会升到四星，而 K/DA纹章能让任何弈子成为【K/DA】成员。`fourthStar` 是四星时的数值，并说明弈子怎样升到四星。无论哪个赛季，`stats` 和 `values` 里的列表都只有三个数值。

```js
const elise = champions.find(({ key }) => key === "elise");
elise.stats.health;             // [700, 1260, 2268]
elise.fourthStar?.stats.health; // 3276
elise.fourthStar?.how[0].description; // "《女孩儿(GIRLS)》：【K/DA】成员跃升至4星。"
```

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json champions[].fourthStar -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `how` | object[] | 怎样升到四星，每种方式一项 |
| `stats` | object | 四星时的 `health`（生命值）和 `attackDamage`（攻击力）。其他属性每个星级都一样 |
| `ability` | object | 技能的[说明](#说明)，填入的是四星的数值。`values` 里每个名称的列表只有一个数值 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json champions[].fourthStar.how[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `trait` | string, optional | 让弈子升到四星的羁绊的 `key`。如果靠的是强化符文，字段名是 `augment`；装备则是 `item` |
| `units` | number, optional | 写有这句话的[羁绊档位](#羁绊)的 `units`，例如 `21` |
| `description` | string | 游戏里说明这一点的句子 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json champions[].fourthStar.stats -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `health`, `attackDamage` | number, null | 文件里没有时为 `null` |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json champions[].fourthStar.ability -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `description`, `markup` | string, null | 说明里有数值不知道四星是多少时为 `null` |

第 19 赛季及之前，有四星的是下面这些赛季。以后的赛季只要游戏文件里有四星，就会有这个字段。

| 赛季 | 哪些弈子能升到四星 | 方式 |
| --- | --- | --- |
| 19 | 所有带有【K/DA】羁绊的弈子 | 【K/DA】总星级达到 21 |
| 18 | 所有弈子 | 【日蚀骑士】有 8 个不同的 3 星弈子 |
| 13 和 14 | 1 费弈子 | 强化符文“高级月光” |
| 9（`13.12` 至 `13.17`） | 【约德尔人】 | 有三个 3 星弈子 |

商店里买不到四星，三个三星弈子也不会合成一个四星。

### 需要解锁的弈子

第 16 和 19 赛季有一些弈子，玩家达成条件之后商店里才会出现，例如让某名弈子装备三件装备。第 19 赛季有 32 名。只想在网页上显示条件的话，用 `unlock.description` 就够了：

```js
for (const { name, unlock } of champions) {
  if (unlock?.description) console.log(`${name}：${unlock.description}`);
}
```

其他字段可以让程序判断或分类。

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json champions[].unlock -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `description`, `markup` | string, null | 全部条件的[说明](#说明)，每个条件一行。阿卡丽(真实伤害)也需要解锁，但文件里没有写条件，所以她的这三个字段为 `null` |
| `conditions` | object[], null | 逐条列出的条件，见下表 |
| `level` | number, optional | 玩家需要达到的等级 |
| `doubleUp` | object, optional | 双人作战的条件不同时，这里有同样的字段：迦娜需要 20 利息，而不是 25 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json champions[].unlock.conditions[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `description`, `markup` | string | 这个条件自己的[说明](#说明) |
| `values` | object | 说明里的数值，以名称为键 |
| `required` | number | 游戏实际计数的目标，可能和说明里的数字不同：条件是一名带 1 件装备的 2 星吉格斯时，这里是 1 |
| `champions`, `traits`, `items` | string[], optional | 条件涉及的弈子、羁绊和装备的 `key` |
| `stars` | number, optional | 弈子需要的星级 |
| `before` | object, optional | 必须在这个 `stage` 和 `round` 之前完成 |
| `blockedBy` | string[], optional | 如果玩家先解锁了这些弈子，就不能再解锁这一名 |

## 羁绊

<!-- check https://static.communitydragon.org/tft/latest/cdragon/traits/zh_cn.json traits[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `key`, `id`, `name` | string | |
| `icon` | string | 图片的路径，是透明背景上的白色图案 |
| `isUnique` | boolean | 只属于一名弈子 |
| `description` | string | 完整说明 |
| `intro` | string | 不含各档效果的说明 |
| `levels` | object[] | 各档的效果，见下表 |
| `champions` | string[] | 拥有该羁绊的弈子的 `key` |
| `lineUps` | string[][], optional | 有些羁绊每局会给不同的弈子，例如第 19 赛季的合奏：这里列出所有可能的组合，游戏每局选其中一组。`champions` 里的弈子始终拥有该羁绊 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/traits/zh_cn.json traits[].levels[] -->

| 每一档的字段 | 类型 | 含义 |
| --- | --- | --- |
| `units` | number | 需要的数量。最高的数量可能出现两次：棱彩等级还有别的条件，说明文字或游戏里会写明。有两面的羁绊会先后列出两面的等级：真实伤害是 3、5、5、3、5、5 |
| `upTo` | number, null | 到下一档之前的最大数量，最高一档为 `null` |
| `counts` | string | `champions`；如果羁绊计算的是弈子的星级总和，则为 `stars` |
| `style` | string | `bronze`、`silver`、`gold`、`prismatic` 或 `unique` |
| `description`, `markup` | string | 这一档的效果 |
| `values` | object | 这一档的数值 |

## 装备

<!-- check https://static.communitydragon.org/tft/latest/cdragon/items/zh_cn.json items[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `key`, `id`, `name`, `icon` | string | |
| `kind` | string | `component`（散件）、`craftable`（两件散件合成）、`emblem`（纹章）、`radiant`（光明装备）、`artifact`、`support`、`consumable` 或 `special`。有的赛季还有自己的种类，例如第 19 赛季的 `prismatic quest item`、第 18 赛季的 `temporary` 和第 5 赛季的 `shadow` |
| `stats` | object | 提供的属性，见下表 |
| `from` | string[] | 两件散件的 `key` |
| `to` | string[] | 能合成的装备的 `key` |
| `isUnique` | boolean | 一名弈子只能携带一件 |
| `formerId` | string, optional | [在英雄联盟客户端里](tft.md#第-18-和-19-赛季的不同之处)的 id：`DA_BlueBuff` 是 `TFT_Item_BlueBuff` |
| `trait` | string, optional | 纹章提供的羁绊的 `key` |
| `radiant` | string, optional | 光明版本的 `key` |
| `normal` | string, optional | 光明装备对应的普通版本的 `key` |
| `description`, `markup` | string | [说明](#说明) |
| `values` | object | |
| `live` | string[], optional | |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/items/zh_cn.json items[].stats -->

| 属性 | 说明 |
| --- | --- |
| `health`, `armor`, `magicResist`, `mana`, `manaRegen` | 生命值、护甲、魔法抗性、法力值、法力回复，与游戏显示相同 |
| `attackDamage`, `abilityPower`, `attackSpeed`, `critChance`, `omnivamp`, `durability`, `damageAmp` | 攻击力、法术加成、攻击速度、暴击几率、全能吸血、伤害减免、伤害增幅。这些和其他属性都是比例：`0.6` 是 60% |

## 强化符文

<!-- check https://static.communitydragon.org/tft/latest/cdragon/augments/zh_cn.json augments[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `key`, `id`, `name`, `icon` | string | |
| `tier` | string, null | `silver`、`gold` 或 `prismatic` |
| `traits` | string[] | 相关羁绊的 `key` |
| `formerId` | string, optional | [在英雄联盟客户端里](tft.md#第-18-和-19-赛季的不同之处)的 id |
| `description`, `markup` | string | [说明](#说明) |
| `values` | object | |
| `live` | string[], optional | |

## 商店、等级和回合

`rules.json` 是一局游戏里对所有玩家都相同的数值。商店的一个格子出现某名弈子的概率，等于这个费用的概率，乘以这名弈子剩余的张数，再除以这个费用所有弈子剩余的总张数。有些弈子要先解锁，例如第 19 赛季的纳什男爵：解锁之前商店里不会出现，尽管它们也有 `copies`。explore 上的[商店页面](https://explore.communitydragon.cn/tft/latest/?view=tftset&show=shop)可以查看这些数值，还能算出找到某名弈子的概率。

```js
const rules = await (await fetch(`${base}cdragon/rules.json`)).json();

const level = rules.levels.find((one) => one.level === 7);
level.odds[3 - 1];             // 0.43，即 43% 的格子是 3 费弈子
rules.costs[3 - 1].copies;     // 每名 3 费弈子有 18 张
rules.stages[2 - 1].rounds[3]; // "carousel"，即 2-4 回合
```

每个赛季的概率不同：7 级时出现 3 费弈子的概率，第 19 赛季是 43%，[第 17 赛季](https://raw.communitydragon.org/16.16/cdragon/tft/rules.json)是 40%。

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `set` | number | |
| `player` | object, optional | 每名玩家的初始数值，见下表 |
| `levels` | object[] | 每个等级的经验和概率，见下文 |
| `costs` | object[] | 每个费用的弈子有多少张，见下文 |
| `income` | object | 每回合的金币，见下文 |
| `stages` | object[] | 每个阶段的回合，见下文 |
| `roundIcons` | object, optional | 每种回合进行时游戏里显示的图标的路径 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json player -->

| `player` 的字段 | 类型 | 含义 |
| --- | --- | --- |
| `health` | number | 每名玩家开始时的生命值 |
| `maxLevel` | number | `levels` 里的等级可能比它多，因为游戏里也有那些等级的概率 |
| `rerollPrice` | number | 刷新商店需要的金币 |
| `experiencePrice` | number | 购买一次经验需要的金币 |
| `experienceBought` | number | 购买一次得到的经验 |
| `experiencePerRound` | number | 每回合自动获得的经验 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json levels[] -->

| 每个等级的字段 | 类型 | 含义 |
| --- | --- | --- |
| `level` | number | 从 1 开始 |
| `experience` | number, null, optional | 升到下一级需要的经验。从 `maxLevel` 起为 `null` |
| `odds` | number[] | 商店的一个格子出现每个费用的概率，从 1 费开始。`0.43` 是 43% |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json costs[] -->

| 每个费用的字段 | 类型 | 含义 |
| --- | --- | --- |
| `cost` | number | 弈子的 `cost` |
| `copies` | number | 这个费用的每名弈子，所有玩家共用多少张 |
| `sellsFor` | number[], optional | 一星、二星、三星的出售价格。`price` 不同的弈子有[自己的数值](#弈子) |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json stages[] -->

| 每个阶段的字段 | 类型 | 含义 |
| --- | --- | --- |
| `stage` | number | 从 1 开始 |
| `rounds` | string[] | 每个回合是什么：`players`（玩家对战）、`monsters`（野怪）、`carousel`（选秀）、`augment`（选择强化符文）或 `encounter`（奇遇）。新赛季可能带来新的回合，这时用的是游戏自己的叫法 |
| `damage` | number, optional | 战败时的基础伤害，对方存活弈子造成的伤害另算 |

<!-- check https://static.communitydragon.org/tft/latest/cdragon/rules.json income -->

| `income` 的字段 | 类型 | 含义 |
| --- | --- | --- |
| `rounds` | number[], optional | 从 1-1 开始每回合的金币 |
| `wins`, `losses` | number[] | 连胜或连败 1、2、3…… 次时额外获得的金币 |

这三个列表的最后一个数值适用于之后的所有情况。文件里没有利息，因为游戏的数据表里没有。

## 名称

<!-- check https://static.communitydragon.org/tft/latest/cdragon/names/zh_cn.json names[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `champion`、`ability`、`trait`、`item` 或 `augment` |
| `key` | string | 在其他文件里的 `key`。技能用的是所属弈子的 `key` |
| `name` | string | 有翻译 |
| `english` | string, optional | 与译名不同时的英文名 |
| `search` | string[], optional | 搜索时也能用的别名、简称、拼音或拼音首字母 |
| `about` | string, optional | 弈子的羁绊，或技能所属的弈子 |
| `tier` | string, optional | 只有强化符文才有 |
| `icon` | string | |

用法和[英雄联盟的名称文件](../league/names.md)一样。

## 图片

在路径前面加上版本的地址：`https://static.communitydragon.org/tft/latest/` 加 `icon`。

强化符文的图标是**黑底红色图案，带蓝色光晕**，因为游戏会按等级上色。在浏览器里用 SVG 滤镜可以做到同样的效果。下面的例子显示为金色：

```html
<svg width="0" height="0">
  <filter id="gold" color-interpolation-filters="sRGB">
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 .82  0 0 0 0 .38  1 0 .4 0 0" />
  </filter>
</svg>
<img style="filter: url(#gold)" alt="值得等待"
  src="https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/augment_shared/content/worththewait/t_augmenticon_worththewait.png">
```

## 以前的赛季

第 17 赛季以前，云顶之弈在英雄联盟客户端里进行。从 `10.19` 到 `16.16`，每个英雄联盟版本在 raw 上都有当时赛季的同样文件：

```text
https://raw.communitydragon.org/12.4/cdragon/tft/champions/zh_cn.json
```

`traits`、`items`、`augments`（第 6 赛季起）、`names` 和 `rules.json` 也有。语言包括现在的 20 种，以及英雄联盟当时支持的其他语言。

| 赛季 | 名称 | 版本 | 最后一个版本 |
| --- | --- | --- | --- |
| 17 | 星神 | 16.8 – 16.16 | [页面](https://explore.communitydragon.cn/lol/16.16/?view=tftset), [文件](https://raw.communitydragon.org/16.16/cdragon/tft/champions/zh_cn.json) |
| 16 | 英雄联盟传奇 | 15.24 – 16.7 | [页面](https://explore.communitydragon.cn/lol/16.7/?view=tftset), [文件](https://raw.communitydragon.org/16.7/cdragon/tft/champions/zh_cn.json) |
| 15 | 天下无双格斗大赛 | 15.15 – 15.23 | [页面](https://explore.communitydragon.cn/lol/15.23/?view=tftset), [文件](https://raw.communitydragon.org/15.23/cdragon/tft/champions/zh_cn.json) |
| 14 | 赛博之城 | 15.7 – 15.14 | [页面](https://explore.communitydragon.cn/lol/15.14/?view=tftset), [文件](https://raw.communitydragon.org/15.14/cdragon/tft/champions/zh_cn.json) |
| 13 | 双城之战2 | 14.23 – 15.6 | [页面](https://explore.communitydragon.cn/lol/15.6/?view=tftset), [文件](https://raw.communitydragon.org/15.6/cdragon/tft/champions/zh_cn.json) |
| 12 | 魔法大乱斗 | 14.15 – 14.22 | [页面](https://explore.communitydragon.cn/lol/14.22/?view=tftset), [文件](https://raw.communitydragon.org/14.22/cdragon/tft/champions/zh_cn.json) |
| 11 | 画中灵 | 14.6 – 14.14 | [页面](https://explore.communitydragon.cn/lol/14.14/?view=tftset), [文件](https://raw.communitydragon.org/14.14/cdragon/tft/champions/zh_cn.json) |
| 10 | 强音争霸 | 13.23 – 14.5 | [页面](https://explore.communitydragon.cn/lol/14.5/?view=tftset), [文件](https://raw.communitydragon.org/14.5/cdragon/tft/champions/zh_cn.json) |
| 9.5 | 志逐天际 | 13.18 – 13.22 | [页面](https://explore.communitydragon.cn/lol/13.22/?view=tftset), [文件](https://raw.communitydragon.org/13.22/cdragon/tft/champions/zh_cn.json) |
| 9 | 符文大陆传说 | 13.12 – 13.17 | [页面](https://explore.communitydragon.cn/lol/13.17/?view=tftset), [文件](https://raw.communitydragon.org/13.17/cdragon/tft/champions/zh_cn.json) |
| 8.5 | 铲铲市危机！！ | 13.6 – 13.11 | [页面](https://explore.communitydragon.cn/lol/13.11/?view=tftset), [文件](https://raw.communitydragon.org/13.11/cdragon/tft/champions/zh_cn.json) |
| 8 | 怪兽来袭！ | 12.23 – 13.5 | [页面](https://explore.communitydragon.cn/lol/13.5/?view=tftset), [文件](https://raw.communitydragon.org/13.5/cdragon/tft/champions/zh_cn.json) |
| 7.5 | 隐秘海域 | 12.17 – 12.22 | [页面](https://explore.communitydragon.cn/lol/12.22/?view=tftset), [文件](https://raw.communitydragon.org/12.22/cdragon/tft/champions/zh_cn.json) |
| 7 | 巨龙之境 | 12.11 – 12.16 | [页面](https://explore.communitydragon.cn/lol/12.16/?view=tftset), [文件](https://raw.communitydragon.org/12.16/cdragon/tft/champions/zh_cn.json) |
| 6.5 | 霓虹之夜 | 12.4 – 12.10 | [页面](https://explore.communitydragon.cn/lol/12.10/?view=tftset), [文件](https://raw.communitydragon.org/12.10/cdragon/tft/champions/zh_cn.json) |
| 6 | 双城之战 | 11.22 – 12.3 | [页面](https://explore.communitydragon.cn/lol/12.3/?view=tftset), [文件](https://raw.communitydragon.org/12.3/cdragon/tft/champions/zh_cn.json) |
| 5.5 | 英雄之黎明 | 11.15 – 11.21 | [页面](https://explore.communitydragon.cn/lol/11.21/?view=tftset), [文件](https://raw.communitydragon.org/11.21/cdragon/tft/champions/zh_cn.json) |
| 5 | 光明与黑暗 | 11.9 – 11.14 | [页面](https://explore.communitydragon.cn/lol/11.14/?view=tftset), [文件](https://raw.communitydragon.org/11.14/cdragon/tft/champions/zh_cn.json) |
| 4.5 | 瑞兽闹新春 | 11.2 – 11.8 | [页面](https://explore.communitydragon.cn/lol/11.8/?view=tftset), [文件](https://raw.communitydragon.org/11.8/cdragon/tft/champions/zh_cn.json) |
| 4 | 命运之轮 | 10.19 – 11.1 | [页面](https://explore.communitydragon.cn/lol/11.1/?view=tftset), [文件](https://raw.communitydragon.org/11.1/cdragon/tft/champions/zh_cn.json) |

没有 `12.24` 和 `13.2` 的文件，也没有第 1 至 3 赛季和 `18.1` 至 `18.6` 的文件。图片在 `https://raw.communitydragon.org/12.4/` 加 `icon`。

拳头当时的文件内容较少，所以有些地方不同：

- 没有 `sets`。
- `rules.json` 没有 `player`、`experience`、`sellsFor`、`damage` 和 `roundIcons`，`income` 里没有 `rounds`。从 `10.22` 开始才有这个文件。
- 第 16 赛季（`15.24` 至 `16.7`）有 40 名弈子带 `unlock`。`16.8` 至 `16.15` 只有劫：他由一个强化符文带来，所以他的 `unlock` 有 `stage` 和 `round`，条件里有这个强化符文的 `key`，字段名是 `augment`。
- `copies` 从 `11.4` 开始才有。第 15 和 16 赛季请看每名弈子自己的数值，因为同一费用的弈子张数不完全相同。
- 没有 `price` 和 `plannerCode`。
- `fourthStar` 里的 `health` 和 `attackDamage` 为 `null`：这些文件只有技能的数值。
- 有少数数值在拳头的文件里根本没有，此时为 `null`：特殊弈子的 `role`、`stats` 中的某一项、强化符文的 `tier`。
- 装备可能有 `attackDamageFlat`：`10` 表示增加 10 点攻击力，而 `attackDamage` 是百分比。第 5 赛季有 `kind` 为 `shadow` 的装备（暗影装备）。
- 拳头在两个版本之间做的改动，会出现在下一个版本里。
- 没有第 12 赛季的魔咒、第 15 赛季的强化能力，也没有双人作战和狂暴模式的不同之处。

## 从 Data Dragon 迁移

拳头的 Data Dragon 用 `tft-champion.json`、`tft-item.json`、`tft-trait.json` 和 `tft-augments.json` 提供最新赛季的名称和图片。`id` 完全相同，所以程序能找到同样的内容。不同的只有结构，另外有一个字段名的含义不一样：

| `tft-champion.json` | 这里 |
| --- | --- |
| `data`，以 `id` 为键的对象 | `champions`，列表 |
| `id`、`name` | `id`、`name` |
| `tier` | `cost`，弈子的费用，1 到 5 |
| `cost` | `price`，购买一张需要的金币 |
| `image.icon`、`image.full` | `icon`、`splash`：[图片的路径](#图片)，不是文件名 |

```js
const byId = Object.fromEntries(champions.map((one) => [one.id, one]));
byId.DA_BaronNashor19.cost;  // 5，即 Data Dragon 的 `tier`
byId.DA_BaronNashor19.price; // 7，即那里的 `cost`
```

羁绊、技能、数值、合成公式、商店以及简体中文，只有这里才有。Data Dragon 里的小小英雄和棋盘，在我们的[英雄联盟里的其他云顶之弈文件](tft.md#英雄联盟里的其他云顶之弈文件)里。

## 已经在读取 raw 的程序

已经使用 raw 的程序在那里也能找到同样的文件：[`latest`](https://raw.communitydragon.org/latest/cdragon/tft/champions/zh_cn.json) 和 [`pbe`](https://raw.communitydragon.org/pbe/cdragon/tft/champions/zh_cn.json) 的 `cdragon/tft/champions/zh_cn.json`，就在大数据文件旁边，`cdragon/tft/rules.json` 也在那里。这时图片在 `game/` 下面：`https://raw.communitydragon.org/latest/game/` 加 `icon`。
