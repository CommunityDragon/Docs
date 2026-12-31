---
title: 带数值的装备、符文和强化符文
description: 每件装备、每个符文和强化符文的完整说明、属性数值和所在模式，共 28 种语言。
order: 2.6
---

# 带数值的装备、符文和强化符文

和[带数值的技能描述](ability-numbers.md)一样，只是换成其他有说明文字的内容：

```text
施放技能后，你的下一次普通攻击会造成200% 基础攻击力额外物理伤害攻击特效。
```

| 文件 | 内容 |
| --- | --- |
| [`cdragon/items/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/items/zh_cn.json) | `{ "items": [ … ] }`：所有模式的全部装备 |
| [`cdragon/runes/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/runes/zh_cn.json) | `{ "runes": [ … ] }`：符文和属性碎片 |
| [`cdragon/augments/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/augments/zh_cn.json) | `{ "augments": [ … ] }`：斗魂竞技场和海克斯大乱斗的强化符文 |

11.1 以来的每个版本和 `pbe` 都有这些文件。[语言](../getting-started/locales.md)的写法和其他地方一样，英语是 `en_us`。explore 上的[英雄与装备](https://explore.communitydragon.cn/lol/latest/?view=numbers&show=items)可以直接查看这些内容。只想按名称查找，有一个[更小的文件](names.md)。

在 TypeScript 里，它们是 `LeagueItemsFile`、`LeagueRunesFile` 和 `LeagueAugmentsFile`。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

```js
const base = "https://raw.communitydragon.org/latest/";
const { items } = await (await fetch(base + "cdragon/items/zh_cn.json")).json();

const rift = items.filter((item) => item.playedIn.includes("CLASSIC") && item.inStore);
const trinity = items.find((item) => item.id === 3078);

trinity.stats;       // { abilityHaste: 15, attackDamage: 36, attackSpeed: 0.3, health: 333 }
trinity.description; // 带数值的说明
```

`inStore` 表示商店里有这件装备，不代表有金币就能买。例如“星界据守”的 `price` 为 0，由 `from` 里的“异世珍藏”（3867）合成，而商店不出售“异世珍藏”：它是由“云游图鉴”在对局中升级而来的。另外四件辅助装备也是这样。

只需要其中一个时，可以用[短链接](../cdn.md)：[`/latest/item/3078/numbers`](https://cdn.communitydragon.org/latest/item/3078/numbers?lang=zh_cn)，符文和强化符文同样可以写成 `perk/{id}` 和 `augment/{id}`。id 和名称都可以用，语言用 `?lang=zh_cn` 指定。

## 文本和数值

装备、符文和强化符文都有这些字段：

| 字段 | 含义 |
| --- | --- |
| `description` | 带数值的说明。只提供属性的装备为空 |
| `summary` | 不带数值的简短说明 |
| `details` | 按住 Shift 时游戏多显示的内容，只有装备才有 |
| `markup` | 保留游戏标签的 `description`，可以用来上色；[每个数值](ability-numbers.md#描述里的数值)外面也有一个标签 |
| `values`、`formulas` | 说明背后的数值，和[技能](ability-numbers.md#公式)一样 |
| `modes` | 某个模式里的不同之处：有变化的 `values` 和 `formulas`，说明不同时还有 `description` 和 `markup` |
| `live` | 只有游戏运行时才知道的占位符，仍然以 `@f1@` 的形式留在说明里 |

很多装备对远程英雄的效果较弱，说明里两个数值都有：`造成40% 攻击力（远程：20% 攻击力）物理伤害`。

## 模式的名称

装备、强化符文和[英雄](ability-numbers.md)文件开头的 `words` 列出 `playedIn` 和 `modes` 里各个模式在客户端里的名称，语言和文件相同：

```js
const { items, words } = await (await fetch(base + "cdragon/items/zh_cn.json")).json();
words.find(({ kind, id }) => kind === "mode" && id === "CHERRY").name; // "斗魂竞技场"
```

<!-- check cdragon/items/zh_cn.json words[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | 词语的种类：`mode`（模式） |
| `id` | string | 列表里的写法，例如 `CHERRY` |
| `name` | string | 有翻译。客户端没有给出名称，或者直接使用另一个模式的名称时为空，例如 `KIWI` 显示为极地大乱斗 |

顺序和客户端的地图相同，限时模式排在其他模式之后。旧版本的文件里可能还没有 `words`。

## 装备

<!-- check cdragon/items/zh_cn.json items[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 和 [`v1/items.json`](items.md)、对局数据里相同 |
| `name` | string | 有翻译 |
| `icon` | string | 图标在版本文件夹里的路径 |
| `summary` | string, optional | 有翻译 |
| `price` | number | 最后一步的价格 |
| `priceTotal` | number | 总价 |
| `sell` | number, optional | 卖出时返还的金币。商店不回收的装备没有这一项 |
| `limits` | object[], optional | 不能同时拥有的装备，见[下文](#不能同时拥有的装备) |
| `tier` | string, optional | `starter`、`basic`、`epic`、`legendary`、`mythic`、`prismatic` 或 `anvil` |
| `boots`, `consumable`, `trinket` | boolean, optional | 只有为 `true` 时才会出现 |
| `requires` | string, optional | 唯一能购买它的英雄，用内部名称表示 |
| `from` | number[] | 合成所需装备的 id |
| `to` | number[] | 可以合成的装备的 id |
| `categories` | string[] | `Health`、`SpellDamage`、`Boots` 等 |
| `inStore` | boolean | 至少在一个模式里可以购买 |
| `playedIn` | string[] | 有这件装备的模式：`CLASSIC`（召唤师峡谷）、`SWIFTPLAY`、`ARAM`（极地大乱斗）、`CHERRY`（斗魂竞技场）、`KIWI`（海克斯大乱斗）、`JADE`（经典召唤师峡谷）和[其他模式](queues-and-maps.md#内部代号)。只存在于文件里、不在任何模式中的装备为空 |
| `stats` | object | 装备提供的属性，见下文 |
| `description` | string | 见[上文](#文本和数值)，下面几个也是 |
| `details`, `markup` | string, optional | |
| `live` | string[], optional | |
| `values`, `formulas`, `modes` | object, optional | |

`stats` 里只有装备提供的属性：

<!-- check cdragon/items/zh_cn.json items[].stats -->

| 属性 | 说明 |
| --- | --- |
| `health`, `mana`, `attackDamage`, `abilityPower`, `armor`, `magicResist`, `abilityHaste`, `lethality`, `magicPenetration`, `armorPenetration`, `moveSpeed`, `attackRange` | 生命值、法力值、攻击力、法术强度、护甲、魔法抗性、技能急速、穿甲、法术穿透、护甲穿透、移动速度、攻击距离，和游戏里显示的一样 |
| `attackSpeed`, `critChance`, `critDamage`, `lifeSteal`, `omnivamp`, `tenacity`, `slowResist`, `healAndShieldPower` | 攻击速度、暴击几率、暴击伤害、生命偷取、全能吸血、韧性、减速抗性、治疗和护盾强度。`0.3` 就是 30% |
| `moveSpeedPercent`, `armorPenetrationPercent`, `magicPenetrationPercent` | 百分比的移动速度、护甲穿透和法术穿透，`0.3` 就是 30%。固定数值的属性名称里没有 `Percent` |
| `totalAttackSpeedPercent` | `0.15` 让所有来源的攻击速度总共提高 15% |
| `baseHealthRegenPercent`, `baseManaRegenPercent` | 基础生命和法力回复的百分比，`1` 是 100% |
| `healthRegen`, `manaRegen` | **每秒**回复 |
| `cooldown` | 只有少数内部条目才有 |

### 不能同时拥有的装备

一件装备可以属于一个或多个组，玩家只能拥有同组中有限的几件。三相之力和巫妖之祸都在 `Spellblade` 组里，`most` 为 `1`：有了其中一件，就不能再买另一件。

<!-- check cdragon/items/en_us.json items[].limits[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `group` | string | 该组在游戏文件中的名称，同组的装备都一样 |
| `most` | number | 同一个物品栏里最多能有该组的几件装备 |

传说装备大多自成一组（`Item3157`），所以谁也不能拥有两件。

## 符文

<!-- check cdragon/runes/zh_cn.json runes[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 和 [`v1/perks.json`](runes.md)、对局数据里相同 |
| `name` | string | 有翻译 |
| `icon` | string | 图标在版本文件夹里的路径 |
| `tree` | number, optional | 所在符文系的 id |
| `treeName` | string, optional | 有翻译 |
| `row` | string, optional | `keystone`（基石符文）、`1`、`2`、`3`，属性碎片是 `shard`。没有这个字段的是旧符文和内部条目 |
| `summary` | string, optional | 有翻译 |
| `description` | string | 见[上文](#文本和数值)，下面几个也是 |
| `markup` | string, optional | |
| `live` | string[], optional | |
| `values`, `formulas`, `modes` | object, optional | |

## 强化符文

<!-- check cdragon/augments/zh_cn.json augments[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 对局数据里的值 |
| `alias` | string | 内部名称，所有语言都一样 |
| `name` | string | 有翻译 |
| `rarity` | string | `silver` 白银、`gold` 黄金、`prismatic` 棱彩或 `eventchoice` 事件选项 |
| `icon`, `iconLarge` | string | 图标的路径。图案是透明背景上的白色 |
| `tags` | string[] | `damage`、`utility`、`resilience`、`speed` 等 |
| `playedIn` | string[] | `CHERRY`（斗魂竞技场）、`KIWI`（海克斯大乱斗）、`KIWI_JADE`（使用经典召唤师峡谷装备的海克斯大乱斗） |
| `levels` | number | 一共有几级，从 1 开始 |
| `summary` | string, optional | 有翻译 |
| `description` | string | 见[上文](#文本和数值)，下面几个也是 |
| `markup` | string, optional | |
| `live` | string[], optional | |
| `values`, `formulas`, `modes` | object, optional | |

有多个等级的强化符文，每一级都有一个数：“台风”的弹体造成 `20/50%伤害`。Riot 关闭的强化符文不在文件里。最早的强化符文随 13.14 的斗魂竞技场一起出现，在那之前列表是空的。

海克斯大乱斗的一些强化符文会改变英雄的某个技能。具体是哪个由游戏决定，所以说明里写的是 `@SpellName@`。
