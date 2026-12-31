---
title: Sounds
description: Where voice lines, music and effects of each game are, in which format, and how programs read the voice lines of a match.
order: 50
---

# Sounds

| Game | What there is | Format |
| --- | --- | --- |
| [League of Legends](#league-of-legends) | Voices, effects and music of the game and of the client | `.ogg`, `.wav` |
| [Teamfight Tactics](#teamfight-tactics) | Voices, music and effects of TFT's client | `.ogg` |
| [VALORANT](#valorant) | Voices, music and effects | `.ogg` |
| [2XKO](#2xko) | Voices, music and effects | `.zip` with `.ogg` or `.wav` |
| [Legends of Runeterra](#legends-of-runeterra) | Voices, music and effects | `.ogg` |

Safari has played `.ogg` files only since version 18.4. For older Apple devices, convert them, or use the `.wav` of the [sounds of the game](#voices-and-effects-in-the-game).

## League of Legends

`{id}` is the number of the champion. The addresses start with `https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/`:

| Sound | File |
| --- | --- |
| Voice line of the pick | [`default/v1/champion-choose-vo/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-choose-vo/103.ogg) |
| Voice line of the ban | [`default/v1/champion-ban-vo/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-ban-vo/103.ogg) |
| Sound effect of the pick | [`default/v1/champion-sfx-audios/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-sfx-audios/103.ogg) |

For another language, write it in place of `default`: [`ko_kr/v1/champion-choose-vo/103.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/ko_kr/v1/champion-choose-vo/103.ogg). There are 18 voice languages next to English. [cdn](cdn.md#sounds-of-the-champion-select) has short links to the same sounds, by the champion's name or id and with the language as `lang`: [`champion/ahri/champ-select/sounds/ban?lang=pt_br`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/ban?lang=pt_br).

```js
const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/";

function playPick(championId, language = "default") {
  return new Audio(`${base}${language}/v1/champion-choose-vo/${championId}.ogg`).play();
}
```

A browser plays sound only after the visitor clicked something.

The rest of the client's sounds, such as the ready check, honor or the music of an event, are in `plugins/` next to the part of the client that uses them. The most are in [`rcp-fe-lol-static-assets/global/default/sounds/`](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/sounds/).

### Voices and effects in the game

[Voice lines on explore](https://explore.communitydragon.org/lol/latest/?view=sounds) plays everything you can hear in a match: what champions say, the sounds of their abilities, announcers, music, monsters and Little Legends. Pick a champion, a skin and a language, listen, and download one sound or all of them.

A program can read the same sounds. The addresses start with `https://explore.communitydragon.org/sounds/`:

| Address | Answer |
| --- | --- |
| [`latest/`](https://explore.communitydragon.org/sounds/latest/) | Champions, languages and shared sounds (`game`) of a patch |
| [`latest/en_us/ahri/14`](https://explore.communitydragon.org/sounds/latest/en_us/ahri/14) | All sounds of skin 14 of Ahri, by the event that plays them |
| [`latest/en_us/ahri/14/966552668.ogg`](https://explore.communitydragon.org/sounds/latest/en_us/ahri/14/966552668.ogg) | One of them. With `.wav` at the end you get WAV |
| `latest/en_us/ahri/14/voice.zip` | All voice lines of the skin, each named after its event. `effects.zip` has the other sounds |
| [`latest/en_us/game/announcer_global_ahri_vo`](https://explore.communitydragon.org/sounds/latest/en_us/game/announcer_global_ahri_vo) | Shared sounds: announcers, music and so on, by their `id` from the first address |

Champions are written as in the paths of the game (`monkeyking`), and skins with their number inside the champion: 103014 is `ahri/14`.

```js
const sounds = "https://explore.communitydragon.org/sounds/latest/en_us/ahri/14";
const { banks } = await (await fetch(sounds)).json();
const voices = banks.filter((bank) => bank.kind === "voice"); // some skins have two
const event = voices[0].events[0]; // { name, label, sounds: [{ id, seconds, file }] }
new Audio(`${sounds}/${event.sounds[0].file}`).play();
```

`label` is the short form of the event's name and says when the game plays it, such as `Attack2DBaron`. We know of no file of League with the words that a champion says. For VALORANT [a few lines have them](#voice-lines).

[`sounds/`](https://explore.communitydragon.org/sounds/) lists the patches. Only the newest ones are there, `latest` and `pbe` among them, and old patches go away. Keep a copy of what your project needs. For older patches, take the sounds from your own copy of the game: [CDTB](https://github.com/CommunityDragon/CDTB) unpacks the archives, and [bnk-extract](https://github.com/Morilli/bnk-extract) reads the sound files.

## Teamfight Tactics

Every sound of TFT's client is there twice: as `.binka`, the original, which browsers and most players cannot open, and as `.ogg`, the one you want. [Voice lines on explore](https://explore.communitydragon.org/tft/latest/?view=sounds) plays them all. The names are the same, so change `.binka` to `.ogg` in any address:

`https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/arena_hexbattle/content/audio/soundwaves/`[`a_announcer_tft_hexbattle_onmerge3star01.ogg`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/arena_hexbattle/content/audio/soundwaves/a_announcer_tft_hexbattle_onmerge3star01.ogg)

[`cdragon/sounds/`](https://explore.communitydragon.org/tft/latest/cdragon/sounds/) says what they are. [`index.json`](https://static.communitydragon.org/tft/latest/cdragon/sounds/index.json) has a list for every champion, arena, little legend, boom and trait, and each list is a file of its own, such as [`ahri.json`](https://static.communitydragon.org/tft/19.2/cdragon/sounds/ahri.json) in `19.2` or [`arena_hexbattle.json`](https://static.communitydragon.org/tft/latest/cdragon/sounds/arena_hexbattle.json).

```js
const base = "https://static.communitydragon.org/tft/latest/";
const arena = await (await fetch(`${base}cdragon/sounds/arena_hexbattle.json`)).json();
const line = arena.voice.find(({ moment }) => moment === "threestar");
const { file } = line.recordings.en_us[0];
// in a browser: new Audio(base + file).play()
```

An entry of `lists` in `index.json`:

<!-- check https://static.communitydragon.org/tft/19.2/cdragon/sounds/index.json lists[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The name of the list's file |
| `kind` | string | `champion`, `arena`, `tactician` (little legends), `boom`, `trait`, `portal`, `emote`, `interface`, `set` (the music of the set) and a few more |
| `name` | string, optional | What players call the arena or little legend, in English |
| `itemIds` | number[], optional | Its numbers in Riot's match data and in [`companions.json`](games/tft.md) or `tftmapskins.json` |
| `champions` | string[], optional | The `key` of the [champions](games/tft-numbers.md#champions) it belongs to |
| `voice`, `effects`, `music` | number, optional | How many sounds the list has. In the list itself, the sounds |

The list itself has the same fields, with the sounds in `voice`, `effects` and `music`:

<!-- check https://static.communitydragon.org/tft/19.2/cdragon/sounds/ahri.json voice[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The game's name for it |
| `moment` | string, null | Only in `voice`. Of a champion: `attack`, `move`, `ability`, `kill`, `laugh`, `joke`, `taunt`, `dance`, `choose`, `encounter` and others. Of an arena's announcer: `gamestart`, `planning`, `roundstart`, `roundwin`, `roundloss`, `winstreak`, `lossstreak`, `twostar`, `threestar`, `trait`, `overtime`, `win`, `top4`, `loss` and others |
| `skin` | number, optional | Only in `voice`. The number of the League skin the voice is from |
| `recordings` | object | Language to recordings, each with its `file` and `seconds`. The game picks one of them |

Voices are in 16 languages. What sounds the same in all of them, such as effects, music and many laughs, has `all` in place of a language.

The `.bk2` videos are Bink 2 files. They do not play in a browser. The [RAD Video Tools](https://www.radgametools.com/bnkdown.htm) can open them.

## VALORANT

The recordings have numbers for names. The same voice line has a different number in each language. [Explore](https://explore.communitydragon.org/val/latest/?view=sounds) lets you find, play and download voices, music and effects by name. Use the `.ogg` for playback. The game uses `.wem`.

### Voice lines

[`cdragon/sounds/`](https://explore.communitydragon.org/val/latest/cdragon/sounds/) has a list for every agent, such as [`wushu.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/wushu.json) for Jett, and more for the announcers, maps, talking weapons and the training. [`index.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/index.json) names them all. They are there for every version since `07.06`.

What Jett says at the start of a round when there is a Sage on the other team:

```js
const base = "https://static.communitydragon.org/val/latest/";
const jett = await (await fetch(`${base}cdragon/sounds/wushu.json`)).json();
const line = jett.voice.find(
  ({ moment, agent, side }) => moment === "roundstart" && agent === "thorne" && side === "enemy",
);
const { file } = line.recordings.en_us[0];
// in a browser: new Audio(base + file).play()
```

An entry of `lists` in `index.json`:

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/index.json lists[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The name of the list's file |
| `kind` | string | `agent`, `announcer`, `map`, `weapon`, `training` or `others` |
| `agent`, `map`, `theme` | string, optional | The `id` of the [agent, map or skin line](games/valorant-agents.md) that speaks |
| `voice` | number | How many lines the list has. In the list itself, the lines |

A line in `voice`. Only `id` and `recordings` are always there:

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/breach.json voice[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The same in every version |
| `event` | string, optional | The game's name for it |
| `moment` | string, optional | `pick`, `matchstart`, `conversation`, `roundstart`, `barrier` (the barriers drop), `spike`, `countdown`, `kill`, `multikill`, `lastkill`, `roundwin`, `matchwin`, `deathmatch`, `ability`, `ultimate`, `cantuse` (an ability is not ready), `command` (what players let their agent say), `effort` (breathing, pain), `mastery`, `inspect` or `training` |
| `detail` | string, optional | What exactly, such as `clutch`, `no-charges` or `need-healing` |
| `agent`, `side` | string, optional | The agent the line is about, and whether that is an `ally` or an `enemy` |
| `team` | string, optional | `attackers` or `defenders` |
| `map` | string, optional | The map it is about |
| `place` | string, optional | `a`, `b`, `c`, `mid`, `attackers` or `defenders` |
| `slot` | string, optional | The key of the [ability](games/valorant-agents.md#agents): `C`, `Q`, `E`, `X` or `passive` |
| `weapon` | string, optional | The weapon it is about |
| `episode` | number, optional | The episode it was added in, when the game says so |
| `with` | string, optional | The other agent of a conversation |
| `speaks` | string, optional | `first` or `second`: who opens the conversation |
| `reply` | string, optional | The `id` of the other half of the conversation, in the list of the other agent |
| `text` | object, optional | Language to words. Only the training and the quotes of `mastery` have them. The game does not have the words of the other lines |
| `recordings` | object | Language to recordings, each with its `file`. The game picks one of them |

A few lists have one more field. `speaker` in `training` is the agent who speaks, `voice` in `protocol` is `female` or `male`, and `form` is `ultimate` for what an agent says only during their ultimate.

Voices are in 14 languages. A sound that is the same in all of them, such as the noises of Gekko's creatures, has `all` in place of a language. The [quick commands](https://static.communitydragon.org/val/latest/cdragon/sounds/index.json) are in `commands` of `index.json`, with their names in 18 languages: `need-healing` is "Need Healing!".

About one recording in 200 is only in a zip:

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/breach.json voice[].recordings{}[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `file` | string | The `.ogg` file, or the zip, from the address of the version on |
| `start`, `size` | number, optional | Only for a zip: where the recording is in it, in bytes. Ask for that part as in [2XKO](#2xko) |
| `type` | string, optional | Only for a zip: `ogg` |

### Music and effects

To hear [how a Vandal fires](https://explore.communitydragon.org/val/latest/?view=sounds&list=effects_weapon_ak), choose a skin and look under **Fire**. One recording or all that you filtered can be saved, as a zip.

Since `07.06`, versions have lists of these too. [`effects.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/effects.json) names them all: one for every weapon, agent and map, and more for finishers, the interface and music. [`effects_weapon_ak.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/effects_weapon_ak.json) is the Vandal's.

How the Vandal sounds when it fires, for each skin:

```js
const base = "https://static.communitydragon.org/val/latest/";
const vandal = await (await fetch(`${base}cdragon/sounds/effects_weapon_ak.json`)).json();
const shots = vandal.effects.filter(({ action }) => action === "fire");
for (const { skin, recordings } of shots) {
  console.log(skin, base + recordings.all[0].file);
}
```

An entry of `lists` in `effects.json`:

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/effects.json lists[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The name of the list's file |
| `kind` | string | `weapon`, `agent`, `map`, `weapons` (what several weapons share), `finishers`, `interface`, `music`, `ambience`, `movement`, `spike` or `other` |
| `weapon`, `agent`, `map` | string, optional | The `id` of the [weapon, agent or map](games/valorant-agents.md) |
| `effects`, `music` | number, optional | How many sounds the list has. In the list itself, the sounds |

A sound in `effects` or `music`. Only `id` and `recordings` are always there:

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/effects_weapon_ak.json effects[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The game's name for it, or a number where we do not know the name |
| `event` | string, optional | The game's name for it |
| `action` | string, optional | `fire`, `attack`, `reload`, `magout` and `magin` (the magazine), `equip`, `inspect`, `kill`, `finisher`, `cast`, `select` (in agent select), `move`, `footsteps` or `music` |
| `detail` | string, optional | The words of the name that no other field says |
| `perspective` | string, optional | `fp` for what you hear yourself, `3p` for what the others hear |
| `weapon`, `skin`, `theme` | string, optional | The ids of the [weapon, skin and skin line](games/valorant-agents.md). A finisher that a whole skin line shares has only `theme` |
| `recordings` | object | Always under `all`, with the same fields as those of a voice line. The game picks some of them and plays others together |

The sounds of an agent also have `agent`, and `slot` for the key of the ability. Those of a map have `map`.

The original files are in [`shootergame/content/wwiseaudio/`](https://explore.communitydragon.org/val/latest/shootergame/content/wwiseaudio/).

| Folder or file | Holds |
| --- | --- |
| `media/` | Music and effects |
| `media/{language}/` | Voices, in 14 languages such as `en-us` and `zh-cn` |
| `{language}/sb_char_{agent}_vo.zip` | A few more voices of one agent, by [code name](games/valorant.md#code-names) |
| `sb_….zip` | More music and effects |
| `event/` | `.bnk` files without sound. They say which sounds belong to an action |

## 2XKO

[`cdragon/sounds/`](https://explore.communitydragon.org/2xko/latest/cdragon/sounds/) lists everything you can hear, with the moment, the skin and the place of every recording. [Voice lines on explore](https://explore.communitydragon.org/2xko/latest/?view=sounds) plays it, conversations as a whole. [`index.json`](https://static.communitydragon.org/2xko/latest/cdragon/sounds/index.json) names the lists: one for each fighter, such as [`ahri.json`](https://static.communitydragon.org/2xko/latest/cdragon/sounds/ahri.json), and `announcer`, `music`, `menus`, `stages`, `finishers`, `avatars` and `others`.

The recordings are in the zips of the game, one zip for each event. You do not need the whole zip: ask for the part with the recording.

```js
const base = "https://static.communitydragon.org/2xko/latest/";
const ahri = await (await fetch(`${base}cdragon/sounds/ahri.json`)).json();
const line = ahri.voice.find(({ moment, with: partner }) => moment === "intro" && partner === "yasuo");

const { start, size, type } = line.recordings.en_us[0];
const answer = await fetch(base + line.file, { headers: { Range: `bytes=${start}-${start + size - 1}` } });
const recording = new Blob([await answer.arrayBuffer()], { type: `audio/${type}` });
// in a browser: new Audio(URL.createObjectURL(recording)).play()
```

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/sounds/ahri.json voice[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The game's name for it |
| `skin` | string, optional | The `id` of a [skin](games/2xko-fighters.md#skins). Only some skins have a voice of their own |
| `moment` | string, null, optional | `intro`, `taunt`, `tag`, `assist`, `normal`, `special`, `super`, `ultimate`, `throw`, `defense`, `hit`, `movement`, `emote` or `effort`. A line for something only one fighter does can have its own word, such as Warwick's `bloodlust` |
| `mood` | string, optional | Of a taunt: `respect`, `salty`, `insult`, `identity`, `win` or `lose` |
| `input` | string, optional | The [buttons](games/2xko-fighters.md#buttons) of a special, super or ultimate attack |
| `with`, `withSkin` | string, optional | The other fighter, when the line is for one, and the skin the other wears |
| `speaks` | string, optional | `first` or `second`: who opens the conversation |
| `reply` | string, optional | The `id` of the other half of the conversation, in the list of the other fighter |
| `file` | string | The zip, from the address of the version on |
| `recordings` | object | Language to recordings. Eight languages have voices |

`effects` and `music` in the same files have only `id`, `file` and `recordings`, with `all` in place of a language. The voice lines in `announcer` and `others` have no `skin` or `moment`.

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/sounds/ahri.json voice[].recordings{}[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `start`, `size` | number | Where the recording is in the zip, in bytes |
| `seconds` | number | How long it is |
| `type` | string | `ogg`, or `wav` for music |

When an event has several recordings, the game picks one. Version `1.0.1` has no lists.

## Legends of Runeterra

Champions, followers and a few spells of Runeterra speak, in 12 languages. The recordings have numbers for names, and [`cdragon/sounds/`](https://explore.communitydragon.org/lor/latest/cdragon/sounds/) says what they are: which card says a line, when, about which other card, and what that card answers. [Sounds on explore](https://explore.communitydragon.org/lor/latest/?view=sounds) plays it all, conversations as a whole.

| What | Where |
| --- | --- |
| Voice lines and effects of a Runeterra card, by its code | [`cdragon/sounds/01PZ040.json`](https://static.communitydragon.org/lor/latest/cdragon/sounds/01PZ040.json) |
| Which cards, guardians and boards have sounds | [`cdragon/sounds/index.json`](https://static.communitydragon.org/lor/latest/cdragon/sounds/index.json) |
| The names of these lists in every language, for a search box | [`cdragon/sounds/names.json`](https://static.communitydragon.org/lor/latest/cdragon/sounds/names.json) |
| The recordings themselves, with numbers as names | [`audio/`](https://explore.communitydragon.org/lor/latest/audio/) |

All forms of a champion share one list: both levels, their spells and skins. So look for the card in `index.json`. What Jinx says when she meets Caitlyn on the other side, and what Caitlyn answers:

```js
const base = "https://static.communitydragon.org/lor/latest/";
const load = async (name) => (await fetch(`${base}cdragon/sounds/${name}.json`)).json();
const { lists } = await load("index");
const listOf = (card) => load(lists.find(({ cards }) => cards?.includes(card)).id);

const caitlyn = "05PZ006";
const jinx = await listOf("01PZ040");
const line = jinx.voice.find((one) => one.with === caitlyn && one.side === "enemy" && one.speaks === "first");
const answer = (await listOf(caitlyn)).voice.find(({ id }) => id === line.reply);
const files = [line, answer].map(({ recordings }) => base + recordings.en_us[0].file);
// in a browser: play files[0], and files[1] when it has ended
```

An entry of `lists` in `index.json`:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/index.json lists[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The name of the list's file: the code of its first card, or a name such as `guardian_anivia` |
| `kind` | string | `champion`, `unit`, `spell`, `landmark`, `equipment`, `trap`, `guardian`, `board`, `interface`, `shared`, `others` or `unnamed`. A new type of card has its own word |
| `cards` | string[], optional | The [cards](games/runeterra-cards.md#cards) it belongs to |
| `forms` | string[], optional | Those of the cards with a voice of their own, when there are several: the levels of a champion |
| `skins` | string[], optional | The skins with a voice of their own |
| `guardians`, `boards` | string[], optional | The [guardians or boards](games/runeterra-collectibles.md) it belongs to |
| `voice`, `effects`, `music` | number, optional | How many sounds the list has. In the list itself, the sounds |

The list itself has `id`, `kind`, `cards`, `guardians` and `boards` too, the sounds in `voice`, `effects` and `music`, and in `skins` what the skins are called:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/03DE011.json skins[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The same as `skin` of a line |
| `name` | object | Language to name |
| `picture` | string, null | Its art, from the address of the version on |

A line in `voice`. Only `id` and `recordings` are always there:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/01PZ008.json voice[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | The game's name for it, the same in every version |
| `moment` | string, optional | `pick`, `summon`, `meet` (another card is there), `attack`, `challenge`, `block`, `strike`, `damage` (it deals some), `hurt` (it takes some), `ability`, `spell`, `levelup`, `transform`, `imbue`, `draw`, `discard`, `round`, `idle` (a player takes long), `trap`, `fallen` (another card dies), `death`, `victory`, `defeat`, `remove`, `comic` or `tutorial`. A few lines have a word of their own, such as `warcry` |
| `also` | string[], optional | More moments at which the game plays it |
| `detail` | string, optional | What exactly: `day`, `night`, `plunder` or `nexus`, and for a line of a comic whose comic it is, such as `jinx`. `token` is for effects |
| `cards` | string[], optional | The cards that say it |
| `with` | string, optional | The other card, when the line is about one. A champion of any level is the code of the first level |
| `side` | string, optional | Whether the other card is an `ally` or an `enemy` |
| `speaks` | string, optional | `first` or `second`: who opens the conversation |
| `reply` | string, optional | The `id` of the other half of the conversation, in the list of the other card |
| `more` | object[], optional | Further cards that the same line is about |
| `weight` | number, optional | How often the game picks it next to the others of the moment, when that is not the same for all |
| `recordings` | object | Language to recordings. The game picks one of them |

Some champions say other lines in a skin:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/03DE011.json voice[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `skin` | string, optional | The `id` of the skin that says it, one of `skins` |

The lines of the comics and a few of the tutorials have their words. The game does not have the words of the other lines. The number at the end of the `id` of a line in a comic is its place there:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/01PZ040.json voice[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | object, optional | Language to words |

An entry of `more` has the fields about the other card. `withSkin` can be in the line itself too:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/01DE012.json voice[].more[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `with` | string, optional | The other card |
| `withSkin` | string, optional | The skin that the other card has to wear |
| `side` | string, optional | `ally` or `enemy` |
| `speaks`, `reply` | string, optional | As in the line |

A sound in `effects` or `music` has `id` and `recordings`, with `all` in place of a language, and some have `moment`, `also`, `detail` and `cards`. Where the files have no name for a sound, its `id` has the number of its event: `event_1348079615`. A recording:

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/01PZ040.json voice[].recordings{}[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `file` | string | The file, from the address of the version on |
| `seconds` | number, optional | How long it is. Only of `.ogg` files |

- The lists are there for every version since `1.15.79`. Since `6.11.43` the recordings are `.ogg` files with the Opus codec, and a few effects with Vorbis. Older versions have only `.wem`, the game's own format, which browsers do not play. [vgmstream](https://github.com/vgmstream/vgmstream) can convert it.
- [`names.json`](https://static.communitydragon.org/lor/latest/cdragon/sounds/names.json) has the names of each list by its `id` and the language: `names["01PZ040"].ja_jp` is `["ジンクス", "スーパーメガデスロケット！"]`, for Jinx and her spell. Lists of nothing with a name, such as `shared`, are not in it.
- The languages are in `languages` of `index.json`. Simplified Chinese is there up to `2.0.12`.
- Some 20 voice lines of each language have a file name that we cannot read. They are in `unnamed.json`, by language, so nothing is missing.
- In TypeScript, the files are `RuneterraSoundsIndex`, `RuneterraSounds` and `RuneterraSoundNames`. [Types for your language](types.md) has them for others too.
