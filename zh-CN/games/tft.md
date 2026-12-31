---
title: 云顶之弈
description: 弈子、羁绊、装备和强化符文的数值与图标，以及云顶之弈独立客户端的文件。
order: 1
---

# 云顶之弈

| 内容 | 位置 |
| --- | --- |
| **整理好的列表**：最新赛季的弈子、羁绊、装备和强化符文，说明里已填好数值，另有商店概率 | [带数值的云顶之弈数据](tft-numbers.md) |
| **阵容规划器代码**：每个弈子在代码里的编号 | [阵容规划器代码](#阵容规划器代码) |
| **3D 模型**：弈子、野怪、小小英雄和棋盘，`.glb` 格式 | [云顶之弈 3D 模型](tft-models.md) |
| **数据文件**：第 19 赛季和大多数以前赛季的弈子、羁绊、装备和强化符文，带数值、文本和图标 | [`raw/latest/cdragon/tft/`](https://raw.communitydragon.cn/latest/cdragon/tft/) |
| **独立客户端的文件**：图片、文本、声音和视频 | [`explore/tft/latest/`](https://explore.communitydragon.cn/tft/latest/) |

想先看看这些数据，可以打开 explore 上的[云顶之弈英雄与羁绊](https://explore.communitydragon.cn/tft/latest/?view=tftset)或[阵容规划器](https://explore.communitydragon.cn/tft/latest/?view=tftplan)。

> [!NOTE]
> 从第 19 赛季开始，云顶之弈离开了英雄联盟客户端，改用独立客户端。数据文件把两边合在一起：第 18、19 赛季来自独立客户端，更早的赛季来自英雄联盟。如果使用英雄联盟的版本号，例如 `16.24/cdragon/tft/`，得到的只是英雄联盟客户端里原有的内容：没有第 19 赛季，第 18 赛季也缺少大部分技能数值。

## 该读哪个文件

只需要一个赛季时，请用[整理好的列表](tft-numbers.md)。它们体积小，很多要从数据文件里推算的内容，在那里都有现成的字段：

| 数据文件里 | 整理好的列表里 |
| --- | --- |
| 在 `setData`、`sets` 里找最新的赛季 | [`tft/latest/cdragon/champions/zh_cn.json`](https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json) 就是最新的赛季，编号在 `set` 里 |
| 以前的赛季 | 从第 4 赛季起，[每个赛季都有文件](tft-numbers.md#以前的赛季) |
| `apiName`，例如 `TFT17_Jinx`、`DA_19_Ahri` | `id`，另有简短的 `key`，例如 `ahri` |
| `formerApiName` | `formerId` |
| `composition` | `from`，能合成什么在 `to` 里 |
| 根据图标里的 `_i`、`_ii` 判断强化符文的等级 | `tier` |
| 根据 `TFT_Item_` 或 `tags` 判断装备的种类 | `kind` |
| 羁绊的 `style`：1、3、5、6、4 | `style`：`bronze`、`silver`、`gold`、`prismatic`、`unique` |
| 带 `@Name*100@` 这类占位符的 `desc`，以及 `variables` | 已填好数值的 `description`，以及 `values` |
| `icon`、`squareIcon`、`tileIcon` | `splash`、`icon`、`portrait` |
| 根据 `cost` 和 `traits` 判断商店里有哪些弈子 | `copies` 里有数字的就是 |

## 数据文件

`cdragon/tft/{language}.json` 由 CommunityDragon 生成，每种[语言](../getting-started/locales.md)一个，每个约 12 MB；程序支持 gzip 时只需要传输约 2.5 MB。请读取一次，然后保存起来。

```text
https://raw.communitydragon.org/latest/cdragon/tft/zh_cn.json
```

把 `latest` 换成 `pbe` 就是测试服的数据。需要固定版本和它的赛季时，用 [`static.communitydragon.org/tft/19.2/cdragon/tft/zh_cn.json`](https://static.communitydragon.org/tft/19.2/cdragon/tft/zh_cn.json)。

<!-- check cdragon/tft/zh_cn.json . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `setData` | object[] | 赛季列表，每个赛季有自己的弈子、羁绊，以及装备和强化符文的名称。请使用这个 |
| `items` | object[] | 所有赛季的全部装备、强化符文和消耗品 |
| `sets` | object | 旧格式，以赛季编号为键，缺少一个赛季的特殊版本 |

在 TypeScript 里，这个文件的类型是 `TftData`，适用于 `13.13` 起的版本。[各语言的类型](../types.md)里也有 C#、Python、Go 等语言的用法。

### 取出一个赛季

同一个赛季编号在 `setData` 里可能出现多次：普通版本、双人作战版本、返场版本。用 `mutator` 区分，普通版本是 `TFTSet` 加上编号。只看 `number` 是不够的：编号为 18 的前四个条目（`TFTSet18NPEGame1` 和另外三个类似的名称）里，其实是第 19 赛季的弈子。

```js
const url = "https://raw.communitydragon.org/latest/cdragon/tft/zh_cn.json";
const tft = await (await fetch(url)).json();

const set = tft.setData
  .filter((entry) => /^TFTSet\d+$/.test(entry.mutator))
  .sort((a, b) => b.number - a.number)[0];

const units = set.champions.filter((unit) => unit.traits.length > 0 && unit.cost <= 5);

const set18 = tft.setData.find((entry) => entry.mutator === "TFTSet18"); // 指定某个赛季
```

`units` 需要过滤，因为 `champions` 里还有野怪、铁砧和棋盘上的其他东西。过滤后仍然会有第二形态：第 18 赛季有伊莉丝和她的蜘蛛形态，费用都是 2。要去掉它们，请看[整理好的弈子文件](tft-numbers.md#弈子)里的 `copies`。

<!-- check cdragon/tft/zh_cn.json setData[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `mutator` | string | 内部名称，例如 `TFTSet18` |
| `number` | number | 赛季编号 |
| `name` | string | 不是赛季标题，只是 `Set 19` 或内部名称 |
| `champions` | object[] | 弈子 |
| `traits` | object[] | 羁绊 |
| `items`, `augments` | string[] | 一组 `apiName`，请到上面的 `items` 总表里查找 |

赛季的标题，例如“自然之力”，在 [`v1/tftsets.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/tftsets.json) 里。

### 弈子

<!-- check cdragon/tft/zh_cn.json setData[].champions[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `apiName` | string | 和 Riot API 的 `character_id` 相同 |
| `characterName` | string | 游戏文件里对应文件夹的名称 |
| `name` | string, null | 有翻译 |
| `cost` | number | 可以购买的弈子是 1 到 5，决定它在商店里的出现概率 |
| `price` | number, optional | 购买需要的金币，从第 18 赛季开始提供。通常和 `cost` 相同，但第 19 赛季的纳什男爵、洛、史密奇和娑娜 `cost` 是 5，价格是 7 |
| `traits` | string[] | 翻译后的羁绊名称，不是 `apiName` |
| `role` | string, null | 例如 `ADCarry` |
| `stats` | object | `hp`（一星时的生命值）、`armor`（护甲）、`magicResist`（魔法抗性）、`damage`（一星时的攻击力）、`attackSpeed`（每秒攻击次数）、`mana`（施放技能需要的法力值）、`initialMana`（初始法力值）、`range`（攻击距离，单位是格）、`critChance`（暴击几率，`0.25` 即 25%）和 `critMultiplier`（暴击伤害，`1.4` 即 140%） |
| `ability` | object | `name`（翻译后的名称）、`desc`（带占位符的描述）、`icon`（图片路径）和 `variables`（描述用到的数值） |
| `icon` | string, null | 横向原画 |
| `squareIcon` | string, null | 原画的局部 |
| `tileIcon` | string, null | 方形头像 |

`ability.variables` 是技能描述用到的数值，形如 `{ "name": …, "value": […] }`。在 `value` 里的位置就是星级：`value[1]` 是一星。第 17 赛季的金克丝有 `ADDamage`，值为 `[3, 29, 44, 70, …]`，也就是一星 29，二星 44。

### 羁绊

<!-- check cdragon/tft/zh_cn.json setData[].traits[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `apiName` | string | 和 Riot API 里羁绊的 `name` 相同 |
| `name` | string | 有翻译 |
| `desc` | string | 带占位符的说明 |
| `icon` | string | 白色图标 |
| `effects` | object[] | 羁绊的每一档各有一个条目 |

<!-- check cdragon/tft/zh_cn.json setData[].traits[].effects[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `minUnits` | number, null | 需要的弈子数量 |
| `maxUnits` | number | 这一档的最大数量，`25000` 表示没有上限 |
| `style` | number | 1 青铜、3 白银、4 独特、5 黄金、6 棱彩 |
| `variables` | object | 说明文字用到的数值 |

### 装备和强化符文

<!-- check cdragon/tft/zh_cn.json items[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `apiName` | string | 和 Riot API 的 `itemNames`、`augments` 里相同 |
| `name`, `desc` | string, null | 有翻译 |
| `isAugment` | boolean | 强化符文为 `true` |
| `composition` | string[] | 两个配件的 `apiName` |
| `effects` | object | 说明文字用到的数值 |
| `icon` | string | 图片路径 |
| `associatedTraits` | string[] | 所属的羁绊，或者装备后获得的羁绊 |
| `incompatibleTraits` | string[] | 有这些羁绊的弈子不能携带 |
| `tags` | string[] | 内部标签，有一部分是哈希值 |
| `unique` | boolean | 每个弈子只能携带一件 |
| `formerApiName` | string, optional | 云顶之弈还在英雄联盟客户端里时的 `apiName`，见[下文](#第-18-和-19-赛季的不同之处) |
| `tier` | string, optional | 强化符文的稀有度：`Silver`、`Gold` 或 `Prismatic` |
| `statLine` | string, optional | 装备提供的属性，占位符和 `desc` 里的一样 |
| `id`, `from` | null | 总是空。请使用 `apiName` 和 `composition` |

有些变量名是 `{1543aa48}` 这样的形式，这是还没有人还原出来的名称的[哈希值](../hashes.md)。旁边的数值是正确的。

### 第 18 和 19 赛季的不同之处

这两个赛季来自云顶之弈的独立客户端：所有东西都换了新的 id，有些内容的写法也不一样。为以前的赛季编写的程序需要注意：

| | 第 17 赛季及以前 | 第 18 和 19 赛季 |
| --- | --- | --- |
| 装备和强化符文的 id | `TFT_Item_BlueBuff` | `DA_BlueBuff`，旧 id 在 `formerApiName` 里 |
| 强化符文的稀有度 | 只能从图标文件名看出 | `tier` |
| 装备提供的属性 | 在 `effects` 里，用内部名称 | `statLine` 里也有文字 |
| `tags` | 大多是哈希值 | 单词，例如 `Item.Equippable.Item.Craftable` |
| 羁绊的 `effects` | 每个人数一条 | 最高的人数可能出现两次：第二条是棱彩等级，除了人数还有别的条件 |

`formerApiName` 适合用来处理以前保存的内容，例如攻略和阵容。它是按名称对应的，所以只有名称和以前的装备或强化符文相同时才有。只为某一个赛季制作的东西（例如该赛季的纹章）没有这个字段。旧 id 在 `items` 里也有自己的一条，数值是它最后一个赛季的。

```js
const today = new Map(
  tft.items.filter((item) => item.formerApiName).map((item) => [item.formerApiName, item]),
);

today.get("TFT_Item_BlueBuff").apiName; // DA_BlueBuff
```

### 图片

这个文件里的路径是游戏路径：转成小写，前面加上 `game/`，把扩展名换成 `.png`。所有赛季都可以这样做，虽然第 18、19 赛季的图片来自独立客户端。

```js
function tftIcon(path) {
  if (!path || path === "None" || path.startsWith("{")) return null; // 没有图片
  const file = path.toLowerCase().replace(/\.(tex|dds)$/, ".png");
  return "https://raw.communitydragon.org/latest/game/" + file;
}

tftIcon(units[0].tileIcon);
```

Python 和 C# 的写法见[资源路径](../getting-started/asset-paths.md#规则二游戏文件)。

## 阵容规划器代码

游戏里的阵容规划器可以把阵容复制成一行文本，也可以从这样的文本粘贴。要生成或读取这种代码，需要知道每个弈子在规划器里的编号。拳头的列表 `v1/tftchampions-teamplanner.json` 只到第 18 赛季。我们的文件格式相同，并且包含第 19 赛季：

```text
https://raw.communitydragon.org/latest/cdragon/tft/teamplanner.json
```

文件是一个对象，每个赛季有一个弈子列表，例如 `TFTSet19`。名称是英文的。

<!-- check cdragon/tft/teamplanner.json TFTSet18[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `character_id` | string | 弈子的 `apiName` |
| `display_name` | string | 名称 |
| `tier` | number | 费用 |
| `team_planner_code` | number | 在规划器里的编号 |
| `traits` | object[] | `name`（英文名称）、`id`（羁绊的 `apiName`）和 `amount`（这名弈子为该羁绊计几次数） |
| `path` | string, optional | 弈子在游戏文件里的位置。第 19 赛季没有 |
| `squareIconPath`, `squareSplashIconPath` | string | 图片。第 19 赛季是游戏路径，见[图片](#图片)；更早的赛季是[客户端](../getting-started/asset-paths.md)的路径 |

代码以 `02` 开头，接着是十个位置，每个位置三位十六进制数，最后是赛季名称。每个位置写一名弈子的编号，空位写 `000`。

```js
const url = "https://raw.communitydragon.org/latest/cdragon/tft/teamplanner.json";
const planner = await (await fetch(url)).json();

function teamCode(set, ids) {
  const numbers = new Map(planner[set].map((unit) => [unit.character_id, unit.team_planner_code]));
  const places = Array.from({ length: 10 }, (_, place) => numbers.get(ids[place]) ?? 0);
  return "02" + places.map((number) => number.toString(16).padStart(3, "0")).join("") + set;
}

teamCode("TFTSet19", ["DA_Elise19", "DA_19_Ahri"]); // "023fd3e9000000000000000000000000TFTSet19"

function readTeam(code) {
  const [, places, set] = code.match(/^02([0-9a-f]{30})(.+)$/i);
  const units = new Map(planner[set].map((unit) => [unit.team_planner_code, unit.character_id]));
  return places.match(/.{3}/g).map((place) => units.get(parseInt(place, 16))).filter(Boolean);
}

readTeam("023fd3e9000000000000000000000000TFTSet19"); // ["DA_Elise19", "DA_19_Ahri"]
```

请以 `character_id` 为准，因为名称可能重复：第 19 赛季有两个阿卡丽，`3ea` 属于真实伤害，`3ec` 属于 K/DA。

列表里有第 17 到 19 赛季。更早的赛季，请读取当时版本里拳头的列表：[`16.7`](https://raw.communitydragon.org/16.7/plugins/rcp-be-lol-game-data/global/default/v1/tftchampions-teamplanner.json) 里有 `TFTSet16`。

拳头没有公开说明这种格式。英雄联盟客户端和云顶之弈独立客户端里的示例代码都是这样写的。

[填好数值的弈子文件](tft-numbers.md#弈子)里也有这个编号，字段是 `plannerCode`，旁边有 20 种语言的名称。

## 英雄联盟里的其他云顶之弈文件

| 文件 | 内容 |
| --- | --- |
| [`v1/companions.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/companions.json) | 小小英雄。`itemId` 就是 Riot API 的 `companion.item_ID` |
| [`v1/tftmapskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/tftmapskins.json) | 棋盘 |
| [`v1/tftdamageskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/tftdamageskins.json) | 进攻特效 |
| [`v1/tftchampions-teamplanner.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/tftchampions-teamplanner.json) | 拳头自己的阵容规划器列表。[我们的文件](#阵容规划器代码)还包含第 19 赛季 |

## 独立客户端

从 18.1 版本开始，我们也提供云顶之弈独立客户端的文件。几乎所有内容都在 `tft/plugins/gamefeatures/` 里，游戏的每个部分各有一个文件夹：

| 文件夹 | 内容 |
| --- | --- |
| `set_19/` | 第 19 赛季的弈子、羁绊、强化符文和音乐 |
| `item_shared/` | 各赛季通用的装备 |
| `augment_shared/` | 各赛季通用的强化符文 |
| `tactician_…/` | 每个文件夹一个小小英雄 |
| `arena_…/` | 每个文件夹一个棋盘 |
| `boom_…/`、`emote_…/`、`portal_…/` | 每个文件夹一个进攻特效、表情或传送门 |

### 弈子的图片

弈子的常用图片，路径都在数据文件里。其他图片可以到文件夹里找：第 19 赛季的每个弈子在 [`set_19/content/champions/`](https://explore.communitydragon.cn/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/) 里都有一个文件夹。以阿狸为例：

| 图片 | `champions/ahri/ui/` 里的文件 |
| --- | --- |
| 阵容规划器里的头像 | [`t_19_ahri_teamplanner_portrait.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_19_ahri_teamplanner_portrait.png) |
| 阵容规划器里的原画 | [`t_19_ahri_teamplanner_splash.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_19_ahri_teamplanner_splash.png) |
| 商店，电脑端 | [`t_19_ahri_pc.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_19_ahri_pc.png) |
| 商店，手机端 | [`t_19_ahri_mobile.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_19_ahri_mobile.png) |
| 技能 | [`t_ahri19_ability.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_ahri19_ability.png) |

并不是每个弈子都严格按照这个规律命名，拼地址之前请先看看文件夹。

装备在 `item_shared/content/item/{name}/t_{name}.png`，例如[无尽之刃](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/item_shared/content/item/infinityedge/t_infinityedge.png)。

### 文本

[`tft/content/localization/game_locchunk1/zh-cn/game_locchunk1.json`](https://static.communitydragon.org/tft/latest/tft/content/localization/game_locchunk1/zh-cn/game_locchunk1.json) 里有弈子、羁绊、装备和外观内容的名称与描述。一共 20 种语言，写作 `zh-cn`、`en-us`、`ko-kr` 等。

文件是由分组组成的对象，每个分组又是由键和文本组成的对象。大多数文本在名称为空的分组 `""` 里，键是 `DEF105684BF74E692C1BBAA770D98FAA`（“无尽之刃”）这样的形式。所有语言的键都相同，所以可以先在中文文件里找到一段文本，再用它的键去查其他语言。
