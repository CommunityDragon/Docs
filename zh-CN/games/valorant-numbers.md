---
title: 无畏契约武器和技能数值
description: 查各个距离的武器伤害，算满甲能扛几枪，查技能价格和冷却时间、对局规则以及每个版本的改动。
order: 2.4
---

# 无畏契约武器和技能数值

不写程序也能查：explore 上的[武器数值表](https://explore.communitydragon.cn/val/latest/?view=agents&show=numbers)列出全部武器，最多可以并排比较三把，还能看到每把枪几发击杀。[平衡性改动](https://explore.communitydragon.cn/val/latest/?view=agents&show=patches)和[对局规则](https://explore.communitydragon.cn/val/latest/?view=agents&show=rules)也各有一页。这些页面用的就是下面的文件。

## 不同距离的伤害

生命值和重型护甲都是满的，能扛住幻影几枪？都打中身体的话，**近距离能扛 3 枪，远距离能扛 4 枪**。从 20 米开始，伤害会降低。

| 距离 | 头部 | 身体 | 腿部 | 命中身体能扛几枪 |
| --- | --- | --- | --- | --- |
| 不到 20 米 | 156 | 39 | 33 | 3 |
| 20 米及以上 | 140 | 35 | 29 | 4 |

在[武器列表](https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json)里找到幻影（`carbine`），看它的 `stats.primary.damage`。距离用米表示。在 `from` 不超过目标距离的条目里，取最后一项。`to` 为 `null` 表示这一档没有距离上限。

把 [rules.json](https://static.communitydragon.org/val/latest/cdragon/rules.json) 里的生命值 `health`（100）和重型护甲的护甲值 `amount`（50）相加，除以每枪的伤害，向上取整，就是第几枪会被击败。再减一，就是能扛住的枪数。这里假设每枪都直接命中，没有穿墙，期间也没有回血。

### JavaScript

```js
const base = "https://static.communitydragon.org/val/latest/cdragon/";
const load = async path => (await fetch(base + path)).json();
const { weapons } = await load("weapons/zh_cn.json");
const { health, shields } = await load("rules.json");
const gun = weapons.find(w => w.id === "carbine");
const armor = shields.find(s => s.id === "heavyarmor");

for (const { from, to, body } of gun.stats.primary.damage) {
  console.log(from, to, body, Math.ceil((health + armor.amount) / body) - 1);
}
```

### Python

```python
import json
from urllib.request import Request, urlopen

def load(path):
    url = "https://static.communitydragon.org/val/latest/cdragon/" + path
    with urlopen(Request(url, headers={"User-Agent": "Mozilla/5.0"})) as response:
        return json.load(response)

gun = next(w for w in load("weapons/zh_cn.json")["weapons"] if w["id"] == "carbine")
rules = load("rules.json")
armor = next(s for s in rules["shields"] if s["id"] == "heavyarmor")

for hit in gun["stats"]["primary"]["damage"]:
    survived = (rules["health"] + armor["amount"] - 1) // hit["body"]
    print(hit["from"], hit["to"], hit["body"], survived)
```

游戏会舍去头部和腿部伤害的小数部分。这里用的是枪械本身的伤害数值，游戏内商店的说明有时还写着旧数值。

霰弹枪的伤害按**每颗弹丸**计算。只算命中的弹丸，每颗按实际命中的部位算。

## 技能

幽影的烟能持续多久？用完要等多久才能再放？在[英雄列表](https://static.communitydragon.org/val/latest/cdragon/agents/zh_cn.json)里找到幽影（`wraith`），再找他的 E 技能。沿用上面 JavaScript 示例里的 `load`。

```js
const { agents } = await load("agents/zh_cn.json");
const omen = agents.find(a => a.id === "wraith");
const smoke = omen.abilities.find(a => a.slot === "E");
const duration = smoke.numbers.find(n => n.key === "duration");
console.log(duration.value, duration.unit); // 14.7 seconds
console.log(smoke.cooldown);               // 40
```

幽影的“黑瘴”每回合免费获得 1 次，还能花 150 再买 1 次。星礈买的是星体，价格在被动技能里。芮娜的“噬尽”和“逐散”共用次数。

代码里用 `key` 查找，界面上用 `name` 显示。同一个 `key` 在各个英雄的技能里含义相同。单位是百分比时，`value` 表示变化幅度。比如贤者的“薄冰”中 `slow` 是 50，表示减速 50%。

## 对局规则

所有语言共用一份 [rules.json](https://static.communitydragon.org/val/latest/cdragon/rules.json)。例如，`spike.fuse` 是爆能器从部署完成到爆炸的时间，共 45 秒。看 `spike.defuse` 就知道，从头开始拆除要留出 7 秒。

最外层是标准模式的规则。要查其他模式，按 `id` 在 `modes` 里找到它，只替换里面列出的字段。比如爆能快攻（`spikerush`）的 `rounds.time` 是 80 秒，`rounds` 里没提到的字段沿用标准模式的值。

要显示[护甲](valorant-agents.md#品质护甲和货币)或[模式](valorant-agents.md#地图和模式)的名称和图片，用 `id` 关联对应的列表。如果你手里是对局里的 `uuid`，请看[无畏契约对局数据](valorant-match-data.md)。

## 每个版本改了什么

把地址里的 `latest` 换成完整版本号，就能查当时的数值。在 [13.10](https://static.communitydragon.org/val/13.10.00.5893614/cdragon/weapons/zh_cn.json)，悍狼的射速是每秒 6.5 发。到了 [13.11](https://static.communitydragon.org/val/13.11.00.6022148/cdragon/weapons/zh_cn.json)，射速提高到每秒 7 发，穿透力也从中（`medium`）升到高（`high`）。

最早可以查到 `1.07`，每个版本都有自己的数值。想知道某个版本改了什么，就用历史文件。历史文件只放在 `latest` 里，涵盖全部版本。

| `val/latest/` 里的文件 | 内容 |
| --- | --- |
| `cdragon/history/weapons/{语言}/{id}.json` | 一件武器，例如[狂徒](https://static.communitydragon.org/val/latest/cdragon/history/weapons/zh_cn/ak.json)（`ak`） |
| `cdragon/history/agents/{语言}/{id}.json` | 一名英雄，例如[捷风](https://static.communitydragon.org/val/latest/cdragon/history/agents/zh_cn/wushu.json)（`wushu`） |
| `cdragon/history/changes/{语言}.json` | [每个改动了武器、英雄或对局规则的版本](https://static.communitydragon.org/val/latest/cdragon/history/changes/zh_cn.json)，以及具体改动 |

用[武器或英雄列表](valorant-agents.md)里的 `id`，[语言](valorant-agents.md#语言)的写法也一样。名称用的是现在的名称。查一件武器或一名英雄时，先看目标版本是否在 `notKnown` 里，列在这里的版本缺少数据。再从上往下读 `versions`，找到第一条不晚于目标版本的记录，`data` 就是当时的数值。

## 字段

一个版本的数值分别在 `cdragon/weapons/{语言}.json`、`cdragon/agents/{语言}.json` 和 `cdragon/rules.json` 里。对应的 [TypeScript 类型](../types.md)是 `ValorantWeaponsFile`、`ValorantAgentsFile` 和 `ValorantRules`。

### 武器

每件[武器](valorant-agents.md#武器)的 `price` 是对局里的价格，`stats` 包含下列字段。时间用秒，距离用米，速度用米每秒。

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json weapons[].stats -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `magazine`、`reserve` | number, null | 满弹匣的子弹数和备弹数 |
| `equip`、`quickEquip` | number | 从其他枪械切换过来，以及用刀或技能后切换过来，到能开火各要多久 |
| `reload` | number, null | 从空弹匣开始换弹到能再次开火的时间 |
| `reloadNotEmpty` | number, null | 莽侠还剩一发子弹时的换弹时间 |
| `reloadStart`、`reloadShell` | number, null | 雄鹿和飞将逐发装填，分别是开始装填所需的时间和每装一发所需的时间 |
| `speed` | number | 持枪跑动速度 |
| `automatic` | boolean, null | 按住鼠标能否连续开火 |
| `wallPenetration` | string, null | 穿透力，分为 `low`（低）、`medium`（中）和 `high`（高） |
| `primary` | object | 鼠标左键 |
| `secondary` | object, null | 鼠标右键，没有右键功能时为 `null` |

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json weapons[].stats.primary -->

| `primary` 的字段 | 类型 | 含义 |
| --- | --- | --- |
| `fireRate` | number, null | 每秒发射的子弹数 |
| `fireRateMost`、`fireRateMostAfter` | number, null | 奥丁持续射击时的最高射速，以及何时达到这个射速 |
| `pellets` | number, null | 每枪的弹丸数 |
| `damage` | object[] | 每颗弹丸在不同距离造成的伤害 |
| `damageFromBehind` | number, null | 近战武器从背后命中的伤害 |
| `spread` | object, null | 散布角度，单位为度 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json weapons[].stats.secondary -->

| `secondary` 的字段 | 类型 | 含义 |
| --- | --- | --- |
| `type` | string | `aim`（开镜）、`burst`（标配）、`airBurst`（雄鹿）或 `hit`（近战武器） |
| `zoom` | number[] | 每一档瞄准镜的放大倍数 |
| `speed` | number, null | 开镜时的移动速度 |
| `fireRate` | number, null | 平均每秒发射的子弹数，算上点射之间的停顿 |
| `burst` | object, null | 每次点射的子弹数（`shots`）、点射期间每秒的发数（`fireRate`）和两次点射之间的间隔秒数（`pause`） |
| `burstDistance` | number, null | 雄鹿右键发射的霰弹飞多远才炸开。弹丸的伤害距离从炸开的位置算起 |
| `pellets` | number, null | 每枪的弹丸数 |
| `damage` | object[] | 每颗弹丸在不同距离造成的伤害 |
| `damageFromBehind` | number, null | 近战武器从背后命中的伤害 |
| `spread` | object, null | 散布角度，单位为度 |

左键和右键的 `damage` 和 `spread` 用的是相同的字段。

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json weapons[].stats.primary.damage[] -->

| 每段伤害的字段 | 类型 | 含义 |
| --- | --- | --- |
| `from` | number | 这一段的起始距离，单位为米 |
| `to` | number, null | 下一段的起始距离，最后一段为 `null` |
| `head`、`body`、`legs` | number | 命中头部、身体、腿部时的伤害 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json weapons[].stats.secondary.spread -->

| `spread` 的字段 | 类型 | 含义 |
| --- | --- | --- |
| `standing` | number | 站立不动时的首发散布 |
| `crouching` | number, null | 蹲下不动时的首发散布 |
| `crouchWalking`、`walking`、`running`、`jumping` | number, null | 蹲走、静步、跑动和跳跃时**额外增加**的散布 |

### 技能数值

[技能本身的字段](valorant-agents.md#英雄)写明了价格、次数、冷却时间、刷新所需的击杀数和终极技能点数。`numbers` 里每项是一个额外的数值。例如零的“战术监控”，主动回收（`reclaimCooldown`）和被摧毁（`destroyCooldown`）后的冷却时间就不一样。

<!-- check https://static.communitydragon.org/val/latest/cdragon/agents/zh_cn.json agents[].abilities[].numbers[] -->

| 每个数值的字段 | 类型 | 含义 |
| --- | --- | --- |
| `key` | string | 固定的名称，例如 `duration` 或 `radius` |
| `name` | string | 界面上显示的名称，`zh_cn` 和 `zh_tw` 里是中文，其余语言里是英文 |
| `value` | number | 按对应单位表示的数值 |
| `unit` | string | `seconds`、`metres`、`metresPerSecond`、`degrees`、`damage`、`damagePerSecond`、`damagePerMetre`、`health`、`healthPerSecond`、`percent`、`shotsPerSecond` 或 `count` |

### 规则文件

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `version` | string | 完整的游戏版本号 |
| `health` | number | 回合开始时的生命值 |
| `shields` | object[] | 各种护甲的价格和能吸收的伤害 |
| `speed` | object | 跑动（`running`）、静步（`walking`）和蹲走（`crouching`）的速度，单位为米每秒 |
| `spike` | object | 爆能器的时间、范围和伤害 |
| `rounds` | object | 回合时间和每半场的回合数 |
| `ultimatePoints` | object | 击杀（`kill`）、阵亡（`death`）、部署（`plant`）和拆除（`defuse`）获得的终极技能点数 |
| `money` | object | 初始资金和各项收入 |
| `modes` | object[] | 各个模式改动的规则 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json shields[] -->

| 护甲的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 和护甲列表里的 `id` 相同 |
| `price` | number | 对局里的购买价格 |
| `amount` | number | 满甲时能吸收的伤害 |
| `takes` | number | 护甲耗尽前，每次命中由护甲承担的伤害百分比 |
| `store` | number, optional | 再生护甲的再生池总量 |
| `refillAfter` | number, optional | 停止受伤后要过几秒才开始恢复 |
| `refillPerSecond` | number, optional | 每秒恢复的护甲值 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json spike -->

| `spike` 的字段 | 类型 | 含义 |
| --- | --- | --- |
| `plant`、`defuse` | number | 部署和完整拆除各需要几秒 |
| `defuseReach` | number | 能拆除爆能器的最远距离，单位为米 |
| `fuse` | number | 从部署完成到爆炸的秒数 |
| `damage` | number | 爆炸范围内各处受到的伤害 |
| `radius`、`spreadsFor` | number | 爆炸半径（米）和扩散到边缘所需的时间（秒） |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json rounds -->

| `rounds` 的字段 | 类型 | 含义 |
| --- | --- | --- |
| `buyTime`、`time`、`afterRound` | number | 购买阶段、回合计时和回合结束后的等待时间，单位为秒 |
| `timeout` | number, optional | 一次暂停的秒数 |
| `buyAfterStart` | number | 回合开始后还能购买多少秒 |
| `perHalf` | number | 每半场的回合数 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json money -->

| `money` 的字段 | 类型 | 含义 |
| --- | --- | --- |
| `start`、`overtime` | number | 半场和加时赛开始时的资金 |
| `win`、`kill` | number | 赢下一个回合、完成一次击杀各获得多少 |
| `plant` | number, optional | 部署爆能器的奖励 |
| `loss` | number[] | 连续输掉第一、第二和第三个回合时的收入。继续连败按最后一项算 |
| `survivedLoss` | number, optional | 输掉回合但存活时的收入 |
| `most` | number | 持有资金的上限 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json modes[] -->

| 模式的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 和模式列表里的 `id` 相同 |
| `rounds` | object | 回合时间和获胜条件 |
| `ultimatePoints` | object, optional | 击杀（`kill`）和阵亡（`death`）获得的终极技能点数 |
| `money` | object, optional | 每回合的资金（`byRound`）和获胜方的额外奖励（`byRoundWinner`） |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json modes[].rounds -->

| 模式中 `rounds` 的字段 | 类型 | 含义 |
| --- | --- | --- |
| `firstBuyTime` | number, optional | 首回合购买阶段的秒数 |
| `buyTime`、`time`、`afterRound` | number, optional | 购买阶段、回合计时和回合结束后的等待时间，单位为秒 |
| `perHalf` | number, optional | 每半场的回合数 |
| `roundsToWin`、`killsToWin`、`levelsToWin` | number, optional | 获胜所需的回合数、击杀数或等级 |
| `respawn` | number, optional | 阵亡后几秒重生 |
| `stages` | number[], optional | 各阶段持续的秒数 |

### 历史记录

<!-- check https://static.communitydragon.org/val/latest/cdragon/history/weapons/en_us/ak.json . -->

| 武器或英雄历史的字段 | 类型 | 含义 |
| --- | --- | --- |
| `first` | string | 有记录的最早版本 |
| `notKnown` | string[] | 没有可用数据的版本，包括 `11.00.00.3635925` |
| `versions` | object[] | 每个有改动的版本一项，最新的在前 |

<!-- check https://static.communitydragon.org/val/latest/cdragon/history/weapons/en_us/ak.json versions[] -->

| 每个版本的字段 | 类型 | 含义 |
| --- | --- | --- |
| `version` | string | 从这个版本开始使用这组数值，一直沿用到上面一项的版本 |
| `between` | string[], null | 如果中间缺少数据，无法确定具体改动版本，这里会列出缺口前后的两个版本 |
| `data` | object, null | 当时的武器或英雄数值，那个版本没有这件武器或这名英雄时为 `null` |
| `changes` | object[] | 和上个版本相比有哪些改动 |

在 `history/changes/{语言}.json` 里，每个版本也有 `version` 和 `between`。

<!-- check https://static.communitydragon.org/val/latest/cdragon/history/changes/en_us.json versions[] -->

| 版本改动的字段 | 含义 |
| --- | --- |
| `agents`、`weapons` | 每项都有 `id`、`name`、`what`（`changed` 为改动，`new` 为新增，`gone` 为移除）和 `changes` |
| `rules` | 对局规则的改动。涉及某个模式或某种护甲时，`of` 会写明是哪一个 |

| 每项改动的字段 | 含义 |
| --- | --- |
| `key`、`name`、`unit` | 改动的是哪个数值、显示名称和单位 |
| `from`、`to` | 改动前后的值 |
| `ability` | 英雄的哪个技能 |
| `mode` | 涉及某个鼠标按键时，`primary` 表示左键，`secondary` 表示右键 |

[改动列表](../league/changes.md#无畏契约的对局数值)里也有这些改动，和同一版本的其他改动放在一起。

技能换了按键时，会有一条 `slot` 的改动记录。技能数值也会跟着移到新按键下。旧文件里缺少某个数值时，第一次有记录的版本不一定改过它。

## 缺少哪些数值

游戏用曲线描述后坐力造成的视角移动，没有每一发子弹的落点。有些技能数值无法确定，或和版本公告有出入，例如寻敌箭的探测半径和宇宙分裂的持续时间。`numbers` 为空时，技能本身的价格、次数等字段仍然可以查。
