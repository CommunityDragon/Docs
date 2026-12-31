---
title: 语言
description: 每种语言的文件在哪里，中文和英文的代码是什么，哪些文件没有翻译。
order: 4
---

# 语言

语言写在地址里。不同文件的写法不一样：

| 文件 | 英文 | 简体中文 | 例子 |
| --- | --- | --- | --- |
| 客户端数据（`v1/*.json`） | `default` | `zh_cn` | [`…/global/zh_cn/v1/items.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/items.json) |
| 我们整理的 `cdragon/` 文件：`champions`、`items`、`skins`、`tft` 等 | `en_us` | `zh_cn` | [`cdragon/items/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/items/zh_cn.json) |
| 游戏的[文本](../league/tooltips.md#文本表) | `en_us` | `zh_cn` | [`cdragon/texts/lol/zh_cn.json`](https://raw.communitydragon.org/latest/cdragon/texts/lol/zh_cn.json) |
| cdn | 不写 | `?lang=zh_cn` | [`…/champion/103/data?lang=zh_cn`](https://cdn.communitydragon.org/latest/champion/103/data?lang=zh_cn) |
| 云顶之弈客户端、无畏契约 | `en-us` | `zh-cn` | `shootergame/content/localization/game/zh-cn/game.json` |
| 2XKO | `en-us` | 没有，只有 `zh-tw`（我们整理的文件有 `zh_cn`） | `lion/content/localization/game/zh-tw/game.json` |
| 符文大地传说 | `en_us` | `zh_cn` | `gameplaydata/localizedtext_zh_cn.json` |

客户端数据里，美式英语叫 **`default`**，没有 `global/en_us` 这个文件夹。我们整理的文件里，英文叫 **`en_us`**，`cdragon/items/default.json` 会返回 404。

## 英雄联盟的语言

| 代码 | 语言 | 代码 | 语言 |
| --- | --- | --- | --- |
| `zh_cn` | 简体中文 | `zh_tw`、`zh_my` | 繁体中文、中文（马来西亚） |
| `default` | 英语（美国） | `it_it` | 意大利语 |
| `en_au`、`en_gb`、`en_ph`、`en_sg` | 英语 | `ja_jp` | 日语 |
| `ar_ae` | 阿拉伯语 | `ko_kr` | 韩语 |
| `cs_cz` | 捷克语 | `pl_pl` | 波兰语 |
| `de_de` | 德语 | `pt_br` | 葡萄牙语（巴西） |
| `el_gr` | 希腊语 | `ro_ro` | 罗马尼亚语 |
| `es_ar`、`es_es`、`es_mx` | 西班牙语 | `ru_ru` | 俄语 |
| `fr_fr` | 法语 | `th_th` | 泰语 |
| `hu_hu` | 匈牙利语 | `tr_tr` | 土耳其语 |
| `id_id` | 印度尼西亚语 | `vi_vn` | 越南语 |

不是每个版本都有全部语言。印度尼西亚语从 15.5 开始；越南语在 12.17 之前叫 `vn_vn`；阿拉伯语在 10.2 到 13.19 之间缺失。

## 哪些内容有翻译

| | |
| --- | --- |
| `v1/` 里的 JSON 文件 | 每种语言的文件和 id 都一样 |
| 图片 | 只在 `global/default/` 里。不管显示什么语言，图片都从这里取。唯一的例外是[国服皮肤的标志](../league/skins.md#国服的稀有度) |
| 选英雄时的语音 | `default` 和另外 18 种语言，包括 `zh_cn`。`en_au`、`en_gb`、`en_ph`、`en_sg`、`id_id`、`th_th`、`vi_vn`、`zh_my`、`zh_tw` 没有 |

所以同一个页面可以从 `global/zh_cn/` 读文本，从 `global/default/` 取图片：

```js
const DATA = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/";
const items = await (await fetch(DATA + "zh_cn/v1/items.json")).json();

const deathcap = items.find((item) => item.id === 3089);
const name = deathcap.name; // "灭世者的死亡之帽"
const icon = DATA + "default/" + deathcap.iconPath.toLowerCase().replace("/lol-game-data/assets/", "");
```

> [!IMPORTANT]
> 在客户端 `v1/` 的简体中文数据（`zh_cn`）里，英雄的 `name` 是称号，`title` 或 `description` 才是名字。以阿狸为例，`name` 是“九尾妖狐”，`title` 是“阿狸”。繁体中文（`zh_tw`、`zh_my`）和其他语言一样，`name` 就是名字“阿璃”。[我们整理的文件](../league/ability-numbers.md)里，`name` 始终是名字。

`global` 旁边的 `kr`、`tw`、`euw` 等文件夹是地区，不是语言，里面只有少量在该地区不同的图片。
