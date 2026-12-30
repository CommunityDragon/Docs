---
title: FAQ
description: Short answers to the questions people ask most about CommunityDragon.
order: 80
---

# FAQ

## Do I need an API key?

No. There is no key, no account and no price. Please read [what we ask](getting-started/caching.md#what-we-ask).

## Is CommunityDragon part of Riot?

No. It is made by volunteers. Riot knows the project and has acknowledged it on the Riot Developer Portal, but does not endorse or sponsor it.

## Can I get into trouble for using it?

Using CommunityDragon is not a risk for your Riot API key. The files belong to Riot, so what you make with them has to follow Riot's [Legal Jibber Jabber](https://www.riotgames.com/en/legal) and the rules of the [Developer Portal](https://developer.riotgames.com/policies/general). Do not use the files for scripting or cheating.

## Why do I get a 404?

Most often it is one of these:

- **The path comes from a JSON file and has capitals, or ends in `.tex` or `.dds`.** On raw it works as it stands, right behind the patch. On explore and cdn it needs [the file's own address](getting-started/asset-paths.md).
- **The patch folder does not exist.** There is no `16.25`, and a new patch needs some time. See [Patches](getting-started/patches.md).
- **The file was moved or removed.** Look into the folder, or into the folder of an older patch.

## My browser says "blocked by CORS policy". What now?

All files on raw, cdn, explore and static allow requests from any web page. Two things look like a CORS error but are not:

- The address gives a 404. Open it in a tab of its own to see.
- You asked for a folder listing on raw. Use `explore.communitydragon.org/json/lol/…` for that. See [Requests from a web page](getting-started/hosts.md#requests-from-a-web-page).

## When does the new patch arrive?

After Riot released it and we have downloaded, unpacked and converted it. How long that takes differs from patch to patch. [How an update works](getting-started/patches.md#how-an-update-works) shows how you can see the state.

## How do I find a file?

Search on [explore](https://explore.communitydragon.org/), look at the [list of common folders](assets.md), or search the [list of all files](getting-started/bulk-downloads.md#find-files). When you know a word that is in the file but not its name, use [search inside files](getting-started/bulk-downloads.md#search-inside-files).

## Why is the name of a champion different in the paths?

Riot uses its first internal names. Wukong is `MonkeyKing`. Take the `alias` from [`champion-summary.json`](league/champions.md), and use ids where you can. VALORANT has [code names](games/valorant.md#code-names) too.

## Where are the voice lines of a match?

On [explore](https://explore.communitydragon.org/lol/latest/?view=sounds), for every champion, skin and language. [Sounds](sounds.md#voices-and-effects-in-the-game) has the addresses for programs.

## Where are the icons of the jungle monsters?

The game has no `gromp.png` or `raptor.png`. On the minimap, all small camps share one icon, [`smallcamp.png`](https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/smallcamp.png). The buffs, the dragons, Baron, the Rift Herald, the voidgrubs and Atakhan have their own in the [same folder](https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/).

The short links on cdn know every monster by its name: [`objective/raptor`](https://cdn.communitydragon.org/latest/objective/raptor) is the icon on the minimap and [`objective/raptor/square`](https://cdn.communitydragon.org/latest/objective/raptor/square) is the portrait. See [Match data](cdn.md#match-data) for all names.

## How do I put kills on the minimap?

[Places on the map](league/map-places.md#put-kills-on-the-minimap) has the picture, its corners and the formula for League, and where towers and camps are. For VALORANT see [Kills on the minimap](games/valorant-match-data.md#kills-on-the-minimap).

## Where are the ability numbers?

[Abilities with their numbers](league/ability-numbers.md) has every ability text with the numbers in it, and there are such files for [items, runes and augments](league/item-numbers.md) and for [TFT](games/tft-numbers.md). Everything else is in the bin files: [Tooltips](league/tooltips.md) explains how to fill the numbers into the text.

## Where are the balance changes of ARAM?

How much more or less damage a champion deals and takes in ARAM is not in the game's files. They only have the words of that tooltip, such as "Damage Dealt", and no numbers. Riot lists the changes in the patch notes.

Abilities, items and augments that have other numbers in a mode are in the files. Look for `modes` in [Ability numbers](league/ability-numbers.md) and in [Item numbers](league/item-numbers.md).

## What do `{1543aa48}` and similar names mean?

They are [hashes](hashes.md) of names that nobody has found yet.

## Can I use cdn or raw for my website with many visitors?

Yes. Link pictures directly, and use a numbered patch so that browsers can keep them for a long time. Load JSON files on your server and keep them there.

## Is there a guarantee that it stays online?

No. The project is free and run by volunteers. If your program must keep working, keep your own copy of the files it needs. [uptime.communitydragon.org](https://uptime.communitydragon.org/) shows the state of the services.

## Something is wrong or missing. Where do I report it?

On [Discord](https://discord.gg/rZQwuek), or on GitHub: [Docs](https://github.com/CommunityDragon/Docs/issues) for these pages, [CDTB](https://github.com/CommunityDragon/CDTB/issues) for the toolbox. Include the full link of the file.

## How can I help?

Fix a page here, find [names for hashes](hashes.md), or answer questions on Discord. You can also support the servers on [Ko-fi](https://ko-fi.com/communitydragon) or with [GitHub Sponsors](https://github.com/sponsors/CommunityDragon).
