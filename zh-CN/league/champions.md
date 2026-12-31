---
title: 英雄
description: 英雄列表和单个英雄的文件，逐个字段说明。
order: 2
---

# 英雄

只想查看某个英雄，请打开 explore 上的[英雄](https://explore.communitydragon.cn/lol/latest/?view=numbers)。那里还有[全部英雄的表格](https://explore.communitydragon.cn/lol/latest/?view=numbers&as=table)，可以在任意等级下按任意属性排序，也可以复制到电子表格里。要用程序读取：

| 文件 | 内容 |
| --- | --- |
| [`v1/champion-summary.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champion-summary.json) | 每个英雄一个简短条目：id、名称、定位、头像。约 60 KB |
| [`v1/champions/{id}.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champions/103.json) | 单个英雄的全部内容：皮肤、技能、语音。`103` 是阿狸 |
| [`cdragon/champions/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/champions/zh_cn.json) | [整理好的文件](ability-numbers.md)：基础属性，以及每个技能的伤害、冷却时间和消耗 |

先读列表文件。它的 `id`、`name`、`alias`、`roles` 和头像与单个英雄的文件相同，所以做一个选英雄的界面，只要这一个请求就够了。

> [!IMPORTANT]
> 中文数据里的名称和英文是反过来的。`name` 是称号（九尾妖狐），列表里的 `description` 和单个英雄文件里的 `title` 才是名字（阿狸）。界面上通常应该显示后者。

## 哪些条目是英雄

16.24 的列表有 262 个条目，其中 173 个是大家熟悉的英雄。其余条目的名称和它们重复，所以要先过滤，再按名称查找。保留 id 大于 0 且小于 60000 的条目：

```js
const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/";
const summary = await (await fetch(base + "champion-summary.json")).json();
const champions = summary.filter((c) => c.id > 0 && c.id < 60000);

"https://raw.communitydragon.org/latest" + champions[0].squarePortraitPath; // 第一个英雄的头像
```

[`cdragon/champions/zh_cn.json`](ability-numbers.md) 里只有这 173 个，而且 `name` 就是阿狸。

- id `-1` 是名为“无”的占位条目，它的[图标](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/-1.png)适合用来表示空的禁用位。
- 从 60001 开始的 id 是“经典召唤师峡谷”模式（内部代号 `jade`）的英雄。它们和普通英雄同名，id 是普通英雄的 id 加 60000：`60103` 也是阿狸。

## champion-summary.json

<!-- check v1/champion-summary.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 英雄 id，Riot API 里叫 `championId` |
| `name` | string | 显示名称，有翻译。中文里是称号 |
| `description` | string | 英文里是称号，中文里是英雄的名字 |
| `alias` | string | 内部名称，所有语言都一样。孙悟空是 `MonkeyKing` |
| `contentId` | string | 拳头的内部 id |
| `squarePortraitPath` | string | 方形头像的[资源路径](../getting-started/asset-paths.md)，在前面加上 `https://raw.communitydragon.org/latest` 就是图片 |
| `roles` | string[] | 一到两个定位：`assassin` 刺客、`fighter` 战士、`mage` 法师、`marksman` 射手、`support` 辅助、`tank` 坦克 |

### 用 id、名称还是别名

请用 `id` 作为键。`name` 随语言变化；`alias` 和英文名也不总是一致：孙悟空（Wukong）是 `MonkeyKing`，努努和威朗普是 `Nunu`，烈娜塔 · 戈拉斯克是 `Renata`。访问 [`game/data/characters/monkeyking/`](https://raw.communitydragon.cn/latest/game/data/characters/monkeyking/) 这类文件夹时，需要用小写的别名。

## champions/{id}.json

<!-- check v1/champions/103.json . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 和列表里相同 |
| `contentId`, `name`, `alias`, `squarePortraitPath` | string | 和列表里相同 |
| `roles` | string[] | 和列表里相同 |
| `title` | string | 和列表里的 `description` 相同，中文里是英雄的名字 |
| `shortBio` | string | 简短的背景故事，有翻译 |
| `tacticalInfo` | object | `damageType`（`kMagic` 魔法、`kPhysical` 物理、`kMixed` 混合）、`attackType`（`ranged` 远程或 `melee` 近战）、`difficulty` 难度 1 到 3、`style` |
| `playstyleInfo` | object | 0 到 3 的评分：`damage` 伤害、`durability` 坚韧、`crowdControl` 控制、`mobility` 机动、`utility` 功能 |
| `championTagInfo` | object | `championTagPrimary` 和 `championTagSecondary`，例如“持续伤害”和“自我治疗” |
| `stingerSfxPath` | string | 选用时的音效 |
| `chooseVoPath` | string | 选用时的语音 |
| `banVoPath` | string | 禁用时的语音 |
| `skins` | object[] | 所有皮肤，默认皮肤在最前，见[皮肤和炫彩](skins.md) |
| `passive` | object | 被动技能 |
| `spells` | object[] | Q、W、E、R |
| `isVisibleInClient` | boolean | 全部是 `true`，不能用来过滤 |
| `recommendedItemDefaults` | array | 全部为空 |

彗（910）多一个字段 `spellbookOverride`：三个列表，分别是他的 Q、W、E 里面的技能。id 从 60001 开始的文件有 `relatedPrimeItemId`，也就是对应普通英雄的 id。

## 技能

这个文件里没有伤害数值和加成。[带数值的技能描述](ability-numbers.md)里有同样的文本，数值都已经填好，冷却时间和消耗也只列出实际有的等级。

`spells` 里的每个条目有下面这些字段。`passive` 只有名称、描述和三个路径。

<!-- check v1/champions/103.json spells[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `spellKey` | string | `q`、`w`、`e` 或 `r` |
| `name` | string | 有翻译 |
| `description` | string | 不带数值的简短说明 |
| `dynamicDescription` | string | 技能描述，数值的位置是 `@占位符@` |
| `abilityIconPath` | string | 图标的[资源路径](../getting-started/asset-paths.md) |
| `abilityVideoPath`, `abilityVideoImagePath` | string | 演示视频和它的封面，见下文 |
| `cooldownCoefficients` | number[] | 每级的冷却时间，总是六个数 |
| `costCoefficients` | number[] | 每级的消耗，总是六个数 |
| `range` | number[] | 客户端显示的每级距离。技能文件中的[施法距离和显示距离](ability-numbers.md#瞄准和移动)可能不同 |
| `cost`, `cooldown` | string | 文本模板，不是数字 |
| `coefficients`, `effectAmounts`, `ammo` | object | 旧的数值字段，大多是 0 |
| `maxLevel` | number | 总是 0 |

普通技能有五级，大多数终极技能有三级，所以六个数里最后几个可以忽略。

演示视频不在 raw 上。在 `abilityVideoPath` 前面加上 `https://d28xe8vt774jo5.cloudfront.net/` 就能打开：[阿狸的 Q](https://d28xe8vt774jo5.cloudfront.net/champion-abilities/0103/ability_0103_Q1.webm)。这是拳头自己的服务器。

## 不读 JSON 也能用的图片和声音

| 内容 | 地址 |
| --- | --- |
| 方形头像 | [`global/default/v1/champion-icons/{id}.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/103.png) |
| 选用时的中文语音 | [`global/zh_cn/v1/champion-choose-vo/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champion-choose-vo/103.ogg) |
| 禁用时的中文语音 | [`global/zh_cn/v1/champion-ban-vo/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champion-ban-vo/103.ogg) |
| 其他语言的语音 | 在[短链接](../cdn.md#选英雄时的声音)后面加上 `lang`：[选用阿狸的韩语语音](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/choose?lang=ko_kr)、[禁用阿狸的葡萄牙语语音](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/ban?lang=pt_br) |
| 选用时的音效 | [`global/default/v1/champion-sfx-audios/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-sfx-audios/103.ogg) |
| 带站立动画的 3D 模型 | [`cdragon/models/{皮肤 id}.glb`](models.md)，也可以用名称：[`champion/ahri/model`](https://cdn.communitydragon.org/latest/champion/ahri/model) |

> [!NOTE]
> 原画已经不在 `v1/champion-splashes/` 里了。旧教程还在用这个地址，raw 也会[从新位置找到图片](../getting-started/hosts.md#raw)，但现在每个英雄的文件夹里只剩一个 `metadata.json`。新代码请从 `skins[]` 里读取路径，或者用 [cdn 短链接](../cdn.md)。
