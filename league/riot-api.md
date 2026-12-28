---
title: Riot API fields
description: Which file gives the name and picture for each id in Riot API match data.
order: 11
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
| `mapId` | `maps.json` | `id` | `name` | |

Special values:

- An item of `0` is an empty slot. An augment of `0` is an empty slot too.
- A ban of `-1` is no ban. `champion-summary.json` has an entry for it.
- Before patch 11.4, Riot's docs say, `championId` can be wrong. Use `championName` there and compare it with `alias`, without looking at case.
- `cherry-augments.json` exists since 13.19.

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
| lol-challenges-v1 | `challengeId` | [`challenges.json`](cosmetics.md#challenges) |
| tft-match-v1 | `character_id`, trait `name`, `itemNames` | [`apiName` in the TFT file](../games/tft.md) |

CommunityDragon has no player data: no matches, ranks or names of players. That is what the Riot API is for.
