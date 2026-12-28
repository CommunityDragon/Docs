---
title: bin 文件
description: 怎样读懂 .bin.json，以及它背后的二进制 .bin 文件格式。
order: 61
---

# bin 文件

bin 文件保存游戏本体的设置：属性、技能、特效、装备、地图。[客户端 JSON 文件](league/README.md)里没有的准确数值都在这里。每个文件 CommunityDragon 都提供两种形式：

- [`game/data/characters/aatrox/aatrox.bin.json`](https://raw.communitydragon.org/latest/game/data/characters/aatrox/aatrox.bin.json)：转换成 JSON 的版本，通常用这个。
- [`game/data/characters/aatrox/aatrox.bin`](https://raw.communitydragon.org/latest/game/data/characters/aatrox/aatrox.bin)：拳头的原始文件，格式见这一页的[后半部分](#bin-文件头)。

## 去哪里找

| 文件 | 内容 |
| --- | --- |
| `game/data/characters/{name}/{name}.bin.json` | 英雄的属性和技能 |
| `game/data/characters/{name}/skins/skin{n}.bin.json` | 皮肤的模型、贴图和特效，见[模型和特效](league/effects.md) |
| [`game/items.cdtb.bin.json`](https://raw.communitydragon.org/latest/game/items.cdtb.bin.json) | 装备 |
| [`game/maps/modespecificdata/`](https://raw.communitydragon.org/cn/latest/game/maps/modespecificdata/) | 各个模式的强化符文和其他规则 |

`{name}` 是英雄 `alias` 的小写形式，例如孙悟空是 `monkeyking`。

## 读取 .bin.json

```json
{
  "Characters/Aatrox/CharacterRecords/Root": {
    "mCharacterName": "Aatrox",
    "baseHPModifiable": { "baseValue": 650.0, "__type": "ModifiableFloat" },
    "spellNames": ["AatroxQAbility/AatroxQ", "AatroxWAbility/AatroxW", "AatroxEAbility/AatroxE", "AatroxRAbility/AatroxR"],
    "__type": "CharacterRecord"
  },
  "__linked": []
}
```

- 最外层的每个键是一个**条目**，名称通常是一个路径。`__linked` 不是条目，它列出和这个文件有关的其他 bin 文件。
- `__type` 说明这是什么类型的对象。没有 `__type` 的对象是由键和值组成的表。
- **引用写成字符串**。`"mCharacterPassiveSpell": "Characters/Aatrox/Spells/…"` 是另一个条目的键，可能在这个文件里，也可能在别的文件里。`{00000000}` 表示没有引用任何东西。
- **没有就是默认值**。等于默认值的字段经常被省略，所以 `undefined` 可能表示 0 或 `false`。
- **名称可能是哈希值**，例如 `{726ee5cd}`，见[哈希名称](hashes.md)。
- 数字用 32 位保存，所以 1.3 会显示成 `1.2999999523162842`，请四舍五入。
- 图片路径以 `.tex` 或 `.dds` 结尾，[资源路径](getting-started/asset-paths.md#规则二游戏文件)里有转换成链接的方法。

> [!TIP]
> 请用键或 `__type` 查找条目，不要依赖它在文件里的位置。

### 英雄的基础属性

```js
const GAME = "https://raw.communitydragon.org/latest/game/";

async function record(alias) {
  const name = alias.toLowerCase();
  const bin = await (await fetch(`${GAME}data/characters/${name}/${name}.bin.json`)).json();
  const key = Object.keys(bin).find((k) => k.toLowerCase() === `characters/${name}/characterrecords/root`);
  return bin[key];
}

const aatrox = await record("Aatrox");
aatrox.baseHPModifiable.baseValue;  // 650
aatrox.hpPerLevelModifiable.baseValue;
```

```python
import json, urllib.request

GAME = "https://raw.communitydragon.org/latest/game/"

def record(alias):
    name = alias.lower()
    request = urllib.request.Request(f"{GAME}data/characters/{name}/{name}.bin.json", headers={"User-Agent": "my-stats-tool"})
    data = json.load(urllib.request.urlopen(request))
    return next(entry for key, entry in data.items() if key.lower() == f"characters/{name}/characterrecords/root")

record("Aatrox")["baseHPModifiable"]["baseValue"]  # 650.0
```

下面每个字段都是一个带 `baseValue` 的对象：

| 属性 | 字段 | 每级成长 |
| --- | --- | --- |
| 生命值 | `baseHPModifiable` | `hpPerLevelModifiable` |
| 攻击力 | `baseDamageModifiable` | `damagePerLevelModifiable` |
| 护甲 | `baseArmorModifiable` | `armorPerLevelModifiable` |
| 魔法抗性 | `baseMR` | `mrPerLevel` |
| 攻击速度 | `attackSpeedModifiable` | `attackSpeedPerLevelModifiable`，单位是百分比 |
| 移动速度 | `baseMoveSpeedModifiable` | |
| 攻击距离 | `attackRangeModifiable` | |

字段名有时会改变。读取旧版本之前，请先看看文件内容。

技能数值见[技能描述](league/tooltips.md)。

## BIN 文件头

从这里开始讲的是二进制 `.bin` 文件，只有自己编写解析程序时才需要。[CDTB](https://github.com/CommunityDragon/CDTB) 和 [cdragon-rs](https://github.com/CommunityDragon/cdragon-rs) 已经可以读取它们。

所有数字都是小端序。文件开头是：

| 位置 | 大小 | 格式 | 说明 |
| ---:| ----:| ------ | --- |
| 0 | 4 | `PROP` | 文件标识 |
| 4 | 4 | u32 | 版本，当前文件是 3 |

后面数据的解析方式取决于版本。

从版本 2 开始，文件头后面是引用的其他 BIN 文件（一个路径列表）：

| 位置 | 大小 | 格式 | 说明 |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | 引用文件的数量 |
| 4 | ?×*n* | string | 引用文件的路径 |

接下来是条目的类型（在更旧的 BIN 文件里，直接跟在版本后面）：

| 位置 | 大小 | 格式 | 说明 |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | 条目数量 |
| 4 | 4×*n* | u32 | 条目类型，以[哈希值](#bin-哈希)表示 |

## BIN 条目

条目按照类型的顺序依次排列。条目头：

| 位置 | 大小 | 格式 | 说明 |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | 条目长度，从这个数字之后开始计算 |
| 4 | 4 | u32 | 条目的[哈希值](#bin-哈希) |
| 8 | 2 | u16 | 字段数量 |

后面是各个字段，形式和[结构体的字段](#struct-和-embedded)相同。

## 数据类型

BIN 数据是结构化的，每个值都有类型。有些类型可以嵌套，里面包含其他值。

| 编号 | 格式 | 大小 | 可嵌套 | 说明 |
| -----:| ----------- | -----:|:------:| --- |
| 0 | empty | 6 | | |
| 1 | bool | 1 | | |
| 2 | s8 | 1 | | |
| 3 | u8 | 1 | | |
| 4 | s16 | 2 | | |
| 5 | u16 | 2 | | |
| 6 | s32 | 4 | | |
| 7 | u32 | 4 | | |
| 8 | s64 | 8 | | |
| 9 | u64 | 8 | | |
| 10 | float | 4 | | |
| 11 | vec2(float) | 8 | | |
| 12 | vec3(float) | 12 | | |
| 13 | vec4(float) | 16 | | |
| 14 | matrix4x4 | 64 | | |
| 15 | rgba | 4 | | RGBA，每个分量一个字节 |
| 16 | string | 2+*n* | | 先是 2 字节的长度，然后是内容 |
| 17 | hash | 4 或 8 | | [BIN 哈希](#bin-哈希)。16.21 起，在 `StaticMaterialDef` 里是 8 字节 |
| 18 | path | 8 | | 文件路径的 XXH64，10.23 起 |
| 0x80 | container | > 9 | ✓ | 同一类型的值组成的数组 |
| 0x81 | container | > 9 | ✓ | 另一种数组，格式相同，10.8 起 |
| 0x82 | struct | > 10 | ✓ | [带有命名字段的结构体](#struct-和-embedded) |
| 0x83 | embedded | > 10 | ✓ | [带有命名字段的结构体](#struct-和-embedded) |
| 0x84 | link | 4 | | 另一个条目的哈希值 |
| 0x85 | option | 2+*n* | ✓ | 可能为空的值 |
| 0x86 | map | > 10 | ✓ | 键值对 |
| 0x87 | flag | 1 | | 用作标记的布尔值 |

9.23 之前，最后几种类型的编号不同：18 container、19 struct、20 embedded、21 link、22 option、23 map、24 flag。

**注意**：值的大小要么固定（例如数字类型），要么写在头部（例如 struct）。唯一的例外是嵌套的字符串，它们的大小无法从头部得知。

## struct 和 embedded

struct 和 embedded 把值保存在字段里。每个字段有一个类型和一个由名称计算出的哈希值。字段都是可选的。

**注意**：两者的格式相同，区别只在于游戏在内存里怎样存放它们。

数据开头是：

| 位置 | 大小 | 格式 | 说明 |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | 结构体名称的哈希值 |
| 4 | 4 | u32 | 数据大小（剩余字节数） |
| 8 | 2 | u16 | 字段数量 |

**注意**：如果名称的哈希值是 0，这个结构体为空，到这里就结束。

后面是各个字段。每个字段先有一个小的头部，然后是值：

| 位置 | 大小 | 格式 | 说明 |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | 字段名称的哈希值 |
| 4 | 1 | u8 | 字段类型 |

## 其他嵌套类型

container、option 和 map 里的元素依次排列，类型相同，类型写在头部。

### container

| 位置 | 大小 | 格式 | 说明 |
| ---:| -----:| ------ | --- |
| 0 | 1 | u8 | 值的类型 |
| 1 | 4 | u32 | 数据大小（剩余字节数） |
| 5 | 4 | u32 | 值的数量 |

### option

| 位置 | 大小 | 格式 | 说明 |
| ---:| -----:| ------ | --- |
| 0 | 1 | u8 | 值的类型 |
| 1 | 1 | u8 | 有值时为 1，否则为 0 |

### map

| 位置 | 大小 | 格式 | 说明 |
| ---:| -----:| ------ | --- |
| 0 | 1 | u8 | 键的类型 |
| 1 | 1 | u8 | 值的类型 |
| 2 | 4 | u32 | 数据大小（剩余字节数） |
| 6 | 4 | u32 | 键值对的数量 |

## BIN 哈希

BIN 文件用 32 位哈希值来标识字段和引用某些数据。

算法是 FNV-1a，计算之前先把字符串转成小写。[哈希名称](hashes.md)里有现成的代码和已知名称的列表。

## 补丁文件

补丁文件用来覆盖某些 BIN 条目。格式和 BIN 文件相同，只是在通常的 `PROP` 标识之前多了一段头部。

| 位置 | 大小 | 格式 | 说明 |
| ---:| ----:| ------ | --- |
| 0 | 4 | `PTCH` | 文件标识 |
| 4 | 4 | u32 | *含义未知*（总是 1） |
| 8 | 4 | u32 | *含义未知*（总是 0） |
| 12 | 4 | `PROP` | BIN 文件标识，后面是通常的数据 |

从版本 3 开始，条目后面还有一个修改列表。开头是 u32 类型的数量，每处修改是：

| 位置 | 大小 | 格式 | 说明 |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | 要修改的条目的哈希值 |
| 4 | 4 | u32 | 数据大小（剩余字节数） |
| 8 | 1 | u8 | 值的类型 |
| 9 | 2+*n* | string | 字段在条目里的路径 |
| … | ? | | 新的值 |

在 JSON 里，它们位于 `__patches`。
