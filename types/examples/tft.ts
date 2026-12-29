// Teamfight Tactics: the champions that cost 5 gold with their traits, and how likely they are at level 9.
import type { TftChampionsFile, TftRules, TftTraitsFile } from "../cdragon";

const base = "https://static.communitydragon.org/tft/latest/cdragon/";

async function load<T>(path: string): Promise<T> {
  const response = await fetch(base + path);
  if (!response.ok) throw new Error(`${response.status} ${path}`);
  return response.json();
}

const { set, champions } = await load<TftChampionsFile>("champions/en_us.json");
const { traits } = await load<TftTraitsFile>("traits/en_us.json");
const rules = await load<TftRules>("rules.json");

const traitNames = new Map(traits.map(({ key, name }) => [key, name]));
for (const champion of champions.filter(({ cost }) => cost === 5)) {
  console.log(champion.name, champion.traits.map((key) => traitNames.get(key)).join(", "));
}

const odds = rules.levels.find(({ level }) => level === 9)?.odds[5 - 1] ?? 0;
console.log(`Set ${set}: ${Math.round(odds * 100)}% of the shop at level 9`);
