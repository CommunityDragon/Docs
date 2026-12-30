---
title: 从 Data Dragon 迁移
description: Data Dragon 的每个文件和字段对应这里的什么，以及什么时候应该继续用 Data Dragon。
order: 14
---

# 从 Data Dragon 迁移

[Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon) 是拳头官方提供的静态文件，CommunityDragon 提供的是游戏本身的文件。两边的 id 相同，可以一起使用。

## 只换域名

`cdn.communitydragon.org` 支持 Data Dragon 的地址，键、类型和 id 都相同：

| Data Dragon | 这里 |
| --- | --- |
| `https://ddragon.leagueoflegends.com/cdn/16.24.1/data/zh_CN/champion.json` | [`https://cdn.communitydragon.org/cdn/16.24.1/data/zh_CN/champion.json`](https://cdn.communitydragon.org/cdn/16.24.1/data/zh_CN/champion.json) |

`versions.json`、`languages.json`、`realms`、数据文件和图片都可以这样用，版本号也可以写 `latest` 或 `pbe`。11.1 之前的版本、雪碧图和其他地址会跳转到拳头的服务器。

比 Data Dragon 更好的地方：

- 文本里直接有数值：`35/60/85/110/135 (+50% AP)`，而不是 `{{ totaldamage }}`。`?` 表示只有在对局中才能知道的数值。
- `attackdamageperlevel` 是真实的值，`datavalues` 里有每个技能各等级的数值。
- 被动技能有带数值的 `tooltip`。

对于 `pbe` 和拳头还没有发布的版本，使用技巧和搜索关键词来自 Data Dragon 的最新版本。

## 该用哪一个

| 需要什么 | 用哪个 |
| --- | --- |
| 英雄、装备、符文和召唤师技能的名称、图标、文本 | 都可以 |
| 属性碎片、队列名称、强化符文、炫彩颜色、皮肤系列、图标名称 | CommunityDragon |
| 准确的技能数值和加成、云顶之弈的属性和效果 | CommunityDragon |
| `pbe` 的文件，或者其他游戏的文件 | CommunityDragon |
| 装备在哪张地图出售、出售价格、使用技巧和对抗技巧 | Data Dragon，或者 cdn 上的相同地址 |
| 雪碧图、每个版本的完整压缩包、各地区的当前版本 | Data Dragon |

## 版本号

Data Dragon 的版本号有三个数字，这里是两个：`16.24.1` 对应文件夹 `16.24`，保留前两个即可。Data Dragon 没有 `latest`，这里有；什么时候不该用它，见[版本、latest 和 pbe](../getting-started/patches.md)。

[cdn 短链接](../cdn.md)也接受 Data Dragon 的版本号：`https://cdn.communitydragon.org/16.24.1/champion/103/square`。

## 语言

| Data Dragon | 客户端数据（`v1/…`） | `game/` 和 `cdragon/` 里的文件 |
| --- | --- | --- |
| `zh_CN` | `zh_cn` | `zh_cn` |
| `en_US` | `default` | `en_us` |
| `ja_JP` | `ja_jp` | `ja_jp` |

全部小写，而且客户端数据里的美式英语叫 `default`。完整列表见[语言](../getting-started/locales.md)。

## 文件

| Data Dragon | CommunityDragon |
| --- | --- |
| `champion.json` | [`cdragon/champions/{language}.json`](ability-numbers.md)，包含基础属性和全部技能。只要名称和头像的小列表，用 [`v1/champion-summary.json`](champions.md) |
| `champion/{Name}.json` | 数值在 [`cdragon/champions/{language}/{alias}.json`](ability-numbers.md)，皮肤和背景故事在 [`v1/champions/{id}.json`](champions.md) |
| `item.json` | [`cdragon/items/{language}.json`](item-numbers.md#装备) |
| `runesReforged.json` | [`cdragon/runes/{language}.json`](item-numbers.md#符文)，还包含 Data Dragon 里没有的属性碎片 |
| `summoner.json` | [`v1/summoner-spells.json`](summoner-spells.md) |
| `profileicon.json` | [`v1/summoner-icons.json`](cosmetics.md#召唤师图标) |
| `map.json` | [`v1/maps.json`](queues-and-maps.md) |
| `tft-*.json` | 云顶之弈的 [`cdragon/champions/{language}.json`](../games/tft-numbers.md#从-data-dragon-迁移)，旁边还有 `traits`、`items` 和 `augments` |
| 符文大地传说的卡牌 | [`cdragon/cards/{language}.json`](../games/runeterra-cards.md#拳头自己的文件) |

## 字段

Data Dragon 的文件是以名称或 id 为键的对象，这里的文件大多是列表。

| Data Dragon | CommunityDragon |
| --- | --- |
| 英雄 `key`（`"62"`，文本） | `id`（`62`，数字） |
| 英雄 `id`（`MonkeyKing`） | `alias`。只有费德提克不同，这里是 `FiddleSticks` |
| 英雄 `title` | 列表里的 `description`，单个英雄文件里的 `title` |
| 英雄 `lore` | `shortBio` |
| 英雄 `tags`（`Mage`） | `roles`（`mage`） |
| 英雄 `stats`（`hp`、`spellblock`、`hpregen`） | 整理好的文件里的 [`stats`](ability-numbers.md#基础属性)（`health`、`magicResist`、每秒的 `healthRegen`）。Data Dragon 16.24.1 里所有英雄的 `attackdamageperlevel` 都是 0，`attackDamagePerLevel` 才是真实的值 |
| 技能 `tooltip`，写作 `{{ bonusdamagett }}` | [整理好的文件](ability-numbers.md)里的 `description`，数值已经填好 |
| 装备 `stats`（`FlatMovementSpeedMod`） | 整理好的文件里的 [`stats`](item-numbers.md#装备)（`moveSpeed`），装备给的属性全都有。Data Dragon 的 `stats` 里就没有明朗之靴（`3158`）的 10 点技能急速 |
| 装备 `gold.base`、`gold.total` | `price`、`priceTotal` |
| 装备 `into`、`tags` | `to`、`categories` |
| 召唤师技能 `key`（`"4"`） | `id`（`4`） |
| 召唤师技能 `cooldown`（`[300]`） | `cooldown`（`300`） |
| 召唤师技能 `modes` | `gameModes` |
| 皮肤 `id`（`"62001"`） | `id`（`62001`） |
| `image.full` | `iconPath`、`squarePortraitPath` 等，见[资源路径](../getting-started/asset-paths.md) |

## 图片

Data Dragon 用英雄名或 id 给图片命名，所以可以自己拼地址。这里的 JSON 直接给出路径。如果更喜欢拼地址，请用 cdn：

| Data Dragon | cdn |
| --- | --- |
| `/cdn/16.24.1/img/champion/MonkeyKing.png` | `/16.24/champion/MonkeyKing/square` |
| `/cdn/img/champion/splash/MonkeyKing_1.jpg` | `/16.24/champion/MonkeyKing/splash-art/skin/1` |
| `/cdn/img/champion/loading/MonkeyKing_1.jpg` | `/16.24/champion/MonkeyKing/portrait/skin/1` |
| `/cdn/16.24.1/img/item/3089.png` | `/16.24/item/3089` |
| `/cdn/16.24.1/img/profileicon/588.png` | `/16.24/profile-icon/588` |

## 合并两边的数据

```js
const [dd, cd] = await Promise.all([
  "https://ddragon.leagueoflegends.com/cdn/16.24.1/data/zh_CN/champion.json",
  "https://raw.communitydragon.org/16.24/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champion-summary.json",
].map(async (url) => (await fetch(url)).json()));

const byId = new Map(cd.map((champion) => [champion.id, champion]));
const champions = Object.values(dd.data).map((champion) => ({
  ...champion,
  portrait: byId.get(Number(champion.key)).squarePortraitPath,
}));
```

请用数字 id 关联。`champion-summary.json` 里的名称有重复，而且会随语言变化。
