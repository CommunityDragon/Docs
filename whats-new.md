---
title: What is new
description: New files, new fields and changed addresses at CommunityDragon, the newest first.
order: 2
---

# What is new

This page is about our own files and addresses. For what a patch changed in the game, see [What changed in a patch](league/changes.md). To know when a new version is ready, use [versions.json and the feeds](getting-started/patches.md#know-when-a-new-version-is-ready).

## 1 January 2027

**Every game**

- Shorter addresses on explore: a page of the live version is now at the game itself, such as [`/lol/?view=skins`](https://explore.communitydragon.org/lol/?view=skins) instead of `/lol/latest/?view=skins`. The old addresses lead there. Pages of other versions and all files keep their addresses, and `latest/` is still the folder of the live version.
- The start page of each game, such as [Teamfight Tactics](https://explore.communitydragon.org/tft/), now shows everything there is for it. **Tools** at the top opens the same from any page.

## 31 December 2026

**Every game**

- [Find a picture](getting-started/find-a-picture.md): paste a screenshot or an icon on [explore](https://explore.communitydragon.org/?view=find), or describe it in words, and see which file it is. [Programs can ask too](assets.md#find-a-picture).
- The [name lists](league/names.md) for all five games now have an optional `search` field. Try `ie` for Infinity Edge in English, or 狐狸 for Ahri and `jin kesi` for Jinx in Chinese.
- [3D views on your own page](getting-started/embed.md): one line of HTML shows a champion, a skin, a model or a map of any of the five games. Press **Embed** in a 3D viewer on [explore](https://explore.communitydragon.org/) to get it.
- [Pictures of a 3D model without a background](getting-started/3d-models.md#pictures-of-a-model): the 3D viewers on explore save what you see as a transparent PNG, and an animation as a transparent moving picture. Press **Download**.
- [JSON files are a half to a third of yesterday's size on their way](getting-started/caching.md#smaller-downloads) to a program that asks for Brotli, as browsers do. The files themselves are the same.
- Our own files of old patches are now [kept for an hour instead of a year](getting-started/caching.md#how-long-files-are-kept) by browsers and Cloudflare, so a correction reaches you. If you saved files from the `cdragon/` folder of a numbered patch in the last days, load them again: some have more fields now.
- Pictures from raw, explore and static now arrive byte for byte as they are in the game, with the size that the [folder listing](getting-started/hosts.md#folder-listings-as-json) says. Until now Cloudflare packed them again, about 2% smaller. Copies it still keeps of numbered patches can be like that for a while.
- Every answer of [the short links](cdn.md) says in `X-Version` which version it is from, and every 404 names the version too.
- A missing file now says so to scripts on other websites. Browsers used to report a blocked request (CORS) instead of the 404.
- [Only the pictures you want in one zip](getting-started/bulk-downloads.md#download-all-pictures-of-one-kind): filter a list on explore and press **Pictures**, or add `?ids=` to the address.
- [What patches changed](league/changes.md) now also stands at the end of the pages on explore of TFT's champions, items, augments and traits, Runeterra's cards and champions, 2XKO's fighters and VALORANT's agents. See [Jinx in Runeterra](https://explore.communitydragon.org/lor/?view=cards&champion=Jinx).
- A font on explore now shows its letters and its licence, such as [Beaufort](https://explore.communitydragon.org/lol/latest/plugins/rcp-fe-lol-typekit/global/default/fonts/beaufort/).
- Voice lines that you save from the sounds pages have the language in their name.
- Animations, parts and pictures of one 3D model without the list of all of them, by its key: [`/tft/latest/model/yuumicat/data`](https://cdn.communitydragon.org/tft/latest/model/yuumicat/data), and the same for VALORANT, 2XKO and Legends of Runeterra.

**League of Legends**

- [What each skin has of its own](league/collection.md#what-a-skin-has-of-its-own): voice lines, sounds, a recall, other animations and effects, for every patch since `8.2`. The skins have a new field `own`, and `cdragon/skin-assets/{champion}.json` names the files and the skin they are from. [Skins with a recall of their own](https://explore.communitydragon.org/lol/?view=skins&own=recall) are one press away on explore.
- [Real ranges and how to aim](league/ability-numbers.md#aiming-and-movement) of every ability: `castRange` next to the `displayRange` that the game shows, `targeting`, `queueThreshold`, and what can be cancelled. Missiles have a `castRange` too. `range` and `width` keep their meaning, and the page now says that `width` is half the width.
- [The size of champions](league/ability-numbers.md#base-stats): `gameplayRadius`, `collisionRadius`, `selectionRadius`, `selectionHeight` and `acquisitionRange`, also for [other units](league/units.md#stats) and in [what a patch changed](league/changes.md#the-numbers-of-a-patch).
- [Every basic attack](league/ability-numbers.md#attack-variants) of a champion in `attacks`, with critical and extra ones, their times and speeds.
- Corrected: the [resource](league/ability-numbers.md#a-champion) of Kled is Courage, of Vladimir Crimson Rush, of Rek'Sai Fury and of Sett Grit. Viego and Bel'Veth no longer have mana. Draven's attack now has its missile speed.
- [The game's interface](league/interface.md), of League and Teamfight Tactics: every icon, frame and button as a PNG of its own, such as the [Need Vision ping](https://raw.communitydragon.org/16.24/cdragon/interface/assets/ux/menu/radialwheel/pingicon_wheel_needvision.png), and every screen from the shop to the scoreboard as data, with the place, picture and text of each part. Every patch since 12.12 has them. [Explore](https://explore.communitydragon.org/lol/?view=interface) searches the pictures by name and draws the screens.
- [What a patch did to the interface](league/interface.md#what-a-patch-changed): which pictures and screens are new, redrawn or gone. [The file of the test server](https://raw.communitydragon.org/pbe/cdragon/interface/changes.json) shows what is on the way.
- [Monsters, minions and turrets](league/units.md): health, damage, gold, experience, pictures, camps and 3D model of everything on the map that is not a champion, for every patch since 8.2. [Explore](https://explore.communitydragon.org/lol/?view=numbers&show=units) shows them with what each patch changed.
- A [short link](league/units.md#a-single-unit) for each of them, such as [`/latest/unit/baron/data`](https://cdn.communitydragon.org/latest/unit/baron/data).
- Short links for the real numbers of one thing: [`/latest/item/3078/numbers`](https://cdn.communitydragon.org/latest/item/3078/numbers), and the same for a [champion](https://cdn.communitydragon.org/latest/champion/ahri/numbers), a [rune](https://cdn.communitydragon.org/latest/perk/8112/numbers) and an [augment](https://cdn.communitydragon.org/latest/augment/1141/numbers).
- League's [short links](cdn.md) now work with `lol` in front too, like those of the other games: [`/lol/latest/champion/ahri/square`](https://cdn.communitydragon.org/lol/latest/champion/ahri/square).
- [The names of the modes](league/item-numbers.md#names-of-the-modes) in every language, in `words` at the top of the items, the augments and the champions: `CHERRY` is "Arena", `RUBY` is "Doom Bots".
- [The gem of each rarity](league/collection.md#skins) in `words` at the top of the skins.
- [All champions in one table](https://explore.communitydragon.org/lol/?view=numbers&as=table) on explore: sort them by any stat, at any level, or put a few [side by side](https://explore.communitydragon.org/lol/?view=numbers&as=side&compare=ahri,akali,garen). The same for [items](https://explore.communitydragon.org/lol/?view=numbers&show=items&as=table) and [TFT champions](https://explore.communitydragon.org/tft/?view=tftset&as=table), and for old patches. **Copy table** puts one into Excel or Google Sheets, that of [VALORANT's weapons](https://explore.communitydragon.org/val/?view=agents&show=numbers) too.

**Teamfight Tactics**

- [The fourth star](games/tft-numbers.md#the-fourth-star) of champions, in the sets that have one: health, attack damage, the ability's text with its numbers, and what takes a champion there. [Explore](https://explore.communitydragon.org/tft/?view=tftset&champion=elise&stars=4) shows it next to the other three.

**2XKO and Legends of Runeterra**

- [What Runeterra's cards say](sounds.md#legends-of-runeterra), in 12 languages: every voice line with the card that says it, the moment, the card it is about and the answer, the comics with their words, and the effects of cards, guardians and boards. For every version since `1.15.79`. [Sounds on explore](https://explore.communitydragon.org/lor/?view=sounds) plays them, conversations as a whole.
- [Runeterra in Simplified Chinese](games/runeterra-cards.md#languages) without gaps: relics, powers, items and new cards had English texts there, because Riot stopped translating them.
- [2XKO in Simplified Chinese](games/2xko-fighters.md#languages) (`zh_cn`), in every file and [short link](cdn.md#2xko). The game itself has none: ours is made from its Traditional Chinese texts, with the names that Riot uses in China.
- [Who drew each card](games/runeterra-cards.md#cards) of Runeterra, in `artist`.
- [Frame data of 2XKO's fighters](games/2xko-fighters.md#frame-data): when each attack hits, for how much, and who can act first after it, in `cdragon/frames/{fighter}.json` of every version since 0.6.5. Moves name their attacks in `frames`. On explore it is a table on the page of each [fighter](https://explore.communitydragon.org/2xko/?view=fighters&fighter=ahri).
- [What 2XKO calls its rarities](games/2xko-fighters.md), from the most common to the rarest, in `words` at the top of the lists.
- [The names of the kinds of encounters](games/runeterra-cards.md#regions-sets-and-words) in Runeterra's `words`, and that of the rarity `legendary`.

**VALORANT**

- [What each version changed](league/changes.md#the-numbers-of-a-valorant-match) now has weapons, the numbers of abilities, modes, shields and the rules of a match too, back to `1.08`. On explore, see [what 12.09 did to the shotguns](https://explore.communitydragon.org/val/12.09.00.4704114/?view=changes).
- Find [weapon and skin sounds, abilities, maps, interface sounds and music](sounds.md#music-and-effects) by name back to 07.06. [Play the Vandal on explore](https://explore.communitydragon.org/val/?view=sounds&list=effects_weapon_ak) or start with `cdragon/sounds/effects.json`.
- [The missions of each week](https://explore.communitydragon.org/val/?view=agents&show=missions) of an act on explore, with what they give and when they start.
- The [places of a map](games/valorant-agents.md#maps-and-modes) say their English name in the files of the other languages (`english`), so you can find the same place in each.
- [The types](types.md) for VALORANT know better which fields are always there, so your editor asks for fewer checks.

## 30 December 2026

**AI assistants**

- [Connect Claude, ChatGPT, Cursor or another assistant](assistants.md) to `https://www.communitydragon.org/mcp`, and it looks up numbers, changes, pictures and files itself.

**Search**

- [Search inside the files](getting-started/bulk-downloads.md#search-inside-files) of VALORANT, 2XKO and Legends of Runeterra too, on explore and from a program. Our finished files of every game are in it.
- Folder pages and [their lists as JSON](getting-started/bulk-downloads.md) open in well under a second for old patches too. Some took over ten.

**League of Legends**

- [Kills on the minimap](league/map-places.md): the name of every map in every language, its minimap and the corners to turn a position of a match into a place on the picture. For some maps the corners that many tools use are wrong, and [the right ones](league/map-places.md#the-right-corners) are there too.
- [Where every tower, inhibitor, camp and plant stands](league/map-places.md#find-a-tower-a-camp-or-a-path), and the paths of the minions, for Summoner's Rift, the Howling Abyss and other maps. A tower in a match event [is found by its position](league/map-places.md#which-tower-fell).
- [The name of a place](league/map-places.md#say-where-a-kill-was) for any position of a match: a lane, the river, the red team's jungle, Baron's pit. For every patch since `10.9`.
- [Every skin, chroma, monster and pet in 3D](league/models.md) as a `.glb` file with its animations, for every patch since `9.7`. Your page can show one with a few lines of three.js.
- Short links for them on cdn: [`/latest/champion/ahri/model`](https://cdn.communitydragon.org/latest/champion/ahri/model), with `/skin/15` for a skin or chroma.
- [Every map in 3D](league/maps.md) as a `.glb` file: Summoner's Rift as each dragon leaves it, the Howling Abyss, Arena and 160 boards of Teamfight Tactics.
- [Names](league/names.md) of patches before `13.18` have their items too, and [every item](league/item-numbers.md#items) of these patches says which modes had it, in `playedIn`.
- [The list of files](league/changes.md#the-list-of-files) of the test server now has the files that are different from the live game too, not only new and removed ones.
- [Cast times, channels and missiles](league/ability-numbers.md#cast-times-and-missiles) of every ability: how long it takes, how fast it flies and its half-width. Also the windup and missile speed of basic attacks. On [a champion's page on explore](https://explore.communitydragon.org/lol/?view=numbers&champion=ahri) too.
- [Lanes](league/ability-numbers.md#lanes), damage type, difficulty, strengths and first patch of every champion, and [a short list](https://raw.communitydragon.org/latest/cdragon/champions/summary/en_us.json) of all champions without their abilities.
- [Items that do not go together](league/item-numbers.md#items-that-do-not-go-together), sell prices, and whether an item is boots, a consumable or a trinket.

**VALORANT**

- [Weapon damage by distance](games/valorant-numbers.md), prices, ability charges and cooldowns, and [the rules of a round](games/valorant-numbers.md#rules). See how many hits you can survive with a shield and [what changed in each patch](games/valorant-numbers.md#what-changed-in-a-patch).
- [All weapons in one table](https://explore.communitydragon.org/val/?view=agents&show=numbers) on explore, with the shots each needs to kill. [Every balance change since 1.07](https://explore.communitydragon.org/val/?view=agents&show=patches) and [the rules of each mode](https://explore.communitydragon.org/val/?view=agents&show=rules) are there too.
- [Every id of a match](games/valorant-match-data.md) with its name in 18 languages: agents, weapons, maps, modes, ranks, acts, cards and titles. When you do not know what an id is of, [`uuids.json`](games/valorant-match-data.md#an-id-you-do-not-know) says it, and so does the link [`uuid/…`](cdn.md#valorant) on cdn.
- [Kills on the minimap](games/valorant-match-data.md#kills-on-the-minimap) of the 13 maps with sites, and [the callout](games/valorant-match-data.md#callouts) a kill was at.
- [Seasons and acts](games/valorant-seasons.md) with their dates, passes with every reward, bundles of the store, events and missions.
- [Passes](https://explore.communitydragon.org/val/?view=agents&show=passes), [bundles](https://explore.communitydragon.org/val/?view=agents&show=bundles), [seasons](https://explore.communitydragon.org/val/?view=agents&show=seasons) and [events](https://explore.communitydragon.org/val/?view=agents&show=events) to look at on explore, with every reward and picture. Paste an id into the search there and it finds what the id is of.
- [Which file and field is which](games/valorant-match-data.md#coming-from-valorant-apicom) if your tool uses valorant-api.com.
- [Every voice line](sounds.md#valorant), with who says it, when, and about whom: what Jett says when Sage is on the other team, for example. In 14 languages, for every version since `07.06`.
- [Every weapon skin, knife, gun buddy and agent in 3D](games/valorant-models.md) as a `.glb` file, with all colours of a skin in one file. cdn has [short links](cdn.md#valorant) for them, such as [`skin/prime-vandal/model`](https://cdn.communitydragon.org/val/latest/skin/prime-vandal/model).
- [All of them to look at](https://explore.communitydragon.org/val/?view=models) on explore: turn a model, change its colour and save the file. [2XKO](https://explore.communitydragon.org/2xko/?view=models) has the same page.
- [All 27 maps in 3D](games/valorant-models.md#maps) as `.glb` files, in metres, with the place of every callout. The [short link](cdn.md#valorant) is [`map/ascent/model`](https://cdn.communitydragon.org/val/latest/map/ascent/model).
- [Walk through them](https://explore.communitydragon.org/val/?view=map&map=ascent) on explore: look at a map from above, jump to a callout and look around at the height of a player. A copied address shows the same spot.

**2XKO**

- [Every fighter and skin in 3D](games/2xko-models.md) as a `.glb` file, with all colours and twelve animations, and the kunai, shuriken and other things they use. cdn has [short links](cdn.md#2xko) for them, such as [`skin/arcade-ahri/model`](https://cdn.communitydragon.org/2xko/latest/skin/arcade-ahri/model).
- [All 16 stages in 3D](games/2xko-models.md#stages) as `.glb` files, with the camera of a fight. The short link is [`stage/the-stage/model`](https://cdn.communitydragon.org/2xko/latest/stage/the-stage/model). [Look round them](https://explore.communitydragon.org/2xko/?view=map) on explore.
- [Moves](games/2xko-fighters.md#moves): 341 of 401 have their buttons and their video now, before it was 124. `notation` has the buttons the way players write them, such as `2S1` and `j.S2`.

**Legends of Runeterra**

- [Guardians, boards, card backs, emotes and icons](games/runeterra-collectibles.md) with names in 16 languages, prices, release dates and pictures. The [zips of pictures](getting-started/bulk-downloads.md#download-all-pictures-of-one-kind) have them too, and cdn has [short links](cdn.md#guardians-boards-and-more): [`guardian/gloomtooth`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth).
- [All of them to look at](https://explore.communitydragon.org/lor/?view=cards&show=collection) on explore, with a page for each: its picture in full, what it costs, when it came out and what else is in its collection.
- [Guardians and boards in 3D](games/runeterra-models.md) as `.glb` files, guardians with all their animations. [Look at them](https://explore.communitydragon.org/lor/?view=models) on explore. cdn has [short links](cdn.md#guardians-boards-and-more), such as [`guardian/gloomtooth/model`](https://cdn.communitydragon.org/lor/latest/guardian/gloomtooth/model).

- The [search list](games/runeterra-cards.md#names) has regions, sets and encounters too.
- Coming from Data Dragon: which field is which for [cards](games/runeterra-cards.md#riots-own-files), and for [Teamfight Tactics](games/tft-numbers.md#coming-from-data-dragon) too.
- [Regions](games/runeterra-cards.md#regions-sets-and-words) have their number in a deck code, in `deckNumber`. Cards that Riot only tests with no longer count as `isCollectible`.

**Teamfight Tactics**

- [Little Legends, arenas, booms, portals, emotes and profile icons](games/tft-collectibles.md) from TFT's own client, with pictures, names in 20 languages and a separate search list.
- [All of them to look at](https://explore.communitydragon.org/tft/?view=collection) on explore, with a page for each: its levels, its pictures and the way to its 3D model and sounds.
- [Short links for them](cdn.md#little-legends-arenas-booms-and-more) on cdn, such as [`legend/13010`](https://cdn.communitydragon.org/tft/latest/legend/13010) with the number from a match.
- [What a patch brought and changed of them](league/changes.md#teamfight-tactics) is in the files of the changes, since `19.1`.
- [The names of the sets](games/tft-numbers.md) in every language, in `cdragon/sets/`. `rules.json` has the sign of each kind of round, in `roundIcons`.
- [What unlocks a champion](games/tft-numbers.md#champions-to-unlock): the 32 of set 19 and the 40 of set 16 say what a player has to do before the shop offers them, in every language.

**For all games**

- [A page with every short link](https://explore.communitydragon.org/lol/?view=cdn) on explore: type a name, see its pictures, sounds, 3D model and data, and copy the link to it. There is one for each game.
- [Types](types.md) for [the big TFT file](games/tft.md#the-data-file) and for the list behind [team planner codes](games/tft.md#team-planner-codes): `TftData` and `TftTeamPlanner`. Fields such as `kind` of an item suggest the words we know and take new ones too.
- [Names in all languages in one file](league/names.md#all-languages-in-one-file), for every kind of thing we have a list of: champions, skins, League's maps, Little Legends, VALORANT's bundles and passes, cards and more. Use it for a page that lets people switch languages.
- [All pictures of one kind in one zip](getting-started/bulk-downloads.md#download-all-pictures-of-one-kind): icons of champions, abilities, items and agents, splash arts, weapon skins, card art and more, with readable file names and a list that says what each one is.
- The page with voice lines on explore is there for [VALORANT](https://explore.communitydragon.org/val/?view=sounds), [2XKO](https://explore.communitydragon.org/2xko/?view=sounds) and [Teamfight Tactics](https://explore.communitydragon.org/tft/?view=sounds) too. Listen, compare two languages, and download one sound or all of them. Conversations play as a whole.

## 29 December 2026

**Data Dragon**

- [Riot's Data Dragon with the right numbers](league/data-dragon.md#change-only-the-host): change the host of an address to `cdn.communitydragon.org` and you get the same file, with numbers in the texts and real attack damage per level. Also for `pbe`.

**Short links**

- [Every id and word in Riot's match data](cdn.md#match-data) has a short link on cdn: dragons, camps and buildings, positions, augments, maps, modes, queues and Little Legends. So do [ranks, mastery and challenges](cdn.md#ranks-mastery-and-challenges), chromas and emotes. [This table](league/riot-api.md#short-links-for-every-field) says which link belongs to which field.
- [Which short links lead to a file](cdn.md#for-programs): ask cdn with its path, or select a picture, sound or video on explore.
- [All links in OpenAPI's format](cdn.md#for-programs), so a tool can write a client for them.
- [3D models of Teamfight Tactics](cdn.md#teamfight-tactics) by name: [`/tft/latest/champion/ahri/model`](https://cdn.communitydragon.org/tft/latest/champion/ahri/model).
- `gameVersion` of a match, such as `14.9.580.2108`, works as the patch of a short link. On the day of a patch, before its folder is ready, you get `latest`.

**VALORANT**

- [Agents with their abilities, weapons, skins with levels and colours, maps, ranks and everything players collect](games/valorant-agents.md), finished with names and pictures in 18 languages, for every version since `1.07`.
- [A page with all of it](https://explore.communitydragon.org/val/?view=agents) on explore: abilities by key, every skin with its colours and levels, and the cards, sprays and buddies to look through.

**2XKO and Legends of Runeterra**

- 2XKO: [fighters with their moves and videos, skins and collectibles](games/2xko-fighters.md), for every version since `0.5.1`.
- 2XKO: [every voice line, effect and piece of music](sounds.md#2xko), with its moment, its skin and the line that answers it. The lists also say where each recording is, so you can play one without the whole zip.
- Runeterra: [cards, keywords, regions and The Path of Champions](games/runeterra-cards.md) with the numbers in their texts.

**Teamfight Tactics**

- [Champions, monsters, little legends and arenas in 3D](games/tft-models.md), as `.glb` files with their animations. The list has their names, and the number of every little legend in Riot's match data.
- [All of them to look at](https://explore.communitydragon.org/tft/?view=models) on explore: turn a model, play its animations and save the file.
- [Every sound as an `.ogg` file](sounds.md#teamfight-tactics) that plays anywhere, with lists of what belongs to which champion, arena, little legend or boom. The voices are there in all languages of the game.
- [Champions, traits, items and augments](games/tft-numbers.md) with all numbers filled in.
- [The same for sets 4 to 17](games/tft-numbers.md#earlier-sets): every patch from `10.19` to `16.16` as it was, and [what each of them changed](league/changes.md#teamfight-tactics). On explore: [Neon Nights in 12.4](https://explore.communitydragon.org/lol/12.4/?view=tftset).
- [The numbers of the team planner](games/tft.md#team-planner-codes) for set 19, in a file of the same form as Riot's, and as `plannerCode` in the finished champions.
- Champions have a [`price` and `sellsFor`](games/tft-numbers.md#champions): four of set 19 have a cost of 5 but take 7 gold. Collab has [`lineUps`](games/tft-numbers.md#traits), all the groups of champions a match can give it to. Beach Pop has its levels now, in the big data file too.
- Items and augments say [the id they had in League's client](games/tft.md#sets-18-and-19-are-different): `formerApiName` in the big data file, `formerId` in the finished ones. Guides and boards from earlier sets keep working with it. The same section lists everything that is written differently since set 18.
- Champions in the big data file say [what they cost in the shop](games/tft.md#units), `price`. For Baron Nashor, Rakan, Smeech and Sona of set 19 that is not the same as `cost`.
- [`cdragon/rules.json`](https://static.communitydragon.org/tft/latest/cdragon/rules.json): the odds of the shop, levels, income and rounds. The champions have a new field `copies`: how many of each there are in a game. The [shop page](https://explore.communitydragon.org/tft/?view=tftset&show=shop) on explore works out how likely you are to find a champion.

**League of Legends**

- [Every skin with its chromas, all skin lines, icons, emotes, wards and more](league/collection.md), finished with names and pictures and the patch each of them first came with, for every patch since `7.1`.
- [A page with all of it](https://explore.communitydragon.org/lol/?view=skins) on explore: large splash arts, chromas to click through, skin lines as galleries, and what is new in a patch or coming with the next one.
- [Abilities with their real numbers](league/ability-numbers.md), and the same for [items, runes and augments](league/item-numbers.md), for every patch since `11.1`. The stats in the texts have their names in every language of the game.
- [One file with all names](league/names.md), for search boxes and bots.
- [The history of a champion, item, rune or augment](league/history.md) through all these patches.
- [All texts by name](league/tooltips.md#text-tables), and [the new texts of a patch](league/tooltips.md#new-texts-in-a-patch).
- [What changed in a patch](league/changes.md). A `text` now has the sentences of a description that changed, with their numbers, for every patch since `11.1`. Augments of ARAM: Mayhem are in it too, and the new augments of each patch. Monsters, minions and turrets have their names in every language: `Blue Sentinel`, where there was only `sru_blue`.
- The names and sentences of these changes in [20 more languages](league/changes.md#names-and-sentences-in-other-languages), and in 17 for Teamfight Tactics.
- Changed ability ratios of the patches before `11.1` are in these files now.
- [A path from a JSON file is a link](getting-started/asset-paths.md) now when you put `https://raw.communitydragon.org/latest/` in front of it. No lower case, no other ending, nothing to cut off. The search on explore finds the file of a pasted path or link too.
- Icons of items, summoner spells and runes also answer by their number, such as [`v1/summoner-spells/4.png`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/summoner-spells/4.png) for Flash.

**For all games**

- [What changed in a version](league/changes.md#valorant-2xko-and-legends-of-runeterra) is there for TFT, VALORANT, 2XKO and Runeterra too, back to their first versions.
- The changed sentences are there [in every language of the game](league/changes.md#names-and-sentences-in-other-languages): 18 for VALORANT, 12 for 2XKO, 16 for Runeterra.
- [A page with every patch that changed one thing](league/changes.md), such as [Blade of the Ruined King](https://explore.communitydragon.org/lol/?view=changes&of=items/3153) or [Astra](https://explore.communitydragon.org/val/?view=changes&of=agents/rift). It works for items, runes, agents, fighters, cards and everything else on "What changed".
- [Short links on cdn](cdn.md#links-of-the-other-games) by name or id for Teamfight Tactics, VALORANT, 2XKO and Legends of Runeterra, such as [`/val/latest/agent/gekko/portrait`](https://cdn.communitydragon.org/val/latest/agent/gekko/portrait). The [older TFT links](cdn.md#older-tft-links) know the current set again.
- [`versions.json` and feeds](getting-started/patches.md#know-when-a-new-version-is-ready) say when a version is ready, and when our own files of it are.
- [Types for your language](types.md): all fields of our finished files for TypeScript, and schemas that make them for C#, Python, Go and others.
- [Folder listings](getting-started/hosts.md#folder-listings-as-json) of the other games have the finished files and 3D models too: [`/json/tft/latest/cdragon/models/`](https://static.communitydragon.org/json/tft/latest/cdragon/models/).

## 28 December 2026

**League of Legends**

- [Models, skeletons, animations and effects](league/effects.md), and [maps in 3D](league/maps.md).
- Many files that Riot moved or renamed still answer at their old address, such as older item icons and the pictures of chromas.
- [`cdragon/files.all.txt`](https://raw.communitydragon.org/latest/cdragon/files.all.txt) lists every file of a patch from `16.24` on, also those that `files.exported.txt` leaves out.

**Teamfight Tactics**

- [The data file](games/tft.md#the-data-file) has the sets of TFT's own client too. The address stays the same.
- The version folders have the name of the patch: `19.2` and not `19.2.0`. The old names lead to the new ones.

**For all games**

- Voice lines, music and effects [can be listened to and downloaded](sounds.md).
- Textures come exactly as they are in the game. Before, Cloudflare compressed them and lost the colours under transparent parts.
- [cdn.communitydragon.org](cdn.md) runs on a new program. The addresses are the same as before.
- Everything is also on `communitydragon.cn`, in Chinese. See [Which host for what](getting-started/hosts.md).
