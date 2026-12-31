---
title: 2XKO
description: 2XKO 的头像、皮肤、出招表视频、文本和声音。
order: 3
---

# 2XKO

> [!TIP]
> 角色、招式、皮肤和全部收藏品有整理好的小文件：[2XKO 角色与收藏品](2xko-fighters.md)，每个角色和皮肤还有 [3D 模型](2xko-models.md)。这一页介绍的是游戏自己的文件。

在 [explore.communitydragon.cn/2xko](https://explore.communitydragon.cn/2xko/latest/) 浏览文件，在程序里从 `static.communitydragon.org/2xko/latest/` 读取。游戏在自己的文件里叫 `lion`，所以所有内容都在 [`lion/`](https://explore.communitydragon.cn/2xko/latest/lion/) 里：

| 文件夹 | 内容 |
| --- | --- |
| `lion/plugins/gamefeatures/champions/` | 角色，以及他们的皮肤、头像和招式视频 |
| `lion/plugins/gamefeatures/avatars/` | 玩家虚拟形象的服装 |
| `lion/plugins/gamefeatures/expressions/` | 贴纸、玩家卡面等个性化内容 |
| `lion/plugins/gamefeatures/stages/` | 场景 |
| `lion/plugins/gamefeatures/store/` | 商店图片 |
| `lion/content/ui/` | 图标和菜单 |
| `lion/content/localization/` | 文本 |
| `lion/content/wwiseaudio/` | 声音 |

这些文件里没有帧数和伤害数据。我们从游戏的其他文件里读取了它们，见[帧数数据](2xko-fighters.md#帧数数据)。

## 角色

每个角色在 [`champions/`](https://explore.communitydragon.cn/2xko/latest/lion/plugins/gamefeatures/champions/) 里都有一个文件夹，里面每个皮肤又各有一个文件夹。`champ_jinx` 是默认的金克丝，`champ_jinx_arcane` 是她的“双城之战”皮肤。

以阿狸为例，下面的文件在 `lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/` 里：

| 文件 | 内容 |
| --- | --- |
| [`textures/ui/ahri_pointportrait.png`](https://static.communitydragon.org/2xko/latest/lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/textures/ui/ahri_pointportrait.png) | 对战中的头像 |
| [`textures/ui/t_ui_champportraits_landscape_ahri.png`](https://static.communitydragon.org/2xko/latest/lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/textures/ui/t_ui_champportraits_landscape_ahri.png) | 菜单里的头像 |
| [`textures/ui/ui_t_ahri_xl.png`](https://static.communitydragon.org/2xko/latest/lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/textures/ui/ui_t_ahri_xl.png) | 大图 |
| [`movies/240612_2xko_commandlist_ahri_s2_client.mp4`](https://static.communitydragon.org/2xko/latest/lion/plugins/gamefeatures/champions/ahri/champ_ahri/content/base/movies/240612_2xko_commandlist_ahri_s2_client.mp4) | 出招表里的招式视频 |

不同角色的文件名略有不同，请使用[整理好的文件](2xko-fighters.md#角色)里 `portraits` 的路径，或者先看看 `textures/ui/` 文件夹。

## 文本

[`lion/content/localization/game/en-us/game.json`](https://static.communitydragon.org/2xko/latest/lion/content/localization/game/en-us/game.json) 里是游戏的文本，一共 12 种语言。其中没有简体中文，但有[繁体中文 `zh-tw`](https://static.communitydragon.org/2xko/latest/lion/content/localization/game/zh-tw/game.json)。需要简体中文，请用[整理好的文件](2xko-fighters.md#语言)。这个文件是由分组组成的对象，每个分组又是由键和文本组成的对象。大多数角色的分组名是 `CHAMPS_` 加上名字：

```js
const url = "https://static.communitydragon.org/2xko/latest/lion/content/localization/game/en-us/game.json";
const texts = await (await fetch(url)).json();

texts.CHAMPS_AHRI.CHAMP_SUPER_S1_NAME; // "Orb of Deception"
```

分组名的大小写不统一：艾克的分组是 `CHAMPS_Ekko`。

## 声音

声音在 `lion/content/wwiseaudio/events/` 里，语音、音乐和音效各有文件夹。每个事件是一个 `.zip`，里面是对应的声音文件，见[声音](../sounds.md#2xko)。
