---
title: Getting started
description: Your first request in curl, JavaScript, Python and C#, and how to go from a champion's id to its picture.
order: 10
---

# Getting started

There is no key, no account and no library to install. Every file has an address, and you fetch it like any other file on the web.

## Your first request

This gets the list of champions and prints how many there are.

**curl**

```bash
curl https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-summary.json
```

**JavaScript** (browser, or Node 18 and newer)

```js
const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/";

const response = await fetch(base + "v1/champion-summary.json");
if (!response.ok) throw new Error(`${response.status} ${response.url}`);
const summary = await response.json();
const champions = summary.filter((c) => c.id > 0 && c.id < 60000);

console.log(champions.length);
```

**Python** (with `pip install requests`)

```python
import requests

BASE = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/"

response = requests.get(BASE + "v1/champion-summary.json", timeout=30)
response.raise_for_status()
champions = [c for c in response.json() if 0 < c["id"] < 60000]

print(len(champions))
```

**C#** (.NET 8 and newer)

```csharp
using System.Net.Http.Json;

const string Base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/";

using var http = new HttpClient();
var summary = await http.GetFromJsonAsync<Champion[]>(Base + "v1/champion-summary.json");
var champions = summary!.Where(c => c.Id is > 0 and < 60000).ToArray();

Console.WriteLine(champions.Length);

record Champion(int Id, string Name, string Alias, string SquarePortraitPath, string[] Roles);
```

The list has extra entries besides the real champions, which is why all three filter on the id. [Champions](../league/champions.md#which-entries-are-champions) explains them.

## From the list to a picture

An entry looks like this:

```json
{
  "id": 103,
  "name": "Ahri",
  "description": "the Nine-Tailed Fox",
  "alias": "Ahri",
  "contentId": "9bb28454-55ae-4cbe-9adb-c0fcd878680d",
  "squarePortraitPath": "/lol-game-data/assets/v1/champion-icons/103.png",
  "roles": ["mage", "assassin"]
}
```

`squarePortraitPath` is a path inside the League client. To get a link, cut off `/lol-game-data/assets/`, make the rest lower case and put the base address in front:

```js
const toUrl = (path) => base + path.toLowerCase().replace("/lol-game-data/assets/", "");

toUrl(champions[0].squarePortraitPath);
// https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/1.png
```

The same rule works for skins, items, runes and everything else in these files. [Asset paths](asset-paths.md) has the details.

If all you want is the picture and you know the champion, skip the JSON and use a [short link](../cdn.md):

```html
<img src="https://cdn.communitydragon.org/latest/champion/ahri/square" alt="Ahri">
```

## Before you publish your project

- **Choose a patch.** `latest` changes every two weeks. [Patches](patches.md) says when to use it and when not.
- **Keep what you load.** Do not fetch the same file for every visitor. See [caching and fair use](caching.md).
- **Expect missing fields.** Riot changes these files without notice.
- **Add Riot's legal line.** Riot's [policy](https://www.riotgames.com/en/legal) asks every fan project for it.

## Next

- [Which host for what](hosts.md)
- [League data files](../league/README.md)
- [Other games](../games/README.md)
- [Languages](locales.md)
