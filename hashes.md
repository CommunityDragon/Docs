---
title: Hashed names
description: Why some keys and files are called {a1b2c3d4}, how to make such a hash from a name, and where the lists of known names are.
order: 62
---

# Hashed names

Riot's files often store a short number, a hash, in place of a name. CommunityDragon looks up each hash in lists of known names and writes the name. If nobody has found the name yet, you see the hash:

| What you see | Where | Hash |
| --- | --- | --- |
| `{726ee5cd}` | Key, field or type in a `.bin.json`, and variables in TFT data | FNV-1a, 32 bits |
| `{78b4c142b4f275a0}` | Path of a file, as a value in a `.bin.json` | XXH64 |
| `{e8e194e5e67ca267}` | Name inside a material (`StaticMaterialDef`) in a `.bin.json`, since 16.21 | XXH3, 64 bits |
| `{237fb4b028}` | Key in a `.stringtable.json` | XXH3, the last 38 bits |
| `game/unknown/001372f635d978d7.png` | Name of a file | XXH64 |

A hash cannot be turned back into a name. You can only guess a name, hash it, and compare. When a name is found, the files of the next patch show it, so a key can change from `{726ee5cd}` to a word.

## Make a hash

All of them work on the name in lower case.

### Names in bin files

FNV-1a with 32 bits is short enough to write yourself:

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

### Paths of files

XXH64 with seed 0. In Python, install [xxhash](https://pypi.org/project/xxhash/) with `pip install xxhash`:

```python
import xxhash

def path_hash(path):
    return xxhash.xxh64(path.lower().encode()).hexdigest()

path_hash("data/characters/aatrox/animations/skin0.bin")  # "d27263ee9e2aa4ce"
```

This is the path inside Riot's archives, so without `game/` in front and with the original ending (`.tex` and not `.png`).

### Text keys

XXH3 with 64 bits, of which only the last 38 are kept:

```python
import xxhash

def text_key(key, bits=38):
    value = xxhash.xxh3_64_intdigest(key.lower().encode())
    return f"{value & ((1 << bits) - 1):010x}"

text_key("Spell_TFT16_AhriSpell_Name")  # "237fb4b028"
```

Use this when a bin file names a text and the [text table](league/tooltips.md#text-tables) does not have the key: look for `{` + the hash + `}` as well. The files in [`cdragon/texts/`](league/tooltips.md#text-tables) have every name that is known today, for old patches too.

| Patch | Hash | Bits |
| --- | --- | --- |
| since 15.2 | XXH3 | 38 |
| 14.15 to 15.1 | XXH3 | 39 |
| before 14.15 | XXH64 | 39, and 40 in the oldest files |

## Lists of known names

The lists are at [`raw.communitydragon.org/data/hashes/lol/`](https://raw.communitydragon.org/data/hashes/lol/). Each line is a hash, a space and the name.

| List | Names of |
| --- | --- |
| [`hashes.binfields.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.binfields.txt) | Fields in bin files |
| [`hashes.bintypes.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.bintypes.txt) | Types in bin files |
| [`hashes.binentries.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.binentries.txt) | Entries in bin files, and links to them |
| [`hashes.binhashes.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.binhashes.txt) | Other hashed values in bin files |
| [`hashes.binhashes.xxh3.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.binhashes.xxh3.txt) | Names in materials |
| [`hashes.game.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.game.txt) | Files of the game (`.wad.client`), over 200 MB |
| [`hashes.lcu.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.lcu.txt) | Files of the client (`.wad`) |
| [`hashes.rst.xxh3.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.rst.xxh3.txt) | Text keys since 14.15 |
| [`hashes.rst.xxh64.txt`](https://raw.communitydragon.org/data/hashes/lol/hashes.rst.xxh64.txt) | Text keys before 14.15 |

The two lists of text keys hold all 64 bits, so cut them to the size you need before you compare.

The source of the lists is the [Data repository](https://github.com/CommunityDragon/Data/tree/master/hashes/lol), where the large list of game files is split into parts. [CDTB](https://github.com/CommunityDragon/CDTB) downloads all lists with `cdtb fetch-hashes`.

## Files without a known name

They are published under their hash: `game/unknown/{hash}.png` for the game, `plugins/{plugin}/unknown/{hash}.json` for the client. The ending is guessed from the content. [`cdragon/files.unknown.txt`](https://raw.communitydragon.org/latest/cdragon/files.unknown.txt) lists the hashes of a patch that have no name, 1,783 at 16.24.

Found a name? Add it to the [Data repository](https://github.com/CommunityDragon/Data) with a pull request, and everyone gets it with the next patch.
