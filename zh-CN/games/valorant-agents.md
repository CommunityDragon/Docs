---
title: 无畏契约英雄、皮肤与收藏品
description: 无畏契约的英雄和技能、武器和全部皮肤、地图，以及玩家可以收集的全部内容，名称和图片都已整理好，共 18 种语言。
order: 2.5
---

# 无畏契约英雄、皮肤与收藏品

在[游戏自己的文件](valorant.md)里，文本和图片放在不同的地方，也没有文件说明哪些内容属于同一样东西。这里的文件体积小，而且内容都已经整理好：名称、说明，以及图片的路径。

`1.07` 起的每个版本的 `cdragon/` 里都有这些文件。explore 上的[无畏契约英雄](https://explore.communitydragon.cn/val/latest/?view=agents)可以直接查看这些内容。

手上有对局里的 id，想要名称和图片？[无畏契约对局数据](valorant-match-data.md)写明了每个 id 在哪个文件里，怎样把击杀画到小地图上，还有从 valorant-api.com 迁移的对照表。

只需要一张图片或一个条目时，可以用名称组成[短链接](../cdn.md#无畏契约)：[`cdn.communitydragon.org/val/latest/agent/gekko/square`](https://cdn.communitydragon.org/val/latest/agent/gekko/square)。

| [`val/latest/`](https://explore.communitydragon.cn/val/latest/) 里的文件 | 内容 |
| --- | --- |
| [`cdragon/agents/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/agents/zh_cn.json) | 英雄，带定位、头像和技能 |
| [`cdragon/weapons/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json) | 武器 |
| [`cdragon/skins/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/skins/zh_cn.json) | 武器皮肤，带等级和炫彩 |
| [`cdragon/themes/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/themes/zh_cn.json) | 皮肤系列，例如“掠影” |
| [`cdragon/cards/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/cards/zh_cn.json)、[`titles`](https://static.communitydragon.org/val/latest/cdragon/titles/zh_cn.json)、[`borders`](https://static.communitydragon.org/val/latest/cdragon/borders/zh_cn.json) | 玩家卡面、称号和等级边框 |
| [`cdragon/sprays/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/sprays/zh_cn.json)、[`buddies`](https://static.communitydragon.org/val/latest/cdragon/buddies/zh_cn.json)、[`flex`](https://static.communitydragon.org/val/latest/cdragon/flex/zh_cn.json) | 喷漆、挂饰和盘盘（Flex） |
| [`cdragon/maps/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/maps/zh_cn.json)、[`modes`](https://static.communitydragon.org/val/latest/cdragon/modes/zh_cn.json) | 地图和游戏模式 |
| [`cdragon/ranks/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/ranks/zh_cn.json) | 段位，从未定级到源能战魂 |
| [`cdragon/tiers/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/tiers/zh_cn.json)、[`shields`](https://static.communitydragon.org/val/latest/cdragon/shields/zh_cn.json)、[`currencies`](https://static.communitydragon.org/val/latest/cdragon/currencies/zh_cn.json) | 皮肤品质、护甲和货币 |
| [`cdragon/seasons/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/seasons/zh_cn.json)、[`passes`](https://static.communitydragon.org/val/latest/cdragon/passes/zh_cn.json)、[`bundles`](https://static.communitydragon.org/val/latest/cdragon/bundles/zh_cn.json)、[`events`](https://static.communitydragon.org/val/latest/cdragon/events/zh_cn.json)、[`missions`](https://static.communitydragon.org/val/latest/cdragon/missions/zh_cn.json) | [赛季、通行证和套装](valorant-seasons.md)有单独的页面 |
| [`cdragon/ceremonies/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/ceremonies/zh_cn.json) | 回合结束时显示的称号，例如“完美团灭” |
| [`cdragon/uuids.json`](https://static.communitydragon.org/val/latest/cdragon/uuids.json) | [每个 id 是什么](valorant-match-data.md#不知道是什么的-id) |
| [`cdragon/names/{语言}.json`](https://static.communitydragon.org/val/latest/cdragon/names/zh_cn.json) | 只有所有内容的名称，适合搜索框 |
| [`cdragon/translations/{类别}.json`](https://static.communitydragon.org/val/latest/cdragon/translations/agents.json) | 某一类的名称，[所有语言在一个文件里](../league/names.md#所有语言在一个文件里) |
| [`cdragon/sounds/{英雄}.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/wushu.json) | 一名英雄的全部语音，包含各种语言，说明见[声音](../sounds.md#无畏契约) |

各个距离的伤害、价格、冷却时间和历次版本改动，见[无畏契约武器和技能数值](valorant-numbers.md)。皮肤在商店里的价格和套装里有什么，只有游戏的服务器知道。

`latest` 是最新版本，`13.11.00.6022148` 这样的版本不会再变。

在 TypeScript 里，这些文件是 `ValorantAgentsFile`、`ValorantWeaponsFile` 等。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://static.communitydragon.org/val/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/zh_cn.json`)).json())[kind];
const [agents, skins] = await Promise.all([load("agents"), load("skins")]);

const jett = agents.find(({ name }) => name === "捷风");
jett.id;        // "wushu"
jett.role.name; // "决斗"
const updraft = jett.abilities.find(({ slot }) => slot === "Q");
updraft.name;   // "凌空"
new URL(updraft.picture, base).href; // 技能图片

const oni = skins.find(({ name }) => name === "般若假面 幻影");
oni.colours.map(({ name }) => name); // ["般若假面 幻影", "般若假面 幻影 等级4 （炫彩1 浮云）", …]

skins.filter(({ theme }) => theme === oni.theme).length; // “般若假面”系列有多少款皮肤
```

每个文件都是一个对象，包含版本号 `version` 和列表。游戏里没有的内容是 `[]`、`""` 或 `null`。

这些字段在所有文件里含义相同：

| 字段 | 含义 |
| --- | --- |
| `version` | 文件对应的游戏版本 |
| `id` | 游戏内部的名称，全部小写，所有语言相同。文件之间用它互相引用 |
| `uuid` | Riot API 和 [valorant-api.com](https://valorant-api.com/) 使用的 id，全部小写。段位没有 |
| `name`、`description` | 有翻译 |
| `asset` | 在游戏里的位置，和 valorant-api.com 的 `assetPath` 相同。比较之前请先把两者都转成小写 |
| `picture`、`icon` | [图片](#图片)的路径 |

`id` 在版本之间几乎不会改变。很多是内部代号：`wushu` 就是捷风。全部代号见[内部代号](valorant.md#内部代号)。

> [!NOTE]
> 从 `11.02` 起的版本才有图片。更早的版本里，图片字段是 `null`。

## 语言

一共有 18 种，写法[和英雄联盟一样](../getting-started/locales.md)：`ar_ae`、`de_de`、`en_us`、`es_es`、`es_mx`、`fr_fr`、`id_id`、`it_it`、`ja_jp`、`ko_kr`、`pl_pl`、`pt_br`、`ru_ru`、`th_th`、`tr_tr`、`vi_vn`、`zh_cn` 和 `zh_tw`。没有翻译的内容是英文。

## 英雄

<!-- check https://static.communitydragon.org/val/latest/cdragon/agents/zh_cn.json agents[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `description` | string | 人物介绍 |
| `role` | object | 定位：`id`（`duelist`、`initiator`、`sentinel` 或 `controller`）、`uuid`、`name`、`description` 和 `icon` |
| `portraits` | object | 四张图片的路径：`full`（全身）、`icon`（头像）、`minimap`（小地图）和 `killfeed`（击败提示） |
| `background` | string[] | 头像背景的四种颜色，写作 `#rrggbbaa` |
| `tags` | string[] | 描述玩法特点的词，只有少数英雄有 |
| `isFree` | boolean | 是否为每个玩家一开始就拥有的五名英雄之一 |
| `released` | string, null | 推出时间：`2026-10-13T00:00:00Z`。游戏里只写了 `10.00` 之后推出的英雄 |
| `abilities` | object[] | 四个或五个技能，见下一个表格 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/agents/zh_cn.json agents[].abilities[] -->

| 技能的字段 | 类型 | 含义 |
| --- | --- | --- |
| `slot` | string | 默认按键：`C`、`Q`、`E` 或 `X`。被动技能是 `passive`。[对局里用的是别的词](valorant-match-data.md#技能) |
| `uuid`、`name`、`description` | string | |
| `picture` | string, null | 白色图标。大多数被动技能没有 |
| `price` | number, null, optional | 购买一次的价格，免费技能为 0 |
| `charges` | number, null, optional | 最多能存几次 |
| `free` | number, null, optional | 每回合开始时免费获得的次数 |
| `cooldown` | number, null, optional | 使用后几秒恢复一次 |
| `kills` | number, null, optional | 击杀几人能恢复一次 |
| `points` | number, null, optional | 使用终极技能所需的点数 |
| `numbers` | object[], optional | [持续时间、伤害、范围等数值](valorant-numbers.md#技能数值)，每项都带单位 |

`13.01` 之前的版本里，技能没有 `uuid`。

## 武器

按商店里的顺序排列。

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json weapons[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | 对局里的 `uuid` 是大写 |
| `class` | object | 类别：`id`（`sidearm`、`smg`、`shotgun`、`rifle`、`sniper`、`heavy` 或 `melee`）和 `name` |
| `skin` | string | 武器自带皮肤的 `id` |
| `picture` | string | 武器的彩色图片 |
| `icon` | string | 白色小图标 |
| `price` | number, optional | 对局里购买武器的价格 |
| `stats` | object, optional | [不同距离的伤害、射速、换弹时间和散布](valorant-numbers.md#武器) |

## 皮肤

<!-- check https://static.communitydragon.org/val/latest/cdragon/skins/zh_cn.json skins[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `weapon` | string | 武器的 `id` |
| `theme` | string | 皮肤系列在 `themes` 里的 `id` |
| `tier` | string, null | 品质在 [`tiers`](#品质护甲和货币) 里的 `id`，例如 `premium`（卓越）或 `exclusive`（传奇）。武器自带的皮肤是 `null` |
| `isStandard` | boolean | 是否为武器自带的皮肤 |
| `picture` | string | |
| `levels` | object[] | 等级，见下一个表格 |
| `colours` | object[] | 炫彩，见再下一个表格 |

每款皮肤至少有一个等级和一种颜色。两个列表的第一项都是皮肤原本的样子，名称也相同。

<!-- check https://static.communitydragon.org/val/latest/cdragon/skins/zh_cn.json skins[].levels[] -->

| 等级的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `level` | number | 从 1 开始 |
| `description` | string | 这一级新增的内容。只有很少的皮肤写明 |
| `picture` | string, null | 第一级之后的等级大多只增加特效，所以是 `null` |
| `video` | object, null | 游戏里展示视频的 `uuid` 和 `asset`。我们没有视频本身 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/skins/zh_cn.json skins[].colours[] -->

| 炫彩的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `colour` | string | 名称里括号中的内容，例如“炫彩1 浮云” |
| `isStandard` | boolean | 是否为皮肤原本的颜色 |
| `picture` | string, null | |
| `swatch` | string, null | 选择颜色用的小图。只有一种颜色的皮肤没有 |
| `video` | object, null | 和等级里的相同 |

## 皮肤系列

<!-- check https://static.communitydragon.org/val/latest/cdragon/themes/zh_cn.json themes[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `skins` | string[] | 皮肤的 `id` |
| `picture` | string, null | 商店里套装的图片 |
| `symbol` | string, null | 商店里显示的标志，很多系列共用同一个 |

## 收藏品

玩家卡面、称号、等级边框、喷漆、挂饰和盘盘都有 `id`、`uuid`、`name` 和 `asset`。其他字段：

| 文件 | 字段 | 含义 |
| --- | --- | --- |
| `cards` | `large`、`wide`、`small` | 竖向、横向和方形。少数动态卡面没有 `large` |
| `titles` | `text` | 显示在玩家名字下方的文字。`name` 是收藏里的名称，后面带“称号”二字 |
| `borders` | `level`、`picture` | 获得边框所需的账号等级。`7.06` 之前没有名称 |
| `sprays`、`buddies`、`flex` | `picture` | |
| `sprays`、`buddies` | `levels` | 玩家拥有的是某个等级，它有自己的 `id` 和 `uuid`。目前都只有一级 |
| `sprays`、`buddies`、`cards` | `theme` | 在 `themes` 里的 `id`，大多是 `null` |
| `sprays` | `type` | 在回合前后样子不同的喷漆是 `contextual`，其他是 `null` |

有一张卡面和一个喷漆（`playercard_cnyear3` 和 `spray_cnyear3`）在游戏里有图片但没有名称，它们的 `name` 是 `""`。

## 地图和模式

<!-- check https://static.communitydragon.org/val/latest/cdragon/maps/zh_cn.json maps[] -->

| 地图的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `path` | string | 对局里的 `mapId`：`/Game/Maps/Ascent/Ascent` |
| `coordinates` | string | 加载画面上的坐标，小型地图为空 |
| `picture` | string, null | 加载画面 |
| `background` | string, null | 大厅背景 |
| `preview` | string, null | 列表里用的窄图 |
| `minimap` | string, null | 小地图 |
| `scale`、`offset` | object, null | `x` 和 `y`，用来[把击杀画到小地图上](valorant-match-data.md#把击杀画到小地图上)。只有 13 张带部署区的地图有 |
| `callouts` | object[] | [报点](valorant-match-data.md#报点)，见下一个表格 |

列表里有全部地图，也包括团队乱斗等模式的地图。

<!-- check https://static.communitydragon.org/val/latest/cdragon/maps/zh_cn.json maps[].callouts[] -->

| 报点的字段 | 类型 | 含义 |
| --- | --- | --- |
| `name` | string | 例如“部署区” |
| `english` | string, optional | 完整的英文名称，例如“A Site”。英文文件里没有；和英文写法相同时也会省略 |
| `area` | object | 所在的区域：`id` 和 `name`，例如“A区”或“中区” |
| `place` | object | `x`、`y` 和 `z`，和对局数据一致 |

每种语言里报点的顺序不同，`english` 在各语言里都一样。想要以米为单位的位置和地图的 3D 模型，见[3D 地图](valorant-models.md#地图)。

<!-- check https://static.communitydragon.org/val/latest/cdragon/modes/zh_cn.json modes[] -->

| 模式的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`uuid`、`name`、`asset` | string | |
| `path` | string | 对局里的 `gameMode` |
| `description` | string | |
| `duration` | string | 一场对局的时间，例如“30-40分钟”。训练类模式为空 |
| `roundsPerHalf` | number, null | 每半场的回合数，只有少数模式写明 |
| `icon`、`picture` | string, null | |

限时模式只要还在游戏文件里，就会留在列表里。

## 段位

<!-- check https://static.communitydragon.org/val/latest/cdragon/ranks/zh_cn.json ranks[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 例如 `gold_2` |
| `name` | string | 有翻译 |
| `number` | number | 游戏使用的编号，未定级是 0，源能战魂是 27。没有 1 和 2 |
| `picture` | string | |
| `up`、`down` | string, null | 幕段位徽章里朝上或朝下的三角形。未定级没有 |
| `table` | string | 这是哪一套段位。[每一幕的排位部分](valorant-seasons.md#赛季和幕)写着同样的词时，那一幕的对局就用这套编号 |

`5.00` 之前没有超凡，源能战魂是 24，见[旧对局的段位](valorant-match-data.md#旧对局的段位)。

## 品质、护甲和货币

都有 `id`、`uuid`、`name` 和 `asset`。其他字段：

| 文件 | 字段 | 含义 |
| --- | --- | --- |
| `tiers`、`shields` | `icon` | |
| `tiers` | `rank` | 从 0（精选）到 4（终极） |
| `tiers` | `colour` | 品质的颜色，写作 `#rrggbbaa` |
| `tiers` | `juiceValue`、`juiceCost` | 游戏给每种品质写的两个数字，没有说明用途 |
| `shields` | `description` | 护甲的作用 |
| `currencies` | `picture` | |

`4.10` 之前的版本没有品质的名称，从 `4.10` 到 `9.02` 只有英文名称。

## 名称

<!-- check https://static.communitydragon.org/val/latest/cdragon/names/zh_cn.json names[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `agent`、`ability`、`weapon`、`skin`、`theme`、`card`、`spray`、`buddy`、`flex`、`title`、`border`、`map`、`mode`、`rank`、`tier`、`shield`、`currency`、`pass`、`bundle`、`season` 或 `event` |
| `key` | string | 在其他文件里的 `id`。技能前面带英雄：`wushu/Q` |
| `name` | string | 翻译后的名称 |
| `english` | string, optional | 英文名，和 `name` 不同时才有 |
| `search` | string[], optional | 其他中文名称、拼音或拼音首字母 |
| `about` | string, optional | 英雄的定位、技能所属的英雄、武器的类别，或皮肤所属的武器 |
| `icon` | string, optional | |

用法和[英雄联盟的名称文件](../league/names.md)一样。

## 图片

在路径前面加上版本的地址：`https://static.communitydragon.org/val/latest/` 加 `picture`。全部是 `.png`。

想从各个角度查看皮肤、挂饰或英雄，可以用 [3D 模型](valorant-models.md)。
