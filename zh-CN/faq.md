---
title: 常见问题
description: 关于 CommunityDragon，大家最常问的问题和简短的回答。
order: 80
---

# 常见问题

## 需要 API 密钥吗？

不需要。没有密钥，不用注册账号，也不收费。使用之前请看看[我们的请求](getting-started/caching.md#我们的请求)。

## CommunityDragon 属于拳头吗？

不属于。它由志愿者维护。拳头知道这个项目，并在 Riot Developer Portal 上予以认可（Acknowledged），但不为它背书，也不提供赞助。

## 使用它会给我带来麻烦吗？

使用 CommunityDragon 不会影响 Riot API 密钥。文件属于拳头，所以用它们做出来的东西要遵守拳头的 [Legal Jibber Jabber](https://www.riotgames.com/en/legal) 政策和 [Developer Portal](https://developer.riotgames.com/policies/general) 的规定。请不要把文件用于脚本或外挂。

## 为什么会得到 404？

最常见的原因有：

- **路径来自 JSON 文件，带有大写字母，或者以 `.tex`、`.dds` 结尾**。在 raw 上，这样的路径接在版本号后面就能直接打开；在 explore 和 cdn 上，需要用[文件自己的地址](getting-started/asset-paths.md)。
- **版本文件夹不存在**。没有 `16.25`，而且新版本需要一些时间才会出现，见[版本、latest 和 pbe](getting-started/patches.md)。
- **文件被移动或删除了**。请看看它所在的文件夹，或者旧版本里的同一个文件夹。

## 浏览器提示 “blocked by CORS policy”，怎么办？

raw、cdn、explore 和 static 上的所有文件都允许任何网页请求。有两种情况看起来像 CORS 错误，其实不是：

- 地址返回了 404。在新标签页里打开它就能看到。
- 请求的是 raw 上的文件夹列表。请改用 `explore.communitydragon.org/json/lol/…`，见[从网页里请求](getting-started/hosts.md#从网页里请求)。

## 新版本什么时候出现？

拳头发布之后，我们还需要下载、解包和转换，每个版本需要的时间不同。怎样查看进度，见[更新的过程](getting-started/patches.md#更新的过程)。这里说的是国际服的版本，国服更新的时间可能不同。

## 怎样找到一个文件？

可以在 [explore](https://explore.communitydragon.cn/) 上搜索，查看[常用文件夹](assets.md)，或者搜索[完整的文件清单](getting-started/bulk-downloads.md#查找文件)。如果只记得文件里的某个词，不知道文件名，可以用[搜索文件内容](getting-started/bulk-downloads.md#搜索文件内容)。

## 为什么路径里的英雄名不一样？

拳头用的是最初的内部名称，例如孙悟空是 `MonkeyKing`。请从 [`champion-summary.json`](league/champions.md) 里读取 `alias`，能用 id 的地方尽量用 id。无畏契约也有[内部代号](games/valorant.md#内部代号)。

## 为什么中文的英雄名是“九尾妖狐”而不是“阿狸”？

在中文数据里，`name` 是称号，名字在 `description` 或 `title` 里，见[英雄](league/champions.md)。

## 对局里的语音在哪里？

在 [explore](https://explore.communitydragon.cn/lol/latest/?view=sounds) 上，每位英雄、每款皮肤、每种语言都有。程序使用的地址见[声音](sounds.md#对局里的语音和音效)。

## 野怪的图标在哪里？

游戏里没有 `gromp.png` 或 `raptor.png` 这样的文件。在小地图上，所有小型野怪共用一个图标 [`smallcamp.png`](https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/smallcamp.png)。红蓝 BUFF、小龙、纳什男爵、峡谷先锋、虚空巢虫和厄塔汗在[同一个文件夹](https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/)里有自己的图标。

cdn 的短链接认识每种野怪的名称：[`objective/raptor`](https://cdn.communitydragon.org/latest/objective/raptor) 是小地图图标，[`objective/raptor/square`](https://cdn.communitydragon.org/latest/objective/raptor/square) 是头像。所有名称见[对局数据](cdn.md#对局数据)。

## 怎样把击杀画到小地图上？

英雄联盟的小地图图片、边界和公式，以及防御塔和野怪营地的位置，都在[地图上的位置](league/map-places.md#把击杀画到小地图上)。无畏契约请看[把击杀画到小地图上](games/valorant-match-data.md#把击杀画到小地图上)。

## 技能数值在哪里？

英雄技能见[带数值的技能描述](league/ability-numbers.md)，每个描述里都有数值；[装备、符文和强化符文](league/item-numbers.md)以及[云顶之弈](games/tft-numbers.md)也有这样的文件。其他内容在 bin 文件里，怎样把数值填进描述，见[技能描述](league/tooltips.md)。

## 极地大乱斗的平衡性调整在哪里？

英雄在极地大乱斗里造成和承受的伤害增减多少，不在游戏文件里。文件里只有提示框的文字，没有数值。拳头会在版本更新公告里列出这些调整。

在某个模式里数值不同的技能、装备和强化符文，文件里是有的。请看[技能数值](league/ability-numbers.md)和[装备数值](league/item-numbers.md)里的 `modes`。

## `{1543aa48}` 这样的名称是什么意思？

这是还没有人找到的名称的[哈希值](hashes.md)。

## 我的网站访问量很大，可以直接用 cdn 或 raw 吗？

可以。图片直接引用即可，请使用带数字的版本，这样浏览器可以长时间缓存。JSON 文件请在自己的服务器上读取并保存。

## 能保证服务一直在线吗？

不能。这个项目是免费的，由志愿者维护。如果程序必须稳定运行，请自己保存一份需要的文件。[uptime.communitydragon.org](https://uptime.communitydragon.org/)（英文）显示各项服务的状态。

## 发现错误或缺少内容，去哪里报告？

可以在 [KOOK](https://kook.vip/q4dute) 上告诉我们，也可以在 GitHub 上提 issue：文档的问题在 [Docs](https://github.com/CommunityDragon/Docs/issues)，工具箱的问题在 [CDTB](https://github.com/CommunityDragon/CDTB/issues)。请附上文件的完整链接。

## 我能帮什么忙？

可以修改这里的页面，寻找[哈希值对应的名称](hashes.md)，或者在 KOOK 上回答别人的问题。
