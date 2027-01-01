---
title: 更新日志
description: CommunityDragon 新增的文件和字段，以及地址的变化，最新的在最前面。
order: 2
---

# 更新日志

这一页记录的是我们自己的文件和地址。想知道某个版本在游戏里改了什么，请看[版本改动](league/changes.md)；想知道新版本什么时候可以使用，请用 [versions.json 和订阅源](getting-started/patches.md#怎样知道新版本已经准备好)。

## 2027 年 1 月 1 日

**所有游戏**

- explore 的地址更短了：正式服版本的页面现在直接在游戏目录下，例如 [`/lol/?view=skins`](https://explore.communitydragon.cn/lol/?view=skins)，不再是 `/lol/latest/?view=skins`。旧地址会自动跳转。其他版本的页面和所有文件的地址不变，`latest/` 仍然是正式服版本的文件夹。
- 每款游戏的首页（例如[云顶之弈](https://explore.communitydragon.cn/tft/)）现在列出了这款游戏的全部内容。在任何页面点击顶部的**工具**，也能打开同样的列表。

## 2026 年 12 月 31 日

**所有游戏**

- [以图搜图](getting-started/find-a-picture.md)：在 [explore](https://explore.communitydragon.cn/?view=find) 上粘贴截图或图标，或者用文字描述，就能知道是哪个文件。[程序也可以调用](assets.md#查找图片)。
- 五款游戏的[名称文件](league/names.md)新增了可选的 `search` 字段。现在可以用“狐狸”找阿狸，用 `jin kesi` 找金克丝，也可以在英文版里用 `ie` 找无尽之刃。
- [在你的网页里嵌入 3D 展示](getting-started/embed.md)：一行 HTML 就能展示五款游戏里任意一款的英雄、皮肤、模型或地图。在 [explore](https://explore.communitydragon.cn/) 的 3D 页面上点击**嵌入**即可获得代码。
- [透明背景的 3D 模型图片](getting-started/3d-models.md#模型的图片)：在 explore 的 3D 页面上点击**下载**，可以把当前画面保存为透明背景的 PNG，也可以把动画保存为透明背景的动态图片。
- 支持 Brotli 的程序（例如浏览器）[下载 JSON 文件](getting-started/caching.md#减少下载量)时，下载量只有昨天的一半到三分之一。文件内容没有变化。
- 旧版本里我们自己的文件，浏览器和 Cloudflare 现在[只缓存一小时，不再是一年](getting-started/caching.md#文件会缓存多久)，所以修正能及时生效。如果你最近几天保存过数字版本 `cdragon/` 文件夹里的文件，请重新下载：有些文件增加了字段。
- raw、explore 和 static 上的图片现在和游戏里的文件逐字节相同，大小也和[文件夹列表](getting-started/hosts.md#用-json-获取文件夹内容)一致。以前 Cloudflare 会重新压缩，大约小 2%。数字版本里，Cloudflare 已经保留的副本可能还会这样持续一段时间。
- [短链接](cdn.md)的每个返回结果都用 `X-Version` 写明来自哪个版本，404 的说明里也都有版本。
- 网页脚本请求不存在的文件时，现在能读到 404。以前浏览器只会提示请求被拦截（CORS）。
- [只打包你需要的图片](getting-started/bulk-downloads.md#下载一类图片)：在 explore 上筛选列表后点击**图片**，或在地址后面加上 `?ids=`。
- 在 explore 上，云顶之弈的弈子、装备、强化符文和羁绊，符文大地传说的卡牌和英雄，以及 2XKO 和无畏契约的英雄，页面末尾现在会列出[各版本的改动](league/changes.md)，例如[符文大地传说的金克丝](https://explore.communitydragon.cn/lor/?view=cards&champion=Jinx)。
- 在 explore 上点开字体文件，现在可以看到字形和许可信息，例如 [Beaufort](https://explore.communitydragon.cn/lol/latest/plugins/rcp-fe-lol-typekit/global/default/fonts/beaufort/)。
- 从声音页面保存的语音，文件名里现在带有语言。
- 不必下载整个列表，按 key 就能得到单个 3D 模型的动画、部件和贴图信息：[`/tft/latest/model/yuumicat/data`](https://cdn.communitydragon.org/tft/latest/model/yuumicat/data)，无畏契约、2XKO 和符文大地传说的写法相同。

**英雄联盟**

- [每款皮肤的专属内容](league/collection.md#皮肤的专属内容)：语音、音效、回城和其他动画、特效，从 `8.2` 起的每个版本都有。皮肤文件新增了 `own` 字段，`cdragon/skin-assets/{英雄}.json` 写明具体是哪些文件、来自哪款皮肤。在 explore 上点一下就能看到[有专属回城的皮肤](https://explore.communitydragon.cn/lol/?view=skins&own=recall)。
- 每个技能的[真实距离和瞄准方式](league/ability-numbers.md#瞄准和移动)：施法距离 `castRange`、游戏里显示的距离 `displayRange`、瞄准方式 `targeting`、提前输入的时间 `queueThreshold`，以及哪些阶段可以取消。弹道也有自己的 `castRange`。`range` 和 `width` 的含义不变，文档现在写明 `width` 是半宽。
- [英雄的体型](league/ability-numbers.md#基础属性)：`gameplayRadius`、`collisionRadius`、`selectionRadius`、`selectionHeight` 和 `acquisitionRange`。[其他单位](league/units.md#数值)也有，[版本改动](league/changes.md#一个版本的数值)里也会列出。
- 英雄的[每一种普通攻击](league/ability-numbers.md#各种普通攻击)都在 `attacks` 里，包括暴击和额外攻击，以及它们的时间和速度。
- 更正：克烈的[资源](league/ability-numbers.md#英雄)是勇气，弗拉基米尔是猩红冲刺，瑟提是豪意。佛耶戈和卑尔维斯不再有法力值。德莱文的普攻现在有弹道速度。
- 英雄联盟和云顶之弈的[游戏界面](league/interface.md)：每个图标、边框和按钮都有单独的 PNG，例如[请求视野信号](https://raw.communitydragon.org/16.24/cdragon/interface/assets/ux/menu/radialwheel/pingicon_wheel_needvision.png)；从商店到记分板，每个界面也都有数据文件，写明各部分的位置、图片和文字。12.12 以来的每个版本都有。在 [explore](https://explore.communitydragon.cn/lol/?view=interface) 上可以按名称查找图片，还能看到画出来的界面。
- [版本对游戏界面的改动](league/interface.md#版本改动)：哪些图片和界面是新增、改动或移除的。从[测试服的文件](https://raw.communitydragon.org/pbe/cdragon/interface/changes.json)可以看到即将上线的内容。
- [野怪、小兵和防御塔](league/units.md)：地图上除英雄以外所有单位的生命值、攻击力、金币、经验、图片、营地和 3D 模型，8.2 以来的每个版本都有。[explore](https://explore.communitydragon.cn/lol/?view=numbers&show=units) 上还能看到每个版本改了什么。
- 每个单位都有[短链接](league/units.md#单个单位)，例如 [`/latest/unit/baron/data`](https://cdn.communitydragon.org/latest/unit/baron/data)。
- 单个[装备](https://cdn.communitydragon.org/latest/item/3078/numbers?lang=zh_cn)、[英雄](https://cdn.communitydragon.org/latest/champion/ahri/numbers?lang=zh_cn)、[符文](https://cdn.communitydragon.org/latest/perk/8112/numbers?lang=zh_cn)和[强化符文](https://cdn.communitydragon.org/latest/augment/1141/numbers?lang=zh_cn)的真实数值也有短链接，例如 `/latest/item/3078/numbers`。
- 英雄联盟的[短链接](cdn.md)前面现在也可以加上 `lol`，和其他游戏的写法一样：[`/lol/latest/champion/ahri/square`](https://cdn.communitydragon.org/lol/latest/champion/ahri/square)。
- 装备、强化符文和英雄文件开头的 `words` 里有[各个模式的名称](league/item-numbers.md#模式的名称)，每种语言都有：`CHERRY` 是“斗魂竞技场”。
- 皮肤文件开头的 `words` 里有[各个稀有度的宝石图标](league/collection.md#皮肤)。
- explore 上可以用[一张表格查看全部英雄](https://explore.communitydragon.cn/lol/?view=numbers&as=table)：按任意属性排序，可选任意等级，也可以选几个[并排对比](https://explore.communitydragon.cn/lol/?view=numbers&as=side&compare=ahri,akali,garen)。[装备](https://explore.communitydragon.cn/lol/?view=numbers&show=items&as=table)和[云顶之弈弈子](https://explore.communitydragon.cn/tft/?view=tftset&as=table)也有同样的表格，旧版本同样可用。点击**复制表格**可以粘贴到 Excel 或 WPS 表格里，[无畏契约的武器表格](https://explore.communitydragon.cn/val/?view=agents&show=numbers)也可以。

**云顶之弈**

- 弈子的[四星数值](games/tft-numbers.md#四星)，适用于能升到四星的赛季：生命值、攻击力、带数值的技能说明，以及升到四星的方法。[explore](https://explore.communitydragon.cn/tft/?view=tftset&champion=elise&stars=4) 上和前三个星级放在一起。

**2XKO 和符文大地传说**

- [符文大地传说的卡牌语音](sounds.md#符文大地传说)，共十二种语言：每句语音是哪张卡牌说的、什么时候说、说到哪张卡牌、对方怎样回答，还有带文字的漫画语音，以及卡牌、宠物和牌桌的音效。从 `1.15.79` 起的每个版本都有。在 [explore](https://explore.communitydragon.cn/lor/?view=sounds) 上可以直接试听，对话会完整播放。
- [符文大地传说的简体中文](games/runeterra-cards.md#语言)不再有空缺：圣物、能力、道具和新卡牌以前在这里显示英文，因为拳头停止了翻译。
- [2XKO 的简体中文](games/2xko-fighters.md#语言)（`zh_cn`），所有文件和[短链接](cdn.md#2xko)都有。游戏本身没有简体中文，这些内容由它的繁体中文文本转换而来，并换成拳头在国服使用的名称。
- 符文大地传说每张卡牌的[画师](games/runeterra-cards.md#卡牌)，字段是 `artist`。
- [2XKO 角色的帧数数据](games/2xko-fighters.md#帧数数据)：每段攻击什么时候命中、造成多少伤害，以及之后谁先能行动。0.6.5 起的每个版本都有，在 `cdragon/frames/{角色}.json` 里，招式的 `frames` 字段列出它的各段攻击。explore 上每名[角色](https://explore.communitydragon.cn/2xko/?view=fighters&fighter=ahri)的页面里有对应的表格。
- [2XKO 各个稀有度的名称](games/2xko-fighters.md)，从最常见到最稀有，在各个列表开头的 `words` 里。
- 符文大地传说的 `words` 里新增[遭遇种类的名称](games/runeterra-cards.md#阵营系列和词语)和稀有度 `legendary` 的名称。

**无畏契约**

- [每个版本的改动](league/changes.md#无畏契约的对局数值)现在也包括武器、技能数值、模式、护甲和对局规则，最早到 `1.08`。在 explore 上可以看到 [12.09 对霰弹枪的改动](https://explore.communitydragon.cn/val/12.09.00.4704114/?view=changes)。
- 从 07.06 起，可以按名称查找[武器和皮肤、技能、地图、界面等音效和音乐](sounds.md#音乐和音效)。在 [explore 上听狂徒的枪声](https://explore.communitydragon.cn/val/?view=sounds&list=effects_weapon_ak)，或从 `cdragon/sounds/effects.json` 读取列表。
- explore 上可以查看本幕[每周的任务](https://explore.communitydragon.cn/val/?view=agents&show=missions)，包括经验奖励和开始时间。
- 其他语言的文件里，[地图报点](games/valorant-agents.md#地图和模式)现在带有英文名称（`english`），方便在各语言之间对应同一个位置。
- 无畏契约的[类型文件](types.md)更准确地标明了哪些字段一定存在，编辑器不会再要求多余的检查。

## 2026 年 12 月 30 日

**AI 助手**

- 把 [Claude、ChatGPT、Cursor 等助手](assistants.md)接入 `https://www.communitydragon.cn/mcp`，它就能自己查询数值、版本改动、图片和文件。

**搜索**

- 现在也可以[搜索文件内容](getting-started/bulk-downloads.md#搜索文件内容)：无畏契约、2XKO 和符文大地传说，在 explore 上或用程序都行。每款游戏整理好的文件也在其中。
- 旧版本的文件夹页面及其 [JSON 列表](getting-started/bulk-downloads.md)现在不到一秒就能打开，以前有的要等十多秒。

**英雄联盟**

- [把击杀画到小地图上](league/map-places.md)：每张地图在各种语言里的名称、小地图图片，以及把对局里的坐标换算到图片上所需的边界。很多工具对部分地图使用的边界是错的，这里也列出了[正确的边界](league/map-places.md#正确的边界)。
- [每座防御塔、水晶、野怪营地和植物的位置](league/map-places.md#查找防御塔野怪营地和路线)，以及小兵的路线，包括召唤师峡谷、嚎哭深渊和其他地图。对局事件里被摧毁的防御塔可以[按坐标找到](league/map-places.md#哪座塔被摧毁了)。
- [对局里任何坐标所在的地点](league/map-places.md#判断击杀发生在哪个区域)：兵线、河道、红色方野区还是男爵坑，从 `10.9` 起的每个版本都有。
- [每个皮肤、炫彩、野怪和宠物的 3D 模型](league/models.md)，带动画的 `.glb` 文件，从 `9.7` 起的每个版本都有。用几行 three.js 代码就能在网页上展示。
- cdn 上也有短链接：[`/latest/champion/ahri/model`](https://cdn.communitydragon.org/latest/champion/ahri/model)，在后面加 `/skin/15` 就是对应的皮肤或炫彩。
- [每张地图的 3D 模型](league/maps.md)，也是 `.glb` 文件：被各种元素龙改变后的召唤师峡谷、嚎哭深渊、斗魂竞技场，还有 160 个云顶之弈棋盘。
- `13.18` 之前的版本，[名称文件](league/names.md)里现在也有装备了，[每件装备](league/item-numbers.md#装备)的 `playedIn` 也写明了它出现在哪些模式里。
- 测试服的[文件列表](league/changes.md#文件列表)现在也包含与正式服内容不同的文件，不再只有新增和删除的文件。
- 每个技能的[施法时间、引导时间和弹道](league/ability-numbers.md#施法时间和弹道)：要多久、飞多快、半宽是多少，还有普通攻击的前摇和弹道速度。[explore 的英雄页面](https://explore.communitydragon.cn/lol/?view=numbers&champion=ahri)上也能看到。
- 每个英雄的[分路](league/ability-numbers.md#分路)、伤害类型、难度、长处和推出版本，以及[不含技能的英雄简表](https://raw.communitydragon.org/latest/cdragon/champions/summary/zh_cn.json)。
- [不能同时拥有的装备](league/item-numbers.md#不能同时拥有的装备)、出售价格，以及装备是不是鞋子、消耗品或饰品。

**无畏契约**

- [武器在不同距离的伤害](games/valorant-numbers.md)、价格、技能次数和冷却时间，还有[对局规则](games/valorant-numbers.md#对局规则)。可以算出穿着护甲能扛几枪，也可以查[每个版本改了什么](games/valorant-numbers.md#每个版本改了什么)。
- explore 上可以[在一张表里比较全部武器](https://explore.communitydragon.cn/val/?view=agents&show=numbers)，还能看到每把枪几发击杀。[1.07 以来的全部平衡性改动](https://explore.communitydragon.cn/val/?view=agents&show=patches)和[各模式的规则](https://explore.communitydragon.cn/val/?view=agents&show=rules)也都能查。
- [对局数据里的每个 id](games/valorant-match-data.md)都能查到 18 种语言的名称：英雄、武器、地图、模式、段位、幕、卡面和称号。不知道一个 id 是什么时，可以查 [`uuids.json`](games/valorant-match-data.md#不知道是什么的-id)，也可以用 cdn 上的链接 [`uuid/…`](cdn.md#无畏契约)。
- [把击杀画到小地图上](games/valorant-match-data.md#把击杀画到小地图上)，适用于 13 张带部署区的地图，还能查出击杀发生在哪个[报点](games/valorant-match-data.md#报点)。
- [赛季和幕](games/valorant-seasons.md)的起止时间、带全部奖励的通行证、商店里的皮肤套装、活动和任务。
- 在 explore 上查看[通行证](https://explore.communitydragon.cn/val/?view=agents&show=passes)、[皮肤套装](https://explore.communitydragon.cn/val/?view=agents&show=bundles)、[赛季](https://explore.communitydragon.cn/val/?view=agents&show=seasons)和[活动](https://explore.communitydragon.cn/val/?view=agents&show=events)，包括全部奖励和图片。把一个 id 粘贴到那里的搜索框，就能查到它是什么。
- 从 valorant-api.com 迁移：[文件和字段对照表](games/valorant-match-data.md#从-valorant-apicom-迁移)。
- [全部语音](sounds.md#无畏契约)，标明了是谁说的、什么时候说的、提到了谁，例如对方队伍里有贤者时捷风会说什么。共 14 种语言，从 `07.06` 起的每个版本都有。
- [全部武器皮肤、近战武器、挂饰和英雄的 3D 模型](games/valorant-models.md)，`.glb` 文件，一个皮肤的全部炫彩都在同一个文件里。cdn 上有对应的[短链接](cdn.md#无畏契约)，例如 [`skin/prime-vandal/model`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/model)。
- 在 explore 上[查看全部模型](https://explore.communitydragon.cn/val/?view=models)：可以旋转模型、切换炫彩并保存文件。[2XKO](https://explore.communitydragon.cn/2xko/?view=models) 也有同样的页面。
- [全部 27 张地图的 3D 模型](games/valorant-models.md#地图)：`.glb` 文件，单位是米，带有每个报点的位置。[短链接](cdn.md#无畏契约)是 [`map/ascent/model`](https://cdn.communitydragon.org/val/latest/map/ascent/model)。
- 在 explore 上[走进这些地图](https://explore.communitydragon.cn/val/?view=map&map=ascent)：从空中俯瞰地图，跳到某个报点，以玩家的视角环顾四周。复制出来的地址会显示同一个位置。

**2XKO**

- [每个角色和皮肤的 3D 模型](games/2xko-models.md)：`.glb` 文件，包含所有炫彩和十二个动画，还有苦无、手里剑等角色使用的东西。cdn 也有[短链接](cdn.md#2xko)，例如 [`skin/arcade-ahri/model`](https://cdn.communitydragon.org/2xko/latest/skin/arcade-ahri/model)。
- [全部 16 个场景的 3D 模型](games/2xko-models.md#场景)：`.glb` 文件，带有对战时的视角。短链接是 [`stage/the-stage/model`](https://cdn.communitydragon.org/2xko/latest/stage/the-stage/model)。在 explore 上可以[环视这些场景](https://explore.communitydragon.cn/2xko/?view=map)。
- [招式](games/2xko-fighters.md#招式)：401 个招式中现在有 341 个带按键和视频，以前只有 124 个。`notation` 是玩家写法的按键，例如 `2S1` 和 `j.S2`。

**符文大地传说**

- [宠物、牌桌、卡背、表情和头像](games/runeterra-collectibles.md)：16 种语言的名称、价格、推出日期和图片。[图片压缩包](getting-started/bulk-downloads.md#下载一类图片)里也有，cdn 上还有[短链接](cdn.md#宠物牌桌和其他收藏品)：[`guardian/gloomtooth`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth)。
- 在 explore 上[查看全部收藏品](https://explore.communitydragon.cn/lor/?view=cards&show=collection)，每一个都有自己的页面：完整图片、价格、推出日期和同系列的其他收藏品。
- [宠物和牌桌的 3D 模型](games/runeterra-models.md)，`.glb` 文件，宠物带有全部动画，可以在 explore 上[直接查看](https://explore.communitydragon.cn/lor/?view=models)。cdn 上有[短链接](cdn.md#宠物牌桌和其他收藏品)，例如 [`guardian/gloomtooth/model`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model)。

- [搜索列表](games/runeterra-cards.md#名称)里现在也有阵营、系列和遭遇。
- 从 Data Dragon 迁移：[卡牌](games/runeterra-cards.md#拳头自己的文件)和[云顶之弈](games/tft-numbers.md#从-data-dragon-迁移)的字段对照表。
- [阵营](games/runeterra-cards.md#阵营系列和词语)现在带有卡组代码里的数字 `deckNumber`。拳头仅用于测试的卡牌不再算作 `isCollectible`。

**云顶之弈**

- [小小英雄、棋盘、进攻特效、传送门、表情和头像](games/tft-collectibles.md)来自云顶之弈独立客户端，带有图片和 20 种语言的名称，还有单独的搜索列表。
- 在 explore 上[查看全部收藏品](https://explore.communitydragon.cn/tft/?view=collection)，每一项都有自己的页面：各个星级、图片，以及 3D 模型和声音的链接。
- cdn 上有对应的[短链接](cdn.md#小小英雄棋盘进攻特效和其他收藏品)，例如 [`legend/13010`](https://cdn.communitydragon.org/tft/latest/legend/13010)，其中的数字来自对局数据。
- 从 `19.1` 起，[版本改动的文件](league/changes.md#云顶之弈)里也有这些收藏品的新增和改动。
- [各赛季的名称](games/tft-numbers.md)，每种语言都有，在 `cdragon/sets/`。`rules.json` 的 `roundIcons` 里有每种回合的图标。
- [弈子的解锁条件](games/tft-numbers.md#需要解锁的弈子)：第 19 赛季的 32 名和第 16 赛季的 40 名弈子，现在写明了玩家要做到什么，商店里才会出现。所有语言都有。

**所有游戏**

- explore 上有了[短链接页面](https://explore.communitydragon.cn/lol/?view=cdn)：输入名称，就能看到对应的图片、声音、3D 模型和数据，并复制短链接。每款游戏都有一个这样的页面。
- [云顶之弈的大文件](games/tft.md#数据文件)和[阵容规划器代码](games/tft.md#阵容规划器代码)用的列表也有[类型](types.md)了：`TftData` 和 `TftTeamPlanner`。装备的 `kind` 这类字段会提示已知的写法，也接受新的写法。
- [一个文件包含所有语言的名称](league/names.md#所有语言在一个文件里)，我们有列表的每一种内容都有：英雄、皮肤、英雄联盟的地图、小小英雄、无畏契约的皮肤套装和通行证、卡牌等等，适合可以切换语言的网页。
- [一个 zip 下载一类图片](getting-started/bulk-downloads.md#下载一类图片)：英雄、技能和装备图标、原画、武器皮肤、卡牌原画等等。文件名一看就懂，还附有说明每张图片的列表。
- explore 上的语音页面现在也有[无畏契约](https://explore.communitydragon.cn/val/?view=sounds)、[2XKO](https://explore.communitydragon.cn/2xko/?view=sounds) 和[云顶之弈](https://explore.communitydragon.cn/tft/?view=sounds)。可以试听、对比两种语言，下载一个声音或全部下载。对话会完整播放。

## 2026 年 12 月 29 日

**Data Dragon**

- [数值正确的 Data Dragon](league/data-dragon.md#只换域名)：把地址里的域名换成 `cdn.communitydragon.org`，得到的文件结构完全相同，但文本里有数值，每级攻击力也是真实的。`pbe` 同样可用。

**短链接**

- [对局数据里的每个 id 和代号](cdn.md#对局数据)在 cdn 上都有短链接：小龙、野怪营地和建筑、位置、强化符文、地图、模式、队列和小小英雄。[段位、英雄成就和挑战](cdn.md#段位英雄成就和挑战)、炫彩和表情也有。[这张表](league/riot-api.md#每个字段对应的短链接)列出了每个字段对应的链接。
- [查一个文件有哪些短链接](cdn.md#给程序使用)：把文件路径发给 cdn，或者在 explore 上选中图片、声音或视频。
- [OpenAPI 格式的全部短链接](cdn.md#给程序使用)，可以用工具生成客户端代码。
- [云顶之弈的 3D 模型](cdn.md#云顶之弈)也有短链接：[`/tft/latest/champion/ahri/model`](https://cdn.communitydragon.org/tft/latest/champion/ahri/model)。
- 对局里的 `gameVersion`（例如 `14.9.580.2108`）可以直接当作短链接的版本号。版本更新当天，在文件夹准备好之前，得到的是 `latest`。

**无畏契约**

- [英雄和技能、武器、带等级和炫彩的皮肤、地图、段位和全部收藏品](games/valorant-agents.md)，名称和图片都已整理好，共 18 种语言，从 `1.07` 起的每个版本都有。
- explore 上有[一个页面](https://explore.communitydragon.cn/val/?view=agents)可以查看全部内容：按键位排列的技能、每款皮肤的炫彩和等级，以及所有卡面、喷漆和挂饰。

**2XKO 和符文大地传说**

- 2XKO：[角色的招式和视频、皮肤与收藏品](games/2xko-fighters.md)，从 `0.5.1` 起的每个版本都有。
- 2XKO：[所有语音、音效和音乐](sounds.md#2xko)，标明了时机、皮肤和对应的回应台词。列表还写明了每段录音的位置，不用下载整个 zip 就能播放其中一段。
- 符文大地传说：[卡牌、关键词、地区和英雄之路](games/runeterra-cards.md)，文本里的数值已经填好。

**云顶之弈**

- [弈子、野怪、小小英雄和棋盘的 3D 模型](games/tft-models.md)，`.glb` 格式，带动画。列表里有名称，也有小小英雄在 Riot 对局数据里的编号。
- explore 上可以[直接查看这些模型](https://explore.communitydragon.cn/tft/?view=models)：转动模型、播放动画、保存文件。
- [全部声音的 `.ogg` 文件](sounds.md#云顶之弈)，在哪里都能播放，还有列表说明每个声音属于哪名弈子、哪个棋盘、哪个小小英雄或进攻特效。语音包含游戏支持的所有语言。
- [弈子、羁绊、装备和强化符文](games/tft-numbers.md)，数值全部填好。
- [第 4 至 17 赛季也有同样的文件](games/tft-numbers.md#以前的赛季)：从 `10.19` 到 `16.16` 的每个版本，以及[每个版本改了什么](league/changes.md#云顶之弈)。在 explore 上查看：[12.4 版本的霓虹之夜](https://explore.communitydragon.cn/lol/12.4/?view=tftset)。
- 第 19 赛季的[阵容规划器编号](games/tft.md#阵容规划器代码)，文件格式和拳头的相同；弈子文件里的字段是 `plannerCode`。
- 弈子新增字段 [`price` 和 `sellsFor`](games/tft-numbers.md#弈子)：第 19 赛季有四名 5 费弈子需要 7 金币。合奏新增字段 [`lineUps`](games/tft-numbers.md#羁绊)，列出每局可能获得该羁绊的所有弈子组合。海之歌现在有各档效果了，大的数据文件里也有。
- 装备和强化符文现在带有[以前在英雄联盟客户端里的 id](games/tft.md#第-18-和-19-赛季的不同之处)：大的数据文件里是 `formerApiName`，整理好的文件里是 `formerId`。以前赛季的攻略和阵容可以用它继续使用。同一节还列出了从第 18 赛季起所有写法上的变化。
- 大的数据文件里，弈子现在带有[商店价格](games/tft.md#弈子) `price`。第 19 赛季的纳什男爵、洛、史密奇和娑娜，价格和 `cost` 不同。
- [`cdragon/rules.json`](https://static.communitydragon.org/tft/latest/cdragon/rules.json)：商店概率、等级、收入和回合。弈子新增字段 `copies`，表示一局里每名弈子有多少张。explore 上的[商店页面](https://explore.communitydragon.cn/tft/?view=tftset&show=shop)可以算出找到某名弈子的概率。

**英雄联盟**

- [全部皮肤和炫彩、皮肤系列、头像、表情、守卫等](league/collection.md)，名称和图片都已整理好，并写明每一样内容首次出现的版本，从 `7.1` 起的每个版本都有。
- explore 上有[一个页面](https://explore.communitydragon.cn/lol/?view=skins)可以查看全部内容：大幅原画、可以逐个点击的炫彩、皮肤系列的画廊，以及每个版本新增和即将推出的内容。
- [带真实数值的技能](league/ability-numbers.md)，[装备、符文和强化符文](league/item-numbers.md)也有，从 `11.1` 起的每个版本都有。文本里的属性名称也有各种语言。
- [一个文件包含全部名称](league/names.md)，适合搜索框和机器人。
- 英雄、装备、符文或强化符文在这些版本里的[全部改动历史](league/history.md)。
- [按名称整理的全部文本](league/tooltips.md#文本表)，以及[一个版本的新文本](league/tooltips.md#版本里的新文本)。
- [版本改动](league/changes.md)。从 `11.1` 起，`text` 里是描述中有变化的句子，数值已经填好。海克斯大乱斗的强化符文和每个版本新增的强化符文也在里面。野怪、小兵和防御塔现在有各种语言的名称了，例如“苍蓝雕纹魔像”，以前只有 `sru_blue`。
- 这些改动的名称和句子还有[另外 20 种语言](league/changes.md#其他语言的名称和句子)，云顶之弈有 17 种。
- `11.1` 之前的版本现在也有技能加成的改动。
- [JSON 里的路径可以直接当链接用](getting-started/asset-paths.md)：在前面加上 `https://raw.communitydragon.org/latest/` 就行，不用改小写，不用换扩展名，也不用去掉任何部分。把路径或链接粘贴到 explore 的搜索框里，也能找到对应的文件。
- 装备、召唤师技能和符文的图标也可以直接用编号打开，例如闪现是 [`v1/summoner-spells/4.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-spells/4.png)。

**所有游戏**

- 云顶之弈、无畏契约、2XKO 和符文大地传说也有[版本改动](league/changes.md#无畏契约2xko-和符文大地传说)了，从各自最早的版本开始。
- 这几个游戏里有变化的句子也有[游戏支持的所有语言](league/changes.md#其他语言的名称和句子)：无畏契约 18 种，2XKO 12 种，符文大地传说 16 种。
- [单个内容的全部改动](league/changes.md)也有了自己的页面，例如[破败王者之刃](https://explore.communitydragon.cn/lol/?view=changes&of=items/3153)和[星礈](https://explore.communitydragon.cn/val/?view=changes&of=agents/rift)。装备、符文、英雄、斗士、卡牌以及“版本改动”里的其他内容都可以这样查看。
- [cdn 短链接](cdn.md#其他游戏的链接)支持云顶之弈、无畏契约、2XKO 和符文大地传说，可以用名称或 id，例如 [`/val/latest/agent/gekko/portrait`](https://cdn.communitydragon.org/val/latest/agent/gekko/portrait)。[云顶之弈的旧链接](cdn.md#云顶之弈的旧链接)也能找到当前赛季的内容了。
- [`versions.json` 和订阅源](getting-started/patches.md#怎样知道新版本已经准备好)会告诉你新版本和我们整理的文件什么时候准备好。
- [各种编程语言的类型](types.md)：我们整理的文件的全部字段，有现成的 TypeScript 类型，也有可以生成 C#、Python、Go 等语言代码的 schema。
- 其他游戏的[文件夹列表](getting-started/hosts.md#用-json-获取文件夹内容)现在也包含整理好的文件和 3D 模型：[`/json/tft/latest/cdragon/models/`](https://static.communitydragon.org/json/tft/latest/cdragon/models/)。

## 2026 年 12 月 28 日

**英雄联盟**

- [模型、骨骼、动画和特效](league/effects.md)，以及 [3D 地图](league/maps.md)。
- 很多被拳头移动或改名的文件，用旧地址仍然可以打开，例如旧的装备图标和炫彩图片。
- [`cdragon/files.all.txt`](https://raw.communitydragon.org/latest/cdragon/files.all.txt) 列出一个版本的全部文件（从 `16.24` 起），包括 `files.exported.txt` 里没有的。

**云顶之弈**

- [数据文件](games/tft.md#数据文件)也包含云顶之弈独立客户端的赛季，地址不变。
- 版本文件夹使用版本号命名：是 `19.2`，不是 `19.2.0`。旧名称会跳转到新名称。

**所有游戏**

- 语音、音乐和音效[可以在线试听和下载](sounds.md)。
- 贴图和游戏里的文件完全一样。以前 Cloudflare 会压缩它们，透明部分下面的颜色会丢失。
- [cdn.communitydragon.org](cdn.md) 换了新的程序，地址和以前一样。
- 所有内容也可以在 `communitydragon.cn` 使用，界面是中文。见[各个域名的用途](getting-started/hosts.md)。
