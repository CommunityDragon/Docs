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

要用其他语言，把 `zh_cn` 换成对应的语言代码，英文是 `default`，韩文是 [`ko_kr/v1/champion-choose-vo/103.ogg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/ko_kr/v1/champion-choose-vo/103.ogg)。除英文外，一共有 18 种语言的语音。同样的声音在 [cdn](cdn.md#选英雄时的声音) 上有短链接，用英雄的名称或 id 就行，语言写在 `lang` 里：[`champion/ahri/champ-select/sounds/ban?lang=zh_cn`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/ban?lang=zh_cn)。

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
| `latest/zh_cn/ahri/14/voice.zip` | 这款皮肤的全部语音，文件名来自对应的事件。`effects.zip` 是其余的音效 |
| [`latest/zh_cn/game/announcer_global_ahri_vo`](https://explore.communitydragon.org/sounds/latest/zh_cn/game/announcer_global_ahri_vo) | 公用声音：播报员、音乐等，`id` 来自第一个地址 |

英雄的写法和游戏路径里一样（孙悟空是 `monkeyking`），皮肤用它在英雄里的编号：103014 就是 `ahri/14`。

```js
const sounds = "https://explore.communitydragon.org/sounds/latest/zh_cn/ahri/14";
const { banks } = await (await fetch(sounds)).json();
const voices = banks.filter((bank) => bank.kind === "voice"); // 有的皮肤有两组语音
const event = voices[0].events[0]; // { name, label, sounds: [{ id, seconds, file }] }
new Audio(`${sounds}/${event.sounds[0].file}`).play();
```

`label` 是事件名称的简写，表示游戏在什么时候播放，例如 `Attack2DBaron`。据我们所知，英雄联盟的文件里没有英雄台词的文字。无畏契约里[少数语音有文字](#语音)。

[`sounds/`](https://explore.communitydragon.org/sounds/) 列出了现有的版本。这里只保留最新的几个，包括 `latest` 和 `pbe`，旧版本会被移除，所以项目需要的声音请自己保存一份。更早的版本要从自己安装的游戏里提取：[CDTB](https://github.com/CommunityDragon/CDTB) 负责解包，[bnk-extract](https://github.com/Morilli/bnk-extract) 负责读取声音文件。

## 云顶之弈

独立客户端的每个声音都有两份：`.binka` 是原始文件，浏览器和大多数播放器都打不开；`.ogg` 才是需要的那一份，在 [explore](https://explore.communitydragon.cn/tft/latest/?view=sounds) 上可以全部试听。两份的文件名相同，把任何地址里的 `.binka` 换成 `.ogg` 就可以：

`https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/arena_hexbattle/content/audio/soundwaves/`[`a_announcer_tft_hexbattle_onmerge3star01.ogg`](https://static.communitydragon.org/tft/latest/tft/plugins/gamefeatures/arena_hexbattle/content/audio/soundwaves/a_announcer_tft_hexbattle_onmerge3star01.ogg)

[`cdragon/sounds/`](https://explore.communitydragon.org/tft/latest/cdragon/sounds/) 说明了每个声音是什么。[`index.json`](https://static.communitydragon.org/tft/latest/cdragon/sounds/index.json) 里，每个弈子、棋盘、小小英雄、进攻特效和羁绊各有一个列表，每个列表是单独的文件，例如 `19.2` 的 [`ahri.json`](https://static.communitydragon.org/tft/19.2/cdragon/sounds/ahri.json) 或 [`arena_hexbattle.json`](https://static.communitydragon.org/tft/latest/cdragon/sounds/arena_hexbattle.json)。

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
| `kind` | string | `champion`（弈子）、`arena`（棋盘）、`tactician`（小小英雄）、`boom`（进攻特效）、`trait`（羁绊）、`portal`（传送门）、`emote`（表情）、`interface`（界面）、`set`（赛季音乐）等 |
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

录音文件的名称是数字，同一句语音在不同语言里的数字也不同。在 [explore](https://explore.communitydragon.cn/val/latest/?view=sounds) 可以按名称查找、试听和下载语音、音乐和音效。浏览器可以播放 `.ogg`，游戏用的是 `.wem`。

### 语音

[`cdragon/sounds/`](https://explore.communitydragon.cn/val/latest/cdragon/sounds/) 里每个英雄有一个列表，例如捷风是 [`wushu.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/wushu.json)，播报员、地图、会说话的武器和训练也有各自的列表。[`index.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/index.json) 是全部列表的目录。从 `07.06` 起的每个版本都有。

回合开始时，如果对方队伍里有贤者，捷风会说什么：

```js
const base = "https://static.communitydragon.org/val/latest/";
const jett = await (await fetch(`${base}cdragon/sounds/wushu.json`)).json();
const line = jett.voice.find(
  ({ moment, agent, side }) => moment === "roundstart" && agent === "thorne" && side === "enemy",
);
const { file } = line.recordings.zh_cn[0];
// 在浏览器里：new Audio(base + file).play()
```

`index.json` 里 `lists` 的每一项：

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/index.json lists[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 列表的文件名 |
| `kind` | string | `agent`（英雄）、`announcer`（播报员）、`map`（地图）、`weapon`（武器）、`training`（训练）或 `others`（其他） |
| `agent`、`map`、`theme` | string, optional | 说话的[英雄、地图或皮肤系列](games/valorant-agents.md)的 `id` |
| `voice` | number | 列表里有多少句语音。在列表文件里则是语音本身 |

`voice` 里的每一句语音，只有 `id` 和 `recordings` 是一定有的：

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/breach.json voice[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 在每个版本里都相同 |
| `event` | string, optional | 游戏内部的名称 |
| `moment` | string, optional | 触发时机：`pick`（选用）、`matchstart`（比赛开始）、`conversation`（对话）、`roundstart`（回合开始）、`barrier`（屏障消失）、`spike`（爆能器）、`countdown`（倒计时）、`kill`（击杀）、`multikill`（多杀）、`lastkill`（最后一次击杀）、`roundwin`（回合胜利）、`matchwin`（比赛胜利）、`deathmatch`（乱斗模式）、`ability`（技能）、`ultimate`（终极技能）、`cantuse`（技能未就绪）、`command`（玩家发出的无线电指令）、`effort`（喘息、受伤等声音）、`mastery`（英雄精通）、`inspect`（查看武器）或 `training`（训练） |
| `detail` | string, optional | 具体内容，例如 `clutch`（力克千钧）、`no-charges`（无次数）或 `need-healing`（需要治疗） |
| `agent`、`side` | string, optional | 台词提到的英雄，以及对方是 `ally`（友方）还是 `enemy`（敌方） |
| `team` | string, optional | `attackers`（攻方）或 `defenders`（守方） |
| `map` | string, optional | 台词提到的地图 |
| `place` | string, optional | `a`、`b`、`c`、`mid`、`attackers` 或 `defenders` |
| `slot` | string, optional | [技能](games/valorant-agents.md#英雄)的按键：`C`、`Q`、`E`、`X` 或 `passive` |
| `weapon` | string, optional | 台词提到的武器 |
| `episode` | number, optional | 在第几季加入，游戏文件写明时才有 |
| `with` | string, optional | 对话里的另一名英雄 |
| `speaks` | string, optional | `first` 或 `second`：谁先开口 |
| `reply` | string, optional | 对话另一半的 `id`，在另一名英雄的列表里 |
| `text` | object, optional | 每种语言的台词文本。只有训练和 `mastery` 的语录有，其他语音在游戏里没有文本 |
| `recordings` | object | 语言对应的录音，每段录音有 `file`。游戏会选择其中一段播放 |

有几个列表多一个字段：`training` 里的 `speaker` 是说话的英雄，`protocol` 里的 `voice` 是 `female` 或 `male`；`form` 为 `ultimate` 时，表示英雄只在终极技能期间说这句话。

语音有 14 种语言，包括中文。在所有语言里都一样的声音，例如盖可的小伙伴发出的叫声，语言的位置写的是 `all`。这些指令的名称在 `index.json` 的 `commands` 里，有 18 种语言，例如 `need-healing` 在英文里是 “Need Healing!”。

大约每 200 段录音里有一段只在 zip 里：

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/breach.json voice[].recordings{}[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `file` | string | `.ogg` 文件或 zip 的路径，从版本地址开始 |
| `start`、`size` | number, optional | 只有 zip 才有：录音在 zip 里的位置和大小，单位是字节。请求方法和 [2XKO](#2xko) 一样 |
| `type` | string, optional | 只有 zip 才有：`ogg` |

### 音乐和音效

想听[狂徒的枪声](https://explore.communitydragon.cn/val/latest/?view=sounds&list=effects_weapon_ak)，先选皮肤，再看**射击**。可以保存一段录音，也可以把筛选结果打包下载。

从 `07.06` 起，这些声音也有列表。[`effects.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/effects.json) 是目录：每把武器、每个英雄、每张地图各有一个文件，另有终结特效、界面、音乐等。例如 [`effects_weapon_ak.json`](https://static.communitydragon.org/val/latest/cdragon/sounds/effects_weapon_ak.json) 是狂徒的声音。

狂徒每款皮肤的枪声：

```js
const base = "https://static.communitydragon.org/val/latest/";
const vandal = await (await fetch(`${base}cdragon/sounds/effects_weapon_ak.json`)).json();
const shots = vandal.effects.filter(({ action }) => action === "fire");
for (const { skin, recordings } of shots) {
  console.log(skin, base + recordings.all[0].file);
}
```

`effects.json` 里 `lists` 的每一项：

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/effects.json lists[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 列表的文件名 |
| `kind` | string | `weapon`（武器）、`agent`（英雄）、`map`（地图）、`weapons`（多把武器共用）、`finishers`（终结特效）、`interface`（界面）、`music`（音乐）、`ambience`（环境音）、`movement`（移动）、`spike`（爆能器）或 `other`（其他） |
| `weapon`、`agent`、`map` | string, optional | [武器、英雄或地图](games/valorant-agents.md)的 `id` |
| `effects`、`music` | number, optional | 列表里有多少个声音。在列表文件里则是声音本身 |

`effects` 或 `music` 里的每一个声音，只有 `id` 和 `recordings` 是一定有的：

<!-- check https://static.communitydragon.org/val/latest/cdragon/sounds/effects_weapon_ak.json effects[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 游戏内部的名称，名称未知时是数字 |
| `event` | string, optional | 游戏内部的名称 |
| `action` | string, optional | `fire`（射击）、`attack`（攻击）、`reload`（装填）、`magout` 和 `magin`（卸下和装上弹匣）、`equip`（装备）、`inspect`（检视）、`kill`（击杀）、`finisher`（终结特效）、`cast`（施放）、`select`（选择英雄时）、`move`（移动）、`footsteps`（脚步声）或 `music`（音乐） |
| `detail` | string, optional | 名称里其他字段没有写到的词 |
| `perspective` | string, optional | `fp` 是自己听到的声音，`3p` 是其他人听到的声音 |
| `weapon`、`skin`、`theme` | string, optional | [武器、皮肤和皮肤系列](games/valorant-agents.md)的 id。整个皮肤系列共用的终结特效只有 `theme` |
| `recordings` | object | 录音都在 `all` 里，字段和语音的录音相同。游戏会挑选其中一些，也会叠加播放 |

英雄的声音还有 `agent`，以及表示技能按键的 `slot`。地图的声音还有 `map`。

原始文件在 [`shootergame/content/wwiseaudio/`](https://explore.communitydragon.cn/val/latest/shootergame/content/wwiseaudio/) 里。

| 文件夹或文件 | 内容 |
| --- | --- |
| `media/` | 音乐和音效 |
| `media/{language}/` | 语音，一共 14 种语言，例如 `zh-cn` 和 `en-us` |
| `{language}/sb_char_{agent}_vo.zip` | 某个英雄的另外一些语音，用[内部代号](games/valorant.md#内部代号)命名 |
| `sb_….zip` | 更多音乐和音效 |
| `event/` | 不含声音的 `.bnk` 文件，记录每个动作使用哪些声音 |

## 2XKO

[`cdragon/sounds/`](https://explore.communitydragon.cn/2xko/latest/cdragon/sounds/) 列出了游戏里的全部声音，包括触发时机、皮肤和每段录音的位置，在 [explore](https://explore.communitydragon.cn/2xko/latest/?view=sounds) 上可以直接试听，对话会完整播放。[`index.json`](https://static.communitydragon.org/2xko/latest/cdragon/sounds/index.json) 是目录：每个角色一个文件，例如 [`ahri.json`](https://static.communitydragon.org/2xko/latest/cdragon/sounds/ahri.json)，另外还有 `announcer`、`music`、`menus`、`stages`、`finishers`、`avatars` 和 `others`。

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
| `moment` | string, null, optional | 触发时机：`intro`（开场）、`taunt`（嘲讽）、`tag`（换人）、`assist`（援护）、`normal`（普通攻击）、`special`（必杀技）、`super`（超必杀技）、`ultimate`（终极技能）、`throw`（投技）、`defense`（防御）、`hit`（受击）、`movement`（移动）、`emote`（表情）或 `effort`（发力声）。只属于某个角色的语音可以有自己的写法，例如沃里克的 `bloodlust` |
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

符文大地传说的英雄、随从和少数法术有语音，共十二种语言，现在的版本没有中文。录音的文件名是数字，[`cdragon/sounds/`](https://explore.communitydragon.cn/lor/latest/cdragon/sounds/) 写明了每个文件是什么：哪张卡牌说的、什么时候说、说到哪张卡牌，以及对方怎样回答。在 [explore](https://explore.communitydragon.cn/lor/latest/?view=sounds) 上可以直接试听，对话会完整播放。

| 内容 | 位置 |
| --- | --- |
| 符文大地传说一张卡牌的语音和音效，按卡牌代码 | [`cdragon/sounds/01PZ040.json`](https://static.communitydragon.org/lor/latest/cdragon/sounds/01PZ040.json) |
| 哪些卡牌、宠物和牌桌有声音 | [`cdragon/sounds/index.json`](https://static.communitydragon.org/lor/latest/cdragon/sounds/index.json) |
| 这些列表在各种语言里的名称，适合做搜索框 | [`cdragon/sounds/names.json`](https://static.communitydragon.org/lor/latest/cdragon/sounds/names.json) |
| 录音文件，文件名是数字 | [`audio/`](https://explore.communitydragon.cn/lor/latest/audio/) |

一个英雄的所有形态共用一个列表：各个等级、它们的法术和皮肤。所以先在 `index.json` 里查找卡牌。下面的例子是金克丝遇到敌方凯特琳时说的话，以及凯特琳的回答：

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
// 在浏览器里：先播放 files[0]，结束后播放 files[1]
```

`index.json` 中 `lists` 的一项：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/index.json lists[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 列表的文件名：第一张卡牌的代码，或者 `guardian_anivia` 这样的名称 |
| `kind` | string | `champion`、`unit`、`spell`、`landmark`、`equipment`、`trap`、`guardian`、`board`、`interface`、`shared`、`others` 或 `unnamed`。新的卡牌类型会有自己的词 |
| `cards` | string[], optional | 所属的[卡牌](games/runeterra-cards.md#卡牌) |
| `forms` | string[], optional | 其中有自己语音的卡牌，只在不止一张时出现，例如英雄的各个等级 |
| `skins` | string[], optional | 有自己语音的皮肤 |
| `guardians`、`boards` | string[], optional | 所属的[宠物或牌桌](games/runeterra-collectibles.md) |
| `voice`、`effects`、`music` | number, optional | 列表里各有多少个声音。在列表文件里，这里就是声音本身 |

列表文件里同样有 `id`、`kind`、`cards`、`guardians` 和 `boards`，声音在 `voice`、`effects` 和 `music` 里，`skins` 里是皮肤的名称：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/03DE011.json skins[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 与语音的 `skin` 相同 |
| `name` | object | 语言到名称 |
| `picture` | string, null | 皮肤的原画，从版本地址算起的路径 |

`voice` 中的一句语音，只有 `id` 和 `recordings` 一定存在：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/01PZ008.json voice[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 游戏内部的名称，在每个版本里都相同 |
| `moment` | string, optional | `pick`（被选中）、`summon`（被召唤）、`meet`（遇到其他卡牌）、`attack`（攻击）、`challenge`（挑战）、`block`（格挡）、`strike`（打击）、`damage`（造成伤害）、`hurt`（受到伤害）、`ability`（技能）、`spell`（法术）、`levelup`（升级）、`transform`（幻化）、`imbue`（激发）、`draw`（被抽到）、`discard`（被弃置）、`round`（回合开始）、`idle`（玩家思考过久）、`trap`（陷阱）、`fallen`（其他卡牌阵亡）、`death`（阵亡）、`victory`（胜利）、`defeat`（失败）、`remove`（被移除）、`comic`（漫画）或 `tutorial`（新手教程）。少数语音有自己的词，例如 `warcry` |
| `also` | string[], optional | 游戏还会在哪些时机播放它 |
| `detail` | string, optional | 具体情况：`day`、`night`、`plunder` 或 `nexus`；漫画里的语音写的是谁的漫画，例如 `jinx`。`token` 只用于音效 |
| `cards` | string[], optional | 说这句话的卡牌 |
| `with` | string, optional | 说到的另一张卡牌。英雄无论在哪个等级，都写成一级卡牌的代码 |
| `side` | string, optional | 另一张卡牌是友方 `ally` 还是敌方 `enemy` |
| `speaks` | string, optional | `first` 或 `second`：对话由谁开始 |
| `reply` | string, optional | 对话另一半的 `id`，在另一张卡牌的列表里 |
| `more` | object[], optional | 同一句语音还说到的其他卡牌 |
| `weight` | number, optional | 同一时机有多句语音时，这一句被选中的比重，只在各句不相同时出现 |
| `recordings` | object | 语言到录音，游戏会选其中一个 |

有些英雄使用皮肤时会说不同的话：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/03DE011.json voice[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `skin` | string, optional | 说这句话的皮肤的 `id`，也就是 `skins` 里的一个 |

漫画里的语音和新手教程里的少数语音带有文字，其他语音的文字游戏里没有。漫画语音的 `id` 末尾的数字是它在漫画里的顺序：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/01PZ040.json voice[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `text` | object, optional | 语言到文字 |

`more` 的每一项都是关于另一张卡牌的字段。`withSkin` 也可能直接写在语音里：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/01DE012.json voice[].more[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `with` | string, optional | 另一张卡牌 |
| `withSkin` | string, optional | 另一张卡牌必须使用的皮肤 |
| `side` | string, optional | `ally` 或 `enemy` |
| `speaks`、`reply` | string, optional | 与语音里的含义相同 |

`effects` 和 `music` 里的声音有 `id` 和 `recordings`，语言的位置写成 `all`，有些还有 `moment`、`also`、`detail` 和 `cards`。如果文件里没有声音的名称，`id` 里就是事件的数字，例如 `event_1348079615`。一段录音：

<!-- check https://static.communitydragon.org/lor/latest/cdragon/sounds/01PZ040.json voice[].recordings{}[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `file` | string | 文件，从版本地址算起的路径 |
| `seconds` | number, optional | 时长，只有 `.ogg` 文件有 |

- 从 `1.15.79` 起的每个版本都有这些列表。从 `6.11.43` 起，录音是 `.ogg` 文件，大多使用 Opus 编码，少数音效使用 Vorbis。更早的版本只有游戏自己的 `.wem` 格式，浏览器无法播放，可以用 [vgmstream](https://github.com/vgmstream/vgmstream) 转换。
- [`names.json`](https://static.communitydragon.org/lor/latest/cdragon/sounds/names.json) 按 `id` 和语言列出每个列表的名称：`names["01PZ040"].zh_cn` 是 `["金克丝", "超究极死神飞弹！"]`，也就是金克丝和她的法术。`shared` 这样没有对应名称的列表不在里面。
- 有哪些语言，写在 `index.json` 的 `languages` 里。简体中文语音只到 `2.0.12` 为止。
- 每种语言大约有 20 句语音，我们还读不出它们的名称。这些语音按语言列在 `unnamed.json` 里，所以不会缺少任何文件。
- 在 TypeScript 里，这些文件是 `RuneterraSoundsIndex`、`RuneterraSounds` 和 `RuneterraSoundNames`。其他语言见[类型](types.md)。
