---
title: Tooltips
description: How to fill in the placeholders of an ability text with the real numbers from the game files.
order: 10
---

# Tooltips

The finished files have every ability text with its numbers, and every formula worked out:

```js
const akali = await (await fetch("https://raw.communitydragon.org/16.24/cdragon/champions/en_us/akali.json")).json();
const q = akali.abilities[1];

q.formulas.Damage.text;            // "45/70/95/120/145 (+65% AD) (+60% AP)"
q.formulas.Damage.parts[2];        // { by: "ap", text: "60% AP", values: [0.6] }
q.modes.ARAM.formulas.Damage.text; // "45/70/95/120/145 (+65% AD) (+70% AP)"
```

| Instead of | Use in [abilities](ability-numbers.md) and [items, runes and augments](item-numbers.md) |
| --- | --- |
| `mSpellCalculations`, `mItemCalculations` | `formulas` |
| `DataValues`, `mDataValues` | `values`. The first number is rank 1 |
| `mana`, `manaValues`, `cooldownTime`, `Cooldown` | `cost`, `cooldown` |
| `DataValuesModeOverride` | `modes` |
| `mFlatHPPoolMod` and other stats of an item | `stats` |
| `dynamicDescription` with `@placeholders@` | `description`. What is still in there, such as `@f1@`, is only known during a match and listed in `live` |

The rest of this page is for patches before 11.1, summoner spells and your own calculations.

## Where text and numbers are

The ability text of Aatrox's Q in [`v1/champions/266.json`](https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champions/266.json) reads:

```text
Aatrox slams his greatsword, dealing <physicalDamage>@QDamage@ physical damage</physicalDamage>. …
```

The number behind `@QDamage@` is not in that file. It is in the champion's [bin file](../binfile.md):

| What | Where |
| --- | --- |
| Text with placeholders | `spells[].dynamicDescription` in `v1/champions/{id}.json`, or the [text table](#text-tables) |
| Numbers per rank | `mSpell.DataValues` in the champion's bin file |
| Formulas | `mSpell.mSpellCalculations` in the same place |

The bin file is [`game/data/characters/aatrox/aatrox.bin.json`](https://raw.communitydragon.org/latest/game/data/characters/aatrox/aatrox.bin.json): the champion's `alias` in lower case, twice. Inside it:

1. `Characters/Aatrox/CharacterRecords/Root` has `spellNames`, for example `AatroxQAbility/AatroxQ`.
2. Put `Characters/Aatrox/Spells/` in front of that to get the key of the ability. Compare keys without looking at case.
3. The entry's `mSpell` has the numbers.

`spellNames` is not always in the order Q, W, E, R. Compare the names if you need to be sure.

## Numbers per rank

```json
{ "name": "QBaseDamage", "values": [-5, 10, 25, 40, 55, 70, 85] }
```

Each list has seven numbers. **Index 1 is rank 1.** Index 0 and everything above the highest rank is never used. Aatrox's Q does 10 damage at rank 1 and 70 at rank 5.

Ratios are stored as fractions with rounding noise: `0.6000000238418579` is 60%. Round before you show them.

Cost and cooldown stand beside these lists, and newer files have them twice. The two can differ: for Syndra's E at 16.24, `mana` says 50 and `manaValues` says 60, `cooldownTime` says 15 and `Cooldown` starts at 17. Take `manaValues` and `Cooldown`. The client shows those numbers, and the [finished file](https://raw.communitydragon.org/16.24/cdragon/champions/en_us/syndra.json) has them too: `cost` is 60. In `mana` and `manaValues`, index 0 is rank 1.

## Formulas

`@QDamage@` is a formula with two parts:

```json
"QDamage": {
  "mFormulaParts": [
    { "mDataValue": "QBaseDamage", "__type": "NamedDataValueCalculationPart" },
    { "mStat": 2, "mDataValue": "QTotalADRatio", "__type": "StatByNamedDataValueCalculationPart" }
  ],
  "__type": "GameCalculation"
}
```

That means: `QBaseDamage` plus `QTotalADRatio` times attack damage. The parts are added up. If there is an `mMultiplier`, the sum is multiplied by it.

| Kind of formula | Meaning |
| --- | --- |
| `GameCalculation` | Sum of `mFormulaParts`, times `mMultiplier` |
| `GameCalculationModified` | Another formula, named in `mModifiedGameCalculation`, times `mMultiplier` |
| `GameCalculationConditional` | One of two formulas. Use `mDefaultGameCalculation` |

| Part (`…CalculationPart`) | Value |
| --- | --- |
| `Number` | `mNumber` |
| `NamedDataValue` | The number called `mDataValue`, at the rank |
| `StatByNamedDataValue` | That number times a stat |
| `StatByCoefficient` | `mCoefficient` times a stat |
| `ByCharLevelInterpolation` | From `mStartValue` at level 1 to `mEndValue` at level 18 |
| `ByCharLevelBreakpoints` | `mLevel1Value`, plus steps at the levels in `mBreakpoints` |
| `SumOfSubParts`, `ProductOfSubParts` | Other parts, added or multiplied |

The files do not name the stats. These readings follow from the names of the values they are used with:

| `mStat` | Stat |
| --- | --- |
| missing or 0 | Ability power |
| 1 | Armor |
| 2 | Attack damage |
| 4 | Attack speed |
| 6 | Magic resist |
| 7 | Move speed |
| 8 | Critical strike chance |
| 12 | Health |

`mStatFormula: 2` means only the bonus part of the stat, such as bonus attack damage.

## A working example

```js
const GAME = "https://raw.communitydragon.org/latest/game/";
const read = async (path) => (await fetch(GAME + path)).json();

function part(spell, p, at) {
  const data = () => spell.DataValues.find((v) => v.name === p.mDataValue)?.values[at.rank] ?? NaN;
  const stat = () => at.stats[`${p.mStat ?? 0}:${p.mStatFormula ?? 0}`] ?? 0;
  switch (p.__type) {
    case "NumberCalculationPart": return p.mNumber;
    case "NamedDataValueCalculationPart": return data();
    case "StatByNamedDataValueCalculationPart": return data() * stat();
    case "StatByCoefficientCalculationPart": return p.mCoefficient * stat();
    case "SumOfSubPartsCalculationPart": return p.mSubparts.reduce((sum, q) => sum + part(spell, q, at), 0);
    case "ProductOfSubPartsCalculationPart": return part(spell, p.mPart1, at) * part(spell, p.mPart2, at);
    default: return NaN; // a part this example does not know
  }
}

function formula(spell, name, at) {
  const f = spell.mSpellCalculations?.[name];
  if (!f) return undefined;
  const sum = f.mModifiedGameCalculation
    ? formula(spell, f.mModifiedGameCalculation, at)
    : (f.mFormulaParts ?? []).reduce((total, p) => total + part(spell, p, at), 0);
  return sum * (f.mMultiplier ? part(spell, f.mMultiplier, at) : 1) * (f.mDisplayAsPercent ? 100 : 1);
}

function fill(text, spell, at) {
  return text.replace(/@(\w+)(?:\*(-?[\d.]+))?@/g, (whole, name, times = 1) => {
    if (name === "SpellModifierDescriptionAppend") return "";
    const value = formula(spell, name, at) ?? spell.DataValues?.find((v) => v.name === name)?.values[at.rank];
    return Number.isFinite(value) ? String(Math.round(value * times * 100) / 100) : whole;
  });
}

const bin = await read("data/characters/aatrox/aatrox.bin.json");
const q = bin["Characters/Aatrox/Spells/AatroxQAbility/AatroxQ"].mSpell;
const at = { rank: 1, stats: { "2:0": 60 } }; // 60 attack damage
fill("@QDamage@ physical damage, @QEdgeDamage@ on the edge", q, at);
// "46 physical damage, 80.5 on the edge"
```

It covers the common cases. For all champions you also need:

- **Hashed names.** Some formulas have a key such as `{b3ef3984}`. [Hash](../hashes.md) the name from the text and look again.
- **`@Effect2Amount@`** in older abilities: the second entry of `mEffectAmount`, then the rank.
- **`@f1@`** and similar: counted by the game during play. There is no value in the files.
- **`@spell.GnarQ:MiniTotalDamage@`**: a value of another ability of the same champion.
- **Modes.** `DataValuesModeOverride` has other numbers for `cherry` (Arena), `ARAM`, `URF` and more. Put them over the normal ones.

> [!NOTE]
> The lists had other names in older patches: `mDataValues` with `mName` and `mValues` up to 15.16, `DataValues` with `mName` and `mValues` from 15.17 to 16.5, and `DataValues` with `name` and `values` since 16.6.
>
> Riot also put new stats between the old ones, so `mStat` has other numbers in older patches. Lethality is 29 today and was 23 in 11.1, 24 from 11.4, 25 in 11.10, 26 from 11.11 and 27 from 15.7 to 15.15. Magic resist is 6 today and was 5 up to 15.6, and 4 before 11.11.

## Text tables

CommunityDragon keeps all texts of the game at the same address for every patch since 11.1:

| File | Holds |
| --- | --- |
| [`cdragon/texts/lol/en_us.json`](https://raw.communitydragon.org/latest/cdragon/texts/lol/en_us.json) | All texts of League, about 33 MB |
| [`cdragon/texts/tft/en_us.json`](https://raw.communitydragon.org/latest/cdragon/texts/tft/en_us.json) | All texts of TFT, about 25 MB |

For another language or patch change only that part: `14.1/cdragon/texts/lol/de_de.json`. Up to 14.14 the game had one table for both, so the two files are the same there.

In TypeScript, the files are `Texts`, and those with [the new texts of a patch](#new-texts-in-a-patch) are `TextChanges`. [Types for your language](../types.md) has them for C#, Python, Go and others too.

The texts are in `entries`, with keys in lower case:

```json
{
  "entries": {
    "spell_aatroxq_name": "The Darkin Blade",
    "item_keyword_onhit": "%i:OnHit% <OnHit>On-Hit</OnHit>"
  },
  "version": 5
}
```

| Field | Meaning |
| --- | --- |
| `entries` | Every text by its key |
| `version` | The version of the game's own text format |

A bin file names its texts in `mClientData.mTooltipData.mLocKeys`, for example `"keyTooltip": "Spell_AatroxQ_Tooltip"`. Make the key lower case and look it up. If it is not there, its name is not known yet and it is stored as a [hash](../hashes.md#text-keys) such as `{00003bb5e4}`.

The game stores only hashes. These files have all names that are known today, for old patches too: 16.24 has 10,000 texts without a name out of 140,000, and 13.12 has 4,000 out of 87,000. The files are sorted and have one text on each line, so you can compare two patches with any diff tool.

### New texts in a patch

[`cdragon/texts/changes/lol/en_us.json`](https://raw.communitydragon.org/latest/cdragon/texts/changes/lol/en_us.json) lists every text that is not the same as in the patch before. For TFT put `tft` in place of `lol`. The file of [`pbe`](https://raw.communitydragon.org/pbe/cdragon/texts/changes/lol/en_us.json) compares the test server with the newest live patch. To read and search them, open [Texts on What changed](https://explore.communitydragon.org/lol/latest/?view=changes&texts=all).

```json
{
  "from": "15.1",
  "to": "15.2",
  "added": { "buff_meleroot_name": "Solar Snare" },
  "changed": { "feat_ping_wrapper": { "from": "@SrcNameWithColon@ @WrappedMessage@", "to": "@SrcNameWithColon@@WrappedMessage@" } },
  "removed": {}
}
```

<!-- check cdragon/texts/changes/lol/en_us.json . -->

| Field | Type | Meaning |
| --- | --- | --- |
| `from`, `to` | string | The two patches that are compared |
| `added` | object | New texts by their key |
| `changed` | object | For each key the text before and after: `from` and `to` |
| `removed` | object | Texts that are gone |

Texts without a name are in there under their hash. Riot stores the texts in another way since 14.15, so that patch cannot be compared fully: it lists no removed texts, and no new ones without a name.

### The game's own files

They have the same form, with the names that were known when the patch came out. For another language change the **first** folder only: `game/de_de/data/menu/en_us/lol.stringtable.json` is German.

| Patches | English file |
| --- | --- |
| 11.1 to 12.22 | `game/data/menu/fontconfig_en_us.txt.json`. Before 11.1 there is only the binary `.txt` |
| 12.23 to 14.3 | `game/data/menu/main_en_us.stringtable.json` |
| 14.4 to 14.14 | `game/en_us/data/menu/en_us/main.stringtable.json` |
| since 14.15 | [`game/en_us/data/menu/en_us/lol.stringtable.json`](https://raw.communitydragon.org/latest/game/en_us/data/menu/en_us/lol.stringtable.json) and [`tft.stringtable.json`](https://raw.communitydragon.org/latest/game/en_us/data/menu/en_us/tft.stringtable.json) |

## Markup in the texts

| Markup | Meaning |
| --- | --- |
| `@Name@`, `@Name*100@` | A number, multiplied if there is a `*` |
| `{{ Item_Keyword_OnHit }}` | Another text. Look up the key and put its text here first |
| `%i:scaleAD%` | A small icon |
| `<physicalDamage>…</physicalDamage>` | A colour. Turn it into a class, or remove the tag |
| `<br>` | A new line |

Do not put these texts into a web page as they are. Remove the tags, or allow only the ones you know.
