---
title: 声音
description: 各个游戏的语音、音乐和音效在哪里、是什么格式，以及程序怎样读取对局里的语音。
order: 50
---

# 声音

| 游戏 | 有什么 | 格式 |
| --- | --- | --- |
| [英雄联盟](#英雄联盟) | 对局和客户端里的语音、音效和音乐 | `.ogg`、`.wav` |
| [云顶之弈](#云顶之弈) | 独立客户端的语音、音乐和音效 | `.binka` |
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

客户端的其他声音，例如确认对局、荣誉界面或活动音乐，在 `plugins/` 里各个界面自己的文件夹中。最多的一处是 [`rcp-fe-lol-static-assets/global/default/sounds/`](https://raw.communitydragon.org/cn/latest/plugins/rcp-fe-lol-static-assets/global/default/sounds/)。

### 对局里的语音和音效

在 [explore 的英雄语音页面](https://explore.communitydragon.org/cn/lol/latest/?view=sounds)可以听到对局里的所有声音：英雄台词、技能音效、播报员、音乐、野怪和小小英雄。选好英雄、皮肤和语言就能试听，可以下载一个声音，也可以全部下载。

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

独立客户端的声音文件名可以看懂。弈子的语音在 `tft/plugins/gamefeatures/set_19/content/champions/{unit}/audio/` 里，其他语言在 `set_19/content/l10n/{language}/champions/{unit}/audio/` 里，语言写作 `ja-jp` 这样的形式。

文件格式是 `.binka`，这是虚幻引擎的格式，浏览器和大多数播放器都打不开。用 [vgmstream](https://github.com/vgmstream/vgmstream) 可以转换成 `.wav`：

```bash
vgmstream-cli -o ahri.wav a_ahriskin04_move2dfirst01.binka
```

`.bk2` 视频是 Bink 2 格式，浏览器同样无法播放，可以用 [RAD Video Tools](https://www.radgametools.com/bnkdown.htm) 打开。

## 无畏契约

所有声音都在 [`shootergame/content/wwiseaudio/`](https://explore.communitydragon.org/cn/val/latest/shootergame/content/wwiseaudio/) 里：

| 文件夹或文件 | 内容 |
| --- | --- |
| `media/` | 音乐和音效 |
| `media/{language}/` | 语音，一共 14 种语言，例如 `zh-cn` 和 `en-us` |
| `{language}/sb_char_{agent}_vo.zip` | 某个特工的另外一些语音，用[内部代号](games/valorant.md#内部代号)命名 |
| `sb_….zip` | 更多音乐和音效 |
| `event/` | 不含声音的 `.bnk` 文件，记录每个动作使用哪些声音 |

`media/` 里的每个声音都有两份：`.wem` 是原始文件，`.ogg` 才是需要的那一份。文件名是数字，拳头没有提供数字和内容的对照表，所以只能在 explore 上试听来寻找。同一句语音在不同语言里的数字也不同。

## 2XKO

[`lion/content/wwiseaudio/events/`](https://explore.communitydragon.org/cn/2xko/latest/lion/content/wwiseaudio/events/) 里有 `vo`（语音）、`music`（音乐）和 `sfx`（音效）三个文件夹。每个事件是一个 `.zip`，从名字就能看出内容，例如 `play_ahri_base_vo_intro_01.zip`。里面是 `.ogg` 文件（音乐是 `.wav`），还有一些可以忽略的小 `.bnk` 文件。

一句语音包含八种语言的 `.ogg` 文件，没有标注语言。顺序是：德语、英语、西班牙语（西班牙）、西班牙语（拉丁美洲）、法语、日语、韩语、葡萄牙语（巴西）。如果一个事件有多个版本的台词，会先排完所有德语，再排所有英语，依此类推。所以第二个八分之一就是英语：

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

## 符文大地传说

[`audio/`](https://explore.communitydragon.org/cn/lor/latest/audio/) 里有这些文件夹：

| 文件夹 | 内容 |
| --- | --- |
| `stage0/`、`stage1/` | 音乐和音效 |
| `english(us)_stage1/`、`japanese(japan)_stage1/` 等十二个 | 每个文件夹一种语言的语音，没有中文 |

全部是使用 Opus 编码的 `.ogg` 文件，文件名是数字。和无畏契约一样，没有对照表，同一句语音在不同语言里的数字也不同。
