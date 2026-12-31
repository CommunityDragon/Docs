---
title: CommunityDragon 文档
description: 如何使用 CommunityDragon 提供的游戏文件：地址、字段说明和可以直接运行的示例。
order: 1
---

# CommunityDragon 文档

CommunityDragon 把拳头游戏（Riot Games）旗下游戏的文件解包后放到网上：图片、JSON 数据、音频和文本，每个版本都有。不需要密钥，也不需要注册账号。这份文档告诉你文件在哪里，以及每个字段是什么意思。

```bash
curl https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/zh_cn/v1/champion-summary.json
```

这个地址返回最新版本的英雄联盟英雄列表（简体中文）。[快速上手](getting-started/README.md)从这里开始，讲怎样用 JavaScript、Python 和 C# 读取它。

## 按需求查找

| 你想…… | 请看 |
| --- | --- |
| 知道该用哪个域名 | [各个域名的用途](getting-started/hosts.md) |
| 固定使用某个版本，或者一直跟随最新版本 | [版本、latest 和 pbe](getting-started/patches.md) |
| 知道某个游戏的新版本什么时候准备好 | [versions.json 和订阅](getting-started/patches.md#怎样知道新版本已经准备好) |
| 把 JSON 里的路径变成能打开的链接 | [资源路径](getting-started/asset-paths.md) |
| 显示中文或其他语言的名称 | [语言](getting-started/locales.md) |
| 不读 JSON，直接显示英雄头像 | [cdn 短链接](cdn.md) |
| 读取英雄、皮肤、装备或符文数据 | [英雄联盟数据文件](league/README.md) |
| 给 Riot API 的对局数据配上名称和图标 | [Riot API 字段对照](league/riot-api.md) |
| 查看任意一个游戏的某个版本改了什么 | [版本改动](league/changes.md) |
| 看看新增了哪些文件和字段 | [更新日志](whats-new.md) |
| 从 Data Dragon 迁移过来 | [从 Data Dragon 迁移](league/data-dragon.md) |
| 使用云顶之弈、无畏契约、2XKO 或符文大地传说的文件 | [其他游戏](games/README.md) |
| 读取技能、装备、符文或强化符文的准确数值 | [带数值的技能描述](league/ability-numbers.md)、[装备、符文和强化符文](league/item-numbers.md)、[云顶之弈](games/tft-numbers.md) |
| 读取符文大地传说的卡牌，或英雄之路的英雄、圣物和能力 | [符文大地传说卡牌与英雄之路](games/runeterra-cards.md) |
| 读取英雄联盟的皮肤、炫彩、皮肤系列、头像、表情或守卫 | [皮肤和全部收藏品](league/collection.md) |
| 用 3D 展示英雄、皮肤、武器或野怪 | 五款游戏的 [3D 模型](getting-started/3d-models.md) |
| 用一行 HTML 在自己的网页里放 3D 画面 | [在你的网页里嵌入 3D 展示](getting-started/embed.md) |
| 读取无畏契约的英雄、皮肤、地图或收藏品 | [无畏契约英雄、皮肤与收藏品](games/valorant-agents.md) |
| 给无畏契约对局里的 id 配上名称，或从 valorant-api.com 迁移 | [无畏契约对局数据](games/valorant-match-data.md) |
| 把对局里的击杀画到小地图上 | [英雄联盟](league/map-places.md)、[无畏契约](games/valorant-match-data.md#把击杀画到小地图上) |
| 读取 2XKO 的角色、招式（指令和视频，没有伤害和帧数据）、皮肤或收藏品 | [2XKO 角色与收藏品](games/2xko-fighters.md) |
| 自己从游戏文件里计算数值 | [bin 文件](binfile.md)和[技能描述](league/tooltips.md) |
| 在 TypeScript、C#、Python、Go 等语言里使用现成的类型 | [各种编程语言的类型](types.md) |
| 下载大量文件 | [批量下载](getting-started/bulk-downloads.md) |
| 知道一张图片是哪个文件 | [以图搜图](getting-started/find-a-picture.md) |
| 找现成的工具 | [工具](tools.md) |
| 让 Claude、ChatGPT、Cursor 等 AI 助手查询游戏文件 | [AI 助手](assistants.md) |
| 让 AI 工具读取这份文档 | [llms.txt](https://www.communitydragon.cn/llms.txt)。每个页面的地址后面加上 `.md`，就是它的 Markdown 版本 |

## 收录的游戏

| 游戏 | 地址 | 版本 |
| --- | --- | --- |
| 英雄联盟 | [raw.communitydragon.cn](https://raw.communitydragon.cn/) | 7.1 起的每个版本，以及 `latest` 和 `pbe` |
| 云顶之弈 | [数据](games/tft.md)、[explore 上的客户端文件](https://explore.communitydragon.cn/tft/) | 数据随英雄联盟的每个版本更新，客户端文件从 18.1 开始 |
| 无畏契约 | [explore.communitydragon.cn/val](https://explore.communitydragon.cn/val/) | 从 1.07 开始 |
| 2XKO | [explore.communitydragon.cn/2xko](https://explore.communitydragon.cn/2xko/) | 从 0.5.1 开始 |
| 符文大地传说 | [explore.communitydragon.cn/lor](https://explore.communitydragon.cn/lor/) | 从 0.7.0 开始 |

## 有问题或者发现错误

可以在 [KOOK 频道](https://www.kookapp.cn/app/invite/q4dute)里提问，也可以先看看[常见问题](faq.md)。文档的源文件在 [GitHub](https://github.com/CommunityDragon/Docs) 上，如有错漏，欢迎反馈问题或提交修改。

修改页面时，请编辑 `zh-CN/` 里的 Markdown 文件，英文页面是上一级文件夹里的同名文件。改完后运行 `python3 scripts/check.py`，它会检查所有链接，并把字段表和线上的文件比较。改动字段表之后，还要运行 `python3 scripts/make_types.py`，重新生成[类型](types.md)。

报告文件问题时，请附上完整链接，并说明你期望得到什么、实际得到了什么。

## 法律声明

CommunityDragon 依据拳头游戏的 ["Legal Jibber Jabber"](https://www.riotgames.com/en/legal) 政策，使用拳头游戏拥有的素材制作。拳头游戏不为本项目背书，也不提供赞助。

我们公开这些文件，是为了让开发者能做出拳头游戏没有提供数据支持的东西。请不要把它们用于脚本、外挂或其他有害的用途。
