---
title: cdn 短链接
description: cdn.communitydragon.org 的全部链接：英雄、装备、符文、召唤师技能、图标、荣誉和云顶之弈。
order: 20
---

# cdn 短链接

`cdn.communitydragon.org` 让你用 id 或名称直接得到英雄联盟的图片、音频或数据。不需要先读 JSON，而且拳头移动文件之后链接也不会变。

```html
<img src="https://cdn.communitydragon.org/latest/champion/ahri/square" alt="阿狸">
<img src="https://cdn.communitydragon.org/latest/item/3089" alt="灭世者的死亡之帽">
```

每个链接都以版本开头，下面的表格里省略了这一部分：

```text
https://cdn.communitydragon.org/{patch}/{link}
```

| `{patch}` | |
| --- | --- |
| `latest` | 最新的正式服版本 |
| `16.24` | 某一个版本。也可以写成 Data Dragon 的 `16.24.1`，第三个数字会被忽略 |
| `pbe` | 测试服 |

## 英雄

`{champion}` 可以是 id、别名或英文名，不区分大小写：`62`、`MonkeyKing` 和 `wukong` 都是孙悟空。

| 链接 | 内容 |
| --- | --- |
| [`champion/{champion}/square`](https://cdn.communitydragon.org/latest/champion/ahri/square) | 方形头像，PNG |
| [`champion/{champion}/splash-art`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art) | 原画，JPG |
| [`champion/{champion}/splash-art/centered`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art/centered) | 英雄居中的原画，JPG |
| [`champion/{champion}/tile`](https://cdn.communitydragon.org/latest/champion/ahri/tile) | 从原画裁出的方图，JPG |
| [`champion/{champion}/portrait`](https://cdn.communitydragon.org/latest/champion/ahri/portrait) | 载入界面的竖图，JPG 或 PNG |
| [`champion/{champion}/ability-icon/q`](https://cdn.communitydragon.org/latest/champion/ahri/ability-icon/q) | 技能图标，PNG：`q`、`w`、`e`、`r`、`p` 或 `passive` |
| [`champion/{champion}/data`](https://cdn.communitydragon.org/latest/champion/ahri/data?lang=zh_cn) | 该英雄的 [JSON 文件](league/champions.md) |
| [`champion/generic/square`](https://cdn.communitydragon.org/latest/champion/generic/square) | “没有英雄”的占位图 |
| [`champions`](https://cdn.communitydragon.org/latest/champions) | 所有英雄和皮肤的列表，JSON |

### 皮肤

在 `splash-art`、`splash-art/centered`、`tile` 或 `portrait` 后面加上 `/skin/{number}`：

- [`champion/ahri/splash-art/skin/1`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art/skin/1)
- [`champion/ahri/portrait/skin/1`](https://cdn.communitydragon.org/latest/champion/ahri/portrait/skin/1)

编号在每个英雄内部计算，`0` 是默认皮肤。它就是[皮肤 id](league/skins.md) 的最后三位：`103001` 是英雄 `103` 的皮肤 `1`。

### 选英雄时的声音

| 链接 | 内容 |
| --- | --- |
| [`champion/{champion}/champ-select/sounds/choose`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/choose?lang=zh_cn) | 选用时的语音，OGG |
| [`champion/{champion}/champ-select/sounds/ban`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/ban?lang=zh_cn) | 禁用时的语音，OGG |
| [`champion/{champion}/champ-select/sounds/sfx`](https://cdn.communitydragon.org/latest/champion/ahri/champ-select/sounds/sfx) | 选用时的音效，OGG |

## 装备

| 链接 | 内容 |
| --- | --- |
| [`item/{item}`](https://cdn.communitydragon.org/latest/item/3089) | 图标，PNG |
| [`item/{item}/data`](https://cdn.communitydragon.org/latest/item/3089/data?lang=zh_cn) | [`items.json`](league/items.md) 里对应的条目 |
| [`items`](https://cdn.communitydragon.org/latest/items?lang=zh_cn) | 完整列表 |

`{item}` 是 id 或英文名：`3089` 或 `rabadons-deathcap`。同名的装备有好几件，每种模式各有一件。用名称查询时得到的是 id 最小的那件，所以知道 id 时请用 id。

## 符文

| 链接 | 内容 |
| --- | --- |
| [`perk/{rune}`](https://cdn.communitydragon.org/latest/perk/8112) | 符文图标，PNG |
| [`perk/{rune}/data`](https://cdn.communitydragon.org/latest/perk/8112/data?lang=zh_cn) | [`perks.json`](league/runes.md) 里对应的条目 |
| [`perks`](https://cdn.communitydragon.org/latest/perks?lang=zh_cn) | 完整列表 |
| [`perk-style/{tree}`](https://cdn.communitydragon.org/latest/perk-style/8100) | 符文系图标，PNG |
| [`perk-style/{tree}/data`](https://cdn.communitydragon.org/latest/perk-style/8100/data?lang=zh_cn) | [`perkstyles.json`](league/runes.md#perkstylesjson) 里对应的条目 |
| [`perk-styles`](https://cdn.communitydragon.org/latest/perk-styles?lang=zh_cn) | 所有符文系 |
| [`stat-mod/{shard}`](https://cdn.communitydragon.org/latest/stat-mod/5008) | 属性碎片图标，PNG |
| [`stat-mod/{shard}/data`](https://cdn.communitydragon.org/latest/stat-mod/5008/data?lang=zh_cn) | 属性碎片的条目 |

这里也可以用英文名：`perk/electrocute`、`perk-style/domination`、`stat-mod/adaptive-force`。`perk` 也可以写成 `rune`，`perk-style` 也可以写成 `rune-path` 或 `rune-style`，`stat-mod` 也可以写成 `stat-shard`。

## 召唤师技能

| 链接 | 内容 |
| --- | --- |
| [`summoner-spell/{spell}`](https://cdn.communitydragon.org/latest/summoner-spell/flash) | 图标，PNG |
| [`summoner-spell/{spell}/data`](https://cdn.communitydragon.org/latest/summoner-spell/flash/data?lang=zh_cn) | [`summoner-spells.json`](league/summoner-spells.md) 里对应的条目 |
| [`summoner-spells`](https://cdn.communitydragon.org/latest/summoner-spells?lang=zh_cn) | 完整列表 |

`{spell}` 是 id 或英文名：`4` 或 `flash`。

## 图标、守卫和荣誉

| 链接 | 内容 |
| --- | --- |
| [`profile-icon/{id}`](https://cdn.communitydragon.org/latest/profile-icon/588) | 召唤师图标，JPG |
| [`ward/{id}`](https://cdn.communitydragon.org/latest/ward/1) | 守卫皮肤，PNG |
| [`ward/{id}/shadow`](https://cdn.communitydragon.org/latest/ward/1/shadow) | 守卫的影子，PNG |
| [`honor/emblem/{honor}`](https://cdn.communitydragon.org/latest/honor/emblem/3) | 荣誉徽章，PNG。`{honor}` 是 0 到 5 |
| [`honor/emblem/{honor}/level/{level}`](https://cdn.communitydragon.org/latest/honor/emblem/3/level/2) | 某个进度的徽章。`{level}` 是 0 到 3，荣誉 2 到 4 级才有 |
| [`honor/emblem/{honor}/locked`](https://cdn.communitydragon.org/latest/honor/emblem/1/locked) | 未解锁的徽章 |
| [`honor/emblem/generic`](https://cdn.communitydragon.org/latest/honor/emblem/generic) | 占位图 |

不带 `emblem` 的旧链接（例如 `honor/3`）仍然可用。

## 云顶之弈

| 链接 | 内容 |
| --- | --- |
| [`tft/champion/{apiName}`](https://cdn.communitydragon.org/latest/tft/champion/TFT16_Ahri) | 弈子图标，PNG |
| [`tft/trait/{apiName}`](https://cdn.communitydragon.org/latest/tft/trait/TFT16_Sorcerer) | 羁绊图标，PNG |
| [`tft/item/{apiName}`](https://cdn.communitydragon.org/latest/tft/item/TFT_Item_InfinityEdge) | 装备或强化符文的图标，PNG |

`{apiName}` 是 Riot API 在云顶之弈里使用的名称，例如 `TFT16_Ahri`，见[云顶之弈](games/tft.md)。

## 选项

- **语言**。数据和语音可以加 `?lang=zh_cn`，默认是英文。语言写错会得到 400，并列出可用的语言。图片不分语言。
- **中文版**。在 `https://cdn.communitydragon.org/cn/` 下，数据和语音不加 `?lang=` 也是中文，链接里还可以直接写中文名：[`/cn/latest/champion/齐天大圣/square`](https://cdn.communitydragon.org/cn/latest/champion/%E9%BD%90%E5%A4%A9%E5%A4%A7%E5%9C%A3/square)。
- **文件扩展名**。有些程序要求链接带扩展名，可以加上正确的那个：[`item/3089.png`](https://cdn.communitydragon.org/latest/item/3089.png)。
- **跨域访问**。任何网站的脚本都可以读取返回的内容（CORS）。

## 错误

| 状态码 | 含义 |
| --- | --- |
| 400 | 语言不存在 |
| 404 | 没有这个英雄、装备、文件或版本，返回内容会说明是哪一个 |
| 503 | 暂时连不上我们的数据源。请等待 `Retry-After` 给出的秒数 |

```json
{ "statusCode": 404, "error": "Not Found", "message": "No item '99999' in patch latest" }
```

## 给程序使用

- [`/endpoints`](https://cdn.communitydragon.org/endpoints) 用 JSON 列出所有链接，[`/endpoints/categorized`](https://cdn.communitydragon.org/endpoints/categorized) 还带有名称和分组。
- [`/patches`](https://cdn.communitydragon.org/patches) 是拳头从第 7 赛季起的版本列表。新版本可能已经在列表里，但文件还没有准备好。

根据版本不同，副本会保留[一小时到 30 天](getting-started/caching.md#文件会缓存多久)。

## 用 cdn 还是 raw？

知道 id、只想要一张图片时，用 cdn。反正要读 JSON 时，用 [raw](getting-started/hosts.md#raw)：路径就在 JSON 里，而且文件多得多。
