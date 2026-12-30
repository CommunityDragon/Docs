---
title: 其他游戏
description: 云顶之弈、无畏契约、2XKO 和符文大地传说的文件在哪里，文件夹怎样组织。
order: 40
---

# 其他游戏

除了英雄联盟，CommunityDragon 还提供另外四款游戏的文件。浏览用 explore，在程序里读取用 static：

| 游戏 | 浏览 | 读取 | 说明 |
| --- | --- | --- | --- |
| 云顶之弈 | [explore/tft](https://explore.communitydragon.cn/tft/) | [static/tft](https://static.communitydragon.cn/tft/) | [云顶之弈](tft.md) |
| 无畏契约 | [explore/val](https://explore.communitydragon.cn/val/) | [static/val](https://static.communitydragon.cn/val/) | [无畏契约](valorant.md) |
| 2XKO | [explore/2xko](https://explore.communitydragon.cn/2xko/) | [static/2xko](https://static.communitydragon.cn/2xko/) | [2XKO](2xko.md) |
| 符文大地传说 | [explore/lor](https://explore.communitydragon.cn/lor/) | [static/lor](https://static.communitydragon.cn/lor/) | [符文大地传说](runeterra.md) |

两边的路径相同。explore 上的这个地址

```text
https://explore.communitydragon.cn/2xko/latest/lion/content/localization/game/en-us/game.json
```

在程序里对应的是：

```text
https://static.communitydragon.org/2xko/latest/lion/content/localization/game/en-us/game.json
```

## 版本

每个版本都有自己的文件夹，用该游戏的版本号命名。`latest` 是最新的版本。

| 游戏 | 最早 | 2026 年 12 月 29 日的最新版本 | 文件夹 |
| --- | --- | --- | --- |
| 云顶之弈 | `18.1` | `19.2` | 版本号、`latest` 和 `pbe` |
| 无畏契约 | `01.07.00.0470745` | `13.11.00.6022148` | 版本号和 `latest` |
| 2XKO | `0.5.1` | `1.3.3` | 版本号和 `latest` |
| 符文大地传说 | `0.7.0.33` | `7.11.16` | 版本号和 `latest` |

这些版本号和英雄联盟的版本没有关系。[`versions.json`](../getting-started/patches.md#怎样知道新版本已经准备好) 里有最新版本和所有版本的列表：

```js
const { games } = await (await fetch("https://static.communitydragon.org/versions.json")).json();
games.val.latest.version; // "13.11.00.6022148"
games.val.versions.map((entry) => entry.version);
```

## 每个版本都有文件清单

| 文件 | 内容 |
| --- | --- |
| `cdragon/files.exported.txt` | 文件夹里的所有路径，每行一个 |
| `cdragon/export.json` | 文件夹的生成时间、文件数量和文件类型 |

例如 [`tft/latest/cdragon/export.json`](https://static.communitydragon.org/tft/latest/cdragon/export.json)。一款游戏的文件清单可能有几十 MB，请只下载一次，然后在自己的副本里查找。做法见[批量下载](../getting-started/bulk-downloads.md)。

## 文件已经转换过

云顶之弈的独立客户端、无畏契约和 2XKO 使用虚幻引擎，符文大地传说使用 Unity。我们把文件转换成可以直接使用的格式：

| 游戏里 | 这里 |
| --- | --- |
| 贴图 | `.png` |
| 文本表 | `.json` |
| 声音 | `.ogg`，有时放在 `.zip` 里，见[声音](../sounds.md) |

云顶之弈还有带全部数值的[弈子、羁绊、装备和强化符文列表](tft-numbers.md)，符文大地传说有[卡牌和英雄之路的列表](runeterra-cards.md)以及[宠物、牌桌和卡背的列表](runeterra-collectibles.md)，无畏契约有[英雄、皮肤、地图和全部收藏品的列表](valorant-agents.md)以及[赛季、通行证和套装的列表](valorant-seasons.md)，2XKO 有[角色和全部收藏品的列表](2xko-fighters.md)。其余内容是图片、文本和声音，放在命名有规律的文件夹里。每款游戏的规律写在它自己的页面里。
