---
title: 声音
description: 各个游戏的语音、音乐和音效在哪里、是什么格式，以及程序怎样读取对局里的语音。
order: 50
---

# 声音

| 游戏 | 有什么 | 格式 |
| --- | --- | --- |
| [英雄联盟](#英雄联盟) | 对局和客户端里的语音、音效和音乐 | `.ogg`、`.wav` |
| [云顶之弈](#云顶之弈) | 独立客户端的语音、音乐和音效 | `.ogg` |
| [无畏契约](#无畏契约) | 语音、音乐和音效 | `.ogg` |
| [2XKO](#2xko) | 语音、音乐和音效 | `.zip`，里面是 `.ogg` 或 `.wav` |
| [符文大地传说](#符文大地传说) | 语音、音乐和音效 | `.ogg` |

Safari 从 18.4 版本开始才能播放 `.ogg` 文件。要支持更旧的苹果设备，请先转换格式，[对局里的声音](#对局里的语音和音效)也可以直接用 `.wav`。

## 英雄联盟

`{id}` 是英雄的编号。地址都以 `https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/` 开头：

| 声音 | 文件 |
| --- | --- |
| 选用时的语音 | [`zh_cn/v1/champion-choose-vo/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champion-choose-vo/103.ogg) |
| 禁用时的语音 | [`zh_cn/v1/champion-ban-vo/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champion-ban-vo/103.ogg) |
| 选用时的音效 | [`default/v1/champion-sfx-audios/{id}.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-sfx-audios/103.ogg) |

要用其他语言，把 `zh_cn` 换成对应的语言代码，英文是 `default`，韩文是 [`ko_kr/v1/champion-choose-vo/103.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/ko_kr/v1/champion-choose-vo/103.ogg)。除英文外，一共有 18 种语言的语音。同样的声音在 [cdn](cdn.md#选英雄时的声音) 上有短链接。

```js
const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/";

function playPick(championId, language = "zh_cn") {
  return new Audio(`${base}${language}/v1/champion-choose-vo/${championId}.ogg`).play();
}
```

浏览器要等访问者点击过页面之后才会播放声音。

客户端的其他声音，例如确认对局、荣誉界面或活动音乐，在 `plugins/` 里各个界面自己的文件夹中。最多的一处是 [`rcp-fe-lol-static-assets/global/default/sounds/`](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-static-assets/global/default/sounds/)。

### 对局里的语音和音效

在 [explore 的英雄语音页面](https://explore.communitydragon.cn/lol/latest/?view=sounds)可以听到对局里的所有声音：英雄台词、技能音效、播报员、音乐、野怪和小小英雄。选好英雄、皮肤和语言就能试听，可以下载一个声音，也可以全部下载。

程序也能读取同样的声音，地址都以 `https://explore.communitydragon.org/sounds/` 开头：

| 地址 | 返回什么 |
| --- | --- |
| [`latest/`](https://explore.communitydragon.org/sounds/latest/) | 一个版本里的英雄、语言和公用声音（`game`） |
| [`latest/zh_cn/ahri/14`](https://explore.communitydragon.org/sounds/latest/zh_cn/ahri/14) | 阿狸 14 号皮肤的所有声音，按触发它们的事件排列 |
| [`latest/en_us/ahri/14/966552668.ogg`](https://explore.communitydragon.org/sounds/latest/en_us/ahri/14/966552668.ogg) | 其中一个声音。结尾换成 `.wav` 就得到 WAV |
| `latest/zh_cn/ahri/14/voice.zip` | 这款皮肤的全部语音。`effects.zip` 是其余的音效 |
| [`latest/zh_cn/game/announcer_global_ahri_vo`](https://explore.communitydragon.org/sounds/latest/zh_cn/game/announcer_global_ahri_vo) | 公用声音：播报员、音乐等，`id` 来自第一个地址 |

英雄的写法和游戏路径里一样（孙悟空是 `monkeyking`），皮肤用它在英雄里的编号：103014 就是 `ahri/14`。

```js
const sounds = "https://explore.communitydragon.org/sounds/latest/zh_cn/ahri/14";
const { banks } = await (await fetch(sounds)).json();
const voice = banks.find((bank) => bank.kind === "voice");
const event = voice.events[0]; // { name, label, sounds: [{ id, seconds, file }] }
new Audio(`${sounds}/${event.sounds[0].file}`).play();
```

[`sounds/`](https://explore.communitydragon.org/sounds/) 列出了现有的版本。这里只保留最新的几个，包括 `latest` 和 `pbe`，旧版本会被移除，所以项目需要的声音请自己保存一份。更早的版本要从自己安装的游戏里提取：[CDTB](https://github.com/CommunityDragon/CDTB) 负责解包，[bnk-extract](https://github.com/Morilli/bnk-extract) 负责读取声音文件。

## 云顶之弈

独立客户端的每个声音都有两份：`.binka` 是原始文件，浏览器和大多数播放器都打不开；`.ogg` 才是需要的那一份。两份的文件名相同，把任何地址里的 `.binka` 换成 `.ogg` 就可以：

`https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/arena_hexbattle/content/audio/soundwaves/`[`a_announcer_tft_hexbattle_onmerge3star01.ogg`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/arena_hexbattle/content/audio/soundwaves/a_announcer_tft_hexbattle_onmerge3star01.ogg)

[`cdragon/sounds/`](https://explore.communitydragon.org/tft/latest/cdragon/sounds/) 说明了每个声音是什么。[`index.json`](https://static.communitydragon.org/tft/latest/cdragon/sounds/index.json) 里，每个弈子、棋盘、小小英雄、攻击特效和羁绊各有一个列表，每个列表是单独的文件，例如 `19.2` 的 [`ahri.json`](https://static.communitydragon.org/tft/19.2/cdragon/sounds/ahri.json) 或 [`arena_hexbattle.json`](https://static.communitydragon.org/tft/latest/cdragon/sounds/arena_hexbattle.json)。

```js
const base = "https://static.communitydragon.org/tft/latest/";
const arena = await (await fetch(`${base}cdragon/sounds/arena_hexbattle.json`)).json();
const line = arena.voice.find(({ moment }) => moment === "threestar");
const { file } = line.recordings.zh_cn[0];
// 在浏览器里：new Audio(base + file).play()
```

`index.json` 里 `lists` 的每一项：

<!-- check https://static.communitydragon.org/tft/19.2/cdragon/sounds/index.json lists[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 列表的文件名 |
| `kind` | string | `champion`（弈子）、`arena`（棋盘）、`tactician`（小小英雄）、`boom`（攻击特效）、`trait`（羁绊）、`portal`（传送门）、`emote`（表情）、`interface`（界面）、`set`（赛季音乐）等 |
| `name` | string, optional | 棋盘或小小英雄的英文名称 |
| `itemIds` | number[], optional | 它在拳头对局数据里的编号，也是 [`companions.json`](games/tft.md) 或 `tftmapskins.json` 里的编号 |
| `champions` | string[], optional | 对应的[弈子](games/tft-numbers.md#弈子)的 `key` |
| `voice`、`effects`、`music` | number, optional | 列表里语音、音效和音乐的数量。在列表文件里则是声音本身 |

列表文件也有这些字段，声音本身在 `voice`、`effects` 和 `music` 里：

<!-- check https://static.communitydragon.org/tft/19.2/cdragon/sounds/ahri.json voice[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 游戏内部的名称 |
| `moment` | string, null | 只有 `voice` 有。弈子的语音：`attack`（攻击）、`move`（移动）、`ability`（技能）、`kill`（击杀）、`laugh`（大笑）、`joke`（笑话）、`taunt`（嘲讽）、`dance`（跳舞）、`choose`（选用）、`encounter`（相遇）等。棋盘播报员的语音：`gamestart`（对局开始）、`planning`（备战阶段）、`roundstart`（回合开始）、`roundwin`（回合胜利）、`roundloss`（回合失败）、`winstreak`（连胜）、`lossstreak`（连败）、`twostar`（二星）、`threestar`（三星）、`trait`（激活羁绊）、`overtime`（加时）、`win`（第一名）、`top4`（前四名）、`loss`（出局）等 |
| `skin` | number, optional | 只有 `voice` 有。语音来自《英雄联盟》的哪个皮肤 |
| `recordings` | object | 语言对应的录音，每段录音有 `file` 和 `seconds`。游戏会选择其中一段播放 |

语音有 16 种语言。音效、音乐和许多笑声在所有语言里都一样，语言的位置写的是 `all`。

`.bk2` 视频是 Bink 2 格式，浏览器无法播放，可以用 [RAD Video Tools](https://www.radgametools.com/bnkdown.htm) 打开。

## 无畏契约

所有声音都在 [`shootergame/content/wwiseaudio/`](https://explore.communitydragon.cn/val/latest/shootergame/content/wwiseaudio/) 里：

| 文件夹或文件 | 内容 |
| --- | --- |
| `media/` | 音乐和音效 |
| `media/{language}/` | 语音，一共 14 种语言，例如 `zh-cn` 和 `en-us` |
| `{language}/sb_char_{agent}_vo.zip` | 某个英雄的另外一些语音，用[内部代号](games/valorant.md#内部代号)命名 |
| `sb_….zip` | 更多音乐和音效 |
| `event/` | 不含声音的 `.bnk` 文件，记录每个动作使用哪些声音 |

`media/` 里的每个声音都有两份：`.wem` 是原始文件，`.ogg` 才是需要的那一份。文件名是数字，拳头没有提供数字和内容的对照表，所以只能在 explore 上试听来寻找。同一句语音在不同语言里的数字也不同。

## 2XKO

[`cdragon/sounds/`](https://explore.communitydragon.cn/2xko/latest/cdragon/sounds/) 列出了游戏里的全部声音，包括触发时机、皮肤和每段录音的位置。[`index.json`](https://static.communitydragon.org/2xko/latest/cdragon/sounds/index.json) 是目录：每个角色一个文件，例如 [`ahri.json`](https://static.communitydragon.org/2xko/latest/cdragon/sounds/ahri.json)，另外还有 `announcer`、`music`、`menus`、`stages`、`finishers`、`avatars` 和 `others`。

录音在游戏的 zip 文件里，每个事件一个 zip。不需要下载整个 zip，只请求录音所在的那一段就可以：

```js
const base = "https://static.communitydragon.org/2xko/latest/";
const ahri = await (await fetch(`${base}cdragon/sounds/ahri.json`)).json();
const line = ahri.voice.find(({ moment, with: partner }) => moment === "intro" && partner === "yasuo");

const { start, size, type } = line.recordings.en_us[0];
const answer = await fetch(base + line.file, { headers: { Range: `bytes=${start}-${start + size - 1}` } });
const recording = new Blob([await answer.arrayBuffer()], { type: `audio/${type}` });
// 在浏览器里播放：new Audio(URL.createObjectURL(recording)).play()
```

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/sounds/ahri.json voice[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 游戏内部的名称 |
| `skin` | string, optional | [皮肤](games/2xko-fighters.md#皮肤)的 `id`。只有部分皮肤有自己的语音 |
| `moment` | string, null, optional | 触发时机：`intro`（开场）、`taunt`（嘲讽）、`tag`（换人）、`assist`（援护）、`normal`（普通攻击）、`special`（必杀技）、`super`（超必杀技）、`ultimate`（终极技能）、`throw`（投技）、`defense`（防御）、`hit`（受击）、`movement`（移动）、`emote`（表情）或 `effort`（发力声） |
| `mood` | string, optional | 嘲讽的语气：`respect`、`salty`、`insult`、`identity`、`win` 或 `lose` |
| `input` | string, optional | 必杀技、超必杀技或终极技能的[按键](games/2xko-fighters.md#按键) |
| `with`、`withSkin` | string, optional | 对某个角色说的台词：对方是谁，以及对方的皮肤 |
| `speaks` | string, optional | `first` 或 `second`：谁先开口 |
| `reply` | string, optional | 对话另一半的 `id`，在对方角色的文件里 |
| `file` | string | zip 的路径，从版本地址开始 |
| `recordings` | object | 每种语言的录音。语音共有八种语言，没有中文 |

同一个文件里的 `effects`（音效）和 `music`（音乐）只有 `id`、`file` 和 `recordings`，语言的位置写的是 `all`。`announcer` 和 `others` 里的语音没有 `skin` 和 `moment`。

<!-- check https://static.communitydragon.org/2xko/latest/cdragon/sounds/ahri.json voice[].recordings{}[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `start`、`size` | number | 录音在 zip 里的位置和大小，单位是字节 |
| `seconds` | number | 时长（秒） |
| `type` | string | `ogg`，音乐是 `wav` |

一个事件有多段录音时，游戏会选择其中一段播放。`1.0.1` 没有这些文件。

## 符文大地传说

[`audio/`](https://explore.communitydragon.cn/lor/latest/audio/) 里有这些文件夹：

| 文件夹 | 内容 |
| --- | --- |
| `stage0/`、`stage1/` | 音乐和音效 |
| `english(us)_stage1/`、`japanese(japan)_stage1/` 等十二个 | 每个文件夹一种语言的语音，没有中文 |

全部是使用 Opus 编码的 `.ogg` 文件，文件名是数字。和无畏契约一样，没有对照表，同一句语音在不同语言里的数字也不同。
