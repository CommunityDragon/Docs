---
title: 配合 Riot API 使用
description: Riot API 对局数据里的每种 id，对应哪个文件里的名称和图片。
order: 13
---

# 配合 Riot API 使用

[Riot API](https://developer.riotgames.com/docs/lol) 返回的是 id：`championId` 103、`item0` 3089。这些 id 对应的名称和图片在 CommunityDragon 里。Riot API 需要自己申请密钥，这里不需要。

> [!NOTE]
> Riot API 不包括国服，查不到国服的玩家和对局。

## match-v5

所有文件都在 [`plugins/rcp-be-lol-game-data/global/zh_cn/v1/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/)。

| 对局里的字段 | 文件 | 匹配字段 | 名称 | 图片 |
| --- | --- | --- | --- | --- |
| `championId`、禁用 | `champion-summary.json` | `id` | `description` | `squarePortraitPath` |
| `item0` 到 `item6` | `items.json` | `id` | `name` | `iconPath` |
| `summoner1Id`、`summoner2Id` | `summoner-spells.json` | `id` | `name` | `iconPath` |
| `perks.styles[].style` | `perkstyles.json` 的 `styles` | `id` | `name` | `iconPath` |
| `perks.styles[].selections[].perk` | `perks.json` | `id` | `name` | `iconPath` |
| `perks.statPerks.offense`、`flex`、`defense` | `perks.json` | `id` | `name` | `iconPath` |
| `playerAugment1` 等 | `cherry-augments.json` | `id` | `nameTRA` | `augmentSmallIconPath` |
| `profileIcon` | `summoner-icons.json` | `id` | `title` | `default` 里的 `v1/profile-icons/{id}.jpg` |
| `queueId` | `queues.json` | `id` | `name` | |
| `mapId` | `maps.json` | `id` | `name` | [小地图](map-places.md) |

中文的英雄名在 `description` 里，`name` 是称号，说明见[英雄](champions.md)。

特殊的值：

- 装备是 `0` 表示空格子，强化符文是 `0` 也表示空位。
- 禁用是 `-1` 表示没有禁用，`champion-summary.json` 里有对应的条目。
- 拳头的文档说明，11.4 之前的 `championId` 可能有误。这时请用 `championName` 和 `alias` 比较，忽略大小写。
- `cherry-augments.json` 从 13.19 开始才有。[`cdragon/augments`](augments.md) 从 13.14 起就有斗魂竞技场的强化符文，还带有完整说明。

## 每个字段对应的短链接

如果只需要图片，用[短链接](../cdn.md#对局数据)就不用读取 JSON：先写 `https://cdn.communitydragon.org/`，再写原样的 `info.gameVersion`，最后是带有字段值的链接。不区分大小写。

```js
const CDN = "https://cdn.communitydragon.org";
const { gameVersion, participants } = match.info;

const pictures = participants.map((player) => ({
  champion: `${CDN}/${gameVersion}/champion/${player.championId}/square`,
  items: [0, 1, 2, 3, 4, 5, 6]
    .map((slot) => player[`item${slot}`])
    .filter(Boolean)
    .map((id) => `${CDN}/${gameVersion}/item/${id}`),
}));
```

| 字段 | 链接 | |
| --- | --- | --- |
| `championId` | `champion/{championId}/square` | |
| `item0` 到 `item6` | `item/{item0}` | |
| `summoner1Id`、`summoner2Id` | `summoner-spell/{summoner1Id}` | |
| `perks.styles[].style` | `perk-style/{style}` | |
| `perks.styles[].selections[].perk` | `perk/{perk}` | |
| `perks.statPerks.offense`、`flex`、`defense` | `stat-mod/{offense}` | |
| `playerAugment1` 等 | `augment/{playerAugment1}` | |
| `profileIcon` | `profile-icon/{profileIcon}` | |
| `teamPosition` | `position/{teamPosition}` | 没有位置的模式（例如极地大乱斗）里是空的 |
| `mapId` | `map/{mapId}` | |
| `gameMode` | `mode/{gameMode}` | |
| `queueId` | `queue/{queueId}/data` | 队列的名称，队列没有图片 |
| `teams[].objectives` | `objective/{key}/team/{teamId}` | 键是 `baron`、`dragon`、`riftHerald`、`tower`、`inhibitor`。`horde` 和 `atakhan` 请去掉 `/team/{teamId}`。`champion` 是击杀数，没有图片 |
| 时间线：`monsterType`、`monsterSubType` | `objective/{monsterSubType}` | 只有小龙才有 `monsterSubType` |
| 时间线：`buildingType` | `objective/{buildingType}` | 这个事件里的 `teamId` 是失去建筑的一方 |
| league-v4：`tier` | `rank/{tier}` | |
| champion-mastery-v4：`championLevel` | `mastery/{championLevel}` | |
| lol-challenges-v1：`challengeId`、`level` | `challenge/{challengeId}/level/{level}` | `level` 是 `NONE` 时没有图片 |
| tft-match-v1：`companion.item_ID` | `tactician/{item_ID}` | |

大部分链接加上 `/data?lang=zh_cn` 就能得到中文名称。如果某个版本的游戏里还没有这种图片，会返回 404；各种图标从哪个版本开始有，见[短链接](../cdn.md#对局数据)。

## 时间线里的位置

击杀、野怪和建筑的事件都带有 `position`（`x` 和 `y`），玩家的位置每分钟记录一次。[地图上的位置](map-places.md#把击杀画到小地图上)介绍了怎样把它们画到小地图上，有 JavaScript 和 Python 的例子，还能查到[哪座塔被摧毁了](map-places.md#哪座塔被摧毁了)。

## 使用对局所在的版本

名称、图片甚至整件装备都会变。用 `latest` 的文件读旧对局，会显示出玩家当时根本没见过的内容。`info.gameVersion` 能告诉你该用哪个文件夹：保留前两个数字。

```js
function folderFor(gameVersion) {
  const [major, minor] = gameVersion.split(".").map(Number);
  return `${major}.${minor}`;
}
folderFor("14.9.580.2108"); // "14.9"
```

没有 10.17 和 13.2 这两个文件夹，请改用 10.16 和 13.1。版本更新当天，对局的版本可能比最新的文件夹还新，在文件夹出现之前先用 `latest`。更多说明见[版本、latest 和 pbe](../getting-started/patches.md)。

## 完整的例子

下面的代码把一个版本的文件读取一次，然后给出一名玩家的各种名称和图片。文本来自 `zh_cn`，图片来自 `default`：

```js
const RAW = "https://raw.communitydragon.org";
const DATA = "plugins/rcp-be-lol-game-data/global";

function assetUrl(folder, path) {
  const rest = path.toLowerCase().replace("/lol-game-data/assets/", "");
  return `${RAW}/${folder}/${DATA}/default/${rest}`;
}

async function loadPatch(folder) {
  const load = async (name) => {
    const response = await fetch(`${RAW}/${folder}/${DATA}/zh_cn/v1/${name}.json`);
    if (!response.ok) throw new Error(`${response.status} ${response.url}`);
    const json = await response.json();
    return new Map((json.styles ?? json).map((entry) => [entry.id, entry]));
  };
  const [champions, items, spells, runes, trees] = await Promise.all(
    ["champion-summary", "items", "summoner-spells", "perks", "perkstyles"].map(load));
  return { folder, champions, items, spells, runes, trees };
}

function describe(patch, player) {
  const show = (table, id) => {
    const entry = table.get(id);
    if (!entry) return { id, name: `未知（${id}）`, icon: null };
    // 英雄条目的 name 是称号，名字在 description 里
    const name = (entry.squarePortraitPath && entry.description) || entry.name;
    return { id, name, icon: assetUrl(patch.folder, entry.iconPath ?? entry.squarePortraitPath) };
  };
  const slots = [0, 1, 2, 3, 4, 5, 6].map((n) => player[`item${n}`]).filter(Boolean);
  return {
    champion: show(patch.champions, player.championId),
    items: slots.map((id) => show(patch.items, id)),
    spells: [player.summoner1Id, player.summoner2Id].map((id) => show(patch.spells, id)),
    trees: player.perks.styles.map((style) => show(patch.trees, style.style)),
    runes: player.perks.styles.flatMap((style) => style.selections.map((s) => show(patch.runes, s.perk))),
  };
}
```

每个版本只读取一次，然后保存起来。这样，跨三个版本的对局记录一共只要 15 个请求，不管显示多少场对局。

## 其他接口

| 接口 | 字段 | 文件 |
| --- | --- | --- |
| summoner-v4 | `profileIconId` | `v1/profile-icons/{id}.jpg` |
| champion-mastery-v4 | `championId` | `champion-summary.json` |
| champion-v3（周免英雄） | `freeChampionIds` | `champion-summary.json` |
| spectator-v5 | `spell1Id`、`spell2Id` | `summoner-spells.json` |
| spectator-v5 | `perks.perkIds`、`perks.perkStyle`、`perks.perkSubStyle` | `perks.json`、`perkstyles.json` |
| lol-challenges-v1 | `challengeId` | [`challenges.json`](cosmetics.md#挑战)，也包含玩家获得的头衔 |
| tft-match-v1 | `character_id`、羁绊的 `name`、`itemNames` | [整理好的云顶之弈列表](../games/tft-numbers.md)里的 `id`，或者[大文件](../games/tft.md)里的 `apiName` |
| tft-match-v1 | `companion.item_ID` | [`companions.json`](cosmetics.md#小小英雄) 里的 `itemId` |

CommunityDragon 没有玩家数据：没有对局、段位，也没有玩家名称。这些要从 Riot API 获取。
