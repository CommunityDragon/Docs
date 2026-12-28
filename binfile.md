---
title: Bin files
description: How to read a .bin.json, and the binary format of the .bin files behind it.
order: 61
---

# Bin files

Bin files hold the settings of the game itself: stats, abilities, effects, items, maps. They have the exact numbers that the finished [client JSON files](league/README.md) leave out. CommunityDragon publishes each one twice:

- [`game/data/characters/aatrox/aatrox.bin.json`](https://raw.communitydragon.org/latest/game/data/characters/aatrox/aatrox.bin.json): converted to JSON. This is the one to use.
- [`game/data/characters/aatrox/aatrox.bin`](https://raw.communitydragon.org/latest/game/data/characters/aatrox/aatrox.bin): Riot's file. The [second half](#bin-header) of this page describes its format.

## Where to look

| File | Holds |
| --- | --- |
| `game/data/characters/{name}/{name}.bin.json` | Stats and abilities of a champion |
| `game/data/characters/{name}/skins/skin{n}.bin.json` | Model, textures and effects of a skin, see [Models and effects](league/effects.md) |
| [`game/items.cdtb.bin.json`](https://raw.communitydragon.org/latest/game/items.cdtb.bin.json) | Items |
| [`game/maps/modespecificdata/`](https://raw.communitydragon.org/latest/game/maps/modespecificdata/) | Augments and other rules of a mode |

`{name}` is the `alias` of the champion in lower case, such as `monkeyking` for Wukong.

## Reading a .bin.json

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

- Each key at the top is an **entry**, usually with a path as its name. `__linked` is not an entry: it lists other bin files that belong to this one.
- `__type` says what kind of object you have. An object without `__type` is a table of keys and values.
- **Links are strings.** `"mCharacterPassiveSpell": "Characters/Aatrox/Spells/…"` is the key of another entry, in this file or in another one. `{00000000}` is a link to nothing.
- **Missing means default.** A field with its usual value is often left out, so `undefined` can mean 0 or `false`.
- **Names can be hashes**, such as `{726ee5cd}`. See [Hashed names](hashes.md).
- Numbers are stored with 32 bits, so 1.3 looks like `1.2999999523162842`. Round them.
- Paths of pictures end in `.tex` or `.dds`. [Asset paths](getting-started/asset-paths.md#rule-2-game-files) turns them into links.

> [!TIP]
> Find an entry by its key or its `__type`, never by its position in the file.

### Base stats of a champion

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

Each of these fields is an object with a `baseValue`:

| Stat | Field | Growth per level |
| --- | --- | --- |
| Health | `baseHPModifiable` | `hpPerLevelModifiable` |
| Attack damage | `baseDamageModifiable` | `damagePerLevelModifiable` |
| Armor | `baseArmorModifiable` | `armorPerLevelModifiable` |
| Magic resist | `baseMR` | `mrPerLevel` |
| Attack speed | `attackSpeedModifiable` | `attackSpeedPerLevelModifiable`, in percent |
| Move speed | `baseMoveSpeedModifiable` | |
| Attack range | `attackRangeModifiable` | |

Fields get new names now and then. In older patches, look at the file first.

For the numbers of abilities, see [Tooltips](league/tooltips.md).

## BIN header

From here on, this page is about the binary `.bin` files. You need it only to write your own reader. [CDTB](https://github.com/CommunityDragon/CDTB) and [cdragon-rs](https://github.com/CommunityDragon/cdragon-rs) can read them already.

All numbers are little-endian. The file starts with the following header:

| Pos | Size | Format | Description |
| ---:| ----:| ------ | --- |
| 0 | 4 | `PROP` | magic code |
| 4 | 4 | u32 | version, 3 in current files |

Parsing of following data depends on the version.

Starting from version 2, the header is followed by links to other BIN files (a list of their paths):

| Pos | Size | Format | Description |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | linked files count |
| 4 | ?×*n* | string | linked files paths |

After linked files (or version for older BIN files) are the entry types:

| Pos | Size | Format | Description |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | entry count |
| 4 | 4×*n* | u32 | entry types, as [hashes](#bin-hashes) |

## BIN entries

The entries follow in the same order as their types. Entry header:

| Pos | Size | Format | Description |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | entry length, counted from after this number |
| 4 | 4 | u32 | entry [hash](#bin-hashes) |
| 8 | 2 | u16 | field count |

The header is followed by the fields, in the same form as the [fields of a struct](#structs-and-embeddeds).

## Data types

BIN data is structured and each value is typed. Some types are nested and can contain other values.

| Value | Format | Size | Nested | Description |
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
| 15 | rgba | 4 | | RGBA byte values |
| 16 | string | 2+*n* | | 2-byte size followed by content |
| 17 | hash | 4 or 8 | | [BIN hash](#bin-hashes) value. 8 bytes in a `StaticMaterialDef` since 16.21 |
| 18 | path | 8 | | XXH64 of a file path, since 10.23 |
| 0x80 | container | > 9 | ✓ | array of values of the same type |
| 0x81 | container | > 9 | ✓ | a second kind of array with the same format, since 10.8 |
| 0x82 | struct | > 10 | ✓ | [structure with named fields](#structs-and-embeddeds) |
| 0x83 | embedded | > 10 | ✓ | [structure with named fields](#structs-and-embeddeds) |
| 0x84 | link | 4 | | hash of another entry |
| 0x85 | option | 2+*n* | ✓ | an optional value |
| 0x86 | map | > 10 | ✓ | key/value pairs |
| 0x87 | flag | 1 | | boolean used as a flag |

Before patch 9.23 the last types had other numbers: 18 container, 19 struct, 20 embedded, 21 link, 22 option, 23 map, 24 flag.

**Note:** Value size is either fixed (e.g. numeric types) or provided in the header (e.g. structs). The only exceptions are nested strings whose size cannot be inferred from the header.

## Structs and embeddeds

Structs and embeddeds store their values in fields. Each field is associated to a type and a hash (based on its human-readable name). Fields are optional.

**Note:** Structs and embeddeds have the same format. They differ only in how the game keeps them in memory.

Data starts with the following header:

| Pos | Size | Format | Description |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | struct/embedded name hash |
| 4 | 4 | u32 | data size (remaining bytes) |
| 8 | 2 | u16 | field count |

**Note:** if the name hash is 0, the struct is void and ends right after the name hash.

The header is followed by the fields. Each field starts with a small header, followed by its value:

| Pos | Size | Format | Description |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | field name hash |
| 4 | 1 | u8 | field type |

## Other nested types

Containers, options and maps are nested types for which all elements are sequenced and have the same type (provided in the header).

### Container

| Pos | Size | Format | Description |
| ---:| -----:| ------ | --- |
| 0 | 1 | u8 | value type |
| 1 | 4 | u32 | data size (remaining bytes) |
| 5 | 4 | u32 | value count |

### Option

| Pos | Size | Format | Description |
| ---:| -----:| ------ | --- |
| 0 | 1 | u8 | value type |
| 1 | 1 | u8 | 1 if option has a value, 0 otherwise |

### Map

| Pos | Size | Format | Description |
| ---:| -----:| ------ | --- |
| 0 | 1 | u8 | key type |
| 1 | 1 | u8 | value type |
| 2 | 4 | u32 | data size (remaining bytes) |
| 6 | 4 | u32 | key/value count |

## BIN hashes

BIN files use 32-bit hashes to identify fields and reference some data instances.

An [FNV-1a hash](https://en.wikipedia.org/wiki/Fowler%E2%80%93Noll%E2%80%93Vo_hash_function#FNV-1a_hash) is applied to the lowercased string value. [Hashed names](hashes.md) has code for it and the lists of known names.

## Patch files

Patch files are used to override specific BIN entries. Their format is identical to BIN files, except for an additional header, before the usual `PROP` magic code.

| Pos | Size | Format | Description |
| ---:| ----:| ------ | --- |
| 0 | 4 | `PTCH` | magic code |
| 4 | 4 | u32 | *unknown* (always 1) |
| 8 | 4 | u32 | *unknown* (always 0) |
| 12 | 4 | `PROP` | BIN file magic code followed by usual data |

From version 3 on, a list of changed values follows after the entries. It starts with a u32 count, and each change is:

| Pos | Size | Format | Description |
| ---:| -----:| ------ | --- |
| 0 | 4 | u32 | hash of the entry to change |
| 4 | 4 | u32 | data size (remaining bytes) |
| 8 | 1 | u8 | value type |
| 9 | 2+*n* | string | path of the field in the entry |
| … | ? | | the new value |

In the JSON these are under `__patches`.
