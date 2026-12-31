---
title: Skins and everything players collect
description: Every skin with its chromas, all skin lines, icons, emotes, wards and more, with finished names and pictures and the patch each of them came with.
order: 2.9
---

# Skins and everything players collect

In Riot's own files, [skins](skins.md) and [icons, emotes and wards](cosmetics.md) are in a dozen files that point to each other with numbers, and none of them says in which patch something came. These files are finished: names, texts, the paths of all pictures, and the first patch of everything.

They are in `cdragon/` of every patch since `7.1` and of `pbe`. [League skins](https://explore.communitydragon.org/lol/latest/?view=skins) on explore shows what is in them.

| File in [`latest/`](https://raw.communitydragon.org/latest/) | What it holds | Since |
| --- | --- | --- |
| [`cdragon/skins/{language}.json`](https://raw.communitydragon.org/latest/cdragon/skins/en_us.json) | Skins with their chromas and pictures | `7.1` |
| [`cdragon/lines/{language}.json`](https://raw.communitydragon.org/latest/cdragon/lines/en_us.json) | Skin lines, such as Star Guardian, and their universes | `7.20` |
| [`cdragon/icons/{language}.json`](https://raw.communitydragon.org/latest/cdragon/icons/en_us.json) | Summoner icons | `7.2` |
| [`cdragon/emotes/{language}.json`](https://raw.communitydragon.org/latest/cdragon/emotes/en_us.json) | Emotes | `7.17` |
| [`cdragon/wards/{language}.json`](https://raw.communitydragon.org/latest/cdragon/wards/en_us.json) | Ward skins | `7.1` |
| [`cdragon/banners/{language}.json`](https://raw.communitydragon.org/latest/cdragon/banners/en_us.json), [`trophies`](https://raw.communitydragon.org/latest/cdragon/trophies/en_us.json) | Banners of the profile, and the prizes of Clash | `7.23`, `8.10` |
| [`cdragon/finishers/{language}.json`](https://raw.communitydragon.org/latest/cdragon/finishers/en_us.json) | Nexus finishers | `14.24` |
| [`cdragon/collectibles/{language}.json`](https://raw.communitydragon.org/latest/cdragon/collectibles/en_us.json) | Only the names of all of them, for a search box | `7.1` |

**Prices are not in them**, because they are not in the game's files. Little Legends, arenas and booms belong to TFT and are in [Riot's files](cosmetics.md).

The biggest one is `skins` with about 540 KB on the way to a browser. The [languages](../getting-started/locales.md) are the same as everywhere. What is not translated yet is in English.

In TypeScript, these files are `LeagueSkinsFile`, `LeagueLinesFile` and so on. [Types for your language](../types.md) has them for C#, Python, Go and others too.

```js
const base = "https://raw.communitydragon.org/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/en_us.json`)).json())[kind];
const [skins, lines] = await Promise.all([load("skins"), load("lines")]);

const kda = skins.find(({ name }) => name === "K/DA Ahri");
kda.id;     // 103015
kda.rarity; // "epic"
kda.since;  // "8.21"
new URL(kda.splash, base).href; // its splash art

const line = lines.find(({ id }) => kda.lines.includes(id));
line.name;         // "K/DA"
line.skins.length; // how many skins it has

skins.filter(({ since }) => since === "16.24").map(({ name }) => name); // what 16.24 brought
```

Each file is an object with the `version` and the list. Every field is in every patch and every language. What the game does not have is `[]`, `""` or `null`.

These fields mean the same in all of them:

| Field | Meaning |
| --- | --- |
| `version` | The patch that the file is from: `16.24`, also in `latest`. In `pbe` it is `pbe` |
| `words` | Only in the skins: the picture of [each rarity](#skins) |
| `id` | Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them |
| `name`, `description` | Translated |
| `since` | [The first patch with it](#the-first-patch) |
| `picture` | Path of a [picture](#pictures) |

## The first patch

`since` is the first patch whose files have something. That is usually the patch it came out with, but it can be in the files a little earlier.

| `since` | Meaning |
| --- | --- |
| `"16.24"` | It came with this patch. Riot calls it [26.24](../getting-started/patches.md) |
| `"pbe"` | Only the test server has it. Only in the files of `pbe` |
| `null` | It is as old as our oldest list, or older: `7.1` for skins, chromas and wards, `7.2` for icons, `7.23` for skin lines and `13.1` for banners of the profile. Riot's list of skin lines starts with `7.20`, but until `7.22` its numbers meant other lines, so we count from `7.23` |

The patches in the files are the same whether you read them in `latest` or in an old patch.

## Skins

<!-- check cdragon/skins/en_us.json skins[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | The number of the champion × 1000 and the number of the skin |
| `name`, `description` | string | |
| `champion` | string | The name in the files, in small letters: `monkeyking`. It is the `alias` of [the champions](champions.md) |
| `championName` | string | Translated: Wukong |
| `isBase` | boolean | What the champion looks like without a skin |
| `isLegacy` | boolean | In the legacy vault. `null` before `7.14` |
| `rarity` | string, null | `rare`, `epic`, `legendary`, `mythic`, `ultimate`, `exalted` or `transcendent` |
| `regionRarity` | null | An object with `id`, `name` and `picture` in `zh_cn`: [China has its own](skins.md#rarity-on-the-chinese-servers) |
| `emblems` | array | Small signs with `name` and `picture`. Empty but in `zh_cn` |
| `since` | string, null | |
| `lines` | number[] | Ids of the skin lines |
| `features` | string[] | What is new about it. The game says it for very few |
| `splash` | string | The full splash art, 1215 × 717 for most skins |
| `centered` | string | The champion in the middle, 1280 × 720 for most skins. It is cut differently from `splash` |
| `tile` | string | A square part of it |
| `loading` | string | The tall picture of the loading screen |
| `loadingOld` | string, null | The same with the old border |
| `chromaPicture` | string, null | The skin itself, drawn like its chromas. `null` for skins without chromas |
| `borders` | string[] | Borders for the loading screen |
| `animated` | object, null | Videos: `splash`, `centered` and `card`. Each can be `null` |
| `youtube` | string, null | A link to a video |
| `folder` | string | The folder with the model and the textures. `null` where a patch has none |
| `previews` | object[] | Videos of its abilities, see below |
| `chromas` | object[] | See below |
| `tiers` | object[] | The forms of a skin that changes, see below |

`words` at the top of the file has the client's gem for each rarity that has one:

<!-- check cdragon/skins/en_us.json words[] -->

| Field of a word | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `rarity` |
| `id` | string | The `rarity` of the skins |
| `name` | string | Empty, as the client's files have no names for them |
| `icon` | string | Path of the gem |

The order of the words means nothing: Riot's files do not say which rarity is higher.

<!-- check cdragon/skins/en_us.json skins[].chromas[] -->

| Field of a chroma | Type | Meaning |
| --- | --- | --- |
| `id` | number | Counts with the skins of the champion |
| `name` | string | "K/DA Ahri (Ahri-versary)" |
| `colour` | string | What stands in brackets in the name |
| `colours` | string[] | One or two colours for the button, such as `#2e38c4` |
| `since` | string, null | Many came long after their skin |
| `description` | string | How players got it. Often empty |
| `picture` | string | |

<!-- check cdragon/skins/en_us.json skins[].previews[] -->

| Field of a preview | Type | Meaning |
| --- | --- | --- |
| `name` | string | |
| `description` | string | Empty for all of them so far |
| `icon` | string | A small picture of the ability |
| `video` | string | `.webm` |

Four skins change in a game or can be upgraded, such as Risen Legend Ahri. `tiers` has all their forms, and the first is the skin itself. For all others it is empty.

<!-- check cdragon/skins/en_us.json skins[].tiers[] -->

| Field of a tier | Type | Meaning |
| --- | --- | --- |
| `id` | number | |
| `name`, `shortName`, `description` | string | |
| `tier` | number | Counted from 1 |
| `splash`, `centered`, `tile`, `loading` | string | As above |
| `loadingOld` | string, null | As above |
| `youtube` | null | A link to a video. No tier has one so far |
| `borders` | string[] | As above |
| `animated` | object, null | As above |
| `folder` | string | As above |

## Skin lines

<!-- check cdragon/lines/en_us.json lines[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | |
| `name`, `description` | string | |
| `since` | string, null | A few lines were only made after their first skins |
| `universes` | object[] | What it belongs to, with `id`, `name` and `description`. Can be none or several |
| `skins` | number[] | Ids of the skins |

## Icons, emotes and wards

<!-- check cdragon/icons/en_us.json icons[] -->

| Field of an icon | Type | Meaning |
| --- | --- | --- |
| `id` | number | What the Riot API calls `profileIconId` |
| `name`, `description` | string | |
| `year` | number, null | When it came. Not known for all, and for none before `8.13` |
| `isLegacy` | boolean | No longer available. `null` before `8.14` |
| `since` | string, null | |
| `sets` | string[] | Names of the sets it belongs to |
| `esports` | object, null | `event`, `team` and `region` |
| `picture` | string | |

<!-- check cdragon/emotes/en_us.json emotes[] -->

| Field of an emote | Type | Meaning |
| --- | --- | --- |
| `id` | number | |
| `name`, `description` | string | |
| `since` | string | |
| `champions` | object[] | Who is on it, with `id` and `name` |
| `picture` | string | |

<!-- check cdragon/wards/en_us.json wards[] -->

| Field of a ward | Type | Meaning |
| --- | --- | --- |
| `id` | number | |
| `name`, `description` | string | |
| `isLegacy` | boolean | No longer available. `null` before `8.14` |
| `since` | string, null | |
| `sets` | string[] | Names of the sets it belongs to |
| `picture` | string | |
| `shadow` | string | Its shadow, to put underneath |

## Banners, trophies and finishers

<!-- check cdragon/banners/en_us.json banners[] -->

| Field of a banner | Type | Meaning |
| --- | --- | --- |
| `id` | string | |
| `type` | string | `banner` for the profile, `flag` and `frame` for Clash |
| `name` | string | Empty for the prizes of Clash and the ranks |
| `description` | string | Empty for all of them so far |
| `rank` | string, null | `gold`, for the banner of a rank |
| `theme` | string | `Noxus`, for a flag of Clash. Only in English |
| `level` | number, null | The level of a flag or a frame |
| `since` | string, null | |
| `picture` | string | |

<!-- check cdragon/trophies/en_us.json trophies[] -->

| Field of a trophy | Type | Meaning |
| --- | --- | --- |
| `id` | string | |
| `type` | string | `trophy` or `pedestal` |
| `name` | string | Always empty |
| `theme` | string | `Noxus`. Only in English |
| `teams` | number, null | How many teams the tournament had: 4, 8 or 16. `null` for the first trophy and for pedestals |
| `level` | number, null | The level of a pedestal |
| `since` | string | |
| `picture` | string | |

<!-- check cdragon/finishers/en_us.json finishers[] -->

| Field of a finisher | Type | Meaning |
| --- | --- | --- |
| `id` | number | |
| `name`, `description` | string | |
| `since` | string | |
| `icon`, `picture` | string | A square one and a wide one |
| `video` | string | `.webm` |

## Names

<!-- check cdragon/collectibles/zh_cn.json names[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `skin`, `line`, `icon`, `emote`, `ward`, `banner`, `trophy` or `finisher` |
| `key` | string | Its `id` in the other files, always as text |
| `name` | string | Translated |
| `english` | string, optional | The English name, when it is a different one |
| `search` | string[], optional | Only in `zh_cn`: the name in pinyin, and the first letters when it is short |
| `about` | string | The champion of a skin or an emote, or the set of an icon or a ward. Empty for the others |
| `icon` | string | |

Things without a name are not in it. Champions, abilities, items and runes have [a file of their own](names.md) that works in the same way.

## Pictures

Put the address of the patch in front of a path: `https://raw.communitydragon.org/latest/` and the `picture`. Do not build a path from a number. Riot moves the files from time to time, and some skins have their pictures in the folder of another one.

## What is left out

- Copies of skins for game modes, with numbers from 1,000,000 on.
- Icons and emotes without a picture, and entries Riot only made for tests.
- Skin lines without a skin.
