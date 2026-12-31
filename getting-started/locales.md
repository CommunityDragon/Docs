---
title: Languages
description: Where each language is, how English is called, and which files have no translation.
order: 4
---

# Languages

Languages are in the address. How a language is written depends on the file:

| Files | English | German | Example |
| --- | --- | --- | --- |
| Client data (`v1/*.json`) | `default` | `de_de` | [`…/global/de_de/v1/items.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/de_de/v1/items.json) |
| Our own files in `cdragon/`: `champions`, `items`, `skins`, `tft` and so on | `en_us` | `de_de` | [`cdragon/items/de_de.json`](https://raw.communitydragon.org/latest/cdragon/items/de_de.json) |
| [Texts](../league/tooltips.md#text-tables) of the game | `en_us` | `de_de` | [`cdragon/texts/lol/de_de.json`](https://raw.communitydragon.org/latest/cdragon/texts/lol/de_de.json) |
| cdn | nothing | `?lang=de_de` | [`…/champion/103/data?lang=de_de`](https://cdn.communitydragon.org/latest/champion/103/data?lang=de_de) |
| TFT client, VALORANT, 2XKO | `en-us` | `de-de` | `shootergame/content/localization/game/de-de/game.json` |
| Legends of Runeterra | `en_us` | `de_de` | `gameplaydata/localizedtext_de_de.json` |

In the client data American English is **`default`**, and there is no folder `global/en_us`. In our own files it is **`en_us`**: `cdragon/items/default.json` gives a 404.

## The languages of League

| Code | Language | Code | Language |
| --- | --- | --- | --- |
| `default` | English (US) | `it_it` | Italian |
| `en_au`, `en_gb`, `en_ph`, `en_sg` | English | `ja_jp` | Japanese |
| `ar_ae` | Arabic | `ko_kr` | Korean |
| `cs_cz` | Czech | `pl_pl` | Polish |
| `de_de` | German | `pt_br` | Portuguese (Brazil) |
| `el_gr` | Greek | `ro_ro` | Romanian |
| `es_ar`, `es_es`, `es_mx` | Spanish | `ru_ru` | Russian |
| `fr_fr` | French | `th_th` | Thai |
| `hu_hu` | Hungarian | `tr_tr` | Turkish |
| `id_id` | Indonesian | `vi_vn` | Vietnamese |
| `zh_cn` | Chinese (mainland) | `zh_tw`, `zh_my` | Chinese (Taiwan, Malaysia) |

Not every language is in every patch. Indonesian starts at 15.5, Vietnamese was `vn_vn` before 12.17, and Arabic is missing from 10.2 to 13.19.

## What is translated

| | |
| --- | --- |
| JSON files in `v1/` | Every language has the same files with the same ids |
| Pictures | Only in `global/default/`. Use that folder for pictures in every language. One exception: [emblems of the Chinese servers](../league/skins.md#rarity-on-the-chinese-servers) |
| Voice lines of the champion select | `default` and 18 others. Not in `en_au`, `en_gb`, `en_ph`, `en_sg`, `id_id`, `th_th`, `vi_vn`, `zh_my`, `zh_tw` |

So one page can take its texts from `global/ko_kr/` and its pictures from `global/default/`:

```js
const DATA = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/";
const items = await (await fetch(DATA + "ko_kr/v1/items.json")).json();

const deathcap = items.find((item) => item.id === 3089);
const name = deathcap.name; // Korean
const icon = DATA + "default/" + deathcap.iconPath.toLowerCase().replace("/lol-game-data/assets/", "");
```

> [!TIP]
> In Simplified Chinese (`zh_cn`) a champion's `name` is the title, and `title` or `description` is the name: for Ahri, `name` is 九尾妖狐 and `title` is 阿狸. In `zh_tw` and `zh_my` they are as in every other language: `name` is 阿璃. This is so in the client's files in `v1/`. [Our own files](../league/ability-numbers.md) always have the name in `name`.

Folders such as `kr`, `tw` or `euw` next to `global` are regions, not languages. They hold a few pictures that differ in that region.
