---
title: Abilities with their numbers
description: Every champion in one file, with the real numbers already in the ability texts, in 28 languages.
order: 2.5
---

# Abilities with their numbers

The client's texts have placeholders where the numbers belong. These files have the numbers:

```text
Ahri throws then pulls back her orb, dealing 35/60/85/110/135 (+50% AP) magic damage on the way out …
```

CommunityDragon makes them from the game files for every patch since 11.1 of January 2021 and for `pbe`, a few minutes after each export. There are such files for [items, runes and augments](item-numbers.md) too.

> [!TIP]
> To look something up, open [Champions and items](https://explore.communitydragon.org/lol/latest/?view=numbers) on explore. Pick a champion, a level and items, and every text shows what it comes to. Choose an older patch to compare with, and it shows [what is different since then](https://explore.communitydragon.org/lol/latest/?view=numbers&champion=ahri&since=14.1). It is made with these files.

| File | What it holds |
| --- | --- |
| [`cdragon/champions/{language}.json`](https://raw.communitydragon.org/latest/cdragon/champions/en_us.json) | All champions in one file, about 2.8 MB: `{ "champions": [ … ] }` |
| [`cdragon/champions/{language}/{alias}.json`](https://raw.communitydragon.org/latest/cdragon/champions/en_us/ahri.json) | One champion, about 10 KB. The alias is in lower case. By id or name: [`champion/ahri/numbers`](https://cdn.communitydragon.org/latest/champion/ahri/numbers) on cdn |
| [`cdragon/champions/summary/{language}.json`](https://raw.communitydragon.org/latest/cdragon/champions/summary/en_us.json) | All champions without abilities or attack variants, about 160 KB: names, lanes, roles and base stats |

The [languages](../getting-started/locales.md) have the same names as elsewhere, except that English is `en_us` here and not `default`. The champions of the Classic Rift mode have a file of their own (`jade_ahri.json`) and are not in the file with all champions.

In TypeScript, these files are `LeagueChampionsFile` and `LeagueChampion`. [Types for your language](../types.md) has them for C#, Python, Go and others too.

```js
const base = "https://raw.communitydragon.org/latest/";
const ahri = await (await fetch(base + "cdragon/champions/en_us/ahri.json")).json();

ahri.abilities[1].description; // "Ahri throws then pulls back her orb, dealing 35/60/85/110/135 (+50% AP) …"
ahri.abilities[1].cooldown;    // [7]
base + ahri.abilities[1].icon; // the picture
```

Put a patch in the place of `latest` for the numbers of that time: `14.1/cdragon/champions/en_us/ahri.json`. The fields are the same in every patch, and stats have today's names. Arabic starts with 13.20 and Indonesian with 15.5.

## A champion

<!-- check cdragon/champions/en_us.json champions[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Champion id, the same as in the [client's files](champions.md) |
| `alias` | string | Internal name. Wukong is `MonkeyKing` |
| `name` | string | The champion's own name. Translated |
| `title` | string | "the Nine-Tailed Fox". Translated |
| `roles` | string[] | The same as in the client's files |
| `icon` | string | Path of the square portrait in the patch folder |
| `resource` | string, optional | Translated name of the primary bar, such as Kled's Courage. Omitted for a hidden bar or an unknown name. Read `costText` for what an ability costs |
| `stats` | object | Base stats, see below |
| `abilities` | object[] | Always five: passive, Q, W, E, R |
| `positions` | object[], optional | The lanes the champion is played in, the most common one first, see [below](#lanes) |
| `attackType` | string, optional | `melee` or `ranged` |
| `damageType` | string, optional | `physical`, `magic` or `mixed` |
| `difficulty` | number, optional | `1` to `3`, as in the client |
| `strengths` | object, optional | What the champion is good at, see the next table |
| `style` | number, optional | `1` to `10`: `1` fights with basic attacks, `10` with abilities |
| `attack` | object, optional | The basic attack of a ranged champion, see [below](#cast-times-and-missiles) |
| `attacks` | object[], optional | [Attack variants](#attack-variants) listed for melee and ranged champions. Omitted from the summary |
| `tags` | string[], optional | "Mobile", "Burst". Translated. Since `15.13` |
| `since` | string, optional | The patch the champion came with, such as `7.23`. Left out for those from before 2017 |

<!-- check cdragon/champions/en_us.json champions[].strengths -->

| Strength | Type | Meaning |
| --- | --- | --- |
| `damage`, `durability`, `crowdControl`, `mobility`, `utility` | number, optional | `1` to `3`, as in the client. One without a mark is left out |

Simplified Chinese has the names the right way round here: `name` is 阿狸 and `title` is 九尾妖狐.

## Lanes

`positions` is what the client itself uses to sort champions by lane.

<!-- check cdragon/champions/en_us.json champions[].positions[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `position` | string | `TOP`, `JUNGLE`, `MIDDLE`, `BOTTOM` or `UTILITY` (support), the same words as in Riot's match data |
| `share` | number, optional | How many of all picks in that lane are this champion: `0.05` is every 20th |

```js
const { champions } = await (await fetch(base + "cdragon/champions/summary/en_us.json")).json();

const mid = champions.filter(({ positions = [] }) =>
  positions.some(({ position }) => position === "MIDDLE"),
);
```

Riot's client only lists a lane when the champion is played there often. Each patch has the lanes of its own time, and a new champion can be without any for a patch.

## Base stats

`stats` has the numbers at level 1, and what each level adds under the same name with `PerLevel`.

<!-- check cdragon/champions/en_us.json champions[].stats -->

| Field | Type | Meaning |
| --- | --- | --- |
| `health`, `attackDamage`, `armor`, `magicResist`, `moveSpeed`, `attackRange` | number | As the game shows it |
| `mana` | number, optional | Base length of the primary resource bar, even when it holds something other than mana |
| `healthRegen` | number | Per **second**. The game shows it per 5 seconds |
| `manaRegen` | number, optional | Per **second**. The game shows it per 5 seconds |
| `attackSpeed` | number | Attacks per second |
| `attackSpeedRatio` | number | Bonus attack speed is multiplied with it |
| `critDamage` | number, optional | `2` is twice the damage |
| `healthPerLevel` | number | What each level adds. Left out when the stat never grows |
| `manaPerLevel`, `healthRegenPerLevel`, `manaRegenPerLevel`, `attackDamagePerLevel`, `armorPerLevel`, `magicResistPerLevel` | number, optional | What each level adds. Left out when the stat never grows |
| `attackSpeedPerLevel` | number, optional | What each level adds, in percent |
| `collisionRadius` | number, optional | Radius used for pathfinding, in game units |
| `gameplayRadius` | number, optional | Explicit override for the gameplay collision radius, in game units. Omitted when the game uses its default |
| `selectionRadius` | number, optional | Radius of the area you can select, in game units |
| `selectionHeight` | number, optional | Height of the area you can select, in game units |
| `acquisitionRange` | number, optional | How far the unit looks for a target, in game units |

Stats do not grow in even steps. At level `n` the champion has `base + perLevel × (n − 1) × (0.7025 + 0.0175 × (n − 1))`.

## An ability

<!-- check cdragon/champions/en_us.json champions[].abilities[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `slot` | string | `P`, `Q`, `W`, `E` or `R` |
| `spell` | string | Name of the spell in the [bin file](../binfile.md) |
| `name` | string | Translated |
| `description` | string | The text with its numbers. Translated |
| `summary` | string, optional | One or two sentences without numbers. Translated |
| `details` | string, optional | The extra lines the game shows while you hold Shift |
| `markup` | string, optional | `description` with the game's own tags, such as `<magicDamage>`, for colours, and a tag around [every number](#numbers-inside-a-text) |
| `icon` | string | Path of the picture in the patch folder |
| `ranks` | number | How many ranks it has: 1 for passives |
| `cooldown`, `cost` | number[], optional | Cooldown in seconds and cost per rank |
| `range` | number[], optional | Display override when given, otherwise the cast range, in game units per rank |
| `castRange` | number[], optional | Cast range in the spell record, in game units per rank |
| `displayRange` | number[], optional | Separate range to show the player, in game units per rank. Only present for a display override |
| `queueThreshold` | number, optional | Seconds before a cooldown or seal ends that the spell record allows an input to queue. Can be zero |
| `targeting` | string, optional | [How to aim](#aiming-and-movement). `self`, `aroundSelf`, `target`, `location`, `area`, `direction`, `cone`, `targetOrLocation`, `clampedLocation`, `clampedArea`, `dragDirection`, `terrainLocation`, `terrainType`, `wallDetection` |
| `isChannel` | boolean, optional | `true` when the game tags the spell as a channel |
| `canMoveWhileChanneling` | boolean, optional | Whether the spell allows movement during a channel |
| `canCancelChannel` | boolean, optional | Whether the channel can be cancelled |
| `canCancelWindup` | boolean, optional | Whether the cast can be cancelled before the spell goes off |
| `costText` | string, optional | "55/65/75/85/95 Mana" |
| `charges` | number[], optional | How many can be stored, per rank |
| `recharge` | number[], optional | Seconds until the next one is stored, per rank |
| `castTime` | number, optional | Seconds before the ability goes off. `0` is at once. Left out for passives and when it follows attack speed |
| `channel` | number[], optional | Seconds the champion channels or charges at most, per rank |
| `missiles` | object[], optional | What the ability shoots, see [below](#cast-times-and-missiles) |
| `levelUp` | object[], optional | What the game lists when you can learn the next rank: `name` ("Damage") and `text` ("35/60/85/110/135") |
| `values` | object, optional | All named numbers of the ability, per rank |
| `formulas` | object, optional | The calculations behind the texts, see below |
| `modes` | object, optional | What is different in a mode: `ARAM`, `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `SWIFTPLAY`, `URF`. Each has only the `values` and `formulas` that change there, and a `description` and `markup` when the text changes |
| `shapes` | object[], optional | The same key in another form: Nidalee as a cougar, Hwei's nine spells |
| `live` | string[], optional | Placeholders only the running game can fill, such as how many stacks you have. They are still in the text, as `@f1@` |

**A list with one number means that every rank has it.** Read it like this:

```js
const at = (values, rank) => values[Math.min(rank, values.length) - 1];
at(ahri.abilities[1].cost, 3);     // 75
at(ahri.abilities[1].cooldown, 3); // 7
```

## Aiming and movement

In 16.24 Ezreal's Q has `castRange: [1200]` and `displayRange: [1150]`. The older `range` field keeps the displayed 1150. Its `queueThreshold` is 0.05 seconds. These are settings in the spell file. Neither range tells you exactly how far a hit will land.

The game gives some spells a `Trait_ChannelSpell` tag and some a `channel` duration. They can occur separately. The movement flag applies during a channel. The cancellation flags say which part of the cast can be cancelled. They do not say whether you can start casting as you move or whether a move command cancels the spell. An absent flag means the record leaves it open.

| `targeting` | How to aim |
| --- | --- |
| `self` | The caster |
| `aroundSelf` | An area around the caster |
| `target` | A unit |
| `location` | A point |
| `area` | An area placed at a point |
| `direction` | A direction from the caster |
| `cone` | A cone facing the chosen direction |
| `targetOrLocation` | A unit or a point |
| `clampedLocation` | A point limited to cast range |
| `clampedArea` | An area with its center limited to cast range |
| `dragDirection` | A starting point and a direction set by dragging |
| `terrainLocation` | A point on terrain |
| `terrainType` | A kind of terrain |
| `wallDetection` | Aim with a check for a wall |

## Cast times and missiles

Ahri's charm takes a quarter of a second to cast and then flies at 1550 units per second:

```json
"castTime": 0.25,
"missiles": [
  { "spell": "AhriEMissile", "speed": 1550, "width": 60, "castRange": [1000] }
]
```

An ability that shoots several things has them all. Her orb is one missile on the way out and another one on the way back.

Charm's 60 is half the width. The two edges are 120 units apart. The missile has a cast range of 1000, while the ability shows 975.

<!-- check cdragon/champions/en_us.json champions[].abilities[].missiles[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `spell` | string | Name of the missile in the [bin file](../binfile.md) |
| `speed` | number, optional | Units per second. For a missile that speeds up or slows down, the speed it starts at |
| `minSpeed`, `maxSpeed` | number, optional | The slowest and fastest it can get |
| `acceleration` | number, optional | How much the speed changes every second. Below zero it slows down |
| `travelTime` | number, optional | In place of a speed: the seconds it always takes, near or far |
| `width` | number, optional | Half-width in game units, from the center line to one edge. Double it for the full width |
| `castRange` | number[], optional | The missile spell's own cast range in game units per rank |
| `movement` | string, optional | How it flies when that is not straight and even: `accelerating`, `slowing`, `time` (always the same time), `curve`, `circle`, `wall` (along a wall), `guided` (follows the mouse), `physics` or `variable` |

`attack` is the same for the basic attack of a ranged champion, at base attack speed:

<!-- check cdragon/champions/en_us.json champions[].attack -->

| Field | Type | Meaning |
| --- | --- | --- |
| `castTime` | number, optional | Seconds before the attack leaves. More attack speed makes it shorter |
| `missileSpeed` | number, optional | Speed of the basic shot in units per second. Instant hits omit it. A spell speed alone cannot establish that the attack fires a missile |

**A field that is missing means the files do not say it, not that it is zero.** The numbers are from Riot's files. The running game can change some of them: Jinx's rocket gets faster on its way, and the cast time of her zap goes down with attack speed.

## Attack variants

In 16.24 Graves has `GravesBasicAttack` at 3000 units per second and `GravesBasicAttackSpread` at 3800. The single `attack` keeps 3000. Smolder's basic attack has `spellSpeed` 1800 and `missileSpeed` 1600. The game files give both numbers. A spell can have a speed even for a melee attack.

The list follows the champion's basic, critical and extra attack slots. It also includes extra spells named for basic or critical attacks. The same spell can occur in two slots with different timing.

<!-- check cdragon/champions/en_us.json champions[].attacks[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `basic`, `critical` or `extra` |
| `spell` | string, optional | Spell name when the slot names one or the basic attack spell can be found |
| `probability` | number, optional | Probability recorded for this slot. `0.5` means 50%. This is separate from the chance to deal a critical hit |
| `castTime` | number, optional | Seconds before release in the attack slot, before adjustments for attack speed |
| `totalTime` | number, optional | Seconds for the whole attack in the slot |
| `spellSpeed` | number, optional | The spell's own `missileSpeed` in units per second |
| `missileSpeed` | number, optional | Starting speed from the missile's movement record in units per second |

## Formulas

To work with the numbers yourself, use `formulas` and not the text. Each one is a sum of parts:

```json
"TotalDamage": {
  "text": "35/60/85/110/135 (+50% AP)",
  "parts": [
    { "values": [35, 60, 85, 110, 135] },
    { "by": "ap", "text": "50% AP", "values": [0.5] }
  ]
}
```

A part is a number, times the stat in `by`. Ahri's Q at rank 5 with 200 ability power is 135 + 0.5 × 200 = 235.

<!-- check cdragon/champions/en_us.json champions[].abilities[].formulas{} -->

| Field of a formula | Type | Meaning |
| --- | --- | --- |
| `text` | string | The result as it stands in the text. Translated |
| `parts` | object[] | What is added up, see the next table. Empty when the result is always 0 |
| `percent` | boolean, optional | `true` when the game shows the result as a percentage: 0.25 is 25% |

<!-- check cdragon/champions/en_us.json champions[].abilities[].formulas{}.parts[] -->

| Field of a part | Type | Meaning |
| --- | --- | --- |
| `values` | number[], optional | The number per rank |
| `levels` | number[], optional | In place of `values` when the number grows with the champion's level: 18 numbers, for level 1 to 18 |
| `ranksAndLevels` | number[][], optional | In place of `values` when it does both: a list of 18 numbers for every rank |
| `by` | string, optional | What the number is multiplied with. Without it, it counts as it is |
| `text` | string, optional | The part as it stands between brackets in the text. Only parts with a `by` have it. Translated |

`by` has these names: `ap`, `ad`, `health`, `mana`, `armor`, `magic resist`, `attack speed`, `move speed`, `crit chance`, `crit damage`, `lethality`, `magic penetration`, `ability haste`, `life steal`, `current health`, `missing health` and a few rare ones.

- `bonus ad` and `base ad` are only that part of the stat. Without such a word it is all of it.
- `target's health` is the health of the one who is hit.
- `crit chance`, `crit damage`, `attack speed` and `life steal` count 100% as 1. `crit damage` is the champion's `critDamage`, so 2 for most.
- `stacks` is how many stacks of the ability's own effect there are.
- `?` stands for something we cannot read yet, on the day the game gets a new kind of calculation. The text shows a `?` there too.
- `ad*crit chance` is both, multiplied.

## Numbers inside a text

In `markup` every number is in a tag that says where it comes from. With it you can put the real damage of a build into the text, in any language:

```html
dealing <magicDamage><number of="TotalDamage">35/60/85/110/135 (+50% AP)</number> magic damage</magicDamage>
```

| Attribute | Meaning |
| --- | --- |
| `of` | The name in `formulas`, or in `values` when there is no such formula. `CaitlynW:HeadShotBonusDamage` belongs to another spell, and is in `formulas` under that whole name |
| `times` | What the game multiplies the result with before it shows it: 100 for most percentages |
| `unit` | What stands behind the number: `%` |

This fills in the damage at one rank, for formulas that only need stats:

```js
const Q = ahri.abilities[1];
const stats = { ap: 200, "bonus ad": 0 };
const rank = 5;

const worked = (formula) =>
  formula.parts.reduce((sum, part) => sum + at(part.values, rank) * (part.by ? stats[part.by] : 1), 0);

Q.markup.replace(/<number of="([^"]+)"[^>]*>([^<]*)<\/number>/g, (tag, name, text) =>
  name in (Q.formulas ?? {}) ? Math.round(worked(Q.formulas[name])) : text);
// "Ahri throws then pulls back her orb, dealing <magicDamage>235 magic damage</magicDamage> on the way out …"
```

## Where the numbers come from

They are worked out from the champion's bin file, the way [Tooltips](tooltips.md) describes. Use that page if you need a patch before 11.1, or something these files do not have. A condition such as "while empowered" is in the text and not in the formula.

If a number is wrong, tell us on [Discord](https://discord.gg/rZQwuek).
