---
title: The game interface
description: Get an icon as a PNG or draw a League of Legends or Teamfight Tactics screen from its layout.
order: 8.7
---

# The game interface

[Explore](https://explore.communitydragon.org/lol/latest/?view=interface) finds a picture by its name, copies its address and [draws the screens](https://explore.communitydragon.org/lol/latest/?view=interface&screen=itemshop) with the name of each part. This page is for reading the files yourself.

To get one picture, find its `id` in [pictures.json](https://raw.communitydragon.org/latest/cdragon/interface/pictures.json) and add `.png`. Keep the slashes in the id. For example, open the [Need Vision ping](https://raw.communitydragon.org/16.24/cdragon/interface/assets/ux/menu/radialwheel/pingicon_wheel_needvision.png).

Use the same patch for all the files. The first layouts appear in 12.12. Most early ones are Teamfight Tactics menus. The in-game HUD grows from 12.21 on.

| File under a patch | What it holds |
| --- | --- |
| `cdragon/interface/pictures.json` | `pictures`, one entry per picture |
| `cdragon/interface/{id}.png` | One picture at its original size |
| [`cdragon/interface/screens.json`](https://raw.communitydragon.org/latest/cdragon/interface/screens.json) | `screens`, one entry per layout |
| `cdragon/interface/screens/{id}.json` | One layout with its `size` and `scenes` |
| [`cdragon/interface/changes.json`](https://raw.communitydragon.org/pbe/cdragon/interface/changes.json) | [What the patch did](#what-a-patch-changed) to the pictures and screens |
| [`cdragon/interface/{language}.json`](https://raw.communitydragon.org/latest/cdragon/interface/en_us.json) | `texts`, a dictionary from text key to wording in that [language](../getting-started/locales.md) |

This shows one icon from the minimap in a web page.

```js
const base = "https://raw.communitydragon.org/16.24/cdragon/interface/";
const { scenes } = await (await fetch(base + "screens/lolminimap.json")).json();
const frame = scenes.flatMap(s => s.elements).find(e => e.id === "minimapframe");
const image = new Image();
image.src = base + frame.picture + ".png";
document.body.append(image);
```

## Pictures

<!-- check cdragon/interface/pictures.json pictures[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Original path without the extension, or the sheet path followed by an element name. Several elements can use the same picture |
| `name` | string | Searchable name. Where several pictures would have the same one, it starts with the part they belong to, such as `Radiant Item Hover` |
| `sheet` | string | PNG path from the patch folder, including `game/` |
| `box` | number[], optional | Left, top, width and height in pixels of the sheet. Absent for a whole file |
| `width`, `height` | number | Size of the PNG in pixels |
| `slices` | object, optional | Fixed edges in left, top, right, bottom order. Read `cut` pixels from the picture and draw them at `draw` units of the layout. Stretch the middle |
| `frames` | object, optional | A film strip. Read `count` frames in rows of `columns`, left to right, at `fps` frames per second |
| `game` | string, optional | `lol` or `tft` where known |
| `mode` | string, optional | Mode folder when specific to one mode |
| `screens` | string[] | Screen ids using the picture |

## Screens

<!-- check cdragon/interface/screens.json screens[] -->

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Path after `screens/`, without `.json`. A variant can have another path component |
| `name` | string | Screen name |
| `game`, `mode` | string, optional | As for pictures |
| `elements` | number | Total number of elements across all scenes |
| `size` | number[] | Source width and height |
| `picture` | string, optional | Picture id for a preview |

Draw the scenes in file order, then the elements within each scene in file order. A shop or scoreboard can start hidden. Show its root scene to open it. A match supplies portraits, items, live values and repeated rows. The files give the layout and templates.

<!-- check cdragon/interface/screens/itemshop.json scenes[] -->

| Field of a scene | Type | Meaning |
| --- | --- | --- |
| `id` | string | Unique within this file, as are element ids |
| `layer` | number | Lower layers are behind higher ones |
| `parent` | string, optional | Parent scene. Hiding it hides its children |
| `hidden` | boolean, optional | Initially hidden |
| `pane` | string, optional | Scene containing the scrolling content |
| `elements` | object[] | The drawing and controls |

## Elements

| Field | Meaning |
| --- | --- |
| `id`, `kind` | Local id and kind, such as `icon`, `text`, `region`, `clip`, `effect`, `button`, `group`, `slider` or `bar`. Other kinds keep their original names |
| `layer`, `hidden` | As for scenes. Optional fields below occur only where used |
| `rect`, `size` | Left, top, width and height from the top left. Use the screen's source size unless the element gives its own |
| `anchor` | Fractional x and y. After scaling uniformly to fit, add these fractions of the extra width and height. Four numbers anchor the top left and bottom right separately |
| `picture`, `slices` | Picture id and any override of its fixed edges |
| `color`, `flip` | Red, green, blue, alpha from 0 to 255. Flip along `x`, `y` or both (`xy`) |
| `key`, `font`, `align` | Key in `texts`, font size in pixels and horizontal and vertical alignment. 0 starts, 1 centers, 2 ends |
| `parts`, `frame`, `region`, `hit` | Child ids, border id, layout region and hit region |
| `state`, `states` | Initial state and a dictionary of element ids to show in each state. Hide the other states' parts |
| `fill`, `tips`, `direction`, `start` | Bar fill ids, tip ids, fill direction code and starting percentage |
| `clip` | Scene to clip to the region |

## What a patch changed

`changes.json` lists what is different from the patch before. The test server is compared with the newest live patch, so its file shows what is on the way: [the one of `pbe`](https://raw.communitydragon.org/pbe/cdragon/interface/changes.json). It starts with 12.13.

<!-- check cdragon/interface/changes.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `before` | string | The patch it is compared with |
| `pictures` | object | Lists of picture ids: `new`, `changed` and `gone` |
| `screens` | object | The same lists for screen ids |

A picture is in `changed` when a visible point of it is different. One that only moved to another sheet, or whose real name was found, is in no list. What is `gone` still has its files in the patch named by `before`.
