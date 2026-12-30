---
title: 资源路径
description: 一行代码，把 JSON 里的路径变成能打开的链接。
order: 3
---

# 资源路径

这些文件里到处都是 `/lol-game-data/assets/ASSETS/Characters/Ahri/…` 这样的路径。在前面加上 `https://raw.communitydragon.org/latest/`，路径本身不用改，就能得到图片：

| 文件里的路径 | 链接 |
| --- | --- |
| `/lol-game-data/assets/ASSETS/Characters/Aatrox/Skins/Base/AatroxLoadscreen.jpg` | [`…/latest/lol-game-data/assets/ASSETS/Characters/Aatrox/Skins/Base/AatroxLoadscreen.jpg`](https://raw.communitydragon.org/latest/lol-game-data/assets/ASSETS/Characters/Aatrox/Skins/Base/AatroxLoadscreen.jpg) |
| `ASSETS/Characters/Aatrox/HUD/Icons2D/Aatrox_Q.dds` | [`…/latest/ASSETS/Characters/Aatrox/HUD/Icons2D/Aatrox_Q.dds`](https://raw.communitydragon.org/latest/ASSETS/Characters/Aatrox/HUD/Icons2D/Aatrox_Q.dds)，得到的是 `.png` |

```js
const assetUrl = (path, patch = "latest") =>
  `https://raw.communitydragon.org/${patch}/${path.replace(/^\//, "").split("/").map(encodeURIComponent).join("/")}`;
```

这个方法在 raw 上对每个版本都有效。raw 会查出文件的实际位置，并在响应头 `Content-Location` 里给出文件自己的地址。

## 整理好的文件里的路径

CommunityDragon 自己生成的文件，例如 [`cdragon/champions`](../league/ability-numbers.md) 和[云顶之弈的列表](../games/tft-numbers.md)，里面写的就是文件的实际地址，不需要再改。只有前面要加的部分因游戏而不同：

| 文件 | 路径前面加上 |
| --- | --- |
| 英雄联盟，以及第 17 赛季及以前的云顶之弈 | `https://raw.communitydragon.org/latest/`，也可以把 `latest` 换成版本号 |
| 第 18 赛季起的云顶之弈 | `https://static.communitydragon.org/tft/latest/`，也可以换成[版本号](../games/README.md#版本) |
| 无畏契约、2XKO、符文大地传说 | `https://static.communitydragon.org/val/latest/`，另外两个游戏把 `val` 换成 `2xko` 或 `lor` |

云顶之弈的大文件 `cdragon/tft/{language}.json` 里两种路径都有：以 `tft/` 开头的和上面一样，以 `assets/` 开头的请用[规则二](#规则二游戏文件)。

## 文件自己的地址

在 explore 和 cdn 上、在下载清单里，或者要加载成千上万个文件时，请使用文件的实际地址。路径分两种，每种对应一条规则。

| 路径的样子 | 来自 | 规则 |
| --- | --- | --- |
| 以 `/lol-game-data/assets/` 开头 | `v1/*.json`，即客户端数据 | [规则一](#规则一客户端数据) |
| 以 `ASSETS/` 或 `assets/` 开头 | `.bin.json` 文件、`cdragon/tft`、`cdragon/arena` | [规则二](#规则二游戏文件) |

## 规则一：客户端数据

1. 去掉 `/lol-game-data/assets/`，后面如果还有 `ASSETS/`，要保留。
2. 剩下的部分改成小写。
3. 在前面加上 `https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/`。

| | |
| --- | --- |
| 路径 | `/lol-game-data/assets/ASSETS/Characters/Aatrox/Skins/Base/AatroxLoadscreen.jpg` |
| 链接 | [`…/global/default/assets/characters/aatrox/skins/base/aatroxloadscreen.jpg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/aatrox/skins/base/aatroxloadscreen.jpg) |

即使 JSON 来自 `zh_cn` 或其他语言，这里也要用 `global/default/`，因为图片只放在那里。唯一的例外是 `v1/emblem-images/`，它在 `global/zh_cn/` 里。

## 规则二：游戏文件

1. 把路径改成小写。
2. 如果以 `.tex`、`.dds` 或 `.tga` 结尾，改成 `.png`。这些图片我们已经转换过了。
3. 在前面加上 `https://raw.communitydragon.org/latest/game/`。

| | |
| --- | --- |
| 路径 | `ASSETS/Characters/Aatrox/HUD/Icons2D/Aatrox_Q.dds` |
| 链接 | [`…/latest/game/assets/characters/aatrox/hud/icons2d/aatrox_q.png`](https://raw.communitydragon.org/latest/game/assets/characters/aatrox/hud/icons2d/aatrox_q.png) |

## 用代码实现

下面的代码直接算出实际地址，不需要先问 raw。

```js
function assetUrl(path, patch = "latest") {
  const client = /^\/?lol-game-data\/assets\//i;
  const folder = client.test(path) ? "plugins/rcp-be-lol-game-data/global/default/" : "game/";
  const file = path
    .replace(client, "")
    .toLowerCase()
    .replace(/\.(tex|dds|tga)$/, ".png")
    .split("/").map(encodeURIComponent).join("/");
  return `https://raw.communitydragon.org/${patch}/${folder}${file}`;
}
```

```python
import re
from urllib.parse import quote

def asset_url(path, patch="latest"):
    client = re.compile(r"^/?lol-game-data/assets/", re.I)
    folder = "plugins/rcp-be-lol-game-data/global/default/" if client.match(path) else "game/"
    file = re.sub(r"\.(tex|dds|tga)$", ".png", client.sub("", path).lower())
    return f"https://raw.communitydragon.org/{patch}/{folder}{quote(file)}"
```

```csharp
using System.Text.RegularExpressions;

static string AssetUrl(string path, string patch = "latest")
{
    const string Client = "^/?lol-game-data/assets/";
    var isClient = Regex.IsMatch(path, Client, RegexOptions.IgnoreCase);
    var folder = isClient ? "plugins/rcp-be-lol-game-data/global/default/" : "game/";
    var file = Regex.Replace(path, Client, "", RegexOptions.IgnoreCase).ToLowerInvariant();
    file = Regex.Replace(file, @"\.(tex|dds|tga)$", ".png");
    var encoded = string.Join("/", file.Split('/').Select(Uri.EscapeDataString));
    return $"https://raw.communitydragon.org/{patch}/{folder}{encoded}";
}
```

## 特殊字符

少数文件名里有在链接中另有含义的字符。上面的代码已经处理好了。

| 字符 | 写成 | 出现在哪里 |
| --- | --- | --- |
| 空格 | `%20` | [`rumble_junkyard%20titan2.png`](https://raw.communitydragon.org/latest/game/data/spells/icons2d/rumble_junkyard%20titan2.png)，在符文大地传说里非常多 |
| `#` | `%23` | 符文大地传说 |
| `+` | `%2B` | 云顶之弈客户端文件 |

只编码一次。如果链接里出现 `%2520`，说明编码了两次。

## 还是 404？

- **有大写字母**。这里所有路径都是小写。[写错时 raw 往往也能找到文件](hosts.md#raw)，但 cdn、explore 和 static 不行。
- **路径是空的**。有些条目只有 `/lol-game-data/assets/` 或 `""`，表示没有图片。
- **找错了地方**。有些图片只在客户端数据里（比如原画），有些只在游戏文件里。路径来自哪种文件，就用哪条规则。
- **版本不对**。JSON 和图片要取自同一个版本文件夹。
- **文件被移动了**。拳头会移动文件。请从 JSON 里读取路径，或者用[短链接](../cdn.md)，不要照旧教程拼接地址。
