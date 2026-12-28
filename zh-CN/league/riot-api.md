---
title: 配合 Riot API 使用
description: Riot API 对局数据里的每种 id，对应哪个文件里的名称和图片。
order: 11
---

# 配合 Riot API 使用

[Riot API](https://developer.riotgames.com/docs/lol) 返回的是 id：`championId` 103、`item0` 3089。这些 id 对应的名称和图片在 CommunityDragon 里。Riot API 需要自己申请密钥，这里不需要。

> [!NOTE]
> Riot API 不提供国服的数据。国服对局里的英雄、装备、符文等 id 和其他地区相同，所以只要能拿到这些 id，下面的对应关系同样适用。

## match-v5

所有文件都在 [`plugins/rcp-be-lol-game-data/global/zh_cn/v1/`](https://raw.communitydragon.org/cn/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/)。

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
| `mapId` | `maps.json` | `id` | `name` | |

中文的英雄名在 `description` 里，`name` 是称号，原因见[英雄](champions.md)。

特殊的值：

- 装备是 `0` 表示空格子，强化符文是 `0` 也表示空位。
- 禁用是 `-1` 表示没有禁用，`champion-summary.json` 里有对应的条目。
- 拳头的文档说明，11.4 之前的 `championId` 可能有误。这时请用 `championName` 和 `alias` 比较，忽略大小写。
- `cherry-augments.json` 从 13.19 开始才有。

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
| lol-challenges-v1 | `challengeId` | [`challenges.json`](cosmetics.md#成就) |
| tft-match-v1 | `character_id`、羁绊的 `name`、`itemNames` | [云顶之弈文件里的 `apiName`](../games/tft.md) |

CommunityDragon 没有玩家数据：没有对局、段位，也没有玩家名称。这些要从 Riot API 获取。
