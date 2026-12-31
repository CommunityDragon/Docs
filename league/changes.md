---
title: What changed in a patch
description: Read what a patch of League, TFT, VALORANT, 2XKO or Runeterra changed, what is new in it, and which files of League are different, as JSON.
order: 15
---

# What changed in a patch

[What changed on explore](https://explore.communitydragon.org/lol/latest/?view=changes) compares each League patch with the one before, and the test server with the live game. Everything it shows comes from a few files that your program can read too. They cover every patch since 7.2.

The addresses start with `https://explore.communitydragon.org/changes/lol/`:

| File | Holds |
| --- | --- |
| [`index.json`](https://explore.communitydragon.org/changes/lol/index.json) | All patches, newest first, with how much each one changed. `pbe` comes before them |
| [`16.24.json`](https://explore.communitydragon.org/changes/lol/16.24.json) | One patch: new things and changed numbers |
| [`pbe.json`](https://explore.communitydragon.org/changes/lol/pbe.json) | What the test server has that the live game does not |
| [`history/champions/ahri.json`](https://explore.communitydragon.org/changes/lol/history/champions/ahri.json) | Every patch that changed one thing, here Ahri, newest first |
| [`words/16.24/de_de.json`](https://explore.communitydragon.org/changes/lol/words/16.24/de_de.json) | The names and sentences of a patch in [another language](#names-and-sentences-in-other-languages) |
| [`16.24.files.txt`](https://explore.communitydragon.org/changes/lol/16.24.files.txt), [`pbe.files.txt`](https://explore.communitydragon.org/changes/lol/pbe.files.txt) | [Every file](#the-list-of-files) that is new, different, moved or gone |

They are made from the files of the game, not from Riot's patch notes. So they also have changes nobody announced, and they miss changes in how something works that no number or text shows. A new patch is there within about an hour after its folder on raw is ready. When a patch came out is in [`versions.json`](../getting-started/patches.md#know-when-a-new-version-is-ready), as the `date` of each version.

Items, runes, augments and the rest have a history too, in the folder of their `kind`: [`history/items/3153.json`](https://explore.communitydragon.org/changes/lol/history/items/3153.json) is Blade of the Ruined King. To link to it on explore, put the same name behind `of=`: [`?view=changes&of=items/3153`](https://explore.communitydragon.org/lol/latest/?view=changes&of=items/3153). Something no patch we have changed has no history file.

On explore you also find the history at the end of a thing's own page: champions, items, augments and traits of TFT, cards and champions of Runeterra, 2XKO's fighters and VALORANT's agents. [Karma of TFT's set 12](https://explore.communitydragon.org/lol/14.16/?view=tftset&champion=karma) is one. A page of an older version stops at that version.

Every new or different text, with all languages, is in [another file](tooltips.md#new-texts-in-a-patch).

The first part of this page is about League. [TFT](#teamfight-tactics) and [the other games](#valorant-2xko-and-legends-of-runeterra) have files of the same shape.

In TypeScript, the files of a patch are `Changes`, `index.json` is `ChangesIndex` and a history is `ChangesHistory`. [Types for your language](../types.md) has them for C#, Python, Go and others too.

## What is in a file

The file of a patch:

<!-- check https://explore.communitydragon.org/changes/lol/16.24.json . -->

| Field of a patch | Type | Meaning |
| --- | --- | --- |
| `format` | number | The version of the format of this file |
| `patch` | string | The patch, or `pbe` |
| `previous` | string | The patch it is compared with |
| `files` | object, optional | How many files are `added`, `changed`, `moved` or `removed`. Only League has it |
| `new` | object[] | [New things](#new-things), a group for each kind |
| `numbers` | object[] | [Changed numbers and texts](#the-numbers-of-a-patch), a group for each kind |

`index.json` is a list with one of these for each patch:

<!-- check https://explore.communitydragon.org/changes/lol/index.json [] -->

| Field of the index | Type | Meaning |
| --- | --- | --- |
| `patch` | string | The patch, or `pbe` |
| `changed` | object, optional | How many things of each kind it changed |
| `new` | object, optional | How many new things of each kind it has |
| `files` | object, optional | How many files are `added`, `changed`, `moved` or `removed` |

And a history is a list with the patches that changed one thing:

<!-- check https://explore.communitydragon.org/changes/lol/history/champions/ahri.json [] -->

| Field of a history | Type | Meaning |
| --- | --- | --- |
| `patch` | string | The patch, or `pbe` |
| `parts` | object[] | What it changed, as in the file of the patch |

## The numbers of a patch

```js
const changes = "https://explore.communitydragon.org/changes/lol/";
const { numbers } = await (await fetch(changes + "16.24.json")).json();

const champions = numbers.find((group) => group.kind === "champions");
for (const champion of champions?.entries ?? []) {
  for (const part of champion.parts) {
    for (const change of part.changes) {
      if (change.what === "text") {
        console.log(champion.name.en, part.slot, change.from?.en, "→", change.to?.en);
      }
    }
  }
}
// Akshan R Bullets execute minions and apply Lifesteal. … → Bullets execute minions and apply On-Hit … at 30% damage, …
```

`numbers` has one group for each `kind` with changes: `champions`, `items`, `runes`, `augments`, `spells` (summoner spells), `units` (monsters, minions and turrets), `classic` (champions of League Classic) and `modes` (champions of other modes). A kind without changes is left out.

<!-- check https://explore.communitydragon.org/changes/lol/16.24.json numbers[] -->

| Field of a group | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `champions`, `items`, `runes`… |
| `entries` | object[] | One for each champion, item and so on, see the next table |

<!-- check https://explore.communitydragon.org/changes/lol/16.21.json numbers[].entries[] -->

| Field of an entry | Type | Meaning |
| --- | --- | --- |
| `id` | number, optional | The id used everywhere else. `units` have none |
| `ids` | number[], optional | Other ids of the same item with the same changes. Many items have one for each mode |
| `key` | string, optional | The name of a champion or a unit in the files, such as `MonkeyKing`. In small letters it is the name of the file in `history/`. The others have their `id` there |
| `name` | object | `en` and `zh`. `zh` is left out when it is the same, and both when the game's files have no name for it. The other form of a champion has it in brackets, such as `Nidalee (Cougar)` |
| `picture` | string, optional | Path below the folder of the patch on raw |
| `parts` | object[] | A champion's abilities and base stats. Everything else has one part |
| `modes` | string[], optional | The modes an augment is in: `CHERRY` is Arena and `KIWI` is ARAM: Mayhem |

<!-- check https://explore.communitydragon.org/changes/lol/16.24.json numbers[].entries[].parts[] -->

| Field of a part | Type | Meaning |
| --- | --- | --- |
| `slot` | string, optional | `base` for the base stats, `attack`, `P` for the passive, `Q`, `W`, `E` or `R` |
| `name` | object, optional | Name of the ability |
| `picture` | string, optional | Its icon |
| `changes` | object[] | What is different, see the next table |

<!-- check https://explore.communitydragon.org/changes/lol/16.21.json numbers[].entries[].parts[].changes[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `what` | string | The number or text that is different, see below |
| `from`, `to` | number[], object, null | The value before and after. `null` when it is new or gone. Recipes also use lists of items (`object[]`). |
| `by` | string, optional | The stat a number is multiplied with |
| `mode` | string, optional | The game mode, when the number counts only there: `ARAM`, `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `URF`, `RUBY` (Doom Bots)… |
| `percent` | boolean, optional | `true` when the game shows a share as a percentage: `0.15` is 15% |
| `name` | object, optional | English (`en`) and Chinese (`zh`) names of the size or range that changed |

The most common words in `what`:

| `what` | Meaning |
| --- | --- |
| `stat.armor` | A stat of a champion or an item, here armor |
| `stat.collisionRadius`, `stat.gameplayRadius`, `stat.selectionRadius`, `stat.selectionHeight`, `stat.acquisitionRange` | [Dimensions and target acquisition](ability-numbers.md#base-stats) of champions and units. A gameplay radius override can be added or removed |
| `range` | Cast range. In this feed it always means `castRange` in the ability file |
| `displayRange` | The separate display override |
| `value.BaseDamage` | A number of an ability, under the name Riot gave it |
| `ratio.TotalDamage.bonus ad` | How much of a stat is added to a number, here bonus attack damage |
| `cooldown`, `cost`, `recharge` | Of an ability |
| `price`, `combine`, `recipe` | Of an item. `combine` is the gold on top of its parts |
| `text` | The sentences of the description that read differently, with their numbers filled in |

- `from` and `to` are lists with one number per rank. The list has a single number when all ranks have the same, and 18 when there is one per champion level.
- Shares are written as `0.6` for 60%.
- For `text` they are objects with `en` and `zh`, and for `recipe` lists of items with `id`, `name` and `picture`. Each sentence of a `text` is on a line of its own, and sentences that stayed the same are left out. Before patch 11.1 it is the whole description, with names such as `@TotalDamage@` in place of the numbers.

Show the `text` first when there is one. A `value` alone can mislead, because Riot sometimes replaces one by another that means the opposite. In 16.24 Akshan's `OnHitDamageReduction` of 25% is gone and an `OnHitRatio` of 30% is new. The sentences say what that means: on-hit effects went from 25% to 30%.

More names can appear with any patch. Show the ones you do not know as they are.

## New things

`new` has a group for each kind of new things:

<!-- check https://explore.communitydragon.org/changes/2xko/1.3.3.json new[] -->

| Field of a group | Type | Meaning |
| --- | --- | --- |
| `kind` | string | `champions`, `skins`, `chromas`, `items`, `runes`, `augments`, `icons`, `emotes`, `wards`, `companions` (Little Legends), `screens` and `interfacePictures` (the [game's interface](interface.md))… |
| `list` | object[] | The new things, see the next table |
| `gone` | number, optional | How many were taken out |
| `removed` | object[], optional | What was taken out, with the same fields as in `list`. League and TFT only count them |

<!-- check https://explore.communitydragon.org/changes/lol/16.21.json new[].list[] -->

| Field of a new thing | Type | Meaning |
| --- | --- | --- |
| `id` | number | The id in the client's files. See [skins](skins.md), [items](items.md) and [other cosmetics](cosmetics.md). It is 0 for what has a `key` |
| `key` | string, optional | The id of a screen or a picture of the interface, or the name of a game mode in the files |
| `name` | object | `en` and `zh`. Screens and pictures of the interface only have `en` |
| `picture` | string, optional | Path below the folder of the patch on raw |
| `champion` | string, optional | Whose skin it is |
| `rarity` | string, optional | Such as `epic` |
| `count` | number, optional | For chromas, how many new ones the skin has. For cards, how many look the same |
| `modes` | string[], optional | The modes an augment or a screen is in |

## Names and sentences in other languages

The files above have English and Chinese. The other languages are in files next to them, one for each patch and language. [`words/16.24/languages.json`](https://explore.communitydragon.org/changes/lol/words/16.24/languages.json) lists the languages a patch has, such as `de_de`, `ko_kr` and `zh_tw`.

<!-- check https://explore.communitydragon.org/changes/lol/words/16.24/de_de.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `names` | object | Names by key. A name that is the same as in English is left out |
| `texts` | object, optional | The `text` changes by key. Missing when no sentence changed |

<!-- check https://explore.communitydragon.org/changes/lol/words/16.24/de_de.json texts{} -->

| Field of a text | Type | Meaning |
| --- | --- | --- |
| `from` | string, optional | The sentences before. Missing when they are new |
| `to` | string, optional | The sentences after. Missing when they are gone |

A key is the `kind` and the name of the thing's file in `history/`. An ability has its `slot` behind that, and new things have their `id`:

| Key | Belongs to |
| --- | --- |
| `items/3153` | An item, also one that is only part of a recipe that changed |
| `champions/akshan/E` | An ability |
| `skins/83059` | A new skin |
| `units/sru_dragon_elder` | A monster, minion or turret |

This prints what changed on abilities in German:

```js
const changes = "https://explore.communitydragon.org/changes/lol/";
const { names, texts } = await (await fetch(changes + "words/16.24/de_de.json")).json();

for (const [key, { from, to }] of Object.entries(texts)) {
  if (key.startsWith("champions/")) {
    console.log(names[key] ?? key, from, "→", to);
  }
}
```

For all patches of one champion or item, put the language and the name of its history file behind `words-of/`: [`words-of/de_de/champions/akshan`](https://explore.communitydragon.org/changes/lol/words-of/de_de/champions/akshan). The answer has the same fields for each patch: `{ "16.24": { "names": …, "texts": … } }`.

## The list of files

`16.24.files.txt` has one line per file, and the first character says what happened to it:

| Line | Meaning |
| --- | --- |
| `+ path` | New |
| `~ path` | Different |
| `- path` | Gone |
| `> old path`, a tab, `new path` | The same file under another name |

Paths are below the folder of the patch on [raw](https://raw.communitydragon.org/16.24/). A list can have more than 50,000 lines. [`pbe.files.txt`](https://explore.communitydragon.org/changes/lol/pbe.files.txt) compares the test server with the live game in the same way, so its `~` lines show what the next patch may change. For all files of a folder in one zip, see [Bulk downloads](../getting-started/bulk-downloads.md#download-one-folder). This prints the new splash art of a patch:

```python
import urllib.request

url = "https://explore.communitydragon.org/changes/lol/16.24.files.txt"
request = urllib.request.Request(url, headers={"User-Agent": "my-league-tool"})
for line in urllib.request.urlopen(request).read().decode().splitlines():
    if line.startswith("+ ") and "_splash_uncentered_" in line:
        print("https://raw.communitydragon.org/16.24/" + line[2:])
```

## Which patches touched a file

Put a file's path below the patch folder behind `https://explore.communitydragon.org/changes/lol/files/`. For Ahri's data that is [`game/data/characters/ahri/ahri.bin`](https://explore.communitydragon.org/changes/lol/files/game/data/characters/ahri/ahri.bin):

<!-- check https://explore.communitydragon.org/changes/lol/files/game/data/characters/ahri/ahri.bin . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `path` | string | The path you asked for |
| `since` | string | The oldest patch that was looked at |
| `patches` | object[] | The patches that touched the file, newest first. Empty when none did, also for a path that never existed |

<!-- check https://explore.communitydragon.org/changes/lol/files/game/assets/characters/brand/skins/base/particles/brand_base_cape_nebula.brand_vfx_vu.png patches[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `patch` | string | The patch, or `pbe` |
| `fate` | string | `added`, `changed`, `moved` or `removed` |
| `from` | string, optional | For a moved file, the path it had before. The older patches in the list are about that path |
| `to` | string, optional | For a path that a file left, where the file went |

## Teamfight Tactics

[What changed for TFT](https://explore.communitydragon.org/tft/latest/?view=changes) has files of the same shape under `https://explore.communitydragon.org/changes/tft/`:

| File | Holds |
| --- | --- |
| [`index.json`](https://explore.communitydragon.org/changes/tft/index.json) | All patches, newest first |
| [`19.2.json`](https://explore.communitydragon.org/changes/tft/19.2.json), [`pbe.json`](https://explore.communitydragon.org/changes/tft/pbe.json) | One patch, or what the test server has that the live game does not |
| [`history/champions/aphelios19.json`](https://explore.communitydragon.org/changes/tft/history/champions/aphelios19.json) | Every patch that changed Aphelios in set 19 |
| [`champions.json`](https://explore.communitydragon.org/changes/tft/champions.json) | The champions of every set in these files, the newest set first |

The patches before `18.7` are those of League, from the time TFT was a part of its client: [`12.5.json`](https://explore.communitydragon.org/changes/tft/12.5.json) compares TFT in 12.5 and 12.4. They go from `10.20` to `16.16`, see [earlier sets](../games/tft-numbers.md#earlier-sets). The first patch of a new set only lists what is new and counts what is gone, because two sets have hardly a number in common.

There is no list of files for TFT. These things are different from League:

- The kinds are `champions`, `traits`, `items` and `augments`. Each entry has a `key` and no `id`, and `history/` has its file under that key.
- Since `19.1` there are also `companions` (Little Legends), `arenas`, `booms`, `portals`, `emotes` and `icons`, from [TFT's own lists](../games/tft-collectibles.md). The levels of a Little Legend or a boom are one entry, with the `key` of the list without its end: `ghosty_fire`. In `new`, `id` is the `itemId` of the first level. They do not belong to a set, so they are compared in the first patch of a new set too.
- A champion's parts have the `slot` `base` or `ability`.
- `what` can also be `gold` (what a champion costs), `traits`, `role`, `tier` (of an augment) or `units` (how many champions a trait needs). For what players collect it is `name`, `rarity`, `features` (a list, such as Custom Soundtrack) or `text`.
- `text` has its numbers filled in.
- The [other languages](#names-and-sentences-in-other-languages) have the same files here, such as [`words/19.2/ko_kr.json`](https://explore.communitydragon.org/changes/tft/words/19.2/ko_kr.json) and [`words-of/ko_kr/champions/19_ahri`](https://explore.communitydragon.org/changes/tft/words-of/ko_kr/champions/19_ahri). New things have their `key` there too.
- A change and a new thing have two more fields each:

<!-- check https://explore.communitydragon.org/changes/tft/19.2.json numbers[].entries[].parts[].changes[] -->

| Field of a change | Meaning |
| --- | --- |
| `per` | What several numbers are for: `star` for one, two and three stars, `units` for how many champions of a trait there are, or `hit` for the damage of a VALORANT weapon to the head, the body and the legs |
| `units` | These numbers of champions, such as `[2, 4, 6]` |

<!-- check https://explore.communitydragon.org/changes/tft/19.1.json new[].list[] -->

| Field of a new thing | Meaning |
| --- | --- |
| `key` | The name of its file in `history/` |
| `cost` | What a new champion costs in gold |

`champions.json` is a list:

<!-- check https://explore.communitydragon.org/changes/tft/champions.json [] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | string | The champion's name in the files, with its set: `aphelios19` |
| `name` | object | `en` and `zh` |
| `picture` | string | Path of its portrait below the folder of `patch` |
| `patch` | string | The newest patch that has this champion |
| `set` | number | The set it is in |
| `cost` | number | What it costs in gold |

## VALORANT, 2XKO and Legends of Runeterra

These three have the same files under their own names. The pages are [VALORANT](https://explore.communitydragon.org/val/latest/?view=changes), [2XKO](https://explore.communitydragon.org/2xko/latest/?view=changes) and [Runeterra](https://explore.communitydragon.org/lor/latest/?view=changes).

| File | Holds |
| --- | --- |
| [`val/index.json`](https://explore.communitydragon.org/changes/val/index.json), [`2xko/index.json`](https://explore.communitydragon.org/changes/2xko/index.json), [`lor/index.json`](https://explore.communitydragon.org/changes/lor/index.json) | All versions, newest first |
| [`val/13.09.00.5804228.json`](https://explore.communitydragon.org/changes/val/13.09.00.5804228.json), [`2xko/1.3.3.json`](https://explore.communitydragon.org/changes/2xko/1.3.3.json), [`lor/7.11.16.json`](https://explore.communitydragon.org/changes/lor/7.11.16.json) | One version, compared with the one in `previous` |
| [`val/history/agents/rift.json`](https://explore.communitydragon.org/changes/val/history/agents/rift.json) | Every version that changed Astra, also [as a page](https://explore.communitydragon.org/val/latest/?view=changes&of=agents/rift). The name of the file is the `key` in small letters |

There is no `pbe.json` and no list of files. The words in `kind` are mostly the names of the finished files of [VALORANT](../games/valorant-agents.md), [2XKO](../games/2xko-fighters.md) and [Runeterra](../games/runeterra-cards.md), and `key` is the `id` in them. Runeterra has two more: `created` for cards that other cards create, and `foes` for the powers of opponents.

<!-- check https://explore.communitydragon.org/changes/2xko/1.0.1.json new[].list[] -->

| Field of a new thing | Type | Meaning |
| --- | --- | --- |
| `id` | number | Only its place in the list. Use the `key` |
| `key` | string | The `id` in the finished files |
| `name` | object | `en` and `zh`. For 2XKO `zh` is [our own Simplified Chinese](../games/2xko-fighters.md#languages) |
| `picture` | string, optional | Path below the folder of the version on `https://static.communitydragon.org/`, such as `lor/7.11.16/` |
| `about` | object, optional | What it belongs to, in `en` and `zh`: the weapon of a skin, the fighter of a taunt, the region of a card |
| `pictureOf` | string, optional | The version that has the picture, when this one does not |

What is changed has some of these fields too, `about` and `pictureOf` with the same meaning. A part has two more:

<!-- check https://explore.communitydragon.org/changes/2xko/1.1.3.json numbers[].entries[].parts[] -->

| Field of a part | Meaning |
| --- | --- |
| `key` | The `id` of the ability, move or star in the finished files |
| `fate` | `added` or `removed` when the part itself is new or gone, such as a move that a fighter got |

- `what` is `text` or `name` most of the time. Runeterra's cards also have `mana`, `attack`, `health`, `keywords`, `tribes`, `rarity` and `levelUp`.
- The [other languages](#names-and-sentences-in-other-languages) have the same files here, such as [`words/1.3.3/fr_fr.json`](https://explore.communitydragon.org/changes/2xko/words/1.3.3/fr_fr.json) and [`words-of/de_de/agents/clay`](https://explore.communitydragon.org/changes/val/words-of/de_de/agents/clay). A part without a `slot` has its `key` in the key, and these keys are longer:

| Key | Belongs to |
| --- | --- |
| `skins/melee_hypebeast3/about` | The `about` of a thing |
| `skins/melee_sovworld/name` | A change of words that is not called `text`: its `what` is behind the key |
| `fighters/vi/augment#2` | The second part in the same place, here another new augment |

- A text that changed only in English is not in the other languages.

### The numbers of a VALORANT match

What a version of VALORANT changed of prices, damage, cooldowns and the like is in `numbers` too, from `1.08` on:

| `kind` | What it has |
| --- | --- |
| `weapons` | A weapon. Its parts have the `slot` `primary` and `secondary` for the left and the right mouse button, and one without a `slot` is about the whole weapon. A change of both buttons is in both parts |
| `agents` | The numbers of an ability stand in its part, next to a new `text` |
| `modes`, `shields` | What a mode changes of the rules, and what a shield does |
| `rules` | The rules of a standard match, as one entry with the `key` `match` |

Such a change has a name and a unit of its own:

<!-- check https://explore.communitydragon.org/changes/val/12.09.00.4704114.json numbers[].entries[].parts[].changes[] -->

| Field of a change | Meaning |
| --- | --- |
| `what` | The number: `damage`, `fireRate`, `price`, `cooldown`, `spread.running`, `rounds.time`… |
| `name` | What it is called, in `en` and `zh` |
| `unit` | `seconds`, `metres`, `degrees`, `shotsPerSecond`, `credits`, `damage`, `count`… Missing for a word such as `High` |
| `from`, `to` | Lists of numbers, or a word in `en` and `zh` such as those for wall penetration. With `per: "hit"` there are three, for the head, the body and the legs, or one when all three are the same |
| `distance` | For damage, the metres from and to which it counts. The second one is `null` when there is no end. Each distance with other damage is a change of its own |

This prints what [12.09](https://explore.communitydragon.org/changes/val/12.09.00.4704114.json) did to the Bucky:

```js
const { numbers } = await (await fetch("https://explore.communitydragon.org/changes/val/12.09.00.4704114.json")).json();
const weapons = numbers.find(({ kind }) => kind === "weapons").entries;
const bucky = weapons.find(({ key }) => key === "pumpshotgun");
for (const { slot, changes } of bucky.parts) {
  for (const { name, from, to, unit } of changes) console.log(slot, name.en, from, "→", to, unit);
}
// primary Damage [40, 20, 17] → [34, 17, 14] damage …
```

[The history of a weapon or an agent](../games/valorant-numbers.md#history) in another file also has all numbers of each version, in every language.

## What is different inside a file

Select a file on explore and choose Compare patches in its details. The page shows both versions next to each other: JSON and `.bin` files value by value, text files line by line, and pictures side by side with their differences. It works for every game on explore, and for any two patches.

The address says which file and which patches, so you can link to it. This is Ahri in 16.6, compared with 16.5:

```text
https://explore.communitydragon.org/lol/16.6/game/data/characters/ahri/?view=compare&file=ahri.bin.json&with=16.5
```

Without `with` it compares with the patch before.
