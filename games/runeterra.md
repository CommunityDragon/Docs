---
title: Legends of Runeterra
description: Card costs, stats and texts in every language, plus the art, voices and videos of Legends of Runeterra.
order: 4
---

# Legends of Runeterra

> [!TIP]
> For cards, relics, powers and champions there are small, finished files: [Runeterra cards and The Path of Champions](runeterra-cards.md), and also for [guardians, boards, card backs, emotes and icons](runeterra-collectibles.md). Guardians and boards have [3D models](runeterra-models.md) too. This page is about the game's own files.

Browse the files at [explore.communitydragon.org/lor](https://explore.communitydragon.org/lor/latest/) and load them from `static.communitydragon.org/lor/latest/`:

| Folder | Holds |
| --- | --- |
| [`gameplaydata/`](https://explore.communitydragon.org/lor/latest/gameplaydata/) | The cards with their numbers, and all texts |
| [`assets/`](https://explore.communitydragon.org/lor/latest/assets/) | Pictures, 3D models and the settings of the game's objects |
| [`audio/`](https://explore.communitydragon.org/lor/latest/audio/) | Music, effects and voices in 12 languages |
| [`video/`](https://explore.communitydragon.org/lor/latest/video/) | Level-up videos as `.bk2`, which browsers cannot play |

## Texts

[`gameplaydata/localizedtext_en_us.json`](https://static.communitydragon.org/lor/latest/gameplaydata/localizedtext_en_us.json) is one flat object of keys and texts. There are 16 languages. The keys of a card contain its code:

| Key | Text |
| --- | --- |
| `card_01DE001_Name` | Vanguard Bannerman |
| `card_01DE001_Description` | `[Vocab:Allegiance]Allegiance[/]: Grant other allies +1\|+1.` |
| `card_01DE001_FlavorText` | The quote on the card |

`[Vocab:…]…[/]` marks a word that has an explanation in the game.

## Cards

[`gameplaydata/gameplaydata.json`](https://static.communitydragon.org/lor/latest/gameplaydata/gameplaydata.json) holds every card with its cost, attack and health. It is 93 MB, or 6.5 MB on the way to you when your program accepts gzip. Do not load it in a web page: read it once, keep what you need, and use that.

The names of types and fields in it are [hashes](../hashes.md) (FNV-1a), so `8bcc4d7b` stands for `ManaCost`. This reads all cards:

```python
import gzip, json, urllib.request

BASE = "https://static.communitydragon.org/lor/latest/gameplaydata/"

def load(name):
    request = urllib.request.Request(BASE + name, headers={"Accept-Encoding": "gzip", "User-Agent": "my-card-tool"})
    with urllib.request.urlopen(request) as answer:
        body = answer.read()
        if answer.headers.get("Content-Encoding") == "gzip":
            body = gzip.decompress(body)
    return json.loads(body)

def fnv1a(name):
    value = 0x811C9DC5
    for byte in name.lower().encode():
        value = ((value ^ byte) * 0x01000193) & 0xFFFFFFFF
    return f"{value:08x}"

texts = load("localizedtext_en_us.json")
cards = {}
for entry in load("gameplaydata.json")["entries"]:
    if entry["typeHash"] != fnv1a("CardData"):
        continue
    fields = {field["nameHash"]: field["value"] for field in entry["fields"]}
    code = fields[fnv1a("CardCode")]
    cards[code] = {
        "name": texts.get(f"card_{code}_Name"),
        "cost": fields.get(fnv1a("ManaCost"), 0),
        "attack": fields.get(fnv1a("Attack"), 0),
        "health": fields.get(fnv1a("Health"), 0),
        "type": fields.get(fnv1a("Type")),
        "rarity": fields.get(fnv1a("Rarity")),
    }

print(cards["01DE001"])
# {'name': 'Vanguard Bannerman', 'cost': 4, 'attack': 3, 'health': 3, 'type': None, 'rarity': 2}
```

- A field that is 0 or has its usual value is left out. That is why the code uses `get`.
- `Type` is missing for units. 3 is a spell, 7 a landmark and 10 an equipment.
- `Rarity` is missing for commons. 2 is rare, 3 epic and 4 champion. 5 means that you cannot collect the card.
- The list also holds cards of single-player modes and cards that were never released. Codes such as `01DE001` are normal cards, and a code with `T1` at the end belongs to another card, such as the second level of a champion.

## Pictures

| Picture | Where |
| --- | --- |
| Card art | [`assets/assetlibrary/illustrations/assigned/`](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/illustrations/assigned/) |
| Player icons | [`assets/assetlibrary/playericons/`](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/playericons/), such as [`icon_demacia.png`](https://static.communitydragon.org/lor/latest/assets/assetlibrary/playericons/regionalroadicons/icon_demacia.png) |
| Card backs | [`assets/assetlibrary/cardbacks/`](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/cardbacks/) |

The `picture` in the [finished card files](runeterra-cards.md#cards) is the path of each card's art. The game itself has no rule that leads from a card code to it. Newer files have the code in their name, such as [`angry_chicken_06ru028.png`](https://static.communitydragon.org/lor/latest/assets/assetlibrary/illustrations/assigned/angry_chicken_06ru028.png). Older ones only have a working title.

When two objects in the game have the same path, one of the files gets a number: `icon_demacia #89735.png`. In a link, write the space as `%20` and `#` as `%23`.

## Riot's own card data

Riot publishes card lists and art for developers under the name Data Dragon, such as [set 1 in English](https://dd.b.pvp.net/latest/set1/en_us/data/set1-en_us.json). `dd.b.pvp.net` itself has no page: only the full address of a file answers.

## Sounds

The sounds are `.ogg` files with numbers as names. [Lists in `cdragon/sounds/`](../sounds.md#legends-of-runeterra) say what each one is: which card says it, when and to whom.
