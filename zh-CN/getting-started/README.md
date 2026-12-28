---
title: 快速上手
description: 用 curl、JavaScript、Python 和 C# 发出第一个请求，并从英雄 id 找到对应的图片。
order: 10
---

# 快速上手

不需要密钥，不需要账号，也不需要安装专门的库。每个文件都有自己的地址，像访问网上其他文件一样下载就行。

## 第一个请求

下面的例子读取英雄列表，并输出英雄的数量。`zh_cn` 表示简体中文。

**curl**

```bash
curl https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champion-summary.json
```

**JavaScript**（浏览器，或 Node 18 及以上）

```js
const data = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/";

const response = await fetch(data + "zh_cn/v1/champion-summary.json");
if (!response.ok) throw new Error(`${response.status} ${response.url}`);
const summary = await response.json();
const champions = summary.filter((c) => c.id > 0 && c.id < 60000);

console.log(champions.length);
```

**Python**（先运行 `pip install requests`）

```python
import requests

DATA = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/"

response = requests.get(DATA + "zh_cn/v1/champion-summary.json", timeout=30)
response.raise_for_status()
champions = [c for c in response.json() if 0 < c["id"] < 60000]

print(len(champions))
```

**C#**（.NET 8 及以上）

```csharp
using System.Net.Http.Json;

const string Data = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/";

using var http = new HttpClient();
var summary = await http.GetFromJsonAsync<Champion[]>(Data + "zh_cn/v1/champion-summary.json");
var champions = summary!.Where(c => c.Id is > 0 and < 60000).ToArray();

Console.WriteLine(champions.Length);

record Champion(int Id, string Name, string Alias, string SquarePortraitPath, string[] Roles);
```

列表里除了真正的英雄，还有一些额外的条目，所以上面几段代码都按 id 过滤。[英雄](../league/champions.md#哪些条目是英雄)一页有详细说明。

## 从列表到图片

一个条目长这样：

```json
{
  "id": 103,
  "name": "九尾妖狐",
  "description": "阿狸",
  "alias": "Ahri",
  "contentId": "9bb28454-55ae-4cbe-9adb-c0fcd878680d",
  "squarePortraitPath": "/lol-game-data/assets/v1/champion-icons/103.png",
  "roles": ["mage", "assassin"]
}
```

> [!TIP]
> 中文数据里，`name` 是称号（九尾妖狐），`description` 才是英雄的名字（阿狸）。英文数据正好相反。

`squarePortraitPath` 是客户端内部的路径。要得到链接，先去掉 `/lol-game-data/assets/`，把剩下的部分改成小写，再在前面加上 `global/default/` 的地址。图片只放在 `default` 里，和语言无关：

```js
const toUrl = (path) => data + "default/" + path.toLowerCase().replace("/lol-game-data/assets/", "");

toUrl(champions[0].squarePortraitPath);
// https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/1.png
```

皮肤、装备、符文以及这些文件里的其他图片都适用同一条规则，详见[资源路径](asset-paths.md)。

如果你已经知道是哪个英雄，只想要图片，可以不读 JSON，直接用[短链接](../cdn.md)：

```html
<img src="https://cdn.communitydragon.org/latest/champion/ahri/square" alt="阿狸">
```

## 发布项目之前

- **选好版本**。`latest` 大约每两周变一次。什么时候该用、什么时候不该用，见[版本](patches.md)。
- **保存下载过的内容**。不要为每个访问者重复下载同一个文件，见[缓存与合理使用](caching.md)。
- **考虑字段缺失的情况**。拳头修改这些文件时不会提前通知。
- **加上法律声明**。拳头的[政策](https://www.riotgames.com/en/legal)要求每个玩家项目都写上。

## 接下来

- [各个域名的用途](hosts.md)
- [英雄联盟数据文件](../league/README.md)
- [其他游戏](../games/README.md)
- [语言](locales.md)
