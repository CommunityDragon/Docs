---
title: VALORANT match data
description: Turn the ids of a VALORANT match into names and pictures in any language, put kills on the minimap, and find what you know from valorant-api.com.
order: 2.2
---

# VALORANT match data

A match from the Riot API is full of ids: `e370fa57-4757-3604-3648-499e1f642d3f` is Gekko. The files in `https://static.communitydragon.org/val/latest/cdragon/` have the names and pictures for them, in 18 languages. For the Riot API you need your own key, for these files you need none.

## Which file has this id

Each file is at `cdragon/{file}/{language}.json`, for example [`cdragon/agents/en_us.json`](https://static.communitydragon.org/val/latest/cdragon/agents/en_us.json).

| Field in the match | File | Field in the file |
| --- | --- | --- |
| `players[].characterId` | [`agents`](https://static.communitydragon.org/val/latest/cdragon/agents/en_us.json) | `uuid` |
| `matchInfo.mapId` | [`maps`](https://static.communitydragon.org/val/latest/cdragon/maps/en_us.json) | `path` |
| `matchInfo.gameMode` | [`modes`](https://static.communitydragon.org/val/latest/cdragon/modes/en_us.json) | `path` |
| `matchInfo.seasonId` | [`seasons`](https://static.communitydragon.org/val/latest/cdragon/seasons/en_us.json) | `uuid`. It is the act |
| `players[].competitiveTier` | [`ranks`](https://static.communitydragon.org/val/latest/cdragon/ranks/en_us.json) | `number`. For matches before `5.00` see [below](#ranks-of-old-matches) |
| `players[].playerCard` | [`cards`](https://static.communitydragon.org/val/latest/cdragon/cards/en_us.json) | `uuid` |
| `players[].playerTitle` | [`titles`](https://static.communitydragon.org/val/latest/cdragon/titles/en_us.json) | `uuid` |
| `economy.weapon` of a player in a round | [`weapons`](https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json) | `uuid`, **in capitals in the match** |
| `economy.armor` | [`shields`](https://static.communitydragon.org/val/latest/cdragon/shields/en_us.json) | `uuid`, **in capitals in the match**. Empty without a shield |
| `finishingDamage.damageItem` of a kill | [`weapons`](https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json) | `uuid`, **in capitals in the match**. It can be the word for [an ability](#abilities) too |
| `roundResults[].roundCeremony` | [`ceremonies`](https://static.communitydragon.org/val/latest/cdragon/ceremonies/en_us.json) | `id`, [written a little differently](#ceremonies) |

> [!IMPORTANT]
> The ids of weapons and shields are in capitals in a match and in small letters in our files. Write every id in small letters before you look it up.

Once you have the weapon, `stats.primary.damage` gives its damage by distance. Use the shield's `id` to find its `amount` and `price` in `rules.json`. [How many hits can you survive?](valorant-numbers.md)

The same `uuid` is in the other answers of the Riot API: the `id` of an act in val-content-v1 and the `actId` in val-ranked-v1 are in `seasons`.

## Names in any language

This names what is in a match in Chinese. For another language, change `zh_cn` to [one of the 18](valorant-agents.md#languages).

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
[map.name, mode.name, season.name, act.name];
// ["森寒冬港", "爆能快攻", "第三季", "第一幕"], in en_us ["Icebox", "Spike Rush", "EPISODE 3", "ACT I"]

const players = match.players.map((player) => {
  const agent = find(agents, player.characterId);
  return {
    agent: agent.name,
    picture: new URL(agent.portraits.icon, base).href,
    rank: ranks.find(({ number }) => number === player.competitiveTier)?.name,
  };
});

find(weapons, "9C82E19D-4575-0200-1A81-3EACF00CF872").name; // "狂徒", the Vandal
```

Load each file once and keep it. These six are 230 KB together. `latest` also knows what is in old matches: agents, maps and acts stay in the files.

If you only need a picture, a [short link](../cdn.md#valorant) saves you the files: [`cdn.communitydragon.org/val/latest/agent/e370fa57-4757-3604-3648-499e1f642d3f/square`](https://cdn.communitydragon.org/val/latest/agent/e370fa57-4757-3604-3648-499e1f642d3f/square).

### An id you do not know

[`cdragon/uuids.json`](https://static.communitydragon.org/val/latest/cdragon/uuids.json) says what every id is of. It is one file for all languages, 1.7 MB:

```js
const { uuids } = await (await fetch(`${base}cdragon/uuids.json`)).json();

uuids["9c82e19d-4575-0200-1a81-3eacf00cf872"]; // { kind: "weapons", id: "ak" }
uuids["0041b790-4728-aa5e-aec2-99a1ee729072"]; // { kind: "agents", id: "iris", ability: "Q" }
```

<!-- check https://static.communitydragon.org/val/latest/cdragon/uuids.json uuids{} -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string, null | The file. `null` for things we have no list of, such as queues. `roles` are in `role` of the agents |
| `id` | string, null | The entry in that file. `null` for something that is in none of our lists, such as the Spike or the "no title" of a player |
| `level`, `colour` | string, optional | The level or the colour of a skin, or the level of a spray or gun buddy. What a player owns is a level |
| `ability` | string, optional | The key of the ability |
| `part` | string, optional | `ranked` for the ranked part of an act |
| `name` | string, null, optional | Only when `id` is `null`: the game's name in English |
| `asset` | string, optional | Only when `id` is `null`: its place in the game |

For a single id you need no file: cdn has [a link](../cdn.md#valorant) with the data of anything by its id, [`uuid/9c82e19d-4575-0200-1a81-3eacf00cf872/data`](https://cdn.communitydragon.org/val/latest/uuid/9c82e19d-4575-0200-1a81-3eacf00cf872/data). Add `?lang=zh_cn` for another language, and leave out `/data` for the picture.

A `uuid` stays the same from version to version. That is why the ids of a match from 2020 are in the file of today.

### Abilities

A kill with an ability has a word in `damageItem`, and `stats.abilityCasts` counts them by such words. Our files have the key instead, in `slot` of an [ability](valorant-agents.md#agents):

| `damageItem` | `abilityCasts` | `slot` |
| --- | --- | --- |
| `GrenadeAbility` | `grenadeCasts` | `C` |
| `Ability1` | `ability1Casts` | `Q` |
| `Ability2` | `ability2Casts` | `E` |
| `Ultimate` | `ultimateCasts` | `X` |

The `damageType` beside it says `Ability`, `Weapon`, `Bomb`, `Melee` or `Fall`.

With the agent and the `slot`, you can look up [what the ability costs and how long it lasts](valorant-numbers.md#abilities).

### Ceremonies

| `roundCeremony` | `id` in `ceremonies` |
| --- | --- |
| `CeremonyAce` | `aceceremony` |
| `CeremonyTeamAce` | `teamaceceremony` |
| `CeremonyClutch` | `clutchceremony` |
| `CeremonyCloser` | `closerceremony` |
| `CeremonyFlawless` | `flawlessceremony` |
| `CeremonyThrifty` | `thriftyceremony` |
| `CeremonyDefault` | None, a round like any other |

### Ranks of old matches

Ascendant came with Episode 5, on 21 June 2022. Before that, 24 was Radiant and there was no 25. For older matches take the ranks from a file of that time: [`val/04.11.00.720764/cdragon/ranks/en_us.json`](https://static.communitydragon.org/val/04.11.00.720764/cdragon/ranks/en_us.json).

## Kills on the minimap

Every map has its minimap in `minimap`, and in `scale` and `offset` the numbers to get from a place in the match to a place in the picture. `x` and `y` change places: the `y` of the match decides how far a dot is from the left.

```text
left = y * scale.x + offset.x
top  = x * scale.y + offset.y
```

`left` and `top` go from 0 to 1. Multiply them with the size of your picture.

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

`map` and `base` are from the example above, and the [styles for `#map`](../league/map-places.md#javascript) are the same as for League. The formula works for `plantLocation`, `defuseLocation` and `playerLocations[].location` too.

The 13 maps with sites have these numbers. On those of Team Deathmatch and Skirmish, `scale` and `offset` are `null`: the game has none.

### Callouts

`callouts` has the names of the places on a map, in every language, each with one point. The nearest one says where something happened:

```js
const nearest = ({ x, y }) => map.callouts.reduce((best, next) =>
  Math.hypot(next.place.x - x, next.place.y - y) < Math.hypot(best.place.x - x, best.place.y - y) ? next : best);

const [kill] = match.roundResults.flatMap(({ playerStats }) => playerStats).flatMap(({ kills }) => kills);
const { area, name } = nearest(kill.victimLocation);
[area.name, name]; // ["中区", "蓝箱"], in en_us ["Mid", "Blue"]
```

A match has no height, so on a map with two floors the nearest name can be the one above or below. To put a callout on the picture, use `onMinimap(callout.place)`.

## Coming from valorant-api.com

[valorant-api.com](https://valorant-api.com/) is another community project. The ids are the same, because both take them from the game. Its `language=zh-CN` is our `zh_cn`, and instead of `language=all` there is [one file with the names in all languages](../league/names.md#all-languages-in-one-file).

| There | Here, in `cdragon/` |
| --- | --- |
| `/v1/agents` | [`agents`](valorant-agents.md#agents) |
| `/v1/weapons` | [`weapons`](valorant-agents.md#weapons) with [`price` and `stats`](valorant-numbers.md#weapons), and their skins in `skins` |
| `/v1/weapons/skins`, `skinlevels`, `skinchromas` | [`skins`](valorant-agents.md#skins) with `levels` and `colours` |
| `/v1/buddies`, `/v1/sprays` and their `levels` | [`buddies`, `sprays`](valorant-agents.md#collectibles) with `levels` |
| `/v1/playercards`, `/v1/playertitles`, `/v1/levelborders`, `/v1/flex` | [`cards`, `titles`, `borders`, `flex`](valorant-agents.md#collectibles) |
| `/v1/themes` | [`themes`](valorant-agents.md#themes) |
| `/v1/contenttiers` | [`tiers`](valorant-agents.md#tiers-shields-and-currencies) |
| `/v1/maps` | [`maps`](valorant-agents.md#maps-and-modes) |
| `/v1/gamemodes` | [`modes`](valorant-agents.md#maps-and-modes) |
| `/v1/competitivetiers` | [`ranks`](valorant-agents.md#ranks). The older tables are in the [older versions](#ranks-of-old-matches) |
| `/v1/seasons`, `/v1/seasons/competitive` | [`seasons`](valorant-seasons.md#seasons-and-acts), with the ranked part in `ranked` |
| `/v1/contracts` | [`passes`](valorant-seasons.md#passes) |
| `/v1/bundles` | [`bundles`](valorant-seasons.md#bundles) |
| `/v1/events` | [`events`](valorant-seasons.md#events) |
| `/v1/missions`, `/v1/objectives` | [`missions`](valorant-seasons.md#missions), with the objectives in `goals` |
| `/v1/ceremonies` | [`ceremonies`](#ceremonies) |
| `/v1/gear`, `/v1/currencies` | [`shields`, `currencies`](valorant-agents.md#tiers-shields-and-currencies), and [shield prices and amounts](valorant-numbers.md#match-rules) in `rules.json` |
| `/v1/gamemodes/queues`, `/v1/gamemodes/equippables` | No list. Their ids are in [`uuids.json`](#an-id-you-do-not-know) |
| `/v1/version` | [`versions.json`](../getting-started/patches.md#know-when-a-new-version-is-ready) |

Some fields have other names:

| There | Here |
| --- | --- |
| `uuid` | `uuid`. Our `id` is the game's own name: `wushu` |
| `displayName` | `name` |
| `displayIcon` | `picture`, `icon`, or for an agent `portraits.icon`. Ours is a path: put `https://static.communitydragon.org/val/latest/` in front |
| `assetPath` | `asset`. Write both in small letters to compare them |
| `mapUrl` | `path` of a map |
| `xMultiplier`, `yMultiplier` | `scale.x`, `scale.y`. A map without them has 0 there and `null` here |
| `xScalarToAdd`, `yScalarToAdd` | `offset.x`, `offset.y` |
| `superRegionName`, `regionName`, `location` of a callout | `area.name`, `name`, `place` |
| `slot`: `Grenade`, `Ability1`, `Ability2`, `Ultimate` | `slot`: `C`, `Q`, `E`, `X` |

What only one of them has:

| | |
| --- | --- |
| Only there | The colours of the ranks, queues, moving sprays as `.gif`, videos of skins |
| Only here | Every version since `1.07`, [voice lines](../sounds.md#valorant), [3D models](valorant-models.md), what an id is of in one file, and [the game's own files](valorant.md) |
| Neither | What a skin costs in the shop, and what is in a bundle. Only the game's servers know that |
