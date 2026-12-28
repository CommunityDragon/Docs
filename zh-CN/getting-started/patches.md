---
title: 版本、latest 和 pbe
description: 版本文件夹怎么命名、什么时候更新，以及该用哪一个。
order: 2
---

# 版本、latest 和 pbe

| 文件夹 | 内容 | 更新频率 |
| --- | --- | --- |
| [`16.24`](https://raw.communitydragon.org/cn/16.24/) | 某一个版本 | 很少变，见[下文](#带数字的文件夹会变吗) |
| [`latest`](https://raw.communitydragon.org/cn/latest/) | 最新的正式服版本 | 随版本更新，大约每两周一次 |
| [`pbe`](https://raw.communitydragon.org/cn/pbe/) | 拳头的测试服 | 很频繁，有时每天都变 |

英雄联盟最早的版本是 [`7.1`](https://raw.communitydragon.org/cn/7.1/)。中间缺两个：`10.17` 和 `13.2`。

## 该用哪一个

- **带数字的版本**：结果必须保持不变时使用，比如对局记录、保存的出装、介绍某个版本的文章、测试。
- **`latest`**：总是需要当前版本，并且能接受内容变化时使用，比如选英雄的界面、机器人指令。
- **`pbe`**：只用来展示可能会上线的内容。里面的东西随时可能改动或消失。

比较好的折中办法：先查一次 `latest` 是哪个版本，然后全部从那个数字文件夹里读取。这样所有文件都来自同一个版本，而且想保存多久都行。

```js
const RAW = "https://raw.communitydragon.org/";

async function currentPatch() {
  const { version } = await (await fetch(RAW + "latest/content-metadata.json")).json();
  return version.split(".").slice(0, 2).join("."); // "16.24.8469498+…" 变成 "16.24"
}

const patch = await currentPatch();
const url = `${RAW}${patch}/plugins/rcp-be-lol-game-data/global/zh_cn/v1/items.json`;
```

每隔一小时左右检查一次，数字变了就重新读取文件。

> [!WARNING]
> 不要自己推算下一个文件夹的名字。`16.24` 之后是 `17.1`，不是 `16.25`；而且文件准备好之后文件夹才会出现，在那之前访问会得到 404。

## 同一个版本的不同写法

| 出处 | 例子 | 文件夹 |
| --- | --- | --- |
| 官方更新公告 | 26.24 | `16.24` |
| Data Dragon | `16.24.1` | `16.24` |
| Riot API 的 `gameVersion` | `14.9.580.2108` | `14.9` |
| `content-metadata.json` | `16.24.8469498+…` | `16.24` |

除了更新公告，其他写法的前两个数字就是文件夹名。比较版本时要按数字比，不能按文本比：`16.10` 比 `16.9` 新。

```python
def folder_for(version):
    major, minor = version.split(".")[:2]
    return f"{int(major)}.{int(minor)}"

def sort_key(folder):
    major, minor = folder.split(".")
    return int(major), int(minor)
```

要列出所有文件夹，读取 [`/json/`](https://raw.communitydragon.org/json/)，只保留“数字.数字”形式的名称。`content-metadata.json` 从 9.20 开始才有。

## 更新的过程

1. 拳头发布新版本。
2. CommunityDragon 下载、解包并转换文件。
3. 新文件夹出现，`latest` 指向它。

这需要一些时间，所以版本更新当天，游戏已经更新了，`latest` 可能还是旧版本。下面两个小文件记录了上一次运行的时间：

- [`status.live.txt`](https://raw.communitydragon.org/status.live.txt)：正式服
- [`status.pbe.txt`](https://raw.communitydragon.org/status.pbe.txt)：`pbe`

内容类似 `2026-12-28T05:00:03Z done`，时间是 UTC，比北京时间晚 8 小时。

## 带数字的文件夹会变吗？

最新的那个可能会变。拳头在同一个版本里修复问题时，我们会用新文件重新生成这个文件夹。等下一个版本出来以后，它就不再变化。

浏览器和我们的服务器会把数字文件夹里的文件缓存最长一年，所以修复之后的一段时间里，你可能拿到的还是旧文件。如果一定要最新的构建，请用 `latest`。

## 其他游戏

云顶之弈的客户端、无畏契约、2XKO 和符文大地传说各有自己的版本号，见[其他游戏](../games/README.md#版本)。
