---
title: 召唤师技能
description: 闪现、引燃等召唤师技能的 id、冷却时间和图标。
order: 6
---

# 召唤师技能

[`v1/summoner-spells.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/summoner-spells.json) 是一个列表，16.24 有 39 个条目。

<!-- check v1/summoner-spells.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 和对局数据里的 `summoner1Id`、`summoner2Id` 相同 |
| `name` | string | 有翻译 |
| `description` | string | 有翻译，很少带数值 |
| `cooldown` | number | 冷却时间，单位是秒 |
| `summonerLevel` | number | 需要的召唤师等级 |
| `gameModes` | string[] | 可以使用的模式，例如 `CLASSIC`、`ARAM`、`CHERRY` |
| `iconPath` | string | 图标的[资源路径](../getting-started/asset-paths.md) |

## 召唤师峡谷和极地大乱斗的技能

| id | 名称 | 16.24 的冷却时间 |
| --- | --- | --- |
| 1 | 净化 | 240 |
| 3 | 虚弱 | 240 |
| 4 | 闪现 | 300 |
| 6 | 幽灵疾步 | 240 |
| 7 | 治疗术 | 240 |
| 11 | 惩戒 | 15 |
| 12 | 传送 | 300 |
| 13 | 清晰术（极地大乱斗） | 240 |
| 14 | 引燃 | 180 |
| 21 | 屏障 | 180 |
| 32 | 标记（极地大乱斗） | 80 |

## 需要注意的地方

- 名称会重复。各个模式有自己的副本：斗魂竞技场的闪现是 `2202`，“经典召唤师峡谷”从 `71` 到 `777` 有一整套。请用 `gameModes` 过滤：

  ```js
  const url = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/summoner-spells.json";
  const spells = await (await fetch(url)).json();
  const rift = spells.filter((spell) => spell.gameModes.includes("CLASSIC"));
  ```

- 惩戒的几个升级形态共用 id `4294967295`，意思是“没有 id”。按 id 建表时请跳过它们。
- `gameModes` 用的是拳头的内部代号，含义见[队列和地图](queues-and-maps.md#内部代号)。
- 只有 id 或英文名时，可以用短链接：`https://cdn.communitydragon.org/latest/summoner-spell/flash`，见 [cdn 短链接](../cdn.md#召唤师技能)。
