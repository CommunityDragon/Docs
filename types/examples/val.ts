// VALORANT: how many agents each role has, and the picture of every ability of Jett.
import type { ValorantAgent, ValorantAgentsFile } from "../cdragon";

const base = "https://static.communitydragon.org/val/latest/";
const response = await fetch(`${base}cdragon/agents/en_us.json`);
if (!response.ok) throw new Error(`${response.status} ${response.url}`);
const { version, agents }: ValorantAgentsFile = await response.json();

const count: Record<ValorantAgent["role"]["id"], number> = { duelist: 0, initiator: 0, sentinel: 0, controller: 0 };
for (const { role } of agents) count[role.id] += 1;
console.log(version, count);

const jett = agents.find(({ id }) => id === "wushu");
for (const { slot, name, picture } of jett?.abilities ?? []) {
  // Most passive abilities have no picture, so TypeScript asks you to think of null.
  console.log(slot, name, picture ? new URL(picture, base).href : "no picture");
}
