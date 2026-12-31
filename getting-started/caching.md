---
title: Caching and fair use
description: How long files are kept, how to ask whether a file changed, and what we ask of you.
order: 5
---

# Caching and fair use

There are no accounts and no limits per user. That works as long as everybody loads a file once and keeps it.

## What we ask

- **Keep what you load.** Fetch the data when your server starts or when a new patch is out, and not for each visitor.
- **At most a few requests at the same time**, with a pause in long loops. For whole folders, read [Bulk downloads](bulk-downloads.md) first.
- **Say who you are.** Set a `User-Agent` with the name of your project and a way to reach you. If something goes wrong we can then write to you instead of blocking you.
- **Slow down on errors.** After a 429 or 5xx, wait before you try again, and wait longer each time.
- **Do not ask again for a file that gave a 404.** It will not appear within the same patch.

Linking pictures directly in your website or bot is fine. That is what the site is for.

## How long files are kept

Browsers and Cloudflare keep a copy for this long:

| Address | Time |
| --- | --- |
| raw, numbered patch | 1 year |
| raw, `cdragon/` and the folder pages of a numbered patch | 1 hour |
| raw, `latest` | 1 hour |
| raw, `pbe` | Not kept |
| cdn, `latest` and `pbe` | 1 hour |
| cdn, the newest numbered patch | 1 day |
| cdn, older patches | Pictures and sounds 30 days, data and 3D models 1 day |

So use numbered patches where you can: your visitors then load each picture once.

Riot's files in a numbered patch do not change once the next patch is out, and [seldom before](patches.md#can-a-numbered-folder-change). The ones in its `cdragon/` folder are ours, and they sometimes get a new field or a correction long after the patch.

## Has the file changed?

Files have an `ETag`. Send it back and you get `304 Not Modified` with no content if you already have the newest version:

```python
import requests

url = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/items.json"
first = requests.get(url, timeout=30)
again = requests.get(url, headers={"If-None-Match": first.headers["ETag"]}, timeout=30)
print(again.status_code)  # 304
```

Pictures have no `ETag` but a `Last-Modified`: send that back as `If-Modified-Since`, with the same effect. A download that broke off can go on with `Range`: every file is as large as the [folder listing](hosts.md#folder-listings-as-json) says.

For a whole patch it is simpler to look at one small file: [`latest/content-metadata.json`](https://raw.communitydragon.org/latest/content-metadata.json) has the version. If it has not changed, none of Riot's files has. For our own in `cdragon/`, ask with the `ETag`.

## Smaller downloads

- JSON files travel compressed: about a tenth of their size with Brotli, a sixth with gzip. TFT's `cdragon/tft/en_us.json` is 12 MB and arrives as 0.8 MB. Browsers and Node's `fetch` ask for both by themselves. Python's `requests` always asks for gzip, and for Brotli once you `pip install brotli`. In curl, add `--compressed`. In C#, set `AutomaticDecompression = DecompressionMethods.All` on the `HttpClientHandler`.
- `Range` requests work for pictures, sounds and videos. JSON and text files always come whole.

## Rights

The files belong to Riot Games. Riot's [Legal Jibber Jabber](https://www.riotgames.com/en/legal) says what fan projects may do with them and which legal line they must show. CommunityDragon cannot give you permission for anything beyond that.
