---
title: 工具
description: 用来下载、解包、读取和查找文件的程序与代码库，有我们自己的，也有社区的。
order: 70
---

# 工具

## CommunityDragon 的工具

| 工具 | 用途 |
| --- | --- |
| [explore](https://explore.communitydragon.cn/) | 在浏览器里浏览和搜索所有游戏的文件，听英雄语音，[查看 3D 模型和地图](getting-started/hosts.md#explore) |
| [CDTB](https://github.com/CommunityDragon/CDTB) | Python 工具箱和命令行程序：下载拳头的游戏、解包 WAD、读取 bin 文件和文本表 |
| [cdragon-rs](https://github.com/CommunityDragon/cdragon-rs) | 功能大致相同，提供 Rust 代码库和命令行程序 |
| [bin 查看器](https://raw.communitydragon.cn/binviewer/) | 在浏览器里查看 `pbe` 的 [bin 文件](binfile.md) |
| [类型](types.md) | 我们整理的文件的 TypeScript 类型，以及用于 C#、Python、Go 等语言的 schema |
| [Data](https://github.com/CommunityDragon/Data) | [已知名称](hashes.md)的列表 |
| [awesome-league](https://github.com/CommunityDragon/awesome-league) | 配合英雄联盟客户端和游戏内 API 使用的应用列表 |

### 解包自己的游戏文件

如果需要我们没有提供的内容，可以从自己安装的英雄联盟里提取。CDTB 需要 Python 3：

```bash
pip3 install cdtb
cdtb fetch-hashes
cdtb wad-list "C:/Riot Games/League of Legends/Game/DATA/FINAL/Champions/Aatrox.wad.client"
cdtb wad-extract "C:/Riot Games/League of Legends/Game/DATA/FINAL/Champions/Aatrox.wad.client"
```

请把路径换成自己的安装位置。`fetch-hashes` 会下载已知名称的列表，这样文件才会有真实的路径。每次版本更新之后请再运行一次。

## 社区的工具

这些工具由其他人制作，使用中有问题请联系它们的作者。

| 工具 | 用途 |
| --- | --- |
| [cd-dd](https://github.com/Hi-Ray/cd-dd) | 下载 raw 上的整个文件夹 |
| [snip-snip](https://github.com/BlossomiShymae/snip-snip) | 功能相同的另一个程序 |
| [LeagueToolkit](https://github.com/LeagueToolkit/LeagueToolkit) | 处理英雄联盟文件格式的 C# 代码库：WAD、bin、模型、动画 |
| [cslol-manager](https://github.com/LeagueToolkit/cslol-manager) | 在自己的游戏里显示自制皮肤 |
| [bnk-extract](https://github.com/Morilli/bnk-extract) | 从 `.bnk` 和 `.wpk` 文件里提取声音 |
| [vgmstream](https://github.com/vgmstream/vgmstream) | 播放和转换游戏里的声音格式，包括 `.wem` 和 `.binka` |
| [valorant-api.com](https://valorant-api.com/) | 无畏契约的英雄、地图、武器和皮肤列表，JSON 格式 |

## 拳头自己的服务

| 服务 | 用途 |
| --- | --- |
| [Riot Developer Portal](https://developer.riotgames.com/) | API 的密钥和参考文档：玩家、对局、段位。不包括国服 |
| [Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon) | 拳头提供的图片和数据，见[从 Data Dragon 迁移](league/data-dragon.md) |

用我们的文件做出了别人也能用的东西？请向 [Docs 仓库](https://github.com/CommunityDragon/Docs)提交 pull request，把它加到 `tools.md` 里。
