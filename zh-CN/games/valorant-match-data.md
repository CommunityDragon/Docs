---
title: 无畏契约对局数据
description: 把无畏契约对局里的 id 变成任意语言的名称和图片，把击杀画到小地图上，以及从 valorant-api.com 迁移的对照表。
order: 2.2
---

# 无畏契约对局数据

Riot API 返回的对局里全是 id：`e370fa57-4757-3604-3648-499e1f642d3f` 就是盖可。`https://static.communitydragon.org/val/latest/cdragon/` 里的文件有它们的名称和图片，共 18 种语言。Riot API 需要自己申请密钥，这些文件不需要。

> [!NOTE]
> Riot API 不包括国服，查不到国服的玩家和对局。

## 这个 id 在哪个文件里

每个文件的地址是 `cdragon/{文件}/{语言}.json`，例如 [`cdragon/agents/zh_cn.json`](https://static.communitydragon.org/val/latest/cdragon/agents/zh_cn.json)。

| 对局里的字段 | 文件 | 文件里的字段 |
| --- | --- | --- |
| `players[].characterId`（英雄） | [`agents`](https://static.communitydragon.org/val/latest/cdragon/agents/zh_cn.json) | `uuid` |
| `matchInfo.mapId`（地图） | [`maps`](https://static.communitydragon.org/val/latest/cdragon/maps/zh_cn.json) | `path` |
| `matchInfo.gameMode`（模式） | [`modes`](https://static.communitydragon.org/val/latest/cdragon/modes/zh_cn.json) | `path` |
| `matchInfo.seasonId`（赛季） | [`seasons`](https://static.communitydragon.org/val/latest/cdragon/seasons/zh_cn.json) | `uuid`，对应的是一幕 |
| `players[].competitiveTier`（段位） | [`ranks`](https://static.communitydragon.org/val/latest/cdragon/ranks/zh_cn.json) | `number`。`5.00` 之前的对局见[下文](#旧对局的段位) |
| `players[].playerCard`（卡面） | [`cards`](https://static.communitydragon.org/val/latest/cdragon/cards/zh_cn.json) | `uuid` |
| `players[].playerTitle`（称号） | [`titles`](https://static.communitydragon.org/val/latest/cdragon/titles/zh_cn.json) | `uuid` |
| 玩家每回合的 `economy.weapon`（武器） | [`weapons`](https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json) | `uuid`，**对局里是大写** |
| `economy.armor`（护甲） | [`shields`](https://static.communitydragon.org/val/latest/cdragon/shields/zh_cn.json) | `uuid`，**对局里是大写**。没有护甲时为空 |
| 击杀的 `finishingDamage.damageItem` | [`weapons`](https://static.communitydragon.org/val/latest/cdragon/weapons/zh_cn.json) | `uuid`，**对局里是大写**。也可能是代表[技能](#技能)的单词 |
| `roundResults[].roundCeremony`（回合结束时的称号） | [`ceremonies`](https://static.communitydragon.org/val/latest/cdragon/ceremonies/zh_cn.json) | `id`，[写法略有不同](#回合结束时的称号) |

> [!IMPORTANT]
> 武器和护甲的 id 在对局里是大写，在我们的文件里是小写。查找之前，请先把 id 都转成小写。

找到武器后，`stats.primary.damage` 就是它在不同距离的伤害。再用护甲的 `id` 到 `rules.json` 里查护甲值 `amount` 和价格 `price`，就能算出[穿着护甲能扛几枪](valorant-numbers.md)。

Riot API 的其他接口用的也是同样的 `uuid`：val-content-v1 里每一幕的 `id` 和 val-ranked-v1 的 `actId` 都在 `seasons` 里。

## 任意语言的名称

下面的例子得到中文名称。想要别的语言，把 `zh_cn` 换成 [18 种语言](valorant-agents.md#语言)中的一种。

```js
const base = "https://static.communitydragon.org/val/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/zh_cn.json`)).json())[kind];
const [agents, maps, modes, seasons, ranks, weapons] =
  await Promise.all(["agents", "maps", "modes", "seasons", "ranks", "weapons"].map(load));

const find = (list, uuid) => list.find((entry) => entry.uuid === uuid.toLowerCase());

const { mapId, gameMode, seasonId } = match.matchInfo;
const map = maps.find(({ path }) => path === mapId);
const mode = modes.find(({ path }) => path === gameMode);
const act = find(seasons, seasonId);
const season = seasons.find(({ id }) => id === act.parent);
[map.name, mode.name, season.name, act.name]; // ["森寒冬港", "爆能快攻", "第三季", "第一幕"]

const players = match.players.map((player) => {
  const agent = find(agents, player.characterId);
  return {
    agent: agent.name,
    picture: new URL(agent.portraits.icon, base).href,
    rank: ranks.find(({ number }) => number === player.competitiveTier)?.name,
  };
});

find(weapons, "9C82E19D-4575-0200-1A81-3EACF00CF872").name; // "狂徒"
```

每个文件只需要读取一次，然后保存下来，这六个一共 230 KB。旧对局也可以用 `latest`：英雄、地图和每一幕都会留在文件里。

只需要图片时，用[短链接](../cdn.md#无畏契约)就不必读取文件：[`cdn.communitydragon.org/val/latest/agent/e370fa57-4757-3604-3648-499e1f642d3f/square`](https://cdn.communitydragon.org/val/latest/agent/e370fa57-4757-3604-3648-499e1f642d3f/square)。

### 不知道是什么的 id

[`cdragon/uuids.json`](https://static.communitydragon.org/val/latest/cdragon/uuids.json) 写明了每个 id 是什么。所有语言共用这一个文件，大小 1.7 MB：

```js
const { uuids } = await (await fetch(`${base}cdragon/uuids.json`)).json();

uuids["9c82e19d-4575-0200-1a81-3eacf00cf872"]; // { kind: "weapons", id: "ak" }
uuids["0041b790-4728-aa5e-aec2-99a1ee729072"]; // { kind: "agents", id: "iris", ability: "Q" }
```

<!-- check https://static.communitydragon.org/val/latest/cdragon/uuids.json uuids{} -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string, null | 所在的文件。没有列表的东西是 `null`，例如队列。`roles`（定位）在英雄的 `role` 里 |
| `id` | string, null | 在那个文件里的条目。不在任何列表里的东西是 `null`，例如爆能器，或玩家的“无称号” |
| `level`、`colour` | string, optional | 皮肤的等级或炫彩，喷漆和挂饰的等级。玩家拥有的是某个等级 |
| `ability` | string, optional | 技能的按键 |
| `part` | string, optional | `ranked` 表示一幕的排位部分 |
| `name` | string, null, optional | 只在 `id` 是 `null` 时才有：游戏里的英文名称 |
| `asset` | string, optional | 只在 `id` 是 `null` 时才有：在游戏里的位置 |

只查一个 id 时不需要下载文件：cdn 上有[按 id 查询的链接](../cdn.md#无畏契约)，例如 [`uuid/9c82e19d-4575-0200-1a81-3eacf00cf872/data`](https://cdn.communitydragon.org/val/latest/uuid/9c82e19d-4575-0200-1a81-3eacf00cf872/data?lang=zh_cn)。`?lang=zh_cn` 是语言，去掉 `/data` 得到的是图片。

同一样东西的 `uuid` 在各个版本里都一样。所以 2020 年对局里的 id，也能在今天的文件里找到。

### 技能

用技能完成的击杀，`damageItem` 里是一个单词，`stats.abilityCasts` 也用类似的单词统计使用次数。我们的文件用的是按键，写在[技能](valorant-agents.md#英雄)的 `slot` 里：

| `damageItem` | `abilityCasts` | `slot` |
| --- | --- | --- |
| `GrenadeAbility` | `grenadeCasts` | `C` |
| `Ability1` | `ability1Casts` | `Q` |
| `Ability2` | `ability2Casts` | `E` |
| `Ultimate` | `ultimateCasts` | `X` |

旁边的 `damageType` 是 `Ability`（技能）、`Weapon`（武器）、`Bomb`（爆能器）、`Melee`（近战）或 `Fall`（坠落）。

有了英雄和 `slot`，就能查[技能的价格和持续时间](valorant-numbers.md#技能)。

### 回合结束时的称号

| `roundCeremony` | `ceremonies` 里的 `id` | 名称 |
| --- | --- | --- |
| `CeremonyAce` | `aceceremony` | 王牌精锐 |
| `CeremonyTeamAce` | `teamaceceremony` | 王牌小队 |
| `CeremonyClutch` | `clutchceremony` | 力克千钧 |
| `CeremonyCloser` | `closerceremony` | 终局者 |
| `CeremonyFlawless` | `flawlessceremony` | 完美团灭 |
| `CeremonyThrifty` | `thriftyceremony` | 高效火力 |
| `CeremonyDefault` | 没有 | 普通的回合 |

### 旧对局的段位

超凡段位是 2022 年 6 月 21 日随第五季加入的。在那之前，24 是源能战魂，没有 25。更早的对局请用当时版本的段位文件：[`val/04.11.00.720764/cdragon/ranks/zh_cn.json`](https://static.communitydragon.org/val/04.11.00.720764/cdragon/ranks/zh_cn.json)。

## 把击杀画到小地图上

每张地图的小地图图片在 `minimap` 里，`scale` 和 `offset` 是把对局里的位置换算成图片位置的数字。注意 `x` 和 `y` 要对调：对局里的 `y` 决定点离左边多远。

```text
left = y * scale.x + offset.x
top  = x * scale.y + offset.y
```

`left` 和 `top` 在 0 到 1 之间，乘以图片的尺寸就是像素位置。

```js
const onMinimap = ({ x, y }) => ({
  left: y * map.scale.x + map.offset.x,
  top: x * map.scale.y + map.offset.y,
});

const kills = match.roundResults
  .flatMap(({ playerStats }) => playerStats)
  .flatMap(({ kills }) => kills)
  .map(({ killer, victim, victimLocation }) => ({ killer, victim, ...onMinimap(victimLocation) }));

document.querySelector("#map").innerHTML = `<img src="${new URL(map.minimap, base)}">` + kills
  .map(({ left, top }) => `<i style="left: ${left * 100}%; top: ${top * 100}%"></i>`).join("");
```

`map` 和 `base` 来自上面的例子，[`#map` 的样式](../league/map-places.md#javascript)和英雄联盟的例子相同。这个公式也适用于 `plantLocation`、`defuseLocation` 和 `playerLocations[].location`。

13 张带部署区的地图有这些数字。团队乱斗和斗牛的地图在游戏里没有，所以 `scale` 和 `offset` 是 `null`。

### 报点

`callouts` 里有地图上各个地点的名称，每种语言都有，每个地点有一个坐标。离得最近的那个，就是事情发生的地方：

```js
const nearest = ({ x, y }) => map.callouts.reduce((best, next) =>
  Math.hypot(next.place.x - x, next.place.y - y) < Math.hypot(best.place.x - x, best.place.y - y) ? next : best);

const [kill] = match.roundResults.flatMap(({ playerStats }) => playerStats).flatMap(({ kills }) => kills);
const { area, name } = nearest(kill.victimLocation);
[area.name, name]; // ["中区", "蓝箱"]
```

对局数据里没有高度，所以在有上下两层的地图上，最近的名称可能是楼上或楼下的。要把报点画到图片上，用 `onMinimap(callout.place)`。

## 从 valorant-api.com 迁移

[valorant-api.com](https://valorant-api.com/) 是另一个社区项目。两边的 id 相同，因为都来自游戏。那里的 `language=zh-CN` 在这里是 `zh_cn`，`language=all` 对应[包含所有语言名称的文件](../league/names.md#所有语言在一个文件里)。

| 那里 | 这里的 `cdragon/` |
| --- | --- |
| `/v1/agents` | [`agents`](valorant-agents.md#英雄) |
| `/v1/weapons` | [`weapons`](valorant-agents.md#武器)，带[价格和武器数值](valorant-numbers.md#武器)，皮肤在 `skins` |
| `/v1/weapons/skins`、`skinlevels`、`skinchromas` | [`skins`](valorant-agents.md#皮肤)，里面有 `levels` 和 `colours` |
| `/v1/buddies`、`/v1/sprays` 和它们的 `levels` | [`buddies`、`sprays`](valorant-agents.md#收藏品)，里面有 `levels` |
| `/v1/playercards`、`/v1/playertitles`、`/v1/levelborders`、`/v1/flex` | [`cards`、`titles`、`borders`、`flex`](valorant-agents.md#收藏品) |
| `/v1/themes` | [`themes`](valorant-agents.md#皮肤系列) |
| `/v1/contenttiers` | [`tiers`](valorant-agents.md#品质护甲和货币) |
| `/v1/maps` | [`maps`](valorant-agents.md#地图和模式) |
| `/v1/gamemodes` | [`modes`](valorant-agents.md#地图和模式) |
| `/v1/competitivetiers` | [`ranks`](valorant-agents.md#段位)。更早的段位表在[旧版本](#旧对局的段位)里 |
| `/v1/seasons`、`/v1/seasons/competitive` | [`seasons`](valorant-seasons.md#赛季和幕)，排位部分在 `ranked` |
| `/v1/contracts` | [`passes`](valorant-seasons.md#通行证) |
| `/v1/bundles` | [`bundles`](valorant-seasons.md#皮肤套装) |
| `/v1/events` | [`events`](valorant-seasons.md#活动) |
| `/v1/missions`、`/v1/objectives` | [`missions`](valorant-seasons.md#任务)，目标在 `goals` |
| `/v1/ceremonies` | [`ceremonies`](#回合结束时的称号) |
| `/v1/gear`、`/v1/currencies` | [`shields`、`currencies`](valorant-agents.md#品质护甲和货币)，[护甲价格和护甲值](valorant-numbers.md#规则文件)在 `rules.json` 里 |
| `/v1/gamemodes/queues`、`/v1/gamemodes/equippables` | 没有列表，id 在 [`uuids.json`](#不知道是什么的-id) 里 |
| `/v1/version` | [`versions.json`](../getting-started/patches.md#怎样知道新版本已经准备好) |

有些字段的名称不同：

| 那里 | 这里 |
| --- | --- |
| `uuid` | `uuid`。我们的 `id` 是游戏内部的名称：`wushu` |
| `displayName` | `name` |
| `displayIcon` | `picture` 或 `icon`，英雄是 `portraits.icon`。这里是路径，前面要加上 `https://static.communitydragon.org/val/latest/` |
| `assetPath` | `asset`。比较之前请先把两者都转成小写 |
| `mapUrl` | 地图的 `path` |
| `xMultiplier`、`yMultiplier` | `scale.x`、`scale.y`。没有这些数字的地图，那里是 0，这里是 `null` |
| `xScalarToAdd`、`yScalarToAdd` | `offset.x`、`offset.y` |
| 报点的 `superRegionName`、`regionName`、`location` | `area.name`、`name`、`place` |
| `slot`：`Grenade`、`Ability1`、`Ability2`、`Ultimate` | `slot`：`C`、`Q`、`E`、`X` |

只有其中一边才有的内容：

| | |
| --- | --- |
| 只有那里有 | 段位的颜色，队列，`.gif` 动态喷漆，皮肤视频 |
| 只有这里有 | 从 `1.07` 起的每个版本，[语音](../sounds.md#无畏契约)，[3D 模型](valorant-models.md)，一个文件查出任何 id 是什么，以及[游戏自己的文件](valorant.md) |
| 两边都没有 | 皮肤在商店里的价格，以及套装里有什么。只有游戏的服务器知道 |
