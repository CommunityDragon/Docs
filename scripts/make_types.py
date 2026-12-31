#!/usr/bin/env python3
"""Make the types of our finished files, and check them. Needs only Python 3.9 or newer.

    python3 scripts/make_types.py              write types/ again
    python3 scripts/make_types.py make URL …   the same, and learn from these files too
    python3 scripts/make_types.py check        live files of a few versions against types/schemas
    python3 scripts/make_types.py check URL …  only these files
    python3 scripts/make_types.py test         does the check find planted mistakes?

    --versions 12     how many versions of each game, 3 without it
    --keep FOLDER     keep downloads there and use them again
    --fresh           forget what types/ allows today, and learn only from the files

Old versions have fields and gaps that new ones do not have. What types/ allows
already stays allowed, so not every run has to read all of them. When the check
finds something that is right, run make with the address of that file.

What a file is made of comes from the live files. What a field means, whether it
is optional and which words it can have come from the field tables of the pages,
so a sentence is written once. A table belongs to a type by the comment above it,
the same one that check.py uses. What neither of them can say is in the hints below.

The name of this script is not types.py because Python has a module of that name.
"""
import argparse
import gzip
import json
import pathlib
import re
import sys
import urllib.parse
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

import check

TYPES = check.ROOT / "types"
RAW = "https://raw.communitydragon.org/"
STATIC = "https://static.communitydragon.org/"
CHANGES = "https://explore.communitydragon.org/changes/"
ZIPS = "https://explore.communitydragon.org/zip/"
SITE = "https://www.communitydragon.org/docs/"
HOME = STATIC + "types/"

# --- hints ------------------------------------------------------------------

PREFIX = {"lol": "League", "tft": "Tft", "val": "Valorant", "2xko": "TwoXko", "lor": "Runeterra"}

# The lists of each game: cdragon/<kind>/<language>.json
KINDS = {
    "lol": "champions items runes augments names maps units skins lines icons emotes wards banners trophies "
           "finishers collectibles interface",
    "tft": "champions traits items augments names sets legends arenas booms portals emotes icons collectibles",
    "val": "agents weapons skins themes cards titles borders sprays buddies flex maps modes "
           "ranks tiers shields currencies names seasons passes bundles events missions ceremonies",
    "2xko": "fighters skins taunts stickers cards titles avatar emotes finishers stages fuses names",
    "lor": "cards keywords regions sets words names champions relics powers items runes "
           "adventures encounters guardians boards cardbacks emotes icons",
}
LANGUAGES = {"lol": ("en_us", "zh_cn"), "tft": ("en_us", "zh_cn"), "val": ("en_us", "de_de"),
             "2xko": ("en_us", "zh_tw"), "lor": ("en_us", "de_de")}

# Files with another form: what they are, and the name of their type.
OTHERS = {
    "lol/champion": "LeagueChampion",
    "lol/summary": "LeagueChampionsSummary",
    "lol/history-champion": "LeagueChampionHistory",
    "lol/history-item": "LeagueItemHistory",
    "lol/history-rune": "LeagueRuneHistory",
    "lol/history-augment": "LeagueAugmentHistory",
    "lol/changes-file": "LeagueFileChanges",
    "lol/model": "LeagueModel",
    "lol/models": "LeagueModels",
    "lol/maps-3d": "LeagueMapModels",
    "lol/map-places": "LeagueMapPlaces",
    "lol/interface-pictures": "LeagueInterfacePictures",
    "lol/interface-screens": "LeagueInterfaceScreens",
    "lol/interface-screen": "LeagueInterfaceScreen",
    "lol/interface-changes": "LeagueInterfaceChanges",
    "lol/map-areas": "LeagueMapAreas",
    "lol/skin-assets": "LeagueSkinAssets",
    "tft/rules": "TftRules",
    "tft/data": "TftData",
    "tft/teamplanner": "TftTeamPlannerUnit",
    "tft/models": "TftModels",
    "2xko/models": "TwoXkoModels",
    "val/models": "ValorantModels",
    "lor/models": "RuneterraModels",
    "val/maps-3d": "ValorantMapModels",
    "val/uuids": "ValorantUuids",
    "val/rules": "ValorantRules",
    "val/history-weapon": "ValorantWeaponHistory",
    "val/history-agent": "ValorantAgentHistory",
    "val/history-changes": "ValorantChanges",
    "2xko/maps-3d": "TwoXkoStageModels",
    "tft/sounds": "TftSounds",
    "tft/sounds-index": "TftSoundsIndex",
    "2xko/frames": "TwoXkoFrames",
    "2xko/sounds": "TwoXkoSounds",
    "2xko/sounds-index": "TwoXkoSoundsIndex",
    "lor/sounds": "RuneterraSounds",
    "lor/sounds-index": "RuneterraSoundsIndex",
    "lor/sounds-names": "RuneterraSoundNames",
    "val/sounds": "ValorantSounds",
    "val/sounds-index": "ValorantSoundsIndex",
    "val/effects": "ValorantEffects",
    "val/effects-index": "ValorantEffectsIndex",
    "tft/changes-champions": "TftChangesChampion",
    "all/versions": "Versions",
    "all/texts": "Texts",
    "all/translations": "Translations",
    "all/pictures": "Pictures",
    "all/picture-kinds": "PictureKinds",
    "all/text-changes": "TextChanges",
    "all/changes": "Changes",
    "all/changes-index": "ChangesIndexEntry",
    "all/changes-history": "ChangesHistoryEntry",
    "all/changes-words": "ChangesWords",
}
# Files that are a list of these.
LISTS = {"tft/changes-champions": "TftChangesChampions", "all/changes-index": "ChangesIndex",
         "all/changes-history": "ChangesHistory"}

# Files that are an object with a list of these for each key.
KEYED = {"tft/teamplanner": "TftTeamPlanner"}

# Names of types that parent and field do not give: LeagueChampion + stats is LeagueChampionStats.
NAMES = {
    "LeagueInterfacePictures.pictures": "LeagueInterfacePicture",
    "LeagueInterfaceScreens.screens": "LeagueInterfaceSummary",
    "LeagueInterfaceScreen.scenes": "LeagueInterfaceScene",
    "LeagueInterfaceScene.elements": "LeagueInterfaceElement",
    "LeagueInterfaceElement.slices": "LeagueInterfacePictureSlices",
    "LeagueChampion.abilities": "LeagueAbility",
    "LeagueChampion.attack": "LeagueAttack",
    "LeagueChampion.attacks": "LeagueAttackSlot",
    "LeagueAbilityShape.missiles": "LeagueAbilityMissile",
    "LeagueChampionsSummary.champions": "LeagueChampionSummary",
    "LeagueChampionSummary.stats": "LeagueChampionStats",
    "LeagueChampionSummary.attack": "LeagueAttack",
    "LeagueChampionSummary.strengths": "LeagueChampionStrengths",
    "LeagueChampionSummary.positions": "LeagueChampionPosition",
    "LeagueAbilityShape.levelUp": "LeagueAbilityLevelUp",
    "LeagueAbilityShape.modes": "LeagueAbilityMode",
    "LeagueChampionHistoryData.abilities": "LeagueAbilityHistory",
    "LeagueChampionHistoryData.stats": "LeagueChampionStats",
    "LeagueAbilityHistory.shapes": "LeagueAbilityHistory",
    "LeagueItemHistoryData.stats": "LeagueItemStats",
    "LeagueMapVersion.bounds": "LeagueMapBounds",
    "LeagueMapVersion.minimaps": "LeagueMinimap",
    "LeagueMapPlaces.places": "LeagueMapPlace",
    "LeagueSkinAssets.skins": "LeagueSkinOwn",
    "LeagueSkinOwn.voice": "LeagueSkinBank",
    "LeagueSkinOwn.sounds": "LeagueSkinBank",
    "LeagueSkinOwn.animations": "LeagueSkinAnimation",
    "LeagueSkinOwn.effects": "LeagueSkinEffects",
    "LeagueSkinOwn.borrowed": "LeagueSkinBorrowed",
    "LeagueUnit.variants": "LeagueUnitStats",
    "LeagueMapPlace.monsters": "LeagueCampMonster",
    "LeagueMapPlace.spawns": "LeagueMapSpawn",
    "LeagueMapAreas.areas": "LeagueMapGrid",
    "LeagueMapAreas.layers": "LeagueMapLayer",
    "LeagueMapAreas.overlays": "LeagueMapOverlay",
    "LeagueMapLayer.key": "LeagueMapLetter",
    "ValorantUuids.uuids": "ValorantUuid",
    "ValorantFile.passes": "ValorantPass",
    "ValorantPassChapter.levels": "ValorantPassLevel",
    "ValorantPassChapter.rewards": "ValorantPassReward",
    "ValorantPassLevel.reward": "ValorantPassReward",
    "RuneterraPower.asYours": "RuneterraText",
    "RuneterraCard.levelUp": "RuneterraText",
    "RuneterraChampion.starPowers": "RuneterraStarPower",
    "RuneterraChampion.constellation": "RuneterraConstellationNode",
    "RuneterraChampion.deck": "RuneterraDeckCard",
    "TwoXkoFile.avatar": "TwoXkoClothes",
    "LeagueCollectiblesFile.names": "LeagueCollectible",
    "TftCollectiblesFile.names": "TftCollectible",
    "TftLegend.species": "TftCollectibleGroup",
    "TftData.setData": "TftDataSet",
    "TftData.sets": "TftDataSetByNumber",
    "TftDataSet.champions": "TftDataChampion",
    "TftDataSet.traits": "TftDataTrait",
    "TftDataSetByNumber.champions": "TftDataChampion",
    "TftDataSetByNumber.traits": "TftDataTrait",
    "TftTeamPlannerUnit.traits": "TftTeamPlannerTrait",
    "TftSounds.voice": "TftVoiceLine",
    "TftSounds.effects": "TftSound",
    "TftSounds.music": "TftSound",
    "TftVoiceLine.recordings": "TftRecording",
    "TftSound.recordings": "TftRecording",
    "TwoXkoFrames.attacks": "TwoXkoAttack",
    "TwoXkoAttack.hits": "TwoXkoHit",
    "TwoXkoSounds.voice": "TwoXkoVoiceLine",
    "TwoXkoSounds.effects": "TwoXkoSound",
    "TwoXkoSounds.music": "TwoXkoSound",
    "TwoXkoVoiceLine.recordings": "TwoXkoRecording",
    "TwoXkoSound.recordings": "TwoXkoRecording",
    "RuneterraSounds.voice": "RuneterraVoiceLine",
    "RuneterraSounds.effects": "RuneterraSound",
    "RuneterraSounds.music": "RuneterraSound",
    "RuneterraSounds.skins": "RuneterraVoiceSkin",
    "RuneterraVoiceLine.recordings": "RuneterraRecording",
    "RuneterraSound.recordings": "RuneterraRecording",
    "LeagueModel.animations": "LeagueAnimation",
    "LeagueModels.characters": "LeagueModelCharacter",
    "ValorantSounds.voice": "ValorantVoiceLine",
    "ValorantVoiceLine.recordings": "ValorantRecording",
    "ValorantEffects.effects": "ValorantSound",
    "ValorantEffects.music": "ValorantSound",
    "ValorantSound.recordings": "ValorantRecording",
    "Versions.games": "VersionsGames",
    "Changes.files": "ChangesFileCounts",
    "ChangesIndexEntry.files": "ChangesFileCounts",
    "Changes.new": "ChangesNewGroup",
    "Changes.numbers": "ChangesNumbersGroup",
    "ChangesNewGroup.list": "ChangesNewThing",
    "ChangesNewGroup.removed": "ChangesNewThing",
    "ChangesNumbersGroup.entries": "ChangesEntry",
    "ChangesEntry.parts": "ChangesPart",
    "ChangesHistoryEntry.parts": "ChangesPart",
    "ChangesPart.changes": "Change",
    "ChangesEntry.name": "ChangesName",
    "ChangesNewThing.name": "ChangesName",
    "Change.from[]": "ChangesListedThing",
    "Change.to[]": "ChangesListedThing",
    "LeagueFileChanges.patches": "LeagueFileChange",
    "GameVersions.versions": "GameVersionDate",
}
for _parent in ("ChangesEntry.about", "ChangesPart.name", "ChangesPart.about", "ChangesNewThing.about",
                "ChangesListedThing.name", "Change.from", "Change.to", "TftChangesChampion.name"):
    NAMES[_parent] = "ChangesText"
for _parent in ("League{}.formulas", "League{}Mode.formulas"):
    for _kind in ("Ability", "AbilityShape", "Item", "Rune", "Augment"):
        NAMES[_parent.format(_kind)] = "LeagueFormula"
for _parent in ("StarPower", "ConstellationNode", "ChampionLevel", "Rune", "EncounterBattle"):
    NAMES[f"Runeterra{_parent}.items"] = "RuneterraItemOnCard"
for _kind in ("Legend", "Arena", "Boom", "Portal", "Emote", "Icon"):
    NAMES[f"Tft{_kind}.group"], NAMES[f"Tft{_kind}.tags"] = "TftCollectibleGroup", "TftCollectibleTag"
for _button in ("Primary", "Secondary"):
    NAMES[f"ValorantWeaponStats{_button}.damage"] = "ValorantWeaponDamage"
    NAMES[f"ValorantWeaponStats{_button}.spread"] = "ValorantWeaponSpread"
NAMES["ValorantWeaponHistoryData.stats"] = "ValorantWeaponStats"
NAMES["ValorantAgentHistoryDataAbility.numbers"] = "ValorantAgentAbilityNumber"
NAMES["ValorantChangesVersion.rules"] = "ValorantRuleChange"
for _parent in ("WeaponHistoryVersion", "AgentHistoryVersion", "ChangedThing"):
    NAMES[f"Valorant{_parent}.changes"] = "ValorantNumberChange"
for _side in ("from", "to"):
    NAMES[f"ValorantNumberChange.{_side}"] = "ValorantWeaponDamage"
for _kind in ("agents", "weapons"):
    NAMES[f"ValorantChangesVersion.{_kind}"] = "ValorantChangedThing"
for _game in KINDS:
    NAMES[f"VersionsGames.{_game}"] = "GameVersions"
    for _kind in KINDS[_game].split():
        NAMES[f"Translations.{_kind}"] = "Translation"
NAMES["Translation.ability"] = NAMES["Translation.abilities"] = "TranslationAbility"
NAMES["PictureKinds.pictures"], NAMES["Pictures.pictures"] = "PictureKind", "Picture"
NAMES["GameVersions.latest"] = NAMES["GameVersions.pbe"] = "GameVersion"
NAMES["LeagueSkinsFile.words"], NAMES["LeagueChampion.words"] = "LeagueSkinWord", "LeagueWord"

# Objects whose keys are names, ids or languages, and with {} at the end those in such an object.
MAPS = {"LeagueInterfaceFile.texts", "LeagueInterfaceElement.states",
        "values", "formulas", "modes", "roundIcons", "recordings", "ValorantVoiceLine.text",
        "RuneterraVoiceLine.text", "RuneterraSoundNames.names", "RuneterraSoundNames.names{}", "RuneterraVoiceSkin.name",
        "ValorantSoundsIndex.commands", "Texts.entries", "ChangesWords.names", "ChangesWords.texts",
        "TextChanges.added", "TextChanges.changed", "TextChanges.removed", "ChangesIndexEntry.changed",
        "ChangesIndexEntry.new", "Translation.names",
        "TranslationAbility.names", "LeagueMapsFile.monsters", "LeagueMap.layers", "LeagueMapPlaces.places",
        "LeagueUnitsFile.maps", "LeagueUnit.variants",
        "LeagueMapAreas.areas", "LeagueMapAreas.layers", "LeagueMapAreas.overlays", "LeagueMapLayer.key",
        "ValorantUuids.uuids", "TftData.sets", "TftDataItem.effects", "TftDataTraitEffect.variables"}

# Types without a table of their own that have the fields of another one.
LIKE = {
    "LeagueChampionSummary": "LeagueChampion", "LeagueAbilityShape": "LeagueAbility", "LeagueAbilityMode": "LeagueAbility",
    "LeagueAbilityHistory": "LeagueAbility", "LeagueChampionHistoryData": "LeagueChampion",
    "LeagueAbilityHistoryMissile": "LeagueAbilityMissile", "LeagueChampionHistoryDataAttack": "LeagueAttack",
    "LeagueItemMode": "LeagueItem", "LeagueItemHistoryData": "LeagueItem",
    "LeagueRuneMode": "LeagueRune", "LeagueRuneHistoryData": "LeagueRune",
    "LeagueAugmentMode": "LeagueAugment", "LeagueAugmentHistoryData": "LeagueAugment",
    "RuneterraItem": "RuneterraRelic", "RuneterraText": "RuneterraCard",
    "ChangesText": "ChangesName", "ChangesListedThing": "ChangesNewThing",
    "ChangesEntry": "ChangesNewThing",
    "TwoXkoSound": "TwoXkoVoiceLine",
    "RuneterraVoiceLine": "RuneterraVoiceLineMore", "RuneterraSound": "RuneterraVoiceLine", "RuneterraSounds": "RuneterraSoundsIndexList",
    "TftSound": "TftVoiceLine", "TftSounds": "TftSoundsIndexList",
    "TftDataSetByNumber": "TftDataSet",
    "ValorantSounds": "ValorantSoundsIndexList", "ValorantEffects": "ValorantEffectsIndexList",
    "ValorantAgentHistory": "ValorantWeaponHistory", "ValorantChanges": "ValorantWeaponHistory",
    "ValorantAgentHistoryVersion": "ValorantWeaponHistoryVersion", "ValorantChangesVersion": "ValorantWeaponHistoryVersion",
    "ValorantAgentHistoryDataAbility": "ValorantAgentAbility", "ValorantWeaponHistoryData": "ValorantWeapon",
}
for _kind in ("Taunt", "Sticker", "Card", "Clothes", "Emote", "Finisher", "Stage"):
    LIKE["TwoXko" + _kind] = "TwoXkoTitle"
for _kind in ("Board", "Cardback", "Emote", "Icon"):
    LIKE["Runeterra" + _kind] = "RuneterraGuardian"
for _kind in ("Arena", "Boom", "Portal", "Emote", "Icon"):
    LIKE["Tft" + _kind] = "TftLegend"
for _kind in ("Item", "Rune", "Augment"):
    LIKE[f"League{_kind}History"] = "LeagueChampionHistory"
for _kind in ("Champion", "Item", "Rune"):
    LIKE[f"League{_kind}HistoryVersion"] = "LeagueAugmentHistoryVersion"

# Pages whose files have the fields that another page explains once for all.
SAME_FIELDS = {"games/valorant-seasons.md": "games/valorant-agents.md"}

# Words that another field explains.
SAME_WORDS = {"TwoXkoName.tier": "TwoXkoSkin.rarity", "LeagueSkinBorrowed.parts": "LeagueSkin.own"}

# Lists of words that can grow with any patch, although the page names all there are today.
# Lists that already have a word the page does not name are found by themselves.
OPEN = {"LeagueInterfaceElement.kind", "LeagueInterfaceElement.state", "LeagueInterfaceSummary.mode",
        "LeagueInterfacePicture.mode", "playedIn", "modes", "TftVoiceLine.moment", "ValorantVoiceLine.moment",
        "RuneterraVoiceLine.moment", "RuneterraSounds.kind", "RuneterraSoundsIndexList.kind",
        "LeagueSkin.own", "LeagueSkinOwn.own", "LeagueSkinBorrowed.parts"} | {
    f"Tft{kind}.rarity" for kind in ("Legend", "Arena", "Boom", "Portal", "Emote", "Icon")}

# Numbers that count or name something. The others can get a fraction with any patch,
# even when they have none today.
INTEGERS = set("""id ids tree price priceTotal from to ranks charges levels level set cost copies units upTo
    maxLevel rerollPrice experience experiencePrice experienceBought experiencePerRound sellsFor stage
    number bars attack health star node leadsTo amount count difficulty format changed new added moved
    removed gone version order wins xp team pit valorant_points kingdom_credits
    fps startup recovery onBlock onHit hitStun blockStun""".split())


# Objects with a mistake of ours. The types do not learn from them, and the check still names them.
MISTAKES = {
    "LeagueItemStats": lambda one: "PercentPhysicalVampMod" in one,  # Sanguine Blade, 11.8 to 11.12
    "ChangesListedThing": lambda one: not one["name"],               # recipes in 8.16, 12.21 and 12.22
}


# --- addresses --------------------------------------------------------------

def singular(word):
    word = word[:1].upper() + word[1:]
    if word.endswith("ies"):
        return word[:-3] + "y"
    return word[:-1] if word.endswith("s") else word


def kind_of(url):
    """The schema of a file, such as lol/items."""
    if not re.match("https?:", url):
        url = RAW + "latest/" + url
    language = r"[a-z]{2}_[a-z]{2}"
    for pattern, kind in (
            (rf"{RAW}[^/]+/cdragon/texts/changes/\w+/{language}\.json", "all/text-changes"),
            (rf"{RAW}[^/]+/cdragon/texts/\w+/{language}\.json", "all/texts"),
            (rf"(?:{RAW}|{STATIC}\w+/)[^/]+/cdragon/translations/\w+\.json", "all/translations"),
            (rf"{RAW}latest/cdragon/history/(\w+?)s/{language}/\w+\.json", r"lol/history-\1"),
            (rf"{RAW}[^/]+/cdragon/tft/rules\.json", "tft/rules"),
            (rf"{RAW}[^/]+/cdragon/tft/teamplanner\.json", "tft/teamplanner"),
            (rf"(?:{RAW}|{STATIC}tft/)[^/]+/cdragon/tft/{language}\.json", "tft/data"),
            (rf"{RAW}[^/]+/cdragon/tft/(\w+)/{language}\.json", r"tft/\1"),
            (rf"{RAW}[^/]+/cdragon/champions/summary/{language}\.json", "lol/summary"),
            (rf"{RAW}[^/]+/cdragon/champions/{language}/\w+\.json", "lol/champion"),
            (rf"{RAW}[^/]+/cdragon/models/characters\.json", "lol/models"),
            (rf"{RAW}[^/]+/cdragon/models/maps\.json", "lol/maps-3d"),
            (rf"{RAW}[^/]+/cdragon/maps/places\.json", "lol/map-places"),
            (rf"{RAW}[^/]+/cdragon/interface/pictures\.json", "lol/interface-pictures"),
            (rf"{RAW}[^/]+/cdragon/interface/screens\.json", "lol/interface-screens"),
            (rf"{RAW}[^/]+/cdragon/interface/screens/[\w/-]+\.json", "lol/interface-screen"),
            (rf"{RAW}[^/]+/cdragon/interface/changes\.json", "lol/interface-changes"),
            (rf"{RAW}[^/]+/cdragon/maps/areas\.json", "lol/map-areas"),
            (rf"{RAW}[^/]+/cdragon/skin-assets/\w+\.json", "lol/skin-assets"),
            (rf"{RAW}[^/]+/cdragon/models/(?:\d+|\w+/\d+)\.json(?:\?form=\w+)?", "lol/model"),
            (rf"{RAW}[^/]+/cdragon/(\w+)/{language}\.json", r"lol/\1"),
            (rf"{STATIC}versions\.json", "all/versions"),
            (rf"{STATIC}tft/[^/]+/cdragon/rules\.json", "tft/rules"),
            (rf"{STATIC}(tft|2xko|val|lor)/[^/]+/cdragon/models/models\.json", r"\1/models"),
            (rf"{STATIC}(2xko|val)/[^/]+/cdragon/models/maps\.json", r"\1/maps-3d"),
            (rf"{STATIC}val/[^/]+/cdragon/uuids\.json", "val/uuids"),
            (rf"{STATIC}val/[^/]+/cdragon/rules\.json", "val/rules"),
            (rf"{STATIC}val/latest/cdragon/history/(weapon|agent)s/{language}/\w+\.json", r"val/history-\1"),
            (rf"{STATIC}val/latest/cdragon/history/changes/{language}\.json", "val/history-changes"),
            (rf"{STATIC}(\w+)/[^/]+/cdragon/(\w+)/{language}\.json", r"\1/\2"),
            (rf"{STATIC}2xko/[^/]+/cdragon/frames/\w+\.json", "2xko/frames"),
            (rf"{STATIC}(tft|2xko|val|lor)/[^/]+/cdragon/sounds/index\.json", r"\1/sounds-index"),
            (rf"{STATIC}lor/[^/]+/cdragon/sounds/names\.json", "lor/sounds-names"),
            (rf"{STATIC}val/[^/]+/cdragon/sounds/effects\.json", "val/effects-index"),
            (rf"{STATIC}val/[^/]+/cdragon/sounds/effects_\w+\.json", "val/effects"),
            (rf"{STATIC}(tft|2xko|val|lor)/[^/]+/cdragon/sounds/\w+\.json", r"\1/sounds"),
            (rf"{ZIPS}\w+/[^/]+/pictures\.json", "all/picture-kinds"),
            (rf"{ZIPS}\w+/[^/]+/pictures/[\w-]+\.json", "all/pictures"),
            (rf"{CHANGES}lol/files/.+", "lol/changes-file"),
            (rf"{CHANGES}tft/champions\.json", "tft/changes-champions"),
            (rf"{CHANGES}\w+/index\.json", "all/changes-index"),
            (rf"{CHANGES}\w+/history/\w+/.+\.json", "all/changes-history"),
            (rf"{CHANGES}\w+/words/[^/]+/{language}\.json", "all/changes-words"),
            (rf"{CHANGES}\w+/[\w.]+\.json", "all/changes")):
        found = re.fullmatch(pattern, url)
        if found:
            kind = found.expand(kind)
            game, _, name = kind.partition("/")
            return kind if kind in OTHERS or name in KINDS.get(game, "").split() else None
    return None


def root_type(kind):
    game, name = kind.split("/")
    return OTHERS.get(kind) or PREFIX[game] + name[:1].upper() + name[1:] + "File"


def spread(entries, count):
    """The first, the last and some between, evenly."""
    entries = list(entries)
    if len(entries) <= count:
        return entries
    return [entries[round(i * (len(entries) - 1) / (count - 1))] for i in range(count)]


class Live:
    """The live files, at most two requests at once."""

    def __init__(self, folder):
        self.folder = folder and pathlib.Path(folder)
        self.missing = []

    def body(self, url):
        kept = self.folder and self.folder / (url.split("://")[1].replace("/", "~") + ".gz")
        if kept and kept.exists():
            return gzip.decompress(kept.read_bytes())
        status, body = check.request(url)
        if status == 404:
            self.missing.append(url)
            return None
        if status != 200:
            sys.exit(f"{url}: {status}")
        if kept:
            kept.parent.mkdir(parents=True, exist_ok=True)
            kept.write_bytes(gzip.compress(body, 5))
        return body

    def bodies(self, urls):
        with ThreadPoolExecutor(2) as pool:
            for url, body in zip(urls, pool.map(self.body, urls)):
                if body is not None:
                    yield url, body

    def json(self, url):
        body = self.body(url)
        return body and json.loads(body)


def translations(live, game, base):
    """The files with the names in all languages, one for each kind of thing: the server lists them."""
    folder = "latest/cdragon/translations/"
    listing = f"{RAW}json/{folder}" if game == "lol" else f"{STATIC}json/{game}/{folder}"
    return [f"{base}{folder}{one['name']}" for one in live.json(listing)]


def addresses(live, count):
    """The files to look at: several versions of each game, two languages, every kind."""
    games = live.json(STATIC + "versions.json")["games"]
    urls = [STATIC + "versions.json"]
    urls += [f"{RAW}{version}/cdragon/champions/summary/{language}.json"
             for version in ("latest", "pbe") for language in LANGUAGES["lol"]]

    def number(version):
        return [int(part) for part in version.split(".")]

    # What players collect is there for more patches than the rest, and the oldest lack the most.
    urls += [f"{RAW}{version}/cdragon/{kind}/en_us.json" for version in ("7.2", "7.24", "8.12", "9.24")
             for kind in KINDS["lol"].split()[6:] if kind != "interface"]
    since = {"lol": [11, 1], "tft": [18, 7], "val": [1, 7], "2xko": [0], "lor": [1, 11, 18]}
    for game, kinds in KINDS.items():
        base = RAW if game == "lol" else f"{STATIC}{game}/"
        versions = [one["version"] for one in games[game]["versions"]
                    if number(one["version"]) >= since[game]]
        test = games[game]["pbe"]
        picked = [v for v in spread(versions, count) if not test or v != test["version"]]
        for version in picked + ["pbe"] * bool(test):
            if game == "val":
                urls.append(f"{base}{version}/cdragon/rules.json")
            for language in LANGUAGES[game]:
                urls += [f"{base}{version}/cdragon/{kind}/{language}.json" for kind in kinds.split()
                         if kind != "interface" or version == "pbe" or number(version) >= [12, 12]]
        urls += [f"{base}latest/cdragon/names/{language}.json" for language in ("de_de", "zh_cn")]
        urls += translations(live, game, base)

        index = live.json(f"{CHANGES}{game}/index.json")
        urls.append(f"{CHANGES}{game}/index.json")
        patches = [f"{CHANGES}{game}/{one['patch']}.json" for one in spread(index, 2 * count)]
        urls += patches
        histories = {}
        for _, body in live.bodies(patches):
            for group in json.loads(body)["numbers"]:
                for entry in spread(group["entries"], 2):
                    key = str(entry.get("key", entry.get("id"))).lower()
                    histories.setdefault(group["kind"], {})[key] = None
        for kind, keys in histories.items():
            urls += [f"{CHANGES}{game}/history/{kind}/{urllib.parse.quote(key)}.json"
                     for key in spread(keys, 4)]

        # The other languages of the changes: not every game and not every patch has them.
        for one in spread(index, 2 * count):
            languages = live.json(f"{CHANGES}{game}/words/{one['patch']}/languages.json")
            urls += [f"{CHANGES}{game}/words/{one['patch']}/{language}.json"
                     for language in spread(languages or [], 2)]

    for version in ["pbe"] + [v["version"] for v in games["tft"]["versions"]
                              if number(v["version"]) >= [18, 7]]:
        urls.append(f"{STATIC}tft/{version}/cdragon/rules.json")
    # The sets before 18 are among the files of League's patches.
    with_sets = [v["version"] for v in games["lol"]["versions"]
                 if [10, 19] <= number(v["version"]) <= [16, 16]]
    for version in spread(with_sets, 2 * count):
        urls.append(f"{RAW}{version}/cdragon/tft/rules.json")
        urls += [f"{RAW}{version}/cdragon/tft/{kind}/{language}.json"
                 for kind in "champions traits items augments names sets".split() for language in LANGUAGES["tft"]]
    # The big file is as old as 9.13. Before 13.13 it lacks so much that the types would only be question marks.
    with_tft = [v["version"] for v in games["lol"]["versions"] if [13, 13] <= number(v["version"])]
    urls += [f"{RAW}{version}/cdragon/tft/en_us.json" for version in spread(with_tft, 2 * count)]
    for version in ("latest", "pbe"):
        urls += [f"{RAW}{version}/cdragon/tft/{name}.json" for name in ("en_us", "zh_cn", "teamplanner")]
    urls.append(f"{STATIC}tft/18.7/cdragon/tft/en_us.json")
    urls += [f"{STATIC}{version}/cdragon/models/models.json" for version in ("tft/latest", "tft/pbe", "2xko/latest", "val/latest", "lor/latest")]
    urls += [f"{STATIC}{game}/latest/cdragon/models/maps.json" for game in ("val", "2xko")]
    urls += [f"{RAW}{version}/cdragon/models/{name}" for version in ("latest", "9.7", "12.8")
             for name in ("characters.json", "103015.json", "99007.json", "99007.json?form=fire", "sru_baron/0.json")]
    urls += [f"{RAW}{version}/cdragon/models/maps.json" for version in ("latest", "pbe")]
    for version in ("latest", "pbe"):
        folder = f"{RAW}{version}/cdragon/interface/"
        urls += [folder + name for name in ("pictures.json", "screens.json", "changes.json")]
        index = version == "latest" and live.json(folder + "screens.json")
        if index:
            urls += [folder + "screens/" + screen["id"] + ".json" for screen in index["screens"]]
    # Positions are there since 9.7, areas since 10.9, camps since 15.1, and only 15.x has a camp with two places.
    urls += [f"{RAW}{version}/cdragon/maps/{name}.json" for version in ("latest", "pbe", "15.10", "10.9", "9.7", "8.16")
             for name in ("en_us", "places", "areas")]
    # Before 9.7 the game says nothing about animations and effects. Only Aphelios has icons.
    urls += [f"{RAW}{version}/cdragon/skin-assets/{champion}.json" for version in ("latest", "pbe", "10.1", "9.6")
             for champion in ("ahri", "aphelios", "kaisa", "lux")]
    val = f"{STATIC}val/latest/cdragon/"
    urls.append(val + "uuids.json")
    changes = val + "history/changes/en_us.json"
    if live.json(changes) is not None:
        urls.append(changes)
        for kind in ("weapons", "agents"):
            entries = live.json(f"{val}{kind}/en_us.json")[kind]
            urls += [f"{val}history/{kind}/en_us/{one['id']}.json" for one in spread(entries, 8)]
    # What there is to hear differs more between the lists than between versions. 1.0.1 has none.
    for version in ("latest", "0.5.1"):
        urls += [f"{STATIC}2xko/{version}/cdragon/sounds/{name}.json"
                 for name in ("index", "ahri", "blitzcrank", "announcer", "music", "others")]
    urls += [f"{STATIC}2xko/{version}/cdragon/frames/{name}.json" for version in ("latest", "0.6.5") for name in ("ahri", "ekko", "yasuo")]
    # Recordings have a length since 6.11.43. Before, they are .wem files.
    for version in ("latest", "2.10.20", "1.15.79"):
        folder = f"{STATIC}lor/{version}/cdragon/sounds/"
        lists = live.json(folder + "index.json")
        kinds = {}
        for one in lists["lists"] if lists else []:
            kinds.setdefault((one["kind"], *one), []).append(one["id"])
        urls += [folder + "index.json", folder + "names.json"]
        urls += [f"{folder}{name}.json" for ids in kinds.values() for name in spread(ids, 2)]
    for version in ("latest", "10.09.00.3470802", "07.06.00.983570"):
        urls += [f"{STATIC}val/{version}/cdragon/sounds/{name}.json"
                 for name in ("index", "breach", "vampire", "announcer", "map_juliett", "protocol", "training", "others")]
        lists = live.json(f"{STATIC}val/{version}/cdragon/sounds/effects.json")
        kinds = {}
        for one in lists["lists"] if lists else []:
            kinds.setdefault(one["kind"], []).append(one["id"])
        urls.append(f"{STATIC}val/{version}/cdragon/sounds/effects.json")
        urls += [f"{STATIC}val/{version}/cdragon/sounds/{name}.json" for ids in kinds.values() for name in spread(ids, 2)]
    for version in ("19.2", "18.7", "pbe"):
        lists = live.json(f"{STATIC}tft/{version}/cdragon/sounds/index.json")
        kinds = {}
        for one in lists["lists"] if lists else []:
            kinds.setdefault((one["kind"], *one), []).append(one["id"])
        urls.append(f"{STATIC}tft/{version}/cdragon/sounds/index.json")
        urls += [f"{STATIC}tft/{version}/cdragon/sounds/{name}.json"
                 for ids in kinds.values() for name in spread(ids, 2)]
    for game in KINDS:
        urls.append(f"{ZIPS}{game}/latest/pictures.json")
        # explore answers only a few of these at once
        urls += [f"{ZIPS}{game}/latest/pictures/{one['kind']}.json"
                 for one in spread(live.json(urls[-1])["pictures"], 6)]
    urls += [f"{ZIPS}lol/latest/pictures/{kind}.json" for kind in ("ability-icons", "chromas")]
    urls.append(CHANGES + "tft/champions.json")
    for path in ("game/data/characters/ahri/ahri.bin",
                 "game/assets/characters/brand/skins/base/particles/"
                 "brand_base_cape_nebula.brand_vfx_vu.png"):
        urls.append(CHANGES + "lol/files/" + path)

    names = {}
    for one in live.json(RAW + "latest/cdragon/names/en_us.json")["names"]:
        if one["kind"] != "ability":
            names.setdefault(one["kind"], []).append(one["key"])
    for kind, keys in names.items():
        for language in LANGUAGES["lol"]:
            urls += [f"{RAW}latest/cdragon/history/{kind}s/{language}/{key}.json"
                     for key in spread(keys, 8)]
    for alias in spread(names["champion"], 4) + ["jade_ahri"]:
        urls.append(f"{RAW}latest/cdragon/champions/en_us/{alias}.json")
    for table in ("lol", "tft"):
        for version in ("latest", "pbe", "15.2", "14.15"):
            urls.append(f"{RAW}{version}/cdragon/texts/changes/{table}/en_us.json")
    urls.append(f"{RAW}latest/cdragon/texts/lol/en_us.json")
    return list(dict.fromkeys(urls))


# --- what the live files hold -----------------------------------------------

class Shape:
    """Everything seen at one place."""

    def __init__(self):
        self.count = 0
        self.scalars = set()
        self.words = set()       # None when there are too many to be a list
        self.grows = False       # the page did not name all of them once
        self.arrays = {}         # what the entries are -> Shape of an entry
        self.objects = {}        # names of types
        self.map = None          # Shape of the values, when the keys are names or ids


    def merge(self, other):
        self.count += other.count
        self.scalars |= other.scalars
        both = None if self.words is None or other.words is None else self.words | other.words
        self.words = None if both is None or len(both) > 40 else both
        self.grows |= other.grows
        self.objects.update(other.objects)
        for what, inner in other.arrays.items():
            self.arrays.setdefault(what, Shape()).merge(inner)
        if other.map:
            self.map = self.map or Shape()
            self.map.merge(other.map)


def scalar(value):
    if value is None:
        return "null"
    if isinstance(value, bool):
        return "boolean"
    if isinstance(value, int):
        return "integer"
    return "number" if isinstance(value, float) else "string"


class Model:
    def __init__(self):
        self.types = {}          # name -> {field: Shape}
        self.counts = {}         # name -> how many objects
        self.parents = {}        # name -> (type, field) that has it, see find_parents

    def name(self, parent, field, in_list, many):
        for key in (f"{parent}.{field}[]",) if in_list else ():
            if key in NAMES:
                return NAMES[key]
        if f"{parent}.{field}" in NAMES:
            return NAMES[f"{parent}.{field}"]
        game = next((p for p in PREFIX.values() if parent.startswith(p)), "")
        if parent.endswith("File") and game:
            return NAMES.get(f"{game}File.{field}", game + singular(field))
        if parent.endswith("History") and field == "versions":
            return parent + "Version"
        parent = re.sub("HistoryVersion$", "History", parent)
        return parent + (singular(field) if many else field[:1].upper() + field[1:])

    def learn_object(self, name, value):
        if name in MISTAKES and MISTAKES[name](value):
            return
        fields = self.types.setdefault(name, {})
        self.counts[name] = self.counts.get(name, 0) + 1
        for field, inner in value.items():
            shape = fields.get(field)
            if shape is None:
                shape = fields[field] = Shape()
            self.learn(shape, inner, name, field)

    def learn(self, shape, value, parent, field, in_list=False, many=False):
        shape.count += 1
        if isinstance(value, dict):
            if not in_list and (field in MAPS and not many or parent + "." + field + "{}" * many in MAPS):
                shape.map = shape.map or Shape()
                for inner in value.values():
                    self.learn(shape.map, inner, parent, field, many=True)
                return
            name = self.name(parent, field, in_list, in_list or many)
            shape.objects[name] = None
            self.learn_object(name, value)
        elif isinstance(value, list):
            for inner in value:
                what = ("array" if isinstance(inner, list) else "object" if isinstance(inner, dict)
                        else "string" if isinstance(inner, str) else "number")
                entry = shape.arrays.get(what)
                if entry is None:
                    entry = shape.arrays[what] = Shape()
                self.learn(entry, inner, parent, field, in_list=True)
            if not value:
                shape.arrays.setdefault("nothing", Shape())
        else:
            kind = scalar(value)
            shape.scalars.add(kind)
            if kind == "string" and shape.words is not None:
                shape.words.add(value)
                if len(shape.words) > 40:
                    shape.words = None

    def merge(self, other):
        """Add what another process learned."""
        for name, fields in other.types.items():
            self.counts[name] = self.counts.get(name, 0) + other.counts[name]
            mine = self.types.setdefault(name, {})
            for field, shape in fields.items():
                mine.setdefault(field, Shape()).merge(shape)

    def find_parents(self):
        """The first place of each type, whatever was read first."""
        self.parents = {}
        wanted = list(dict.fromkeys(root_type(kind) for kind in all_kinds()))
        for name in wanted:
            for field, shape in sorted(self.types.get(name, {}).items()):
                for inner in (shape, shape.map, *shape.arrays.values()):
                    for one in inner.objects if inner else ():
                        if one not in wanted:
                            self.parents[one] = (name, field)
                            wanted.append(one)

    def learn_file(self, kind, value):
        root = root_type(kind)
        if kind in KEYED:
            value = [one for entries in value.values() for one in entries]
        for one in value if isinstance(value, list) else [value]:
            self.learn_object(root, one)

    def at(self, kind, place):
        """The type at a place such as champions[].stats, for a table of a page."""
        steps = re.findall(r"[^.\[\]{}]+|\[\]|\{\}", place)
        if steps[:1] == ["[]"]:  # the file is a list, and the root type is one entry of it
            steps = steps[1:]
        if kind in KEYED:  # the same behind any of its keys
            steps = steps[2:]
        name, shape = root_type(kind), None
        for step in steps:
            if step == "[]":
                shape = shape.arrays.get("object") or Shape()
            elif step == "{}":
                # The keys of `games` are known, all other maps have a shape for their values.
                shape = shape.map or self.types[next(iter(shape.objects))]["lol"]
            else:
                shape = self.types[name][step]
            name = next(iter(shape.objects), None)
        return name


# --- what the pages say -----------------------------------------------------

def cells(row):
    return [cell.strip() for cell in re.split(r"(?<!\\)\|", row)[1:-1]]


def words_in(text):
    """The words of a list such as `a`, `b` or `c`. Nothing when it ends with …, and no names of linked lists."""
    if re.search(r"[`)]…", text):
        return []
    text = re.sub(r"\bin \[`[^`]+`\]\([^)]*\)", "", text)
    return [word for word in dict.fromkeys(re.findall(r"`([^`]+)`", text)) if word not in ("null", "true", "false")]


def comment(text):
    """A cell of a table as plain text, without pointers to other places of the page."""
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text).replace("**", "").replace("\\|", "|")
    text = re.sub(r"(^|[.:,]) ?(as shown |of them |)see (below|above|the next table|the table after it)"
                  r"(, as for the next ones)?(?=[.:]|$)", "", text, flags=re.I)
    text = re.sub(r"^(Its text|below|above)$", "", text.strip())
    return re.sub(r"^[.,: ]+", "", text).strip()


class Pages:
    def __init__(self, model):
        self.tables = {}     # type -> {field: row}, a row is (meaning, words of the type column)
        self.common = {}     # page -> {field: meaning}
        self.where = {}      # type -> (page, heading, what the table calls it)
        self.files = {}      # kind -> [(page, what it holds)]
        self.model = model
        for page in check.pages():
            if "zh-CN" not in page.parts:
                self.read(page.relative_to(check.ROOT).as_posix(), page.read_text())

    def read(self, page, text):
        heading, place = "", None
        for part in re.findall(r"^#+ .+|^<!-- check .+? -->|^(?:\|.*\n)+", check.without_code(text), re.M):
            if part[0] == "#":
                heading, place = part.lstrip("# "), None
            elif part[0] == "<":
                place = part.split()[2:4]
            else:
                rows = [cells(row) for row in part.strip().split("\n")]
                self.table(page, heading, place, rows[0], rows[2:])
                place = None

    def table(self, page, heading, place, head, rows):
        typed = head[1] == "Type"
        if place:
            kind = kind_of(place[0])
            name = kind and self.model.at(kind, place[1])
            if name:
                called = re.match(r"Field of (an? .+)", head[0])
                self.where.setdefault(name, (page, heading, called and called[1].capitalize()))
                fields = self.tables.setdefault(name, {})
                for row in rows:
                    types = {word.strip() for word in row[1].split(",")} if typed else set()
                    for field in re.findall(r"`([^`]+)`", row[0]):
                        fields.setdefault(field, (row[-1], types))
        elif head[:2] == ["File", "Field"]:
            game = self.game(page)
            for row in rows:
                for kind in re.findall(r"`([^`]+)`", row[0]):
                    name = self.model.at(f"{game}/{kind}", f"{kind}[]")
                    self.where.setdefault(name, (page, heading, None))
                    for field in re.findall(r"`([^`]+)`", row[1]):
                        self.tables.setdefault(name, {})[field] = (row[-1], set())
        elif head[0].startswith("File"):
            holds = 1 if head[-1].startswith("Since") else -1
            for row in rows:
                for file in re.findall(r"`([^`]+)`", row[0]):
                    kind = self.kind_of_row(page, file)
                    if kind:
                        self.files.setdefault(kind, []).append((page, row[holds]))
        elif head[0] == "Field" and not typed:
            for row in rows:
                for field in re.findall(r"`([^`]+)`", row[0]):
                    self.common.setdefault(page, {}).setdefault(field, row[-1])

    def game(self, page):
        return {"games/tft-numbers.md": "tft", "games/tft-collectibles.md": "tft", "games/valorant-agents.md": "val",
                "games/valorant-match-data.md": "val", "games/valorant-seasons.md": "val",
                "games/valorant-numbers.md": "val",
                "games/2xko-fighters.md": "2xko", "games/runeterra-cards.md": "lor",
                "games/runeterra-collectibles.md": "lor"}.get(page, "lol")

    def kind_of_row(self, page, file):
        file = file.replace("{language}", "en_us").replace("{alias}", "ahri").replace("{id}", "1")
        game = self.game(page)
        if file in KINDS[game].split() and page.startswith("games/"):
            return f"{game}/{file}"
        file = file.removeprefix("latest/")
        base = f"{STATIC}{game}/latest/" if page.startswith("games/") else RAW + "latest/"
        if page == "league/changes.md":
            base = CHANGES if "/" in file and not file.startswith("history") else CHANGES + "lol/"
        return kind_of(base + file)

    def page_of(self, name):
        kind = next((kind for kind in all_kinds() if root_type(kind) == name), None)
        if kind and name not in self.where and self.held(kind):
            return self.held(kind)
        while name:
            for one in (name, LIKE.get(name)):
                if one in self.where:
                    return self.where[one]
            name = self.model.parents.get(name, (None,))[0]
        return None

    def row(self, name, field):
        """What the page says about a field: its meaning and the words of the type column."""
        for one in (name, LIKE.get(name)):
            row = self.tables.get(one, {}).get(field)
            if row and one == name:
                return row
            if row:
                return row[0], row[1] - {"optional"}
        return "", set()

    def inline(self, name, field):
        """What stands in brackets behind a field in the row of the object it is in."""
        parent = self.model.parents.get(name)
        found = parent and re.search(rf"`{field}` \(([^)]*)\)", self.row(*parent)[0])
        return found[1] if found else ""

    def meaning(self, name, field):
        page = self.page_of(name)
        parent = self.model.parents.get(name)
        above = self.meaning(*parent) if parent and name not in self.where else ""
        for text in (self.row(name, field)[0], self.inline(name, field),
                     self.common.get(page and page[0], {}).get(field, ""),
                     self.common.get(SAME_FIELDS.get(page and page[0]), {}).get(field, ""),
                     above if f"`{field}`" in above else ""):
            if comment(text):
                return comment(text)
        return self.meaning(LIKE[name], field) if name in LIKE else ""

    def held(self, kind):
        """The page of a file and what it holds, best from the page that explains its fields."""
        rows = self.files.get(kind)
        if not rows:
            return None
        # the list has the name of the file, but that of the collectibles has names, and that of the interface texts
        name = {"collectibles": "names", "interface": "texts"}.get(kind.split("/")[1], kind.split("/")[1])
        entry = self.model.at(kind, name + "[]") if kind not in OTHERS else None
        page = self.where.get(entry, (None,))[0]
        rows = [row for row in rows if row[0] == page] or [
            row for row in rows if not row[0].endswith("README.md")] or rows
        page, text = rows[0]
        text = re.sub(r"(: )?`\{ .+ \}`(: )?", "", text)
        return page, comment(text[:1].upper() + text[1:])

    def about(self, name):
        """The comment of a type: what the page calls it, or what the field that has it means."""
        if name in self.where:
            page, heading, called = self.where[name]
            address = f"{SITE}{page.removesuffix('.md')}#{check.slug(heading)}"
            return f"{called or comment(heading)}. See {address}"
        parent, field = self.model.parents.get(name, (None, None))
        return self.meaning(parent, field) if parent else ""


# --- the schemas ------------------------------------------------------------

class Schemas:
    def __init__(self, model, pages):
        self.model, self.pages = model, pages
        self.notes = []
        # VALORANT histories appear only once the numbers of all versions are available.
        self.roots = {root_type(kind): kind for kind in all_kinds()
                      if not kind.startswith("val/history-") or root_type(kind) in model.types}
        self.types = {name: self.object(name) for name in model.types}

    def object(self, name):
        fields = self.model.types[name]
        order = list({**self.pages.tables.get(LIKE.get(name), {}), **self.pages.tables.get(name, {})})
        first = name in self.pages.where and not LIKE.get(name) and "id" not in order
        names = sorted(fields, key=lambda f: order.index(f) if f in order else -1 if first else len(order))
        properties, required = {}, []
        for field in names:
            shape = fields[field]
            types = self.pages.tables.get(name, {}).get(field, ("", ()))[1]
            optional = "optional" in types
            always = shape.count == self.model.counts[name]
            if always and not optional:
                required.append(field)
            if types and not always and not optional:
                self.notes.append(f"{name}.{field} is not always there, the page does not say optional")
            meaning = self.meaning(name, field)
            if not meaning:
                self.notes.append(f"{name}.{field} has no comment")
            properties[field] = {**({"description": meaning} if meaning else {}),
                                 **self.schema(shape, name, field)}
        for field in self.pages.tables.get(name, {}):
            if field not in fields:
                self.notes.append(f"{name}.{field} is on the page and in no file")
        about = self.about(name)
        return {**({"description": about} if about else {}), "type": "object",
                "properties": properties, **({"required": required} if required else {})}

    def meaning(self, name, field):
        text = self.pages.meaning(name, field)
        kind = self.roots.get(name)
        if not text and kind and kind.endswith("/" + field) and self.pages.held(kind):
            text = self.pages.held(kind)[1]
        return text

    def about(self, name):
        kind = self.roots.get(name)
        if kind in self.pages.files and name not in self.pages.where:
            page, what = self.pages.held(kind)
            return f"{what}. See {SITE}{page.removesuffix('.md')}"
        return self.pages.about(name)

    def words(self, shape, name, field):
        """The list of words the page gives for a field. An `enum` when the files have no others,
        and `examples` when a patch can bring more."""
        live = shape.words
        grows = shape.grows or field in OPEN or f"{name}.{field}" in OPEN
        if not live and not grows:
            return {}
        key = SAME_WORDS.get(f"{name}.{field}", f"{name}.{field}")
        lists = [words_in(self.pages.row(*key.split("."))[0]), words_in(self.pages.inline(name, field))]
        page = self.pages.page_of(name)
        for other, rows in self.pages.tables.items():
            if field in rows and page and (self.pages.page_of(other) or " ")[0] == page[0]:
                lists.append(words_in(rows[field][0]))
        for words in lists:
            if len(words) < 2 or live and len(live & set(words)) <= len(words) / 2 and not live <= set(words):
                continue
            unknown = sorted((live or set()) - set(words))
            if unknown:
                self.notes.append(f"{name}.{field} has words that are not on the page: {', '.join(unknown[:8])}")
            return {"examples" if grows or unknown else "enum": words}
        return {}

    def schema(self, shape, name, field, inner=False):
        choices, simple = [], sorted(shape.scalars - {"null"})
        declared = self.pages.row(name, field)[1]
        if shape.scalars == {"null"} and not (shape.arrays or shape.objects or shape.map):
            simple = sorted(declared & {"string", "number", "boolean"})  # nothing but null so far
            choices = [{"type": "array", "items": {"type": kind[:-2]}} for kind in ("string[]", "number[]") if kind in declared]
        if "number" in simple:
            simple = [kind for kind in simple if kind != "integer"]
        for kind in simple:
            if kind == "integer" and field not in INTEGERS:
                kind = "number"
            choices.append({"type": kind, **(self.words(shape, name, field) if kind == "string" else {})})
        arrays = {what: inner for what, inner in shape.arrays.items() if what != "nothing"}
        for entry in arrays.values():
            choices.append({"type": "array", "items": self.schema(entry, name, field, True)})
        if shape.arrays and not arrays:
            choices.append({"type": "array", "items": self.schema_of_empty(name, field)})
        for one in shape.objects:
            choices.append({"$ref": f"#/$defs/{one}"})
        if shape.map:
            choices.append({"type": "object",
                            "additionalProperties": self.schema(shape.map, name, field, True)})
        if "null" in shape.scalars or not choices or ("null" in declared and not inner):
            if len(choices) == 1 and "$ref" not in choices[0]:
                only = choices[0]
                only["type"] = [only["type"], "null"]
                if "enum" in only:
                    only["enum"] = only["enum"] + [None]
            else:
                choices.append({"type": "null"})
        return choices[0] if len(choices) == 1 else {"anyOf": choices}

    def schema_of_empty(self, name, field):
        """A list that no file has anything in. Another type may have the same field filled."""
        if name == "Translations":  # each list of it has the same, whatever the things are
            return {"$ref": "#/$defs/Translation"}
        same_game = [other for other in self.model.types if other[:4] == name[:4]]
        for other in [LIKE.get(name), *same_game]:
            shape = self.model.types.get(other, {}).get(field)
            if shape and set(shape.arrays) - {"nothing"}:
                return self.schema(next(s for w, s in shape.arrays.items() if w != "nothing"),
                                   other, field, True)
        self.notes.append(f"{name}.{field} is an empty list in every file")
        return {}

    def needed(self, root):
        """A type and all that it is made of, each behind the one that has it."""
        found, wanted = {}, [root]
        while wanted:
            name = wanted.pop(0)
            if name not in found:
                found[name] = self.types[name]
                wanted = re.findall(r'"#/\$defs/(\w+)"', json.dumps(self.types[name])) + wanted
        return found

    def in_order(self):
        return dict.fromkeys(name for root in self.roots for name in self.needed(root))

    def file(self, kind):
        """The whole schema of one file, with the types it needs."""
        root = root_type(kind)
        needed = self.needed(root)
        game, _ = kind.split("/")
        head = {"$schema": "https://json-schema.org/draft/2020-12/schema",
                "$id": f"{HOME}schemas/{kind}.schema.json"}
        refs = {ref for name in needed for ref in re.findall(
            r'"#/\$defs/(\w+)"', json.dumps(self.types[name]))}
        if kind in LISTS:
            head.update(title=LISTS[kind], type="array", items={"$ref": f"#/$defs/{root}"})
        elif kind in KEYED:
            entries = {"type": "array", "items": {"$ref": f"#/$defs/{root}"}}
            head.update(title=KEYED[kind], type="object", additionalProperties=entries)
        else:
            head.update(title=root, **needed[root])
            if root not in refs:
                del needed[root]
        if needed:
            head["$defs"] = needed
        return head


def all_kinds():
    return [f"{game}/{kind}" for game in KINDS for kind in KINDS[game].split()] + list(OTHERS)


# --- TypeScript -------------------------------------------------------------

def typescript(schema, indent=""):
    if "$ref" in schema:
        return schema["$ref"].rsplit("/", 1)[1]
    if "anyOf" in schema:
        return " | ".join(typescript(one, indent) for one in schema["anyOf"])
    kinds = schema.get("type", [])
    parts = []
    for kind in [kinds] if isinstance(kinds, str) else kinds:
        if "enum" in schema and kind != "null":
            parts += [json.dumps(word, ensure_ascii=False) for word in schema["enum"] if word is not None]
        elif "examples" in schema and kind == "string":
            # Editors offer the words, and any other text is fine too.
            parts += [json.dumps(word, ensure_ascii=False) for word in schema["examples"]] + ["(string & {})"]
        elif kind == "array":
            inner = typescript(schema["items"], indent)
            parts.append(f"({inner})[]" if "|" in inner else f"{inner}[]")
        elif kind == "object":
            parts.append(f"Record<string, {typescript(schema['additionalProperties'], indent)}>")
        else:
            parts.append("number" if kind == "integer" else kind)
    return " | ".join(parts) or "unknown"


def lines_of(text, indent):
    return f"{indent}/** {text.replace('*/', '* /')} */\n" if text else ""


def declaration(schemas):
    out = ["// Types of the files that CommunityDragon makes, for TypeScript.\n"
           f"// How to use them: {SITE}types\n"
           "// Made by scripts/make_types.py from the field tables of the documentation and the live files.\n"]
    for name in schemas.in_order():
        schema = schemas.types[name]
        out.append("\n" + lines_of(schema.get("description"), "") + f"export interface {name} {{\n")
        for field, inner in schema["properties"].items():
            key = field if re.fullmatch(r"[A-Za-z_]\w*", field) else json.dumps(field)
            mark = "" if field in schema.get("required", ()) else "?"
            out.append(lines_of(inner.get("description"), "  ")
                       + f"  {key}{mark}: {typescript(inner)};\n")
        out.append("}\n")
    for kind, name in {**LISTS, **KEYED}.items():
        held = schemas.pages.held(kind)
        entries = f"{root_type(kind)}[]"
        out.append("\n" + lines_of(held and held[1], "")
                   + f"export type {name} = {f'Record<string, {entries}>' if kind in KEYED else entries};\n")
    return "".join(out)


# --- the check --------------------------------------------------------------

def fits(kind, value):
    if kind == "number":
        return isinstance(value, (int, float)) and not isinstance(value, bool)
    if kind == "array":
        return isinstance(value, list)
    if kind == "object":
        return isinstance(value, dict)
    return scalar(value) == kind


def name_of(value):
    return ("a list" if isinstance(value, list) else "an object" if isinstance(value, dict)
            else json.dumps(value, ensure_ascii=False)[:60])


def compare(value, schema, defs, place, found):
    """Add (place, what is wrong) to `found`. Also for fields the schema does not know."""
    if "$ref" in schema:
        schema = defs[schema["$ref"].rsplit("/", 1)[1]]
    if "anyOf" in schema:
        best = None
        for one in schema["anyOf"]:
            tries = []
            compare(value, one, defs, place, tries)
            if not tries:
                return
            # The branch that got furthest says best what is wrong.
            if best is None or len(tries[0][0]) > len(best[0][0]):
                best = tries
        if best[0][0] == place:
            best = [(place, f"{name_of(value)} is none of the {len(schema['anyOf'])} things it can be")]
        found += best
        return
    kinds = schema.get("type")
    if kinds and not (fits(kinds, value) if isinstance(kinds, str) else any(fits(k, value) for k in kinds)):
        wanted = kinds if isinstance(kinds, str) else " or ".join(kinds)
        found.append((place, f"{name_of(value)} is not {wanted}"))
        return
    if "enum" in schema and value not in schema["enum"]:
        found.append((place, f"{name_of(value)} is none of {', '.join(map(str, schema['enum']))}"))
    elif isinstance(value, list):
        for i, inner in enumerate(value):
            compare(inner, schema.get("items", {}), defs, f"{place}[{i}]", found)
    elif isinstance(value, dict):
        known, rest = schema.get("properties", {}), schema.get("additionalProperties")
        for field in schema.get("required", ()):
            if field not in value:
                found.append((f"{place}.{field}".lstrip("."), "is missing"))
        for field, inner in value.items():
            where = f"{place}.{field}".lstrip(".")
            if field in known:
                compare(inner, known[field], defs, where, found)
            elif rest is not None:
                compare(inner, rest, defs, where, found)
            else:
                found.append((where, "is not in the schema"))


def read_schema(kind):
    return json.loads((TYPES / "schemas" / f"{kind}.schema.json").read_text())


def mistakes_in(kind, body):
    """What does not fit, the same mistake of many entries once."""
    schema, found = read_schema(kind), []
    compare(json.loads(body), schema, schema.get("$defs", {}), "", found)
    groups = {}
    for place, text in found:
        groups.setdefault((re.sub(r"\[\d+\]", "[]", place), text if "missing" in text else ""), []).append(
            f"{place or 'the file'} {text}")
    return [first + (f" (and {len(more)} more like it)" if more else "")
            for first, *more in groups.values()]


def check_files(live, urls):
    problems, files, size = [], 0, 0
    with ProcessPoolExecutor(4) as pool:
        waiting = []
        for url, body in live.bodies(urls):
            kind = kind_of(url)
            if not kind:
                sys.exit(f"{url}: not one of our finished files")
            waiting.append((url, pool.submit(mistakes_in, kind, body)))
            files, size = files + 1, size + len(body)
        for url, result in waiting:
            problems += [f"{url}: {text}" for text in result.result()]
    print(f"{files} files, {size / 1e6:.0f} MB, {len({kind_of(url) for url in urls})} schemas")
    return problems


def written_types():
    """The types as they are in types/, as a Model and as schemas."""
    model, types = Model(), {}
    for kind in all_kinds():
        if not (TYPES / "schemas" / f"{kind}.schema.json").exists():
            continue
        schema = read_schema(kind)
        types.update(schema.get("$defs", {}))
        if kind not in LISTS and kind not in KEYED:
            types[root_type(kind)] = schema
    for name, schema in types.items():
        model.counts[name] = 1
        model.types[name] = {field: shape_of(inner, field in schema.get("required", ()))
                             for field, inner in schema["properties"].items()}
    return model, types


def shape_of(schema, always=True):
    """Back from a schema to a Shape."""
    shape = Shape()
    shape.count = int(always)
    shape.words = None  # a list that the page did not explain is no list now either
    for one in schema.get("anyOf", [schema]):
        if "$ref" in one:
            shape.objects[one["$ref"].rsplit("/", 1)[1]] = None
        kinds = one.get("type", [])
        for kind in [kinds] if isinstance(kinds, str) else kinds:
            if kind == "array":
                inner = shape_of(one["items"])
                simple = set(inner.scalars) - {"null"}
                shape.arrays["object" if inner.objects else "array" if inner.arrays
                             else "string" if simple == {"string"} else "number"] = inner
            elif kind == "object":
                shape.map = shape_of(one["additionalProperties"])
            else:
                shape.scalars.add(kind)
        if "enum" in one or "examples" in one:
            shape.words = {word for word in one.get("enum") or one["examples"] if word}
            shape.grows = "examples" in one
    return shape


def check_comments():
    """The sentences of the pages are in the types. Needs no live file."""
    model, types = written_types()
    model.find_parents()
    fresh = Schemas(model, Pages(model))
    return [f"types/: {name}.{field} has another comment than the page. Run scripts/make_types.py"
            for name, schema in types.items() for field, inner in schema["properties"].items()
            if inner.get("description") != fresh.types[name]["properties"][field].get("description")]


def test(live):
    """Plant one mistake of each sort in a live file and see whether the check names its place."""
    url = STATIC + "tft/latest/cdragon/champions/en_us.json"
    good = live.body(url)
    problems = [f"{url}: {text}" for text in mistakes_in("tft/champions", good)]

    def plant(place, change):
        data = json.loads(good)
        change(data["champions"][7])
        found = mistakes_in("tft/champions", json.dumps(data))
        fine = len(found) == 1 and found[0].startswith(place + " ")
        print(f"  {'found' if fine else 'NOT FOUND'}: {found[0] if found else place}")
        if not fine:
            problems.append(f"a mistake at {place} was not found: {found}")

    plant("champions[7].cost", lambda one: one.update(cost="3"))
    plant("champions[7].name", lambda one: one.pop("name"))
    plant("champions[7].colour", lambda one: one.update(colour="red"))
    plant("champions[7].icon", lambda one: one.update(icon=None))
    plant("champions[7].traits[0]", lambda one: one["traits"].insert(0, 5))
    plant("champions[7].stats.health[1]", lambda one: one["stats"].update(health=[1, None, 3]))
    plant("champions[7].ability.values.New", lambda one: one["ability"]["values"].update(New=1))

    url = STATIC + "tft/latest/cdragon/augments/en_us.json"
    data = live.json(url)
    data["augments"][3]["tier"] = "bronze"
    found = mistakes_in("tft/augments", json.dumps(data))
    print(f"  {found[0] if found else 'NOT FOUND: a tier that does not exist'}")
    if len(found) != 1 or not found[0].startswith("augments[3].tier "):
        problems.append("a word that is not in the list was not found")
    return problems


# --- all of it --------------------------------------------------------------

def learn_files(files):
    model = Model()
    for url, body in files:
        model.learn_file(kind_of(url), json.loads(body))
    return model


def make(live, urls, fresh):
    model = Model() if fresh else written_types()[0]
    with ProcessPoolExecutor(4) as pool:
        waiting, group = [], []
        for one in live.bodies(urls):
            group.append(one)
            if sum(len(body) for _, body in group) > 5e6:
                waiting.append(pool.submit(learn_files, group))
                group = []
        for part in waiting + [pool.submit(learn_files, group)]:
            model.merge(part.result())
    model.find_parents()
    schemas = Schemas(model, Pages(model))
    for kind in schemas.roots.values():
        path = TYPES / "schemas" / f"{kind}.schema.json"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(schemas.file(kind), indent=1, ensure_ascii=False) + "\n")
    (TYPES / "cdragon.d.ts").write_text(declaration(schemas))
    for note in dict.fromkeys(schemas.notes):
        print("  note:", note)
    print(f"{len(urls)} files read, {len(schemas.types)} types in {len(schemas.roots)} schemas")


if __name__ == "__main__":
    arguments = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    arguments.add_argument("what", nargs="?", choices=["make", "check", "test"], default="make")
    arguments.add_argument("urls", nargs="*")
    arguments.add_argument("--versions", type=int, default=3)
    arguments.add_argument("--keep")
    arguments.add_argument("--fresh", action="store_true")
    given = arguments.parse_args()
    files = Live(given.keep)
    if given.what == "make":
        make(files, addresses(files, given.versions) + given.urls, given.fresh)
        sys.exit()
    if given.what == "test":
        wrong = test(files)
    else:
        wrong = check_comments() + check_files(files, given.urls or addresses(files, given.versions))
    for url in files.missing:
        print("  note: not there:", url)
    print("\n".join(wrong) or "no problems")
    sys.exit(bool(wrong))
