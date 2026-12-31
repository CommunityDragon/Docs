---
title: League of Legends
description: Which League file holds what, and how the files fit together.
order: 30
---

# League of Legends

League comes in two parts, and each patch folder on raw holds both:

| Folder | What it is | Use it for |
| --- | --- | --- |
| [`plugins/rcp-be-lol-game-data/global/default/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/) | Data of the League client: finished JSON files with names, texts and picture paths | Almost everything |
| [`game/`](https://raw.communitydragon.org/latest/game/) | Files of the game itself: textures, [bin files](../binfile.md), text tables | Exact numbers, in-game pictures |
| [`cdragon/`](https://raw.communitydragon.org/latest/cdragon/) | Files CommunityDragon builds from the two above | [Abilities](ability-numbers.md), [items, runes and augments](item-numbers.md) with their numbers, [TFT](../games/tft-numbers.md), [skins and collectibles](collection.md), [places on the map](map-places.md), [Arena augments](augments.md), [file lists](../getting-started/bulk-downloads.md) |

Start in the first folder. Its JSON files are in [`v1/`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/), and these pages shorten their addresses to `v1/…`.

## The files you need most

| File | Holds | Page |
| --- | --- | --- |
| [`v1/champion-summary.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-summary.json) | List of champions | [Champions](champions.md) |
| [`v1/champions/{id}.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champions/103.json) | One champion with skins and abilities | [Champions](champions.md) |
| [`cdragon/champions/en_us.json`](https://raw.communitydragon.org/latest/cdragon/champions/en_us.json) | Ability texts with their numbers, base stats | [Abilities with their numbers](ability-numbers.md) |
| [`cdragon/items/en_us.json`](https://raw.communitydragon.org/latest/cdragon/items/en_us.json), also `runes` and `augments` | The same for items, runes and augments | [Items, runes and augments with their numbers](item-numbers.md) |
| [`cdragon/names/en_us.json`](https://raw.communitydragon.org/latest/cdragon/names/en_us.json) | The name of every champion, ability, item, rune and augment | [Find things by name](names.md) |
| [`cdragon/history/champions/en_us/ahri.json`](https://raw.communitydragon.org/latest/cdragon/history/champions/en_us/ahri.json) | What a champion, item, rune or augment was in every patch since 11.1 | [The history of a champion or an item](history.md) |
| [`cdragon/texts/lol/en_us.json`](https://raw.communitydragon.org/latest/cdragon/texts/lol/en_us.json) | Every text of the game by its key, for each patch since 11.1 | [Tooltips](tooltips.md#text-tables) |
| [`cdragon/skins/en_us.json`](https://raw.communitydragon.org/latest/cdragon/skins/en_us.json), also `lines`, `icons`, `emotes`, `wards` and more | Every skin with its chromas, pictures and first patch, and everything else players collect | [Skins and everything players collect](collection.md) |
| [`cdragon/models/103015.glb`](https://raw.communitydragon.org/latest/cdragon/models/103015.glb) | Any skin, chroma, monster or pet in 3D, with its animations | [League in 3D](models.md) |
| [`v1/skins.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/skins.json) | All skins and chromas | [Skins and chromas](skins.md) |
| [`v1/items.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/items.json) | Items, prices and recipes | [Items](items.md) |
| [`v1/perks.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/perks.json), [`v1/perkstyles.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/perkstyles.json) | Runes, stat shards and rune trees | [Runes](runes.md) |
| [`v1/summoner-spells.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-spells.json) | Summoner spells | [Summoner spells](summoner-spells.md) |
| [`v1/cherry-augments.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/cherry-augments.json) | Augments of Arena and ARAM: Mayhem | [Augments](augments.md) |
| [`v1/queues.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/queues.json), [`v1/maps.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/maps.json) | Queues and maps | [Queues and maps](queues-and-maps.md) |
| [`v1/summoner-icons.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-icons.json) and others | Icons, emotes, wards, banners | [Other cosmetics](cosmetics.md) |
| [`game/data/characters/{name}/skins/`](https://raw.communitydragon.org/latest/game/data/characters/ahri/skins/) | Models, animations and effects of a skin | [Models and effects](effects.md) |
| [`cdragon/units/en_us.json`](https://raw.communitydragon.org/latest/cdragon/units/en_us.json) | Health, damage, gold and places of monsters, minions, turrets and pets | [Monsters, minions and turrets](units.md) |
| [`cdragon/interface/pictures.json`](https://raw.communitydragon.org/latest/cdragon/interface/pictures.json) | Icons as PNGs, screen layouts and their texts in every language | [The game interface](interface.md) |
| [`cdragon/maps/en_us.json`](https://raw.communitydragon.org/latest/cdragon/maps/en_us.json) | Minimap pictures with their corners, and where towers, camps and plants are | [Places on the map](map-places.md) |
| [`game/data/maps/mapgeometry/`](https://raw.communitydragon.org/latest/game/data/maps/mapgeometry/) | The maps in 3D | [Maps in 3D](maps.md) |

## How they fit together

Every link between files is an `id`. A champion's id leads to its file, an item's `from` holds the ids of its parts, and match data of the Riot API uses the same ids. Look things up by id, never by name or by position in the list: names change with the language, and the order changes between patches.

```js
const base = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/";
const items = await (await fetch(base + "items.json")).json();
const byId = new Map(items.map((item) => [item.id, item]));
byId.get(3089).name; // "Rabadon's Deathcap"
```

Values that start with `/lol-game-data/assets/` are pictures, sounds or videos. [Asset paths](../getting-started/asset-paths.md) has the one rule that turns them into links.

## Fields come and go

Riot adds and removes fields without notice, because these files are made for its own client. The field tables in these pages are checked against patch 16.24. In your code, treat each field as something that may be missing, and [stay on a numbered patch](../getting-started/patches.md) when you need the shape to stay the same.
