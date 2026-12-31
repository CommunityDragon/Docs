---
title: 2XKO 角色与收藏品
description: 2XKO 的角色、招式、帧数数据、皮肤和炫彩，以及玩家可以收集的全部内容，文本、图片和视频都已整理好，共 13 种语言。
order: 3.5
---

# 2XKO 角色与收藏品

在[游戏自己的文件](2xko.md)里，文本和图片放在不同的地方，也没有可以直接读取的文件说明哪些内容属于同一样东西。这里的文件体积小，而且内容都已经整理好：名称、说明，以及图片和视频的路径。

`0.5.1` 起的每个版本的 `cdragon/` 里都有这些文件。explore 上的[2XKO 英雄](https://explore.communitydragon.cn/2xko/latest/?view=fighters)可以直接查看这些内容。

只需要一张图片或一个条目时，可以用名称组成[短链接](../cdn.md#2xko)：[`cdn.communitydragon.org/2xko/latest/fighter/ahri/square`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/square)。

| [`2xko/latest/`](https://explore.communitydragon.cn/2xko/latest/) 里的文件 | 内容 |
| --- | --- |
| [`cdragon/fighters/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/fighters/zh_cn.json) | 角色，带故事、头像、招式和视频 |
| [`cdragon/frames/{角色}.json`](https://static.communitydragon.org/2xko/latest/cdragon/frames/ahri.json) | 一名角色的[帧数数据](#帧数数据)：发生、伤害、谁先能行动。不分语言 |
| [`cdragon/skins/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/skins/zh_cn.json) | 皮肤和它们的炫彩 |
| [`cdragon/taunts/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/taunts/zh_cn.json) | 嘲讽 |
| [`cdragon/stickers/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/stickers/zh_cn.json) | 贴纸 |
| [`cdragon/cards/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/cards/zh_cn.json)、[`titles`](https://static.communitydragon.org/2xko/latest/cdragon/titles/zh_cn.json) | 玩家卡面和称号 |
| [`cdragon/avatar/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/avatar/zh_cn.json)、[`emotes`](https://static.communitydragon.org/2xko/latest/cdragon/emotes/zh_cn.json) | 虚拟形象的服装和表情动作 |
| [`cdragon/finishers/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/finishers/zh_cn.json) | 终结特效，带视频 |
| [`cdragon/stages/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/stages/zh_cn.json) | 场景 |
| [`cdragon/fuses/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/fuses/zh_cn.json) | 引信（Fuse），也就是两名角色的组队方式 |
| [`cdragon/names/{语言}.json`](https://static.communitydragon.org/2xko/latest/cdragon/names/zh_cn.json) | 只有所有内容的名称，适合搜索框 |
| [`cdragon/translations/{类别}.json`](https://static.communitydragon.org/2xko/latest/cdragon/translations/fighters.json) | 某一类的名称，[所有语言在一个文件里](../league/names.md#所有语言在一个文件里) |

**帧数和伤害数据**在每名角色单独的文件里，见[帧数数据](#帧数数据)。数据读取自游戏文件，没有在对局中实测；无法确定的内容不会写出来。

`latest` 是最新版本，`1.3.3` 这样的版本不会再变。

在 TypeScript 里，这些文件是 `TwoXkoFightersFile`、`TwoXkoSkinsFile` 等。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://static.communitydragon.org/2xko/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/zh_cn.json`)).json())[kind];
const [fighters, skins] = await Promise.all([load("fighters"), load("skins")]);

const ahri = fighters.find(({ id }) => id === "ahri");
ahri.nickname; // "九尾妖狐"
const move = ahri.moves.find(({ id }) => id === "foxfire_blast");
move.name;     // "魅火焚心"
move.input;    // "S1"
new URL(move.video, base).href; // 招式视频

skins.filter(({ fighter }) => fighter === "ahri").map(({ name }) => name); // ["电玩女神 阿狸", "魅惑之月 阿狸", …]
```

每个文件都是一个对象，包含版本号 `version` 和列表。每个版本、每种语言都有全部字段，游戏里没有的内容是 `[]`、`""` 或 `null`。

这些字段在所有文件里含义相同：

| 字段 | 含义 |
| --- | --- |
| `version` | 文件对应的游戏版本 |
| `words` | 只在带 `rarity` 的列表里：各个稀有度在游戏里的名称，从最常见到最稀有。`{ "kind": "rarity", "id": "epic", "name": "Epic" }` |
| `id` | 所有语言相同，文件之间用它互相引用 |
| `itemId` | 游戏自己的编号，不会改变 |
| `name`、`description` | 有翻译 |
| `fighter` | 角色的 `id` |
| `picture`、`icon` | [图片](#图片和视频)的路径 |
| `video` | [视频](#图片和视频)的路径 |

游戏的制作者在版本之间改过少数内容的名称。要跨版本跟踪同一样东西，请用 `itemId`。

## 语言

一共有 13 种，写法[和英雄联盟一样](../getting-started/locales.md)：`ar_ae`、`de_de`、`en_us`、`es_es`、`es_mx`、`fr_fr`、`ja_jp`、`ko_kr`、`pt_br`、`th_th`、`tr_tr`、`zh_cn` 和 `zh_tw`。没有翻译的内容是英文，泰语里大部分名称都是这样。

游戏本身没有**简体中文**（`zh_cn`）。这里的简体中文由游戏的繁体中文文本（`zh_tw`）转换而来，并换成拳头在国服使用的名称和用语：阿璃写作阿狸，皮肤和招式在英雄联盟里有同名内容的，也用国服的名称。转换由程序完成，个别句子的说法可能和拳头自己的翻译略有不同。`0.5.1` 没有任何中文。

有些名称在游戏里只有全大写的写法，例如 `SKULLCRACK`。如果游戏在别处有同一名称的正常写法，这里就用正常写法，其余的保持全大写。

## 角色

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fighters/zh_cn.json fighters[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`itemId`、`name` | string | |
| `nickname` | string | 称号，例如“九尾妖狐”，有翻译 |
| `bio` | string | 战斗风格的简短介绍 |
| `story` | string | 较长的背景故事 |
| `skin` | string | 角色自带皮肤的 `id` |
| `taunt` | string | 角色自带嘲讽的 `id` |
| `portraits` | object | 图片路径，见下文 |
| `moves` | object[] | 出招表里的招式，见[招式](#招式) |
| `videos` | object[] | 出招表里的全部视频 |
| `augments` | object[] | 这名角色在生存模式里可以获得的强化：`id`、`name` 和 `description`。从 `1.2.3` 开始 |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fighters/zh_cn.json fighters[].portraits -->

| 头像 | 说明 |
| --- | --- |
| `small` | 战斗中使用 |
| `large` | 最大的一张 |
| `largeGray` | 同一张图，没有颜色 |
| `wide` | 菜单里使用 |
| `screen`、`talking` | 有些角色是 `null` |

列表里只有可以使用的角色。

### 招式

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fighters/zh_cn.json fighters[].moves[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 来自英文名 |
| `name` | string | |
| `kind` | string, null | `normal`、`special`、`super`、`ultimate`、`assist` 或 `superAssist` |
| `input` | string, null | [按键](#按键)，例如 `down+S1` |
| `notation` | string, null | 同样的按键，用玩家的写法，例如 `2S1` |
| `bars` | number, null | 消耗几格能量，仅在游戏写明时才有 |
| `description` | string | 说明 |
| `notes` | string[] | 名称旁边的简短文字，例如使用条件 |
| `video` | string, null | 视频 |
| `frames` | string[] | 它的各段攻击在[帧数数据](#帧数数据)里的 `id`。没有数据时为空 |

> [!IMPORTANT]
> 我们能得到的文件里没有招式列表本身，只有它的文本和视频。名称或按键相同时，我们把它们对应起来。游戏没有写明按键的招式，按键来自 [2XKO 维基](https://wiki.play2xko.com/)，而且只有当游戏里有一段视频展示的正是这些按键时才采用。找不到的内容是 `null`，每个字段各自判断：没有 `input` 的招式仍可能有 `kind` 或 `video`，请逐个检查。在 `1.3.3` 里，401 个招式中有 341 个带按键，342 个带视频。

没有对应招式的视频仍然在 `videos` 里：

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fighters/zh_cn.json fighters[].videos[] -->

| 视频的字段 | 类型 | 含义 |
| --- | --- | --- |
| `input` | string, null | 视频里的按键 |
| `notation` | string, null | 同样的按键，用玩家的写法 |
| `label` | string | 制作者的叫法，例如 `jS2` |
| `move` | string, null | 对应招式的 `id`，不确定时为 `null` |
| `video` | string | |

### 按键

游戏里有好几种写法，`input` 把它们统一成一种。`notation` 是同样的按键，用玩家在连招和 2XKO 维基里的写法：方向用数字小键盘表示。

| `input` | `notation` | 含义 |
| --- | --- | --- |
| `L`、`M`、`H`、`S1`、`S2`、`T` | `5L`、`5M`、`5H`、`5S1`、`5S2`、`5T` | 轻攻击、中攻击、重攻击、必杀技 1、必杀技 2 和换人 |
| `down+S1`、`down+forward+H` | `2S1`、`3H` | 按住方向的同时按键。`forward` 是朝向对手的方向，也就是小键盘的 `6` |
| `air L+M` | `j.(L+M)` | 两个键同时按下 |
| `S1 > H` | `5S1~H` | 依次按下 |
| `super S1`、`super S2` | `Super1`、`Super2` | 超必杀技 |
| `S1+S2` | `Ultimate` | 终极技能 |
| `forward+T`、`back+T`、`down+T` | `6T`、`4T`、`2T` | 两种援护和超级援护 |
| `air S2`、`run H`、`hold S1` | `j.S2`、`66H`、`5[S1]` | 在空中、奔跑时，或按住 |
| `wraith S1`、`unbreakable down+S2`…… | `wraith 5S1`、`unbreakable 2S2`…… | 只在这名角色的特殊状态下可用 |

## 帧数数据

`cdragon/frames/{角色}.json` 写明每段攻击什么时候命中、造成多少伤害，以及之后谁先能行动。`0.6.5` 起的每个版本都有这些文件，只是 `0.6.5` 本身的攻击没有写明属于哪个招式。explore 上每名角色的页面里有同样内容的表格，例如[阿狸](https://explore.communitydragon.cn/2xko/latest/?view=fighters&fighter=ahri)。

```js
const base = "https://static.communitydragon.org/2xko/latest/";
const load = async (path) => (await fetch(`${base}cdragon/${path}.json`)).json();
const [{ fighters }, { attacks }] = await Promise.all([load("fighters/zh_cn"), load("frames/ahri")]);

const low = attacks.find(({ notation }) => notation === "2L");
low.startup; // 7
low.onBlock; // -3

// 一个招式的各段攻击
const bounce = fighters.find(({ id }) => id === "ahri").moves.find(({ id }) => id === "bounce");
attacks.filter(({ id }) => bounce.frames.includes(id));
```

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/frames/ahri.json . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `version` | string | |
| `fighter` | string | 角色的 `id` |
| `fps` | number | 每秒的帧数，60。这里的时间都以帧为单位 |
| `attacks` | object[] | 全部攻击 |

一个招式可以有几段攻击，例如短按和长按，或者命中之后的后续部分。

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/frames/ahri.json attacks[] -->

| 攻击的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 制作者起的名称，例如 `atk_bsc_std_a1`。末尾有 `_charged` 表示按键按住了足够长的时间 |
| `move` | string, null | 对应招式在角色文件里的 `id`。大部分普通攻击不在游戏的出招表里，所以是 `null` |
| `notation` | string, null | [按键](#按键)，用玩家的写法 |
| `damage` | number, null | 一次命中的伤害。各次命中的伤害不同时是 `null`，具体数值在 `hits` 里 |
| `startup` | number, null | 发生：第一个能命中的帧，从 1 开始数。7 表示在第 7 帧命中 |
| `active` | number[][] | 持续：每段能命中的时间的第一帧和最后一帧，例如 `[[19, 20], [23, 24]]` |
| `recovery` | number, null | 收招：最后一个有效帧之后，到角色能再次行动为止的帧数。在空中时，落地可能让它提前结束 |
| `total` | number, null | 整段攻击的帧数 |
| `onBlock` | number, null | 被防帧差：被防住之后谁先能行动。2 表示角色比对手早两帧，-3 表示晚三帧 |
| `onHit` | number, null | 命中帧差：命中之后的同一数值。把对手打到空中时是 `null` |
| `isFollowUp` | boolean | 从另一段攻击中间开始，例如松开按住的按键，或者投技已经抓住对手。帧数从那时算起，比按下按键晚 |
| `hits` | object[] | 逐次列出的命中。自身不会命中的攻击为空 |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/frames/ahri.json attacks[].hits[] -->

| 命中的字段 | 类型 | 含义 |
| --- | --- | --- |
| `first` | number | 能命中的第一帧 |
| `last` | number, null | 能命中的最后一帧。由落地等其他情况结束时是 `null` |
| `damage` | number, null | 伤害 |
| `chip` | number, null | 对手防御时受到的伤害 |
| `hitStun`、`blockStun` | number, null | 对手被命中或防御后不能行动的帧数 |
| `zone` | string, null | 命中的方式：下段 `low`、中段 `overhead`、普通攻击 `high`、投技 `throw` 或无法防御 `unblockable` |

> [!IMPORTANT]
> 数据读取自游戏文件，没有在对局中实测。`onBlock` 和 `onHit` 按第一次命中的第一帧打中站立的对手计算。投技、援护、空中攻击，以及一段攻击里后面几次命中，都没有这两个数值的估算。飞行道具的数值不在文件里；取决于对局状态的攻击，和我们没能完整读取的攻击也不在。在 `1.3.3` 里，1068 段攻击中有 762 段带 `startup`，274 段带 `onBlock`，166 段带 `onHit`。

## 皮肤

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/skins/zh_cn.json skins[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`itemId`、`name`、`description` | string | |
| `fighter` | string | 角色的 `id` |
| `rarity` | string, null | 稀有度：`common`、`uncommon`、`rare`、`epic`、`legendary`、`mythic` 或 `ultimate` |
| `isBase` | boolean | 是否为角色自带的皮肤 |
| `picture` | string | |
| `colours` | object[] | 同一款皮肤的其他颜色，见下一个表格 |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/skins/zh_cn.json skins[].colours[] -->

| 炫彩的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`itemId`、`name` | string | |
| `isDefault` | boolean | 是否为皮肤原本的颜色 |
| `rarity` | string, null | 和皮肤相同 |
| `picture` | string, null | 只有第一种颜色和少数其他颜色有图片 |

想从各个角度查看皮肤和每种炫彩，可以用 [3D 模型](2xko-models.md)。

## 收藏品

嘲讽、贴纸、玩家卡面、称号、服装、表情动作、终结特效和场景都有这些字段：

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/titles/zh_cn.json titles[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`itemId`、`name` | string | |
| `description` | string | 常常为空，或者只简单写明来源 |
| `fighter` | string, null | 相关角色的 `id` |
| `rarity` | string, null | 和皮肤相同，很多是 `null` |

称号没有其他字段。其余的还有：

| 文件 | 字段 | 含义 |
| --- | --- | --- |
| `taunts` | `picture` | |
| `stickers` | `picture`、`sheet` | `sheet` 是动态贴纸的所有画面拼成的一张图，其他贴纸为 `null` |
| `cards` | `icon`、`picture`、`background`、`foreground` | 动态卡面有背景 `background` 和前景 `foreground`，`picture` 为 `null` |
| `avatar` | `part`、`picture` | `part` 是穿戴的部位：`hat`、`hair`、`head`、`bodyUpper`、`bodyLower`、`hands`、`feet` 等 |
| `emotes` | `isGroup`、`picture` | 两名玩家一起做的动作，`isGroup` 为 `true` |
| `finishers` | `picture`、`video` | |
| `stages` | `icon`、`picture` | |

## 引信

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fuses/zh_cn.json fuses[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id`、`itemId`、`name`、`description` | string | |
| `isPlayable` | boolean | 仍在文件里但已经不能选择的为 `false` |
| `icon` | string | |

## 名称

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/names/zh_cn.json names[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `fighter`、`move`、`skin`、`taunt`、`sticker`、`card`、`title`、`clothes`、`emote`、`finisher`、`stage` 或 `fuse` |
| `key` | string | 在其他文件里的 `id`。招式前面带角色：`ahri/foxfire_blast` |
| `name` | string | 翻译后的名称 |
| `english` | string, optional | 英文名，和 `name` 不同时才有 |
| `search` | string[], optional | 搜索时也能用的别名、简称、拼音或拼音首字母 |
| `about` | string, optional | 角色的称号，或所属角色的名称 |
| `tier` | string, optional | 稀有度 |
| `icon` | string, optional | |

用法和[英雄联盟的名称文件](../league/names.md)一样。

## 图片和视频

在路径前面加上版本的地址：`https://static.communitydragon.org/2xko/latest/` 加 `picture`。图片是 `.png`，视频是 `.mp4`。
