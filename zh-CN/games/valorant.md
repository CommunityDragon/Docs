---
title: 无畏契约
description: 无畏契约的图片、文本和声音，以及路径里英雄、地图和武器的内部代号。
order: 2
---

# 无畏契约

> [!TIP]
> 英雄和技能、皮肤、地图和全部收藏品有整理好的小文件：[无畏契约英雄、皮肤与收藏品](valorant-agents.md)，以及[赛季、通行证和套装](valorant-seasons.md)。[无畏契约对局数据](valorant-match-data.md)介绍怎样把对局里的 id 变成名称，把击杀画到小地图上。英雄、武器皮肤和挂饰还有 [3D 模型](valorant-models.md)。这一页介绍的是游戏自己的文件。

在 [explore.communitydragon.cn/val](https://explore.communitydragon.cn/val/latest/) 浏览文件，在程序里从 `static.communitydragon.org/val/latest/` 读取。几乎所有内容都在 [`shootergame/content/`](https://explore.communitydragon.cn/val/latest/shootergame/content/) 里：

| 文件夹 | 内容 |
| --- | --- |
| `characters/` | 英雄：贴图、特效、技能图标 |
| `equippables/` | 武器和武器皮肤、挂饰 |
| `personalization/` | 玩家卡面、喷漆、称号等外观内容 |
| `ui/` | 图标、头像、菜单、小地图、段位 |
| `maps/`、`environment/` | 地图图片和贴图 |
| `localization/` | 全部文本 |
| `wwiseaudio/` | 音乐、音效和语音 |

这些文件里没有伤害、价格等数值。社区项目 [valorant-api.com](https://valorant-api.com/) 有武器的这些数值。它的 id 和我们整理好的文件相同，见[对照表](valorant-match-data.md#从-valorant-apicom-迁移)。

## 图片

所有地址都以 `https://static.communitydragon.org/val/latest/shootergame/content/` 开头。

| 图片 | 例子 |
| --- | --- |
| 英雄头像 | [`ui/shared/icons/character/thumbnails/tx_character_thumb_wraith.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/shared/icons/character/thumbnails/tx_character_thumb_wraith.png) |
| 英雄全身图 | [`ui/shared/icons/character/full_portraits/tx_character_fullportrait_wraith2.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/shared/icons/character/full_portraits/tx_character_fullportrait_wraith2.png) |
| 技能 | [`ui/ingame/hud/abilities/assets/shippingicons/wraith/tx_wraith_nearsightmissle.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/ingame/hud/abilities/assets/shippingicons/wraith/tx_wraith_nearsightmissle.png) |
| 小地图 | [`ui/ingame/minimap/maps/bonsai/tx_map_bonsai_revealed.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/ingame/minimap/maps/bonsai/tx_map_bonsai_revealed.png) |
| 段位 | [`ui/shared/competitive/competitivetiers/large/tx_competitivetier_large_10.png`](https://static.communitydragon.org/val/latest/shootergame/content/ui/shared/competitive/competitivetiers/large/tx_competitivetier_large_10.png) |
| 玩家卡面 | [`personalization/playercards/2024eoy_eventpass/concert/playercard_concert_l.png`](https://static.communitydragon.org/val/latest/shootergame/content/personalization/playercards/2024eoy_eventpass/concert/playercard_concert_l.png) |

玩家卡面有三种尺寸：`_s` 是方形，`_w` 是横向，`_l` 是竖向。

大多数文件名使用英雄或地图的内部代号，但也有例外：一些较新的文件用的是公开的英文名，例如 `tx_character_thumb_gekko.png`。请使用[整理好的文件](valorant-agents.md)里的路径，或者先看看文件夹。

## 内部代号

拳头给文件夹命名时，英雄和地图还没有正式名称。

### 英雄

| 英雄 | 文件夹 | 英雄 | 文件夹 |
| --- | --- | --- | --- |
| 星礈（Astra） | `rift` | K/O（KAY/O） | `grenadier` |
| 铁臂（Breach） | `breach` | 奇乐（Killjoy） | `killjoy` |
| 炼狱（Brimstone） | `sarge` | 迷核（Miks） | `iris` |
| 尚勃勒（Chamber） | `deadeye` | 霓虹（Neon） | `sprinter` |
| 暮蝶（Clove） | `smonk` | 幽影（Omen） | `wraith` |
| 零（Cypher） | `gumshoe` | 不死鸟（Phoenix） | `phoenix` |
| 钢锁（Deadlock） | `cable` | 雷兹（Raze） | `clay` |
| 黑梦（Fade） | `bountyhunter` | 芮娜（Reyna） | `vampire` |
| 盖可（Gekko） | `aggrobot` | 贤者（Sage） | `thorne` |
| 海神（Harbor） | `mage` | 斯凯（Skye） | `guide` |
| 遐思（Hush） | `paprika` | 猎枭（Sova） | `hunter` |
| 壹决（Iso） | `sequoia` | 钛狐（Tejo） | `cashew` |
| 捷风（Jett） | `wushu` | 禁灭（Veto） | `pine` |
| 夜露（Yoru） | `stealth` | 蝰蛇（Viper） | `pandemic` |
| 幻棱（Waylay） | `terra` | 维斯（Vyse） | `nox` |

### 地图

| 地图 | 文件夹 | 地图 | 文件夹 |
| --- | --- | --- | --- |
| 幽邃地窟（Abyss） | `infinity` | 森寒冬港（Icebox） | `port` |
| 亚海悬城（Ascent） | `ascent` | 莲华古城（Lotus） | `jam` |
| 源工重镇（Bind） | `duality` | 深海明珠（Pearl） | `pitt` |
| 微风岛屿（Breeze） | `foxtrot` | 霓虹町（Split） | `bonsai` |
| 盐海矿镇（Corrode） | `rook` | 天枢云阙（Summit） | `plummet` |
| 裂变峡谷（Fracture） | `canyon` | 日落之城（Sunset） | `juliett` |
| 隐世修所（Haven） | `triad` | | |

团队死斗的地图在 `hurm/` 里：商街（District）是 `hurm_alley`，渔市（Drift）是 `hurm_helix`，乱次元（Glitch）是 `hurm_hightide`，古城（Kasbah）是 `hurm_bowl`，小镇（Piazza）是 `hurm_yard`。

### 武器

武器在 [`equippables/guns/`](https://explore.communitydragon.cn/val/latest/shootergame/content/equippables/guns/) 里：

| 武器 | 文件夹 | 武器 | 文件夹 |
| --- | --- | --- | --- |
| 战神（Ares） | `hvymachineguns/lmg` | 飞将（Marshal） | `sniperrifles/leversniper` |
| 追猎（Bandit） | `sidearms/compact` | 奥丁（Odin） | `hvymachineguns/hmg` |
| 雄鹿（Bucky） | `shotguns/pumpshotgun` | 冥驹（Operator） | `sniperrifles/boltsniper` |
| 獠犬（Bulldog） | `rifles/burst` | 莽侠（Outlaw） | `sniperrifles/doublesniper` |
| 标配（Classic） | `sidearms/basepistol` | 幻影（Phantom） | `rifles/carbine` |
| 狂怒（Frenzy） | `sidearms/autopistol` | 正义（Sheriff） | `sidearms/revolver` |
| 鬼魅（Ghost） | `sidearms/luger` | 短炮（Shorty） | `sidearms/slim` |
| 戍卫（Guardian） | `sniperrifles/dmr` | 骇灵（Spectre） | `submachineguns/mp5` |
| 判官（Judge） | `shotguns/autoshotgun` | 蜂刺（Stinger） | `submachineguns/vector` |
| 狂徒（Vandal） | `rifles/ak` | 悍狼（Warden） | `rifles/battlerifle` |

## 从 valorant-api.com 找到文件夹

大多数内容不需要找文件夹：[从 valorant-api.com 迁移](valorant-match-data.md#从-valorant-apicom-迁移)写明了它们在哪个整理好的文件里。如果需要游戏自己的文件，就用那里条目的 `assetPath`，或我们文件里的 `asset`。转成小写，去掉最后一段，就是我们这里的文件夹：

```js
const { data } = await (await fetch("https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=zh-CN")).json();

function folderOf(entry) {
  const parts = entry.assetPath.toLowerCase().split("/");
  return `https://explore.communitydragon.cn/val/latest/${parts.slice(0, -1).join("/")}/`;
}

folderOf(data.find((agent) => agent.displayName === "幽影"));
// https://explore.communitydragon.cn/val/latest/shootergame/content/characters/wraith/
```

在 `mapUrl` 里，`/Game/` 代表 `shootergame/content/`。所以 `/Game/Maps/Bonsai/Bonsai` 就是文件夹 `shootergame/content/maps/bonsai/`。

## 文本

[`shootergame/content/localization/game/zh-cn/game.json`](https://static.communitydragon.org/val/latest/shootergame/content/localization/game/zh-cn/game.json) 里是游戏的文本，一共有 18 种语言。文件是由分组组成的对象，每个分组又是由键和文本组成的对象：

```js
const url = "https://static.communitydragon.org/val/latest/shootergame/content/localization/game/zh-cn/game.json";
const texts = await (await fetch(url)).json();

texts.Wraith_Strings.DisplayName;          // "幽影"
texts.Wraith_Strings.Ability1_DisplayName; // "暗魇"
texts.Wraith_Strings.Ability1_Description; // "【装备】<whitebold>暗魇</>。按【射击】将其放出。…"
```

其他技能的键以 `GrenadeAbility_…` 和 `Ultimate_…` 开头。描述里带有 `<whitebold>…</>` 这样的标签，请去掉，或者换成自己的样式。

## 声音

语音、音乐和音效是 `wwiseaudio/` 里的 `.ogg` 文件，文件名是数字。每句语音是谁在什么时候说的、提到了谁，都写在[语音列表](../sounds.md#无畏契约)里。
