// Legends of Runeterra: the cards of the champions of The Path of Champions, and their stars.
import type { RuneterraCardsFile, RuneterraChampionsFile } from "../cdragon";

const base = "https://static.communitydragon.org/lor/latest/";

async function load<T>(kind: string): Promise<T> {
  const response = await fetch(`${base}cdragon/${kind}/en_us.json`);
  if (!response.ok) throw new Error(`${response.status} ${response.url}`);
  return response.json();
}

const { champions } = await load<RuneterraChampionsFile>("champions");
const { cards } = await load<RuneterraCardsFile>("cards");

const cardOf = new Map(cards.map((card) => [card.id, card]));
for (const champion of champions.slice(0, 5)) {
  const card = cardOf.get(champion.card);
  if (!card) continue;
  console.log(`${champion.name}: ${card.cost} mana, ${card.attack}|${card.health}`);
  for (const { star, name } of champion.starPowers) console.log(`  star ${star}: ${name}`);
}
