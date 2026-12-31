---
title: VALORANT weapon and ability numbers
description: Damage by distance, shots a shield lets you survive, ability prices and cooldowns, the rules of a round and what each patch changed.
order: 2.4
---

# VALORANT weapon and ability numbers

To look things up without a program, open [the weapon table](https://explore.communitydragon.org/val/latest/?view=agents&show=numbers) on explore: every gun with its numbers, up to three side by side, and the shots each needs to kill. [Balance changes](https://explore.communitydragon.org/val/latest/?view=agents&show=patches) and [match rules](https://explore.communitydragon.org/val/latest/?view=agents&show=rules) have pages too. They all use the files below.

## Damage by distance

How many hits from a Phantom can you survive with Heavy Armor? At full health, **three body hits up close and four farther away**. The damage drops at 20 metres.

| Distance | Head | Body | Legs | Body hits you survive |
| --- | --- | --- | --- | --- |
| Under 20 m | 156 | 39 | 33 | 3 |
| 20 m and up | 140 | 35 | 29 | 4 |

Take `stats.primary.damage` of the Phantom (`carbine`) in [weapons](https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json). For a target at a given distance in metres, take the last entry whose `from` does not exceed that distance. A `to` of `null` means the range has no end.

Add `health` (100) and the shield's `amount` (50) from [rules.json](https://static.communitydragon.org/val/latest/cdragon/rules.json). Divide by the damage of one hit and round up for the hit that kills. You survive one fewer. This assumes every shot hits the body directly and the player gets no healing between hits.

### JavaScript

```js
const base = "https://static.communitydragon.org/val/latest/cdragon/";
const load = async path => (await fetch(base + path)).json();
const { weapons } = await load("weapons/en_us.json");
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

gun = next(w for w in load("weapons/en_us.json")["weapons"] if w["id"] == "carbine")
rules = load("rules.json")
armor = next(s for s in rules["shields"] if s["id"] == "heavyarmor")

for hit in gun["stats"]["primary"]["damage"]:
    survived = (rules["health"] + armor["amount"] - 1) // hit["body"]
    print(hit["from"], hit["to"], hit["body"], survived)
```

The game drops the fraction for head and leg damage. These numbers come from the gun itself. The shop text sometimes shows an older value.

For a shotgun the damage is for **one pellet**. Count only the pellets that hit, each at the part of the body it hit.

## Abilities

How long does Omen's smoke last, and when can he use it again? Find Omen (`wraith`) in [agents](https://static.communitydragon.org/val/latest/cdragon/agents/en_us.json), then his E. This uses `load` from the JavaScript above.

```js
const { agents } = await load("agents/en_us.json");
const omen = agents.find(a => a.id === "wraith");
const smoke = omen.abilities.find(a => a.slot === "E");
const duration = smoke.numbers.find(n => n.key === "duration");
console.log(duration.value, duration.unit); // 14.7 seconds
console.log(smoke.cooldown);               // 40
```

Omen starts the round with one free charge of Dark Cover and can buy a second for 150 credits. Astra buys stars, so look on her passive for their price. Reyna's Devour and Dismiss share their charges.

Use `key` in your code and `name` on the screen. The same key means the same thing on every agent. For a percentage, `value` is the change. Sage's Slow Orb has `slow` of 50, so it slows by 50%.

## Rules

[rules.json](https://static.communitydragon.org/val/latest/cdragon/rules.json) is the same in every language. For example, `spike.fuse` gives you 45 seconds from planting to the explosion. To see how much time you need for a full defuse, read `spike.defuse` (7 seconds).

For a standard match, use the rules at the top. For another mode, look up its `id` in `modes` and replace only the fields it gives. Spike Rush (`spikerush`) changes `rounds.time` to 80 seconds and keeps the standard `rounds.afterRound`.

For the names and pictures of [shields](valorant-agents.md#tiers-shields-and-currencies) and [modes](valorant-agents.md#maps-and-modes), match their `id`. [VALORANT match data](valorant-match-data.md) shows how to start with a `uuid` from a match.

## What changed in a patch

For the numbers of a particular version, put its full name in place of `latest`. In [13.10](https://static.communitydragon.org/val/13.10.00.5893614/cdragon/weapons/en_us.json) the Warden fired 6.5 shots a second. In [13.11](https://static.communitydragon.org/val/13.11.00.6022148/cdragon/weapons/en_us.json) it went up to 7, and its wall penetration went from `medium` to `high`.

Versions go back to `1.07`, and each has its own numbers. To see what a patch changed, use the history files. They are in `latest` only and cover all versions.

| File in `val/latest/` | What it holds |
| --- | --- |
| `cdragon/history/weapons/{language}/{id}.json` | One weapon, such as [the Vandal](https://static.communitydragon.org/val/latest/cdragon/history/weapons/en_us/ak.json) (`ak`) |
| `cdragon/history/agents/{language}/{id}.json` | One agent, such as [Jett](https://static.communitydragon.org/val/latest/cdragon/history/agents/en_us/wushu.json) (`wushu`) |
| `cdragon/history/changes/{language}.json` | [Every patch](https://static.communitydragon.org/val/latest/cdragon/history/changes/en_us.json) that changed a weapon, an agent or a rule, with all its changes |

Use the `id` from [weapons or agents](valorant-agents.md), and the same [language](valorant-agents.md#languages). Names are today's names. For one weapon or agent, check `notKnown` first. A version in that list has no reliable data. Then read `versions` from the top. The first entry at or before the patch you want has its numbers in `data`.

## Fields

The files with the numbers of one version are `cdragon/weapons/{language}.json`, `cdragon/agents/{language}.json` and `cdragon/rules.json`. Their [TypeScript types](../types.md) are `ValorantWeaponsFile`, `ValorantAgentsFile` and `ValorantRules`.

### Weapons

Each [weapon](valorant-agents.md#weapons) has a `price` in credits and these fields in `stats`. Times are in seconds, distances in metres and speeds in metres per second.

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json weapons[].stats -->

| Field | Type | Meaning |
| --- | --- | --- |
| `magazine`, `reserve` | number, null | Bullets in a full magazine and in reserve |
| `equip`, `quickEquip` | number | Time until you can fire when switching from another gun, or from the knife or an ability |
| `reload` | number, null | From an empty magazine until you can fire again |
| `reloadNotEmpty` | number, null | Time to reload the Outlaw with a bullet left |
| `reloadStart`, `reloadShell` | number, null | Time to start reloading the Bucky or Marshal and time for each round you put in |
| `speed` | number | How fast you run with it |
| `automatic` | boolean, null | Whether holding the button keeps firing |
| `wallPenetration` | string, null | `low`, `medium` or `high` |
| `primary` | object | Left mouse button |
| `secondary` | object, null | Right mouse button, `null` if it does nothing |

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json weapons[].stats.primary -->

| Field of `primary` | Type | Meaning |
| --- | --- | --- |
| `fireRate` | number, null | Shots per second |
| `fireRateMost`, `fireRateMostAfter` | number, null | The Odin's top fire rate and when it reaches that rate during sustained fire |
| `pellets` | number, null | Pellets in one shot |
| `damage` | object[] | Damage per pellet by distance |
| `damageFromBehind` | number, null | Damage of a knife hit from behind |
| `spread` | object, null | Spread in degrees |

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json weapons[].stats.secondary -->

| Field of `secondary` | Type | Meaning |
| --- | --- | --- |
| `type` | string | `aim`, `burst` (Classic), `airBurst` (Bucky) or `hit` (knife) |
| `zoom` | number[] | Magnification at each step of aiming |
| `speed` | number, null | How fast you move while aiming |
| `fireRate` | number, null | Shots per second, including the pauses between bursts |
| `burst` | object, null | Shots in a burst (`shots`), shots per second within it (`fireRate`) and seconds between bursts (`pause`) |
| `burstDistance` | number, null | How far the Bucky's shell goes before it bursts. Measure its pellet damage from there |
| `pellets` | number, null | Pellets in one shot |
| `damage` | object[] | Damage per pellet by distance |
| `damageFromBehind` | number, null | Damage of a knife hit from behind |
| `spread` | object, null | Spread in degrees |

Both buttons use the same fields for `damage` and `spread`.

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json weapons[].stats.primary.damage[] -->

| Field of a damage range | Type | Meaning |
| --- | --- | --- |
| `from` | number | Start of the range in metres |
| `to` | number, null | Start of the next range, `null` for the last one |
| `head`, `body`, `legs` | number | Damage to each part of the body |

<!-- check https://static.communitydragon.org/val/latest/cdragon/weapons/en_us.json weapons[].stats.secondary.spread -->

| Field of `spread` | Type | Meaning |
| --- | --- | --- |
| `standing` | number | First shot while standing still |
| `crouching` | number, null | First shot while crouching without moving |
| `crouchWalking`, `walking`, `running`, `jumping` | number, null | How much moving **adds** to the spread |

### Ability numbers

The [fields of an ability](valorant-agents.md#agents) give its price, charges, cooldown, kills and ultimate points. Each entry in `numbers` describes one more number. For example, Spycam has a different cooldown when Cypher takes it back (`reclaimCooldown`) and when somebody destroys it (`destroyCooldown`).

<!-- check https://static.communitydragon.org/val/latest/cdragon/agents/en_us.json agents[].abilities[].numbers[] -->

| Field of a number | Type | Meaning |
| --- | --- | --- |
| `key` | string | A stable name such as `duration` or `radius` |
| `name` | string | A label for display, in Chinese for `zh_cn` and `zh_tw`, otherwise in English |
| `value` | number | The number in the given unit |
| `unit` | string | `seconds`, `metres`, `metresPerSecond`, `degrees`, `damage`, `damagePerSecond`, `damagePerMetre`, `health`, `healthPerSecond`, `percent`, `shotsPerSecond` or `count` |

### Match rules

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `version` | string | The full version of the game |
| `health` | number | Health at the start of a round |
| `shields` | object[] | What each shield costs and how much damage it takes |
| `speed` | object | Metres per second when `running`, `walking` or `crouching` |
| `spike` | object | Times, range and damage of the Spike |
| `rounds` | object | Length of a round and of each half |
| `ultimatePoints` | object | Points for a `kill`, a `death`, a `plant` or a `defuse` |
| `money` | object | Credits at the start and what you earn |
| `modes` | object[] | What each mode changes |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json shields[] -->

| Field of a shield | Type | Meaning |
| --- | --- | --- |
| `id` | string | The same as in the list of shields |
| `price` | number | Credits to buy it |
| `amount` | number | Damage it can absorb when full |
| `takes` | number | Percent of each hit that goes to the shield while it lasts |
| `store` | number, optional | How much the Regen Shield can restore in all |
| `refillAfter` | number, optional | Seconds without taking damage before it starts refilling |
| `refillPerSecond` | number, optional | Shield points restored per second |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json spike -->

| Field of `spike` | Type | Meaning |
| --- | --- | --- |
| `plant`, `defuse` | number | Seconds to plant or fully defuse |
| `defuseReach` | number | How close you must be to defuse, in metres |
| `fuse` | number | Seconds from planting to the explosion |
| `damage` | number | Damage anywhere inside the blast |
| `radius`, `spreadsFor` | number | How far the blast goes in metres and how many seconds it takes to get there |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json rounds -->

| Field of `rounds` | Type | Meaning |
| --- | --- | --- |
| `buyTime`, `time`, `afterRound` | number | Seconds to buy, to play and to wait after a round |
| `timeout` | number, optional | Seconds in a timeout |
| `buyAfterStart` | number | Seconds you can still buy after the round starts |
| `perHalf` | number | Rounds in a half |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json money -->

| Field of `money` | Type | Meaning |
| --- | --- | --- |
| `start`, `overtime` | number | Credits you start a half or overtime with |
| `win`, `kill` | number | Credits for a round won or a kill |
| `plant` | number, optional | Credits for planting the Spike |
| `loss` | number[] | Credits for the first, second and third loss in a row. Further losses pay the last amount |
| `survivedLoss` | number, optional | Credits for a round you lose but survive |
| `most` | number | The most credits you can hold |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json modes[] -->

| Field of a mode | Type | Meaning |
| --- | --- | --- |
| `id` | string | The same as in the list of modes |
| `rounds` | object | Round times and what wins the match |
| `ultimatePoints` | object, optional | Points for a `kill` or a `death` |
| `money` | object, optional | Credits for each round (`byRound`) and the winner's bonus (`byRoundWinner`) |

<!-- check https://static.communitydragon.org/val/latest/cdragon/rules.json modes[].rounds -->

| Field of a mode's `rounds` | Type | Meaning |
| --- | --- | --- |
| `firstBuyTime` | number, optional | Seconds to buy in the first round |
| `buyTime`, `time`, `afterRound` | number, optional | Seconds to buy, to play and to wait after a round |
| `perHalf` | number, optional | Rounds in a half |
| `roundsToWin`, `killsToWin`, `levelsToWin` | number, optional | Rounds, kills or levels needed to win |
| `respawn` | number, optional | Seconds until you come back after a death |
| `stages` | number[], optional | Length of each stage in seconds |

### History

<!-- check https://static.communitydragon.org/val/latest/cdragon/history/weapons/en_us/ak.json . -->

| Field of a weapon or agent history | Type | Meaning |
| --- | --- | --- |
| `first` | string | The oldest version covered |
| `notKnown` | string[] | Versions that could not be read, including `11.00.00.3635925` |
| `versions` | object[] | One entry for each version that changed something, newest first |

<!-- check https://static.communitydragon.org/val/latest/cdragon/history/weapons/en_us/ak.json versions[] -->

| Field of a version | Type | Meaning |
| --- | --- | --- |
| `version` | string | The first version with these numbers. They stay until the next entry above |
| `between` | string[], null | The versions on either side of a gap if the exact patch is unknown |
| `data` | object, null | The weapon or agent's numbers then, `null` if it was absent |
| `changes` | object[] | What changed from the previous version |

In `history/changes/{language}.json`, each patch has `version` and `between` too.

<!-- check https://static.communitydragon.org/val/latest/cdragon/history/changes/en_us.json versions[] -->

| Field of a patch | What it holds |
| --- | --- |
| `agents`, `weapons` | Each entry has `id`, `name`, `what` (`changed`, `new` or `gone`) and `changes` |
| `rules` | Changes to the rules. Where a mode or shield is involved, `of` tells you which one |

| Field of a change | Meaning |
| --- | --- |
| `key`, `name`, `unit` | Which number changed, its label and its unit |
| `from`, `to` | The old and new values |
| `ability` | For an agent, the name of the ability |
| `mode` | For a change to one button, `primary` or `secondary` |

The same changes, next to what else a version changed, are in [the list of changes](../league/changes.md#the-numbers-of-a-valorant-match).

An ability that moves to another key has a change to `slot`. Its numbers follow it to the new key. If an older file lacks a number, its first appearance alone does not count as a change.

## What is missing

The game gives recoil as curves for how the view moves. There is no point for each shot. Some ability numbers are unknown or disagree with the patch notes, such as the radius of Recon Bolt and the duration of Cosmic Divide. Even when `numbers` is empty, check the ability itself for its price and charges.
