---
title: Teamfight Tactics
description: TFT units, traits, items and augments with their numbers and icons, and the files of the TFT client.
order: 1
---

# Teamfight Tactics

| What | Where |
| --- | --- |
| **Finished lists**: champions, traits, items and augments of the newest set with the numbers in their texts, and the odds of the shop | [TFT with its numbers](tft-numbers.md) |
| **Team planner codes**: the number each unit has in them | [Team planner codes](#team-planner-codes) |
| **3D models**: champions, monsters, little legends and arenas as `.glb` | [TFT in 3D](tft-models.md) |
| **The data file**: units, traits, items and augments of set 19 and most earlier sets, with numbers, texts and icons | [`raw/latest/cdragon/tft/`](https://raw.communitydragon.org/latest/cdragon/tft/) |
| **The files of the TFT client**: pictures, texts, sounds and videos | [`explore/tft/latest/`](https://explore.communitydragon.org/tft/latest/) |

To see the data first, open [TFT champions and traits](https://explore.communitydragon.org/tft/latest/?view=tftset) or the [team planner](https://explore.communitydragon.org/tft/latest/?view=tftplan) on explore.

> [!NOTE]
> TFT left the League client with set 19 and has a client of its own. The data file joins both: sets 18 and 19 from the TFT client, earlier sets from League. Under a League patch number, such as `16.24/cdragon/tft/`, you get only what League had: no set 19, and set 18 without most ability numbers.

## Which file to read

For one set, take the [finished lists](tft-numbers.md). They are small, and have a field for much that programs work out from the data file:

| In the data file | In the finished lists |
| --- | --- |
| `setData`, `sets`: look for the newest set | [`tft/latest/cdragon/champions/en_us.json`](https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json) is the newest set. Its number is in `set` |
| An earlier set | [One file for each set](tft-numbers.md#earlier-sets), from set 4 on |
| `apiName`, such as `TFT17_Jinx` or `DA_19_Ahri` | `id`, and a short `key` such as `ahri` |
| `formerApiName` | `formerId` |
| `composition` | `from`, and `to` for what it becomes |
| The tier of an augment, read from `_i` and `_ii` in its icon | `tier` |
| The kind of an item, read from `TFT_Item_` or `tags` | `kind` |
| `style` of a trait: 1, 3, 5, 6, 4 | `style`: `bronze`, `silver`, `gold`, `prismatic`, `unique` |
| `desc` with placeholders like `@Name*100@`, and `variables` | `description` with the numbers in it, and `values` |
| `icon`, `squareIcon`, `tileIcon` | `splash`, `icon`, `portrait` |
| Units the shop offers, by `cost` and `traits` | Those with a number in `copies` |

## The data file

`cdragon/tft/{language}.json` is made by CommunityDragon. There is one for each [language](../getting-started/locales.md), and each is about 12 MB, or 2.5 MB when your program accepts gzip. Load it once and keep it.

```text
https://raw.communitydragon.org/latest/cdragon/tft/en_us.json
```

`pbe` instead of `latest` gives the test server. For one fixed version and its set, take [`static.communitydragon.org/tft/19.2/cdragon/tft/en_us.json`](https://static.communitydragon.org/tft/19.2/cdragon/tft/en_us.json).

<!-- check cdragon/tft/en_us.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `setData` | object[] | A list of sets, each with its own units, traits, and names of items and augments. Use this one |
| `items` | object[] | Every item, augment and consumable of every set |
| `sets` | object | The older form, with the set number as key. Special versions of a set are missing from it |

In TypeScript the file is `TftData`, for patches since `13.13`. [Types for your language](../types.md) has it for C#, Python, Go and others too.

### Get one set

One set number can appear several times in `setData`: the normal set, a Double Up version, a revival. `mutator` tells them apart, and the normal set is `TFTSet` and the number. The `number` alone is not enough: the first four entries with the number 18, `TFTSet18NPEGame1` and three like it, hold the champions of set 19.

```js
const url = "https://raw.communitydragon.org/latest/cdragon/tft/en_us.json";
const tft = await (await fetch(url)).json();

const set = tft.setData
  .filter((entry) => /^TFTSet\d+$/.test(entry.mutator))
  .sort((a, b) => b.number - a.number)[0];

const units = set.champions.filter((unit) => unit.traits.length > 0 && unit.cost <= 5);

const set18 = tft.setData.find((entry) => entry.mutator === "TFTSet18"); // one certain set
```

The filter on `units` is needed because `champions` also holds monsters, anvils and other things on the board. Second forms are still in there: set 18 has Elise and her spider, both with a cost of 2. To leave them out, use `copies` of the [finished champions](tft-numbers.md#champions).

<!-- check cdragon/tft/en_us.json setData[] -->

| Field of a set | Type | Meaning |
| --- | --- | --- |
| `mutator` | string | Internal name, such as `TFTSet18` |
| `number` | number | The set number |
| `name` | string | Not a title, only `Set 19` or an internal name |
| `champions` | object[] | Units |
| `traits` | object[] | Traits |
| `items`, `augments` | string[] | `apiName`s. Look them up in the big `items` list |

The title of a set, such as "Enchanted Wilds", is in [`v1/tftsets.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftsets.json).

### Units

<!-- check cdragon/tft/en_us.json setData[].champions[] -->

| Field of a unit | Type | Meaning |
| --- | --- | --- |
| `apiName` | string | The same as `character_id` in the Riot API |
| `characterName` | string | Name of its folder in the game files |
| `name` | string, null | Translated |
| `cost` | number | 1 to 5 for units you can buy: its place in the shop's odds |
| `price` | number, optional | The gold it costs, from set 18 on. Mostly the same as `cost`, but Baron Nashor, Rakan, Smeech and Sona of set 19 have a cost of 5 and a price of 7 |
| `traits` | string[] | Translated trait names, not `apiName`s |
| `role` | string, null | Such as `ADCarry` |
| `stats` | object | `hp` (health at one star), `armor` (armor), `magicResist` (magic resistance), `damage` (attack damage at one star), `attackSpeed` (attacks per second), `mana` (mana its ability needs), `initialMana` (mana it starts with), `range` (how many hexes it reaches), `critChance` (`0.25` is 25%) and `critMultiplier` (`1.4` is 140% damage) |
| `ability` | object | `name` (translated), `desc` (text with placeholders), `icon` (path of the picture) and `variables` (numbers for the text) |
| `icon` | string, null | Wide splash art |
| `squareIcon` | string, null | Smaller part of the splash |
| `tileIcon` | string, null | Square portrait |

`ability.variables` holds the numbers for the text, as `{ "name": …, "value": […] }`. The place in `value` is the star level: `value[1]` is one star. Jinx in set 17 has `ADDamage` with `[3, 29, 44, 70, …]`, so 29 at one star and 44 at two.

### Traits

<!-- check cdragon/tft/en_us.json setData[].traits[] -->

| Field of a trait | Type | Meaning |
| --- | --- | --- |
| `apiName` | string | The same as `name` of a trait in the Riot API |
| `name` | string | Translated |
| `desc` | string | Text with placeholders |
| `icon` | string | White icon |
| `effects` | object[] | One entry for each level of the trait |

<!-- check cdragon/tft/en_us.json setData[].traits[].effects[] -->

| Field of a level | Type | Meaning |
| --- | --- | --- |
| `minUnits` | number, null | Units needed |
| `maxUnits` | number | Last number of units for this level. `25000` means no limit |
| `style` | number | 1 bronze, 3 silver, 4 unique, 5 gold, 6 prismatic |
| `variables` | object | Numbers for the text |

### Items and augments

<!-- check cdragon/tft/en_us.json items[] -->

| Field of an item or augment | Type | Meaning |
| --- | --- | --- |
| `apiName` | string | The same as in `itemNames` and `augments` in the Riot API |
| `name`, `desc` | string, null | Translated |
| `isAugment` | boolean | `true` for augments |
| `composition` | string[] | `apiName`s of the two components |
| `effects` | object | Numbers for the text |
| `icon` | string | Path of the picture |
| `associatedTraits` | string[] | Traits it belongs to or gives |
| `incompatibleTraits` | string[] | Traits whose units cannot hold it |
| `tags` | string[] | Internal labels, some of them hashed |
| `unique` | boolean | A unit can hold only one |
| `formerApiName` | string, optional | Its `apiName` from when TFT was a part of League's client, see [below](#sets-18-and-19-are-different) |
| `tier` | string, optional | How rare an augment is: `Silver`, `Gold` or `Prismatic` |
| `statLine` | string, optional | What an item gives, with the same placeholders as `desc` |
| `id`, `from` | null | Always empty. Use `apiName` and `composition` |

Some names of variables look like `{1543aa48}`. Those are [hashes](../hashes.md) of names nobody has found yet. The numbers next to them are right.

### Sets 18 and 19 are different

These two come from TFT's own client, which gave everything a new id and writes some things in another way. A program that was made for earlier sets has to know:

| | Up to set 17 | Sets 18 and 19 |
| --- | --- | --- |
| Id of an item or augment | `TFT_Item_BlueBuff` | `DA_BlueBuff`, with the old id in `formerApiName` |
| Tier of an augment | Only in the name of its icon | `tier` |
| What an item gives | In `effects`, under internal names | Also as a text, in `statLine` |
| `tags` | Mostly hashed | Words, such as `Item.Equippable.Item.Craftable` |
| `effects` of a trait | One for each number of units | The highest number can be there twice. The second one is prismatic and asks for something more than units |

`formerApiName` helps with everything that was saved before, such as guides and boards. We find it by the name, so only what still has the name of an earlier item or augment has one. What was made for a single set, such as its emblems, has none. The old id has an entry of its own in `items` too, with the numbers it had in its last set.

```js
const today = new Map(
  tft.items.filter((item) => item.formerApiName).map((item) => [item.formerApiName, item]),
);

today.get("TFT_Item_BlueBuff").apiName; // DA_BlueBuff
```

### Pictures

The paths in this file are game paths: write them in lower case, put `game/` in front, and change the ending to `.png`. This works for all sets, although the pictures of sets 18 and 19 come from the TFT client.

```js
function tftIcon(path) {
  if (!path || path === "None" || path.startsWith("{")) return null; // no picture
  const file = path.toLowerCase().replace(/\.(tex|dds)$/, ".png");
  return "https://raw.communitydragon.org/latest/game/" + file;
}

tftIcon(units[0].tileIcon);
```

[Asset paths](../getting-started/asset-paths.md#rule-2-game-files) has the same rule in Python and C#.

## Team planner codes

The game's team planner copies a team as one line of text, and pastes it from one. To make or read these codes you need the number each unit has in the planner. Riot's list of them, `v1/tftchampions-teamplanner.json`, ends with set 18. Ours has the same form and set 19 too:

```text
https://raw.communitydragon.org/latest/cdragon/tft/teamplanner.json
```

It is an object with a list of units for each set, such as `TFTSet19`. The names are English.

<!-- check cdragon/tft/teamplanner.json TFTSet18[] -->

| Field of a unit in the planner | Type | Meaning |
| --- | --- | --- |
| `character_id` | string | The `apiName` of the unit |
| `display_name` | string | Its name |
| `tier` | number | Its cost |
| `team_planner_code` | number | Its number in the planner |
| `traits` | object[] | `name` (in English), `id` (`apiName` of the trait) and `amount` (how often the unit counts for the trait) |
| `path` | string, optional | Where the unit is in the game files. Missing in set 19 |
| `squareIconPath`, `squareSplashIconPath` | string | Its pictures. For set 19 they are game paths, see [Pictures](#pictures). The sets before have paths of the [League client](../getting-started/asset-paths.md) |

A code is `02`, then ten places of three hexadecimal digits each, then the name of the set. A place holds the number of a unit, or `000` when it is empty.

```js
const url = "https://raw.communitydragon.org/latest/cdragon/tft/teamplanner.json";
const planner = await (await fetch(url)).json();

function teamCode(set, ids) {
  const numbers = new Map(planner[set].map((unit) => [unit.character_id, unit.team_planner_code]));
  const places = Array.from({ length: 10 }, (_, place) => numbers.get(ids[place]) ?? 0);
  return "02" + places.map((number) => number.toString(16).padStart(3, "0")).join("") + set;
}

teamCode("TFTSet19", ["DA_Elise19", "DA_19_Ahri"]); // "023fd3e9000000000000000000000000TFTSet19"

function readTeam(code) {
  const [, places, set] = code.match(/^02([0-9a-f]{30})(.+)$/i);
  const units = new Map(planner[set].map((unit) => [unit.team_planner_code, unit.character_id]));
  return places.match(/.{3}/g).map((place) => units.get(parseInt(place, 16))).filter(Boolean);
}

readTeam("023fd3e9000000000000000000000000TFTSet19"); // ["DA_Elise19", "DA_19_Ahri"]
```

Go by `character_id`, because names can be there twice: set 19 has Akali as `3ea` (True Damage) and as `3ec` (K/DA).

The list has sets 17 to 19. For the numbers of an earlier set, read Riot's list in a patch of that time: [`16.7`](https://raw.communitydragon.org/16.7/plugins/rcp-be-lol-game-data/global/default/v1/tftchampions-teamplanner.json) has `TFTSet16`.

Riot has no page about this format. It is the one of the example codes in the League client and in TFT's own.

The [finished champions](tft-numbers.md#champions) have the same number as `plannerCode`, next to their names in 20 languages.

## More TFT files from League

| File | Holds |
| --- | --- |
| [`v1/companions.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/companions.json) | Little Legends. `itemId` is `companion.item_ID` in the Riot API |
| [`v1/tftmapskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftmapskins.json) | Arenas |
| [`v1/tftdamageskins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftdamageskins.json) | Booms |
| [`v1/tftchampions-teamplanner.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/tftchampions-teamplanner.json) | Riot's own list of the team planner. [Ours](#team-planner-codes) has set 19 too |

## The TFT client

Since version 18.1 we also publish the files of TFT's own client. Almost everything is in `tft/plugins/gamefeatures/`, with a folder for each part of the game:

| Folder | Holds |
| --- | --- |
| `set_19/` | Units, traits, augments and music of set 19 |
| `item_shared/` | Items that stay from set to set |
| `augment_shared/` | Augments that stay from set to set |
| `tactician_…/` | One tactician (Little Legend or Chibi) each |
| `arena_…/` | One arena each |
| `boom_…/`, `emote_…/`, `portal_…/` | One boom, emote or portal each |

### Pictures of a unit

The data file has the paths of the usual pictures of a unit. For the others, each unit of set 19 has a folder in [`set_19/content/champions/`](https://explore.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/). For Ahri:

| Picture | File in `champions/ahri/ui/` |
| --- | --- |
| Portrait in the team planner | [`t_19_ahri_teamplanner_portrait.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_19_ahri_teamplanner_portrait.png) |
| Splash in the team planner | [`t_19_ahri_teamplanner_splash.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_19_ahri_teamplanner_splash.png) |
| Shop, on a computer | [`t_19_ahri_pc.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_19_ahri_pc.png) |
| Shop, on a phone | [`t_19_ahri_mobile.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_19_ahri_mobile.png) |
| Ability | [`t_ahri19_ability.png`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/set_19/content/champions/ahri/ui/t_ahri19_ability.png) |

Not every unit follows this exactly, so look into the folder before you build a link.

An item is in `item_shared/content/item/{name}/t_{name}.png`, such as [Infinity Edge](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/item_shared/content/item/infinityedge/t_infinityedge.png).

### Texts

[`tft/content/localization/game_locchunk1/en-us/game_locchunk1.json`](https://static.communitydragon.org/tft/latest/tft/content/localization/game_locchunk1/en-us/game_locchunk1.json) holds the names and descriptions of units, traits, items and cosmetics. There are 20 languages, written as `en-us`, `ko-kr`, `zh-cn`.

The file is an object of groups, and each group is an object of keys and texts. Most texts are in the group with the empty name, `""`, under keys such as `DEF105684BF74E692C1BBAA770D98FAA` ("Infinity Edge"). The keys are the same in every language, so find a text in English and use its key in the other files.
