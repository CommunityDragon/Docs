---
title: 英雄联盟
description: 英雄联盟的哪个文件里有什么，以及这些文件之间的关系。
order: 30
---

# 英雄联盟

英雄联盟的文件分成两部分，raw 上的每个版本文件夹里两部分都有：

| 文件夹 | 是什么 | 用来做什么 |
| --- | --- | --- |
| [`plugins/rcp-be-lol-game-data/global/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/) | 客户端的数据：整理好的 JSON 文件，带有名称、文本和图片路径 | 几乎所有用途 |
| [`game/`](https://raw.communitydragon.cn/latest/game/) | 游戏本体的文件：贴图、[bin 文件](../binfile.md)、文本表 | 准确数值、游戏内图片 |
| [`cdragon/`](https://raw.communitydragon.cn/latest/cdragon/) | CommunityDragon 根据前两部分生成的文件 | [带数值的技能描述](ability-numbers.md)、[装备、符文和强化符文](item-numbers.md)、[云顶之弈](../games/tft-numbers.md)、[皮肤和收藏品](collection.md)、[地图上的位置](map-places.md)、[斗魂竞技场强化符文](augments.md)、[文件清单](../getting-started/bulk-downloads.md) |

先从第一个文件夹看起。中文 JSON 在 [`zh_cn/v1/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/)，英文 JSON 和所有图片在 [`default/v1/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/v1/)。两边的文件名和 id 完全相同，只有皮肤的[稀有度](skins.md#国服的稀有度)不一样。这几页里把地址简写成 `v1/…`，链接指向中文文件。

## 最常用的文件

| 文件 | 内容 | 说明 |
| --- | --- | --- |
| [`v1/champion-summary.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champion-summary.json) | 英雄列表 | [英雄](champions.md) |
| [`v1/champions/{id}.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champions/103.json) | 单个英雄，含皮肤和技能 | [英雄](champions.md) |
| [`cdragon/champions/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/champions/zh_cn.json) | 带数值的技能描述，基础属性 | [带数值的技能描述](ability-numbers.md) |
| [`cdragon/items/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/items/zh_cn.json)，还有 `runes` 和 `augments` | 装备、符文和强化符文的数值 | [带数值的装备、符文和强化符文](item-numbers.md) |
| [`cdragon/names/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/names/zh_cn.json) | 所有英雄、技能、装备、符文和强化符文的名称 | [按名称查找](names.md) |
| [`cdragon/history/champions/zh_cn/ahri.json`](https://raw.communitydragon.org/latest/cdragon/history/champions/zh_cn/ahri.json) | 每个英雄、装备、符文和强化符文在 11.1 以来各版本的内容 | [英雄和装备的历史](history.md) |
| [`cdragon/texts/lol/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/texts/lol/zh_cn.json) | 按键排列的全部游戏文本，11.1 以来每个版本都有 | [技能描述](tooltips.md#文本表) |
| [`cdragon/skins/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/skins/zh_cn.json)，还有 `lines`、`icons`、`emotes`、`wards` 等 | 全部皮肤的炫彩、图片和首次出现的版本，以及其他收藏品 | [皮肤和全部收藏品](collection.md) |
| [`cdragon/models/103015.glb`](https://raw.communitydragon.org/latest/cdragon/models/103015.glb) | 任意皮肤、炫彩、野怪或宠物的 3D 模型，带动画 | [英雄联盟 3D 模型](models.md) |
| [`v1/skins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/skins.json) | 所有皮肤和炫彩 | [皮肤和炫彩](skins.md) |
| [`v1/items.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/items.json) | 装备、价格和合成路线 | [装备](items.md) |
| [`v1/perks.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/perks.json)、[`v1/perkstyles.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/perkstyles.json) | 符文、属性碎片和符文系 | [符文](runes.md) |
| [`v1/summoner-spells.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/summoner-spells.json) | 召唤师技能 | [召唤师技能](summoner-spells.md) |
| [`v1/cherry-augments.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/cherry-augments.json) | 斗魂竞技场和海克斯大乱斗的强化符文 | [强化符文](augments.md) |
| [`v1/queues.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/queues.json)、[`v1/maps.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/maps.json) | 队列和地图 | [队列和地图](queues-and-maps.md) |
| [`v1/summoner-icons.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/summoner-icons.json) 等 | 图标、表情、守卫皮肤、旗帜 | [其他外观内容](cosmetics.md) |
| [`game/data/characters/{name}/skins/`](https://raw.communitydragon.cn/latest/game/data/characters/ahri/skins/) | 皮肤的模型、动画和特效 | [模型和特效](effects.md) |
| [`cdragon/units/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/units/zh_cn.json) | 野怪、小兵、防御塔和宠物的生命值、攻击力、金币和位置 | [野怪、小兵和防御塔](units.md) |
| [`cdragon/interface/pictures.json`](https://raw.communitydragon.org/latest/cdragon/interface/pictures.json) | 界面图标的 PNG、屏幕布局和各语言的文字 | [游戏界面](interface.md) |
| [`cdragon/maps/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/maps/zh_cn.json) | 小地图图片和边界，以及防御塔、野怪营地和植物的位置 | [地图上的位置](map-places.md) |
| [`game/data/maps/mapgeometry/`](https://raw.communitydragon.cn/latest/game/data/maps/mapgeometry/) | 3D 地图 | [3D 地图](maps.md) |

## 文件之间的关系

文件之间全部通过 `id` 关联。英雄的 id 对应它的文件，装备的 `from` 里是配件的 id，Riot API 的对局数据用的也是同样的 id。查找时请用 id，不要用名称或在列表里的位置：名称随语言变化，顺序在不同版本里也会变。

```js
const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/";
const items = await (await fetch(base + "items.json")).json();
const byId = new Map(items.map((item) => [item.id, item]));
byId.get(3089).name; // "灭世者的死亡之帽"
```

以 `/lol-game-data/assets/` 开头的值是图片、音频或视频的路径。[资源路径](../getting-started/asset-paths.md)里有把它们变成链接的规则。

## 字段会增加也会消失

这些文件是拳头给自己的客户端用的，增删字段时不会通知。这份文档里的字段表按 16.24 版本核对过。写代码时要把每个字段都当作可能不存在；如果结构必须保持不变，请[固定使用某个数字版本](../getting-started/patches.md)。
