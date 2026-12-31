---
title: 游戏界面
description: 下载英雄联盟和云顶之弈的界面图标，或根据布局文件绘制游戏界面。
order: 8.7
---

# 游戏界面

在 [explore](https://explore.communitydragon.cn/lol/latest/?view=interface) 上可以按名称查找图片、复制地址，还能看到[画出来的界面](https://explore.communitydragon.cn/lol/latest/?view=interface&screen=itemshop)和各部分的名称。这一页介绍如何自己读取文件。

要下载一张图，在 [pictures.json](https://raw.communitydragon.org/latest/cdragon/interface/pictures.json) 里找到它的 `id`，保留其中的斜杠，末尾加上 `.png`。例如[请求视野信号](https://raw.communitydragon.org/16.24/cdragon/interface/assets/ux/menu/radialwheel/pingicon_wheel_needvision.png)。

所有文件都要用同一个版本。12.12 起有布局文件，早期以云顶之弈的菜单为主。12.21 起收录的对局界面更多。

| 版本文件夹下的文件 | 内容 |
| --- | --- |
| `cdragon/interface/pictures.json` | `pictures` 数组，每张图一条记录 |
| `cdragon/interface/{id}.png` | 原始尺寸的单张图片 |
| [`cdragon/interface/screens.json`](https://raw.communitydragon.org/latest/cdragon/interface/screens.json) | `screens` 数组，每个界面一条记录 |
| `cdragon/interface/screens/{id}.json` | 单个界面的尺寸 `size` 和场景列表 `scenes` |
| [`cdragon/interface/changes.json`](https://raw.communitydragon.org/pbe/cdragon/interface/changes.json) | 这个版本对图片和界面的[改动](#版本改动) |
| [`cdragon/interface/{语言}.json`](https://raw.communitydragon.org/latest/cdragon/interface/zh_cn.json) | `texts` 字典，按文字键查找对应[语言](../getting-started/locales.md)的文字 |

下面的代码在网页中显示小地图的边框。

```js
const base = "https://raw.communitydragon.org/16.24/cdragon/interface/";
const { scenes } = await (await fetch(base + "screens/lolminimap.json")).json();
const frame = scenes.flatMap(s => s.elements).find(e => e.id === "minimapframe");
const image = new Image();
image.src = base + frame.picture + ".png";
document.body.append(image);
```

## 图片

<!-- check cdragon/interface/pictures.json pictures[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 去掉扩展名的原始路径，或图集路径加元素名。多个元素可以共用一张图片 |
| `name` | string | 用于搜索的名称。多张图片重名时，前面会加上它所属的部分，例如 `Radiant Item Hover` |
| `sheet` | string | 相对于版本文件夹的 PNG 路径，包含 `game/` |
| `box` | number[], optional | 在图集中的左、上、宽、高，单位为像素。使用整张图时省略 |
| `width`、`height` | number | PNG 的宽和高，单位为像素 |
| `slices` | object, optional | 固定边距，依次为左、上、右、下。按 `cut` 的像素数从图中切出，在布局中按 `draw` 给出的尺寸绘制，拉伸中间部分 |
| `frames` | object, optional | 共 `count` 帧，每行 `columns` 帧，从左到右排列，每秒播放 `fps` 帧 |
| `game` | string, optional | 能确定游戏时为 `lol` 或 `tft` |
| `mode` | string, optional | 仅用于一种模式时给出模式的文件夹名 |
| `screens` | string[] | 使用该图片的界面 id |

## 界面

<!-- check cdragon/interface/screens.json screens[] -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | `screens/` 后面去掉 `.json` 的路径。界面的不同版本可能多一层目录 |
| `name` | string | 界面名称 |
| `game`、`mode` | string, optional | 含义与图片相同 |
| `elements` | number | 所有场景的元素总数 |
| `size` | number[] | 设计时的宽和高 |
| `picture` | string, optional | 用于预览的图片 id |

按文件中的顺序绘制场景，每个场景里的元素也按顺序绘制。商店和记分板可能默认隐藏，显示根场景即可打开。文件给出布局和模板。头像、装备、实时数值和重复的玩家行由对局决定。

<!-- check cdragon/interface/screens/itemshop.json scenes[] -->

| 场景字段 | 类型 | 含义 |
| --- | --- | --- |
| `id` | string | 在文件内唯一，元素 id 也一样 |
| `layer` | number | 数值小的层在后面 |
| `parent` | string, optional | 父场景，隐藏时子场景也隐藏 |
| `hidden` | boolean, optional | 初始隐藏 |
| `pane` | string, optional | 包含滚动内容的场景 |
| `elements` | object[] | 图形和控件 |

## 元素

| 字段 | 含义 |
| --- | --- |
| `id`、`kind` | 文件内的 id 和种类，如 `icon`、`text`、`region`、`clip`、`effect`、`button`、`group`、`slider` 或 `bar`。其他种类保留游戏里的原名 |
| `layer`、`hidden` | 含义与场景相同。下列字段仅在用到时出现 |
| `rect`、`size` | 从左上角起算的左、上、宽、高。没有指定尺寸时使用界面的设计尺寸 |
| `anchor` | 横向和纵向的比例。等比缩放后，按这两个比例加上剩余宽度和高度的相应部分。四个数表示左上角和右下角分别定位 |
| `picture`、`slices` | 图片 id 和覆盖图片默认值的固定边距 |
| `color`、`flip` | 红、绿、蓝和不透明度，范围为 0 到 255。沿 `x`、`y` 或两个方向（`xy`）翻转 |
| `key`、`font`、`align` | `texts` 中的键、字号（像素）、水平和垂直对齐方式。0 为起点，1 为居中，2 为末端 |
| `parts`、`frame`、`region`、`hit` | 子元素 id 列表、边框、布局区域和点击区域的 id |
| `state`、`states` | 初始状态，以及各状态下显示的元素 id 列表。隐藏其他状态独有的元素 |
| `fill`、`tips`、`direction`、`start` | 进度条的填充元素和端点元素 id 列表、填充方向编号和初始百分比 |
| `clip` | 裁剪到区域内的场景 |

## 版本改动

`changes.json` 列出与上一个版本的不同之处。测试服与最新的正式服版本比较，所以从 [`pbe` 的文件](https://raw.communitydragon.org/pbe/cdragon/interface/changes.json)可以看到即将上线的内容。该文件从 12.13 开始提供。

<!-- check cdragon/interface/changes.json . -->

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `before` | string | 用来比较的版本 |
| `pictures` | object | 图片 id 列表：`new` 为新增，`changed` 为改动，`gone` 为移除 |
| `screens` | object | 界面 id 的同样三个列表 |

图片有任何一个看得见的像素不同，就会列入 `changed`。只是换了图集，或者后来才找到真实名称的图片，不会出现在任何列表里。`gone` 中的内容在 `before` 所写的版本里仍有文件。
