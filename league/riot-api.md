---
title: Riot API fields
description: Which file gives the name and picture for each id in Riot API match data.
order: 13
---

# Riot API fields

The [Riot API](https://developer.riotgames.com/docs/lol) answers with ids: `championId` 103, `item0` 3089. CommunityDragon has the names and pictures that belong to them. You need your own key for the Riot API, and no key here.

## match-v5

All files are in [`plugins/rcp-be-lol-game-data/global/default/v1/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/).

| Field in the match | File | Match on | Name | Picture |
| --- | --- | --- | --- | --- |
| `championId`, bans | `champion-summary.json` | `id` | `name` | `squarePortraitPath` |
| `item0` to `item6` | `items.json` | `id` | `name` | `iconPath` |
| `summoner1Id`, `summoner2Id` | `summoner-spells.json` | `id` | `name` | `iconPath` |
| `perks.styles[].style` | `perkstyles.json`, in `styles` | `id` | `name` | `iconPath` |
| `perks.styles[].selections[].perk` | `perks.json` | `id` | `name` | `iconPath` |
| `perks.statPerks.offense`, `flex`, `defense` | `perks.json` | `id` | `name` | `iconPath` |
| `playerAugment1` and so on | `cherry-augments.json` | `id` | `nameTRA` | `augmentSmallIconPath` |
| `profileIcon` | `summoner-icons.json` | `id` | `title` | `v1/profile-icons/{id}.jpg` |
| `queueId` | `queues.json` | `id` | `name` | |
| `mapId` | `maps.json` | `id` | `name` | [The minimap](map-places.md) |

Special values:

- An item of `0` is an empty slot. An augment of `0` is an empty slot too.
- A ban of `-1` is no ban. `champion-summary.json` has an entry for it.
- Before patch 11.4, Riot's docs say, `championId` can be wrong. Use `championName` there and compare it with `alias`, without looking at case.
- `cherry-augments.json` exists since 13.19. [`cdragon/augments`](augments.md) has Arena's augments since 13.14, with their texts.

## Short links for every field

If you only need the picture, a [short link](../cdn.md#match-data) saves you the JSON: `https://cdn.communitydragon.org/`, then `info.gameVersion` as it is, then the link with the value of the field. Letter case does not matter.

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

| Field | Link | |
| --- | --- | --- |
| `championId` | `champion/{championId}/square` | |
| `item0` to `item6` | `item/{item0}` | |
| `summoner1Id`, `summoner2Id` | `summoner-spell/{summoner1Id}` | |
| `perks.styles[].style` | `perk-style/{style}` | |
| `perks.styles[].selections[].perk` | `perk/{perk}` | |
| `perks.statPerks.offense`, `flex`, `defense` | `stat-mod/{offense}` | |
| `playerAugment1` and so on | `augment/{playerAugment1}` | |
| `profileIcon` | `profile-icon/{profileIcon}` | |
| `teamPosition` | `position/{teamPosition}` | Empty in modes without positions, such as ARAM |
| `mapId` | `map/{mapId}` | |
| `gameMode` | `mode/{gameMode}` | |
| `queueId` | `queue/{queueId}/data` | The name; a queue has no picture |
| `teams[].objectives` | `objective/{key}/team/{teamId}` | The keys are `baron`, `dragon`, `riftHerald`, `tower`, `inhibitor`. For `horde` and `atakhan` leave out `/team/{teamId}`. `champion` counts kills and has no picture |
| Timeline: `monsterType`, `monsterSubType` | `objective/{monsterSubType}` | `monsterSubType` is only there for dragons |
| Timeline: `buildingType` | `objective/{buildingType}` | `teamId` in this event is the team that lost the building |
| league-v4: `tier` | `rank/{tier}` | |
| champion-mastery-v4: `championLevel` | `mastery/{championLevel}` | |
| lol-challenges-v1: `challengeId`, `level` | `challenge/{challengeId}/level/{level}` | A `level` of `NONE` has no picture |
| tft-match-v1: `companion.item_ID` | `tactician/{item_ID}` | |

Most of them give the name with `/data` at the end, in the language of `?lang=`. A patch from before a picture existed gives a 404; [the page about short links](../cdn.md#match-data) says since when there are icons.

## Positions in the timeline

Kills, monsters and buildings have a `position` with `x` and `y`, and players have one every minute. [Places on the map](map-places.md#put-kills-on-the-minimap) turns them into dots on the minimap, with an example in JavaScript and in Python. It also says [which tower fell](map-places.md#which-tower-fell).

## Use the patch of the match

Names, pictures and even whole items change. If you read an old match with the files of `latest`, you show things the player never saw. `info.gameVersion` tells you the right folder: keep the first two numbers.

```js
function folderFor(gameVersion) {
  const [major, minor] = gameVersion.split(".").map(Number);
  return `${major}.${minor}`;
}
folderFor("14.9.580.2108"); // "14.9"
```

There is no folder for 10.17 and 13.2; use 10.16 and 13.1. On patch day a match can be newer than the newest folder; use `latest` until the folder is there. [Patches](../getting-started/patches.md) has more on this.

## Complete example

This loads the files of one patch once and gives names and pictures for a participant:

```js
const RAW = "https://raw.communitydragon.org";
const DATA = "plugins/rcp-be-lol-game-data/global/default";

function assetUrl(folder, path) {
  const rest = path.toLowerCase().replace("/lol-game-data/assets/", "");
  return `${RAW}/${folder}/${DATA}/${rest}`;
}

async function loadPatch(folder) {
  const load = async (name) => {
    const response = await fetch(`${RAW}/${folder}/${DATA}/v1/${name}.json`);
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
    if (!entry) return { id, name: `Unknown (${id})`, icon: null };
    return { id, name: entry.name, icon: assetUrl(patch.folder, entry.iconPath ?? entry.squarePortraitPath) };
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

Load each patch once and keep it. A match history over three patches is then 15 requests, no matter how many matches it shows.

## Other endpoints

| Endpoint | Field | File |
| --- | --- | --- |
| summoner-v4 | `profileIconId` | `v1/profile-icons/{id}.jpg` |
| champion-mastery-v4 | `championId` | `champion-summary.json` |
| champion-v3 (rotation) | `freeChampionIds` | `champion-summary.json` |
| spectator-v5 | `spell1Id`, `spell2Id` | `summoner-spells.json` |
| spectator-v5 | `perks.perkIds`, `perks.perkStyle`, `perks.perkSubStyle` | `perks.json`, `perkstyles.json` |
| lol-challenges-v1 | `challengeId` | [`challenges.json`](cosmetics.md#challenges), with the titles players earn |
| tft-match-v1 | `character_id`, trait `name`, `itemNames` | `id` in [TFT's finished lists](../games/tft-numbers.md), `apiName` in the [big TFT file](../games/tft.md) |
| tft-match-v1 | `companion.item_ID` | `itemId` in [`companions.json`](cosmetics.md#little-legends-and-chibis) |

CommunityDragon has no player data: no matches, ranks or names of players. That is what the Riot API is for.
