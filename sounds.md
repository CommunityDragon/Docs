---
title: Sounds
description: Where voice lines, music and effects of each game are, in which format, and how programs read the voice lines of a match.
order: 50
---

# Sounds

| Game | What there is | Format |
| --- | --- | --- |
| [League of Legends](#league-of-legends) | Voices, effects and music of the game and of the client | `.ogg`, `.wav` |
| [Teamfight Tactics](#teamfight-tactics) | Voices, music and effects of TFT's client | `.binka` |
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

For another language, write it in place of `default`: [`ko_kr/v1/champion-choose-vo/103.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/ko_kr/v1/champion-choose-vo/103.ogg). There are 18 voice languages next to English. [cdn](cdn.md#sounds-of-the-champion-select) has short links to the same sounds.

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
| `latest/en_us/ahri/14/voice.zip` | All voice lines of the skin. `effects.zip` has the other sounds |
| [`latest/en_us/game/announcer_global_ahri_vo`](https://explore.communitydragon.org/sounds/latest/en_us/game/announcer_global_ahri_vo) | Shared sounds: announcers, music and so on, by their `id` from the first address |

Champions are written as in the paths of the game (`monkeyking`), and skins with their number inside the champion: 103014 is `ahri/14`.

```js
const sounds = "https://explore.communitydragon.org/sounds/latest/en_us/ahri/14";
const { banks } = await (await fetch(sounds)).json();
const voice = banks.find((bank) => bank.kind === "voice");
const event = voice.events[0]; // { name, label, sounds: [{ id, seconds, file }] }
new Audio(`${sounds}/${event.sounds[0].file}`).play();
```

[`sounds/`](https://explore.communitydragon.org/sounds/) lists the patches. Only the newest ones are there, `latest` and `pbe` among them, and old patches go away. Keep a copy of what your project needs. For older patches, take the sounds from your own copy of the game: [CDTB](https://github.com/CommunityDragon/CDTB) unpacks the archives, and [bnk-extract](https://github.com/Morilli/bnk-extract) reads the sound files.

## Teamfight Tactics

The sounds of TFT's client have names you can read. Voices of a unit are in `tft/plugins/gamefeatures/set_19/content/champions/{unit}/audio/`. Other languages are in `set_19/content/l10n/{language}/champions/{unit}/audio/`, with languages written as `ja-jp`.

The files are `.binka`, a format of Unreal Engine that browsers and most players cannot open. [vgmstream](https://github.com/vgmstream/vgmstream) turns them into `.wav`:

```bash
vgmstream-cli -o ahri.wav a_ahriskin04_move2dfirst01.binka
```

The `.bk2` videos are Bink 2 files. They do not play in a browser either. The [RAD Video Tools](https://www.radgametools.com/bnkdown.htm) can open them.

## VALORANT

All sounds are in [`shootergame/content/wwiseaudio/`](https://explore.communitydragon.org/val/latest/shootergame/content/wwiseaudio/):

| Folder or file | Holds |
| --- | --- |
| `media/` | Music and effects |
| `media/{language}/` | Voices, in 14 languages such as `en-us` and `zh-cn` |
| `{language}/sb_char_{agent}_vo.zip` | A few more voices of one agent, by [code name](games/valorant.md#code-names) |
| `sb_….zip` | More music and effects |
| `event/` | `.bnk` files without sound. They say which sounds belong to an action |

In `media/`, every sound is there twice: as `.wem`, the original, and as `.ogg`, the one you want. The names are numbers, and Riot does not ship a list of what each number is. The way to find a sound is to listen to it on explore. A voice line has a different number in every language.

## 2XKO

[`lion/content/wwiseaudio/events/`](https://explore.communitydragon.org/2xko/latest/lion/content/wwiseaudio/events/) has folders for `vo` (voices), `music` and `sfx` (effects). Each event is a `.zip`, and its name says what it is, such as `play_ahri_base_vo_intro_01.zip`. Inside are `.ogg` files, or `.wav` for music, and small `.bnk` files that you can ignore.

A voice line has `.ogg` files for eight languages, without a label. The order is: German, English, Spanish (Spain), Spanish (Latin America), French, Japanese, Korean, Portuguese (Brazil). An event with several versions of a line has all German ones first, then all English ones, and so on. So the second eighth is English:

```python
import io, urllib.request, zipfile

url = ("https://static.communitydragon.org/2xko/latest/lion/content/wwiseaudio/events/vo/characters/ahri/"
       "vo_ahri_base/ahri_base_cinematics/intros/base/play_ahri_base_vo_intro_01.zip")
request = urllib.request.Request(url, headers={"User-Agent": "my-2xko-tool"})
archive = zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(request).read()))

sounds = sorted(name for name in archive.namelist() if name.endswith(".ogg"))
versions = len(sounds) // 8
for number, name in enumerate(sounds[versions:2 * versions], 1):
    with open(f"ahri-intro-en-{number}.ogg", "wb") as file:
        file.write(archive.read(name))
```

## Legends of Runeterra

[`audio/`](https://explore.communitydragon.org/lor/latest/audio/) has these folders:

| Folder | Holds |
| --- | --- |
| `stage0/`, `stage1/` | Music and effects |
| `english(us)_stage1/`, `japanese(japan)_stage1/` and ten more | Voices in one language |

All of them are `.ogg` files with the Opus codec, and their names are numbers. As in VALORANT, there is no list of what is what, and a line has a different number in every language.
