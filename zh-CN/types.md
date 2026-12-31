---
title: 各种编程语言的类型
description: 我们整理的文件有现成的 TypeScript 类型，也可以生成 C#、Python、Go 等语言的类型。
order: 45
---

# 各种编程语言的类型

我们的文件都是普通的 JSON，不需要 SDK。有了类型，编辑器就知道整理好的文件里有哪些字段、各是什么意思、什么时候可能没有。类型有两种形式：

| 文件 | 用途 |
| --- | --- |
| [`cdragon.d.ts`](https://static.communitydragon.org/types/cdragon.d.ts) | TypeScript，一个文件包含所有游戏 |
| `schemas/{游戏}/{种类}.schema.json`，例如 [`tft/champions`](https://static.communitydragon.org/types/schemas/tft/champions.schema.json) | C#、Python、Go 等语言。格式是 [JSON Schema](https://json-schema.org/)，每种文件一个 |

它们都在 `https://static.communitydragon.org/types/` 下面，根据这份文档的字段表和文件本身生成，旧版本的文件也适用。

## TypeScript

把文件下载到代码旁边：

```bash
curl -o cdragon.d.ts https://static.communitydragon.org/types/cdragon.d.ts
```

然后写明读取的是哪种文件：

```ts
import type { TftChampionsFile } from "./cdragon";

const url = "https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json";
const { champions }: TftChampionsFile = await (await fetch(url)).json();

for (const { name, cost, stats } of champions) {
  // health 可能是 null，漏写问号时 TypeScript 会提醒你
  if (cost === 5) console.log(name, stats.health?.join("/")); // 阿卡丽 1200/2160/3888
}
```

[Docs 仓库](https://github.com/CommunityDragon/Docs)的 `types/examples/` 里，每个游戏都有一个例子。

## C#、Python、Go 等语言

[quicktype](https://app.quicktype.io/) 可以在浏览器里把 schema 变成代码：

1. 在页面顶部，左边选择 **JSON Schema**，右边选择你的语言。
2. 把左边的内容换成一个 schema，例如[云顶之弈弈子的 schema](https://static.communitydragon.org/types/schemas/tft/champions.schema.json)，并在上方填写类型的名称：`TftChampionsFile`。
3. 点击 **Copy Code**，把代码保存到你的程序旁边。

生成的代码保留了我们的名称和注释（注释是英文），还带有读取 JSON 的函数。下面的程序列出所有 5 费弈子和他们的生命值：

**C#**（.NET 8 或更新版本），生成的代码保存为 `TftTypes.cs`

```csharp
using QuickType;

const string Url = "https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json";

using var http = new HttpClient();
var file = TftChampionsFile.FromJson(await http.GetStringAsync(Url));

foreach (var champion in file.Champions.Where(c => c.Cost == 5))
    Console.WriteLine($"{champion.Name} {string.Join("/", champion.Stats.Health ?? [])}");
```

在“C# version”里选择你的版本：.NET 8 选 12，.NET 9 选 13，.NET 10 选 14。同时使用多个 schema 时，请给每个设置不同的“Namespace”。

**Python**，生成的代码保存为 `tft_types.py`

```python
import json
import urllib.request

from tft_types import tft_champions_file_from_dict

url = "https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json"
request = urllib.request.Request(url, headers={"User-Agent": "my-tft-tool"})
file = tft_champions_file_from_dict(json.load(urllib.request.urlopen(request)))

for champion in file.champions:
    if champion.cost == 5:
        print(champion.name, champion.stats.health)
```

**Go**，生成的代码保存为 `tft_types.go`

```go
package main

import (
	"fmt"
	"io"
	"log"
	"net/http"
)

func main() {
	response, err := http.Get("https://static.communitydragon.org/tft/latest/cdragon/champions/zh_cn.json")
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
> 如果一个字段只有几种固定的写法，C# 和 Python 会得到 `enum`，遇到里面没有的写法时读取会失败。新版本可能带来新的写法，例如新的装备种类。这时请用最新的 schema 重新生成代码。
>
> 以前出现过新写法的字段，例如云顶之弈装备的 `kind`，在 schema 里是普通文本，已知的写法列在 `examples` 里。在 TypeScript 里，编辑器会提示这些写法，其他文本也可以使用。

## 每种文件对应的类型

各个游戏的列表文件，schema 的名称就是文件所在文件夹的名称。TypeScript 的类型名以游戏开头，以 `File` 结尾。例如无畏契约的 `cdragon/agents/zh_cn.json` 对应 `val/agents` 和 `ValorantAgentsFile`，其中的一名英雄是 `ValorantAgent`。

| 游戏 | Schema | TypeScript |
| --- | --- | --- |
| [英雄联盟](league/ability-numbers.md)，包括[皮肤、头像等](league/collection.md) | `lol/…` | `League…` |
| [云顶之弈](games/tft-numbers.md) | `tft/…` | `Tft…` |
| [无畏契约](games/valorant-agents.md) | `val/…` | `Valorant…` |
| [2XKO](games/2xko-fighters.md) | `2xko/…` | `TwoXko…` |
| [符文大地传说](games/runeterra-cards.md) | `lor/…` | `Runeterra…` |

下面这些文件的结构不同：

| 文件 | Schema | TypeScript |
| --- | --- | --- |
| [英雄联盟的单个英雄](league/ability-numbers.md) | `lol/champion` | `LeagueChampion` |
| [英雄、装备、符文或强化符文的历史](league/history.md) | `lol/history-champion`、`history-item`、`history-rune`、`history-augment` | `LeagueChampionHistory`、`LeagueItemHistory`、`LeagueRuneHistory`、`LeagueAugmentHistory` |
| [英雄联盟 3D 模型里有什么](league/models.md#模型里有什么)，以及全部角色的列表 | `lol/model`、`lol/models` | `LeagueModel`、`LeagueModels` |
| [英雄联盟 3D 地图的列表](league/maps.md#地图列表) | `lol/maps-3d` | `LeagueMapModels` |
| [英雄联盟的防御塔、野怪营地和路线的位置](league/map-places.md#查找防御塔野怪营地和路线)，即 `places.json` | `lol/map-places` | `LeagueMapPlaces` |
| [英雄联盟皮肤的专属内容](league/collection.md#皮肤的专属内容) | `lol/skin-assets` | `LeagueSkinAssets` |
| [英雄联盟地图上的坐标属于哪个区域](league/map-places.md#判断击杀发生在哪个区域)，即 `areas.json` | `lol/map-areas` | `LeagueMapAreas` |
| [云顶之弈的大文件](games/tft.md#数据文件)，以及[阵容规划器代码](games/tft.md#阵容规划器代码)用到的列表 | `tft/data`、`tft/teamplanner` | `TftData`、`TftTeamPlanner` |
| [云顶之弈的 `rules.json`](games/tft-numbers.md#商店等级和回合) | `tft/rules` | `TftRules` |
| [云顶之弈 3D 模型的列表](games/tft-models.md) | `tft/models` | `TftModels` |
| [2XKO 3D 模型的列表](games/2xko-models.md)，以及[场景](games/2xko-models.md#场景)的列表 | `2xko/models`、`2xko/maps-3d` | `TwoXkoModels`、`TwoXkoStageModels` |
| [无畏契约 3D 模型的列表](games/valorant-models.md)，以及[地图](games/valorant-models.md#地图)的列表 | `val/models`、`val/maps-3d` | `ValorantModels`、`ValorantMapModels` |
| [无畏契约的每个 id 是什么](games/valorant-match-data.md#不知道是什么的-id)，即 `uuids.json` | `val/uuids` | `ValorantUuids` |
| [无畏契约的对局规则](games/valorant-numbers.md#规则文件)，即 `rules.json` | `val/rules` | `ValorantRules` |
| [符文大地传说 3D 模型的列表](games/runeterra-models.md) | `lor/models` | `RuneterraModels` |
| [云顶之弈的声音](sounds.md#云顶之弈)：弈子、棋盘等的列表和 `index.json` | `tft/sounds`、`tft/sounds-index` | `TftSounds`、`TftSoundsIndex` |
| [2XKO 的声音](sounds.md#2xko)：单个角色的列表和 `index.json` | `2xko/sounds`、`2xko/sounds-index` | `TwoXkoSounds`、`TwoXkoSoundsIndex` |
| [符文大地传说的声音](sounds.md#符文大地传说)：卡牌、宠物等的列表，`index.json` 和 `names.json` | `lor/sounds`、`lor/sounds-index`、`lor/sounds-names` | `RuneterraSounds`、`RuneterraSoundsIndex`、`RuneterraSoundNames` |
| [无畏契约的语音](sounds.md#无畏契约)：单个英雄、地图等的列表和 `index.json` | `val/sounds`、`val/sounds-index` | `ValorantSounds`、`ValorantSoundsIndex` |
| [无畏契约的音效和音乐](sounds.md#音乐和音效)：单把武器、单个英雄等的列表和 `effects.json` | `val/effects`、`val/effects-index` | `ValorantEffects`、`ValorantEffectsIndex` |
| [版本改动](league/changes.md)，所有游戏通用 | `all/changes` | `Changes` |
| 版本改动的 `index.json` | `all/changes-index` | `ChangesIndex` |
| 版本改动的 `history/` 里的文件 | `all/changes-history` | `ChangesHistory` |
| 版本改动的 `words/` 里的文件 | `all/changes-words` | `ChangesWords` |
| [动过一个文件的版本](league/changes.md#哪些版本动过一个文件) | `lol/changes-file` | `LeagueFileChanges` |
| [云顶之弈每个赛季的英雄](league/changes.md#云顶之弈) | `tft/changes-champions` | `TftChangesChampions` |
| [游戏的全部文本](league/tooltips.md#文本表) | `all/texts` | `Texts` |
| [版本里的新文本](league/tooltips.md#版本里的新文本) | `all/text-changes` | `TextChanges` |
| [`versions.json`](getting-started/patches.md#怎样知道新版本已经准备好) | `all/versions` | `Versions` |

拳头自己的文件（例如 `v1/` 里的）没有类型，因为它们随时可能改变。[bin 文件](binfile.md)里的类型名和字段名，在[已知名称的列表](hashes.md#已知名称的列表)里，文件是 `hashes.bintypes.txt` 和 `hashes.binfields.txt`。

cdn 短链接有一份 [OpenAPI 文件](cdn.md#给程序使用)，工具可以用它生成客户端代码。
