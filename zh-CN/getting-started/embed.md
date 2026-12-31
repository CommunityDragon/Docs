---
title: 在你的网页里嵌入 3D 展示
description: 用一行 HTML，在你自己的网站上以 3D 展示英雄、皮肤、云顶之弈模型、无畏契约武器、2XKO 角色或地图。
order: 8
---

# 在你的网页里嵌入 3D 展示

只要一行 HTML，就能在你自己的网页上以 3D 展示英雄、皮肤、模型或地图。访问者可以旋转、缩放，还能播放动画。不需要密钥，也不需要写代码。

```html
<iframe src="https://explore.communitydragon.cn/lol/latest/game/data/characters/ahri/?view=model&amp;embed=1#skin=15" title="K/DA 阿狸" loading="lazy" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

## 获取这行代码

1. 在 [explore](https://explore.communitydragon.cn/) 上打开你想展示的内容：[英雄联盟的英雄](https://explore.communitydragon.cn/lol/latest/game/data/characters/ahri/?view=model)，[云顶之弈](https://explore.communitydragon.cn/tft/latest/?view=models)、[无畏契约](https://explore.communitydragon.cn/val/latest/?view=models)、[2XKO](https://explore.communitydragon.cn/2xko/latest/?view=models) 或[符文大地传说](https://explore.communitydragon.cn/lor/latest/?view=models)的 3D 模型，或者一张[地图](https://explore.communitydragon.cn/lol/latest/game/data/maps/mapgeometry/map11/?view=map)。
2. 选好皮肤和动画，或者把镜头移到你想展示的位置。
3. 点击**嵌入**，选择尺寸，然后复制代码。

你也可以自己写：复制页面地址，在 `#` 前面加上 `&embed=1`。3D 页面能打开的内容都可以这样嵌入，新英雄、新皮肤和新地图上线当天就能用。

## 示例

播放指定动画的云顶之弈模型：

```html
<iframe src="https://explore.communitydragon.cn/tft/latest/?view=models&amp;model=elise19&amp;embed=1#clip=AS_EliseIonicSparkRun1" title="伊莉丝" loading="lazy" allowfullscreen style="width:100%;aspect-ratio:1/1;border:0"></iframe>
```

无畏契约地图的 A 点：

```html
<iframe src="https://explore.communitydragon.cn/val/latest/?view=map&amp;map=ascent&amp;embed=1#at=66.3,5,61.5,45,168,50" title="亚海悬城" loading="lazy" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

从中央上空看召唤师峡谷：

```html
<iframe src="https://explore.communitydragon.cn/lol/latest/game/data/maps/mapgeometry/map11/?view=map&amp;embed=1#at=7410,7440,9000,0,56" title="召唤师峡谷" loading="lazy" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

## 地址参数

下面的参数写在 `#` 前面。除第一个以外都可以省略，无法识别的值会被忽略。

| 参数 | 作用 |
| --- | --- |
| `embed=1` | 只显示 3D 画面 |
| `controls=0` | 隐藏按钮，只保留 CommunityDragon 的链接 |
| `background=transparent` | 背景透明，模型或地图后面显示你的网页 |
| `background=1b2838` | 背景颜色，六位十六进制数，不带 `#` |
| `turn=1` | 缓慢旋转，直到访问者开始操作。如果访问者的设备设置了减少动态效果，则保持静止 |
| `lang=zh-CN` | 按钮的语言。不写时使用访问者的语言 |

下面的参数写在 `#` 后面。你在 explore 上操作时，页面会把它们写进自己的地址，所以最简单的办法是直接从那里复制。

| 参数 | 适用于 | 作用 |
| --- | --- | --- |
| `skin=15` | 英雄联盟的英雄 | 皮肤编号，`0` 是默认皮肤 |
| `form=magma` | 英雄联盟的英雄 | 皮肤的某个形态，只有部分皮肤有 |
| `clip=Spell1` | 所有模型 | 动画 |
| `map=map22/…` | 英雄联盟和云顶之弈的地图 | 文件夹里的另一张地图，不写时打开第一张 |
| `layer=4` | 英雄联盟和云顶之弈的地图 | 对局后期的地图外观 |
| `places=1` | 英雄联盟和云顶之弈的地图 | 显示地点名称 |
| `figures=0`、`effects=0` | 英雄联盟和云顶之弈的地图 | 不显示野怪和建筑、不显示特效 |
| `at=…` | 所有地图 | 镜头的位置 |
| `eyes=…` | 无畏契约的地图和 2XKO 的场景 | 站在地面上环顾四周 |

模型的配色用 `#` 前面的 `&colour=` 指定，和 explore 上的地址一样。

## 放进你的网页

- **尺寸。** `width:100%` 加上 `aspect-ratio` 能适应各种屏幕，加载时网页也不会跳动。想限制宽度，可以加上 `max-width:640px`。
- **版本。** 地址里的 `latest` 始终显示最新版本。想保持现在的样子，请换成具体的版本号，例如 `16.24`。
- **名称。** `title` 告诉看不到画面的人这里展示的是什么。
- **深色网页配透明背景。** 请保留 `style` 里的 `color-scheme:light`，嵌入按钮生成的代码里已经有了。没有它，浏览器会在画面后面垫上一层白色。
- **内容安全策略（CSP）。** 如果你的网站设置了 CSP，请允许 `frame-src https://explore.communitydragon.cn`。
- **在同一个框里换内容。** 用 JavaScript 设置新的 `src` 即可。
- **加载过程。** 画面自己会显示加载进度。框架的 `load` 事件在里面的网页就绪时触发，这时模型或地图还没有显示出来。

## 一页放多个

- **不会提前加载。** 画面出现在屏幕上之后才开始加载。在那之前只是一个 10 KB 的页面，加上 `loading="lazy"` 时连这个页面也不会下载。
- **下载量。** 在手机上，云顶之弈模型约 0.2 MB，英雄联盟皮肤约 1.5 MB，地图约 6 MB。多个画面共用同一份查看器代码。
- **看不见时会休息。** 没有人看到的画面不会绘制。离开屏幕 20 秒后还会释放内存，再次出现时恢复原来的样子。
- **小画面更省资源。** 宽度不到 640 像素的画面会减少细节，和在手机上一样。
- **内容很多时。** 我们试过一页放四个，只有两个处理器核心、没有显卡的设备也能运行。如果要展示五十款皮肤，请用[图片](../cdn.md)加一个 3D 画面，在访问者选择皮肤时更换它的 `src`。

## 访问者会看到什么

- 鼠标滚轮滚动的是你的网页。在画面里点一下之后，滚轮才用来缩放。
- 在手机上，一根手指滚动网页，两根手指移动地图；在模型上横向滑动可以旋转模型。
- 不会发出声音，不使用 Cookie，也不做访问统计。
- 角落里的小链接会在新标签页中打开 CommunityDragon 上的完整页面。请让它保持可见。

## 沙盒

有些 wiki 会把框架放进沙盒。这时需要下面这些权限：

```html
<iframe sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" src="…"></iframe>
```

不需要 `allow-same-origin`。没有后两项时，完整页面的链接无法正常打开。

## 自己做查看器

如果你想用自己的按钮、灯光或镜头，可以用 `<model-viewer>` 或 three.js 加载 [`.glb` 文件](3d-models.md)。
