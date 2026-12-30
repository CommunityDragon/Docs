---
title: 模型和特效
description: 皮肤的 3D 模型、骨骼、动画和特效在哪里，这些文件怎样互相引用。
order: 11
---

# 模型和特效

只想看皮肤的 3D 模型，不需要读这一页：在 explore 上打开皮肤的文件夹，例如[阿狸的](https://explore.communitydragon.cn/lol/latest/game/assets/characters/ahri/skins/base/)，点“3D 查看”就行，动作和列表里的每个特效都能播放。想用在自己的网页或程序里，请用[做好的 `.glb`](models.md)：模型、贴图和站立动画都在一个文件里，例如[阿狸的](https://cdn.communitydragon.org/latest/champion/ahri/model)，不需要自己读取 `skin0.bin`。这一页写给要自己读取这些文件的程序。

| 文件 | 是什么 | raw 上从哪个版本开始有 |
| --- | --- | --- |
| `.skn` | 模型。旁边的同名文件夹里有各个部件的 `.obj`，从 9.7 开始有 | 10.12 |
| `.skl` | 带动模型的骨骼 | 16.24 |
| `.anm` | 一段动画 | 16.24 |
| `.scb`、`.sco` | 组成特效的形状，例如圆环或圆锥 | 16.24 |
| `.mapgeo` | 整张地图，见 [3D 地图](maps.md) | 16.24 |
| `.tex` | 贴图，在 raw 上是 `.png` | 一直都有 |

`latest` 和 `pbe` 里这些都有。16.24 以前的版本只有模型和贴图。

## 从皮肤的 bin 文件开始

每个皮肤和炫彩都有一个 [bin 文件](../binfile.md)，里面写着其他所有文件：

```text
game/data/characters/{name}/skins/skin{n}.bin.json
```

`{name}` 是英雄 `alias` 的小写形式，`{n}` 是[皮肤的编号](skins.md#id-的规则)，前面不补零：[`ahri/skins/skin0.bin.json`](https://raw.communitydragon.org/latest/game/data/characters/ahri/skins/skin0.bin.json) 是阿狸的默认皮肤。

`__type` 为 `SkinCharacterDataProperties` 的条目就是皮肤本身：

| 字段 | 指向什么 |
| --- | --- |
| `skinMeshProperties.simpleSkin` | 模型 |
| `skinMeshProperties.skeleton` | 骨骼 |
| `skinMeshProperties.texture` | 贴图。模型的个别部件用的其他贴图在 `materialOverride` 里 |
| `skinMeshProperties.initialSubmeshToHide` | 一开始隐藏的部件，用空格分开 |
| `skinAnimationProperties.animationGraphData` | `game/data/characters/{name}/animations/skin{n}.bin.json` 里的一个条目，包含所有动画 |
| `mResourceResolver` | 特效列表，在同一个文件靠后的位置 |

文件路径按[游戏文件](../getting-started/asset-paths.md#规则二游戏文件)的规则转换：全部小写，前面加 `game/`，`.tex` 换成 `.png`。

## 查找一个特效

每个特效有一个短名称，例如阿狸 Q 技能的宝珠是 `Ahri_Q_mis`。同一个英雄的皮肤都用这些短名称，但各自对应自己的特效。从名称找到特效要三步：

1. 在皮肤文件里找到 `__type` 为 `ResourceResolver` 的条目。它的 `resourceMap` 把短名称对应到另一个条目的键。
2. 在皮肤文件里找这个键。
3. 找不到的话，再到这个英雄的共用文件 [`game/data/characters/ahri/ahri_multi.bin.json`](https://raw.communitydragon.org/latest/game/data/characters/ahri/ahri_multi.bin.json) 里找。

大部分特效都在共用文件里，因为炫彩用的就是原皮肤的特效。在游戏里，它们分散在很多文件中，每一组共用内容的皮肤各有一个文件。CommunityDragon 把它们合在一起，所以一个英雄只要读一个文件。这个文件可能很大：阿狸的有 14 MB，程序支持 gzip 的话只要下载 2 MB。

```js
const GAME = "https://raw.communitydragon.org/latest/game/";
const read = async (path) => (await fetch(GAME + path)).json();

async function effects(champion, skin) {
  const folder = `data/characters/${champion}/`;
  const own = await read(`${folder}skins/skin${skin}.bin.json`);
  const shared = await read(`${folder}${champion}_multi.bin.json`);
  const { resourceMap } = Object.values(own).find((entry) => entry.__type === "ResourceResolver");
  return new Map(Object.entries(resourceMap).map(([name, key]) => [name, own[key] ?? shared[key]]));
}

const ahri = await effects("ahri", 0);
const orb = ahri.get("Ahri_Q_mis");
orb.complexEmitterDefinitionData.map((emitter) => emitter.emitterName);
// ["GroundDarkness", "OverlayGlow", "Inner_Light3", …]，一共 16 个
```

```python
import gzip, json, urllib.request

GAME = "https://raw.communitydragon.org/latest/game/"

def read(path):
    request = urllib.request.Request(GAME + path, headers={"User-Agent": "my-effects-tool", "Accept-Encoding": "gzip"})
    with urllib.request.urlopen(request) as answer:
        body = answer.read()
        return json.loads(gzip.decompress(body) if answer.headers["Content-Encoding"] == "gzip" else body)

def effects(champion, skin):
    folder = f"data/characters/{champion}/"
    own, shared = read(f"{folder}skins/skin{skin}.bin.json"), read(f"{folder}{champion}_multi.bin.json")
    names = next(e for e in own.values() if isinstance(e, dict) and e.get("__type") == "ResourceResolver")["resourceMap"]
    return {name: own.get(key) or shared.get(key) for name, key in names.items()}

len(effects("ahri", 0)["Ahri_Q_mis"]["complexEmitterDefinitionData"])  # 16
```

有少数名称找不到对应的特效。`{00000000}` 表示这个皮肤没有这个特效。其余的属于别的英雄或地图，从键就能看出来：`Characters/Kayn/Skins/Skin0/…` 在凯隐的文件里。

## 特效里有什么

一个特效（`VfxSystemDefinitionData`）由一组同时启动的**发射器**组成。每个发射器只发出一种粒子：有的画光晕，有的画烟雾，有的画火花。

| 特效的字段 | 含义 |
| --- | --- |
| `particleName` | 完整名称，例如 `Ahri_Base_Q_mis` |
| `complexEmitterDefinitionData` | 发射器列表 |
| `soundOnCreateDefault` | 出现时播放的声音，是一个[事件名称](../sounds.md) |
| `soundPersistentDefault` | 特效存在期间一直播放的声音 |
| `buildUpTime` | 第一次显示时，特效已经运行了多少秒 |

拳头没有公开说明这些字段。一个发射器可能有一百多个字段，下面是最常用的。[LoL Meta Wiki](https://meta-wiki.leaguetoolkit.dev)（英文）解释了全部字段和它们的默认值。

### 粒子什么时候出现和消失

| 字段 | 含义 |
| --- | --- |
| `rate` | 每秒发出多少粒子。有 `isSingleParticle` 时，全部同时发出，而且只发一次 |
| `lifetime` | 发射器在第几秒停止，从特效开始时算起。没有这个字段就和特效一样久 |
| `particleLifetime` | 每个粒子存在多少秒。小于 0 时一直留到特效结束 |
| `particleLinger` | 特效结束后，粒子还会停留多少秒 |
| `timeBeforeFirstEmission` | 发出第一个粒子之前等待多少秒 |

### 粒子在哪里、怎样移动

| 字段 | 含义 |
| --- | --- |
| `EmitterPosition` | 发射器的位置，依次是 x、y（向上）、z |
| `SpawnShape` | 粒子出现在发射器周围的什么地方：固定偏移、方块、圆柱或球 |
| `bindWeight` | 1：粒子跟着特效移动；0：留在出现的地方 |
| `birthVelocity`、`worldAcceleration`、`birthDrag` | 速度、加速度和阻力 |
| `birthOrbitalVelocity` | 绕中心旋转 |
| `fieldCollectionDefinition` | 噪声、吸引等作用力 |
| `birthRotation0`、`birthRotationalVelocity0` | 角度和旋转速度，单位是度 |
| `birthScale0`、`scale0` | 一开始的大小，以及之后乘上的倍数 |

### 粒子的外观

| 字段 | 含义 |
| --- | --- |
| `texture` | 图片 |
| `texDiv`、`numFrames` | 图片是一张序列图：分成几列几行，用到多少帧 |
| `birthColor`、`Color` | 红、绿、蓝和透明度，从 0 到 1。两者都会和图片相乘 |
| `particleColorTexture` | 从这张图片取颜色，可以代替 `Color`，也可以和它一起用 |
| `blendMode` | 怎样叠加到画面上。4 是增加亮度，用于光晕和火花；1 是盖住后面的内容，用于烟雾和阴影 |
| `pass` | 绘制顺序：数字越大越晚画，也就越靠上 |
| `primitive` | 画的是什么。没有这个字段就是一张始终面向镜头的图片 |
| `alphaErosionDefinition` | 让图片按另一张图片的纹样逐渐消散 |
| `textureMult` | 和第一张图片相乘的第二张图片 |
| `birthUvScrollRate`、`emitterUvScrollRate` | 图片滚动的速度 |
| `isGroundLayer` | 贴在地面上的内容为 1 |

| `primitive` | 画什么 |
| --- | --- |
| `VfxPrimitiveArbitraryQuad` | 可以任意转动的平面图片，例如地上的圆圈 |
| `VfxPrimitiveMesh` | `.scb` 文件里的形状，或者自带骨骼和动画的模型 |
| `VfxPrimitiveAttachedMesh` | 再画一次英雄的模型，但换一张贴图。`mSubmeshesToDraw` 说明画哪些部件 |
| `VfxPrimitiveCameraTrail`、`VfxPrimitiveArbitraryTrail` | 移动的特效后面的拖尾 |
| `VfxPrimitiveRay`、`VfxPrimitiveBeam` | 射线，或者两点之间的光束 |
| `VfxPrimitivePlanarProjection` | 投影到地面上的图片 |

发射器还可以启动别的特效：`childParticleSetDefinition` 里的 `effectKey` 是它们的短名称，旁边写着它们出现在哪些骨骼上。

## 会变化的值

普通的数字直接写出来，但大部分字段是一个对象：

```json
{
  "constantValue": 1.0,
  "dynamics": {
    "times": [0.0, 0.2, 1.0],
    "values": [0.0, 1.0, 0.0],
    "__type": "VfxAnimatedFloatVariableData"
  },
  "__type": "ValueFloat"
}
```

- 没有 `dynamics` 时，用 `constantValue`。
- `times` 从 0 到 1，表示从开始到结束，每个时间点对应一个值，中间的值要插值计算。以 `birth` 开头的字段按发射器的时间计算，`Color` 和 `scale0` 按粒子的时间计算。
- `probabilityTables` 让数值随机变化：把值乘上一个随机数，`keyValues` 是随机数的最小值和最大值。`[-1, 1]` 会让速度 30 变成 -30 到 30 之间的任意值。有 x、y、z 的值，每个方向各有一张表，空的表不改变任何东西。

## 动画里的特效

特效什么时候开始由动画决定。在 `animations/skin{n}.bin.json` 里，`mClipDataMap` 的每个片段用 `mAnimationResourceData.mAnimationFilePath` 指明动画文件，用 `mEventDataMap` 列出事件。`__type` 为 `ParticleEventData` 的事件里，`mEffectKey` 是特效的短名称，`mStartFrame` 是开始的帧，`mParticleEventDataPairList` 是骨骼。

## 用其他程序打开

[LtMAO](https://github.com/tarngaina/LtMAO) 和 [LeagueToolkit](https://github.com/LeagueToolkit/LeagueToolkit) 直接读取拳头的原始文件，能打开 `.skn`、`.skl`、`.anm`、`.scb` 和 `.bin`。要一次下载整个文件夹，请用 explore 上的[**下载文件夹**](../getting-started/bulk-downloads.md#下载一个文件夹)。
