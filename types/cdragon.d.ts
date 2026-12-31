// Types of the files that CommunityDragon makes, for TypeScript.
// How to use them: https://www.communitydragon.org/docs/types
// Made by scripts/make_types.py from the field tables of the documentation and the live files.

/** All champions in one file, about 2.8 MB. See https://www.communitydragon.org/docs/league/ability-numbers */
export interface LeagueChampionsFile {
  /** All champions in one file, about 2.8 MB */
  champions: LeagueChampion[];
  words?: LeagueWord[];
}

/** A champion. See https://www.communitydragon.org/docs/league/ability-numbers#a-champion */
export interface LeagueChampion {
  /** Champion id, the same as in the client's files */
  id: number;
  /** Internal name. Wukong is `MonkeyKing` */
  alias: string;
  /** The champion's own name. Translated */
  name: string;
  /** "the Nine-Tailed Fox". Translated */
  title: string;
  /** The same as in the client's files */
  roles: string[];
  /** Path of the square portrait in the patch folder */
  icon: string;
  /** Translated name of the primary bar, such as Kled's Courage. Omitted for a hidden bar or an unknown name. Read `costText` for what an ability costs */
  resource?: string;
  /** Base stats */
  stats: LeagueChampionStats;
  /** Always five: passive, Q, W, E, R */
  abilities: LeagueAbility[];
  /** The lanes the champion is played in, the most common one first */
  positions?: LeagueChampionPosition[];
  /** `melee` or `ranged` */
  attackType?: "melee" | "ranged";
  /** `physical`, `magic` or `mixed` */
  damageType?: "physical" | "magic" | "mixed";
  /** `1` to `3`, as in the client */
  difficulty?: number;
  /** What the champion is good at */
  strengths?: LeagueChampionStrengths;
  /** `1` to `10`: `1` fights with basic attacks, `10` with abilities */
  style?: number;
  /** The basic attack of a ranged champion */
  attack?: LeagueAttack;
  /** Attack variants listed for melee and ranged champions. Omitted from the summary */
  attacks?: LeagueAttackSlot[];
  /** "Mobile", "Burst". Translated. Since `15.13` */
  tags?: string[];
  /** The patch the champion came with, such as `7.23`. Left out for those from before 2017 */
  since?: string;
  words?: LeagueWord[];
}

/** Base stats. See https://www.communitydragon.org/docs/league/ability-numbers#base-stats */
export interface LeagueChampionStats {
  /** As the game shows it */
  health: number;
  /** As the game shows it */
  attackDamage: number;
  /** As the game shows it */
  armor: number;
  /** As the game shows it */
  magicResist: number;
  /** As the game shows it */
  moveSpeed: number;
  /** As the game shows it */
  attackRange: number;
  /** Base length of the primary resource bar, even when it holds something other than mana */
  mana?: number;
  /** Per second. The game shows it per 5 seconds */
  healthRegen: number;
  /** Per second. The game shows it per 5 seconds */
  manaRegen?: number;
  /** Attacks per second */
  attackSpeed: number;
  /** Bonus attack speed is multiplied with it */
  attackSpeedRatio: number;
  /** `2` is twice the damage */
  critDamage?: number;
  /** What each level adds. Left out when the stat never grows */
  healthPerLevel: number;
  /** What each level adds. Left out when the stat never grows */
  manaPerLevel?: number;
  /** What each level adds. Left out when the stat never grows */
  healthRegenPerLevel?: number;
  /** What each level adds. Left out when the stat never grows */
  manaRegenPerLevel?: number;
  /** What each level adds. Left out when the stat never grows */
  attackDamagePerLevel?: number;
  /** What each level adds. Left out when the stat never grows */
  armorPerLevel?: number;
  /** What each level adds. Left out when the stat never grows */
  magicResistPerLevel?: number;
  /** What each level adds, in percent */
  attackSpeedPerLevel?: number;
  /** Radius used for pathfinding, in game units */
  collisionRadius?: number;
  /** Explicit override for the gameplay collision radius, in game units. Omitted when the game uses its default */
  gameplayRadius?: number;
  /** Radius of the area you can select, in game units */
  selectionRadius?: number;
  /** Height of the area you can select, in game units */
  selectionHeight?: number;
  /** How far the unit looks for a target, in game units */
  acquisitionRange?: number;
}

/** An ability. See https://www.communitydragon.org/docs/league/ability-numbers#an-ability */
export interface LeagueAbility {
  /** `P`, `Q`, `W`, `E` or `R` */
  slot: "P" | "Q" | "W" | "E" | "R";
  /** Name of the spell in the bin file */
  spell: string;
  /** Translated */
  name: string;
  /** The text with its numbers. Translated */
  description: string;
  /** One or two sentences without numbers. Translated */
  summary?: string;
  /** The extra lines the game shows while you hold Shift */
  details?: string;
  /** `description` with the game's own tags, such as `<magicDamage>`, for colours, and a tag around every number */
  markup?: string;
  /** Path of the picture in the patch folder */
  icon: string;
  /** How many ranks it has: 1 for passives */
  ranks: number;
  /** Cooldown in seconds and cost per rank */
  cooldown?: number[];
  /** Cooldown in seconds and cost per rank */
  cost?: number[];
  /** Display override when given, otherwise the cast range, in game units per rank */
  range?: number[];
  /** Cast range in the spell record, in game units per rank */
  castRange?: number[];
  /** Separate range to show the player, in game units per rank. Only present for a display override */
  displayRange?: number[];
  /** Seconds before a cooldown or seal ends that the spell record allows an input to queue. Can be zero */
  queueThreshold?: number;
  /** How to aim. `self`, `aroundSelf`, `target`, `location`, `area`, `direction`, `cone`, `targetOrLocation`, `clampedLocation`, `clampedArea`, `dragDirection`, `terrainLocation`, `terrainType`, `wallDetection` */
  targeting?: "self" | "aroundSelf" | "target" | "location" | "area" | "direction" | "cone" | "targetOrLocation" | "clampedLocation" | "clampedArea" | "dragDirection" | "terrainLocation" | "terrainType" | "wallDetection";
  /** `true` when the game tags the spell as a channel */
  isChannel?: boolean;
  /** Whether the spell allows movement during a channel */
  canMoveWhileChanneling?: boolean;
  /** Whether the channel can be cancelled */
  canCancelChannel?: boolean;
  /** Whether the cast can be cancelled before the spell goes off */
  canCancelWindup?: boolean;
  /** "55/65/75/85/95 Mana" */
  costText?: string;
  /** How many can be stored, per rank */
  charges?: number[];
  /** Seconds until the next one is stored, per rank */
  recharge?: number[];
  /** Seconds before the ability goes off. `0` is at once. Left out for passives and when it follows attack speed */
  castTime?: number;
  /** Seconds the champion channels or charges at most, per rank */
  channel?: number[];
  /** What the ability shoots */
  missiles?: LeagueAbilityMissile[];
  /** What the game lists when you can learn the next rank: `name` ("Damage") and `text` ("35/60/85/110/135") */
  levelUp?: LeagueAbilityLevelUp[];
  /** All named numbers of the ability, per rank */
  values?: Record<string, number[]>;
  /** The calculations behind the texts */
  formulas?: Record<string, LeagueFormula>;
  /** What is different in a mode: `ARAM`, `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `SWIFTPLAY`, `URF`. Each has only the `values` and `formulas` that change there, and a `description` and `markup` when the text changes */
  modes?: Record<string, LeagueAbilityMode>;
  /** The same key in another form: Nidalee as a cougar, Hwei's nine spells */
  shapes?: LeagueAbilityShape[];
  /** Placeholders only the running game can fill, such as how many stacks you have. They are still in the text, as `@f1@` */
  live?: string[];
}

/** Cast times and missiles. See https://www.communitydragon.org/docs/league/ability-numbers#cast-times-and-missiles */
export interface LeagueAbilityMissile {
  /** Name of the missile in the bin file */
  spell: string;
  /** Units per second. For a missile that speeds up or slows down, the speed it starts at */
  speed?: number;
  /** The slowest and fastest it can get */
  minSpeed?: number;
  /** The slowest and fastest it can get */
  maxSpeed?: number;
  /** How much the speed changes every second. Below zero it slows down */
  acceleration?: number;
  /** In place of a speed: the seconds it always takes, near or far */
  travelTime?: number;
  /** Half-width in game units, from the center line to one edge. Double it for the full width */
  width?: number;
  /** The missile spell's own cast range in game units per rank */
  castRange?: number[];
  /** How it flies when that is not straight and even: `accelerating`, `slowing`, `time` (always the same time), `curve`, `circle`, `wall` (along a wall), `guided` (follows the mouse), `physics` or `variable` */
  movement?: "accelerating" | "slowing" | "time" | "curve" | "circle" | "wall" | "guided" | "physics" | "variable";
}

/** What the game lists when you can learn the next rank: `name` ("Damage") and `text` ("35/60/85/110/135") */
export interface LeagueAbilityLevelUp {
  /** "Damage" */
  name: string;
  /** "35/60/85/110/135" */
  text: string;
}

/** A formula. See https://www.communitydragon.org/docs/league/ability-numbers#formulas */
export interface LeagueFormula {
  /** The result as it stands in the text. Translated */
  text: string;
  /** What is added up. Empty when the result is always 0 */
  parts: LeagueFormulaPart[];
  /** `true` when the game shows the result as a percentage: 0.25 is 25% */
  percent?: boolean;
}

/** A part. See https://www.communitydragon.org/docs/league/ability-numbers#formulas */
export interface LeagueFormulaPart {
  /** The number per rank */
  values?: number[];
  /** In place of `values` when the number grows with the champion's level: 18 numbers, for level 1 to 18 */
  levels?: number[];
  /** In place of `values` when it does both: a list of 18 numbers for every rank */
  ranksAndLevels?: number[][];
  /** What the number is multiplied with. Without it, it counts as it is */
  by?: string;
  /** The part as it stands between brackets in the text. Only parts with a `by` have it. Translated */
  text?: string;
}

/** What is different in a mode: `ARAM`, `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `SWIFTPLAY`, `URF`. Each has only the `values` and `formulas` that change there, and a `description` and `markup` when the text changes */
export interface LeagueAbilityMode {
  /** The text with its numbers. Translated */
  description?: string;
  /** `description` with the game's own tags, such as `<magicDamage>`, for colours, and a tag around every number */
  markup?: string;
  /** All named numbers of the ability, per rank */
  values: Record<string, number[]>;
  /** The calculations behind the texts */
  formulas?: Record<string, LeagueFormula>;
}

/** The same key in another form: Nidalee as a cougar, Hwei's nine spells */
export interface LeagueAbilityShape {
  /** `P`, `Q`, `W`, `E` or `R` */
  slot: "P" | "Q" | "W" | "E" | "R";
  /** Name of the spell in the bin file */
  spell: string;
  /** Translated */
  name: string;
  /** The text with its numbers. Translated */
  description: string;
  /** One or two sentences without numbers. Translated */
  summary?: string;
  /** The extra lines the game shows while you hold Shift */
  details?: string;
  /** `description` with the game's own tags, such as `<magicDamage>`, for colours, and a tag around every number */
  markup?: string;
  /** Path of the picture in the patch folder */
  icon?: string;
  /** How many ranks it has: 1 for passives */
  ranks: number;
  /** Cooldown in seconds and cost per rank */
  cooldown?: number[];
  /** Cooldown in seconds and cost per rank */
  cost?: number[];
  /** Display override when given, otherwise the cast range, in game units per rank */
  range?: number[];
  /** Cast range in the spell record, in game units per rank */
  castRange?: number[];
  /** Separate range to show the player, in game units per rank. Only present for a display override */
  displayRange?: number[];
  /** Seconds before a cooldown or seal ends that the spell record allows an input to queue. Can be zero */
  queueThreshold?: number;
  /** How to aim. `self`, `aroundSelf`, `target`, `location`, `area`, `direction`, `cone`, `targetOrLocation`, `clampedLocation`, `clampedArea`, `dragDirection`, `terrainLocation`, `terrainType`, `wallDetection` */
  targeting?: "self" | "aroundSelf" | "target" | "location" | "area" | "direction" | "cone" | "targetOrLocation" | "clampedLocation" | "clampedArea" | "dragDirection" | "terrainLocation" | "terrainType" | "wallDetection";
  /** `true` when the game tags the spell as a channel */
  isChannel?: boolean;
  /** Whether the spell allows movement during a channel */
  canMoveWhileChanneling?: boolean;
  /** Whether the channel can be cancelled */
  canCancelChannel?: boolean;
  /** Whether the cast can be cancelled before the spell goes off */
  canCancelWindup?: boolean;
  /** "55/65/75/85/95 Mana" */
  costText?: string;
  /** How many can be stored, per rank */
  charges?: number[];
  /** Seconds until the next one is stored, per rank */
  recharge?: number[];
  /** Seconds before the ability goes off. `0` is at once. Left out for passives and when it follows attack speed */
  castTime?: number;
  /** Seconds the champion channels or charges at most, per rank */
  channel?: number[];
  /** What the ability shoots */
  missiles?: LeagueAbilityMissile[];
  /** What the game lists when you can learn the next rank: `name` ("Damage") and `text` ("35/60/85/110/135") */
  levelUp?: LeagueAbilityLevelUp[];
  /** All named numbers of the ability, per rank */
  values?: Record<string, number[]>;
  /** The calculations behind the texts */
  formulas?: Record<string, LeagueFormula>;
  /** What is different in a mode: `ARAM`, `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `SWIFTPLAY`, `URF`. Each has only the `values` and `formulas` that change there, and a `description` and `markup` when the text changes */
  modes?: Record<string, LeagueAbilityMode>;
  /** Placeholders only the running game can fill, such as how many stacks you have. They are still in the text, as `@f1@` */
  live?: string[];
}

/** Lanes. See https://www.communitydragon.org/docs/league/ability-numbers#lanes */
export interface LeagueChampionPosition {
  /** `TOP`, `JUNGLE`, `MIDDLE`, `BOTTOM` or `UTILITY` (support), the same words as in Riot's match data */
  position: "TOP" | "JUNGLE" | "MIDDLE" | "BOTTOM" | "UTILITY";
  /** How many of all picks in that lane are this champion: `0.05` is every 20th */
  share?: number;
}

/** A champion. See https://www.communitydragon.org/docs/league/ability-numbers#a-champion */
export interface LeagueChampionStrengths {
  /** `1` to `3`, as in the client. One without a mark is left out */
  damage?: number;
  /** `1` to `3`, as in the client. One without a mark is left out */
  durability?: number;
  /** `1` to `3`, as in the client. One without a mark is left out */
  crowdControl?: number;
  /** `1` to `3`, as in the client. One without a mark is left out */
  mobility?: number;
  /** `1` to `3`, as in the client. One without a mark is left out */
  utility?: number;
}

/** Cast times and missiles. See https://www.communitydragon.org/docs/league/ability-numbers#cast-times-and-missiles */
export interface LeagueAttack {
  /** Seconds before the attack leaves. More attack speed makes it shorter */
  castTime?: number;
  /** Speed of the basic shot in units per second. Instant hits omit it. A spell speed alone cannot establish that the attack fires a missile */
  missileSpeed?: number;
}

/** Attack variants. See https://www.communitydragon.org/docs/league/ability-numbers#attack-variants */
export interface LeagueAttackSlot {
  /** `basic`, `critical` or `extra` */
  kind: "basic" | "critical" | "extra";
  /** Spell name when the slot names one or the basic attack spell can be found */
  spell?: string;
  /** Probability recorded for this slot. `0.5` means 50%. This is separate from the chance to deal a critical hit */
  probability?: number;
  /** Seconds before release in the attack slot, before adjustments for attack speed */
  castTime?: number;
  /** Seconds for the whole attack in the slot */
  totalTime?: number;
  /** The spell's own `missileSpeed` in units per second */
  spellSpeed?: number;
  /** Starting speed from the missile's movement record in units per second */
  missileSpeed?: number;
}

/** Names of the modes. See https://www.communitydragon.org/docs/league/item-numbers#names-of-the-modes */
export interface LeagueWord {
  /** The kind of word: `mode` */
  kind: string;
  /** The word in the lists, such as `CHERRY` */
  id: string;
  /** Translated. Empty for a mode that the client shows without a name or by the name of another mode, such as `KIWI` as ARAM */
  name: string;
}

/** Every item of every mode. See https://www.communitydragon.org/docs/league/item-numbers */
export interface LeagueItemsFile {
  /** Every item of every mode */
  items: LeagueItem[];
  words?: LeagueWord[];
}

/** Items. See https://www.communitydragon.org/docs/league/item-numbers#items */
export interface LeagueItem {
  /** The same as in `v1/items.json` and in match data */
  id: number;
  /** Translated */
  name: string;
  /** Path of the picture in the patch folder */
  icon: string;
  /** Translated */
  summary?: string;
  /** Cost of the last step, the combine cost */
  price: number;
  /** Total gold, parts included */
  priceTotal: number;
  /** The gold you get back. Left out for items the shop does not take */
  sell?: number;
  /** Items that do not go together */
  limits?: LeagueItemLimit[];
  /** `starter`, `basic`, `epic`, `legendary`, `mythic`, `prismatic` or `anvil` */
  tier?: "starter" | "basic" | "epic" | "legendary" | "mythic" | "prismatic" | "anvil";
  /** Only there when it is `true` */
  boots?: boolean;
  /** Only there when it is `true` */
  consumable?: boolean;
  /** Only there when it is `true` */
  trinket?: boolean;
  /** The only champion that can buy it, by its internal name */
  requires?: string;
  /** Ids of the parts */
  from: number[];
  /** Ids of what it builds into */
  to: number[];
  /** `Health`, `SpellDamage`, `Boots`… */
  categories: string[];
  /** Can be bought in at least one mode */
  inStore: boolean;
  /** The modes that have the item: `CLASSIC` (Summoner's Rift), `SWIFTPLAY`, `ARAM`, `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `JADE` (Classic Rift) and others. Empty for items that are in the files and in no mode */
  playedIn: ("CLASSIC" | "SWIFTPLAY" | "ARAM" | "CHERRY" | "KIWI" | "JADE" | (string & {}))[];
  /** What the item gives */
  stats: LeagueItemStats;
  /** The text with its numbers. Empty for items that only give stats */
  description: string;
  /** The extra lines the game shows while you hold Shift. Only items have them */
  details?: string;
  /** `description` with the game's own tags, for colours, and a tag around every number */
  markup?: string;
  /** Placeholders only the running game can fill. They are still in the text, as `@f1@` */
  live?: string[];
  /** The numbers behind the text, as for an ability */
  values?: Record<string, number[]>;
  /** The numbers behind the text, as for an ability */
  formulas?: Record<string, LeagueFormula>;
  /** What is different in a mode: the `values` and `formulas` that change there, and a `description` and `markup` when the text changes */
  modes?: Record<string, LeagueItemMode>;
}

/** Items that do not go together. See https://www.communitydragon.org/docs/league/item-numbers#items-that-do-not-go-together */
export interface LeagueItemLimit {
  /** The group's name in the game files. The same for all items in it */
  group: string;
  /** How many items of the group fit in one inventory */
  most: number;
}

/** Items. See https://www.communitydragon.org/docs/league/item-numbers#items */
export interface LeagueItemStats {
  /** As the game shows it */
  health?: number;
  /** As the game shows it */
  mana?: number;
  /** As the game shows it */
  attackDamage?: number;
  /** As the game shows it */
  abilityPower?: number;
  /** As the game shows it */
  armor?: number;
  /** As the game shows it */
  magicResist?: number;
  /** As the game shows it */
  abilityHaste?: number;
  /** As the game shows it */
  lethality?: number;
  /** As the game shows it */
  magicPenetration?: number;
  /** As the game shows it */
  armorPenetration?: number;
  /** As the game shows it */
  moveSpeed?: number;
  /** As the game shows it */
  attackRange?: number;
  /** `0.3` is 30% */
  attackSpeed?: number;
  /** `0.3` is 30% */
  critChance?: number;
  /** `0.3` is 30% */
  critDamage?: number;
  /** `0.3` is 30% */
  lifeSteal?: number;
  /** `0.3` is 30% */
  omnivamp?: number;
  /** `0.3` is 30% */
  tenacity?: number;
  /** `0.3` is 30% */
  slowResist?: number;
  /** `0.3` is 30% */
  healAndShieldPower?: number;
  /** `0.3` is 30%. The flat stat has the name without `Percent` */
  moveSpeedPercent?: number;
  /** `0.3` is 30%. The flat stat has the name without `Percent` */
  armorPenetrationPercent?: number;
  /** `0.3` is 30%. The flat stat has the name without `Percent` */
  magicPenetrationPercent?: number;
  /** `0.15` makes attack speed from all sources 15% higher */
  totalAttackSpeedPercent?: number;
  /** `1` is "100% Base Health Regen" */
  baseHealthRegenPercent?: number;
  /** `1` is "100% Base Health Regen" */
  baseManaRegenPercent?: number;
  /** Per second */
  healthRegen?: number;
  /** Per second */
  manaRegen?: number;
  /** Only a few internal entries have it */
  cooldown?: number;
}

/** What is different in a mode: the `values` and `formulas` that change there, and a `description` and `markup` when the text changes */
export interface LeagueItemMode {
  /** The text with its numbers. Empty for items that only give stats */
  description?: string;
  /** `description` with the game's own tags, for colours, and a tag around every number */
  markup?: string;
  /** The numbers behind the text, as for an ability */
  values: Record<string, number[]>;
  /** The numbers behind the text, as for an ability */
  formulas?: Record<string, LeagueFormula>;
}

/** Runes and stat shards. See https://www.communitydragon.org/docs/league/item-numbers */
export interface LeagueRunesFile {
  /** Runes and stat shards */
  runes: LeagueRune[];
}

/** Runes. See https://www.communitydragon.org/docs/league/item-numbers#runes */
export interface LeagueRune {
  /** The same as in `v1/perks.json` and in match data */
  id: number;
  /** Translated */
  name: string;
  /** Path of the picture in the patch folder */
  icon: string;
  /** Id of its tree */
  tree?: number;
  /** Translated */
  treeName?: string;
  /** `keystone`, `1`, `2`, `3`, or `shard` for a stat shard. Runes without a row are old ones and internal entries */
  row?: "keystone" | "1" | "2" | "3" | "shard";
  /** Translated */
  summary?: string;
  /** The text with its numbers. Empty for items that only give stats */
  description: string;
  /** `description` with the game's own tags, for colours, and a tag around every number */
  markup?: string;
  /** Placeholders only the running game can fill. They are still in the text, as `@f1@` */
  live?: string[];
  /** The numbers behind the text, as for an ability */
  values?: Record<string, number[]>;
  /** The numbers behind the text, as for an ability */
  formulas?: Record<string, LeagueFormula>;
  /** What is different in a mode: the `values` and `formulas` that change there, and a `description` and `markup` when the text changes */
  modes?: Record<string, LeagueRuneMode>;
}

/** What is different in a mode: the `values` and `formulas` that change there, and a `description` and `markup` when the text changes */
export interface LeagueRuneMode {
  /** The text with its numbers. Empty for items that only give stats */
  description?: string;
  /** `description` with the game's own tags, for colours, and a tag around every number */
  markup?: string;
  /** The numbers behind the text, as for an ability */
  values: Record<string, number[]>;
  /** The numbers behind the text, as for an ability */
  formulas?: Record<string, LeagueFormula>;
}

/** Augments of Arena and ARAM: Mayhem. See https://www.communitydragon.org/docs/league/item-numbers */
export interface LeagueAugmentsFile {
  /** Augments of Arena and ARAM: Mayhem */
  augments: LeagueAugment[];
  words?: LeagueWord[];
}

/** Augments. See https://www.communitydragon.org/docs/league/item-numbers#augments */
export interface LeagueAugment {
  /** The value in match data */
  id: number;
  /** Internal name, the same in every language */
  alias: string;
  /** Translated */
  name: string;
  /** `silver`, `gold`, `prismatic` or `eventchoice` */
  rarity: "silver" | "gold" | "prismatic" | "eventchoice";
  /** Paths of the pictures. They are white on a transparent background */
  icon: string;
  /** Paths of the pictures. They are white on a transparent background */
  iconLarge: string;
  /** `damage`, `utility`, `resilience`, `speed`… */
  tags: string[];
  /** `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `KIWI_JADE` (Mayhem with the items of Classic Rift) */
  playedIn: ("CHERRY" | "KIWI" | "KIWI_JADE" | (string & {}))[];
  /** How often you can upgrade it, counted from 1 */
  levels: number;
  /** Translated */
  summary?: string;
  /** The text with its numbers. Empty for items that only give stats */
  description: string;
  /** `description` with the game's own tags, for colours, and a tag around every number */
  markup?: string;
  /** Placeholders only the running game can fill. They are still in the text, as `@f1@` */
  live?: string[];
  /** The numbers behind the text, as for an ability */
  values?: Record<string, number[]>;
  /** The numbers behind the text, as for an ability */
  formulas?: Record<string, LeagueFormula>;
  /** What is different in a mode: the `values` and `formulas` that change there, and a `description` and `markup` when the text changes */
  modes?: Record<string, LeagueAugmentMode>;
}

/** What is different in a mode: the `values` and `formulas` that change there, and a `description` and `markup` when the text changes */
export interface LeagueAugmentMode {
  /** The text with its numbers. Empty for items that only give stats */
  description?: string;
  /** `description` with the game's own tags, for colours, and a tag around every number */
  markup?: string;
  /** The numbers behind the text, as for an ability */
  values: Record<string, number[]>;
  /** The numbers behind the text, as for an ability */
  formulas?: Record<string, LeagueFormula>;
}

/** Find things by name. See https://www.communitydragon.org/docs/league/README */
export interface LeagueNamesFile {
  /** Find things by name */
  names: LeagueName[];
  moreSearch?: boolean;
}

/** Fields. See https://www.communitydragon.org/docs/league/names#fields */
export interface LeagueName {
  /** `champion`, `ability`, `item`, `rune` or `augment` */
  kind: "champion" | "ability" | "item" | "rune" | "augment";
  /** What it is called in the other files: `ahri`, or the id of an item, rune or augment. An ability has the key of its champion */
  key: string;
  /** Only for abilities: `P` for the passive, `Q`, `W`, `E` or `R` */
  slot?: "P" | "Q" | "W" | "E" | "R";
  /** Translated */
  name: string;
  /** The English name, when it is a different one */
  english?: string;
  /** Other words to search for, such as nicknames, short names, pinyin and initials */
  search?: string[];
  /** A champion's title, the champion of an ability, or the tree of a rune */
  about?: string;
  /** Path of the picture in the patch folder */
  icon: string;
}

/** Every map with its corners and its minimap pictures. In all languages. See https://www.communitydragon.org/docs/league/map-places */
export interface LeagueMapsFile {
  version: string;
  /** Every map with its corners and its minimap pictures. In all languages */
  maps: LeagueMap[];
  monsters: Record<string, string>;
}

/** Fields of the maps. See https://www.communitydragon.org/docs/league/map-places#fields-of-the-maps */
export interface LeagueMap {
  /** `mapId` in match data */
  id: number;
  /** The game's folder: `map11` */
  key: string;
  /** Translated */
  name: string;
  /** Which of the `versions` a normal match uses */
  version: string | null;
  /** Code names of the modes that use this map */
  modes: string[];
  /** The game's numbers for the maps of the dragons: `"2"` is Infernal. The 3D maps use them */
  layers: Record<string, string>;
  versions: LeagueMapVersion[];
}

/** Fields of the maps. See https://www.communitydragon.org/docs/league/map-places#fields-of-the-maps */
export interface LeagueMapVersion {
  /** `base_srx` is Summoner's Rift as you know it. The others are from events and modes */
  version: string | null;
  /** The corners `low` and `high`, each with `x` and `y` */
  bounds: LeagueMapBounds | null;
  /** Its pictures. The first one is the normal one */
  minimaps: LeagueMinimap[];
  /** Which list in `places.json` belongs to it */
  places: string | null;
  /** Which entry in `areas.json` belongs to it */
  areas?: string | null;
}

/** The corners `low` and `high`, each with `x` and `y` */
export interface LeagueMapBounds {
  /** The corners `low` and `high`, each with `x` and `y` */
  low: number[];
  /** The corners `low` and `high`, each with `x` and `y` */
  high: number[];
}

/** Fields of the maps. See https://www.communitydragon.org/docs/league/map-places#fields-of-the-maps */
export interface LeagueMinimap {
  /** Path in the folder of the patch: `https://raw.communitydragon.org/16.24/` and the `picture` */
  picture: string;
  /** `base` is the map before a dragon changes it. `mountain`, `ocean`, `cloud` and `hextech` are after that. Older patches have `infernal` and `chemtech` too */
  layer: string | null;
  /** Which shape Baron's pit has, 1 to 3 */
  pit: number | null;
  /** How large the game draws the picture on the ground. For the formula you need `bounds` */
  size: number[] | null;
}

/** Every unit of the patch. See https://www.communitydragon.org/docs/league/units */
export interface LeagueUnitsFile {
  version: string;
  /** Every unit of the patch */
  units: LeagueUnit[];
  maps: Record<string, string>;
}

/** Units. See https://www.communitydragon.org/docs/league/units#units */
export interface LeagueUnit {
  /** The same in every patch. It is also the name of its folder in `game/data/characters/` */
  id: string;
  /** The same name in the game's own spelling, `SRU_Gromp` */
  key: string;
  /** Translated. Units without a text in the game have their `key` in words */
  name: string;
  /** Only there when it differs from `name` */
  englishName?: string;
  /** Other Chinese names, pinyin or initials */
  search?: string[];
  /** `monster`, `minion`, `turret`, `structure`, `plant`, `ward`, `pet`, `champion` (another form of one) or `other` */
  kind: "monster" | "minion" | "turret" | "structure" | "plant" | "ward" | "pet" | "champion" | "other";
  /** The game's own words for it, such as `Monster_Large` */
  tags: string[];
  /** The maps it is on. Empty when no map lists it */
  maps: number[];
  /** For a copy that only one mode uses: the mode */
  mode?: string;
  /** Where it stands */
  camps?: LeagueUnitCamp[];
  /** Its numbers */
  stats: LeagueUnitStats;
  /** Other sets of the same numbers, by the game's name for them: `swiftplay` and `urf` are modes, `sr_outer` and `sr_inhibitor` are the turrets of a lane */
  variants?: Record<string, LeagueUnitStats>;
  /** Paths of its portraits in the patch folder */
  square?: string;
  /** Paths of its portraits in the patch folder */
  circle?: string;
  /** Path of its icon on the minimap */
  minimapIcon?: string;
  /** Path of its 3D model */
  model?: string;
  /** `true` when the one who kills it also gets a share of the gold for champions nearby */
  localGoldSplitWithLastHitter?: boolean;
  /** The game's own switches for it, as one number */
  flags?: number;
}

/** Camps. See https://www.communitydragon.org/docs/league/units#camps */
export interface LeagueUnitCamp {
  /** The same as in Places on the map */
  id: string;
  map: number;
  /** Which version of the map */
  version: string;
  /** `[x, z]`, as in match data */
  position: number[];
  /** The game's own names, in English */
  name: string;
  /** The game's own names, in English */
  icon: string;
  /** The level it starts at */
  level?: number;
  /** Seconds into the match after which it does not come back */
  stop?: number;
}

/** Stats. See https://www.communitydragon.org/docs/league/units#stats */
export interface LeagueUnitStats {
  healthPerLevel?: number;
  healthRegenPerLevel?: number;
  attackDamagePerLevel?: number;
  armorPerLevel?: number;
  magicResistPerLevel?: number;
  attackSpeedPerLevel?: number;
  manaPerLevel?: number;
  manaRegenPerLevel?: number;
  health?: number;
  mana?: number;
  /** Per second. The game shows five times as much, the HP5 and MP5 of a wiki */
  healthRegen?: number;
  /** Per second. The game shows five times as much, the HP5 and MP5 of a wiki */
  manaRegen?: number;
  attackDamage?: number;
  armor?: number;
  magicResist?: number;
  /** Attacks per second */
  attackSpeed?: number;
  /** What bonus attack speed counts from */
  attackSpeedRatio?: number;
  /** 2 is 200 % */
  critDamage?: number;
  /** In game units */
  attackRange?: number;
  /** In game units */
  moveSpeed?: number;
  /** For the one who kills it */
  goldGiven?: number;
  /** Gold for champions nearby, and how near */
  goldGivenNearby?: number;
  /** Gold for champions nearby, and how near */
  goldRadius?: number;
  /** For everyone in the team */
  globalGoldGiven?: number;
  /** For champions nearby and for everyone in the team */
  experienceGiven?: number;
  /** For champions nearby and for everyone in the team */
  globalExperienceGiven?: number;
  /** How near they have to be */
  experienceRadius?: number;
  /** What it adds to the creep score */
  minionScore?: number;
  /** Radius used for pathfinding, in game units */
  collisionRadius?: number;
  /** Explicit override for the gameplay collision radius, in game units. Omitted when the game uses its default */
  gameplayRadius?: number;
  /** Radius of the area you can select, in game units */
  selectionRadius?: number;
  /** Height of the area you can select, in game units */
  selectionHeight?: number;
  /** How far the unit looks for a target, in game units */
  acquisitionRange?: number;
  /** How far the unit sees, in game units */
  sightRadius?: number;
}

/** Skins with their chromas and pictures. See https://www.communitydragon.org/docs/league/collection */
export interface LeagueSkinsFile {
  /** The patch that the file is from: `16.24`, also in `latest`. In `pbe` it is `pbe` */
  version: string;
  /** Skins with their chromas and pictures */
  skins: LeagueSkin[];
  /** Only in the skins: the picture of each rarity */
  words?: LeagueSkinWord[];
}

/** Skins. See https://www.communitydragon.org/docs/league/collection#skins */
export interface LeagueSkin {
  /** The number of the champion × 1000 and the number of the skin */
  id: number;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** The name in the files, in small letters: `monkeyking`. It is the `alias` of the champions */
  champion: string;
  /** Translated: Wukong */
  championName: string;
  /** What the champion looks like without a skin */
  isBase: boolean;
  /** In the legacy vault. `null` before `7.14` */
  isLegacy: boolean | null;
  /** `rare`, `epic`, `legendary`, `mythic`, `ultimate`, `exalted` or `transcendent` */
  rarity: "rare" | "epic" | "legendary" | "mythic" | "ultimate" | "exalted" | "transcendent" | null;
  /** An object with `id`, `name` and `picture` in `zh_cn`: China has its own */
  regionRarity: LeagueSkinRegionRarity | null;
  /** Small signs with `name` and `picture`. Empty but in `zh_cn` */
  emblems: LeagueSkinEmblem[];
  /** The first patch with it */
  since: string | null;
  /** Ids of the skin lines */
  lines: number[];
  /** What is new about it. The game says it for very few */
  features: string[];
  /** What it has of its own: `voice`, `sounds`, `recall`, `animations`, `effects`, `icons`. Empty for the base skin and before 8.2 */
  own?: ("voice" | "sounds" | "recall" | "animations" | "effects" | "icons" | (string & {}))[];
  /** The full splash art, 1215 × 717 for most skins */
  splash: string | null;
  /** The champion in the middle, 1280 × 720 for most skins. It is cut differently from `splash` */
  centered: string | null;
  /** A square part of it */
  tile: string | null;
  /** The tall picture of the loading screen */
  loading: string | null;
  /** The same with the old border */
  loadingOld: string | null;
  /** The skin itself, drawn like its chromas. `null` for skins without chromas */
  chromaPicture: string | null;
  /** Borders for the loading screen */
  borders: string[];
  /** Videos: `splash`, `centered` and `card`. Each can be `null` */
  animated: LeagueSkinAnimated | null;
  /** A link to a video */
  youtube: string | null;
  /** The folder with the model and the textures. `null` where a patch has none */
  folder: string | null;
  /** Videos of its abilities */
  previews: LeagueSkinPreview[];
  chromas: LeagueSkinChroma[];
  /** The forms of a skin that changes */
  tiers: LeagueSkinTier[];
}

/** An object with `id`, `name` and `picture` in `zh_cn`: China has its own */
export interface LeagueSkinRegionRarity {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: number;
  /** Translated */
  name: string;
  /** Path of a picture */
  picture: string;
}

/** Small signs with `name` and `picture`. Empty but in `zh_cn` */
export interface LeagueSkinEmblem {
  /** Translated */
  name: string;
  /** Path of a picture */
  picture: string;
}

/** Videos: `splash`, `centered` and `card`. Each can be `null` */
export interface LeagueSkinAnimated {
  /** Videos: `splash`, `centered` and `card`. Each can be `null` */
  splash: string | null;
  /** Videos: `splash`, `centered` and `card`. Each can be `null` */
  centered: string;
  /** Videos: `splash`, `centered` and `card`. Each can be `null` */
  card: string | null;
}

/** A preview. See https://www.communitydragon.org/docs/league/collection#skins */
export interface LeagueSkinPreview {
  /** Translated */
  name: string;
  /** Empty for all of them so far */
  description: string;
  /** A small picture of the ability */
  icon: string;
  /** `.webm` */
  video: string;
}

/** A chroma. See https://www.communitydragon.org/docs/league/collection#skins */
export interface LeagueSkinChroma {
  /** Counts with the skins of the champion */
  id: number;
  /** "K/DA Ahri (Ahri-versary)" */
  name: string;
  /** What stands in brackets in the name */
  colour: string;
  /** One or two colours for the button, such as `#2e38c4` */
  colours: string[];
  /** Many came long after their skin */
  since: string | null;
  /** How players got it. Often empty */
  description: string;
  /** Path of a picture */
  picture: string;
}

/** A tier. See https://www.communitydragon.org/docs/league/collection#skins */
export interface LeagueSkinTier {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: number;
  /** Translated */
  name: string;
  shortName: string;
  /** Translated */
  description: string;
  /** Counted from 1 */
  tier: number;
  /** As above */
  splash: string;
  /** As above */
  centered: string;
  /** As above */
  tile: string;
  /** As above */
  loading: string;
  /** As above */
  loadingOld: string | null;
  /** A link to a video. No tier has one so far */
  youtube: null;
  /** As above */
  borders: string[];
  /** As above */
  animated: LeagueSkinTierAnimated | null;
  /** As above */
  folder: string;
}

/** As above */
export interface LeagueSkinTierAnimated {
  splash: string;
  centered: string;
  card: string | null;
}

/** A word. See https://www.communitydragon.org/docs/league/collection#skins */
export interface LeagueSkinWord {
  /** `rarity` */
  kind: string;
  /** The `rarity` of the skins */
  id: string;
  /** Empty, as the client's files have no names for them */
  name: string;
  /** Path of the gem */
  icon: string;
}

/** Skin lines, such as Star Guardian, and their universes. See https://www.communitydragon.org/docs/league/collection */
export interface LeagueLinesFile {
  /** The patch that the file is from: `16.24`, also in `latest`. In `pbe` it is `pbe` */
  version: string;
  /** Skin lines, such as Star Guardian, and their universes */
  lines: LeagueLine[];
}

/** Skin lines. See https://www.communitydragon.org/docs/league/collection#skin-lines */
export interface LeagueLine {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: number;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** A few lines were only made after their first skins */
  since: string | null;
  /** What it belongs to, with `id`, `name` and `description`. Can be none or several */
  universes: LeagueLineUniverse[];
  /** Ids of the skins */
  skins: number[];
}

/** What it belongs to, with `id`, `name` and `description`. Can be none or several */
export interface LeagueLineUniverse {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: number;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
}

/** Summoner icons. See https://www.communitydragon.org/docs/league/collection */
export interface LeagueIconsFile {
  /** The patch that the file is from: `16.24`, also in `latest`. In `pbe` it is `pbe` */
  version: string;
  /** Summoner icons */
  icons: LeagueIcon[];
}

/** An icon. See https://www.communitydragon.org/docs/league/collection#icons-emotes-and-wards */
export interface LeagueIcon {
  /** What the Riot API calls `profileIconId` */
  id: number;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** When it came. Not known for all, and for none before `8.13` */
  year: number | null;
  /** No longer available. `null` before `8.14` */
  isLegacy: boolean | null;
  /** The first patch with it */
  since: string | null;
  /** Names of the sets it belongs to */
  sets: string[];
  /** `event`, `team` and `region` */
  esports: LeagueIconEsports | null;
  /** Path of a picture */
  picture: string;
}

/** `event`, `team` and `region` */
export interface LeagueIconEsports {
  /** `event`, `team` and `region` */
  event: string;
  /** `event`, `team` and `region` */
  team: string;
  /** `event`, `team` and `region` */
  region: string;
}

/** Emotes. See https://www.communitydragon.org/docs/league/collection */
export interface LeagueEmotesFile {
  /** The patch that the file is from: `16.24`, also in `latest`. In `pbe` it is `pbe` */
  version: string;
  /** Emotes */
  emotes: LeagueEmote[];
}

/** An emote. See https://www.communitydragon.org/docs/league/collection#icons-emotes-and-wards */
export interface LeagueEmote {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: number;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** The first patch with it */
  since: string;
  /** Who is on it, with `id` and `name` */
  champions: LeagueEmoteChampion[];
  /** Path of a picture */
  picture: string;
}

/** Who is on it, with `id` and `name` */
export interface LeagueEmoteChampion {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: string;
  /** Translated */
  name: string;
}

/** Ward skins. See https://www.communitydragon.org/docs/league/collection */
export interface LeagueWardsFile {
  /** The patch that the file is from: `16.24`, also in `latest`. In `pbe` it is `pbe` */
  version: string;
  /** Ward skins */
  wards: LeagueWard[];
}

/** A ward. See https://www.communitydragon.org/docs/league/collection#icons-emotes-and-wards */
export interface LeagueWard {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: number;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** No longer available. `null` before `8.14` */
  isLegacy: boolean | null;
  /** The first patch with it */
  since: string | null;
  /** Names of the sets it belongs to */
  sets: string[];
  /** Path of a picture */
  picture: string | null;
  /** Its shadow, to put underneath */
  shadow: string | null;
}

/** Banners of the profile, and the prizes of Clash. See https://www.communitydragon.org/docs/league/collection */
export interface LeagueBannersFile {
  /** The patch that the file is from: `16.24`, also in `latest`. In `pbe` it is `pbe` */
  version: string;
  /** Banners of the profile, and the prizes of Clash */
  banners: LeagueBanner[];
}

/** A banner. See https://www.communitydragon.org/docs/league/collection#banners-trophies-and-finishers */
export interface LeagueBanner {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: string;
  /** `banner` for the profile, `flag` and `frame` for Clash */
  type: "banner" | "flag" | "frame";
  /** Empty for the prizes of Clash and the ranks */
  name: string;
  /** Empty for all of them so far */
  description: string;
  /** `gold`, for the banner of a rank */
  rank: string | null;
  /** `Noxus`, for a flag of Clash. Only in English */
  theme: string;
  /** The level of a flag or a frame */
  level: number | null;
  /** The first patch with it */
  since: string | null;
  /** Path of a picture */
  picture: string;
}

export interface LeagueTrophiesFile {
  version: string;
  trophies: LeagueTrophy[];
}

/** A trophy. See https://www.communitydragon.org/docs/league/collection#banners-trophies-and-finishers */
export interface LeagueTrophy {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: string;
  /** `trophy` or `pedestal` */
  type: "trophy" | "pedestal";
  /** Always empty */
  name: string;
  /** `Noxus`. Only in English */
  theme: string;
  /** How many teams the tournament had: 4, 8 or 16. `null` for the first trophy and for pedestals */
  teams: number | null;
  /** The level of a pedestal */
  level: number | null;
  /** The first patch with it */
  since: string;
  /** Path of a picture */
  picture: string;
}

/** Nexus finishers. See https://www.communitydragon.org/docs/league/collection */
export interface LeagueFinishersFile {
  /** The patch that the file is from: `16.24`, also in `latest`. In `pbe` it is `pbe` */
  version: string;
  /** Nexus finishers */
  finishers: LeagueFinisher[];
}

/** A finisher. See https://www.communitydragon.org/docs/league/collection#banners-trophies-and-finishers */
export interface LeagueFinisher {
  /** Riot's number, the same in every patch and language. Banners and trophies have a name like `flag-noxus-2`, as Riot has no number for them */
  id: number;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** The first patch with it */
  since: string;
  /** A square one and a wide one */
  icon: string;
  /** A square one and a wide one */
  picture: string;
  /** `.webm` */
  video: string;
}

/** Only the names of all of them, for a search box. See https://www.communitydragon.org/docs/league/collection */
export interface LeagueCollectiblesFile {
  /** The patch that the file is from: `16.24`, also in `latest`. In `pbe` it is `pbe` */
  version: string;
  names: LeagueCollectible[];
}

/** Names. See https://www.communitydragon.org/docs/league/collection#names */
export interface LeagueCollectible {
  /** `skin`, `line`, `icon`, `emote`, `ward`, `banner`, `trophy` or `finisher` */
  kind: "skin" | "line" | "icon" | "emote" | "ward" | "banner" | "trophy" | "finisher";
  /** Its `id` in the other files, always as text */
  key: string;
  /** Translated */
  name: string;
  /** The English name, when it is a different one */
  english?: string;
  /** Only in `zh_cn`: the name in pinyin, and the first letters when it is short */
  search?: string[];
  /** The champion of a skin or an emote, or the set of an icon or a ward. Empty for the others */
  about: string;
  icon: string | null;
}

/** `texts`, a dictionary from text key to wording in that language. See https://www.communitydragon.org/docs/league/interface */
export interface LeagueInterfaceFile {
  texts: Record<string, string>;
}

/** Champions with the stats and the ability for one, two and three stars, and for four where they can get there. See https://www.communitydragon.org/docs/games/tft-numbers */
export interface TftChampionsFile {
  /** The number of the set */
  set: number;
  /** Champions with the stats and the ability for one, two and three stars, and for four where they can get there */
  champions: TftChampion[];
}

/** Champions. See https://www.communitydragon.org/docs/games/tft-numbers#champions */
export interface TftChampion {
  /** A short name, the same in every language. The files name each other by it */
  key: string;
  /** What the Riot API and the big data file call it */
  id: string;
  /** Translated */
  name: string;
  /** Its place in the shop, from 1 to 5. The odds and the colour of its frame go by it */
  cost: number;
  /** What it costs in gold. Mostly the same as `cost`, but Baron Nashor, Rakan, Smeech and Sona of set 19 have a cost of 5 and a price of 7 */
  price?: number;
  /** What it sells for with one, two and three stars */
  sellsFor?: number[];
  /** How many of it all players share. It can be `null`: set 18 has champions with a second form that the shop never offers, such as Elise's spider. Their `id` and `cost` look like those of any other champion, so `copies` is the field to check */
  copies: number | null;
  /** What a player has to do before the shop offers it. `null` for champions that are there from the start */
  unlock?: TftChampionUnlock | null;
  /** Its number in the codes of the team planner */
  plannerCode?: number;
  /** `APCaster`, `ADTank`… */
  role: string | null;
  /** Keys of its traits */
  traits: string[];
  /** Paths of the pictures */
  icon: string;
  /** Paths of the pictures */
  portrait: string | null;
  /** Paths of the pictures */
  splash: string;
  /** Its base stats */
  stats: TftChampionStats;
  /** Its ability: `name`, `icon` and the text */
  ability: TftChampionAbility;
  /** Its numbers with four stars. Left out in sets where it cannot get there */
  fourthStar?: TftChampionFourthStar;
}

/** Champions to unlock. See https://www.communitydragon.org/docs/games/tft-numbers#champions-to-unlock */
export interface TftChampionUnlock {
  /** All of it as one text, one line for each condition. True Damage Akali has to be unlocked too, but the files do not say how: these three are `null` for her */
  description: string | null;
  /** All of it as one text, one line for each condition. True Damage Akali has to be unlocked too, but the files do not say how: these three are `null` for her */
  markup: string | null;
  /** The conditions one by one */
  conditions: TftChampionUnlockCondition[] | null;
  /** The level a player must have */
  level?: number;
  /** The same fields for Double Up, where it is different there: Janna needs 20 interest, not 25 */
  doubleUp?: TftChampionUnlockDoubleUp;
}

/** Champions to unlock. See https://www.communitydragon.org/docs/games/tft-numbers#champions-to-unlock */
export interface TftChampionUnlockCondition {
  /** Its own text */
  description: string;
  /** Its own text */
  markup: string;
  /** The numbers in that text by their names */
  values: Record<string, number[]>;
  /** The number the game counts to. It can be another one than in the text: for "2-star Ziggs with 1 item" it is one Ziggs */
  required: number;
  /** Keys of what it is about */
  champions?: string[];
  /** Keys of what it is about */
  traits?: string[];
  /** Keys of what it is about */
  items?: string[];
  /** How many stars the champion needs */
  stars?: number;
  /** It has to happen before this `stage` and `round` */
  before?: TftChampionUnlockConditionBefore;
  /** Keys of champions that lock this one when a player unlocks them first */
  blockedBy?: string[];
}

/** It has to happen before this `stage` and `round` */
export interface TftChampionUnlockConditionBefore {
  /** It has to happen before this `stage` and `round` */
  stage: number;
  /** It has to happen before this `stage` and `round` */
  round: number;
}

/** The same fields for Double Up, where it is different there: Janna needs 20 interest, not 25 */
export interface TftChampionUnlockDoubleUp {
  /** The text with its numbers. `90/135/200` are the numbers of one, two and three stars */
  description: string;
  /** The same with the game's own tags, for colours, and a tag around every number */
  markup: string;
  conditions: TftChampionUnlockDoubleUpCondition[];
}

export interface TftChampionUnlockDoubleUpCondition {
  /** The text with its numbers. `90/135/200` are the numbers of one, two and three stars */
  description: string;
  /** The same with the game's own tags, for colours, and a tag around every number */
  markup: string;
  /** Every number by the name the game has for it: a list with one number, or one for each star */
  values: Record<string, number[]>;
  required: number;
  champions: string[];
}

/** Champions. See https://www.communitydragon.org/docs/games/tft-numbers#champions */
export interface TftChampionStats {
  /** For one, two and three stars. `null` for the few whose health is not in the files, such as Tibbers */
  health: number[] | null;
  /** For one, two and three stars */
  attackDamage: (number | null)[];
  /** Attacks per second */
  attackSpeed: number;
  /** The same for any number of stars */
  armor: number | null;
  /** The same for any number of stars */
  magicResist: number;
  /** What a cast needs */
  mana: number;
  /** What it starts a round with */
  startingMana: number;
  /** In hexes */
  range: number;
  /** `0.25` is 25% */
  critChance: number;
  /** `1.4` is 140% */
  critDamage: number;
}

/** Its ability: `name`, `icon` and the text */
export interface TftChampionAbility {
  /** Translated */
  name: string | null;
  /** Path of the picture */
  icon: string;
  /** The text with its numbers. `90/135/200` are the numbers of one, two and three stars */
  description: string;
  /** The same with the game's own tags, for colours, and a tag around every number */
  markup: string;
  /** Every number by the name the game has for it: a list with one number, or one for each star */
  values: Record<string, number[]>;
  /** Placeholders only a running match can fill, such as damage that grows with the stage. They are still in the text, as `@Name@` */
  live?: string[];
}

/** The fourth star. See https://www.communitydragon.org/docs/games/tft-numbers#the-fourth-star */
export interface TftChampionFourthStar {
  /** What takes it there, one entry for each way */
  how: TftChampionFourthStarHow[];
  /** Its `health` and `attackDamage` with four stars. The other stats are the same for any number of stars */
  stats: TftChampionFourthStarStats;
  /** The text of its ability with the numbers of four stars. `values` has a list with one number for each name */
  ability: TftChampionFourthStarAbility;
}

/** The fourth star. See https://www.communitydragon.org/docs/games/tft-numbers#the-fourth-star */
export interface TftChampionFourthStarHow {
  augment?: string;
  /** Key of the trait that does it. When an augment does it the field is `augment`, and for an item it would be `item` */
  trait?: string;
  /** For a trait, the `units` of the level whose text says so, such as `21` */
  units?: number;
  /** The sentence of the game that says so */
  description: string;
}

/** The fourth star. See https://www.communitydragon.org/docs/games/tft-numbers#the-fourth-star */
export interface TftChampionFourthStarStats {
  /** `null` when the files do not have it */
  health: number | null;
  /** `null` when the files do not have it */
  attackDamage: number | null;
}

/** The fourth star. See https://www.communitydragon.org/docs/games/tft-numbers#the-fourth-star */
export interface TftChampionFourthStarAbility {
  /** Every number by the name the game has for it: a list with one number, or one for each star */
  values: Record<string, number[]>;
  /** Placeholders only a running match can fill, such as damage that grows with the stage. They are still in the text, as `@Name@` */
  live?: string[];
  /** `null` when a number in the text is not known for four stars */
  description: string | null;
  /** `null` when a number in the text is not known for four stars */
  markup: string | null;
}

/** Traits with what each level does. See https://www.communitydragon.org/docs/games/tft-numbers */
export interface TftTraitsFile {
  /** The number of the set */
  set: number;
  /** Traits with what each level does */
  traits: TftTrait[];
}

/** Traits. See https://www.communitydragon.org/docs/games/tft-numbers#traits */
export interface TftTrait {
  /** A short name, the same in every language. The files name each other by it */
  key: string;
  /** What the Riot API and the big data file call it */
  id: string;
  /** Translated */
  name: string;
  /** Path of the picture. It is white on a transparent background */
  icon: string;
  /** It belongs to a single champion */
  isUnique: boolean;
  /** The whole text */
  description: string;
  /** The text without what each level does */
  intro: string;
  /** What it does with more and more champions */
  levels: TftTraitLevel[];
  /** Keys of the champions that have it */
  champions: string[];
  /** For a trait that other champions get in each match, such as Collab in set 19: all the groups of champions the game picks one from. Those in `champions` always have it */
  lineUps?: string[][];
  /** Placeholders only a running match can fill, such as damage that grows with the stage. They are still in the text, as `@Name@` */
  live?: string[];
}

/** A level. See https://www.communitydragon.org/docs/games/tft-numbers#traits */
export interface TftTraitLevel {
  /** Placeholders only a running match can fill, such as damage that grows with the stage. They are still in the text, as `@Name@` */
  live?: string[];
  /** How many it takes. The highest number can be there twice: the prismatic level asks for something more, which its text or the game says. A trait with two sides has the levels of both, one side after the other: True Damage has 3, 5, 5, 3, 5, 5 */
  units: number;
  /** The last number before the next level, `null` for the highest */
  upTo: number | null;
  /** `champions`, or `stars` for a trait that counts the stars of its champions */
  counts: "champions" | "stars";
  /** `bronze`, `silver`, `gold`, `prismatic` or `unique` */
  style: "bronze" | "silver" | "gold" | "prismatic" | "unique";
  /** What this level does */
  description: string;
  /** What this level does */
  markup: string;
  /** Its numbers */
  values: Record<string, number[]>;
}

/** Components, finished items, emblems, radiant items, artifacts and the rest. See https://www.communitydragon.org/docs/games/tft-numbers */
export interface TftItemsFile {
  /** The number of the set */
  set: number;
  /** Components, finished items, emblems, radiant items, artifacts and the rest */
  items: TftItem[];
}

/** Items. See https://www.communitydragon.org/docs/games/tft-numbers#items */
export interface TftItem {
  /** A short name, the same in every language. The files name each other by it */
  key: string;
  /** What the Riot API and the big data file call it */
  id: string;
  /** Translated */
  name: string;
  /** Path of the picture */
  icon: string;
  /** `component`, `craftable` (made of two components), `emblem`, `radiant`, `artifact`, `support`, `consumable` or `special`. A set can have kinds of its own, such as `prismatic quest item` in set 19, `temporary` in set 18 and `shadow` in set 5 */
  kind: "component" | "craftable" | "emblem" | "radiant" | "artifact" | "support" | "consumable" | "special" | "prismatic quest item" | "temporary" | "shadow" | (string & {});
  /** What it gives */
  stats: TftItemStats;
  /** Keys of the two components */
  from: string[];
  /** Keys of what it is a part of */
  to: string[];
  /** A champion can hold only one */
  isUnique: boolean;
  /** The id it had in League's client: `TFT_Item_BlueBuff` for `DA_BlueBuff` */
  formerId?: string;
  /** The key of the trait an emblem gives */
  trait?: string;
  /** The key of its radiant version */
  radiant?: string;
  /** The key of the plain version of a radiant item */
  normal?: string;
  /** The text with its numbers. `90/135/200` are the numbers of one, two and three stars */
  description: string;
  /** The same with the game's own tags, for colours, and a tag around every number */
  markup: string;
  /** Every number by the name the game has for it: a list with one number, or one for each star */
  values: Record<string, number[]>;
  /** Placeholders only a running match can fill, such as damage that grows with the stage. They are still in the text, as `@Name@` */
  live?: string[];
}

/** Items. See https://www.communitydragon.org/docs/games/tft-numbers#items */
export interface TftItemStats {
  critDamage?: number;
  attackDamageFlat?: number;
  dodgeChance?: number;
  /** As the game shows it */
  health?: number;
  /** As the game shows it */
  armor?: number;
  /** As the game shows it */
  magicResist?: number;
  /** As the game shows it */
  mana?: number;
  /** As the game shows it */
  manaRegen?: number;
  /** A share, as all others: `0.6` is 60% */
  attackDamage?: number;
  /** A share, as all others: `0.6` is 60% */
  abilityPower?: number;
  /** A share, as all others: `0.6` is 60% */
  attackSpeed?: number;
  /** A share, as all others: `0.6` is 60% */
  critChance?: number;
  /** A share, as all others: `0.6` is 60% */
  omnivamp?: number;
  /** A share, as all others: `0.6` is 60% */
  durability?: number;
  /** A share, as all others: `0.6` is 60% */
  damageAmp?: number;
}

/** Augments with their tier. See https://www.communitydragon.org/docs/games/tft-numbers */
export interface TftAugmentsFile {
  /** The number of the set */
  set: number;
  /** Augments with their tier */
  augments: TftAugment[];
}

/** Augments. See https://www.communitydragon.org/docs/games/tft-numbers#augments */
export interface TftAugment {
  /** A short name, the same in every language. The files name each other by it */
  key: string;
  /** What the Riot API and the big data file call it */
  id: string;
  /** Translated */
  name: string;
  /** Path of the picture */
  icon: string;
  /** `silver`, `gold` or `prismatic` */
  tier: "silver" | "gold" | "prismatic" | null;
  /** Keys of the traits it is for */
  traits: string[];
  /** The id it had in League's client */
  formerId?: string;
  /** The text with its numbers. `90/135/200` are the numbers of one, two and three stars */
  description: string;
  /** The same with the game's own tags, for colours, and a tag around every number */
  markup: string;
  /** Every number by the name the game has for it: a list with one number, or one for each star */
  values: Record<string, number[]>;
  /** Placeholders only a running match can fill, such as damage that grows with the stage. They are still in the text, as `@Name@` */
  live?: string[];
}

/** Only the names of all of them, for a search box. See https://www.communitydragon.org/docs/games/tft-numbers */
export interface TftNamesFile {
  /** The number of the set */
  set: number;
  /** Only the names of all of them, for a search box */
  names: TftName[];
}

/** Names. See https://www.communitydragon.org/docs/games/tft-numbers#names */
export interface TftName {
  /** `champion`, `ability`, `trait`, `item` or `augment` */
  kind: "champion" | "ability" | "trait" | "item" | "augment";
  /** Its key in the other files. An ability has the key of its champion */
  key: string;
  /** Translated */
  name: string;
  /** The English name, when it is a different one */
  english?: string;
  /** Other words to search for, such as nicknames, short names, pinyin and initials */
  search?: string[];
  /** The traits of a champion, or the champion of an ability */
  about?: string;
  /** Only for augments */
  tier?: "silver" | "gold" | "prismatic";
  /** Path of the picture */
  icon: string;
}

/** What the sets of the TFT client are called, the newest first: `Prismatic Tour` for `19`. See https://www.communitydragon.org/docs/games/tft-numbers */
export interface TftSetsFile {
  /** What the sets of the TFT client are called, the newest first: `Prismatic Tour` for `19` */
  sets: TftSet[];
}

export interface TftSet {
  set: number;
  name: string;
}

/** Little Legends, Chibis and all other tacticians. Each star level has its own entry. See https://www.communitydragon.org/docs/games/tft-collectibles */
export interface TftLegendsFile {
  version: string;
  /** Little Legends, Chibis and all other tacticians. Each star level has its own entry */
  legends: TftLegend[];
}

/** A legend. See https://www.communitydragon.org/docs/games/tft-collectibles#fields */
export interface TftLegend {
  /** Short name for links, the same in every language. Use the kind with it */
  key: string;
  /** Riot's `ContentId`, also called `contentId` in League's lists */
  id: string;
  /** The number within this kind. An icon can have number `0` */
  itemId: number;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  name: string | null;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  description: string | null;
  /** The game's word in lowercase, such as `standard`, `legendary`, `mythic`, `prestige` or `exalted`. A catalog entry without a rarity has `standard` */
  rarity: "standard" | "legendary" | "mythic" | "prestige" | "exalted" | (string & {});
  /** The level the game gives it. `null` when it gives none */
  stars: number | null;
  /** The family it belongs to: `key` (short name of the family), `id` (its number) and `name` (its translated name) */
  species: TftCollectibleGroup | null;
  /** Features: `key` (the game's word) and `name` (translated) */
  tags: TftCollectibleTag[];
  /** Large and small square pictures. When there is only one, both paths lead to it */
  picture: string | null;
  /** Large and small square pictures. When there is only one, both paths lead to it */
  icon: string | null;
  /** Round picture */
  circleIcon: string | null;
  /** Picture on the pass */
  rewardIcon: string | null;
  /** Look up this key in `models.json`. It is `null` until the model is available for this build */
  model: string | null;
}

/** The family it belongs to: `key` (short name of the family), `id` (its number) and `name` (its translated name) */
export interface TftCollectibleGroup {
  /** short name of the family */
  key: string;
  /** its number */
  id: number;
  /** its translated name */
  name: string;
}

/** Features: `key` (the game's word) and `name` (translated) */
export interface TftCollectibleTag {
  /** the game's word */
  key: string;
  /** translated */
  name: string;
}

/** Arenas. See https://www.communitydragon.org/docs/games/tft-collectibles */
export interface TftArenasFile {
  version: string;
  /** Arenas */
  arenas: TftArena[];
}

export interface TftArena {
  /** Short name for links, the same in every language. Use the kind with it */
  key: string;
  /** Riot's `ContentId`, also called `contentId` in League's lists */
  id: string;
  /** The number within this kind. An icon can have number `0` */
  itemId: number;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  name: string | null;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  description: string | null;
  /** The game's word in lowercase, such as `standard`, `legendary`, `mythic`, `prestige` or `exalted`. A catalog entry without a rarity has `standard` */
  rarity: "standard" | "legendary" | "mythic" | "prestige" | "exalted" | (string & {});
  /** The level the game gives it. `null` when it gives none */
  stars: number | null;
  /** Features: `key` (the game's word) and `name` (translated) */
  tags: TftCollectibleTag[];
  /** Large and small square pictures. When there is only one, both paths lead to it */
  picture: string | null;
  /** Large and small square pictures. When there is only one, both paths lead to it */
  icon: string | null;
  /** Picture on the pass */
  rewardIcon: string | null;
  /** Look up this key in `models.json`. It is `null` until the model is available for this build */
  model: string | null;
  /** The group of an arena, boom or portal, with the same fields as `species`. It is missing or `null` when there is none */
  group: TftCollectibleGroup;
}

/** Booms, the effects when a player deals damage. See https://www.communitydragon.org/docs/games/tft-collectibles */
export interface TftBoomsFile {
  version: string;
  /** Booms, the effects when a player deals damage */
  booms: TftBoom[];
}

export interface TftBoom {
  /** Short name for links, the same in every language. Use the kind with it */
  key: string;
  /** Riot's `ContentId`, also called `contentId` in League's lists */
  id: string;
  /** The number within this kind. An icon can have number `0` */
  itemId: number;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  name: string | null;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  description: string | null;
  /** The game's word in lowercase, such as `standard`, `legendary`, `mythic`, `prestige` or `exalted`. A catalog entry without a rarity has `standard` */
  rarity: "standard" | "legendary" | "mythic" | "prestige" | "exalted" | (string & {});
  /** The level the game gives it. `null` when it gives none */
  stars: number | null;
  /** Features: `key` (the game's word) and `name` (translated) */
  tags: TftCollectibleTag[];
  /** Large and small square pictures. When there is only one, both paths lead to it */
  picture: string | null;
  /** Large and small square pictures. When there is only one, both paths lead to it */
  icon: string | null;
  /** Picture on the pass */
  rewardIcon: string | null;
  /** Look up this key in `models.json`. It is `null` until the model is available for this build */
  model: string | null;
  /** The group of an arena, boom or portal, with the same fields as `species`. It is missing or `null` when there is none */
  group: TftCollectibleGroup;
}

/** Portals, the way players travel to another board. See https://www.communitydragon.org/docs/games/tft-collectibles */
export interface TftPortalsFile {
  version: string;
  /** Portals, the way players travel to another board */
  portals: TftPortal[];
}

export interface TftPortal {
  /** Short name for links, the same in every language. Use the kind with it */
  key: string;
  /** Riot's `ContentId`, also called `contentId` in League's lists */
  id: string;
  /** The number within this kind. An icon can have number `0` */
  itemId: number;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  name: string | null;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  description: string | null;
  /** The game's word in lowercase, such as `standard`, `legendary`, `mythic`, `prestige` or `exalted`. A catalog entry without a rarity has `standard` */
  rarity: "standard" | "legendary" | "mythic" | "prestige" | "exalted" | (string & {});
  /** The level the game gives it. `null` when it gives none */
  stars: number | null;
  /** Features: `key` (the game's word) and `name` (translated) */
  tags: TftCollectibleTag[];
  /** Large and small square pictures. When there is only one, both paths lead to it */
  picture: string | null;
  /** Large and small square pictures. When there is only one, both paths lead to it */
  icon: string | null;
  /** Picture on the pass */
  rewardIcon: string | null;
  /** The group of an arena, boom or portal, with the same fields as `species`. It is missing or `null` when there is none */
  group: TftCollectibleGroup;
}

/** Emotes. See https://www.communitydragon.org/docs/games/tft-collectibles */
export interface TftEmotesFile {
  version: string;
  /** Emotes */
  emotes: TftEmote[];
}

export interface TftEmote {
  /** Short name for links, the same in every language. Use the kind with it */
  key: string;
  /** Riot's `ContentId`, also called `contentId` in League's lists */
  id: string;
  /** The number within this kind. An icon can have number `0` */
  itemId: number;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  name: string | null;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  description: string | null;
  /** The game's word in lowercase, such as `standard`, `legendary`, `mythic`, `prestige` or `exalted`. A catalog entry without a rarity has `standard` */
  rarity: "standard" | "legendary" | "mythic" | "prestige" | "exalted" | (string & {});
  /** The level the game gives it. `null` when it gives none */
  stars: number | null;
  /** Features: `key` (the game's word) and `name` (translated) */
  tags: TftCollectibleTag[];
  /** Large and small square pictures. When there is only one, both paths lead to it */
  picture: string | null;
  /** Large and small square pictures. When there is only one, both paths lead to it */
  icon: string | null;
  /** Picture on the pass */
  rewardIcon: string | null;
}

/** Profile icons. See https://www.communitydragon.org/docs/games/tft-collectibles */
export interface TftIconsFile {
  version: string;
  /** Profile icons */
  icons: TftIcon[];
}

export interface TftIcon {
  /** Short name for links, the same in every language. Use the kind with it */
  key: string;
  /** Riot's `ContentId`, also called `contentId` in League's lists */
  id: string;
  /** The number within this kind. An icon can have number `0` */
  itemId: number;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  name: string | null;
  /** The game's text in this language. Missing texts and internal keys give `null` */
  description: string | null;
  /** The game's word in lowercase, such as `standard`, `legendary`, `mythic`, `prestige` or `exalted`. A catalog entry without a rarity has `standard` */
  rarity: "standard" | "legendary" | "mythic" | "prestige" | "exalted" | (string & {});
  /** The level the game gives it. `null` when it gives none */
  stars: number | null;
  /** Features: `key` (the game's word) and `name` (translated) */
  tags: TftCollectibleTag[];
  /** Large and small square pictures. When there is only one, both paths lead to it */
  picture: string | null;
  /** Large and small square pictures. When there is only one, both paths lead to it */
  icon: string | null;
}

/** The names of all six kinds for a search box. See https://www.communitydragon.org/docs/games/tft-collectibles */
export interface TftCollectiblesFile {
  version: string;
  names: TftCollectible[];
}

/** A name. See https://www.communitydragon.org/docs/games/tft-collectibles#search */
export interface TftCollectible {
  /** `legend`, `arena`, `boom`, `portal`, `emote` or `icon` */
  kind: "legend" | "arena" | "boom" | "portal" | "emote" | "icon";
  /** Its key in the file of its kind */
  key: string;
  /** Translated */
  name: string;
  /** The English name, where it is another one */
  english?: string;
  /** Only in `zh_cn`: the name in pinyin, and the first letters when it is short */
  search?: string[];
  /** The level of a legend or boom */
  stars?: number;
  /** Path of the small picture */
  icon: string | null;
}

/** Agents with their role, portraits and abilities. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantAgentsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Agents with their role, portraits and abilities */
  agents: ValorantAgent[];
}

/** Agents. See https://www.communitydragon.org/docs/games/valorant-agents#agents */
export interface ValorantAgent {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** Who they are */
  description: string;
  /** `id` (`duelist`, `initiator`, `sentinel` or `controller`), `uuid`, `name`, `description` and `icon` */
  role: ValorantAgentRole;
  /** Paths of four pictures: `full`, `icon`, `minimap` and `killfeed` */
  portraits: ValorantAgentPortraits;
  /** Four colours for the background of the portrait, as `#rrggbbaa` */
  background: string[];
  /** Words for how they play. Only few agents have any */
  tags: string[];
  /** One of the five that every player has from the start */
  isFree: boolean;
  /** When they came: `2026-10-13T00:00:00Z`. The game says it only for those since `10.00` */
  released: string | null;
  /** Four or five */
  abilities: ValorantAgentAbility[];
}

/** `id` (`duelist`, `initiator`, `sentinel` or `controller`), `uuid`, `name`, `description` and `icon` */
export interface ValorantAgentRole {
  /** `duelist`, `initiator`, `sentinel` or `controller` */
  id: "duelist" | "initiator" | "sentinel" | "controller";
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** Path of a picture */
  icon: string | null;
}

/** Paths of four pictures: `full`, `icon`, `minimap` and `killfeed` */
export interface ValorantAgentPortraits {
  /** Paths of four pictures: `full`, `icon`, `minimap` and `killfeed` */
  full: string | null;
  /** Path of a picture */
  icon: string | null;
  /** Paths of four pictures: `full`, `icon`, `minimap` and `killfeed` */
  minimap: string | null;
  /** Paths of four pictures: `full`, `icon`, `minimap` and `killfeed` */
  killfeed: string | null;
}

/** An ability. See https://www.communitydragon.org/docs/games/valorant-agents#agents */
export interface ValorantAgentAbility {
  /** The key players press at first: `C`, `Q`, `E` or `X`. An ability that works by itself is `passive`. Matches have other words for it */
  slot: "C" | "Q" | "E" | "X" | "passive";
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string | null;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** A white drawing. Most passive ones have none */
  picture: string | null;
  /** Credits for one charge, 0 for an ability you get for free */
  price?: number | null;
  /** The most charges you can hold */
  charges?: number | null;
  /** Charges you get free at the start of each round */
  free?: number | null;
  /** Seconds until a used charge comes back */
  cooldown?: number | null;
  /** Kills needed to get a charge back */
  kills?: number | null;
  /** Points needed for the ultimate */
  points?: number | null;
  /** Duration, damage, range and other numbers, each with its unit */
  numbers?: ValorantAgentAbilityNumber[];
}

/** A number. See https://www.communitydragon.org/docs/games/valorant-numbers#ability-numbers */
export interface ValorantAgentAbilityNumber {
  /** A stable name such as `duration` or `radius` */
  key: string;
  /** A label for display, in Chinese for `zh_cn` and `zh_tw`, otherwise in English */
  name: string;
  /** The number in the given unit */
  value: number;
  /** `seconds`, `metres`, `metresPerSecond`, `degrees`, `damage`, `damagePerSecond`, `damagePerMetre`, `health`, `healthPerSecond`, `percent`, `shotsPerSecond` or `count` */
  unit: "seconds" | "metres" | "metresPerSecond" | "degrees" | "damage" | "damagePerSecond" | "damagePerMetre" | "health" | "healthPerSecond" | "percent" | "shotsPerSecond" | "count";
}

/** Weapons. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantWeaponsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Weapons */
  weapons: ValorantWeapon[];
}

/** Weapons. See https://www.communitydragon.org/docs/games/valorant-agents#weapons */
export interface ValorantWeapon {
  /** A match has the `uuid` in capitals */
  id: string;
  /** A match has the `uuid` in capitals */
  uuid: string;
  /** A match has the `uuid` in capitals */
  name: string;
  /** A match has the `uuid` in capitals */
  asset: string;
  /** `id` (`sidearm`, `smg`, `shotgun`, `rifle`, `sniper`, `heavy` or `melee`) and `name` */
  class: ValorantWeaponClass;
  /** The id of the skin it comes with */
  skin: string;
  /** The weapon in colour */
  picture: string | null;
  /** A small white picture */
  icon: string | null;
  /** Credits to buy the weapon in a match */
  price?: number;
  /** Damage by distance, fire rate, reload time and spread */
  stats?: ValorantWeaponStats;
}

/** `id` (`sidearm`, `smg`, `shotgun`, `rifle`, `sniper`, `heavy` or `melee`) and `name` */
export interface ValorantWeaponClass {
  /** `sidearm`, `smg`, `shotgun`, `rifle`, `sniper`, `heavy` or `melee` */
  id: "sidearm" | "smg" | "shotgun" | "rifle" | "sniper" | "heavy" | "melee";
  /** Translated */
  name: string;
}

/** Weapons. See https://www.communitydragon.org/docs/games/valorant-numbers#weapons */
export interface ValorantWeaponStats {
  /** Bullets in a full magazine and in reserve */
  magazine: number | null;
  /** Bullets in a full magazine and in reserve */
  reserve: number | null;
  /** Time until you can fire when switching from another gun, or from the knife or an ability */
  equip: number;
  /** Time until you can fire when switching from another gun, or from the knife or an ability */
  quickEquip: number;
  /** From an empty magazine until you can fire again */
  reload: number | null;
  /** Time to reload the Outlaw with a bullet left */
  reloadNotEmpty: number | null;
  /** Time to start reloading the Bucky or Marshal and time for each round you put in */
  reloadStart: number | null;
  /** Time to start reloading the Bucky or Marshal and time for each round you put in */
  reloadShell: number | null;
  /** How fast you run with it */
  speed: number;
  /** Whether holding the button keeps firing */
  automatic: boolean | null;
  /** `low`, `medium` or `high` */
  wallPenetration: "low" | "medium" | "high" | null;
  /** Left mouse button */
  primary: ValorantWeaponStatsPrimary;
  /** Right mouse button, `null` if it does nothing */
  secondary: ValorantWeaponStatsSecondary | null;
}

/** Weapons. See https://www.communitydragon.org/docs/games/valorant-numbers#weapons */
export interface ValorantWeaponStatsPrimary {
  /** Shots per second */
  fireRate: number | null;
  /** The Odin's top fire rate and when it reaches that rate during sustained fire */
  fireRateMost: number | null;
  /** The Odin's top fire rate and when it reaches that rate during sustained fire */
  fireRateMostAfter: number | null;
  /** Pellets in one shot */
  pellets: number | null;
  /** Damage per pellet by distance */
  damage: ValorantWeaponDamage[];
  /** Damage of a knife hit from behind */
  damageFromBehind: number | null;
  /** Spread in degrees */
  spread: ValorantWeaponSpread | null;
}

/** A damage range. See https://www.communitydragon.org/docs/games/valorant-numbers#weapons */
export interface ValorantWeaponDamage {
  /** Start of the range in metres */
  from: number;
  /** Start of the next range, `null` for the last one */
  to: number | null;
  /** Damage to each part of the body */
  head: number;
  /** Damage to each part of the body */
  body: number;
  /** Damage to each part of the body */
  legs: number;
}

/** Weapons. See https://www.communitydragon.org/docs/games/valorant-numbers#weapons */
export interface ValorantWeaponSpread {
  /** First shot while standing still */
  standing: number;
  /** First shot while crouching without moving */
  crouching: number | null;
  /** How much moving adds to the spread */
  crouchWalking: number | null;
  /** How much moving adds to the spread */
  walking: number | null;
  /** How much moving adds to the spread */
  running: number | null;
  /** How much moving adds to the spread */
  jumping: number | null;
}

/** Weapons. See https://www.communitydragon.org/docs/games/valorant-numbers#weapons */
export interface ValorantWeaponStatsSecondary {
  /** `aim`, `burst` (Classic), `airBurst` (Bucky) or `hit` (knife) */
  type: "aim" | "burst" | "airBurst" | "hit";
  /** Magnification at each step of aiming */
  zoom: number[];
  /** How fast you move while aiming */
  speed: number | null;
  /** Shots per second, including the pauses between bursts */
  fireRate: number | null;
  /** Shots in a burst (`shots`), shots per second within it (`fireRate`) and seconds between bursts (`pause`) */
  burst: ValorantWeaponStatsSecondaryBurst | null;
  /** How far the Bucky's shell goes before it bursts. Measure its pellet damage from there */
  burstDistance: number | null;
  /** Pellets in one shot */
  pellets: number | null;
  /** Damage per pellet by distance */
  damage: ValorantWeaponDamage[];
  /** Damage of a knife hit from behind */
  damageFromBehind: number | null;
  /** Spread in degrees */
  spread: ValorantWeaponSpread | null;
}

/** Shots in a burst (`shots`), shots per second within it (`fireRate`) and seconds between bursts (`pause`) */
export interface ValorantWeaponStatsSecondaryBurst {
  /** Shots in a burst (`shots`), shots per second within it (`fireRate`) and seconds between bursts (`pause`) */
  shots: number;
  /** Shots in a burst (`shots`), shots per second within it (`fireRate`) and seconds between bursts (`pause`) */
  fireRate: number;
  /** Shots in a burst (`shots`), shots per second within it (`fireRate`) and seconds between bursts (`pause`) */
  pause: number;
}

/** Weapon skins with their levels and colours. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantSkinsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Weapon skins with their levels and colours */
  skins: ValorantSkin[];
}

/** Skins. See https://www.communitydragon.org/docs/games/valorant-agents#skins */
export interface ValorantSkin {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** The id of the weapon */
  weapon: string;
  /** The id of the skin line in `themes` */
  theme: string;
  /** The edition, such as `premium` or `exclusive`: an id in `tiers`. `null` for the skins the weapons come with */
  tier: "premium" | "exclusive" | (string & {}) | null;
  /** The one a weapon comes with */
  isStandard: boolean;
  /** Path of a picture */
  picture: string | null;
  /** What you can upgrade */
  levels: ValorantSkinLevel[];
  /** The same skin in other colours */
  colours: ValorantSkinColour[];
}

/** A level. See https://www.communitydragon.org/docs/games/valorant-agents#skins */
export interface ValorantSkinLevel {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** Counted from 1 */
  level: number;
  /** What is new. The game says it for very few */
  description: string;
  /** `null` for most levels after the first, which only add an effect */
  picture: string | null;
  /** The `uuid` and the `asset` of the game's video of it. We do not have the video */
  video: ValorantSkinLevelVideo | null;
}

/** The `uuid` and the `asset` of the game's video of it. We do not have the video */
export interface ValorantSkinLevelVideo {
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
}

/** A colour. See https://www.communitydragon.org/docs/games/valorant-agents#skins */
export interface ValorantSkinColour {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** What stands in brackets in the name, such as "Variant 1 Kumo" */
  colour: string;
  /** The skin as it is */
  isStandard: boolean;
  /** Path of a picture */
  picture: string | null;
  /** A small picture to choose the colour with. A skin with only one colour has none */
  swatch: string | null;
  /** As in a level */
  video: ValorantSkinColourVideo | null;
}

/** As in a level */
export interface ValorantSkinColourVideo {
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
}

/** Skin lines, such as Reaver. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantThemesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Skin lines, such as Reaver */
  themes: ValorantTheme[];
}

/** Themes. See https://www.communitydragon.org/docs/games/valorant-agents#themes */
export interface ValorantTheme {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid?: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** Ids of the skins */
  skins: string[];
  /** The picture of the bundle in the store */
  picture: string | null;
  /** A sign the store shows for it. Many themes share one */
  symbol: string | null;
}

/** Player cards, titles and level borders. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantCardsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Player cards, titles and level borders */
  cards: ValorantCard[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/valorant-agents#collectibles */
export interface ValorantCard {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** Tall, wide and square. A few moving cards have no `large` */
  large: string | null;
  /** Tall, wide and square. A few moving cards have no `large` */
  wide: string | null;
  /** Tall, wide and square. A few moving cards have no `large` */
  small: string | null;
  /** The id in `themes`. `null` for most */
  theme: string | null;
}

/** Player cards, titles and level borders. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantTitlesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Player cards, titles and level borders */
  titles: ValorantTitle[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/valorant-agents#collectibles */
export interface ValorantTitle {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid?: string;
  /** What stands below the player's name. The `name` is the one in the collection: "Fortune Title" */
  text: string;
}

/** Player cards, titles and level borders. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantBordersFile {
  /** The version of the game that the file is from */
  version: string;
  /** Player cards, titles and level borders */
  borders: ValorantBorder[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/valorant-agents#collectibles */
export interface ValorantBorder {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid?: string;
  /** The account level from which a player has it. They have no name before `7.06` */
  level: number;
  /** The account level from which a player has it. They have no name before `7.06` */
  picture: string | null;
}

/** Sprays, gun buddies and flex items. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantSpraysFile {
  /** The version of the game that the file is from */
  version: string;
  /** Sprays, gun buddies and flex items */
  sprays: ValorantSpray[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/valorant-agents#collectibles */
export interface ValorantSpray {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** Path of a picture */
  picture: string | null;
  /** What a player owns is a level, with its own `id` and `uuid`. Each has one today */
  levels: ValorantSprayLevel[];
  /** The id in `themes`. `null` for most */
  theme: string | null;
  /** `contextual` for a spray that looks different before and after a round, otherwise `null` */
  type: string | null;
}

/** What a player owns is a level, with its own `id` and `uuid`. Each has one today */
export interface ValorantSprayLevel {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  level: number;
}

/** Sprays, gun buddies and flex items. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantBuddiesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Sprays, gun buddies and flex items */
  buddies: ValorantBuddy[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/valorant-agents#collectibles */
export interface ValorantBuddy {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** Path of a picture */
  picture: string | null;
  /** What a player owns is a level, with its own `id` and `uuid`. Each has one today */
  levels: ValorantBuddyLevel[];
  /** The id in `themes`. `null` for most */
  theme: string | null;
}

/** What a player owns is a level, with its own `id` and `uuid`. Each has one today */
export interface ValorantBuddyLevel {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  level: number;
}

/** Sprays, gun buddies and flex items. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantFlexFile {
  /** The version of the game that the file is from */
  version: string;
  /** Sprays, gun buddies and flex items */
  flex: ValorantFlex[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/valorant-agents#collectibles */
export interface ValorantFlex {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid?: string;
  /** Path of a picture */
  picture: string | null;
}

/** Maps and game modes. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantMapsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Maps and game modes */
  maps: ValorantMap[];
}

/** A map. See https://www.communitydragon.org/docs/games/valorant-agents#maps-and-modes */
export interface ValorantMap {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** `mapId` in a match: `/Game/Maps/Ascent/Ascent` */
  path: string;
  /** As on the loading screen. Empty for the small maps */
  coordinates: string;
  /** The loading screen */
  picture: string | null;
  /** The picture behind the lobby */
  background: string | null;
  /** A narrow picture for lists */
  preview: string | null;
  /** The map from above */
  minimap: string | null;
  /** `x` and `y`, to put kills on the minimap. Only the 13 maps with sites have them */
  scale: ValorantMapScale | null;
  /** `x` and `y`, to put kills on the minimap. Only the 13 maps with sites have them */
  offset: ValorantMapOffset | null;
  /** The names of the places */
  callouts: ValorantMapCallout[];
}

/** `x` and `y`, to put kills on the minimap. Only the 13 maps with sites have them */
export interface ValorantMapScale {
  /** `x` and `y`, to put kills on the minimap. Only the 13 maps with sites have them */
  x: number;
  /** `x` and `y`, to put kills on the minimap. Only the 13 maps with sites have them */
  y: number;
}

/** `x` and `y`, to put kills on the minimap. Only the 13 maps with sites have them */
export interface ValorantMapOffset {
  /** `x` and `y`, to put kills on the minimap. Only the 13 maps with sites have them */
  x: number;
  /** `x` and `y`, to put kills on the minimap. Only the 13 maps with sites have them */
  y: number;
}

/** A callout. See https://www.communitydragon.org/docs/games/valorant-agents#maps-and-modes */
export interface ValorantMapCallout {
  /** "Site" */
  name: string;
  /** In the files of the other languages: the whole place in English, "A Site". Left out where it would be the same text */
  english?: string;
  /** The part of the map it is in: `id` and `name`, such as "A" or "Mid" */
  area: ValorantMapCalloutArea;
  /** `x`, `y` and `z` as in a match */
  place: ValorantMapCalloutPlace;
}

/** The part of the map it is in: `id` and `name`, such as "A" or "Mid" */
export interface ValorantMapCalloutArea {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
}

/** `x`, `y` and `z` as in a match */
export interface ValorantMapCalloutPlace {
  /** `x`, `y` and `z` as in a match */
  x: number;
  /** `x`, `y` and `z` as in a match */
  y: number;
  /** `x`, `y` and `z` as in a match */
  z: number;
}

/** Maps and game modes. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantModesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Maps and game modes */
  modes: ValorantMode[];
}

/** A mode. See https://www.communitydragon.org/docs/games/valorant-agents#maps-and-modes */
export interface ValorantMode {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** `gameMode` in a match */
  path: string;
  /** Translated */
  description: string;
  /** How long a match takes: "30-40 MINS". Empty for the training modes */
  duration: string;
  /** Only few modes say it */
  roundsPerHalf: number | null;
  /** Path of a picture */
  icon: string | null;
  /** Path of a picture */
  picture: string | null;
}

/** Ranks, from Unranked to Radiant. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantRanksFile {
  /** The version of the game that the file is from */
  version: string;
  /** Ranks, from Unranked to Radiant */
  ranks: ValorantRank[];
}

/** Ranks. See https://www.communitydragon.org/docs/games/valorant-agents#ranks */
export interface ValorantRank {
  /** `gold_2` */
  id: string;
  /** Translated. The game writes it in capitals */
  name: string;
  /** The number the game counts with, from 0 for Unranked to 27 for Radiant. 1 and 2 are not used */
  number: number;
  /** Path of a picture */
  picture: string | null;
  /** A triangle of an act rank that points up or down. Unranked has none */
  up: string | null;
  /** A triangle of an act rank that points up or down. Unranked has none */
  down: string | null;
  /** Which list of ranks this is. The ranked part of an act says the same word when its matches count like this */
  table?: string | null;
}

/** Editions of skins, shields and currencies. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantTiersFile {
  /** The version of the game that the file is from */
  version: string;
  /** Editions of skins, shields and currencies */
  tiers: ValorantTier[];
}

/** Tiers, shields and currencies. See https://www.communitydragon.org/docs/games/valorant-agents#tiers-shields-and-currencies */
export interface ValorantTier {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** Path of a picture */
  icon: string | null;
  /** From 0 for Select to 4 for Ultra */
  rank: number | null;
  /** The colour of the edition, as `#rrggbbaa` */
  colour: string;
  /** Two numbers the game keeps for each edition. It does not say what they are for */
  juiceValue: number | null;
  /** Two numbers the game keeps for each edition. It does not say what they are for */
  juiceCost: number | null;
}

/** Editions of skins, shields and currencies. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantShieldsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Editions of skins, shields and currencies */
  shields: ValorantShield[];
}

/** Tiers, shields and currencies. See https://www.communitydragon.org/docs/games/valorant-agents#tiers-shields-and-currencies */
export interface ValorantShield {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid?: string;
  /** Path of a picture */
  icon: string | null;
  /** What it does */
  description: string;
}

/** Editions of skins, shields and currencies. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantCurrenciesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Editions of skins, shields and currencies */
  currencies: ValorantCurrency[];
}

/** Tiers, shields and currencies. See https://www.communitydragon.org/docs/games/valorant-agents#tiers-shields-and-currencies */
export interface ValorantCurrency {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid?: string;
  /** Path of a picture */
  picture: string | null;
}

/** Only the names of everything, for a search box. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantNamesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Only the names of everything, for a search box */
  names: ValorantName[];
}

/** Names. See https://www.communitydragon.org/docs/games/valorant-agents#names */
export interface ValorantName {
  /** `agent`, `ability`, `weapon`, `skin`, `theme`, `card`, `spray`, `buddy`, `flex`, `title`, `border`, `map`, `mode`, `rank`, `tier`, `shield`, `currency`, `pass`, `bundle`, `season` or `event` */
  kind: "agent" | "ability" | "weapon" | "skin" | "theme" | "card" | "spray" | "buddy" | "flex" | "title" | "border" | "map" | "mode" | "rank" | "tier" | "shield" | "currency" | "pass" | "bundle" | "season" | "event";
  /** Its `id` in the other files. For an ability with the agent in front: `wushu/Q` */
  key: string;
  /** Translated */
  name: string;
  /** The English name, when it is a different one */
  english?: string;
  /** Other Chinese names, pinyin or initials */
  search?: string[];
  /** The role of an agent, the agent of an ability, the class of a weapon or the weapon of a skin */
  about?: string;
  /** Path of a picture */
  icon?: string;
}

/** Every season and act since the closed beta, with its dates. See https://www.communitydragon.org/docs/games/valorant-seasons */
export interface ValorantSeasonsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Every season and act since the closed beta, with its dates */
  seasons: ValorantSeason[];
}

/** Seasons and acts. See https://www.communitydragon.org/docs/games/valorant-seasons#seasons-and-acts */
export interface ValorantSeason {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** `seasonId` in a match and `actId` in the Riot API */
  uuid: string;
  /** Of an act only "ACT VI". The season is in `parent` */
  name: string;
  /** "V26 // ACT VI". Empty for the acts before Episode 8, Act III */
  title: string;
  /** `act`, or `episode` for the season it is in. Since 2025 a year has two of them with the same name. `era` is a whole year */
  type: "act" | "episode" | "era";
  /** The `id` of the season an act belongs to */
  parent: string | null;
  /** Which one of its `type` it is */
  order: number;
  /** In UTC: `2026-10-14T00:00:00Z` */
  start: string;
  /** In UTC: `2026-10-14T00:00:00Z` */
  end: string;
  /** The ranked part. Only acts and the closed beta have one */
  ranked: ValorantSeasonRanked | null;
}

/** Seasons and acts. See https://www.communitydragon.org/docs/games/valorant-seasons#seasons-and-acts */
export interface ValorantSeasonRanked {
  /** An id of its own */
  uuid: string | null;
  start: string;
  end: string;
  /** Which ranks there were. Every act since June 2022 has `episode5`, the one in `ranks` */
  table: string | null;
  /** The borders of the act rank badge: `level`, `wins`, `uuid` and `picture`. You need 9, 25, 50, 75 and 100 wins */
  borders: ValorantSeasonRankedBorder[];
}

/** The borders of the act rank badge: `level`, `wins`, `uuid` and `picture`. You need 9, 25, 50, 75 and 100 wins */
export interface ValorantSeasonRankedBorder {
  /** The borders of the act rank badge: `level`, `wins`, `uuid` and `picture`. You need 9, 25, 50, 75 and 100 wins */
  level: number;
  /** The borders of the act rank badge: `level`, `wins`, `uuid` and `picture`. You need 9, 25, 50, 75 and 100 wins */
  wins: number;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Path of a picture */
  picture: string | null;
}

/** Battle passes, event passes and the gear of the agents, with all rewards. See https://www.communitydragon.org/docs/games/valorant-seasons */
export interface ValorantPassesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Battle passes, event passes and the gear of the agents, with all rewards */
  passes: ValorantPass[];
}

/** Passes. See https://www.communitydragon.org/docs/games/valorant-seasons#passes */
export interface ValorantPass {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** `battlepass`, `event`, `agent` for the gear of an agent, or `newplayer` */
  type: "battlepass" | "event" | "agent" | "newplayer";
  /** What it belongs to: `kind` is the file (`seasons`, `events` or `agents`) and `id` the entry in it */
  of: ValorantPassOf | null;
  /** VALORANT Points for the battle pass. The others are free */
  price: number | null;
  /** Only few have one */
  picture: string | null;
  chapters: ValorantPassChapter[];
}

/** What it belongs to: `kind` is the file (`seasons`, `events` or `agents`) and `id` the entry in it */
export interface ValorantPassOf {
  /** What it belongs to: `kind` is the file (`seasons`, `events` or `agents`) and `id` the entry in it */
  kind: string;
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
}

/** A chapter. See https://www.communitydragon.org/docs/games/valorant-seasons#passes */
export interface ValorantPassChapter {
  /** The chapter after the last one */
  isEpilogue: boolean;
  levels: ValorantPassLevel[];
  /** What everybody gets at the end of the chapter, without buying the pass */
  rewards: ValorantPassReward[];
}

/** A level. See https://www.communitydragon.org/docs/games/valorant-seasons#passes */
export interface ValorantPassLevel {
  /** How much XP this level needs */
  xp: number | null;
  /** What it costs to buy the level: `valorant_points` and `kingdom_credits`, `null` where you cannot pay with them */
  prices: ValorantPassLevelPrices;
  reward: ValorantPassReward | null;
}

/** What it costs to buy the level: `valorant_points` and `kingdom_credits`, `null` where you cannot pay with them */
export interface ValorantPassLevelPrices {
  /** What it costs to buy the level: `valorant_points` and `kingdom_credits`, `null` where you cannot pay with them */
  valorant_points: number | null;
  /** What it costs to buy the level: `valorant_points` and `kingdom_credits`, `null` where you cannot pay with them */
  kingdom_credits: number | null;
}

/** A reward. See https://www.communitydragon.org/docs/games/valorant-seasons#passes */
export interface ValorantPassReward {
  /** The file: `skins`, `buddies`, `cards`, `sprays`, `titles`, `flex` or `currencies` */
  kind: "skins" | "buddies" | "cards" | "sprays" | "titles" | "flex" | "currencies";
  /** The entry in that file. In `rewards` of a chapter it is `null` for "Default Title" and "Random Title", which are in none of our lists */
  id: string | null;
  /** What the player gets. For a skin, gun buddy or spray this is a level of it */
  uuid: string;
  /** Translated */
  name: string;
  /** Titles have none, and one spray */
  picture: string | null;
  /** How many. `null` for most of the Radianite Points: it is the usual amount then, and the files do not say how much that is */
  amount: number | null;
  /** Everybody gets it, without buying the pass */
  isFree: boolean;
}

/** The bundles of the shop with their pictures and texts. See https://www.communitydragon.org/docs/games/valorant-seasons */
export interface ValorantBundlesFile {
  /** The version of the game that the file is from */
  version: string;
  /** The bundles of the shop with their pictures and texts */
  bundles: ValorantBundle[];
}

/** Bundles. See https://www.communitydragon.org/docs/games/valorant-seasons#bundles */
export interface ValorantBundle {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** Texts of the shop. All but the first are often empty */
  description: string;
  /** Texts of the shop. All but the first are often empty */
  subtitle: string;
  /** Texts of the shop. All but the first are often empty */
  details: string;
  /** Texts of the shop. All but the first are often empty */
  promotion: string;
  /** The bundle in the shop, and at the front of the shop */
  picture: string | null;
  /** The bundle in the shop, and at the front of the shop */
  featured: string | null;
  /** The wide picture of the home screen */
  banner: string | null;
  /** The team, for bundles of a team */
  logo: string | null;
}

/** Events with their dates. See https://www.communitydragon.org/docs/games/valorant-seasons */
export interface ValorantEventsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Events with their dates */
  events: ValorantEvent[];
}

/** Events. See https://www.communitydragon.org/docs/games/valorant-seasons#events */
export interface ValorantEvent {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** Translated */
  name: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** "Champions 2026" for "Champions 2026: Shanghai" */
  shortName: string;
  /** In UTC */
  start: string;
  /** In UTC */
  end: string;
}

/** Daily, weekly and other missions. See https://www.communitydragon.org/docs/games/valorant-seasons */
export interface ValorantMissionsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Daily, weekly and other missions */
  missions: ValorantMission[];
}

/** Missions. See https://www.communitydragon.org/docs/games/valorant-seasons#missions */
export interface ValorantMission {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** The place in the game. It is the `assetPath` of valorant-api.com, but write both in lower case before you compare them */
  asset: string;
  /** "Use Your Abilities". Many missions have the same name */
  name: string;
  /** `daily`, `weekly`, `beginner`, `tutorial` or `newplayer` */
  type: "daily" | "weekly" | "beginner" | "tutorial" | "newplayer" | null;
  /** What it gives. `null` where the game does not say it */
  xp: number | null;
  /** Weekly missions have dates, daily ones do not */
  start: string | null;
  /** Weekly missions have dates, daily ones do not */
  end: string | null;
  /** What to do: `id`, `uuid` and `amount`, such as `abilityusageobjective` 200 times. */
  goals: ValorantMissionGoal[];
  /** Mostly empty */
  tags: string[];
}

/** What to do: `id`, `uuid` and `amount`, such as `abilityusageobjective` 200 times. */
export interface ValorantMissionGoal {
  /** The game's own name for it, in small letters and the same in every language. The files name each other by it */
  id: string;
  /** The id in the Riot API and on valorant-api.com, in small letters. Ranks have none */
  uuid: string;
  /** What to do: `id`, `uuid` and `amount`, such as `abilityusageobjective` 200 times. */
  amount: number;
}

/** The words at the end of a round, such as "FLAWLESS". See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantCeremoniesFile {
  /** The version of the game that the file is from */
  version: string;
  /** The words at the end of a round, such as "FLAWLESS" */
  ceremonies: ValorantCeremony[];
}

export interface ValorantCeremony {
  id: string;
  uuid: string;
  name: string;
  asset: string;
}

/** Fighters with their story, portraits, moves and videos. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoFightersFile {
  /** The version of the game that the file is from */
  version: string;
  /** Fighters with their story, portraits, moves and videos */
  fighters: TwoXkoFighter[];
}

/** Fighters. See https://www.communitydragon.org/docs/games/2xko-fighters#fighters */
export interface TwoXkoFighter {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** "The Nine-Tailed Fox". Translated */
  nickname: string;
  /** A short text about how they fight */
  bio: string;
  /** A longer text about who they are */
  story: string;
  /** The id of the skin a fighter comes with */
  skin: string;
  /** The id of the taunt a fighter comes with */
  taunt: string | null;
  /** Paths of pictures */
  portraits: TwoXkoFighterPortraits;
  /** What the command list has, see Moves */
  moves: TwoXkoFighterMove[];
  /** All videos of the command list */
  videos: TwoXkoFighterVideo[];
  /** What this fighter can pick up in the survival mode: `id`, `name` and `description`. Since `1.2.3` */
  augments: TwoXkoFighterAugment[];
}

/** Fighters. See https://www.communitydragon.org/docs/games/2xko-fighters#fighters */
export interface TwoXkoFighterPortraits {
  /** From a fight */
  small: string;
  /** The biggest one */
  large: string;
  /** The same without colour */
  largeGray: string;
  /** From the menus */
  wide: string | null;
  /** `null` for some fighters */
  screen: string | null;
  /** `null` for some fighters */
  talking: string | null;
}

/** Moves. See https://www.communitydragon.org/docs/games/2xko-fighters#moves */
export interface TwoXkoFighterMove {
  /** Made from the English name */
  id: string;
  /** Translated */
  name: string;
  /** `normal`, `special`, `super`, `ultimate`, `assist` or `superAssist` */
  kind: "normal" | "special" | "super" | "ultimate" | "assist" | "superAssist" | null;
  /** The buttons, such as `down+S1` */
  input: string | null;
  /** The same as players write it, such as `2S1` */
  notation?: string | null;
  /** How many bars of the super meter it costs, when the game says so */
  bars: number | null;
  /** Translated */
  description: string;
  /** Short texts beside the name, such as "(in Twilight Shroud)" */
  notes: string[];
  /** Path of a video */
  video: string | null;
  /** The `id`s of its attacks in the frame data. Empty when we have none */
  frames?: string[];
}

/** A video. See https://www.communitydragon.org/docs/games/2xko-fighters#moves */
export interface TwoXkoFighterVideo {
  /** The buttons it shows */
  input: string | null;
  /** The same as players write it */
  notation?: string | null;
  /** What the makers call it, such as `jS2` */
  label: string;
  /** The `id` of the move, when we know it */
  move: string | null;
  /** Path of a video */
  video: string;
}

/** What this fighter can pick up in the survival mode: `id`, `name` and `description`. Since `1.2.3` */
export interface TwoXkoFighterAugment {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
}

/** Skins with their colours. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoSkinsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Skins with their colours */
  skins: TwoXkoSkin[];
  /** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
  words?: TwoXkoWord[];
}

/** Skins. See https://www.communitydragon.org/docs/games/2xko-fighters#skins */
export interface TwoXkoSkin {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** The id of the fighter */
  fighter: string;
  /** `common`, `uncommon`, `rare`, `epic`, `legendary`, `mythic` or `ultimate` */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
  /** The one a fighter comes with */
  isBase: boolean;
  /** Path of a picture */
  picture: string | null;
  /** The same skin in other colours */
  colours: TwoXkoSkinColour[];
}

/** A colour. See https://www.communitydragon.org/docs/games/2xko-fighters#skins */
export interface TwoXkoSkinColour {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** The skin as it is */
  isDefault: boolean;
  /** As for the skin */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
  /** Only the first colour and a few others have one */
  picture: string | null;
}

/** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
export interface TwoXkoWord {
  kind: string;
  id: string;
  name: string;
}

/** Taunts. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoTauntsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Taunts */
  taunts: TwoXkoTaunt[];
  /** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
  words?: TwoXkoWord[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/2xko-fighters#collectibles */
export interface TwoXkoTaunt {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Often empty, or only a word on where it comes from */
  description: string;
  /** The id of the fighter it is about */
  fighter: string | null;
  /** As for skins. `null` for many */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
  /** Path of a picture */
  picture: string | null;
}

/** Stickers. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoStickersFile {
  /** The version of the game that the file is from */
  version: string;
  /** Stickers */
  stickers: TwoXkoSticker[];
  /** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
  words?: TwoXkoWord[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/2xko-fighters#collectibles */
export interface TwoXkoSticker {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Often empty, or only a word on where it comes from */
  description: string;
  /** The id of the fighter it is about */
  fighter: string | null;
  /** As for skins. `null` for many */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
  /** `sheet` has all pictures of a moving sticker in one, and is `null` for the others */
  picture: string;
  /** `sheet` has all pictures of a moving sticker in one, and is `null` for the others */
  sheet: string | null;
}

/** Player cards and the titles on them. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoCardsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Player cards and the titles on them */
  cards: TwoXkoCard[];
  /** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
  words?: TwoXkoWord[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/2xko-fighters#collectibles */
export interface TwoXkoCard {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Often empty, or only a word on where it comes from */
  description: string;
  /** The id of the fighter it is about */
  fighter: string | null;
  /** As for skins. `null` for many */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
  /** A moving card has a `background` and a `foreground`, and its `picture` is `null` */
  icon: string | null;
  /** A moving card has a `background` and a `foreground`, and its `picture` is `null` */
  picture: string | null;
  /** A moving card has a `background` and a `foreground`, and its `picture` is `null` */
  background: string | null;
  /** A moving card has a `background` and a `foreground`, and its `picture` is `null` */
  foreground: string | null;
}

/** Player cards and the titles on them. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoTitlesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Player cards and the titles on them */
  titles: TwoXkoTitle[];
  /** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
  words?: TwoXkoWord[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/2xko-fighters#collectibles */
export interface TwoXkoTitle {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Often empty, or only a word on where it comes from */
  description: string;
  /** The id of the fighter it is about */
  fighter: string | null;
  /** As for skins. `null` for many */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
}

/** Clothes and emotes of the player's avatar. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoAvatarFile {
  /** The version of the game that the file is from */
  version: string;
  /** Clothes and emotes of the player's avatar */
  avatar: TwoXkoClothes[];
  /** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
  words?: TwoXkoWord[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/2xko-fighters#collectibles */
export interface TwoXkoClothes {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Often empty, or only a word on where it comes from */
  description: string;
  /** The id of the fighter it is about */
  fighter: string | null;
  /** As for skins. `null` for many */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
  /** `part` is where it goes: `hat`, `hair`, `head`, `bodyUpper`, `bodyLower`, `hands`, `feet`… */
  part: string;
  /** `part` is where it goes: `hat`, `hair`, `head`, `bodyUpper`, `bodyLower`, `hands`, `feet`… */
  picture: string | null;
}

/** Clothes and emotes of the player's avatar. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoEmotesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Clothes and emotes of the player's avatar */
  emotes: TwoXkoEmote[];
  /** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
  words?: TwoXkoWord[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/2xko-fighters#collectibles */
export interface TwoXkoEmote {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Often empty, or only a word on where it comes from */
  description: string;
  /** The id of the fighter it is about */
  fighter: string | null;
  /** As for skins. `null` for many */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
  /** `isGroup` is `true` for the ones two players do together */
  isGroup: boolean;
  /** `isGroup` is `true` for the ones two players do together */
  picture: string;
}

/** Finishers with a video. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoFinishersFile {
  /** The version of the game that the file is from */
  version: string;
  /** Finishers with a video */
  finishers: TwoXkoFinisher[];
  /** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
  words?: TwoXkoWord[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/2xko-fighters#collectibles */
export interface TwoXkoFinisher {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Often empty, or only a word on where it comes from */
  description: string;
  /** The id of the fighter it is about */
  fighter: string | null;
  /** As for skins. `null` for many */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
  /** Path of a picture */
  picture: string | null;
  /** Path of a video */
  video: string;
}

/** Stages. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoStagesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Stages */
  stages: TwoXkoStage[];
  /** In the lists whose things have a `rarity`: what the game calls each of them, from the most common to the rarest. `{ "kind": "rarity", "id": "epic", "name": "Epic" }` */
  words?: TwoXkoWord[];
}

/** Collectibles. See https://www.communitydragon.org/docs/games/2xko-fighters#collectibles */
export interface TwoXkoStage {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Often empty, or only a word on where it comes from */
  description: string;
  /** The id of the fighter it is about */
  fighter: string | null;
  /** As for skins. `null` for many */
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate" | null;
  /** Path of a picture */
  icon: string;
  /** Path of a picture */
  picture: string;
}

/** Fuses, the ways two fighters work as a team. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoFusesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Fuses, the ways two fighters work as a team */
  fuses: TwoXkoFuse[];
}

/** Fuses. See https://www.communitydragon.org/docs/games/2xko-fighters#fuses */
export interface TwoXkoFuse {
  /** The same in every language. The files name each other by it */
  id: string;
  /** The game's own number for it. It never changes */
  itemId: string;
  /** Translated */
  name: string;
  /** Translated */
  description: string;
  /** `false` for one that is still in the files but can no longer be picked */
  isPlayable: boolean;
  /** Path of a picture */
  icon: string | null;
}

/** Only the names of everything, for a search box. See https://www.communitydragon.org/docs/games/2xko-fighters */
export interface TwoXkoNamesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Only the names of everything, for a search box */
  names: TwoXkoName[];
}

/** Names. See https://www.communitydragon.org/docs/games/2xko-fighters#names */
export interface TwoXkoName {
  /** `fighter`, `move`, `skin`, `taunt`, `sticker`, `card`, `title`, `clothes`, `emote`, `finisher`, `stage` or `fuse` */
  kind: "fighter" | "move" | "skin" | "taunt" | "sticker" | "card" | "title" | "clothes" | "emote" | "finisher" | "stage" | "fuse";
  /** Its `id` in the other files. For a move with the fighter in front: `ahri/foxfire_blast` */
  key: string;
  /** Translated */
  name: string;
  /** The English name, when it is a different one */
  english?: string;
  /** Other words to search for, such as nicknames, short names, pinyin and initials */
  search?: string[];
  /** The nickname of a fighter, or the fighter something belongs to */
  about?: string;
  /** The rarity */
  tier?: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythic" | "ultimate";
  /** Path of a picture */
  icon?: string;
}

/** Every card, also those you cannot collect. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraCardsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Every card, also those you cannot collect */
  cards: RuneterraCard[];
}

/** Cards. See https://www.communitydragon.org/docs/games/runeterra-cards#cards */
export interface RuneterraCard {
  /** The code of the card */
  id: string;
  /** Translated */
  name: string;
  /** `unit`, `spell`, `ability`, `landmark`, `equipment` or `trap`. `null` for two that are no real cards */
  type: "unit" | "spell" | "ability" | "landmark" | "equipment" | "trap" | null;
  /** `common`, `rare`, `epic` or `champion`. `null` for many you cannot collect */
  rarity: "common" | "rare" | "epic" | "champion" | null;
  /** A champion, on any of its levels */
  isChampion: boolean;
  /** `false` for cards that others create, such as the second level of a champion */
  isCollectible: boolean;
  /** As on the card */
  cost: number;
  /** As on the card */
  attack: number;
  /** As on the card */
  health: number;
  /** `burst`, `focus`, `fast` or `slow` for a spell */
  speed: "burst" | "focus" | "fast" | "slow" | null;
  /** Ids of its regions */
  regions: string[];
  /** The id of its set */
  set: string | null;
  /** `Standard`, `Eternal`… */
  formats: string[];
  /** Ids of its keywords */
  keywords: string[];
  /** `Elite`, `Yordle`… */
  subtypes: string[];
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
  /** The text that says how a champion levels up, with the same three fields */
  levelUp: RuneterraText | null;
  /** The quote or story on the card */
  flavor: string;
  /** Numbers of the text, by the name the game has for them */
  values: Record<string, number>;
  /** Ids of the cards it creates, summons or turns into */
  associatedCards: string[];
  /** Other versions of the same card */
  alternateCards: string[];
  /** The card this one is a version of */
  baseCard: string | null;
  /** The champion's own spell */
  championSpell: string | null;
  /** The path of its picture */
  picture: string | null;
  /** Who drew the picture, such as `SIXMOREVODKA`. `null` where the game names nobody: for some cards that a match creates, and seldom for one you can collect */
  artist?: string | null;
}

/** The text that says how a champion levels up, with the same three fields */
export interface RuneterraText {
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
}

/** Keywords and other words the game explains. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraKeywordsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Keywords and other words the game explains */
  keywords: RuneterraKeyword[];
}

/** Keywords. See https://www.communitydragon.org/docs/games/runeterra-cards#keywords */
export interface RuneterraKeyword {
  /** The game's own name: `QuickStrike` for "Quick Attack" */
  id: string;
  /** Translated */
  name: string;
  /** `keyword` for what a card can have, `term` for other words with an explanation */
  kind: "keyword" | "term";
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
  /** Path of a picture */
  icon: string | null;
}

/** Regions and sets with their icons. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraRegionsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Ids of the regions */
  regions: RuneterraRegion[];
}

/** A region. See https://www.communitydragon.org/docs/games/runeterra-cards#regions-sets-and-words */
export interface RuneterraRegion {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** `PZ` */
  abbreviation: string;
  /** The number of the region in a deck code: 4 for `PZ`. Regions that have no cards in decks have none */
  deckNumber?: number | null;
  /** The first version of deck codes that has the region */
  deckVersion?: number | null;
  /** `#e57021` */
  color: string | null;
  /** Players see it in the lists of the game */
  isListed: boolean;
  /** In colour */
  icon: string | null;
  /** Without colour */
  greyIcon: string | null;
}

/** Regions and sets with their icons. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraSetsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Regions and sets with their icons */
  sets: RuneterraSet[];
}

/** A set. See https://www.communitydragon.org/docs/games/runeterra-cards#regions-sets-and-words */
export interface RuneterraSet {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** `03`, the first two characters in the codes of its cards */
  code: string;
  /** Players see it in the lists of the game */
  isListed: boolean;
  /** Path of a picture */
  icon: string | null;
}

/** What types, rarities, subtypes, formats, play styles, difficulties and kinds of encounters are called. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraWordsFile {
  /** The version of the game that the file is from */
  version: string;
  /** What types, rarities, subtypes, formats, play styles, difficulties and kinds of encounters are called */
  words: RuneterraWord[];
}

/** A word. See https://www.communitydragon.org/docs/games/runeterra-cards#regions-sets-and-words */
export interface RuneterraWord {
  /** `types`, `rarities`, `subtypes`, `formats`, `playStyles`, `difficulties` or `encounter` */
  kind: "types" | "rarities" | "subtypes" | "formats" | "playStyles" | "difficulties" | "encounter";
  /** The word as it is in the other files, such as `Yordle` */
  id: string;
  /** Translated */
  name: string;
}

/** Only the names of everything, for a search box. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraNamesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Only the names of everything, for a search box */
  names: RuneterraName[];
}

/** Names. See https://www.communitydragon.org/docs/games/runeterra-cards#names */
export interface RuneterraName {
  /** `champion`, `card`, `relic`, `power`, `item`, `rune`, `keyword`, `region`, `set`, `adventure` or `encounter`, and `guardian`, `board`, `cardback`, `emote` or `icon` for what players collect */
  kind: "champion" | "card" | "relic" | "power" | "item" | "rune" | "keyword" | "region" | "set" | "adventure" | "encounter" | "guardian" | "board" | "cardback" | "emote" | "icon";
  /** Its `id` in the other files */
  key: string;
  /** Translated */
  name: string;
  /** The English name, when it is a different one */
  english?: string;
  /** Other words to search for, such as nicknames, short names, pinyin and initials */
  search?: string[];
  /** The title of a champion, the regions of a card, the champions of a relic or power, the boss of an adventure, or the collection of a guardian, board or card back */
  about?: string;
  /** The rarity: `common`, `rare`, `epic`, `champion`, `legendary` or `special` */
  tier?: "common" | "rare" | "epic" | "champion" | "legendary" | "special" | (string & {});
  /** Path of a picture */
  icon?: string;
}

/** Champions with their star powers, constellation, levels and starting deck. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraChampionsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Champions with their star powers, constellation, levels and starting deck */
  champions: RuneterraChampion[];
}

/** Champions. See https://www.communitydragon.org/docs/games/runeterra-cards#champions */
export interface RuneterraChampion {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** "The Tiny Master Of Evil". Translated */
  title: string;
  /** Who the champion is */
  lore: string;
  /** The id of the champion's card */
  card: string;
  /** Ids of the regions */
  regions: string[];
  /** 1 to 3 */
  difficulty: number | null;
  /** `aggressive`, `combo`, `balanced`, `defensive` or `unique` */
  playStyle: "aggressive" | "combo" | "balanced" | "defensive" | "unique" | null;
  /** The starting deck: `card` and `count` */
  deck: RuneterraDeckCard[];
  /** The numbered stars */
  starPowers: RuneterraStarPower[];
  /** All stars with the way between them and their price */
  constellation: RuneterraConstellationNode[];
  /** What each level gives */
  levels: RuneterraChampionLevel[];
  /** The picture of the card */
  picture: string;
  /** The picture behind the constellation */
  background: string | null;
}

/** The starting deck: `card` and `count` */
export interface RuneterraDeckCard {
  /** The starting deck: `card` and `count` */
  card: string;
  /** The starting deck: `card` and `count` */
  count: number;
}

/** A star. See https://www.communitydragon.org/docs/games/runeterra-cards#champions */
export interface RuneterraStarPower {
  /** 1 for the first */
  star: number;
  /** Translated */
  name: string;
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
  /** Ids of the powers it gives */
  powers: string[];
  /** Items it puts on cards: `card` and `item`. `card` is `null` when it is not for a certain card */
  items: RuneterraItemOnCard[];
}

/** Items it puts on cards: `card` and `item`. `card` is `null` when it is not for a certain card */
export interface RuneterraItemOnCard {
  /** Items it puts on cards: `card` and `item`. `card` is `null` when it is not for a certain card */
  card: string | null;
  /** Items it puts on cards: `card` and `item`. `card` is `null` when it is not for a certain card */
  item: string;
}

/** Champions. See https://www.communitydragon.org/docs/games/runeterra-cards#champions */
export interface RuneterraConstellationNode {
  /** Its number in this list */
  node: number;
  /** Its number in `starPowers`, `null` for the small ones between */
  star: number | null;
  /** The nodes it opens */
  leadsTo: number[];
  /** Where the game draws it, as x, y and z; the map lies in x and z */
  position: number[];
  /** `currency`, `region` and `amount`. All of them have to be paid */
  price: RuneterraConstellationNodePrice[];
  /** Translated */
  name: string;
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
  /** Ids of the powers it gives */
  powers: string[];
  /** Items it puts on cards: `card` and `item`. `card` is `null` when it is not for a certain card */
  items: RuneterraItemOnCard[];
}

/** `currency`, `region` and `amount`. All of them have to be paid */
export interface RuneterraConstellationNodePrice {
  /** `currency`, `region` and `amount`. All of them have to be paid */
  currency: string;
  /** `currency`, `region` and `amount`. All of them have to be paid */
  region: string | null;
  /** `currency`, `region` and `amount`. All of them have to be paid */
  amount: number;
}

/** A level. See https://www.communitydragon.org/docs/games/runeterra-cards#champions */
export interface RuneterraChampionLevel {
  /** Counted from 1 */
  level: number;
  /** How much it takes from the first level to this one */
  experience: number | null;
  /** Translated */
  name: string;
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
  /** Ids of the powers it gives */
  powers: string[];
  /** Items it puts on cards: `card` and `item`. `card` is `null` when it is not for a certain card */
  items: RuneterraItemOnCard[];
}

/** Relics. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraRelicsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Relics */
  relics: RuneterraRelic[];
}

/** A relic. See https://www.communitydragon.org/docs/games/runeterra-cards#relics-and-items */
export interface RuneterraRelic {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** `common`, `rare` or `epic` */
  rarity: "common" | "rare" | "epic";
  /** Players see it in the lists of the game */
  isListed: boolean;
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
  /** What it adds to the card. `-1` makes it cheaper */
  cost: number;
  /** What it adds to the card. `-1` makes it cheaper */
  attack: number;
  /** What it adds to the card. `-1` makes it cheaper */
  health: number;
  /** Keywords it gives */
  keywords: string[];
  /** The types of cards it is for, empty when it does not say */
  cardTypes: string[];
  /** Ids of the cards it creates, summons or turns into */
  associatedCards: string[];
  /** Path of a picture */
  icon: string | null;
  /** The champion it was made for */
  champions: string[];
}

/** Powers of champions, of adventures and of foes. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraPowersFile {
  /** The version of the game that the file is from */
  version: string;
  /** Ids of the powers it gives */
  powers: RuneterraPower[];
}

/** Powers. See https://www.communitydragon.org/docs/games/runeterra-cards#powers */
export interface RuneterraPower {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** `champion`, `adventure`, `foe` or `relic`, by the folder the game keeps it in */
  kind: "champion" | "adventure" | "foe" | "relic" | (string & {}) | null;
  /** `common`, `rare`, `epic`, `legendary` or `special` */
  rarity: "common" | "rare" | "epic" | "legendary" | "special";
  /** Players see it in the lists of the game */
  isListed: boolean;
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
  /** For some powers of foes: the text for when you have it ("You summon…" and not "The Foe summons…") */
  asYours: RuneterraText | null;
  /** Ids of the cards it creates, summons or turns into */
  associatedCards: string[];
  /** Champions that have it as a star power */
  champions: string[];
  /** Path of a picture */
  icon: string | null;
}

/** Items that cards get. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraItemsFile {
  /** The version of the game that the file is from */
  version: string;
  /** Items it puts on cards: `card` and `item`. `card` is `null` when it is not for a certain card */
  items: RuneterraItem[];
}

/** An item. See https://www.communitydragon.org/docs/games/runeterra-cards#relics-and-items */
export interface RuneterraItem {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** `common`, `rare`, `epic` or `special` */
  rarity: "common" | "rare" | "epic" | "special";
  /** Players see it in the lists of the game */
  isListed: boolean;
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
  /** What it adds to the card. `-1` makes it cheaper */
  cost: number;
  /** What it adds to the card. `-1` makes it cheaper */
  attack: number;
  /** What it adds to the card. `-1` makes it cheaper */
  health: number;
  /** Keywords it gives */
  keywords: string[];
  /** The types of cards it is for, empty when it does not say */
  cardTypes: string[];
  /** Ids of the cards it creates, summons or turns into */
  associatedCards: string[];
  /** Path of a picture */
  icon: string | null;
  /** `true` for the improvements a champion keeps after an adventure */
  isPermanent: boolean;
}

/** Runes, since `6.08.45`. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraRunesFile {
  /** The version of the game that the file is from */
  version: string;
  /** Runes, since `6.08.45` */
  runes: RuneterraRune[];
}

/** Runes. See https://www.communitydragon.org/docs/games/runeterra-cards#runes */
export interface RuneterraRune {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** Path of a picture */
  icon: string;
  /** Ids of the regions */
  regions: string[];
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** The same with tags: `<card of="01PZ040T2">`, `<keyword of="Barrier">` and `<term of="Strike">` name the `id` of the card or keyword, `<number of="Damage">` is around a number */
  markup: string;
  /** Names of numbers only a running match knows. They are still in the text, as `@Name@`. Only five texts have one, so this list is nearly always empty */
  live: string[];
  /** Ids of the powers it gives */
  powers: string[];
  /** Items it puts on cards: `card` and `item`. `card` is `null` when it is not for a certain card */
  items: RuneterraItemOnCard[];
}

/** Adventures and monthly challenges with their difficulty and boss. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraAdventuresFile {
  /** The version of the game that the file is from */
  version: string;
  /** Adventures and monthly challenges with their difficulty and boss */
  adventures: RuneterraAdventure[];
}

/** Adventures. See https://www.communitydragon.org/docs/games/runeterra-cards#adventures */
export interface RuneterraAdventure {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** `adventure`, `monthly` for the monthly challenges, or `arcane` for the event of 2021 */
  kind: "adventure" | "monthly" | "arcane";
  /** The difficulty: `3.5` is three and a half stars */
  stars: number | null;
  /** Where it is on the map */
  region: string | null;
  /** The id of the boss's card */
  boss: string | null;
  /** Powers that hold for the whole adventure */
  powers: string[];
  /** The only champions that may go there, empty for all */
  champions: string[];
  /** Path of a picture */
  picture: string | null;
}

/** Fights, shops, healers and other stops. See https://www.communitydragon.org/docs/games/runeterra-cards */
export interface RuneterraEncountersFile {
  /** The version of the game that the file is from */
  version: string;
  /** Fights, shops, healers and other stops */
  encounters: RuneterraEncounter[];
}

/** Encounters. See https://www.communitydragon.org/docs/games/runeterra-cards#encounters */
export interface RuneterraEncounter {
  /** The same in every language. The files name each other by it */
  id: string;
  /** Translated */
  name: string;
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
  /** `enemy`, `strongEnemy`, `miniboss`, `boss`, `healer`, `shop`, `treasure`, `special`, `events` (the special ones without a fight, such as an item chest), `reward`, `supportChampion` or `home` */
  type: "enemy" | "strongEnemy" | "miniboss" | "boss" | "healer" | "shop" | "treasure" | "special" | "events" | "reward" | "supportChampion" | "home" | null;
  /** `common`, `rare`, `epic`, `legendary` or `special` */
  rarity: "common" | "rare" | "epic" | "legendary" | "special";
  /** The card that stands for it */
  card: string;
  /** What you can do: `name` and `description` */
  choices: RuneterraEncounterChoice[];
  /** The enemy's side */
  battles: RuneterraEncounterBattle[];
  /** Ids of the adventures it has a story in */
  adventures: string[];
}

/** What you can do: `name` and `description` */
export interface RuneterraEncounterChoice {
  /** Translated */
  name: string;
  /** The text with its numbers and names, and `\n` for a new line */
  description: string;
}

/** A battle. See https://www.communitydragon.org/docs/games/runeterra-cards#encounters */
export interface RuneterraEncounterBattle {
  /** The higher the adventure, the higher the level it takes */
  level: number;
  /** What the enemy starts with */
  health: number | null;
  /** What the enemy starts with */
  mana: number | null;
  /** Ids of the enemy's powers */
  powers: string[];
  /** Items on the enemy's cards: `card` and `item` */
  items: RuneterraItemOnCard[];
}

/** Guardians, the companions beside the board. See https://www.communitydragon.org/docs/games/runeterra-collectibles */
export interface RuneterraGuardiansFile {
  version: string;
  /** Guardians, the companions beside the board */
  guardians: RuneterraGuardian[];
}

/** A guardian. See https://www.communitydragon.org/docs/games/runeterra-collectibles#what-all-of-them-have */
export interface RuneterraGuardian {
  /** The same in every language and version */
  id: string;
  name: string;
  description: string;
  /** What it belongs to, in capitals as in the game: `RUINATION COLLECTION`. Emotes have none */
  collection: string | null;
  /** `common`, `rare`, `epic` or `legendary`. Icons have none */
  rarity: "common" | "rare" | "epic" | "legendary" | null;
  /** What it costs in the store, in coins. `null` when it is not for sale there */
  price: number | null;
  /** The day it came out: `2021-11-23`. `null` for some of the oldest, and older versions of the game say it of few things or none */
  released: string | null;
  /** Only there for a time, such as during an event */
  isLegacy: boolean;
  /** Everybody has it from the start */
  isFree: boolean;
  /** `false` for what no player can own */
  isCollectible: boolean;
  /** Path of its picture */
  picture: string | null;
  /** The guardian in front of its background */
  portrait: string | null;
  /** The background alone */
  background: string | null;
  /** What it looks like in a match */
  pictures: string[];
}

/** Boards. See https://www.communitydragon.org/docs/games/runeterra-collectibles */
export interface RuneterraBoardsFile {
  version: string;
  /** Boards */
  boards: RuneterraBoard[];
}

/** A board. See https://www.communitydragon.org/docs/games/runeterra-collectibles#boards-and-icons */
export interface RuneterraBoard {
  /** The same in every language and version */
  id: string;
  name: string;
  description: string;
  /** What it belongs to, in capitals as in the game: `RUINATION COLLECTION`. Emotes have none */
  collection: string | null;
  /** `common`, `rare`, `epic` or `legendary`. Icons have none */
  rarity: "common" | "rare" | "epic" | "legendary" | (string & {}) | null;
  /** What it costs in the store, in coins. `null` when it is not for sale there */
  price: number | null;
  /** The day it came out: `2021-11-23`. `null` for some of the oldest, and older versions of the game say it of few things or none */
  released: string | null;
  /** Only there for a time, such as during an event */
  isLegacy: boolean;
  /** Everybody has it from the start */
  isFree: boolean;
  /** `false` for what no player can own */
  isCollectible: boolean;
  /** Path of its picture */
  picture: string | null;
  /** The large picture that shows while a match loads */
  background: string | null;
  /** What the board looks like in a match */
  pictures: string[];
}

/** Card backs. See https://www.communitydragon.org/docs/games/runeterra-collectibles */
export interface RuneterraCardbacksFile {
  version: string;
  /** Card backs */
  cardbacks: RuneterraCardback[];
}

export interface RuneterraCardback {
  /** The same in every language and version */
  id: string;
  name: string;
  description: string;
  /** What it belongs to, in capitals as in the game: `RUINATION COLLECTION`. Emotes have none */
  collection: string | null;
  /** `common`, `rare`, `epic` or `legendary`. Icons have none */
  rarity: "common" | "rare" | "epic" | "legendary" | null;
  /** What it costs in the store, in coins. `null` when it is not for sale there */
  price: number | null;
  /** The day it came out: `2021-11-23`. `null` for some of the oldest, and older versions of the game say it of few things or none */
  released: string | null;
  /** Only there for a time, such as during an event */
  isLegacy: boolean;
  /** Everybody has it from the start */
  isFree: boolean;
  /** `false` for what no player can own */
  isCollectible: boolean;
  /** Path of its picture */
  picture: string | null;
}

/** Emotes. See https://www.communitydragon.org/docs/games/runeterra-collectibles */
export interface RuneterraEmotesFile {
  version: string;
  /** Emotes */
  emotes: RuneterraEmote[];
}

export interface RuneterraEmote {
  /** The same in every language and version */
  id: string;
  name: string;
  description: string;
  /** What it belongs to, in capitals as in the game: `RUINATION COLLECTION`. Emotes have none */
  collection: string | null;
  /** `common`, `rare`, `epic` or `legendary`. Icons have none */
  rarity: "common" | "rare" | "epic" | "legendary" | null;
  /** What it costs in the store, in coins. `null` when it is not for sale there */
  price: number | null;
  /** The day it came out: `2021-11-23`. `null` for some of the oldest, and older versions of the game say it of few things or none */
  released: string | null;
  /** Only there for a time, such as during an event */
  isLegacy: boolean;
  /** Everybody has it from the start */
  isFree: boolean;
  /** `false` for what no player can own */
  isCollectible: boolean;
  /** Path of its picture */
  picture: string | null;
}

/** Profile icons, also those for ranks. See https://www.communitydragon.org/docs/games/runeterra-collectibles */
export interface RuneterraIconsFile {
  version: string;
  /** Profile icons, also those for ranks */
  icons: RuneterraIcon[];
}

/** An icon. See https://www.communitydragon.org/docs/games/runeterra-collectibles#boards-and-icons */
export interface RuneterraIcon {
  /** The same in every language and version */
  id: string;
  name: string;
  description: string;
  /** What it belongs to, in capitals as in the game: `RUINATION COLLECTION`. Emotes have none */
  collection: string | null;
  /** `common`, `rare`, `epic` or `legendary`. Icons have none */
  rarity: string | null;
  /** What it costs in the store, in coins. `null` when it is not for sale there */
  price: number | null;
  /** The day it came out: `2021-11-23`. `null` for some of the oldest, and older versions of the game say it of few things or none */
  released: string | null;
  /** Only there for a time, such as during an event */
  isLegacy: boolean;
  /** Everybody has it from the start */
  isFree: boolean;
  /** `false` for what no player can own */
  isCollectible: boolean;
  /** Path of its picture */
  picture: string | null;
  /** The `id` of its region */
  region: string | null;
}

/** All champions without abilities or attack variants, about 160 KB: names, lanes, roles and base stats. See https://www.communitydragon.org/docs/league/ability-numbers */
export interface LeagueChampionsSummary {
  champions: LeagueChampionSummary[];
}

export interface LeagueChampionSummary {
  /** Champion id, the same as in the client's files */
  id: number;
  /** Internal name. Wukong is `MonkeyKing` */
  alias: string;
  /** The champion's own name. Translated */
  name: string;
  /** "the Nine-Tailed Fox". Translated */
  title: string;
  /** The same as in the client's files */
  roles: string[];
  /** Path of the square portrait in the patch folder */
  icon: string;
  /** Translated name of the primary bar, such as Kled's Courage. Omitted for a hidden bar or an unknown name. Read `costText` for what an ability costs */
  resource?: string;
  /** Base stats */
  stats: LeagueChampionStats;
  /** The lanes the champion is played in, the most common one first */
  positions: LeagueChampionPosition[];
  /** `melee` or `ranged` */
  attackType: "melee" | "ranged";
  /** `physical`, `magic` or `mixed` */
  damageType: "physical" | "magic" | "mixed";
  /** `1` to `3`, as in the client */
  difficulty: number;
  /** What the champion is good at */
  strengths: LeagueChampionStrengths;
  /** `1` to `10`: `1` fights with basic attacks, `10` with abilities */
  style: number;
  /** The basic attack of a ranged champion */
  attack?: LeagueAttack;
  /** "Mobile", "Burst". Translated. Since `15.13` */
  tags?: string[];
  /** The patch the champion came with, such as `7.23`. Left out for those from before 2017 */
  since?: string;
}

/** Fields. See https://www.communitydragon.org/docs/league/history#fields */
export interface LeagueChampionHistory {
  /** The oldest patch there is anything of in this language */
  first: string;
  /** One for each patch that changed something, the newest first */
  versions: LeagueChampionHistoryVersion[];
}

/** One for each patch that changed something, the newest first */
export interface LeagueChampionHistoryVersion {
  /** The first patch with these numbers and texts. They stay until the next entry above */
  patch: string;
  /** What it was. `null` when the patch did not have it, for example an item that was taken out */
  data: LeagueChampionHistoryData | null;
}

/** What it was. `null` when the patch did not have it, for example an item that was taken out */
export interface LeagueChampionHistoryData {
  /** The champion's own name. Translated */
  name: string;
  /** Base stats */
  stats: LeagueChampionStats;
  /** Always five: passive, Q, W, E, R */
  abilities: LeagueAbilityHistory[];
  /** The basic attack of a ranged champion */
  attack?: LeagueChampionHistoryDataAttack;
}

/** Always five: passive, Q, W, E, R */
export interface LeagueAbilityHistory {
  /** `P`, `Q`, `W`, `E` or `R` */
  slot: "P" | "Q" | "W" | "E" | "R";
  /** Name of the spell in the bin file */
  spell: string;
  /** Translated */
  name: string;
  /** The text with its numbers. Translated */
  description: string;
  /** The extra lines the game shows while you hold Shift */
  details?: string;
  /** How many ranks it has: 1 for passives */
  ranks: number;
  /** Cooldown in seconds and cost per rank */
  cooldown?: number[];
  /** Cooldown in seconds and cost per rank */
  cost?: number[];
  /** Display override when given, otherwise the cast range, in game units per rank */
  range?: number[];
  /** Cast range in the spell record, in game units per rank */
  castRange?: number[];
  /** Separate range to show the player, in game units per rank. Only present for a display override */
  displayRange?: number[];
  /** "55/65/75/85/95 Mana" */
  costText?: string;
  /** How many can be stored, per rank */
  charges?: number[];
  /** Seconds until the next one is stored, per rank */
  recharge?: number[];
  /** Seconds before the ability goes off. `0` is at once. Left out for passives and when it follows attack speed */
  castTime?: number;
  /** Seconds the champion channels or charges at most, per rank */
  channel?: number[];
  /** What the ability shoots */
  missiles?: LeagueAbilityHistoryMissile[];
  /** The same key in another form: Nidalee as a cougar, Hwei's nine spells */
  shapes?: LeagueAbilityHistory[];
}

/** What the ability shoots */
export interface LeagueAbilityHistoryMissile {
  /** Name of the missile in the bin file */
  spell: string;
  /** Units per second. For a missile that speeds up or slows down, the speed it starts at */
  speed?: number;
  /** The slowest and fastest it can get */
  minSpeed?: number;
  /** The slowest and fastest it can get */
  maxSpeed?: number;
  /** How much the speed changes every second. Below zero it slows down */
  acceleration?: number;
  /** In place of a speed: the seconds it always takes, near or far */
  travelTime?: number;
  /** Half-width in game units, from the center line to one edge. Double it for the full width */
  width?: number;
  /** The missile spell's own cast range in game units per rank */
  castRange?: number[];
  /** How it flies when that is not straight and even: `accelerating`, `slowing`, `time` (always the same time), `curve`, `circle`, `wall` (along a wall), `guided` (follows the mouse), `physics` or `variable` */
  movement?: "accelerating" | "slowing" | "time" | "curve" | "circle" | "wall" | "guided" | "physics" | "variable";
}

/** The basic attack of a ranged champion */
export interface LeagueChampionHistoryDataAttack {
  /** Seconds before the attack leaves. More attack speed makes it shorter */
  castTime?: number;
  /** Speed of the basic shot in units per second. Instant hits omit it. A spell speed alone cannot establish that the attack fires a missile */
  missileSpeed?: number;
}

/** An item. See https://www.communitydragon.org/docs/league/history */
export interface LeagueItemHistory {
  /** The oldest patch there is anything of in this language */
  first: string;
  /** One for each patch that changed something, the newest first */
  versions: LeagueItemHistoryVersion[];
}

/** One for each patch that changed something, the newest first */
export interface LeagueItemHistoryVersion {
  /** The first patch with these numbers and texts. They stay until the next entry above */
  patch: string;
  /** What it was. `null` when the patch did not have it, for example an item that was taken out */
  data: LeagueItemHistoryData | null;
}

/** An item. See https://www.communitydragon.org/docs/league/history#what-data-has */
export interface LeagueItemHistoryData {
  /** Translated */
  name: string;
  /** Cost of the last step, the combine cost */
  price: number;
  /** Total gold, parts included */
  priceTotal: number;
  /** Can be bought in at least one mode */
  inStore: boolean;
  /** What the item gives */
  stats: LeagueItemStats;
  /** The text with its numbers. Empty for items that only give stats */
  description: string;
  /** The names of the items it was made of, because an old recipe can have items that are gone */
  parts?: string[];
}

/** A rune. See https://www.communitydragon.org/docs/league/history */
export interface LeagueRuneHistory {
  /** The oldest patch there is anything of in this language */
  first: string;
  /** One for each patch that changed something, the newest first */
  versions: LeagueRuneHistoryVersion[];
}

/** One for each patch that changed something, the newest first */
export interface LeagueRuneHistoryVersion {
  /** The first patch with these numbers and texts. They stay until the next entry above */
  patch: string;
  /** What it was. `null` when the patch did not have it, for example an item that was taken out */
  data: LeagueRuneHistoryData | null;
}

/** What it was. `null` when the patch did not have it, for example an item that was taken out */
export interface LeagueRuneHistoryData {
  /** Translated */
  name: string;
  /** The text with its numbers. Empty for items that only give stats */
  description: string;
}

/** An augment. See https://www.communitydragon.org/docs/league/history */
export interface LeagueAugmentHistory {
  /** The oldest patch there is anything of in this language */
  first: string;
  /** One for each patch that changed something, the newest first */
  versions: LeagueAugmentHistoryVersion[];
}

/** A version. See https://www.communitydragon.org/docs/league/history#fields */
export interface LeagueAugmentHistoryVersion {
  /** The first patch with these numbers and texts. They stay until the next entry above */
  patch: string;
  /** What it was. `null` when the patch did not have it, for example an item that was taken out */
  data: LeagueAugmentHistoryData | null;
}

/** What it was. `null` when the patch did not have it, for example an item that was taken out */
export interface LeagueAugmentHistoryData {
  /** Translated */
  name: string;
  /** `silver`, `gold`, `prismatic` or `eventchoice` */
  rarity: "silver" | "gold" | "prismatic" | "eventchoice";
  /** The text with its numbers. Empty for items that only give stats */
  description: string;
}

/** Which patches touched a file. See https://www.communitydragon.org/docs/league/changes#which-patches-touched-a-file */
export interface LeagueFileChanges {
  /** The path you asked for */
  path: string;
  /** The oldest patch that was looked at */
  since: string;
  /** The patches that touched the file, newest first. Empty when none did, also for a path that never existed */
  patches: LeagueFileChange[];
}

/** Which patches touched a file. See https://www.communitydragon.org/docs/league/changes#which-patches-touched-a-file */
export interface LeagueFileChange {
  /** The patch, or `pbe` */
  patch: string;
  /** `added`, `changed`, `moved` or `removed` */
  fate: "added" | "changed" | "moved" | "removed";
  /** For a moved file, the path it had before. The older patches in the list are about that path */
  from?: string;
  /** For a path that a file left, where the file went */
  to?: string;
}

/** What is in a model. See https://www.communitydragon.org/docs/league/models#what-is-in-a-model */
export interface LeagueModel {
  /** As in the address */
  patch: string;
  /** The name of its folder */
  character: string;
  /** The number of the skin or chroma, 0 for the base skin */
  skin: number;
  /** The form this is about, `null` for the first one. Add `?form=` to read about another */
  form: string | null;
  /** The other forms it can have */
  forms: string[];
  /** The parts you see while it stands still. They have the same names in the file */
  parts: string[];
  /** The animation of standing still */
  idle: string | null;
  /** All its animations */
  animations: LeagueAnimation[];
}

/** What is in a model. See https://www.communitydragon.org/docs/league/models#what-is-in-a-model */
export interface LeagueAnimation {
  /** Riot's name for it, also in the file */
  name: string;
  /** The same in words: "Attack 1 to idle" */
  label: string;
}

export interface LeagueModels {
  patch: string;
  characters: LeagueModelCharacter[];
}

/** Everything that has a model. See https://www.communitydragon.org/docs/league/models#everything-that-has-a-model */
export interface LeagueModelCharacter {
  /** The name of its folder, for the address */
  character: string;
  /** The champion's id */
  champion?: number;
  /** The numbers of its skins and chromas */
  skins: number[];
}

export interface LeagueMapModels {
  patch: string;
  maps: LeagueMapModelsMap[];
}

/** The list of maps. See https://www.communitydragon.org/docs/league/maps#the-list-of-maps */
export interface LeagueMapModelsMap {
  /** The folder: `map11` for Summoner's Rift, `map12` for ARAM, `map22` for TFT, `map30` for Arena, `map453` for Classic Rift. `sr` has three test and event versions of Summoner's Rift */
  map: string;
  /** Which map of this folder, such as `base_srx` */
  version: string;
  /** Both in one: `map11/base_srx` */
  key: string;
  /** The address of the `.glb`, from the folder where the list is */
  file: string;
  /** Its English name. A map without a name has its `version` in words */
  name: string;
  /** What you can choose with `?layer=`. `text` is the word for the address */
  layers: LeagueMapModelsMapLayer[];
  /** The same for `?pit=` */
  pits: LeagueMapModelsMapPit[];
  /** The `layer` and the `pit` you get without choosing, by their `bit` */
  start: LeagueMapModelsMapStart;
  /** A good place to look from: `position`, and the point to look at in `target` */
  camera: LeagueMapModelsMapCamera;
  /** The size in bytes of Riot's file with the shape */
  mapgeo: number;
}

/** What you can choose with `?layer=`. `text` is the word for the address */
export interface LeagueMapModelsMapLayer {
  bit: number;
  /** What you can choose with `?layer=`. `text` is the word for the address */
  text: string;
}

/** The same for `?pit=` */
export interface LeagueMapModelsMapPit {
  bit: number;
  text: string;
}

/** The `layer` and the `pit` you get without choosing, by their `bit` */
export interface LeagueMapModelsMapStart {
  /** The `layer` and the `pit` you get without choosing, by their `bit` */
  layer: number;
  /** The `layer` and the `pit` you get without choosing, by their `bit` */
  pit: number;
}

/** A good place to look from: `position`, and the point to look at in `target` */
export interface LeagueMapModelsMapCamera {
  /** A good place to look from: `position`, and the point to look at in `target` */
  position: number[];
  /** A good place to look from: `position`, and the point to look at in `target` */
  target: number[];
}

/** Towers, camps, plants, paths and more, with their positions. One file for all languages. See https://www.communitydragon.org/docs/league/map-places */
export interface LeagueMapPlaces {
  version: string;
  places: Record<string, LeagueMapPlace[]>;
}

/** What is in the list. See https://www.communitydragon.org/docs/league/map-places#what-is-in-the-list */
export interface LeagueMapPlace {
  /** An `id` is there once in each list */
  id: string;
  /** An `id` is there once in each list */
  kind: string;
  /** The game's own name for it, not translated */
  name: string | null;
  /** 100 is blue, 200 is red, 300 belongs to nobody */
  team: number | null;
  /** `top`, `mid` or `bot` */
  lane: "top" | "mid" | "bot" | null;
  /** Of a tower */
  tier: string | null;
  /** `x` and `y` as in match data */
  position: number[] | null;
  /** How high the ground is there */
  height: number | null;
  /** Only camps. See Camps */
  monsters?: LeagueCampMonster[];
  /** Only camps: which icon the minimap uses */
  icon?: string | null;
  /** Only camps: the game's `CampLevel`. Dragon, Baron, Voidgrubs and Rift Herald have 2 */
  level?: number | null;
  /** Only camps. The files do not know when a camp comes and how long it takes to come back */
  first?: null;
  /** Only camps. The files do not know when a camp comes and how long it takes to come back */
  respawn?: null;
  /** The second of the match after which a camp no longer comes. Voidgrubs and the Rift Herald have it */
  stop?: number;
  /** Only `minion-path` */
  points?: number[][];
  /** Only `ward-pad` */
  area?: number[][];
  /** Three plants of Arena have it */
  layers?: number;
  /** Many plants of Arena belong to a set, and this names it. A match can use just one of the sets */
  script?: string;
  spawns?: LeagueMapSpawn[];
}

/** Camps. See https://www.communitydragon.org/docs/league/map-places#camps */
export interface LeagueCampMonster {
  /** Its name is in `monsters` of the first file: `monsters["SRU_Gromp"]` */
  key: string;
  /** Its entry in the game's own files */
  record: string;
  /** Where this one stands. `null` for the dragons: take the position of the camp */
  position: number[] | null;
  height: number | null;
}

export interface LeagueMapSpawn {
  position: number[];
  height: number;
}

/** `pictures`, one entry per picture. See https://www.communitydragon.org/docs/league/interface */
export interface LeagueInterfacePictures {
  pictures: LeagueInterfacePicture[];
}

/** Pictures. See https://www.communitydragon.org/docs/league/interface#pictures */
export interface LeagueInterfacePicture {
  /** Original path without the extension, or the sheet path followed by an element name. Several elements can use the same picture */
  id: string;
  /** Searchable name. Where several pictures would have the same one, it starts with the part they belong to, such as `Radiant Item Hover` */
  name: string;
  /** PNG path from the patch folder, including `game/` */
  sheet: string;
  /** Left, top, width and height in pixels of the sheet. Absent for a whole file */
  box?: number[];
  /** Size of the PNG in pixels */
  width: number;
  /** Size of the PNG in pixels */
  height: number;
  /** Fixed edges in left, top, right, bottom order. Read `cut` pixels from the picture and draw them at `draw` units of the layout. Stretch the middle */
  slices?: LeagueInterfacePictureSlices;
  /** A film strip. Read `count` frames in rows of `columns`, left to right, at `fps` frames per second */
  frames?: LeagueInterfacePictureFrames;
  /** `lol` or `tft` where known */
  game?: "lol" | "tft";
  /** Mode folder when specific to one mode */
  mode?: string;
  /** Screen ids using the picture */
  screens: string[];
}

/** Fixed edges in left, top, right, bottom order. Read `cut` pixels from the picture and draw them at `draw` units of the layout. Stretch the middle */
export interface LeagueInterfacePictureSlices {
  /** Fixed edges in left, top, right, bottom order. Read `cut` pixels from the picture and draw them at `draw` units of the layout. Stretch the middle */
  cut: number[];
  /** Fixed edges in left, top, right, bottom order. Read `cut` pixels from the picture and draw them at `draw` units of the layout. Stretch the middle */
  draw: number[];
}

/** A film strip. Read `count` frames in rows of `columns`, left to right, at `fps` frames per second */
export interface LeagueInterfacePictureFrames {
  /** A film strip. Read `count` frames in rows of `columns`, left to right, at `fps` frames per second */
  count: number;
  /** A film strip. Read `count` frames in rows of `columns`, left to right, at `fps` frames per second */
  columns: number;
  /** A film strip. Read `count` frames in rows of `columns`, left to right, at `fps` frames per second */
  fps: number;
}

/** `screens`, one entry per layout. See https://www.communitydragon.org/docs/league/interface */
export interface LeagueInterfaceScreens {
  screens: LeagueInterfaceSummary[];
}

/** Screens. See https://www.communitydragon.org/docs/league/interface#screens */
export interface LeagueInterfaceSummary {
  /** Path after `screens/`, without `.json`. A variant can have another path component */
  id: string;
  /** Screen name */
  name: string;
  /** As for pictures */
  game?: "lol" | "tft";
  /** As for pictures */
  mode?: string;
  /** Total number of elements across all scenes */
  elements: number;
  /** Source width and height */
  size: number[];
  /** Picture id for a preview */
  picture?: string;
}

/** One layout with its `size` and `scenes`. See https://www.communitydragon.org/docs/league/interface */
export interface LeagueInterfaceScreen {
  /** Left, top, width and height from the top left. Use the screen's source size unless the element gives its own */
  size: number[];
  scenes: LeagueInterfaceScene[];
}

/** A scene. See https://www.communitydragon.org/docs/league/interface#screens */
export interface LeagueInterfaceScene {
  /** Unique within this file, as are element ids */
  id: string;
  /** Lower layers are behind higher ones */
  layer: number;
  /** Parent scene. Hiding it hides its children */
  parent?: string;
  /** Initially hidden */
  hidden?: boolean;
  /** Scene containing the scrolling content */
  pane?: string;
  /** The drawing and controls */
  elements: LeagueInterfaceElement[];
}

/** The drawing and controls */
export interface LeagueInterfaceElement {
  /** Local id and kind, such as `icon`, `text`, `region`, `clip`, `effect`, `button`, `group`, `slider` or `bar`. Other kinds keep their original names */
  id: string;
  /** Local id and kind, such as `icon`, `text`, `region`, `clip`, `effect`, `button`, `group`, `slider` or `bar`. Other kinds keep their original names */
  kind: string;
  /** As for scenes. Optional fields below occur only where used */
  layer: number;
  /** Child ids, border id, layout region and hit region */
  parts?: string[];
  /** Left, top, width and height from the top left. Use the screen's source size unless the element gives its own */
  rect?: number[];
  /** Fractional x and y. After scaling uniformly to fit, add these fractions of the extra width and height. Four numbers anchor the top left and bottom right separately */
  anchor?: number[];
  /** Key in `texts`, font size in pixels and horizontal and vertical alignment. 0 starts, 1 centers, 2 ends */
  align?: number[];
  /** Key in `texts`, font size in pixels and horizontal and vertical alignment. 0 starts, 1 centers, 2 ends */
  font?: number;
  /** Red, green, blue, alpha from 0 to 255. Flip along `x`, `y` or both (`xy`) */
  color?: number[];
  /** As for scenes. Optional fields below occur only where used */
  hidden?: boolean;
  /** Picture id and any override of its fixed edges */
  picture?: string;
  /** Key in `texts`, font size in pixels and horizontal and vertical alignment. 0 starts, 1 centers, 2 ends */
  key?: string;
  /** Child ids, border id, layout region and hit region */
  hit?: string;
  /** Initial state and a dictionary of element ids to show in each state. Hide the other states' parts */
  states?: Record<string, string[]>;
  /** Initial state and a dictionary of element ids to show in each state. Hide the other states' parts */
  state?: string;
  /** Scene to clip to the region */
  clip?: string;
  /** Child ids, border id, layout region and hit region */
  region?: string;
  /** Red, green, blue, alpha from 0 to 255. Flip along `x`, `y` or both (`xy`) */
  flip?: string;
  /** Bar fill ids, tip ids, fill direction code and starting percentage */
  fill?: string[];
  /** Bar fill ids, tip ids, fill direction code and starting percentage */
  tips?: string[];
  /** Bar fill ids, tip ids, fill direction code and starting percentage */
  start?: number;
  /** Child ids, border id, layout region and hit region */
  frame?: string;
  /** Picture id and any override of its fixed edges */
  slices?: LeagueInterfacePictureSlices;
  /** Left, top, width and height from the top left. Use the screen's source size unless the element gives its own */
  size?: number[];
  /** Bar fill ids, tip ids, fill direction code and starting percentage */
  direction?: number;
}

/** What a patch changed. See https://www.communitydragon.org/docs/league/interface#what-a-patch-changed */
export interface LeagueInterfaceChanges {
  /** The patch it is compared with */
  before: string;
  /** Lists of picture ids: `new`, `changed` and `gone` */
  pictures: LeagueInterfaceChangesPictures;
  /** The same lists for screen ids */
  screens: LeagueInterfaceChangesScreens;
}

/** Lists of picture ids: `new`, `changed` and `gone` */
export interface LeagueInterfaceChangesPictures {
  /** Lists of picture ids: `new`, `changed` and `gone` */
  new: string[];
  /** Lists of picture ids: `new`, `changed` and `gone` */
  changed: string[];
  /** Lists of picture ids: `new`, `changed` and `gone` */
  gone: null[];
}

/** The same lists for screen ids */
export interface LeagueInterfaceChangesScreens {
  new: string[];
  changed: string[];
  gone: null[];
}

/** Which part of the map each spot belongs to: a lane, the river, a jungle, a pit. One file for all languages. See https://www.communitydragon.org/docs/league/map-places */
export interface LeagueMapAreas {
  version: string;
  areas: Record<string, LeagueMapGrid>;
  layers: Record<string, LeagueMapLayer>;
  overlays: Record<string, LeagueMapOverlay[]>;
}

/** Fields of the areas. See https://www.communitydragon.org/docs/league/map-places#fields-of-the-areas */
export interface LeagueMapGrid {
  /** `x` and `y` of the bottom left corner of the first square. It is not the corner of the minimap */
  low: number[];
  /** How wide a square is */
  cell: number;
  /** Which of the `layers` says what the ground is */
  ground: string;
  /** The same for the other four */
  area?: string;
  /** The same for the other four */
  lane?: string;
  /** The same for the other four */
  spot?: string;
  /** The same for the other four */
  line?: string;
  /** Changes to the map that can happen in a match */
  overlays?: string[];
}

/** Fields of the areas. See https://www.communitydragon.org/docs/league/map-places#fields-of-the-areas */
export interface LeagueMapLayer {
  /** What each letter means: `id`, and `name`, the game's own name or `null`. For `ground` also the game's `flags` */
  key: Record<string, LeagueMapLetter>;
  /** One letter for each square. The first row is at the bottom of the map, the first letter at the left */
  rows: string[];
}

/** What each letter means: `id`, and `name`, the game's own name or `null`. For `ground` also the game's `flags` */
export interface LeagueMapLetter {
  /** What each letter means: `id`, and `name`, the game's own name or `null`. For `ground` also the game's `flags` */
  id: string;
  /** What each letter means: `id`, and `name`, the game's own name or `null`. For `ground` also the game's `flags` */
  name: string | null;
  /** What each letter means: `id`, and `name`, the game's own name or `null`. For `ground` also the game's `flags` */
  flags?: number;
}

export interface LeagueMapOverlay {
  x: number;
  y: number;
  ground?: string[];
  area?: string[];
  lane?: string[];
  spot?: string[];
  line?: string[];
}

export interface LeagueSkinAssets {
  champion: string;
  skins: LeagueSkinOwn[];
}

/** What a skin has of its own. See https://www.communitydragon.org/docs/league/collection#what-a-skin-has-of-its-own */
export interface LeagueSkinOwn {
  /** The skin or the form */
  id: number;
  /** The same words as in `own` of the skins */
  own: ("voice" | "sounds" | "recall" | "animations" | "effects" | "icons" | (string & {}))[];
  /** What it takes from other skins. The base skin of the champion is not among them */
  borrowed: LeagueSkinBorrowed[];
  /** The banks with its voice lines and sounds, also those of the base skin */
  voice: LeagueSkinBank[];
  /** The banks with its voice lines and sounds, also those of the base skin */
  sounds: LeagueSkinBank[];
  /** The animations that the base skin does not have. Not there before `9.7` */
  animations?: LeagueSkinAnimation[];
  /** Whose effects it uses. Not there before `9.7` */
  effects?: LeagueSkinEffects[];
  /** Paths of its ability icons */
  icons: string[];
}

/** What a skin has of its own. See https://www.communitydragon.org/docs/league/collection#what-a-skin-has-of-its-own */
export interface LeagueSkinBorrowed {
  /** Id of the other skin. It can be one of another champion */
  skin: number;
  /** The same words as in `own` */
  parts: ("voice" | "sounds" | "recall" | "animations" | "effects" | "icons" | (string & {}))[];
}

/** A bank. See https://www.communitydragon.org/docs/league/collection#what-a-skin-has-of-its-own */
export interface LeagueSkinBank {
  /** The name in the game's files: `Yorick_Skin59_SFX` */
  name: string;
  /** Id of the skin that it belongs to. `83000` is Yorick without a skin */
  skin: number | null;
  /** How many different events play something from it. Spirit Blossom Yone has two banks: the usual one with 46, and his own with 2 */
  events: number;
}

/** An animation. See https://www.communitydragon.org/docs/league/collection#what-a-skin-has-of-its-own */
export interface LeagueSkinAnimation {
  /** What the game calls the clip: `Recall`, `Dance_Loop`. `{36eede9f}` when nobody knows its name */
  name: string;
  /** Path of the `.anm` file */
  file: string;
  /** The file that the champion plays for this clip without the skin. `null` when there is none */
  replaces: string | null;
  /** Id of the skin that the file belongs to */
  skin: number | null;
  /** Other clips that play this one: `Dance` plays `Dance_Intro` and `Dance_Loop` */
  playedBy: string[];
}

/** What a skin has of its own. See https://www.communitydragon.org/docs/league/collection#what-a-skin-has-of-its-own */
export interface LeagueSkinEffects {
  /** Id of the skin that they belong to */
  skin: number | null;
  /** How many of them it uses */
  count: number;
}

/** The shop, levels and rounds. See https://www.communitydragon.org/docs/games/tft-numbers#the-shop-levels-and-rounds */
export interface TftRules {
  /** The number of the set */
  set: number;
  /** What everybody starts with */
  player?: TftRulesPlayer;
  /** Experience and odds of each level */
  levels: TftRulesLevel[];
  /** How many champions there are of each cost */
  costs: TftRulesCost[];
  /** Gold for each round */
  income: TftRulesIncome;
  /** The rounds of each stage */
  stages: TftRulesStage[];
  /** For each kind of round the path of the sign that the game shows while it runs */
  roundIcons?: Record<string, string>;
}

/** The shop, levels and rounds. See https://www.communitydragon.org/docs/games/tft-numbers#the-shop-levels-and-rounds */
export interface TftRulesPlayer {
  /** What every player starts with */
  health: number;
  /** `levels` can have more than this, because the game has odds for them */
  maxLevel: number;
  /** Gold for a new shop */
  rerollPrice: number;
  /** Gold for a click on the button that gives experience */
  experiencePrice: number;
  /** The experience of one click */
  experienceBought: number;
  /** The experience every round gives for free */
  experiencePerRound: number;
}

/** A level. See https://www.communitydragon.org/docs/games/tft-numbers#the-shop-levels-and-rounds */
export interface TftRulesLevel {
  /** Counted from 1 */
  level: number;
  /** What it takes to get to the next level. `null` from `maxLevel` on */
  experience?: number | null;
  /** The chance of each cost in a slot of the shop, from 1 gold up. `0.43` is 43% */
  odds: number[];
}

/** A cost. See https://www.communitydragon.org/docs/games/tft-numbers#the-shop-levels-and-rounds */
export interface TftRulesCost {
  /** The `cost` of a champion */
  cost: number;
  /** How many of each champion of this cost all players share */
  copies: number;
  /** What a champion sells for with one, two and three stars. One with another `price` has its own */
  sellsFor?: number[];
}

/** The shop, levels and rounds. See https://www.communitydragon.org/docs/games/tft-numbers#the-shop-levels-and-rounds */
export interface TftRulesIncome {
  /** Gold for each round, from 1-1 on */
  rounds?: number[];
  /** Gold on top of it for a streak of 1, 2, 3… */
  wins: number[];
  /** Gold on top of it for a streak of 1, 2, 3… */
  losses: number[];
}

/** A stage. See https://www.communitydragon.org/docs/games/tft-numbers#the-shop-levels-and-rounds */
export interface TftRulesStage {
  /** Counted from 1 */
  stage: number;
  /** What each round is: `players`, `monsters`, `carousel`, `augment` (choosing one) or `encounter`. A new set can bring a kind of its own, with the game's word for it */
  rounds: ("players" | "monsters" | "carousel" | "augment" | "encounter")[];
  /** What a lost round costs, on top of the damage for the enemy's champions */
  damage?: number;
}

/** The data file. See https://www.communitydragon.org/docs/games/tft#the-data-file */
export interface TftData {
  /** A list of sets, each with its own units, traits, and names of items and augments. Use this one */
  setData: TftDataSet[];
  /** Every item, augment and consumable of every set */
  items: TftDataItem[];
  /** The older form, with the set number as key. Special versions of a set are missing from it */
  sets: Record<string, TftDataSetByNumber>;
}

/** A set. See https://www.communitydragon.org/docs/games/tft#get-one-set */
export interface TftDataSet {
  /** Internal name, such as `TFTSet18` */
  mutator: string;
  /** The set number */
  number: number;
  /** Not a title, only `Set 19` or an internal name */
  name: string;
  /** Units */
  champions: TftDataChampion[];
  /** Traits */
  traits: TftDataTrait[];
  /** `apiName`s. Look them up in the big `items` list */
  items: string[];
  /** `apiName`s. Look them up in the big `items` list */
  augments: string[];
}

/** A unit. See https://www.communitydragon.org/docs/games/tft#units */
export interface TftDataChampion {
  /** The same as `character_id` in the Riot API */
  apiName: string;
  /** Name of its folder in the game files */
  characterName: string;
  /** Translated */
  name: string | null;
  /** 1 to 5 for units you can buy: its place in the shop's odds */
  cost: number;
  /** The gold it costs, from set 18 on. Mostly the same as `cost`, but Baron Nashor, Rakan, Smeech and Sona of set 19 have a cost of 5 and a price of 7 */
  price?: number;
  /** Translated trait names, not `apiName`s */
  traits: string[];
  /** Such as `ADCarry` */
  role: string | null;
  /** `hp` (health at one star), `armor` (armor), `magicResist` (magic resistance), `damage` (attack damage at one star), `attackSpeed` (attacks per second), `mana` (mana its ability needs), `initialMana` (mana it starts with), `range` (how many hexes it reaches), `critChance` (`0.25` is 25%) and `critMultiplier` (`1.4` is 140% damage) */
  stats: TftDataChampionStats;
  /** `name` (translated), `desc` (text with placeholders), `icon` (path of the picture) and `variables` (numbers for the text) */
  ability: TftDataChampionAbility;
  /** Wide splash art */
  icon: string | null;
  /** Smaller part of the splash */
  squareIcon: string | null;
  /** Square portrait */
  tileIcon: string | null;
}

/** `hp` (health at one star), `armor` (armor), `magicResist` (magic resistance), `damage` (attack damage at one star), `attackSpeed` (attacks per second), `mana` (mana its ability needs), `initialMana` (mana it starts with), `range` (how many hexes it reaches), `critChance` (`0.25` is 25%) and `critMultiplier` (`1.4` is 140% damage) */
export interface TftDataChampionStats {
  /** armor */
  armor: number | null;
  /** attacks per second */
  attackSpeed: number | null;
  /** `0.25` is 25% */
  critChance: number | null;
  /** `1.4` is 140% damage */
  critMultiplier: number;
  /** attack damage at one star */
  damage: number | null;
  /** health at one star */
  hp: number | null;
  /** mana it starts with */
  initialMana: number;
  /** magic resistance */
  magicResist: number | null;
  /** mana its ability needs */
  mana: number;
  /** how many hexes it reaches */
  range: number;
}

/** `name` (translated), `desc` (text with placeholders), `icon` (path of the picture) and `variables` (numbers for the text) */
export interface TftDataChampionAbility {
  /** text with placeholders */
  desc: string | null;
  /** path of the picture */
  icon: string | null;
  /** translated */
  name: string | null;
  /** numbers for the text */
  variables: TftDataChampionAbilityVariable[];
}

/** numbers for the text */
export interface TftDataChampionAbilityVariable {
  name: string;
  value: (number | null)[] | null;
}

/** A trait. See https://www.communitydragon.org/docs/games/tft#traits */
export interface TftDataTrait {
  /** The same as `name` of a trait in the Riot API */
  apiName: string;
  /** Translated */
  name: string;
  /** Text with placeholders */
  desc: string;
  /** White icon */
  icon: string;
  /** One entry for each level of the trait */
  effects: TftDataTraitEffect[];
}

/** A level. See https://www.communitydragon.org/docs/games/tft#traits */
export interface TftDataTraitEffect {
  /** Units needed */
  minUnits: number | null;
  /** Last number of units for this level. `25000` means no limit */
  maxUnits: number;
  /** 1 bronze, 3 silver, 4 unique, 5 gold, 6 prismatic */
  style: number;
  /** Numbers for the text */
  variables: Record<string, number | null>;
}

/** An item or augment. See https://www.communitydragon.org/docs/games/tft#items-and-augments */
export interface TftDataItem {
  /** The same as in `itemNames` and `augments` in the Riot API */
  apiName: string;
  /** Translated */
  name: string | null;
  /** Translated */
  desc: string | null;
  /** `true` for augments */
  isAugment?: boolean;
  /** `apiName`s of the two components */
  composition: string[];
  /** Numbers for the text */
  effects: Record<string, number | null>;
  /** Path of the picture */
  icon: string;
  /** Traits it belongs to or gives */
  associatedTraits: string[];
  /** Traits whose units cannot hold it */
  incompatibleTraits: string[];
  /** Internal labels, some of them hashed */
  tags?: string[];
  /** A unit can hold only one */
  unique: boolean;
  /** Its `apiName` from when TFT was a part of League's client */
  formerApiName?: string;
  /** How rare an augment is: `Silver`, `Gold` or `Prismatic` */
  tier?: "Silver" | "Gold" | "Prismatic";
  /** What an item gives, with the same placeholders as `desc` */
  statLine?: string;
  /** Always empty. Use `apiName` and `composition` */
  id: null;
  /** Always empty. Use `apiName` and `composition` */
  from: null;
}

/** The older form, with the set number as key. Special versions of a set are missing from it */
export interface TftDataSetByNumber {
  /** Not a title, only `Set 19` or an internal name */
  name: string;
  /** Units */
  champions: TftDataChampion[];
  /** Traits */
  traits: TftDataTrait[];
}

/** A unit in the planner. See https://www.communitydragon.org/docs/games/tft#team-planner-codes */
export interface TftTeamPlannerUnit {
  /** The `apiName` of the unit */
  character_id: string;
  /** Its name */
  display_name: string;
  /** Its cost */
  tier: number;
  /** Its number in the planner */
  team_planner_code: number;
  /** `name` (in English), `id` (`apiName` of the trait) and `amount` (how often the unit counts for the trait) */
  traits: TftTeamPlannerTrait[];
  /** Where the unit is in the game files. Missing in set 19 */
  path?: string;
  /** Its pictures. For set 19 they are game paths, see Pictures. The sets before have paths of the League client */
  squareIconPath: string;
  /** Its pictures. For set 19 they are game paths, see Pictures. The sets before have paths of the League client */
  squareSplashIconPath: string;
}

/** `name` (in English), `id` (`apiName` of the trait) and `amount` (how often the unit counts for the trait) */
export interface TftTeamPlannerTrait {
  /** in English */
  name: string;
  /** `apiName` of the trait */
  id: string;
  /** how often the unit counts for the trait */
  amount: number;
}

export interface TftModels {
  game: string;
  pin: string;
  version: string;
  models: TftModelsModel[];
}

/** The list. See https://www.communitydragon.org/docs/games/tft-models#the-list */
export interface TftModelsModel {
  /** Its short name, `elise19` */
  key: string;
  /** What the game calls it, in English: "Dark Star Lumie" */
  name?: string;
  /** For little legends and arenas, the number the game knows it by. `companion.item_ID` in Riot's match data is this number */
  itemId?: number;
  /** For champions, the `key` in the file with all champions */
  champion?: string;
  /** `champion`, `character` (what a champion puts on the board), `minion` (monsters), `tactician` (little legends) or `arena` */
  kind: "champion" | "character" | "minion" | "tactician" | "arena";
  /** The `.glb`, next to the list */
  file?: string;
  /** The size of the file */
  bytes?: number;
  /** The game's own name for it. For a champion, the last part is the `id` in its file: `/Set_19/Champions/Elise/DA_Elise19` */
  package: string;
  /** The game's file with the shape */
  mesh?: string;
  /** How detailed it is */
  vertices?: number;
  /** How detailed it is */
  triangles?: number;
  /** How detailed it is */
  bones?: number;
  /** Its parts */
  parts?: TftModelsModelPart[];
  /** The game's pictures in it */
  pictures?: string[];
  /** Its animations */
  animations?: TftModelsModelAnimation[];
  /** What should have been in it but could not be read */
  problems?: string[];
}

/** The list. See https://www.communitydragon.org/docs/games/tft-models#the-list */
export interface TftModelsModelPart {
  /** The game's name for the part, also in the file */
  name: string;
  /** In an arena, the game's file with this part */
  mesh?: string;
  /** What it looks like */
  material?: string;
  /** What it looks like */
  picture?: string;
  /** Why it is not in the file. Glows, shadows and moving surfaces are programs in the game and have no picture */
  leftOut?: string;
}

/** The list. See https://www.communitydragon.org/docs/games/tft-models#the-list */
export interface TftModelsModelAnimation {
  /** Its name, also in the file */
  name: string;
  /** How long it is */
  seconds: number;
  /** `idle`, `run`, `attack` or `death`, when the game says so */
  role?: "idle" | "run" | "attack" | "death";
}

export interface TwoXkoModels {
  game: string;
  pin: string;
  version: string;
  models: TwoXkoModelsModel[];
}

/** The list. See https://www.communitydragon.org/docs/games/2xko-models#the-list */
export interface TwoXkoModelsModel {
  /** Its short name, `ahriarcade` */
  key: string;
  /** `fighter` (as it comes with the game), `skin`, or `prop` for something they use */
  kind: "fighter" | "skin" | "prop";
  /** In English: "Arcade Ahri" */
  name: string;
  /** The `id` in the file with all skins, which has the name in other languages, the rarity and the picture. A prop has that of its skin */
  id: string;
  /** The `id` in the file with all fighters */
  fighter: string;
  /** The colours in it, by the `id` they have in `colours` of the skin. The first one is what you see without choosing */
  variants: string[];
  /** The `.glb`, next to the list */
  file: string;
  /** The size of the file */
  bytes: number;
  /** The game's own names for the skin and its shape */
  package: string;
  /** The game's own names for the skin and its shape */
  mesh: string;
  /** How detailed it is */
  vertices: number;
  /** How detailed it is */
  triangles: number;
  /** How many bones its skeleton has */
  bones?: number;
  /** Its parts */
  parts: TwoXkoModelsModelPart[];
  /** The game's pictures in it */
  pictures?: string[];
  /** Fighters and skins have twelve. Props have none */
  animations?: TwoXkoModelsModelAnimation[];
}

/** The list. See https://www.communitydragon.org/docs/games/2xko-models#the-list */
export interface TwoXkoModelsModelPart {
  /** The game's name for the part */
  name: string;
  /** The game's file with this part */
  mesh?: string;
  /** What it looks like */
  material?: string;
  /** What it looks like */
  picture?: string;
  /** What it looks like */
  color?: string;
  /** Why it is not in the file. Outlines, glows and shadows are programs in the game and have no picture */
  leftOut?: string;
}

/** The list. See https://www.communitydragon.org/docs/games/2xko-models#the-list */
export interface TwoXkoModelsModelAnimation {
  /** Its name, also in the file */
  name: string;
  /** How long it is */
  seconds: number;
  /** `idle`, `walk`, `run`, `jump`, `win`, `intro`, the attacks `light`, `medium` and `heavy`, the special moves `s1` and `s2`, or `super` */
  role: "idle" | "walk" | "run" | "jump" | "win" | "intro" | "light" | "medium" | "heavy" | "s1" | "s2" | "super";
  /** For `s1`, `s2` and `super`: the `id` of the move in `moves` of the fighter, which has its name, buttons and video */
  move?: string;
}

export interface ValorantModels {
  game: string;
  pin: string;
  version: string;
  models: ValorantModelsModel[];
}

/** The list. See https://www.communitydragon.org/docs/games/valorant-models#the-list */
export interface ValorantModelsModel {
  /** Its short name, `ak_dragon` */
  key: string;
  /** `skin` for a gun, `melee`, `buddy` or `agent` */
  kind: "skin" | "melee" | "buddy" | "agent";
  /** In English: "Elderflame Vandal" */
  name: string;
  /** The `id` in the file with all skins, buddies or agents, which has the name in other languages, the rarity and the picture */
  id: string;
  /** For `skin` and `melee`: the `id` in the file with all weapons */
  weapon?: string;
  /** The colours in it, by the `id` they have in `colours` of the skin. The first one is what you see without choosing */
  variants?: string[];
  /** The `.glb`, next to the list */
  file?: string;
  /** Why there is no file. It is a handful of models */
  error?: string;
  /** The size of the file */
  bytes?: number;
  /** The game's own names for the thing and its shape */
  package?: string;
  /** The game's own names for the thing and its shape */
  mesh?: string;
  /** How detailed it is */
  vertices?: number;
  /** How detailed it is */
  triangles?: number;
  /** How detailed it is */
  bones?: number;
  /** Its parts */
  parts?: ValorantModelsModelPart[];
  /** The game's pictures in it */
  pictures?: string[];
  /** `name`, also in the file, and `seconds` of each one. Guns and knives have none */
  animations?: ValorantModelsModelAnimation[];
  /** What of it is not as in the game */
  problems?: string[];
}

/** The list. See https://www.communitydragon.org/docs/games/valorant-models#the-list */
export interface ValorantModelsModelPart {
  /** The game's name for the part */
  name: string;
  /** The game's file with this part, when it is not the one of the model: a magazine or a sight */
  mesh?: string;
  /** What it looks like */
  material?: string;
  /** What it looks like */
  picture?: string;
  /** What it looks like */
  color?: string;
  /** The program that draws it in the game, when it does more than show a picture */
  shader?: string;
  /** Why it is not in the file. Glows and muzzle flashes are programs in the game and have no picture */
  leftOut?: string;
}

/** `name`, also in the file, and `seconds` of each one. Guns and knives have none */
export interface ValorantModelsModelAnimation {
  /** `name`, also in the file, and `seconds` of each one. Guns and knives have none */
  name: string;
  /** `name`, also in the file, and `seconds` of each one. Guns and knives have none */
  seconds: number;
}

export interface RuneterraModels {
  game: string;
  pin: string;
  version: string;
  models: RuneterraModelsModel[];
}

/** The list. See https://www.communitydragon.org/docs/games/runeterra-models#the-list */
export interface RuneterraModelsModel {
  /** Its short name, `guardian_chip` */
  key: string;
  /** `guardian` or `board` */
  kind: "guardian" | "board";
  /** In English: "Chip". A few that players cannot get have none */
  name?: string;
  /** The `id` in the files with all guardians and boards, which have the name in other languages, the price and the pictures */
  id?: string;
  /** The `.glb`, next to the list */
  file?: string;
  /** The size of the file */
  bytes?: number;
  /** The game's own names for it and its shape */
  package: string;
  /** The game's own names for it and its shape */
  mesh: string;
  /** How detailed it is */
  vertices?: number;
  /** How detailed it is */
  triangles?: number;
  /** How many bones its skeleton has */
  bones?: number;
  /** Its parts */
  parts?: RuneterraModelsModelPart[];
  /** The game's pictures in it */
  pictures?: string[];
  /** Guardians have 16 to 21. Boards have none */
  animations?: RuneterraModelsModelAnimation[];
  /** What the file lacks */
  problems?: string[];
  /** Why there is no file: four boards of the Labs have no shape of their own */
  error?: string;
}

/** The list. See https://www.communitydragon.org/docs/games/runeterra-models#the-list */
export interface RuneterraModelsModelPart {
  /** The game's name for the part */
  name: string;
  /** The game's file with this part */
  mesh?: string;
  /** What it looks like */
  material?: string;
  /** What it looks like */
  picture?: string;
  /** Why it is not in the file. Glows and moving surfaces are programs in the game */
  leftOut?: string;
}

/** The list. See https://www.communitydragon.org/docs/games/runeterra-models#the-list */
export interface RuneterraModelsModelAnimation {
  /** Its name, also in the file */
  name: string;
  /** How long it is */
  seconds: number;
  /** What the game uses it for */
  role: string;
}

export interface ValorantMapModels {
  game: string;
  pin: string;
  version: string;
  models: ValorantMapModelsModel[];
}

/** A map. See https://www.communitydragon.org/docs/games/valorant-models#maps */
export interface ValorantMapModelsModel {
  /** Its short name, `ascent`. The same `id` is in the file with all maps, which has the name in other languages and the pictures */
  key: string;
  /** Its short name, `ascent`. The same `id` is in the file with all maps, which has the name in other languages and the pictures */
  id: string;
  /** `map` */
  kind: string;
  /** In English: "Ascent" */
  name: string;
  /** The `.glb`, next to the list */
  file: string;
  /** The size of the file, 6 to 54 MB */
  bytes: number;
  /** A good first view: `position` and `target`, both `[x, y, z]` */
  camera: ValorantMapModelsModelCamera;
  /** The callouts, "A Site" or "Mid Bottom", each with its `name` in English and its `position` on the ground. In all languages, and in the units of a match, they are in `callouts` */
  places?: ValorantMapModelsModelPlace[];
  /** The `name` of each part of the map. In the file it is a node with that name, so you can hide the scenery in the distance */
  parts: ValorantMapModelsModelPart[];
  /** How detailed it is */
  vertices: number;
  /** How detailed it is */
  triangles: number;
  /** The game's own names for it */
  package: string;
  /** The game's own names for it */
  mesh: string;
}

/** A good first view: `position` and `target`, both `[x, y, z]` */
export interface ValorantMapModelsModelCamera {
  /** A good first view: `position` and `target`, both `[x, y, z]` */
  position: number[];
  /** A good first view: `position` and `target`, both `[x, y, z]` */
  target: number[];
}

/** The callouts, "A Site" or "Mid Bottom", each with its `name` in English and its `position` on the ground. In all languages, and in the units of a match, they are in `callouts` */
export interface ValorantMapModelsModelPlace {
  /** The callouts, "A Site" or "Mid Bottom", each with its `name` in English and its `position` on the ground. In all languages, and in the units of a match, they are in `callouts` */
  name: string;
  /** The callouts, "A Site" or "Mid Bottom", each with its `name` in English and its `position` on the ground. In all languages, and in the units of a match, they are in `callouts` */
  position: number[];
}

/** The `name` of each part of the map. In the file it is a node with that name, so you can hide the scenery in the distance */
export interface ValorantMapModelsModelPart {
  /** The `name` of each part of the map. In the file it is a node with that name, so you can hide the scenery in the distance */
  name: string;
}

/** What an id is of. See https://www.communitydragon.org/docs/games/valorant-agents */
export interface ValorantUuids {
  /** The version of the game that the file is from */
  version: string;
  /** What an id is of */
  uuids: Record<string, ValorantUuid>;
}

/** An id you do not know. See https://www.communitydragon.org/docs/games/valorant-match-data#an-id-you-do-not-know */
export interface ValorantUuid {
  /** The file. `null` for things we have no list of, such as queues. `roles` are in `role` of the agents */
  kind: string | null;
  /** The entry in that file. `null` for something that is in none of our lists, such as the Spike or the "no title" of a player */
  id: string | null;
  /** The level or the colour of a skin, or the level of a spray or gun buddy. What a player owns is a level */
  level?: string;
  /** The level or the colour of a skin, or the level of a spray or gun buddy. What a player owns is a level */
  colour?: string;
  /** The key of the ability */
  ability?: string;
  /** `ranked` for the ranked part of an act */
  part?: string;
  /** Only when `id` is `null`: the game's name in English */
  name?: string | null;
  /** Only when `id` is `null`: its place in the game */
  asset?: string;
}

/** Match rules. See https://www.communitydragon.org/docs/games/valorant-numbers#match-rules */
export interface ValorantRules {
  /** The full version of the game */
  version: string;
  /** Health at the start of a round */
  health: number;
  /** What each shield costs and how much damage it takes */
  shields: ValorantRulesShield[];
  /** Metres per second when `running`, `walking` or `crouching` */
  speed: ValorantRulesSpeed;
  /** Times, range and damage of the Spike */
  spike: ValorantRulesSpike;
  /** Length of a round and of each half */
  rounds: ValorantRulesRounds;
  /** Points for a `kill`, a `death`, a `plant` or a `defuse` */
  ultimatePoints: ValorantRulesUltimatePoints;
  /** Credits at the start and what you earn */
  money: ValorantRulesMoney;
  /** What each mode changes */
  modes: ValorantRulesMode[];
}

/** A shield. See https://www.communitydragon.org/docs/games/valorant-numbers#match-rules */
export interface ValorantRulesShield {
  /** The same as in the list of shields */
  id: string;
  /** Credits to buy it */
  price: number;
  /** Damage it can absorb when full */
  amount: number;
  /** Percent of each hit that goes to the shield while it lasts */
  takes: number;
  /** How much the Regen Shield can restore in all */
  store?: number;
  /** Seconds without taking damage before it starts refilling */
  refillAfter?: number;
  /** Shield points restored per second */
  refillPerSecond?: number;
}

/** Metres per second when `running`, `walking` or `crouching` */
export interface ValorantRulesSpeed {
  /** Metres per second when `running`, `walking` or `crouching` */
  running: number;
  /** Metres per second when `running`, `walking` or `crouching` */
  walking: number;
  /** Metres per second when `running`, `walking` or `crouching` */
  crouching: number;
}

/** Match rules. See https://www.communitydragon.org/docs/games/valorant-numbers#match-rules */
export interface ValorantRulesSpike {
  /** Seconds to plant or fully defuse */
  plant: number;
  /** Seconds to plant or fully defuse */
  defuse: number;
  /** How close you must be to defuse, in metres */
  defuseReach: number;
  /** Seconds from planting to the explosion */
  fuse: number;
  /** Damage anywhere inside the blast */
  damage: number;
  /** How far the blast goes in metres and how many seconds it takes to get there */
  radius: number;
  /** How far the blast goes in metres and how many seconds it takes to get there */
  spreadsFor: number;
}

/** Match rules. See https://www.communitydragon.org/docs/games/valorant-numbers#match-rules */
export interface ValorantRulesRounds {
  /** Seconds to buy, to play and to wait after a round */
  buyTime: number;
  /** Seconds to buy, to play and to wait after a round */
  time: number;
  /** Seconds to buy, to play and to wait after a round */
  afterRound: number;
  /** Seconds in a timeout */
  timeout?: number;
  /** Seconds you can still buy after the round starts */
  buyAfterStart: number;
  /** Rounds in a half */
  perHalf: number;
}

/** Points for a `kill`, a `death`, a `plant` or a `defuse` */
export interface ValorantRulesUltimatePoints {
  /** Points for a `kill`, a `death`, a `plant` or a `defuse` */
  kill: number;
  /** Points for a `kill`, a `death`, a `plant` or a `defuse` */
  death: number;
  /** Points for a `kill`, a `death`, a `plant` or a `defuse` */
  plant: number;
  /** Points for a `kill`, a `death`, a `plant` or a `defuse` */
  defuse: number;
}

/** Match rules. See https://www.communitydragon.org/docs/games/valorant-numbers#match-rules */
export interface ValorantRulesMoney {
  /** Credits you start a half or overtime with */
  start: number;
  /** Credits you start a half or overtime with */
  overtime: number;
  /** Credits for a round won or a kill */
  win: number;
  /** Credits for a round won or a kill */
  kill: number;
  /** Credits for planting the Spike */
  plant?: number;
  /** Credits for the first, second and third loss in a row. Further losses pay the last amount */
  loss: number[];
  /** Credits for a round you lose but survive */
  survivedLoss?: number;
  /** The most credits you can hold */
  most: number;
}

/** A mode. See https://www.communitydragon.org/docs/games/valorant-numbers#match-rules */
export interface ValorantRulesMode {
  /** The same as in the list of modes */
  id: string;
  /** Round times and what wins the match */
  rounds: ValorantRulesModeRounds;
  /** Points for a `kill` or a `death` */
  ultimatePoints?: ValorantRulesModeUltimatePoints;
  /** Credits for each round (`byRound`) and the winner's bonus (`byRoundWinner`) */
  money?: ValorantRulesModeMoney;
}

/** A mode's `rounds`. See https://www.communitydragon.org/docs/games/valorant-numbers#match-rules */
export interface ValorantRulesModeRounds {
  /** Seconds to buy in the first round */
  firstBuyTime?: number;
  /** Seconds to buy, to play and to wait after a round */
  buyTime?: number;
  /** Seconds to buy, to play and to wait after a round */
  time?: number;
  /** Seconds to buy, to play and to wait after a round */
  afterRound?: number;
  /** Rounds in a half */
  perHalf?: number;
  /** Rounds, kills or levels needed to win */
  roundsToWin?: number;
  /** Rounds, kills or levels needed to win */
  killsToWin?: number;
  /** Rounds, kills or levels needed to win */
  levelsToWin?: number;
  /** Seconds until you come back after a death */
  respawn?: number;
  /** Length of each stage in seconds */
  stages?: number[];
}

/** Points for a `kill` or a `death` */
export interface ValorantRulesModeUltimatePoints {
  /** Points for a `kill` or a `death` */
  kill: number;
  /** Points for a `kill` or a `death` */
  death: number;
}

/** Credits for each round (`byRound`) and the winner's bonus (`byRoundWinner`) */
export interface ValorantRulesModeMoney {
  /** Credits for each round (`byRound`) and the winner's bonus (`byRoundWinner`) */
  byRound: number[];
  /** Credits for each round (`byRound`) and the winner's bonus (`byRoundWinner`) */
  byRoundWinner: number[];
}

/** A weapon or agent history. See https://www.communitydragon.org/docs/games/valorant-numbers#history */
export interface ValorantWeaponHistory {
  /** The oldest version covered */
  first: string;
  /** Versions that could not be read, including `11.00.00.3635925` */
  notKnown: string[];
  /** One entry for each version that changed something, newest first */
  versions: ValorantWeaponHistoryVersion[];
}

/** A version. See https://www.communitydragon.org/docs/games/valorant-numbers#history */
export interface ValorantWeaponHistoryVersion {
  /** The first version with these numbers. They stay until the next entry above */
  version: string;
  /** The versions on either side of a gap if the exact patch is unknown */
  between: string[] | null;
  /** The weapon or agent's numbers then, `null` if it was absent */
  data: ValorantWeaponHistoryData | null;
  /** What changed from the previous version */
  changes: ValorantNumberChange[];
}

/** The weapon or agent's numbers then, `null` if it was absent */
export interface ValorantWeaponHistoryData {
  /** A match has the `uuid` in capitals */
  name: string;
  /** Credits to buy the weapon in a match */
  price: number;
  /** Damage by distance, fire rate, reload time and spread */
  stats: ValorantWeaponStats;
}

/** What changed from the previous version */
export interface ValorantNumberChange {
  mode?: string | null;
  key: string;
  name: string;
  unit: string | null;
  from: number | string | ValorantWeaponDamage[] | number[] | null;
  to: number | string | ValorantWeaponDamage[] | number[] | null;
  ability?: string;
}

/** One agent, such as Jett (`wushu`). See https://www.communitydragon.org/docs/games/valorant-numbers */
export interface ValorantAgentHistory {
  /** The oldest version covered */
  first: string;
  /** Versions that could not be read, including `11.00.00.3635925` */
  notKnown: string[];
  /** One entry for each version that changed something, newest first */
  versions: ValorantAgentHistoryVersion[];
}

/** One entry for each version that changed something, newest first */
export interface ValorantAgentHistoryVersion {
  /** The first version with these numbers. They stay until the next entry above */
  version: string;
  /** The versions on either side of a gap if the exact patch is unknown */
  between: string[] | null;
  /** The weapon or agent's numbers then, `null` if it was absent */
  data: ValorantAgentHistoryData | null;
  /** What changed from the previous version */
  changes: ValorantNumberChange[];
}

/** The weapon or agent's numbers then, `null` if it was absent */
export interface ValorantAgentHistoryData {
  name: string;
  abilities: ValorantAgentHistoryDataAbility[];
}

export interface ValorantAgentHistoryDataAbility {
  /** The key players press at first: `C`, `Q`, `E` or `X`. An ability that works by itself is `passive`. Matches have other words for it */
  slot: "C" | "Q" | "E" | "X" | "passive";
  /** Translated */
  name: string;
  /** Credits for one charge, 0 for an ability you get for free */
  price: number | null;
  /** The most charges you can hold */
  charges: number | null;
  /** Charges you get free at the start of each round */
  free: number | null;
  /** Seconds until a used charge comes back */
  cooldown: number | null;
  /** Kills needed to get a charge back */
  kills: number | null;
  /** Points needed for the ultimate */
  points: number | null;
  /** Duration, damage, range and other numbers, each with its unit */
  numbers: ValorantAgentAbilityNumber[];
}

/** Every patch that changed a weapon, an agent or a rule, with all its changes. See https://www.communitydragon.org/docs/games/valorant-numbers */
export interface ValorantChanges {
  /** The oldest version covered */
  first: string;
  /** Versions that could not be read, including `11.00.00.3635925` */
  notKnown: string[];
  /** One entry for each version that changed something, newest first */
  versions: ValorantChangesVersion[];
}

/** A patch. See https://www.communitydragon.org/docs/games/valorant-numbers#history */
export interface ValorantChangesVersion {
  /** The first version with these numbers. They stay until the next entry above */
  version: string;
  /** The versions on either side of a gap if the exact patch is unknown */
  between: string[] | null;
  /** Each entry has `id`, `name`, `what` (`changed`, `new` or `gone`) and `changes` */
  agents: ValorantChangedThing[];
  /** Each entry has `id`, `name`, `what` (`changed`, `new` or `gone`) and `changes` */
  weapons: ValorantChangedThing[];
  /** Changes to the rules. Where a mode or shield is involved, `of` tells you which one */
  rules: ValorantRuleChange[];
}

/** Each entry has `id`, `name`, `what` (`changed`, `new` or `gone`) and `changes` */
export interface ValorantChangedThing {
  /** Each entry has `id`, `name`, `what` (`changed`, `new` or `gone`) and `changes` */
  id: string;
  /** Each entry has `id`, `name`, `what` (`changed`, `new` or `gone`) and `changes` */
  name: string;
  /** `changed`, `new` or `gone` */
  what: "changed" | "new" | "gone";
  /** Each entry has `id`, `name`, `what` (`changed`, `new` or `gone`) and `changes` */
  changes: ValorantNumberChange[];
}

/** Changes to the rules. Where a mode or shield is involved, `of` tells you which one */
export interface ValorantRuleChange {
  /** Changes to the rules. Where a mode or shield is involved, `of` tells you which one */
  of: string | null;
  key: string;
  name: string;
  unit: string | null;
  from: number | null;
  to: number | string;
}

export interface TwoXkoStageModels {
  game: string;
  pin: string;
  version: string;
  models: TwoXkoStageModelsModel[];
}

/** A stage. See https://www.communitydragon.org/docs/games/2xko-models#stages */
export interface TwoXkoStageModelsModel {
  /** Its short name, `tav_tavern`. The same `id` is in the file with all stages, which has the name in other languages and the pictures */
  key: string;
  /** Its short name, `tav_tavern`. The same `id` is in the file with all stages, which has the name in other languages and the pictures */
  id: string;
  /** `stage` */
  kind: string;
  /** In English, as the game writes it: "THE BRAZEN HYDRA" */
  name: string;
  /** The `.glb`, next to the list */
  file: string;
  /** The size of the file, 4 to 13 MB */
  bytes: number;
  /** Where the game looks from in a fight: `position` and `target`, both `[x, y, z]`, and `fieldOfView`, the angle from left to right in degrees */
  camera: TwoXkoStageModelsModelCamera;
  /** The `name` of each part of the stage, which is a node in the file */
  parts: TwoXkoStageModelsModelPart[];
  /** How detailed it is */
  vertices: number;
  /** How detailed it is */
  triangles: number;
  /** The game's own names for it */
  package: string;
  /** The game's own names for it */
  mesh: string;
}

/** Where the game looks from in a fight: `position` and `target`, both `[x, y, z]`, and `fieldOfView`, the angle from left to right in degrees */
export interface TwoXkoStageModelsModelCamera {
  /** Where the game looks from in a fight: `position` and `target`, both `[x, y, z]`, and `fieldOfView`, the angle from left to right in degrees */
  position: number[];
  /** Where the game looks from in a fight: `position` and `target`, both `[x, y, z]`, and `fieldOfView`, the angle from left to right in degrees */
  target: number[];
  /** Where the game looks from in a fight: `position` and `target`, both `[x, y, z]`, and `fieldOfView`, the angle from left to right in degrees */
  fieldOfView: number;
}

/** The `name` of each part of the stage, which is a node in the file */
export interface TwoXkoStageModelsModelPart {
  /** The `name` of each part of the stage, which is a node in the file */
  name: string;
}

export interface TftSounds {
  /** The name of the list's file */
  id: string;
  /** `champion`, `arena`, `tactician` (little legends), `boom`, `trait`, `portal`, `emote`, `interface`, `set` (the music of the set) and a few more */
  kind: string;
  /** What players call the arena or little legend, in English */
  name?: string;
  /** Its numbers in Riot's match data and in `companions.json` or `tftmapskins.json` */
  itemIds?: number[];
  /** The `key` of the champions it belongs to */
  champions?: string[];
  /** How many sounds the list has. In the list itself, the sounds */
  voice?: TftVoiceLine[];
  /** How many sounds the list has. In the list itself, the sounds */
  effects: TftSound[];
  /** How many sounds the list has. In the list itself, the sounds */
  music?: TftSound[];
  version: string;
}

/** Teamfight Tactics. See https://www.communitydragon.org/docs/sounds#teamfight-tactics */
export interface TftVoiceLine {
  /** The game's name for it */
  id: string;
  /** Only in `voice`. Of a champion: `attack`, `move`, `ability`, `kill`, `laugh`, `joke`, `taunt`, `dance`, `choose`, `encounter` and others. Of an arena's announcer: `gamestart`, `planning`, `roundstart`, `roundwin`, `roundloss`, `winstreak`, `lossstreak`, `twostar`, `threestar`, `trait`, `overtime`, `win`, `top4`, `loss` and others */
  moment: "voice" | "attack" | "move" | "ability" | "kill" | "laugh" | "joke" | "taunt" | "dance" | "choose" | "encounter" | "gamestart" | "planning" | "roundstart" | "roundwin" | "roundloss" | "winstreak" | "lossstreak" | "twostar" | "threestar" | "trait" | "overtime" | "win" | "top4" | "loss" | (string & {}) | null;
  /** Only in `voice`. The number of the League skin the voice is from */
  skin?: number;
  /** Language to recordings, each with its `file` and `seconds`. The game picks one of them */
  recordings: Record<string, TftRecording[]>;
}

export interface TftRecording {
  file: string;
  seconds: number;
}

/** How many sounds the list has. In the list itself, the sounds */
export interface TftSound {
  /** The game's name for it */
  id: string;
  /** Language to recordings, each with its `file` and `seconds`. The game picks one of them */
  recordings: Record<string, TftRecording[]>;
}

export interface TftSoundsIndex {
  version: string;
  languages: string[];
  lists: TftSoundsIndexList[];
}

/** Teamfight Tactics. See https://www.communitydragon.org/docs/sounds#teamfight-tactics */
export interface TftSoundsIndexList {
  /** The name of the list's file */
  id: string;
  /** `champion`, `arena`, `tactician` (little legends), `boom`, `trait`, `portal`, `emote`, `interface`, `set` (the music of the set) and a few more */
  kind: string;
  /** What players call the arena or little legend, in English */
  name?: string;
  /** Its numbers in Riot's match data and in `companions.json` or `tftmapskins.json` */
  itemIds?: number[];
  /** The `key` of the champions it belongs to */
  champions?: string[];
  /** How many sounds the list has. In the list itself, the sounds */
  voice?: number;
  /** How many sounds the list has. In the list itself, the sounds */
  effects?: number;
  /** How many sounds the list has. In the list itself, the sounds */
  music?: number;
}

/** Frame data. See https://www.communitydragon.org/docs/games/2xko-fighters#frame-data */
export interface TwoXkoFrames {
  /** The version of the game that the file is from */
  version: string;
  /** The id of the fighter */
  fighter: string;
  /** Frames in a second, 60. All times here are counted in frames */
  fps: number;
  attacks: TwoXkoAttack[];
}

/** An attack. See https://www.communitydragon.org/docs/games/2xko-fighters#frame-data */
export interface TwoXkoAttack {
  /** The makers' name for it, such as `atk_bsc_std_a1`. With `_charged` at the end the button was held long enough */
  id: string;
  /** The `id` of its move in the file with the fighters. `null` for most normals, which the game's list of moves does not have */
  move: string | null;
  /** Its buttons as players write them */
  notation: string | null;
  /** What one hit takes. `null` when its hits take different amounts, which are in `hits` */
  damage: number | null;
  /** The first frame that can hit, counted from 1: with 7 it hits on the 7th frame */
  startup: number | null;
  /** The first and the last frame of each time that it can hit, such as `[[19, 20], [23, 24]]` */
  active: number[][];
  /** The frames after the last active one, until the fighter can act again. In the air, landing can end it sooner */
  recovery: number | null;
  /** All frames of the attack */
  total: number | null;
  /** Who can act first after it was blocked. With 2 the fighter can act two frames before the opponent, with -3 three frames after */
  onBlock: number | null;
  /** The same after it hit. `null` when it throws the opponent into the air */
  onHit: number | null;
  /** It begins inside another attack, such as the release of a held button or a throw that has caught the opponent. Its frames count from there, which is later than the press */
  isFollowUp: boolean;
  /** Its hits one by one. Empty for an attack that hits nobody by itself */
  hits: TwoXkoHit[];
}

/** A hit. See https://www.communitydragon.org/docs/games/2xko-fighters#frame-data */
export interface TwoXkoHit {
  /** The first frame in which it can hit */
  first: number;
  /** The last one. `null` when something else ends it, such as landing */
  last: number | null;
  damage: number | null;
  /** What it takes from an opponent who blocks */
  chip: number | null;
  /** For how many frames the opponent cannot act */
  hitStun: number | null;
  /** For how many frames the opponent cannot act */
  blockStun: number | null;
  /** How it hits: `low`, `overhead`, `high` for an ordinary hit, `throw` or `unblockable` */
  zone: "low" | "overhead" | "high" | "throw" | "unblockable" | null;
}

export interface TwoXkoSounds {
  version: string;
  id: string;
  fighter?: string;
  voice?: TwoXkoVoiceLine[];
  effects?: TwoXkoSound[];
  music?: TwoXkoSound[];
}

/** 2XKO. See https://www.communitydragon.org/docs/sounds#2xko */
export interface TwoXkoVoiceLine {
  /** The game's name for it */
  id: string;
  /** The `id` of a skin. Only some skins have a voice of their own */
  skin?: string;
  /** `intro`, `taunt`, `tag`, `assist`, `normal`, `special`, `super`, `ultimate`, `throw`, `defense`, `hit`, `movement`, `emote` or `effort`. A line for something only one fighter does can have its own word, such as Warwick's `bloodlust` */
  moment?: "intro" | "taunt" | "tag" | "assist" | "normal" | "special" | "super" | "ultimate" | "throw" | "defense" | "hit" | "movement" | "emote" | "effort" | "bloodlust" | (string & {}) | null;
  /** Of a taunt: `respect`, `salty`, `insult`, `identity`, `win` or `lose` */
  mood?: "respect" | "salty" | "insult" | "identity" | "win" | "lose";
  /** The buttons of a special, super or ultimate attack */
  input?: string;
  /** The other fighter, when the line is for one, and the skin the other wears */
  with?: string;
  /** The other fighter, when the line is for one, and the skin the other wears */
  withSkin?: string;
  /** `first` or `second`: who opens the conversation */
  speaks?: "first" | "second";
  /** The `id` of the other half of the conversation, in the list of the other fighter */
  reply?: string;
  /** The zip, from the address of the version on */
  file: string;
  /** Language to recordings. Eight languages have voices */
  recordings: Record<string, TwoXkoRecording[]>;
}

/** 2XKO. See https://www.communitydragon.org/docs/sounds#2xko */
export interface TwoXkoRecording {
  /** Where the recording is in the zip, in bytes */
  start: number;
  /** Where the recording is in the zip, in bytes */
  size: number;
  /** How long it is */
  seconds: number;
  /** `ogg`, or `wav` for music */
  type: "ogg" | "wav";
}

export interface TwoXkoSound {
  /** The game's name for it */
  id: string;
  /** The zip, from the address of the version on */
  file: string;
  /** Language to recordings. Eight languages have voices */
  recordings: Record<string, TwoXkoRecording[]>;
}

export interface TwoXkoSoundsIndex {
  version: string;
  languages: string[];
  lists: TwoXkoSoundsIndexList[];
}

export interface TwoXkoSoundsIndexList {
  id: string;
  fighter?: string;
  voice?: number;
  effects?: number;
  music?: number;
}

export interface RuneterraSounds {
  /** The name of the list's file: the code of its first card, or a name such as `guardian_anivia` */
  id: string;
  /** `champion`, `unit`, `spell`, `landmark`, `equipment`, `trap`, `guardian`, `board`, `interface`, `shared`, `others` or `unnamed`. A new type of card has its own word */
  kind: "champion" | "unit" | "spell" | "landmark" | "equipment" | "trap" | "guardian" | "board" | "interface" | "shared" | "others" | "unnamed" | (string & {});
  /** The cards it belongs to */
  cards?: string[];
  /** The skins with a voice of their own */
  skins?: RuneterraVoiceSkin[];
  /** The guardians or boards it belongs to */
  guardians?: string[];
  /** The guardians or boards it belongs to */
  boards?: string[];
  /** How many sounds the list has. In the list itself, the sounds */
  voice?: RuneterraVoiceLine[];
  /** How many sounds the list has. In the list itself, the sounds */
  effects?: RuneterraSound[];
  /** How many sounds the list has. In the list itself, the sounds */
  music?: RuneterraSound[];
  version: string;
}

/** Legends of Runeterra. See https://www.communitydragon.org/docs/sounds#legends-of-runeterra */
export interface RuneterraVoiceSkin {
  /** The same as `skin` of a line */
  id: string;
  /** Language to name */
  name: Record<string, string>;
  /** Its art, from the address of the version on */
  picture: string | null;
}

/** Legends of Runeterra. See https://www.communitydragon.org/docs/sounds#legends-of-runeterra */
export interface RuneterraVoiceLine {
  /** The other card, when the line is about one. A champion of any level is the code of the first level */
  with?: string;
  /** The skin that the other card has to wear */
  withSkin?: string;
  /** Whether the other card is an `ally` or an `enemy` */
  side?: "ally" | "enemy";
  /** `first` or `second`: who opens the conversation */
  speaks?: "first" | "second";
  /** The `id` of the other half of the conversation, in the list of the other card */
  reply?: string;
  /** The game's name for it, the same in every version */
  id: string;
  /** `pick`, `summon`, `meet` (another card is there), `attack`, `challenge`, `block`, `strike`, `damage` (it deals some), `hurt` (it takes some), `ability`, `spell`, `levelup`, `transform`, `imbue`, `draw`, `discard`, `round`, `idle` (a player takes long), `trap`, `fallen` (another card dies), `death`, `victory`, `defeat`, `remove`, `comic` or `tutorial`. A few lines have a word of their own, such as `warcry` */
  moment?: "pick" | "summon" | "meet" | "attack" | "challenge" | "block" | "strike" | "damage" | "hurt" | "ability" | "spell" | "levelup" | "transform" | "imbue" | "draw" | "discard" | "round" | "idle" | "trap" | "fallen" | "death" | "victory" | "defeat" | "remove" | "comic" | "tutorial" | "warcry" | (string & {});
  /** More moments at which the game plays it */
  also?: string[];
  /** What exactly: `day`, `night`, `plunder` or `nexus`, and for a line of a comic whose comic it is, such as `jinx`. `token` is for effects */
  detail?: string;
  /** The cards that say it */
  cards?: string[];
  /** Further cards that the same line is about */
  more?: RuneterraVoiceLineMore[];
  /** How often the game picks it next to the others of the moment, when that is not the same for all */
  weight?: number;
  /** Language to recordings. The game picks one of them */
  recordings: Record<string, RuneterraRecording[]>;
  /** The `id` of the skin that says it, one of `skins` */
  skin?: string;
  /** Language to words */
  text?: Record<string, string>;
}

/** Legends of Runeterra. See https://www.communitydragon.org/docs/sounds#legends-of-runeterra */
export interface RuneterraVoiceLineMore {
  /** The other card */
  with?: string;
  /** The skin that the other card has to wear */
  withSkin?: string;
  /** `ally` or `enemy` */
  side?: "ally" | "enemy";
  /** As in the line */
  speaks?: "first" | "second";
  /** As in the line */
  reply?: string;
}

/** Legends of Runeterra. See https://www.communitydragon.org/docs/sounds#legends-of-runeterra */
export interface RuneterraRecording {
  /** The file, from the address of the version on */
  file: string;
  /** How long it is. Only of `.ogg` files */
  seconds?: number;
}

/** How many sounds the list has. In the list itself, the sounds */
export interface RuneterraSound {
  /** The game's name for it, the same in every version */
  id: string;
  /** `pick`, `summon`, `meet` (another card is there), `attack`, `challenge`, `block`, `strike`, `damage` (it deals some), `hurt` (it takes some), `ability`, `spell`, `levelup`, `transform`, `imbue`, `draw`, `discard`, `round`, `idle` (a player takes long), `trap`, `fallen` (another card dies), `death`, `victory`, `defeat`, `remove`, `comic` or `tutorial`. A few lines have a word of their own, such as `warcry` */
  moment?: "pick" | "summon" | "meet" | "attack" | "challenge" | "block" | "strike" | "damage" | "hurt" | "ability" | "spell" | "levelup" | "transform" | "imbue" | "draw" | "discard" | "round" | "idle" | "trap" | "fallen" | "death" | "victory" | "defeat" | "remove" | "comic" | "tutorial" | "warcry";
  /** More moments at which the game plays it */
  also?: string[];
  /** What exactly: `day`, `night`, `plunder` or `nexus`, and for a line of a comic whose comic it is, such as `jinx`. `token` is for effects */
  detail?: "day" | "night" | "plunder" | "nexus" | "jinx" | "token";
  /** The cards that say it */
  cards?: string[];
  /** Language to recordings. The game picks one of them */
  recordings: Record<string, RuneterraRecording[]>;
}

export interface RuneterraSoundsIndex {
  version: string;
  languages: string[];
  lists: RuneterraSoundsIndexList[];
}

/** Legends of Runeterra. See https://www.communitydragon.org/docs/sounds#legends-of-runeterra */
export interface RuneterraSoundsIndexList {
  /** The name of the list's file: the code of its first card, or a name such as `guardian_anivia` */
  id: string;
  /** `champion`, `unit`, `spell`, `landmark`, `equipment`, `trap`, `guardian`, `board`, `interface`, `shared`, `others` or `unnamed`. A new type of card has its own word */
  kind: "champion" | "unit" | "spell" | "landmark" | "equipment" | "trap" | "guardian" | "board" | "interface" | "shared" | "others" | "unnamed" | (string & {});
  /** The cards it belongs to */
  cards?: string[];
  /** Those of the cards with a voice of their own, when there are several: the levels of a champion */
  forms?: string[];
  /** The skins with a voice of their own */
  skins?: string[];
  /** The guardians or boards it belongs to */
  guardians?: string[];
  /** The guardians or boards it belongs to */
  boards?: string[];
  /** How many sounds the list has. In the list itself, the sounds */
  voice?: number;
  /** How many sounds the list has. In the list itself, the sounds */
  effects?: number;
  /** How many sounds the list has. In the list itself, the sounds */
  music?: number;
}

export interface RuneterraSoundNames {
  version: string;
  names: Record<string, Record<string, string[]>>;
}

export interface ValorantSounds {
  /** The name of the list's file */
  id: string;
  /** `agent`, `announcer`, `map`, `weapon`, `training` or `others` */
  kind: "agent" | "announcer" | "map" | "weapon" | "training" | "others";
  /** The `id` of the agent, map or skin line that speaks */
  agent?: string;
  /** The `id` of the agent, map or skin line that speaks */
  map?: string;
  /** The `id` of the agent, map or skin line that speaks */
  theme?: string;
  /** How many lines the list has. In the list itself, the lines */
  voice: ValorantVoiceLine[];
  version: string;
}

/** Voice lines. See https://www.communitydragon.org/docs/sounds#voice-lines */
export interface ValorantVoiceLine {
  /** The same in every version */
  id: string;
  /** The game's name for it */
  event?: string;
  /** `pick`, `matchstart`, `conversation`, `roundstart`, `barrier` (the barriers drop), `spike`, `countdown`, `kill`, `multikill`, `lastkill`, `roundwin`, `matchwin`, `deathmatch`, `ability`, `ultimate`, `cantuse` (an ability is not ready), `command` (what players let their agent say), `effort` (breathing, pain), `mastery`, `inspect` or `training` */
  moment?: "pick" | "matchstart" | "conversation" | "roundstart" | "barrier" | "spike" | "countdown" | "kill" | "multikill" | "lastkill" | "roundwin" | "matchwin" | "deathmatch" | "ability" | "ultimate" | "cantuse" | "command" | "effort" | "mastery" | "inspect" | "training" | (string & {});
  /** What exactly, such as `clutch`, `no-charges` or `need-healing` */
  detail?: string;
  /** The agent the line is about, and whether that is an `ally` or an `enemy` */
  agent?: string;
  /** The agent the line is about, and whether that is an `ally` or an `enemy` */
  side?: "ally" | "enemy";
  /** `attackers` or `defenders` */
  team?: "attackers" | "defenders";
  /** The map it is about */
  map?: string;
  /** `a`, `b`, `c`, `mid`, `attackers` or `defenders` */
  place?: "a" | "b" | "c" | "mid" | "attackers" | "defenders";
  /** The key of the ability: `C`, `Q`, `E`, `X` or `passive` */
  slot?: "C" | "Q" | "E" | "X" | "passive";
  /** The weapon it is about */
  weapon?: string;
  /** The episode it was added in, when the game says so */
  episode?: number;
  /** The other agent of a conversation */
  with?: string;
  /** `first` or `second`: who opens the conversation */
  speaks?: "first" | "second";
  /** The `id` of the other half of the conversation, in the list of the other agent */
  reply?: string;
  /** Language to words. Only the training and the quotes of `mastery` have them. The game does not have the words of the other lines */
  text?: Record<string, string>;
  /** Language to recordings, each with its `file`. The game picks one of them */
  recordings: Record<string, ValorantRecording[]>;
  voice?: string;
  form?: string;
  speaker?: string;
}

/** Voice lines. See https://www.communitydragon.org/docs/sounds#voice-lines */
export interface ValorantRecording {
  /** The `.ogg` file, or the zip, from the address of the version on */
  file: string;
  /** Only for a zip: where the recording is in it, in bytes. Ask for that part as in 2XKO */
  start?: number;
  /** Only for a zip: where the recording is in it, in bytes. Ask for that part as in 2XKO */
  size?: number;
  /** Only for a zip: `ogg` */
  type?: "ogg" | "wav";
}

export interface ValorantSoundsIndex {
  version: string;
  languages: string[];
  commands: Record<string, ValorantSoundsIndexCommand>;
  lists: ValorantSoundsIndexList[];
}

export interface ValorantSoundsIndexCommand {
  ar_ae: string;
  de_de: string;
  en_us: string;
  es_es?: string;
  es_mx?: string;
  fr_fr: string;
  id_id: string;
  it_it?: string;
  ja_jp: string;
  ko_kr: string;
  pl_pl: string;
  pt_br: string;
  ru_ru: string;
  th_th: string;
  tr_tr: string;
  vi_vn: string;
  zh_cn: string;
  zh_tw: string;
}

/** Voice lines. See https://www.communitydragon.org/docs/sounds#voice-lines */
export interface ValorantSoundsIndexList {
  /** The name of the list's file */
  id: string;
  /** `agent`, `announcer`, `map`, `weapon`, `training` or `others` */
  kind: "agent" | "announcer" | "map" | "weapon" | "training" | "others";
  /** The `id` of the agent, map or skin line that speaks */
  agent?: string;
  /** The `id` of the agent, map or skin line that speaks */
  map?: string;
  /** The `id` of the agent, map or skin line that speaks */
  theme?: string;
  /** How many lines the list has. In the list itself, the lines */
  voice: number;
}

export interface ValorantEffects {
  /** The name of the list's file */
  id: string;
  /** `weapon`, `agent`, `map`, `weapons` (what several weapons share), `finishers`, `interface`, `music`, `ambience`, `movement`, `spike` or `other` */
  kind: "weapon" | "agent" | "map" | "weapons" | "finishers" | "interface" | "music" | "ambience" | "movement" | "spike" | "other";
  /** The `id` of the weapon, agent or map */
  weapon?: string;
  /** The `id` of the weapon, agent or map */
  agent?: string;
  /** The `id` of the weapon, agent or map */
  map?: string;
  /** How many sounds the list has. In the list itself, the sounds */
  effects?: ValorantSound[];
  /** How many sounds the list has. In the list itself, the sounds */
  music?: ValorantSound[];
  version: string;
}

/** Music and effects. See https://www.communitydragon.org/docs/sounds#music-and-effects */
export interface ValorantSound {
  /** The game's name for it, or a number where we do not know the name */
  id: string;
  /** The game's name for it */
  event?: string;
  /** `fire`, `attack`, `reload`, `magout` and `magin` (the magazine), `equip`, `inspect`, `kill`, `finisher`, `cast`, `select` (in agent select), `move`, `footsteps` or `music` */
  action?: "fire" | "attack" | "reload" | "magout" | "magin" | "equip" | "inspect" | "kill" | "finisher" | "cast" | "select" | "move" | "footsteps" | "music";
  /** The words of the name that no other field says */
  detail?: string;
  /** `fp` for what you hear yourself, `3p` for what the others hear */
  perspective?: "fp" | "3p";
  /** The ids of the weapon, skin and skin line. A finisher that a whole skin line shares has only `theme` */
  weapon?: string;
  /** The ids of the weapon, skin and skin line. A finisher that a whole skin line shares has only `theme` */
  skin?: string;
  /** The ids of the weapon, skin and skin line. A finisher that a whole skin line shares has only `theme` */
  theme?: string;
  /** Always under `all`, with the same fields as those of a voice line. The game picks some of them and plays others together */
  recordings: Record<string, ValorantRecording[]>;
  agent?: string;
  slot?: "C" | "Q" | "E" | "X" | "passive";
  map?: string;
}

export interface ValorantEffectsIndex {
  version: string;
  lists: ValorantEffectsIndexList[];
}

/** Music and effects. See https://www.communitydragon.org/docs/sounds#music-and-effects */
export interface ValorantEffectsIndexList {
  /** The name of the list's file */
  id: string;
  /** `weapon`, `agent`, `map`, `weapons` (what several weapons share), `finishers`, `interface`, `music`, `ambience`, `movement`, `spike` or `other` */
  kind: "weapon" | "agent" | "map" | "weapons" | "finishers" | "interface" | "music" | "ambience" | "movement" | "spike" | "other";
  /** The `id` of the weapon, agent or map */
  weapon?: string;
  /** The `id` of the weapon, agent or map */
  agent?: string;
  /** The `id` of the weapon, agent or map */
  map?: string;
  /** How many sounds the list has. In the list itself, the sounds */
  effects?: number;
  /** How many sounds the list has. In the list itself, the sounds */
  music?: number;
}

/** Teamfight Tactics. See https://www.communitydragon.org/docs/league/changes#teamfight-tactics */
export interface TftChangesChampion {
  /** The champion's name in the files, with its set: `aphelios19` */
  key: string;
  /** `en` and `zh` */
  name: ChangesText;
  /** Path of its portrait below the folder of `patch` */
  picture: string;
  /** The newest patch that has this champion */
  patch: string;
  /** The set it is in */
  set: number;
  /** What it costs in gold */
  cost: number;
}

/** `en` and `zh` */
export interface ChangesText {
  /** `en` and `zh` */
  en: string;
  /** `en` and `zh` */
  zh?: string;
}

/** Know when a new version is ready. See https://www.communitydragon.org/docs/getting-started/patches#know-when-a-new-version-is-ready */
export interface Versions {
  /** An entry for each game: `lol`, `tft`, `val`, `2xko` and `lor` */
  games: VersionsGames;
}

/** An entry for each game: `lol`, `tft`, `val`, `2xko` and `lor` */
export interface VersionsGames {
  /** An entry for each game: `lol`, `tft`, `val`, `2xko` and `lor` */
  lol: GameVersions;
  /** An entry for each game: `lol`, `tft`, `val`, `2xko` and `lor` */
  tft: GameVersions;
  /** An entry for each game: `lol`, `tft`, `val`, `2xko` and `lor` */
  val: GameVersions;
  /** An entry for each game: `lol`, `tft`, `val`, `2xko` and `lor` */
  "2xko": GameVersions;
  /** An entry for each game: `lol`, `tft`, `val`, `2xko` and `lor` */
  lor: GameVersions;
}

/** A game. See https://www.communitydragon.org/docs/getting-started/patches#know-when-a-new-version-is-ready */
export interface GameVersions {
  /** The name of the game */
  name: string;
  /** The live game */
  latest: GameVersion;
  /** The test server, with the same fields. `null` for games without one */
  pbe: GameVersion | null;
  /** All versions with a folder, the one of the test server too, newest first: `version` (such as `16.24`) and `date` (the day its files came here, `null` when we do not know it) */
  versions: GameVersionDate[];
}

/** Know when a new version is ready. See https://www.communitydragon.org/docs/getting-started/patches#know-when-a-new-version-is-ready */
export interface GameVersion {
  /** The version. For the live game it is also the name of its folder */
  version: string;
  /** Changes with every build, also when Riot fixes something within a patch. Only compare whether it is the same */
  build: string;
  /** The folder of the files */
  url: string;
  /** When all files of this build were here, in UTC */
  ready: string;
  /** When the files in `cdragon/` were made from this build. `null` until then, usually for less than an hour, and for games that have none */
  finished: string | null;
}

/** All versions with a folder, the one of the test server too, newest first: `version` (such as `16.24`) and `date` (the day its files came here, `null` when we do not know it) */
export interface GameVersionDate {
  /** such as `16.24` */
  version: string;
  /** the day its files came here, `null` when we do not know it */
  date: string | null;
}

/** All texts of League, about 33 MB. See https://www.communitydragon.org/docs/league/tooltips */
export interface Texts {
  /** The version of the game's own text format */
  version: number;
  /** Every text by its key */
  entries: Record<string, string>;
}

export interface Translations {
  languages: string[];
  champions?: Translation[];
  items?: Translation[];
  runes?: Translation[];
  augments?: Translation[];
  version?: string;
  skins?: Translation[];
  lines?: Translation[];
  icons?: Translation[];
  emotes?: Translation[];
  wards?: Translation[];
  banners?: Translation[];
  finishers?: Translation[];
  set?: number;
  traits?: Translation[];
  agents?: Translation[];
  weapons?: Translation[];
  themes?: Translation[];
  cards?: Translation[];
  titles?: Translation[];
  borders?: Translation[];
  sprays?: Translation[];
  buddies?: Translation[];
  flex?: Translation[];
  maps?: Translation[];
  modes?: Translation[];
  ranks?: Translation[];
  shields?: Translation[];
  currencies?: Translation[];
  fighters?: Translation[];
  taunts?: Translation[];
  stickers?: Translation[];
  avatar?: Translation[];
  stages?: Translation[];
  fuses?: Translation[];
  keywords?: Translation[];
  regions?: Translation[];
  sets?: Translation[];
  relics?: Translation[];
  powers?: Translation[];
  adventures?: Translation[];
  encounters?: Translation[];
  guardians?: Translation[];
  boards?: Translation[];
  cardbacks?: Translation[];
  trophies?: Translation[];
  arenas?: Translation[];
  booms?: Translation[];
  legends?: Translation[];
  portals?: Translation[];
  bundles?: Translation[];
  ceremonies?: Translation[];
  events?: Translation[];
  missions?: Translation[];
  passes?: Translation[];
  seasons?: Translation[];
  tiers?: Translation[];
}

/** All languages in one file. See https://www.communitydragon.org/docs/league/names#all-languages-in-one-file */
export interface Translation {
  /** The same as in the other files of its kind. In TFT and some others it is a string */
  id: number | string;
  /** Champions and augments of League: the name Riot's files use */
  alias?: string;
  /** The name in each language: `en_us`, `de_de`, `zh_cn`… A language the thing has no name in is left out */
  names: Record<string, string>;
  /** Champions of League and agents of VALORANT: the `names` and the `slot` (`P`, `Q`, `W`, `E`, `R`, and for agents also `C`, `X`, `passive`) of each ability */
  abilities?: TranslationAbility[];
  /** The short name in the other files of its kind */
  key?: string;
  /** The `names` of its ability */
  ability?: TranslationAbility;
  /** The id it had in League's client */
  formerId?: string;
  /** The first two characters in the codes of its cards */
  code?: string;
}

/** Champions of League and agents of VALORANT: the `names` and the `slot` (`P`, `Q`, `W`, `E`, `R`, and for agents also `C`, `X`, `passive`) of each ability */
export interface TranslationAbility {
  /** `P`, `Q`, `W`, `E`, `R`, and for agents also `C`, `X`, `passive` */
  slot?: "P" | "Q" | "W" | "E" | "R" | "C" | "X" | "passive";
  /** Champions of League and agents of VALORANT: the `names` and the `slot` (`P`, `Q`, `W`, `E`, `R`, and for agents also `C`, `X`, `passive`) of each ability */
  names: Record<string, string>;
}

export interface Pictures {
  name: string;
  files: number;
  bytes: number;
  game: string;
  version: string;
  kind: string;
  language: string;
  pictures: Picture[];
}

/** Download all pictures of one kind. See https://www.communitydragon.org/docs/getting-started/bulk-downloads#download-all-pictures-of-one-kind */
export interface Picture {
  /** Name of the picture in the zip */
  file: string;
  /** Id of the champion */
  id: number | string;
  /** Code name of the champion */
  alias?: string;
  /** The key of the ability, such as `Q` */
  slot?: string;
  /** Name in the game, in the language you asked for */
  name: string;
  /** Where the picture is on raw, inside the version */
  source: string;
  /** Size */
  bytes: number;
  champion?: string;
  key?: string;
}

export interface PictureKinds {
  game: string;
  pictures: PictureKind[];
  version: string;
}

export interface PictureKind {
  about: string;
  kind: string;
}

/** New texts in a patch. See https://www.communitydragon.org/docs/league/tooltips#new-texts-in-a-patch */
export interface TextChanges {
  /** The two patches that are compared */
  from: string;
  /** The two patches that are compared */
  to: string;
  /** New texts by their key */
  added: Record<string, string>;
  /** For each key the text before and after: `from` and `to` */
  changed: Record<string, TextChangesChanged>;
  /** Texts that are gone */
  removed: Record<string, string>;
}

/** For each key the text before and after: `from` and `to` */
export interface TextChangesChanged {
  /** For each key the text before and after: `from` and `to` */
  from: string;
  /** For each key the text before and after: `from` and `to` */
  to: string;
}

/** A patch. See https://www.communitydragon.org/docs/league/changes#what-is-in-a-file */
export interface Changes {
  /** The version of the format of this file */
  format: number;
  /** The patch, or `pbe` */
  patch: string;
  /** The patch it is compared with */
  previous: string;
  /** How many files are `added`, `changed`, `moved` or `removed`. Only League has it */
  files?: ChangesFileCounts;
  /** New things, a group for each kind */
  new: ChangesNewGroup[];
  /** Changed numbers and texts, a group for each kind */
  numbers: ChangesNumbersGroup[];
}

/** How many files are `added`, `changed`, `moved` or `removed`. Only League has it */
export interface ChangesFileCounts {
  /** How many files are `added`, `changed`, `moved` or `removed`. Only League has it */
  added: number;
  /** How many files are `added`, `changed`, `moved` or `removed`. Only League has it */
  changed: number;
  /** How many files are `added`, `changed`, `moved` or `removed`. Only League has it */
  moved: number;
  /** How many files are `added`, `changed`, `moved` or `removed`. Only League has it */
  removed: number;
}

/** A group. See https://www.communitydragon.org/docs/league/changes#new-things */
export interface ChangesNewGroup {
  /** `champions`, `skins`, `chromas`, `items`, `runes`, `augments`, `icons`, `emotes`, `wards`, `companions` (Little Legends), `screens` and `interfacePictures` (the game's interface)… */
  kind: string;
  /** The new things */
  list: ChangesNewThing[];
  /** How many were taken out */
  gone?: number;
  /** What was taken out, with the same fields as in `list`. League and TFT only count them */
  removed?: ChangesNewThing[];
}

/** A new thing. See https://www.communitydragon.org/docs/league/changes#new-things */
export interface ChangesNewThing {
  /** The id in the client's files. See skins, items and other cosmetics. It is 0 for what has a `key` */
  id: number;
  /** The id of a screen or a picture of the interface, or the name of a game mode in the files */
  key?: string;
  /** `en` and `zh`. Screens and pictures of the interface only have `en` */
  name: ChangesName;
  /** Path below the folder of the patch on raw */
  picture?: string;
  /** Whose skin it is */
  champion?: string;
  /** Such as `epic` */
  rarity?: string;
  /** For chromas, how many new ones the skin has. For cards, how many look the same */
  count?: number;
  /** The modes an augment or a screen is in */
  modes?: ("CHERRY" | "KIWI" | (string & {}))[];
  /** What a new champion costs in gold */
  cost?: number;
  /** What it belongs to, in `en` and `zh`: the weapon of a skin, the fighter of a taunt, the region of a card */
  about?: ChangesText;
  /** The version that has the picture, when this one does not */
  pictureOf?: string;
}

/** `en` and `zh`. Screens and pictures of the interface only have `en` */
export interface ChangesName {
  /** `en` and `zh`. Screens and pictures of the interface only have `en` */
  en?: string;
  /** `en` and `zh`. Screens and pictures of the interface only have `en` */
  zh?: string;
}

/** A group. See https://www.communitydragon.org/docs/league/changes#the-numbers-of-a-patch */
export interface ChangesNumbersGroup {
  /** `champions`, `items`, `runes`… */
  kind: string;
  /** One for each champion, item and so on */
  entries: ChangesEntry[];
}

/** An entry. See https://www.communitydragon.org/docs/league/changes#the-numbers-of-a-patch */
export interface ChangesEntry {
  /** The id used everywhere else. `units` have none */
  id?: number;
  /** The name of a champion or a unit in the files, such as `MonkeyKing`. In small letters it is the name of the file in `history/`. The others have their `id` there */
  key?: string;
  /** `en` and `zh`. `zh` is left out when it is the same, and both when the game's files have no name for it. The other form of a champion has it in brackets, such as `Nidalee (Cougar)` */
  name: ChangesName;
  /** Path below the folder of the patch on raw */
  picture?: string;
  /** The modes an augment is in: `CHERRY` is Arena and `KIWI` is ARAM: Mayhem */
  modes?: ("CHERRY" | "KIWI" | (string & {}))[];
  /** What it belongs to, in `en` and `zh`: the weapon of a skin, the fighter of a taunt, the region of a card */
  about?: ChangesText;
  /** The version that has the picture, when this one does not */
  pictureOf?: string;
  /** Other ids of the same item with the same changes. Many items have one for each mode */
  ids?: number[];
  /** A champion's abilities and base stats. Everything else has one part */
  parts: ChangesPart[];
}

/** A part. See https://www.communitydragon.org/docs/league/changes#the-numbers-of-a-patch */
export interface ChangesPart {
  /** `base` for the base stats, `attack`, `P` for the passive, `Q`, `W`, `E` or `R` */
  slot?: string;
  /** Name of the ability */
  name?: ChangesText;
  /** Its icon */
  picture?: string;
  /** What is different */
  changes: Change[];
  /** The `id` of the ability, move or star in the finished files */
  key?: string;
  /** `added` or `removed` when the part itself is new or gone, such as a move that a fighter got */
  fate?: "added" | "removed";
}

/** The numbers of a patch. See https://www.communitydragon.org/docs/league/changes#the-numbers-of-a-patch */
export interface Change {
  label?: ChangesText;
  /** The number or text that is different */
  what: string;
  /** The value before and after. `null` when it is new or gone. Recipes also use lists of items (`object[]`). */
  from: number[] | ChangesListedThing[] | ChangesText | null;
  /** The value before and after. `null` when it is new or gone. Recipes also use lists of items (`object[]`). */
  to: number[] | ChangesListedThing[] | ChangesText | null;
  /** The stat a number is multiplied with */
  by?: string;
  /** The game mode, when the number counts only there: `ARAM`, `CHERRY` (Arena), `KIWI` (ARAM: Mayhem), `URF`, `RUBY` (Doom Bots)… */
  mode?: string;
  /** `true` when the game shows a share as a percentage: `0.15` is 15% */
  percent?: boolean;
  /** English (`en`) and Chinese (`zh`) names of the size or range that changed */
  name?: ChangeName;
  /** What several numbers are for: `star` for one, two and three stars, `units` for how many champions of a trait there are, or `hit` for the damage of a VALORANT weapon to the head, the body and the legs */
  per?: "star" | "units" | "hit";
  /** These numbers of champions, such as `[2, 4, 6]` */
  units?: number[];
  /** `seconds`, `metres`, `degrees`, `shotsPerSecond`, `credits`, `damage`, `count`… Missing for a word such as `High` */
  unit?: string;
}

/** The value before and after. `null` when it is new or gone. Recipes also use lists of items (`object[]`). */
export interface ChangesListedThing {
  /** The id in the client's files. See skins, items and other cosmetics. It is 0 for what has a `key` */
  id: number;
  /** The id of a screen or a picture of the interface, or the name of a game mode in the files */
  key?: string;
  /** `en` and `zh`. Screens and pictures of the interface only have `en` */
  name: ChangesText;
  /** Path below the folder of the patch on raw */
  picture?: string;
  /** For chromas, how many new ones the skin has. For cards, how many look the same */
  count?: number;
}

/** English (`en`) and Chinese (`zh`) names of the size or range that changed */
export interface ChangeName {
  /** English (`en`) and Chinese (`zh`) names of the size or range that changed */
  en: string;
  /** English (`en`) and Chinese (`zh`) names of the size or range that changed */
  zh: string;
}

/** What is in a file. See https://www.communitydragon.org/docs/league/changes#what-is-in-a-file */
export interface ChangesIndexEntry {
  /** The patch, or `pbe` */
  patch: string;
  /** How many things of each kind it changed */
  changed?: Record<string, number>;
  /** How many new things of each kind it has */
  new?: Record<string, number>;
  /** How many files are `added`, `changed`, `moved` or `removed` */
  files?: ChangesFileCounts;
}

/** A history. See https://www.communitydragon.org/docs/league/changes#what-is-in-a-file */
export interface ChangesHistoryEntry {
  /** The patch, or `pbe` */
  patch: string;
  /** What it changed, as in the file of the patch */
  parts: ChangesPart[];
}

/** Names and sentences in other languages. See https://www.communitydragon.org/docs/league/changes#names-and-sentences-in-other-languages */
export interface ChangesWords {
  /** Names by key. A name that is the same as in English is left out */
  names: Record<string, string>;
  /** The `text` changes by key. Missing when no sentence changed */
  texts?: Record<string, ChangesWordsText>;
}

/** A text. See https://www.communitydragon.org/docs/league/changes#names-and-sentences-in-other-languages */
export interface ChangesWordsText {
  /** The sentences before. Missing when they are new */
  from?: string;
  /** The sentences after. Missing when they are gone */
  to?: string;
}

export type TftChangesChampions = TftChangesChampion[];

/** All patches, newest first, with how much each one changed. `pbe` comes before them */
export type ChangesIndex = ChangesIndexEntry[];

/** Every patch that changed one thing, here Ahri, newest first */
export type ChangesHistory = ChangesHistoryEntry[];

export type TftTeamPlanner = Record<string, TftTeamPlannerUnit[]>;
