---
title: 队列和地图
description: 队列 id 和地图 id 对应的名称，以及模式内部代号的含义。
order: 8
---

# 队列和地图

| 文件 | 内容 |
| --- | --- |
| [`v1/queues.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/queues.json) | 客户端认识的所有队列，16.24 有 422 个条目 |
| [`v1/maps.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/maps.json) | 六张地图 |

## queues.json

<!-- check v1/queues.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 对局数据里的 `queueId` |
| `name` | string | 有翻译。有 88 个条目为空 |
| `shortName` | string | 简短名称 |
| `description` | string | 大多和名称一样 |
| `detailedDescription` | string | 大多为空 |
| `gameSelectModeGroup` | string | `kSummonersRift`、`kARAM`、`kTeamfightTactics`、`kJade` 或 `kAlternativeLeagueGameModes` |
| `gameSelectCategory` | string | `kPvP`、`kVersusAI` 或 `kCustom` |
| `gameSelectPriority` | number | 在客户端里的排列位置 |
| `pickMode` | string | 选英雄的方式，例如 `TeamBuilderDraftPickStrategy`。经常为空 |
| `viableChampionRoster` | number[] | 这个队列允许使用的英雄 id |
| `isLimitedTimeQueue`, `isSkillTreeQueue`, `isBotHonoringAllowed`, `hidePlayerPosition` | boolean | 客户端使用的设置 |

这里没有地图字段。对局数据里，地图在 `mapId`。

列表里有 410 个不同的 id：`0` 出现十二次，`6105` 出现两次。按 id 建表时会保留最后一个，没有问题。

> [!NOTE]
> 14.12 及以前，`queues.json` 是以 id 为键的对象；从 14.13 开始是列表。需要读取旧版本的代码要同时支持两种。

### 最常见的队列

| id | 名称 |
| --- | --- |
| 400、430 | 匹配模式（征召模式、自选模式） |
| 420 | 排位赛 单排/双排 |
| 440 | 排位赛 灵活排位 |
| 450 | 极地大乱斗 |
| 480 | 快速模式 |
| 490 | 快速匹配 |
| 700 | 冠军杯赛 |
| 720 | 冠军杯赛（极地大乱斗） |
| 870、880、890 | 人机对战：入门级、新手级、一般级 |
| 900 | 无限乱斗 |
| 1020 | 克隆大作战 |
| 1090、1100、1130、1160 | 云顶之弈：匹配、排位、狂暴模式、双人作战 |
| 1400 | 终极魔典 |
| 1700、1710 | 斗魂竞技场 |
| 2300 | 神木之门 |
| 2400 | 海克斯大乱斗 |

文件里有的队列不一定正在开放。它只说明客户端认识哪些队列，不代表今天能玩到什么。

## maps.json

<!-- check v1/maps.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 对局数据里的 `mapId` |
| `name` | string | 有翻译 |
| `description` | string | 有翻译 |
| `mapStringId` | string | 简短代码 |

| id | 文件里的名称 | 代码 |
| --- | --- | --- |
| 0 | 常规 | |
| 11 | 召唤师峡谷 | `SR` |
| 12 | 随机地图 | `HA` |
| 22 | 云顶之弈 | `TFT` |
| 30 | 斗魂竞技场 | `TGR` |
| 453 | 经典召唤师峡谷 | `JD` |

12 号是极地大乱斗的地图。它原来叫嚎哭深渊，后来极地大乱斗有了更多地图，名称就改了。旧地图会从文件里删除，所以读取旧对局时，请使用[对局所在版本的文件夹](riot-api.md#使用对局所在的版本)。

每张地图的小地图图片、边界和各种位置见[地图上的位置](map-places.md)。

## 内部代号

在文件名、`gameModes` 和 Riot API 的 `gameMode` 里，拳头用内部代号表示模式：

| 内部代号 | 模式 |
| --- | --- |
| `CLASSIC` | 召唤师峡谷，包括所有匹配和排位 |
| `cherry` | 斗魂竞技场 |
| `kiwi` | 海克斯大乱斗 |
| `jade` | 经典召唤师峡谷 |
| `strawberry` | 无尽狂潮 |
| `ultbook` | 终极魔典 |
| `kingporo` | 魄罗大乱斗 |

不同文件里的大小写不一样：`CHERRY`、`cherry`、`Kiwi`、`KIWI`。比较时请忽略大小写。

所有模式在各种语言里的名称见整理好的文件里的 [`words`](item-numbers.md#模式的名称)。
