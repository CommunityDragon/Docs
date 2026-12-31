---
title: 缓存与合理使用
description: 文件会缓存多久、怎样判断文件有没有变，以及我们对使用者的请求。
order: 5
---

# 缓存与合理使用

这里没有账号，也没有按用户计算的限额。能一直这样，前提是大家都只下载一次，然后自己保存。

## 我们的请求

- **保存下载过的内容**。在服务器启动时，或者新版本出来时读取数据，不要每来一个访问者就读一次。
- **同时只发少量请求**，长循环里要有停顿。要下载整个文件夹，请先看[批量下载](bulk-downloads.md)。
- **说明你是谁**。在 `User-Agent` 里写上项目名称和联系方式。出问题时，我们可以联系你，而不是直接封禁。
- **出错时放慢速度**。收到 429 或 5xx 之后，等一会儿再试，并且每次等得更久一些。
- **不要反复请求 404 的文件**。同一个版本里，它不会再出现。

在网站或机器人里直接引用图片完全没有问题，本来就是给大家这样用的。

## 文件会缓存多久

浏览器和 Cloudflare 保留副本的时间：

| 地址 | 时间 |
| --- | --- |
| raw，带数字的版本 | 1 年 |
| raw，带数字的版本里的 `cdragon/` 和文件夹页面 | 1 小时 |
| raw，`latest` | 1 小时 |
| raw，`pbe` | 不缓存 |
| cdn，`latest` 和 `pbe` | 1 小时 |
| cdn，最新的数字版本 | 1 天 |
| cdn，更早的版本 | 图片和声音 30 天，数据和 3D 模型 1 天 |

所以能用数字版本时就用数字版本，这样访问者每张图片只需要加载一次。

下一个版本发布之后，数字版本里拳头的文件就不会再变，[在那之前也很少变](patches.md#带数字的文件夹会变吗)。`cdragon/` 文件夹里的文件是我们制作的，版本过去很久之后也可能会增加字段或修正错误。

## 文件有没有变？

文件带有 `ETag`。把它发回来，如果你手上的已经是最新的，就会得到不带内容的 `304 Not Modified`：

```python
import requests

url = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/items.json"
first = requests.get(url, timeout=30)
again = requests.get(url, headers={"If-None-Match": first.headers["ETag"]}, timeout=30)
print(again.status_code)  # 304
```

图片没有 `ETag`，但有 `Last-Modified`：用 `If-Modified-Since` 把它发回来，效果相同。下载中断后可以用 `Range` 继续：每个文件的大小就是[文件夹列表](hosts.md#用-json-获取文件夹内容)里写的大小。

如果想知道整个版本有没有变，只看一个小文件更简单：[`latest/content-metadata.json`](https://raw.communitydragon.org/latest/content-metadata.json) 里有版本号。它没变，拳头的文件就都没变。`cdragon/` 里我们自己的文件，请用 `ETag` 来判断。

## 减少下载量

- JSON 文件会压缩后传输：用 Brotli 大约只有原来的十分之一，用 gzip 大约六分之一。云顶之弈的 `cdragon/tft/en_us.json` 有 12 MB，实际只需下载 0.8 MB。浏览器和 Node 的 `fetch` 会自动请求这两种压缩；Python 的 `requests` 会自动请求 gzip，执行 `pip install brotli` 之后也会请求 Brotli；curl 需要加上 `--compressed`；C# 需要在 `HttpClientHandler` 上设置 `AutomaticDecompression = DecompressionMethods.All`。
- 图片、音频和视频支持 `Range` 请求。JSON 和文本文件总是返回完整内容。

## 版权

这些文件属于拳头游戏。玩家项目可以用它们做什么、必须写上哪段法律声明，请看拳头的 [Legal Jibber Jabber](https://www.riotgames.com/en/legal)。超出这个范围的使用，CommunityDragon 无权授权。
