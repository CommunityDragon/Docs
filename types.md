---
title: Types for your language
description: Ready-made types of our finished files for TypeScript, and how to make them for C#, Python, Go and other languages.
order: 45
---

# Types for your language

Our files are plain JSON, so you need no SDK. With these types your editor knows every field of the finished ones: what it is called, what it means and when it can be missing. There are two forms:

| File | For |
| --- | --- |
| [`cdragon.d.ts`](https://static.communitydragon.org/types/cdragon.d.ts) | TypeScript. One file for all games |
| `schemas/{game}/{kind}.schema.json`, such as [`tft/champions`](https://static.communitydragon.org/types/schemas/tft/champions.schema.json) | C#, Python, Go and others. [JSON Schema](https://json-schema.org/), one for each kind of file |

Both are in `https://static.communitydragon.org/types/`. They are made from the field tables of these pages and from the files themselves, and they fit old versions too.

## TypeScript

Put the file next to your code:

```bash
curl -o cdragon.d.ts https://static.communitydragon.org/types/cdragon.d.ts
```

Then say which file you load:

```ts
import type { TftChampionsFile } from "./cdragon";

const url = "https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json";
const { champions }: TftChampionsFile = await (await fetch(url)).json();

for (const { name, cost, stats } of champions) {
  // `health` can be null. TypeScript reminds you of the question mark.
  if (cost === 5) console.log(name, stats.health?.join("/")); // Akali 1200/2160/3888
}
```

There is an example for each game in `types/examples/` of the [Docs repository](https://github.com/CommunityDragon/Docs).

## C#, Python, Go and others

[quicktype](https://app.quicktype.io/) turns a schema into code, in your browser:

1. At the top, choose **JSON Schema** on the left and your language on the right.
2. Replace the text on the left with a schema, such as [the one of TFT's champions](https://static.communitydragon.org/types/schemas/tft/champions.schema.json). Write the name of the file type above it: `TftChampionsFile`.
3. Click **Copy Code** and save it next to your program.

The code has our names and comments, and a function that reads the JSON. These programs print the champions that cost 5 gold and their health:

**C#** (.NET 8 and newer), with the code in `TftTypes.cs`

```csharp
using QuickType;

const string Url = "https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json";

using var http = new HttpClient();
var file = TftChampionsFile.FromJson(await http.GetStringAsync(Url));

foreach (var champion in file.Champions.Where(c => c.Cost == 5))
    Console.WriteLine($"{champion.Name} {string.Join("/", champion.Stats.Health ?? [])}");
```

Under "C# version", choose yours: 12 for .NET 8, 13 for .NET 9 and 14 for .NET 10. If you use more than one schema, give each its own "Namespace".

**Python**, with the code in `tft_types.py`

```python
import json
import urllib.request

from tft_types import tft_champions_file_from_dict

url = "https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json"
request = urllib.request.Request(url, headers={"User-Agent": "my-tft-tool"})
file = tft_champions_file_from_dict(json.load(urllib.request.urlopen(request)))

for champion in file.champions:
    if champion.cost == 5:
        print(champion.name, champion.stats.health)
```

**Go**, with the code in `tft_types.go`

```go
package main

import (
	"fmt"
	"io"
	"log"
	"net/http"
)

func main() {
	response, err := http.Get("https://static.communitydragon.org/tft/latest/cdragon/champions/en_us.json")
	if err != nil {
		log.Fatal(err)
	}
	defer response.Body.Close()
	data, err := io.ReadAll(response.Body)
	if err != nil {
		log.Fatal(err)
	}
	file, err := UnmarshalTFTChampionsFile(data)
	if err != nil {
		log.Fatal(err)
	}
	for _, champion := range file.Champions {
		if champion.Cost == 5 {
			fmt.Println(champion.Name, champion.Stats.Health)
		}
	}
}
```

> [!WARNING]
> Where a field has only a few possible words, C# and Python get an `enum`, and reading a file with a word that is not in it fails. A new patch can bring such a word, for example a new kind of item. Then make the code again from the newest schema.
>
> Fields that got new words before, such as `kind` of TFT items, are plain text in the schemas, with the words we know in `examples`. In TypeScript your editor offers these words, and any other text is fine too.

## Which type belongs to which file

For the lists of a game, the schema has the name of the file's folder. In TypeScript, the name of the game comes first and `File` last. So `cdragon/agents/en_us.json` of VALORANT is `val/agents` and `ValorantAgentsFile`, and one agent in it is a `ValorantAgent`.

| Game | Schemas | TypeScript |
| --- | --- | --- |
| [League](league/ability-numbers.md), also its [skins, icons and so on](league/collection.md) | `lol/…` | `League…` |
| [Teamfight Tactics](games/tft-numbers.md) | `tft/…` | `Tft…` |
| [VALORANT](games/valorant-agents.md) | `val/…` | `Valorant…` |
| [2XKO](games/2xko-fighters.md) | `2xko/…` | `TwoXko…` |
| [Runeterra](games/runeterra-cards.md) | `lor/…` | `Runeterra…` |

These files have another form:

| File | Schema | TypeScript |
| --- | --- | --- |
| [One League champion](league/ability-numbers.md) | `lol/champion` | `LeagueChampion` |
| [History of a champion, item, rune or augment](league/history.md) | `lol/history-champion`, `history-item`, `history-rune`, `history-augment` | `LeagueChampionHistory`, `LeagueItemHistory`, `LeagueRuneHistory`, `LeagueAugmentHistory` |
| [What is in a 3D model of League](league/models.md#what-is-in-a-model), and the list of all characters | `lol/model`, `lol/models` | `LeagueModel`, `LeagueModels` |
| [The list of maps in 3D of League](league/maps.md#the-list-of-maps) | `lol/maps-3d` | `LeagueMapModels` |
| [Where towers, camps and paths of League are](league/map-places.md#find-a-tower-a-camp-or-a-path), `places.json` | `lol/map-places` | `LeagueMapPlaces` |
| [What each League skin has of its own](league/collection.md#what-a-skin-has-of-its-own) | `lol/skin-assets` | `LeagueSkinAssets` |
| [Which part of a League map a position is in](league/map-places.md#say-where-a-kill-was), `areas.json` | `lol/map-areas` | `LeagueMapAreas` |
| [TFT's big file](games/tft.md#the-data-file), and the list behind its [team planner codes](games/tft.md#team-planner-codes) | `tft/data`, `tft/teamplanner` | `TftData`, `TftTeamPlanner` |
| [TFT's `rules.json`](games/tft-numbers.md#the-shop-levels-and-rounds) | `tft/rules` | `TftRules` |
| [The list of TFT's 3D models](games/tft-models.md) | `tft/models` | `TftModels` |
| [The list of 2XKO's 3D models](games/2xko-models.md), and of its [stages](games/2xko-models.md#stages) | `2xko/models`, `2xko/maps-3d` | `TwoXkoModels`, `TwoXkoStageModels` |
| [The list of VALORANT's 3D models](games/valorant-models.md), and of its [maps](games/valorant-models.md#maps) | `val/models`, `val/maps-3d` | `ValorantModels`, `ValorantMapModels` |
| [What every id of VALORANT is of](games/valorant-match-data.md#an-id-you-do-not-know), `uuids.json` | `val/uuids` | `ValorantUuids` |
| [VALORANT's match rules](games/valorant-numbers.md#match-rules), `rules.json` | `val/rules` | `ValorantRules` |
| [The list of Runeterra's 3D models](games/runeterra-models.md) | `lor/models` | `RuneterraModels` |
| [TFT's sounds](sounds.md#teamfight-tactics) of a champion, an arena and so on, and their `index.json` | `tft/sounds`, `tft/sounds-index` | `TftSounds`, `TftSoundsIndex` |
| [2XKO's sounds](sounds.md#2xko) of a fighter, and their `index.json` | `2xko/sounds`, `2xko/sounds-index` | `TwoXkoSounds`, `TwoXkoSoundsIndex` |
| [Runeterra's sounds](sounds.md#legends-of-runeterra) of a card, a guardian and so on, their `index.json` and their `names.json` | `lor/sounds`, `lor/sounds-index`, `lor/sounds-names` | `RuneterraSounds`, `RuneterraSoundsIndex`, `RuneterraSoundNames` |
| [VALORANT's voice lines](sounds.md#valorant) of an agent, a map and so on, and their `index.json` | `val/sounds`, `val/sounds-index` | `ValorantSounds`, `ValorantSoundsIndex` |
| [VALORANT's effects and music](sounds.md#music-and-effects) of a weapon, an agent and so on, and their `effects.json` | `val/effects`, `val/effects-index` | `ValorantEffects`, `ValorantEffectsIndex` |
| [What changed in a patch](league/changes.md), for all games | `all/changes` | `Changes` |
| Its `index.json` | `all/changes-index` | `ChangesIndex` |
| Its files in `history/` | `all/changes-history` | `ChangesHistory` |
| Its files in `words/` | `all/changes-words` | `ChangesWords` |
| [The patches that touched a file](league/changes.md#which-patches-touched-a-file) | `lol/changes-file` | `LeagueFileChanges` |
| [TFT's champions of every set](league/changes.md#teamfight-tactics) | `tft/changes-champions` | `TftChangesChampions` |
| [All texts of a game](league/tooltips.md#text-tables) | `all/texts` | `Texts` |
| [New texts in a patch](league/tooltips.md#new-texts-in-a-patch) | `all/text-changes` | `TextChanges` |
| [`versions.json`](getting-started/patches.md#know-when-a-new-version-is-ready) | `all/versions` | `Versions` |

There are no types for the files Riot makes, such as those in `v1/`. They change without notice. The names Riot gives the types and fields of its [bin files](binfile.md) are in the [lists of known names](hashes.md#lists-of-known-names), `hashes.bintypes.txt` and `hashes.binfields.txt`.

For the short links on cdn there is [an OpenAPI file](cdn.md#for-programs), from which a tool can write a client.
