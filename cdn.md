---
title: Short links on cdn
description: Every link of cdn.communitydragon.org, for League of Legends, Teamfight Tactics, VALORANT, 2XKO and Legends of Runeterra.
order: 20
---

# Short links on cdn

`cdn.communitydragon.org` gives you a picture, sound or piece of data of Riot's games by its id or name. You need no JSON first, and the link stays the same when Riot moves the file. To find a link by hand, use [the page on explore](https://explore.communitydragon.org/lol/latest/?view=cdn): type a name and copy what you need.

```html
<img src="https://cdn.communitydragon.org/latest/champion/ahri/square" alt="Ahri">
<img src="https://cdn.communitydragon.org/latest/item/3089" alt="Rabadon's Deathcap">
```

This page starts with League of Legends. The links of [Teamfight Tactics](#teamfight-tactics), [VALORANT](#valorant), [2XKO](#2xko) and [Legends of Runeterra](#legends-of-runeterra) are [further down](#links-of-the-other-games).

Every link of League starts with a patch, and the tables below leave it out:

```text
https://cdn.communitydragon.org/{patch}/{link}
```

| `{patch}` | |
| --- | --- |
| `latest` | The newest live patch |
| `16.24` | One patch. Only the first two numbers count, so `16.24.1`, as Data Dragon writes it, and `16.24.812.4437`, the `gameVersion` of a match, are the same |
| `pbe` | The test server |

With `lol/` in front of the patch, as for the other games, the links are the same.

On the day of a patch its folder can be a few hours late. Until then the number of that patch gives you `latest`, so new matches have pictures too. The header `X-Version` of every answer says which version it is from: a link with `/16.25/` that comes with `X-Version: 16.24` is one of these.

[`names`](https://cdn.communitydragon.org/latest/names) has the [names of everything](league/names.md) in League, for a search box or a menu.

## Champions

`{champion}` is the id, the alias or the English name, in any case: `62`, `MonkeyKing` and `wukong` are the same champion.

| Link | Gives |
| --- | --- |
| [`champion/{champion}/square`](https://cdn.communitydragon.org/latest/champion/ahri/square) | Square portrait, PNG |
| [`champion/{champion}/splash-art`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art) | Splash art, JPG |
| [`champion/{champion}/splash-art/centered`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art/centered) | Splash art with the champion in the middle, JPG |
| [`champion/{champion}/tile`](https://cdn.communitydragon.org/latest/champion/ahri/tile) | Square crop of the splash art, JPG |
| [`champion/{champion}/portrait`](https://cdn.communitydragon.org/latest/champion/ahri/portrait) | Tall picture of the loading screen, JPG or PNG |
| [`champion/{champion}/ability-icon/q`](https://cdn.communitydragon.org/latest/champion/ahri/ability-icon/q) | Ability icon, PNG: `q`, `w`, `e`, `r`, `p` or `passive` |
| [`champion/{champion}/data`](https://cdn.communitydragon.org/latest/champion/ahri/data) | The champion's [JSON file](league/champions.md) |
| [`champion/{champion}/numbers`](https://cdn.communitydragon.org/latest/champion/ahri/numbers) | The champion with [real numbers in every text](league/ability-numbers.md) |
| [`champion/{champion}/model`](https://cdn.communitydragon.org/latest/champion/ahri/model) | [3D model](league/models.md) with the animation of standing still, GLB. For another skin or a chroma add `/skin/{number}`: [`ahri/model/skin/15`](https://cdn.communitydragon.org/latest/champion/ahri/model/skin/15) |
| [`champion/generic/square`](https://cdn.communitydragon.org/latest/champion/generic/square) | Placeholder for "no champion" |
| [`champions`](https://cdn.communitydragon.org/latest/champions) | List of all champions with their skins, JSON |
| [`class/{class}`](https://cdn.communitydragon.org/latest/class/mage) | Icon of a class, PNG: `assassin`, `fighter`, `mage`, `marksman`, `support` or `tank` |

### Skins

Add `/skin/{number}` to `splash-art`, `splash-art/centered`, `tile` or `portrait`:

- [`champion/ahri/splash-art/skin/1`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art/skin/1)
- [`champion/ahri/portrait/skin/1`](https://cdn.communitydragon.org/latest/champion/ahri/portrait/skin/1)

The number counts within the champion, and `0` is the base skin. It is the last three digits of the [skin id](league/skins.md): `103001` is champion `103`, skin `1`.

[`chroma/{id}`](https://cdn.communitydragon.org/latest/chroma/103002) is the picture of a chroma, PNG. `{id}` is the id of the chroma, or of a skin that has chromas.

### Sounds of the champion select

| Link | Gives |
| --- | --- |
| [`champion/{champion}/champ-select/sounds/choose`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/choose) | Voice line of the pick, OGG |
| [`champion/{champion}/champ-select/sounds/ban`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/ban) | Voice line of the ban, OGG |
| [`champion/{champion}/champ-select/sounds/sfx`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/sfx) | Sound effect of the pick, OGG |

## Items

| Link | Gives |
| --- | --- |
| [`item/{item}`](https://cdn.communitydragon.org/latest/item/3089) | Icon, PNG |
| [`item/{item}/data`](https://cdn.communitydragon.org/latest/item/3089/data) | The entry from [`items.json`](league/items.md) |
| [`item/{item}/numbers`](https://cdn.communitydragon.org/latest/item/3089/numbers) | The item with [its stats and finished texts](league/item-numbers.md) |
| [`items`](https://cdn.communitydragon.org/latest/items) | The whole list |

`{item}` is the id or the English name: `3089` or `rabadons-deathcap`. Several items have the same name, one for each mode. A name gives you the one with the lowest id, so use the id when you have it.

## Runes

| Link | Gives |
| --- | --- |
| [`perk/{rune}`](https://cdn.communitydragon.org/latest/perk/8112) | Rune icon, PNG |
| [`perk/{rune}/data`](https://cdn.communitydragon.org/latest/perk/8112/data) | The entry from [`perks.json`](league/runes.md) |
| [`perk/{rune}/numbers`](https://cdn.communitydragon.org/latest/perk/8112/numbers) | The rune with [real numbers](league/item-numbers.md#runes) |
| [`perks`](https://cdn.communitydragon.org/latest/perks) | The whole list |
| [`perk-style/{tree}`](https://cdn.communitydragon.org/latest/perk-style/8100) | Icon of a rune tree, PNG |
| [`perk-style/{tree}/data`](https://cdn.communitydragon.org/latest/perk-style/8100/data) | The entry from [`perkstyles.json`](league/runes.md#perkstylesjson) |
| [`perk-styles`](https://cdn.communitydragon.org/latest/perk-styles) | All trees |
| [`stat-mod/{shard}`](https://cdn.communitydragon.org/latest/stat-mod/5008) | Icon of a stat shard, PNG |
| [`stat-mod/{shard}/data`](https://cdn.communitydragon.org/latest/stat-mod/5008/data) | The entry of the shard |

Names work here too: `perk/electrocute`, `perk-style/domination`, `stat-mod/adaptive-force`. You may write `rune` for `perk`, `rune-path` or `rune-style` for `perk-style`, and `stat-shard` for `stat-mod`.

## Summoner spells

| Link | Gives |
| --- | --- |
| [`summoner-spell/{spell}`](https://cdn.communitydragon.org/latest/summoner-spell/flash) | Icon, PNG |
| [`summoner-spell/{spell}/data`](https://cdn.communitydragon.org/latest/summoner-spell/flash/data) | The entry from [`summoner-spells.json`](league/summoner-spells.md) |
| [`summoner-spells`](https://cdn.communitydragon.org/latest/summoner-spells) | The whole list |

`{spell}` is the id or the English name: `4` or `flash`.

## Match data

These are the ids and words in the [match data of the Riot API](league/riot-api.md#short-links-for-every-field) that have a picture or a name in the game.

| Link | Gives |
| --- | --- |
| [`objective/{objective}`](https://cdn.communitydragon.org/latest/objective/baron) | Icon of a monster or building on the minimap, PNG |
| [`objective/{objective}/team/{team}`](https://cdn.communitydragon.org/latest/objective/baron/team/100) | The icon in the colour of a team, PNG. `{team}` is `100` or `blue`, `200` or `red` |
| [`objective/{objective}/square`](https://cdn.communitydragon.org/latest/objective/baron/square) | Portrait of a monster, PNG |
| [`objective/{objective}/circle`](https://cdn.communitydragon.org/latest/objective/baron/circle) | The same, round |
| [`position/{position}`](https://cdn.communitydragon.org/latest/position/jungle) | Icon of a position, SVG. `{position}` is `TOP`, `JUNGLE`, `MIDDLE`, `BOTTOM`, `UTILITY` or `fill` |
| [`augment/{augment}`](https://cdn.communitydragon.org/latest/augment/1141) | Icon of an [augment](league/augments.md) of Arena or ARAM: Mayhem, PNG |
| [`augment/{augment}/large`](https://cdn.communitydragon.org/latest/augment/1141/large) | The large one |
| [`augment/{augment}/data`](https://cdn.communitydragon.org/latest/augment/1141/data) | The entry from `cherry-augments.json` |
| [`augment/{augment}/numbers`](https://cdn.communitydragon.org/latest/augment/1141/numbers) | The augment with [real numbers](league/item-numbers.md#augments) |
| [`map/{map}`](https://cdn.communitydragon.org/latest/map/11) | Icon of a map, PNG |
| [`map/{map}/data`](https://cdn.communitydragon.org/latest/map/11/data) | The entry from [`maps.json`](league/queues-and-maps.md#mapsjson) |
| [`mode/{mode}`](https://cdn.communitydragon.org/latest/mode/ARAM) | Icon of a game mode, PNG. `{mode}` is `gameMode` of the match, or its name |
| [`mode/{mode}/data`](https://cdn.communitydragon.org/latest/mode/ARAM/data) | Name and description of the mode |
| [`queue/{queue}/data`](https://cdn.communitydragon.org/latest/queue/420/data) | The entry from [`queues.json`](league/queues-and-maps.md). A queue has no picture |
| [`tactician/{tactician}`](https://cdn.communitydragon.org/latest/tactician/13011) | Little Legend of a TFT match, PNG |
| [`tactician/{tactician}/data`](https://cdn.communitydragon.org/latest/tactician/13011/data) | The entry from [`companions.json`](league/cosmetics.md#little-legends-and-chibis) |

Lists are at [`augments`](https://cdn.communitydragon.org/latest/augments), [`maps`](https://cdn.communitydragon.org/latest/maps), [`modes`](https://cdn.communitydragon.org/latest/modes), [`queues`](https://cdn.communitydragon.org/latest/queues) and [`tacticians`](https://cdn.communitydragon.org/latest/tacticians).

`{objective}` is Riot's word, such as `BARON_NASHOR` or `riftHerald`, or one of these names:

| | |
| --- | --- |
| Epic monsters | `baron`, `rift-herald`, `voidgrub`, `atakhan`, `voracious-atakhan` |
| Dragons | `dragon` for no kind in particular, `infernal-dragon`, `ocean-dragon`, `mountain-dragon`, `cloud-dragon`, `hextech-dragon`, `chemtech-dragon`, `elder-dragon` |
| Camps | `blue-buff`, `red-buff`, `gromp`, `krug`, `wolf`, `raptor`, `scuttle-crab` |
| Buildings | `tower`, `inhibitor`, `nexus` |

The icons are there since `10.18`, the portraits since `12.22` and the team colours since `7.1`. The game has no team colours for the camps, voidgrubs, Atakhan and the Hextech and Chemtech dragons: use the plain icon there. Where they belong on the minimap is in [Places on the map](league/map-places.md).

## Ranks, mastery and challenges

| Link | Gives |
| --- | --- |
| [`rank/{rank}`](https://cdn.communitydragon.org/latest/rank/gold) | Emblem of a rank, PNG. `{rank}` is `IRON` to `CHALLENGER`, or `unranked`. The emblems have a wide empty border, that of `unranked` has none. Some are 2,560 × 1,440 pixels and some 1,280 × 720: show them all at the same width |
| [`rank/{rank}/crest`](https://cdn.communitydragon.org/latest/rank/gold/crest) | The small crest, SVG |
| [`mastery/{level}`](https://cdn.communitydragon.org/latest/mastery/10) | Crest of a champion mastery level, PNG. A level above the last crest has the last crest |
| [`challenge/{challenge}/level/{level}`](https://cdn.communitydragon.org/latest/challenge/101104/level/gold) | Token of a challenge, PNG. `{level}` is `IRON` to `CHALLENGER`; many challenges skip some |
| [`challenge/{challenge}/data`](https://cdn.communitydragon.org/latest/challenge/101104/data) | The entry from [`challenges.json`](league/cosmetics.md#challenges) |
| [`challenges`](https://cdn.communitydragon.org/latest/challenges) | All challenges |

Ranks are there since `12.1`.

## Icons, emotes, wards and honor

| Link | Gives |
| --- | --- |
| [`profile-icon/{id}`](https://cdn.communitydragon.org/latest/profile-icon/588) | Summoner icon, JPG |
| [`emote/{emote}`](https://cdn.communitydragon.org/latest/emote/1030) | Emote, PNG. `{emote}` is the id or the name |
| [`emote/{emote}/data`](https://cdn.communitydragon.org/latest/emote/1030/data) | The entry from [`summoner-emotes.json`](league/cosmetics.md#emotes) |
| [`emotes`](https://cdn.communitydragon.org/latest/emotes) | All emotes |
| [`ward/{id}`](https://cdn.communitydragon.org/latest/ward/1) | Ward skin, PNG |
| [`ward/{id}/shadow`](https://cdn.communitydragon.org/latest/ward/1/shadow) | Its shadow, PNG |
| [`honor/emblem/{honor}`](https://cdn.communitydragon.org/latest/honor/emblem/3) | Honor emblem, PNG. `{honor}` is 0 to 5 |
| [`honor/emblem/{honor}/level/{level}`](https://cdn.communitydragon.org/latest/honor/emblem/3/level/2) | The emblem at a checkpoint. `{level}` is 0 to 3, for honor 2 to 4 |
| [`honor/emblem/{honor}/locked`](https://cdn.communitydragon.org/latest/honor/emblem/1/locked) | The locked emblem |
| [`honor/emblem/generic`](https://cdn.communitydragon.org/latest/honor/emblem/generic) | Placeholder |

The older links without `emblem`, such as `honor/3`, still work. [`profile-icons`](https://cdn.communitydragon.org/latest/profile-icons) and [`wards`](https://cdn.communitydragon.org/latest/wards) are the lists with all ids and names.

## Data Dragon's addresses

A program that reads Data Dragon only has to change the host: [`/cdn/latest/data/en_US/championFull.json`](https://cdn.communitydragon.org/cdn/latest/data/en_US/championFull.json) and [`/cdn/16.24.1/img/champion/Ahri.png`](https://cdn.communitydragon.org/cdn/16.24.1/img/champion/Ahri.png) work here too. [Coming from Data Dragon](league/data-dragon.md#change-only-the-host) says what is different.

## Links of the other games

The links of League start with the patch. Those of the other games start with the game, and then go on in the same way:

```text
https://cdn.communitydragon.org/{game}/{version}/{link}
```

| Game | `{game}` | `{version}` |
| --- | --- | --- |
| [Teamfight Tactics](#teamfight-tactics) | `tft` | `latest`, `pbe`, `18.7` and from `19.1` on |
| [VALORANT](#valorant) | `val` | `latest`, and from `1.07` on |
| [2XKO](#2xko) | `2xko` | `latest`, and from `0.5.1` on |
| [Legends of Runeterra](#legends-of-runeterra) | `lor` | `latest`, and from `1.11.18` on |

A short version is the newest one that starts with it: `/val/13/` is the last version `13.…`. [`versions.json`](https://static.communitydragon.org/versions.json) has them all.

`{champion}`, `{agent}` and so on are the id, Riot's key or the name that players see. Letter case, spaces and punctuation do not matter, so `B.F. Sword`, `bf-sword` and `bfsword` are the same. In a link with [`?lang=`](#options) the name can also be in that language.

Sometimes several things have the same name:

- An id or key always comes first, so use it when you have it. It is in the lists and in `names`.
- Of things with one name you get the one that is in the game today, such as the champion in the shop of the current set, and otherwise the one with the lowest id.

Add `/data` to get the entry of one thing as JSON. The game does not have every picture for everything. Then the answer is a 404 that says so.

## Teamfight Tactics

The links start with `/tft/latest/`, and the data is from [these files](games/tft-numbers.md).

| Link | Gives |
| --- | --- |
| [`champion/{champion}/square`](https://cdn.communitydragon.org/tft/latest/champion/ahri/square) | Square icon, PNG |
| [`champion/{champion}/tile`](https://cdn.communitydragon.org/tft/latest/champion/ahri/tile) | Square part of the splash art, PNG |
| [`champion/{champion}/splash-art`](https://cdn.communitydragon.org/tft/latest/champion/ahri/splash-art) | Splash art, PNG |
| [`champion/{champion}/ability-icon`](https://cdn.communitydragon.org/tft/latest/champion/ahri/ability-icon) | Icon of the ability, PNG |
| [`champion/{champion}/data`](https://cdn.communitydragon.org/tft/latest/champion/ahri/data) | The champion with all numbers |
| [`champion/{champion}/model`](https://cdn.communitydragon.org/tft/latest/champion/ahri/model) | [3D model](games/tft-models.md) with animations, GLB |
| [`champions`](https://cdn.communitydragon.org/tft/latest/champions) | All champions of the set |
| [`trait/{trait}`](https://cdn.communitydragon.org/tft/latest/trait/pentakill) | Trait icon, PNG |
| [`trait/{trait}/data`](https://cdn.communitydragon.org/tft/latest/trait/pentakill/data) | The trait |
| [`traits`](https://cdn.communitydragon.org/tft/latest/traits) | All traits of the set |
| [`item/{item}`](https://cdn.communitydragon.org/tft/latest/item/infinity-edge) | Item icon, PNG |
| [`item/{item}/data`](https://cdn.communitydragon.org/tft/latest/item/infinity-edge/data) | The item |
| [`items`](https://cdn.communitydragon.org/tft/latest/items) | All items |
| [`augment/{augment}`](https://cdn.communitydragon.org/tft/latest/augment/pilfer) | Augment icon, PNG |
| [`augment/{augment}/data`](https://cdn.communitydragon.org/tft/latest/augment/pilfer/data) | The augment |
| [`augments`](https://cdn.communitydragon.org/tft/latest/augments) | All augments |
| [`model/{key}`](https://cdn.communitydragon.org/tft/latest/model/chibiahri_base_classic) | 3D model of a little legend, arena or monster, GLB |
| [`model/{key}/data`](https://cdn.communitydragon.org/tft/latest/model/yuumicat/data) | What the list says about one model: its animations, parts and pictures |
| [`models`](https://cdn.communitydragon.org/tft/latest/models) | The list of models with their keys, since `19.2` |
| [`rules`](https://cdn.communitydragon.org/tft/latest/rules) | Odds of the shop, levels, income and rounds |
| [`names`](https://cdn.communitydragon.org/tft/latest/names) | The names of everything |

A version has the champions and traits of its own set. For those of an older set, use a version of that time.

### Little Legends, arenas, booms and more

These start with `/tft/latest/` too, for every version since `18.7`. What they give comes from [TFT's own lists](games/tft-collectibles.md).

| Link | Gives |
| --- | --- |
| [`legend/{legend}`](https://cdn.communitydragon.org/tft/latest/legend/13010) | Little Legend, PNG |
| [`legend/{legend}/icon`](https://cdn.communitydragon.org/tft/latest/legend/13010/icon) | Small picture, PNG |
| [`legend/{legend}/circle`](https://cdn.communitydragon.org/tft/latest/legend/13010/circle) | Round picture, PNG |
| [`legend/{legend}/model`](https://cdn.communitydragon.org/tft/latest/legend/13010/model) | [3D model](games/tft-models.md), GLB, since `19.2` |
| [`legend/{legend}/data`](https://cdn.communitydragon.org/tft/latest/legend/13010/data) | Its entry in the list |
| [`legends`](https://cdn.communitydragon.org/tft/latest/legends) | All Little Legends, Chibis and other tacticians |
| [`arena/{arena}`](https://cdn.communitydragon.org/tft/latest/arena/arrowhead-arena) | Arena, PNG |
| [`arena/{arena}/icon`](https://cdn.communitydragon.org/tft/latest/arena/arrowhead-arena/icon) | Small picture, PNG |
| [`arena/{arena}/model`](https://cdn.communitydragon.org/tft/latest/arena/arrowhead-arena/model) | [3D model](games/tft-models.md), GLB, since `19.2` |
| [`arena/{arena}/data`](https://cdn.communitydragon.org/tft/latest/arena/arrowhead-arena/data) | Its entry |
| [`arenas`](https://cdn.communitydragon.org/tft/latest/arenas) | All arenas |
| [`boom/{boom}`](https://cdn.communitydragon.org/tft/latest/boom/nova-bomb) | Boom, PNG |
| [`boom/{boom}/icon`](https://cdn.communitydragon.org/tft/latest/boom/nova-bomb/icon) | Small picture, PNG |
| [`boom/{boom}/data`](https://cdn.communitydragon.org/tft/latest/boom/nova-bomb/data) | Its entry |
| [`booms`](https://cdn.communitydragon.org/tft/latest/booms) | All booms |
| [`portal/{portal}`](https://cdn.communitydragon.org/tft/latest/portal/event-horizon) | Portal, PNG |
| [`portal/{portal}/icon`](https://cdn.communitydragon.org/tft/latest/portal/event-horizon/icon) | Small picture, PNG |
| [`portal/{portal}/data`](https://cdn.communitydragon.org/tft/latest/portal/event-horizon/data) | Its entry |
| [`portals`](https://cdn.communitydragon.org/tft/latest/portals) | All portals |
| [`emote/{emote}`](https://cdn.communitydragon.org/tft/latest/emote/joy-pengu) | Emote, PNG |
| [`emote/{emote}/icon`](https://cdn.communitydragon.org/tft/latest/emote/joy-pengu/icon) | Small picture, PNG |
| [`emote/{emote}/data`](https://cdn.communitydragon.org/tft/latest/emote/joy-pengu/data) | Its entry |
| [`emotes`](https://cdn.communitydragon.org/tft/latest/emotes) | All emotes |
| [`icon/{icon}`](https://cdn.communitydragon.org/tft/latest/icon/poro-king-icon) | Profile icon, PNG |
| [`icon/{icon}/data`](https://cdn.communitydragon.org/tft/latest/icon/poro-king-icon/data) | Its entry |
| [`icons`](https://cdn.communitydragon.org/tft/latest/icons) | All profile icons |

Each takes the number, the key or the name: [`legend/13010`](https://cdn.communitydragon.org/tft/latest/legend/13010) is `companion.item_ID` of a match, and [`legend/fireborn-hauntling`](https://cdn.communitydragon.org/tft/latest/legend/fireborn-hauntling) the same kind of link by name. A name, or a key without its end such as `ghosty_fire`, gives the first level of a Little Legend or a boom. For another level use its own key: [`legend/ghosty_fire_tier2`](https://cdn.communitydragon.org/tft/latest/legend/ghosty_fire_tier2).

### Older TFT links

TFT was part of the League client until patch `16.18`. The links from that time start with the League patch and still work:

| Link | Gives |
| --- | --- |
| [`/latest/tft/champion/{apiName}`](https://cdn.communitydragon.org/latest/tft/champion/TFT19_Ahri) | Champion icon, PNG |
| [`/latest/tft/trait/{apiName}`](https://cdn.communitydragon.org/latest/tft/trait/TFT19_Arcanist) | Trait icon, PNG |
| [`/latest/tft/item/{apiName}`](https://cdn.communitydragon.org/latest/tft/item/TFT_Item_InfinityEdge) | Icon of an item or augment, PNG |

`{apiName}` is the name the Riot API uses for TFT. With `latest`, `pbe` or a patch after `16.18` they give today's picture, also when Riot has renamed the key since, and for an older set the picture it had at its end: [`TFT16_Ahri`](https://cdn.communitydragon.org/latest/tft/champion/TFT16_Ahri). A patch up to `16.18` gives the picture of that patch.

## VALORANT

The links start with `/val/latest/`, and the data is from [these files](games/valorant-agents.md). All pictures are PNG.

The ids that Riot uses in matches and in what a player owns work in every link too, in capitals or not: [`agent/e370fa57-4757-3604-3648-499e1f642d3f/square`](https://cdn.communitydragon.org/val/latest/agent/e370fa57-4757-3604-3648-499e1f642d3f/square) is Gekko. When you do not know what an id is of, ask with `uuid`:

| Link | Gives |
| --- | --- |
| [`uuid/{uuid}`](https://cdn.communitydragon.org/val/latest/uuid/9928d119-4f2b-0412-fcc0-389c367d1989) | The picture of whatever has this id: an agent, an ability, a weapon, a card, a level or colour of a skin |
| [`uuid/{uuid}/data`](https://cdn.communitydragon.org/val/latest/uuid/9928d119-4f2b-0412-fcc0-389c367d1989/data) | Its data. For a part of something, such as a colour of a skin, you get the whole thing |
| [`uuids`](https://cdn.communitydragon.org/val/latest/uuids) | What every id is of, since `13.11` |

### Agents

| Link | Gives |
| --- | --- |
| [`agent/{agent}/square`](https://cdn.communitydragon.org/val/latest/agent/gekko/square) | Square icon |
| [`agent/{agent}/portrait`](https://cdn.communitydragon.org/val/latest/agent/gekko/portrait) | The whole agent |
| [`agent/{agent}/minimap`](https://cdn.communitydragon.org/val/latest/agent/gekko/minimap) | Icon on the minimap |
| [`agent/{agent}/killfeed`](https://cdn.communitydragon.org/val/latest/agent/gekko/killfeed) | Picture in the list of kills |
| [`agent/{agent}/role-icon`](https://cdn.communitydragon.org/val/latest/agent/gekko/role-icon) | Icon of the role |
| [`agent/{agent}/ability-icon/{ability}`](https://cdn.communitydragon.org/val/latest/agent/gekko/ability-icon/q) | Ability icon. `{ability}` is the key (`q`, `e`, `c`, `x`), `passive` or the name |
| [`agent/{agent}/data`](https://cdn.communitydragon.org/val/latest/agent/gekko/data) | The agent with the abilities |
| [`agent/{agent}/model`](https://cdn.communitydragon.org/val/latest/agent/gekko/model) | [3D model](games/valorant-models.md) with animations, GLB |
| [`agents`](https://cdn.communitydragon.org/val/latest/agents) | All agents |

### Weapons and skins

| Link | Gives |
| --- | --- |
| [`weapon/{weapon}`](https://cdn.communitydragon.org/val/latest/weapon/vandal) | Picture of the weapon |
| [`weapon/{weapon}/icon`](https://cdn.communitydragon.org/val/latest/weapon/vandal/icon) | Its icon in the list of kills |
| [`skin/{skin}`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal) | Picture of the skin |
| [`skin/{skin}/level/{level}`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/level/1) | The skin at a level, from 1. Only for levels that look different |
| [`skin/{skin}/colour/{colour}`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/colour/1) | The skin in another colour, by its place from 0, id or name |
| [`skin/{skin}/colour/{colour}/swatch`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/colour/1/swatch) | The small picture to choose the colour with |
| [`skin/{skin}/model`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/model) | [3D model](games/valorant-models.md) with all colours, GLB |
| [`theme/{theme}`](https://cdn.communitydragon.org/val/latest/theme/kuronami) | Picture of a collection of skins |
| [`theme/{theme}/symbol`](https://cdn.communitydragon.org/val/latest/theme/kuronami/symbol) | Its symbol |
| [`tier/{tier}`](https://cdn.communitydragon.org/val/latest/tier/ultra) | Icon of an edition, such as Ultra |

You may write `color` for `colour`. Lists are at [`weapons`](https://cdn.communitydragon.org/val/latest/weapons), [`skins`](https://cdn.communitydragon.org/val/latest/skins), [`themes`](https://cdn.communitydragon.org/val/latest/themes) and [`tiers`](https://cdn.communitydragon.org/val/latest/tiers). One entry is at `…/data`, such as [`skin/prime-vandal/data`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/data).

### Collection

| Link | Gives |
| --- | --- |
| [`card/{card}`](https://cdn.communitydragon.org/val/latest/card/signature-card) | Player card |
| [`card/{card}/wide`](https://cdn.communitydragon.org/val/latest/card/signature-card/wide) | The wide one |
| [`card/{card}/small`](https://cdn.communitydragon.org/val/latest/card/signature-card/small) | The small one |
| [`spray/{spray}`](https://cdn.communitydragon.org/val/latest/spray/nap-stack-tower-spray) | Spray |
| [`buddy/{buddy}`](https://cdn.communitydragon.org/val/latest/buddy/chilling-nugget-buddy) | Gun buddy |
| [`buddy/{buddy}/model`](https://cdn.communitydragon.org/val/latest/buddy/chilling-nugget-buddy/model) | [3D model](games/valorant-models.md) of a gun buddy, GLB |
| [`flex/{flex}`](https://cdn.communitydragon.org/val/latest/flex/boom-ball-flex) | Flex |
| [`border/{border}`](https://cdn.communitydragon.org/val/latest/border/level-100-border) | Level border |
| [`title/{title}/data`](https://cdn.communitydragon.org/val/latest/title/clown-title/data) | Title. It has no picture |

Lists are at [`cards`](https://cdn.communitydragon.org/val/latest/cards), [`sprays`](https://cdn.communitydragon.org/val/latest/sprays), [`buddies`](https://cdn.communitydragon.org/val/latest/buddies), [`flex`](https://cdn.communitydragon.org/val/latest/flex), [`borders`](https://cdn.communitydragon.org/val/latest/borders) and [`titles`](https://cdn.communitydragon.org/val/latest/titles). `…/data` works for each of them.

### Maps, modes and ranks

| Link | Gives |
| --- | --- |
| [`map/{map}`](https://cdn.communitydragon.org/val/latest/map/ascent) | Picture of the map. The last word of its path in a match works too: `Triad` is Haven |
| [`map/{map}/background`](https://cdn.communitydragon.org/val/latest/map/ascent/background) | Background |
| [`map/{map}/preview`](https://cdn.communitydragon.org/val/latest/map/ascent/preview) | Small preview |
| [`map/{map}/minimap`](https://cdn.communitydragon.org/val/latest/map/ascent/minimap) | The map from above |
| [`map/{map}/model`](https://cdn.communitydragon.org/val/latest/map/ascent/model) | [The map in 3D](games/valorant-models.md#maps), GLB |
| [`mode/{mode}`](https://cdn.communitydragon.org/val/latest/mode/deathmatch) | Picture of the mode |
| [`mode/{mode}/icon`](https://cdn.communitydragon.org/val/latest/mode/deathmatch/icon) | Its icon |
| [`rank/{rank}`](https://cdn.communitydragon.org/val/latest/rank/radiant) | Rank. `{rank}` is the name, the id or the number: `gold-1`, `12` |
| [`rank/{rank}/up`](https://cdn.communitydragon.org/val/latest/rank/radiant/up) | Arrow for going up. `down` is the other one |
| [`shield/{shield}`](https://cdn.communitydragon.org/val/latest/shield/heavy-armor) | Shield |
| [`currency/{currency}`](https://cdn.communitydragon.org/val/latest/currency/valorant-points) | Currency |
| [`model/{key}`](https://cdn.communitydragon.org/val/latest/model/ak_afterglow_lv1) | Any 3D model by its key, GLB |
| [`model/{key}/data`](https://cdn.communitydragon.org/val/latest/model/pandemic/data) | What the list says about one model: its animations, parts and pictures |
| [`models`](https://cdn.communitydragon.org/val/latest/models) | The list of models with their keys, since `13.11.00.6022148`. [`models/maps`](https://cdn.communitydragon.org/val/latest/models/maps) is that of the maps |
| [`names`](https://cdn.communitydragon.org/val/latest/names) | The names of everything |

Lists are at [`maps`](https://cdn.communitydragon.org/val/latest/maps), [`modes`](https://cdn.communitydragon.org/val/latest/modes), [`ranks`](https://cdn.communitydragon.org/val/latest/ranks), [`shields`](https://cdn.communitydragon.org/val/latest/shields) and [`currencies`](https://cdn.communitydragon.org/val/latest/currencies). `…/data` works for each of them.

### Seasons, passes and bundles

| Link | Gives |
| --- | --- |
| [`season/{season}/data`](https://cdn.communitydragon.org/val/latest/season/v26-act-vi/data) | A season or an act with its dates. `{season}` is the title, the id or the uuid |
| [`pass/{pass}/data`](https://cdn.communitydragon.org/val/latest/pass/gekko-gear/data) | A battle pass, an event pass or the gear of an agent, with its rewards |
| [`event/{event}/data`](https://cdn.communitydragon.org/val/latest/event/2022-recall-pass/data) | An event with its dates |
| [`mission/{mission}/data`](https://cdn.communitydragon.org/val/latest/mission/abilitiesmission/data) | A mission. Most have the same names, so use the id |
| [`bundle/{bundle}`](https://cdn.communitydragon.org/val/latest/bundle/prime) | Picture of a bundle in the store. Add `/featured` for the one at the front of the store, and `/logo` for the team of [a bundle of a team](https://cdn.communitydragon.org/val/latest/bundle/vct-x-g2/logo) |

Lists are at [`seasons`](https://cdn.communitydragon.org/val/latest/seasons), [`passes`](https://cdn.communitydragon.org/val/latest/passes), [`events`](https://cdn.communitydragon.org/val/latest/events), [`missions`](https://cdn.communitydragon.org/val/latest/missions) and [`bundles`](https://cdn.communitydragon.org/val/latest/bundles).

## 2XKO

The links start with `/2xko/latest/`, and the data is from [these files](games/2xko-fighters.md). All pictures are PNG.

| Link | Gives |
| --- | --- |
| [`fighter/{fighter}/square`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/square) | Square icon |
| [`fighter/{fighter}/portrait`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/portrait) | Portrait. Add `/grey`, `/wide`, `/screen` or `/talking` for the others |
| [`fighter/{fighter}/data`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/data) | The fighter with all moves |
| [`fighter/{fighter}/model`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/model) | [3D model](games/2xko-models.md) with animations and all colours, GLB. `skin/{skin}/model` is the one of [a skin](https://cdn.communitydragon.org/2xko/latest/skin/snow-moon-ahri/model) |
| [`fighters`](https://cdn.communitydragon.org/2xko/latest/fighters) | All fighters |
| [`skin/{skin}`](https://cdn.communitydragon.org/2xko/latest/skin/snow-moon-ahri) | Skin |
| [`taunt/{taunt}`](https://cdn.communitydragon.org/2xko/latest/taunt/tea-time) | Taunt |
| [`finisher/{finisher}`](https://cdn.communitydragon.org/2xko/latest/finisher/arcade-game-over) | Finisher |
| [`sticker/{sticker}`](https://cdn.communitydragon.org/2xko/latest/sticker/if-you-dare) | Sticker |
| [`sticker/{sticker}/sheet`](https://cdn.communitydragon.org/2xko/latest/sticker/mind-blown/sheet) | All frames of a moving sticker in one picture |
| [`card/{card}`](https://cdn.communitydragon.org/2xko/latest/card/pool-party-senna) | Player card |
| [`card/{card}/icon`](https://cdn.communitydragon.org/2xko/latest/card/pool-party-senna/icon) | Its icon |
| [`card/{card}/background`](https://cdn.communitydragon.org/2xko/latest/card/high-arcana-vi/background) | Background of a moving card, which has no single picture. `foreground` is the other half |
| [`title/{title}/data`](https://cdn.communitydragon.org/2xko/latest/title/local-legend/data) | Title. It has no picture |
| [`avatar/{avatar}`](https://cdn.communitydragon.org/2xko/latest/avatar/arctic-fox-tail) | Piece of an avatar |
| [`emote/{emote}`](https://cdn.communitydragon.org/2xko/latest/emote/peace-out) | Emote |
| [`fuse/{fuse}`](https://cdn.communitydragon.org/2xko/latest/fuse/double-down) | Fuse |
| [`stage/{stage}`](https://cdn.communitydragon.org/2xko/latest/stage/the-stage) | Stage. Add `/icon` for the small one |
| [`stage/{stage}/model`](https://cdn.communitydragon.org/2xko/latest/stage/the-stage/model) | [The stage in 3D](games/2xko-models.md#stages), GLB |
| [`model/{key}`](https://cdn.communitydragon.org/2xko/latest/model/akalibase_kunai) | 3D model of something the fighters use, GLB |
| [`model/{key}/data`](https://cdn.communitydragon.org/2xko/latest/model/jinxbase/data) | What the list says about one model: its animations, parts and pictures |
| [`models`](https://cdn.communitydragon.org/2xko/latest/models) | The list of models with their keys, since `1.3.3`. [`models/maps`](https://cdn.communitydragon.org/2xko/latest/models/maps) is that of the stages |
| [`names`](https://cdn.communitydragon.org/2xko/latest/names) | The names of everything |

`…/data` works for all of them, such as [`skin/snow-moon-ahri/data`](https://cdn.communitydragon.org/2xko/latest/skin/snow-moon-ahri/data). Lists are at [`skins`](https://cdn.communitydragon.org/2xko/latest/skins), [`taunts`](https://cdn.communitydragon.org/2xko/latest/taunts), [`finishers`](https://cdn.communitydragon.org/2xko/latest/finishers), [`stickers`](https://cdn.communitydragon.org/2xko/latest/stickers), [`cards`](https://cdn.communitydragon.org/2xko/latest/cards), [`titles`](https://cdn.communitydragon.org/2xko/latest/titles), [`avatar`](https://cdn.communitydragon.org/2xko/latest/avatar), [`emotes`](https://cdn.communitydragon.org/2xko/latest/emotes), [`fuses`](https://cdn.communitydragon.org/2xko/latest/fuses) and [`stages`](https://cdn.communitydragon.org/2xko/latest/stages).

## Legends of Runeterra

The links start with `/lor/latest/`, and the data is from [these files](games/runeterra-cards.md). All pictures are PNG.

### Cards

| Link | Gives |
| --- | --- |
| [`card/{card}/art`](https://cdn.communitydragon.org/lor/latest/card/01PZ040/art) | The art of the card, without the frame and texts |
| [`card/{card}/data`](https://cdn.communitydragon.org/lor/latest/card/01PZ040/data) | The card with its texts |
| [`cards`](https://cdn.communitydragon.org/lor/latest/cards) | All cards |
| [`region/{region}`](https://cdn.communitydragon.org/lor/latest/region/demacia) | Region icon. Add `/grey` for the grey one |
| [`set/{set}`](https://cdn.communitydragon.org/lor/latest/set/foundations) | Set icon |
| [`keyword/{keyword}`](https://cdn.communitydragon.org/lor/latest/keyword/elusive) | Keyword icon. Most keywords have none |

`{card}` is best the code, such as `01PZ040`: many cards have the same name. Lists are at [`regions`](https://cdn.communitydragon.org/lor/latest/regions), [`sets`](https://cdn.communitydragon.org/lor/latest/sets), [`keywords`](https://cdn.communitydragon.org/lor/latest/keywords) and [`words`](https://cdn.communitydragon.org/lor/latest/words), and one entry is at `…/data`.

### The Path of Champions

| Link | Gives |
| --- | --- |
| [`champion/{champion}/splash-art`](https://cdn.communitydragon.org/lor/latest/champion/jinx/splash-art) | Splash art |
| [`champion/{champion}/background`](https://cdn.communitydragon.org/lor/latest/champion/jinx/background) | Background |
| [`champion/{champion}/data`](https://cdn.communitydragon.org/lor/latest/champion/jinx/data) | The champion with the star powers |
| [`relic/{relic}`](https://cdn.communitydragon.org/lor/latest/relic/ravenous-hydra) | Relic |
| [`power/{power}`](https://cdn.communitydragon.org/lor/latest/power/stance-mastery-ii) | Power |
| [`item/{item}`](https://cdn.communitydragon.org/lor/latest/item/brain-worm) | Item for a card |
| [`rune/{rune}`](https://cdn.communitydragon.org/lor/latest/rune/gemcrafting) | Rune |
| [`adventure/{adventure}`](https://cdn.communitydragon.org/lor/latest/adventure/the-star-forger) | Adventure |
| [`encounter/{encounter}/data`](https://cdn.communitydragon.org/lor/latest/encounter/back-alley-barkeep/data) | Encounter. It has no picture |
| [`names`](https://cdn.communitydragon.org/lor/latest/names) | The names of everything |

`…/data` works for each of them. Lists are at [`champions`](https://cdn.communitydragon.org/lor/latest/champions), [`relics`](https://cdn.communitydragon.org/lor/latest/relics), [`powers`](https://cdn.communitydragon.org/lor/latest/powers), [`items`](https://cdn.communitydragon.org/lor/latest/items), [`runes`](https://cdn.communitydragon.org/lor/latest/runes), [`adventures`](https://cdn.communitydragon.org/lor/latest/adventures) and [`encounters`](https://cdn.communitydragon.org/lor/latest/encounters).

### Guardians, boards and more

| Link | Gives |
| --- | --- |
| [`guardian/{guardian}`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth) | Guardian. Add `/portrait` for the large picture and `/background` for what is behind it |
| [`board/{board}`](https://cdn.communitydragon.org/lor/latest/board/hextech-lab) | Board. Add `/background` for the loading screen |
| [`guardian/{guardian}/model`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model) | [3D model](games/runeterra-models.md) with animations, GLB. `board/{board}/model` is that of a board |
| [`cardback/{cardback}`](https://cdn.communitydragon.org/lor/latest/cardback/ionia-card-back) | Card back |
| [`emote/{emote}`](https://cdn.communitydragon.org/lor/latest/emote/sad-poro) | Emote |
| [`icon/{icon}`](https://cdn.communitydragon.org/lor/latest/icon/dravens-biggest-fan) | Profile icon |
| [`model/{key}`](https://cdn.communitydragon.org/lor/latest/model/guardian_chip) | Any 3D model by its key, GLB. [`models`](https://cdn.communitydragon.org/lor/latest/models) is the list with the keys, since `7.11.16` |
| [`model/{key}/data`](https://cdn.communitydragon.org/lor/latest/model/guardian_sandfox/data) | What the list says about one model: its animations, parts and pictures |

The data is from [these files](games/runeterra-collectibles.md), and `…/data` works for each of them. Lists are at [`guardians`](https://cdn.communitydragon.org/lor/latest/guardians), [`boards`](https://cdn.communitydragon.org/lor/latest/boards), [`cardbacks`](https://cdn.communitydragon.org/lor/latest/cardbacks), [`emotes`](https://cdn.communitydragon.org/lor/latest/emotes) and [`icons`](https://cdn.communitydragon.org/lor/latest/icons).

## Options

- **Language.** Add `?lang=de_de` to data and voice lines. English is the default. An unknown language gives a 400 with the list of valid ones. Pictures are the same in every language; for the other games `?lang=` lets you use names of that language there.
- **File endings.** You may add the right one, for programs that insist on it: [`item/3089.png`](https://cdn.communitydragon.org/latest/item/3089.png).
- **Chinese.** On `https://cdn.communitydragon.cn/` data and voice lines are Chinese without `?lang=`, and Chinese names work in links. For 2XKO that is [our own Simplified Chinese](games/2xko-fighters.md#languages).
- **Other websites.** Every answer may be read by scripts of any website (CORS).

## Errors

| Status | Meaning |
| --- | --- |
| 400 | Unknown language |
| 404 | No such champion, item, file or version. The answer says which |
| 503 | Our source is not reachable. Wait as many seconds as `Retry-After` says |

```json
{ "statusCode": 404, "error": "Not Found", "message": "No item '99999' in patch latest" }
```

```js
const answer = await fetch("https://cdn.communitydragon.org/latest/champion/ahri/numbers");
if (!answer.ok) throw new Error((await answer.json()).message); // which thing is missing, and in which version
answer.headers.get("x-version"); // "16.24"
const ahri = await answer.json();
```

## For programs

- [`/openapi.json`](https://cdn.communitydragon.org/openapi.json) describes every link in OpenAPI's format. A tool can write a client from it, such as `npx openapi-typescript https://cdn.communitydragon.org/openapi.json -o cdragon.d.ts`, and Postman or Insomnia can import it to try the links.
- [`/endpoints`](https://cdn.communitydragon.org/endpoints) lists every link as JSON, and [`/endpoints/categorized`](https://cdn.communitydragon.org/endpoints/categorized) adds names and groups. They have the links of League; for another game add its word: [`/endpoints/tft`](https://cdn.communitydragon.org/endpoints/tft) and [`/endpoints/tft/categorized`](https://cdn.communitydragon.org/endpoints/tft/categorized).
- [`/patches`](https://cdn.communitydragon.org/patches) is Riot's list of versions of League since season 7. A new version can be in it before its files are here.
- `/links/{game}/{version}/{path}` says which short links lead to a file. `{path}` is the path on raw (for `lol`) or static (for `tft`, `val`, `2xko` and `lor`), without the version: [an example](https://cdn.communitydragon.org/links/lol/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/103.png). The best link is first, and the list is empty when there is none. Links to JSON are left out.

Copies are kept [for an hour to 30 days](getting-started/caching.md#how-long-files-are-kept), depending on the patch.

## cdn or raw?

Use cdn for a picture when you know the id or the name. Use [raw](getting-started/hosts.md#raw), or [static](getting-started/hosts.md#static) for the other games, when you read the JSON anyway: it has the paths, and there are far more files.
