---
title: 带数值的技能描述
description: 一个文件包含所有英雄，技能描述里已经填好真实数值，共 28 种语言。
order: 2.5
---

# 带数值的技能描述

客户端的描述里，数值的位置是占位符。这些文件里已经填好了数值：

```text
阿狸投出然后收回她的宝珠，在放出时会沿途对敌人造成35/60/85/110/135 (+50% 法术强度)魔法伤害 …
```

CommunityDragon 根据游戏文件生成它们，包括 2021 年 1 月的 11.1 以来的每个版本和 `pbe`，每次导出之后几分钟更新。[装备、符文和强化符文](item-numbers.md)也有同样的文件。

> [!TIP]
> 只是想查数值的话，打开 explore 上的[英雄与装备](https://explore.communitydragon.cn/lol/latest/?view=numbers)：选好英雄、等级和装备，每个描述都会算出实际的数值。再选一个旧版本，就能看到[此后有哪些变化](https://explore.communitydragon.cn/lol/latest/?view=numbers&champion=ahri&since=14.1)。它用的就是这些文件。

| 文件 | 内容 |
| --- | --- |
| [`cdragon/champions/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/champions/zh_cn.json) | 一个文件包含所有英雄，约 3 MB：`{ "champions": [ … ] }` |
| [`cdragon/champions/{语言}/{alias}.json`](https://raw.communitydragon.org/latest/cdragon/champions/zh_cn/ahri.json) | 单个英雄，约 10 KB。alias 用小写。也可以在 cdn 上按 id 或名称获取：[`champion/ahri/numbers`](https://cdn.communitydragon.org/latest/champion/ahri/numbers?lang=zh_cn) |
| [`cdragon/champions/summary/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/champions/summary/zh_cn.json) | 全部英雄，不含技能和各种普攻的明细，约 160 KB：名称、分路、定位和基础属性 |

[语言](../getting-started/locales.md)的写法和其他地方一样，只有英语在这里是 `en_us`，不是 `default`。“经典召唤师峡谷”模式的英雄有单独的文件（`jade_ahri.json`），不在包含所有英雄的文件里。

在 TypeScript 里，这两种文件是 `LeagueChampionsFile` 和 `LeagueChampion`。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://raw.communitydragon.org/latest/";
const ahri = await (await fetch(base + "cdragon/champions/zh_cn/ahri.json")).json();

ahri.abilities[1].description; // 带数值的描述
ahri.abilities[1].cooldown;    // [7]
base + ahri.abilities[1].icon; // 图标
```

把 `latest` 换成版本号，就是当时的数值：`14.1/cdragon/champions/zh_cn/ahri.json`。每个版本的字段都一样，属性用的是现在的名称。

## 英雄

<!-- check cdragon/champions/zh_cn.json champions[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 英雄 id，和[客户端文件](champions.md)里相同 |
| `alias` | string | 内部名称。孙悟空是 `MonkeyKing` |
| `name` | string | 英雄的名字，有翻译 |
| `title` | string | 称号，有翻译 |
| `roles` | string[] | 和客户端文件里相同 |
| `icon` | string | 方形头像在版本文件夹里的路径 |
| `resource` | string, optional | 主资源条的名称，如克烈的“勇气”。已翻译。资源条隐藏或名称不明时省略。技能消耗见 `costText` |
| `stats` | object | 基础属性，见下文 |
| `abilities` | object[] | 总是五个：被动、Q、W、E、R |
| `positions` | object[], optional | 英雄常去的分路，最常见的排在最前，见[下文](#分路) |
| `attackType` | string, optional | `melee`（近战）或 `ranged`（远程） |
| `damageType` | string, optional | `physical`、`magic` 或 `mixed` |
| `difficulty` | number, optional | `1` 到 `3`，与客户端一致 |
| `strengths` | object, optional | 英雄擅长什么，见下一张表 |
| `style` | number, optional | `1` 到 `10`：`1` 靠普通攻击，`10` 靠技能 |
| `attack` | object, optional | 远程英雄的普通攻击，见[下文](#施法时间和弹道) |
| `attacks` | object[], optional | 近战和远程英雄的[各种普通攻击](#各种普通攻击)。简表中省略 |
| `tags` | string[], optional | “机动”、“爆发”之类的标签。已翻译。从 `15.13` 开始 |
| `since` | string, optional | 英雄随哪个版本上线，例如 `7.23`。2017 年之前的英雄没有这一项 |

<!-- check cdragon/champions/zh_cn.json champions[].strengths -->

| 长处 | 类型 | 含义 |
| --- | --- | --- |
| `damage`, `durability`, `crowdControl`, `mobility`, `utility` | number, optional | 伤害、坚韧、控制、机动、功能，`1` 到 `3`，与客户端相同。没有标记的不出现 |

> [!NOTE]
> 客户端的中文数据把名字和称号写反了，这里已经纠正：`name` 是阿狸，`title` 是九尾妖狐。

## 分路

`positions` 来自客户端自己按分路给英雄分类的数据。

<!-- check cdragon/champions/en_us.json champions[].positions[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `position` | string | `TOP`、`JUNGLE`、`MIDDLE`、`BOTTOM` 或 `UTILITY`（辅助），与拳头的对局数据用词相同 |
| `share` | number, optional | 该分路的全部选择中，这个英雄占多少：`0.05` 表示每 20 次有 1 次 |

```js
const { champions } = await (await fetch(base + "cdragon/champions/summary/zh_cn.json")).json();

const mid = champions.filter(({ positions = [] }) =>
  positions.some(({ position }) => position === "MIDDLE"),
);
```

只有英雄经常出现在某条分路时，客户端才会列出它。每个版本都是当时的分路，新英雄可能有一个版本没有分路。

## 基础属性

`stats` 里是 1 级时的数值；每级增加的数值在同名加 `PerLevel` 的字段里。

<!-- check cdragon/champions/zh_cn.json champions[].stats -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `health`、`attackDamage`、`armor`、`magicResist`、`moveSpeed`、`attackRange` | number | 生命值、攻击力、护甲、魔法抗性、移动速度、攻击距离，和游戏里显示的一样 |
| `mana` | number, optional | 主资源条的初始长度，也适用于法力以外的资源 |
| `healthRegen` | number | **每秒**回复。游戏里显示的是每 5 秒 |
| `manaRegen` | number, optional | **每秒**回复。游戏里显示的是每 5 秒 |
| `attackSpeed` | number | 每秒攻击次数 |
| `attackSpeedRatio` | number | 额外攻击速度要乘以这个系数 |
| `critDamage` | number, optional | `2` 表示两倍伤害 |
| `healthPerLevel` | number | 每级增加多少。不随等级增长的属性没有这个字段 |
| `manaPerLevel`、`healthRegenPerLevel`、`manaRegenPerLevel`、`attackDamagePerLevel`、`armorPerLevel`、`magicResistPerLevel` | number, optional | 每级增加多少。不随等级增长的属性没有这个字段 |
| `attackSpeedPerLevel` | number, optional | 每级增加多少，单位是百分比 |
| `collisionRadius` | number, optional | 寻路时的碰撞半径，单位为码 |
| `gameplayRadius` | number, optional | 游戏单独指定的判定碰撞半径，单位为码。使用默认值时省略 |
| `selectionRadius` | number, optional | 可选取区域的半径，单位为码 |
| `selectionHeight` | number, optional | 可选取区域的高度，单位为码 |
| `acquisitionRange` | number, optional | 自动寻找目标的距离，单位为码 |

属性不是均匀增长的。`n` 级时的数值是 `基础 + 每级 × (n − 1) × (0.7025 + 0.0175 × (n − 1))`。

## 技能

<!-- check cdragon/champions/zh_cn.json champions[].abilities[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `slot` | string | `P`（被动）、`Q`、`W`、`E` 或 `R` |
| `spell` | string | 技能在 [bin 文件](../binfile.md)里的名称 |
| `name` | string | 有翻译 |
| `description` | string | 带数值的描述，有翻译 |
| `summary` | string, optional | 一两句不带数值的简介，有翻译 |
| `details` | string, optional | 按住 Shift 时游戏多显示的内容 |
| `markup` | string, optional | 保留游戏标签的 `description`，例如 `<magicDamage>`，可以用来上色；[每个数值](#描述里的数值)外面也有一个标签 |
| `icon` | string | 图标在版本文件夹里的路径 |
| `ranks` | number | 有几级，被动是 1 |
| `cooldown`、`cost` | number[], optional | 每级的冷却时间（秒）和消耗 |
| `range` | number[], optional | 优先用单独指定的显示距离，否则用施法距离。按等级列出，单位为码 |
| `castRange` | number[], optional | 技能记录中的施法距离，按等级列出，单位为码 |
| `displayRange` | number[], optional | 单独指定给玩家看的距离，按等级列出，单位为码。未指定时省略 |
| `queueThreshold` | number, optional | 冷却或封锁结束前可以提前按键排队的秒数，可以是零 |
| `targeting` | string, optional | [瞄准方式](#瞄准和移动)。`self`、`aroundSelf`、`target`、`location`、`area`、`direction`、`cone`、`targetOrLocation`、`clampedLocation`、`clampedArea`、`dragDirection`、`terrainLocation`、`terrainType`、`wallDetection` |
| `isChannel` | boolean, optional | 游戏给技能标了引导标签时为 `true` |
| `canMoveWhileChanneling` | boolean, optional | 引导时是否允许移动 |
| `canCancelChannel` | boolean, optional | 是否可以取消引导 |
| `canCancelWindup` | boolean, optional | 技能生效前能否取消施法前摇 |
| `costText` | string, optional | “55/65/75/85/95 法力” |
| `charges` | number[], optional | 每级最多储存几次 |
| `recharge` | number[], optional | 每级充能一次需要的秒数 |
| `castTime` | number, optional | 施法时间，单位是秒。`0` 表示立即释放。被动技能，以及随攻击速度变化的技能没有这一项 |
| `channel` | number[], optional | 每级最多引导或蓄力几秒 |
| `missiles` | object[], optional | 技能射出的弹道，见[下文](#施法时间和弹道) |
| `levelUp` | object[], optional | 升级技能时游戏列出的内容：`name`（“伤害”）和 `text`（“35/60/85/110/135”） |
| `values` | object, optional | 技能所有带名称的数值，按等级 |
| `formulas` | object, optional | 描述背后的计算公式，见下文 |
| `modes` | object, optional | 各个模式里的不同之处：`ARAM`（极地大乱斗）、`CHERRY`（斗魂竞技场）、`KIWI`（海克斯大乱斗）、`SWIFTPLAY`、`URF`。每个模式只列出有变化的 `values` 和 `formulas`，描述不同时还有 `description` 和 `markup` |
| `shapes` | object[], optional | 同一个按键的另一种形态：奈德丽变成美洲狮后的技能，彗的九个技能 |
| `live` | string[], optional | 只有游戏运行时才知道的占位符，例如当前层数。它们仍然以 `@f1@` 的形式留在描述里 |

**列表里只有一个数时，表示每一级都是这个数。** 可以这样读取：

```js
const at = (values, rank) => values[Math.min(rank, values.length) - 1];
at(ahri.abilities[1].cost, 3);     // 75
at(ahri.abilities[1].cooldown, 3); // 7
```

## 瞄准和移动

在 16.24，伊泽瑞尔的 Q 有 `castRange: [1200]` 和 `displayRange: [1150]`，原来的 `range` 仍然取显示值 1150。`queueThreshold` 是 0.05 秒。这些都是技能文件里的设置，两个距离都不能直接当作实际命中距离。

有些技能带 `Trait_ChannelSpell` 引导标签，有些有 `channel` 引导时长，两者可以单独出现。移动标记只说明引导期间能否移动。取消标记说明哪个阶段可以取消。能否边走边开始施法、下达移动指令会不会打断技能，单靠这些标记无法判断。缺少标记表示记录里没有说明。

| `targeting` | 瞄准方式 |
| --- | --- |
| `self` | 自身 |
| `aroundSelf` | 以自身为中心的区域 |
| `target` | 指定单位 |
| `location` | 指定位置 |
| `area` | 以指定位置为中心的区域 |
| `direction` | 从自身出发的方向 |
| `cone` | 朝指定方向的锥形区域 |
| `targetOrLocation` | 单位或位置 |
| `clampedLocation` | 限制在施法距离内的位置 |
| `clampedArea` | 中心限制在施法距离内的区域 |
| `dragDirection` | 拖动指定起点和方向 |
| `terrainLocation` | 地形上的位置 |
| `terrainType` | 地形类型 |
| `wallDetection` | 瞄准时检测墙体 |

## 施法时间和弹道

阿狸的魅惑妖术需要四分之一秒施法，然后以每秒 1550 码的速度飞行：

```json
"castTime": 0.25,
"missiles": [
  { "spell": "AhriEMissile", "speed": 1550, "width": 60, "castRange": [1000] }
]
```

射出多个弹道的技能会全部列出。她的欺诈宝珠飞出去是一个弹道，飞回来是另一个。

魅惑妖术的半宽为 60 码，两侧边缘相距 120 码。弹道自身的施法距离是 1000 码，技能显示的是 975 码。

<!-- check cdragon/champions/zh_cn.json champions[].abilities[].missiles[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `spell` | string | 弹道在 [bin 文件](../binfile.md)里的名称 |
| `speed` | number, optional | 每秒飞行多少码。会加速或减速时，是起始速度 |
| `minSpeed`, `maxSpeed` | number, optional | 最慢和最快的速度 |
| `acceleration` | number, optional | 速度每秒变化多少，小于零表示减速 |
| `travelTime` | number, optional | 代替速度：不管远近，总是飞行这么多秒 |
| `width` | number, optional | 弹道半宽，从中心线到一侧边缘的距离，单位为码。乘以 2 得到完整宽度 |
| `castRange` | number[], optional | 弹道自身的施法距离，按技能等级列出，单位为码 |
| `movement` | string, optional | 不是匀速直线飞行时的方式：`accelerating`（加速）、`slowing`（减速）、`time`（时间固定）、`curve`（曲线）、`circle`（环绕）、`wall`（沿着墙）、`guided`（跟随鼠标）、`physics`（物理）或 `variable`（不固定） |

`attack` 是远程英雄普通攻击的同类数据，按基础攻击速度计算：

<!-- check cdragon/champions/zh_cn.json champions[].attack -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `castTime` | number, optional | 攻击出手前的秒数，攻击速度越高越短 |
| `missileSpeed` | number, optional | 普攻弹道每秒飞行的码数。立即命中时省略。仅凭技能记录里的速度无法确定普攻有弹道 |

**缺少某个字段表示文件里没有写，不代表它是零。** 这些数值来自拳头的文件，游戏运行时可能会改变其中一些：金克丝的火箭会越飞越快，她的震荡电磁波的施法时间会随攻击速度变短。

## 各种普通攻击

在 16.24，格雷福斯的 `GravesBasicAttack` 每秒飞行 3000 码，`GravesBasicAttackSpread` 每秒飞行 3800 码。`attack` 仍然取 3000。斯莫德的普通攻击有两个速度，`spellSpeed` 为 1800，`missileSpeed` 为 1600。两者都来自游戏文件。即使是近战攻击，技能记录里也可能有速度。

列表依次列出英雄记录里的普通攻击、暴击和额外攻击，还包括名称中标明普通攻击或暴击的额外技能。不同攻击可以用同一个技能，但用时不同。

<!-- check cdragon/champions/zh_cn.json champions[].attacks[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `basic` 普通攻击、`critical` 暴击或 `extra` 额外攻击 |
| `spell` | string, optional | 记录里给出的技能名，或按普通攻击命名规则找到的技能名 |
| `probability` | number, optional | 该攻击记录给出的概率，`0.5` 表示 50%。与暴击几率分开计算 |
| `castTime` | number, optional | 记录中的攻击前摇秒数，还没有按攻击速度调整 |
| `totalTime` | number, optional | 记录中整次攻击的秒数 |
| `spellSpeed` | number, optional | 技能自身的 `missileSpeed`，单位为码/秒 |
| `missileSpeed` | number, optional | 弹道移动记录中的初始速度，单位为码/秒 |

## 公式

想自己计算时，请用 `formulas`，不要解析描述。每个公式是几个部分的和：

```json
"TotalDamage": {
  "text": "35/60/85/110/135 (+50% 法术强度)",
  "parts": [
    { "values": [35, 60, 85, 110, 135] },
    { "by": "ap", "text": "50% 法术强度", "values": [0.5] }
  ]
}
```

每个部分是一个数，乘以 `by` 里的属性。阿狸的 Q 在 5 级、有 200 法术强度时是 135 + 0.5 × 200 = 235。

<!-- check cdragon/champions/zh_cn.json champions[].abilities[].formulas{} -->

| 公式的字段 | 类型 | 含义 |
| --- | --- | --- |
| `text` | string | 结果在描述里的写法，有翻译 |
| `parts` | object[] | 要相加的各个部分，见下一个表格。结果总是 0 时为空 |
| `percent` | boolean, optional | `true` 表示游戏把结果显示成百分比：0.25 就是 25% |

<!-- check cdragon/champions/zh_cn.json champions[].abilities[].formulas{}.parts[] -->

| 每个部分的字段 | 类型 | 含义 |
| --- | --- | --- |
| `values` | number[], optional | 技能每级的数 |
| `levels` | number[], optional | 随英雄等级增长时代替 `values`：18 个数，对应 1 到 18 级 |
| `ranksAndLevels` | number[][], optional | 两者都有时代替 `values`：技能每级一个列表，各有 18 个数 |
| `by` | string, optional | 这个数要乘以什么。没有时直接相加 |
| `text` | string, optional | 这一部分在描述的括号里的写法，有翻译。只有带 `by` 的部分才有 |

`by` 可能是：`ap` 法术强度、`ad` 攻击力、`health` 最大生命值、`mana` 最大法力值、`armor` 护甲、`magic resist` 魔法抗性、`attack speed` 攻击速度、`move speed` 移动速度、`crit chance` 暴击几率、`crit damage` 暴击伤害、`lethality` 穿甲、`magic penetration` 法术穿透、`ability haste` 技能急速、`life steal` 生命偷取、`current health` 当前生命值、`missing health` 已损失生命值，以及少数罕见的属性。

- `bonus ad` 和 `base ad` 只算额外或基础的部分。没有这样的词时算全部。
- `target's health` 是被击中目标的生命值。
- `crit chance`、`crit damage`、`attack speed` 和 `life steal` 以 1 表示 100%。`crit damage` 就是英雄的 `critDamage`，大多数是 2。
- `stacks` 是技能自身效果的层数。
- `?` 表示我们暂时还读不懂的部分，只会在游戏刚加入一种新算法的那天出现。文本里相应的位置也是 `?`。
- `ad*crit chance` 表示两者相乘。

## 描述里的数值

在 `markup` 里，每个数值外面都有一个标签，说明它的来源。这样就可以把某套出装的实际伤害填进描述，任何语言都可以：

```html
造成<magicDamage><number of="TotalDamage">35/60/85/110/135 (+50% 法术强度)</number>魔法伤害</magicDamage>
```

| 属性 | 含义 |
| --- | --- |
| `of` | `formulas` 里的名称；没有这个公式时，是 `values` 里的名称。`CaitlynW:HeadShotBonusDamage` 属于另一个技能，它以完整的名称放在 `formulas` 里 |
| `times` | 游戏显示之前把结果乘以多少，百分比大多是 100 |
| `unit` | 数值后面的单位：`%` |

下面的代码填入某个等级的伤害，适用于只需要属性的公式：

```js
const Q = ahri.abilities[1];
const stats = { ap: 200, "bonus ad": 0 };
const rank = 5;

const worked = (formula) =>
  formula.parts.reduce((sum, part) => sum + at(part.values, rank) * (part.by ? stats[part.by] : 1), 0);

Q.markup.replace(/<number of="([^"]+)"[^>]*>([^<]*)<\/number>/g, (tag, name, text) =>
  name in (Q.formulas ?? {}) ? Math.round(worked(Q.formulas[name])) : text);
// 描述里的 35/60/85/110/135 (+50% 法术强度) 变成 235
```

## 数值的来源

数值是按[技能描述](tooltips.md)一页的方法，从英雄的 bin 文件里算出来的。需要 11.1 之前的版本，或者这些文件里没有的内容时，请看那一页。“强化后”这类条件只写在描述里，公式里没有。

如果发现数值有误，请在 [KOOK 频道](https://www.kookapp.cn/app/invite/q4dute)里告诉我们。
