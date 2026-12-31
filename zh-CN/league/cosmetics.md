---
title: 图标、表情、守卫等外观内容
description: 召唤师图标、表情、守卫皮肤、旗帜、小小英雄和战利品在哪些文件里。
order: 9
---

# 图标、表情、守卫等外观内容

英雄皮肤有[单独的一页](skins.md)，其他可以拥有或展示的内容都在这里。所有名称和描述都有翻译。

头像、表情、守卫、旗帜、奖杯和终结特效也有[整理好的文件](collection.md)，并写明首次出现的版本。只想查看的话，请打开 explore 上的[头像](https://explore.communitydragon.cn/lol/latest/?view=skins&show=icons)、[表情](https://explore.communitydragon.cn/lol/latest/?view=skins&show=emotes)或[守卫](https://explore.communitydragon.cn/lol/latest/?view=skins&show=wards)。

| 内容 | 文件 | 16.24 的条目数 |
| --- | --- | --- |
| 召唤师图标 | [`v1/summoner-icons.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/summoner-icons.json)、[`v1/summoner-icon-sets.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/summoner-icon-sets.json) | 5,234 |
| 表情 | [`v1/summoner-emotes.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/summoner-emotes.json) | 2,466 |
| 守卫皮肤 | [`v1/ward-skins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/ward-skins.json)、[`v1/ward-skin-sets.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/ward-skin-sets.json) | 266 |
| 旗帜和徽章 | [`v1/regalia.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/regalia.json)、[`v1/summoner-banners.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/summoner-banners.json) | 140 和 119 |
| 冠军杯赛奖杯 | [`v1/summoner-trophies.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/summoner-trophies.json) | 80 |
| 水晶枢纽终结特效 | [`v1/nexusfinishers.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/nexusfinishers.json) | 7 |
| 永恒星碑 | [`v1/statstones.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/statstones.json) | 519 组 |
| 挑战和头衔 | [`v1/challenges.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/challenges.json) | 406 和 360 |
| 小小英雄（包括英雄级小小英雄） | [`v1/companions.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/companions.json) | 2,059 |
| 云顶之弈的棋盘、进攻特效、传送门 | [`v1/tftmapskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/tftmapskins.json)、[`v1/tftdamageskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/tftdamageskins.json)、[`v1/tftzoomskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/tftzoomskins.json) | 143、361、67 |
| 战利品 | [`v1/loot.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/loot.json) | 3,801 件 |

## 召唤师图标

只要图片的话，有 id 就够了，Riot API 里叫 `profileIconId` 或 `profileIcon`。图片是 JPG 格式：

```text
https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/profile-icons/588.jpg
https://cdn.communitydragon.org/latest/profile-icon/588
```

需要图标名称时，再读取 `summoner-icons.json`（2.3 MB）。

<!-- check v1/summoner-icons.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 图标 id |
| `contentId` | string | 拳头的内部 id |
| `title` | string | 图标名称 |
| `yearReleased` | number | 推出年份 |
| `isLegacy` | boolean | 已经无法获得 |
| `imagePath` | string, optional | [资源路径](../getting-started/asset-paths.md)。有 86 个图标没有图片，也就没有这个字段 |
| `descriptions` | object[] | 由 `region` 和 `description` 组成，通常只有地区为 `riot` 的一条 |
| `rarities` | object[] | 由 `region` 和 `rarity` 组成 |
| `disabledRegions` | string[] | 不提供这个图标的地区 |
| `esportsTeam`, `esportsRegion`, `esportsEvent` | string, optional | 只有电竞图标才有 |

[`v1/profile-icons.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/profile-icons.json) 是一个小列表，只有 `id` 和 `iconPath`，适合用来检查图标是否存在。

## 表情

<!-- check v1/summoner-emotes.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 表情 id |
| `contentId` | string | 拳头的内部 id |
| `name`, `description` | string | 有翻译 |
| `inventoryIcon` | string | 图片的[资源路径](../getting-started/asset-paths.md) |
| `taggedChampionsIds` | number[] | 表情里的英雄 |

少数表情没有图片，它们的 `inventoryIcon` 只有 `/lol-game-data/assets/` 这一段。生成链接之前请先检查。

## 守卫皮肤

<!-- check v1/ward-skins.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 守卫皮肤 id |
| `contentId` | string | 拳头的内部 id |
| `name`, `description` | string | 有翻译 |
| `wardImagePath` | string | 守卫图片的[资源路径](../getting-started/asset-paths.md) |
| `wardShadowImagePath` | string | 影子，是单独的一张图，放在守卫下面 |
| `isLegacy` | boolean | 已经无法获得 |
| `regionalDescriptions`, `rarities` | object[] | 各地区的文字和稀有度 |

图片地址也可以用 id 拼出来：[`content/src/leagueclient/wardskinimages/wardhero_1.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/content/src/leagueclient/wardskinimages/wardhero_1.png) 和 [`wardheroshadow_1.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/content/src/leagueclient/wardskinimages/wardheroshadow_1.png)。

## 旗帜和徽章

<!-- check v1/regalia.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 写成文本的数字 |
| `idSecondary` | string | 段位或变体，例如 `UNRANKED` |
| `contentId` | string | 拳头的内部 id |
| `assetPath` | string | 图片的[资源路径](../getting-started/asset-paths.md) |
| `regaliaType` | string | `kBanner` 或 `kNone` |
| `localizedName`, `localizedDescription` | string | 有翻译 |
| `isSelectable` | boolean | 玩家可以选择 |
| `isTencentOnly` | boolean | 国服专属 |

单独的 `id` 会重复，请把 `id` 和 `idSecondary` 合在一起使用。

## 挑战

`challenges.json` 是一个对象，包含 `challenges` 和 `titles`。`challenges` 的键就是 Riot API 挑战接口使用的 id。`titles` 是玩家通过挑战获得的头衔。如果达到某一级可以获得头衔，那一级的 `rewards` 里会有类别为 `TITLE` 的奖励：

```js
const url = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/challenges.json";
const { challenges, titles } = await (await fetch(url)).json();

const [reward] = challenges["101104"].thresholds.GOLD.rewards; // 挑战“回血不如回温泉”
titles[reward.id].name; // "仁心仁术"
```

<!-- check v1/challenges.json challenges{} -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `name`, `description`, `descriptionShort` | string | 有翻译 |
| `source` | string | 点数来源：对局（`EOGD`）、其他挑战（`CHALLENGES`）等 |
| `tags` | object | `parent` 是上一级分组的 id |
| `queueIds` | number[] | 计入哪些[队列](queues-and-maps.md)，为空表示不限 |
| `seasons` | number[] | 所属赛季 |
| `endTimestamp` | number | 结束时间，0 表示不会结束 |
| `thresholds` | object | 从 `IRON` 到 `CHALLENGER`，每一级需要的点数（`value`）和奖励（`rewards`） |
| `levelToIconPath` | object | 每一级徽章的[资源路径](../getting-started/asset-paths.md) |
| `leaderboard` | boolean | 有排行榜 |
| `reverseDirection` | boolean | 数值越低越好 |

## 小小英雄

<!-- check v1/companions.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `itemId` | number | 请用它作为键。在[对局数据](riot-api.md#每个字段对应的短链接)里是 `companion.item_ID`。只要图片的话，用 cdn 的 [`tactician/13011`](https://cdn.communitydragon.org/latest/tactician/13011) |
| `contentId` | string | 拳头的内部 id |
| `name`, `description`, `speciesName` | string | 有翻译 |
| `speciesId` | number | 同一个小小英雄的所有配色共用 |
| `level` | number | 星级，1 到 3 |
| `upgrades` | string[] | 后面几个星级的 `contentId` |
| `loadoutsIcon` | string | 图片的[资源路径](../getting-started/asset-paths.md) |
| `companionType` | string | `kLittleLegend`、`kChibi`（英雄级小小英雄）或 `kStyle2` |
| `rarity`, `TFTRarity` | string | 例如 `Epic` 和 `kMythic` |
| `rarityValue` | number | 用数字表示的稀有度 |
| `isDefault`, `TFTOnly`, `IsWIP` | boolean | 客户端使用的标记 |

## 战利品

在 `loot.json` 里，`LootItems` 的 id 由类型和物品 id 组成：`COMPANION_…`、`STATSTONE_SHARD_…`、`CHEST_…`。`LootRecipes` 写明它们可以合成或兑换成什么。文件里没有价格，大多也没有概率。
