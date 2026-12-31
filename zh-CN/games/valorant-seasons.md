---
title: 无畏契约赛季、通行证和套装
description: 无畏契约每一幕的起止时间、每个战斗通行证的奖励、商店里的皮肤套装，以及活动和任务，共 18 种语言。
order: 2.6
---

# 无畏契约赛季、通行证和套装

这里的文件写明了每一幕什么时候开始和结束，战斗通行证有哪些奖励，以及有哪些皮肤套装、活动和任务。用法和[英雄、皮肤与收藏品](valorant-agents.md)的文件一样：每种语言一个文件，带有 `id`、`uuid`、`name` 和 `asset`，图片写的是路径。

| [`val/latest/`](https://explore.communitydragon.cn/val/latest/) 里的文件 | 内容 |
| --- | --- |
| [`cdragon/seasons/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/seasons/zh_cn.json) | 封测以来的每个赛季和每一幕，带起止时间 |
| [`cdragon/passes/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/passes/zh_cn.json) | 战斗通行证、活动通行证和英雄装备，带全部奖励 |
| [`cdragon/bundles/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/bundles/zh_cn.json) | 商店里的皮肤套装，带图片和文字 |
| [`cdragon/events/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/events/zh_cn.json) | 活动，带起止时间 |
| [`cdragon/missions/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/missions/zh_cn.json) | 每日任务、每周任务和其他任务 |

皮肤和套装的价格，以及套装里有哪些皮肤，都不在文件里，只有游戏的服务器知道。

> [!NOTE]
> 这些文件从 2026 年 12 月 30 日开始提供。最新的几个游戏版本最先有，更早的版本会一个接一个补上。

## 赛季和幕

今天是哪一幕？

```js
const url = "https://static.communitydragon.org/val/latest/cdragon/seasons/zh_cn.json";
const { seasons } = await (await fetch(url)).json();

const now = new Date();
const act = seasons.find(({ type, start, end }) =>
  type === "act" && new Date(start) <= now && now < new Date(end));
const season = seasons.find(({ id }) => id === act.parent);

`${season.name} ${act.name}`; // 2026 年 12 月 30 日是 "V26 第六幕"
new Date(act.end);            // 结束时间
```

<!-- check https://static.communitydragon.org/val/latest/cdragon/seasons/zh_cn.json seasons[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`asset` | string | |
| `uuid` | string | 对局里的 `seasonId`，Riot API 里的 `actId` |
| `name` | string | 幕只写“第六幕”，所属的赛季在 `parent` 里 |
| `title` | string | “V26//第六幕”。第八季第三幕之前的幕为空 |
| `type` | string | `act` 是一幕，`episode` 是它所在的赛季。从 2025 年起，一年有两个同名的赛季。`era` 是一整年 |
| `parent` | string, null | 所属赛季的 `id` |
| `order` | number | 在同一种 `type` 里的顺序 |
| `start`、`end` | string | UTC 时间：`2026-10-14T00:00:00Z` |
| `ranked` | object, null | 排位部分，见下一个表格。只有各幕和封测才有 |

列表里也有还没开始的赛季：2027 年的各幕已经在里面了，但拳头还可能调整。这几幕的中文 `title` 在游戏里写成了 V26，所以请像例子里那样用赛季的 `name`。

<!-- check https://static.communitydragon.org/val/latest/cdragon/seasons/zh_cn.json seasons[].ranked -->

| `ranked` 里的字段 | 类型 | 含义 |
| --- | --- | --- |
| `uuid` | string | 排位部分自己的 id |
| `start`、`end` | string | |
| `table` | string | 当时使用哪一套段位。2022 年 6 月以来都是 `episode5`，也就是 [`ranks`](valorant-agents.md#段位) 里的这一套 |
| `borders` | object[] | 幕段位徽章的边框：`level`、`wins`、`uuid` 和 `picture`。分别需要 9、25、50、75 和 100 场胜利 |

## 通行证

战斗通行证分成若干章，每章有几个等级，每个等级有一个奖励：

```js
const url = "https://static.communitydragon.org/val/latest/cdragon/passes/zh_cn.json";
const { passes } = await (await fetch(url)).json();

const pass = passes.find(({ of }) => of?.id === "season_episodev26-2_act6"); // 某一幕的 id
pass.name; // "2026赛季//第六幕"
const rewards = pass.chapters.flatMap(({ levels }) => levels.map(({ reward }) => reward));
rewards.length;  // 55
rewards[0].name; // "鎏金曦光 追猎"
```

<!-- check https://static.communitydragon.org/val/latest/cdragon/passes/zh_cn.json passes[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `type` | string | `battlepass`（战斗通行证）、`event`（活动通行证）、`agent`（英雄装备）或 `newplayer`（新玩家） |
| `of` | object, null | 属于什么：`kind` 是文件（`seasons`、`events` 或 `agents`），`id` 是里面的条目 |
| `price` | number, null | 战斗通行证需要多少无畏点券，其他的免费 |
| `picture` | string, null | 只有少数才有 |
| `chapters` | object[] | 见下一个表格 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/passes/zh_cn.json passes[].chapters[] -->

| 每章的字段 | 类型 | 含义 |
| --- | --- | --- |
| `isEpilogue` | boolean | 是否为最后的尾声 |
| `levels` | object[] | 见下一个表格 |
| `rewards` | object[] | 完成这一章后所有人都能得到的奖励，不需要购买通行证 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/passes/zh_cn.json passes[].chapters[].levels[] -->

| 每级的字段 | 类型 | 含义 |
| --- | --- | --- |
| `xp` | number | 这一级需要的经验 |
| `prices` | object | 直接购买这一级的价格：`valorant_points`（无畏点券）和 `kingdom_credits`（王国币），不能用这种货币购买时是 `null` |
| `reward` | object | 见下一个表格 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/passes/zh_cn.json passes[].chapters[].levels[].reward -->

| 奖励的字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | 所在的文件：`skins`、`buddies`、`cards`、`sprays`、`titles`、`flex` 或 `currencies` |
| `id` | string | 在那个文件里的条目。在每章的 `rewards` 里，“默认 称号”和“随机 称号”是 `null`，因为它们不在任何列表里 |
| `uuid` | string | 玩家实际得到的东西。对皮肤、挂饰和喷漆来说，是它的某个等级 |
| `name` | string | 有翻译 |
| `picture` | string, null | 称号没有图片，还有一个喷漆也没有 |
| `amount` | number, null | 数量。大多数源晶点数是 `null`，表示通常的数量，但文件里没有写是多少 |
| `isFree` | boolean | 是否不购买通行证也能得到 |

## 皮肤套装

<!-- check https://static.communitydragon.org/val/latest/cdragon/bundles/zh_cn.json bundles[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `description`、`subtitle`、`details`、`promotion` | string | 商店里的文字。除了第一个，经常为空 |
| `picture`、`featured` | string | 商店里的图片，以及商店主推位的图片 |
| `banner` | string, null | 主界面上的横幅图片 |
| `logo` | string, null | 战队套装的队标 |

## 活动

<!-- check https://static.communitydragon.org/val/latest/cdragon/events/zh_cn.json events[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `shortName` | string | 简短的名称，例如“2026全球冠军赛：上海”是“2026全球冠军赛” |
| `start`、`end` | string | UTC 时间 |

活动的通行证在 [`passes`](#通行证) 里，用活动的 `id` 和 `of` 对应。有一个活动（`event_2025lny`）在游戏里没有名称。

## 任务

每周有三个每周任务，explore 上可以查看[一幕里每一周的任务](https://explore.communitydragon.cn/val/latest/?view=agents&show=missions)。`start` 相同的任务属于同一周，`end` 是这一幕结束的时间。

<!-- check https://static.communitydragon.org/val/latest/cdragon/missions/zh_cn.json missions[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`asset` | string | |
| `name` | string | 例如“使用你的技能”。很多任务的名称相同 |
| `type` | string, null | `daily`（每日）、`weekly`（每周）、`beginner`、`tutorial` 或 `newplayer` |
| `xp` | number, null | 得到的经验。游戏里没有写明时是 `null` |
| `start`、`end` | string, null | 每周任务有时间，每日任务没有 |
| `goals` | object[] | 要做什么：`id`、`uuid` 和 `amount`，例如 `abilityusageobjective` 200 次 |
| `tags` | string[] | 大多为空 |

## 更早的版本

`latest` 里有封测以来的所有赛季和战斗通行证，所以大多数工具不需要其他版本。更早版本的文件里，是当时的游戏所知道的内容。图片从 `11.02` 开始才有，在那之前这些字段是 `null`。

在 TypeScript 里，这些文件是 `ValorantSeasonsFile`、`ValorantPassesFile` 等。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。
