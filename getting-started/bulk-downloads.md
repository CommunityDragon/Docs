---
title: Bulk downloads
description: Find every file of a patch with one request, compare two patches, and download many files politely.
order: 6
---

# Bulk downloads

A patch has about 900,000 files in 74,000 folders. Do not walk through the folders. One text file lists everything:

| File in `cdragon/` | Lines at 16.24 | What it lists |
| --- | --- | --- |
| [`files.exported.txt`](https://raw.communitydragon.org/latest/cdragon/files.exported.txt) | 755,573 | Every file of the patch, 61 MB, 6 MB compressed |
| [`files.extra.txt`](https://raw.communitydragon.org/latest/cdragon/files.extra.txt) | 151,716 | Files that came later: skeletons, animations, [effects](../league/effects.md) and [maps in 3D](../league/maps.md). Only in `latest`, `pbe` and patches from 16.24 |
| [`files.all.txt`](https://raw.communitydragon.org/latest/cdragon/files.all.txt) | 907,289 | Both lists in one, 74 MB, 7 MB compressed. Also from 16.24 |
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

## Compare two patches

The lists are sorted by byte, so `comm` can compare them:

```bash
export LC_ALL=C
curl --compressed -o files-16.23.txt https://raw.communitydragon.org/16.23/cdragon/files.exported.txt

comm -13 files-16.23.txt files-16.24.txt > added.txt
comm -23 files-16.23.txt files-16.24.txt > removed.txt
```

Between 16.23 and 16.24 that gives 7,647 new and 3,036 removed paths. Files that kept their name but have new contents are not in there: they are the ones that are missing from `files.links.txt`.

## Download one folder

explore packs a folder and everything below it into a zip. Use the button **Download folder** above the list, or the address: `/zip/`, then the path of the folder, then `.zip`.

```bash
curl -O https://explore.communitydragon.org/zip/lol/latest/game/assets/items/icons2d.zip
```

With `.json` instead of `.zip` you get its size first: `{"bytes":13984091,"files":836,"name":"icons2d.zip"}`. It works for all games, up to 10,000 files or 2 GB. A bigger folder answers with status 413: take the folders inside it one by one.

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
