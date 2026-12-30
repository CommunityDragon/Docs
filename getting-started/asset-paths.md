---
title: Asset paths
description: How a path from a JSON file becomes a link that works, in one line.
order: 3
---

# Asset paths

The files are full of paths such as `/lol-game-data/assets/ASSETS/Characters/Ahri/…`. Put `https://raw.communitydragon.org/latest/` in front of one, as it is, and you have the picture:

| Path in a file | Link |
| --- | --- |
| `/lol-game-data/assets/ASSETS/Characters/Aatrox/Skins/Base/AatroxLoadscreen.jpg` | [`…/latest/lol-game-data/assets/ASSETS/Characters/Aatrox/Skins/Base/AatroxLoadscreen.jpg`](https://raw.communitydragon.org/latest/lol-game-data/assets/ASSETS/Characters/Aatrox/Skins/Base/AatroxLoadscreen.jpg) |
| `ASSETS/Characters/Aatrox/HUD/Icons2D/Aatrox_Q.dds` | [`…/latest/ASSETS/Characters/Aatrox/HUD/Icons2D/Aatrox_Q.dds`](https://raw.communitydragon.org/latest/ASSETS/Characters/Aatrox/HUD/Icons2D/Aatrox_Q.dds), which gives a `.png` |

```js
const assetUrl = (path, patch = "latest") =>
  `https://raw.communitydragon.org/${patch}/${path.replace(/^\//, "").split("/").map(encodeURIComponent).join("/")}`;
```

This works on raw, for every patch. raw looks up where the file is and names its own address in the `Content-Location` header.

## Paths in our finished files

The files CommunityDragon makes, such as [`cdragon/champions`](../league/ability-numbers.md) and [TFT's lists](../games/tft-numbers.md), already have the file's own address in them, so nothing needs to change. Only what goes in front depends on the game:

| File | In front of the path |
| --- | --- |
| League, and TFT up to set 17 | `https://raw.communitydragon.org/latest/`, or the patch in place of `latest` |
| TFT since set 18 | `https://static.communitydragon.org/tft/latest/`, or the [version](../games/README.md#versions) |
| VALORANT, 2XKO, Legends of Runeterra | `https://static.communitydragon.org/val/latest/`, and the same with `2xko` or `lor` |

The big TFT file `cdragon/tft/{language}.json` has both kinds. Paths that start with `tft/` are like these, and those that start with `assets/` follow [rule 2](#rule-2-game-files).

## The file's own address

On explore and cdn, in a download list, or when you load thousands of files, use the address the file really has. There are two kinds of paths, and each has one rule.

| The path | Comes from | Rule |
| --- | --- | --- |
| Starts with `/lol-game-data/assets/` | `v1/*.json`, the client data | [Rule 1](#rule-1-client-data) |
| Starts with `ASSETS/` or `assets/` | `.bin.json` files, `cdragon/tft`, `cdragon/arena` | [Rule 2](#rule-2-game-files) |

## Rule 1: client data

1. Cut off `/lol-game-data/assets/`. An `ASSETS/` after it stays.
2. Make the rest lower case.
3. Put `https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/` in front.

| | |
| --- | --- |
| Path | `/lol-game-data/assets/ASSETS/Characters/Aatrox/Skins/Base/AatroxLoadscreen.jpg` |
| Link | [`…/global/default/assets/characters/aatrox/skins/base/aatroxloadscreen.jpg`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/characters/aatrox/skins/base/aatroxloadscreen.jpg) |

Keep `global/default/` even when the JSON came from another language. Pictures are only there. The one exception is `v1/emblem-images/`, which is in `global/zh_cn/`.

## Rule 2: game files

1. Make the path lower case.
2. If it ends in `.tex`, `.dds` or `.tga`, change that to `.png`. We convert those pictures.
3. Put `https://raw.communitydragon.org/latest/game/` in front.

| | |
| --- | --- |
| Path | `ASSETS/Characters/Aatrox/HUD/Icons2D/Aatrox_Q.dds` |
| Link | [`…/latest/game/assets/characters/aatrox/hud/icons2d/aatrox_q.png`](https://raw.communitydragon.org/latest/game/assets/characters/aatrox/hud/icons2d/aatrox_q.png) |

## Both rules in code

This gives the own address without asking raw first.

```js
function assetUrl(path, patch = "latest") {
  const client = /^\/?lol-game-data\/assets\//i;
  const folder = client.test(path) ? "plugins/rcp-be-lol-game-data/global/default/" : "game/";
  const file = path
    .replace(client, "")
    .toLowerCase()
    .replace(/\.(tex|dds|tga)$/, ".png")
    .split("/").map(encodeURIComponent).join("/");
  return `https://raw.communitydragon.org/${patch}/${folder}${file}`;
}
```

```python
import re
from urllib.parse import quote

def asset_url(path, patch="latest"):
    client = re.compile(r"^/?lol-game-data/assets/", re.I)
    folder = "plugins/rcp-be-lol-game-data/global/default/" if client.match(path) else "game/"
    file = re.sub(r"\.(tex|dds|tga)$", ".png", client.sub("", path).lower())
    return f"https://raw.communitydragon.org/{patch}/{folder}{quote(file)}"
```

```csharp
using System.Text.RegularExpressions;

static string AssetUrl(string path, string patch = "latest")
{
    const string Client = "^/?lol-game-data/assets/";
    var isClient = Regex.IsMatch(path, Client, RegexOptions.IgnoreCase);
    var folder = isClient ? "plugins/rcp-be-lol-game-data/global/default/" : "game/";
    var file = Regex.Replace(path, Client, "", RegexOptions.IgnoreCase).ToLowerInvariant();
    file = Regex.Replace(file, @"\.(tex|dds|tga)$", ".png");
    var encoded = string.Join("/", file.Split('/').Select(Uri.EscapeDataString));
    return $"https://raw.communitydragon.org/{patch}/{folder}{encoded}";
}
```

## Special characters

A few file names have characters that mean something else in a link. The code above handles them.

| Character | Write | Where it occurs |
| --- | --- | --- |
| Space | `%20` | [`rumble_junkyard%20titan2.png`](https://raw.communitydragon.org/latest/game/data/spells/icons2d/rumble_junkyard%20titan2.png), and very often in Legends of Runeterra |
| `#` | `%23` | Legends of Runeterra |
| `+` | `%2B` | TFT client files |

Encode once. If your link contains `%2520`, it was encoded twice.

## Still a 404?

- **Capitals.** Every path here is in lower case. raw also finds many files when you [get this wrong](hosts.md#raw), but cdn, explore and static do not.
- **An empty path.** Some entries have only `/lol-game-data/assets/` or `""`, which means there is no picture.
- **The wrong half.** Some pictures are only in the client data (splash art) and others only in the game files. Follow the file the path came from.
- **The wrong patch.** Take the JSON and the picture from the same patch folder.
- **Moved.** Riot moves files. Take the path from the JSON, or use a [short link](../cdn.md), and do not build it from an old guide.
