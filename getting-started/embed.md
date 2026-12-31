---
title: 3D views on your page
description: Show a champion, a skin, a TFT model, an agent, a fighter or a map in 3D on your own site with one line of HTML.
order: 8
---

# 3D views on your page

One line of HTML shows a champion, a skin, a model or a map in 3D on your own page. Visitors can turn it, zoom in and play the animations. You need no key and no code.

```html
<iframe src="https://explore.communitydragon.org/lol/latest/game/data/characters/ahri/?view=model&amp;embed=1#skin=15" title="K/DA Ahri" loading="lazy" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

## Get the line

1. Open the thing on [explore](https://explore.communitydragon.org/): a [League champion](https://explore.communitydragon.org/lol/latest/game/data/characters/ahri/?view=model), a [TFT](https://explore.communitydragon.org/tft/latest/?view=models), [VALORANT](https://explore.communitydragon.org/val/latest/?view=models), [2XKO](https://explore.communitydragon.org/2xko/latest/?view=models) or [Runeterra](https://explore.communitydragon.org/lor/latest/?view=models) model, or a [map](https://explore.communitydragon.org/lol/latest/game/data/maps/mapgeometry/map11/?view=map).
2. Pick the skin and the animation, or fly to the place you want to show.
3. Press **Embed**, choose a size, and copy the line.

You can also write it yourself. Take the address of the page and add `&embed=1` in front of the `#`. This works for everything the viewers can open, and for new champions, skins and maps on the day they arrive.

## Examples

A TFT model with an animation:

```html
<iframe src="https://explore.communitydragon.org/tft/latest/?view=models&amp;model=elise19&amp;embed=1#clip=AS_EliseIonicSparkRun1" title="Elise" loading="lazy" allowfullscreen style="width:100%;aspect-ratio:1/1;border:0"></iframe>
```

The A Site of a VALORANT map:

```html
<iframe src="https://explore.communitydragon.org/val/latest/?view=map&amp;map=ascent&amp;embed=1#at=66.3,5,61.5,45,168,50" title="Ascent" loading="lazy" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

Summoner's Rift, seen from above its middle:

```html
<iframe src="https://explore.communitydragon.org/lol/latest/game/data/maps/mapgeometry/map11/?view=map&amp;embed=1#at=7410,7440,9000,0,56" title="Summoner's Rift" loading="lazy" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

## Words for the address

These go in front of the `#`. All but the first are optional. A value we do not know is ignored.

| Word | What it does |
| --- | --- |
| `embed=1` | Shows only the 3D view |
| `controls=0` | Hides the buttons. The link to CommunityDragon stays |
| `background=transparent` | Your page shows behind the model or map |
| `background=1b2838` | A colour behind it, as six hex digits without `#` |
| `turn=1` | Turns slowly until somebody takes hold of it. It stays still for visitors who asked their device for less motion |
| `lang=de` | The language of the buttons. Without it, they are in the visitor's language |

These go behind the `#`. The page on explore writes them into its own address while you use it, so the easiest way is to copy them from there.

| Word | Where | What it does |
| --- | --- | --- |
| `skin=15` | League champions | The number of the skin, `0` for the first |
| `form=magma` | League champions | A form of the skin, for those that have some |
| `clip=Spell1` | All models | The animation |
| `map=map22/…` | League and TFT maps | Another map than the first of the folder |
| `layer=4` | League and TFT maps | How the map looks later in the game |
| `places=1` | League and TFT maps | The names of the places |
| `figures=0`, `effects=0` | League and TFT maps | Without monsters and buildings, without effects |
| `at=…` | All maps | Where the camera is |
| `eyes=…` | VALORANT maps and 2XKO stages | Stands on the ground and looks around |

The model of a colour has `&colour=` in front of the `#`, as on explore.

## Put it on your page

- **Size.** `width:100%` with an `aspect-ratio` fits every screen, and nothing on your page moves while it loads. Add `max-width:640px` for a limit.
- **Version.** `latest` in the address always shows the newest. Write a patch there, such as `16.24`, to keep what you see today.
- **Name.** `title` tells people who cannot see the view what is in it.
- **Dark pages with a transparent background.** Keep `color-scheme:light` in the `style`, as the Embed button writes it. Browsers put a white sheet behind the frame without it.
- **Content security policy.** If your site has one, allow `frame-src https://explore.communitydragon.org`.
- **Another thing in the same frame.** Set a new `src` with JavaScript.
- **While it loads.** The view shows by itself how far it is. The `load` event of the frame comes when its page is there, before the model or map stands.

## Several on one page

- **Nothing loads too early.** A view waits until it comes on the screen. Until then it is a page of 10 KB, and with `loading="lazy"` not even that.
- **What one weighs.** On a phone a TFT model is about 0.2 MB, a League skin 1.5 MB and a map 6 MB. Several views share the viewer's own code.
- **Out of sight, it rests.** A view that nobody sees draws nothing. After 20 seconds it also gives its memory back, and later it returns as it was.
- **Small ones take less.** A view narrower than 640 pixels draws with less detail, like one on a phone.
- **Long lists.** Four on a page still run on two processor cores without a graphics card. For fifty skins, show [pictures](../cdn.md) and one view, and set its `src` when somebody picks a skin.

## What visitors notice

- The mouse wheel scrolls your page. It zooms only after a click into the view.
- On a phone, one finger scrolls your page. Two fingers move a map, and a finger sideways turns a model.
- The view makes no sound, sets no cookies and counts nobody.
- A small link in the corner opens the full page on CommunityDragon in a new tab. Please leave it visible.

## In a sandbox

Some wikis put frames in a sandbox. The view needs these words:

```html
<iframe sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" src="…"></iframe>
```

`allow-same-origin` is not needed. Without the last two words, the link to the full page does not work as it should.

## Your own viewer

If you want your own buttons, light or camera, load the [`.glb` files](3d-models.md) with `<model-viewer>` or three.js.
