---
title: TFT Little Legends, arenas, booms and more
description: Find the Little Legend from a match, its pictures and 3D model, and every arena, boom, portal, emote and profile icon in 20 languages.
order: 1.7
---

# TFT Little Legends, arenas, booms and more

Which Little Legend did a player bring to a match? Look up `companion.item_ID` in the list of legends. For `13010` you get Beatmaker Ossia, its star level, pictures and the key of its [3D model](tft-models.md).

The lists come from Teamfight Tactics' own client. They include new things as soon as the game has them. In `19.2`, for example, Chibi DJ Yasuo and the boom DJ Last Breath are missing from [League's lists](tft.md#more-tft-files-from-league).

| File in [`tft/latest/`](https://explore.communitydragon.org/tft/latest/) | What it holds |
| --- | --- |
| [`cdragon/legends/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/legends/en_us.json) | Little Legends, Chibis and all other tacticians. Each star level has its own entry |
| [`cdragon/arenas/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/arenas/en_us.json) | Arenas |
| [`cdragon/booms/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/booms/en_us.json) | Booms, the effects when a player deals damage |
| [`cdragon/portals/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/portals/en_us.json) | Portals, the way players travel to another board |
| [`cdragon/emotes/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/emotes/en_us.json) | Emotes |
| [`cdragon/icons/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/icons/en_us.json) | Profile icons |
| [`cdragon/collectibles/{language}.json`](https://static.communitydragon.org/tft/latest/cdragon/collectibles/en_us.json) | The names of all six kinds for a [search box](#search) |

Use `latest` for the live game, `pbe` for the test server or a version number from `18.7` on. The 20 [languages](../getting-started/locales.md) are the same as for [champions](tft-numbers.md). Each file has the `version` and a list named after its folder.

```js
const base = "https://static.communitydragon.org/tft/latest/";
const { legends } = await (await fetch(base + "cdragon/legends/en_us.json")).json();

const ossia = legends.find(({ itemId }) => itemId === 13010);
ossia.name;                       // "Beatmaker Ossia"
ossia.species.name;               // "Ossia"
ossia.stars;                      // 1
new URL(ossia.picture, base).href; // the large picture
```

## Look at them and link to them

[TFT collection](https://explore.communitydragon.org/tft/latest/?view=collection) on explore shows all six lists, with a page for each thing: its star levels, its pictures and the way to its 3D model and sounds. Filter by family, rarity or feature, or type a name.

cdn has [short links](../cdn.md#little-legends-arenas-booms-and-more) for the pictures and the data. With `companion.item_ID` from a match you have the picture at once: [`legend/13010`](https://cdn.communitydragon.org/tft/latest/legend/13010).

## Fields

<!-- check https://static.communitydragon.org/tft/latest/cdragon/legends/en_us.json legends[] -->

| Field of a legend | Type | Meaning |
| --- | --- | --- |
| `key` | string | Short name for links, the same in every language. Use the kind with it |
| `id` | string | Riot's `ContentId`, also called `contentId` in League's lists |
| `itemId` | number | The number within this kind. An icon can have number `0` |
| `name`, `description` | string, null | The game's text in this language. Missing texts and internal keys give `null` |
| `rarity` | string | The game's word in lowercase, such as `standard`, `legendary`, `mythic`, `prestige` or `exalted`. A catalog entry without a rarity has `standard` |
| `stars` | number, null | The level the game gives it. `null` when it gives none |
| `species` | object, null | The family it belongs to: `key` (short name of the family), `id` (its number) and `name` (its translated name) |
| `tags` | object[] | Features: `key` (the game's word) and `name` (translated) |
| `picture`, `icon` | string, null | Large and small square pictures. When there is only one, both paths lead to it |
| `circleIcon` | string, null | Round picture |
| `rewardIcon` | string, null | Picture on the pass |
| `model` | string, null | Look up this key in [`models.json`](tft-models.md#the-list). It is `null` until the model is available for this build |

Pengu's 7th Anniversary Bash, for example, belongs to the group Space Gods. Its tags are `customSoundtrack` and `evolvingArena`.

| Field | Meaning |
| --- | --- |
| `group` | The group of an arena, boom or portal, with the same fields as `species`. It is missing or `null` when there is none |

Only legends have `circleIcon`. Legends, arenas and booms have the `model` field. Emotes and icons have no group and icons have no `rewardIcon`. A picture path is relative to the version folder. In `19.2` the game has no picture for 86 icons.

The lists leave out test copies and the forms a legend takes in a match. An entry can appear before it goes on sale.

## Search

The file in `collectibles/` has a list called `names` with everything that has a name in this language.

<!-- check https://static.communitydragon.org/tft/latest/cdragon/collectibles/zh_cn.json names[] -->

| Field of a name | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `legend`, `arena`, `boom`, `portal`, `emote` or `icon` |
| `key` | string | Its key in the file of its kind |
| `name` | string | Translated |
| `english` | string, optional | The English name, where it is another one |
| `search` | string[], optional | Only in `zh_cn`: the name in pinyin, and the first letters when it is short |
| `stars` | number, optional | The level of a legend or boom |
| `icon` | string, null | Path of the small picture |

A page that searches only for champions, traits, items and augments can keep loading the smaller file in [`names/`](tft-numbers.md).

On raw, the same files are in [`latest/cdragon/tft/`](https://raw.communitydragon.org/latest/cdragon/tft/legends/en_us.json) and `pbe/cdragon/tft/`. Add the picture path to `https://raw.communitydragon.org/latest/game/` or its `pbe` counterpart.
