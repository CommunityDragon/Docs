---
title: 符文大地传说
description: 符文大地传说的卡牌费用、属性和各语言文本，以及卡图、语音和视频。
order: 4
---

# 符文大地传说

> [!TIP]
> 卡牌、圣物、能力和英雄有整理好的小文件：[符文大地传说卡牌与英雄之路](runeterra-cards.md)，[宠物、牌桌、卡背、表情和头像](runeterra-collectibles.md)也有。宠物和牌桌还有 [3D 模型](runeterra-models.md)。这一页介绍的是游戏自己的文件。

在 [explore.communitydragon.cn/lor](https://explore.communitydragon.cn/lor/latest/) 浏览文件，在程序里从 `static.communitydragon.org/lor/latest/` 读取：

| 文件夹 | 内容 |
| --- | --- |
| [`gameplaydata/`](https://explore.communitydragon.cn/lor/latest/gameplaydata/) | 卡牌和它们的数值，以及全部文本 |
| [`assets/`](https://explore.communitydragon.cn/lor/latest/assets/) | 图片、3D 模型和游戏对象的设置 |
| [`audio/`](https://explore.communitydragon.cn/lor/latest/audio/) | 音乐、音效和 12 种语言的语音 |
| [`video/`](https://explore.communitydragon.cn/lor/latest/video/) | 升级动画，格式是浏览器无法播放的 `.bk2` |

## 文本

[`gameplaydata/localizedtext_zh_cn.json`](https://static.communitydragon.org/lor/latest/gameplaydata/localizedtext_zh_cn.json) 是一个只有键和文本的对象，一共有 16 种语言。卡牌的键里包含卡牌代码：

| 键 | 文本 |
| --- | --- |
| `card_01DE001_Name` | 先锋旗手 |
| `card_01DE001_Description` | `[Vocab:Allegiance]同袍[/]：给予所有友军+1\|+1。` |
| `card_01DE001_FlavorText` | 卡牌上的背景文字 |

`[Vocab:…]…[/]` 表示这个词在游戏里有解释。

## 卡牌

[`gameplaydata/gameplaydata.json`](https://static.communitydragon.org/lor/latest/gameplaydata/gameplaydata.json) 里有每张卡牌的费用、攻击力和生命值。文件有 93 MB；程序支持 gzip 时只需要传输 6.5 MB。不要在网页里读取它：请读取一次，取出需要的内容，以后使用自己的结果。

里面的类型名和字段名都是[哈希值](../hashes.md)（FNV-1a），例如 `8bcc4d7b` 代表 `ManaCost`。下面的代码读取所有卡牌：

```python
import gzip, json, urllib.request

BASE = "https://static.communitydragon.org/lor/latest/gameplaydata/"

def load(name):
    request = urllib.request.Request(BASE + name, headers={"Accept-Encoding": "gzip", "User-Agent": "my-card-tool"})
    with urllib.request.urlopen(request) as answer:
        body = answer.read()
        if answer.headers.get("Content-Encoding") == "gzip":
            body = gzip.decompress(body)
    return json.loads(body)

def fnv1a(name):
    value = 0x811C9DC5
    for byte in name.lower().encode():
        value = ((value ^ byte) * 0x01000193) & 0xFFFFFFFF
    return f"{value:08x}"

texts = load("localizedtext_zh_cn.json")
cards = {}
for entry in load("gameplaydata.json")["entries"]:
    if entry["typeHash"] != fnv1a("CardData"):
        continue
    fields = {field["nameHash"]: field["value"] for field in entry["fields"]}
    code = fields[fnv1a("CardCode")]
    cards[code] = {
        "name": texts.get(f"card_{code}_Name"),
        "cost": fields.get(fnv1a("ManaCost"), 0),
        "attack": fields.get(fnv1a("Attack"), 0),
        "health": fields.get(fnv1a("Health"), 0),
        "type": fields.get(fnv1a("Type")),
        "rarity": fields.get(fnv1a("Rarity")),
    }

print(cards["01DE001"])
# {'name': '先锋旗手', 'cost': 4, 'attack': 3, 'health': 3, 'type': None, 'rarity': 2}
```

- 值为 0 或等于默认值的字段会被省略，所以代码里用了 `get`。
- 单位没有 `Type`。3 是法术，7 是地标，10 是装备。
- 普通卡没有 `Rarity`。2 是稀有，3 是史诗，4 是英雄，5 表示无法收集。
- 列表里还有单人模式的卡牌和从未推出的卡牌。`01DE001` 这样的代码是普通卡牌；末尾带 `T1` 等的代码属于另一张卡牌，例如英雄的二级形态。

## 图片

| 图片 | 位置 |
| --- | --- |
| 卡图 | [`assets/assetlibrary/illustrations/assigned/`](https://explore.communitydragon.cn/lor/latest/assets/assetlibrary/illustrations/assigned/) |
| 玩家图标 | [`assets/assetlibrary/playericons/`](https://explore.communitydragon.cn/lor/latest/assets/assetlibrary/playericons/)，例如 [`icon_demacia.png`](https://static.communitydragon.org/lor/latest/assets/assetlibrary/playericons/regionalroadicons/icon_demacia.png) |
| 卡背 | [`assets/assetlibrary/cardbacks/`](https://explore.communitydragon.cn/lor/latest/assets/assetlibrary/cardbacks/) |

[整理好的卡牌文件](runeterra-cards.md#卡牌)里的 `picture` 就是卡图的路径。游戏本身没有从卡牌代码到卡图的固定规则。较新的文件名里带有代码，例如 [`angry_chicken_06ru028.png`](https://static.communitydragon.org/lor/latest/assets/assetlibrary/illustrations/assigned/angry_chicken_06ru028.png)。较旧的文件只有制作时的暂定名称。

如果游戏里两个对象的路径相同，其中一个文件名会带编号：`icon_demacia #89735.png`。写成链接时，空格写作 `%20`，`#` 写作 `%23`。

## 拳头自己的卡牌数据

拳头以 Data Dragon 的名义为开发者提供卡牌列表和卡图，例如[英文的第一个系列](https://dd.b.pvp.net/latest/set1/en_us/data/set1-en_us.json)。`dd.b.pvp.net` 本身没有页面，只有完整的文件地址才能访问。

## 声音

声音是用数字命名的 `.ogg` 文件。[`cdragon/sounds/` 里的列表](../sounds.md#符文大地传说)写明了每个文件是什么：哪张卡牌说的、什么时候说、对谁说。
