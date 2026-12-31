---
title: 皮肤和炫彩
description: 皮肤 id、原画、炫彩、稀有度、皮肤系列和宇宙。
order: 3
---

# 皮肤和炫彩

[`cdragon/skins/zh_cn.json`](collection.md#皮肤) 把所有皮肤整理在一个文件里：在路径前面加上 `https://raw.communitydragon.org/latest/`，就能得到图片。只想查看某个皮肤，请打开 explore 上的[皮肤](https://explore.communitydragon.cn/lol/latest/?view=skins)。

| 拳头的文件里 | 整理好的文件里 |
| --- | --- |
| `loadScreenPath` | `loading` |
| `splashPath`、`uncenteredSplashPath` | `centered`、`splash` |
| `tilePath` | `tile` |
| `rarity`：`kEpic` | `rarity`：`epic` |
| `skinLines`，名称在 `skinlines.json` 里 | `lines`，名称在 [`cdragon/lines`](collection.md#皮肤系列) 里 |
| 炫彩的 `chromaPath` | `chromas` 里的 `picture`。只有 id 时用 cdn：[`chroma/266004`](https://cdn.communitydragon.org/latest/chroma/266004) |
| 炫彩属于哪款皮肤 | `skins.find((skin) => skin.chromas.some((chroma) => chroma.id === 266004))` |
| 上线版本：没有 | `since`：K/DA 阿狸是 `"8.21"` |
| 新的回城、语音或音效：大多数皮肤没有写明 | `own`，以及[具体是哪些文件](collection.md#皮肤的专属内容) |

下面介绍拳头自己的文件。皮肤数据在两个地方，字段相同：

- [`v1/champions/{id}.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champions/266.json) 的 `skins` 里，只有一个英雄的皮肤（文件小）；
- [`v1/skins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/skins.json)，包含所有英雄的皮肤（几 MB）。这个文件是以皮肤 id 为键的对象，不是列表。

## id 的规则

```text
皮肤 id = 英雄 id × 1000 + 编号      266002 = 亚托克斯（266），编号 2
```

编号 0 是默认皮肤。炫彩和皮肤共用一套编号：`266004` 是 `266002` 的炫彩。所以一个英雄的皮肤编号中间会有空缺。不要从 0 开始往上数，请从文件里读取 id。

```js
// 查找任意皮肤或炫彩的 id，只需要读一个小文件
async function findSkin(id) {
  const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/";
  const champion = await (await fetch(`${base}champions/${Math.floor(id / 1000)}.json`)).json();
  for (const skin of champion.skins) {
    if (skin.id === id) return skin;
    const chroma = (skin.chromas ?? []).find((c) => c.id === id);
    if (chroma) return { ...chroma, parent: skin.id };
  }
}
```

`skins.json` 里还有八位数的条目，例如 `60001301`，属于“经典召唤师峡谷”模式。只要普通皮肤的话，保留小于 1,000,000 的 id。

## 皮肤的字段

<!-- check v1/skins.json {} -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 见上文 |
| `name` | string | 有翻译 |
| `contentId` | string | 拳头的内部 id |
| `isBase` | boolean | 编号 0 时为 `true` |
| `isLegacy` | boolean | 是否已绝版（Legacy） |
| `rarity` | string | `kEpic` 等，见[稀有度](#稀有度) |
| `description` | string, null | 皮肤的简短介绍 |
| `featuresText` | string, null | 特效列表，带 HTML 标签 |
| `skinLines` | object[], null | 所属皮肤系列，形如 `[{ "id": 35 }]`。默认皮肤为 `null` |
| `chromas` | object[], optional | 没有炫彩的皮肤没有这个字段 |
| `skinClassification`, `skinType` | string | 内部标签，基本都一样 |
| `questSkinInfo` | object, optional | 少数会分阶段变化的皮肤的各个阶段 |
| `skinAugments` | object, optional | 少数皮肤的边框 |
| `skinFeaturePreviewData` | object[], optional | 少数皮肤的特殊技能图片和视频 |
| `regionRarityId` | number | 国服的稀有度，见[国服的稀有度](#国服的稀有度) |
| `rarityGemPath` | string, null | 国服稀有度的宝石图标 |
| `emblems` | object[], null | 国服皮肤的标志 |

类型一栏里，`optional` 表示这个字段不一定存在，`null` 表示值可能为空。

### 图片和视频

除了 `previewVideoUrl`，下面这些都是[资源路径](../getting-started/asset-paths.md)。

<!-- check v1/skins.json {} -->

| 字段 | 类型 | 得到什么 |
| --- | --- | --- |
| `splashPath` | string | 英雄居中的原画 |
| `uncenteredSplashPath` | string | 完整原画 |
| `tilePath` | string | 方形裁切图 |
| `loadScreenPath` | string | 载入界面的竖图 |
| `loadScreenVintagePath` | string, optional | 带边框的旧版载入图 |
| `chromaPath` | string, null, optional | 炫彩选择界面里皮肤本身的图片 |
| `splashVideoPath`, `collectionSplashVideoPath` | string, null | 动态原画，少数皮肤才有 |
| `collectionCardHoverVideoPath` | string, null | 动态卡片，少数皮肤才有 |
| `previewVideoUrl` | string, null | 完整的 YouTube 链接，不需要转换。中国大陆无法直接观看 |

[![霸天剑魔 亚托克斯](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/aatrox/skins/skin02/images/aatrox_splash_tile_2.jpg)](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/aatrox/skins/skin02/images/aatrox_splash_centered_2.jpg)

请从文件里读取路径，不要根据编号拼接。有些皮肤的图片放在另一个皮肤的文件夹里。

## 炫彩

炫彩只存在于所属皮肤的 `chromas[]` 里。

<!-- check v1/skins.json {}.chromas[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 和皮肤一起编号，见上文 |
| `name` | string | 完整名称，例如“霸天剑魔 亚托克斯 暗色死神”。有翻译 |
| `colors` | string[] | 色块的两个十六进制颜色，经常是相同的 |
| `chromaPath` | string | 图片的[资源路径](../getting-started/asset-paths.md) |
| `tilePath` | string | 同一张图片 |
| `description` | string | 获得方式 |
| `descriptions`, `rarities` | object[] | 按地区列出的同类信息，`riot` 是通用条目 |
| `contentId`, `relatedPrimeContentId`, `skinClassification` | string | 内部使用 |
| `skinAugments` | object, optional | 少数炫彩的边框 |

> [!WARNING]
> 16.22 及以前，大多数炫彩图片在 `v1/champion-chroma-images/{champion}/{chroma}.png`。从 16.23 开始，它们移到了各个皮肤的文件夹里，旧位置只剩 59 张。旧地址仍然能得到图片，因为 raw 会[查找被移动的文件](../getting-started/hosts.md#raw)，但新代码请读取 `chromaPath`。

## 稀有度

`rarity` 有下面这些值。文件里没有对应的图标路径，地址要自己拼：去掉开头的 `k`，改成小写。国服另有一套稀有度，见[下文](#国服的稀有度)。

| `rarity` | 16.24 的皮肤数 | 宝石图标 |
| --- | --- | --- |
| `kNoRarity` | 836 | 无 |
| `kRare` | 19 | 无 |
| `kEpic` | 941 | [`epic.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/epic.png) |
| `kLegendary` | 157 | [`legendary.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/legendary.png) |
| `kUltimate` | 7 | [`ultimate.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/ultimate.png) |
| `kMythic` | 176 | [`mythic.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/mythic.png) |
| `kExalted` | 5 | [`exalted.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/exalted.png) |
| `kTranscendent` | 3 | [`transcendent.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/transcendent.png) |

文件里没有价格。

### 国服的稀有度

国服里很多皮肤的稀有度和其他地区不同。这些信息只在 `zh_cn` 的文件里：1,009 个皮肤有 `regionRarityId`、`rarityGemPath` 和 `emblems`，部分皮肤的 `rarity` 和 `isLegacy` 也和英文文件不同。

| `regionRarityId` | 客户端里的名称 | 16.24 的皮肤数 | 宝石图标 |
| --- | --- | --- | --- |
| 1 | 典藏 | 6 | [`1_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/1_large.png) |
| 2 | 勇士 | 5 | [`2_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/2_large.png) |
| 3 | 王者 | 7 | [`3_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/3_large.png) |
| 4 | 史诗 | 215 | [`4_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/4_large.png) |
| 5 | 传说 | 145 | [`5_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/5_large.png) |
| 7 | 限定版 | 433 | [`7_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/7_large.png) |
| 8 | 神话 | 183 | [`8_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/8_large.png) |
| 9 | 终极 | 7 | [`9_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/9_large.png) |
| 10 | 圣堂级 | 5 | [`10_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/10_large.png) |
| 11 | 卓越 | 3 | [`11_large.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/rarity-gem-icons/11_large.png) |

没有国服稀有度的皮肤，`regionRarityId` 是 0。`rarityGemPath` 就是上面宝石图标的[资源路径](../getting-started/asset-paths.md)。

`emblems` 里的条目有 `name`（例如 `Limited`）和图片路径 `emblemPath`。客户端数据里只有这些图片不在 `default` 里，要在前面加上 `global/zh_cn/`，例如 [`zh_cn/v1/emblem-images/29.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/emblem-images/29.png)。

## 皮肤系列和宇宙

皮肤在 `skinLines` 里写明自己属于哪些系列，系列的名称在 [`v1/skinlines.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/skinlines.json)。

<!-- check v1/skinlines.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | `skinLines` 里使用的 id |
| `name` | string | 例如“霸天”。有翻译 |
| `description` | string | 经常为空 |

[`v1/universes.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/universes.json) 把系列归到宇宙里。这里的方向是反过来的：由宇宙列出自己的系列。

<!-- check v1/universes.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 宇宙 id |
| `name` | string | 例如“日月之蚀”。有翻译 |
| `description` | string | 藏品页面上的文字 |
| `skinSets` | number[] | `skinlines.json` 里的 id |
| `imagePath` | string | 为空 |

一个皮肤可以属于两个系列，一个系列可以属于两个宇宙，还有 12 个系列不属于任何宇宙。所以请用列表保存，并考虑列表为空的情况。

## 圆形头像

游戏里的小圆头像不在这些文件里，它们是游戏贴图：[`game/assets/characters/aatrox/hud/aatrox_circle_2.png`](https://raw.communitydragon.org/latest/game/assets/characters/aatrox/hud/aatrox_circle_2.png)。不是每个皮肤都有，命名也不统一，请先看看英雄的 [`hud/` 文件夹](https://raw.communitydragon.cn/latest/game/assets/characters/aatrox/hud/)。
