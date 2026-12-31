---
title: Bulk downloads
description: Find every file of a patch with one request, compare two patches, and download many files politely.
order: 6
---

# Bulk downloads

| You want | Take |
| --- | --- |
| A folder with everything in it | [One zip](#download-one-folder) |
| All champion icons, splash arts, item icons and so on | [One zip for each kind](#download-all-pictures-of-one-kind), with readable names |
| The new files of a patch, or of the test server | [`16.24.files.txt`](https://explore.communitydragon.org/changes/lol/16.24.files.txt), [`pbe.files.txt`](https://explore.communitydragon.org/changes/lol/pbe.files.txt) |
| To know when a new patch is ready | [`versions.json`](patches.md#know-when-a-new-version-is-ready) |
| To find or load certain files | The lists below |

A patch has about 900,000 files in 74,000 folders. Do not walk through the folders. One text file lists everything:

| File in `cdragon/` | Lines at 16.24 | What it lists |
| --- | --- | --- |
| [`files.exported.txt`](https://raw.communitydragon.org/latest/cdragon/files.exported.txt) | 755,573 | Every file of the patch, 61 MB, 4 MB compressed |
| [`files.extra.txt`](https://raw.communitydragon.org/latest/cdragon/files.extra.txt) | 151,716 | Files that came later: skeletons, animations, [effects](../league/effects.md) and [maps in 3D](../league/maps.md). Only in `latest`, `pbe` and patches from 16.24 |
| [`files.all.txt`](https://raw.communitydragon.org/latest/cdragon/files.all.txt) | 907,289 | Both lists in one, 74 MB, 5 MB compressed. Also from 16.24 |
| [`files.links.txt`](https://raw.communitydragon.org/latest/cdragon/files.links.txt) | 77,248 | Files and folders that did not change since the patch before |
| [`files.unknown.txt`](https://raw.communitydragon.org/latest/cdragon/files.unknown.txt) | 1,783 | [Hashes](../hashes.md) of files whose name nobody knows |

The paths in the lists start inside the patch folder. Files in `cdragon/` itself are not in the list.

The [other games](../games/README.md) have the same `cdragon/files.exported.txt` in each version.

## Find files

```bash
curl --compressed -o files-16.24.txt https://raw.communitydragon.org/16.24/cdragon/files.exported.txt

grep '\.webm$' files-16.24.txt                    # all videos
grep 'characters/ahri/.*splash_centered' files-16.24.txt
```

Everything in the list is in lower case.

### Search inside files

When you know a word that is in a file, and not its name, look for it on [explore](https://explore.communitydragon.org/lol/latest/?view=inside). The page searches every JSON, text and script file of the newest version of [League](https://explore.communitydragon.org/lol/latest/?view=inside), [Teamfight Tactics](https://explore.communitydragon.org/tft/latest/?view=inside), [VALORANT](https://explore.communitydragon.org/val/latest/?view=inside), [2XKO](https://explore.communitydragon.org/2xko/latest/?view=inside) and [Legends of Runeterra](https://explore.communitydragon.org/lor/latest/?view=inside), our finished files included.

A program asks the same service:

```bash
curl 'https://explore.communitydragon.org/inside/search?patch=val-latest&q=Trapwire&path=agents%20en_us'
```

| Parameter | What it does |
| --- | --- |
| `q` | The text, at least 3 letters. One character is enough in Chinese |
| `patch` | `lol-latest` (used when you leave it out), `lol-pbe`, `tft-latest`, `tft-pbe`, `val-latest`, `2xko-latest` or `lor-latest`. [This list](https://explore.communitydragon.org/inside/patches) says which version each of them is |
| `path` | Only files with all of these words in their path |
| `case=1` | Upper and lower case differ |
| `after` | For more files: the `next` of the answer before |

You get up to 40 files at a time, each with its `path`, how often it has the text (`count`), and its first three `lines` with the text and the JSON `keys` that lead to it. Send no more than five searches per second.

## Compare two patches

For a patch and the one before it, this is done: [`16.24.files.txt`](https://explore.communitydragon.org/changes/lol/16.24.files.txt) says which files are new, different, moved or gone, and [`pbe.files.txt`](https://explore.communitydragon.org/changes/lol/pbe.files.txt) says it for the test server. [The list of files](../league/changes.md#the-list-of-files) explains the lines.

To compare patches that are further apart, take the lists of both. They are sorted by byte, so `comm` works:

```bash
export LC_ALL=C
curl --compressed -o files-16.20.txt https://raw.communitydragon.org/16.20/cdragon/files.exported.txt

comm -13 files-16.20.txt files-16.24.txt > added.txt
comm -23 files-16.20.txt files-16.24.txt > removed.txt
```

Between 16.20 and 16.24 that gives 39,619 new and 11,700 removed paths. A file that moved is in both, and one that kept its name but has new contents is in neither.

## Download one folder

explore packs a folder and everything below it into a zip. Use the button **Download folder** above the list, or the address: `/zip/`, then the path of the folder, then `.zip`.

```bash
curl -O https://explore.communitydragon.org/zip/lol/latest/game/assets/items/icons2d.zip
```

With `.json` instead of `.zip` you get its size first: `{"bytes":13984091,"files":836,"name":"icons2d.zip"}`. It works for all games, up to 10,000 files or 2 GB. A bigger folder answers with status 413: take the folders inside it one by one.

## Download all pictures of one kind

One zip has the icons of all champions, another one every weapon skin of VALORANT. On explore the button **Pictures** offers them, for example [for League](https://explore.communitydragon.org/lol/latest/?view=skins), [Teamfight Tactics](https://explore.communitydragon.org/tft/latest/?view=tftset), [VALORANT](https://explore.communitydragon.org/val/latest/?view=agents), [2XKO](https://explore.communitydragon.org/2xko/latest/?view=fighters) and [Legends of Runeterra](https://explore.communitydragon.org/lor/latest/?view=cards). When a list is filtered or one thing is open, **Shown here** packs only that. A program needs one address:

```bash
curl -O https://explore.communitydragon.org/zip/lol/latest/pictures/ability-icons.zip
```

The files in it have readable names, such as `ahri_q.png`. A `list.json` beside them says what each picture is.

| Game | Kinds |
| --- | --- |
| [`lol`](https://explore.communitydragon.org/zip/lol/latest/pictures.json) | `champion-icons`, `ability-icons`, `item-icons`, `rune-icons`, `augment-icons`, `augment-icons-large`, `splashes`, `splashes-centered`, `tiles`, `loading-screens`, `chromas`, `profile-icons`, `emotes`, `wards` |
| [`tft`](https://explore.communitydragon.org/zip/tft/latest/pictures.json) | `champion-icons`, `champion-portraits`, `champion-splashes`, `ability-icons`, `trait-icons`, `item-icons`, `augment-icons` |
| [`val`](https://explore.communitydragon.org/zip/val/latest/pictures.json) | `agent-icons`, `agent-portraits`, `ability-icons`, `weapons`, `weapon-skins`, `weapon-skin-colours`, `buddies`, `cards`, `cards-wide`, `cards-small`, `sprays`, `maps`, `minimaps`, `ranks` |
| [`2xko`](https://explore.communitydragon.org/zip/2xko/latest/pictures.json) | `fighter-icons`, `fighter-portraits`, `skins`, `stages` |
| [`lor`](https://explore.communitydragon.org/zip/lor/latest/pictures.json) | `card-art`, `card-art-others`, `champions`, `relics`, `regions`, `keywords`, `guardian-icons`, `guardian-portraits`, `board-icons`, `board-backgrounds`, `card-backs`, `emotes`, `profile-icons` |

- The links in the table are the same lists for programs, with a sentence about each kind. `?lang=zh_cn` says it in Chinese.
- With `.json` instead of `.zip` you get the size and the whole list, and download nothing yet. `?only=size` leaves out the list.
- `?lang=de_de` gives the names in the list in another language.
- `?ids=ahri,103014` takes only the pictures of these things: ids, code names, or the champion that skins belong to. The skin `103014` brings its chromas along, the card `01FR024` its levels.
- Instead of `latest` you can write a version, such as `14.10`.
- The largest are the splash arts of League (391 MB) and the card art of Runeterra (1.6 GB).

The `pictures` in the list of ability icons:

<!-- check https://explore.communitydragon.org/zip/lol/latest/pictures/ability-icons.json pictures[] -->
| Field | Type | Meaning |
| --- | --- | --- |
| `file` | string | Name of the picture in the zip |
| `id` | number | Id of the champion |
| `alias` | string, optional | Code name of the champion |
| `slot` | string, optional | The key of the ability, such as `Q` |
| `name` | string | Name in the game, in the language you asked for |
| `source` | string | Where the picture is on [raw](asset-paths.md), inside the version |
| `bytes` | number | Size |

The other kinds have the same fields, without `slot`. `id` is the id of the item, skin or card then, which is text in the other games. Some use `key` for the code name, and chromas say their `champion`.

## Download many files

```python
import pathlib
import time
from urllib.parse import quote

import requests

PATCH = "16.24"  # a number, so that all files belong together
BASE = f"https://raw.communitydragon.org/{PATCH}/"
FOLDER = "plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/"

session = requests.Session()
session.headers["User-Agent"] = "my-project (https://example.com)"

listing = session.get(BASE + "cdragon/files.exported.txt", timeout=60)
listing.raise_for_status()
paths = [line for line in listing.text.splitlines() if line.startswith(FOLDER)]

for path in paths:
    target = pathlib.Path("icons") / pathlib.PurePosixPath(path).name
    if target.exists():
        continue  # so you can stop and go on later
    response = session.get(BASE + quote(path), timeout=30)
    response.raise_for_status()
    target.parent.mkdir(exist_ok=True)
    target.write_bytes(response.content)
    time.sleep(0.2)
```

- One file at a time with a short pause is enough. Do not use dozens of connections.
- Skip what you already have.
- `quote` takes care of [special characters](asset-paths.md#special-characters).
- For a whole patch (hundreds of thousands of files), ask on [Discord](https://discord.gg/rZQwuek) first. Often there is a better way, for example unpacking your own game files with [CDTB](../tools.md).
