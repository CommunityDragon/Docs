---
title: 2XKO fighters and collectibles
description: Fighters with their moves and frame data, skins and colours, and everything players collect in 2XKO, with finished texts, pictures and videos in 13 languages.
order: 3.5
---

# 2XKO fighters and collectibles

In the [game's own files](2xko.md) the texts are in one place and the pictures in another, and nothing you can read says what belongs together. These files are small, and everything in them is finished: names, texts, and the paths of pictures and videos.

They are in `cdragon/` of every version from `0.5.1` on. [2XKO fighters](https://explore.communitydragon.org/2xko/latest/?view=fighters) on explore shows what is in them.

For one picture or entry by its name there are [short links](../cdn.md#2xko): [`cdn.communitydragon.org/2xko/latest/fighter/ahri/square`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/square).

| File in [`2xko/latest/`](https://explore.communitydragon.org/2xko/latest/) | What it holds |
| --- | --- |
| [`cdragon/fighters/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/fighters/en_us.json) | Fighters with their story, portraits, moves and videos |
| [`cdragon/frames/{fighter}.json`](https://static.communitydragon.org/2xko/latest/cdragon/frames/ahri.json) | [Frame data](#frame-data) of one fighter: startup, damage, who can act first. It has no language |
| [`cdragon/skins/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/skins/en_us.json) | Skins with their colours |
| [`cdragon/taunts/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/taunts/en_us.json) | Taunts |
| [`cdragon/stickers/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/stickers/en_us.json) | Stickers |
| [`cdragon/cards/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/cards/en_us.json), [`titles`](https://static.communitydragon.org/2xko/latest/cdragon/titles/en_us.json) | Player cards and the titles on them |
| [`cdragon/avatar/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/avatar/en_us.json), [`emotes`](https://static.communitydragon.org/2xko/latest/cdragon/emotes/en_us.json) | Clothes and emotes of the player's avatar |
| [`cdragon/finishers/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/finishers/en_us.json) | Finishers with a video |
| [`cdragon/stages/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/stages/en_us.json) | Stages |
| [`cdragon/fuses/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/fuses/en_us.json) | Fuses, the ways two fighters work as a team |
| [`cdragon/names/{language}.json`](https://static.communitydragon.org/2xko/latest/cdragon/names/en_us.json) | Only the names of everything, for a search box |
| [`cdragon/translations/{kind}.json`](https://static.communitydragon.org/2xko/latest/cdragon/translations/fighters.json) | The names of one kind [in all languages at once](../league/names.md#all-languages-in-one-file) |

**Frame data and damage** are in a file of their own for each fighter, see [Frame data](#frame-data). They are read from the game's files and were not measured in a match, and what we cannot say for sure is not there.

`latest` is the newest version, and `1.3.3` stays as it is.

In TypeScript, these files are `TwoXkoFightersFile`, `TwoXkoSkinsFile` and so on. [Types for your language](../types.md) has them for C#, Python, Go and others too.

```js
const base = "https://static.communitydragon.org/2xko/latest/";
const load = async (kind) => (await (await fetch(`${base}cdragon/${kind}/en_us.json`)).json())[kind];
const [fighters, skins] = await Promise.all([load("fighters"), load("skins")]);

const ahri = fighters.find(({ id }) => id === "ahri");
ahri.nickname; // "The Nine-Tailed Fox"
const move = ahri.moves.find(({ id }) => id === "foxfire_blast");
move.name;     // "Foxfire Blast"
move.input;    // "S1"
new URL(move.video, base).href; // its video

skins.filter(({ fighter }) => fighter === "ahri").map(({ name }) => name); // ["Arcade Ahri", "Arcana Ahri", …]
```

Each file is an object with the `version` and the list. Every field is in every version and every language. What the game does not have is `[]`, `""` or `null`.

These fields mean the same in all of them:

| Field | Meaning |
| --- | --- |
| `version` | The version of the game that the file is from |
| `words` | In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` |
| `id` | The same in every language. The files name each other by it |
| `itemId` | The game's own number for it. It never changes |
| `name`, `description` | Translated |
| `fighter` | The id of the fighter |
| `picture`, `icon` | Path of a [picture](#pictures-and-videos) |
| `video` | Path of a [video](#pictures-and-videos) |

The makers of the game renamed a few things from one version to the next. To follow something through versions, use its `itemId`.

## Languages

There are 13, written [as in League](../getting-started/locales.md): `ar_ae`, `de_de`, `en_us`, `es_es`, `es_mx`, `fr_fr`, `ja_jp`, `ko_kr`, `pt_br`, `th_th`, `tr_tr`, `zh_cn` and `zh_tw`. What is not translated is in English. In Thai those are most of the names.

The game itself has no **Simplified Chinese** (`zh_cn`). Ours is made from its Traditional Chinese texts (`zh_tw`): in simplified characters, with the names and words that Riot uses in China. Ahri is 阿狸 there and not 阿璃, and a skin or move that League has too is named as in League. We convert it by program, so a sentence can read a little differently from how Riot would write it. `0.5.1` has no Chinese at all.

The game writes some names only in capitals, such as `SKULLCRACK`. When it writes the same name normally anywhere else, you get that one. The others stay in capitals.

## Fighters

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fighters/en_us.json fighters[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `itemId`, `name` | string | |
| `nickname` | string | "The Nine-Tailed Fox". Translated |
| `bio` | string | A short text about how they fight |
| `story` | string | A longer text about who they are |
| `skin` | string | The id of the skin a fighter comes with |
| `taunt` | string | The id of the taunt a fighter comes with |
| `portraits` | object | Paths of pictures, see below |
| `moves` | object[] | What the command list has, see [Moves](#moves) |
| `videos` | object[] | All videos of the command list |
| `augments` | object[] | What this fighter can pick up in the survival mode: `id`, `name` and `description`. Since `1.2.3` |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fighters/en_us.json fighters[].portraits -->

| Portrait | Good to know |
| --- | --- |
| `small` | From a fight |
| `large` | The biggest one |
| `largeGray` | The same without colour |
| `wide` | From the menus |
| `screen`, `talking` | `null` for some fighters |

Only fighters you can play are in the list.

### Moves

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fighters/en_us.json fighters[].moves[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Made from the English name |
| `name` | string | |
| `kind` | string, null | `normal`, `special`, `super`, `ultimate`, `assist` or `superAssist` |
| `input` | string, null | The [buttons](#buttons), such as `down+S1` |
| `notation` | string, null | The same as players write it, such as `2S1` |
| `bars` | number, null | How many bars of the super meter it costs, when the game says so |
| `description` | string | |
| `notes` | string[] | Short texts beside the name, such as "(in Twilight Shroud)" |
| `video` | string, null | |
| `frames` | string[] | The `id`s of its attacks in the [frame data](#frame-data). Empty when we have none |

> [!IMPORTANT]
> The game's own list of moves is not in the files we have, only its texts and its videos. We join them where both have the same name or the same buttons. Where the game does not say the buttons of a move, they come from the [2XKO wiki](https://wiki.play2xko.com/), and only when the game has a video of exactly these buttons. What we do not find is `null`, each on its own: a move without `input` can still have a `kind` or a `video`, so check every field. In `1.3.3`, 341 of 401 moves have their buttons, and 342 their video.

The videos that belong to no move are still in `videos`:

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fighters/en_us.json fighters[].videos[] -->

| Field of a video | Type | Meaning |
| --- | --- | --- |
| `input` | string, null | The buttons it shows |
| `notation` | string, null | The same as players write it |
| `label` | string | What the makers call it, such as `jS2` |
| `move` | string, null | The `id` of the move, when we know it |
| `video` | string | |

### Buttons

The game writes them in several ways. We write all of them in one, in `input`. `notation` has the same as players write it, in combos and on the 2XKO wiki, with the directions as the keys of a number pad (numpad notation):

| `input` | `notation` | Meaning |
| --- | --- | --- |
| `L`, `M`, `H`, `S1`, `S2`, `T` | `5L`, `5M`, `5H`, `5S1`, `5S2`, `5T` | Light, medium, heavy, special 1, special 2 and tag |
| `down+S1`, `down+forward+H` | `2S1`, `3H` | A direction held while pressing the button. `forward` is towards the opponent: `6` on the number pad |
| `air L+M` | `j.(L+M)` | Two buttons pressed together |
| `S1 > H` | `5S1~H` | One after another |
| `super S1`, `super S2` | `Super1`, `Super2` | A super |
| `S1+S2` | `Ultimate` | The ultimate |
| `forward+T`, `back+T`, `down+T` | `6T`, `4T`, `2T` | The two assists and the super assist |
| `air S2`, `run H`, `hold S1` | `j.S2`, `66H`, `5[S1]` | In the air, while running, or held |
| `wraith S1`, `unbreakable down+S2`… | `wraith 5S1`, `unbreakable 2S2`… | Only in a special state of this fighter |

## Frame data

`cdragon/frames/{fighter}.json` says when each attack hits, for how much, and who can act first after it. Every version since `0.6.5` has these files, but in `0.6.5` itself no attack says which move it belongs to. On explore they are a table on the page of each fighter, for example [Ahri](https://explore.communitydragon.org/2xko/latest/?view=fighters&fighter=ahri).

```js
const base = "https://static.communitydragon.org/2xko/latest/";
const load = async (path) => (await fetch(`${base}cdragon/${path}.json`)).json();
const [{ fighters }, { attacks }] = await Promise.all([load("fighters/en_us"), load("frames/ahri")]);

const low = attacks.find(({ notation }) => notation === "2L");
low.startup; // 7
low.onBlock; // -3

// the attacks of a move
const bounce = fighters.find(({ id }) => id === "ahri").moves.find(({ id }) => id === "bounce");
attacks.filter(({ id }) => bounce.frames.includes(id));
```

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/frames/ahri.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `version` | string | |
| `fighter` | string | The id of the fighter |
| `fps` | number | Frames in a second, 60. All times here are counted in frames |
| `attacks` | object[] | |

One move can have several attacks: a short and a long press, or what follows when it hits.

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/frames/ahri.json attacks[] -->

| Field of an attack | Type | Meaning |
| --- | --- | --- |
| `id` | string | The makers' name for it, such as `atk_bsc_std_a1`. With `_charged` at the end the button was held long enough |
| `move` | string, null | The `id` of its move in the file with the fighters. `null` for most normals, which the game's list of moves does not have |
| `notation` | string, null | Its [buttons](#buttons) as players write them |
| `damage` | number, null | What one hit takes. `null` when its hits take different amounts, which are in `hits` |
| `startup` | number, null | The first frame that can hit, counted from 1: with 7 it hits on the 7th frame |
| `active` | number[][] | The first and the last frame of each time that it can hit, such as `[[19, 20], [23, 24]]` |
| `recovery` | number, null | The frames after the last active one, until the fighter can act again. In the air, landing can end it sooner |
| `total` | number, null | All frames of the attack |
| `onBlock` | number, null | Who can act first after it was blocked. With 2 the fighter can act two frames before the opponent, with -3 three frames after |
| `onHit` | number, null | The same after it hit. `null` when it throws the opponent into the air |
| `isFollowUp` | boolean | It begins inside another attack, such as the release of a held button or a throw that has caught the opponent. Its frames count from there, which is later than the press |
| `hits` | object[] | Its hits one by one. Empty for an attack that hits nobody by itself |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/frames/ahri.json attacks[].hits[] -->

| Field of a hit | Type | Meaning |
| --- | --- | --- |
| `first` | number | The first frame in which it can hit |
| `last` | number, null | The last one. `null` when something else ends it, such as landing |
| `damage` | number, null | |
| `chip` | number, null | What it takes from an opponent who blocks |
| `hitStun`, `blockStun` | number, null | For how many frames the opponent cannot act |
| `zone` | string, null | How it hits: `low`, `overhead`, `high` for an ordinary hit, `throw` or `unblockable` |

> [!IMPORTANT]
> The numbers are read from the game's files and not measured in a match. `onBlock` and `onHit` are for the first frame of the first hit, against an opponent who stands. There is no estimate of them for throws, assists, attacks in the air, or the later hits of an attack. What a projectile does is not in the files, and neither are attacks that depend on the state of the match or that we could not read to the end. In `1.3.3`, 762 of 1068 attacks have a `startup`, 274 an `onBlock` and 166 an `onHit`.

## Skins

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/skins/en_us.json skins[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `itemId`, `name`, `description` | string | |
| `fighter` | string | The id of the fighter |
| `rarity` | string, null | `common`, `uncommon`, `rare`, `epic`, `legendary`, `mythic` or `ultimate` |
| `isBase` | boolean | The one a fighter comes with |
| `picture` | string | |
| `colours` | object[] | The same skin in other colours, see the next table |

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/skins/en_us.json skins[].colours[] -->

| Field of a colour | Type | Meaning |
| --- | --- | --- |
| `id`, `itemId`, `name` | string | |
| `isDefault` | boolean | The skin as it is |
| `rarity` | string, null | As for the skin |
| `picture` | string, null | Only the first colour and a few others have one |

To see a skin from all sides and in every colour, take its [3D model](2xko-models.md).

## Collectibles

Taunts, stickers, cards, titles, clothes, emotes, finishers and stages all have these fields:

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/titles/en_us.json titles[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `itemId`, `name` | string | |
| `description` | string | Often empty, or only a word on where it comes from |
| `fighter` | string, null | The id of the fighter it is about |
| `rarity` | string, null | As for skins. `null` for many |

Titles have nothing else. The others also have:

| File | Field | Meaning |
| --- | --- | --- |
| `taunts` | `picture` | |
| `stickers` | `picture`, `sheet` | `sheet` has all pictures of a moving sticker in one, and is `null` for the others |
| `cards` | `icon`, `picture`, `background`, `foreground` | A moving card has a `background` and a `foreground`, and its `picture` is `null` |
| `avatar` | `part`, `picture` | `part` is where it goes: `hat`, `hair`, `head`, `bodyUpper`, `bodyLower`, `hands`, `feet`… |
| `emotes` | `isGroup`, `picture` | `isGroup` is `true` for the ones two players do together |
| `finishers` | `picture`, `video` | |
| `stages` | `icon`, `picture` | |

## Fuses

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/fuses/en_us.json fuses[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id`, `itemId`, `name`, `description` | string | |
| `isPlayable` | boolean | `false` for one that is still in the files but can no longer be picked |
| `icon` | string | |

## Names

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/names/zh_cn.json names[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `fighter`, `move`, `skin`, `taunt`, `sticker`, `card`, `title`, `clothes`, `emote`, `finisher`, `stage` or `fuse` |
| `key` | string | Its `id` in the other files. For a move with the fighter in front: `ahri/foxfire_blast` |
| `name` | string | Translated |
| `english` | string, optional | The English name, when it is a different one |
| `search` | string[], optional | Other words to search for, such as nicknames, short names, pinyin and initials |
| `about` | string, optional | The nickname of a fighter, or the fighter something belongs to |
| `tier` | string, optional | The rarity |
| `icon` | string, optional | |

It works like the [file with League's names](../league/names.md).

## Pictures and videos

Put the address of the version in front of a path: `https://static.communitydragon.org/2xko/latest/` and the `picture`. Pictures are `.png` and videos are `.mp4`.
