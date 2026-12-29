// League of Legends: the cooldowns of Ahri, and what the newest patch changed about champions.
import type { Changes, ChangesIndex, LeagueChampionsFile } from "../cdragon";

async function load<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}

const { champions } = await load<LeagueChampionsFile>(
  "https://raw.communitydragon.org/latest/cdragon/champions/en_us.json");

const ahri = champions.find(({ alias }) => alias === "Ahri");
for (const { slot, name, cooldown } of ahri?.abilities ?? []) {
  console.log(slot, name, cooldown?.join("/") ?? "no cooldown"); // Q Orb of Deception 7
}

const changes = "https://explore.communitydragon.org/changes/lol/";
const newest = (await load<ChangesIndex>(`${changes}index.json`)).find(({ patch }) => patch !== "pbe");
if (newest) {
  const { patch, numbers } = await load<Changes>(`${changes}${newest.patch}.json`);
  const changed = numbers.find(({ kind }) => kind === "champions")?.entries ?? [];
  console.log(patch, changed.map(({ name }) => name.en).join(", "));
}
