---
title: 符文大地传说卡牌与英雄之路
description: 卡牌、关键词，以及英雄之路的全部内容：星级能力、圣物、道具等，说明已经填好，带图片，共 16 种语言。
order: 4.5
---

# 符文大地传说卡牌与英雄之路

[游戏自己的卡牌文件](runeterra.md#卡牌)有 93 MB，名称都是哈希值，数值也要自己填进说明。这里的文件体积小，而且内容都已经整理好：

```text
游戏开始时：召唤两个武装机械爱好者。
```

`1.11.18` 起的每个版本的 `cdragon/` 里都有这些文件。explore 上的[符文大地卡牌](https://explore.communitydragon.cn/lor/latest/?view=cards)可以直接查看这些内容。

只需要一张图片或一个条目时，可以用名称组成[短链接](../cdn.md#符文大地传说)：[`cdn.communitydragon.org/lor/latest/card/01PZ040/art`](https://cdn.communitydragon.org/lor/latest/card/01PZ040/art)。

| [`lor/latest/`](https://explore.communitydragon.cn/lor/latest/) 里的文件 | 内容 |
| --- | --- |
| [`cdragon/cards/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/cards/zh_cn.json) | 所有卡牌，包括无法收集的 |
| [`cdragon/keywords/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/keywords/zh_cn.json) | 关键词，以及游戏里有解释的其他词 |
| [`cdragon/regions/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/regions/zh_cn.json)、[`sets`](https://static.communitydragon.org/lor/latest/cdragon/sets/zh_cn.json) | 阵营和系列，带图标 |
| [`cdragon/words/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/words/zh_cn.json) | 类型、稀有度、子类型、赛制、玩法风格、难度和遭遇种类的名称 |
| [`cdragon/names/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/names/zh_cn.json) | 只有所有内容的名称，适合搜索框 |
| [`cdragon/translations/{类别}.json`](https://static.communitydragon.org/lor/latest/cdragon/translations/cards.json) | 某一类的名称，[所有语言在一个文件里](../league/names.md#所有语言在一个文件里) |

宠物、牌桌、卡背、表情和头像在[另一页](runeterra-collectibles.md)。下面这些文件是英雄之路（The Path of Champions）的内容：

| [`lor/latest/`](https://explore.communitydragon.cn/lor/latest/) 里的文件 | 内容 |
| --- | --- |
| [`cdragon/champions/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/champions/zh_cn.json) | 英雄，带星级能力、星座、等级和初始牌组 |
| [`cdragon/relics/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/relics/zh_cn.json) | 圣物 |
| [`cdragon/powers/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/powers/zh_cn.json) | 英雄、冒险和敌人的能力 |
| [`cdragon/items/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/items/zh_cn.json) | 装在卡牌上的道具 |
| [`cdragon/runes/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/runes/zh_cn.json) | 符文，从 `6.08.45` 开始 |
| [`cdragon/adventures/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/adventures/zh_cn.json) | 冒险和每月挑战，带难度和首领 |
| [`cdragon/encounters/{语言}.json`](https://static.communitydragon.org/lor/latest/cdragon/encounters/zh_cn.json) | 途中的战斗、商店、治疗者等 |

卡牌在各种语言里说的话在 [`cdragon/sounds/`](../sounds.md#符文大地传说) 里。

`latest` 是最新版本，`7.11.16` 这样的版本不会再变。

在 TypeScript 里，这些文件是 `RuneterraCardsFile`、`RuneterraChampionsFile` 等。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://static.communitydragon.org/lor/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/zh_cn.json`)).json())[kind];
const [champions, cards] = await Promise.all([load("champions"), load("cards")]);

const jinx = champions.find(({ id }) => id === "Jinx");
jinx.name;                      // "金克丝"
jinx.starPowers[1].name;        // "大闹一场"
const card = cards.find(({ id }) => id === jinx.card);
[card.cost, card.attack, card.health]; // [4, 4, 3]
new URL(card.picture, base).href;      // 卡图
```

每个文件都是一个对象，包含版本号 `version` 和列表。这些字段在所有文件里含义相同：

| 字段 | 含义 |
| --- | --- |
| `version` | 文件对应的游戏版本 |
| `id` | 所有语言相同，文件之间用它互相引用 |
| `name` | 有翻译 |
| `regions` | 阵营的 `id` |
| `powers` | 获得的能力的 `id` |
| `items` | 装到卡牌上的道具：`card` 和 `item`。不限定某张卡牌时，`card` 为 `null` |
| `associatedCards` | 它生成、召唤或变成的卡牌的 `id` |
| `isListed` | 玩家能在游戏的列表里看到 |
| `picture`、`icon` | [图片](#图片)的路径 |

卡牌、圣物、能力和道具的 `id` 是拳头自己的代码，例如 `01PZ040` 和 `R0153`，所以和卡组代码、Riot API 一致。没有代码的能力用它在游戏里的文件名。

每个版本都有全部字段。旧版本里还没有的内容是 `[]`、`""`、`0` 或 `null`。

## 语言

一共有 16 种，写法[和英雄联盟一样](../getting-started/locales.md)：`de_de`、`en_us`、`es_es`、`es_mx`、`fr_fr`、`it_it`、`ja_jp`、`ko_kr`、`pl_pl`、`pt_br`、`ru_ru`、`th_th`、`tr_tr`、`vi_vn`、`zh_cn` 和 `zh_tw`。最早的几个版本没有越南语，`zh_cn` 从 `3.17.28` 开始。

拳头只翻译了一部分**简体中文**（`zh_cn`）：大部分卡牌有中文，圣物完全没有，能力和道具只有一部分。其余内容由拳头的繁体中文文本（`zh_tw`）转换为简体，并换成拳头在国服使用的名称和用语。转换由程序完成，个别句子的说法可能和拳头自己的翻译略有不同。

## 说明

| 字段 | 含义 |
| --- | --- |
| `description` | 填好数值和名称的说明，换行是 `\n` |
| `markup` | 带标签的说明：`<card of="01PZ040T2">`、`<keyword of="Barrier">` 和 `<term of="Strike">` 里是卡牌或关键词的 `id`，`<number of="Damage">` 在数值外面 |
| `live` | 只有对局进行时才知道的数值的名称。它们仍然以 `@Name@` 的形式留在说明里。只有五条说明有这样的数值，所以这个列表几乎都是空的 |

`+2|+1` 表示 2 点攻击力和 1 点生命值。

## 卡牌

<!-- check https://static.communitydragon.org/lor/latest/cdragon/cards/zh_cn.json cards[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 卡牌代码 |
| `name` | string | |
| `type` | string, null | `unit`（单位）、`spell`（法术）、`ability`（技能）、`landmark`（地标）、`equipment`（装备）或 `trap`（陷阱）。有两项不是真正的卡牌，为 `null` |
| `rarity` | string, null | `common`、`rare`、`epic` 或 `champion`。许多无法收集的卡牌为 `null` |
| `isChampion` | boolean | 是否为英雄，每个等级的形态都算 |
| `isCollectible` | boolean | 由其他卡牌生成的卡牌为 `false`，例如英雄的二级形态 |
| `cost`, `attack`, `health` | number | 费用、攻击力和生命值 |
| `speed` | string, null | 法术的速度：`burst`、`focus`、`fast` 或 `slow` |
| `regions` | string[] | 所属阵营的 `id` |
| `set` | string, null | 系列的 `id` |
| `formats` | string[] | 赛制：`Standard`、`Eternal` 等 |
| `keywords` | string[] | 关键词的 `id` |
| `subtypes` | string[] | `Elite`、`Yordle` 等 |
| `description`, `markup` | string | [说明](#说明) |
| `live` | string[] | |
| `levelUp` | object, null | 英雄的升级条件，字段同样是这三个 |
| `flavor` | string | 卡牌上的背景文字 |
| `values` | object | 说明里的数值，以游戏里的名称为键 |
| `associatedCards` | string[] | |
| `alternateCards` | string[] | 同一张卡牌的其他版本 |
| `baseCard` | string, null | 原本的卡牌 |
| `championSpell` | string, null | 英雄的专属法术 |
| `picture` | string, null | [图片](#图片)的路径 |
| `artist` | string, null | 画师，例如 `SIXMOREVODKA`。游戏没有写明时为 `null`：多为对局中生成的卡牌，个别可以收集的卡牌也是这样 |

列表里也有从未推出的卡牌。只需要玩家能拥有的卡牌时，请用 `isCollectible` 筛选。

## 关键词

<!-- check https://static.communitydragon.org/lor/latest/cdragon/keywords/zh_cn.json keywords[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 游戏内部的名称，例如 Quick Attack 是 `QuickStrike` |
| `name` | string | |
| `kind` | string | `keyword` 是卡牌可以拥有的关键词，`term` 是其他有解释的词 |
| `description`, `markup` | string | [说明](#说明) |
| `live` | array | |
| `icon` | string, null | |

## 阵营、系列和词语

<!-- check https://static.communitydragon.org/lor/latest/cdragon/regions/zh_cn.json regions[] -->

| 阵营的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`, `name` | string | |
| `abbreviation` | string | 缩写，例如 `PZ` |
| `deckNumber` | number, null | 阵营在[卡组代码](https://github.com/RiotGames/LoRDeckCodes)里的数字，例如 `PZ` 是 4。没有可组牌卡牌的阵营为 `null` |
| `deckVersion` | number, null | 从哪个版本的卡组代码开始支持这个阵营 |
| `color` | string, null | 颜色，例如 `#e57021` |
| `isListed` | boolean | |
| `icon` | string, null | 彩色图标 |
| `greyIcon` | string | 灰色图标 |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sets/zh_cn.json sets[] -->

| 系列的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`, `name` | string | |
| `code` | string | 编号，例如 `03`，也就是其中卡牌代码的前两位 |
| `isListed` | boolean | |
| `icon` | string, null | |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/words/zh_cn.json words[] -->

| 词语的字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `types`（卡牌类型）、`rarities`（稀有度）、`subtypes`（种族）、`formats`（赛制）、`playStyles`（玩法风格）、`difficulties`（难度）或 `encounter`（遭遇的种类） |
| `id` | string | 其他文件里的写法，例如 `Yordle` |
| `name` | string | |

## 英雄

<!-- check https://static.communitydragon.org/lor/latest/cdragon/champions/zh_cn.json champions[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`, `name` | string | |
| `title` | string | 英雄的称号，有翻译 |
| `lore` | string | 英雄的介绍 |
| `card` | string | 英雄卡牌的 `id` |
| `regions` | string[] | |
| `difficulty` | number | 1 到 3 |
| `playStyle` | string | `aggressive`、`combo`、`balanced`、`defensive` 或 `unique` |
| `deck` | object[] | 初始牌组：`card` 和 `count` |
| `starPowers` | object[] | 带编号的星，见下表 |
| `constellation` | object[] | 所有的星，以及它们之间的路线和价格 |
| `levels` | object[] | 每一级的奖励 |
| `picture` | string | 卡图 |
| `background` | string | 星座后面的背景图 |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/champions/zh_cn.json champions[].starPowers[] -->

| 每颗星的字段 | 类型 | 含义 |
| --- | --- | --- |
| `star` | number | 第一颗是 1 |
| `name`, `description`, `markup` | string | [说明](#说明) |
| `live` | array | |
| `powers` | string[] | |
| `items` | array | |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/champions/zh_cn.json champions[].constellation[] -->

| 星座的字段 | 类型 | 含义 |
| --- | --- | --- |
| `node` | number | 在这个列表里的编号 |
| `star` | number, null | 在 `starPowers` 里的编号，中间的小星为 `null` |
| `leadsTo` | number[] | 它解锁的星 |
| `position` | number[] | 游戏绘制它的位置，依次为 x、y、z；星图位于 x 和 z 平面 |
| `price` | object[] | `currency`、`region` 和 `amount`，需要全部支付 |
| `name`, `description`, `markup` | string | |
| `live` | array | |
| `powers` | string[] | |
| `items` | object[] | |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/champions/zh_cn.json champions[].levels[] -->

| 每一级的字段 | 类型 | 含义 |
| --- | --- | --- |
| `level` | number | 从 1 开始 |
| `experience` | number | 从第一级到这一级需要的经验值 |
| `name`, `description`, `markup` | string | |
| `live` | array | |
| `powers` | string[] | |
| `items` | object[] | |

星座从 `5.05.94` 开始。在这之前 `constellation` 为空，`starPowers` 里是当时的三颗星。英雄之路从 `2.13.29` 开始，圣物从 `3.08.42` 开始。

## 圣物和道具

<!-- check https://static.communitydragon.org/lor/latest/cdragon/relics/zh_cn.json relics[] -->

| 圣物的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`, `name` | string | |
| `rarity` | string | `common`、`rare` 或 `epic` |
| `isListed` | boolean | |
| `description`, `markup` | string | [说明](#说明) |
| `live` | array | |
| `cost`, `attack`, `health` | number | 给卡牌增加的数值，`-1` 表示费用减少 |
| `keywords` | string[] | 给卡牌的关键词 |
| `cardTypes` | string[] | 适用的卡牌类型，没有限定时为空 |
| `associatedCards` | string[] | |
| `icon` | string, null | |
| `champions` | string[] | 专属于哪位英雄 |

道具的字段相同，只是没有 `champions`。不同的有：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/items/zh_cn.json items[] -->

| 道具的字段 | 类型 | 含义 |
| --- | --- | --- |
| `rarity` | string | `common`、`rare`、`epic` 或 `special` |
| `isPermanent` | boolean | `true` 表示冒险结束后英雄仍然保留的强化 |

## 能力

<!-- check https://static.communitydragon.org/lor/latest/cdragon/powers/zh_cn.json powers[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`, `name` | string | |
| `kind` | string, null | `champion`、`adventure`、`foe`（敌人）或 `relic`，根据它在游戏里的文件夹 |
| `rarity` | string | `common`、`rare`、`epic`、`legendary` 或 `special` |
| `isListed` | boolean | |
| `description`, `markup` | string | [说明](#说明) |
| `live` | string[] | |
| `asYours` | object, null | 部分敌人的能力另有一段说明，用于你自己拥有它的时候（“你召唤……”，而不是“敌人召唤……”） |
| `associatedCards` | string[] | |
| `champions` | string[] | 把它作为星级能力的英雄 |
| `icon` | string, null | |

## 符文

<!-- check https://static.communitydragon.org/lor/latest/cdragon/runes/zh_cn.json runes[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`, `name`, `icon` | string | |
| `regions` | string[] | |
| `description`, `markup` | string | [说明](#说明) |
| `live` | array | |
| `powers` | string[] | |
| `items` | object[] | |

## 冒险

<!-- check https://static.communitydragon.org/lor/latest/cdragon/adventures/zh_cn.json adventures[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`, `name`, `description` | string | |
| `kind` | string | `adventure`、`monthly`（每月挑战）或 `arcane`（2021 年的双城之战活动） |
| `stars` | number, null | 难度：`3.5` 是三星半 |
| `region` | string | 在地图上的阵营 |
| `boss` | string, null | 首领卡牌的 `id` |
| `powers` | string[] | 整个冒险中生效的能力 |
| `champions` | string[] | 只有这些英雄可以参加，没有限制时为空 |
| `picture` | string, null | |

## 遭遇

<!-- check https://static.communitydragon.org/lor/latest/cdragon/encounters/zh_cn.json encounters[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`, `name`, `description` | string | |
| `type` | string, null | `enemy`、`strongEnemy`、`miniboss`、`boss`、`healer`、`shop`、`treasure`、`special`、`events`（没有战斗的特殊遭遇，例如道具宝箱）、`reward`、`supportChampion` 或 `home` |
| `rarity` | string | `common`、`rare`、`epic`、`legendary` 或 `special` |
| `card` | string | 代表它的卡牌 |
| `choices` | object[] | 可以做的选择：`name` 和 `description` |
| `battles` | object[] | 敌方的情况，见下表 |
| `adventures` | string[] | 在哪些冒险里有剧情，值是冒险的 `id` |

<!-- check https://static.communitydragon.org/lor/latest/cdragon/encounters/zh_cn.json encounters[].battles[] -->

| 每场战斗的字段 | 类型 | 含义 |
| --- | --- | --- |
| `level` | number | 冒险难度越高，使用的等级越高 |
| `health`, `mana` | number, null | 敌方开始时的生命值和法力值 |
| `powers` | string[] | 敌方能力的 `id` |
| `items` | object[] | 敌方卡牌上的道具：`card` 和 `item` |

**敌方的牌组**和地图上的位置不在游戏文件里，只有拳头的服务器知道。

## 名称

<!-- check https://static.communitydragon.org/lor/latest/cdragon/names/zh_cn.json names[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `champion`、`card`、`relic`、`power`、`item`、`rune`、`keyword`、`region`、`set`、`adventure` 或 `encounter`，以及[收藏内容](runeterra-collectibles.md)的 `guardian`、`board`、`cardback`、`emote` 和 `icon` |
| `key` | string | 在其他文件里的 `id` |
| `name` | string | 有翻译时是中文 |
| `english` | string, optional | 与译名不同时的英文名 |
| `search` | string[], optional | 搜索时也能用的别名、简称、拼音或拼音首字母 |
| `about` | string, optional | 英雄的称号、卡牌的阵营、圣物或能力所属的英雄、冒险的首领，或者宠物、牌桌和卡背所属的收藏系列 |
| `tier` | string, optional | 稀有度：`common`、`rare`、`epic`、`champion`、`legendary` 或 `special` |
| `icon` | string, optional | |

用法和[英雄联盟的名称文件](../league/names.md)一样。

## 图片

在路径前面加上版本的地址：`https://static.communitydragon.org/lor/latest/` 加 `picture`。有些路径里有空格，请用 `new URL(path, base)` 或 `encodeURI` 生成链接。

图片只有插画，不带卡牌的边框、名称和数值。

拳头提供整张卡牌的图片，除简体中文外每种语言都有：`dd.b.pvp.net/latest/<set>/<language>/img/cards/<id>.png`，其中 `set` 要小写。例如[英文的金克丝](https://dd.b.pvp.net/latest/set1/en_us/img/cards/01PZ040.png)。`Tpoc`、`Labs` 和 `npe_2019` 这几个系列没有。

## 拳头自己的文件

拳头的 Data Dragon 提供卡牌（例如[英文的第一个系列](https://dd.b.pvp.net/latest/set1/en_us/data/set1-en_us.json)）、[圣物](https://dd.b.pvp.net/latest/adventure/en_us/data/relics-en_us.json)、能力和道具。代码和这里的相同，另外还有[整张卡牌的图片](#图片)。英雄的星级和等级、符文、冒险、遭遇，以及简体中文，只有这里才有。

已经在读取拳头卡牌的程序，可以用下面的字段名找到同样的内容。这里所有系列都在一个文件里，不用每个系列各读一个：

| Data Dragon | `cards` |
| --- | --- |
| `cardCode` | `id` |
| `regionRefs`、`keywordRefs`、`associatedCardRefs` | `regions`、`keywords`、`associatedCards` |
| `type`、`rarityRef`、`spellSpeedRef`，例如 `Unit` | `type`、`rarity`、`speed`，例如 `unit`。没有时为 `null` |
| `collectible` | `isCollectible` |
| `supertype`：`Champion` | `isChampion` |
| `flavorText` | `flavor` |
| `levelupDescription` | `levelUp.description` |
| `assets[].fullAbsolutePath` | `picture` |
| `artistName` | `artist` |
| `assets[].gameAbsolutePath` | 只有 Data Dragon 才有 |

卡牌所属的系列请看 `set`，不要从代码推断：`Set6` 和 `Set6cde` 的卡牌都以 `06` 开头。拳头的列表把专注法术也写成 `Burst`，这里写作 `focus`。
