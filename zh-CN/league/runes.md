---
title: 符文
description: 符文、属性碎片和符文系，以及怎样读懂对局数据里的符文。
order: 5
---

# 符文

在文件里，符文叫 perk，符文系叫 style。只想查看某个符文，请打开 explore 上的[符文](https://explore.communitydragon.cn/lol/latest/?view=numbers&show=runes)。

| 文件 | 内容 |
| --- | --- |
| [`cdragon/runes/{language}.json`](https://raw.communitydragon.org/latest/cdragon/runes/zh_cn.json) | [整理好的文件](item-numbers.md#符文)：每个符文和属性碎片所在的符文系、所在行、说明和数值。从 11.1 起的每个版本都有 |
| [`v1/perks.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/perks.json) | 所有符文和属性碎片的列表：名称、文本、图标 |
| [`v1/perkstyles.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/perkstyles.json) | 五个符文系，以及每个符文在哪一行 |

## perks.json

<!-- check v1/perks.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 对局数据里的 `perk` |
| `name` | string | 有翻译 |
| `iconPath` | string | 图标的[资源路径](../getting-started/asset-paths.md) |
| `shortDesc` | string | 一两句话的说明，带标签 |
| `longDesc` | string | 完整说明，数值已经填好 |
| `tooltip` | string | 完整说明，数值的位置是 `@占位符@` |
| `endOfGameStatDescs` | string[] | 对局记录里显示的统计文字，见[下文](#对局数据里的符文) |
| `majorChangePatchVersion` | string | 上一次大改动的版本 |
| `recommendationDescriptor` | string | 简短标签，例如“真实伤害，金币收入” |
| `recommendationDescriptorAttributes` | object | 同样的信息，用数字表示 |

16.24 的列表有 103 个条目，其中 69 个在符文系里。其余的是旧符文和内部条目。请不要删掉它们：旧对局仍然会用到这些 id。

## perkstyles.json

列表在 `styles` 里，旁边还有一个 `schemaVersion`。

<!-- check v1/perkstyles.json styles[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 8000 精密、8100 主宰、8200 巫术、8300 启迪、8400 坚决 |
| `name`, `tooltip` | string | 有翻译 |
| `iconPath` | string | 图标的[资源路径](../getting-started/asset-paths.md) |
| `slots` | object[] | 七行符文，见下文 |
| `allowedSubStyles` | number[] | 可以选作副系的符文系 |
| `defaultPageName` | string | 预设符文页的名称 |
| `defaultSubStyle` | number | 预设符文页的副系 |
| `defaultPerks` | number[] | 预设符文页的符文：主系四个、副系两个、碎片三个 |
| `defaultPerksWhenSplashed` | number[] | 作为副系时的预设符文 |
| `defaultStatModsPerSubStyle` | object[] | 搭配不同副系时的预设碎片 |
| `subStyleBonus` | object[] | 符文系组合的内部条目 |
| `assetMap` | object | 背景图，按基石符文区分 |
| `isAdvanced` | boolean | 只有启迪是 `true` |

每个符文系的 `slots` 都是同样的七行：

<!-- check v1/perkstyles.json styles[].slots[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `type` | string | 第 0 行是 `kKeyStone`（基石），第 1 到 3 行是 `kMixedRegularSplashable`，第 4 到 6 行是 `kStatMod`（碎片） |
| `slotLabel` | string | 这一行的名称，例如“预谋”或“进攻”。基石行为空 |
| `perks` | number[] | `perks.json` 里的 id，从左到右 |

> [!TIP]
> 不要根据 id 猜测符文系。凯旋是 9111，却属于精密；坚定是 8242，却属于坚决。请读取 `slots`。

## 属性碎片

Data Dragon 的 `runesReforged.json` 里没有属性碎片。对局数据里它们叫 `statPerks`，文件名里写作 `statmods`。在[整理好的文件](item-numbers.md#符文)里，`row` 是 `shard` 的条目就是属性碎片：

```js
const { gameVersion, participants } = match.info; // match-v5 的一场对局
const patch = gameVersion.split(".").slice(0, 2).join("."); // "16.24"
const { runes } = await (await fetch(`https://raw.communitydragon.org/${patch}/cdragon/runes/zh_cn.json`)).json();

runes.filter((rune) => rune.row === "shard").length; // 16.24 有 7 个

const { offense, flex, defense } = participants[0].perks.statPerks; // 5008、5008、5011
[offense, flex, defense].map((id) => runes.find((rune) => rune.id === id).description);
// ["+9 适应之力", "+9 适应之力", "+65生命值"]
```

请读取对局所在版本的文件，因为数值和可选的碎片会变。在 `perks.json` 里，它们就是普通条目：

| id | 名称 | 所在行 |
| --- | --- | --- |
| 5008 | 适应之力 | 进攻、灵活 |
| 5005 | 攻击速度 | 进攻 |
| 5007 | 技能急速 | 进攻 |
| 5010 | 移动速度 | 灵活 |
| 5001 | 成长生命值 | 灵活、防御 |
| 5011 | 生命值 | 防御 |
| 5013 | 韧性和减速抗性 | 防御 |
| 5002、5003 | 护甲、魔法抗性 | 14.2 起不再使用，但旧对局里有 |

它们的图标文件名容易误导人：5001 用的是 `StatModsHealthPlusIcon.png`，5011 用的是 `StatModsHealthScalingIcon.png`。请使用 `iconPath`，或者短链接 `https://cdn.communitydragon.org/latest/stat-mod/5008`。

## 对局数据里的符文

match-v5 里，每个玩家都有一个 `perks` 对象：

```json
{
  "statPerks": { "offense": 5008, "flex": 5008, "defense": 5011 },
  "styles": [
    { "description": "primaryStyle", "style": 8000,
      "selections": [{ "perk": 9111, "var1": 636, "var2": 140, "var3": 0 }] },
    { "description": "subStyle", "style": 8400, "selections": [] }
  ]
}
```

`style` 是 `perkstyles.json` 里的 id。`perk` 和 `statPerks` 里的三个值是 `perks.json` 里的 id。`var1` 到 `var3` 这几个数字，要填进 `endOfGameStatDescs` 的文字里：

```js
function matchLines(rune, selection) {
  return rune.endOfGameStatDescs.map((line) => line
    .replace(/@eogvar([123])@/gi, (_, n) => selection["var" + n] ?? "")
    .replace(/<[^>]+>/g, " "));
}
// 凯旋：["回复生命值总和：636", "提供的额外金币总和：140"]
```

文字里用到的变量不一定按顺序排列，所以要按编号替换。

## 符文背后的数值

只是给人看的话，`longDesc` 就够了。如果需要数值本身，[`cdragon/runes/zh_cn.json`](item-numbers.md#符文) 里有，还包括极地大乱斗等模式里的不同之处。这些数值来自 [`game/perks.cdtb.bin.json`](https://raw.communitydragon.org/latest/game/perks.cdtb.bin.json)。想自己读取时，找到 `mPerkId` 等于目标 id 的条目，读取它脚本数据里的 `mEffectAmount`。格式说明见 [bin 文件](../binfile.md)。
