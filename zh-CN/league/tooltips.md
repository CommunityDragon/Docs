---
title: 技能描述
description: 怎样把技能描述里的占位符换成游戏文件中的真实数值。
order: 10
---

# 技能描述

整理好的文件里，每个技能的描述都已经填好数值，公式也都算好了：

```js
const akali = await (await fetch("https://raw.communitydragon.org/16.24/cdragon/champions/zh_cn/akali.json")).json();
const q = akali.abilities[1];

q.formulas.Damage.text;            // "45/70/95/120/145 (+65% 攻击力) (+60% 法术强度)"
q.formulas.Damage.parts[2].values; // [0.6]，也就是 60% 法术强度
q.modes.ARAM.formulas.Damage.text; // "45/70/95/120/145 (+65% 攻击力) (+70% 法术强度)"
```

| 不用再读 | [技能](ability-numbers.md)以及[装备、符文和强化符文](item-numbers.md)的文件里直接有 |
| --- | --- |
| `mSpellCalculations`、`mItemCalculations` | `formulas` |
| `DataValues`、`mDataValues` | `values`，第一个数就是 1 级 |
| `mana`、`manaValues`、`cooldownTime`、`Cooldown` | `cost`、`cooldown` |
| `DataValuesModeOverride` | `modes` |
| `mFlatHPPoolMod` 等装备属性 | `stats` |
| 带 `@占位符@` 的 `dynamicDescription` | `description`。里面剩下的占位符（例如 `@f1@`）只有在对局中才有数值，都列在 `live` 里 |

11.1 之前的版本、召唤师技能，或者想自己计算时，再看下面的内容。

## 文本和数值在哪里

在 [`v1/champions/266.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champions/266.json) 里，亚托克斯 Q 技能的描述是：

```text
亚托克斯猛砸他的巨剑，造成<physicalDamage>@QDamage@物理伤害</physicalDamage>。…
```

`@QDamage@` 的数值不在这个文件里，而在英雄的 [bin 文件](../binfile.md)里：

| 内容 | 位置 |
| --- | --- |
| 带占位符的文本 | `v1/champions/{id}.json` 的 `spells[].dynamicDescription`，或者[文本表](#文本表) |
| 每级的数值 | 英雄 bin 文件的 `mSpell.DataValues` |
| 公式 | 同一处的 `mSpell.mSpellCalculations` |

bin 文件的地址是 [`game/data/characters/aatrox/aatrox.bin.json`](https://raw.communitydragon.org/latest/game/data/characters/aatrox/aatrox.bin.json)：英雄的 `alias` 转成小写，写两遍。在文件里：

1. `Characters/Aatrox/CharacterRecords/Root` 里有 `spellNames`，例如 `AatroxQAbility/AatroxQ`。
2. 在前面加上 `Characters/Aatrox/Spells/`，就是这个技能的键。比较键时忽略大小写。
3. 数值在这个条目的 `mSpell` 里。

`spellNames` 不一定按 Q、W、E、R 排列。需要确定时，请比较名称。

## 每级的数值

```json
{ "name": "QBaseDamage", "values": [-5, 10, 25, 40, 55, 70, 85] }
```

每个列表有七个数，**下标 1 对应 1 级**。下标 0 和超过最高等级的数不会用到。亚托克斯的 Q 在 1 级造成 10 点伤害，5 级造成 70 点。

加成用小数保存，而且带有精度误差：`0.6000000238418579` 就是 60%。显示之前请四舍五入。

消耗和冷却时间就在这些列表旁边，较新的文件里各有两份，而且两份可能不一样：16.24 里辛德拉的 E，`mana` 是 50，`manaValues` 是 60；`cooldownTime` 是 15，`Cooldown` 从 17 开始。请使用 `manaValues` 和 `Cooldown`：客户端显示的就是它们，[整理好的文件](https://raw.communitydragon.org/16.24/cdragon/champions/zh_cn/syndra.json)也是如此，`cost` 是 60。在 `mana` 和 `manaValues` 里，下标 0 就是 1 级。

## 公式

`@QDamage@` 是一个由两部分组成的公式：

```json
"QDamage": {
  "mFormulaParts": [
    { "mDataValue": "QBaseDamage", "__type": "NamedDataValueCalculationPart" },
    { "mStat": 2, "mDataValue": "QTotalADRatio", "__type": "StatByNamedDataValueCalculationPart" }
  ],
  "__type": "GameCalculation"
}
```

意思是：`QBaseDamage` 加上 `QTotalADRatio` 乘以攻击力。各部分相加；如果有 `mMultiplier`，再把总和乘以它。

| 公式类型 | 含义 |
| --- | --- |
| `GameCalculation` | `mFormulaParts` 的总和，乘以 `mMultiplier` |
| `GameCalculationModified` | `mModifiedGameCalculation` 指定的另一个公式，乘以 `mMultiplier` |
| `GameCalculationConditional` | 两个公式中的一个，使用 `mDefaultGameCalculation` 即可 |

| 组成部分（`…CalculationPart`） | 值 |
| --- | --- |
| `Number` | `mNumber` |
| `NamedDataValue` | 名称为 `mDataValue` 的数值，取当前等级 |
| `StatByNamedDataValue` | 上面的数值乘以一项属性 |
| `StatByCoefficient` | `mCoefficient` 乘以一项属性 |
| `ByCharLevelInterpolation` | 从英雄 1 级的 `mStartValue` 到 18 级的 `mEndValue` |
| `ByCharLevelBreakpoints` | `mLevel1Value`，在 `mBreakpoints` 列出的等级增加 |
| `SumOfSubParts`、`ProductOfSubParts` | 其他部分相加或相乘 |

文件里没有写明属性的名称。下表是根据搭配使用的数值名称推断出来的：

| `mStat` | 属性 |
| --- | --- |
| 没有或 0 | 法术强度 |
| 1 | 护甲 |
| 2 | 攻击力 |
| 4 | 攻击速度 |
| 6 | 魔法抗性 |
| 7 | 移动速度 |
| 8 | 暴击几率 |
| 12 | 生命值 |

`mStatFormula: 2` 表示只计算额外部分，例如额外攻击力。

## 可以运行的例子

```js
const GAME = "https://raw.communitydragon.org/latest/game/";
const read = async (path) => (await fetch(GAME + path)).json();

function part(spell, p, at) {
  const data = () => spell.DataValues.find((v) => v.name === p.mDataValue)?.values[at.rank] ?? NaN;
  const stat = () => at.stats[`${p.mStat ?? 0}:${p.mStatFormula ?? 0}`] ?? 0;
  switch (p.__type) {
    case "NumberCalculationPart": return p.mNumber;
    case "NamedDataValueCalculationPart": return data();
    case "StatByNamedDataValueCalculationPart": return data() * stat();
    case "StatByCoefficientCalculationPart": return p.mCoefficient * stat();
    case "SumOfSubPartsCalculationPart": return p.mSubparts.reduce((sum, q) => sum + part(spell, q, at), 0);
    case "ProductOfSubPartsCalculationPart": return part(spell, p.mPart1, at) * part(spell, p.mPart2, at);
    default: return NaN; // 这个例子不认识的组成部分
  }
}

function formula(spell, name, at) {
  const f = spell.mSpellCalculations?.[name];
  if (!f) return undefined;
  const sum = f.mModifiedGameCalculation
    ? formula(spell, f.mModifiedGameCalculation, at)
    : (f.mFormulaParts ?? []).reduce((total, p) => total + part(spell, p, at), 0);
  return sum * (f.mMultiplier ? part(spell, f.mMultiplier, at) : 1) * (f.mDisplayAsPercent ? 100 : 1);
}

function fill(text, spell, at) {
  return text.replace(/@(\w+)(?:\*(-?[\d.]+))?@/g, (whole, name, times = 1) => {
    if (name === "SpellModifierDescriptionAppend") return "";
    const value = formula(spell, name, at) ?? spell.DataValues?.find((v) => v.name === name)?.values[at.rank];
    return Number.isFinite(value) ? String(Math.round(value * times * 100) / 100) : whole;
  });
}

const bin = await read("data/characters/aatrox/aatrox.bin.json");
const q = bin["Characters/Aatrox/Spells/AatroxQAbility/AatroxQ"].mSpell;
const at = { rank: 1, stats: { "2:0": 60 } }; // 60 攻击力
fill("造成@QDamage@物理伤害，边缘命中造成@QEdgeDamage@", q, at);
// "造成46物理伤害，边缘命中造成80.5"
```

它能处理常见的情况。要支持所有英雄，还需要考虑：

- **哈希名称**：有些公式的键是 `{b3ef3984}` 这样的形式。先计算文本里名称的[哈希值](../hashes.md)，再查一次。
- 旧技能里的 **`@Effect2Amount@`**：`mEffectAmount` 的第二个条目，再取当前等级。
- **`@f1@`** 等：游戏过程中累计的数字，文件里没有。
- **`@spell.GnarQ:MiniTotalDamage@`**：同一个英雄另一个技能里的数值。
- **模式**：`DataValuesModeOverride` 里有 `cherry`（斗魂竞技场）、`ARAM`、`URF` 等模式的不同数值，用它们覆盖普通数值。

> [!NOTE]
> 旧版本里这些列表的名称不同：15.16 及以前是 `mDataValues`，里面是 `mName` 和 `mValues`；15.17 到 16.5 是 `DataValues`，里面是 `mName` 和 `mValues`；16.6 起是 `DataValues`，里面是 `name` 和 `values`。
>
> Riot 还在原有属性之间插入过新的属性，所以旧版本里 `mStat` 的编号不同。穿甲现在是 29，在 11.1 是 23，11.4 起是 24，11.10 是 25，11.11 起是 26，15.7 到 15.15 是 27。魔法抗性现在是 6，15.6 及以前是 5，11.11 之前是 4。

## 文本表

从 11.1 起，每个版本的全部游戏文本都在同一个地址：

| 文件 | 内容 |
| --- | --- |
| [`cdragon/texts/lol/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/texts/lol/zh_cn.json) | 英雄联盟的全部文本，约 33 MB |
| [`cdragon/texts/tft/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/texts/tft/zh_cn.json) | 云顶之弈的全部文本，约 25 MB |

换语言或版本时只改对应的部分：`14.1/cdragon/texts/lol/en_us.json`。14.14 及以前，两个游戏共用一张表，所以这两个文件内容相同。

在 TypeScript 里，这些文件是 `Texts`，[版本里的新文本](#版本里的新文本)是 `TextChanges`。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

文本在 `entries` 里，键都是小写：

```json
{
  "entries": {
    "spell_aatroxq_name": "暗裔利刃",
    "item_keyword_onhit": "%i:OnHit%<OnHit>攻击特效</OnHit>"
  },
  "version": 5
}
```

| 字段 | 含义 |
| --- | --- |
| `entries` | 所有文本，以键查找 |
| `version` | 游戏自己的文本格式的版本 |

bin 文件在 `mClientData.mTooltipData.mLocKeys` 里写明使用哪些文本，例如 `"keyTooltip": "Spell_AatroxQ_Tooltip"`。把键转成小写再查找。如果找不到，说明这个名称还没有被还原，它是以 `{00003bb5e4}` 这样的[哈希值](../hashes.md#文本键)保存的。

游戏里只存哈希值。这些文件用上了今天已知的全部名称，旧版本也一样：16.24 的 14 万条文本里还有 1 万条没有名称，13.12 的 8.7 万条里还有 4 千条。文件按键排序，每行一条文本，用任何对比工具都能比较两个版本。

### 版本里的新文本

[`cdragon/texts/changes/lol/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/texts/changes/lol/zh_cn.json) 列出与上一个版本不同的全部文本。云顶之弈把 `lol` 换成 `tft`。[`pbe`](https://raw.communitydragon.org/pbe/cdragon/texts/changes/lol/zh_cn.json) 里的文件比较的是测试服和最新的正式版本。在 [explore 的“版本改动”](https://explore.communitydragon.cn/lol/latest/?view=changes&texts=all)里可以直接阅读和搜索这些文本。

```json
{
  "from": "15.1",
  "to": "15.2",
  "added": { "buff_meleroot_name": "阳炎涡旋" },
  "changed": { "feat_ping_wrapper": { "from": "@SrcNameWithColon@ @WrappedMessage@", "to": "@SrcNameWithColon@@WrappedMessage@" } },
  "removed": {}
}
```

<!-- check cdragon/texts/changes/lol/zh_cn.json . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `from`、`to` | string | 对比的两个版本 |
| `added` | object | 新增的文本，以键查找 |
| `changed` | object | 每个键改动前后的文本：`from` 和 `to` |
| `removed` | object | 已经删除的文本 |

没有名称的文本以哈希值列出。14.15 换了存储方式，无法完整比较：那个版本不列出删除的文本，也不列出没有名称的新文本。

### 游戏自己的文件

格式相同，但只有版本发布时已知的名称。换语言时只改**第一个**文件夹：`game/en_us/data/menu/en_us/lol.stringtable.json` 是英文。

| 版本 | 简体中文文件 |
| --- | --- |
| 11.1 到 12.22 | `game/data/menu/fontconfig_zh_cn.txt.json`。11.1 之前只有二进制的 `.txt` |
| 12.23 到 14.3 | `game/data/menu/main_zh_cn.stringtable.json` |
| 14.4 到 14.14 | `game/zh_cn/data/menu/en_us/main.stringtable.json` |
| 14.15 起 | [`game/zh_cn/data/menu/en_us/lol.stringtable.json`](https://raw.communitydragon.org/latest/game/zh_cn/data/menu/en_us/lol.stringtable.json) 和 [`tft.stringtable.json`](https://raw.communitydragon.org/latest/game/zh_cn/data/menu/en_us/tft.stringtable.json) |

## 文本里的标记

| 标记 | 含义 |
| --- | --- |
| `@Name@`、`@Name*100@` | 一个数值，带 `*` 时要相乘 |
| `{{ Item_Keyword_OnHit }}` | 另一段文本。先查出这个键的文本，替换到这里 |
| `%i:scaleAD%` | 一个小图标 |
| `<physicalDamage>…</physicalDamage>` | 颜色。可以转换成 CSS 类，也可以去掉标签 |
| `<br>` | 换行 |

不要把这些文本原样放进网页。请去掉标签，或者只允许已知的标签。
