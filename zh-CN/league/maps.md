---
title: 3D 地图
description: 怎样读取 .mapgeo 文件：召唤师峡谷、嚎哭深渊和所有云顶之弈棋盘的 3D 形状。
order: 12
---

# 3D 地图

只想看地图，不需要读这一页：explore 上的[**3D 地图**](https://explore.communitydragon.org/cn/lol/latest/game/data/maps/mapgeometry/map11/?view=map)可以查看全部地图，包括每种元素龙改变后的召唤师峡谷，以及地图上的角色和特效。点击**下载 .glb**，可以把当前显示的地图保存下来，在 Blender 等 3D 软件里打开：贴图是原始大小，光照保存在顶点颜色里，地图上的防御塔、野怪和小动物也在文件里，但不包括特效。这一页写给要自己读取这些文件的程序。

每张地图有两个文件：

| 文件 | 是什么 |
| --- | --- |
| `game/data/maps/mapgeometry/{folder}/{map}.mapgeo` | 形状：顶点、三角形，以及每个三角形用哪种材质 |
| `game/data/maps/mapgeometry/{folder}/{map}.materials.bin.json` | 材质和贴图、光照，以及什么时候显示什么的规则。这是一个 [bin 文件](../binfile.md) |

| 文件夹 | 地图 |
| --- | --- |
| [`map11/`](https://raw.communitydragon.org/cn/latest/game/data/maps/mapgeometry/map11/) | 召唤师峡谷。普通对局用的是 `base_srx`，其余来自各种活动 |
| [`map12/`](https://raw.communitydragon.org/cn/latest/game/data/maps/mapgeometry/map12/) | 嚎哭深渊（`base`）和极地大乱斗的其他地图 |
| [`map22/`](https://raw.communitydragon.org/cn/latest/game/data/maps/mapgeometry/map22/) | 云顶之弈：所有棋盘和选秀地图 |
| [`map30/`](https://raw.communitydragon.org/cn/latest/game/data/maps/mapgeometry/map30/) | 斗魂竞技场 |

`latest`、`pbe` 和 16.24 起的版本里有 `.mapgeo` 文件。一个云顶之弈棋盘有 1 到 5 MB，召唤师峡谷有 92 MB，程序支持 gzip 的话只要下载 35 MB。

## 读取形状

Riot 没有公开这种格式，而且格式会变：同一个版本里的地图，格式版本从 13 到 18 都有，因为旧地图会一直保留制作时的格式。下面的程序全都能读。把它保存为 `mapgeo.py`，只需要 Python：

```python
import struct, sys

FORMATS = {1: "2f", 2: "3f", 4: "4B", 7: "2e", 8: "4e"}
USES = {0: "position", 2: "normal", 4: "color", 7: "uv", 14: "light_uv"}


class Reader:
    def __init__(self, data):
        self.data, self.at = data, 0

    def read(self, form):
        values = struct.unpack_from("<" + form, self.data, self.at)
        self.at += struct.calcsize("<" + form)
        return values if len(values) > 1 else values[0]

    def list(self, item):
        return [item() for _ in range(self.read("I"))]

    def bytes(self):
        size = self.read("I")
        self.at += size
        return self.data[self.at - size : self.at]

    def text(self):
        return self.bytes().decode()

    def picture(self):
        return {"file": self.text(), "scale": self.read("2f"), "shift": self.read("2f")}


def read_map(data):
    r = Reader(data)
    assert r.read("4s") == b"OEGM"
    version = r.read("I")
    assert 13 <= version <= 18, f"version {version}"
    if version >= 17:
        r.list(lambda: (r.read("I"), r.text()))
    else:
        r.text(), r.text()

    def layout():
        _, count = r.read("2I")
        pairs = [r.read("2I") for _ in range(15)]
        return [(USES.get(use), FORMATS[number]) for use, number in pairs[:count]]

    def buffer():
        r.read("B")
        return r.bytes()

    def part():
        r.read("I")
        name = r.text()
        first, count, _, _ = r.read("4I")
        return {"material": name, "first": first, "count": count}

    def mesh():
        m = {}
        vertices, buffers, first_layout = r.read("3I")
        m["inputs"] = [(r.read("I"), layouts[first_layout + i]) for i in range(buffers)]
        _, m["indices"], m["layers"] = r.read("IIB")
        if version >= 18:
            r.read("I")
        m["rule"] = r.read("I") if version >= 15 else 0
        m["parts"] = r.list(part)
        m["two_sided"] = r.read("B")
        m["low"], m["high"], m["world"] = r.read("3f"), r.read("3f"), r.read("16f")
        m["quality"] = r.read("B")
        m["change"] = r.read("B") if version >= 14 else 0
        m["flags"] = r.read("H" if version >= 16 else "B")
        m["light"], m["fixed_light"] = r.picture(), r.picture()
        if version >= 17:
            m["pictures"] = r.list(lambda: (r.read("I"), r.text()))
            r.read("4f")
        else:
            r.picture()
        return m

    layouts = r.list(layout)
    vertex_buffers = r.list(buffer)
    index_buffers = r.list(buffer)
    return {"vertices": vertex_buffers, "indices": index_buffers, "meshes": r.list(mesh)}


def values(geometry, mesh, use):
    """One value of every vertex, such as its position."""
    for buffer, layout in mesh["inputs"]:
        form = "<" + "".join(f if name == use else f"{struct.calcsize(f)}x" for name, f in layout)
        if any(name == use for name, _ in layout):
            return list(struct.iter_unpack(form, geometry["vertices"][buffer]))
    return []


if __name__ == "__main__":
    geometry = read_map(open(sys.argv[1], "rb").read())
    with open(sys.argv[2], "w") as out:
        start = 1
        for mesh in geometry["meshes"]:
            w = mesh["world"]
            places = values(geometry, mesh, "position")
            for x, y, z in places:
                a, b, c = (w[k] * x + w[k + 4] * y + w[k + 8] * z + w[k + 12] for k in range(3))
                out.write(f"v {-a} {b} {c}\n")
            index = struct.unpack(f"<{len(geometry['indices'][mesh['indices']]) // 2}H", geometry["indices"][mesh["indices"]])
            for part in mesh["parts"]:
                out.write(f"g {part['material']}\n")
                corners = index[part["first"] : part["first"] + part["count"]]
                for i in range(0, len(corners), 3):
                    out.write("f {} {} {}\n".format(*(start + corner for corner in corners[i : i + 3][::-1])))
            start += len(places)
```

它还能把地图转换成 `.obj`，Blender 和大多数 3D 软件都能打开：

```sh
curl --compressed -O https://raw.communitydragon.org/latest/game/data/maps/mapgeometry/map22/base.mapgeo
python3 mapgeo.py base.mapgeo base.obj
```

程序为每个网格返回这些内容：

| 字段 | 含义 |
| --- | --- |
| `parts` | 使用同一种材质的一段三角形：材质名称、第一个索引和数量 |
| `low`、`high` | 网格在世界里的包围盒 |
| `world` | 把顶点放到世界里的矩阵，按列排列 |
| `layers`、`change`、`rule` | [什么时候显示](#什么时候显示什么) |
| `quality` | 在哪些画质下显示，每一位对应一档，16 是最高 |
| `flags` | 1：贴在别的网格上，例如地上的污渍。2：让后面的画面扭曲。8：关闭“视觉特效”时用的简化替代品 |
| `light` | [为它绘制的光照](#光照) |

- 游戏使用左手坐标系，y 轴朝上。程序把 x 反过来，这样在右手坐标系的软件里地图不会左右颠倒。
- `2e` 和 `4e` 是 16 位的小数。颜色的顺序是蓝、绿、红、透明度。

## 找到贴图

材质的名称就是 `{map}.materials.bin.json` 里的键：

```json
"Maps/KitPieces/TFT/Materials/Base/Default/Bench_A_MAT": {
  "samplerValues": [
    { "TextureName": "DiffuseTexture", "texturePath": "assets/maps/kitpieces/tft/textures/base/bench_a.tex" }
  ],
  "paramValues": [{ "name": "TintColor", "value": [0.5, 0.5, 0.5, 1.0] }],
  "techniques": [{ "passes": [{ "shader": "Shaders/StaticMesh/DefaultEnv_Flat" }] }]
}
```

- `texturePath` 按[游戏文件](../getting-started/asset-paths.md#规则二游戏文件)的规则转换：[`game/assets/maps/kitpieces/tft/textures/base/bench_a.png`](https://raw.communitydragon.org/latest/game/assets/maps/kitpieces/tft/textures/base/bench_a.png)。`{64755455029cfb54}` 这样的路径是没有人知道原名的[哈希值](../hashes.md)，文件在 `game/unknown/` 里。
- 贴图要乘以 `TintColor` 的两倍，所以 0.5 表示保持原样。
- pass 里的 `blendEnable` 表示材质是半透明的，`dstColorBlendFactor` 说明方式：1 是叠加发光，7 是按贴图的透明度覆盖，没有这个字段时材质其实是不透明的。
- 召唤师峡谷的草丛贴图是灰色的，颜色来自一张覆盖整个地图的小图片，也就是 [`game/data/maps/shipping/map11/map11.bin.json`](https://raw.communitydragon.org/latest/game/data/maps/shipping/map11/map11.bin.json) 里的 `mGrassTintTexture`。

## 光照

大多数地图的光照是预先画在图片里的。有光照图片的网格在 `light` 里写着文件名，每个顶点还有第二组坐标 `light_uv`：先乘以 `scale`，再加上 `shift`。地图的颜色是：

```text
texture × (light.rgb × lightMapColorScale + sunColor × slant × light.a)
```

`slant` 是表面朝向 `sunDirection` 的程度，也就是它和法线的点积，小于 0 时取 0。光照的设置在材质文件里，在 `__type` 为 `MapSunProperties` 的条目中，云顶之弈的棋盘则是 `MapLightingVolume`。召唤师峡谷没有这种图片，光照已经画在贴图里了。

## 什么时候显示什么

一个文件里同时装着地图的所有版本，全部画出来会乱成一团。`layers` 的每一位对应一个版本：

| 位 | 召唤师峡谷 | 云顶之弈棋盘 |
| --- | --- | --- |
| 1 | 开局 | |
| 2 | 炼狱 | |
| 4 | 山脉 | 第 1 阶段 |
| 8 | 海洋 | 第 2 阶段 |
| 16 | 云端 | 第 3 阶段 |
| 32 | 海克斯科技 | 第 4 阶段 |
| 64 | 炼金科技 | 基础 |

- 想得到开局时的地图，只取带有第 1 位的网格，棋盘则取带有 64 的网格。
- 在召唤师峡谷，`change` 说明元素龙改变地图时开局的网格会怎样：0 保留，1 消失，2 出现。
- `rule` 是材质文件里一个条目的[哈希值](../hashes.md)，它也能隐藏网格：在某种元素龙的版本里、纳什男爵的巢穴换了形状时，或者不在活动期间。`__type` 为 `ChildMapVisibilityController` 的条目把其他条目组合起来：`ParentMode` 为 1 时 `Parents` 里满足一个就行，为 3 时一个都不能满足，没有这个字段时必须全部满足。
- 随玩家等级变化的棋盘，两个版本常常在同一位里。它们的材质带有 `stencilEnable`：一种没有颜色的材质写入 `StencilReferenceId` 这个数字，其他材质只在写入之前或之后显示。

## 地图上站着什么

防御塔、水晶、野怪、商店老板、小动物和云顶之弈棋盘旁边的角色都不在 `.mapgeo` 里。材质文件用 `__type` 为 `MapPlaceableContainer` 的条目列出它们，放在 `items` 里。这是嚎哭深渊的一座防御塔，数字经过四舍五入：

```json
"{cc789acd}": {
  "transform": [[-0.695, 0, 0.719, 0], [0, 1, 0, 0], [-0.719, 0, -0.695, 0], [7885.1, -159, 7773.9, 1]],
  "name": "{2801a50d}",
  "Character": {
    "CharacterRecord": "Characters/Turret/CharacterRecords/HA_Outer",
    "Skin": "Characters/Turret/Skins/Skin29"
  },
  "Team": { "Team": 200 }
}
```

一共有三类：

| 种类 | 是哪个角色 | 是哪个皮肤 | 动画 |
| --- | --- | --- | --- |
| 防御塔、野怪、商店老板 | `Character.Skin` | 末尾的数字 | `CharacterMesh.IdleAnimationName` |
| 云顶之弈棋盘旁边的角色 | `PropName` | `SkinID` | `IdleAnimationName` |
| 蜗牛、魄罗等小动物，`type` 为 10 | `name` 去掉 `LevelProp_` 和末尾的数字 | `mapObjectSkinID` | |

- 皮肤的文件是 `game/data/characters/{character}/skins/skin{number}.bin.json`，全部小写，内容见[模型和特效](effects.md)。里面的 `skinScale` 会在 `transform` 之外再放大或缩小模型。
- 没有写皮肤编号时就是 0。没有写动画时，播放这个角色的第一个待机动画。
- `transform` 有四行，最后一行是位置，坐标和地图一样是左手系。
- `Team` 为 200 是红色方，300 是中立，蓝色方没有这个字段。
- `mVisibilityFlags` 和网格的 `layers` 意思相同，没有写时是 255。`VisibilityController` 和 `rule` 意思相同。
- 在召唤师峡谷，元素龙平时放在地图旁边，出场的位置是名为 `DragonCamp` 的条目。
- 有些条目只是用来点击的，例如 `tft_generic_interaction`：它们的材质里 `Alpha` 为 0。

## 地图上的特效

火焰、雪、瀑布、霓虹灯，还有很多云顶之弈棋盘的地面，都是特效。它们也在 `items` 里，`__type` 是 `MapParticle`。这是嚎哭深渊的雪：

```json
"{435f6808}": {
  "transform": [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [11065.7, -57, 5322.1, 1]],
  "name": "Env_MB_Snow_01_4",
  "system": "Maps/Particles/HA/Base/HA_Env_Snow_01",
  "groupName": "snow",
  "__type": "MapParticle"
}
```

- `system` 是同一个材质文件里的键，对应特效本身，也就是一个 `VfxSystemDefinitionData`。各个字段的含义见[特效里有什么](effects.md#特效里有什么)。
- `transform`、`mVisibilityFlags` 和 `VisibilityController` 与角色的用法相同。矩阵还可以放大或旋转特效。
- `colorModulate` 是要和特效相乘的颜色。
- 带有 `startDisabled` 或 `Transitional` 的特效开局时不显示，等到发生某件事时游戏才会打开它，例如元素龙改变地图。
- `eyeCandy` 表示关闭“视觉特效”后这个特效会消失。

随玩家等级变化的棋盘，两个版本的特效也都在文件里。`stencilMode` 为 2 的发射器只在写入过 `StencilReferenceId` 这个数字的地方显示，为 3 的只在没有写入过的地方显示。这个数字和棋盘[材质](#什么时候显示什么)里的是同一个。

流动的水在这些文件里没有形状，由游戏绘制。

## 其他程序

[LtMAO](https://github.com/tarngaina/LtMAO) 和 [LeagueToolkit](https://github.com/LeagueToolkit/LeagueToolkit) 也能读取 `.mapgeo`。
