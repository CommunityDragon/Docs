---
title: 装备
description: 装备的名称、价格、合成路线和图标，以及数值在哪里。
order: 4
---

# 装备

[`v1/items.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/items.json) 是一个列表，包含所有模式的全部装备，16.24 有 863 件。要名称、价格、合成路线和图标，这个文件就够了。

<!-- check v1/items.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 装备 id，和 Riot API 对局数据里的相同 |
| `name` | string | 有翻译。少数名称里带有标签 |
| `description` | string | 完整说明，带有 `<stats>`、`<passive>` 等标签 |
| `price` | number | 最后一步合成的费用 |
| `priceTotal` | number | 总价，包含配件 |
| `from` | number[] | 配件的 id，同一个 id 可能出现两次 |
| `to` | number[] | 可以合成的装备 id |
| `categories` | string[] | `Health`、`SpellDamage`、`Boots`、`AbilityHaste` 等 |
| `iconPath` | string | 图标的[资源路径](../getting-started/asset-paths.md) |
| `inStore` | boolean | 至少在一个模式里可以购买 |
| `displayInItemSets` | boolean | 在客户端的装备配置编辑器里可以选 |
| `active` | boolean | 有主动效果 |
| `maxStacks` | number | 一格能叠加几个 |
| `specialRecipe` | number | 由其他装备变化而来时，是原来那件装备的 id，否则为 0 |
| `requiredChampion` | string | 只有某个英雄能用时，是该英雄的别名，大多为空 |
| `requiredAlly` | string | 目前总是空 |
| `requiredBuffCurrencyName` | string | 不用金币购买时，使用的货币 |
| `requiredBuffCurrencyCost` | number | 用该货币计算的价格 |
| `isEnchantment` | boolean | 目前总是 `false` |

灭世者的死亡之帽 `3089` 的 `priceTotal` 是 3500：两个配件 `1058`，加上 `price` 1100。

## 同一件装备有多个 id

各个模式有自己的装备副本，价格和数值也不同。16.24 里灭世者的死亡之帽有三个：

| id | 模式 | `priceTotal` |
| --- | --- | --- |
| `3089` | 召唤师峡谷和极地大乱斗 | 3500 |
| `223089` | 斗魂竞技场 | 2500 |
| `773089` | 经典召唤师峡谷 | 3300 |

| id | 主要用于 |
| --- | --- |
| 四位数以内 | 召唤师峡谷和极地大乱斗 |
| `22xxxx`、`44xxxx` | 斗魂竞技场 |
| `32xxxx` | 快速模式 |
| `77xxxx` | 经典召唤师峡谷 |

拿到什么 id，就查什么 id，不要去掉前缀：有些副本的名称和短 id 对应的装备并不相同。

想得到某个模式的装备列表，请用 [`cdragon/items/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/items/zh_cn.json)，按 [`playedIn`](item-numbers.md#装备) 和 `inStore` 过滤。旧版本的答案在地图的 [bin 文件](../binfile.md)里：[`map11.bin.json`](https://raw.communitydragon.org/latest/game/data/maps/shipping/map11/map11.bin.json) 里有条目 `Maps/Shipping/Map11/Modes/CLASSIC`，它的 `itemLists` 指向由 `Items/{id}` 组成的列表。

```python
import requests

GAME = "https://raw.communitydragon.org/latest/game/data/maps/shipping/"

def items_of(map_file, mode):
    data = requests.get(GAME + map_file, timeout=60).json()   # 10 到 20 MB，请保存结果
    lists = data[mode]["itemLists"]
    return {int(path.split("/")[1]) for key in lists for path in data[key]["mItems"]}

rift = items_of("map11/map11.bin.json", "Maps/Shipping/Map11/Modes/CLASSIC")
aram = items_of("map12/map12.bin.json", "Maps/Shipping/Map12/Modes/ARAM")
arena = items_of("map30/map30.bin.json", "Maps/Shipping/Map30/Modes/CHERRY")
```

## 装备背后的数值

`items.json` 只在说明文字里有数字，而且有些没有写出来：冷却时间显示成 `(0s)`，三相之力也不说伤害是多少。[`cdragon/items/zh_cn.json`](item-numbers.md) 里全都有，装备属性也是单独的数字。

旧版本，或者想自己计算时，数值在 [`game/items.cdtb.bin.json`](https://raw.communitydragon.org/latest/game/items.cdtb.bin.json)（约 16 MB）里，每件装备的键是 `Items/{id}`：

| `Items/3053`（斯特拉克的挑战护手）里的字段 | 含义 | 16.24 的值 |
| --- | --- | --- |
| `mFlatHPPoolMod`、`mPercentTenacityItemMod` 等 | 装备属性 | 400 生命值、0.2 韧性 |
| `mDataValues[]` | 有名称的数值，写作 `mName` 和 `mValue` | `Cooldown` 90、`BaseShieldRatio` 0.6 |
| `mItemCalculations` | 说明文字用到的公式 | `BonusAD`、`ShieldSize` |
| `DataValuesModeOverride` | 某些模式里的不同数值 | `ARAM`：`Cooldown` 75 |

`DataValuesModeOverride` 里的模式名和地图文件里的写法一样，区分大小写：`ARAM`、`URF`、`Kiwi`（海克斯大乱斗）、`cherry`（斗魂竞技场）。它只列出有变化的部分，其余仍以 `mDataValues` 为准。文本和数值怎样结合，见[技能描述](tooltips.md)。

## 图标

[![灭世者的死亡之帽](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/items/icons2d/3089_mage_t3_deathcap.png)](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/items/icons2d/3089_mage_t3_deathcap.png)

图标的文件名里不只有 id，所以请从 `iconPath` 读取。只有 id 时，用短链接：`https://cdn.communitydragon.org/latest/item/3089`，见 [cdn 短链接](../cdn.md#装备)。
