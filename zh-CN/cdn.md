---
title: cdn 短链接
description: cdn.communitydragon.org 的全部链接：英雄联盟、云顶之弈、无畏契约、2XKO 和符文大地传说。
order: 20
---

# cdn 短链接

`cdn.communitydragon.org` 让你用 id 或名称直接得到拳头各款游戏的图片、音频或数据。不需要先读 JSON，而且拳头移动文件之后链接也不会变。想手动查找链接，可以用 [explore 上的页面](https://explore.communitydragon.cn/lol/latest/?view=cdn)：输入名称，复制需要的链接。

```html
<img src="https://cdn.communitydragon.org/latest/champion/ahri/square" alt="阿狸">
<img src="https://cdn.communitydragon.org/latest/item/3089" alt="灭世者的死亡之帽">
```

本页先介绍英雄联盟。[云顶之弈](#云顶之弈)、[无畏契约](#无畏契约)、[2XKO](#2xko) 和[符文大地传说](#符文大地传说)的链接在[后面](#其他游戏的链接)。

英雄联盟的每个链接都以版本开头，下面的表格里省略了这一部分：

```text
https://cdn.communitydragon.org/{patch}/{link}
```

| `{patch}` | |
| --- | --- |
| `latest` | 最新的正式服版本 |
| `16.24` | 某个版本。只看前两个数字，所以 Data Dragon 的写法 `16.24.1` 和对局里的 `gameVersion`（例如 `16.24.812.4437`）都可以 |
| `pbe` | 测试服 |

版本前面也可以加上 `lol/`，写法和其他游戏一样，结果相同。

版本更新当天，新版本的文件夹可能会晚几个小时。在那之前，新版本号得到的是 `latest`，所以刚打完的对局也有图片。每个返回结果的响应头 `X-Version` 都写明了它来自哪个版本：链接里是 `/16.25/`，而 `X-Version` 是 `16.24`，就是这种情况。

[`names`](https://cdn.communitydragon.org/latest/names?lang=zh_cn) 里有英雄联盟[所有内容的名称](league/names.md)，适合做搜索框或菜单。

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
| [`champion/{champion}/numbers`](https://cdn.communitydragon.org/latest/champion/ahri/numbers?lang=zh_cn) | 该英雄，[说明里带真实数值](league/ability-numbers.md) |
| [`champion/{champion}/model`](https://cdn.communitydragon.org/latest/champion/ahri/model) | 带站立动画的 [3D 模型](league/models.md)，GLB。其他皮肤或炫彩在后面加 `/skin/{编号}`：[`ahri/model/skin/15`](https://cdn.communitydragon.org/latest/champion/ahri/model/skin/15) |
| [`champion/generic/square`](https://cdn.communitydragon.org/latest/champion/generic/square) | “没有英雄”的占位图 |
| [`champions`](https://cdn.communitydragon.org/latest/champions) | 所有英雄和皮肤的列表，JSON |
| [`class/{class}`](https://cdn.communitydragon.org/latest/class/mage) | 英雄定位的图标，PNG：`assassin`、`fighter`、`mage`、`marksman`、`support` 或 `tank` |

### 皮肤

在 `splash-art`、`splash-art/centered`、`tile` 或 `portrait` 后面加上 `/skin/{number}`：

- [`champion/ahri/splash-art/skin/1`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art/skin/1)
- [`champion/ahri/portrait/skin/1`](https://cdn.communitydragon.org/latest/champion/ahri/portrait/skin/1)

编号在每个英雄内部计算，`0` 是默认皮肤。它就是[皮肤 id](league/skins.md) 的最后三位：`103001` 是英雄 `103` 的皮肤 `1`。

[`chroma/{id}`](https://cdn.communitydragon.org/latest/chroma/103002) 是炫彩皮肤的图片，PNG。`{id}` 是炫彩的 id，或拥有炫彩的皮肤的 id。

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
| [`item/{item}/numbers`](https://cdn.communitydragon.org/latest/item/3089/numbers?lang=zh_cn) | 该装备的[属性和带数值的说明](league/item-numbers.md) |
| [`items`](https://cdn.communitydragon.org/latest/items?lang=zh_cn) | 完整列表 |

`{item}` 是 id 或英文名：`3089` 或 `rabadons-deathcap`。同名的装备有好几件，每种模式各有一件。用名称查询时得到的是 id 最小的那件，所以知道 id 时请用 id。

## 符文

| 链接 | 内容 |
| --- | --- |
| [`perk/{rune}`](https://cdn.communitydragon.org/latest/perk/8112) | 符文图标，PNG |
| [`perk/{rune}/data`](https://cdn.communitydragon.org/latest/perk/8112/data?lang=zh_cn) | [`perks.json`](league/runes.md) 里对应的条目 |
| [`perk/{rune}/numbers`](https://cdn.communitydragon.org/latest/perk/8112/numbers?lang=zh_cn) | 该符文，[带真实数值](league/item-numbers.md#符文) |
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

## 对局数据

[Riot API 的对局数据](league/riot-api.md#每个字段对应的短链接)里的 id 和代号，只要在游戏里有图片或名称，都有对应的链接。

| 链接 | 内容 |
| --- | --- |
| [`objective/{objective}`](https://cdn.communitydragon.org/latest/objective/baron) | 野怪或建筑在小地图上的图标，PNG |
| [`objective/{objective}/team/{team}`](https://cdn.communitydragon.org/latest/objective/baron/team/100) | 队伍颜色的图标，PNG。`{team}` 是 `100` 或 `blue`（蓝色方）、`200` 或 `red`（红色方） |
| [`objective/{objective}/square`](https://cdn.communitydragon.org/latest/objective/baron/square) | 野怪头像，PNG |
| [`objective/{objective}/circle`](https://cdn.communitydragon.org/latest/objective/baron/circle) | 圆形的野怪头像 |
| [`position/{position}`](https://cdn.communitydragon.org/latest/position/jungle) | 位置图标，SVG。`{position}` 是 `TOP`、`JUNGLE`、`MIDDLE`、`BOTTOM`、`UTILITY` 或 `fill` |
| [`augment/{augment}`](https://cdn.communitydragon.org/latest/augment/1141) | 斗魂竞技场和海克斯大乱斗的[强化符文](league/augments.md)图标，PNG |
| [`augment/{augment}/large`](https://cdn.communitydragon.org/latest/augment/1141/large) | 大图标 |
| [`augment/{augment}/data`](https://cdn.communitydragon.org/latest/augment/1141/data?lang=zh_cn) | `cherry-augments.json` 里对应的条目 |
| [`augment/{augment}/numbers`](https://cdn.communitydragon.org/latest/augment/1141/numbers?lang=zh_cn) | 该强化符文，[带真实数值](league/item-numbers.md#强化符文) |
| [`map/{map}`](https://cdn.communitydragon.org/latest/map/11) | 地图图标，PNG |
| [`map/{map}/data`](https://cdn.communitydragon.org/latest/map/11/data?lang=zh_cn) | [`maps.json`](league/queues-and-maps.md#mapsjson) 里对应的条目 |
| [`mode/{mode}`](https://cdn.communitydragon.org/latest/mode/ARAM) | 游戏模式图标，PNG。`{mode}` 是对局里的 `gameMode`，也可以是模式名称 |
| [`mode/{mode}/data`](https://cdn.communitydragon.org/latest/mode/ARAM/data?lang=zh_cn) | 模式的名称和说明 |
| [`queue/{queue}/data`](https://cdn.communitydragon.org/latest/queue/420/data?lang=zh_cn) | [`queues.json`](league/queues-and-maps.md) 里对应的条目。队列没有图片 |
| [`tactician/{tactician}`](https://cdn.communitydragon.org/latest/tactician/13011) | 云顶之弈对局里的小小英雄，PNG |
| [`tactician/{tactician}/data`](https://cdn.communitydragon.org/latest/tactician/13011/data?lang=zh_cn) | [`companions.json`](league/cosmetics.md#小小英雄) 里对应的条目 |

列表是 [`augments`](https://cdn.communitydragon.org/latest/augments?lang=zh_cn)、[`maps`](https://cdn.communitydragon.org/latest/maps?lang=zh_cn)、[`modes`](https://cdn.communitydragon.org/latest/modes?lang=zh_cn)、[`queues`](https://cdn.communitydragon.org/latest/queues?lang=zh_cn) 和 [`tacticians`](https://cdn.communitydragon.org/latest/tacticians?lang=zh_cn)。

`{objective}` 可以是拳头的代号，例如 `BARON_NASHOR` 或 `riftHerald`，也可以是中文名（例如“纳什男爵”）或下面的英文名：

| | |
| --- | --- |
| 史诗级野怪 | `baron`、`rift-herald`、`voidgrub`、`atakhan`、`voracious-atakhan` |
| 亚龙 | `dragon`（不分种类）、`infernal-dragon`、`ocean-dragon`、`mountain-dragon`、`cloud-dragon`、`hextech-dragon`、`chemtech-dragon`、`elder-dragon` |
| 野怪营地 | `blue-buff`、`red-buff`、`gromp`、`krug`、`wolf`、`raptor`、`scuttle-crab` |
| 建筑 | `tower`、`inhibitor`、`nexus` |

小地图图标从 `10.18` 开始有，头像从 `12.22` 开始有，队伍颜色的图标从 `7.1` 开始有。野怪营地、虚空巢虫、厄塔汗、海克斯科技亚龙和炼金科技亚龙在游戏里没有队伍颜色的图标，请用普通图标。它们在小地图上的位置见[地图上的位置](league/map-places.md)。

## 段位、英雄成就和挑战

| 链接 | 内容 |
| --- | --- |
| [`rank/{rank}`](https://cdn.communitydragon.org/latest/rank/gold) | 段位徽章，PNG。`{rank}` 是 `IRON` 到 `CHALLENGER`，或 `unranked`。徽章四周有很宽的空白，`unranked` 的没有。有些是 2,560 × 1,440 像素，有些是 1,280 × 720，显示时请统一宽度 |
| [`rank/{rank}/crest`](https://cdn.communitydragon.org/latest/rank/gold/crest) | 段位的小图标，SVG |
| [`mastery/{level}`](https://cdn.communitydragon.org/latest/mastery/10) | 英雄成就等级的徽章，PNG。等级超过最高的徽章时，得到的是最高的那个 |
| [`challenge/{challenge}/level/{level}`](https://cdn.communitydragon.org/latest/challenge/101104/level/gold) | 挑战的徽章，PNG。`{level}` 是 `IRON` 到 `CHALLENGER`，很多挑战没有其中的某些等级 |
| [`challenge/{challenge}/data`](https://cdn.communitydragon.org/latest/challenge/101104/data?lang=zh_cn) | [`challenges.json`](league/cosmetics.md#挑战) 里对应的条目 |
| [`challenges`](https://cdn.communitydragon.org/latest/challenges?lang=zh_cn) | 全部挑战 |

段位图片从 `12.1` 开始有。

## 图标、表情、守卫和荣誉

| 链接 | 内容 |
| --- | --- |
| [`profile-icon/{id}`](https://cdn.communitydragon.org/latest/profile-icon/588) | 召唤师图标，JPG |
| [`emote/{emote}`](https://cdn.communitydragon.org/latest/emote/1030) | 表情，PNG。`{emote}` 是 id 或名称 |
| [`emote/{emote}/data`](https://cdn.communitydragon.org/latest/emote/1030/data?lang=zh_cn) | [`summoner-emotes.json`](league/cosmetics.md#表情) 里对应的条目 |
| [`emotes`](https://cdn.communitydragon.org/latest/emotes?lang=zh_cn) | 全部表情 |
| [`ward/{id}`](https://cdn.communitydragon.org/latest/ward/1) | 守卫皮肤，PNG |
| [`ward/{id}/shadow`](https://cdn.communitydragon.org/latest/ward/1/shadow) | 守卫的影子，PNG |
| [`honor/emblem/{honor}`](https://cdn.communitydragon.org/latest/honor/emblem/3) | 荣誉徽章，PNG。`{honor}` 是 0 到 5 |
| [`honor/emblem/{honor}/level/{level}`](https://cdn.communitydragon.org/latest/honor/emblem/3/level/2) | 某个进度的徽章。`{level}` 是 0 到 3，荣誉 2 到 4 级才有 |
| [`honor/emblem/{honor}/locked`](https://cdn.communitydragon.org/latest/honor/emblem/1/locked) | 未解锁的徽章 |
| [`honor/emblem/generic`](https://cdn.communitydragon.org/latest/honor/emblem/generic) | 占位图 |

不带 `emblem` 的旧链接（例如 `honor/3`）仍然可用。[`profile-icons`](https://cdn.communitydragon.org/latest/profile-icons?lang=zh_cn) 和 [`wards`](https://cdn.communitydragon.org/latest/wards?lang=zh_cn) 是包含全部 id 和名称的列表。

## Data Dragon 的地址

使用 Data Dragon 的程序只需要换域名：[`/cdn/latest/data/zh_CN/championFull.json`](https://cdn.communitydragon.org/cdn/latest/data/zh_CN/championFull.json) 和 [`/cdn/16.24.1/img/champion/Ahri.png`](https://cdn.communitydragon.org/cdn/16.24.1/img/champion/Ahri.png) 在这里同样可用。区别见[从 Data Dragon 迁移](league/data-dragon.md#只换域名)。

## 其他游戏的链接

英雄联盟的链接以版本开头。其他游戏的链接先写游戏，后面的写法相同：

```text
https://cdn.communitydragon.org/{game}/{version}/{link}
```

| 游戏 | `{game}` | `{version}` |
| --- | --- | --- |
| [云顶之弈](#云顶之弈) | `tft` | `latest`、`pbe`、`18.7`，以及 `19.1` 起的版本 |
| [无畏契约](#无畏契约) | `val` | `latest`，以及 `1.07` 起的版本 |
| [2XKO](#2xko) | `2xko` | `latest`，以及 `0.5.1` 起的版本 |
| [符文大地传说](#符文大地传说) | `lor` | `latest`，以及 `1.11.18` 起的版本 |

版本号可以只写前面一部分，得到的是符合的最新版本：`/val/13/` 就是最新的 `13.…`。全部版本见 [`versions.json`](https://static.communitydragon.org/versions.json)。

`{champion}`、`{agent}` 等可以是 id、拳头的代号，或者玩家看到的名称。不区分大小写，空格和标点可以省略，所以 `B.F. Sword`、`bf-sword` 和 `bfsword` 是同一件装备。链接带有 [`?lang=zh_cn`](#选项) 时，或者在 `cdn.communitydragon.cn` 上，也可以写中文名。

有时几样东西的名称相同：

- id 和代号总是优先于名称，所以知道 id 时请用 id。列表和 `names` 里都有。
- 名称相同时，得到的是游戏里现在有的那一个，例如当前赛季商店里的弈子；否则是 id 最小的那一个。

在链接后面加上 `/data`，就能得到对应条目的 JSON。有些东西在游戏里没有某种图片，这时会返回 404，并说明原因。

## 云顶之弈

链接以 `/tft/latest/` 开头，数据来自[这些文件](games/tft-numbers.md)。

| 链接 | 内容 |
| --- | --- |
| [`champion/{champion}/square`](https://cdn.communitydragon.org/tft/latest/champion/ahri/square) | 方形头像，PNG |
| [`champion/{champion}/tile`](https://cdn.communitydragon.org/tft/latest/champion/ahri/tile) | 原画中的方形部分，PNG |
| [`champion/{champion}/splash-art`](https://cdn.communitydragon.org/tft/latest/champion/ahri/splash-art) | 原画，PNG |
| [`champion/{champion}/ability-icon`](https://cdn.communitydragon.org/tft/latest/champion/ahri/ability-icon) | 技能图标，PNG |
| [`champion/{champion}/data`](https://cdn.communitydragon.org/tft/latest/champion/ahri/data?lang=zh_cn) | 弈子和它的全部数值 |
| [`champion/{champion}/model`](https://cdn.communitydragon.org/tft/latest/champion/ahri/model) | 弈子的 [3D 模型](games/tft-models.md)，带动画，GLB |
| [`champions`](https://cdn.communitydragon.org/tft/latest/champions?lang=zh_cn) | 当前赛季的全部弈子 |
| [`trait/{trait}`](https://cdn.communitydragon.org/tft/latest/trait/pentakill) | 羁绊图标，PNG |
| [`trait/{trait}/data`](https://cdn.communitydragon.org/tft/latest/trait/pentakill/data?lang=zh_cn) | 羁绊 |
| [`traits`](https://cdn.communitydragon.org/tft/latest/traits?lang=zh_cn) | 当前赛季的全部羁绊 |
| [`item/{item}`](https://cdn.communitydragon.org/tft/latest/item/infinity-edge) | 装备图标，PNG |
| [`item/{item}/data`](https://cdn.communitydragon.org/tft/latest/item/infinity-edge/data?lang=zh_cn) | 装备 |
| [`items`](https://cdn.communitydragon.org/tft/latest/items?lang=zh_cn) | 全部装备 |
| [`augment/{augment}`](https://cdn.communitydragon.org/tft/latest/augment/pilfer) | 强化符文图标，PNG |
| [`augment/{augment}/data`](https://cdn.communitydragon.org/tft/latest/augment/pilfer/data?lang=zh_cn) | 强化符文 |
| [`augments`](https://cdn.communitydragon.org/tft/latest/augments?lang=zh_cn) | 全部强化符文 |
| [`model/{key}`](https://cdn.communitydragon.org/tft/latest/model/chibiahri_base_classic) | 小小英雄、棋盘或野怪的 3D 模型，GLB |
| [`model/{key}/data`](https://cdn.communitydragon.org/tft/latest/model/yuumicat/data) | 列表里关于某一个模型的内容：动画、部件和贴图 |
| [`models`](https://cdn.communitydragon.org/tft/latest/models) | 全部模型和它们的代号（`key`），从 `19.2` 开始 |
| [`rules`](https://cdn.communitydragon.org/tft/latest/rules) | 商店概率、等级、收入和回合 |
| [`names`](https://cdn.communitydragon.org/tft/latest/names?lang=zh_cn) | 以上所有内容的名称 |

每个版本只有自己赛季的弈子和羁绊。需要以前赛季的内容时，请用当时的版本。

### 小小英雄、棋盘、进攻特效和其他收藏品

这些链接同样以 `/tft/latest/` 开头，从 `18.7` 起的每个版本都有。内容来自[云顶之弈自己的列表](games/tft-collectibles.md)。

| 链接 | 内容 |
| --- | --- |
| [`legend/{legend}`](https://cdn.communitydragon.org/tft/latest/legend/13010) | 小小英雄，PNG |
| [`legend/{legend}/icon`](https://cdn.communitydragon.org/tft/latest/legend/13010/icon) | 小图，PNG |
| [`legend/{legend}/circle`](https://cdn.communitydragon.org/tft/latest/legend/13010/circle) | 圆形图片，PNG |
| [`legend/{legend}/model`](https://cdn.communitydragon.org/tft/latest/legend/13010/model) | [3D 模型](games/tft-models.md)，GLB，从 `19.2` 开始 |
| [`legend/{legend}/data`](https://cdn.communitydragon.org/tft/latest/legend/13010/data?lang=zh_cn) | 列表里对应的条目 |
| [`legends`](https://cdn.communitydragon.org/tft/latest/legends?lang=zh_cn) | 全部小小英雄 |
| [`arena/{arena}`](https://cdn.communitydragon.org/tft/latest/arena/arrowhead-arena) | 棋盘，PNG |
| [`arena/{arena}/icon`](https://cdn.communitydragon.org/tft/latest/arena/arrowhead-arena/icon) | 小图，PNG |
| [`arena/{arena}/model`](https://cdn.communitydragon.org/tft/latest/arena/arrowhead-arena/model) | [3D 模型](games/tft-models.md)，GLB，从 `19.2` 开始 |
| [`arena/{arena}/data`](https://cdn.communitydragon.org/tft/latest/arena/arrowhead-arena/data?lang=zh_cn) | 对应的条目 |
| [`arenas`](https://cdn.communitydragon.org/tft/latest/arenas?lang=zh_cn) | 全部棋盘 |
| [`boom/{boom}`](https://cdn.communitydragon.org/tft/latest/boom/nova-bomb) | 进攻特效，PNG |
| [`boom/{boom}/icon`](https://cdn.communitydragon.org/tft/latest/boom/nova-bomb/icon) | 小图，PNG |
| [`boom/{boom}/data`](https://cdn.communitydragon.org/tft/latest/boom/nova-bomb/data?lang=zh_cn) | 对应的条目 |
| [`booms`](https://cdn.communitydragon.org/tft/latest/booms?lang=zh_cn) | 全部进攻特效 |
| [`portal/{portal}`](https://cdn.communitydragon.org/tft/latest/portal/event-horizon) | 传送门，PNG |
| [`portal/{portal}/icon`](https://cdn.communitydragon.org/tft/latest/portal/event-horizon/icon) | 小图，PNG |
| [`portal/{portal}/data`](https://cdn.communitydragon.org/tft/latest/portal/event-horizon/data?lang=zh_cn) | 对应的条目 |
| [`portals`](https://cdn.communitydragon.org/tft/latest/portals?lang=zh_cn) | 全部传送门 |
| [`emote/{emote}`](https://cdn.communitydragon.org/tft/latest/emote/joy-pengu) | 表情，PNG |
| [`emote/{emote}/icon`](https://cdn.communitydragon.org/tft/latest/emote/joy-pengu/icon) | 小图，PNG |
| [`emote/{emote}/data`](https://cdn.communitydragon.org/tft/latest/emote/joy-pengu/data?lang=zh_cn) | 对应的条目 |
| [`emotes`](https://cdn.communitydragon.org/tft/latest/emotes?lang=zh_cn) | 全部表情 |
| [`icon/{icon}`](https://cdn.communitydragon.org/tft/latest/icon/poro-king-icon) | 头像，PNG |
| [`icon/{icon}/data`](https://cdn.communitydragon.org/tft/latest/icon/poro-king-icon/data?lang=zh_cn) | 对应的条目 |
| [`icons`](https://cdn.communitydragon.org/tft/latest/icons?lang=zh_cn) | 全部头像 |

可以使用编号、代号（`key`）或名称：[`legend/13010`](https://cdn.communitydragon.org/tft/latest/legend/13010) 里的数字就是对局数据里的 `companion.item_ID`，[`legend/fireborn-hauntling`](https://cdn.communitydragon.org/tft/latest/legend/fireborn-hauntling) 则是用英文名称。只写名称，或代号不带结尾（例如 `ghosty_fire`）时，得到小小英雄或进攻特效的 1 级。其他等级请用各自的代号：[`legend/ghosty_fire_tier2`](https://cdn.communitydragon.org/tft/latest/legend/ghosty_fire_tier2)。

### 云顶之弈的旧链接

在 `16.18` 版本之前（含 `16.18`），云顶之弈是英雄联盟客户端的一部分。当时的链接以英雄联盟的版本开头，现在仍然可用：

| 链接 | 内容 |
| --- | --- |
| [`/latest/tft/champion/{apiName}`](https://cdn.communitydragon.org/latest/tft/champion/TFT19_Ahri) | 弈子图标，PNG |
| [`/latest/tft/trait/{apiName}`](https://cdn.communitydragon.org/latest/tft/trait/TFT19_Arcanist) | 羁绊图标，PNG |
| [`/latest/tft/item/{apiName}`](https://cdn.communitydragon.org/latest/tft/item/TFT_Item_InfinityEdge) | 装备或强化符文的图标，PNG |

`{apiName}` 是 Riot API 在云顶之弈里使用的名称。用 `latest`、`pbe` 或 `16.18` 之后的版本时，得到的是现在的图片，即使拳头后来改了代号也一样；以前赛季的内容则是该赛季最后的图片，例如 [`TFT16_Ahri`](https://cdn.communitydragon.org/latest/tft/champion/TFT16_Ahri)。用 `16.18` 及更早的版本时，得到的是那个版本的图片。

## 无畏契约

链接以 `/val/latest/` 开头，数据来自[这些文件](games/valorant-agents.md)。图片都是 PNG。

对局数据和玩家数据里的 ID 也可以直接写进任何链接，不区分大小写：[`agent/e370fa57-4757-3604-3648-499e1f642d3f/square`](https://cdn.communitydragon.org/val/latest/agent/e370fa57-4757-3604-3648-499e1f642d3f/square) 就是盖可。如果不知道一个 ID 是什么，可以用 `uuid` 查：

| 链接 | 内容 |
| --- | --- |
| [`uuid/{uuid}`](https://cdn.communitydragon.org/val/latest/uuid/9928d119-4f2b-0412-fcc0-389c367d1989) | 这个 ID 对应的图片：英雄、技能、武器、卡面、皮肤的等级或炫彩等 |
| [`uuid/{uuid}/data`](https://cdn.communitydragon.org/val/latest/uuid/9928d119-4f2b-0412-fcc0-389c367d1989/data?lang=zh_cn) | 对应的数据。如果 ID 只是某样东西的一部分，例如皮肤的一种炫彩，得到的是完整的皮肤 |
| [`uuids`](https://cdn.communitydragon.org/val/latest/uuids) | 每个 ID 对应什么，从 `13.11` 开始 |

### 英雄

| 链接 | 内容 |
| --- | --- |
| [`agent/{agent}/square`](https://cdn.communitydragon.org/val/latest/agent/gekko/square) | 方形头像 |
| [`agent/{agent}/portrait`](https://cdn.communitydragon.org/val/latest/agent/gekko/portrait) | 全身立绘 |
| [`agent/{agent}/minimap`](https://cdn.communitydragon.org/val/latest/agent/gekko/minimap) | 小地图上的头像 |
| [`agent/{agent}/killfeed`](https://cdn.communitydragon.org/val/latest/agent/gekko/killfeed) | 击杀信息里的头像 |
| [`agent/{agent}/role-icon`](https://cdn.communitydragon.org/val/latest/agent/gekko/role-icon) | 定位图标 |
| [`agent/{agent}/ability-icon/{ability}`](https://cdn.communitydragon.org/val/latest/agent/gekko/ability-icon/q) | 技能图标。`{ability}` 是按键（`q`、`e`、`c`、`x`）、`passive` 或技能的英文名 |
| [`agent/{agent}/data`](https://cdn.communitydragon.org/val/latest/agent/gekko/data?lang=zh_cn) | 英雄和技能 |
| [`agent/{agent}/model`](https://cdn.communitydragon.org/val/latest/agent/gekko/model) | 英雄的 [3D 模型](games/valorant-models.md)，带动画，GLB |
| [`agents`](https://cdn.communitydragon.org/val/latest/agents?lang=zh_cn) | 全部英雄 |

### 武器和皮肤

| 链接 | 内容 |
| --- | --- |
| [`weapon/{weapon}`](https://cdn.communitydragon.org/val/latest/weapon/vandal) | 武器图片 |
| [`weapon/{weapon}/icon`](https://cdn.communitydragon.org/val/latest/weapon/vandal/icon) | 击杀信息里的武器图标 |
| [`skin/{skin}`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal) | 皮肤图片 |
| [`skin/{skin}/level/{level}`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/level/1) | 某个等级的皮肤，从 1 开始。只有外观不同的等级才有图片 |
| [`skin/{skin}/colour/{colour}`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/colour/1) | 皮肤的炫彩。`{colour}` 是从 0 开始的序号、id 或英文名 |
| [`skin/{skin}/colour/{colour}/swatch`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/colour/1/swatch) | 选择炫彩时的小色块 |
| [`skin/{skin}/model`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/model) | 皮肤的 [3D 模型](games/valorant-models.md)，包含全部炫彩，GLB |
| [`theme/{theme}`](https://cdn.communitydragon.org/val/latest/theme/kuronami) | 皮肤系列的图片 |
| [`theme/{theme}/symbol`](https://cdn.communitydragon.org/val/latest/theme/kuronami/symbol) | 皮肤系列的标志 |
| [`tier/{tier}`](https://cdn.communitydragon.org/val/latest/tier/ultra) | 皮肤品质的图标 |

`colour` 也可以写成 `color`。列表是 [`weapons`](https://cdn.communitydragon.org/val/latest/weapons?lang=zh_cn)、[`skins`](https://cdn.communitydragon.org/val/latest/skins?lang=zh_cn)、[`themes`](https://cdn.communitydragon.org/val/latest/themes?lang=zh_cn) 和 [`tiers`](https://cdn.communitydragon.org/val/latest/tiers?lang=zh_cn)。单个条目在 `…/data`，例如 [`skin/prime-vandal/data`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/data?lang=zh_cn)。

### 收藏品

| 链接 | 内容 |
| --- | --- |
| [`card/{card}`](https://cdn.communitydragon.org/val/latest/card/signature-card) | 玩家卡面 |
| [`card/{card}/wide`](https://cdn.communitydragon.org/val/latest/card/signature-card/wide) | 横版卡面 |
| [`card/{card}/small`](https://cdn.communitydragon.org/val/latest/card/signature-card/small) | 小卡面 |
| [`spray/{spray}`](https://cdn.communitydragon.org/val/latest/spray/nap-stack-tower-spray) | 喷漆 |
| [`buddy/{buddy}`](https://cdn.communitydragon.org/val/latest/buddy/chilling-nugget-buddy) | 挂饰 |
| [`buddy/{buddy}/model`](https://cdn.communitydragon.org/val/latest/buddy/chilling-nugget-buddy/model) | 挂饰的 [3D 模型](games/valorant-models.md)，GLB |
| [`flex/{flex}`](https://cdn.communitydragon.org/val/latest/flex/boom-ball-flex) | 盘盘（Flex） |
| [`border/{border}`](https://cdn.communitydragon.org/val/latest/border/level-100-border) | 等级边框 |
| [`title/{title}/data`](https://cdn.communitydragon.org/val/latest/title/clown-title/data?lang=zh_cn) | 称号，没有图片 |

列表是 [`cards`](https://cdn.communitydragon.org/val/latest/cards?lang=zh_cn)、[`sprays`](https://cdn.communitydragon.org/val/latest/sprays?lang=zh_cn)、[`buddies`](https://cdn.communitydragon.org/val/latest/buddies?lang=zh_cn)、[`flex`](https://cdn.communitydragon.org/val/latest/flex?lang=zh_cn)、[`borders`](https://cdn.communitydragon.org/val/latest/borders?lang=zh_cn) 和 [`titles`](https://cdn.communitydragon.org/val/latest/titles?lang=zh_cn)，每一种都可以加上 `/data`。

### 地图、模式和段位

| 链接 | 内容 |
| --- | --- |
| [`map/{map}`](https://cdn.communitydragon.org/val/latest/map/ascent) | 地图图片。也可以写对局数据中地图路径的最后一段：`Triad` 就是隐世修所 |
| [`map/{map}/background`](https://cdn.communitydragon.org/val/latest/map/ascent/background) | 背景图 |
| [`map/{map}/preview`](https://cdn.communitydragon.org/val/latest/map/ascent/preview) | 小预览图 |
| [`map/{map}/minimap`](https://cdn.communitydragon.org/val/latest/map/ascent/minimap) | 俯视的小地图 |
| [`map/{map}/model`](https://cdn.communitydragon.org/val/latest/map/ascent/model) | [地图的 3D 模型](games/valorant-models.md#地图)，GLB |
| [`mode/{mode}`](https://cdn.communitydragon.org/val/latest/mode/deathmatch) | 模式图片 |
| [`mode/{mode}/icon`](https://cdn.communitydragon.org/val/latest/mode/deathmatch/icon) | 模式图标 |
| [`rank/{rank}`](https://cdn.communitydragon.org/val/latest/rank/radiant) | 段位。`{rank}` 是名称、id 或编号：`gold-1`、`12` |
| [`rank/{rank}/up`](https://cdn.communitydragon.org/val/latest/rank/radiant/up) | 段位上升的箭头，下降的是 `down` |
| [`shield/{shield}`](https://cdn.communitydragon.org/val/latest/shield/heavy-armor) | 护甲 |
| [`currency/{currency}`](https://cdn.communitydragon.org/val/latest/currency/valorant-points) | 货币 |
| [`model/{key}`](https://cdn.communitydragon.org/val/latest/model/ak_afterglow_lv1) | 用键名找到任意 3D 模型，GLB |
| [`model/{key}/data`](https://cdn.communitydragon.org/val/latest/model/pandemic/data) | 列表里关于某一个模型的内容：动画、部件和贴图 |
| [`models`](https://cdn.communitydragon.org/val/latest/models) | 全部模型和它们的键名，从 `13.11.00.6022148` 开始。地图的列表是 [`models/maps`](https://cdn.communitydragon.org/val/latest/models/maps) |
| [`names`](https://cdn.communitydragon.org/val/latest/names?lang=zh_cn) | 以上所有内容的名称 |

列表是 [`maps`](https://cdn.communitydragon.org/val/latest/maps?lang=zh_cn)、[`modes`](https://cdn.communitydragon.org/val/latest/modes?lang=zh_cn)、[`ranks`](https://cdn.communitydragon.org/val/latest/ranks?lang=zh_cn)、[`shields`](https://cdn.communitydragon.org/val/latest/shields?lang=zh_cn) 和 [`currencies`](https://cdn.communitydragon.org/val/latest/currencies?lang=zh_cn)，每一种都可以加上 `/data`。

### 赛季、通行证和皮肤套装

| 链接 | 内容 |
| --- | --- |
| [`season/{season}/data`](https://cdn.communitydragon.org/val/latest/season/v26-act-vi/data?lang=zh_cn) | 赛季或其中一幕，带起止时间。`{season}` 是标题、id 或 UUID |
| [`pass/{pass}/data`](https://cdn.communitydragon.org/val/latest/pass/gekko-gear/data?lang=zh_cn) | 战斗通行证、活动通行证或英雄装备，带全部奖励 |
| [`event/{event}/data`](https://cdn.communitydragon.org/val/latest/event/2022-recall-pass/data?lang=zh_cn) | 活动，带起止时间 |
| [`mission/{mission}/data`](https://cdn.communitydragon.org/val/latest/mission/abilitiesmission/data?lang=zh_cn) | 任务。很多任务的名称相同，请用 id |
| [`bundle/{bundle}`](https://cdn.communitydragon.org/val/latest/bundle/prime) | 商店里皮肤套装的图片。加上 `/featured` 是商店主推位的图片，[战队套装](https://cdn.communitydragon.org/val/latest/bundle/vct-x-g2/logo)加上 `/logo` 是队标 |

列表是 [`seasons`](https://cdn.communitydragon.org/val/latest/seasons?lang=zh_cn)、[`passes`](https://cdn.communitydragon.org/val/latest/passes?lang=zh_cn)、[`events`](https://cdn.communitydragon.org/val/latest/events?lang=zh_cn)、[`missions`](https://cdn.communitydragon.org/val/latest/missions?lang=zh_cn) 和 [`bundles`](https://cdn.communitydragon.org/val/latest/bundles?lang=zh_cn)。

## 2XKO

链接以 `/2xko/latest/` 开头，数据来自[这些文件](games/2xko-fighters.md)。图片都是 PNG。中文数据请用 `zh_cn`，游戏本身没有简体中文，[内容由繁体中文转换而来](games/2xko-fighters.md#语言)。

| 链接 | 内容 |
| --- | --- |
| [`fighter/{fighter}/square`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/square) | 方形头像 |
| [`fighter/{fighter}/portrait`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/portrait) | 立绘。加上 `/grey`、`/wide`、`/screen` 或 `/talking` 可以得到其他几种 |
| [`fighter/{fighter}/data`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/data?lang=zh_cn) | 角色和全部招式 |
| [`fighter/{fighter}/model`](https://cdn.communitydragon.org/2xko/latest/fighter/ahri/model) | 角色的 [3D 模型](games/2xko-models.md)，带动画和全部炫彩，GLB。皮肤的模型是 `skin/{skin}/model`：[例子](https://cdn.communitydragon.org/2xko/latest/skin/snow-moon-ahri/model) |
| [`fighters`](https://cdn.communitydragon.org/2xko/latest/fighters?lang=zh_cn) | 全部角色 |
| [`skin/{skin}`](https://cdn.communitydragon.org/2xko/latest/skin/snow-moon-ahri) | 皮肤 |
| [`taunt/{taunt}`](https://cdn.communitydragon.org/2xko/latest/taunt/tea-time) | 嘲讽 |
| [`finisher/{finisher}`](https://cdn.communitydragon.org/2xko/latest/finisher/arcade-game-over) | 终结特效 |
| [`sticker/{sticker}`](https://cdn.communitydragon.org/2xko/latest/sticker/if-you-dare) | 贴纸 |
| [`sticker/{sticker}/sheet`](https://cdn.communitydragon.org/2xko/latest/sticker/mind-blown/sheet) | 动态贴纸的全部画面，排在一张图里 |
| [`card/{card}`](https://cdn.communitydragon.org/2xko/latest/card/pool-party-senna) | 玩家卡面 |
| [`card/{card}/icon`](https://cdn.communitydragon.org/2xko/latest/card/pool-party-senna/icon) | 卡面图标 |
| [`card/{card}/background`](https://cdn.communitydragon.org/2xko/latest/card/high-arcana-vi/background) | 动态卡面的背景，前景是 `foreground`。动态卡面没有完整的单张图片 |
| [`title/{title}/data`](https://cdn.communitydragon.org/2xko/latest/title/local-legend/data?lang=zh_cn) | 称号，没有图片 |
| [`avatar/{avatar}`](https://cdn.communitydragon.org/2xko/latest/avatar/arctic-fox-tail) | 虚拟形象的部件 |
| [`emote/{emote}`](https://cdn.communitydragon.org/2xko/latest/emote/peace-out) | 表情动作 |
| [`fuse/{fuse}`](https://cdn.communitydragon.org/2xko/latest/fuse/double-down) | 引信 |
| [`stage/{stage}`](https://cdn.communitydragon.org/2xko/latest/stage/the-stage) | 场景。加上 `/icon` 是小图 |
| [`stage/{stage}/model`](https://cdn.communitydragon.org/2xko/latest/stage/the-stage/model) | [场景的 3D 模型](games/2xko-models.md#场景)，GLB |
| [`model/{key}`](https://cdn.communitydragon.org/2xko/latest/model/akalibase_kunai) | 角色所用道具的 3D 模型，GLB |
| [`model/{key}/data`](https://cdn.communitydragon.org/2xko/latest/model/jinxbase/data) | 列表里关于某一个模型的内容：动画、部件和贴图 |
| [`models`](https://cdn.communitydragon.org/2xko/latest/models) | 全部模型和它们的代号（`key`），从 `1.3.3` 开始。场景的列表是 [`models/maps`](https://cdn.communitydragon.org/2xko/latest/models/maps) |
| [`names`](https://cdn.communitydragon.org/2xko/latest/names?lang=zh_cn) | 以上所有内容的名称 |

每一种都可以加上 `/data`，例如 [`skin/snow-moon-ahri/data`](https://cdn.communitydragon.org/2xko/latest/skin/snow-moon-ahri/data?lang=zh_cn)。列表是 [`skins`](https://cdn.communitydragon.org/2xko/latest/skins?lang=zh_cn)、[`taunts`](https://cdn.communitydragon.org/2xko/latest/taunts?lang=zh_cn)、[`finishers`](https://cdn.communitydragon.org/2xko/latest/finishers?lang=zh_cn)、[`stickers`](https://cdn.communitydragon.org/2xko/latest/stickers?lang=zh_cn)、[`cards`](https://cdn.communitydragon.org/2xko/latest/cards?lang=zh_cn)、[`titles`](https://cdn.communitydragon.org/2xko/latest/titles?lang=zh_cn)、[`avatar`](https://cdn.communitydragon.org/2xko/latest/avatar?lang=zh_cn)、[`emotes`](https://cdn.communitydragon.org/2xko/latest/emotes?lang=zh_cn)、[`fuses`](https://cdn.communitydragon.org/2xko/latest/fuses?lang=zh_cn) 和 [`stages`](https://cdn.communitydragon.org/2xko/latest/stages?lang=zh_cn)。

## 符文大地传说

链接以 `/lor/latest/` 开头，数据来自[这些文件](games/runeterra-cards.md)。图片都是 PNG。

### 卡牌

| 链接 | 内容 |
| --- | --- |
| [`card/{card}/art`](https://cdn.communitydragon.org/lor/latest/card/01PZ040/art) | 卡牌原画，不含卡框和文字 |
| [`card/{card}/data`](https://cdn.communitydragon.org/lor/latest/card/01PZ040/data?lang=zh_cn) | 卡牌和它的说明 |
| [`cards`](https://cdn.communitydragon.org/lor/latest/cards?lang=zh_cn) | 全部卡牌 |
| [`region/{region}`](https://cdn.communitydragon.org/lor/latest/region/demacia) | 阵营图标。加上 `/grey` 是灰色的 |
| [`set/{set}`](https://cdn.communitydragon.org/lor/latest/set/foundations) | 系列图标 |
| [`keyword/{keyword}`](https://cdn.communitydragon.org/lor/latest/keyword/elusive) | 关键词图标。大多数关键词没有图标 |

`{card}` 最好用卡牌代码，例如 `01PZ040`，因为很多卡牌同名。列表是 [`regions`](https://cdn.communitydragon.org/lor/latest/regions?lang=zh_cn)、[`sets`](https://cdn.communitydragon.org/lor/latest/sets?lang=zh_cn)、[`keywords`](https://cdn.communitydragon.org/lor/latest/keywords?lang=zh_cn) 和 [`words`](https://cdn.communitydragon.org/lor/latest/words?lang=zh_cn)，单个条目在 `…/data`。

### 英雄之路

| 链接 | 内容 |
| --- | --- |
| [`champion/{champion}/splash-art`](https://cdn.communitydragon.org/lor/latest/champion/jinx/splash-art) | 英雄原画 |
| [`champion/{champion}/background`](https://cdn.communitydragon.org/lor/latest/champion/jinx/background) | 背景图 |
| [`champion/{champion}/data`](https://cdn.communitydragon.org/lor/latest/champion/jinx/data?lang=zh_cn) | 英雄和星级能力 |
| [`relic/{relic}`](https://cdn.communitydragon.org/lor/latest/relic/ravenous-hydra) | 圣物 |
| [`power/{power}`](https://cdn.communitydragon.org/lor/latest/power/stance-mastery-ii) | 能力 |
| [`item/{item}`](https://cdn.communitydragon.org/lor/latest/item/brain-worm) | 装在卡牌上的道具 |
| [`rune/{rune}`](https://cdn.communitydragon.org/lor/latest/rune/gemcrafting) | 符文 |
| [`adventure/{adventure}`](https://cdn.communitydragon.org/lor/latest/adventure/the-star-forger) | 冒险 |
| [`encounter/{encounter}/data`](https://cdn.communitydragon.org/lor/latest/encounter/back-alley-barkeep/data?lang=zh_cn) | 遭遇，没有图片 |
| [`names`](https://cdn.communitydragon.org/lor/latest/names?lang=zh_cn) | 以上所有内容的名称 |

每一种都可以加上 `/data`。列表是 [`champions`](https://cdn.communitydragon.org/lor/latest/champions?lang=zh_cn)、[`relics`](https://cdn.communitydragon.org/lor/latest/relics?lang=zh_cn)、[`powers`](https://cdn.communitydragon.org/lor/latest/powers?lang=zh_cn)、[`items`](https://cdn.communitydragon.org/lor/latest/items?lang=zh_cn)、[`runes`](https://cdn.communitydragon.org/lor/latest/runes?lang=zh_cn)、[`adventures`](https://cdn.communitydragon.org/lor/latest/adventures?lang=zh_cn) 和 [`encounters`](https://cdn.communitydragon.org/lor/latest/encounters?lang=zh_cn)。

### 宠物、牌桌和其他收藏品

| 链接 | 内容 |
| --- | --- |
| [`guardian/{guardian}`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth) | 宠物。加 `/portrait` 得到大图，加 `/background` 得到背景 |
| [`board/{board}`](https://cdn.communitydragon.org/lor/latest/board/hextech-lab) | 牌桌。加 `/background` 得到加载画面 |
| [`guardian/{guardian}/model`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model) | [3D 模型](games/runeterra-models.md)，带动画，GLB。牌桌用 `board/{board}/model` |
| [`cardback/{cardback}`](https://cdn.communitydragon.org/lor/latest/cardback/ionia-card-back) | 卡背 |
| [`emote/{emote}`](https://cdn.communitydragon.org/lor/latest/emote/sad-poro) | 表情 |
| [`icon/{icon}`](https://cdn.communitydragon.org/lor/latest/icon/dravens-biggest-fan) | 头像 |
| [`model/{key}`](https://cdn.communitydragon.org/lor/latest/model/guardian_chip) | 用键名找到任意 3D 模型，GLB。[`models`](https://cdn.communitydragon.org/lor/latest/models) 是带键名的列表，从 `7.11.16` 开始 |
| [`model/{key}/data`](https://cdn.communitydragon.org/lor/latest/model/guardian_sandfox/data) | 列表里关于某一个模型的内容：动画、部件和贴图 |

数据来自[这些文件](games/runeterra-collectibles.md)，每一种都可以加 `/data`。列表在 [`guardians`](https://cdn.communitydragon.org/lor/latest/guardians)、[`boards`](https://cdn.communitydragon.org/lor/latest/boards)、[`cardbacks`](https://cdn.communitydragon.org/lor/latest/cardbacks)、[`emotes`](https://cdn.communitydragon.org/lor/latest/emotes) 和 [`icons`](https://cdn.communitydragon.org/lor/latest/icons)。

## 选项

- **语言**。数据和语音可以加 `?lang=zh_cn`，默认是英文。语言写错会得到 400，并列出可用的语言。图片不分语言；对其他游戏的图片，`?lang=` 的作用是让链接里可以写那种语言的名称。
- **中文版**。在 `https://cdn.communitydragon.cn/` 下，数据和语音不加 `?lang=` 也是简体中文，链接里还可以直接写中文名：[`/latest/champion/齐天大圣/square`](https://cdn.communitydragon.cn/latest/champion/%E9%BD%90%E5%A4%A9%E5%A4%A7%E5%9C%A3/square)。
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

```js
const answer = await fetch("https://cdn.communitydragon.org/latest/champion/ahri/numbers?lang=zh_cn");
if (!answer.ok) throw new Error((await answer.json()).message); // 缺少的是什么，在哪个版本里
answer.headers.get("x-version"); // "16.24"
const ahri = await answer.json();
```

## 给程序使用

- [`/openapi.json`](https://cdn.communitydragon.org/openapi.json) 用 OpenAPI 格式描述全部链接。可以用工具直接生成客户端代码，例如 `npx openapi-typescript https://cdn.communitydragon.org/openapi.json -o cdragon.d.ts`，也可以导入 Postman 或 Insomnia 试用。
- [`/endpoints`](https://cdn.communitydragon.org/endpoints) 用 JSON 列出英雄联盟的所有链接，[`/endpoints/categorized`](https://cdn.communitydragon.org/endpoints/categorized) 还带有名称和分组。其他游戏要加上游戏的写法：[`/endpoints/tft`](https://cdn.communitydragon.org/endpoints/tft) 和 [`/endpoints/tft/categorized`](https://cdn.communitydragon.org/endpoints/tft/categorized)。
- [`/patches`](https://cdn.communitydragon.org/patches) 是拳头从第 7 赛季起的英雄联盟版本列表。新版本可能已经在列表里，但文件还没有准备好。
- `/links/{game}/{version}/{path}` 可以查到哪些短链接指向某个文件。`{path}` 是文件在 raw（`lol`）或 static（`tft`、`val`、`2xko`、`lor`）上的路径，不含版本：[示例](https://cdn.communitydragon.org/links/lol/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/103.png)。最合适的链接排在最前面，没有短链接时列表为空。指向 JSON 的链接不会列出。

根据版本不同，副本会保留[一小时到 30 天](getting-started/caching.md#文件会缓存多久)。

## 用 cdn 还是 raw？

知道 id 或名称、只想要一张图片时，用 cdn。反正要读 JSON 时，用 [raw](getting-started/hosts.md#raw)，其他游戏用 [static](getting-started/hosts.md#static)：路径就在 JSON 里，而且文件多得多。
