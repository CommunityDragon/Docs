---
title: 版本改动
description: 用 JSON 读取英雄联盟、云顶之弈、无畏契约、2XKO 和符文大地传说的每个版本改了什么、新增了什么，以及英雄联盟有哪些文件不同。
order: 15
---

# 版本改动

[explore 上的“版本改动”](https://explore.communitydragon.cn/lol/latest/?view=changes)把英雄联盟的每个版本与上一个版本对比，也把测试服与正式服对比。页面上的内容全部来自几个文件，你的程序也可以直接读取。从 7.2 起的每个版本都有。

地址都以 `https://explore.communitydragon.org/changes/lol/` 开头：

| 文件 | 内容 |
| --- | --- |
| [`index.json`](https://explore.communitydragon.org/changes/lol/index.json) | 所有版本，最新的在前，以及每个版本改动的数量。`pbe` 排在最前面 |
| [`16.24.json`](https://explore.communitydragon.org/changes/lol/16.24.json) | 一个版本：新增内容和改动的数值 |
| [`pbe.json`](https://explore.communitydragon.org/changes/lol/pbe.json) | 测试服与正式服的不同之处 |
| [`history/champions/ahri.json`](https://explore.communitydragon.org/changes/lol/history/champions/ahri.json) | 所有改动过某一项内容的版本，这里是阿狸，最新的在前 |
| [`words/16.24/de_de.json`](https://explore.communitydragon.org/changes/lol/words/16.24/de_de.json) | 一个版本的名称和句子的[其他语言](#其他语言的名称和句子) |
| [`16.24.files.txt`](https://explore.communitydragon.org/changes/lol/16.24.files.txt)、[`pbe.files.txt`](https://explore.communitydragon.org/changes/lol/pbe.files.txt) | [所有新增、不同、移动或删除的文件](#文件列表) |

这些内容来自游戏文件，而不是拳头的版本公告。所以这里也有没有公布过的改动；反过来，如果某个机制变了，但数值和描述都没有变，这里就看不到。新版本的文件夹在 raw 上准备好之后，大约一小时内就会出现在这里。版本是哪天发布的，见 [`versions.json`](../getting-started/patches.md#怎样知道新版本已经准备好) 里每个版本的 `date`。

装备、符文、强化符文等也有各自的历史，放在以 `kind` 命名的文件夹里：[`history/items/3153.json`](https://explore.communitydragon.org/changes/lol/history/items/3153.json) 就是破败王者之刃。想链接到 explore 上的页面，把同样的名称写在 `of=` 后面：[`?view=changes&of=items/3153`](https://explore.communitydragon.cn/lol/latest/?view=changes&of=items/3153)。如果我们收录的版本都没有改动过它，就没有历史文件。

在 explore 上，云顶之弈的弈子、装备、强化符文和羁绊，符文大地传说的卡牌和英雄，以及 2XKO 和无畏契约的英雄，各自页面的末尾也会列出历史改动，例如[云顶之弈第 12 赛季的卡尔玛](https://explore.communitydragon.cn/lol/14.16/?view=tftset&champion=karma)。旧版本的页面只列到该版本为止。

每条新增或不同的文本都在[另一个文件](tooltips.md#版本里的新文本)里，各种语言都有。

这一页的前半部分讲的是英雄联盟。[云顶之弈](#云顶之弈)和[其他游戏](#无畏契约2xko-和符文大地传说)也有相同结构的文件。

在 TypeScript 里，版本文件是 `Changes`，`index.json` 是 `ChangesIndex`，历史文件是 `ChangesHistory`。C#、Python、Go 等语言的类型见[各种编程语言的类型](../types.md)。

## 文件里有什么

一个版本的文件：

<!-- check https://explore.communitydragon.org/changes/lol/16.24.json . -->

| 版本文件的字段 | 类型 | 含义 |
| --- | --- | --- |
| `format` | number | 这个文件的格式版本 |
| `patch` | string | 版本号，或 `pbe` |
| `previous` | string | 与哪个版本对比 |
| `files` | object, optional | 新增（`added`）、改动（`changed`）、移动（`moved`）和删除（`removed`）的文件数量，只有英雄联盟才有 |
| `new` | object[] | [新增内容](#新增内容)，每种内容一组 |
| `numbers` | object[] | [改动的数值和文本](#一个版本的数值)，每种内容一组 |

`index.json` 是一个列表，每个版本一项：

<!-- check https://explore.communitydragon.org/changes/lol/index.json [] -->

| 列表里每一项的字段 | 类型 | 含义 |
| --- | --- | --- |
| `patch` | string | 版本号，或 `pbe` |
| `changed` | object, optional | 每种内容改动了多少个 |
| `new` | object, optional | 每种内容新增了多少个 |
| `files` | object, optional | 新增（`added`）、改动（`changed`）、移动（`moved`）和删除（`removed`）的文件数量 |

历史文件也是一个列表，列出改动过这一项内容的版本：

<!-- check https://explore.communitydragon.org/changes/lol/history/champions/ahri.json [] -->

| 历史的字段 | 类型 | 含义 |
| --- | --- | --- |
| `patch` | string | 版本号，或 `pbe` |
| `parts` | object[] | 改动了什么，和版本文件里的写法一样 |

## 一个版本的数值

```js
const changes = "https://explore.communitydragon.org/changes/lol/";
const { numbers } = await (await fetch(changes + "16.24.json")).json();

const champions = numbers.find((group) => group.kind === "champions");
for (const champion of champions?.entries ?? []) {
  for (const part of champion.parts) {
    for (const change of part.changes) {
      if (change.what === "text") {
        const from = change.from?.zh ?? change.from?.en;
        const to = change.to?.zh ?? change.to?.en;
        console.log(champion.name.zh, part.slot, from, "→", to);
      }
    }
  }
}
// 影哨 阿克尚 E … 摆荡时，攻击特效的效能为25%。 … → … 攻击施加命中和攻击特效的效能为30%。 …
```

`numbers` 按 `kind` 分组，每组是一种有改动的内容：`champions`（英雄）、`items`（装备）、`runes`（符文）、`augments`（强化符文）、`spells`（召唤师技能）、`units`（野怪、小兵和防御塔）、`classic`（League Classic 的英雄）和 `modes`（其他模式的英雄）。没有改动的种类不会出现。

<!-- check https://explore.communitydragon.org/changes/lol/16.24.json numbers[] -->

| 每组的字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `champions`、`items`、`runes` 等 |
| `entries` | object[] | 每个英雄、每件装备等各一项，见下一个表格 |

<!-- check https://explore.communitydragon.org/changes/lol/16.21.json numbers[].entries[] -->

| 每一项的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number, optional | 与其他文件里相同的 id。`units` 没有 id |
| `ids` | number[], optional | 同一件装备的其他 id，改动相同。很多装备在每个模式里各有一个 id |
| `key` | string, optional | 英雄或单位在文件里的名称，例如 `MonkeyKing`。改成小写就是 `history/` 里的文件名；其他内容用 `id` 作文件名 |
| `name` | object | `en` 和 `zh`。两者相同时没有 `zh`；游戏文件里没有名称时，两个都没有。英雄的其他形态写在括号里，例如 `Nidalee (Cougar)` |
| `picture` | string, optional | raw 上该版本文件夹下的路径 |
| `parts` | object[] | 英雄的技能和基础属性。其他内容只有一项 |
| `modes` | string[], optional | 强化符文出现在哪些模式：`CHERRY` 是斗魂竞技场，`KIWI` 是海克斯大乱斗 |

<!-- check https://explore.communitydragon.org/changes/lol/16.24.json numbers[].entries[].parts[] -->

| 每个部分的字段 | 类型 | 含义 |
| --- | --- | --- |
| `slot` | string, optional | `base` 是基础属性，`attack` 是普通攻击，`P` 是被动，其余是 `Q`、`W`、`E`、`R` |
| `name` | object, optional | 技能的名称 |
| `picture` | string, optional | 技能的图标 |
| `changes` | object[] | 不同之处，见下一个表格 |

<!-- check https://explore.communitydragon.org/changes/lol/16.21.json numbers[].entries[].parts[].changes[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `what` | string | 哪个数值或哪段文字变了，见下文 |
| `from`、`to` | number[], object, null | 改动前后的值。新增或被删除时，其中一个是 `null`。装备配方还会用到装备列表（`object[]`） |
| `by` | string, optional | 数值与哪个属性相乘 |
| `mode` | string, optional | 只在某个模式里有效时，写明是哪个模式：`ARAM`（极地大乱斗）、`CHERRY`（斗魂竞技场）、`KIWI`（海克斯大乱斗）、`URF`（无限火力）、`RUBY`（末日人工智能）等 |
| `percent` | boolean, optional | 游戏里以百分比显示时为 `true`：`0.15` 就是 15% |
| `name` | object, optional | 尺寸或距离发生变化时给出的英文（`en`）和中文（`zh`）名称 |

`what` 里最常见的名称：

| `what` | 含义 |
| --- | --- |
| `stat.armor` | 英雄或装备的属性，这里是护甲 |
| `stat.collisionRadius`、`stat.gameplayRadius`、`stat.selectionRadius`、`stat.selectionHeight`、`stat.acquisitionRange` | 英雄和单位的[尺寸和自动寻找目标的距离](ability-numbers.md#基础属性)。单独指定的判定碰撞半径也可能新增或移除 |
| `range` | 这里始终指技能文件里的施法距离 `castRange` |
| `displayRange` | 单独指定的显示距离 |
| `value.BaseDamage` | 技能的一个数值，名称是拳头起的 |
| `ratio.TotalDamage.bonus ad` | 数值的加成，这里是额外攻击力加成 |
| `cooldown`、`cost`、`recharge` | 技能的冷却时间、消耗和充能时间 |
| `price`、`combine`、`recipe` | 装备的总价、合成费用和配方 |
| `text` | 描述里有变化的句子，数值已经填好 |

- `from` 和 `to` 是列表，每个技能等级一个数。所有等级都相同时，列表里只有一个数；有 18 个数时，对应英雄的 18 个等级。
- 比例写成 `0.6`，表示 60%。
- `text` 的值是带 `en` 和 `zh` 的对象，`recipe` 的值是装备列表，每件装备有 `id`、`name` 和 `picture`。`text` 里每个句子占一行，没有变化的句子不会列出。11.1 之前的版本是整段描述，数值的位置是 `@TotalDamage@` 这样的名称。

有 `text` 时请先显示它。单看一个 `value` 可能会误解，因为拳头有时会用意思相反的数值替换原来的数值。在 16.24 里，阿克尚的 `OnHitDamageReduction`（25%）被删除，新增了 `OnHitRatio`（30%）。句子说明了实际的改动：攻击特效的效能从 25% 变成 30%。

每个版本都可能出现新的名称。遇到不认识的，原样显示即可。

## 新增内容

`new` 也按 `kind` 分组，每组是一种新增的内容：

<!-- check https://explore.communitydragon.org/changes/2xko/1.3.3.json new[] -->

| 每组的字段 | 类型 | 含义 |
| --- | --- | --- |
| `kind` | string | `champions`、`skins`（皮肤）、`chromas`（炫彩）、`items`、`runes`、`augments`（强化符文）、`icons`（图标）、`emotes`（表情）、`wards`（守卫皮肤）、`companions`（小小英雄）、`screens` 和 `interfacePictures`（[游戏界面](interface.md)及其图片）等 |
| `list` | object[] | 新增的内容，见下一个表格 |
| `gone` | number, optional | 被移除的数量 |
| `removed` | object[], optional | 被移除的内容，字段和 `list` 里的一样。英雄联盟和云顶之弈只有数量 |

<!-- check https://explore.communitydragon.org/changes/lol/16.21.json new[].list[] -->

| 新增内容的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 客户端文件里的 id，见[皮肤](skins.md)、[装备](items.md)和[其他外观](cosmetics.md)。有 `key` 的内容为 0 |
| `key` | string, optional | 界面或界面图片的 id，或者游戏模式在文件里的名称 |
| `name` | object | `en` 和 `zh`。界面和界面图片只有 `en` |
| `picture` | string, optional | raw 上该版本文件夹下的路径 |
| `champion` | string, optional | 皮肤属于哪个英雄 |
| `rarity` | string, optional | 例如 `epic` |
| `count` | number, optional | 炫彩：这款皮肤新增了几个。卡牌：外观相同的有几张 |
| `modes` | string[], optional | 强化符文或界面出现在哪些模式 |

## 其他语言的名称和句子

上面的文件只有英文和中文。其他语言放在旁边的文件里，每个版本每种语言一个。[`words/16.24/languages.json`](https://explore.communitydragon.org/changes/lol/words/16.24/languages.json) 列出一个版本有哪些语言，例如 `de_de`、`ko_kr` 和 `zh_tw`（繁体中文）。

<!-- check https://explore.communitydragon.org/changes/lol/words/16.24/de_de.json . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `names` | object | 按键名存放的名称。和英文相同的名称不会列出 |
| `texts` | object, optional | 按键名存放的 `text` 改动。没有句子改动时没有这个字段 |

<!-- check https://explore.communitydragon.org/changes/lol/words/16.24/de_de.json texts{} -->

| 每条文本的字段 | 类型 | 含义 |
| --- | --- | --- |
| `from` | string, optional | 改动前的句子。句子是新增的就没有 |
| `to` | string, optional | 改动后的句子。句子被删除就没有 |

键名由 `kind` 加上 `history/` 里的文件名组成。技能在后面再加 `slot`，新增内容用 `id`：

| 键名 | 属于 |
| --- | --- |
| `items/3153` | 一件装备，也可能只是某个改动过的合成公式里的一件 |
| `champions/akshan/E` | 一个技能 |
| `skins/83059` | 一款新皮肤 |
| `units/sru_dragon_elder` | 一个野怪、小兵或防御塔 |

下面的代码用德语输出技能的改动：

```js
const changes = "https://explore.communitydragon.org/changes/lol/";
const { names, texts } = await (await fetch(changes + "words/16.24/de_de.json")).json();

for (const [key, { from, to }] of Object.entries(texts)) {
  if (key.startsWith("champions/")) {
    console.log(names[key] ?? key, from, "→", to);
  }
}
```

想要一个英雄或一件装备在所有版本里的内容，把语言和历史文件的名称写在 `words-of/` 后面：[`words-of/de_de/champions/akshan`](https://explore.communitydragon.org/changes/lol/words-of/de_de/champions/akshan)。返回的每个版本都有同样的字段：`{ "16.24": { "names": …, "texts": … } }`。

## 文件列表

`16.24.files.txt` 每行一个文件，第一个字符表示它怎么了：

| 行 | 含义 |
| --- | --- |
| `+ 路径` | 新增 |
| `~ 路径` | 内容不同 |
| `- 路径` | 已删除 |
| `> 旧路径`、制表符、`新路径` | 同一个文件换了名称 |

路径从 [raw](https://raw.communitydragon.cn/16.24/) 上该版本的文件夹算起。一个列表可能超过 50,000 行。[`pbe.files.txt`](https://explore.communitydragon.org/changes/lol/pbe.files.txt) 用同样的方式把测试服与正式服对比，所以其中的 `~` 行就是下个版本可能改动的文件。想把一个文件夹打包成 zip 下载，见[批量下载](../getting-started/bulk-downloads.md#下载一个文件夹)。下面的例子列出一个版本的新原画：

```python
import urllib.request

url = "https://explore.communitydragon.org/changes/lol/16.24.files.txt"
request = urllib.request.Request(url, headers={"User-Agent": "my-league-tool"})
for line in urllib.request.urlopen(request).read().decode().splitlines():
    if line.startswith("+ ") and "_splash_uncentered_" in line:
        print("https://raw.communitydragon.org/16.24/" + line[2:])
```

## 哪些版本动过一个文件

把文件在版本文件夹下的路径接在 `https://explore.communitydragon.org/changes/lol/files/` 后面。以阿狸的数据为例，就是 [`game/data/characters/ahri/ahri.bin`](https://explore.communitydragon.org/changes/lol/files/game/data/characters/ahri/ahri.bin)：

<!-- check https://explore.communitydragon.org/changes/lol/files/game/data/characters/ahri/ahri.bin . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `path` | string | 你查询的路径 |
| `since` | string | 对比过的最早版本 |
| `patches` | object[] | 动过这个文件的版本，从新到旧。没有版本动过它时为空，从未存在过的路径也是如此 |

<!-- check https://explore.communitydragon.org/changes/lol/files/game/assets/characters/brand/skins/base/particles/brand_base_cape_nebula.brand_vfx_vu.png patches[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `patch` | string | 版本号，或 `pbe` |
| `fate` | string | `added`（新增）、`changed`（改动）、`moved`（移动）或 `removed`（删除） |
| `from` | string, optional | 文件被移动时，它之前的路径。列表中更早的版本说的都是那个路径 |
| `to` | string, optional | 文件离开这个路径时，它去了哪里 |

## 云顶之弈

[云顶之弈的版本改动](https://explore.communitydragon.cn/tft/latest/?view=changes)使用相同结构的文件，地址以 `https://explore.communitydragon.org/changes/tft/` 开头：

| 文件 | 内容 |
| --- | --- |
| [`index.json`](https://explore.communitydragon.org/changes/tft/index.json) | 所有版本，最新的在前 |
| [`19.2.json`](https://explore.communitydragon.org/changes/tft/19.2.json)、[`pbe.json`](https://explore.communitydragon.org/changes/tft/pbe.json) | 一个版本，或者测试服与正式服的不同之处 |
| [`history/champions/aphelios19.json`](https://explore.communitydragon.org/changes/tft/history/champions/aphelios19.json) | 所有改动过第 19 赛季厄斐琉斯的版本 |
| [`champions.json`](https://explore.communitydragon.org/changes/tft/champions.json) | 这些文件里每个赛季的英雄，最新的赛季在前 |

`18.7` 以前用的是英雄联盟的版本号，因为当时云顶之弈在英雄联盟客户端里进行：[`12.5.json`](https://explore.communitydragon.org/changes/tft/12.5.json) 比较的是 12.5 和 12.4 的云顶之弈。范围从 `10.20` 到 `16.16`，见[以前的赛季](../games/tft-numbers.md#以前的赛季)。新赛季的第一个版本只列出新增内容，并给出移除的数量，因为两个赛季几乎没有可以比较的数值。

云顶之弈没有文件列表。与英雄联盟不同的地方：

- 种类有 `champions`（英雄）、`traits`（羁绊）、`items`（装备）和 `augments`（强化符文）。每一项有 `key`，没有 `id`；`history/` 里的文件名就是这个 `key`。
- 从 `19.1` 起还有 `companions`（小小英雄）、`arenas`（棋盘）、`booms`（进攻特效）、`portals`（传送门）、`emotes`（表情）和 `icons`（头像），来自[云顶之弈自己的列表](../games/tft-collectibles.md)。小小英雄或进攻特效的各个等级合为一项，`key` 是列表里的代号去掉结尾：`ghosty_fire`。在 `new` 里，`id` 是 1 级的 `itemId`。它们不属于某个赛季，所以新赛季的第一个版本也会比较。
- 英雄的 `parts` 里，`slot` 是 `base`（基础属性）或 `ability`（技能）。
- `what` 还可能是 `gold`（英雄费用）、`traits`（羁绊）、`role`（定位）、`tier`（强化符文的品质）或 `units`（羁绊需要的英雄数量）。收藏品的 `what` 是 `name`（名称）、`rarity`（稀有度）、`features`（特性列表，例如自定义配乐）或 `text`。
- `text` 里的数值已经填好。
- [其他语言](#其他语言的名称和句子)也有同样的文件，例如 [`words/19.2/ko_kr.json`](https://explore.communitydragon.org/changes/tft/words/19.2/ko_kr.json) 和 [`words-of/ko_kr/champions/19_ahri`](https://explore.communitydragon.org/changes/tft/words-of/ko_kr/champions/19_ahri)。新增内容在那里也有 `key`。
- 改动和新增内容各多两个字段：

<!-- check https://explore.communitydragon.org/changes/tft/19.2.json numbers[].entries[].parts[].changes[] -->

| 每个改动的字段 | 含义 |
| --- | --- |
| `per` | 多个数值分别对应什么：`star` 是一星、二星和三星，`units` 是羁绊的英雄数量，`hit` 是无畏契约武器对头部、躯干和腿部的伤害 |
| `units` | 对应的英雄数量，例如 `[2, 4, 6]` |

<!-- check https://explore.communitydragon.org/changes/tft/19.1.json new[].list[] -->

| 新增内容的字段 | 含义 |
| --- | --- |
| `key` | 它在 `history/` 里的文件名 |
| `cost` | 新英雄的费用（金币） |

`champions.json` 是一个列表：

<!-- check https://explore.communitydragon.org/changes/tft/champions.json [] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `key` | string | 英雄在文件里的名称，带赛季编号：`aphelios19` |
| `name` | object | `en` 和 `zh` |
| `picture` | string | 头像在 `patch` 文件夹下的路径 |
| `patch` | string | 有这个英雄的最新版本 |
| `set` | number | 所属赛季 |
| `cost` | number | 费用（金币） |

## 无畏契约、2XKO 和符文大地传说

这三个游戏也有同样的文件，各自放在自己的名称下面。对应的页面是[无畏契约](https://explore.communitydragon.cn/val/latest/?view=changes)、[2XKO](https://explore.communitydragon.cn/2xko/latest/?view=changes) 和[符文大地传说](https://explore.communitydragon.cn/lor/latest/?view=changes)。

| 文件 | 内容 |
| --- | --- |
| [`val/index.json`](https://explore.communitydragon.org/changes/val/index.json)、[`2xko/index.json`](https://explore.communitydragon.org/changes/2xko/index.json)、[`lor/index.json`](https://explore.communitydragon.org/changes/lor/index.json) | 所有版本，最新的在前 |
| [`val/13.09.00.5804228.json`](https://explore.communitydragon.org/changes/val/13.09.00.5804228.json)、[`2xko/1.3.3.json`](https://explore.communitydragon.org/changes/2xko/1.3.3.json)、[`lor/7.11.16.json`](https://explore.communitydragon.org/changes/lor/7.11.16.json) | 一个版本，与 `previous` 里的版本对比 |
| [`val/history/agents/rift.json`](https://explore.communitydragon.org/changes/val/history/agents/rift.json) | 所有改动过星礈的版本，也可以[在页面上查看](https://explore.communitydragon.cn/val/latest/?view=changes&of=agents/rift)。文件名就是小写的 `key` |

这里没有 `pbe.json`，也没有文件列表。`kind` 大多就是我们整理的文件的名称（[无畏契约](../games/valorant-agents.md)、[2XKO](../games/2xko-fighters.md)、[符文大地传说](../games/runeterra-cards.md)），`key` 就是那些文件里的 `id`。符文大地传说另外还有两种：`created` 是由其他卡牌生成的卡牌，`foes` 是敌人的能力。

<!-- check https://explore.communitydragon.org/changes/2xko/1.0.1.json new[].list[] -->

| 新增内容的字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | number | 只是列表里的序号，请使用 `key` |
| `key` | string | 整理好的文件里的 `id` |
| `name` | object | `en` 和 `zh`。2XKO 的 `zh` 是[由繁体中文转换而来的简体中文](../games/2xko-fighters.md#语言) |
| `picture` | string, optional | 在 `https://static.communitydragon.org/` 上版本文件夹下的路径，例如 `lor/7.11.16/` |
| `about` | object, optional | 它属于什么，有 `en` 和 `zh`：皮肤对应的武器、嘲讽动作对应的角色、卡牌所属的地区 |
| `pictureOf` | string, optional | 这个版本没有图片时，写明哪个版本有这张图片 |

改动的内容也有其中一些字段，`about` 和 `pictureOf` 的含义相同。每个部分另外多两个字段：

<!-- check https://explore.communitydragon.org/changes/2xko/1.1.3.json numbers[].entries[].parts[] -->

| 每个部分的字段 | 含义 |
| --- | --- |
| `key` | 技能、招式或星在整理好的文件里的 `id` |
| `fate` | 这个部分本身是新增（`added`）或移除（`removed`）的，例如角色新获得的招式 |

- `what` 大多是 `text` 或 `name`。符文大地传说的卡牌还有 `mana`（法力值）、`attack`（攻击力）、`health`（生命值）、`keywords`（关键词）、`tribes`（种族）、`rarity`（稀有度）和 `levelUp`（升级条件）。
- [其他语言](#其他语言的名称和句子)也有同样的文件，例如 [`words/1.3.3/fr_fr.json`](https://explore.communitydragon.org/changes/2xko/words/1.3.3/fr_fr.json) 和 [`words-of/de_de/agents/clay`](https://explore.communitydragon.org/changes/val/words-of/de_de/agents/clay)。没有 `slot` 的部分用它的 `key`，另外还有几种更长的键：

| 键 | 对应的内容 |
| --- | --- |
| `skins/melee_hypebeast3/about` | 某个内容的 `about` |
| `skins/melee_sovworld/name` | 不叫 `text` 的文字改动，键的末尾是它的 `what` |
| `fighters/vi/augment#2` | 同一位置的第二个部分，这里是另一个新增的强化 |

- 只在英文里改过的文字，其他语言里不会出现。

### 无畏契约的对局数值

从 `1.08` 起，无畏契约的价格、伤害、冷却时间等数值的改动也在 `numbers` 里：

| `kind` | 内容 |
| --- | --- |
| `weapons` | 武器。部分的 `slot` 为 `primary`（鼠标左键）和 `secondary`（鼠标右键），没有 `slot` 的部分针对整把武器。两个键都有的改动在两个部分里都会列出 |
| `agents` | 技能的数值在这个技能的部分里，和改动的 `text` 放在一起 |
| `modes`, `shields` | 模式改了哪些规则，以及护甲的效果 |
| `rules` | 标准对局的规则，只有一项，`key` 为 `match` |

这样的改动自带名称和单位：

<!-- check https://explore.communitydragon.org/changes/val/12.09.00.4704114.json numbers[].entries[].parts[].changes[] -->

| 改动的字段 | 含义 |
| --- | --- |
| `what` | 是哪个数值：`damage`、`fireRate`、`price`、`cooldown`、`spread.running`、`rounds.time` 等 |
| `name` | 数值的名称，有 `en` 和 `zh` |
| `unit` | `seconds`、`metres`、`degrees`、`shotsPerSecond`、`credits`、`damage`、`count` 等。改动的是文字（例如“高”）时没有这个字段 |
| `from`, `to` | 数值的列表，或带 `en` 和 `zh` 的文字，例如穿墙能力。`per` 为 `hit` 时有三个数值，依次是头部、躯干和腿部；三个部位都相同时只有一个 |
| `distance` | 伤害适用的距离，从几米到几米。没有上限时第二个是 `null`。伤害不同的每段距离各是一项改动 |

下面的代码列出 [12.09](https://explore.communitydragon.org/changes/val/12.09.00.4704114.json) 对雄鹿的改动：

```js
const { numbers } = await (await fetch("https://explore.communitydragon.org/changes/val/12.09.00.4704114.json")).json();
const weapons = numbers.find(({ kind }) => kind === "weapons").entries;
const bucky = weapons.find(({ key }) => key === "pumpshotgun");
for (const { slot, changes } of bucky.parts) {
  for (const { name, from, to, unit } of changes) console.log(slot, name.zh, from, "→", to, unit);
}
// primary 伤害 [40, 20, 17] → [34, 17, 14] damage …
```

另一个文件里的[武器和英雄历史](../games/valorant-numbers.md#历史记录)还有每个版本的全部数值，各种语言都有。

## 文件内部有什么不同

在 explore 上选中一个文件，然后在详情里点击“对比版本”。页面会把两个版本并排显示：JSON 和 `.bin` 文件逐个数值对比，文本文件逐行对比，图片并排显示并标出不同的地方。explore 上的每个游戏、任意两个版本都可以对比。

地址里写明了文件和版本，所以可以直接分享链接。下面是 16.6 中的阿狸与 16.5 的对比：

```text
https://explore.communitydragon.cn/lol/16.6/game/data/characters/ahri/?view=compare&file=ahri.bin.json&with=16.5
```

不写 `with` 时，会与前一个版本对比。
