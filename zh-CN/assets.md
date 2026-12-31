---
title: 图片和其他文件在哪里
description: 大家最常找的文件夹的直接链接，从原画、段位徽章到鼠标指针，以及这里没有的内容。
order: 60
---

# 图片和其他文件在哪里

客户端和游戏文件里有大量素材，这一页列出大家最常找的文件夹。链接都指向 `latest`，需要旧版本时，把它换成版本号。

拳头有时会移动文件。在程序里，请尽量从 JSON 文件里读取路径，做法见[资源路径](getting-started/asset-paths.md)。

> [!TIP]
> 这里没有列出？请在 [explore](https://explore.communitydragon.cn/lol/latest/) 上搜索，或者在某个版本的[完整文件清单](https://raw.communitydragon.org/latest/cdragon/files.exported.txt)里查找。要下载整个文件夹，见[批量下载](getting-started/bulk-downloads.md)。

## 查找图片

有图标或截图吗？把要找的部分裁下来，直接放在请求正文里发给 explore。支持 PNG、JPEG、WebP、AVIF 和 GIF，文件最大 4 MB，图片最多 4000 万像素。上传的图片只用于这次查找。

```sh
curl --data-binary @icon.png 'https://explore.communitydragon.cn/find?game=lol&limit=5'
```

也可以用自己的语言描述记得的画面。

```sh
curl -G --data-urlencode 'q=带翅膀的蓝色宝剑' 'https://explore.communitydragon.cn/find'
```

要找相似的图片，把 `q` 换成 `like`，例如 `like=lol/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/103.png`。

默认搜索各游戏的最新版本，最多返回 10 条结果。可把 `limit` 设为 1 到 50，或用 `game` 限定游戏（`lol`、`tft`、`val`、`2xko` 或 `lor`）。

`found` 中的每一项都有游戏 `game`、版本 `version`、路径 `path`、宽度 `width` 和高度 `height`。打开 `https://explore.communitydragon.cn/{game}/{version}/{path}` 就能看到文件。同一张图的其他路径列在 `same` 里。同一张图的其他尺寸或格式列在 `copies` 里，最大的一张排在最前面。用 `like` 查找时，`asked` 里是你给出的那张图片的信息。上传图片时，`match` 达到 0.88 通常表示找到了原图。分数较低的结果和文字搜索的结果供你查找相似图片。

## 常用图片的短链接

如果你的代码是用 id 或名称拼路径，请改用 [cdn 短链接](cdn.md)。它直接接受[对局数据](league/riot-api.md#每个字段对应的短链接)里的 id 和名称，拳头移动文件后也仍然有效。

| 路径里有 | 改用 `https://cdn.communitydragon.org/{patch}/` 加上 |
| --- | --- |
| `champion-icons` | [`champion/103/square`](https://cdn.communitydragon.org/latest/champion/103/square)，id、名称或别名都可以：`62`、`wukong`、`MonkeyKing` |
| `champion-splashes` | [`champion/ahri/splash-art/centered`](https://cdn.communitydragon.org/latest/champion/ahri/splash-art/centered)，英雄居中的原画 |
| `hud/icons2d` | [`champion/ahri/ability-icon/q`](https://cdn.communitydragon.org/latest/champion/ahri/ability-icon/q)，技能图标 |
| `items/icons2d` | [`item/3089`](https://cdn.communitydragon.org/latest/item/3089) |
| `perk-images` | [`perk/8112`](https://cdn.communitydragon.org/latest/perk/8112)，属性碎片是 [`stat-mod/5008`](https://cdn.communitydragon.org/latest/stat-mod/5008) |
| `ranked-emblem` | [`rank/gold`](https://cdn.communitydragon.org/latest/rank/gold) |
| `ranked-mini-crests` | [`rank/gold/crest`](https://cdn.communitydragon.org/latest/rank/gold/crest)，小号图标，SVG |
| `position-selector` | [`position/jungle`](https://cdn.communitydragon.org/latest/position/jungle)，分路位置，SVG |
| `roleicon` | [`class/mage`](https://cdn.communitydragon.org/latest/class/mage)，英雄定位，例如法师或坦克 |
| `ux/minimap/icons` | [`objective/FIRE_DRAGON`](https://cdn.communitydragon.org/latest/objective/FIRE_DRAGON)，小龙、纳什男爵、防御塔和野怪，用对局数据里的名称。它们的位置见[地图上的位置](league/map-places.md) |

## 客户端路径

客户端的大多数路径形如 `plugins/{plugin}/{region}/{language}/…`：

- `{plugin}` 是客户端的一个部分。`rcp-be-lol-game-data` 是公用的数据和图片，名字里带 `fe` 的是界面。
- `{region}` 是地区，例如 `euw`，或者 `global`。
- `{language}` 是[语言](getting-started/locales.md)，例如 `zh_cn`，或者 `default`。

客户端会先找自己地区和语言的文件，找不到再用 `global/default`。拳头用这种方式做翻译，也用它在某些国家和地区显示不同的图片。

## 英雄和皮肤

| 内容 | 位置 |
| --- | --- |
| 方形头像 | [`v1/champion-icons/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/) |
| 所有皮肤的原画和裁切图 | [`assets/characters/{name}/skins/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/akali/skins/)，准确路径在 [`v1/skins.json`](league/skins.md) 里 |
| 载入界面的图片 | 同一个文件夹，或者 [`game/assets/characters/{name}/skins/`](https://raw.communitydragon.cn/latest/game/assets/characters/lux/skins/) |
| 限定皮肤的载入边框 | 在皮肤的文件夹里，例如 [`rivenloadscreen_16_le.jpg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/riven/skins/skin16/rivenloadscreen_16_le.jpg) |
| 游戏里的圆形和方形头像 | [`game/assets/characters/{name}/hud/`](https://raw.communitydragon.cn/latest/game/assets/characters/lux/hud/) |
| 技能图标，包括所有形态 | [`game/assets/characters/{name}/hud/icons2d/`](https://raw.communitydragon.cn/latest/game/assets/characters/khazix/hud/icons2d/) |
| 终极皮肤的个人主页背景，静态和动态 | [`v1/summoner-backdrops/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-backdrops/) |
| 炫彩图片 | [`v1/skins.json`](league/skins.md) 里的 `chromaPath` |
| 3D 模型 | [`cdragon/models/{皮肤 id}.glb`](league/models.md)，贴图和动画都在一个文件里。游戏的原始文件在 [`game/assets/characters/{name}/skins/`](https://raw.communitydragon.cn/latest/game/assets/characters/lux/skins/)：`.skn` 和每个模型的 `.obj`，从 16.24 开始还有骨骼（`.skl`）和动画（`.anm`）。[3D 查看器](https://explore.communitydragon.cn/lol/latest/game/data/characters/lux/?view=model)可以直接查看，并保存为 `.glb`。文件的说明见[模型和特效](league/effects.md) |
| 语音和音效 | [声音](sounds.md#英雄联盟) |
| 技能视频 | 在[英雄文件](league/champions.md)的 `abilityVideoPath` 前面加上 `https://d28xe8vt774jo5.cloudfront.net/`：[阿狸的 Q](https://d28xe8vt774jo5.cloudfront.net/champion-abilities/0103/ability_0103_Q1.webm)。这是拳头自己的服务器 |

## 装备、符文和图标

| 内容 | 位置 |
| --- | --- |
| 装备图标 | [`assets/items/icons2d/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/assets/items/icons2d/) |
| 符文图标 | [`v1/perk-images/styles/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/v1/perk-images/styles/) |
| 属性碎片 | [`v1/perk-images/statmods/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/v1/perk-images/statmods/) |
| 召唤师图标 | [`v1/profile-icons/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/v1/profile-icons/) |
| 增益、减益和召唤师技能 | [`game/data/spells/icons2d/`](https://raw.communitydragon.cn/latest/game/data/spells/icons2d/) |
| 位置（分路）图标 | [PNG](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-clash/global/default/assets/images/position-selector/positions/)、[SVG](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-static-assets/global/default/svg/)，都有多种颜色 |
| 金币、补刀等对局记录图标 | [`rcp-fe-lol-match-history`](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-match-history/global/default/)，例如[金币](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-match-history/global/default/icon_gold.png)和[补刀](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-match-history/global/default/icon_minions.png) |

## 段位、挑战和英雄成就

| 内容 | 位置 |
| --- | --- |
| 段位徽章 | [`images/ranked-emblem/`](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-emblem/)，例如[翡翠](https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-emblem/emblem-emerald.png) |
| 小号段位图标 | [`images/ranked-mini-crests/`](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-mini-crests/)，有 PNG 和 SVG |
| 头像周围的段位边框 | [`game/assets/loadouts/regalia/crests/ranked/`](https://raw.communitydragon.cn/latest/game/assets/loadouts/regalia/crests/ranked/) |
| 晋级动画 | [`videos/`](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-static-assets/global/default/videos/) |
| 召唤师等级边框 | [`images/uikit/themed-borders/`](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-static-assets/global/default/images/uikit/themed-borders/) |
| 英雄成就 | [`game/assets/ux/mastery/legendarychampionmastery/`](https://raw.communitydragon.cn/latest/game/assets/ux/mastery/legendarychampionmastery/) |
| 挑战 | [`images/challenges-shared/`](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-static-assets/global/default/images/challenges-shared/)，徽章的说明见[其他外观内容](league/cosmetics.md#挑战) |

## 英雄联盟的其他文件

| 内容 | 位置 |
| --- | --- |
| 守卫皮肤 | [`wardskinimages/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/content/src/leagueclient/wardskinimages/) |
| 表情 | [`assets/loadouts/summoneremotes/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/assets/loadouts/summoneremotes/) |
| 旗帜 | [`assets/loadouts/summonerbanners/flags/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/assets/loadouts/summonerbanners/flags/) |
| 战利品 | [战利品界面的图标](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-loot/global/default/assets/loot_item_icons/)，[法球、宝箱等](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/assets/loot/) |
| 任务 | [`assets/missions/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/assets/missions/) |
| 游戏模式的图标和房间图片 | [`gamemodeassets/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/content/src/leagueclient/gamemodeassets/) |
| 载入界面的背景 | [`game/assets/ux/loadingscreen/`](https://raw.communitydragon.cn/latest/game/assets/ux/loadingscreen/) |
| 游戏里的播报 | [`game/assets/ux/announcements/`](https://raw.communitydragon.cn/latest/game/assets/ux/announcements/) |
| 鼠标指针 | [`game/assets/ux/cursors/`](https://raw.communitydragon.cn/latest/game/assets/ux/cursors/) |
| 字体 | 游戏的 [`game/assets/ux/fonts/`](https://raw.communitydragon.cn/latest/game/assets/ux/fonts/)，客户端的 [`rcp-fe-lol-typekit`](https://raw.communitydragon.cn/latest/plugins/rcp-fe-lol-typekit/global/default/fonts/)（Beaufort 和 Spiegel）。在 explore 上点开字体，可以看到字形和许可信息 |
| 往期活动的图片 | [universe.communitydragon.org/events](https://universe.communitydragon.org/events/)，按年份整理，页面是英文 |

## 云顶之弈

| 内容 | 位置 |
| --- | --- |
| 商店里的弈子图片 | [`game/assets/ux/tft/championsplashes/`](https://raw.communitydragon.cn/latest/game/assets/ux/tft/championsplashes/) |
| 羁绊图标 | [`game/assets/ux/traiticons/`](https://raw.communitydragon.cn/latest/game/assets/ux/traiticons/) |
| 小小英雄 | [`assets/loadouts/companions/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/assets/loadouts/companions/) |
| 棋盘 | [`assets/loadouts/tftmapskins/`](https://raw.communitydragon.cn/latest/plugins/rcp-be-lol-game-data/global/default/assets/loadouts/tftmapskins/)，也有 [3D 版本](league/maps.md) |
| 界面素材 | [`game/assets/ux/tft/`](https://raw.communitydragon.cn/latest/game/assets/ux/tft/) |

第 19 赛季的图片在[独立客户端](games/tft.md#独立客户端)的文件里。

## 从大图里取出小图

游戏会把许多小的界面图片拼成一张大图，也就是图集。它们在 `game/uiautoatlas/` 里。图集的说明文件路径相同，只是没有 `uiautoatlas/`，并以 `.cdtb.json` 结尾：

| | 例子 |
| --- | --- |
| 图集 | [`game/uiautoatlas/clientstates/loadingscreen/ux/loadingscreenclassic/atlas_0.png`](https://raw.communitydragon.org/latest/game/uiautoatlas/clientstates/loadingscreen/ux/loadingscreenclassic/atlas_0.png) |
| 说明文件 | [`game/clientstates/loadingscreen/ux/loadingscreenclassic.cdtb.json`](https://raw.communitydragon.org/latest/game/clientstates/loadingscreen/ux/loadingscreenclassic.cdtb.json) |

说明文件列出每张小图的名称，以及左上角和右下角的位置，用占宽度和高度的比例表示，在 0 到 1 之间。用 [Pillow](https://pypi.org/project/pillow/) 可以把它们全部裁出来：

```python
import io, json, pathlib, urllib.request
from PIL import Image

GAME = "https://raw.communitydragon.org/latest/game/"

def read(path):
    request = urllib.request.Request(GAME + path, headers={"User-Agent": "my-icon-tool"})
    return urllib.request.urlopen(request).read()

sprites = json.loads(read("clientstates/loadingscreen/ux/loadingscreenclassic.cdtb.json"))
sheets = {path: Image.open(io.BytesIO(read(path))) for path in {s["atlasPath"] for s in sprites.values()}}

for name, s in sprites.items():
    sheet = sheets[s["atlasPath"]]
    box = (s["startX"] * sheet.width, s["startY"] * sheet.height, s["endX"] * sheet.width, s["endY"] * sheet.height)
    sheet.crop([round(n) for n in box]).save(pathlib.Path(name).with_suffix(".png").name)
```

## CommunityDragon 没有的内容

| 内容 | 原因，以及去哪里找 |
| --- | --- |
| 价格、折扣和礼包 | 商城运行在拳头的服务器上，不在游戏文件里 |
| 对局数据、玩家和胜率 | 使用 [Riot API](https://developer.riotgames.com/) |
| 16.24 以前的 3D 地图、骨骼和动画 | 不提供。可以用 [CDTB](https://github.com/CommunityDragon/CDTB) 从自己安装的游戏里提取 |
| 新闻和当前活动的页面 | 客户端是从拳头的网站上读取的 |
| 今后版本的更新日期 | 见拳头的[更新时间表](https://support.riotgames.com/en-us/league-of-legends/gameplay/patch-schedule-league-of-legends)（英文，国服的时间可能不同）。以往版本的日期在我们的 [`versions.json`](getting-started/patches.md#怎样知道新版本已经准备好) 里 |

## 旧文件夹

从游戏里删除的文件，仍然保留在当时版本的文件夹里。例如 2019 年以前的段位徽章在 [`8.23`](https://raw.communitydragon.cn/8.23/plugins/rcp-fe-lol-league-tier-names/global/default/assets/images/ranked-crests/) 里，还有对应的[晋级动画](https://raw.communitydragon.cn/8.23/plugins/rcp-fe-lol-leagues/global/default/videos/)。
