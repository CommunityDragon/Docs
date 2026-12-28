---
title: 各个域名的用途
description: raw、explore、cdn 和 static 有什么区别，浏览器里的网页可以从哪里读取数据。
order: 1
---

# 各个域名的用途

| 地址 | 是什么 | 适合什么时候用 |
| --- | --- | --- |
| [raw.communitydragon.org](https://raw.communitydragon.org/cn/) | 英雄联盟和云顶之弈的全部文件，按版本存放 | 程序读取文件。这是最主要的地址 |
| [cdn.communitydragon.org](https://cdn.communitydragon.org/cn/) | 英雄联盟图片、音频和数据的短链接 | 知道 id，不想去查路径 |
| [explore.communitydragon.org](https://explore.communitydragon.org/cn/) | 浏览和搜索所有游戏文件的网站 | 想找某个文件 |
| [static.communitydragon.org](https://static.communitydragon.org/cn/) | 云顶之弈、无畏契约、2XKO 和符文大地传说的原始文件地址 | 程序读取这些游戏的文件 |

## raw

```text
https://raw.communitydragon.org/latest/game/data/characters/ahri/ahri.bin.json
                                └版本─┘└─ 文件路径 ─────────────────────────┘
```

每个版本是一个文件夹，名称的含义见[版本](patches.md)。路径全部是小写，而且区分大小写：`/Latest/` 是不存在的。

## cdn

```text
https://cdn.communitydragon.org/latest/champion/103/square
```

cdn 会在 raw 上找到对应的文件再发给你，所以即使拳头移动了文件，链接也照样能用。全部链接见[短链接列表](../cdn.md)。

## explore

在浏览器里打开文件夹、按名称搜索、看图片、听音频、读 JSON。找到文件以后，把地址换成程序用的地址：英雄联盟的文件在 raw 上，路径相同，只是没有 `lol/`；其他游戏的文件在 static 上，路径完全相同。

| explore | 程序里使用 |
| --- | --- |
| `explore.communitydragon.org/cn/lol/latest/game/…` | `raw.communitydragon.org/latest/game/…` |
| `explore.communitydragon.org/cn/val/latest/shootergame/…` | `static.communitydragon.org/val/latest/shootergame/…` |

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

每个域名都有中文版，在路径前加 `/cn/` 即可，例如 [`https://raw.communitydragon.org/cn/latest/`](https://raw.communitydragon.org/cn/latest/)。页面是中文的，文件则完全相同，所以程序里用不用 `/cn/` 都可以。唯一的区别在 cdn：`https://cdn.communitydragon.org/cn/` 下的数据和语音默认是中文。

## 服务是不是挂了？

[uptime.communitydragon.org](https://uptime.communitydragon.org/) 会显示各项服务能否正常访问（页面为英文）。
