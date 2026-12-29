---
title: 哈希名称
description: 为什么有些键和文件叫 {a1b2c3d4}，怎样从名称算出哈希值，以及已知名称的列表在哪里。
order: 62
---

# 哈希名称

拳头的文件经常不直接保存名称，而是保存一个简短的数字，也就是哈希值。CommunityDragon 会在已知名称的列表里查找每个哈希值，然后写出名称。如果还没有人找到对应的名称，看到的就是哈希值：

| 看到的形式 | 出现的位置 | 算法 |
| --- | --- | --- |
| `{726ee5cd}` | `.bin.json` 里的键、字段或类型，以及云顶之弈数据里的变量 | FNV-1a，32 位 |
| `{78b4c142b4f275a0}` | `.bin.json` 里作为值的文件路径 | XXH64 |
| `{e8e194e5e67ca267}` | `.bin.json` 的材质（`StaticMaterialDef`）里的名称，16.21 起 | XXH3，64 位 |
| `{237fb4b028}` | `.stringtable.json` 里的键 | XXH3，取最后 38 位 |
| `game/unknown/001372f635d978d7.png` | 文件名 | XXH64 |

哈希值不能还原成名称，只能猜一个名称，计算它的哈希值，再比较是否相同。找到名称之后，下一个版本的文件就会显示它，所以同一个键可能从 `{726ee5cd}` 变成一个单词。

## 计算哈希值

所有算法都要先把名称转成小写。

### bin 文件里的名称

32 位的 FNV-1a 很短，可以自己写：

```js
function fnv1a(name) {
  let hash = 0x811c9dc5;
  for (const byte of new TextEncoder().encode(name.toLowerCase())) {
    hash = Math.imul(hash ^ byte, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

fnv1a("mCharacterName"); // "ff675dd4"
```

```python
def fnv1a(name):
    value = 0x811C9DC5
    for byte in name.lower().encode():
        value = ((value ^ byte) * 0x01000193) & 0xFFFFFFFF
    return f"{value:08x}"

fnv1a("primaryAbilityResource")  # "bbd81e0d"
```

```csharp
static string Fnv1a(string name)
{
    uint hash = 0x811c9dc5;
    foreach (var b in System.Text.Encoding.UTF8.GetBytes(name.ToLowerInvariant()))
        hash = unchecked((hash ^ b) * 0x01000193);
    return hash.ToString("x8");
}
```

### 文件路径

算法是 XXH64，种子为 0。在 Python 里，用 `pip install xxhash` 安装 [xxhash](https://pypi.org/project/xxhash/)：

```python
import xxhash

def path_hash(path):
    return xxhash.xxh64(path.lower().encode()).hexdigest()

path_hash("data/characters/aatrox/animations/skin0.bin")  # "d27263ee9e2aa4ce"
```

这里要用拳头压缩包里的路径：前面没有 `game/`，扩展名用原来的（`.tex`，不是 `.png`）。

### 文本键

算法是 64 位的 XXH3，只保留最后 38 位：

```python
import xxhash

def text_key(key, bits=38):
    value = xxhash.xxh3_64_intdigest(key.lower().encode())
    return f"{value & ((1 << bits) - 1):010x}"

text_key("Spell_TFT16_AhriSpell_Name")  # "237fb4b028"
```

当 bin 文件引用了一段文本，而[文本表](league/tooltips.md#文本表)里找不到这个键时就要用到它：再查一次 `{` + 哈希值 + `}`。[`cdragon/texts/`](league/tooltips.md#文本表) 里的文件带有今天已知的全部名称，旧版本也一样。

| 版本 | 算法 | 位数 |
| --- | --- | --- |
| 15.2 起 | XXH3 | 38 |
| 14.15 到 15.1 | XXH3 | 39 |
| 14.15 之前 | XXH64 | 39，最旧的文件是 40 |

## 已知名称的列表

列表在 [`raw.communitydragon.org/data/hashes/lol/`](https://raw.communitydragon.cn/data/hashes/lol/)。每行是一个哈希值、一个空格和一个名称。

| 列表 | 内容 |
| --- | --- |
| [`hashes.binfields.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.binfields.txt) | bin 文件里的字段 |
| [`hashes.bintypes.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.bintypes.txt) | bin 文件里的类型 |
| [`hashes.binentries.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.binentries.txt) | bin 文件里的条目，以及对它们的引用 |
| [`hashes.binhashes.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.binhashes.txt) | bin 文件里的其他哈希值 |
| [`hashes.binhashes.xxh3.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.binhashes.xxh3.txt) | 材质里的名称 |
| [`hashes.game.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.game.txt) | 游戏文件（`.wad.client`），超过 200 MB |
| [`hashes.lcu.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.lcu.txt) | 客户端文件（`.wad`） |
| [`hashes.rst.xxh3.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.rst.xxh3.txt) | 14.15 起的文本键 |
| [`hashes.rst.xxh64.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.rst.xxh64.txt) | 14.15 之前的文本键 |

两个文本键列表保存的是完整的 64 位，比较之前请先截取到需要的位数。

列表的源文件在 [Data 仓库](https://github.com/CommunityDragon/Data/tree/master/hashes/lol)，那里把很大的游戏文件列表拆成了几部分。用 [CDTB](https://github.com/CommunityDragon/CDTB) 的 `cdtb fetch-hashes` 可以下载所有列表。

## 没有已知名称的文件

它们以哈希值作为文件名：游戏文件在 `game/unknown/{hash}.png`，客户端文件在 `plugins/{plugin}/unknown/{hash}.json`。扩展名是根据内容推测的。[`cdragon/files.unknown.txt`](https://raw.communitydragon.org/latest/cdragon/files.unknown.txt) 列出某个版本里没有名称的哈希值，16.24 有 1,783 个。

找到了名称？请向 [Data 仓库](https://github.com/CommunityDragon/Data)提交 pull request，下一个版本所有人都能用上。
