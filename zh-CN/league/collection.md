---
title: 皮肤和全部收藏品
description: 全部皮肤和炫彩、皮肤系列、头像、表情、守卫等，名称和图片都已整理好，并写明每一样内容首次出现的版本。
order: 2.9
---

# 皮肤和全部收藏品

在拳头自己的文件里，[皮肤](skins.md)以及[图标、表情和守卫](cosmetics.md)分散在十几个文件中，互相用编号引用，也没有任何文件写明一样内容是哪个版本出现的。这里的文件都已经整理好：名称、说明、全部图片的路径，以及每一样内容首次出现的版本。

`7.1` 起的每个版本和 `pbe` 的 `cdragon/` 里都有这些文件。explore 上的[英雄联盟皮肤](https://explore.communitydragon.cn/lol/latest/?view=skins)可以直接查看这些内容。

| [`latest/`](https://raw.communitydragon.org/latest/) 里的文件 | 内容 | 起始版本 |
| --- | --- | --- |
| [`cdragon/skins/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/skins/zh_cn.json) | 皮肤，带炫彩和图片 | `7.1` |
| [`cdragon/lines/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/lines/zh_cn.json) | 皮肤系列（例如“星之守护者”）和所属的宇宙 | `7.20` |
| [`cdragon/icons/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/icons/zh_cn.json) | 召唤师图标（头像） | `7.2` |
| [`cdragon/emotes/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/emotes/zh_cn.json) | 表情 | `7.17` |
| [`cdragon/wards/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/wards/zh_cn.json) | 守卫皮肤 | `7.1` |
| [`cdragon/banners/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/banners/zh_cn.json)、[`trophies`](https://raw.communitydragon.org/latest/cdragon/trophies/zh_cn.json) | 个人资料的旗帜，以及冠军杯赛的奖励 | `7.23`、`8.10` |
| [`cdragon/finishers/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/finishers/zh_cn.json) | 水晶枢纽终结特效 | `14.24` |
| [`cdragon/collectibles/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/collectibles/zh_cn.json) | 只有以上所有内容的名称，适合搜索框 | `7.1` |

**里面没有价格**，因为游戏文件里没有。小小英雄、棋盘和攻击特效属于云顶之弈，请看[拳头的文件](cosmetics.md)。

最大的文件是 `skins`，传输时约 680 KB。[语言](../getting-started/locales.md)和其他文件相同，简体中文是 `zh_cn`。还没有翻译的内容是英文。

在 TypeScript 里，这些文件是 `LeagueSkinsFile`、`LeagueLinesFile` 等。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://raw.communitydragon.org/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/zh_cn.json`)).json())[kind];
const [skins, lines] = await Promise.all([load("skins"), load("lines")]);

const kda = skins.find(({ name }) => name === "K/DA 阿狸");
kda.id;     // 103015
kda.rarity; // "epic"
kda.since;  // "8.21"
new URL(kda.splash, base).href; // 原画

const line = lines.find(({ id }) => kda.lines.includes(id));
line.name;         // "K/DA"
line.skins.length; // 这个系列有多少款皮肤

skins.filter(({ since }) => since === "16.24").map(({ name }) => name); // 16.24 新增的皮肤
```

每个文件都是一个对象，包含版本号 `version` 和列表。每个版本、每种语言都有全部字段，游戏里没有的内容是 `[]`、`""` 或 `null`。

这些字段在所有文件里含义相同：

| 字段 | 含义 |
| --- | --- |
| `version` | 文件对应的版本：`16.24`，在 `latest` 里也是这样写。`pbe` 里是 `pbe` |
| `words` | 只有皮肤文件才有：[各个稀有度](#皮肤)的图片 |
| `id` | 拳头的编号，所有版本和语言都相同。旗帜和奖杯没有编号，所以用 `flag-noxus-2` 这样的名称 |
| `name`、`description` | 有翻译 |
| `since` | [首次出现的版本](#首次出现的版本) |
| `picture` | [图片](#图片)的路径 |

中文文件里的英雄名是阿狸这样的名字，不是“九尾妖狐”这样的称号，旧版本也一样。

## 首次出现的版本

`since` 是文件里首次出现这样内容的版本。通常就是它上线的版本，但也可能稍早一些就已经在文件里。

| `since` | 含义 |
| --- | --- |
| `"16.24"` | 随这个版本出现。拳头把它叫做 [26.24](../getting-started/patches.md) |
| `"pbe"` | 只有测试服才有。只出现在 `pbe` 的文件里 |
| `null` | 和我们最早的列表一样早，或者更早：皮肤、炫彩和守卫是 `7.1`，头像是 `7.2`，皮肤系列是 `7.23`，个人资料的旗帜是 `13.1`。拳头的皮肤系列列表从 `7.20` 就有，但到 `7.22` 为止编号对应的是别的系列，所以我们从 `7.23` 算起 |

无论读 `latest` 还是旧版本，同一样内容的 `since` 都相同。

## 皮肤

<!-- check cdragon/skins/zh_cn.json skins[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 英雄编号 × 1000，再加上皮肤的编号 |
| `name`、`description` | string | |
| `champion` | string | 英雄在文件里的名称，全部小写：`monkeyking`。就是[英雄数据](champions.md)里的 `alias` |
| `championName` | string | 翻译后的名称：孙悟空 |
| `isBase` | boolean | 是否为英雄的默认外观 |
| `isLegacy` | boolean | 是否已绝版。`7.14` 之前是 `null` |
| `rarity` | string, null | `rare`、`epic`、`legendary`、`mythic`、`ultimate`、`exalted` 或 `transcendent` |
| `regionRarity` | object, null | 国服的稀有度，有 `id`、`name` 和 `picture`。只有 `zh_cn` 里有，见[国服的稀有度](skins.md#国服的稀有度) |
| `emblems` | object[] | 小标志，有 `name` 和 `picture`。只有 `zh_cn` 里有 |
| `since` | string, null | |
| `lines` | number[] | 皮肤系列的 `id` |
| `features` | string[] | 皮肤的特色。只有很少的皮肤写明 |
| `splash` | string | 完整的原画，大多数皮肤是 1215 × 717 |
| `centered` | string | 英雄居中的原画，大多数皮肤是 1280 × 720，裁切方式和 `splash` 不同 |
| `tile` | string | 方形的局部图 |
| `loading` | string | 加载界面的竖图 |
| `loadingOld` | string, null | 带旧边框的加载界面竖图 |
| `chromaPicture` | string, null | 皮肤原本的样子，画法和炫彩图片相同。没有炫彩的皮肤是 `null` |
| `borders` | string[] | 加载界面的边框 |
| `animated` | object, null | 视频：`splash`、`centered` 和 `card`，每一项都可能是 `null` |
| `youtube` | string, null | 视频链接 |
| `folder` | string | 模型和贴图所在的文件夹。版本里没有时是 `null` |
| `previews` | object[] | 技能的视频，见下文 |
| `chromas` | object[] | 炫彩，见下文 |
| `tiers` | object[] | 可变化皮肤的各种形态，见下文 |

文件开头的 `words` 列出客户端里各个稀有度的宝石图标，没有图标的稀有度不会出现：

<!-- check cdragon/skins/zh_cn.json words[] -->

| 词语的字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `rarity`（稀有度） |
| `id` | string | 皮肤的 `rarity` |
| `name` | string | 为空，客户端的文件里没有名称 |
| `icon` | string | 宝石图标的路径 |

词语的顺序没有意义：拳头的文件没有说明哪个稀有度更高。

<!-- check cdragon/skins/zh_cn.json skins[].chromas[] -->

| 炫彩的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 和英雄的皮肤共用一套编号 |
| `name` | string | 炫彩的完整名称 |
| `colour` | string | 只有颜色的名称，例如“魅惑之舞” |
| `colours` | string[] | 按钮的一种或两种颜色，例如 `#2e38c4` |
| `since` | string, null | 很多炫彩比皮肤晚很久才出现 |
| `description` | string | 获得方式，很多是空的 |
| `picture` | string | |

<!-- check cdragon/skins/zh_cn.json skins[].previews[] -->

| 预览的字段 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | |
| `description` | string | 目前都是空的 |
| `icon` | string | 技能的小图 |
| `video` | string | `.webm` 格式 |

有四款皮肤会在对局中变化或可以升级，例如“殿堂传奇 阿狸”。`tiers` 里有它们的全部形态，第一个就是皮肤本身。其他皮肤的 `tiers` 是空的。

<!-- check cdragon/skins/zh_cn.json skins[].tiers[] -->

| 形态的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | |
| `name`、`shortName`、`description` | string | |
| `tier` | number | 从 1 开始 |
| `splash`、`centered`、`tile`、`loading` | string | 同上 |
| `loadingOld` | string, null | 同上 |
| `youtube` | null | 视频链接，目前都没有 |
| `borders` | string[] | 同上 |
| `animated` | object, null | 同上 |
| `folder` | string | 同上 |

## 皮肤系列

<!-- check cdragon/lines/zh_cn.json lines[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | |
| `name`、`description` | string | |
| `since` | string, null | 少数系列比其中最早的皮肤出现得晚 |
| `universes` | object[] | 所属的宇宙，有 `id`、`name` 和 `description`。可能没有，也可能有几个 |
| `skins` | number[] | 皮肤的 `id` |

## 头像、表情和守卫

<!-- check cdragon/icons/zh_cn.json icons[] -->

| 头像的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | Riot API 里的 `profileIconId` |
| `name`、`description` | string | |
| `year` | number, null | 出现的年份。有些没有写明，`8.13` 之前都没有 |
| `isLegacy` | boolean | 是否已绝版。`8.14` 之前是 `null` |
| `since` | string, null | |
| `sets` | string[] | 所属套系的名称 |
| `esports` | object, null | 赛事 `event`、战队 `team` 和赛区 `region` |
| `picture` | string | |

<!-- check cdragon/emotes/zh_cn.json emotes[] -->

| 表情的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | |
| `name`、`description` | string | |
| `since` | string | |
| `champions` | object[] | 表情里的英雄，有 `id` 和 `name` |
| `picture` | string | |

<!-- check cdragon/wards/zh_cn.json wards[] -->

| 守卫的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | |
| `name`、`description` | string | |
| `isLegacy` | boolean | 是否已绝版。`8.14` 之前是 `null` |
| `since` | string, null | |
| `sets` | string[] | 所属套系的名称 |
| `picture` | string | |
| `shadow` | string | 影子，放在守卫下面 |

## 旗帜、奖杯和终结特效

<!-- check cdragon/banners/zh_cn.json banners[] -->

| 旗帜的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | |
| `type` | string | `banner` 是个人资料的旗帜，`flag` 和 `frame` 是冠军杯赛的旗面和旗框 |
| `name` | string | 冠军杯赛和段位的旗帜没有名称，是空的 |
| `description` | string | 目前都是空的 |
| `rank` | string, null | 段位旗帜的段位，例如 `gold` |
| `theme` | string | 冠军杯赛旗面的主题，例如 `Noxus`，只有英文 |
| `level` | number, null | 旗面或旗框的等级 |
| `since` | string, null | |
| `picture` | string | |

<!-- check cdragon/trophies/zh_cn.json trophies[] -->

| 奖杯的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | |
| `type` | string | `trophy`（奖杯）或 `pedestal`（底座） |
| `name` | string | 都是空的 |
| `theme` | string | 例如 `Noxus`，只有英文 |
| `teams` | number, null | 参赛队伍的数量：4、8 或 16。最早的奖杯和底座是 `null` |
| `level` | number, null | 底座的等级 |
| `since` | string | |
| `picture` | string | |

<!-- check cdragon/finishers/zh_cn.json finishers[] -->

| 终结特效的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | |
| `name`、`description` | string | |
| `since` | string | |
| `icon`、`picture` | string | 方形小图和横向大图 |
| `video` | string | `.webm` 格式 |

## 名称

<!-- check cdragon/collectibles/zh_cn.json names[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `skin`（皮肤）、`line`（皮肤系列）、`icon`（头像）、`emote`（表情）、`ward`（守卫）、`banner`（旗帜）、`trophy`（奖杯）或 `finisher`（终结特效） |
| `key` | string | 在其他文件里的 `id`，这里都是文本 |
| `name` | string | 翻译后的名称 |
| `english` | string, optional | 英文名称，和 `name` 不同时才有 |
| `search` | string[], optional | 只在 `zh_cn` 里有：名称的全拼，名称较短时还有拼音首字母 |
| `about` | string | 皮肤或表情的英雄，头像或守卫的套系。其他内容是空的 |
| `icon` | string | |

没有名称的内容不在里面。英雄、技能、装备和符文有[另一个文件](names.md)，用法相同。

## 图片

在路径前面加上版本的地址：`https://raw.communitydragon.org/latest/` 加 `picture`。不要用编号拼出路径：拳头有时会移动文件，有些皮肤的图片还放在另一款皮肤的文件夹里。

## 不包含的内容

- 游戏模式里的皮肤副本，编号从 1,000,000 开始。
- 没有图片的头像和表情，以及拳头只用来测试的条目。
- 没有皮肤的皮肤系列。
