---
title: 各个域名的用途
description: raw、explore、cdn 和 static 有什么区别，浏览器里的网页可以从哪里读取数据。
order: 1
---

# 各个域名的用途

| 地址 | 是什么 | 适合什么时候用 |
| --- | --- | --- |
| [raw.communitydragon.cn](https://raw.communitydragon.cn/) | 英雄联盟和云顶之弈的全部文件，按版本存放 | 程序读取文件。这是最主要的地址 |
| [cdn.communitydragon.cn](https://cdn.communitydragon.cn/) | 所有游戏的图片和数据，以及英雄联盟英雄语音的短链接 | 知道 id 或名称，不想去查路径 |
| [explore.communitydragon.cn](https://explore.communitydragon.cn/) | 浏览和搜索所有游戏文件的网站 | 想找某个文件 |
| [static.communitydragon.cn](https://static.communitydragon.cn/) | 云顶之弈、无畏契约、2XKO 和符文大地传说的原始文件地址 | 程序读取这些游戏的文件 |

## raw

```text
https://raw.communitydragon.org/latest/game/data/characters/ahri/ahri.bin.json
                                └版本─┘└─ 文件路径 ─────────────────────────┘
```

每个版本是一个文件夹，名称的含义见[版本](patches.md)。路径全部是小写。

如果请求的地址没有文件，raw 会看看拳头是不是把它移走了，或者是不是只写错了大小写或 `.tex` 这样的扩展名。找到了就直接把文件发给你，正确的地址写在响应头 `Content-Location` 里。这样旧程序可以继续使用，JSON 文件里的路径也[不用改就能打开](asset-paths.md)。其他情况下，新代码请用正确的地址：查找需要时间，也不是每次都能找到。

## cdn

```text
https://cdn.communitydragon.org/latest/champion/103/square
```

cdn 会在 raw 或 static 上找到对应的文件再发给你，所以即使拳头移动了文件，链接也照样能用。其他游戏的链接以游戏开头，例如 `https://cdn.communitydragon.org/val/latest/agent/gekko/square`。全部链接见[短链接列表](../cdn.md)。

## explore

在浏览器里打开文件夹、按名称搜索、看图片、听音频、读 JSON。还有这些页面：

| 页面 | 用途 |
| --- | --- |
| [搜索文件内容](https://explore.communitydragon.cn/lol/latest/?view=inside) | 在 `latest` 或 `pbe` 的所有 JSON、文本和脚本文件里查找一个词，支持英雄联盟和[云顶之弈](https://explore.communitydragon.cn/tft/latest/?view=inside) |
| [英雄语音](https://explore.communitydragon.cn/lol/latest/?view=sounds) | 播放英雄联盟每位英雄、每款皮肤的[语音和音效](../sounds.md#对局里的语音和音效)，也支持[无畏契约](https://explore.communitydragon.cn/val/latest/?view=sounds)、[2XKO](https://explore.communitydragon.cn/2xko/latest/?view=sounds)和[云顶之弈](https://explore.communitydragon.cn/tft/latest/?view=sounds) |
| [3D 查看器](https://explore.communitydragon.cn/lol/latest/game/data/characters/ahri/?view=model) | 查看英雄联盟英雄的 3D 模型、皮肤和动画，还能把模型保存为 `.glb` |
| [云顶之弈 3D 模型](https://explore.communitydragon.cn/tft/latest/?view=models) | 查看云顶之弈的弈子、野怪、小小英雄和竞技场的 3D 模型和动画，还能把模型保存为 `.glb` |
| [云顶之弈收藏](https://explore.communitydragon.cn/tft/latest/?view=collection) | 查看所有小小英雄和它们的星级，以及云顶之弈的全部[棋盘、攻击特效、传送门、表情和头像](../games/tft-collectibles.md) |
| [3D 地图](https://explore.communitydragon.cn/lol/latest/game/data/maps/mapgeometry/map11/?view=map) | 在 3D 里飞越召唤师峡谷（包括每种元素龙改变后的样子）、嚎哭深渊和所有云顶之弈棋盘，还能把地图保存为 `.glb`；[无畏契约的地图](https://explore.communitydragon.cn/val/latest/?view=map)和 [2XKO 的场景](https://explore.communitydragon.cn/2xko/latest/?view=map)也可以查看，还能走进去 |
| [阵容规划器](https://explore.communitydragon.cn/tft/latest/?view=tftplan) | 搭配云顶之弈阵容，查看羁绊 |
| [扩展](https://explore.communitydragon.cn/lol/latest/?view=extensions) | 可以自己添加的小功能：提取图片的主要颜色，把文件夹排成一张图或导出 CSV，用其他格式复制链接，写笔记 |

找到文件以后，把地址换成程序用的地址：英雄联盟的文件在 raw 上，路径相同，只是没有 `lol/`；其他游戏的文件在 static 上，路径完全相同。

| explore | 程序里使用 |
| --- | --- |
| `explore.communitydragon.cn/lol/latest/game/…` | `raw.communitydragon.org/latest/game/…` |
| `explore.communitydragon.cn/val/latest/shootergame/…` | `static.communitydragon.org/val/latest/shootergame/…` |

## static

和 explore 上的文件一样，只是没有网站界面。详见[其他游戏](../games/README.md)。

## 用 JSON 获取文件夹内容

在路径前面加上 `/json`，就能以数据形式得到文件夹里的内容：

| 文件夹 | JSON 列表 |
| --- | --- |
| `raw.communitydragon.org/latest/cdragon/` | [`raw.communitydragon.org/json/latest/cdragon/`](https://raw.communitydragon.org/json/latest/cdragon/) |
| `explore.communitydragon.org/lol/` | [`explore.communitydragon.org/json/lol/`](https://explore.communitydragon.org/json/lol/) |
| `static.communitydragon.org/tft/` | [`static.communitydragon.org/json/tft/`](https://static.communitydragon.org/json/tft/) |

```json
[
  { "name": "arena", "type": "directory", "mtime": "Wed, 09 Dec 2026 08:09:01 GMT" },
  { "name": "files.exported.txt", "type": "file", "mtime": "Wed, 16 Dec 2026 03:53:45 GMT", "size": 61072318 }
]
```

如果要读的文件夹比较多，请改用[文件清单](bulk-downloads.md)。

## 从网页里请求

浏览器只允许网页读取明确开放了跨域访问（CORS）的地址。

| | 用 `fetch` 读取文件 | 用 `fetch` 读取 `/json/` 列表 |
| --- | --- | --- |
| raw | 可以 | 不可以，请用 explore 的 `/json/lol/` |
| cdn | 可以 | |
| explore | 可以 | 可以 |
| static | 可以 | 可以 |

用 `<img>` 显示图片则没有限制，任何地址都行。

## 中文版地址

每个域名都有中文版，把 `.org` 换成 `.cn` 即可，例如 [`https://raw.communitydragon.cn/latest/`](https://raw.communitydragon.cn/latest/)。页面是中文的，文件则完全相同，所以程序里用哪一个都可以。唯一的区别在 cdn：`https://cdn.communitydragon.cn/` 下的数据和语音默认是中文。以前路径里带 `/cn/` 的地址会自动跳转到新域名。

## 服务是不是挂了？

[uptime.communitydragon.org](https://uptime.communitydragon.org/) 会显示各项服务能否正常访问（页面为英文）。
