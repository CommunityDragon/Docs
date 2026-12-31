---
title: 强化符文
description: 斗魂竞技场和海克斯大乱斗的强化符文：文本、数值、稀有度和图标。
order: 7
---

# 强化符文

这里说的是斗魂竞技场和海克斯大乱斗里的强化符文。云顶之弈的强化符文见[云顶之弈](../games/tft.md)。

只想查看的话，请直接打开 explore 上的列表：[海克斯大乱斗](https://explore.communitydragon.cn/lol/latest/?view=numbers&show=augments&mode=KIWI)、[斗魂竞技场](https://explore.communitydragon.cn/lol/latest/?view=numbers&show=augments&mode=CHERRY)。要用程序读取，相关文件有四个：

| 文件 | 内容 |
| --- | --- |
| [`cdragon/augments/{language}.json`](https://raw.communitydragon.org/latest/cdragon/augments/zh_cn.json) | 斗魂竞技场**和**海克斯大乱斗的强化符文，带数值的完整说明、稀有度和图标。从 `13.14` 起的每个版本都有 |
| [`v1/cherry-augments.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/cherry-augments.json) | 所有模式的全部强化符文，包括已经关闭的：名称、稀有度、图标。没有描述 |
| [`cdragon/arena/{language}.json`](https://raw.communitydragon.org/latest/cdragon/arena/zh_cn.json) | 斗魂竞技场的强化符文，带描述和数值 |
| [`v1/augment-lists.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/augment-lists.json) | 各个模式使用公用强化符文里的哪些 |

先看第一个文件。强化符文的所有信息都在里面，`playedIn` 写明它属于哪个模式。[它的字段](item-numbers.md#强化符文)和装备、符文写在同一页。

```js
const url = "https://raw.communitydragon.org/latest/cdragon/augments/zh_cn.json";
const { augments } = await (await fetch(url)).json();

const mayhem = augments.filter((augment) => augment.playedIn.includes("KIWI"));
augments.find((augment) => augment.alias === "Typhoon").description; // 带数值的说明
```

| 其他文件里 | `cdragon/augments` 里 |
| --- | --- |
| `nameTRA` | `name` |
| `augmentNameId`、`apiName` | `alias` |
| `rarity`：`kGold`，或者 0、1、2、4 | `rarity`：`silver`、`gold`、`prismatic` 或 `eventchoice` |
| `augmentSmallIconPath`、`iconSmall` | `icon`，在前面加上 `https://raw.communitydragon.org/latest/` |
| `augmentLargeIconPath`、`iconLarge` | `iconLarge`，用法相同 |
| `augment-lists.json` | `playedIn`：`KIWI` 是海克斯大乱斗，`CHERRY` 是斗魂竞技场 |
| 要用 `dataValues` 填写的 `tooltip` | `description`，数值已经填好。单独的数值在 `values` 里 |
| 文本里的 `@f1@` | 保持原样，并列在 `live` 里：这类数字只有在对局中才有 |

如果对局里的 `playerAugment1` 在这里找不到，说明拳头后来关闭了这个强化符文。请读取对局所在版本的文件，或者从 `cherry-augments.json` 里取名称。

## cherry-augments.json

“cherry”是斗魂竞技场的内部代号，但这 600 个条目也包括其他模式。

<!-- check v1/cherry-augments.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 对局数据里的值 |
| `nameTRA` | string | 名称，有翻译 |
| `simpleNameTRA` | string | 更短的名称，大多为空 |
| `augmentNameId` | string | 内部名称，所有语言都一样 |
| `rarity` | string | `kSilver` 白银、`kGold` 黄金、`kPrismatic` 棱彩或 `kEventChoice` 事件选项 |
| `augmentSmallIconPath`, `augmentLargeIconPath` | string | 图标的[资源路径](../getting-started/asset-paths.md) |
| `augmentDisplayTags` | string[] | `kDamage`、`kUtility`、`kResilience`、`kSpeed` 等 |
| `summaryDescription` | string | 全部为空 |

小图标是透明背景上的白色图案，请放在深色背景上显示。

## cdragon/arena

这个文件由 CommunityDragon 生成。它只有一个键 `augments`，里面是 16.24 在斗魂竞技场中启用的 225 个强化符文。每种[语言](../getting-started/locales.md)一个文件，简体中文是 `zh_cn`。

`augment-lists.json` 的 `CHERRY` 列表里还有另外 57 个强化符文，不在这个文件里。

> [!WARNING]
> 旧版本里，这个文件的名称是错的。从 `13.14` 到 `14.14`，`name` 是 `Cherry_Typhoon_Name` 这样的代号；在 `14.18`，以及从 `14.22` 到 `15.1`，有十几个名称是其他文本的片段。`cdragon/augments` 里的名称都是对的，id 也相同。

<!-- check cdragon/arena/zh_cn.json augments[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 和 `cherry-augments.json` 里相同 |
| `apiName` | string | 和 `augmentNameId` 相同 |
| `name` | string | 有翻译 |
| `desc` | string | 简短说明 |
| `tooltip` | string | 带 `@占位符@` 的说明 |
| `dataValues` | object | 占位符对应的数值 |
| `calculations` | object | 不在 `dataValues` 里的占位符的公式 |
| `rarity` | number | 0 白银、1 黄金、2 棱彩、4 事件选项 |
| `iconSmall`, `iconLarge` | string | 在前面加上 `https://raw.communitydragon.org/latest/game/` |

### 填入数值

“台风”的说明里有一句 `造成@ADRatio*100@%伤害`，而 `dataValues.ADRatio` 是 `[0.2, 0.2, 0.5, …]`。在列表里的位置就是强化符文的等级，从 1 开始。所以 1 级是 20%，2 级是 50%。

```js
const url = "https://raw.communitydragon.org/latest/cdragon/arena/zh_cn.json";
const { augments } = await (await fetch(url)).json();

function fill(augment, level = 1) {
  const values = Object.fromEntries(
    Object.entries(augment.dataValues).map(([name, list]) => [name.toLowerCase(), list]));
  return augment.tooltip.replace(/@(?:spell\.[^:@]+:)?(\w+)(?:\*(-?[\d.]+))?@/g, (whole, name, times = 1) => {
    const list = values[name.toLowerCase()];
    return Array.isArray(list) ? String(Math.round(list[level] * times * 100) / 100) : whole;
  });
}

fill(augments.find((a) => a.apiName === "Typhoon"));
```

- `dataValues.MaxLevel` 是最高等级，列表里后面多出来的数没有意义。
- `@f1@` 这样的占位符是游戏过程中累计的数字，请把它删掉。
- `{{ Item_Keyword_OnHit }}` 是游戏文本表里的一个键，见[技能描述](tooltips.md#文本表)。

## 海克斯大乱斗

explore 上有[海克斯大乱斗的全部强化符文](https://explore.communitydragon.cn/lol/latest/?view=numbers&show=augments&mode=KIWI)，每个都带说明和数值。

在文件里，海克斯大乱斗的内部代号是“kiwi”。`playedIn` 里有 `KIWI` 的就是它的强化符文，16.24 有 242 个。整理好的文件从 16.2 开始写明这一点。更早的版本里，它们的名称、稀有度和图标在 `cherry-augments.json` 里，但没有写明模式。

不要根据名称里的 `ARAM_` 来挑选：很多没有这个前缀，有这个前缀的也不一定在这个模式里。

想读取拳头的原始数据，请看 [`game/maps/modespecificdata/kiwi.bin.json`](https://raw.communitydragon.org/latest/game/maps/modespecificdata/kiwi.bin.json)（约 13 MB，是 [bin 文件](../binfile.md)）。有 `AugmentNameId` 的条目就是强化符文：

| 字段 | 含义 |
| --- | --- |
| `AugmentPlatformId` | `cherry-augments.json` 里的 `id` |
| `NameTra`、`DescriptionTra`、`AugmentTooltipTra` | [文本表](tooltips.md#文本表)里的键，查找时转成小写 |
| `RootSpell` | 数值所在条目的路径，数值在 `mSpell.DataValues` 里 |
| `rarity` | 1 黄金，2 棱彩，白银没有这个字段 |
| `Enabled` | 少数被关闭的强化符文为 `false` |
