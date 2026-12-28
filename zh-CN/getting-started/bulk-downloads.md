---
title: 批量下载
description: 用一个请求找到某个版本的所有文件、比较两个版本，以及怎样有礼貌地下载大量文件。
order: 6
---

# 批量下载

一个版本大约有 900,000 个文件，分布在 74,000 个文件夹里。不要逐个文件夹去读，有一个文本文件列出了全部内容：

| `cdragon/` 里的文件 | 16.24 的行数 | 内容 |
| --- | --- | --- |
| [`files.exported.txt`](https://raw.communitydragon.org/latest/cdragon/files.exported.txt) | 755,573 | 这个版本的所有文件，61 MB，压缩后 6 MB |
| [`files.extra.txt`](https://raw.communitydragon.org/latest/cdragon/files.extra.txt) | 151,716 | 后来加入的文件：骨骼、动作、[特效](../league/effects.md)和 [3D 地图](../league/maps.md)。只有 `latest`、`pbe` 和 16.24 起的版本才有 |
| [`files.all.txt`](https://raw.communitydragon.org/latest/cdragon/files.all.txt) | 907,289 | 上面两份清单合在一起，74 MB，压缩后 7 MB。同样从 16.24 开始 |
| [`files.links.txt`](https://raw.communitydragon.org/latest/cdragon/files.links.txt) | 77,248 | 和上一个版本相比没有变化的文件和文件夹 |
| [`files.unknown.txt`](https://raw.communitydragon.org/latest/cdragon/files.unknown.txt) | 1,783 | 还没有人知道名称的文件的[哈希](../hashes.md) |

清单里的路径从版本文件夹内部开始写。`cdragon/` 自己的文件不在清单里。

[其他游戏](../games/README.md)的每个版本里也有同样的 `cdragon/files.exported.txt`。

## 查找文件

```bash
curl --compressed -o files-16.24.txt https://raw.communitydragon.org/16.24/cdragon/files.exported.txt

grep '\.webm$' files-16.24.txt                    # 所有视频
grep 'characters/ahri/.*splash_centered' files-16.24.txt
```

清单里全部是小写。

## 比较两个版本

清单按字节排序，所以可以用 `comm` 比较：

```bash
export LC_ALL=C
curl --compressed -o files-16.23.txt https://raw.communitydragon.org/16.23/cdragon/files.exported.txt

comm -13 files-16.23.txt files-16.24.txt > added.txt
comm -23 files-16.23.txt files-16.24.txt > removed.txt
```

16.23 和 16.24 相比，新增了 7,647 个路径，移除了 3,036 个。名称没变但内容变了的文件不会出现在这里：没有列在 `files.links.txt` 里的，就是变化过的。

## 下载一个文件夹

explore 可以把一个文件夹连同里面的所有内容打包成 zip。点击列表上方的**下载文件夹**，或者直接用地址：`/zip/`，接着是文件夹的路径，最后是 `.zip`。

```bash
curl -O https://explore.communitydragon.org/zip/lol/latest/game/assets/items/icons2d.zip
```

把 `.zip` 换成 `.json`，可以先看看有多大：`{"bytes":13984091,"files":836,"name":"icons2d.zip"}`。所有游戏都可以用，上限是 10,000 个文件或 2 GB。更大的文件夹会返回状态码 413，请逐个下载里面的子文件夹。

## 下载大量文件

```python
import pathlib
import time
from urllib.parse import quote

import requests

PATCH = "16.24"  # 用数字版本，保证所有文件来自同一个版本
BASE = f"https://raw.communitydragon.org/{PATCH}/"
FOLDER = "plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/"

session = requests.Session()
session.headers["User-Agent"] = "my-project (https://example.com)"

listing = session.get(BASE + "cdragon/files.exported.txt", timeout=60)
listing.raise_for_status()
paths = [line for line in listing.text.splitlines() if line.startswith(FOLDER)]

for path in paths:
    target = pathlib.Path("icons") / pathlib.PurePosixPath(path).name
    if target.exists():
        continue  # 这样可以中断后继续
    response = session.get(BASE + quote(path), timeout=30)
    response.raise_for_status()
    target.parent.mkdir(exist_ok=True)
    target.write_bytes(response.content)
    time.sleep(0.2)
```

- 一次下载一个文件，中间稍微停一下就够了。不要同时开几十个连接。
- 已经有的文件就跳过。
- `quote` 会处理[特殊字符](asset-paths.md#特殊字符)。
- 想要整个版本（几十万个文件），请先在 [KOOK](https://kook.vip/q4dute) 上问一下。往往有更好的办法，比如用 [CDTB](../tools.md) 解包你自己电脑上的游戏文件。
